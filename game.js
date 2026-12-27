/* Includes three.js, MIT licence, https://threejs.org */
(()=>{var Ip=0,Qh=1,Lp=2;var Va=1,Dp=2,$o=3,hr=0,ci=1,Ss=2,Gr=0,Zo=1,jh=2,ed=3,td=4,kc=5;var Wr=100,Np=101,Up=102,Fp=103,Op=104,Ga=200,zc=201,Hc=202,Bp=203,nd=204,id=205,kp=206,zp=207,Hp=208,Vp=209,Gp=210,Wp=211,Xp=212,qp=213,Yp=214,ac=0,lc=1,cc=2,zo=3,uc=4,hc=5,dc=6,fc=7,sd=0,$p=1,Zp=2,bs=0,rd=1,od=2,ad=3,ld=4,cd=5,ud=6,hd=7;var dd=300,Ws=301,dr=302,Wa=303,Xa=304,or=1e3,gs=1001,pc=1002,An=1003,Vc=1004;var fd=1005;var zn=1006,Jp=1007;var ws=1008;var zi=1009,pd=1010,md=1011,Jo=1012,Gc=1013,rs=1014,Hi=1015,os=1016,Wc=1017,Xc=1018,Xr=1020,gd=35902,xd=35899,_d=1021,vd=1022,yi=1023,_s=1026,Es=1027,qc=1028,Yc=1029,fr=1030,$c=1031;var Zc=1033,qa=33776,Ya=33777,$a=33778,Za=33779,Jc=35840,Kc=35841,Qc=35842,jc=35843,eu=36196,tu=37492,nu=37496,iu=37488,su=37489,Ja=37490,ru=37491,ou=37808,au=37809,lu=37810,cu=37811,uu=37812,hu=37813,du=37814,fu=37815,pu=37816,mu=37817,gu=37818,xu=37819,_u=37820,vu=37821,yu=36492,Mu=36494,Su=36495,bu=36283,wu=36284,Ka=36285,Eu=36286;var Ea=2300,mc=2301,sc=2302,qh=2303,Yh=2400,$h=2401,Zh=2402;var Kp=3200;var yd=0,Qp=1,Xs="",Oi="srgb",Br="srgb-linear",Ta="linear",_n="srgb";var rc=7680;var jp=519,e0=512,t0=513,n0=514,Md=515,i0=516,s0=517,Sd=518,bd=519,r0=35044,wd=35048;var Ed="300 es",Zi=2e3,Aa=2001;function _g(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var vg={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(vg.Float16Array=Float16Array);function yg(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Ho(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function o0(){let i=Ho("canvas");return i.style.display="block",i}var sp={},Vo=null;function Td(...i){let e="THREE."+i.shift();Vo?Vo("log",e,...i):console.log(e,...i)}function a0(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Gt(...i){i=a0(i);let e="THREE."+i.shift();if(Vo)Vo("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function zt(...i){i=a0(i);let e="THREE."+i.shift();if(Vo)Vo("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function xs(...i){let e=i.join(" ");e in sp||(sp[e]=!0,Gt(...i))}function l0(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var c0={[ac]:ac,[cc]:dc,[uc]:uc,[zo]:hc,[lc]:lc,[dc]:cc,[fc]:fc,[hc]:zo},vs=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},di=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var bh=Math.PI/180,gc=180/Math.PI;function Qa(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(di[i&255]+di[i>>8&255]+di[i>>16&255]+di[i>>24&255]+"-"+di[e&255]+di[e>>8&255]+"-"+di[e>>16&15|64]+di[e>>24&255]+"-"+di[t&63|128]+di[t>>8&255]+"-"+di[t>>16&255]+di[t>>24&255]+di[n&255]+di[n>>8&255]+di[n>>16&255]+di[n>>24&255]).toLowerCase()}function sn(i,e,t){return Math.max(e,Math.min(t,i))}function Mg(i,e){return(i%e+e)%e}function wh(i,e,t){return(1-t)*i+t*e}function Tu(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Ad(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Sg(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Ad(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function bg(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Ad(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Ld=class Ld{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=sn(this.x,e.x,t.x),this.y=sn(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=sn(this.x,e,t),this.y=sn(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(sn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(sn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Ld.prototype.isVector2=!0;var rn=Ld,Un=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],u=n[s+1],d=n[s+2],g=n[s+3],f=r[o+0],x=r[o+1],_=r[o+2],y=r[o+3];if(g!==y||l!==f||u!==x||d!==_){let h=l*f+u*x+d*_+g*y;h<0&&(f=-f,x=-x,_=-_,y=-y,h=-h);let c=1-a;if(h<.9995){let v=Math.acos(h),w=Math.sin(v);c=Math.sin(c*v)/w,a=Math.sin(a*v)/w,l=l*c+f*a,u=u*c+x*a,d=d*c+_*a,g=g*c+y*a}else{l=l*c+f*a,u=u*c+x*a,d=d*c+_*a,g=g*c+y*a;let v=1/Math.sqrt(l*l+u*u+d*d+g*g);l*=v,u*=v,d*=v,g*=v}}e[t]=l,e[t+1]=u,e[t+2]=d,e[t+3]=g}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],u=n[s+2],d=n[s+3],g=r[o],f=r[o+1],x=r[o+2],_=r[o+3];return e[t]=a*_+d*g+l*x-u*f,e[t+1]=l*_+d*f+u*g-a*x,e[t+2]=u*_+d*x+a*f-l*g,e[t+3]=d*_-a*g-l*f-u*x,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,u=a(n/2),d=a(s/2),g=a(r/2),f=l(n/2),x=l(s/2),_=l(r/2);switch(o){case"XYZ":this._x=f*d*g+u*x*_,this._y=u*x*g-f*d*_,this._z=u*d*_+f*x*g,this._w=u*d*g-f*x*_;break;case"YXZ":this._x=f*d*g+u*x*_,this._y=u*x*g-f*d*_,this._z=u*d*_-f*x*g,this._w=u*d*g+f*x*_;break;case"ZXY":this._x=f*d*g-u*x*_,this._y=u*x*g+f*d*_,this._z=u*d*_+f*x*g,this._w=u*d*g-f*x*_;break;case"ZYX":this._x=f*d*g-u*x*_,this._y=u*x*g+f*d*_,this._z=u*d*_-f*x*g,this._w=u*d*g+f*x*_;break;case"YZX":this._x=f*d*g+u*x*_,this._y=u*x*g+f*d*_,this._z=u*d*_-f*x*g,this._w=u*d*g-f*x*_;break;case"XZY":this._x=f*d*g-u*x*_,this._y=u*x*g-f*d*_,this._z=u*d*_+f*x*g,this._w=u*d*g+f*x*_;break;default:Gt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],u=t[2],d=t[6],g=t[10],f=n+a+g;if(f>0){let x=.5/Math.sqrt(f+1);this._w=.25/x,this._x=(d-l)*x,this._y=(r-u)*x,this._z=(o-s)*x}else if(n>a&&n>g){let x=2*Math.sqrt(1+n-a-g);this._w=(d-l)/x,this._x=.25*x,this._y=(s+o)/x,this._z=(r+u)/x}else if(a>g){let x=2*Math.sqrt(1+a-n-g);this._w=(r-u)/x,this._x=(s+o)/x,this._y=.25*x,this._z=(l+d)/x}else{let x=2*Math.sqrt(1+g-n-a);this._w=(o-s)/x,this._x=(r+u)/x,this._y=(l+d)/x,this._z=.25*x}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(sn(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,u=t._z,d=t._w;return this._x=n*d+o*a+s*u-r*l,this._y=s*d+o*l+r*a-n*u,this._z=r*d+o*u+n*l-s*a,this._w=o*d-n*a-s*l-r*u,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let u=Math.acos(a),d=Math.sin(u);l=Math.sin(l*u)/d,t=Math.sin(t*u)/d,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Dd=class Dd{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(rp.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(rp.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,u=2*(o*s-a*n),d=2*(a*t-r*s),g=2*(r*n-o*t);return this.x=t+l*u+o*g-a*d,this.y=n+l*d+a*u-r*g,this.z=s+l*g+r*d-o*u,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=sn(this.x,e.x,t.x),this.y=sn(this.y,e.y,t.y),this.z=sn(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=sn(this.x,e,t),this.y=sn(this.y,e,t),this.z=sn(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(sn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Eh.copy(this).projectOnVector(e),this.sub(Eh)}reflect(e){return this.sub(Eh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(sn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Dd.prototype.isVector3=!0;var se=Dd,Eh=new se,rp=new Un,Nd=class Nd{constructor(e,t,n,s,r,o,a,l,u){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,u)}set(e,t,n,s,r,o,a,l,u){let d=this.elements;return d[0]=e,d[1]=s,d[2]=a,d[3]=t,d[4]=r,d[5]=l,d[6]=n,d[7]=o,d[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],u=n[1],d=n[4],g=n[7],f=n[2],x=n[5],_=n[8],y=s[0],h=s[3],c=s[6],v=s[1],w=s[4],S=s[7],M=s[2],b=s[5],m=s[8];return r[0]=o*y+a*v+l*M,r[3]=o*h+a*w+l*b,r[6]=o*c+a*S+l*m,r[1]=u*y+d*v+g*M,r[4]=u*h+d*w+g*b,r[7]=u*c+d*S+g*m,r[2]=f*y+x*v+_*M,r[5]=f*h+x*w+_*b,r[8]=f*c+x*S+_*m,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],u=e[7],d=e[8];return t*o*d-t*a*u-n*r*d+n*a*l+s*r*u-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],u=e[7],d=e[8],g=d*o-a*u,f=a*l-d*r,x=u*r-o*l,_=t*g+n*f+s*x;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/_;return e[0]=g*y,e[1]=(s*u-d*n)*y,e[2]=(a*n-s*o)*y,e[3]=f*y,e[4]=(d*t-s*l)*y,e[5]=(s*r-a*t)*y,e[6]=x*y,e[7]=(n*l-u*t)*y,e[8]=(o*t-n*r)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),u=Math.sin(r);return this.set(n*l,n*u,-n*(l*o+u*a)+o+e,-s*u,s*l,-s*(-u*o+l*a)+a+t,0,0,1),this}scale(e,t){return xs("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Th.makeScale(e,t)),this}rotate(e){return xs("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Th.makeRotation(-e)),this}translate(e,t){return xs("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Th.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Nd.prototype.isMatrix3=!0;var qt=Nd,Th=new qt,op=new qt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ap=new qt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function wg(){let i={enabled:!0,workingColorSpace:Br,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===_n&&(s.r=Vs(s.r),s.g=Vs(s.g),s.b=Vs(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===_n&&(s.r=ko(s.r),s.g=ko(s.g),s.b=ko(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Xs?Ta:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Br]:{primaries:e,whitePoint:n,transfer:Ta,toXYZ:op,fromXYZ:ap,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Oi},outputColorSpaceConfig:{drawingBufferColorSpace:Oi}},[Oi]:{primaries:e,whitePoint:n,transfer:_n,toXYZ:op,fromXYZ:ap,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Oi}}}),i}var nn=wg();function Vs(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ko(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var wo,xc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{wo===void 0&&(wo=Ho("canvas")),wo.width=e.width,wo.height=e.height;let s=wo.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=wo}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ho("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Vs(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Vs(t[n]/255)*255):t[n]=Vs(t[n]);return{data:t,width:e.width,height:e.height}}else return Gt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Eg=0,Go=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Eg++}),this.uuid=Qa(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Ah(s[o].image)):r.push(Ah(s[o]))}else r=Ah(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Ah(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?xc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Gt("Texture: Unable to serialize Texture."),{})}var Tg=0,Rh=new se,_i=class i extends vs{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=gs,s=gs,r=zn,o=ws,a=yi,l=zi,u=i.DEFAULT_ANISOTROPY,d=Xs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Tg++}),this.uuid=Qa(),this.name="",this.source=new Go(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=u,this.format=a,this.internalFormat=null,this.type=l,this.offset=new rn(0,0),this.repeat=new rn(1,1),this.center=new rn(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new qt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Rh).x}get height(){return this.source.getSize(Rh).y}get depth(){return this.source.getSize(Rh).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Gt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Gt(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==dd)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case or:e.x=e.x-Math.floor(e.x);break;case gs:e.x=e.x<0?0:1;break;case pc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case or:e.y=e.y-Math.floor(e.y);break;case gs:e.y=e.y<0?0:1;break;case pc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};_i.DEFAULT_IMAGE=null;_i.DEFAULT_MAPPING=dd;_i.DEFAULT_ANISOTROPY=1;var Ud=class Ud{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=sn(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,u=l[0],d=l[4],g=l[8],f=l[1],x=l[5],_=l[9],y=l[2],h=l[6],c=l[10];if(Math.abs(d-f)<.01&&Math.abs(g-y)<.01&&Math.abs(_-h)<.01){if(Math.abs(d+f)<.1&&Math.abs(g+y)<.1&&Math.abs(_+h)<.1&&Math.abs(u+x+c-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let w=(u+1)/2,S=(x+1)/2,M=(c+1)/2,b=(d+f)/4,m=(g+y)/4,E=(_+h)/4;return w>S&&w>M?w<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(w),s=b/n,r=m/n):S>M?S<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),n=b/s,r=E/s):M<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(M),n=m/r,s=E/r),this.set(n,s,r,t),this}let v=Math.sqrt((h-_)*(h-_)+(g-y)*(g-y)+(f-d)*(f-d));return Math.abs(v)<.001&&(v=1),this.x=(h-_)/v,this.y=(g-y)/v,this.z=(f-d)/v,this.w=Math.acos((u+x+c-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=sn(this.x,e.x,t.x),this.y=sn(this.y,e.y,t.y),this.z=sn(this.z,e.z,t.z),this.w=sn(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=sn(this.x,e,t),this.y=sn(this.y,e,t),this.z=sn(this.z,e,t),this.w=sn(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(sn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Ud.prototype.isVector4=!0;var En=Ud,_c=class extends vs{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:zn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new En(0,0,e,t),this.scissorTest=!1,this.viewport=new En(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new _i({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:zn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=e,l.height=t,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Go(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},vi=class extends _c{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Ra=class extends _i{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=An,this.minFilter=An,this.wrapR=gs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var vc=class extends _i{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=An,this.minFilter=An,this.wrapR=gs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Bc=class Bc{constructor(e,t,n,s,r,o,a,l,u,d,g,f,x,_,y,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,u,d,g,f,x,_,y,h)}set(e,t,n,s,r,o,a,l,u,d,g,f,x,_,y,h){let c=this.elements;return c[0]=e,c[4]=t,c[8]=n,c[12]=s,c[1]=r,c[5]=o,c[9]=a,c[13]=l,c[2]=u,c[6]=d,c[10]=g,c[14]=f,c[3]=x,c[7]=_,c[11]=y,c[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Bc().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Eo.setFromMatrixColumn(e,0).length(),r=1/Eo.setFromMatrixColumn(e,1).length(),o=1/Eo.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),u=Math.sin(s),d=Math.cos(r),g=Math.sin(r);if(e.order==="XYZ"){let f=o*d,x=o*g,_=a*d,y=a*g;t[0]=l*d,t[4]=-l*g,t[8]=u,t[1]=x+_*u,t[5]=f-y*u,t[9]=-a*l,t[2]=y-f*u,t[6]=_+x*u,t[10]=o*l}else if(e.order==="YXZ"){let f=l*d,x=l*g,_=u*d,y=u*g;t[0]=f+y*a,t[4]=_*a-x,t[8]=o*u,t[1]=o*g,t[5]=o*d,t[9]=-a,t[2]=x*a-_,t[6]=y+f*a,t[10]=o*l}else if(e.order==="ZXY"){let f=l*d,x=l*g,_=u*d,y=u*g;t[0]=f-y*a,t[4]=-o*g,t[8]=_+x*a,t[1]=x+_*a,t[5]=o*d,t[9]=y-f*a,t[2]=-o*u,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let f=o*d,x=o*g,_=a*d,y=a*g;t[0]=l*d,t[4]=_*u-x,t[8]=f*u+y,t[1]=l*g,t[5]=y*u+f,t[9]=x*u-_,t[2]=-u,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let f=o*l,x=o*u,_=a*l,y=a*u;t[0]=l*d,t[4]=y-f*g,t[8]=_*g+x,t[1]=g,t[5]=o*d,t[9]=-a*d,t[2]=-u*d,t[6]=x*g+_,t[10]=f-y*g}else if(e.order==="XZY"){let f=o*l,x=o*u,_=a*l,y=a*u;t[0]=l*d,t[4]=-g,t[8]=u*d,t[1]=f*g+y,t[5]=o*d,t[9]=x*g-_,t[2]=_*g-x,t[6]=a*d,t[10]=y*g+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Ag,e,Rg)}lookAt(e,t,n){let s=this.elements;return Ui.subVectors(e,t),Ui.lengthSq()===0&&(Ui.z=1),Ui.normalize(),nr.crossVectors(n,Ui),nr.lengthSq()===0&&(Math.abs(n.z)===1?Ui.x+=1e-4:Ui.z+=1e-4,Ui.normalize(),nr.crossVectors(n,Ui)),nr.normalize(),Ll.crossVectors(Ui,nr),s[0]=nr.x,s[4]=Ll.x,s[8]=Ui.x,s[1]=nr.y,s[5]=Ll.y,s[9]=Ui.y,s[2]=nr.z,s[6]=Ll.z,s[10]=Ui.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],u=n[12],d=n[1],g=n[5],f=n[9],x=n[13],_=n[2],y=n[6],h=n[10],c=n[14],v=n[3],w=n[7],S=n[11],M=n[15],b=s[0],m=s[4],E=s[8],T=s[12],P=s[1],U=s[5],z=s[9],L=s[13],I=s[2],N=s[6],q=s[10],F=s[14],X=s[3],G=s[7],k=s[11],ae=s[15];return r[0]=o*b+a*P+l*I+u*X,r[4]=o*m+a*U+l*N+u*G,r[8]=o*E+a*z+l*q+u*k,r[12]=o*T+a*L+l*F+u*ae,r[1]=d*b+g*P+f*I+x*X,r[5]=d*m+g*U+f*N+x*G,r[9]=d*E+g*z+f*q+x*k,r[13]=d*T+g*L+f*F+x*ae,r[2]=_*b+y*P+h*I+c*X,r[6]=_*m+y*U+h*N+c*G,r[10]=_*E+y*z+h*q+c*k,r[14]=_*T+y*L+h*F+c*ae,r[3]=v*b+w*P+S*I+M*X,r[7]=v*m+w*U+S*N+M*G,r[11]=v*E+w*z+S*q+M*k,r[15]=v*T+w*L+S*F+M*ae,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],u=e[13],d=e[2],g=e[6],f=e[10],x=e[14],_=e[3],y=e[7],h=e[11],c=e[15],v=l*x-u*f,w=a*x-u*g,S=a*f-l*g,M=o*x-u*d,b=o*f-l*d,m=o*g-a*d;return t*(y*v-h*w+c*S)-n*(_*v-h*M+c*b)+s*(_*w-y*M+c*m)-r*(_*S-y*b+h*m)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],a=e[9],l=e[2],u=e[6],d=e[10];return t*(o*d-a*u)-n*(r*d-a*l)+s*(r*u-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],u=e[7],d=e[8],g=e[9],f=e[10],x=e[11],_=e[12],y=e[13],h=e[14],c=e[15],v=t*a-n*o,w=t*l-s*o,S=t*u-r*o,M=n*l-s*a,b=n*u-r*a,m=s*u-r*l,E=d*y-g*_,T=d*h-f*_,P=d*c-x*_,U=g*h-f*y,z=g*c-x*y,L=f*c-x*h,I=v*L-w*z+S*U+M*P-b*T+m*E;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let N=1/I;return e[0]=(a*L-l*z+u*U)*N,e[1]=(s*z-n*L-r*U)*N,e[2]=(y*m-h*b+c*M)*N,e[3]=(f*b-g*m-x*M)*N,e[4]=(l*P-o*L-u*T)*N,e[5]=(t*L-s*P+r*T)*N,e[6]=(h*S-_*m-c*w)*N,e[7]=(d*m-f*S+x*w)*N,e[8]=(o*z-a*P+u*E)*N,e[9]=(n*P-t*z-r*E)*N,e[10]=(_*b-y*S+c*v)*N,e[11]=(g*S-d*b-x*v)*N,e[12]=(a*T-o*U-l*E)*N,e[13]=(t*U-n*T+s*E)*N,e[14]=(y*w-_*M-h*v)*N,e[15]=(d*M-g*w+f*v)*N,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,u=r*o,d=r*a;return this.set(u*o+n,u*a-s*l,u*l+s*a,0,u*a+s*l,d*a+n,d*l-s*o,0,u*l-s*a,d*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,u=r+r,d=o+o,g=a+a,f=r*u,x=r*d,_=r*g,y=o*d,h=o*g,c=a*g,v=l*u,w=l*d,S=l*g,M=n.x,b=n.y,m=n.z;return s[0]=(1-(y+c))*M,s[1]=(x+S)*M,s[2]=(_-w)*M,s[3]=0,s[4]=(x-S)*b,s[5]=(1-(f+c))*b,s[6]=(h+v)*b,s[7]=0,s[8]=(_+w)*m,s[9]=(h-v)*m,s[10]=(1-(f+y))*m,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=Eo.set(s[0],s[1],s[2]).length(),a=Eo.set(s[4],s[5],s[6]).length(),l=Eo.set(s[8],s[9],s[10]).length();r<0&&(o=-o),ji.copy(this);let u=1/o,d=1/a,g=1/l;return ji.elements[0]*=u,ji.elements[1]*=u,ji.elements[2]*=u,ji.elements[4]*=d,ji.elements[5]*=d,ji.elements[6]*=d,ji.elements[8]*=g,ji.elements[9]*=g,ji.elements[10]*=g,t.setFromRotationMatrix(ji),n.x=o,n.y=a,n.z=l,this}makePerspective(e,t,n,s,r,o,a=Zi,l=!1){let u=this.elements,d=2*r/(t-e),g=2*r/(n-s),f=(t+e)/(t-e),x=(n+s)/(n-s),_,y;if(l)_=r/(o-r),y=o*r/(o-r);else if(a===Zi)_=-(o+r)/(o-r),y=-2*o*r/(o-r);else if(a===Aa)_=-o/(o-r),y=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return u[0]=d,u[4]=0,u[8]=f,u[12]=0,u[1]=0,u[5]=g,u[9]=x,u[13]=0,u[2]=0,u[6]=0,u[10]=_,u[14]=y,u[3]=0,u[7]=0,u[11]=-1,u[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=Zi,l=!1){let u=this.elements,d=2/(t-e),g=2/(n-s),f=-(t+e)/(t-e),x=-(n+s)/(n-s),_,y;if(l)_=1/(o-r),y=o/(o-r);else if(a===Zi)_=-2/(o-r),y=-(o+r)/(o-r);else if(a===Aa)_=-1/(o-r),y=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return u[0]=d,u[4]=0,u[8]=0,u[12]=f,u[1]=0,u[5]=g,u[9]=0,u[13]=x,u[2]=0,u[6]=0,u[10]=_,u[14]=y,u[3]=0,u[7]=0,u[11]=0,u[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};Bc.prototype.isMatrix4=!0;var ln=Bc,Eo=new se,ji=new ln,Ag=new se(0,0,0),Rg=new se(1,1,1),nr=new se,Ll=new se,Ui=new se,lp=new ln,cp=new Un,Ei=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],u=s[5],d=s[9],g=s[2],f=s[6],x=s[10];switch(t){case"XYZ":this._y=Math.asin(sn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-d,x),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,u),this._z=0);break;case"YXZ":this._x=Math.asin(-sn(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(a,x),this._z=Math.atan2(l,u)):(this._y=Math.atan2(-g,r),this._z=0);break;case"ZXY":this._x=Math.asin(sn(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-g,x),this._z=Math.atan2(-o,u)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-sn(g,-1,1)),Math.abs(g)<.9999999?(this._x=Math.atan2(f,x),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,u));break;case"YZX":this._z=Math.asin(sn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,u),this._y=Math.atan2(-g,r)):(this._x=0,this._y=Math.atan2(a,x));break;case"XZY":this._z=Math.asin(-sn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,u),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-d,x),this._y=0);break;default:Gt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return lp.makeRotationFromQuaternion(e),this.setFromRotationMatrix(lp,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return cp.setFromEuler(this),this.setFromQuaternion(cp,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ei.DEFAULT_ORDER="XYZ";var Ca=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Cg=0,up=new se,To=new Un,Os=new ln,Dl=new se,va=new se,Pg=new se,Ig=new Un,hp=new se(1,0,0),dp=new se(0,1,0),fp=new se(0,0,1),pp={type:"added"},Lg={type:"removed"},Ao={type:"childadded",child:null},Ch={type:"childremoved",child:null},Ph=!0,Ih=!0,ys=class i extends vs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Cg++}),this.uuid=Qa(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new se,t=new Ei,n=new Un,s=new se(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ln},normalMatrix:{value:new qt}}),this.matrix=new ln,this.matrixWorld=new ln,this.matrixAutoUpdate=Ph,this.matrixWorldAutoUpdate=Ih,this.matrixWorldNeedsUpdate=!1,this.layers=new Ca,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return To.setFromAxisAngle(e,t),this.quaternion.multiply(To),this}rotateOnWorldAxis(e,t){return To.setFromAxisAngle(e,t),this.quaternion.premultiply(To),this}rotateX(e){return this.rotateOnAxis(hp,e)}rotateY(e){return this.rotateOnAxis(dp,e)}rotateZ(e){return this.rotateOnAxis(fp,e)}translateOnAxis(e,t){return up.copy(e).applyQuaternion(this.quaternion),this.position.add(up.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(hp,e)}translateY(e){return this.translateOnAxis(dp,e)}translateZ(e){return this.translateOnAxis(fp,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Os.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Dl.copy(e):Dl.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),va.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Os.lookAt(va,Dl,this.up):Os.lookAt(Dl,va,this.up),this.quaternion.setFromRotationMatrix(Os),s&&(Os.extractRotation(s.matrixWorld),To.setFromRotationMatrix(Os),this.quaternion.premultiply(To.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(zt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(pp),Ao.child=e,this.dispatchEvent(Ao),Ao.child=null):zt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Lg),Ch.child=e,this.dispatchEvent(Ch),Ch.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Os.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Os.multiply(e.parent.matrixWorld)),e.applyMatrix4(Os),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(pp),Ao.child=e,this.dispatchEvent(Ao),Ao.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(va,e,Pg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(va,Ig,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let u=0,d=l.length;u<d;u++){let g=l[u];r(e.shapes,g)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,u=this.material.length;l<u;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),u=o(e.textures),d=o(e.images),g=o(e.shapes),f=o(e.skeletons),x=o(e.animations),_=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),u.length>0&&(n.textures=u),d.length>0&&(n.images=d),g.length>0&&(n.shapes=g),f.length>0&&(n.skeletons=f),x.length>0&&(n.animations=x),_.length>0&&(n.nodes=_)}return n.object=s,n;function o(a){let l=[];for(let u in a){let d=a[u];delete d.metadata,l.push(d)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return xs('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ph}static set DEFAULT_MATRIX_AUTO_UPDATE(e){xs('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ph=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return xs('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ih}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){xs('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ih=e}};ys.DEFAULT_UP=new se(0,1,0);var gt=class extends ys{constructor(){super(),this.isGroup=!0,this.type="Group"}},Dg={type:"move"},Wo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new gt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new gt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new se,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new se),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new gt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new se,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new se,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,u=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(u&&e.hand){o=!0;for(let y of e.hand.values()){let h=t.getJointPose(y,n),c=this._getHandJoint(u,y);h!==null&&(c.matrix.fromArray(h.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,c.jointRadius=h.radius),c.visible=h!==null}let d=u.joints["index-finger-tip"],g=u.joints["thumb-tip"],f=d.position.distanceTo(g.position),x=.02,_=.005;u.inputState.pinching&&f>x+_?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!u.inputState.pinching&&f<=x-_&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Dg)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),u!==null&&(u.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new gt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},u0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},es={h:0,s:0,l:0},Dr={h:0,s:0,l:0};function Lh(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var hn=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Oi){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,nn.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=nn.workingColorSpace){return this.r=e,this.g=t,this.b=n,nn.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=nn.workingColorSpace){if(e=Mg(e,1),t=sn(t,0,1),n=sn(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Lh(o,r,e+1/3),this.g=Lh(o,r,e),this.b=Lh(o,r,e-1/3)}return nn.colorSpaceToWorking(this,s),this}setStyle(e,t=Oi){function n(r){r!==void 0&&parseFloat(r)<1&&Gt("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Gt("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);Gt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Oi){let n=u0[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Gt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Vs(e.r),this.g=Vs(e.g),this.b=Vs(e.b),this}copyLinearToSRGB(e){return this.r=ko(e.r),this.g=ko(e.g),this.b=ko(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Oi){return nn.workingToColorSpace(fi.copy(this),e),Math.round(sn(fi.r*255,0,255))*65536+Math.round(sn(fi.g*255,0,255))*256+Math.round(sn(fi.b*255,0,255))}getHexString(e=Oi){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=nn.workingColorSpace){nn.workingToColorSpace(fi.copy(this),t);let n=fi.r,s=fi.g,r=fi.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,u,d=(a+o)/2;if(a===o)l=0,u=0;else{let g=o-a;switch(u=d<=.5?g/(o+a):g/(2-o-a),o){case n:l=(s-r)/g+(s<r?6:0);break;case s:l=(r-n)/g+2;break;case r:l=(n-s)/g+4;break}l/=6}return e.h=l,e.s=u,e.l=d,e}getRGB(e,t=nn.workingColorSpace){return nn.workingToColorSpace(fi.copy(this),t),e.r=fi.r,e.g=fi.g,e.b=fi.b,e}getStyle(e=Oi){nn.workingToColorSpace(fi.copy(this),e);let t=fi.r,n=fi.g,s=fi.b;return e!==Oi?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(es),this.setHSL(es.h+e,es.s+t,es.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(es),e.getHSL(Dr),es.s===0&&(es.h=Dr.h),Dr.s===0&&(Dr.h=es.h);let n=wh(es.h,Dr.h,t),s=wh(es.s,Dr.s,t),r=wh(es.l,Dr.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},fi=new hn;hn.NAMES=u0;var kr=class extends ys{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ei,this.environmentIntensity=1,this.environmentRotation=new Ei,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},ts=new se,Bs=new se,Dh=new se,ks=new se,Ro=new se,Co=new se,mp=new se,Nh=new se,Uh=new se,Fh=new se,Oh=new En,Bh=new En,kh=new En,Pa=class i{constructor(e=new se,t=new se,n=new se){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),ts.subVectors(e,t),s.cross(ts);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){ts.subVectors(s,t),Bs.subVectors(n,t),Dh.subVectors(e,t);let o=ts.dot(ts),a=ts.dot(Bs),l=ts.dot(Dh),u=Bs.dot(Bs),d=Bs.dot(Dh),g=o*u-a*a;if(g===0)return r.set(0,0,0),null;let f=1/g,x=(u*l-a*d)*f,_=(o*d-a*l)*f;return r.set(1-x-_,_,x)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,ks)===null?!1:ks.x>=0&&ks.y>=0&&ks.x+ks.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,ks)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ks.x),l.addScaledVector(o,ks.y),l.addScaledVector(a,ks.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return Oh.setScalar(0),Bh.setScalar(0),kh.setScalar(0),Oh.fromBufferAttribute(e,t),Bh.fromBufferAttribute(e,n),kh.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Oh,r.x),o.addScaledVector(Bh,r.y),o.addScaledVector(kh,r.z),o}static isFrontFacing(e,t,n,s){return ts.subVectors(n,t),Bs.subVectors(e,t),ts.cross(Bs).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ts.subVectors(this.c,this.b),Bs.subVectors(this.a,this.b),ts.cross(Bs).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;Ro.subVectors(s,n),Co.subVectors(r,n),Nh.subVectors(e,n);let l=Ro.dot(Nh),u=Co.dot(Nh);if(l<=0&&u<=0)return t.copy(n);Uh.subVectors(e,s);let d=Ro.dot(Uh),g=Co.dot(Uh);if(d>=0&&g<=d)return t.copy(s);let f=l*g-d*u;if(f<=0&&l>=0&&d<=0&&l-d>0)return o=l/(l-d),t.copy(n).addScaledVector(Ro,o);Fh.subVectors(e,r);let x=Ro.dot(Fh),_=Co.dot(Fh);if(_>=0&&x<=_)return t.copy(r);let y=x*u-l*_;if(y<=0&&u>=0&&_<=0)return a=u/(u-_),t.copy(n).addScaledVector(Co,a);let h=d*_-x*g;if(h<=0&&g-d>=0&&x-_>=0)return mp.subVectors(r,s),a=(g-d)/(g-d+(x-_)),t.copy(s).addScaledVector(mp,a);let c=1/(h+y+f);return o=y*c,a=f*c,t.copy(n).addScaledVector(Ro,o).addScaledVector(Co,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Ms=class{constructor(e=new se(1/0,1/0,1/0),t=new se(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ns.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ns.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ns.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,ns):ns.fromBufferAttribute(r,o),ns.applyMatrix4(e.matrixWorld),this.expandByPoint(ns);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Nl.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Nl.copy(n.boundingBox)),Nl.applyMatrix4(e.matrixWorld),this.union(Nl)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,ns),ns.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(ya),Ul.subVectors(this.max,ya),Po.subVectors(e.a,ya),Io.subVectors(e.b,ya),Lo.subVectors(e.c,ya),!zh(Ng,Po,Io,Lo,Ul)))return!1;ir.subVectors(Io,Po),sr.subVectors(Lo,Io),Nr.subVectors(Po,Lo);let t=[0,-ir.z,ir.y,0,-sr.z,sr.y,0,-Nr.z,Nr.y,ir.z,0,-ir.x,sr.z,0,-sr.x,Nr.z,0,-Nr.x,-ir.y,ir.x,0,-sr.y,sr.x,0,-Nr.y,Nr.x,0];return zh(t,Po,Io,Lo,Ul)?(Fl.crossVectors(ir,sr),t=[Fl.x,Fl.y,Fl.z],zh(t,Po,Io,Lo,Ul)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ns).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ns).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(zs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),zs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),zs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),zs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),zs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),zs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),zs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),zs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(zs),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},zs=[new se,new se,new se,new se,new se,new se,new se,new se],ns=new se,Nl=new Ms,Po=new se,Io=new se,Lo=new se,ir=new se,sr=new se,Nr=new se,ya=new se,Ul=new se,Fl=new se,Ur=new se,Ng=[1,0,0,0,1,0,0,0,1];function zh(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Ur.fromArray(i,r);let a=s.x*Math.abs(Ur.x)+s.y*Math.abs(Ur.y)+s.z*Math.abs(Ur.z),l=e.dot(Ur),u=t.dot(Ur),d=n.dot(Ur);if(Math.max(-Math.max(l,u,d),Math.min(l,u,d))>a)return!1}return!0}var qn=new se,Ol=new rn,Ug=0,Tn=class extends vs{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ug++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=r0,this.updateRanges=[],this.gpuType=Hi,this.version=0,this._normalizationScale=e!==void 0?Ad(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ol.fromBufferAttribute(this,t),Ol.applyMatrix3(e),this.setXY(t,Ol.x,Ol.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)qn.fromBufferAttribute(this,t),qn.applyMatrix3(e),this.setXYZ(t,qn.x,qn.y,qn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)qn.fromBufferAttribute(this,t),qn.applyMatrix4(e),this.setXYZ(t,qn.x,qn.y,qn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)qn.fromBufferAttribute(this,t),qn.applyNormalMatrix(e),this.setXYZ(t,qn.x,qn.y,qn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)qn.fromBufferAttribute(this,t),qn.transformDirection(e),this.setXYZ(t,qn.x,qn.y,qn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Sg(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):bg(e,this.array)}};var Ia=class extends Tn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var La=class extends Tn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var si=class extends Tn{constructor(e,t,n){super(new Float32Array(e),t,n)}},Fg=new Ms,Ma=new se,Hh=new se,ar=class{constructor(e=new se,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Fg.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ma.subVectors(e,this.center);let t=Ma.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Ma,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Hh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ma.copy(e.center).add(Hh)),this.expandByPoint(Ma.copy(e.center).sub(Hh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Og=0,$i=new ln,Vh=new ys,Do=new se,Fi=new Ms,Sa=new Ms,ps=new se,Bl=new se,kl=new se,jn=class i extends vs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Og++}),this.uuid=Qa(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(_g(e)?La:Ia)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new qt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return $i.makeRotationFromQuaternion(e),this.applyMatrix4($i),this}rotateX(e){return $i.makeRotationX(e),this.applyMatrix4($i),this}rotateY(e){return $i.makeRotationY(e),this.applyMatrix4($i),this}rotateZ(e){return $i.makeRotationZ(e),this.applyMatrix4($i),this}translate(e,t,n){return $i.makeTranslation(e,t,n),this.applyMatrix4($i),this}scale(e,t,n){return $i.makeScale(e,t,n),this.applyMatrix4($i),this}lookAt(e){return Vh.lookAt(e),Vh.updateMatrix(),this.applyMatrix4(Vh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Do).negate(),this.translate(Do.x,Do.y,Do.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new si(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Gt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ms);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){zt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new se(-1/0,-1/0,-1/0),new se(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Fi.setFromBufferAttribute(r),this.morphTargetsRelative?(Bl.addVectors(this.boundingBox.min,Fi.min),kl.addVectors(this.boundingBox.max,Fi.max),this.boundingBox.expandByPoint(Bl),this.boundingBox.expandByPoint(kl)):(this.boundingBox.expandByPoint(Fi.min),this.boundingBox.expandByPoint(Fi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&zt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ar);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){zt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new se,1/0);return}if(e){let n=this.boundingSphere.center;if(Fi.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Sa.setFromBufferAttribute(a),this.morphTargetsRelative?(Bl.addVectors(Fi.min,Sa.min),kl.addVectors(Fi.max,Sa.max),Fi.expandByPoint(Bl),Fi.expandByPoint(kl)):(Fi.expandByPoint(Sa.min),Fi.expandByPoint(Sa.max))}Fi.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)ps.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(ps));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let u=0,d=a.count;u<d;u++)ps.fromBufferAttribute(a,u),l&&(Do.fromBufferAttribute(e,u),ps.add(Do)),s=Math.max(s,n.distanceToSquared(ps))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&zt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){zt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Tn(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],u=new Uint8Array(n.count);for(let T=0;T<n.count;T++)a[T]=new se,l[T]=new se;let d=new se,g=new se,f=new se,x=new rn,_=new rn,y=new rn,h=new se,c=new se;function v(T,P,U){u[T]=u[P]=u[U]=1,d.fromBufferAttribute(n,T),g.fromBufferAttribute(n,P),f.fromBufferAttribute(n,U),x.fromBufferAttribute(r,T),_.fromBufferAttribute(r,P),y.fromBufferAttribute(r,U),g.sub(d),f.sub(d),_.sub(x),y.sub(x);let z=1/(_.x*y.y-y.x*_.y);isFinite(z)&&(h.copy(g).multiplyScalar(y.y).addScaledVector(f,-_.y).multiplyScalar(z),c.copy(f).multiplyScalar(_.x).addScaledVector(g,-y.x).multiplyScalar(z),a[T].add(h),a[P].add(h),a[U].add(h),l[T].add(c),l[P].add(c),l[U].add(c))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let T=0,P=w.length;T<P;++T){let U=w[T],z=U.start,L=U.count;for(let I=z,N=Math.min(e.count,z+L);I<N;I+=3)v(e.getX(I+0),e.getX(I+1),e.getX(I+2))}let S=new se,M=new se,b=new se,m=new se;function E(T){b.fromBufferAttribute(s,T),m.copy(b);let P=a[T];S.copy(P),S.sub(b.multiplyScalar(b.dot(P))).normalize(),S.lengthSq()===0&&(Math.abs(m.x)<.9?S.set(1,0,0):S.set(0,1,0),S.crossVectors(m,S).normalize()),M.crossVectors(m,P);let z=M.dot(l[T])<0?-1:1;o.setXYZW(T,S.x,S.y,S.z,z)}for(let T=0,P=n.count;T<P;++T)u[T]&&E(T);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Tn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,x=n.count;f<x;f++)n.setXYZ(f,0,0,0);let s=new se,r=new se,o=new se,a=new se,l=new se,u=new se,d=new se,g=new se;if(e)for(let f=0,x=e.count;f<x;f+=3){let _=e.getX(f+0),y=e.getX(f+1),h=e.getX(f+2);s.fromBufferAttribute(t,_),r.fromBufferAttribute(t,y),o.fromBufferAttribute(t,h),d.subVectors(o,r),g.subVectors(s,r),d.cross(g),a.fromBufferAttribute(n,_),l.fromBufferAttribute(n,y),u.fromBufferAttribute(n,h),a.add(d),l.add(d),u.add(d),n.setXYZ(_,a.x,a.y,a.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(h,u.x,u.y,u.z)}else for(let f=0,x=t.count;f<x;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),d.subVectors(o,r),g.subVectors(s,r),d.cross(g),n.setXYZ(f+0,d.x,d.y,d.z),n.setXYZ(f+1,d.x,d.y,d.z),n.setXYZ(f+2,d.x,d.y,d.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)ps.fromBufferAttribute(e,t),ps.normalize(),e.setXYZ(t,ps.x,ps.y,ps.z)}toNonIndexed(){function e(a,l){let u=a.array,d=a.itemSize,g=a.normalized,f=new u.constructor(l.length*d),x=0,_=0;for(let y=0,h=l.length;y<h;y++){a.isInterleavedBufferAttribute?x=l[y]*a.data.stride+a.offset:x=l[y]*d;for(let c=0;c<d;c++)f[_++]=u[x++]}return new Tn(f,d,g)}if(this.index===null)return Gt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],u=e(l,n);t.setAttribute(a,u)}let r=this.morphAttributes;for(let a in r){let l=[],u=r[a];for(let d=0,g=u.length;d<g;d++){let f=u[d],x=e(f,n);l.push(x)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let u=o[a];t.addGroup(u.start,u.count,u.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let u in l)l[u]!==void 0&&(e[u]=l[u]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let u=n[l];e.data.attributes[l]=u.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let u=this.morphAttributes[l],d=[];for(let g=0,f=u.length;g<f;g++){let x=u[g];d.push(x.toJSON(e.data))}d.length>0&&(s[l]=d,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let u in s){let d=s[u];this.setAttribute(u,d.clone(t))}let r=e.morphAttributes;for(let u in r){let d=[],g=r[u];for(let f=0,x=g.length;f<x;f++)d.push(g[f].clone(t));this.morphAttributes[u]=d}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let u=0,d=o.length;u<d;u++){let g=o[u];this.addGroup(g.start,g.count,g.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Gh=new se,Bg=new se,kg=new qt,is=class{constructor(e=new se(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Gh.subVectors(n,t).cross(Bg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Gh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||kg.getNormalMatrix(e),s=this.coplanarPoint(Gh).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},zg=0,zr=class extends vs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:zg++}),this.uuid=Qa(),this.name="",this.type="Material",this.blending=Zo,this.side=hr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=nd,this.blendDst=id,this.blendEquation=Wr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new hn(0,0,0),this.blendAlpha=0,this.depthFunc=zo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=jp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=rc,this.stencilZFail=rc,this.stencilZPass=rc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Gt(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Gt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new hn().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new is().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new rn().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new rn().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Hs=new se,Wh=new se,zl=new se,Hl=new se,yc=class{constructor(e=new se,t=new se(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Hs)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Hs.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Hs.copy(this.origin).addScaledVector(this.direction,t),Hs.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Wh.copy(e).add(t).multiplyScalar(.5),zl.copy(t).sub(e).normalize(),Hl.copy(this.origin).sub(Wh);let r=e.distanceTo(t)*.5,o=-this.direction.dot(zl),a=Hl.dot(this.direction),l=-Hl.dot(zl),u=Hl.lengthSq(),d=Math.abs(1-o*o),g,f,x,_;if(d>0)if(g=o*l-a,f=o*a-l,_=r*d,g>=0)if(f>=-_)if(f<=_){let y=1/d;g*=y,f*=y,x=g*(g+o*f+2*a)+f*(o*g+f+2*l)+u}else f=r,g=Math.max(0,-(o*f+a)),x=-g*g+f*(f+2*l)+u;else f=-r,g=Math.max(0,-(o*f+a)),x=-g*g+f*(f+2*l)+u;else f<=-_?(g=Math.max(0,-(-o*r+a)),f=g>0?-r:Math.min(Math.max(-r,-l),r),x=-g*g+f*(f+2*l)+u):f<=_?(g=0,f=Math.min(Math.max(-r,-l),r),x=f*(f+2*l)+u):(g=Math.max(0,-(o*r+a)),f=g>0?r:Math.min(Math.max(-r,-l),r),x=-g*g+f*(f+2*l)+u);else f=o>0?-r:r,g=Math.max(0,-(o*f+a)),x=-g*g+f*(f+2*l)+u;return n&&n.copy(this.origin).addScaledVector(this.direction,g),s&&s.copy(Wh).addScaledVector(zl,f),x}intersectSphere(e,t){if(e.radius<0)return null;Hs.subVectors(e.center,this.origin);let n=Hs.dot(this.direction),s=Hs.dot(Hs)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,u=1/this.direction.x,d=1/this.direction.y,g=1/this.direction.z,f=this.origin;return u>=0?(n=(e.min.x-f.x)*u,s=(e.max.x-f.x)*u):(n=(e.max.x-f.x)*u,s=(e.min.x-f.x)*u),d>=0?(r=(e.min.y-f.y)*d,o=(e.max.y-f.y)*d):(r=(e.max.y-f.y)*d,o=(e.min.y-f.y)*d),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),g>=0?(a=(e.min.z-f.z)*g,l=(e.max.z-f.z)*g):(a=(e.max.z-f.z)*g,l=(e.min.z-f.z)*g),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Hs)!==null}intersectTriangle(e,t,n,s,r){let o=this.origin,a=this.direction,l=a.x,u=a.y,d=a.z,g=e.x-o.x,f=e.y-o.y,x=e.z-o.z,_=t.x-o.x,y=t.y-o.y,h=t.z-o.z,c=n.x-o.x,v=n.y-o.y,w=n.z-o.z,S=Math.abs(l),M=Math.abs(u),b=Math.abs(d),m,E,T,P,U,z,L,I,N,q,F,X;if(S>=M&&S>=b?(T=l,z=g,N=_,X=c,l>=0?(m=u,E=d,P=f,U=x,L=y,I=h,q=v,F=w):(m=d,E=u,P=x,U=f,L=h,I=y,q=w,F=v)):M>=b?(T=u,z=f,N=y,X=v,u>=0?(m=d,E=l,P=x,U=g,L=h,I=_,q=w,F=c):(m=l,E=d,P=g,U=x,L=_,I=h,q=c,F=w)):(T=d,z=x,N=h,X=w,d>=0?(m=l,E=u,P=g,U=f,L=_,I=y,q=c,F=v):(m=u,E=l,P=f,U=g,L=y,I=_,q=v,F=c)),T===0)return null;let G=m/T,k=E/T,ae=1/T,ce=P-G*z,be=U-k*z,j=L-G*N,ve=I-k*N,Te=q-G*X,Le=F-k*X,K=Te*ve-Le*j,p=ce*Le-be*Te,me=j*be-ve*ce;if(s){if(K<0||p<0||me<0)return null}else if((K<0||p<0||me<0)&&(K>0||p>0||me>0))return null;let de=K+p+me;if(de===0)return null;let Ie=ae*(K*z+p*N+me*X);return(de>0?Ie<0:Ie>0)?null:this.at(Ie/de,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Mc=class extends zr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new hn(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ei,this.combine=sd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},gp=new ln,Fr=new yc,Vl=new ar,xp=new se,Gl=new se,Wl=new se,Xl=new se,_p=new se,vp=new se,yp=new se,ql=new rn,Yl=new rn,$l=new rn,Xh=new En,Zl=new En,Mp=new se,Jl=new se,ut=class extends ys{constructor(e=new jn,t=new Mc){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],o=s.morphAttributes[e],a=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(o&&l){Zl.setScalar(0);for(let u=0,d=o.length;u<d;u++){let g=l[u];g!==0&&(Xh.fromBufferAttribute(o[u],t),a?Zl.addScaledVector(Xh,g):Zl.addScaledVector(Xh.sub(n),g))}n.add(Zl)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Vl.copy(n.boundingSphere),Vl.applyMatrix4(r),Fr.copy(e.ray).recast(e.near),!(Vl.containsPoint(Fr.origin)===!1&&(Fr.intersectSphere(Vl,xp)===null||Fr.origin.distanceToSquared(xp)>(e.far-e.near)**2))&&(gp.copy(r).invert(),Fr.copy(e.ray).applyMatrix4(gp),!(n.boundingBox!==null&&Fr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Fr)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,u=r.attributes.uv,d=r.attributes.uv1,g=r.attributes.normal,f=r.groups,x=r.drawRange;if(a!==null)if(Array.isArray(o))for(let _=0,y=f.length;_<y;_++){let h=f[_],c=o[h.materialIndex],v=Math.max(h.start,x.start),w=Math.min(a.count,Math.min(h.start+h.count,x.start+x.count));for(let S=v,M=w;S<M;S+=3){let b=a.getX(S),m=a.getX(S+1),E=a.getX(S+2);s=Kl(this,c,e,n,u,d,g,b,m,E),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=h.materialIndex,t.push(s))}}else{let _=Math.max(0,x.start),y=Math.min(a.count,x.start+x.count);for(let h=_,c=y;h<c;h+=3){let v=a.getX(h),w=a.getX(h+1),S=a.getX(h+2);s=Kl(this,o,e,n,u,d,g,v,w,S),s&&(s.faceIndex=Math.floor(h/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let _=0,y=f.length;_<y;_++){let h=f[_],c=o[h.materialIndex],v=Math.max(h.start,x.start),w=Math.min(l.count,Math.min(h.start+h.count,x.start+x.count));for(let S=v,M=w;S<M;S+=3){let b=S,m=S+1,E=S+2;s=Kl(this,c,e,n,u,d,g,b,m,E),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=h.materialIndex,t.push(s))}}else{let _=Math.max(0,x.start),y=Math.min(l.count,x.start+x.count);for(let h=_,c=y;h<c;h+=3){let v=h,w=h+1,S=h+2;s=Kl(this,o,e,n,u,d,g,v,w,S),s&&(s.faceIndex=Math.floor(h/3),t.push(s))}}}};function Hg(i,e,t,n,s,r,o,a){let l;if(e.side===ci?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===hr,a),l===null)return null;Jl.copy(a),Jl.applyMatrix4(i.matrixWorld);let u=t.ray.origin.distanceTo(Jl);return u<t.near||u>t.far?null:{distance:u,point:Jl.clone(),object:i}}function Kl(i,e,t,n,s,r,o,a,l,u){i.getVertexAttribute("position",a,Gl),i.getVertexAttribute("position",l,Wl),i.getVertexAttribute("position",u,Xl);let d=Hg(i,e,t,n,Gl,Wl,Xl,Mp);if(d){let g=new se;Pa.getBarycoord(Mp,Gl,Wl,Xl,g),s&&(i.getVertexAttribute("uv",a,ql),i.getVertexAttribute("uv",l,Yl),i.getVertexAttribute("uv",u,$l),d.uv=new rn().addScaledVector(ql,g.x).addScaledVector(Yl,g.y).addScaledVector($l,g.z)),r&&(i.getVertexAttribute("uv1",a,ql),i.getVertexAttribute("uv1",l,Yl),i.getVertexAttribute("uv1",u,$l),d.uv1=new rn().addScaledVector(ql,g.x).addScaledVector(Yl,g.y).addScaledVector($l,g.z)),o&&(i.getVertexAttribute("normal",a,_p),i.getVertexAttribute("normal",l,vp),i.getVertexAttribute("normal",u,yp),d.normal=new se().addScaledVector(_p,g.x).addScaledVector(vp,g.y).addScaledVector(yp,g.z),d.normal.dot(n.direction)>0&&d.normal.multiplyScalar(-1));let f={a,b:l,c:u,normal:new se,materialIndex:0};Pa.getNormal(Gl,Wl,Xl,f.normal),d.face=f,d.barycoord=g}return d}var ss=class extends _i{constructor(e=null,t=1,n=1,s,r,o,a,l,u=An,d=An,g,f){super(null,o,a,l,u,d,s,r,g,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Hr=class extends Tn{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},No=new ln,Sp=new ln,Ql=[],bp=new Ms,Vg=new ln,ba=new ut,wa=new ar,Bi=class extends ut{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Hr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Vg)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ms),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,No),bp.copy(e.boundingBox).applyMatrix4(No),this.boundingBox.union(bp)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ar),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,No),wa.copy(e.boundingSphere).applyMatrix4(No),this.boundingSphere.union(wa)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(ba.geometry=this.geometry,ba.material=this.material,ba.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),wa.copy(this.boundingSphere),wa.applyMatrix4(n),e.ray.intersectsSphere(wa)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,No),Sp.multiplyMatrices(n,No),ba.matrixWorld=Sp,ba.raycast(e,Ql);for(let o=0,a=Ql.length;o<a;o++){let l=Ql[o];l.instanceId=r,l.object=this,t.push(l)}Ql.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Hr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ss(new Float32Array(s*this.count),s,this.count,qc,Hi));let r=this.morphTexture.source.data.data,o=0;for(let u=0;u<n.length;u++)o+=n[u];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Or=new ar,Gg=new rn(.5,.5),jl=new se,Vr=class{constructor(e=new is,t=new is,n=new is,s=new is,r=new is,o=new is){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Zi,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],u=r[3],d=r[4],g=r[5],f=r[6],x=r[7],_=r[8],y=r[9],h=r[10],c=r[11],v=r[12],w=r[13],S=r[14],M=r[15];if(s[0].setComponents(u-o,x-d,c-_,M-v).normalize(),s[1].setComponents(u+o,x+d,c+_,M+v).normalize(),s[2].setComponents(u+a,x+g,c+y,M+w).normalize(),s[3].setComponents(u-a,x-g,c-y,M-w).normalize(),n)s[4].setComponents(l,f,h,S).normalize(),s[5].setComponents(u-l,x-f,c-h,M-S).normalize();else if(s[4].setComponents(u-l,x-f,c-h,M-S).normalize(),t===Zi)s[5].setComponents(u+l,x+f,c+h,M+S).normalize();else if(t===Aa)s[5].setComponents(l,f,h,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Or.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Or.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Or)}intersectsSprite(e){Or.center.set(0,0,0);let t=Gg.distanceTo(e.center);return Or.radius=.7071067811865476+t,Or.applyMatrix4(e.matrixWorld),this.intersectsSphere(Or)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(jl.x=s.normal.x>0?e.max.x:e.min.x,jl.y=s.normal.y>0?e.max.y:e.min.y,jl.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(jl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},wp=new ln,Sc=class i{constructor(){this.coordinateSystem=Zi,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];wp.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Vr),n[s].setFromProjectionMatrix(wp,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Vr),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Da=class extends _i{constructor(e=[],t=Ws,n,s,r,o,a,l,u,d){super(e,t,n,s,r,o,a,l,u,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};var Gs=class extends _i{constructor(e,t,n=rs,s,r,o,a=An,l=An,u,d=_s,g=1){if(d!==_s&&d!==Es)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:g};super(f,s,r,o,a,l,d,n,u),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Go(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Na=class extends Gs{constructor(e,t=rs,n=Ws,s,r,o=An,a=An,l,u=_s){let d={width:e,height:e,depth:1},g=[d,d,d,d,d,d];super(e,e,t,n,s,r,o,a,l,u),this.image=g,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Ua=class extends _i{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Xo=class i extends jn{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],u=[],d=[],g=[],f=0,x=0;_("z","y","x",-1,-1,n,t,e,o,r,0),_("z","y","x",1,-1,n,t,-e,o,r,1),_("x","z","y",1,1,e,n,t,s,o,2),_("x","z","y",1,-1,e,n,-t,s,o,3),_("x","y","z",1,-1,e,t,n,s,r,4),_("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new si(u,3)),this.setAttribute("normal",new si(d,3)),this.setAttribute("uv",new si(g,2));function _(y,h,c,v,w,S,M,b,m,E,T){let P=S/m,U=M/E,z=S/2,L=M/2,I=b/2,N=m+1,q=E+1,F=0,X=0,G=new se;for(let k=0;k<q;k++){let ae=k*U-L;for(let ce=0;ce<N;ce++){let be=ce*P-z;G[y]=be*v,G[h]=ae*w,G[c]=I,u.push(G.x,G.y,G.z),G[y]=0,G[h]=0,G[c]=b>0?1:-1,d.push(G.x,G.y,G.z),g.push(ce/m),g.push(1-k/E),F+=1}}for(let k=0;k<E;k++)for(let ae=0;ae<m;ae++){let ce=f+ae+N*k,be=f+ae+N*(k+1),j=f+(ae+1)+N*(k+1),ve=f+(ae+1)+N*k;l.push(ce,be,ve),l.push(be,j,ve),X+=6}a.addGroup(x,X,T),x+=X,f+=F}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Fa=class i extends jn{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],u=new se,d=new rn;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let g=0,f=3;g<=t;g++,f+=3){let x=n+g/t*s;u.x=e*Math.cos(x),u.y=e*Math.sin(x),o.push(u.x,u.y,u.z),a.push(0,0,1),d.x=(o[f]/e+1)/2,d.y=(o[f+1]/e+1)/2,l.push(d.x,d.y)}for(let g=1;g<=t;g++)r.push(g,g+1,0);this.setIndex(r),this.setAttribute("position",new si(o,3)),this.setAttribute("normal",new si(a,3)),this.setAttribute("uv",new si(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}};var Hn=class i extends jn{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),u=a+1,d=l+1,g=e/a,f=t/l,x=[],_=[],y=[],h=[];for(let c=0;c<d;c++){let v=c*f-o;for(let w=0;w<u;w++){let S=w*g-r;_.push(S,-v,0),y.push(0,0,1),h.push(w/a),h.push(1-c/l)}}for(let c=0;c<l;c++)for(let v=0;v<a;v++){let w=v+u*c,S=v+u*(c+1),M=v+1+u*(c+1),b=v+1+u*c;x.push(w,S,b),x.push(S,M,b)}this.setIndex(x),this.setAttribute("position",new si(_,3)),this.setAttribute("normal",new si(y,3)),this.setAttribute("uv",new si(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Oa=class i extends jn{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),u=0,d=[],g=new se,f=new se,x=[],_=[],y=[],h=[];for(let c=0;c<=n;c++){let v=[],w=c/n,S=o+w*a,M=e*Math.cos(S),b=Math.sqrt(e*e-M*M),m=0;c===0&&o===0?m=.5/t:c===n&&l===Math.PI&&(m=-.5/t);for(let E=0;E<=t;E++){let T=E/t,P=s+T*r;g.x=-b*Math.cos(P),g.y=M,g.z=b*Math.sin(P),_.push(g.x,g.y,g.z),f.copy(g).normalize(),y.push(f.x,f.y,f.z),h.push(T+m,1-w),v.push(u++)}d.push(v)}for(let c=0;c<n;c++)for(let v=0;v<t;v++){let w=d[c][v+1],S=d[c][v],M=d[c+1][v],b=d[c+1][v+1];(c!==0||o>0)&&x.push(w,S,b),(c!==n-1||l<Math.PI)&&x.push(S,M,b)}this.setIndex(x),this.setAttribute("position",new si(_,3)),this.setAttribute("normal",new si(y,3)),this.setAttribute("uv",new si(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};function qr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Ep(s))s.isRenderTargetTexture?(Gt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Ep(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function pi(i){let e={};for(let t=0;t<i.length;t++){let n=qr(i[t]);for(let s in n)e[s]=n[s]}return e}function Ep(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Wg(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Rd(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:nn.workingColorSpace}var h0={clone:qr,merge:pi},Xg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,qg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Vn=class extends zr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Xg,this.fragmentShader=qg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=qr(e.uniforms),this.uniformsGroups=Wg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new hn().setHex(s.value);break;case"v2":this.uniforms[n].value=new rn().fromArray(s.value);break;case"v3":this.uniforms[n].value=new se().fromArray(s.value);break;case"v4":this.uniforms[n].value=new En().fromArray(s.value);break;case"m3":this.uniforms[n].value=new qt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ln().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},bc=class extends Vn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var wc=class extends zr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Kp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ec=class extends zr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Uo(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function ec(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var lr=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Tc=class extends lr{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Yh,endingEnd:Yh}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case $h:r=e,a=2*t-n;break;case Zh:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case $h:o=e,l=2*n-t;break;case Zh:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let u=(n-t)*.5,d=this.valueSize;this._weightPrev=u/(t-a),this._weightNext=u/(l-n),this._offsetPrev=r*d,this._offsetNext=o*d}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,u=l-a,d=this._offsetPrev,g=this._offsetNext,f=this._weightPrev,x=this._weightNext,_=(n-t)/(s-t),y=_*_,h=y*_,c=-f*h+2*f*y-f*_,v=(1+f)*h+(-1.5-2*f)*y+(-.5+f)*_+1,w=(-1-x)*h+(1.5+x)*y+.5*_,S=x*h-x*y;for(let M=0;M!==a;++M)r[M]=c*o[d+M]+v*o[u+M]+w*o[l+M]+S*o[g+M];return r}},Ac=class extends lr{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,u=l-a,d=(n-t)/(s-t),g=1-d;for(let f=0;f!==a;++f)r[f]=o[u+f]*g+o[l+f]*d;return r}},Rc=class extends lr{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Cc=class extends lr{interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,u=l-a,d=this.inTangents,g=this.outTangents;if(!d||!g){let _=(n-t)/(s-t),y=1-_;for(let h=0;h!==a;++h)r[h]=o[u+h]*y+o[l+h]*_;return r}let f=a*2,x=e-1;for(let _=0;_!==a;++_){let y=o[u+_],h=o[l+_],c=x*f+_*2,v=g[c],w=g[c+1],S=e*f+_*2,M=d[S],b=d[S+1],m=$g(n,t,v,M,s);r[_]=d0(m,y,w,b,h)}return r}};function d0(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function Yg(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function $g(i,e,t,n,s){let r=(i-e)/(s-e);for(let o=0;o<8;o++){let a=d0(r,e,t,n,s)-i;if(Math.abs(a)<1e-10)break;let l=Yg(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var ki=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Uo(t,this.TimeBufferType),this.values=Uo(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Uo(e.times,Array),values:Uo(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),ec(e.settings)&&(n.settings={inTangents:Uo(e.settings.inTangents,Array),outTangents:Uo(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Rc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ac(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Tc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Cc(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Ea:t=this.InterpolantFactoryMethodDiscrete;break;case mc:t=this.InterpolantFactoryMethodLinear;break;case sc:t=this.InterpolantFactoryMethodSmooth;break;case qh:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Gt("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ea;case this.InterpolantFactoryMethodLinear:return mc;case this.InterpolantFactoryMethodSmooth:return sc;case this.InterpolantFactoryMethodBezier:return qh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;ec(this.settings)&&(Tp(this.settings.inTangents,e),Tp(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;ec(this.settings)&&(Ap(this.settings.inTangents,e),Ap(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(zt("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(zt("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){zt("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){zt("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&yg(s))for(let a=0,l=s.length;a!==l;++a){let u=s[a];if(isNaN(u)){zt("KeyframeTrack: Value is not a valid number.",this,a,u),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===sc,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,u=e[a],d=e[a+1];if(u!==d&&(a!==1||u!==e[0]))if(s)l=!0;else{let g=a*n,f=g-n,x=g+n;for(let _=0;_!==n;++_){let y=t[g+_];if(y!==t[f+_]||y!==t[x+_]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let g=a*n,f=o*n;for(let x=0;x!==n;++x)t[f+x]=t[g+x]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,u=0;u!==n;++u)t[l+u]=t[a+u];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,ec(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Tp(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Ap(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}ki.prototype.ValueTypeName="";ki.prototype.TimeBufferType=Float32Array;ki.prototype.ValueBufferType=Float32Array;ki.prototype.DefaultInterpolation=mc;var cr=class extends ki{constructor(e,t,n){super(e,t,n)}};cr.prototype.ValueTypeName="bool";cr.prototype.ValueBufferType=Array;cr.prototype.DefaultInterpolation=Ea;cr.prototype.InterpolantFactoryMethodLinear=void 0;cr.prototype.InterpolantFactoryMethodSmooth=void 0;var Pc=class extends ki{constructor(e,t,n,s){super(e,t,n,s)}};Pc.prototype.ValueTypeName="color";var Ic=class extends ki{constructor(e,t,n,s){super(e,t,n,s)}};Ic.prototype.ValueTypeName="number";var Lc=class extends lr{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),u=e*a;for(let d=u+a;u!==d;u+=4)Un.slerpFlat(r,0,o,u-a,o,u,l);return r}},Ba=class extends ki{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Lc(this.times,this.values,this.getValueSize(),e)}};Ba.prototype.ValueTypeName="quaternion";Ba.prototype.InterpolantFactoryMethodSmooth=void 0;var ur=class extends ki{constructor(e,t,n){super(e,t,n)}};ur.prototype.ValueTypeName="string";ur.prototype.ValueBufferType=Array;ur.prototype.DefaultInterpolation=Ea;ur.prototype.InterpolantFactoryMethodLinear=void 0;ur.prototype.InterpolantFactoryMethodSmooth=void 0;var Dc=class extends ki{constructor(e,t,n,s){super(e,t,n,s)}};Dc.prototype.ValueTypeName="vector";var oc={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(Rp(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!Rp(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Rp(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Nc=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,u=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(d){a++,r===!1&&s.onStart!==void 0&&s.onStart(d,o,a),r=!0},this.itemEnd=function(d){o++,s.onProgress!==void 0&&s.onProgress(d,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(d){s.onError!==void 0&&s.onError(d)},this.resolveURL=function(d){return d=d.normalize("NFC"),l?l(d):d},this.setURLModifier=function(d){return l=d,this},this.addHandler=function(d,g){return u.push(d,g),this},this.removeHandler=function(d){let g=u.indexOf(d);return g!==-1&&u.splice(g,2),this},this.getHandler=function(d){for(let g=0,f=u.length;g<f;g+=2){let x=u[g],_=u[g+1];if(x.global&&(x.lastIndex=0),x.test(d))return _}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},f0=new Nc,qo=class{constructor(e){this.manager=e!==void 0?e:f0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};qo.DEFAULT_MATERIAL_NAME="__DEFAULT";var Fo=new WeakMap,Uc=class extends qo{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=oc.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let g=Fo.get(o);g===void 0&&(g=[],Fo.set(o,g)),g.push({onLoad:t,onError:s})}return o}let a=Ho("img");function l(){d(),t&&t(this);let g=Fo.get(this)||[];for(let f=0;f<g.length;f++){let x=g[f];x.onLoad&&x.onLoad(this)}Fo.delete(this),r.manager.itemEnd(e)}function u(g){d(),s&&s(g),oc.remove(`image:${e}`);let f=Fo.get(this)||[];for(let x=0;x<f.length;x++){let _=f[x];_.onError&&_.onError(g)}Fo.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function d(){a.removeEventListener("load",l,!1),a.removeEventListener("error",u,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",u,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),oc.add(`image:${e}`,a),r.manager.itemStart(e),a.fetchPriority=this.priority,a.src=e,a}};var ka=class extends qo{constructor(e){super(e)}load(e,t,n,s){let r=new _i,o=new Uc(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}};var tc=new se,nc=new Un,ms=new se,za=class extends ys{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ln,this.projectionMatrix=new ln,this.projectionMatrixInverse=new ln,this.coordinateSystem=Zi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(tc,nc,ms),ms.x===1&&ms.y===1&&ms.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(tc,nc,ms.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(tc,nc,ms),ms.x===1&&ms.y===1&&ms.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(tc,nc,ms.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},rr=new se,Cp=new rn,Pp=new rn,li=class extends za{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=gc*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(bh*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return gc*2*Math.atan(Math.tan(bh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){rr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(rr.x,rr.y).multiplyScalar(-e/rr.z),rr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(rr.x,rr.y).multiplyScalar(-e/rr.z)}getViewSize(e,t){return this.getViewBounds(e,Cp,Pp),t.subVectors(Pp,Cp)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(bh*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,u=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/u,s*=o.width/l,n*=o.height/u}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Fc=class extends za{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let u=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=u*this.view.offsetX,o=r+u*this.view.width,a-=d*this.view.offsetY,l=a-d*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var Ha=class extends jn{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Oo=-90,Bo=1,Yo=class extends ys{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new li(Oo,Bo,e,t);s.layers=this.layers,this.add(s);let r=new li(Oo,Bo,e,t);r.layers=this.layers,this.add(r);let o=new li(Oo,Bo,e,t);o.layers=this.layers,this.add(o);let a=new li(Oo,Bo,e,t);a.layers=this.layers,this.add(a);let l=new li(Oo,Bo,e,t);l.layers=this.layers,this.add(l);let u=new li(Oo,Bo,e,t);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let u of t)this.remove(u);if(e===Zi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Aa)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let u of t)this.add(u),u.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,u,d]=this.children,g=e.getRenderTarget(),f=e.getActiveCubeFace(),x=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;let y=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;e.isWebGLRenderer===!0?h=e.state.buffers.depth.getReversed():h=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,s),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),n.texture.mipmapsAutoUpdate=y,e.setRenderTarget(n,5,s),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,d),e.setRenderTarget(g,f,x),e.xr.enabled=_,n.texture.needsPMREMUpdate=!0}},Oc=class extends li{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Cd="\\[\\]\\.:\\/",Zg=new RegExp("["+Cd+"]","g"),Pd="[^"+Cd+"]",Jg="[^"+Cd.replace("\\.","")+"]",Kg=/((?:WC+[\/:])*)/.source.replace("WC",Pd),Qg=/(WCOD+)?/.source.replace("WCOD",Jg),jg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Pd),ex=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Pd),tx=new RegExp("^"+Kg+Qg+jg+ex+"$"),nx=["material","materials","bones","map"],ic=["__proto__","constructor","prototype"],Jh=class{constructor(e,t,n){let s=n||In.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},In=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Zg,"")}static parseTrackName(e){let t=tx.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);nx.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Gt("PropertyBinding: No target node found for track: "+this.path+".");return}if(ic.includes(n)||ic.includes(t.objectIndex)||ic.includes(s)||ic.includes(r)){zt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let u=t.objectIndex;switch(n){case"materials":if(!e.material){zt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){zt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){zt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let d=0;d<e.length;d++)if(e[d].name===u){u=d;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){zt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){zt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){zt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(u!==void 0){if(e[u]===void 0){zt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[u]}}let o=e[s];if(o===void 0){let u=t.nodeName;zt("PropertyBinding: Trying to update property for track: "+u+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){zt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){zt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(o[r]===void 0){zt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};In.Composite=Jh;In.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};In.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};In.prototype.GetterByBindingType=[In.prototype._getValue_direct,In.prototype._getValue_array,In.prototype._getValue_arrayElement,In.prototype._getValue_toArray];In.prototype.SetterByBindingTypeAndVersioning=[[In.prototype._setValue_direct,In.prototype._setValue_direct_setNeedsUpdate,In.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[In.prototype._setValue_array,In.prototype._setValue_array_setNeedsUpdate,In.prototype._setValue_array_setMatrixWorldNeedsUpdate],[In.prototype._setValue_arrayElement,In.prototype._setValue_arrayElement_setNeedsUpdate,In.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[In.prototype._setValue_fromArray,In.prototype._setValue_fromArray_setNeedsUpdate,In.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var XM=new Float32Array(1);var Fd=class Fd{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};Fd.prototype.isMatrix2=!0;var Kh=Fd;function Id(i,e,t,n){let s=ix(n);switch(t){case _d:return i*e;case qc:return i*e/s.components*s.byteLength;case Yc:return i*e/s.components*s.byteLength;case fr:return i*e*2/s.components*s.byteLength;case $c:return i*e*2/s.components*s.byteLength;case vd:return i*e*3/s.components*s.byteLength;case yi:return i*e*4/s.components*s.byteLength;case Zc:return i*e*4/s.components*s.byteLength;case qa:case Ya:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case $a:case Za:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Kc:case jc:return Math.max(i,16)*Math.max(e,8)/4;case Jc:case Qc:return Math.max(i,8)*Math.max(e,8)/2;case eu:case tu:case iu:case su:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case nu:case Ja:case ru:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ou:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case au:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case lu:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case cu:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case uu:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case hu:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case du:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case fu:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case pu:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case mu:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case gu:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case xu:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case _u:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case vu:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case yu:case Mu:case Su:return Math.ceil(i/4)*Math.ceil(e/4)*16;case bu:case wu:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Ka:case Eu:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function ix(i){switch(i){case zi:case pd:return{byteLength:1,components:1};case Jo:case md:case os:return{byteLength:2,components:1};case Wc:case Xc:return{byteLength:2,components:4};case rs:case Gc:case Hi:return{byteLength:4,components:1};case gd:case xd:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Gt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function U0(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function rx(i){let e=new WeakMap;function t(l,u){let d=l.array,g=l.usage,f=d.byteLength,x=i.createBuffer();i.bindBuffer(u,x),i.bufferData(u,d,g),l.onUploadCallback();let _;if(d instanceof Float32Array)_=i.FLOAT;else if(typeof Float16Array<"u"&&d instanceof Float16Array)_=i.HALF_FLOAT;else if(d instanceof Uint16Array)_=i.UNSIGNED_SHORT;else if(d instanceof Int16Array)_=i.SHORT;else if(d instanceof Uint32Array)_=i.UNSIGNED_INT;else if(d instanceof Int32Array)_=i.INT;else if(d instanceof Int8Array)_=i.BYTE;else if(d instanceof Uint8Array)_=i.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)_=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:x,type:_,bytesPerElement:d.BYTES_PER_ELEMENT,version:l.version,size:f}}function n(l,u,d){let g=u.array,f=u.updateRanges;if(i.bindBuffer(d,l),f.length===0)i.bufferSubData(d,0,g);else{f.sort(s);let x=0;for(let _=1;_<f.length;_++){let y=f[x],h=f[_];h.start<=y.start+y.count+1?y.count=Math.max(y.count,h.start+h.count-y.start):(++x,f[x]=h)}f.length=x+1;for(let _=0,y=f.length;_<y;_++){let h=f[_];i.bufferSubData(d,h.start*g.BYTES_PER_ELEMENT,g,h.start,h.count)}u.clearUpdateRanges()}u.onUploadCallback()}function s(l,u){return l.start-u.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let u=e.get(l);u&&(i.deleteBuffer(u.buffer),e.delete(l))}function a(l,u){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let g=e.get(l);(!g||g.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let d=e.get(l);if(d===void 0)e.set(l,t(l,u));else if(d.version<l.version){if(d.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(d.buffer,l,u),d.version=l.version}}return{get:r,remove:o,update:a}}var ox=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ax=`#ifdef USE_ALPHAHASH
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
#endif`,lx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,cx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ux=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,hx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,dx=`#ifdef USE_AOMAP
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
#endif`,fx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,px=`#ifdef USE_BATCHING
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
#endif`,mx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,gx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,xx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,_x=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,vx=`#ifdef USE_IRIDESCENCE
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
#endif`,yx=`#ifdef USE_BUMPMAP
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
#endif`,Mx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Sx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,bx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,wx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ex=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Tx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Ax=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Rx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Cx=`#define PI 3.141592653589793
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
} // validated`,Px=`vec3 transformedNormal = objectNormal;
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
#endif`,Ix=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Lx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Dx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Nx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ux="gl_FragColor = linearToOutputTexel( gl_FragColor );",Fx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ox=`#ifdef USE_ENVMAP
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
#endif`,Bx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,kx=`#ifdef USE_ENVMAP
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
#endif`,zx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Hx=`#ifdef USE_ENVMAP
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
#endif`,Vx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Gx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Wx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Xx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,qx=`#ifdef USE_GRADIENTMAP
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
}`,Yx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,$x=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Zx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Jx=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Kx=`#ifdef USE_ANISOTROPY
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
#endif`,Qx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,jx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,e_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,t_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,n_=`PhysicalMaterial material;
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
#endif`,i_=`uniform sampler2D dfgLUT;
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
}`,s_=`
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
#endif`,r_=`#if defined( RE_IndirectDiffuse )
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
#endif`,o_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,a_=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,l_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,c_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,u_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,h_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,d_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,f_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,p_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,m_=`#if defined( USE_POINTS_UV )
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
#endif`,g_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,x_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,__=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,v_=`#if defined( USE_MORPHCOLORS )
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
#endif`,y_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,M_=`#ifdef USE_MORPHTARGETS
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
#endif`,S_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,b_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,w_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,E_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,T_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,A_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,R_=`#ifdef USE_NORMALMAP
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
#endif`,C_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,P_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,I_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,L_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,D_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,N_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,U_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,F_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,O_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,B_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,k_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,z_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,H_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,V_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,G_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,W_=`float getShadowMask() {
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
}`,X_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,q_=`#ifdef USE_SKINNING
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
#endif`,Y_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,$_=`#ifdef USE_SKINNING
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
#endif`,Z_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,J_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,K_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Q_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,j_=`#ifdef USE_TRANSMISSION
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
#endif`,ev=`#ifdef USE_TRANSMISSION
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
#endif`,tv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,nv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,iv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,rv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ov=`uniform sampler2D t2D;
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
}`,av=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,lv=`uniform float backgroundBlurriness;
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
}`,cv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,uv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hv=`#include <common>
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
}`,dv=`#if DEPTH_PACKING == 3200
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
}`,fv=`#define DISTANCE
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
}`,pv=`#define DISTANCE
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
}`,mv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,gv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xv=`uniform float scale;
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
}`,_v=`uniform vec3 diffuse;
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
}`,vv=`#include <common>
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
}`,yv=`uniform vec3 diffuse;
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
}`,Mv=`#define LAMBERT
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
}`,Sv=`#define LAMBERT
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
}`,bv=`#define MATCAP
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
}`,wv=`#define MATCAP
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
}`,Ev=`#define NORMAL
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
}`,Tv=`#define NORMAL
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
}`,Av=`#define PHONG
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
}`,Rv=`#define PHONG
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
}`,Cv=`#define STANDARD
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
}`,Pv=`#define STANDARD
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
}`,Iv=`#define TOON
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
}`,Lv=`#define TOON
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
}`,Dv=`uniform float size;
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
}`,Nv=`uniform vec3 diffuse;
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
}`,Uv=`#include <common>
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
}`,Fv=`uniform vec3 color;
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
}`,Ov=`uniform float rotation;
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
}`,Bv=`uniform vec3 diffuse;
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
}`,Qt={alphahash_fragment:ox,alphahash_pars_fragment:ax,alphamap_fragment:lx,alphamap_pars_fragment:cx,alphatest_fragment:ux,alphatest_pars_fragment:hx,aomap_fragment:dx,aomap_pars_fragment:fx,batching_pars_vertex:px,batching_vertex:mx,begin_vertex:gx,beginnormal_vertex:xx,bsdfs:_x,iridescence_fragment:vx,bumpmap_pars_fragment:yx,clipping_planes_fragment:Mx,clipping_planes_pars_fragment:Sx,clipping_planes_pars_vertex:bx,clipping_planes_vertex:wx,color_fragment:Ex,color_pars_fragment:Tx,color_pars_vertex:Ax,color_vertex:Rx,common:Cx,defaultnormal_vertex:Px,displacementmap_pars_vertex:Ix,displacementmap_vertex:Lx,emissivemap_fragment:Dx,emissivemap_pars_fragment:Nx,colorspace_fragment:Ux,colorspace_pars_fragment:Fx,envmap_fragment:Ox,envmap_common_pars_fragment:Bx,envmap_pars_fragment:kx,envmap_pars_vertex:zx,envmap_physical_pars_fragment:Kx,envmap_vertex:Hx,fog_vertex:Vx,fog_pars_vertex:Gx,fog_fragment:Wx,fog_pars_fragment:Xx,gradientmap_pars_fragment:qx,lightmap_pars_fragment:Yx,lights_lambert_fragment:$x,lights_lambert_pars_fragment:Zx,lights_pars_begin:Jx,lights_toon_fragment:Qx,lights_toon_pars_fragment:jx,lights_phong_fragment:e_,lights_phong_pars_fragment:t_,lights_physical_fragment:n_,lights_physical_pars_fragment:i_,lights_fragment_begin:s_,lights_fragment_maps:r_,lights_fragment_end:o_,lightprobes_pars_fragment:a_,logdepthbuf_fragment:l_,logdepthbuf_pars_fragment:c_,logdepthbuf_pars_vertex:u_,logdepthbuf_vertex:h_,map_fragment:d_,map_pars_fragment:f_,map_particle_fragment:p_,map_particle_pars_fragment:m_,metalnessmap_fragment:g_,metalnessmap_pars_fragment:x_,morphinstance_vertex:__,morphcolor_vertex:v_,morphnormal_vertex:y_,morphtarget_pars_vertex:M_,morphtarget_vertex:S_,normal_fragment_begin:b_,normal_fragment_maps:w_,normal_pars_fragment:E_,normal_pars_vertex:T_,normal_vertex:A_,normalmap_pars_fragment:R_,clearcoat_normal_fragment_begin:C_,clearcoat_normal_fragment_maps:P_,clearcoat_pars_fragment:I_,iridescence_pars_fragment:L_,opaque_fragment:D_,packing:N_,premultiplied_alpha_fragment:U_,project_vertex:F_,dithering_fragment:O_,dithering_pars_fragment:B_,roughnessmap_fragment:k_,roughnessmap_pars_fragment:z_,shadowmap_pars_fragment:H_,shadowmap_pars_vertex:V_,shadowmap_vertex:G_,shadowmask_pars_fragment:W_,skinbase_vertex:X_,skinning_pars_vertex:q_,skinning_vertex:Y_,skinnormal_vertex:$_,specularmap_fragment:Z_,specularmap_pars_fragment:J_,tonemapping_fragment:K_,tonemapping_pars_fragment:Q_,transmission_fragment:j_,transmission_pars_fragment:ev,uv_pars_fragment:tv,uv_pars_vertex:nv,uv_vertex:iv,worldpos_vertex:sv,background_vert:rv,background_frag:ov,backgroundCube_vert:av,backgroundCube_frag:lv,cube_vert:cv,cube_frag:uv,depth_vert:hv,depth_frag:dv,distance_vert:fv,distance_frag:pv,equirect_vert:mv,equirect_frag:gv,linedashed_vert:xv,linedashed_frag:_v,meshbasic_vert:vv,meshbasic_frag:yv,meshlambert_vert:Mv,meshlambert_frag:Sv,meshmatcap_vert:bv,meshmatcap_frag:wv,meshnormal_vert:Ev,meshnormal_frag:Tv,meshphong_vert:Av,meshphong_frag:Rv,meshphysical_vert:Cv,meshphysical_frag:Pv,meshtoon_vert:Iv,meshtoon_frag:Lv,points_vert:Dv,points_frag:Nv,shadow_vert:Uv,shadow_frag:Fv,sprite_vert:Ov,sprite_frag:Bv},tl=class extends vi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Da(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Xo(5,5,5),r=new Vn({name:"CubemapFromEquirect",uniforms:qr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:ci,blending:Gr});r.uniforms.tEquirect.value=t;let o=new ut(s,r),a=t.minFilter;return t.minFilter===ws&&(t.minFilter=zn),new Yo(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},Cu=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Yo(1,10,null),this._boxMesh=new ut(new Xo(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===Ws||e.mapping===dr?(this._cubemapMaterial===null&&(this._cubemapMaterial=m0(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=p0(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=m0(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=p0(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Pu(i,e,t){return new tl(i,{minFilter:ws,generateMipmaps:e,type:os,colorSpace:Br,depthBuffer:t})}function Qo(i,e,t){return new Vn({name:i,uniforms:e,vertexShader:Qt.cube_vert,fragmentShader:t,side:ci,blending:Gr,depthTest:!1,depthWrite:!1})}function p0(i){return Qo(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function m0(i){return Qo(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var kv=256,g0=256,zv=512,kd=class{constructor(e){this._cubeMapGenerator=new Cu(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(Tu(6/r),16),kv),a=Math.min(2*o,g0),l=2/a,u=2/o,d=Math.max(Math.sqrt(Math.max(r*r-u*u/3-l*l/6,0)),.25*u);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=Pu(o,!1,!1),n.texture.minFilter=zn);let g=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Hv());let f=this._blurMaterial.uniforms;return f.envMap.value=g.texture,f.falloff.value=-.5/(d*d),f.level.value=Math.log2(g.width/a),f.sourceSize.value=a,f.radius.value=o>16?Math.ceil(4*d/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===Ws||e.mapping===dr?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Tu(s),g0),zv);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Pu(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function Hv(){return Qo("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var it={common:{diffuse:{value:new hn(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new qt},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new qt}},envmap:{envMap:{value:null},envMapRotation:{value:new qt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new qt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new qt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new qt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new qt},normalScale:{value:new rn(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new qt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new qt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new qt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new qt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new hn(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new hn(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0},uvTransform:{value:new qt}},sprite:{diffuse:{value:new hn(16777215)},opacity:{value:1},center:{value:new rn(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new qt},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0}}},As={basic:{uniforms:pi([it.common,it.specularmap,it.envmap,it.aomap,it.lightmap,it.fog]),vertexShader:Qt.meshbasic_vert,fragmentShader:Qt.meshbasic_frag},lambert:{uniforms:pi([it.common,it.specularmap,it.envmap,it.aomap,it.lightmap,it.emissivemap,it.bumpmap,it.normalmap,it.displacementmap,it.fog,it.lights,{emissive:{value:new hn(0)},envMapIntensity:{value:1}}]),vertexShader:Qt.meshlambert_vert,fragmentShader:Qt.meshlambert_frag},phong:{uniforms:pi([it.common,it.specularmap,it.envmap,it.aomap,it.lightmap,it.emissivemap,it.bumpmap,it.normalmap,it.displacementmap,it.fog,it.lights,{emissive:{value:new hn(0)},specular:{value:new hn(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Qt.meshphong_vert,fragmentShader:Qt.meshphong_frag},standard:{uniforms:pi([it.common,it.envmap,it.aomap,it.lightmap,it.emissivemap,it.bumpmap,it.normalmap,it.displacementmap,it.roughnessmap,it.metalnessmap,it.fog,it.lights,{emissive:{value:new hn(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag},toon:{uniforms:pi([it.common,it.aomap,it.lightmap,it.emissivemap,it.bumpmap,it.normalmap,it.displacementmap,it.gradientmap,it.fog,it.lights,{emissive:{value:new hn(0)}}]),vertexShader:Qt.meshtoon_vert,fragmentShader:Qt.meshtoon_frag},matcap:{uniforms:pi([it.common,it.bumpmap,it.normalmap,it.displacementmap,it.fog,{matcap:{value:null}}]),vertexShader:Qt.meshmatcap_vert,fragmentShader:Qt.meshmatcap_frag},points:{uniforms:pi([it.points,it.fog]),vertexShader:Qt.points_vert,fragmentShader:Qt.points_frag},dashed:{uniforms:pi([it.common,it.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Qt.linedashed_vert,fragmentShader:Qt.linedashed_frag},depth:{uniforms:pi([it.common,it.displacementmap]),vertexShader:Qt.depth_vert,fragmentShader:Qt.depth_frag},normal:{uniforms:pi([it.common,it.bumpmap,it.normalmap,it.displacementmap,{opacity:{value:1}}]),vertexShader:Qt.meshnormal_vert,fragmentShader:Qt.meshnormal_frag},sprite:{uniforms:pi([it.sprite,it.fog]),vertexShader:Qt.sprite_vert,fragmentShader:Qt.sprite_frag},background:{uniforms:{uvTransform:{value:new qt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Qt.background_vert,fragmentShader:Qt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new qt}},vertexShader:Qt.backgroundCube_vert,fragmentShader:Qt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Qt.cube_vert,fragmentShader:Qt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Qt.equirect_vert,fragmentShader:Qt.equirect_frag},distance:{uniforms:pi([it.common,it.displacementmap,{referencePosition:{value:new se},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Qt.distance_vert,fragmentShader:Qt.distance_frag},shadow:{uniforms:pi([it.lights,it.fog,{color:{value:new hn(0)},opacity:{value:1}}]),vertexShader:Qt.shadow_vert,fragmentShader:Qt.shadow_frag}};As.physical={uniforms:pi([As.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new qt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new qt},clearcoatNormalScale:{value:new rn(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new qt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new qt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new qt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new qt},sheen:{value:0},sheenColor:{value:new hn(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new qt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new qt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new qt},transmissionSamplerSize:{value:new rn},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new qt},attenuationDistance:{value:0},attenuationColor:{value:new hn(0)},specularColor:{value:new hn(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new qt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new qt},anisotropyVector:{value:new rn},anisotropyMap:{value:null},anisotropyMapTransform:{value:new qt}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag};var Au={r:0,b:0,g:0},Vv=new ln,F0=new qt;F0.set(-1,0,0,0,1,0,0,0,1);function Gv(i,e,t,n,s,r){let o=new hn(0),a=s===!0?0:1,l,u,d=null,g=0,f=null,x=new WeakMap,_=null;function y(M){let b=M.isScene===!0?M.background:null;if(b&&b.isTexture){let m=b.mapping;(m===Ws||m===dr||m===Wa||m===Xa)&&M.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=h(M):b=e.get(b)}return b}function h(M){let b=M.background,m=x.get(M);m===void 0&&(m={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){m.texture.removeEventListener("dispose",m.onTextureDispose),m.texture=null,m.renderTarget.dispose(),m.renderTarget=null}},x.set(M,m));let E=M.backgroundBlurriness;if(m.texture!==b||m.version!==b.pmremVersion||m.blurriness!==E){let T=b.image;if(!(T&&(b.isCubeTexture===!0?T.length===6&&T.includes(void 0)===!1:T.height>0)))return null;_===null&&(_=new kd(i)),m.renderTarget=_.fromTexture(b,E,m.renderTarget),m.texture!==b&&(m.texture!==null&&m.texture.removeEventListener("dispose",m.onTextureDispose),b.addEventListener("dispose",m.onTextureDispose),m.texture=b),m.version=b.pmremVersion,m.blurriness=E}return m.renderTarget.texture}function c(M){let b=!1,m=y(M);m===null?w(o,a):m&&m.isColor&&(w(m,1),b=!0);let E=i.xr.getEnvironmentBlendMode();E==="additive"?t.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||b)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(M,b){let m=y(b);m&&m.isCubeTexture?(u===void 0&&(u=new ut(new Xo(1,1,1),new Vn({name:"BackgroundCubeMaterial",uniforms:qr(As.backgroundCube.uniforms),vertexShader:As.backgroundCube.vertexShader,fragmentShader:As.backgroundCube.fragmentShader,side:ci,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(E,T,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(u)),u.material.uniforms.envMap.value=m,u.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Vv.makeRotationFromEuler(b.backgroundRotation)).transpose(),m.isRenderTargetTexture===!1&&u.material.uniforms.backgroundRotation.value.premultiply(F0),u.material.toneMapped=nn.getTransfer(m.colorSpace)!==_n,(d!==m||g!==m.version||f!==i.toneMapping)&&(u.material.needsUpdate=!0,d=m,g=m.version,f=i.toneMapping),u.layers.enableAll(),M.unshift(u,u.geometry,u.material,0,0,null)):m&&m.isTexture&&(l===void 0&&(l=new ut(new Hn(2,2),new Vn({name:"BackgroundMaterial",uniforms:qr(As.background.uniforms),vertexShader:As.background.vertexShader,fragmentShader:As.background.fragmentShader,side:hr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=m,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=nn.getTransfer(m.colorSpace)!==_n,m.matrixAutoUpdate===!0&&m.updateMatrix(),l.material.uniforms.uvTransform.value.copy(m.matrix),(d!==m||g!==m.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,d=m,g=m.version,f=i.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function w(M,b){M.getRGB(Au,Rd(i)),t.buffers.color.setClear(Au.r,Au.g,Au.b,b,r)}function S(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),x=new WeakMap,_!==null&&(_.dispose(),_=null)}return{getClearColor:function(){return o},setClearColor:function(M,b=1){o.set(M),a=b,w(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(M){a=M,w(o,a)},render:c,addToRenderList:v,dispose:S}}function Wv(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(U,z,L,I,N){let q=!1,F=g(U,I,L,z);r!==F&&(r=F,u(r.object)),q=x(U,I,L,N),q&&_(U,I,L,N),N!==null&&e.update(N,i.ELEMENT_ARRAY_BUFFER),(q||o)&&(o=!1,S(U,z,L,I),N!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(N).buffer))}function l(){return i.createVertexArray()}function u(U){return i.bindVertexArray(U)}function d(U){return i.deleteVertexArray(U)}function g(U,z,L,I){let N=I.wireframe===!0,q=n[z.id];q===void 0&&(q={},n[z.id]=q);let F=U.isInstancedMesh===!0?U.id:0,X=q[F];X===void 0&&(X={},q[F]=X);let G=X[L.id];G===void 0&&(G={},X[L.id]=G);let k=G[N];return k===void 0&&(k=f(l()),G[N]=k),k}function f(U){let z=[],L=[],I=[];for(let N=0;N<t;N++)z[N]=0,L[N]=0,I[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:z,enabledAttributes:L,attributeDivisors:I,object:U,attributes:{},index:null}}function x(U,z,L,I){let N=r.attributes,q=z.attributes,F=0,X=L.getAttributes();for(let G in X)if(X[G].location>=0){let ae=N[G],ce=q[G];if(ce===void 0&&(G==="instanceMatrix"&&U.instanceMatrix&&(ce=U.instanceMatrix),G==="instanceColor"&&U.instanceColor&&(ce=U.instanceColor)),ae===void 0||ae.attribute!==ce||ce&&ae.data!==ce.data)return!0;F++}return r.attributesNum!==F||r.index!==I}function _(U,z,L,I){let N={},q=z.attributes,F=0,X=L.getAttributes();for(let G in X)if(X[G].location>=0){let ae=q[G];ae===void 0&&(G==="instanceMatrix"&&U.instanceMatrix&&(ae=U.instanceMatrix),G==="instanceColor"&&U.instanceColor&&(ae=U.instanceColor));let ce={};ce.attribute=ae,ae&&ae.data&&(ce.data=ae.data),N[G]=ce,F++}r.attributes=N,r.attributesNum=F,r.index=I}function y(){let U=r.newAttributes;for(let z=0,L=U.length;z<L;z++)U[z]=0}function h(U){c(U,0)}function c(U,z){let L=r.newAttributes,I=r.enabledAttributes,N=r.attributeDivisors;L[U]=1,I[U]===0&&(i.enableVertexAttribArray(U),I[U]=1),N[U]!==z&&(i.vertexAttribDivisor(U,z),N[U]=z)}function v(){let U=r.newAttributes,z=r.enabledAttributes;for(let L=0,I=z.length;L<I;L++)z[L]!==U[L]&&(i.disableVertexAttribArray(L),z[L]=0)}function w(U,z,L,I,N,q,F){F===!0?i.vertexAttribIPointer(U,z,L,N,q):i.vertexAttribPointer(U,z,L,I,N,q)}function S(U,z,L,I){y();let N=I.attributes,q=L.getAttributes(),F=z.defaultAttributeValues;for(let X in q){let G=q[X];if(G.location>=0){let k=N[X];if(k===void 0&&(X==="instanceMatrix"&&U.instanceMatrix&&(k=U.instanceMatrix),X==="instanceColor"&&U.instanceColor&&(k=U.instanceColor)),k!==void 0){let ae=k.normalized,ce=k.itemSize,be=e.get(k);if(be===void 0)continue;let j=be.buffer,ve=be.type,Te=be.bytesPerElement,Le=ve===i.INT||ve===i.UNSIGNED_INT||k.gpuType===Gc;if(k.isInterleavedBufferAttribute){let K=k.data,p=K.isInterleavedBuffer===!0?K.stride:K.itemSize,me=k.offset;if(K.isInstancedInterleavedBuffer||K.isInstancedBufferAttribute){for(let de=0;de<G.locationSize;de++)c(G.location+de,K.meshPerAttribute);U.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let de=0;de<G.locationSize;de++)h(G.location+de);i.bindBuffer(i.ARRAY_BUFFER,j);for(let de=0;de<G.locationSize;de++)w(G.location+de,ce/G.locationSize,ve,ae,p*Te,(me+ce/G.locationSize*de)*Te,Le)}else{if(k.isInstancedBufferAttribute){for(let K=0;K<G.locationSize;K++)c(G.location+K,k.meshPerAttribute);U.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=k.meshPerAttribute*k.count)}else for(let K=0;K<G.locationSize;K++)h(G.location+K);i.bindBuffer(i.ARRAY_BUFFER,j);for(let K=0;K<G.locationSize;K++)w(G.location+K,ce/G.locationSize,ve,ae,ce*Te,ce/G.locationSize*K*Te,Le)}}else if(F!==void 0){let ae=F[X];if(ae!==void 0)switch(ae.length){case 2:i.vertexAttrib2fv(G.location,ae);break;case 3:i.vertexAttrib3fv(G.location,ae);break;case 4:i.vertexAttrib4fv(G.location,ae);break;default:i.vertexAttrib1fv(G.location,ae)}}}}v()}function M(){T();for(let U in n){let z=n[U];for(let L in z){let I=z[L];for(let N in I){let q=I[N];for(let F in q)d(q[F].object),delete q[F];delete I[N]}}delete n[U]}}function b(U){if(n[U.id]===void 0)return;let z=n[U.id];for(let L in z){let I=z[L];for(let N in I){let q=I[N];for(let F in q)d(q[F].object),delete q[F];delete I[N]}}delete n[U.id]}function m(U){for(let z in n){let L=n[z];for(let I in L){let N=L[I];if(N[U.id]===void 0)continue;let q=N[U.id];for(let F in q)d(q[F].object),delete q[F];delete N[U.id]}}}function E(U){for(let z in n){let L=n[z],I=U.isInstancedMesh===!0?U.id:0,N=L[I];if(N!==void 0){for(let q in N){let F=N[q];for(let X in F)d(F[X].object),delete F[X];delete N[q]}delete L[I],Object.keys(L).length===0&&delete n[z]}}}function T(){P(),o=!0,r!==s&&(r=s,u(r.object))}function P(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:T,resetDefaultState:P,dispose:M,releaseStatesOfGeometry:b,releaseStatesOfObject:E,releaseStatesOfProgram:m,initAttributes:y,enableAttribute:h,disableUnusedAttributes:v}}function Xv(i,e,t){let n;function s(l){n=l}function r(l,u){i.drawArrays(n,l,u),t.update(u,n,1)}function o(l,u,d){d!==0&&(i.drawArraysInstanced(n,l,u,d),t.update(u,n,d))}function a(l,u,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,d);let f=0;for(let x=0;x<d;x++)f+=u[x];t.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function qv(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let m=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(m.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(m){return!(m!==yi&&n.convert(m)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(m){let E=m===os&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(m!==zi&&m!==Hi&&!E&&n.convert(m)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(m){if(m==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";m="mediump"}return m==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=t.precision!==void 0?t.precision:"highp",d=l(u);d!==u&&(Gt("WebGLRenderer:",u,"not supported, using",d,"instead."),u=d);let g=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&g===!1;t.reversedDepthBuffer===!0&&g===!1&&Gt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&g===!0&&Gt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let x=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),h=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),c=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),w=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),M=i.getParameter(i.MAX_SAMPLES),b=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:u,logarithmicDepthBuffer:f,reversedDepthBuffer:g,maxTextures:x,maxVertexTextures:_,maxTextureSize:y,maxCubemapSize:h,maxAttributes:c,maxVertexUniforms:v,maxVaryings:w,maxFragmentUniforms:S,maxSamples:M,samples:b}}function Yv(i){let e=this,t=null,n=0,s=!1,r=!1,o=new is,a=new qt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(g,f){let x=g.length!==0||f||n!==0||s;return s=f,n=g.length,x},this.beginShadows=function(){r=!0,d(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(g,f){t=d(g,f,0)},this.setState=function(g,f,x){let _=g.clippingPlanes,y=g.clipIntersection,h=g.clipShadows,c=i.get(g);if(!s||_===null||_.length===0||r&&!h)r?d(null):u();else{let v=r?0:n,w=v*4,S=c.clippingState||null;l.value=S,S=d(_,f,w,x);for(let M=0;M!==w;++M)S[M]=t[M];c.clippingState=S,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=v}};function u(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function d(g,f,x,_){let y=g!==null?g.length:0,h=null;if(y!==0){if(h=l.value,_!==!0||h===null){let c=x+y*4,v=f.matrixWorldInverse;a.getNormalMatrix(v),(h===null||h.length<c)&&(h=new Float32Array(c));for(let w=0,S=x;w!==y;++w,S+=4)o.copy(g[w]).applyMatrix4(v,a),o.normal.toArray(h,S),h[S+3]=o.constant}l.value=h,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,h}}var x0=256,$v=3,Zv=20,O0=256,B0=16,Jv=3,Kv=new se,Qv=new hn,Iu=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Cu(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=Kv}=r,l=this._renderer;this._setSize(o);let u=this._allocateTarget(),d=this._getSourceTarget(!0);t>0&&(d.texture.mipmapsAutoUpdate=!1);let g=l.autoClear,f=l.autoClearColor,x=l.autoClearDepth,_=l.autoClearStencil,y=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(e.background=l.getClearColor(Qv));let h=new Yo(n,s,d);return h.position.copy(a),h.update(l,e),l.autoClear=g,l.autoClearColor=f,l.autoClearDepth=x,l.autoClearStencil=_,e.background=y,t>0&&(d.texture.mipmapsAutoUpdate=!0,this._blur(u,t)),this._applyPMREM(u),u}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(x0,Tu(e))}_fromTexture(e,t){e.mapping===Ws||e.mapping===dr?this._setSize(e.image.length===0?x0:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Pu(e,!1,!1),n=Math.log2(e)-$v;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Pu(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=jv(),this._integrationMaterial=ey());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/B0);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-Jv)r.roughness.value=a,this._cubeMapGenerator.render(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(O0*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=ty());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function jv(){return Qo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${O0}u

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
	`)}function ey(){return Qo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:B0}},`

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
	`)}function ty(){return Qo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Zv}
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
	`)}function ny(i){let e=new WeakMap,t=new WeakMap,n=null;function s(f,x=!1){return f==null?null:x?o(f):r(f)}function r(f){if(f&&f.isTexture){let x=f.mapping;if(x===Wa||x===Xa)if(e.has(f)){let _=e.get(f).texture;return a(_,f.mapping)}else{let _=f.image;if(_&&_.height>0){let y=new tl(_.height);return y.fromEquirectangularTexture(i,f),e.set(f,y),f.addEventListener("dispose",u),a(y.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let x=f.mapping,_=x===Wa||x===Xa,y=x===Ws||x===dr;if(_||y){let h=t.get(f),c=h!==void 0?h.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==c)return n===null&&(n=new Iu(i)),h=_?n.fromEquirectangular(f,h):n.fromCubemap(f,h),h.texture.pmremVersion=f.pmremVersion,t.set(f,h),h.texture;if(h!==void 0)return h.texture;{let v=f.image;return _&&v&&v.height>0||y&&v&&l(v)?(n===null&&(n=new Iu(i)),h=_?n.fromEquirectangular(f):n.fromCubemap(f),h.texture.pmremVersion=f.pmremVersion,t.set(f,h),f.addEventListener("dispose",d),h.texture):null}}}return f}function a(f,x){return x===Wa?f.mapping=Ws:x===Xa&&(f.mapping=dr),f}function l(f){let x=0,_=6;for(let y=0;y<_;y++)f[y]!==void 0&&x++;return x===_}function u(f){let x=f.target;x.removeEventListener("dispose",u);let _=e.get(x);_!==void 0&&(e.delete(x),_.dispose())}function d(f){let x=f.target;x.removeEventListener("dispose",d);let _=t.get(x);_!==void 0&&(t.delete(x),_.dispose())}function g(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:g}}function iy(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&xs("WebGLRenderer: "+n+" extension not supported."),s}}}function sy(i,e,t,n){let s={},r=new WeakMap,o=new FinalizationRegistry(_=>delete s[_]);function a(_){l(_.target)}function l(_){_.index!==null&&e.remove(_.index);for(let h in _.attributes)e.remove(_.attributes[h]);_.removeEventListener("dispose",a),delete s[_.id],o.unregister(_);let y=r.get(_);y&&(e.remove(y),r.delete(_)),n.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,t.memory.geometries--}function u(_,y){return s[y.id]!==void 0||(y.addEventListener("dispose",a),s[y.id]=new WeakRef(y),o.register(y,y.id,y),t.memory.geometries++),y}function d(_){let y=_.attributes;for(let h in y)e.update(y[h],i.ARRAY_BUFFER)}function g(_){let y=_.index,h=_.attributes.position,c=0;if(h===void 0)return;let v=y!==null?y.count:h.count-1,w=h.count>=65535?La:Ia,S=new w(Math.ceil(v/3)*6,1),M=S.array;if(y!==null){let m=y.array;c=y.version;for(let E=0,T=0;E<v;E+=3){let P=m[E+0],U=m[E+1],z=m[E+2];M[T++]=P,M[T++]=U,M[T++]=U,M[T++]=z,M[T++]=z,M[T++]=P}}else{c=h.version;for(let m=0,E=0;m<v;m+=3){let T=m+0,P=m+1,U=m+2;M[E++]=T,M[E++]=P,M[E++]=P,M[E++]=U,M[E++]=U,M[E++]=T}}S.version=c;let b=r.get(_);b&&e.remove(b),r.set(_,S)}function f(_){let y=r.get(_);if(y){let h=_.index;h!==null&&y.version<h.version&&g(_)}else g(_);return r.get(_)}function x(){for(let _ in s){let y=s[_].deref();y!==void 0&&l(y)}}return{get:u,update:d,getWireframeAttribute:f,dispose:x}}function ry(i,e,t){let n;function s(g){n=g}let r,o;function a(g){r=g.type,o=g.bytesPerElement}function l(g,f){i.drawElements(n,f,r,g*o),t.update(f,n,1)}function u(g,f,x){x!==0&&(i.drawElementsInstanced(n,f,r,g*o,x),t.update(f,n,x))}function d(g,f,x){if(x===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,g,0,x);let y=0;for(let h=0;h<x;h++)y+=f[h];t.update(y,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=u,this.renderMultiDraw=d}function oy(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:zt("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function ay(i,e,t){let n=new WeakMap,s=new En;function r(o,a,l){let u=o.morphTargetInfluences,d=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,g=d!==void 0?d.length:0,f=n.get(a);if(f===void 0||f.count!==g){let T=function(){m.dispose(),n.delete(a),a.removeEventListener("dispose",T)};f!==void 0&&f.texture.dispose();let x=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,h=a.morphAttributes.position||[],c=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],w=0;x===!0&&(w=1),_===!0&&(w=2),y===!0&&(w=3);let S=a.attributes.position.count*w,M=1;S>e.maxTextureSize&&(M=Math.ceil(S/e.maxTextureSize),S=e.maxTextureSize);let b=new Float32Array(S*M*4*g),m=new Ra(b,S,M,g);m.type=Hi,m.needsUpdate=!0;let E=w*4;for(let P=0;P<g;P++){let U=h[P],z=c[P],L=v[P],I=S*M*4*P;for(let N=0;N<U.count;N++){let q=N*E;x===!0&&(s.fromBufferAttribute(U,N),b[I+q+0]=s.x,b[I+q+1]=s.y,b[I+q+2]=s.z,b[I+q+3]=0),_===!0&&(s.fromBufferAttribute(z,N),b[I+q+4]=s.x,b[I+q+5]=s.y,b[I+q+6]=s.z,b[I+q+7]=0),y===!0&&(s.fromBufferAttribute(L,N),b[I+q+8]=s.x,b[I+q+9]=s.y,b[I+q+10]=s.z,b[I+q+11]=L.itemSize===4?s.w:1)}}f={count:g,texture:m,size:new rn(S,M)},n.set(a,f),a.addEventListener("dispose",T)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let x=0;for(let y=0;y<u.length;y++)x+=u[y];let _=a.morphTargetsRelative?1:1-x;l.getUniforms().setValue(i,"morphTargetBaseInfluence",_),l.getUniforms().setValue(i,"morphTargetInfluences",u)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function ly(i,e,t,n,s){let r=new WeakMap;function o(u){let d=s.render.frame,g=u.geometry,f=e.get(u,g);if(r.get(f)!==d&&(e.update(f),r.set(f,d)),u.isInstancedMesh&&(u.hasEventListener("dispose",l)===!1&&u.addEventListener("dispose",l),r.get(u)!==d&&(t.update(u.instanceMatrix,i.ARRAY_BUFFER),u.instanceColor!==null&&t.update(u.instanceColor,i.ARRAY_BUFFER),r.set(u,d))),u.isSkinnedMesh){let x=u.skeleton;r.get(x)!==d&&(x.update(),r.set(x,d))}return f}function a(){r=new WeakMap}function l(u){let d=u.target;d.removeEventListener("dispose",l),n.releaseStatesOfObject(d),t.remove(d.instanceMatrix),d.instanceColor!==null&&t.remove(d.instanceColor)}return{update:o,dispose:a}}var cy={[rd]:"LINEAR_TONE_MAPPING",[od]:"REINHARD_TONE_MAPPING",[ad]:"CINEON_TONE_MAPPING",[ld]:"ACES_FILMIC_TONE_MAPPING",[ud]:"AGX_TONE_MAPPING",[hd]:"NEUTRAL_TONE_MAPPING",[cd]:"CUSTOM_TONE_MAPPING"};function uy(i,e,t,n,s,r){let o=new vi(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,u=null,d=new jn;d.setAttribute("position",new si([-1,3,0,-1,-1,0,3,-1,0],3)),d.setAttribute("uv",new si([0,2,0,0,2,0],2));let g=new bc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new ut(d,g),x=new Fc(-1,1,1,-1,0,1),_=null,y=null,h=!1,c,v=null,w=[],S=!1,M=performance.now();this.setSize=function(b,m){o.setSize(b,m),a!==null&&a.setSize(b,m),l!==null&&l.setSize(b,m);for(let E=0;E<w.length;E++){let T=w[E];T.setSize&&T.setSize(b,m)}},this.setEffects=function(b){w=b,S=w.length>0&&w[0].isRenderPass===!0;let m=o.width,E=o.height;w.length>0&&a===null&&(a=new vi(m,E,{type:os,depthBuffer:!1,stencilBuffer:!1}),l=new vi(m,E,{type:os,depthBuffer:!1,stencilBuffer:!1}));let T=s===!0&&w.some(P=>P.needsDepthTexture===!0);T!==(o.depthTexture!==null)&&(T===!0&&u===null&&(u=new Gs(m,E),r===!0&&(u.format=Es,u.type=Xr)),o.dispose(),o.depthTexture=T?u:null,o.resolveDepthBuffer=T,o.storeMultisampledDepthBuffer=T);for(let P=0;P<w.length;P++){let U=w[P];U.setSize&&U.setSize(m,E),T&&U.needsDepthTexture===!0&&U.setDepthTexture&&U.setDepthTexture(u)}},this.begin=function(b,m){if(h||b.toneMapping===bs&&w.length===0)return!1;if(v=m,m!==null){let E=m.width,T=m.height;(o.width!==E||o.height!==T)&&this.setSize(E,T)}return S===!1&&b.setRenderTarget(o),c=b.toneMapping,b.toneMapping=bs,!0},this.hasRenderPass=function(){return S},this.end=function(b){b.toneMapping=c,h=!0;let m=performance.now(),E=(m-M)/1e3;M=m;let T=o,P=a;for(let U=0;U<w.length;U++){let z=w[U];z.enabled!==!1&&(z.render(b,P,T,E),z.needsSwap!==!1&&(T=P,P=P===a?l:a))}if(_!==b.outputColorSpace||y!==b.toneMapping){_=b.outputColorSpace,y=b.toneMapping,g.defines={},nn.getTransfer(_)===_n&&(g.defines.SRGB_TRANSFER="");let U=cy[y];U&&(g.defines[U]=""),g.needsUpdate=!0}g.uniforms.tDiffuse.value=T.texture,b.setRenderTarget(v),b.render(f,x),v=null,h=!1},this.isCompositing=function(){return h},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),u!==null&&u.dispose(),d.dispose(),g.dispose()}}var k0=new _i,z0=new Gs(1,1),H0=new Na(1),V0=new Ra,G0=new vc,W0=new Da,_0=[],v0=[],y0=new Float32Array(16),M0=new Float32Array(9),S0=new Float32Array(4);function jo(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=_0[s];if(r===void 0&&(r=new Float32Array(s),_0[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function ei(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function ti(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Du(i,e){let t=v0[e];t===void 0&&(t=new Int32Array(e),v0[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function hy(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function dy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ei(t,e))return;i.uniform2fv(this.addr,e),ti(t,e)}}function fy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(ei(t,e))return;i.uniform3fv(this.addr,e),ti(t,e)}}function py(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ei(t,e))return;i.uniform4fv(this.addr,e),ti(t,e)}}function my(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(ei(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),ti(t,e)}else{if(ei(t,n))return;S0.set(n),i.uniformMatrix2fv(this.addr,!1,S0),ti(t,n)}}function gy(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(ei(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),ti(t,e)}else{if(ei(t,n))return;M0.set(n),i.uniformMatrix3fv(this.addr,!1,M0),ti(t,n)}}function xy(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(ei(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),ti(t,e)}else{if(ei(t,n))return;y0.set(n),i.uniformMatrix4fv(this.addr,!1,y0),ti(t,n)}}function _y(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function vy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ei(t,e))return;i.uniform2iv(this.addr,e),ti(t,e)}}function yy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(ei(t,e))return;i.uniform3iv(this.addr,e),ti(t,e)}}function My(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ei(t,e))return;i.uniform4iv(this.addr,e),ti(t,e)}}function Sy(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function by(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ei(t,e))return;i.uniform2uiv(this.addr,e),ti(t,e)}}function wy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(ei(t,e))return;i.uniform3uiv(this.addr,e),ti(t,e)}}function Ey(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ei(t,e))return;i.uniform4uiv(this.addr,e),ti(t,e)}}function Nu(i){return i.version===0&&(i.compareFunction=bd,i.needsUpdate=!0),i}function Ty(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Nu(z0):r=k0,t.setTexture2D(e||r,s)}function Ay(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||G0,s)}function Ry(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Nu(H0):r=W0,t.setTextureCube(e||r,s)}function Cy(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||V0,s)}function Py(i){switch(i){case 5126:return hy;case 35664:return dy;case 35665:return fy;case 35666:return py;case 35674:return my;case 35675:return gy;case 35676:return xy;case 5124:case 35670:return _y;case 35667:case 35671:return vy;case 35668:case 35672:return yy;case 35669:case 35673:return My;case 5125:return Sy;case 36294:return by;case 36295:return wy;case 36296:return Ey;case 35678:case 36198:case 36298:case 36306:case 35682:return Ty;case 35679:case 36299:case 36307:return Ay;case 35680:case 36300:case 36308:case 36293:return Ry;case 36289:case 36303:case 36311:case 36292:return Cy}}function Iy(i,e){i.uniform1fv(this.addr,e)}function Ly(i,e){let t=jo(e,this.size,2);i.uniform2fv(this.addr,t)}function Dy(i,e){let t=jo(e,this.size,3);i.uniform3fv(this.addr,t)}function Ny(i,e){let t=jo(e,this.size,4);i.uniform4fv(this.addr,t)}function Uy(i,e){let t=jo(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Fy(i,e){let t=jo(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Oy(i,e){let t=jo(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function By(i,e){i.uniform1iv(this.addr,e)}function ky(i,e){i.uniform2iv(this.addr,e)}function zy(i,e){i.uniform3iv(this.addr,e)}function Hy(i,e){i.uniform4iv(this.addr,e)}function Vy(i,e){i.uniform1uiv(this.addr,e)}function Gy(i,e){i.uniform2uiv(this.addr,e)}function Wy(i,e){i.uniform3uiv(this.addr,e)}function Xy(i,e){i.uniform4uiv(this.addr,e)}function qy(i,e,t){let n=this.cache,s=e.length,r=Du(t,s);ei(n,r)||(i.uniform1iv(this.addr,r),ti(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Nu(z0):o=k0;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function Yy(i,e,t){let n=this.cache,s=e.length,r=Du(t,s);ei(n,r)||(i.uniform1iv(this.addr,r),ti(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||G0,r[o])}function $y(i,e,t){let n=this.cache,s=e.length,r=Du(t,s);ei(n,r)||(i.uniform1iv(this.addr,r),ti(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Nu(H0):o=W0;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function Zy(i,e,t){let n=this.cache,s=e.length,r=Du(t,s);ei(n,r)||(i.uniform1iv(this.addr,r),ti(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||V0,r[o])}function Jy(i){switch(i){case 5126:return Iy;case 35664:return Ly;case 35665:return Dy;case 35666:return Ny;case 35674:return Uy;case 35675:return Fy;case 35676:return Oy;case 5124:case 35670:return By;case 35667:case 35671:return ky;case 35668:case 35672:return zy;case 35669:case 35673:return Hy;case 5125:return Vy;case 36294:return Gy;case 36295:return Wy;case 36296:return Xy;case 35678:case 36198:case 36298:case 36306:case 35682:return qy;case 35679:case 36299:case 36307:return Yy;case 35680:case 36300:case 36308:case 36293:return $y;case 36289:case 36303:case 36311:case 36292:return Zy}}var zd=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Py(t.type)}},Hd=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Jy(t.type)}},Vd=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},Od=/(\w+)(\])?(\[|\.)?/g;function b0(i,e){i.seq.push(e),i.map[e.id]=e}function Ky(i,e,t){let n=i.name,s=n.length;for(Od.lastIndex=0;;){let r=Od.exec(n),o=Od.lastIndex,a=r[1],l=r[2]==="]",u=r[3];if(l&&(a=a|0),u===void 0||u==="["&&o+2===s){b0(t,u===void 0?new zd(a,i,e):new Hd(a,i,e));break}else{let g=t.map[a];g===void 0&&(g=new Vd(a),b0(t,g)),t=g}}}var Ko=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);Ky(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function w0(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Qy=37297,jy=0;function e1(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var E0=new qt;function t1(i){nn._getMatrix(E0,nn.workingColorSpace,i);let e=`mat3( ${E0.elements.map(t=>t.toFixed(4))} )`;switch(nn.getTransfer(i)){case Ta:return[e,"LinearTransferOETF"];case _n:return[e,"sRGBTransferOETF"];default:return Gt("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function T0(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+e1(i.getShaderSource(e),a)}else return r}function n1(i,e){let t=t1(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var i1={[rd]:"Linear",[od]:"Reinhard",[ad]:"Cineon",[ld]:"ACESFilmic",[ud]:"AgX",[hd]:"Neutral",[cd]:"Custom"};function s1(i,e){let t=i1[e];return t===void 0?(Gt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Ru=new se;function r1(){nn.getLuminanceCoefficients(Ru);let i=Ru.x.toFixed(4),e=Ru.y.toFixed(4),t=Ru.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function o1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(el).join(`
`)}function a1(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function l1(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function el(i){return i!==""}function A0(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function R0(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var c1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Gd(i){return i.replace(c1,u1)}function u1(i,e){let t=Qt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Gd(t)}var h1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function C0(i){return i.replace(h1,d1)}function d1(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function P0(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var f1={[Va]:"SHADOWMAP_TYPE_PCF",[$o]:"SHADOWMAP_TYPE_VSM"};function p1(i){return f1[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var m1={[dr]:"ENVMAP_MODE_REFRACTION"};function g1(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":m1[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var x1={[sd]:"ENVMAP_BLENDING_MULTIPLY",[$p]:"ENVMAP_BLENDING_MIX",[Zp]:"ENVMAP_BLENDING_ADD"};function _1(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":x1[i.combine]||"ENVMAP_BLENDING_NONE"}function v1(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=p1(t),u=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",d=g1(t),g=_1(t),f=o1(t),x=a1(r),_=s.createProgram(),y,h,c=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(el).join(`
`),y.length>0&&(y+=`
`),h=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(el).join(`
`),h.length>0&&(h+=`
`)):(y=[P0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(el).join(`
`),h=[P0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",t.envMap?"#define "+g:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==bs?"#define TONE_MAPPING":"",t.toneMapping!==bs?Qt.tonemapping_pars_fragment:"",t.toneMapping!==bs?s1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Qt.colorspace_pars_fragment,n1("linearToOutputTexel",t.outputColorSpace),r1(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(el).join(`
`)),o=Gd(o),o=A0(o,t),o=R0(o,t),a=Gd(a),a=A0(a,t),a=R0(a,t),o=C0(o),a=C0(a),t.isRawShaderMaterial!==!0&&(c=`#version 300 es
`,y=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,h=["#define varying in",t.glslVersion===Ed?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Ed?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+h);let v=c+y+o,w=c+h+a,S=w0(s,s.VERTEX_SHADER,v),M=w0(s,s.FRAGMENT_SHADER,w);s.attachShader(_,S),s.attachShader(_,M),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function b(P){if(i.debug.checkShaderErrors){let U=s.getProgramInfoLog(_)||"",z=s.getShaderInfoLog(S)||"",L=s.getShaderInfoLog(M)||"",I=U.trim(),N=z.trim(),q=L.trim(),F=!0,X=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(F=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,S,M);else{let G=T0(s,S,"vertex"),k=T0(s,M,"fragment");zt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+I+`
`+G+`
`+k)}else I!==""?Gt("WebGLProgram: Program Info Log:",I):(N===""||q==="")&&(X=!1);X&&(P.diagnostics={runnable:F,programLog:I,vertexShader:{log:N,prefix:y},fragmentShader:{log:q,prefix:h}})}s.deleteShader(S),s.deleteShader(M),m=new Ko(s,_),E=l1(s,_)}let m;this.getUniforms=function(){return m===void 0&&b(this),m};let E;this.getAttributes=function(){return E===void 0&&b(this),E};let T=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=s.getProgramParameter(_,Qy)),T},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=jy++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=S,this.fragmentShader=M,this}var y1=0,Wd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Xd(e),t.set(e,n)),n}},Xd=class{constructor(e){this.id=y1++,this.code=e,this.usedTimes=0}};function M1(i){return i===fr||i===Ja||i===Ka}function S1(i,e,t,n,s,r){let o=new Ca,a=new Wd,l=new Set,u=[],d=new Map,g=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(m){return l.add(m),m===0?"uv":`uv${m}`}function _(m,E,T,P,U,z){let L=P.fog,I=U.geometry,N=m.isMeshStandardMaterial||m.isMeshLambertMaterial||m.isMeshPhongMaterial?P.environment:null,q=m.isMeshStandardMaterial||m.isMeshLambertMaterial&&!m.envMap||m.isMeshPhongMaterial&&!m.envMap,F=e.get(m.envMap||N,q),X=f[m.type],G=n.precision;m.precision!==null&&(G=n.getMaxPrecision(m.precision),G!==m.precision&&Gt("WebGLProgram.getParameters:",m.precision,"not supported, using",G,"instead."));let k=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,ae=k!==void 0?k.length:0,ce=0;I.morphAttributes.position!==void 0&&(ce=1),I.morphAttributes.normal!==void 0&&(ce=2),I.morphAttributes.color!==void 0&&(ce=3);let be,j,ve,Te;if(X){let qe=As[X];be=qe.vertexShader,j=qe.fragmentShader}else{be=m.vertexShader,j=m.fragmentShader;let qe=a.getVertexShaderStage(m),H=a.getFragmentShaderStage(m);a.update(m,qe,H),ve=qe.id,Te=H.id}let Le=i.getRenderTarget(),K=i.state.buffers.depth.getReversed(),p=U.isInstancedMesh===!0,me=U.isBatchedMesh===!0,de=!!m.map,Ie=!!m.matcap,Ye=!!F,Xe=Ye&&F.isPMREMTexture===!0,kt=!!m.aoMap,Et=!!m.lightMap,en=!!m.bumpMap&&m.wireframe===!1,Oe=!!m.normalMap,_e=!!m.displacementMap,we=!!m.emissiveMap,Ke=!!m.metalnessMap,At=!!m.roughnessMap,_t=m.anisotropy>0,W=m.clearcoat>0,Xt=m.diffuseRoughness>0,pt=m.dispersion>0,Ot=m.retroreflectivity>0,Ce=m.iridescence>0,Ht=m.sheen>0,st=m.transmission>0,et=_t&&!!m.anisotropyMap,D=W&&!!m.clearcoatMap,A=W&&!!m.clearcoatNormalMap,Z=W&&!!m.clearcoatRoughnessMap,te=Xt&&!!m.diffuseRoughnessMap,re=Ce&&!!m.iridescenceMap,Ee=Ce&&!!m.iridescenceThicknessMap,Ge=Ht&&!!m.sheenColorMap,oe=Ht&&!!m.sheenRoughnessMap,Q=!!m.specularMap,ze=!!m.specularColorMap,rt=!!m.specularIntensityMap,B=st&&!!m.transmissionMap,pe=st&&!!m.thicknessMap,Pe=!!m.gradientMap,Ue=!!m.alphaMap,De=m.alphaTest>0,We=!!m.alphaHash,yt=!!m.extensions,Me=bs;m.toneMapped&&(Le===null||Le.isXRRenderTarget===!0)&&(Me=i.toneMapping);let wt=Xe?F.isCompressedCubeTexture?F.image[0].mipmaps:F.mipmaps:null,tt={shaderID:X,shaderType:m.type,shaderName:m.name,vertexShader:be,fragmentShader:j,defines:m.defines,customVertexShaderID:ve,customFragmentShaderID:Te,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:G,batching:me,batchingColor:me&&U._colorsTexture!==null,instancing:p,instancingColor:p&&U.instanceColor!==null,instancingMorph:p&&U.morphTexture!==null,outputColorSpace:Le===null?i.outputColorSpace:Le.isXRRenderTarget===!0?Le.texture.colorSpace:nn.workingColorSpace,alphaToCoverage:!!m.alphaToCoverage,map:de,matcap:Ie,envMap:Ye,envMapMode:Ye&&F.mapping,envMapPMREM:Xe,envMapMaxLod:Xe?wt.length-1:null,envMapSize:Xe?wt[0].width:null,aoMap:kt,lightMap:Et,bumpMap:en,normalMap:Oe,displacementMap:_e,emissiveMap:we,normalMapObjectSpace:Oe&&m.normalMapType===Qp,normalMapTangentSpace:Oe&&m.normalMapType===yd,packedNormalMap:Oe&&m.normalMapType===yd&&M1(m.normalMap.format),metalnessMap:Ke,roughnessMap:At,anisotropy:_t,anisotropyMap:et,clearcoat:W,clearcoatMap:D,clearcoatNormalMap:A,clearcoatRoughnessMap:Z,diffuseRoughness:Xt,diffuseRoughnessMap:te,dispersion:pt,retroreflection:Ot,iridescence:Ce,iridescenceMap:re,iridescenceThicknessMap:Ee,sheen:Ht,sheenColorMap:Ge,sheenRoughnessMap:oe,specularMap:Q,specularColorMap:ze,specularIntensityMap:rt,transmission:st,transmissionMap:B,thicknessMap:pe,gradientMap:Pe,opaque:m.transparent===!1&&m.blending===Zo&&m.alphaToCoverage===!1,alphaMap:Ue,alphaTest:De,alphaHash:We,combine:m.combine,mapUv:de&&x(m.map.channel),aoMapUv:kt&&x(m.aoMap.channel),lightMapUv:Et&&x(m.lightMap.channel),bumpMapUv:en&&x(m.bumpMap.channel),normalMapUv:Oe&&x(m.normalMap.channel),displacementMapUv:_e&&x(m.displacementMap.channel),emissiveMapUv:we&&x(m.emissiveMap.channel),metalnessMapUv:Ke&&x(m.metalnessMap.channel),roughnessMapUv:At&&x(m.roughnessMap.channel),anisotropyMapUv:et&&x(m.anisotropyMap.channel),clearcoatMapUv:D&&x(m.clearcoatMap.channel),clearcoatNormalMapUv:A&&x(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Z&&x(m.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:te&&x(m.diffuseRoughnessMap.channel),iridescenceMapUv:re&&x(m.iridescenceMap.channel),iridescenceThicknessMapUv:Ee&&x(m.iridescenceThicknessMap.channel),sheenColorMapUv:Ge&&x(m.sheenColorMap.channel),sheenRoughnessMapUv:oe&&x(m.sheenRoughnessMap.channel),specularMapUv:Q&&x(m.specularMap.channel),specularColorMapUv:ze&&x(m.specularColorMap.channel),specularIntensityMapUv:rt&&x(m.specularIntensityMap.channel),transmissionMapUv:B&&x(m.transmissionMap.channel),thicknessMapUv:pe&&x(m.thicknessMap.channel),alphaMapUv:Ue&&x(m.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(Oe||_t),vertexNormals:!!I.attributes.normal,vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!I.attributes.uv&&(de||Ue),fog:!!L,useFog:m.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:m.wireframe===!1&&(m.flatShading===!0||I.attributes.normal===void 0&&Oe===!1&&(m.isMeshLambertMaterial||m.isMeshPhongMaterial||m.isMeshStandardMaterial||m.isMeshPhysicalMaterial)),sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:g,reversedDepthBuffer:K,skinning:U.isSkinnedMesh===!0,hasPositionAttribute:I.attributes.position!==void 0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:ae,morphTextureStride:ce,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbeGrids:z.filter(qe=>qe.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:m.dithering,shadowMapEnabled:i.shadowMap.enabled&&T.length>0,shadowMapType:i.shadowMap.type,toneMapping:Me,decodeVideoTexture:de&&m.map.isVideoTexture===!0&&nn.getTransfer(m.map.colorSpace)===_n,decodeVideoTextureEmissive:we&&m.emissiveMap.isVideoTexture===!0&&nn.getTransfer(m.emissiveMap.colorSpace)===_n,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===Ss,flipSided:m.side===ci,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:yt&&m.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(yt&&m.extensions.multiDraw===!0||me)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return tt.vertexUv1s=l.has(1),tt.vertexUv2s=l.has(2),tt.vertexUv3s=l.has(3),l.clear(),tt}function y(m){let E=[];if(m.shaderID?E.push(m.shaderID):(E.push(m.customVertexShaderID),E.push(m.customFragmentShaderID)),m.defines!==void 0)for(let T in m.defines)E.push(T),E.push(m.defines[T]);return m.isRawShaderMaterial===!1&&(h(E,m),c(E,m)),E.push(m.customProgramCacheKey),E.join()}function h(m,E){m.push(E.precision),m.push(E.outputColorSpace),m.push(E.envMapMode),m.push(E.envMapPMREM),m.push(E.envMapMaxLod),m.push(E.envMapSize),m.push(E.mapUv),m.push(E.alphaMapUv),m.push(E.lightMapUv),m.push(E.aoMapUv),m.push(E.bumpMapUv),m.push(E.normalMapUv),m.push(E.displacementMapUv),m.push(E.emissiveMapUv),m.push(E.metalnessMapUv),m.push(E.roughnessMapUv),m.push(E.anisotropyMapUv),m.push(E.clearcoatMapUv),m.push(E.clearcoatNormalMapUv),m.push(E.clearcoatRoughnessMapUv),m.push(E.diffuseRoughnessMapUv),m.push(E.iridescenceMapUv),m.push(E.iridescenceThicknessMapUv),m.push(E.sheenColorMapUv),m.push(E.sheenRoughnessMapUv),m.push(E.specularMapUv),m.push(E.specularColorMapUv),m.push(E.specularIntensityMapUv),m.push(E.transmissionMapUv),m.push(E.thicknessMapUv),m.push(E.combine),m.push(E.fogExp2),m.push(E.sizeAttenuation),m.push(E.morphTargetsCount),m.push(E.numSunLights),m.push(E.numDirLights),m.push(E.numPointLights),m.push(E.numSpotLights),m.push(E.numSpotLightMaps),m.push(E.numHemiLights),m.push(E.numRectAreaLights),m.push(E.numSunLightShadows),m.push(E.numDirLightShadows),m.push(E.numPointLightShadows),m.push(E.numSpotLightShadows),m.push(E.numSpotLightShadowsWithMaps),m.push(E.numLightProbeGrids),m.push(E.shadowMapType),m.push(E.toneMapping),m.push(E.numClippingPlanes),m.push(E.numClipIntersection),m.push(E.depthPacking)}function c(m,E){o.disableAll(),E.instancing&&o.enable(0),E.instancingColor&&o.enable(1),E.instancingMorph&&o.enable(2),E.matcap&&o.enable(3),E.envMap&&o.enable(4),E.normalMapObjectSpace&&o.enable(5),E.normalMapTangentSpace&&o.enable(6),E.clearcoat&&o.enable(7),E.iridescence&&o.enable(8),E.alphaTest&&o.enable(9),E.vertexColors&&o.enable(10),E.vertexAlphas&&o.enable(11),E.vertexUv1s&&o.enable(12),E.vertexUv2s&&o.enable(13),E.vertexUv3s&&o.enable(14),E.vertexTangents&&o.enable(15),E.anisotropy&&o.enable(16),E.alphaHash&&o.enable(17),E.batching&&o.enable(18),E.dispersion&&o.enable(19),E.retroreflection&&o.enable(24),E.diffuseRoughness&&o.enable(25),E.batchingColor&&o.enable(20),E.gradientMap&&o.enable(21),E.packedNormalMap&&o.enable(22),E.vertexNormals&&o.enable(23),m.push(o.mask),o.disableAll(),E.fog&&o.enable(0),E.useFog&&o.enable(1),E.flatShading&&o.enable(2),E.logarithmicDepthBuffer&&o.enable(3),E.reversedDepthBuffer&&o.enable(4),E.skinning&&o.enable(5),E.morphTargets&&o.enable(6),E.morphNormals&&o.enable(7),E.morphColors&&o.enable(8),E.premultipliedAlpha&&o.enable(9),E.shadowMapEnabled&&o.enable(10),E.doubleSided&&o.enable(11),E.flipSided&&o.enable(12),E.useDepthPacking&&o.enable(13),E.dithering&&o.enable(14),E.transmission&&o.enable(15),E.sheen&&o.enable(16),E.opaque&&o.enable(17),E.pointsUvs&&o.enable(18),E.decodeVideoTexture&&o.enable(19),E.decodeVideoTextureEmissive&&o.enable(20),E.alphaToCoverage&&o.enable(21),E.numLightProbeGrids>0&&o.enable(22),E.hasPositionAttribute&&o.enable(23),m.push(o.mask)}function v(m){let E=f[m.type],T;if(E){let P=As[E];T=h0.clone(P.uniforms)}else T=m.uniforms;return T}function w(m,E){let T=d.get(E);return T!==void 0?++T.usedTimes:(T=new v1(i,E,m,s),u.push(T),d.set(E,T)),T}function S(m){if(--m.usedTimes===0){let E=u.indexOf(m);u[E]=u[u.length-1],u.pop(),d.delete(m.cacheKey),m.destroy()}}function M(m){a.remove(m)}function b(){a.dispose()}return{getParameters:_,getProgramCacheKey:y,getUniforms:v,acquireProgram:w,releaseProgram:S,releaseShaderCache:M,programs:u,dispose:b}}function b1(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function w1(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function I0(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function L0(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(f){let x=0;return f.isInstancedMesh&&(x+=2),f.isSkinnedMesh&&(x+=1),x}function a(f,x,_,y,h,c){let v=i[e];return v===void 0?(v={id:f.id,object:f,geometry:x,material:_,materialVariant:o(f),groupOrder:y,renderOrder:f.renderOrder,z:h,group:c},i[e]=v):(v.id=f.id,v.object=f,v.geometry=x,v.material=_,v.materialVariant=o(f),v.groupOrder=y,v.renderOrder=f.renderOrder,v.z=h,v.group=c),e++,v}function l(f,x,_,y,h,c,v){v.reversedDepth===!0&&(h=-h);let w=a(f,x,_,y,h,c);_.transmission>0?n.push(w):_.transparent===!0?s.push(w):t.push(w)}function u(f,x,_,y,h,c){let v=a(f,x,_,y,h,c);_.transmission>0?n.unshift(v):_.transparent===!0?s.unshift(v):t.unshift(v)}function d(f,x){t.length>1&&t.sort(f||w1),n.length>1&&n.sort(x||I0),s.length>1&&s.sort(x||I0)}function g(){for(let f=e,x=i.length;f<x;f++){let _=i[f];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:u,finish:g,sort:d}}function E1(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new L0,i.set(n,[o])):s>=r.length?(o=new L0,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function T1(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new se,color:new hn};break;case"SpotLight":t={position:new se,direction:new se,color:new hn,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new se,color:new hn,distance:0,decay:0};break;case"HemisphereLight":t={direction:new se,skyColor:new hn,groundColor:new hn};break;case"RectAreaLight":t={color:new hn,position:new se,halfWidth:new se,halfHeight:new se};break}return i[e.id]=t,t}}}function A1(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rn};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rn};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rn,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var R1=0;function C1(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function P1(i){let e=new T1,t=A1(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new se,r=new ln,o=new ln;function a(u){let d=0,g=0,f=0,x=0,_=0,y=0,h=0,c=0,v=0,w=0,S=0,M=0,b=0,m=0,E=0,T=0;u.sort(C1);for(let U=0,z=u.length;U<z;U++){let L=u[U],I=L.color,N=L.intensity,q=L.distance,F=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===fr?F=L.shadow.map.texture:F=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)d+=I.r*N,g+=I.g*N,f+=I.b*N;else if(L.isSunLight){let X=e.get(L);if(X.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let G=L.shadow,k=t.get(L);k.shadowIntensity=G.intensity,k.shadowBias=G.bias,k.shadowNormalBias=G.normalBias,k.shadowRadius=G.radius,k.shadowMapSize.copy(G.mapSize).multiply(G.getFrameExtents()),n.sunShadow[_]=k,n.sunShadowMap[_]=F;let ae=G.getViewportCount();for(let ce=0;ce<ae;ce++)n.sunShadowMatrix[y+ce]=G.getMatrix(ce),n.sunShadowCascade[y+ce]=G._cascadeData[ce];y+=ae,_++}n.sun[x]=X,x++}else if(L.isDirectionalLight){let X=e.get(L);if(X.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let G=L.shadow,k=t.get(L);k.shadowIntensity=G.intensity,k.shadowBias=G.bias,k.shadowNormalBias=G.normalBias,k.shadowRadius=G.radius,k.shadowMapSize=G.mapSize,n.directionalShadow[h]=k,n.directionalShadowMap[h]=F,n.directionalShadowMatrix[h]=L.shadow.matrix,M++}n.directional[h]=X,h++}else if(L.isSpotLight){let X=e.get(L);X.position.setFromMatrixPosition(L.matrixWorld),X.color.copy(I).multiplyScalar(N),X.distance=q,X.coneCos=Math.cos(L.angle),X.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),X.decay=L.decay,n.spot[v]=X;let G=L.shadow;if(L.map&&(n.spotLightMap[E]=L.map,E++,G.updateMatrices(L),L.castShadow&&T++),n.spotLightMatrix[v]=G.matrix,L.castShadow){let k=t.get(L);k.shadowIntensity=G.intensity,k.shadowBias=G.bias,k.shadowNormalBias=G.normalBias,k.shadowRadius=G.radius,k.shadowMapSize=G.mapSize,n.spotShadow[v]=k,n.spotShadowMap[v]=F,m++}v++}else if(L.isRectAreaLight){let X=e.get(L);X.color.copy(I).multiplyScalar(N),X.halfWidth.set(L.width*.5,0,0),X.halfHeight.set(0,L.height*.5,0),n.rectArea[w]=X,w++}else if(L.isPointLight){let X=e.get(L);if(X.color.copy(L.color).multiplyScalar(L.intensity),X.distance=L.distance,X.decay=L.decay,L.castShadow){let G=L.shadow,k=t.get(L);k.shadowIntensity=G.intensity,k.shadowBias=G.bias,k.shadowNormalBias=G.normalBias,k.shadowRadius=G.radius,k.shadowMapSize=G.mapSize,k.shadowCameraNear=G.camera.near,k.shadowCameraFar=G.camera.far,n.pointShadow[c]=k,n.pointShadowMap[c]=F,n.pointShadowMatrix[c]=L.shadow.matrix,b++}n.point[c]=X,c++}else if(L.isHemisphereLight){let X=e.get(L);X.skyColor.copy(L.color).multiplyScalar(N),X.groundColor.copy(L.groundColor).multiplyScalar(N),n.hemi[S]=X,S++}}w>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=it.LTC_FLOAT_1,n.rectAreaLTC2=it.LTC_FLOAT_2):(n.rectAreaLTC1=it.LTC_HALF_1,n.rectAreaLTC2=it.LTC_HALF_2)),n.ambient[0]=d,n.ambient[1]=g,n.ambient[2]=f;let P=n.hash;(P.sunLength!==x||P.directionalLength!==h||P.pointLength!==c||P.spotLength!==v||P.rectAreaLength!==w||P.hemiLength!==S||P.numSunShadows!==_||P.numDirectionalShadows!==M||P.numPointShadows!==b||P.numSpotShadows!==m||P.numSpotMaps!==E)&&(n.sun.length=x,n.directional.length=h,n.spot.length=v,n.rectArea.length=w,n.point.length=c,n.hemi.length=S,n.sunShadow.length=_,n.sunShadowMap.length=_,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.directionalShadowMatrix.length=M,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=m,n.spotShadowMap.length=m,n.spotLightMatrix.length=m+E-T,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=T,P.sunLength=x,P.directionalLength=h,P.pointLength=c,P.spotLength=v,P.rectAreaLength=w,P.hemiLength=S,P.numSunShadows=_,P.numDirectionalShadows=M,P.numPointShadows=b,P.numSpotShadows=m,P.numSpotMaps=E,n.version=R1++)}function l(u,d){let g=0,f=0,x=0,_=0,y=0,h=0,c=d.matrixWorldInverse;for(let v=0,w=u.length;v<w;v++){let S=u[v];if(S.isSunLight){let M=n.sun[g];M.direction.setFromMatrixPosition(S.matrixWorld),M.direction.transformDirection(c),g++}else if(S.isDirectionalLight){let M=n.directional[f];M.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(c),f++}else if(S.isSpotLight){let M=n.spot[_];M.position.setFromMatrixPosition(S.matrixWorld),M.position.applyMatrix4(c),M.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(c),_++}else if(S.isRectAreaLight){let M=n.rectArea[y];M.position.setFromMatrixPosition(S.matrixWorld),M.position.applyMatrix4(c),o.identity(),r.copy(S.matrixWorld),r.premultiply(c),o.extractRotation(r),M.halfWidth.set(S.width*.5,0,0),M.halfHeight.set(0,S.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),y++}else if(S.isPointLight){let M=n.point[x];M.position.setFromMatrixPosition(S.matrixWorld),M.position.applyMatrix4(c),x++}else if(S.isHemisphereLight){let M=n.hemi[h];M.direction.setFromMatrixPosition(S.matrixWorld),M.direction.transformDirection(c),h++}}}return{setup:a,setupView:l,state:n}}function D0(i){let e=new P1(i),t=[],n=[],s=[];function r(g){d.camera=g,t.length=0,n.length=0,s.length=0}function o(g){g.isLightProbeGrid?s.push(g):t.push(g)}function a(g){n.push(g)}function l(){e.setup(t),s.sort((g,f)=>g.priority-f.priority||g.id-f.id)}function u(g){e.setupView(t,g)}let d={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:d,setupLights:l,setupLightsView:u,pushLight:o,pushShadow:a}}function I1(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new D0(i),e.set(s,[a])):r>=o.length?(a=new D0(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var L1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,D1=`uniform sampler2D shadow_pass;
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
}`,N1=[new se(1,0,0),new se(-1,0,0),new se(0,1,0),new se(0,-1,0),new se(0,0,1),new se(0,0,-1)],U1=[new se(0,-1,0),new se(0,-1,0),new se(0,0,1),new se(0,0,-1),new se(0,-1,0),new se(0,-1,0)],N0=new ln,ja=new se,Bd=new se;function F1(i,e,t){let n=new Vr,s=new rn,r=new rn,o=new En,a=new wc,l=new Ec,u={},d=t.maxTextureSize,g={[hr]:ci,[ci]:hr,[Ss]:Ss},f=new Vn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new rn},radius:{value:4}},vertexShader:L1,fragmentShader:D1}),x=f.clone();x.defines.HORIZONTAL_PASS=1;let _=new jn;_.setAttribute("position",new Tn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new ut(_,f),h=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Va;let c=this.type;this.render=function(b,m,E){if(h.enabled===!1||h.autoUpdate===!1&&h.needsUpdate===!1||b.length===0)return;this.type===Dp&&(Gt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Va);let T=i.getRenderTarget(),P=i.getActiveCubeFace(),U=i.getActiveMipmapLevel(),z=i.state;z.setBlending(Gr),z.buffers.depth.getReversed()===!0?z.buffers.color.setClear(0,0,0,0):z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);let L=c!==this.type;L&&m.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(N=>N.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,N=b.length;I<N;I++){let q=b[I],F=q.shadow;if(F===void 0){Gt("WebGLShadowMap:",q,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;s.copy(F.mapSize);let X=F.getFrameExtents();s.multiply(X),r.copy(F.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(r.x=Math.floor(d/X.x),s.x=r.x*X.x,F.mapSize.x=r.x),s.y>d&&(r.y=Math.floor(d/X.y),s.y=r.y*X.y,F.mapSize.y=r.y));let G=i.state.buffers.depth.getReversed();if(F.camera._reversedDepth=G,F.map===null||L===!0){if(F.map!==null&&(F.map.depthTexture!==null&&(F.map.depthTexture.dispose(),F.map.depthTexture=null),F.map.dispose()),this.type===$o){if(q.isPointLight){Gt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}F.map=new vi(s.x,s.y,{format:fr,type:os,minFilter:zn,magFilter:zn,generateMipmaps:!1}),F.map.texture.name=q.name+".shadowMap",F.map.depthTexture=new Gs(s.x,s.y,Hi),F.map.depthTexture.name=q.name+".shadowMapDepth",F.map.depthTexture.format=_s,F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=An,F.map.depthTexture.magFilter=An}else q.isPointLight?(F.map=new tl(s.x),F.map.depthTexture=new Na(s.x,rs)):(F.map=new vi(s.x,s.y),F.map.depthTexture=new Gs(s.x,s.y,rs)),F.map.depthTexture.name=q.name+".shadowMap",F.map.depthTexture.format=_s,this.type===Va?(F.map.depthTexture.compareFunction=G?Sd:Md,F.map.depthTexture.minFilter=zn,F.map.depthTexture.magFilter=zn):(F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=An,F.map.depthTexture.magFilter=An);F.camera.updateProjectionMatrix()}F.map.isWebGLCubeRenderTarget!==!0&&(F.map.width!==s.x||F.map.height!==s.y)&&F.map.setSize(s.x,s.y);let k=F.map.isWebGLCubeRenderTarget?6:F.getViewportCount();q.isPointLight!==!0&&F.updateMatrices(q,E);let ae=(F.camera.layers.mask&4294967294)!==0?F.camera.layers:E.layers;for(let ce=0;ce<k;ce++){let be=F.getCamera(ce);if(q.isPointLight){let j=F.camera,ve=F.matrix,Te=q.distance||j.far;Te!==j.far&&(j.far=Te,j.updateProjectionMatrix()),ja.setFromMatrixPosition(q.matrixWorld),j.position.copy(ja),Bd.copy(j.position),Bd.add(N1[ce]),j.up.copy(U1[ce]),j.lookAt(Bd),j.updateMatrixWorld(),ve.makeTranslation(-ja.x,-ja.y,-ja.z),N0.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),F._frustum.setFromProjectionMatrix(N0,j.coordinateSystem,j.reversedDepth)}if(F.map.isWebGLCubeRenderTarget)i.setRenderTarget(F.map,ce),i.clear();else{ce===0&&(i.setRenderTarget(F.map),i.clear());let j=F.getViewport(ce);o.set(r.x*j.x,r.y*j.y,r.x*j.z,r.y*j.w),z.viewport(o)}n=F.getFrustum(ce),S(m,E,be,q,ae,this.type)}F.isPointLightShadow!==!0&&this.type===$o&&v(F,E),F.needsUpdate=!1}c=this.type,h.needsUpdate=!1,i.setRenderTarget(T,P,U)};function v(b,m){let E=e.update(y);f.defines.VSM_SAMPLES!==b.blurSamples&&(f.defines.VSM_SAMPLES=b.blurSamples,x.defines.VSM_SAMPLES=b.blurSamples,f.needsUpdate=!0,x.needsUpdate=!0),b.mapPass===null?b.mapPass=new vi(s.x,s.y,{format:fr,type:os}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),f.uniforms.shadow_pass.value=b.map.depthTexture,f.uniforms.resolution.value.set(b.map.width,b.map.height),f.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(m,null,E,f,y,null),x.uniforms.shadow_pass.value=b.mapPass.texture,x.uniforms.resolution.value.set(b.map.width,b.map.height),x.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(m,null,E,x,y,null)}function w(b,m,E,T){let P=null,U=E.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(U!==void 0)P=U;else if(P=E.isPointLight===!0?l:a,i.localClippingEnabled&&m.clipShadows===!0&&Array.isArray(m.clippingPlanes)&&m.clippingPlanes.length!==0||m.displacementMap&&m.displacementScale!==0||m.alphaMap&&m.alphaTest>0||m.map&&m.alphaTest>0||m.alphaToCoverage===!0){let z=P.uuid,L=m.uuid,I=u[z];I===void 0&&(I={},u[z]=I);let N=I[L];N===void 0&&(N=P.clone(),I[L]=N,m.addEventListener("dispose",M)),P=N}if(P.visible=m.visible,P.wireframe=m.wireframe,T===$o?P.side=m.shadowSide!==null?m.shadowSide:m.side:P.side=m.shadowSide!==null?m.shadowSide:g[m.side],P.alphaMap=m.alphaMap,P.alphaTest=m.alphaToCoverage===!0?.5:m.alphaTest,P.map=m.map,P.clipShadows=m.clipShadows,P.clippingPlanes=m.clippingPlanes,P.clipIntersection=m.clipIntersection,P.displacementMap=m.displacementMap,P.displacementScale=m.displacementScale,P.displacementBias=m.displacementBias,P.wireframeLinewidth=m.wireframeLinewidth,P.linewidth=m.linewidth,E.isPointLight===!0&&P.isMeshDistanceMaterial===!0){let z=i.properties.get(P);z.light=E}return P}function S(b,m,E,T,P,U){if(b.visible===!1)return;if(b.layers.test(P)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&U===$o)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,b.matrixWorld);let I=e.update(b),N=b.material;if(Array.isArray(N)){let q=I.groups;for(let F=0,X=q.length;F<X;F++){let G=q[F],k=N[G.materialIndex];if(k&&k.visible){let ae=w(b,k,T,U);b.onBeforeShadow(i,b,m,E,I,ae,G),i.renderBufferDirect(E,null,I,ae,b,G),b.onAfterShadow(i,b,m,E,I,ae,G)}}}else if(N.visible){let q=w(b,N,T,U);b.onBeforeShadow(i,b,m,E,I,q,null),i.renderBufferDirect(E,null,I,q,b,null),b.onAfterShadow(i,b,m,E,I,q,null)}}let L=b.children;for(let I=0,N=L.length;I<N;I++)S(L[I],m,E,T,P,U)}function M(b){b.target.removeEventListener("dispose",M);for(let E in u){let T=u[E],P=b.target.uuid;P in T&&(T[P].dispose(),delete T[P])}}}function O1(i,e){function t(){let B=!1,pe=new En,Pe=null,Ue=new En(0,0,0,0);return{setMask:function(De){Pe!==De&&!B&&(i.colorMask(De,De,De,De),Pe=De)},setLocked:function(De){B=De},setClear:function(De,We,yt,Me,wt){wt===!0&&(De*=Me,We*=Me,yt*=Me),pe.set(De,We,yt,Me),Ue.equals(pe)===!1&&(i.clearColor(De,We,yt,Me),Ue.copy(pe))},reset:function(){B=!1,Pe=null,Ue.set(-1,0,0,0)}}}function n(){let B=!1,pe=!1,Pe=null,Ue=null,De=null;return{setReversed:function(We){if(pe!==We){let yt=e.get("EXT_clip_control");We?yt.clipControlEXT(yt.LOWER_LEFT_EXT,yt.ZERO_TO_ONE_EXT):yt.clipControlEXT(yt.LOWER_LEFT_EXT,yt.NEGATIVE_ONE_TO_ONE_EXT),pe=We;let Me=De;De=null,this.setClear(Me)}},getReversed:function(){return pe},setTest:function(We){We?K(i.DEPTH_TEST):p(i.DEPTH_TEST)},setMask:function(We){Pe!==We&&!B&&(i.depthMask(We),Pe=We)},setFunc:function(We){if(pe&&(We=c0[We]),Ue!==We){switch(We){case ac:i.depthFunc(i.NEVER);break;case lc:i.depthFunc(i.ALWAYS);break;case cc:i.depthFunc(i.LESS);break;case zo:i.depthFunc(i.LEQUAL);break;case uc:i.depthFunc(i.EQUAL);break;case hc:i.depthFunc(i.GEQUAL);break;case dc:i.depthFunc(i.GREATER);break;case fc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ue=We}},setLocked:function(We){B=We},setClear:function(We){De!==We&&(De=We,pe&&(We=1-We),i.clearDepth(We))},reset:function(){B=!1,Pe=null,Ue=null,De=null,pe=!1}}}function s(){let B=!1,pe=null,Pe=null,Ue=null,De=null,We=null,yt=null,Me=null,wt=null;return{setTest:function(tt){B||(tt?K(i.STENCIL_TEST):p(i.STENCIL_TEST))},setMask:function(tt){pe!==tt&&!B&&(i.stencilMask(tt),pe=tt)},setFunc:function(tt,qe,H){(Pe!==tt||Ue!==qe||De!==H)&&(i.stencilFunc(tt,qe,H),Pe=tt,Ue=qe,De=H)},setOp:function(tt,qe,H){(We!==tt||yt!==qe||Me!==H)&&(i.stencilOp(tt,qe,H),We=tt,yt=qe,Me=H)},setLocked:function(tt){B=tt},setClear:function(tt){wt!==tt&&(i.clearStencil(tt),wt=tt)},reset:function(){B=!1,pe=null,Pe=null,Ue=null,De=null,We=null,yt=null,Me=null,wt=null}}}let r=new t,o=new n,a=new s,l={},u=new WeakMap,d={},g={},f={},x=new WeakMap,_=[],y=null,h=!1,c=null,v=null,w=null,S=null,M=null,b=null,m=null,E=new hn(0,0,0),T=0,P=!1,U=null,z=null,L=null,I=null,N=null,q=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),F=!1,X=0,G=i.getParameter(i.VERSION);G.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(G)[1]),F=X>=1):G.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),F=X>=2);let k=null,ae={},ce=i.getParameter(i.SCISSOR_BOX),be=i.getParameter(i.VIEWPORT),j=new En().fromArray(ce),ve=new En().fromArray(be);function Te(B,pe,Pe,Ue){let De=new Uint8Array(4),We=i.createTexture();i.bindTexture(B,We),i.texParameteri(B,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(B,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let yt=0;yt<Pe;yt++)B===i.TEXTURE_3D||B===i.TEXTURE_2D_ARRAY?i.texImage3D(pe,0,i.RGBA,1,1,Ue,0,i.RGBA,i.UNSIGNED_BYTE,De):i.texImage2D(pe+yt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,De);return We}let Le={};Le[i.TEXTURE_2D]=Te(i.TEXTURE_2D,i.TEXTURE_2D,1),Le[i.TEXTURE_CUBE_MAP]=Te(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Le[i.TEXTURE_2D_ARRAY]=Te(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Le[i.TEXTURE_3D]=Te(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),K(i.DEPTH_TEST),o.setFunc(zo),Oe(!1),_e(Qh),K(i.CULL_FACE),Et(Gr);function K(B){d[B]!==!0&&(i.enable(B),d[B]=!0)}function p(B){d[B]!==!1&&(i.disable(B),d[B]=!1)}function me(B,pe){return B===i.FRAMEBUFFER?f[i.DRAW_FRAMEBUFFER]===pe&&f[i.READ_FRAMEBUFFER]===pe?!1:(i.bindFramebuffer(i.FRAMEBUFFER,pe),f[i.DRAW_FRAMEBUFFER]=pe,f[i.READ_FRAMEBUFFER]=pe,!0):f[B]===pe?!1:(i.bindFramebuffer(B,pe),f[B]=pe,!0)}function de(B){return B===i.FRAMEBUFFER&&(B=i.DRAW_FRAMEBUFFER),f[B]||null}function Ie(B,pe){let Pe=_,Ue=!1;if(B){Pe=x.get(pe),Pe===void 0&&(Pe=[],x.set(pe,Pe));let De=B.textures;if(Pe.length!==De.length||Pe[0]!==i.COLOR_ATTACHMENT0){for(let We=0,yt=De.length;We<yt;We++)Pe[We]=i.COLOR_ATTACHMENT0+We;Pe.length=De.length,Ue=!0}}else Pe[0]!==i.BACK&&(Pe[0]=i.BACK,Ue=!0);Ue&&i.drawBuffers(Pe)}function Ye(B){return y!==B?(i.useProgram(B),y=B,!0):!1}let Xe={[Wr]:i.FUNC_ADD,[Np]:i.FUNC_SUBTRACT,[Up]:i.FUNC_REVERSE_SUBTRACT};Xe[Fp]=i.MIN,Xe[Op]=i.MAX;let kt={[Ga]:i.ZERO,[zc]:i.ONE,[Hc]:i.SRC_COLOR,[nd]:i.SRC_ALPHA,[Gp]:i.SRC_ALPHA_SATURATE,[Hp]:i.DST_COLOR,[kp]:i.DST_ALPHA,[Bp]:i.ONE_MINUS_SRC_COLOR,[id]:i.ONE_MINUS_SRC_ALPHA,[Vp]:i.ONE_MINUS_DST_COLOR,[zp]:i.ONE_MINUS_DST_ALPHA,[Wp]:i.CONSTANT_COLOR,[Xp]:i.ONE_MINUS_CONSTANT_COLOR,[qp]:i.CONSTANT_ALPHA,[Yp]:i.ONE_MINUS_CONSTANT_ALPHA};function Et(B,pe,Pe,Ue,De,We,yt,Me,wt,tt){if(B===Gr){h===!0&&(p(i.BLEND),h=!1);return}if(h===!1&&(K(i.BLEND),h=!0),B!==kc){if(B!==c||tt!==P){if((v!==Wr||M!==Wr)&&(i.blendEquation(i.FUNC_ADD),v=Wr,M=Wr),tt)switch(B){case Zo:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case jh:i.blendFunc(i.ONE,i.ONE);break;case ed:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case td:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:zt("WebGLState: Invalid blending: ",B);break}else switch(B){case Zo:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case jh:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case ed:zt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case td:zt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:zt("WebGLState: Invalid blending: ",B);break}w=null,S=null,b=null,m=null,E.set(0,0,0),T=0,c=B,P=tt}return}De=De||pe,We=We||Pe,yt=yt||Ue,(pe!==v||De!==M)&&(i.blendEquationSeparate(Xe[pe],Xe[De]),v=pe,M=De),(Pe!==w||Ue!==S||We!==b||yt!==m)&&(i.blendFuncSeparate(kt[Pe],kt[Ue],kt[We],kt[yt]),w=Pe,S=Ue,b=We,m=yt),(Me.equals(E)===!1||wt!==T)&&(i.blendColor(Me.r,Me.g,Me.b,wt),E.copy(Me),T=wt),c=B,P=!1}function en(B,pe){B.side===Ss?p(i.CULL_FACE):K(i.CULL_FACE);let Pe=B.side===ci;pe&&(Pe=!Pe),Oe(Pe),B.blending===Zo&&B.transparent===!1?Et(Gr):Et(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),o.setFunc(B.depthFunc),o.setTest(B.depthTest),o.setMask(B.depthWrite),r.setMask(B.colorWrite);let Ue=B.stencilWrite;a.setTest(Ue),Ue&&(a.setMask(B.stencilWriteMask),a.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),a.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),Ke(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?K(i.SAMPLE_ALPHA_TO_COVERAGE):p(i.SAMPLE_ALPHA_TO_COVERAGE)}function Oe(B){U!==B&&(B?i.frontFace(i.CW):i.frontFace(i.CCW),U=B)}function _e(B){B!==Ip?(K(i.CULL_FACE),B!==z&&(B===Qh?i.cullFace(i.BACK):B===Lp?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):p(i.CULL_FACE),z=B}function we(B){B!==L&&(F&&i.lineWidth(B),L=B)}function Ke(B,pe,Pe){B?(K(i.POLYGON_OFFSET_FILL),(I!==pe||N!==Pe)&&(I=pe,N=Pe,o.getReversed()&&(pe=-pe,Pe=-Pe),i.polygonOffset(pe,Pe))):p(i.POLYGON_OFFSET_FILL)}function At(B){B?K(i.SCISSOR_TEST):p(i.SCISSOR_TEST)}function _t(B){B===void 0&&(B=i.TEXTURE0+q-1),k!==B&&(i.activeTexture(B),k=B)}function W(B,pe,Pe){Pe===void 0&&(k===null?Pe=i.TEXTURE0+q-1:Pe=k);let Ue=ae[Pe];Ue===void 0&&(Ue={type:void 0,texture:void 0},ae[Pe]=Ue),(Ue.type!==B||Ue.texture!==pe)&&(k!==Pe&&(i.activeTexture(Pe),k=Pe),i.bindTexture(B,pe||Le[B]),Ue.type=B,Ue.texture=pe)}function Xt(){let B=ae[k];B!==void 0&&B.type!==void 0&&(i.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function pt(){try{i.compressedTexImage2D(...arguments)}catch(B){zt("WebGLState:",B)}}function Ot(){try{i.compressedTexImage3D(...arguments)}catch(B){zt("WebGLState:",B)}}function Ce(){try{i.texSubImage2D(...arguments)}catch(B){zt("WebGLState:",B)}}function Ht(){try{i.texSubImage3D(...arguments)}catch(B){zt("WebGLState:",B)}}function st(){try{i.compressedTexSubImage2D(...arguments)}catch(B){zt("WebGLState:",B)}}function et(){try{i.compressedTexSubImage3D(...arguments)}catch(B){zt("WebGLState:",B)}}function D(){try{i.texStorage2D(...arguments)}catch(B){zt("WebGLState:",B)}}function A(){try{i.texStorage3D(...arguments)}catch(B){zt("WebGLState:",B)}}function Z(){try{i.texImage2D(...arguments)}catch(B){zt("WebGLState:",B)}}function te(){try{i.texImage3D(...arguments)}catch(B){zt("WebGLState:",B)}}function re(B){return g[B]!==void 0?g[B]:i.getParameter(B)}function Ee(B,pe){g[B]!==pe&&(i.pixelStorei(B,pe),g[B]=pe)}function Ge(B){j.equals(B)===!1&&(i.scissor(B.x,B.y,B.z,B.w),j.copy(B))}function oe(B){ve.equals(B)===!1&&(i.viewport(B.x,B.y,B.z,B.w),ve.copy(B))}function Q(B,pe){let Pe=u.get(pe);Pe===void 0&&(Pe=new WeakMap,u.set(pe,Pe));let Ue=Pe.get(B);Ue===void 0&&(Ue=i.getUniformBlockIndex(pe,B.name),i.uniformBlockBinding(pe,Ue,Ue),Pe.set(B,Ue))}function ze(B,pe,Pe){let De=u.get(pe).get(B);l[De]!==Pe&&(i.bindBufferBase(i.UNIFORM_BUFFER,De,Pe),l[De]=Pe)}function rt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),d={},g={},k=null,ae={},f={},l={},x=new WeakMap,_=[],y=null,h=!1,c=null,v=null,w=null,S=null,M=null,b=null,m=null,E=new hn(0,0,0),T=0,P=!1,U=null,z=null,L=null,I=null,N=null,j.set(0,0,i.canvas.width,i.canvas.height),ve.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:K,disable:p,bindFramebuffer:me,getBoundFramebuffer:de,drawBuffers:Ie,useProgram:Ye,setBlending:Et,setMaterial:en,setFlipSided:Oe,setCullFace:_e,setLineWidth:we,setPolygonOffset:Ke,setScissorTest:At,activeTexture:_t,bindTexture:W,unbindTexture:Xt,compressedTexImage2D:pt,compressedTexImage3D:Ot,texImage2D:Z,texImage3D:te,pixelStorei:Ee,getParameter:re,updateUBOMapping:Q,uniformBlockBinding:ze,texStorage2D:D,texStorage3D:A,texSubImage2D:Ce,texSubImage3D:Ht,compressedTexSubImage2D:st,compressedTexSubImage3D:et,scissor:Ge,viewport:oe,reset:rt}}function B1(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new rn,d=new WeakMap,g=new Set,f,x=new WeakMap,_=new Set,y=new FinalizationRegistry(D=>_.delete(D)),h=!1;try{h=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function c(D,A){return h?new OffscreenCanvas(D,A):Ho("canvas")}function v(D,A,Z){let te=1,re=et(D);if((re.width>Z||re.height>Z)&&(te=Z/Math.max(re.width,re.height)),te<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){let Ee=Math.floor(te*re.width),Ge=Math.floor(te*re.height);f===void 0&&(f=c(Ee,Ge));let oe=A?c(Ee,Ge):f;return oe.width=Ee,oe.height=Ge,oe.getContext("2d").drawImage(D,0,0,Ee,Ge),Gt("WebGLRenderer: Texture has been resized from ("+re.width+"x"+re.height+") to ("+Ee+"x"+Ge+")."),oe}else return"data"in D&&Gt("WebGLRenderer: Image in DataTexture is too big ("+re.width+"x"+re.height+")."),D;return D}function w(D){return D.type===Hi&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:D.generateMipmaps}function S(D){i.generateMipmap(D)}function M(D){return D.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?i.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(D,A,Z,te,re,Ee=!1){if(D!==null){if(i[D]!==void 0)return i[D];Gt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let Ge;te&&(Ge=e.get("EXT_texture_norm16"),Ge||Gt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let oe=A;if(A===i.RED&&(Z===i.FLOAT&&(oe=i.R32F),Z===i.HALF_FLOAT&&(oe=i.R16F),Z===i.UNSIGNED_BYTE&&(oe=i.R8),Z===i.UNSIGNED_SHORT&&Ge&&(oe=Ge.R16_EXT),Z===i.SHORT&&Ge&&(oe=Ge.R16_SNORM_EXT)),A===i.RED_INTEGER&&(Z===i.UNSIGNED_BYTE&&(oe=i.R8UI),Z===i.UNSIGNED_SHORT&&(oe=i.R16UI),Z===i.UNSIGNED_INT&&(oe=i.R32UI),Z===i.BYTE&&(oe=i.R8I),Z===i.SHORT&&(oe=i.R16I),Z===i.INT&&(oe=i.R32I)),A===i.RG&&(Z===i.FLOAT&&(oe=i.RG32F),Z===i.HALF_FLOAT&&(oe=i.RG16F),Z===i.UNSIGNED_BYTE&&(oe=i.RG8),Z===i.UNSIGNED_SHORT&&Ge&&(oe=Ge.RG16_EXT),Z===i.SHORT&&Ge&&(oe=Ge.RG16_SNORM_EXT)),A===i.RG_INTEGER&&(Z===i.UNSIGNED_BYTE&&(oe=i.RG8UI),Z===i.UNSIGNED_SHORT&&(oe=i.RG16UI),Z===i.UNSIGNED_INT&&(oe=i.RG32UI),Z===i.BYTE&&(oe=i.RG8I),Z===i.SHORT&&(oe=i.RG16I),Z===i.INT&&(oe=i.RG32I)),A===i.RGB_INTEGER&&(Z===i.UNSIGNED_BYTE&&(oe=i.RGB8UI),Z===i.UNSIGNED_SHORT&&(oe=i.RGB16UI),Z===i.UNSIGNED_INT&&(oe=i.RGB32UI),Z===i.BYTE&&(oe=i.RGB8I),Z===i.SHORT&&(oe=i.RGB16I),Z===i.INT&&(oe=i.RGB32I)),A===i.RGBA_INTEGER&&(Z===i.UNSIGNED_BYTE&&(oe=i.RGBA8UI),Z===i.UNSIGNED_SHORT&&(oe=i.RGBA16UI),Z===i.UNSIGNED_INT&&(oe=i.RGBA32UI),Z===i.BYTE&&(oe=i.RGBA8I),Z===i.SHORT&&(oe=i.RGBA16I),Z===i.INT&&(oe=i.RGBA32I)),A===i.RGB&&(Z===i.UNSIGNED_SHORT&&Ge&&(oe=Ge.RGB16_EXT),Z===i.SHORT&&Ge&&(oe=Ge.RGB16_SNORM_EXT),Z===i.UNSIGNED_INT_5_9_9_9_REV&&(oe=i.RGB9_E5),Z===i.UNSIGNED_INT_10F_11F_11F_REV&&(oe=i.R11F_G11F_B10F)),A===i.RGBA){let Q=Ee?Ta:nn.getTransfer(re);Z===i.FLOAT&&(oe=i.RGBA32F),Z===i.HALF_FLOAT&&(oe=i.RGBA16F),Z===i.UNSIGNED_BYTE&&(oe=Q===_n?i.SRGB8_ALPHA8:i.RGBA8),Z===i.UNSIGNED_SHORT&&Ge&&(oe=Ge.RGBA16_EXT),Z===i.SHORT&&Ge&&(oe=Ge.RGBA16_SNORM_EXT),Z===i.UNSIGNED_SHORT_4_4_4_4&&(oe=i.RGBA4),Z===i.UNSIGNED_SHORT_5_5_5_1&&(oe=i.RGB5_A1)}return(oe===i.R16F||oe===i.R32F||oe===i.RG16F||oe===i.RG32F||oe===i.RGBA16F||oe===i.RGBA32F)&&e.get("EXT_color_buffer_float"),oe}function m(D,A){let Z;return D?A===null||A===rs||A===Xr?Z=i.DEPTH24_STENCIL8:A===Hi?Z=i.DEPTH32F_STENCIL8:A===Jo&&(Z=i.DEPTH24_STENCIL8,Gt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===rs||A===Xr?Z=i.DEPTH_COMPONENT24:A===Hi?Z=i.DEPTH_COMPONENT32F:A===Jo&&(Z=i.DEPTH_COMPONENT16),Z}function E(D,A){return w(D)===!0||D.isFramebufferTexture&&D.minFilter!==An&&D.minFilter!==zn?Math.log2(Math.max(A.width,A.height))+1:D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?A.mipmaps.length:1}function T(D){let A=new WeakRef(D);n.get(D).__ref=A,_.add(A),y.register(D,A,A)}function P(D){let A=n.get(D).__ref;A!==void 0&&(_.delete(A),y.unregister(A))}function U(D){L(D.target)}function z(D){I(D.target)}function L(D){D.removeEventListener("dispose",U),P(D),q(D),D.isVideoTexture&&d.delete(D),D.isHTMLTexture&&g.delete(D)}function I(D){D.removeEventListener("dispose",z),P(D),X(D)}function N(){for(let D of _){let A=D.deref();A!==void 0&&(A.isRenderTarget===!0?I(A):L(A))}_.clear(),g.clear()}function q(D){let A=n.get(D);if(A.__webglInit===void 0)return;let Z=D.source,te=x.get(Z);if(te){let re=te[A.__cacheKey];re.usedTimes--,re.usedTimes===0&&F(D),Object.keys(te).length===0&&x.delete(Z)}n.remove(D)}function F(D){let A=n.get(D);i.deleteTexture(A.__webglTexture);let Z=D.source,te=x.get(Z);delete te[A.__cacheKey],o.memory.textures--}function X(D){let A=n.get(D);A.__depthDisposeCallback&&A.__depthDisposeCallback();let Z=D.depthTexture;if(Z&&Z.renderTarget===D&&L(Z),D.isWebGLCubeRenderTarget)for(let re=0;re<6;re++){if(Array.isArray(A.__webglFramebuffer[re]))for(let Ee=0;Ee<A.__webglFramebuffer[re].length;Ee++)i.deleteFramebuffer(A.__webglFramebuffer[re][Ee]);else i.deleteFramebuffer(A.__webglFramebuffer[re]);A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer[re])}else{if(Array.isArray(A.__webglFramebuffer))for(let re=0;re<A.__webglFramebuffer.length;re++)i.deleteFramebuffer(A.__webglFramebuffer[re]);else i.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&i.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let re=0;re<A.__webglColorRenderbuffer.length;re++)A.__webglColorRenderbuffer[re]&&i.deleteRenderbuffer(A.__webglColorRenderbuffer[re]);A.__webglDepthRenderbuffer&&i.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let te=D.textures;for(let re=0,Ee=te.length;re<Ee;re++){let Ge=n.get(te[re]);Ge.__webglTexture&&(i.deleteTexture(Ge.__webglTexture),o.memory.textures--),n.remove(te[re])}n.remove(D)}let G=0;function k(){G=0}function ae(){return G}function ce(D){G=D}function be(){let D=G;return D>=s.maxTextures&&Gt("WebGLTextures: Trying to use "+(D+1)+" texture units while this GPU supports only "+s.maxTextures),G+=1,D}function j(D){let A=[];return A.push(D.wrapS),A.push(D.wrapT),A.push(D.wrapR||0),A.push(D.magFilter),A.push(D.minFilter),A.push(D.anisotropy),A.push(D.internalFormat),A.push(D.format),A.push(D.type),A.push(D.generateMipmaps),A.push(D.mipmapsAutoUpdate),A.push(D.premultiplyAlpha),A.push(D.flipY),A.push(D.unpackAlignment),A.push(D.colorSpace),A.join()}function ve(D,A){let Z=n.get(D);if(D.isVideoTexture&&Ht(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&Z.__version!==D.version){let te=D.image;if(te===null)Gt("WebGLRenderer: Texture marked for update but no image data found.");else if(te.complete===!1)Gt("WebGLRenderer: Texture marked for update but image is incomplete");else{Et(Z,D,A);return}}else D.isExternalTexture&&(Z.__webglTexture=D.sourceTexture?D.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,Z.__webglTexture,i.TEXTURE0+A)}function Te(D,A){let Z=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&Z.__version!==D.version){Et(Z,D,A);return}else D.isExternalTexture&&(Z.__webglTexture=D.sourceTexture?D.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,Z.__webglTexture,i.TEXTURE0+A)}function Le(D,A){let Z=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&Z.__version!==D.version){Et(Z,D,A);return}t.bindTexture(i.TEXTURE_3D,Z.__webglTexture,i.TEXTURE0+A)}function K(D,A){let Z=n.get(D);if(D.version>0&&Z.__version!==D.version){en(Z,D,A);return}t.bindTexture(i.TEXTURE_CUBE_MAP,Z.__webglTexture,i.TEXTURE0+A)}let p={[or]:i.REPEAT,[gs]:i.CLAMP_TO_EDGE,[pc]:i.MIRRORED_REPEAT},me={[An]:i.NEAREST,[Vc]:i.NEAREST_MIPMAP_NEAREST,[fd]:i.NEAREST_MIPMAP_LINEAR,[zn]:i.LINEAR,[Jp]:i.LINEAR_MIPMAP_NEAREST,[ws]:i.LINEAR_MIPMAP_LINEAR},de={[e0]:i.NEVER,[bd]:i.ALWAYS,[t0]:i.LESS,[Md]:i.LEQUAL,[n0]:i.EQUAL,[Sd]:i.GEQUAL,[i0]:i.GREATER,[s0]:i.NOTEQUAL};function Ie(D,A){let Z=A.magFilter,te=A.minFilter;if(A.type===Hi&&A.format!==_s&&A.format!==Es&&e.has("OES_texture_float_linear")===!1&&((Z!==An||te!==An&&te!==Vc)&&xs("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),Z=An,te=te!==An&&te!==zn&&A.mipmaps.length>0?Vc:An),i.texParameteri(D,i.TEXTURE_WRAP_S,p[A.wrapS]),i.texParameteri(D,i.TEXTURE_WRAP_T,p[A.wrapT]),(D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY)&&i.texParameteri(D,i.TEXTURE_WRAP_R,p[A.wrapR]),i.texParameteri(D,i.TEXTURE_MAG_FILTER,me[Z]),i.texParameteri(D,i.TEXTURE_MIN_FILTER,me[te]),A.compareFunction&&(i.texParameteri(D,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(D,i.TEXTURE_COMPARE_FUNC,de[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===An||A.minFilter!==fd&&A.minFilter!==ws||A.type===Hi&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){let re=e.get("EXT_texture_filter_anisotropic");i.texParameterf(D,re.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function Ye(D,A){let Z=!1;D.__webglInit===void 0&&(D.__webglInit=!0,A.addEventListener("dispose",U),T(A));let te=A.source,re=x.get(te);re===void 0&&(re={},x.set(te,re));let Ee=j(A);if(Ee!==D.__cacheKey){re[Ee]===void 0&&(re[Ee]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,Z=!0),re[Ee].usedTimes++;let Ge=re[D.__cacheKey];Ge!==void 0&&(re[D.__cacheKey].usedTimes--,Ge.usedTimes===0&&F(A)),D.__cacheKey=Ee,D.__webglTexture=re[Ee].texture}return Z}function Xe(D,A,Z){return Math.floor(Math.floor(D/Z)/A)}function kt(D,A,Z,te){let Ee=D.updateRanges;if(Ee.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,A.width,A.height,Z,te,A.data);else{Ee.sort((rt,B)=>rt.start-B.start);let Ge=0;for(let rt=1;rt<Ee.length;rt++){let B=Ee[Ge],pe=Ee[rt],Pe=B.start+B.count,Ue=Xe(pe.start,A.width,4),De=Xe(B.start,A.width,4);pe.start<=Pe+1&&Ue===De&&Xe(pe.start+pe.count-1,A.width,4)===Ue?B.count=Math.max(B.count,pe.start+pe.count-B.start):(++Ge,Ee[Ge]=pe)}Ee.length=Ge+1;let oe=t.getParameter(i.UNPACK_ROW_LENGTH),Q=t.getParameter(i.UNPACK_SKIP_PIXELS),ze=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,A.width);for(let rt=0,B=Ee.length;rt<B;rt++){let pe=Ee[rt],Pe=Math.floor(pe.start/4),Ue=Math.ceil(pe.count/4),De=Pe%A.width,We=Math.floor(Pe/A.width),yt=Ue,Me=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,De),t.pixelStorei(i.UNPACK_SKIP_ROWS,We),t.texSubImage2D(i.TEXTURE_2D,0,De,We,yt,Me,Z,te,A.data)}D.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,oe),t.pixelStorei(i.UNPACK_SKIP_PIXELS,Q),t.pixelStorei(i.UNPACK_SKIP_ROWS,ze)}}function Et(D,A,Z){let te=i.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(te=i.TEXTURE_2D_ARRAY),A.isData3DTexture&&(te=i.TEXTURE_3D);let re=Ye(D,A),Ee=A.source;t.bindTexture(te,D.__webglTexture,i.TEXTURE0+Z);let Ge=n.get(Ee);if(Ee.version!==Ge.__version||re===!0){if(t.activeTexture(i.TEXTURE0+Z),(typeof ImageBitmap<"u"&&A.image instanceof ImageBitmap)===!1){let Me=nn.getPrimaries(nn.workingColorSpace),wt=A.colorSpace===Xs?null:nn.getPrimaries(A.colorSpace),tt=A.colorSpace===Xs||Me===wt?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,tt)}t.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment);let Q=v(A.image,!1,s.maxTextureSize);Q=st(A,Q);let ze=r.convert(A.format,A.colorSpace),rt=r.convert(A.type),B=b(A.internalFormat,ze,rt,A.normalized,A.colorSpace,A.isVideoTexture);Ie(te,A);let pe,Pe=A.mipmaps,Ue=A.isVideoTexture!==!0,De=Ge.__version===void 0||re===!0,We=Ee.dataReady,yt=E(A,Q);if(A.isDepthTexture)B=m(A.format===Es,A.type),De&&(Ue?t.texStorage2D(i.TEXTURE_2D,1,B,Q.width,Q.height):t.texImage2D(i.TEXTURE_2D,0,B,Q.width,Q.height,0,ze,rt,null));else if(A.isDataTexture)if(Pe.length>0){Ue&&De&&t.texStorage2D(i.TEXTURE_2D,yt,B,Pe[0].width,Pe[0].height);for(let Me=0,wt=Pe.length;Me<wt;Me++)pe=Pe[Me],Ue?We&&t.texSubImage2D(i.TEXTURE_2D,Me,0,0,pe.width,pe.height,ze,rt,pe.data):t.texImage2D(i.TEXTURE_2D,Me,B,pe.width,pe.height,0,ze,rt,pe.data);A.generateMipmaps=!1}else Ue?(De&&t.texStorage2D(i.TEXTURE_2D,yt,B,Q.width,Q.height),We&&kt(A,Q,ze,rt)):t.texImage2D(i.TEXTURE_2D,0,B,Q.width,Q.height,0,ze,rt,Q.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){Ue&&De&&t.texStorage3D(i.TEXTURE_2D_ARRAY,yt,B,Pe[0].width,Pe[0].height,Q.depth);for(let Me=0,wt=Pe.length;Me<wt;Me++)if(pe=Pe[Me],A.format!==yi)if(ze!==null)if(Ue){if(We)if(A.layerUpdates.size>0){let tt=Id(pe.width,pe.height,A.format,A.type);for(let qe of A.layerUpdates){let H=pe.data.subarray(qe*tt/pe.data.BYTES_PER_ELEMENT,(qe+1)*tt/pe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Me,0,0,qe,pe.width,pe.height,1,ze,H)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Me,0,0,0,pe.width,pe.height,Q.depth,ze,pe.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Me,B,pe.width,pe.height,Q.depth,0,pe.data,0,0);else Gt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ue?We&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Me,0,0,0,pe.width,pe.height,Q.depth,ze,rt,pe.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Me,B,pe.width,pe.height,Q.depth,0,ze,rt,pe.data);A.layerUpdates.size>0&&A.clearLayerUpdates()}else{Ue&&De&&t.texStorage2D(i.TEXTURE_2D,yt,B,Pe[0].width,Pe[0].height);for(let Me=0,wt=Pe.length;Me<wt;Me++)pe=Pe[Me],A.format!==yi?ze!==null?Ue?We&&t.compressedTexSubImage2D(i.TEXTURE_2D,Me,0,0,pe.width,pe.height,ze,pe.data):t.compressedTexImage2D(i.TEXTURE_2D,Me,B,pe.width,pe.height,0,pe.data):Gt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ue?We&&t.texSubImage2D(i.TEXTURE_2D,Me,0,0,pe.width,pe.height,ze,rt,pe.data):t.texImage2D(i.TEXTURE_2D,Me,B,pe.width,pe.height,0,ze,rt,pe.data)}else if(A.isDataArrayTexture)if(Ue){if(De&&t.texStorage3D(i.TEXTURE_2D_ARRAY,yt,B,Q.width,Q.height,Q.depth),We)if(A.layerUpdates.size>0){let Me=Id(Q.width,Q.height,A.format,A.type);for(let wt of A.layerUpdates){let tt=Q.data.subarray(wt*Me/Q.data.BYTES_PER_ELEMENT,(wt+1)*Me/Q.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,wt,Q.width,Q.height,1,ze,rt,tt)}A.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,ze,rt,Q.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,B,Q.width,Q.height,Q.depth,0,ze,rt,Q.data);else if(A.isData3DTexture)Ue?(De&&t.texStorage3D(i.TEXTURE_3D,yt,B,Q.width,Q.height,Q.depth),We&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,ze,rt,Q.data)):t.texImage3D(i.TEXTURE_3D,0,B,Q.width,Q.height,Q.depth,0,ze,rt,Q.data);else if(A.isFramebufferTexture){if(De)if(Ue)t.texStorage2D(i.TEXTURE_2D,yt,B,Q.width,Q.height);else{let Me=Q.width,wt=Q.height;for(let tt=0;tt<yt;tt++)t.texImage2D(i.TEXTURE_2D,tt,B,Me,wt,0,ze,rt,null),Me>>=1,wt>>=1}}else if(A.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let Me=i.canvas;if(Me.getAttribute("content")!=="drawable"&&Me.setAttribute("content","drawable"),Q.hasAttribute("drawable")||Q.setAttribute("drawable",""),Q.parentNode!==Me){Me.appendChild(Q),g.add(A),Me.onpaint=H=>{let ge=H.changedElements;for(let ie of g)ge.includes(ie.image)&&(ie.needsUpdate=!0)},Me.requestPaint();return}let wt;try{wt=Me.getElementImageDefaultSize(Q)}catch(H){if(H.name!=="InvalidStateError")throw H;Me.requestPaint();return}let tt=Math.ceil(wt.width),qe=Math.ceil(wt.height);if(tt===0||qe===0)return;(De||D.__width!==tt||D.__height!==qe)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,tt,qe,0,i.RGBA,i.UNSIGNED_BYTE,null),D.__width=tt,D.__height=qe),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,Q,{width:tt,height:qe}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Pe.length>0){if(Ue&&De){let Me=et(Pe[0]);t.texStorage2D(i.TEXTURE_2D,yt,B,Me.width,Me.height)}for(let Me=0,wt=Pe.length;Me<wt;Me++)pe=Pe[Me],Ue?We&&t.texSubImage2D(i.TEXTURE_2D,Me,0,0,ze,rt,pe):t.texImage2D(i.TEXTURE_2D,Me,B,ze,rt,pe);A.generateMipmaps=!1}else if(Ue){if(De){let Me=et(Q);t.texStorage2D(i.TEXTURE_2D,yt,B,Me.width,Me.height)}We&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ze,rt,Q)}else t.texImage2D(i.TEXTURE_2D,0,B,ze,rt,Q);w(A)&&A.mipmapsAutoUpdate===!0&&S(te),Ge.__version=Ee.version,A.onUpdate&&A.onUpdate(A)}D.__version=A.version}function en(D,A,Z){if(A.image.length!==6)return;let te=Ye(D,A),re=A.source;t.bindTexture(i.TEXTURE_CUBE_MAP,D.__webglTexture,i.TEXTURE0+Z);let Ee=n.get(re);if(re.version!==Ee.__version||te===!0){t.activeTexture(i.TEXTURE0+Z);let Ge=nn.getPrimaries(nn.workingColorSpace),oe=A.colorSpace===Xs?null:nn.getPrimaries(A.colorSpace),Q=A.colorSpace===Xs||Ge===oe?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);let ze=A.isCompressedTexture||A.image[0].isCompressedTexture,rt=A.image[0]&&A.image[0].isDataTexture,B=[];for(let qe=0;qe<6;qe++)!ze&&!rt?B[qe]=v(A.image[qe],!0,s.maxCubemapSize):B[qe]=rt?A.image[qe].image:A.image[qe],B[qe]=st(A,B[qe]);let pe=B[0],Pe=r.convert(A.format,A.colorSpace),Ue=r.convert(A.type),De=b(A.internalFormat,Pe,Ue,A.normalized,A.colorSpace),We=A.isVideoTexture!==!0,yt=Ee.__version===void 0||te===!0,Me=re.dataReady,wt=E(A,pe);Ie(i.TEXTURE_CUBE_MAP,A);let tt;if(A.isDepthTexture){if(De=m(A.format===Es,A.type),yt)if(We)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,De,pe.width,pe.height);else for(let qe=0;qe<6;qe++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+qe,0,De,pe.width,pe.height,0,Pe,Ue,null)}else if(ze){We&&yt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,wt,De,pe.width,pe.height);for(let qe=0;qe<6;qe++){tt=B[qe].mipmaps;for(let H=0;H<tt.length;H++){let ge=tt[H];A.format!==yi?Pe!==null?We?Me&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+qe,H,0,0,ge.width,ge.height,Pe,ge.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+qe,H,De,ge.width,ge.height,0,ge.data):Gt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):We?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+qe,H,0,0,ge.width,ge.height,Pe,Ue,ge.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+qe,H,De,ge.width,ge.height,0,Pe,Ue,ge.data)}}}else{if(tt=A.mipmaps,We&&yt){tt.length>0&&wt++;let qe=et(B[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,wt,De,qe.width,qe.height)}for(let qe=0;qe<6;qe++)if(rt){We?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+qe,0,0,0,B[qe].width,B[qe].height,Pe,Ue,B[qe].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+qe,0,De,B[qe].width,B[qe].height,0,Pe,Ue,B[qe].data);for(let H=0;H<tt.length;H++){let ie=tt[H].image[qe].image;We?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+qe,H+1,0,0,ie.width,ie.height,Pe,Ue,ie.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+qe,H+1,De,ie.width,ie.height,0,Pe,Ue,ie.data)}}else{We?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+qe,0,0,0,Pe,Ue,B[qe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+qe,0,De,Pe,Ue,B[qe]);for(let H=0;H<tt.length;H++){let ge=tt[H];We?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+qe,H+1,0,0,Pe,Ue,ge.image[qe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+qe,H+1,De,Pe,Ue,ge.image[qe])}}}w(A)&&A.mipmapsAutoUpdate===!0&&S(i.TEXTURE_CUBE_MAP),Ee.__version=re.version,A.onUpdate&&A.onUpdate(A)}D.__version=A.version}function Oe(D,A,Z,te,re,Ee){let Ge=r.convert(Z.format,Z.colorSpace),oe=r.convert(Z.type),Q=b(Z.internalFormat,Ge,oe,Z.normalized,Z.colorSpace),ze=n.get(A),rt=n.get(Z);if(rt.__renderTarget=A,!ze.__hasExternalTextures){let B=Math.max(1,A.width>>Ee),pe=Math.max(1,A.height>>Ee);re===i.TEXTURE_3D||re===i.TEXTURE_2D_ARRAY?t.texImage3D(re,Ee,Q,B,pe,A.depth,0,Ge,oe,null):t.texImage2D(re,Ee,Q,B,pe,0,Ge,oe,null)}t.bindFramebuffer(i.FRAMEBUFFER,D),Ce(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,te,re,rt.__webglTexture,0,Ot(A)):(re===i.TEXTURE_2D||re>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&re<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,te,re,rt.__webglTexture,Ee),t.bindFramebuffer(i.FRAMEBUFFER,null)}function _e(D,A,Z){if(i.bindRenderbuffer(i.RENDERBUFFER,D),A.depthBuffer){let te=A.depthTexture,re=te&&te.isDepthTexture?te.type:null,Ee=m(A.stencilBuffer,re),Ge=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Ce(A)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ot(A),Ee,A.width,A.height):Z?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ot(A),Ee,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,Ee,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ge,i.RENDERBUFFER,D)}else{let te=A.textures;for(let re=0;re<te.length;re++){let Ee=te[re],Ge=r.convert(Ee.format,Ee.colorSpace),oe=r.convert(Ee.type),Q=b(Ee.internalFormat,Ge,oe,Ee.normalized,Ee.colorSpace);Ce(A)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ot(A),Q,A.width,A.height):Z?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ot(A),Q,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,Q,A.width,A.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function we(D,A,Z){let te=A.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,D),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let re=n.get(A.depthTexture);re.__renderTarget=A;let Ee=te?A.depthTexture.image[0]:A.depthTexture.image;(!re.__webglTexture||Ee.width!==A.width||Ee.height!==A.height)&&(Ee.width=A.width,Ee.height=A.height,A.depthTexture.needsUpdate=!0),te?K(A.depthTexture,0):ve(A.depthTexture,0);let Ge=re.__webglTexture,oe=Ot(A),Q=te?i.TEXTURE_CUBE_MAP_POSITIVE_X+Z:i.TEXTURE_2D,ze=A.depthTexture.format===Es?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(A.depthTexture.format===_s)Ce(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ze,Q,Ge,0,oe):i.framebufferTexture2D(i.FRAMEBUFFER,ze,Q,Ge,0);else if(A.depthTexture.format===Es)Ce(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ze,Q,Ge,0,oe):i.framebufferTexture2D(i.FRAMEBUFFER,ze,Q,Ge,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ke(D){let A=n.get(D),Z=D.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==D.depthTexture){let te=D.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),te){let re=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,te.removeEventListener("dispose",re)};te.addEventListener("dispose",re),A.__depthDisposeCallback=re}A.__boundDepthTexture=te}if(D.depthTexture&&!A.__autoAllocateDepthBuffer)if(Z)for(let te=0;te<6;te++)we(A.__webglFramebuffer[te],D,te);else D.texture.mipmaps.length>0?we(A.__webglFramebuffer[0],D,0):we(A.__webglFramebuffer,D,0);else if(Z){A.__webglDepthbuffer=[];for(let te=0;te<6;te++)if(t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[te]),A.__webglDepthbuffer[te]===void 0)A.__webglDepthbuffer[te]=i.createRenderbuffer(),_e(A.__webglDepthbuffer[te],D,!1);else{let re=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ee=A.__webglDepthbuffer[te];i.bindRenderbuffer(i.RENDERBUFFER,Ee),i.framebufferRenderbuffer(i.FRAMEBUFFER,re,i.RENDERBUFFER,Ee)}}else if(D.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=i.createRenderbuffer(),_e(A.__webglDepthbuffer,D,!1);else{let re=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ee=A.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Ee),i.framebufferRenderbuffer(i.FRAMEBUFFER,re,i.RENDERBUFFER,Ee)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function At(D,A,Z){let te=n.get(D);A!==void 0&&Oe(te.__webglFramebuffer,D,D.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Z!==void 0&&Ke(D)}function _t(D){let A=D.texture,Z=n.get(D),te=n.get(A);D.addEventListener("dispose",z),T(D);let re=D.textures,Ee=D.isWebGLCubeRenderTarget===!0,Ge=re.length>1;if(Ge||(te.__webglTexture===void 0&&(te.__webglTexture=i.createTexture()),te.__version=A.version,o.memory.textures++),Ee){Z.__webglFramebuffer=[];for(let oe=0;oe<6;oe++)if(A.mipmaps.length>0){Z.__webglFramebuffer[oe]=[];for(let Q=0;Q<A.mipmaps.length;Q++)Z.__webglFramebuffer[oe][Q]=i.createFramebuffer()}else Z.__webglFramebuffer[oe]=i.createFramebuffer()}else{if(A.mipmaps.length>0){Z.__webglFramebuffer=[];for(let oe=0;oe<A.mipmaps.length;oe++)Z.__webglFramebuffer[oe]=i.createFramebuffer()}else Z.__webglFramebuffer=i.createFramebuffer();if(Ge)for(let oe=0,Q=re.length;oe<Q;oe++){let ze=n.get(re[oe]);ze.__webglTexture===void 0&&(ze.__webglTexture=i.createTexture(),o.memory.textures++)}if(D.samples>0&&Ce(D)===!1){Z.__webglMultisampledFramebuffer=i.createFramebuffer(),Z.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,Z.__webglMultisampledFramebuffer);for(let oe=0;oe<re.length;oe++){let Q=re[oe];Z.__webglColorRenderbuffer[oe]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Z.__webglColorRenderbuffer[oe]);let ze=r.convert(Q.format,Q.colorSpace),rt=r.convert(Q.type),B=b(Q.internalFormat,ze,rt,Q.normalized,Q.colorSpace,D.isXRRenderTarget===!0),pe=Ot(D);i.renderbufferStorageMultisample(i.RENDERBUFFER,pe,B,D.width,D.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+oe,i.RENDERBUFFER,Z.__webglColorRenderbuffer[oe])}i.bindRenderbuffer(i.RENDERBUFFER,null),D.depthBuffer&&(Z.__webglDepthRenderbuffer=i.createRenderbuffer(),_e(Z.__webglDepthRenderbuffer,D,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Ee){t.bindTexture(i.TEXTURE_CUBE_MAP,te.__webglTexture),Ie(i.TEXTURE_CUBE_MAP,A);for(let oe=0;oe<6;oe++)if(A.mipmaps.length>0)for(let Q=0;Q<A.mipmaps.length;Q++)Oe(Z.__webglFramebuffer[oe][Q],D,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Q);else Oe(Z.__webglFramebuffer[oe],D,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0);w(A)?S(i.TEXTURE_CUBE_MAP):A.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),t.unbindTexture()}else if(Ge){for(let oe=0,Q=re.length;oe<Q;oe++){let ze=re[oe],rt=n.get(ze),B=i.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(B=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(B,rt.__webglTexture),Ie(B,ze),Oe(Z.__webglFramebuffer,D,ze,i.COLOR_ATTACHMENT0+oe,B,0),w(ze)&&S(B)}t.unbindTexture()}else{let oe=i.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(oe=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(oe,te.__webglTexture),Ie(oe,A),A.mipmaps.length>0)for(let Q=0;Q<A.mipmaps.length;Q++)Oe(Z.__webglFramebuffer[Q],D,A,i.COLOR_ATTACHMENT0,oe,Q);else Oe(Z.__webglFramebuffer,D,A,i.COLOR_ATTACHMENT0,oe,0);w(A)?S(oe):A.mipmaps.length>0&&i.texParameteri(oe,i.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),t.unbindTexture()}D.depthBuffer&&Ke(D)}function W(D){let A=D.textures;for(let Z=0,te=A.length;Z<te;Z++){let re=A[Z];if(w(re)&&re.mipmapsAutoUpdate===!0){let Ee=M(D),Ge=n.get(re).__webglTexture;t.bindTexture(Ee,Ge),S(Ee),t.unbindTexture()}}}let Xt=[];function pt(D){if(D.samples>0){if(Ce(D)===!1){let A=D.textures,Z=D.width,te=D.height,re=i.COLOR_BUFFER_BIT,Ee=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ge=n.get(D),oe=A.length>1;if(oe)for(let ze=0;ze<A.length;ze++)t.bindFramebuffer(i.FRAMEBUFFER,Ge.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ze,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ge.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ze,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ge.__webglMultisampledFramebuffer),D.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ge.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ge.__webglFramebuffer);for(let ze=0;ze<A.length;ze++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(re|=i.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(re|=i.STENCIL_BUFFER_BIT)),oe){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ge.__webglColorRenderbuffer[ze]);let rt=n.get(A[ze]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,rt,0)}i.blitFramebuffer(0,0,Z,te,0,0,Z,te,re,i.NEAREST),l===!0&&(Xt.length=0,Xt.push(i.COLOR_ATTACHMENT0+ze),D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&Xt.push(Ee),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Xt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),oe)for(let ze=0;ze<A.length;ze++){t.bindFramebuffer(i.FRAMEBUFFER,Ge.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ze,i.RENDERBUFFER,Ge.__webglColorRenderbuffer[ze]);let rt=n.get(A[ze]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ge.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ze,i.TEXTURE_2D,rt,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ge.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&l){let A=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[A])}}}function Ot(D){return Math.min(s.maxSamples,D.samples)}function Ce(D){let A=n.get(D);return D.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function Ht(D){let A=o.render.frame;d.get(D)!==A&&(d.set(D,A),D.update())}function st(D,A){let Z=D.colorSpace,te=D.format,re=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||Z!==Br&&Z!==Xs&&(nn.getTransfer(Z)===_n?(te!==yi||re!==zi)&&Gt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):zt("WebGLTextures: Unsupported texture color space:",Z)),A}function et(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(u.width=D.naturalWidth||D.width,u.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(u.width=D.displayWidth,u.height=D.displayHeight):(u.width=D.width,u.height=D.height),u}this.allocateTextureUnit=be,this.resetTextureUnits=k,this.getTextureUnits=ae,this.setTextureUnits=ce,this.setTexture2D=ve,this.setTexture2DArray=Te,this.setTexture3D=Le,this.setTextureCube=K,this.rebindTextures=At,this.setupRenderTarget=_t,this.updateRenderTargetMipmap=W,this.updateMultisampleRenderTarget=pt,this.setupDepthRenderbuffer=Ke,this.setupFrameBufferTexture=Oe,this.useMultisampledRTT=Ce,this.dispose=N}function k1(i,e){function t(n,s=Xs){let r,o=nn.getTransfer(s);if(n===zi)return i.UNSIGNED_BYTE;if(n===Wc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Xc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===gd)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===xd)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===pd)return i.BYTE;if(n===md)return i.SHORT;if(n===Jo)return i.UNSIGNED_SHORT;if(n===Gc)return i.INT;if(n===rs)return i.UNSIGNED_INT;if(n===Hi)return i.FLOAT;if(n===os)return i.HALF_FLOAT;if(n===_d)return i.ALPHA;if(n===vd)return i.RGB;if(n===yi)return i.RGBA;if(n===_s)return i.DEPTH_COMPONENT;if(n===Es)return i.DEPTH_STENCIL;if(n===qc)return i.RED;if(n===Yc)return i.RED_INTEGER;if(n===fr)return i.RG;if(n===$c)return i.RG_INTEGER;if(n===Zc)return i.RGBA_INTEGER;if(n===qa||n===Ya||n===$a||n===Za)if(o===_n)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===qa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ya)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===$a)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Za)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===qa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ya)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===$a)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Za)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Jc||n===Kc||n===Qc||n===jc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Jc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Kc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Qc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===jc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===eu||n===tu||n===nu||n===iu||n===su||n===Ja||n===ru)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===eu||n===tu)return o===_n?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===nu)return o===_n?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===iu)return r.COMPRESSED_R11_EAC;if(n===su)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Ja)return r.COMPRESSED_RG11_EAC;if(n===ru)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===ou||n===au||n===lu||n===cu||n===uu||n===hu||n===du||n===fu||n===pu||n===mu||n===gu||n===xu||n===_u||n===vu)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ou)return o===_n?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===au)return o===_n?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===lu)return o===_n?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===cu)return o===_n?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===uu)return o===_n?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===hu)return o===_n?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===du)return o===_n?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===fu)return o===_n?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===pu)return o===_n?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===mu)return o===_n?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===gu)return o===_n?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===xu)return o===_n?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===_u)return o===_n?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===vu)return o===_n?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===yu||n===Mu||n===Su)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===yu)return o===_n?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Mu)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Su)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===bu||n===wu||n===Ka||n===Eu)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===bu)return r.COMPRESSED_RED_RGTC1_EXT;if(n===wu)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ka)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Eu)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Xr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var z1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,H1=`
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

}`,qd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Ua(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Vn({vertexShader:z1,fragmentShader:H1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ut(new Hn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Yd=class extends vs{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,u=null,d=null,g=null,f=null,x=null,_=null,y=typeof XRWebGLBinding<"u",h=new qd,c={},v=t.getContextAttributes(),w=null,S=null,M=[],b=[],m=new rn,E=null,T=null,P=new li;P.viewport=new En;let U=new li;U.viewport=new En;let z=[P,U],L=new Oc,I=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let ve=M[j];return ve===void 0&&(ve=new Wo,M[j]=ve),ve.getTargetRaySpace()},this.getControllerGrip=function(j){let ve=M[j];return ve===void 0&&(ve=new Wo,M[j]=ve),ve.getGripSpace()},this.getHand=function(j){let ve=M[j];return ve===void 0&&(ve=new Wo,M[j]=ve),ve.getHandSpace()};function q(j){let ve=b.indexOf(j.inputSource);if(ve===-1)return;let Te=M[ve];Te!==void 0&&(Te.update(j.inputSource,j.frame,u||o),Te.dispatchEvent({type:j.type,data:j.inputSource}))}function F(){s.removeEventListener("select",q),s.removeEventListener("selectstart",q),s.removeEventListener("selectend",q),s.removeEventListener("squeeze",q),s.removeEventListener("squeezestart",q),s.removeEventListener("squeezeend",q),s.removeEventListener("end",F),s.removeEventListener("inputsourceschange",X);for(let j=0;j<M.length;j++){let ve=b[j];ve!==null&&(b[j]=null,M[j].disconnect(ve))}I=null,N=null,h.reset();for(let j in c)delete c[j];if(e.setRenderTarget(w),x=null,f=null,g=null,s=null,S=null,be.stop(),n.isPresenting=!1,e.setPixelRatio(E),e.setSize(m.width,m.height,!1),T!==null){let j=T.camera;j.fov=T.fov,j.zoom=T.zoom,j.updateProjectionMatrix(),T=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,n.isPresenting===!0&&Gt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){a=j,n.isPresenting===!0&&Gt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||o},this.setReferenceSpace=function(j){u=j},this.getBaseLayer=function(){return f!==null?f:x},this.getBinding=function(){return g===null&&y&&(g=new XRWebGLBinding(s,t)),g},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(j){if(s=j,s!==null){if(w=e.getRenderTarget(),s.addEventListener("select",q),s.addEventListener("selectstart",q),s.addEventListener("selectend",q),s.addEventListener("squeeze",q),s.addEventListener("squeezestart",q),s.addEventListener("squeezeend",q),s.addEventListener("end",F),s.addEventListener("inputsourceschange",X),v.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(m),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let Te=null,Le=null,K=null;v.depth&&(K=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Te=v.stencil?Es:_s,Le=v.stencil?Xr:rs);let p={colorFormat:t.RGBA8,depthFormat:K,scaleFactor:r};g=this.getBinding(),f=g.createProjectionLayer(p),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new vi(f.textureWidth,f.textureHeight,{format:yi,type:zi,depthTexture:new Gs(f.textureWidth,f.textureHeight,Le,void 0,void 0,void 0,void 0,void 0,void 0,Te),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let Te={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};x=new XRWebGLLayer(s,t,Te),s.updateRenderState({baseLayer:x}),e.setPixelRatio(1),e.setSize(x.framebufferWidth,x.framebufferHeight,!1),S=new vi(x.framebufferWidth,x.framebufferHeight,{format:yi,type:zi,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:x.ignoreDepthValues===!1,resolveStencilBuffer:x.ignoreDepthValues===!1,storeMultisampledDepthBuffer:x.ignoreDepthValues===!1,storeMultisampledStencilBuffer:x.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),u=null,o=await s.requestReferenceSpace(a),be.setContext(s),be.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()};function X(j){for(let ve=0;ve<j.removed.length;ve++){let Te=j.removed[ve],Le=b.indexOf(Te);Le>=0&&(b[Le]=null,M[Le].disconnect(Te))}for(let ve=0;ve<j.added.length;ve++){let Te=j.added[ve],Le=b.indexOf(Te);if(Le===-1){for(let p=0;p<M.length;p++)if(p>=b.length){b.push(Te),Le=p;break}else if(b[p]===null){b[p]=Te,Le=p;break}if(Le===-1)break}let K=M[Le];K&&K.connect(Te)}}function G(j,ve){ve===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(ve.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(s===null)return;let ve=j.near,Te=j.far;h.texture!==null&&(h.depthNear>0&&(ve=h.depthNear),h.depthFar>0&&(Te=h.depthFar)),L.near=U.near=P.near=ve,L.far=U.far=P.far=Te,(I!==L.near||N!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),I=L.near,N=L.far),L.layers.mask=j.layers.mask|6,P.layers.mask=L.layers.mask&-5,U.layers.mask=L.layers.mask&-3;let Le=j.parent,K=L.cameras;G(L,Le);for(let p=0;p<K.length;p++)G(K[p],Le);L.projectionMatrix.copy(P.projectionMatrix),L.projectionMatrixInverse.copy(P.projectionMatrixInverse),T===null&&j.isPerspectiveCamera&&(T={camera:j,fov:j.fov,zoom:j.zoom}),k(j,L,Le)};function k(j,ve,Te){Te===null?j.matrix.copy(ve.matrixWorld):(j.matrix.copy(Te.matrixWorld),j.matrix.invert(),j.matrix.multiply(ve.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(ve.projectionMatrix),j.projectionMatrixInverse.copy(ve.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=gc*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(f===null&&x===null))return l},this.setFoveation=function(j){l=j,f!==null&&(f.fixedFoveation=j),x!==null&&x.fixedFoveation!==void 0&&(x.fixedFoveation=j)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(L)},this.getCameraTexture=function(j){return c[j]};let ae=null;function ce(j,ve){if(d=ve.getViewerPose(u||o),_=ve,d!==null){let Te=d.views;x!==null&&(e.setRenderTargetFramebuffer(S,x.framebuffer),e.setRenderTarget(S));let Le=!1;Te.length!==L.cameras.length&&(L.cameras.length=0,Le=!0);for(let de=0;de<Te.length;de++){let Ie=Te[de],Ye=null;if(x!==null)Ye=x.getViewport(Ie);else{let kt=g.getViewSubImage(f,Ie);Ye=kt.viewport,de===0&&(e.setRenderTargetTextures(S,kt.colorTexture,kt.depthStencilTexture),e.setRenderTarget(S))}let Xe=z[de];Xe===void 0&&(Xe=new li,Xe.layers.enable(de),Xe.viewport=new En,z[de]=Xe),Xe.matrix.fromArray(Ie.transform.matrix),Xe.matrix.decompose(Xe.position,Xe.quaternion,Xe.scale),Xe.projectionMatrix.fromArray(Ie.projectionMatrix),Xe.projectionMatrixInverse.copy(Xe.projectionMatrix).invert(),Xe.viewport.set(Ye.x,Ye.y,Ye.width,Ye.height),de===0&&(L.matrix.copy(Xe.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),Le===!0&&L.cameras.push(Xe)}let K=s.enabledFeatures;if(K&&K.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){g=n.getBinding();let de=g.getDepthInformation(Te[0]);de&&de.isValid&&de.texture&&h.init(de,s.renderState)}if(K&&K.includes("camera-access")&&y){e.state.unbindTexture(),g=n.getBinding();for(let de=0;de<Te.length;de++){let Ie=Te[de].camera;if(Ie){let Ye=c[Ie];Ye||(Ye=new Ua,c[Ie]=Ye);let Xe=g.getCameraImage(Ie);Ye.sourceTexture=Xe}}}}for(let Te=0;Te<M.length;Te++){let Le=b[Te],K=M[Te];Le!==null&&K!==void 0&&K.update(Le,ve,u||o)}ae&&ae(j,ve),ve.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ve}),_=null}let be=new U0;be.setAnimationLoop(ce),this.setAnimationLoop=function(j){ae=j},this.dispose=function(){}}},V1=new ln,X0=new qt;X0.set(-1,0,0,0,1,0,0,0,1);function G1(i,e){function t(h,c){h.matrixAutoUpdate===!0&&h.updateMatrix(),c.value.copy(h.matrix)}function n(h,c){c.color.getRGB(h.fogColor.value,Rd(i)),c.isFog?(h.fogNear.value=c.near,h.fogFar.value=c.far):c.isFogExp2&&(h.fogDensity.value=c.density)}function s(h,c,v,w,S){c.isNodeMaterial?c.uniformsNeedUpdate=!1:c.isMeshBasicMaterial?r(h,c):c.isMeshLambertMaterial?(r(h,c),c.envMap&&(h.envMapIntensity.value=c.envMapIntensity)):c.isMeshToonMaterial?(r(h,c),g(h,c)):c.isMeshPhongMaterial?(r(h,c),d(h,c),c.envMap&&(h.envMapIntensity.value=c.envMapIntensity)):c.isMeshStandardMaterial?(r(h,c),f(h,c),c.isMeshPhysicalMaterial&&x(h,c,S)):c.isMeshMatcapMaterial?(r(h,c),_(h,c)):c.isMeshDepthMaterial?r(h,c):c.isMeshDistanceMaterial?(r(h,c),y(h,c)):c.isMeshNormalMaterial?r(h,c):c.isLineBasicMaterial?(o(h,c),c.isLineDashedMaterial&&a(h,c)):c.isPointsMaterial?l(h,c,v,w):c.isSpriteMaterial?u(h,c):c.isShadowMaterial?(h.color.value.copy(c.color),h.opacity.value=c.opacity):c.isShaderMaterial&&(c.uniformsNeedUpdate=!1)}function r(h,c){h.opacity.value=c.opacity,c.color&&h.diffuse.value.copy(c.color),c.emissive&&h.emissive.value.copy(c.emissive).multiplyScalar(c.emissiveIntensity),c.map&&(h.map.value=c.map,t(c.map,h.mapTransform)),c.alphaMap&&(h.alphaMap.value=c.alphaMap,t(c.alphaMap,h.alphaMapTransform)),c.bumpMap&&(h.bumpMap.value=c.bumpMap,t(c.bumpMap,h.bumpMapTransform),h.bumpScale.value=c.bumpScale,c.side===ci&&(h.bumpScale.value*=-1)),c.normalMap&&(h.normalMap.value=c.normalMap,t(c.normalMap,h.normalMapTransform),h.normalScale.value.copy(c.normalScale),c.side===ci&&h.normalScale.value.negate()),c.displacementMap&&(h.displacementMap.value=c.displacementMap,t(c.displacementMap,h.displacementMapTransform),h.displacementScale.value=c.displacementScale,h.displacementBias.value=c.displacementBias),c.emissiveMap&&(h.emissiveMap.value=c.emissiveMap,t(c.emissiveMap,h.emissiveMapTransform)),c.specularMap&&(h.specularMap.value=c.specularMap,t(c.specularMap,h.specularMapTransform)),c.alphaTest>0&&(h.alphaTest.value=c.alphaTest);let v=e.get(c),w=v.envMap,S=v.envMapRotation;w&&(h.envMap.value=w,h.envMapRotation.value.setFromMatrix4(V1.makeRotationFromEuler(S)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&h.envMapRotation.value.premultiply(X0),h.reflectivity.value=c.reflectivity,h.ior.value=c.ior,h.refractionRatio.value=c.refractionRatio),c.lightMap&&(h.lightMap.value=c.lightMap,h.lightMapIntensity.value=c.lightMapIntensity,t(c.lightMap,h.lightMapTransform)),c.aoMap&&(h.aoMap.value=c.aoMap,h.aoMapIntensity.value=c.aoMapIntensity,t(c.aoMap,h.aoMapTransform))}function o(h,c){h.diffuse.value.copy(c.color),h.opacity.value=c.opacity,c.map&&(h.map.value=c.map,t(c.map,h.mapTransform))}function a(h,c){h.dashSize.value=c.dashSize,h.totalSize.value=c.dashSize+c.gapSize,h.scale.value=c.scale}function l(h,c,v,w){h.diffuse.value.copy(c.color),h.opacity.value=c.opacity,h.size.value=c.size*v,h.scale.value=w*.5,c.map&&(h.map.value=c.map,t(c.map,h.uvTransform)),c.alphaMap&&(h.alphaMap.value=c.alphaMap,t(c.alphaMap,h.alphaMapTransform)),c.alphaTest>0&&(h.alphaTest.value=c.alphaTest)}function u(h,c){h.diffuse.value.copy(c.color),h.opacity.value=c.opacity,h.rotation.value=c.rotation,c.map&&(h.map.value=c.map,t(c.map,h.mapTransform)),c.alphaMap&&(h.alphaMap.value=c.alphaMap,t(c.alphaMap,h.alphaMapTransform)),c.alphaTest>0&&(h.alphaTest.value=c.alphaTest)}function d(h,c){h.specular.value.copy(c.specular),h.shininess.value=Math.max(c.shininess,1e-4)}function g(h,c){c.gradientMap&&(h.gradientMap.value=c.gradientMap)}function f(h,c){h.metalness.value=c.metalness,c.metalnessMap&&(h.metalnessMap.value=c.metalnessMap,t(c.metalnessMap,h.metalnessMapTransform)),h.roughness.value=c.roughness,c.roughnessMap&&(h.roughnessMap.value=c.roughnessMap,t(c.roughnessMap,h.roughnessMapTransform)),c.envMap&&(h.envMapIntensity.value=c.envMapIntensity)}function x(h,c,v){h.ior.value=c.ior,c.diffuseRoughness>0&&(h.diffuseRoughness.value=c.diffuseRoughness,c.diffuseRoughnessMap&&(h.diffuseRoughnessMap.value=c.diffuseRoughnessMap,t(c.diffuseRoughnessMap,h.diffuseRoughnessMapTransform))),c.sheen>0&&(h.sheenColor.value.copy(c.sheenColor).multiplyScalar(c.sheen),h.sheenRoughness.value=c.sheenRoughness,c.sheenColorMap&&(h.sheenColorMap.value=c.sheenColorMap,t(c.sheenColorMap,h.sheenColorMapTransform)),c.sheenRoughnessMap&&(h.sheenRoughnessMap.value=c.sheenRoughnessMap,t(c.sheenRoughnessMap,h.sheenRoughnessMapTransform))),c.clearcoat>0&&(h.clearcoat.value=c.clearcoat,h.clearcoatRoughness.value=c.clearcoatRoughness,c.clearcoatMap&&(h.clearcoatMap.value=c.clearcoatMap,t(c.clearcoatMap,h.clearcoatMapTransform)),c.clearcoatRoughnessMap&&(h.clearcoatRoughnessMap.value=c.clearcoatRoughnessMap,t(c.clearcoatRoughnessMap,h.clearcoatRoughnessMapTransform)),c.clearcoatNormalMap&&(h.clearcoatNormalMap.value=c.clearcoatNormalMap,t(c.clearcoatNormalMap,h.clearcoatNormalMapTransform),h.clearcoatNormalScale.value.copy(c.clearcoatNormalScale),c.side===ci&&h.clearcoatNormalScale.value.negate())),c.dispersion>0&&(h.dispersion.value=c.dispersion),c.retroreflectivity>0&&(h.retroreflectivity.value=c.retroreflectivity),c.iridescence>0&&(h.iridescence.value=c.iridescence,h.iridescenceIOR.value=c.iridescenceIOR,h.iridescenceThicknessMinimum.value=c.iridescenceThicknessMinimum,h.iridescenceThicknessMaximum.value=c.iridescenceThicknessMaximum,c.iridescenceMap&&(h.iridescenceMap.value=c.iridescenceMap,t(c.iridescenceMap,h.iridescenceMapTransform)),c.iridescenceThicknessMap&&(h.iridescenceThicknessMap.value=c.iridescenceThicknessMap,t(c.iridescenceThicknessMap,h.iridescenceThicknessMapTransform))),c.transmission>0&&(h.transmission.value=c.transmission,h.transmissionSamplerMap.value=v.texture,h.transmissionSamplerSize.value.set(v.width,v.height),c.transmissionMap&&(h.transmissionMap.value=c.transmissionMap,t(c.transmissionMap,h.transmissionMapTransform)),h.thickness.value=c.thickness,c.thicknessMap&&(h.thicknessMap.value=c.thicknessMap,t(c.thicknessMap,h.thicknessMapTransform)),h.attenuationDistance.value=c.attenuationDistance,h.attenuationColor.value.copy(c.attenuationColor)),c.anisotropy>0&&(h.anisotropyVector.value.set(c.anisotropy*Math.cos(c.anisotropyRotation),c.anisotropy*Math.sin(c.anisotropyRotation)),c.anisotropyMap&&(h.anisotropyMap.value=c.anisotropyMap,t(c.anisotropyMap,h.anisotropyMapTransform))),h.specularIntensity.value=c.specularIntensity,h.specularColor.value.copy(c.specularColor),c.specularColorMap&&(h.specularColorMap.value=c.specularColorMap,t(c.specularColorMap,h.specularColorMapTransform)),c.specularIntensityMap&&(h.specularIntensityMap.value=c.specularIntensityMap,t(c.specularIntensityMap,h.specularIntensityMapTransform))}function _(h,c){c.matcap&&(h.matcap.value=c.matcap)}function y(h,c){let v=e.get(c).light;h.referencePosition.value.setFromMatrixPosition(v.matrixWorld),h.nearDistance.value=v.shadow.camera.near,h.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function W1(i,e,t,n){let s={},r={};function o(v,w){let S=w.program;n.uniformBlockBinding(v,S,s[v.id])}function a(v,w){let S=s[v.id];S===void 0&&(_(v),S=l(v),s[v.id]=S,v.addEventListener("dispose",h));let M=w.program;n.updateUBOMapping(v,M);let b=e.render.frame;r[v.id]!==b&&(u(v),r[v.id]=b)}function l(v){let w=i.createBuffer(),S=v.__size,M=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,w),i.bufferData(i.UNIFORM_BUFFER,S,M),i.bindBuffer(i.UNIFORM_BUFFER,null),w}function u(v){let w=s[v.id],S=v.uniforms,M=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let b=0,m=S.length;b<m;b++){let E=S[b];if(Array.isArray(E))for(let T=0,P=E.length;T<P;T++)d(E[T],b,T,M);else d(E,b,0,M)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(v,w,S,M){if(f(v,w,S,M)===!0){let b=v.__offset,m=v.value;if(Array.isArray(m)){let E=0;for(let T=0;T<m.length;T++){let P=m[T],U=y(P,!0);g(P,v.__data,E),E+=U.storage/Float32Array.BYTES_PER_ELEMENT}}else g(m,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,b,v.__data)}}function g(v,w,S){typeof v=="number"||typeof v=="boolean"?w[S]=v:v.isMatrix3?(w[S]=v.elements[0],w[S+1]=v.elements[1],w[S+2]=v.elements[2],w[S+3]=0,w[S+4]=v.elements[3],w[S+5]=v.elements[4],w[S+6]=v.elements[5],w[S+7]=0,w[S+8]=v.elements[6],w[S+9]=v.elements[7],w[S+10]=v.elements[8],w[S+11]=0):ArrayBuffer.isView(v)?w.set(v.subarray(0,w.length-S),S):v.toArray(w,S)}function f(v,w,S,M){let b=v.value,m=w+"_"+S;if(Array.isArray(b)){M[m]===void 0&&(M[m]=[]);let E=M[m],T=!1;for(let P=0;P<b.length;P++)x(b[P],E,P)===!0&&(T=!0);return T}return x(b,M,m)}function x(v,w,S){if(w[S]===void 0)return typeof v=="number"||typeof v=="boolean"?w[S]=v:ArrayBuffer.isView(v)?w[S]=v.slice():w[S]=v.clone(),!0;{let M=w[S];if(typeof v=="number"||typeof v=="boolean"){if(M!==v)return w[S]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(M.equals(v)===!1)return M.copy(v),!0}}return!1}function _(v){let w=v.uniforms,S=0,M=16;for(let m=0,E=w.length;m<E;m++){let T=Array.isArray(w[m])?w[m]:[w[m]];for(let P=0,U=T.length;P<U;P++){let z=T[P],L=Array.isArray(z.value)?z.value:[z.value],I=Array.isArray(w[m])||Array.isArray(z.value),N=S;for(let F=0,X=L.length;F<X;F++){let G=L[F],k=y(G,I),ae=S%M,ce=ae%k.boundary,be=ae+ce;S+=ce,be!==0&&M-be<k.storage&&(S+=M-be),F===0&&(N=S),S+=k.storage}let q=z.type==="int"?Int32Array:z.type==="uint"?Uint32Array:Float32Array;z.__data=new q((S-N)/Float32Array.BYTES_PER_ELEMENT),z.__offset=N}}let b=S%M;return b>0&&(S+=M-b),v.__size=S,v.__cache={},this}function y(v,w){let S={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(S.boundary=4,S.storage=4):v.isVector2?(S.boundary=8,S.storage=8):v.isVector3||v.isColor?(S.boundary=16,S.storage=12):v.isVector4?(S.boundary=16,S.storage=16):v.isMatrix3?(S.boundary=16,S.storage=48):v.isMatrix4?(S.boundary=16,S.storage=64):v.isTexture?Gt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(S.boundary=16,S.storage=v.byteLength):Gt("WebGLRenderer: Unsupported uniform value type.",v),w===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function h(v){let w=v.target;w.removeEventListener("dispose",h),i.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function c(){for(let v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:o,update:a,dispose:c}}var X1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ts=null;function q1(){return Ts===null&&(Ts=new ss(X1,16,16,fr,os),Ts.name="DFG_LUT",Ts.minFilter=zn,Ts.magFilter=zn,Ts.wrapS=gs,Ts.wrapT=gs,Ts.generateMipmaps=!1,Ts.needsUpdate=!0),Ts}var Lu=class{constructor(e={}){let{canvas:t=o0(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:u=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:g=!1,reversedDepthBuffer:f=!1,outputBufferType:x=zi}=e;this.isWebGLRenderer=!0;let _;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=n.getContextAttributes().alpha}else _=o;let y=x,h=new Set([Zc,$c,Yc]),c=new Set([zi,rs,Jo,Xr,Wc,Xc]),v=new Uint32Array(4),w=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[],intensity:[]},M=null,b=null,m=[],E=[],T=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=bs,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,U=!1,z=null,L=null,I=null,N=null;this._outputColorSpace=Oi;let q=0,F=0,X=null,G=-1,k=null,ae=new En,ce=new En,be=null,j=new hn(0),ve=0,Te=t.width,Le=t.height,K=1,p=null,me=null,de=new En(0,0,Te,Le),Ie=new En(0,0,Te,Le),Ye=!1,Xe=new Vr,kt=new Sc,Et=!1,en=!1,Oe=new ln,_e=new se,we=new En,Ke={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},At=!1;function _t(){return X===null?K:1}let W=n;function Xt(R,O){return t.getContext(R,O)}let pt,Ot,Ce,Ht,st,et,D,A,Z,te,re,Ee,Ge,oe,Q,ze,rt,B,pe,Pe,Ue,De,We;try{let R={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:u,powerPreference:d,failIfMajorPerformanceCaveat:g};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",wt,!1),t.addEventListener("webglcontextrestored",tt,!1),t.addEventListener("webglcontextcreationerror",qe,!1),W===null){let O="webgl2";if(W=Xt(O,R),W===null)throw Xt(O)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}yt()}catch(R){throw t.removeEventListener("webglcontextlost",wt,!1),t.removeEventListener("webglcontextrestored",tt,!1),t.removeEventListener("webglcontextcreationerror",qe,!1),zt("WebGLRenderer: "+R.message),R}function yt(){pt=new iy(W),pt.init(),Ue=new k1(W,pt),Ot=new qv(W,pt,e,Ue),Ce=new O1(W,pt),Ot.reversedDepthBuffer&&f&&Ce.buffers.depth.setReversed(!0),L=W.createFramebuffer(),I=W.createFramebuffer(),N=W.createFramebuffer(),Ht=new oy(W),st=new b1,et=new B1(W,pt,Ce,st,Ot,Ue,Ht),D=new ny(P),A=new rx(W),De=new Wv(W,A),Z=new sy(W,A,Ht,De),te=new ly(W,Z,A,De,Ht),B=new ay(W,Ot,et),Q=new Yv(st),re=new S1(P,D,pt,Ot,De,Q),Ee=new G1(P,st),Ge=new E1,oe=new I1(pt),rt=new Gv(P,D,Ce,te,_,l),ze=new F1(P,te,Ot),We=new W1(W,Ht,Ot,Ce),pe=new Xv(W,pt,Ht),Pe=new ry(W,pt,Ht),Ht.programs=re.programs,P.capabilities=Ot,P.extensions=pt,P.properties=st,P.renderLists=Ge,P.shadowMap=ze,P.state=Ce,P.info=Ht}y!==zi&&(T=new uy(y,t.width,t.height,a,s,r));let Me=new Yd(P,W);this.xr=Me,this.getContext=function(){return W},this.getContextAttributes=function(){return W.getContextAttributes()},this.forceContextLoss=function(){let R=pt.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=pt.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return K},this.setPixelRatio=function(R){R===void 0||R===K||(K=R,this.setSize(Te,Le,!1))},this.getSize=function(R){return R.set(Te,Le)},this.setSize=function(R,O,ne=!0){if(Me.isPresenting){Gt("WebGLRenderer: Can't change size while VR device is presenting.");return}Te=R,Le=O,t.width=Math.floor(R*K),t.height=Math.floor(O*K),ne===!0&&(t.style.width=R+"px",t.style.height=O+"px"),T!==null&&T.setSize(t.width,t.height),this.setViewport(0,0,R,O)},this.getDrawingBufferSize=function(R){return R.set(Te*K,Le*K).floor()},this.setDrawingBufferSize=function(R,O,ne){Te=R,Le=O,K=ne,t.width=Math.floor(R*ne),t.height=Math.floor(O*ne),T!==null&&T.setSize(t.width,t.height),this.setViewport(0,0,R,O)},this.setEffects=function(R){if(y===zi){zt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let O=0;O<R.length;O++)if(R[O].isOutputPass===!0){Gt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}T.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(ae)},this.getViewport=function(R){return R.copy(de)},this.setViewport=function(R,O,ne,Y){R.isVector4?de.set(R.x,R.y,R.z,R.w):de.set(R,O,ne,Y),Ce.viewport(ae.copy(de).multiplyScalar(_t()).round())},this.getScissor=function(R){return R.copy(Ie)},this.setScissor=function(R,O,ne,Y){R.isVector4?Ie.set(R.x,R.y,R.z,R.w):Ie.set(R,O,ne,Y),Ce.scissor(ce.copy(Ie).multiplyScalar(_t()).round())},this.getScissorTest=function(){return Ye},this.setScissorTest=function(R){Ce.setScissorTest(Ye=R)},this.setOpaqueSort=function(R){p=R},this.setTransparentSort=function(R){me=R},this.getClearColor=function(R){return R.copy(rt.getClearColor())},this.setClearColor=function(){rt.setClearColor(...arguments)},this.getClearAlpha=function(){return rt.getClearAlpha()},this.setClearAlpha=function(){rt.setClearAlpha(...arguments)},this.clear=function(R=!0,O=!0,ne=!0){let Y=0;if(R){let J=!1;if(X!==null){let Fe=X.texture.format;J=h.has(Fe)}if(J){let Fe=X.texture.type,Ze=c.has(Fe),Be=rt.getClearColor(),Je=rt.getClearAlpha(),mt=Be.r,ft=Be.g,Ct=Be.b;Ze?(v[0]=mt,v[1]=ft,v[2]=Ct,v[3]=Je,W.clearBufferuiv(W.COLOR,0,v)):(w[0]=mt,w[1]=ft,w[2]=Ct,w[3]=Je,W.clearBufferiv(W.COLOR,0,w))}else Y|=W.COLOR_BUFFER_BIT}O&&(Y|=W.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ne&&(Y|=W.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Y!==0&&W.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),z=R},this.dispose=function(){t.removeEventListener("webglcontextlost",wt,!1),t.removeEventListener("webglcontextrestored",tt,!1),t.removeEventListener("webglcontextcreationerror",qe,!1),T!==null&&T.dispose(),rt.dispose(),Ge.dispose(),oe.dispose(),et.dispose(),st.dispose(),D.dispose(),te.dispose(),Z.dispose(),De.dispose(),We.dispose(),re.dispose(),Me.dispose(),Me.removeEventListener("sessionstart",ot),Me.removeEventListener("sessionend",Rt),It.stop()};function wt(R){R.preventDefault(),Td("WebGLRenderer: Context Lost."),U=!0}function tt(){Td("WebGLRenderer: Context Restored."),U=!1;let R=Ht.autoReset,O=ze.enabled,ne=ze.autoUpdate,Y=ze.needsUpdate,J=ze.type;yt(),Ht.autoReset=R,ze.enabled=O,ze.autoUpdate=ne,ze.needsUpdate=Y,ze.type=J}function qe(R){zt("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function H(R){let O=R.target;O.removeEventListener("dispose",H),ge(O)}function ge(R){ie(R),st.remove(R)}function ie(R){let O=st.get(R).programs;O!==void 0&&(O.forEach(function(ne){re.releaseProgram(ne)}),(R.isShaderMaterial||R.isNodeMaterial)&&re.releaseShaderCache(R))}this.renderBufferDirect=function(R,O,ne,Y,J,Fe){O===null&&(O=Ke);let Ze=J.isMesh&&J.matrixWorld.determinantAffine()<0,Be=Mt(R,O,ne,Y,J);Ce.setMaterial(Y,Ze);let Je=ne.index,mt=1;if(Y.wireframe===!0){if(Je=Z.getWireframeAttribute(ne),Je===void 0)return;mt=2}let ft=ne.drawRange,Ct=ne.attributes.position,ht=ft.start*mt,ct=(ft.start+ft.count)*mt;Fe!==null&&(ht=Math.max(ht,Fe.start*mt),ct=Math.min(ct,(Fe.start+Fe.count)*mt)),Je!==null?(ht=Math.max(ht,0),ct=Math.min(ct,Je.count)):Ct!=null&&(ht=Math.max(ht,0),ct=Math.min(ct,Ct.count));let Jt=ct-ht;if(Jt<0||Jt===1/0)return;De.setup(J,Y,Be,ne,Je);let cn,un=pe;if(Je!==null&&(cn=A.get(Je),un=Pe,un.setIndex(cn)),J.isMesh)Y.wireframe===!0?(Ce.setLineWidth(Y.wireframeLinewidth*_t()),un.setMode(W.LINES)):un.setMode(W.TRIANGLES);else if(J.isLine){let ke=Y.linewidth;ke===void 0&&(ke=1),Ce.setLineWidth(ke*_t()),J.isLineSegments?un.setMode(W.LINES):J.isLineLoop?un.setMode(W.LINE_LOOP):un.setMode(W.LINE_STRIP)}else J.isPoints?un.setMode(W.POINTS):J.isSprite&&un.setMode(W.TRIANGLES);if(J.isBatchedMesh)if(pt.get("WEBGL_multi_draw"))un.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else{let ke=J._multiDrawStarts,Ve=J._multiDrawCounts,mn=J._multiDrawCount,tn=Je?A.get(Je).bytesPerElement:1,Fs=st.get(Y).currentProgram.getUniforms();for(let Dn=0;Dn<mn;Dn++)Fs.setValue(W,"_gl_DrawID",Dn),un.render(ke[Dn]/tn,Ve[Dn])}else if(J.isInstancedMesh)un.renderInstances(ht,Jt,J.count);else if(ne.isInstancedBufferGeometry){let ke=ne._maxInstanceCount!==void 0?ne._maxInstanceCount:1/0,Ve=Math.min(ne.instanceCount,ke);un.renderInstances(ht,Jt,Ve)}else un.render(ht,Jt)};function Ae(R,O,ne,Y){z!==null&&R.isNodeMaterial&&z.setObject(Y,R),Et===!0&&Q.setState(R,ne,!1),R.transparent===!0&&R.side===Ss&&R.forceSinglePass===!1?(R.side=ci,R.needsUpdate=!0,dt(R,O,Y),R.side=hr,R.needsUpdate=!0,dt(R,O,Y),R.side=Ss):dt(R,O,Y)}this.compile=function(R,O,ne=null){ne===null&&(ne=R),z!==null&&z.renderStart(R,O,ne),b=oe.get(ne),b.init(O),E.push(b),ne.traverseVisible(function(J){J.isLight&&J.layers.test(O.layers)&&(b.pushLight(J),J.castShadow&&b.pushShadow(J))}),R!==ne&&R.traverseVisible(function(J){J.isLight&&J.layers.test(O.layers)&&(b.pushLight(J),J.castShadow&&b.pushShadow(J))}),b.setupLights(),z!==null&&z.updateLights(b.state.lightsArray),en=this.localClippingEnabled,Et=Q.init(this.clippingPlanes,en),Et===!0&&Q.setGlobalState(this.clippingPlanes,O),z!==null&&ze.render(b.state.shadowsArray,ne,O);let Y=new Set;return R.traverse(function(J){if(!(J.isMesh||J.isPoints||J.isLine||J.isSprite))return;let Fe=J.material;if(Fe)if(Array.isArray(Fe))for(let Ze=0;Ze<Fe.length;Ze++){let Be=Fe[Ze];Ae(Be,ne,O,J),Y.add(Be)}else Ae(Fe,ne,O,J),Y.add(Fe)}),b=E.pop(),z!==null&&z.renderEnd(),Y},this.compileAsync=function(R,O,ne=null){let Y=this.compile(R,O,ne);return new Promise(J=>{function Fe(){if(Y.forEach(function(Ze){let Je=st.get(Ze).currentProgram;(Je===void 0||Je.isReady())&&Y.delete(Ze)}),Y.size===0){J(R);return}setTimeout(Fe,10)}pt.get("KHR_parallel_shader_compile")!==null?Fe():setTimeout(Fe,10)})};let Qe=null;function Re(R){Qe&&Qe(R)}function ot(){It.stop()}function Rt(){It.start()}let It=new U0;It.setAnimationLoop(Re),typeof self<"u"&&It.setContext(self),this.setAnimationLoop=function(R){Qe=R,Me.setAnimationLoop(R),R===null?It.stop():It.start()},Me.addEventListener("sessionstart",ot),Me.addEventListener("sessionend",Rt),this.render=function(R,O){if(O!==void 0&&O.isCamera!==!0){zt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;z!==null&&z.renderStart(R,O);let ne=Me.enabled===!0&&Me.isPresenting===!0,Y=T!==null&&(X===null||ne)&&T.begin(P,X);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),Me.enabled===!0&&Me.isPresenting===!0&&(T===null||T.isCompositing()===!1)&&(Me.cameraAutoUpdate===!0&&Me.updateCamera(O),O=Me.getCamera()),R.isScene===!0&&R.onBeforeRender(P,R,O,X),b=oe.get(R,E.length),b.init(O),b.state.textureUnits=et.getTextureUnits(),E.push(b),Oe.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),O.isArrayCamera?kt.setFromArrayCamera(O):Xe.setFromProjectionMatrix(Oe,Zi,O.reversedDepth),en=this.localClippingEnabled,Et=Q.init(this.clippingPlanes,en),M=Ge.get(R,m.length),M.init(),m.push(M),this.info.render.frame++,Me.enabled===!0&&Me.isPresenting===!0){let Ze=P.xr.getDepthSensingMesh();Ze!==null&&V(Ze,O,-1/0,P.sortObjects)}V(R,O,0,P.sortObjects),M.finish(),z!==null&&z.updateLights(b.state.lightsArray),P.sortObjects===!0&&M.sort(p,me),At=Me.enabled===!1||Me.isPresenting===!1||Me.hasDepthSensing()===!1,At&&rt.addToRenderList(M,R),this.info.autoReset===!0&&this.info.reset(),Et===!0&&Q.beginShadows();let J=b.state.shadowsArray;if(ze.render(J,R,O),Et===!0&&Q.endShadows(),(Y&&T.hasRenderPass())===!1){let Ze=M.opaque,Be=M.transmissive;if(b.setupLights(),O.isArrayCamera){let Je=O.cameras;if(Be.length>0)for(let mt=0,ft=Je.length;mt<ft;mt++){let Ct=Je[mt];ue(Ze,Be,R,Ct)}At&&rt.render(R);for(let mt=0,ft=Je.length;mt<ft;mt++){let Ct=Je[mt];le(M,R,Ct,Ct.viewport)}}else Be.length>0&&ue(Ze,Be,R,O),At&&rt.render(R),le(M,R,O)}X!==null&&F===0&&(et.updateMultisampleRenderTarget(X),et.updateRenderTargetMipmap(X)),Y&&T.end(P),R.isScene===!0&&R.onAfterRender(P,R,O),De.resetDefaultState(),G=-1,k=null,E.pop(),E.length>0?(b=E[E.length-1],et.setTextureUnits(b.state.textureUnits),Et===!0&&Q.setGlobalState(P.clippingPlanes,b.state.camera)):b=null,m.pop(),m.length>0?M=m[m.length-1]:M=null,z!==null&&z.renderEnd()};function V(R,O,ne,Y){if(R.visible===!1)return;if(R.layers.test(O.layers)){if(R.isGroup)ne=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(O);else if(R.isLight)b.pushLight(R),R.castShadow&&b.pushShadow(R);else if(R.isSprite){let Ze=O.isArrayCamera?kt:Xe;if(!R.frustumCulled||R.intersectsFrustum(Ze)){Y&&we.setFromMatrixPosition(R.matrixWorld).applyMatrix4(Oe);let Be=te.update(R),Je=R.material;Je.visible&&M.push(R,Be,Je,ne,we.z,null,O)}}else if(R.isMesh||R.isLine||R.isPoints){let Ze=O.isArrayCamera?kt:Xe;if(!R.frustumCulled||R.intersectsFrustum(Ze)){let Be=te.update(R),Je=R.material;if(Y&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),we.copy(R.boundingSphere.center)):(Be.boundingSphere===null&&Be.computeBoundingSphere(),we.copy(Be.boundingSphere.center)),we.applyMatrix4(R.matrixWorld).applyMatrix4(Oe)),Array.isArray(Je)){let mt=Be.groups;for(let ft=0,Ct=mt.length;ft<Ct;ft++){let ht=mt[ft],ct=Je[ht.materialIndex];ct&&ct.visible&&M.push(R,Be,ct,ne,we.z,ht,O)}}else Je.visible&&M.push(R,Be,Je,ne,we.z,null,O)}}}let Fe=R.children;for(let Ze=0,Be=Fe.length;Ze<Be;Ze++)V(Fe[Ze],O,ne,Y)}function le(R,O,ne,Y){let{opaque:J,transmissive:Fe,transparent:Ze}=R;b.setupLightsView(ne),Et===!0&&Q.setGlobalState(P.clippingPlanes,ne),Y&&Ce.viewport(ae.copy(Y)),J.length>0&&xe(J,O,ne),Fe.length>0&&xe(Fe,O,ne),Ze.length>0&&xe(Ze,O,ne),Ce.buffers.depth.setTest(!0),Ce.buffers.depth.setMask(!0),Ce.buffers.color.setMask(!0),Ce.setPolygonOffset(!1)}function ue(R,O,ne,Y){if((ne.isScene===!0?ne.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[Y.id]===void 0){let ht=pt.has("EXT_color_buffer_half_float")||pt.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[Y.id]=new vi(1,1,{generateMipmaps:!0,type:ht?os:zi,minFilter:ws,samples:Math.max(4,Ot.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:nn.workingColorSpace})}let Fe=b.state.transmissionRenderTarget[Y.id],Ze=Y.viewport||ae;Fe.setSize(Ze.z*P.transmissionResolutionScale,Ze.w*P.transmissionResolutionScale);let Be=P.getRenderTarget(),Je=P.getActiveCubeFace(),mt=P.getActiveMipmapLevel();P.setRenderTarget(Fe),P.getClearColor(j),ve=P.getClearAlpha(),ve<1&&P.setClearColor(16777215,.5),P.clear(),At&&rt.render(ne);let ft=P.toneMapping;P.toneMapping=bs;let Ct=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),b.setupLightsView(Y),Et===!0&&Q.setGlobalState(P.clippingPlanes,Y),xe(R,ne,Y),et.updateMultisampleRenderTarget(Fe),et.updateRenderTargetMipmap(Fe),pt.has("WEBGL_multisampled_render_to_texture")===!1){let ht=!1;for(let ct=0,Jt=O.length;ct<Jt;ct++){let cn=O[ct],{object:un,geometry:ke,material:Ve,group:mn}=cn;if(Ve.side===Ss&&un.layers.test(Y.layers)){let tn=Ve.side;Ve.side=ci,Ve.needsUpdate=!0,He(un,ne,Y,ke,Ve,mn),Ve.side=tn,Ve.needsUpdate=!0,ht=!0}}ht===!0&&(et.updateMultisampleRenderTarget(Fe),et.updateRenderTargetMipmap(Fe))}P.setRenderTarget(Be,Je,mt),P.setClearColor(j,ve),Ct!==void 0&&(Y.viewport=Ct),P.toneMapping=ft}function xe(R,O,ne){let Y=O.isScene===!0?O.overrideMaterial:null;for(let J=0,Fe=R.length;J<Fe;J++){let Ze=R[J],{object:Be,geometry:Je,group:mt}=Ze,ft=Ze.material;ft.allowOverride===!0&&Y!==null&&(ft=Y),Be.layers.test(ne.layers)&&He(Be,O,ne,Je,ft,mt)}}function He(R,O,ne,Y,J,Fe){z!==null&&J.isNodeMaterial&&z.setObject(R,J),R.onBeforeRender(P,O,ne,Y,J,Fe),R.modelViewMatrix.multiplyMatrices(ne.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),J.onBeforeRender(P,O,ne,Y,R,Fe),J.transparent===!0&&J.side===Ss&&J.forceSinglePass===!1?(J.side=ci,J.needsUpdate=!0,P.renderBufferDirect(ne,O,Y,J,R,Fe),J.side=hr,J.needsUpdate=!0,P.renderBufferDirect(ne,O,Y,J,R,Fe),J.side=Ss):P.renderBufferDirect(ne,O,Y,J,R,Fe),R.onAfterRender(P,O,ne,Y,J,Fe)}function $e(R){let O=0;for(let ne of R)ne.texture!==null&&O++;return O}function dt(R,O,ne){O.isScene!==!0&&(O=Ke);let Y=st.get(R),J=b.state.lights,Fe=b.state.shadowsArray,Ze=J.state.version,Be=re.getParameters(R,J.state,Fe,O,ne,b.state.lightProbeGridArray),Je=re.getProgramCacheKey(Be),mt=Y.programs;Y.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?O.environment:null,Y.fog=O.fog;let ft=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;Y.envMap=D.get(R.envMap||Y.environment,ft),Y.envMapRotation=Y.environment!==null&&R.envMap===null?O.environmentRotation:R.envMapRotation,mt===void 0&&(R.addEventListener("dispose",H),mt=new Map,Y.programs=mt,Y.programVariants=new Map);let Ct=mt.get(Je);if(Ct!==void 0){if(Y.currentProgram===Ct&&Y.lightsStateVersion===Ze)return Se(R,Be),Ct}else Be.uniforms=re.getUniforms(R),z!==null&&R.isNodeMaterial&&z.build(R,ne,Be),R.onBeforeCompile(Be,P),Ct=re.acquireProgram(Be,Je),mt.set(Je,Ct),Y.uniforms=Be.uniforms;let ht=Y.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(ht.clippingPlanes=Q.uniform),Se(R,Be),Y.needsLights=Lt(R),Y.lightsStateVersion=Ze,Y.needsLights&&(ht.ambientLightColor.value=J.state.ambient,ht.sunLights.value=J.state.sun,ht.sunLightShadows.value=J.state.sunShadow,ht.directionalLights.value=J.state.directional,ht.directionalLightShadows.value=J.state.directionalShadow,ht.spotLights.value=J.state.spot,ht.spotLightShadows.value=J.state.spotShadow,ht.rectAreaLights.value=J.state.rectArea,ht.ltc_1.value=J.state.rectAreaLTC1,ht.ltc_2.value=J.state.rectAreaLTC2,ht.pointLights.value=J.state.point,ht.pointLightShadows.value=J.state.pointShadow,ht.hemisphereLights.value=J.state.hemi,ht.sunShadowMatrix.value=J.state.sunShadowMatrix,ht.sunShadowCascade.value=J.state.sunShadowCascade,ht.directionalShadowMatrix.value=J.state.directionalShadowMatrix,ht.spotLightMatrix.value=J.state.spotLightMatrix,ht.spotLightMap.value=J.state.spotLightMap,ht.pointShadowMatrix.value=J.state.pointShadowMatrix),Y.numLightProbeGrids=$e(b.state.lightProbeGridArray),Y.currentProgram=Ct,Y.uniformsList=null,Ct}function vt(R,O,ne,Y,J){let Fe=st.get(R),Ze=Fe.currentProgram.id+","+Y+","+J,Be=Fe.programVariants.get(Ze);return Be===void 0?(Be=dt(R,O,ne),Fe.programVariants.set(Ze,Be)):(Fe.currentProgram=Be,Fe.uniformsList=null,Fe.outputColorSpace=Y,Fe.toneMapping=J),Be}function he(R){if(R.uniformsList===null){let O=R.currentProgram.getUniforms();R.uniformsList=Ko.seqWithValue(O.seq,R.uniforms)}return R.uniformsList}function Se(R,O){let ne=st.get(R);ne.outputColorSpace=O.outputColorSpace,ne.batching=O.batching,ne.batchingColor=O.batchingColor,ne.instancing=O.instancing,ne.instancingColor=O.instancingColor,ne.instancingMorph=O.instancingMorph,ne.skinning=O.skinning,ne.morphTargets=O.morphTargets,ne.morphNormals=O.morphNormals,ne.morphColors=O.morphColors,ne.morphTargetsCount=O.morphTargetsCount,ne.numClippingPlanes=O.numClippingPlanes,ne.numIntersection=O.numClipIntersection,ne.vertexAlphas=O.vertexAlphas,ne.vertexTangents=O.vertexTangents,ne.toneMapping=O.toneMapping}function Mt(R,O,ne,Y,J){O.isScene!==!0&&(O=Ke),et.resetTextureUnits();let Fe=O.fog,Ze=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial?O.environment:null,Be=X===null?P.outputColorSpace:X.isXRRenderTarget===!0?X.texture.colorSpace:nn.workingColorSpace,Je=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial&&!Y.envMap||Y.isMeshPhongMaterial&&!Y.envMap,mt=D.get(Y.envMap||Ze,Je),ft=Y.vertexColors===!0&&!!ne.attributes.color&&ne.attributes.color.itemSize===4,Ct=!!ne.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),ht=!!ne.morphAttributes.position,ct=!!ne.morphAttributes.normal,Jt=!!ne.morphAttributes.color,cn=bs;Y.toneMapped&&(X===null||X.isXRRenderTarget===!0)&&(cn=P.toneMapping);let un=ne.morphAttributes.position||ne.morphAttributes.normal||ne.morphAttributes.color,ke=un!==void 0?un.length:0,Ve=st.get(Y),mn=b.state.lights;if(Et===!0&&(en===!0||R!==k)){let Sn=R===k&&Y.id===G;Q.setState(Y,R,Sn)}let tn=!1,Fs=!1;Y.version===Ve.__version?Ve.needsLights&&Ve.lightsStateVersion!==mn.state.version||J.isBatchedMesh&&Ve.batching===!1||!J.isBatchedMesh&&Ve.batching===!0||J.isBatchedMesh&&Ve.batchingColor===!0&&J._colorsTexture===null||J.isBatchedMesh&&Ve.batchingColor===!1&&J._colorsTexture!==null||J.isInstancedMesh&&Ve.instancing===!1||!J.isInstancedMesh&&Ve.instancing===!0||J.isSkinnedMesh&&Ve.skinning===!1||!J.isSkinnedMesh&&Ve.skinning===!0||J.isInstancedMesh&&Ve.instancingColor===!0&&J.instanceColor===null||J.isInstancedMesh&&Ve.instancingColor===!1&&J.instanceColor!==null||J.isInstancedMesh&&Ve.instancingMorph===!0&&J.morphTexture===null||J.isInstancedMesh&&Ve.instancingMorph===!1&&J.morphTexture!==null||Ve.envMap!==mt||Y.fog===!0&&Ve.fog!==Fe||Ve.numClippingPlanes!==void 0&&(Ve.numClippingPlanes!==Q.numPlanes||Ve.numIntersection!==Q.numIntersection)||Ve.vertexAlphas!==ft||Ve.vertexTangents!==Ct||Ve.morphTargets!==ht||Ve.morphNormals!==ct||Ve.morphColors!==Jt||Ve.morphTargetsCount!==ke||Ve.numLightProbeGrids!==$e(b.state.lightProbeGridArray)?tn=!0:(Ve.outputColorSpace!==Be||Ve.toneMapping!==cn)&&(Fs=!0):(tn=!0,Ve.__version=Y.version);let Dn=Ve.currentProgram;(tn===!0||Fs===!0)&&(Dn=Fs===!0?vt(Y,O,J,Be,cn):dt(Y,O,J),z&&Y.isNodeMaterial&&z.onUpdateProgram(Y,Dn,Ve));let _o=!1,oi=!1,Rn=!1,on=Dn.getUniforms(),Cn=Ve.uniforms;if(Ce.useProgram(Dn.program)&&(_o=!0,oi=!0,Rn=!0),Y.id!==G&&(G=Y.id,oi=!0),_o||k!==R){Ce.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),on.setValue(W,"projectionMatrix",R.projectionMatrix),on.setValue(W,"viewMatrix",R.matrixWorldInverse);let Kt=on.map.cameraPosition;Kt!==void 0&&Kt.setValue(W,_e.setFromMatrixPosition(R.matrixWorld)),Ot.logarithmicDepthBuffer&&on.setValue(W,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&on.setValue(W,"isOrthographic",R.isOrthographicCamera===!0),k!==R&&(k=R,oi=!0,Rn=!0)}if(Ve.needsLights&&(mn.state.sunShadowMap.length>0&&on.setValue(W,"sunShadowMap",mn.state.sunShadowMap,et),mn.state.directionalShadowMap.length>0&&on.setValue(W,"directionalShadowMap",mn.state.directionalShadowMap,et),mn.state.spotShadowMap.length>0&&on.setValue(W,"spotShadowMap",mn.state.spotShadowMap,et),mn.state.pointShadowMap.length>0&&on.setValue(W,"pointShadowMap",mn.state.pointShadowMap,et)),J.isSkinnedMesh){on.setOptional(W,J,"bindMatrix"),on.setOptional(W,J,"bindMatrixInverse");let Sn=J.skeleton;Sn&&(Sn.boneTexture===null&&Sn.computeBoneTexture(),on.setValue(W,"boneTexture",Sn.boneTexture,et))}J.isBatchedMesh&&(on.setOptional(W,J,"batchingTexture"),on.setValue(W,"batchingTexture",J._matricesTexture,et),on.setOptional(W,J,"batchingIdTexture"),on.setValue(W,"batchingIdTexture",J._indirectTexture,et),on.setOptional(W,J,"batchingColorTexture"),J._colorsTexture!==null&&on.setValue(W,"batchingColorTexture",J._colorsTexture,et));let wi=ne.morphAttributes;if((wi.position!==void 0||wi.normal!==void 0||wi.color!==void 0)&&B.update(J,ne,Dn),(oi||Ve.receiveShadow!==J.receiveShadow)&&(Ve.receiveShadow=J.receiveShadow,on.setValue(W,"receiveShadow",J.receiveShadow)),(Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial)&&Y.envMap===null&&O.environment!==null&&(Cn.envMapIntensity.value=O.environmentIntensity),Cn.dfgLUT!==void 0&&(Cn.dfgLUT.value=q1()),oi){if(on.setValue(W,"toneMappingExposure",P.toneMappingExposure),Ve.needsLights&&at(Cn,Rn),Fe&&Y.fog===!0&&Ee.refreshFogUniforms(Cn,Fe),Ee.refreshMaterialUniforms(Cn,Y,K,Le,b.state.transmissionRenderTarget[R.id]),Ve.needsLights&&Ve.numLightProbeGrids>0){let Sn=S,Kt=0;for(let ni of b.state.lightProbeGridArray)ni.texture!==null&&(Sn.textures[Kt]=ni.texture,Sn.min[Kt]=ni.boundingBox.min,Sn.max[Kt]=ni.boundingBox.max,Sn.resolution[Kt]=ni.resolution,Sn.intensity[Kt]=ni.intensity,Kt++);for(let ni in Sn)Sn[ni].length=Kt;Cn.probesSH.value=Sn.textures,Cn.probesMin.value=Sn.min,Cn.probesMax.value=Sn.max,Cn.probesResolution.value=Sn.resolution,Cn.probesIntensity.value=Sn.intensity}Ko.upload(W,he(Ve),Cn,et)}if(Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(Ko.upload(W,he(Ve),Cn,et),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&on.setValue(W,"center",J.center),on.setValue(W,"modelViewMatrix",J.modelViewMatrix),on.setValue(W,"normalMatrix",J.normalMatrix),on.setValue(W,"modelMatrix",J.matrixWorld),Y.uniformsGroups!==void 0){let Sn=Y.uniformsGroups;for(let Kt=0,ni=Sn.length;Kt<ni;Kt++){let hs=Sn[Kt];We.update(hs,Dn),We.bind(hs,Dn)}}return Dn}function at(R,O){R.ambientLightColor.needsUpdate=O,R.sunLights.needsUpdate=O,R.sunLightShadows.needsUpdate=O,R.directionalLights.needsUpdate=O,R.directionalLightShadows.needsUpdate=O,R.pointLights.needsUpdate=O,R.pointLightShadows.needsUpdate=O,R.spotLights.needsUpdate=O,R.spotLightShadows.needsUpdate=O,R.rectAreaLights.needsUpdate=O,R.hemisphereLights.needsUpdate=O}function Lt(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return q},this.getActiveMipmapLevel=function(){return F},this.getRenderTarget=function(){return X},this.setRenderTargetTextures=function(R,O,ne){let Y=st.get(R);Y.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,Y.__autoAllocateDepthBuffer===!1&&(Y.__useRenderToTexture=!1),st.get(R.texture).__webglTexture=O,st.get(R.depthTexture).__webglTexture=Y.__autoAllocateDepthBuffer?void 0:ne,Y.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,O){let ne=st.get(R);ne.__webglFramebuffer=O,ne.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(R,O=0,ne=0){X=R,q=O,F=ne;let Y=null,J=!1,Fe=!1;if(R){let Be=st.get(R);if(Be.__useDefaultFramebuffer!==void 0){Ce.bindFramebuffer(W.FRAMEBUFFER,Be.__webglFramebuffer),ae.copy(R.viewport),ce.copy(R.scissor),be=R.scissorTest,Ce.viewport(ae),Ce.scissor(ce),Ce.setScissorTest(be),G=-1;return}else if(Be.__webglFramebuffer===void 0)et.setupRenderTarget(R);else if(Be.__hasExternalTextures)et.rebindTextures(R,st.get(R.texture).__webglTexture,st.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let ft=R.depthTexture;if(Be.__boundDepthTexture!==ft){if(ft!==null&&st.has(ft)&&(R.width!==ft.image.width||R.height!==ft.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");et.setupDepthRenderbuffer(R)}}let Je=R.texture;(Je.isData3DTexture||Je.isDataArrayTexture||Je.isCompressedArrayTexture)&&(Fe=!0);let mt=st.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(mt[O])?Y=mt[O][ne]:Y=mt[O],J=!0):R.samples>0&&et.useMultisampledRTT(R)===!1?Y=st.get(R).__webglMultisampledFramebuffer:Array.isArray(mt)?Y=mt[ne]:Y=mt,ae.copy(R.viewport),ce.copy(R.scissor),be=R.scissorTest}else ae.copy(de).multiplyScalar(K).round(),ce.copy(Ie).multiplyScalar(K).round(),be=Ye;if(ne!==0&&(Y=L),Ce.bindFramebuffer(W.FRAMEBUFFER,Y)&&Ce.drawBuffers(R,Y),Ce.viewport(ae),Ce.scissor(ce),Ce.setScissorTest(be),J){let Be=st.get(R.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_CUBE_MAP_POSITIVE_X+O,Be.__webglTexture,ne)}else if(Fe){let Be=O;for(let Je=0;Je<R.textures.length;Je++){let mt=st.get(R.textures[Je]);W.framebufferTextureLayer(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0+Je,mt.__webglTexture,ne,Be)}}else if(R!==null&&ne!==0){let Be=st.get(R.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,Be.__webglTexture,ne)}G=-1};function Dt(R){let O=st.get(R);return(O.__readFormat!==R.format||O.__readType!==R.type)&&(O.__readFormat=R.format,O.__readType=R.type,O.__formatReadable=Ot.textureFormatReadable(R.format),O.__typeReadable=Ot.textureTypeReadable(R.type)),O}this.readRenderTargetPixels=function(R,O,ne,Y,J,Fe,Ze,Be=0){if(!(R&&R.isWebGLRenderTarget)){zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Je=st.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ze!==void 0&&(Je=Je[Ze]),Array.isArray(Je)&&(Je=Je[0]),Je){let mt=Ce.getBoundFramebuffer(W.READ_FRAMEBUFFER);Ce.bindFramebuffer(W.READ_FRAMEBUFFER,Je);try{let ft=R.textures[Be],Ct=ft.format,ht=ft.type;R.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+Be);let ct=Dt(ft);if(ct.__formatReadable===!1){zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ct.__typeReadable===!1){zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=R.width-Y&&ne>=0&&ne<=R.height-J&&W.readPixels(O,ne,Y,J,Ue.convert(Ct),Ue.convert(ht),Fe)}finally{Ce.bindFramebuffer(W.READ_FRAMEBUFFER,mt)}}},this.readRenderTargetPixelsAsync=async function(R,O,ne,Y,J,Fe,Ze,Be=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Je=st.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ze!==void 0&&(Je=Je[Ze]),Array.isArray(Je)&&(Je=Je[0]),Je)if(O>=0&&O<=R.width-Y&&ne>=0&&ne<=R.height-J){let mt=Ce.getBoundFramebuffer(W.READ_FRAMEBUFFER);Ce.bindFramebuffer(W.READ_FRAMEBUFFER,Je);let ft=R.textures[Be],Ct=ft.format,ht=ft.type;R.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+Be);let ct=Dt(ft);if(ct.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ct.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Jt=W.createBuffer();W.bindBuffer(W.PIXEL_PACK_BUFFER,Jt),W.bufferData(W.PIXEL_PACK_BUFFER,Fe.byteLength,W.STREAM_READ),W.readPixels(O,ne,Y,J,Ue.convert(Ct),Ue.convert(ht),0),W.bindBuffer(W.PIXEL_PACK_BUFFER,null),Ce.bindFramebuffer(W.READ_FRAMEBUFFER,mt);let cn=W.fenceSync(W.SYNC_GPU_COMMANDS_COMPLETE,0);return W.flush(),await l0(W,cn,4),W.bindBuffer(W.PIXEL_PACK_BUFFER,Jt),W.getBufferSubData(W.PIXEL_PACK_BUFFER,0,Fe),W.bindBuffer(W.PIXEL_PACK_BUFFER,null),W.deleteBuffer(Jt),W.deleteSync(cn),Fe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,O=null,ne=0){let Y=Math.pow(2,-ne),J=Math.floor(R.image.width*Y),Fe=Math.floor(R.image.height*Y),Ze=O!==null?O.x:0,Be=O!==null?O.y:0;et.setTexture2D(R,0),Ce.activeTexture(W.TEXTURE0),W.copyTexSubImage2D(W.TEXTURE_2D,ne,0,0,Ze,Be,J,Fe),Ce.unbindTexture()},this.copyTextureToTexture=function(R,O,ne=null,Y=null,J=0,Fe=0){let Ze,Be,Je,mt,ft,Ct,ht,ct,Jt,cn=R.isCompressedTexture?R.mipmaps[Fe]:R.image;if(ne!==null)Ze=ne.max.x-ne.min.x,Be=ne.max.y-ne.min.y,Je=ne.isBox3?ne.max.z-ne.min.z:1,mt=ne.min.x,ft=ne.min.y,Ct=ne.isBox3?ne.min.z:0;else{let on=Math.pow(2,-J);Ze=Math.floor(R.width*on),Be=Math.floor(R.height*on),R.isDataArrayTexture?Je=cn.depth:R.isData3DTexture?Je=Math.floor(cn.depth*on):Je=1,mt=0,ft=0,Ct=0}Y!==null?(ht=Y.x,ct=Y.y,Jt=Y.z):(ht=0,ct=0,Jt=0);let un=Ue.convert(O.format),ke=Ue.convert(O.type),Ve;O.isData3DTexture?(et.setTexture3D(O,0),Ve=W.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(et.setTexture2DArray(O,0),Ve=W.TEXTURE_2D_ARRAY):(et.setTexture2D(O,0),Ve=W.TEXTURE_2D),Ce.activeTexture(W.TEXTURE0),Ce.pixelStorei(W.UNPACK_FLIP_Y_WEBGL,O.flipY),Ce.pixelStorei(W.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),Ce.pixelStorei(W.UNPACK_ALIGNMENT,O.unpackAlignment);let mn=Ce.getParameter(W.UNPACK_ROW_LENGTH),tn=Ce.getParameter(W.UNPACK_IMAGE_HEIGHT),Fs=Ce.getParameter(W.UNPACK_SKIP_PIXELS),Dn=Ce.getParameter(W.UNPACK_SKIP_ROWS),_o=Ce.getParameter(W.UNPACK_SKIP_IMAGES);Ce.pixelStorei(W.UNPACK_ROW_LENGTH,cn.width),Ce.pixelStorei(W.UNPACK_IMAGE_HEIGHT,cn.height),Ce.pixelStorei(W.UNPACK_SKIP_PIXELS,mt),Ce.pixelStorei(W.UNPACK_SKIP_ROWS,ft),Ce.pixelStorei(W.UNPACK_SKIP_IMAGES,Ct);let oi=R.isDataArrayTexture||R.isData3DTexture,Rn=O.isDataArrayTexture||O.isData3DTexture;if(R.isDepthTexture){let on=st.get(R),Cn=st.get(O),wi=st.get(on.__renderTarget),Sn=st.get(Cn.__renderTarget);Ce.bindFramebuffer(W.READ_FRAMEBUFFER,wi.__webglFramebuffer),Ce.bindFramebuffer(W.DRAW_FRAMEBUFFER,Sn.__webglFramebuffer);for(let Kt=0;Kt<Je;Kt++)oi&&(W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,st.get(R).__webglTexture,J,Ct+Kt),W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,st.get(O).__webglTexture,Fe,Jt+Kt)),W.blitFramebuffer(mt,ft,mt+Ze,ft+Be,ht,ct,ht+Ze,ct+Be,W.DEPTH_BUFFER_BIT,W.NEAREST);Ce.bindFramebuffer(W.READ_FRAMEBUFFER,null),Ce.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else if(J!==0||R.isRenderTargetTexture||st.has(R)){let on=st.get(R),Cn=st.get(O);Ce.bindFramebuffer(W.READ_FRAMEBUFFER,I),Ce.bindFramebuffer(W.DRAW_FRAMEBUFFER,N);for(let wi=0;wi<Je;wi++)oi?W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,on.__webglTexture,J,Ct+wi):W.framebufferTexture2D(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,on.__webglTexture,J),Rn?W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Cn.__webglTexture,Fe,Jt+wi):W.framebufferTexture2D(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,Cn.__webglTexture,Fe),J!==0?W.blitFramebuffer(mt,ft,mt+Ze,ft+Be,ht,ct,ht+Ze,ct+Be,W.COLOR_BUFFER_BIT,W.NEAREST):Rn?W.copyTexSubImage3D(Ve,Fe,ht,ct,Jt+wi,mt,ft,Ze,Be):W.copyTexSubImage2D(Ve,Fe,ht,ct,mt,ft,Ze,Be);Ce.bindFramebuffer(W.READ_FRAMEBUFFER,null),Ce.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else Rn?R.isDataTexture||R.isData3DTexture?W.texSubImage3D(Ve,Fe,ht,ct,Jt,Ze,Be,Je,un,ke,cn.data):O.isCompressedArrayTexture?W.compressedTexSubImage3D(Ve,Fe,ht,ct,Jt,cn.width,cn.height,Je,un,cn.data):W.texSubImage3D(Ve,Fe,ht,ct,Jt,Ze,Be,Je,un,ke,cn):R.isDataTexture?W.texSubImage2D(W.TEXTURE_2D,Fe,ht,ct,Ze,Be,un,ke,cn.data):R.isCompressedTexture?W.compressedTexSubImage2D(W.TEXTURE_2D,Fe,ht,ct,cn.width,cn.height,un,cn.data):W.texSubImage2D(W.TEXTURE_2D,Fe,ht,ct,Ze,Be,un,ke,cn);Ce.pixelStorei(W.UNPACK_ROW_LENGTH,mn),Ce.pixelStorei(W.UNPACK_IMAGE_HEIGHT,tn),Ce.pixelStorei(W.UNPACK_SKIP_PIXELS,Fs),Ce.pixelStorei(W.UNPACK_SKIP_ROWS,Dn),Ce.pixelStorei(W.UNPACK_SKIP_IMAGES,_o),Fe===0&&O.generateMipmaps===!0&&O.mipmapsAutoUpdate===!0&&W.generateMipmap(Ve),Ce.unbindTexture()},this.initRenderTarget=function(R){st.get(R).__webglFramebuffer===void 0&&et.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?et.setTextureCube(R,0):R.isData3DTexture?et.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?et.setTexture2DArray(R,0):et.setTexture2D(R,0),Ce.unbindTexture()},this.resetState=function(){q=0,F=0,X=null,Ce.reset(),De.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Zi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=nn._getDrawingBufferColorSpace(e),t.unpackColorSpace=nn._getUnpackColorSpace()}};var Ln=[.6101936608636911,.7086119932610606,.3543059966305303],q0=[[-.93,.52,-1.78],[.93,.52,-1.78],[-.93,.52,1.28],[.93,.52,1.28]],Uu=[-.42,1.06,1.3],qs={ute:5.2,gum1:11,gum2:11,gum3:8,spinifex:1.7,rock1:1.9,rock2:1.9,mound:3.4,dune:14},nl={dinoRight:12,dinoLeft:12,stall:6,chest:4,ride:5.2},Fu={daisy:12.5,bloom:10.5,tulip:10,wattle:12,brush:12,toadstool:6,tuft:5,clover:3.2,ladybird:2,can:9,snapPot:8.5},il={fig:14,fanpalm:12,treefern:8.5,bigleaf:5,fern:2.6,hibiscus:4,scute:2.8,walker:9,crocFace:24,thicket:8,banana:6.5};var Y0=[2.073639537722758,-2.073639537722758],$0={dino:[0,.44,.2],pack:[0,.74,.2],cape:[0,.96,.17],roo:[0,.42,.18],cat:[0,.42,.2],shark:[0,.52,.18]},Rs={teal:"#189a93",alloy:"#c3c3d2",dark:"#2f2a48",tyre:"#37303a",hub:"#e9e4ec",red:"#ea2a20",cream:"#f6ecdd",seat:"#8a5a3c",shirt:"#dd2f26",navy:"#2c2f5c",skin:"#f3b48e",cheek:"#ee8a76",hair:"#5d3520",hat:"#a96a35",band:"#4a2c1c",yellow:"#f4bd1e",gold:"#f7bb1c",goldDeep:"#d98f0c",black:"#1d1820",bark:"#f0dcc0",barkPink:"#d9a583",leaf:"#7f9f4c",leafCool:"#8aa86a",dino:"#6fae45",dinoDark:"#4b8f3a",dinoBelly:"#a9cf6d",shark:"#74808f",wood:"#9a5a2c",woodDark:"#7c4522",pink:"#f27fb2",purple:"#9b6bd3",blue:"#4b9be0",tongue:"#ec7f8c",spin:"#cdb552",spinTip:"#e6d58a",rock:"#efb888",rockRed:"#cf6a43",mound:"#c9592f",hill:"#e0704a",hillFar:"#df7f58",hillPale:"#ec8d5e",sand:"#ff9d5c",sandDeep:"#f58c4e",cloud:"#fbe0cc",orange:"#f58a1f",cape:"#ff9a1c",tray:"#c3c3d1",suitWhite:"#eceef3",steel:"#b4bece",steelDark:"#8490a6",hero:"#7b4fc6",heroTrim:"#ffb21e",roo:"#b87a45",rooLight:"#eccb9c",cowHat:"#d8a05a",felt:"#c39d72",plait:"#5a3a26",vest:"#7a4526",denim:"#4a78b8",fire:"#e2a52a",fireBand:"#f1f4d8",helmet:"#df3324",robe:"#5546b4",cat:"#f486b8",catTrim:"#a472dc",sharkSkin:"#75869a",sharkBelly:"#eaf0f5",spike:"#f7c52c",pirate:"#342c44",stripe:"#d8342c",boot:"#5b3a24",cuff:"#8a5a34",skirt:"#f58cc0",shoe:"#8e63cf",tie:"#ff6fae",sock:"#fbf3e4",leather:"#6b4128",kerchief:"#d93a2c",panel:"#8d98ab",button:"#3d8fe0",wicker:"#d9a04e",wickerDark:"#a96a2e",blanket:"#189a94",rope:"#6b4129",tan:"#c98647",tanLight:"#f0cfa0",nose:"#2a2026",bandana:"#dd3226",duck:"#ffcb1f",beak:"#f5821e",surf:"#fbeedb",surfPink:"#f27fb3",surfBlue:"#4b9be1",teddy:"#a8713f",teddyLight:"#dfb27c",horn:"#f3e3c4",hornTip:"#5b4436",tabby:"#ee9238",tabbyDark:"#b85f1c",rocket:"#e23a2d",flameOut:"#ff8a1c",flameIn:"#ffd23c",frame:"#f27fb4",lens:"#241c2c",gift:"#8f5fd6",ribbon:"#ffc928",jar:"#a9d8e6",jarRim:"#6fb4cc",bread:"#f6dfb2",crust:"#c9843f",snag:"#a4502b",sauce:"#d92b20",fish:"#ff8f3a",fishFin:"#f4682a",stem:"#74ab3c",stemDark:"#4f8c34",leafy:"#86bf48",petalWhite:"#fbf3e8",petal:"#f37fb4",tulip:"#ea4a5e",wattle:"#ffcd2a",wattleLeaf:"#86a86c",brush:"#df2a3b",brushTip:"#ffb84a",toad:"#e2382d",stalk:"#f3e4cc",blade:"#6fb23f",bladeTip:"#b7dc66",tin:"#c9523a",tinRim:"#9ad4e8",terra:"#c9683c",terraRim:"#dc8150",soil:"#5b3b2b",snap:"#64b53d",snapDark:"#3f8e37",snapPink:"#f0638e",bee:"#ffc41f",beeDark:"#3b2a31",wing:"#e2f1f6",grub:"#9ad14d",grubFoot:"#f5a42d",jungle:"#46a04a",jungleVein:"#8fcf62",picket:"#f8efe1",flutter:"#f58cc2",croc:"#6fa552",crocDark:"#3f7d49",crocPale:"#b9d27e",bark2:"#94604f",bark2Pale:"#bd8465",canopy:"#2f9d62",canopyLight:"#6cc258",palm:"#3fb163",palmDark:"#1f8157",frond:"#7ccb52",frondDark:"#2f9455",vine:"#4c9b45",hib:"#ff7fbe",hibDeep:"#d8488f",moon:"#fbe7ae",moonDent:"#c9a570",moonPink:"#ff9db6",ink:"#3b2a4a",star:"#ffe27a",eyeGold:"#ffc936",iris:"#58c27a",wool:"#fbf4e6",woolDark:"#4a3a44",gust:"#e4eefb",zed:"#f2ecff",fleece:"#fbf3e2",fleeceShade:"#e9dcc4",face:"#4b3b47",faceLight:"#6a5563",hoof:"#33283a",white2:"#f7f5f0",steel2:"#cfd8e2",tinPale:"#dc6f50",timber:"#b98250",timberDark:"#8c5a35",rail:"#cfa878",railDark:"#a67c50",straw:"#eac25a",strawDark:"#cf9e3c",pine:"#2f7d4d",pinePale:"#4fa35f",down:"#7dbb45",downPale:"#a5d160",downGold:"#dccb5a",downDark:"#5da041",creamWall:"#f4e6c8",hero2:"#4b79b8",tray2:"#f2efe6"};var Yr=i=>{let e=[1,3,5].map(t=>parseInt(i.slice(t,t+2),16)/255);return new se(e[0]*e[0],e[1]*e[1],e[2]*e[2])};var sl=new se(Math.sin(1.08),.1,-Math.cos(1.08)).normalize(),Y1="#f2b067",vn=(...i)=>new se(...i),Gi=[{sky:[vn(.957,.694,.396),vn(.892,.7,.462),vn(.725,.69,.625),vn(.44,.655,.735),vn(.285,.615,.755),vn(1,.885,.63)],light:{uSunC:vn(1.12,.9,.66),uSkyC:vn(.4,.42,.56),uGndC:vn(.46,.24,.16),uRimC:vn(1,.55,.22),uFogC:Yr(Y1)},dust:[.8,.29,.12]},{sky:[vn(.985,.8,.765),vn(.955,.795,.8),vn(.825,.79,.86),vn(.555,.745,.9),vn(.36,.665,.88),vn(1,.945,.84)],light:{uSunC:vn(1.1,.97,.8),uSkyC:vn(.44,.47,.6),uGndC:vn(.3,.34,.17),uRimC:vn(.95,.66,.46),uFogC:Yr("#f3cbbd")},dust:[.5,.25,.12]},{sky:[vn(.975,.62,.66),vn(.83,.525,.73),vn(.56,.415,.76),vn(.34,.335,.69),vn(.185,.215,.53),vn(.9,.7,.86)],light:{uSunC:vn(1,.93,.98),uSkyC:vn(.46,.46,.76),uGndC:vn(.27,.27,.34),uRimC:vn(.85,.66,1),uFogC:Yr("#c08fc4")},mist:Yr("#d3bfdb"),dust:[.42,.21,.17]}],xt={uL:{value:new se(...Ln)},uSunDir:{value:sl.clone()},uSunC:{value:Gi[0].light.uSunC.clone()},uSkyC:{value:Gi[0].light.uSkyC.clone()},uGndC:{value:Gi[0].light.uGndC.clone()},uRimC:{value:Gi[0].light.uRimC.clone()},uFogC:{value:Gi[0].light.uFogC.clone()},uTex:{value:null},uDent:{value:null},uBend:{value:0},uHeave:{value:new En},uSoft:{value:null},uTime:{value:0},uStorm:{value:0},uFlash:{value:0},uShade:{value:1},uMoon:{value:0},uWet:{value:0},uMist:{value:0},uSky:{value:Gi[0].sky}};function Z0(){let e=new Uint8Array(262144),t=[[8,.55],[21,.3],[47,.15]],n=new Float32Array(4096),s=7;for(let l=0;l<4096;l++)s=s*16807%2147483647,n[l]=s/2147483647;let r=(l,u,d)=>n[l*57+u*911+d*1733+l*u%13*71&4095],o=new Float32Array(256*256*4);for(let[l,u]of t)for(let d=0;d<256;d++){let g=d/256*l,f=Math.floor(g),x=(f+1)%l,_=g-f;_=_*_*(3-2*_);for(let y=0;y<256;y++){let h=y/256*l,c=Math.floor(h),v=(c+1)%l,w=h-c;w=w*w*(3-2*w);for(let S=0;S<4;S++){let M=r(c,f,S+l),b=r(v,f,S+l),m=r(c,x,S+l),E=r(v,x,S+l),T=M+(b-M)*w;o[(d*256+y)*4+S]+=u*(T+(m+(E-m)*w-T)*_)}}}for(let l=0;l<o.length;l++)e[l]=Math.max(0,Math.min(255,o[l]*255));let a=new ss(e,256,256,yi);return a.wrapS=a.wrapT=or,a.magFilter=zn,a.minFilter=ws,a.generateMipmaps=!0,a.anisotropy=2,a.needsUpdate=!0,a}var $d=i=>i<0?0:i>1?1:i*i*(3-2*i);function J0(){let t=new Float32Array(262144),n=new Float32Array(512*512),s=new Uint8Array(512*512*4),r=11,o=()=>(r=r*16807%2147483647)/2147483647,a=(y,h,c)=>{let v=Float32Array.from({length:h*h},o);for(let w=0;w<512;w++){let S=w/512*h,M=S|0,b=(M+1)%h,m=S-M;m=m*m*(3-2*m);for(let E=0;E<512;E++){let T=E/512*h,P=T|0,U=(P+1)%h,z=T-P;z=z*z*(3-2*z);let L=v[M*h+P],I=v[M*h+U],N=v[b*h+P],q=v[b*h+U],F=L+(I-L)*z;y[w*512+E]+=c*(F+(N+(q-N)*z-F)*m-.5)}}};a(n,5,.75),a(n,13,.45),a(t,7,9),a(t,19,2.2);let l=Array.from({length:6},()=>o()*9);for(let y=0;y<120;y++){let h=o()*6.283,c=Math.cos(h),v=Math.sin(h),w=y%9===2,S=w?48+o()*30:24+o()*30,M=w?19+o()*9:S*(.6+o()*.3),b=Math.floor(o()*512),m=Math.floor(o()*512),E=2.3+o()*2.4,T=(o()-.5)*2.6,P=o()*9,U=y%11===3,z=Math.ceil(S*1.35),L=t[m*512+b];for(let I=-z;I<=z;I++)for(let N=-z;N<=z;N++){let q=(N*c+I*v)/S,F=(I*c-N*v)/M,X=1+.1*Math.sin(Math.atan2(F,q)*2+P)+.06*Math.sin(Math.atan2(F,q)*3+P*2),G=Math.sqrt(q*q+F*F)/X;if(G>1.34)continue;let k=(m+I&511)*512+(b+N&511),ae=$d((1.12-G)/.62)*.82,ce=Math.exp(-(G-1.06)*(G-1.06)*26);t[k]+=(L-E*(1-G*G*.8)+T*q-t[k])*ae+.42*ce,U&&G<.7&&(t[k]+=.17*$d((.7-G)/.4)*Math.sin(I*1.15+5*Math.exp(-N*N/160)+Math.sin(N*.2+l[y%6])*1.4)*$d(.5+.7*Math.sin(N*.31+P)+.6*Math.sin(I*.23+P*2)))}}for(let y=0;y<16;y++){let h=o()*512,c=o()*512,v=o()*6.283,w=(o()-.5)*.12,S=7+o()*16;for(let M=0;M<S;M++){v+=w,h+=Math.cos(v),c+=Math.sin(v);let b=Math.sin((M+.5)/S*Math.PI);for(let m=-4;m<=4;m++)for(let E=-4;E<=4;E++){let T=Math.round(h)+E-h,P=Math.round(c)+m-c,U=T*T+P*P;t[(Math.round(c)+m&511)*512+(Math.round(h)+E&511)]-=.16*b*Math.exp(-U/2.6)}}}a(t,59,.4),a(t,101,.16);let u=y=>y/(1+Math.abs(y)*1.7),d=y=>Math.max(0,Math.min(255,Math.round(y*255)));for(let y=0;y<512;y++)for(let h=0;h<512;h++){let c=y*512+h,v=t[y*512+(h+1&511)]-t[y*512+(h-1&511)],w=t[(y+1&511)*512+h]-t[(y-1&511)*512+h];s[c*4]=d(.5+u(v*.44)),s[c*4+1]=d(.5+u(w*.44)),s[c*4+2]=d(.55+t[c]*.045),s[c*4+3]=d(.5+n[c])}let g=new ss(s,512,512,yi);g.wrapS=g.wrapT=or,g.magFilter=zn,g.minFilter=ws,g.generateMipmaps=!0,g.anisotropy=2,g.needsUpdate=!0;let f=512/4,x=new Uint8Array(f*f*4);for(let y=0;y<f;y++)for(let h=0;h<f;h++)for(let c=0;c<4;c++){let v=0;for(let w=-2;w<6;w++)for(let S=-2;S<6;S++)v+=s[((y*4+w&511)*512+(h*4+S&511))*4+c];x[(y*f+h)*4+c]=Math.round(v/64)}let _=new ss(x,f,f,yi);return _.wrapS=_.wrapT=or,_.magFilter=_.minFilter=zn,_.needsUpdate=!0,xt.uSoft.value=_,g}var K0=25,Zd=36e-5,$1=(i,e,t)=>Zd*Math.max(0,Math.hypot(i-t.x,e-t.z)-K0)**2,$r=44,Q0=`uniform float uMist; float murk(float d) { return uMist * (0.10 + 0.90 * smoothstep(7.0, ${$r}.0, d)); }`,j0=12*Math.PI/480,Ou=i=>{let e=xt.uHeave.value;return e.x*(.5-.5*Math.cos(i*j0+e.y))},Jd=(i,e,t)=>Ou(e)-xt.uHeave.value.z*Math.min(50,Math.max(0,Math.abs(i-t.x)-14))**2,ea=(i,e,t)=>Jd(i,e,t)-$1(i,e,t),Bu=`uniform float uBend; uniform vec4 uHeave; vec3 bend(vec3 w, float hang) { float up = hang > 0.5 ? 8.4 : clamp(w.y - 1.2, 0.0, 9.0); vec2 q = w.xz - cameraPosition.xz; w.z += uHeave.w * 0.11 * (up + hang * 1.5 * max(9.4 - w.y, 0.0)); w.y -= abs(uHeave.w) * up * 0.03; float r = length(q), d = max(r - ${K0}.0, 0.0), e = clamp(abs(q.x) - 14.0, 0.0, 50.0); w.y += uHeave.x * (0.5 - 0.5 * cos(w.z * ${j0.toFixed(8)} + uHeave.y)) * (1.0 - smoothstep(170.0, 235.0, r)) - uBend * d * d - uHeave.z * e * e; return w; } vec3 bend(vec3 w) { return bend(w, 0.0); }`,Z1=`
attribute vec4 nrm; attribute vec4 col;
uniform vec3 uTint; uniform float uFreq, uHaze, uTime, uStorm;
${Q0}
invariant gl_Position; // so pieces drawn in different ways still meet exactly, with no pinholes between them
centroid varying vec3 vN; centroid varying vec3 vC; centroid varying vec3 vS; varying vec3 vV; varying vec2 vUv;
#ifdef ROUND
varying vec3 vO; varying vec3 vM;
#endif
#ifdef NECK
uniform vec3 uP[4];
#endif
${Bu}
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
  gl_Position = projectionMatrix * viewMatrix * w;
}`,J1=`
uniform sampler2D uTex, uDent; uniform vec3 uL, uSunDir, uSunC, uSkyC, uGndC, uRimC, uFogC; uniform float uLump, uGlow, uTime, uFreq, uWet; uniform mat4 modelMatrix;
centroid varying vec3 vN; centroid varying vec3 vC; centroid varying vec3 vS; varying vec3 vV; varying vec2 vUv;
#ifdef ROUND
varying vec3 vO; varying vec3 vM;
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
uniform float uMelt;
#endif
void main() {
  #ifdef MELT
  float melt = fract(52.9829189 * fract(dot(floor(gl_FragCoord.xy), vec2(0.06711056, 0.00583715)))); // one shape melts into another: this one shows in some dots, the other in the rest
  if (uMelt > 0.0 ? melt >= uMelt : melt < -uMelt) discard;
  #endif
  vec3 base = clamp(vC, 0.0, 1.2), lit = clamp(vS, 0.0, 1.0); // (and centroid, above) at the edge of a triangle the chip would otherwise guess past its end, which made white specks
  #ifdef PAINT
    base = pattern(base) * seam.x;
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
  vec3 V = normalize(vV);
  vec3 sun = clamp(dot(N, uL) * vec3(0.74, 0.80, 0.83) + vec3(0.26, 0.20, 0.17), 0.0, 1.0) * lit.y; // light sinks a little way into clay, so its shady edge glows warm
  vec3 c = base * (uSunC * sun + mix(uGndC, uSkyC, N.y * 0.5 + 0.5) * lit.x + uGlow);
  float f = 1.0 - max(dot(N, V), 0.0);
  #ifndef GROUND
    c += uRimC * (f * f * f * 0.34 * lit.x * clamp(dot(N, uSunDir) + 0.35, 0.0, 1.0));
    float h = max(dot(N, normalize(uL + V)), 0.0); h *= h; h *= h; h *= h; h *= h;
    c += uSunC * (h * 0.10 * lit.y);
    #ifdef PAINT // gold shines
      if (uKind > 3.5) { float g = max(dot(N, normalize(uL + V)), 0.0); g *= g; g *= g; c = c * 0.92 + vec3(1.0, 0.72, 0.25) * (0.22 * g * lit.y + 0.16 * smoothstep(0.35, 0.95, N.y) + 0.30 * f * f * lit.x); }
    #endif
  #endif
  #ifdef GROUND
    c += (uSkyC + uFogC * 0.5) * (uWet * lit.x * (0.01 + 0.13 * f * f * f * f) * smoothstep(0.35, 0.85, t1.z)); // wet ground catches the sky, mostly on its high spots
  #endif
  c = mix(c, uFogC, lit.z);
  gl_FragColor = vec4(sqrt(max(c, 0.0)), 1.0);
}`;function nt({tint:i=[1,1,1],lump:e=.5,freq:t=.62,glow:n=0,ground:s=!1,water:r=!1,neck:o=null,paint:a=!1,round:l=a,backdrop:u=!1,up:d=!1,haze:g=.3,tracks:f=!1,foam:x=!1,melt:_=!1}={}){let y=new Vn({vertexShader:Z1,fragmentShader:J1,defines:{},uniforms:{...xt,uTint:{value:new se(...i)},uLump:{value:e},uFreq:{value:t},uGlow:{value:n},uHaze:{value:g}}});return(s||r)&&(y.defines.GROUND=1),r&&(y.defines.WATER=1),o&&(y.defines.NECK=1,y.uniforms.uP={value:o}),a&&(y.defines.PAINT=1,y.uniforms.uKind={value:0}),l&&(y.defines.ROUND=1),u&&(y.defines.BACKDROP=1),d&&(y.defines.UP=1),f&&(y.defines.TRACKS=1),x&&(y.defines.FOAM=1),_&&(y.defines.MELT=1,y.uniforms.uMelt={value:1}),y}function Nn(i,e=.62){return new Vn({blending:kc,blendSrc:Ga,blendDst:Hc,blendSrcAlpha:Ga,blendDstAlpha:zc,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3,uniforms:{map:{value:i},k:{value:e},uShade:xt.uShade,uBend:xt.uBend,uHeave:xt.uHeave,uMist:xt.uMist},vertexShader:`varying vec3 vT; ${Bu} ${Q0} void main(){ mat4 m = modelMatrix;
      #ifdef USE_INSTANCING
        m = m * instanceMatrix;
      #endif
      vec4 w = m * vec4(position,1.0); float edge = sqrt(max(cameraPosition.y, 1.0) / max(uBend, 1e-5) + 625.0); vT = vec3(uv, 1.0 - smoothstep(0.7, 0.97, length(cameraPosition.xz - w.xz) / edge)); vT.z *= 1.0 - murk(distance(cameraPosition, w.xyz)); w.xyz = bend(w.xyz); gl_Position = projectionMatrix * viewMatrix * w; }`,fragmentShader:"uniform sampler2D map; uniform float k, uShade; varying vec3 vT; void main(){ gl_FragColor = vec4(mix(vec3(1.0), vec3(0.36, 0.15, 0.27), texture2D(map, vT.xy).r * k * uShade * vT.z), 1.0); }"})}function em(){let i=new ut(new Oa(1,48,20,0,Math.PI*2,0,Math.PI*.6),new Vn({side:ci,depthWrite:!1,uniforms:{uSoft:xt.uSoft,uSunDir:xt.uSunDir,uFogC:xt.uFogC,uStorm:xt.uStorm,uFlash:xt.uFlash,uMist:xt.uMist,uSky:xt.uSky,uMoon:xt.uMoon},vertexShader:`varying vec3 vD; varying vec2 vT; void main(){ vD = position; float across = atan(position.x, abs(position.z) + 1e-4); vT = vec2(across * 0.55 + position.y * 0.5, position.y * 1.35 + 0.42); // mirrored behind you, so there's no join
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
      }`}));return i.frustumCulled=!1,i.renderOrder=-10,i}function ku(i){let e=new Uint32Array(i,0,1)[0],t=JSON.parse(new TextDecoder().decode(new Uint8Array(i,4,e))),n=4+e,s={};for(let r in t){let o=t[r],a=new Int16Array(i,n+o.p,o.n*4),l=new Float32Array(o.n*3),u=o.s/32767;for(let d=0;d<o.n;d++)l[d*3]=a[d*4]*u,l[d*3+1]=a[d*4+1]*u,l[d*3+2]=a[d*4+2]*u;s[r]={n:o.n,pos:l,nrm:new Int8Array(i,n+o.r,o.n*4),col:new Uint8Array(i,n+o.c,o.n*4),idx:new Uint16Array(i,n+o.i,o.t)}}return s}function Ut(i){let e=new jn;return e.setAttribute("position",new Tn(i.pos,3)),e.setAttribute("nrm",new Tn(i.nrm,4,!0)),e.setAttribute("col",new Tn(i.col,4,!0)),e.setIndex(new Tn(i.idx,1)),e.computeBoundingSphere(),e}function Yn(i){let e=0,t=0;for(let o of i)e+=o.m.n,t+=o.m.idx.length;let n={n:e,pos:new Float32Array(e*3),nrm:new Int8Array(e*4),col:new Uint8Array(e*4),idx:e>65535?new Uint32Array(t):new Uint16Array(t)},s=0,r=0;for(let{m:o,x:a=0,y:l=0,z:u=0,s:d=1,r:g=0,tint:f=1}of i){let x=Math.cos(g)*d,_=Math.sin(g)*d,y=Math.cos(g),h=Math.sin(g);for(let c=0;c<o.n;c++){let v=s+c,w=o.pos[c*3],S=o.pos[c*3+2],M=o.nrm[c*4],b=o.nrm[c*4+2];n.pos[v*3]=w*x+S*_+a,n.pos[v*3+1]=o.pos[c*3+1]*d+l,n.pos[v*3+2]=S*x-w*_+u,n.nrm[v*4]=M*y+b*h,n.nrm[v*4+1]=o.nrm[c*4+1],n.nrm[v*4+2]=b*y-M*h,n.nrm[v*4+3]=o.nrm[c*4+3];for(let m=0;m<3;m++)n.col[v*4+m]=Math.min(255,o.col[c*4+m]*f);n.col[v*4+3]=o.col[c*4+3]}for(let c=0;c<o.idx.length;c++)n.idx[r+c]=o.idx[c]+s;s+=o.n,r+=o.idx.length}return n}var $t=480,St=60,pn=4.7,Ti=450,nm=8,Jr=205,gr=275,$s=160,tm=(i,e)=>(i=(i%$t+$t)%$t,Math.abs(i-Ti)<17||Math.abs(i-Jr)<17&&Math.abs(e)<24||Math.abs(i-gr)<14&&e>2&&e<15||Math.abs(i-$s)<14&&Math.abs(e)<9),Ys=Math.PI*2/$t,im=[[[15,1,0],[6,3,1]],[[9,2,.6],[4.5,3,2.4]],[[12,2,.5236],[4,5,.5236]]],[pr,mr]=im[0],xr=i=>{[pr,mr]=im[i]},Wt=i=>pr[0]*Math.sin(pr[1]*Ys*i+pr[2])+mr[0]*Math.sin(mr[1]*Ys*i+mr[2]),Si=i=>pr[0]*pr[1]*Ys*Math.cos(pr[1]*Ys*i+pr[2])+mr[0]*mr[1]*Ys*Math.cos(mr[1]*Ys*i+mr[2]),Mi=i=>()=>(i=i*16807%2147483647,i/2147483647),ef=(i,e)=>.22*Math.sin(Ys*17*i+e)+.14*Math.sin(Ys*41*i+e*2.3)+.075*Math.sin(Ys*97*i+e*5.1),yn=i=>[1,3,5].map(e=>parseInt(i.slice(e,e+2),16)),tf=yn("#ff9d5c"),sm=yn("#c45f40"),K1=yn("#ad4f36"),Q1=yn("#db7a50"),j1=[tf,sm,K1,Q1];function rl(i,e,[t,n,s,r]=j1,o=!0,a=[75,52,32,14]){let l=[...a.map(y=>[-y,0,0,t]),[-pn-.16,0,.15,t,1],[-pn-.03,.02,1.1,t,1],[-pn,.05,1.5,r,1],[-pn+.14,.13,.55,r,1],[-pn+.36,.15,-.1,n,1],[-pn+.68,.07,-.32,n,1],[-pn+1.15,0,-.04,n,1],[-1.62,.02,.1,n],[-1.42,.02,-.55,n,0,.3],[-1.28,0,-.2,s,0,1],[-.68,0,.2,s,0,1],[-.54,.02,.55,n,0,.3],[-.34,.02,-.1,n],[.34,.02,.1,n],[.54,.02,-.55,n,0,.3],[.68,0,-.2,s,0,1],[1.28,0,.2,s,0,1],[1.42,.02,.55,n,0,.3],[1.62,.02,-.1,n],[pn-1.15,0,.04,n,2],[pn-.68,.07,.32,n,2],[pn-.36,.15,.1,n,2],[pn-.14,.13,-.55,r,2],[pn,.05,-1.5,r,2],[pn+.03,.02,-1.1,t,2],[pn+.16,0,-.15,t,2],...a.slice().reverse().map(y=>[y,0,0,t])],u=(e+1)*l.length,d=new Float32Array(u*3),g=new Int8Array(u*4),f=new Uint8Array(u*4),x=[],_=0;for(let y=0;y<=e;y++)for(let h=0;h<l.length;h++,_++){let c=i*St+y/e*St,[v,w,S,M,b,m=0]=l[h],E=o?Math.min(1,Math.max(0,(Math.abs((c%$t+$t)%$t-Ti)-9.6)/3)):1,T=w*E,P=S*E;d.set([Wt(c)+v+(b?ef(c,b):0),T,-y/e*St],_*3);let U=Math.hypot(P,1);if(g.set([-P/U*127,127/U,0,127-32*m],_*4),f.set([M[0],M[1],M[2],255],_*4),y<e&&h<l.length-1){let z=_,L=_+l.length;x.push(z,z+1,L,L,z+1,L+1)}}return{n:u,pos:d,nrm:g,col:f,idx:new Uint16Array(x)}}var Kd=i=>Ti+6*Math.sin(i*.03)*Math.min(1,Math.abs(i)/14),Qd=i=>nm+1.4*Math.sin(i*.06+1)*Math.min(1,Math.abs(i)/10);function eM(i){let e=[230,185,145,115,92,75,60,52,45,39,34,29,25,21,18,15,12.5,10,8,6,pn+.01,pn,3,1.5],t=[...e.map(h=>-h),0,...e.slice().reverse()],n=yn("#c98350"),s=yn("#9c4a30"),r=yn("#3f9fd8"),o=yn("#2f86c6"),a=Kd,l=Qd,u=[],d=[],g=[],f=[],x=(h,c,v,w,S)=>{let M=Math.abs(c)<pn+.1&&Math.abs(c)>pn-.1;u.push(Wt(h)+c+(M?ef(h,c<0?1:2):0),v,-(h-420));let b=Math.hypot(1,w);d.push(0,127/b,w/b*127,127),g.push(...S,255)},_=h=>{let c=u.length/3;h.forEach((v,w)=>t.forEach((S,M)=>{if(v(S),w&&M){let b=c+w*t.length+M,m=b-t.length,E=u[b*3+2]<u[m*3+2];f.push(...E?[m-1,m,b-1,m,b,b-1]:[m-1,b-1,m,m,b-1,b])}}))},y=h=>Math.abs(h)<=pn;if(i)_([-1,-.6,0,.6,1].map(h=>c=>x(a(c)+h*(l(c)-.1),c,.075,0,Math.abs(h)===1?r:o)));else for(let h of[-1,1])_([[3.6,-.03,0],[2.2,.1,-.1],[1.1,.2,0],[.3,.13,.35],[-.5,-.06,.3]].map(([c,v,w],S)=>M=>x(a(M)+h*(l(M)+c),M,v<0?v:v*(y(M)?.45:1),w*h*(y(M)?.5:1),y(M)?S>2?s:sm:S>2?n:tf)));return{n:u.length/3,pos:new Float32Array(u),nrm:new Int8Array(d),col:new Uint8Array(g),idx:new Uint16Array(f)}}function jd(i,e,t,n,s,r){let o=(t+1)*n,a={n:o,pos:new Float32Array(o*3),nrm:new Int8Array(o*4),col:new Uint8Array(o*4),idx:new Uint16Array(t*(n-1)*6)},l=yn(s),u=yn(r),d=(g,f)=>{let x=Math.min(1,Math.max(0,g/t)),_=i(x),y=i(Math.min(1,x+.01)),h=i(Math.max(0,x-.01)),c=y[0]-h[0],v=y[1]-h[1],w=Math.hypot(c,v)||1,S=-.25+f/(n-1)*(Math.PI+.5),M=e(x,S);return[_[0]-v/w*Math.cos(S)*M,Math.sin(S)*M*.82,_[1]+c/w*Math.cos(S)*M]};for(let g=0,f=0,x=0;g<=t;g++)for(let _=0;_<n;_++,f++){let y=d(g,_),h=d(Math.max(0,g-.3),_),c=d(Math.min(t,g+.3),_),v=d(g,_-.3),w=d(g,_+.3),S=c.map((T,P)=>T-h[P]),M=w.map((T,P)=>T-v[P]),b=[S[1]*M[2]-S[2]*M[1],S[2]*M[0]-S[0]*M[2],S[0]*M[1]-S[1]*M[0]],m=Math.hypot(...b)||1;b=b.map(T=>T/m),b[1]<0&&_>0&&_<n-1&&(b=b.map(T=>-T));let E=Math.min(1,Math.max(0,1.15-y[1]/(e(.5,1.5)*.6)));a.pos.set(y,f*3),a.nrm.set([b[0]*127,b[1]*127,b[2]*127,127-E*45],f*4),a.col.set([...l.map((T,P)=>T+(u[P]-T)*E),255-E*105],f*4),g&&_&&(a.idx.set([f-n-1,f-1,f-n,f-n,f-1,f],x),x+=6)}return a}function tM(){let i=Mi(77),e=[];for(let t=0;t<4;t++)for(let n=-64+i()*5;n<64;n+=6.4+i()*3.6){let s=Kd(n)+((t-1.5)/1.9+(i()-.5)*.12)*(Qd(n)-.6),r=1.5+i()*1.5,o=i()*9,a=(i()-.5)*.22,l=.2+i()*.1,u=Math.abs(n)<36,d=g=>.3*Math.sin((g*2-1)*2.4+o);for(let g of[0,1]){let f=r*(g?.78:1),x=g?-.3-l*.5:0;e.push({m:jd(_=>[-Math.cos(_*Math.PI)*f+x*.7,d(.5-.5*Math.cos(_*Math.PI))+x],(_,y)=>l*(g?1.05:1)*Math.sqrt(Math.sin(_*Math.PI))*(1-.25*Math.cos(_*Math.PI)**2)*(1+.13*Math.sin(_*9+o)+.08*Math.sin(_*17+y*2+o))+.004,u?11:7,u?6:5,g?"#4fa3d8":"#a3d3ea","#2f7fbd"),x:Wt(s)+n,y:.075,z:-(s-420),r:a})}}for(let t of[-1,1])e.push({m:jd(n=>{let s=-66+n*132,r=Kd(s)+t*(Qd(s)+.04+.07*Math.sin(s*1.7+t));return[Wt(r)+s,-(r-420)]},(n,s)=>{let r=-66+n*132;return .25*(1+.16*Math.sin(r*2.1+t)+.12*Math.sin(r*3.3+t*2+s)+.06*Math.sin(r*.7))*Math.min(1,(66.3-Math.abs(r))/6)},180,5,"#9fd0e8","#4a92c4"),y:.045});return Yn(e)}function nM(){let i=[];for(let e of[-1,1])for(let t of[-1,1]){let n=nm+.35,s=15,r=jd(o=>{let a=Ti+t*iM(n,s,o);return[Wt(a)+e*(pn-.3)+ef(a,e<0?1:2),-(a-420)]},o=>.36*Math.min(1,o*7+.35,(1-o)*2.2+.1)*(1+.07*Math.sin(o*11+e+t)),18,7,"#cd6847","#c86244");for(let o=3;o<r.nrm.length;o+=4)r.nrm[o]=127,r.col[o]=255;i.push({m:r,y:-.13})}return i}var iM=(i,e,t)=>i+(e-i)*t;function Zr(i,e,t,n=e){let s=Mi(i*7919+13),r=[2,3,5].map(_=>[_,s()*6.283,.13/Math.sqrt(_)*(.6+.8*s())]),o=18,a=[[1,-.02,1.4],[.975,.7,.8],[.9,1,.08]],l=[],u=[],d=[],g=[];a.forEach(([_,y,h],c)=>{for(let v=0;v<=o;v++){let w=v/o*Math.PI*2,S=_*r.reduce((b,[m,E,T])=>b+T*Math.sin(m*w+E),1),M=Math.hypot(1,h);if(l.push(Math.cos(w)*S,y*t,Math.sin(w)*S*.8),u.push(Math.cos(w)*h/M*127,127/M,Math.sin(w)*h/M*127,127),d.push(...c<2?n:e,c?255:190),c&&v<o){let b=c*(o+1)+v,m=b-o-1;g.push(m,b,m+1,m+1,b,b+1)}}});let f=l.length/3,x=(a.length-1)*(o+1);l.push(0,t*.92,0),u.push(0,127,0,127),d.push(...e,255);for(let _=0;_<o;_++)g.push(x+_,f,x+_+1);return{n:f+1,pos:new Float32Array(l),nrm:new Int8Array(u),col:new Uint8Array(d),idx:new Uint16Array(g)}}function nf(i,e,t=qs,n=1){if(n>1)return sM(i,e,t,n);let s=i.length,r=new Float32Array(s*12),o=new Float32Array(s*8),a=new Uint16Array(s*6);i.forEach(({name:u,x:d,z:g,s:f},x)=>{let _=t[u]*f,y=e.indexOf(u),h=y%4/4,c=1-(y>>2)/4;[[-1,-1],[1,-1],[1,1],[-1,1]].forEach(([v,w],S)=>{r.set([d+v*_,.02,g+w*_],(x*4+S)*3),o.set([h+(v+1)/8,c-(w+1)/8],(x*4+S)*2)}),a.set([0,2,1,0,3,2].map(v=>v+x*4),x*6)});let l=new jn;return l.setAttribute("position",new Tn(r,3)),l.setAttribute("uv",new Tn(o,2)),l.setIndex(new Tn(a,1)),l.computeBoundingSphere(),l}function sM(i,e,t,n){let s=[],r=[],o=[];for(let{name:l,x:u,z:d,s:g}of i){let f=t[l]*g,x=e.indexOf(l),_=s.length/3,y=f>4?n:1;for(let h=0;h<=y;h++)for(let c=0;c<=y;c++){let v=c/y*2-1,w=h/y*2-1;if(s.push(u+v*f,.02,d+w*f),r.push(x%4/4+(v+1)/8,1-(x>>2)/4-(w+1)/8),c<y&&h<y){let S=_+h*(y+1)+c,M=S+y+1;o.push(S,M,S+1,S+1,M,M+1)}}}let a=new jn;return a.setAttribute("position",new Tn(new Float32Array(s),3)),a.setAttribute("uv",new Tn(new Float32Array(r),2)),a.setIndex(s.length/3>65535?new Tn(new Uint32Array(o),1):new Tn(new Uint16Array(o),1)),a.computeBoundingSphere(),a}function ol(i,e){let n=[],s=[],r=[],o=[],a=[30,50,70,90,110,130,155,190,240,320];a.forEach((u,d)=>{for(let g=0;g<=40;g++){let f=g/40*Math.PI*2;if(n.push(Math.sin(f)*u,-.3,-Math.cos(f)*u),s.push(0,127,0,127),r.push(...i,255),d<a.length-1&&g<40){let x=d*41+g,_=x+40+1;o.push(x,x+1,_,_,x+1,_+1)}}});let l=new ut(Ut({pos:new Float32Array(n),nrm:new Int8Array(s),col:new Uint8Array(r),idx:new Uint16Array(o)}),e);return l.frustumCulled=!1,l.renderOrder=-8,l}function rm(i,e,t){let n={ground:nt({ground:!0,lump:.5}),floor:nt({ground:!0,tracks:!0,lump:.5}),dunes:nt({round:!0,lump:.55,freq:.085}),stuff:nt({lump:.5,freq:.24}),back:nt({backdrop:!0,round:!0,lump:.6,freq:.014,haze:.06}),foam:nt({foam:!0,round:!0,lump:.6,freq:.3}),shade:Nn(t,.6)};n.shade.depthTest=!1,n.dunes.uniforms.uTint=n.floor.uniforms.uTint=n.ground.uniforms.uTint;let s=new gt;i.add(s);let r=nt({water:!0,lump:.5}),o=nt({ground:!0,lump:.4}),a=Object.keys(qs),l=[],u=[],d=null,g=yn("#3f97cc"),f=yn("#7cc3e6");for(let M=0;M<$t/St;M++){let b=Mi(1e3+M*77),m=[],E=[],T=[],P=[],U=[],z=Mi(500+M*131),L=(k,ae,ce,be,j,ve,Te=.25)=>{for(let Le=0;Le<12;Le++){let K=b()*St,p=M*St+K,me=ae*(ce+(be-ce)*Math.pow(b(),1.4)),de=j+(ve-j)*b(),Ie=Wt(p)+me,Ye=-K,Xe=(k.startsWith("gum")?5.5:1.6)*de;if(!(tm(p,me)||Math.abs(me)-Math.abs(Si(p))*2<ce-.5||m.some(kt=>Math.hypot(kt.x-Ie,kt.z-Ye)<Xe+kt.room))){m.push({n:k,x:Ie,z:Ye,s:de,r:(b()-.5)*Te*2,tint:.94+b()*.1,room:Xe*.6}),qs[k]&&E.push({name:k,x:Ie,z:Ye,s:de});return}}},I=()=>b()<.5?-1:1,N=k=>k[Math.floor(b()*k.length)];for(let k of[-1,1])if(z()<.75){let ae=z()*St,ce=M*St+ae,be=k*(34+z()*22),j=.8+z()*.6;if(Math.abs((ce%$t+$t)%$t-Ti)<32)continue;let ve=Wt(ce)+be;m.push({x:ve,z:-ae,room:11*j}),P.push({x:ve,z:-ae,s:j,r:(z()-.5)*.9}),E.push({name:"dune",x:ve,z:-ae,s:j})}for(let k=0;k<13;k++){let ae=z()*St,ce=M*St+ae,be=1.6+z()*z()*5,j=z()<.5?-1:1,ve=j*(pn+3.6+be*1.3+z()*34);if(Math.abs((ce%$t+$t)%$t-Ti)<14+be*1.3||Math.abs(ve)-Math.abs(Si(ce))*be<pn+be*1.3)continue;let Te=[[238,124,68],[255,184,122],[226,112,62],[255,172,104]][Math.floor(z()*4)];T.push({m:Zr(M*20+k,Te,.15/be),x:Wt(ce)+ve,z:-ae,s:be,r:z()*6})}for(let k=0;k<5;k++){let ae=(k+.2+z()*.6)*St/5,ce=M*St+ae,be=.7+z()*.9,j=(z()-.5)*2*(k%2?9:3.6);tm(ce,j)||(U.push({m:Zr(M*9+k+700,g,.06/be,f),x:Wt(ce)+j,z:-ae,s:be,r:z()*6,y:.012}),u.push({s:ce,o:j,r:be}))}for(let k=0;k<6;k++)L(N(["gum1","gum2","gum3"]),k%2?1:-1,12,52,.85,1.2);for(let k=0;k<13;k++)L("spinifex",I(),11,34,.8,1.45,3);for(let k=0;k<4;k++)L(N(["rock1","rock2"]),k%2?1:-1,12.8,28,.7,1.7);L("mound",I(),13,26,.9,1.3);for(let k=0;k<26;k++){let ae=b()*St,ce=M*St+ae,be=I(),j=be*(pn+.5+b()*b()*6.5),ve=.12+b()*.24,Te=b()<.5?[205,98,62]:[240,188,138];Math.abs(ce-Ti)<13||m.push({n:"crumb",c:Te,x:Wt(ce)+j,y:ve*.25,z:-ae,s:ve,r:b()*6,room:0})}let q=new gt,F=["","Far"].map(k=>{let ae=new gt,ce=new ut(Ut(Yn([{m:rl(M,k?24:60)},...T,...M===Math.floor(Ti/St)?nM():[]])),n.floor);if(ce.renderOrder=-7,ae.add(ce,new ut(Ut(Yn(m.filter(be=>be.n).map(({n:be,c:j,...ve})=>{let Te=e[be+k];return{...ve,m:j?{...Te,col:Te.col.map((Le,K)=>(K&3)===3?Le:j[K&3])}:Te}}))),n.stuff)),P.length){let be=new ut(Ut(Yn(P.map(j=>({...j,m:e["dune"+k]})))),n.dunes);be.renderOrder=-1,ae.add(be)}return q.add(ae),ae}),X=new ut(nf(E,a),n.shade);if(X.renderOrder=-4,q.add(X),M===Math.floor(Ti/St)&&(d=new ut(Ut(tM()),n.foam),d.frustumCulled=!1,q.add(d)),M===Math.floor(Ti/St))for(let k of[!1,!0]){let ae=new ut(Ut(eM(k)),k?r:n.ground);ae.renderOrder=k?-5:-6,q.add(ae)}let G=new ut(Ut(Yn(U)),o);G.renderOrder=-5,G.visible=!1,q.add(G),s.add(q),l.push({g:q,detail:F,pool:G})}let x=Mi(5),_=[];[[-.75,1,1],[-.2,2,.9],[.3,1,1.25],[.62,2,1.25],[1.25,1,.9],[1.9,2,1.1],[2.5,1,1.05],[3.1,2,1],[3.7,1,1.1],[4.35,2,1.2],[4.95,1,.8]].forEach(([M,b,m])=>_.push({m:e["hill"+b],x:Math.sin(M)*265,z:-Math.cos(M)*265,y:5,s:m,r:-M}));let y=new gt;for(let M of _){let b=new ut(Ut(Yn([M])),n.back);b.renderOrder=-9,y.add(b)}let h=[];for(let M=0;M<11;M++){let b=M/11*6.283+x()*.3-.2,m=(M%3?30:48)+x()*20;h.push({m:e[M%2?"cloud1":"cloud2"],x:Math.sin(b)*270,y:m,z:-Math.cos(b)*270,s:1.5+x()*1,r:-b})}let c=new ut(Ut(Yn(h)),nt({backdrop:!0,up:!0,round:!0,lump:.7,freq:.05,haze:.05,glow:.1}));c.frustumCulled=!1;let v=ol(tf,n.ground),w=!1,S=!1;return c.renderOrder=-9,s.add(y,c,v),{root:s,ground:n.ground,clouds:c.material,pools:u,foggy(M){S=M,y.visible=c.visible=!M},rainy(M){for(let b of l)b.pool.visible=w||M},update(M,b,m,E=!1,T=!1){let P=E?380:130,U=E?-240:-St-40,z=E?-360:-St-18;for(let I=0;I<l.length;I++){let N=T?M-(I+1)*St:I*St-M;N-=Math.floor((N+P)/$t)*$t;let q=l[I],F=N>62||N<U;q.g.position.z=T?N+St-M:-(M+N),q.g.visible=w||(S?N<$r+8&&N>z:N<300&&N>z),q.detail[0].visible=w||!F,q.detail[1].visible=w||F}let L=d.parent.position.z-b.z;d.visible=w||(E||T?L>-62&&L<220:L>-220&&L<62),y.position.set(b.x*.85,0,b.z),v.position.set(b.x,0,b.z),c.position.copy(y.position),c.rotation.y=m*.002},showAll(M){w=M,M&&(y.visible=c.visible=!0);for(let b of l)b.pool.visible=M;for(let b of l)b.g.traverse(m=>{m.frustumCulled=!M})}}}var{sin:al,cos:ll,abs:Ai,min:cm,max:rM,floor:zu,PI:sf,hypot:om}=Math,oM=(i,e,t)=>rM(e,cm(t,i)),um=yn("#8cc04c"),aM=[um,yn("#a86d47"),yn("#93593a"),yn("#c18a5c")],hm=[[120,178,66],[160,207,92],[110,168,62],[172,214,104]],Kr=[{at:120,side:1},{at:475,side:-1},{at:860,side:1}],Qr=[{at:370,dir:1},{at:590,dir:-1},{at:950,dir:1}],cl=(i,e)=>{let t=Ai(((i-e)%$t+$t)%$t);return Math.min(t,$t-t)},am=(i,e)=>cl(i,Jr)<17&&Ai(e)<24||cl(i,gr)<14&&e>2&&e<15||cl(i,$s)<14&&Ai(e)<9||Qr.some(t=>cl(i,t.at)<5&&Ai(e)<19)||Kr.some(t=>cl(i,t.at)<7&&Ai(e)<14),as=(i,e,t)=>{let n=yn(Rs[e]),s=yn(t),r=i.col.slice();for(let o=0;o<r.length;o+=4)Ai(r[o]-n[0])+Ai(r[o+1]-n[1])+Ai(r[o+2]-n[2])<24&&(r[o]=s[0],r[o+1]=s[1],r[o+2]=s[2]);return{...i,col:r}},lM="#f37fb4",cM="#a67be2",uM="#5ea9ee",hM=24,dM={bloom:["petal",lM,cM,uM,"#ff9d4d"],tulip:["tulip","#ea4a5e","#ffca3c","#f58cc2","#8f6fe0"],toadstool:["toad","#e2382d","#9b62d2","#f08a3c"],daisy:["petalWhite","#fbf3e8","#ffd9ea"]},lm=(i,e)=>({...i,col:i.col.map((t,n)=>(n&3)===3?t:e[n&3])});function rf(i,{mats:e,models:t,kinds:n,shadows:s,blue:r,items:o,dark:a,pads:l,humps:u=[],wet:d,ground:g,cut:f}){let x=new gt,_=["","Far","Dot"].map(v=>{let w=v&&"Far",S=new gt,M=new ut(Ut(Yn([{m:g(v?24:60)},...typeof l=="function"?l(v):l])),e.floor);if(M.renderOrder=-7,S.add(M),u.length){let b=new ut(Ut(Yn(u.map(m=>({...m,m:lm(t["dune"+w],hm[1])})))),e.dunes);b.renderOrder=-1,S.add(b)}return x.add(S),S}),y=[0,1].map(v=>["","Far","Dot"].map(w=>{let S=new ut(Ut(Yn(o.filter(M=>M.n&&-M.z>=St/2==!!v).map(({n:M,c:b,v:m,away:E,...T})=>({...T,m:b?lm(t[M+(w&&"Far")],b):n[M+(w||(E?"Far":""))][m]})))),e.stuff);return x.add(S),S})),h=new ut(nf(a,Object.keys(s),s,f),e.shade);h.renderOrder=-4,x.add(h);let c=new ut(Ut(Yn(d)),r);return c.renderOrder=-5,c.visible=!1,x.add(c),i.add(x),{g:x,detail:_,halves:y,pool:c}}function dm(i,e,t){xr(1);let n=new gt;i.add(n);let s={ground:nt({ground:!0,lump:.5}),floor:nt({ground:!0,tracks:!0,lump:.5}),dunes:nt({round:!0,lump:.55,freq:.085}),stuff:nt({lump:.5,freq:.24}),back:nt({backdrop:!0,lump:.6,freq:.02,haze:.1}),shade:Nn(t,.6),melt:[0,1,2,3].map(()=>nt({lump:.5,freq:.24,melt:!0}))};s.shade.depthTest=!1,s.dunes.uniforms.uTint=s.floor.uniforms.uTint=s.ground.uniforms.uTint;let r=nt({ground:!0,lump:.4}),o=[],a=[],l=yn("#3f97cc"),u=yn("#7cc3e6"),d={};for(let w of["daisy","bloom","tulip","wattle","brush","toadstool","tuft","clover","ladybird","can"])for(let S of["","Far","Dot"]){let M=dM[w];d[w+S]=M?M.slice(1).map(b=>as(e[w+S],M[0],b)):[e[w+S]]}for(let w=0;w<$t/St;w++){let S=Mi(3100+w*91),M=Mi(900+w*137),b=[],m=[],E=[],T=[],P=[],U=()=>S()<.5?-1:1,z=(I,N,q,F,X,G,k,ae)=>{for(let ce=0;ce<14;ce++){let be=S()*St,j=w*St+be,ve=N*(q+(F-q)*Math.pow(S(),1.35)),Te=X+(G-X)*S(),Le=Wt(j)+ve,K=-be,p=k*Te;if(!(am(j,ve)||Ai(ve)-Ai(Si(j))*2<q-.5||b.some(me=>om(me.x-Le,me.z-K)<p+me.room))){b.push({n:I,away:Ai(ve)>hM,v:zu(S()*d[I].length),x:Le,z:K,s:Te,r:ae===void 0?S()*6.28:(S()-.5)*ae+(S()<.3?sf:0),tint:.95+S()*.08,room:p*.6}),m.push({name:I,x:Le,z:K,s:Te});return}}};if(w===5){let I=w*St+26,N=-23,q=Wt(I)+N;b.push({n:"can",v:0,x:q,z:-26,s:1.5,r:.5,tint:1,room:8}),m.push({name:"can",x:q,z:-26,s:1.5})}for(let I of[-1,1])if(M()<.8){let N=M()*St,q=w*St+N,F=I*(36+M()*22),X=.8+M()*.6,G=Wt(q)+F;if(b.some(k=>om(k.x-G,k.z+N)<18))continue;T.push({x:G,z:-N,s:X,r:(M()-.5)*.9,tint:.97+M()*.06}),b.push({x:G,z:-N,room:10*X})}for(let I=0;I<13;I++){let N=M()*St,q=w*St+N,F=1.6+M()*M()*5,X=(M()<.5?-1:1)*(pn+3.6+F*1.3+M()*34);Ai(X)-Ai(Si(q))*F<pn+F*1.3||E.push({m:Zr(w*20+I+400,hm[zu(M()*4)],.15/F),x:Wt(q)+X,z:-N,s:F,r:M()*6})}for(let I=0;I<5;I++){let N=(I+.2+M()*.6)*St/5,q=w*St+N,F=.7+M()*.9,X=(M()-.5)*2*(I%2?9:3.6);am(q,X)||(P.push({m:Zr(w*9+I+900,l,.06/F,u),x:Wt(q)+X,z:-N,s:F,r:M()*6,y:.012}),a.push({s:q,o:X,r:F}))}let L=["daisy","bloom","tulip","bloom","wattle","daisy","brush","tulip"];for(let I=0;I<14;I++)z(L[(I*3+w)%8],I%2?1:-1,I<9?12:24,I<9?24:56,.88,1.2,I<9?2.9:3.6,1);for(let I=0;I<2;I++)z("toadstool",I%2?1:-1,13.5,30,.6,1.25,3);for(let I=0;I<8;I++)z("tuft",U(),12.2,38,.8,1.4,1.5);for(let I=0;I<5;I++)z("clover",U(),11.5,24,.75,1.25,1.4,1.4);w%2&&z("ladybird",U(),12,15.5,1.1,1.5,1.4);for(let I=0;I<16;I++){let N=S()*St,q=w*St+N,F=U()*(pn+.5+S()*S()*5.5),X=.14+S()*.26;b.push({n:"crumb",c:[[214,200,184],[186,170,160],[236,222,200]][zu(S()*3)],x:Wt(q)+F,y:X*.25,z:-N,s:X,r:S()*6,room:0})}o.push(rf(n,{mats:s,models:e,kinds:d,shadows:Fu,blue:r,items:b,dark:m,pads:E,humps:T,wet:P,ground:I=>rl(w,I,aM,!1)}))}xr(0);let g=Mi(8),f=new gt,x=18,_=2*sf,y=(w,S,M)=>{let b=[],m=[],E=[],T=[];for(let z=0;z<=4;z++){let L=w+(S-w)*z/4;[[M-2,.2],[M-1.4,0],[M+1.4,0],[M+2,-.6]].forEach(([I,N],q)=>{if(b.push(al(L)*268,I,-ll(L)*268),m.push(-al(L)*120,-N*127,ll(L)*120,90),E.push(248,239,225,q?235:190),z&&q){let F=z*4+q,X=F-4;T.push(X-1,F-1,X,X,F-1,F)}})}return{n:b.length/3,pos:new Float32Array(b),nrm:new Int8Array(m),col:new Uint8Array(E),idx:new Uint16Array(T)}};for(let w=0;w<x;w++){let S=_/x,M=-S/2,b=S/2,m=[{m:y(M,b,13)},{m:y(M,b,27)}];for(let T=0;T<6;T++){let P=M+(T+.5)/6*(b-M);m.push({m:e.picket,x:al(P)*266,z:-ll(P)*266,y:-4+g()*1.2,s:1.95+g()*.1,r:-P+(g()-.5)*.06})}for(let T=0;T<2;T++){let P=M+(T+.5)/2*(b-M),U=238+T%2*11,z=1.85+g()*.45;m.push({m:e.hedge,x:al(P)*U,z:-ll(P)*U,y:1+g()*2,s:z,r:-P+(g()<.5?sf:0)+(g()-.5)*.12,tint:.92+g()*.1})}let E=new ut(Ut(Yn(m)),s.back);E.renderOrder=-9,E.rotation.y=-(w+.5)*S,f.add(E)}let h=[];for(let w=0;w<11;w++){let S=w/11*6.283+g()*.3,M=(w%3?36:54)+g()*20;h.push({m:e[w%2?"cloud1":"cloud2"],x:al(S)*275,y:M,z:-ll(S)*275,s:1.5+g()*1,r:-S})}let c=new ut(Ut(Yn(h)),nt({backdrop:!0,up:!0,round:!0,lump:.7,freq:.05,haze:.05,glow:.12}));c.frustumCulled=!1,c.renderOrder=-8.9;let v=ol(um,s.ground);return n.add(f,c,v),of({root:n,mats:s,chunks:o,pools:a,back:f,clouds:c,plain:v})}function of({root:i,mats:e,chunks:t,pools:n,back:s,clouds:r,plain:o,sky:a=null,lod:[l,u,d,g,f]=[54,150,330,-240,-370]}){let x=!1,_=!1,y=.35,h=[null,null];return{root:i,ground:e.ground,clouds:r.material,pools:n,foggy(c){_=c,s.visible=r.visible=!c,a&&c&&(a.visible=!1)},rainy(c){for(let v of t)v.pool.visible=x||c;a&&(a.visible=x||!c)},update(c,v,w,S=!1,M=!1){let b=S?380:130,m=S?g:-St-40,E=S?f:-St-18;for(let T=0;T<t.length;T++){let P=M?c-(T+1)*St:T*St-c;P-=zu((P+b)/$t)*$t;let U=t[T],z=P>140||P<m-60?2:P>50||P<m?1:0;U.g.position.z=M?P+St-c:-(c+P),U.g.visible=x||(_?P<$r+8&&P>E:P<d&&P>E),U.detail.forEach((L,I)=>{L.visible=x||I===z}),U.halves.forEach((L,I)=>{let N=P+(M?1-I:I)*St/2,q=N>u||N<m-60?2:N>l||N<m?1:0,F=N>E+St/2;if(q!==L.use){let G=cm(q,L.use);L.melt=null,N>0&&Ai(q-L.use)===1&&(h[G]&&(h[G].melt=null),h[G]=L,L.melt={p:G,t:w}),L.use=q}let X=L.melt?(w-L.melt.t)/y:1;if((x||!(X>=0&&X<1))&&(L.melt=null),L.forEach((G,k)=>{G.visible=x||k===q&&F,x||(G.material=e.stuff)}),L.melt){let G=L.melt.p,k=oM(q===G?X:1-X,.01,.99);[0,1].forEach(ae=>{let ce=L[G+ae];ce.visible=F,ce.material=e.melt[G*2+ae],ce.material.uniforms.uMelt.value=ae?-k:k})}})}s.position.set(v.x*.85,0,v.z),o.position.x=v.x,o.position.z=v.z,r.position.copy(s.position),r.rotation.y=w*.002,a&&a.position.copy(s.position)},showAll(c){x=c,c&&t[0].halves[0].forEach((v,w)=>{v.material=e.melt[w]}),c&&(s.visible=r.visible=!0),a&&c&&(a.visible=!0);for(let v of t)v.pool.visible=c;for(let v of[...t.map(w=>w.g),s])v.traverse(w=>{w.frustumCulled=!c})}}}var{sin:mi,cos:_r,abs:jr,max:fM,floor:Hu,PI:lf,hypot:fm}=Math,pM=yn("#4d8a5c"),mM=[pM,yn("#b0705f"),yn("#965a50"),yn("#c98b74")],gM=["#6cab61","#7cb863","#5c9d5d","#8ac26b","#66a874"].map(yn),xM=[75,62,52,44,37,31,25,20,15,10.5],eo=[{at:120,dir:1},{at:370,dir:-1},{at:590,dir:1},{at:880,dir:-1}],ul=[{at:205},{at:685}],to=[{at:450,side:1},{at:812,side:-1},{at:985,side:1}],cf=13.8,_M=[35,70,104,228,318,408,432],Vu=(i,e)=>{let t=jr(((i-e)%$t+$t)%$t);return Math.min(t,$t-t)},vM=$s+cf+3,af=(i,e)=>Vu(i,gr)<14&&e>2&&e<15||Vu(i,vM)<25&&jr(e)<14||eo.some(t=>Vu(i,t.at)<6&&jr(e)<20)||to.some(t=>Vu(i,t.at)<7&&e*t.side>0&&jr(e)<26),yM={hibiscus:["hib","#ff7fbe","#a77bf2","#62aef8","#ff7fbe"]};function MM(i,e,t,n){let s=Mi(i*6151+7),r=[2,3].map(_=>[_,s()*6.283,.05]),o=t>9?[[1,-.02,1.5],[.93,.8,.7]]:[[1,.1,.9]],a=[],l=[],u=[],d=[],g=e.map(_=>_*.86);o.forEach(([_,y,h],c)=>{for(let v=0;v<=t;v++){let w=v/t*lf*2,S=_*(1+.05*_r(6*w)+r.reduce((b,[m,E,T])=>b+T*mi(m*w+E),0)),M=fm(1,h);if(a.push(_r(w)*S,y*n,mi(w)*S*.87),l.push(_r(w)*h/M*127,127/M,mi(w)*h/M*127,127),u.push(...c||t<10?e:g,c||t<10?255:170),c&&v<t){let b=c*(t+1)+v,m=b-t-1;d.push(m,b,m+1,m+1,b,b+1)}}});let f=a.length/3,x=(o.length-1)*(t+1);a.push(0,n*1.25,0),l.push(0,127,0,127),u.push(...e,255);for(let _=0;_<t;_++)d.push(x+_,f,x+_+1);return{n:f+1,pos:new Float32Array(a),nrm:new Int8Array(l),col:new Uint8Array(u),idx:new Uint16Array(d)}}function pm(i,e,t){xr(2);let n=new gt;i.add(n);let s={ground:nt({ground:!0,lump:.5}),floor:nt({ground:!0,tracks:!0,lump:.5}),dunes:nt({round:!0,lump:.55,freq:.085}),stuff:nt({lump:.5,freq:.24}),back:nt({backdrop:!0,round:!0,lump:.6,freq:.02,haze:.26}),shade:Nn(t,.6),melt:[0,1,2,3].map(()=>nt({lump:.5,freq:.24,melt:!0}))};s.shade.depthTest=!1,s.floor.uniforms.uTint=s.ground.uniforms.uTint;let r=nt({ground:!0,lump:.4}),o=[],a=[],l=yn("#3f7fcc"),u=yn("#86a8ea"),d={};for(let v of["fig","fanpalm","treefern","bigleaf","fern","hibiscus","scute","thicket","garland","banana"])for(let w of["","Far","Dot"]){let S=yM[v];d[v+w]=S?S.slice(1).map(M=>as(e[v+w],S[0],M)):[e[v+w]]}for(let v of["","Far","Dot"])d["garland"+v]=d["garland"+v].map(w=>{let S=w.nrm.slice();for(let M=3;M<S.length;M+=4)S[M]=-fM(1,S[M]);return{...w,nrm:S}});for(let v=0;v<$t/St;v++){let w=Mi(5200+v*97),S=Mi(1700+v*149),M=[],b=[],m=[],E=()=>w()<.5?-1:1,T=(I,N,q,F,X,G,k,ae)=>{for(let ce=0;ce<14;ce++){let be=w()*St,j=v*St+be,ve=N*(q+(F-q)*Math.pow(w(),1.3)),Te=X+(G-X)*w(),Le=Wt(j)+ve,K=-be,p=k*Te;if(!(af(j,ve)||jr(ve)-jr(Si(j))*2<q-.5||M.some(me=>fm(me.x-Le,me.z-K)<p+me.room))){M.push({n:I,away:jr(ve)>24,v:Hu(w()*d[I].length),x:Le,z:K,s:Te,r:ae===void 0?w()*6.28:(w()-.5)*ae,tint:.95+w()*.08,room:p*.6}),b.push({name:I,x:Le,z:K,s:Te});return}}};for(let I of[-1,1])for(let N=0;N<12;N++){let q=(N+.5+(I>0?.25:-.1))*5,F=v*St+q,X=I*(11.6+.25*mi(N*2.1+v)),G=.98+.26*mi(N*1.9+v*2+I);af(F,X)||(M.push({n:"scute",v:0,x:Wt(F)+X,z:-q,s:G,r:-Math.atan(Si(F))+.1*mi(N*3.3),tint:.96+.06*mi(N*2.7),room:.7}),b.push({name:"scute",x:Wt(F)+X,z:-q,s:G}))}let P=I=>{let N=[],q=I==="Dot"?3:I?4:5,F=I==="Dot"?5:I?6:12;for(let X=0;X<18;X++)for(let G of[-1,1])for(let k=0;k<q;k++){let ae=Mi(v*5e3+X*40+k*2+(G>0?1:0)+3),ce=(X+.25+k%2*.5)*St/18,be=v*St+ce,j=1.72+.2*ae(),ve=G*(7.5+k*3.15+.2*ae());N.push({m:MM(X*31+k*7+v,gM[Hu(ae()*5)],F,.17/j),x:Wt(be)+ve,z:-ce,s:j,r:(ae()-.5)*.3})}return N};for(let I=0;I<5;I++){let N=(I+.2+S()*.6)*St/5,q=v*St+N,F=.7+S()*.9,X=(S()-.5)*2*3.6;af(q,X)||(m.push({m:Zr(v*9+I+1100,l,.06/F,u),x:Wt(q)+X,z:-N,s:F,r:S()*6,y:.012}),a.push({s:q,o:X,r:F}))}let U=(I,N,q,F,X,G=0,k=!0)=>{let ae=Wt(N)+q,ce=-(N-v*St);M.push({n:I,away:!1,v:0,x:ae,z:ce,s:F,r:X-Math.atan(Si(N)),tint:.95+w()*.08,room:G}),k&&b.push({name:I,x:ae,z:ce,s:F})},z=_M.filter(I=>Hu(I/St)===v);for(let I of z){U("garland",I,0,1,0,0,!1);for(let N of[-1,1])U("fig",I,N*(15.4+.4*mi(I)),1.12+.08*mi(I*N),N+I,2.6)}for(let I of[-1,1])for(let N=0;N<7;N++){let q=v*St+(N+.5)*St/7;U("thicket",q,I*(21.8+.9*mi(N*2.4+v+I)),1.04+.16*mi(N*1.7+v*3+I),-I*lf/2+.12*mi(N*3.1),0)}let L=["fig","fanpalm","treefern","banana","fanpalm","treefern","banana"];for(let I=0;I<12-z.length*2;I++)T(L[(I*2+v)%7],I%2?1:-1,13.9,18.2,.95,1.25,2.3,1.2);for(let I=0;I<4;I++)T(["fig","fanpalm","fig"][I%3],I%2?1:-1,25,33,1.1,1.4,2.6,1.2);for(let I=0;I<6;I++)T("bigleaf",I%2?1:-1,13.2,18.6,.9,1.35,1.5,1);for(let I=0;I<4;I++)T("hibiscus",I%2?1:-1,13.2,17,.8,1.15,1.5,.9);for(let I=0;I<8;I++)T("fern",E(),13,18.5,.8,1.35,1.1);for(let I=0;I<14;I++){let N=w()*St,q=v*St+N,F=E()*(pn+.4+w()*w()*4.5),X=.14+w()*.22;M.push({n:"crumb",c:[[214,176,200],[170,140,180],[232,205,214]][Hu(w()*3)],x:Wt(q)+F,y:X*.25,z:-N,s:X,r:w()*6,room:0})}o.push(rf(n,{mats:s,models:e,kinds:d,shadows:il,blue:r,items:M,dark:b,pads:P,wet:m,cut:4,ground:I=>rl(v,I,mM,!1,xM)}))}xr(0);let g=Mi(15),f=new gt;for(let v=0;v<12;v++){let w=v/12*2*lf+g()*.2-.3,S=.85+g()*.4,M=new ut(Ut(e["ridge"+(1+v%2)]),s.back);M.position.set(mi(w)*262,-3,-_r(w)*262),M.rotation.y=-w,M.scale.setScalar(S),M.renderOrder=-9,f.add(M)}let x=[],_=[];for(let v=0;v<9;v++){let w=v/9*6.283+g()*.3,S=(v%3?34:56)+g()*18;x.push({m:e[v%2?"cloud1":"cloud2"],x:mi(w)*285,y:S,z:-_r(w)*285,s:1.2+g()*.8,r:-w,tint:1})}for(let v of x)v.m={...v.m,col:v.m.col.map((w,S)=>w*[.93,.7,.9,1][S&3])};for(let v=0;v<64;v++){let w=v*2.39996,S=.055+.62*Math.pow(g(),1.5),M=330;_.push({m:e.star,x:mi(w)*_r(S)*M,y:mi(S)*M,z:-_r(w)*_r(S)*M,s:1.5+g()*1.7,r:-w})}let y=new ut(Ut(Yn(x)),nt({backdrop:!0,up:!0,round:!0,lump:.7,freq:.05,haze:.05,glow:.1}));y.frustumCulled=!1,y.renderOrder=-8.9;let h=new ut(Ut(Yn(_)),nt({backdrop:!0,up:!0,round:!0,lump:.4,freq:.3,haze:0,glow:.42}));h.frustumCulled=!1,h.renderOrder=-9.6;let c=ol(yn("#3f7d63"),s.ground);return c.position.y=-2.4,n.add(f,y,h,c),of({root:n,mats:s,chunks:o,pools:a,back:f,clouds:y,plain:c,sky:h,lod:[32,98,262,-70,-262]})}var ia=["#f3b48e","#fbd3b6","#dc9c70","#bb7a4b","#8d5836","#633f29"],no=["#5d3520","#2b2226","#ecbd55","#cf6a2f","#9a6533","#e9e2d8","#f27fb2","#5a8fe0","#8d5fd0"],so=[null,"#ea3a2c","#f58a1f","#f7c325","#5fb04a","#1fa39b","#3f86dd","#8a5fd0","#f27fb2","#3a3446","#f4eee4"],Ri={none:{},bush:{m:"hatBush",over:"top",dye:{hat:1,band:.45}},felt:{m:"hatFelt",over:"top",dye:{felt:1,plait:.45}},cap:{m:"hatCap",over:"top"},pink:{m:"hatPink",over:"top",dye:{pink:1}},dino:{m:"hatDino",over:"all",dye:{dino:1,dinoDark:.7}},astro:{m:"hatAstro",over:"all",dye:{suitWhite:1}},pirate:{m:"hatPirate",over:"top",dye:{pirate:1}},hero:{m:"hatHero",dye:{heroTrim:1}},cow:{m:"hatCow",over:"top",dye:{cowHat:1}},roo:{m:"hatRoo",over:"all",dye:{roo:1,rooLight:1.5}},fire:{m:"hatFire",over:"top",dye:{helmet:1}},cat:{m:"hatCat",over:"all",dye:{cat:1}},shark:{m:"hatShark",over:"all",dye:{sharkSkin:1}},knight:{m:"hatKnight",over:"all",dye:{stripe:1}},wizard:{m:"hatWizard",over:"top",dye:{robe:1}}},sa=Object.values(Ri).filter(i=>i.m).map(i=>i.m),mm=i=>Object.values(Ri).find(e=>e.m===i)||{},ta={short:"hairShort",long:"hairLong",curly:"hairCurly",pigs:"hairPigs",spiky:"hairSpiky",bun:"hairBun",pony:"hairPony",bob:"hairBob",mohawk:"hairMohawk",bald:null},io={tee:{m:"body",arm:["shirt"],dye:{shirt:1}},stripes:{m:"bodyStripes",arm:["shirt"],dye:{shirt:1}},overalls:{m:"bodyOveralls",arm:["shirt"],dye:{shirt:1}},dino:{m:"bodyDino",back:"dino",arm:["dino","dino"],dye:{dino:1,dinoBelly:1.5}},astro:{m:"bodyAstro",back:"pack",arm:["suitWhite","button"],dye:{suitWhite:1}},pirate:{m:"bodyPirate",arm:["stripe"],dye:{stripe:1}},hero:{m:"bodyHero",back:"cape",arm:["hero","heroTrim"],dye:{hero:1}},cow:{m:"bodyCow",arm:["denim"],dye:{denim:1}},roo:{m:"bodyRoo",back:"roo",arm:["roo","roo"],dye:{roo:1,rooLight:1.5}},fire:{m:"bodyFire",arm:["fire","leather"],dye:{fire:1}},cat:{m:"bodyCat",back:"cat",arm:["cat","cat"],dye:{cat:1}},shark:{m:"bodyShark",back:"shark",arm:["sharkSkin","sharkSkin"],dye:{sharkSkin:1}},knight:{m:"bodyKnight",arm:["steel","steelDark"],dye:{button:1}},wizard:{m:"bodyWizard",arm:["robe"],dye:{robe:1}}},na={pants:{m:"legs"},shorts:{m:"legsShorts",bare:!0},skirt:{m:"legsSkirt",bare:!0,dye:{skirt:1}},dino:{m:"legsPaws",dye:{dino:1}},astro:{m:"legsBoots",paint:{navy:"suitWhite",boot:"panel",cuff:"button"},dye:{navy:1}},pirate:{m:"legsBoots",paint:{navy:"pirate",boot:"boot",cuff:"leather"}},hero:{m:"legsBoots",paint:{navy:"hero",boot:"heroTrim",cuff:"heroTrim"},dye:{navy:1}},cow:{m:"legsBoots",paint:{navy:"denim"},dye:{}},roo:{m:"legsPaws",paint:{dino:"roo"},dye:{dino:1}},fire:{m:"legsBoots",paint:{navy:"fire",boot:"pirate",cuff:"fireBand"},dye:{navy:1}},cat:{m:"legsPaws",paint:{dino:"cat"},dye:{dino:1}},shark:{m:"legsPaws",paint:{dino:"sharkSkin"},dye:{dino:1}},knight:{m:"legsBoots",paint:{navy:"steel",boot:"steelDark",cuff:"steel"}},wizard:{m:"legsRobe",dye:{robe:1}}},ra=[{id:"plain",wear:{hat:"bush",top:"tee",legs:"pants"}},{id:"dino"},{id:"astro"},{id:"pirate"},{id:"hero"},{id:"cow"},{id:"fire"},{id:"roo"},{id:"cat"},{id:"shark",price:30},{id:"knight",price:40},{id:"wizard",price:50}].map(i=>({...i,wear:i.wear||{hat:i.id,top:i.id,legs:i.id}})),hf=[{hat:"bush",hair:"short",top:"tee",legs:"pants",skin:0,tint:0,dye:0},{hat:"bush",hair:"short",top:"tee",legs:"pants",skin:0,tint:0,dye:3}],Cs=i=>[1,3,5].map(e=>parseInt(i.slice(e,e+2),16)),uf=i=>i[0]<<16|i[1]<<8|i[2],SM=(i,e)=>Cs(i).map(t=>Math.round(e>1?t+(255-t)*(e-1):t*e));function df(i){let e={},t=new Map,n=f=>e[f]||(e[f]=Ut(i[f])),s={},r=56,o=.76,a=f=>Math.floor((f/o+1)*r/2),l=f=>{if(s[f])return s[f];let{pos:x,idx:_}=i[f],y=s[f]=new Float32Array(r*r).fill(9);for(let h=0;h<_.length;h+=3){let[c,v,w]=[_[h]*3,_[h+1]*3,_[h+2]*3],S=(b,m)=>Math.hypot(x[b]-x[m],x[b+2]-x[m+2]),M=Math.min(24,Math.ceil(Math.max(S(c,v),S(v,w),S(w,c))/(o/r)));for(let b=0;b<=M;b++)for(let m=0;m<=M-b;m++){let E=b/M,T=m/M,P=1-E-T,U=a(x[c]*P+x[v]*E+x[w]*T),z=a(x[c+2]*P+x[v+2]*E+x[w+2]*T);U>=0&&z>=0&&U<r&&z<r&&(y[z*r+U]=Math.min(y[z*r+U],x[c+1]*P+x[v+1]*E+x[w+1]*T))}}return y},u={hatCap:[.455,.47,.34],hatPirate:[.44,.44,.28]},d=(f,x)=>{let _=`${f}<${x}`;if(e[_])return e[_];let y=i[f.slice(0,-3)],h=y.pos.slice(),[c,v,w]=u[x],S=f==="hairBunHat"?1:f==="hairMohawkHat"?.56:v;for(let M=0;M<h.length;M+=3){let b=h[M+1],m=Math.hypot(h[M],h[M+2]);if(!(b<=c))if(m<S){let E=Math.min(1,w/m);h[M]*=E,h[M+2]*=E,h[M+1]=Math.min(b,c+.05)}else h[M+1]=c+.09*Math.tanh((b-c)/.09)}return e[_]=Ut({...y,pos:h})},g=(f,x)=>{if(u[x])return d(f,x);let _=`${f}<${x}`;if(e[_])return e[_];let y=l(x),h=i[f].pos.slice();for(let c=0;c<h.length;c+=3){let v=a(h[c]*1.015),w=a(h[c+2]*1.015);if(v<0||w<0||v>=r||w>=r)continue;let S=9;for(let M=-1;M<2;M++)for(let b=-1;b<2;b++)v+M>=0&&w+b>=0&&v+M<r&&w+b<r&&(S=Math.min(S,y[(w+b)*r+v+M]));h[c+1]=Math.min(h[c+1],S-.012)}return e[_]=Ut({...i[f],pos:h})};return{get(f,x,_){let y=x?Object.keys(x):[];if(!y.length)return n(f);let h=f+JSON.stringify(x)+(_||""),c=t.get(h);if(c)return c;let v=_?g(f,_):n(f),w=new Map(y.map(M=>[uf(Cs(Rs[M])),x[M]])),S=new Uint8Array(i[u[_]?f.slice(0,-3):f].col);for(let M=0;M<S.length;M+=4){let b=w.get(S[M]<<16|S[M+1]<<8|S[M+2]);b&&(S[M]=b[0],S[M+1]=b[1],S[M+2]=b[2])}return c=new jn,c.setAttribute("position",v.attributes.position),c.setAttribute("nrm",v.attributes.nrm),c.setAttribute("col",new Tn(S,4,!0)),c.setIndex(v.index),c.boundingSphere=v.boundingSphere,t.set(h,c),c}}}var Gu=(i,e)=>{let t={};for(let n in i.paint||{})t[n]=Cs(Rs[i.paint[n]]);if(e)for(let n in i.dye||{})t[n]=SM(e,i.dye[n]);return t},Wu=(i,e)=>{let t=Ri[e.hat];return t&&t.m?i.get(t.m,Gu(t,so[e.dye])):null};function hl(i,e,{seated:t=!1}={}){let n=new gt,s=new gt,r=new gt,o=new gt,a=h=>{let c=new ut(i.get("face"),e);return c.frustumCulled=!1,h.add(c),c},l=a(n);n.add(s);let u=a(s);s.add(r,o),r.position.y=.98;let d=a(r),g=a(r),f=a(r),x=a(o),_=[-1,1].map(h=>{let c=a(s);return c.position.set(h*.27,.9,0),c});l.visible=!t,g.scale.set(1.015,1,1.015);let y={root:n,chest:s,head:r,legs:l,arms:_,back:o,hat:f,look:null,kind:null,wear(h,c){y.look=h;let v=io[h.top]||io.tee,w=na[h.legs]||na.pants,S=so[h.dye],M=Gu(v,S),b=Cs(ia[h.skin]);u.geometry=i.get(v.m,M),l.geometry=i.get(w.m,w.bare?{...Gu(w,S),skin:b}:Gu(w,S));let[m,E]=v.arm,T=P=>M[P]||Cs(Rs[P]);_.forEach(P=>{P.geometry=i.get("arm",{shirt:T(m),skin:E?T(E):b})}),d.geometry=i.get("face",{skin:b,cheek:b.map((P,U)=>Math.round(P*[.98,.76,.83][U]))}),y.kind=v.back||null,x.visible=!!v.back&&!t,x.visible&&(x.geometry=i.get("back"+v.back[0].toUpperCase()+v.back.slice(1),v.back==="cape"?{}:M),o.position.set(...$0[v.back])),y.setHat(c?null:Wu(i,h),(Ri[h.hat]||{}).over,(Ri[h.hat]||{}).m)},air(h,c){if(!f.visible)return;let v=h>.02;if(f.position.y=.66*h+(v?.025*Math.sin(c*3)*h:0),f.rotation.set(.1*h,0,.1*h*Math.sin(c*2.1)),v===y.up)return;y.up=v;let w=ta[y.look.hair],S=v?null:(Ri[y.look.hat]||{}).over;g.visible=!!w&&S!=="all",g.visible&&(g.geometry=i.get(S==="top"?w+"Hat":w,{hair:Cs(no[y.look.tint])},S==="top"&&Ri[y.look.hat].m))},setHat(h,c,v){y.up=!1,f.visible=!!h,h&&(f.geometry=h);let w=ta[y.look.hair],S=h?c:null;if(g.visible=!!w&&S!=="all",g.visible&&(g.geometry=i.get(S==="top"?w+"Hat":w,{hair:Cs(no[y.look.tint])},S==="top"&&v)),t&&h&&y.open)f.scale.y=1,f.position.y=0;else if(t&&h){let M=h.boundingBox||(h.computeBoundingBox(),h.boundingBox),b=M.max.y>.76?.31/(M.max.y-.45):1;f.scale.y=b,f.position.y=.45*(1-b)}},sway(h,c){x.visible&&(y.kind==="cape"?o.rotation.set(-.02-c*.022-.05*Math.sin(h*9),0,.03*Math.sin(h*5)):y.kind!=="pack"?o.rotation.set(.05*Math.sin(h*7),.28*Math.sin(h*5),0):o.rotation.set(0,0,0))}};return y}var Ci=["surf","dog","flag","cat","pinwheel","balloons","duck","flowers","horns","rockets","teddy","sunnies"].map(i=>({id:i})),ro=100,dl=20,ls=[{id:"teal",c:"#189a93"},{id:"red",c:"#e23a2c"},{id:"yellow",c:"#f6b91d"},{id:"green",c:"#5aa83f"},{id:"blue",c:"#3a7fd8"},{id:"purple",c:"#8a5fd0"},{id:"pink",c:"#f07db0"},{id:"white",c:"#efe8dc"},{id:"flames",c:"#33293f",kind:2},{id:"spots",c:"#7cb944",kind:3},{id:"rainbow",c:"#ffffff",kind:1,price:30},{id:"gold",c:"#f7b91a",kind:4,price:60}];function gm(i,e){let t=(a,l)=>{let u=i.get(a),d=uf(Cs(Rs[l])),g=e[a].col,f=[],x=[],_=u.index.array;for(let y=0;y<_.length;y+=3){let h=_[y]*4;(uf([g[h],g[h+1],g[h+2]])===d?f:x).push(_[y],_[y+1],_[y+2])}return[f,x].map(y=>{let h=new jn;for(let c of["position","nrm","col"])h.setAttribute(c,u.attributes[c]);return h.setIndex(y),h})},[n,s]=t("uteFront","teal"),[r,o]=t("uteBack","tray");return{panels:n,front:s,tray:r,back:o}}function xm(){let i=["teal","tray"].map(t=>{let n=nt({lump:.45,freq:.36,paint:!0});return n.userData.own=Cs(Rs[t]).map(s=>s/255),n}),e=t=>{let n=ls.find(r=>r.id===t)||ls[0],s=Cs(n.c).map(r=>r/255);i.forEach((r,o)=>{let a=o===1&&!n.kind,l=a?r.userData.own:s;r.uniforms.uTint.value.set(...l.map((u,d)=>(u/r.userData.own[d])**2)),r.uniforms.uKind.value=a?0:n.kind||0})};return e("teal"),{mats:i,set:e}}var _m="outback-treasure-hunt",ff=()=>11+Math.floor(Math.random()*2),pf=()=>21+Math.floor(Math.random()*14),je={coins:0,owned:[],looks:hf.map(i=>({...i})),ute:"teal",dry:4,mist:ff(),ride:pf(),won:[],toys:[],bare:1,found:0,place:0},vr=(i,e)=>Number.isInteger(i)&&i>=0&&i<e?i:0,bM=(i,e)=>{i=i&&typeof i=="object"?i:{};let t=(n,s)=>Object.prototype.hasOwnProperty.call(s,i[n])?i[n]:e[n];return{hat:t("hat",Ri),hair:t("hair",ta),top:t("top",io),legs:t("legs",na),skin:vr(i.skin,ia.length),tint:vr(i.tint,no.length),dye:i.dye===void 0?e.dye:vr(i.dye,so.length)}};try{let i=JSON.parse(localStorage.getItem(_m));if(i&&typeof i=="object"){je.coins=Number.isInteger(i.coins)&&i.coins>=0?Math.min(i.coins,ro):0;let e=[...ra,...ls].filter(n=>n.price).map(n=>n.id);je.owned=Array.isArray(i.owned)?e.filter(n=>i.owned.includes(n)):[],je.found=vr(i.found,3),je.place=vr(i.place,je.found+1),i.dry!==void 0&&(je.dry=vr(i.dry,6)),Number.isInteger(i.mist)&&(je.mist=vr(i.mist,13)),Number.isInteger(i.ride)&&(je.ride=vr(i.ride,36));let t=n=>Array.isArray(n)?Ci.map(s=>s.id).filter(s=>n.includes(s)):[];je.won=t(i.won),je.toys=i.bare===1?t(i.toys).filter(n=>je.won.includes(n)):[],je.looks=hf.map((n,s)=>bM(Array.isArray(i.looks)?i.looks[s]:null,n)),ls.some(n=>n.id===i.ute&&(!n.price||je.owned.includes(n.id)))&&(je.ute=i.ute)}}catch{}var Xu=0,oo=()=>{clearTimeout(Xu),Xu=0;try{localStorage.setItem(_m,JSON.stringify(je))}catch{}},yr=()=>{Xu||(Xu=setTimeout(oo,1500))};addEventListener("pagehide",oo);document.addEventListener("visibilitychange",()=>{document.hidden&&oo()});var Yt,Zs,oa;function aa(){if(Yt){Yt.state==="suspended"&&Yt.resume();return}let i=window.AudioContext||window.webkitAudioContext;if(!i)return;Yt=new i,Zs=Yt.createGain(),Zs.gain.value=.5,Zs.connect(Yt.destination);let e=Yt.createOscillator(),t=Yt.createOscillator(),n=Yt.createBiquadFilter(),s=Yt.createGain(),r=Yt.createOscillator(),o=Yt.createGain();e.type="sawtooth",e.frequency.value=52,t.type="triangle",t.frequency.value=104,n.type="lowpass",n.frequency.value=260,s.gain.value=0,r.frequency.value=13,o.gain.value=.02,r.connect(o),o.connect(s.gain),e.connect(n),t.connect(n),n.connect(s),s.connect(Zs),e.start(),t.start(),r.start(),oa={o1:e,o2:t,g:s,putt:r,pg:o}}function mf(i,e){if(!Yt)return;let t=Yt.currentTime;oa.g.gain.setTargetAtTime(i?.075:0,t,.2),oa.pg.gain.setTargetAtTime(i?.025:0,t,.2),oa.o1.frequency.setTargetAtTime(50+e*16,t,.12),oa.o2.frequency.setTargetAtTime(100+e*32,t,.12),oa.putt.frequency.setTargetAtTime(12+e*5,t,.12)}function Bt(i,e,t,n,s="sine",r=1){if(!Yt)return;let o=Yt.currentTime+e,a=Yt.createOscillator(),l=Yt.createGain();a.type=s,a.frequency.setValueAtTime(i,o),r!==1&&a.frequency.exponentialRampToValueAtTime(i*r,o+t),l.gain.setValueAtTime(1e-4,o),l.gain.exponentialRampToValueAtTime(n,o+.008),l.gain.exponentialRampToValueAtTime(1e-4,o+t),a.connect(l),l.connect(Zs),a.start(o),a.stop(o+t+.02)}var wM=[523,587,659,784,880,1047,1175,1319,1568,1760],Yu=i=>{let e=wM[i%10];Bt(e,0,.12,.3,"triangle"),Bt(e*1.5,.07,.35,.28,"triangle"),Bt(e*3,.07,.25,.06)},Sr=()=>Bt(260,0,.12,.16,"sine",2.2),Wi=()=>Bt(150,0,.12,.2,"sine",.6),Js=()=>{Bt(420,0,.09,.3,"triangle",1.5),Bt(840,.06,.16,.2,"triangle")},lo=()=>[523,659,784,1047,784,1047,1319].forEach((i,e)=>{Bt(i,.18+e*.1,e===6?.6:.16,.24,"triangle"),Bt(i/2,.18+e*.1,.16,.12,"square")}),vm=i=>{Yt&&(i?Yt.suspend():Yt.resume())},qu,ao,gf=()=>{if(!qu){qu=Yt.createBuffer(1,Yt.sampleRate,Yt.sampleRate);let e=qu.getChannelData(0);for(let t=0;t<e.length;t++)e[t]=Math.random()*2-1}let i=Yt.createBufferSource();return i.buffer=qu,i.loop=!0,i};function fl(i){if(!Yt||!ao&&i<.01)return;if(!ao){let n=gf(),s=Yt.createBiquadFilter(),r=Yt.createBiquadFilter(),o=Yt.createGain();r.type="highpass",r.frequency.value=260,s.type="lowpass",s.frequency.value=1500,s.Q.value=.2,o.gain.value=0,n.connect(r),r.connect(s),s.connect(o),o.connect(Zs),n.start(),ao={g:o,v:0}}if(Math.abs(i-ao.v)<.02&&(i>0||ao.v===0))return;ao.v=i;let e=ao.g.gain,t=Yt.currentTime;e.cancelScheduledValues(t),e.setTargetAtTime(i*.055,t,.4),i>0&&e.setTargetAtTime(i*.016,t+4,2.5)}function ym(i=1){if(!Yt)return;let e=Yt.currentTime,t=gf(),n=Yt.createBiquadFilter(),s=Yt.createGain();t.playbackRate.value=.5,n.type="lowpass",n.frequency.setValueAtTime(260,e),n.frequency.exponentialRampToValueAtTime(90,e+3),s.gain.setValueAtTime(1e-4,e),[[.18,.75],[.42,.4],[.75,.62],[1.15,.3],[1.5,.42],[2.2,.14],[3.3,1e-4]].forEach(([r,o])=>s.gain.exponentialRampToValueAtTime(Math.max(1e-4,o*i),e+r)),t.connect(n),n.connect(s),s.connect(Zs),t.start(e,Math.random()*.5),t.stop(e+3.4)}function $n(i,e,t,n,s,r=1){if(!Yt)return;let o=Yt.currentTime+i,a=gf(),l=Yt.createBiquadFilter(),u=Yt.createGain();l.type="bandpass",l.Q.value=r,l.frequency.setValueAtTime(n,o),l.frequency.exponentialRampToValueAtTime(s,o+e),u.gain.setValueAtTime(1e-4,o),u.gain.exponentialRampToValueAtTime(t,o+.015),u.gain.exponentialRampToValueAtTime(1e-4,o+e),a.connect(l),l.connect(u),u.connect(Zs),a.start(o,Math.random()*.5),a.stop(o+e+.02)}var $u=()=>{$n(0,.7,.5,1800,500,.7),$n(.08,.5,.25,3500,1200,.8)},xf=()=>{Bt(150,0,.55,.3,"sawtooth",.7),Bt(226,.02,.5,.14,"triangle",.7)},_f=()=>{$n(0,.12,.7,900,300,2),Bt(120,0,.14,.4,"triangle",.5),$n(.14,.08,.4,700,300,2)},vf=()=>{for(let i=0;i<4;i++)$n(.45+i*.32,.12,.35,650,350,2)},yf=()=>{for(let i=0;i<6;i++)$n(i*.07,.07,.35,i%2?2600:1700,i%2?1800:2600,5)},la=()=>{$n(0,.25,.4,400,1500,3),Bt(180,.02,.2,.35,"sine",2.6),Bt(520,.2,.12,.25,"triangle",1.5)},co=()=>{Bt(440,0,.16,.22,"triangle",.8),Bt(330,.15,.3,.22,"triangle",.7)},Mm=i=>{for(let e=0;e<i;e++)Bt(1500+e*379%900,.06+e*.07,.14,.12,"triangle")},Zu=i=>{for(let e=0;e<i;e++)Bt(1100-e*60,e*.11,.12,.2,"triangle");Bt(1320,i*.11+.05,.4,.25,"triangle"),Bt(1980,i*.11+.05,.35,.12)},Ju=()=>{Bt(190,0,.6,.12,"sawtooth",1.7),$n(0,.5,.12,500,900,6)},Ku=()=>[1047,1319,1568,2093,2637,3136].forEach((i,e)=>Bt(i,.35+e*.07,.5,.13)),Qu=()=>{Bt(300,0,1.1,.25,"triangle",4),Bt(303,0,1.1,.15,"sine",4)},Sm=i=>{Bt(i?74:86,0,.13,.42,"sine",.55),$n(0,.06,.1,420,200,1)},bm=()=>{for(let i=0;i<11;i++)Bt(170+i*9,i*.085,.07,.1+i*.018,"triangle",.7)},wm=()=>{$n(0,.18,.5,700,2600,1.5),[784,988,1175,1568,1976,2349].forEach((i,e)=>Bt(i,.04+e*.055,.5,.15,"triangle"))},Mr;function pl(i){if(!(!Yt||!Mr&&i<.02)){if(!Mr){let e=Yt.createOscillator(),t=Yt.createOscillator(),n=Yt.createGain(),s=Yt.createBiquadFilter(),r=Yt.createGain();e.type="sawtooth",e.frequency.value=128,t.frequency.value=7,n.gain.value=9,t.connect(n),n.connect(e.frequency),s.type="lowpass",s.frequency.value=620,r.gain.value=0,e.connect(s),s.connect(r),r.connect(Zs),e.start(),t.start(),Mr={o:e,g:r,v:0}}Math.abs(i-Mr.v)<.015&&(i>0||Mr.v===0)||(Mr.v=i,Mr.g.gain.setTargetAtTime(i*.075,Yt.currentTime,.08),Mr.o.frequency.setTargetAtTime(118+i*52,Yt.currentTime,.1))}}var Em=()=>{Bt(190,0,.5,.16,"sawtooth",1.9),Bt(196,.02,.5,.12,"triangle",1.9)},ca=()=>[620,740,660,800,700,900].forEach((i,e)=>Bt(i,.18+e*.075,.09,.14,"triangle",1.25)),ml=()=>{Bt(120,0,.4,.26,"sawtooth",1.8),Bt(300,.3,.22,.2,"triangle",.6),Bt(180,.46,.25,.22,"triangle",1.7)},Tm=()=>Bt(900,0,.75,.2,"triangle",.3),Mf=()=>Bt(330,0,.22,.24,"triangle",2.1),Am=()=>{$n(0,.07,.6,1600,500,1),Bt(700,0,.09,.3,"triangle",.4)},ju=()=>{Bt(380,0,.35,.2,"sine",1.9),$n(0,.2,.12,900,2200,1)},eh=()=>{vf(),Bt(294,.5,.28,.22,"triangle",1.25),Bt(392,.85,.5,.24,"triangle",.85)},Rm=()=>{$n(0,.9,.35,1500,420,1.6),Bt(250,0,.6,.12,"sawtooth",.6)},Ks=()=>{Bt(210,0,.32,.3,"triangle",2.4),Bt(330,.16,.22,.2,"sine",1.7)},Sf=(i,e)=>{if(i){$n(0,2.5,.2*e,130,240,2.5);for(let t=0;t<12;t++)Bt(50+t*1.2,.15+t*.17,.15,.15*e,"sawtooth",.85)}else $n(0,1.7,.14*e,640,230,1.2),Bt(420,.1,1.2,.025*e,"sine",.6)},Cm=i=>{$n(0,.5+.1*i,.1+.07*i,380+90*i,800+260*i,2.2),Bt(130+26*i,0,.45+.1*i,.07+.035*i,"sawtooth",1.45)},Pm=()=>{$n(0,.1,.45,2600,3800,1.5),$n(.1,1.5,.75,1500,210,.7),Bt(210,.1,.55,.3,"sawtooth",.4),Bt(105,.12,.7,.3,"triangle",.45)},bf=i=>$n(0,.45,.34*i,300,1500,1.1),Im=()=>{$n(0,.07,.7,1500,900,.9),Bt(520,.05,.12,.2,"triangle",1.6)},Lm=()=>{Bt(150,0,.7,.13,"sawtooth",1.9),Bt(230,.55,.3,.16,"triangle",1.5)},wf=()=>{Bt(880,0,.12,.2,"triangle",1.3),Bt(1320,.11,.4,.22,"triangle")};var{min:EM,max:Xi,abs:Ps,sin:gn,cos:Ef,exp:Af,floor:Dm,atan2:TM,PI:gi}=Math,Is=(i,e,t)=>i<e?e:i>t?t:i,ha=(i,e,t)=>i+(e-i)*t,Tf=(i,e)=>1-Af(-i*e),br=i=>(i=Is(i,0,1),i*i*(3-2*i)),uo=(i=0,e=0,t=0)=>new se(i,e,t);function Nm({scene:i,M:e,blob:t,G:n,act:s,X:r,Z:o,seen:a,camera:l,next:u,onward:d,met:g}){let f=new gt;i.add(f);let x=nt({lump:.55,freq:.45,round:!0}),_=nt({lump:.4,freq:.6,round:!0}),y=(Oe,_e,we)=>{let Ke=new ut(Oe,_e);return Ke.frustumCulled=!1,we.add(Ke),Ke},h=new Hn(1,1);h.rotateX(-gi/2);let c=Oe=>{let _e=y(h,Nn(t,Oe),f);return _e.renderOrder=-3,_e.position.y=.07,_e},v=1.3,w=4.5,S=new gt;S.rotation.order="YXZ",S.scale.setScalar(v),f.add(S),y(Ut(e.beeBody),x,S);let M=Ut(e.beeWing),b=[0,1].map(Oe=>{let _e=y(M,_,S);return _e.position.set(Oe?-.42:.42,.74,0),_e}),m=c(.95),E=uo(),T=uo(),P=uo(),U=uo(),z=uo(),L=null;function I(Oe,_e){let we=n.mode==="title",Ke=we?Kr[0]:u(Kr,30);if(S.visible=m.visible=!!Ke&&(we||Ps(Ke.at-n.run)<a()),!S.visible)return L=null,0;(!L||L.b!==Ke)&&(L={b:Ke,lock:null,how:null,t:0,said:!1},E.set(r(Ke.at)+Ke.side*7,5,o(Ke.at+1))),P.copy(E);let At=Ke.side,_t=Ke.at-n.run,W=(_t-w)/Xi(n.speed,4),Xt=3.5,pt=gi,Ot=0,Ce=0;if(we)U.set(.64+.03*gn(_e*.7),.36+.05*gn(_e*1.9),.5).unproject(l).sub(l.position).normalize().multiplyScalar(17).add(l.position),U.distanceTo(E)>8&&E.copy(U),Xt=7,pt=TM(E.x-l.position.x,E.z-l.position.z)+.35*gn(_e*.8),Ot=.14*gn(_e*2.6);else if(L.how){let te=L.t+=Oe;if(L.how==="fed"&&te<2.6){let re=te-L.wait,Ee=Xi(n.run+9,Ke.at-14);U.set(r(Ee)+At*3.2+(re>0?1.7*gn(re*5.2):0),4.4+(re>0?1.4*(1-Ef(re*5.2)):0),o(Ee)),Xt=re>0?9:6,Ot=re>0?.4*gn(re*11):0}else if(L.how==="hit"&&te<1.9){let re=br(te/.7),Ee=n.run+w+.2+8.3*re;U.set(r(Ee)+ha(L.lock,n.o*.4+3.4*gn(te*4.4),re),2+2.8*br(te/.45)+.6*re*gn(te*8),o(Ee+1.5*re*Ef(te*4.4))),Xt=60,Ot=.55*gn(te*4.4+1.5)}else if(L.how==="miss"&&te<.8){let re=L.lock-n.o;U.set(r(Ke.at)+L.lock+(re<0?-1:1)*Xi(0,2.75-Ps(re)),1.15,o(Ke.at)),Xt=14,pt=gi+te*9,Ot=.4*gn(te*20)}else U.set(r(Xi(Ke.at,n.run+16))+At*26,15,o(Xi(Ke.at,n.run+16))),Xt=1.7,pt=At>0?-gi/2:gi/2}else if(n.riding||!d()||g.has(Ke)){L.lock=null,L.said=!1;let te=br((26-_t)/14);U.set(r(Ke.at)+At*ha(6.6,4.6,te)+.6*gn(_e*3),5+.5*te+.4*gn(_e*2.3),o(Ke.at+1)),Ot=.3*te*gn(_e*7)}else if(W>2.5)U.set(r(Ke.at)+At*(6.4+.9*gn(_e*.9)),5+.45*gn(_e*2),o(Ke.at+1));else if(W>.95){L.said||(L.said=!0,Em());let te=br((2.5-W)/.9);U.set(r(Ke.at)+ha(At*6.4,n.o*.7+At*1.6,te),5.2+1.7*te+.25*gn(_e*9),o(Ke.at+1)),Xt=5,Ot=.28*te*gn(_e*13),Ce=-.25*te}else{L.lock===null&&(L.lock=Is(n.o+n.vo*.12,-6.5,6.5),z.copy(E),z.z-=o(Ke.at));let te=Is((.95-W)/.95,0,1),re=te*te*(2.2-1.2*te);if(U.set(ha(z.x,r(Ke.at)+L.lock,br(te*1.15)),ha(z.y,2,re),o(Ke.at)+ha(z.z,0,te)),Xt=60,Ce=-.75*gn(EM(1,te*1.2)*gi),_t<w+.1){let Ee=Ps(n.o-L.lock)<2.3?"hit":"miss";g.add(Ke),L.how=Ee,L.t=0,Ee==="hit"?(s.spill(),s.hop(3),n.shock=.9,s.slow(8,.4),s.count("bee")):(s.puffs(U.set(r(Ke.at)+L.lock,.3,o(Ke.at)),7),Wi(),s.count("beemiss")),U.copy(E)}}E.lerp(U,Tf(Xt,Oe));let Ht=Is((E.x-P.x)/Xi(Oe,.001)*.05,-.6,.6);S.position.copy(E);let st=(pt-S.rotation.y)%(2*gi);st>gi&&(st-=2*gi),st<-gi&&(st+=2*gi);let et=Tf(8,Oe);S.rotation.y+=st*et,S.rotation.z+=(Ot+Ht-S.rotation.z)*et,S.rotation.x+=(Ce-S.rotation.x)*et;let D=.3+.62*gn(_e*47);b[0].rotation.z=D,b[1].rotation.z=gi-D;let A=E.y/Ln[1],Z=Is(4.4-E.y*.3,1.6,3.8);return m.position.x=E.x-Ln[0]*A*.5,m.position.z=E.z-Ln[2]*A*.5,m.scale.set(Z,1,Z),we?0:Is(1.15-Ps(_t)/34,0,1)*(L.lock!==null&&!L.how?1.4:1)}let N=8,q=1.16,F=1.12,X=new gt;f.add(X);let G=["#f58cc2","#a67be2","#5ea9ee"].map(Oe=>Ut(as(e.grubSeg,"grub",Oe))),k=y(Ut(as(e.grubHead,"grub","#f58cc2")),_,X),ae=(Oe,_e,we)=>{let Ke=new Bi(Oe,_e,we);return Ke.frustumCulled=!1,X.add(Ke),Ke};k.rotation.order="YXZ";let ce=G.map(Oe=>ae(Oe,_,3)),be=ae(h,Nn(t,.8),N+1),j=Array.from({length:N+1},(Oe,_e)=>({row:_e?ce[_e%3]:null,at:Dm((_e-1)/3),sq:0,v:0,x:0,y:0})),ve=new ln,Te=new Un,Le=uo(),K=uo(0,1,0);be.renderOrder=-3,ce.forEach((Oe,_e)=>{Oe.count=j.filter(we=>we.row===Oe).length});let p=null,me=.7;function de(Oe,_e){let we=n.mode==="title",Ke=we?null:u(Qr,24);if(X.visible=!!Ke&&Ps(Ke.at-n.run)<a(),!X.visible){p=null;return}if(!p||p.g!==Ke){p={g:Ke,o:-8.5,over:null,t:0,shy:0,f:n.f};for(let Z of j)Z.sq=Z.v=0}let At=Ke.dir,_t=(n.run-Ke.at)*n.f,W=-_t/Xi(n.speed,4);p.f!==n.f&&!(n.turn>0)&&(p.f=n.f,Ps(_t)>5&&(p.over=null,p.t=0));let Xt=Qr.indexOf(Ke),pt=0;n.f<0?pt=_t>8||p.o>me+.4?1.6:0:_t<-9?pt=Is((me-p.o)/Xi(W-.7,.15),0,2.4):_t>8&&(pt=1.6),p.o+=pt*Oe,p.over===null&&_t>-4.6&&(p.over=!n.riding&&At*n.o<p.o+2&&At*n.o>p.o-11,p.over||s.count("dodge")),p.over&&p.t===0?_t<-2.2?(n.y=Xi(n.y,.75*br((_t+4.6)/2.4)),n.vy=0,n.nose=.42):(p.t=.001,n.y=Xi(n.y,.75),n.vy=6.6,n.nose=0,s.party(1.1),Ks(),ca(),s.count("bounce")):p.t>0&&(p.t+=Oe);let Ot=p.over===!1&&_t>-8&&_t<5?Xi(0,p.o+2.1-At*n.o):0;p.shy+=(Ot-p.shy)*Tf(14,Oe);let Ce=_e*5.2,Ht=Is(pt,0,1),st=p.t>0?Af(-p.t*1.6):0,et=o(Ke.at),D=r(Ke.at);j.forEach((Z,te)=>{let re=p.o-p.shy*Af(-te*.5)-(te?1.36+(te-1)*q:0)-.1*gn(Ce-te*.8)*Ht,Ee=D+At*re,Ge=p.over&&_t>-3.4&&_t<2.8&&Ps(At*re-n.o)<1.7?.42*br((_t+3.4)/1.6):0;Z.v+=((Ge-Z.sq)*260-Z.v*11)*Oe,Z.sq+=Z.v*Oe;let oe=Is(Z.sq,-.25,.5),Q=et+.45*gn(te*.75+.6)*(te?1:0),ze=.16*Xi(0,gn(Ce-te*.8))*Ht+st*.3*Ps(gn(p.t*13-te*.7));Z.x=Ee,Z.y=ze,Le.set(F*(1+oe*.55),F*(1-oe),F*(1+oe*.55)),Z.row?Z.row.setMatrixAt(Z.at,ve.compose(T.set(Ee,ze,Q),Te.setFromAxisAngle(K,-At*gi/2),Le)):(k.position.set(Ee,ze,Q),k.scale.copy(Le)),be.setMatrixAt(te,ve.compose(T.set(Ee-.35,.07,Q-.2),Te.identity(),Le.set(te?2.5:2.9,1,te?2.4:2.8)))});for(let Z of[...ce,be])Z.instanceMatrix.needsUpdate=!0;let A=br((_t+24)/12)*(_t<6?1:0);k.rotation.y=-At*gi/2*(1-A)+-At*gi*.92*A,k.rotation.x=.1*gn(_e*2.3)*Ht,k.rotation.z=st*.25*gn(p.t*12),!(!n.riding||_t<-3||_t>3||p.t)&&(p.t=.001,ca())}let Ie=58,Ye=["#f58cc2","#5ea9ee","#ffb04a"].map(Oe=>Ut(as(e.flutter,"flutter",Oe))),Xe=Ut(e.flutterBody),kt=[0,1,2].map(Oe=>{let _e=new gt,we=[0,1].map(()=>y(Ye[Oe%3],_,_e));return y(Xe,_,_e),_e.rotation.order="YXZ",f.add(_e),we[0].position.x=.05,we[1].position.x=-.05,{g:_e,w:we,shade:c(.6)}}),Et=(Oe,_e)=>{let we=gn(Oe*91.7+_e*47.3)*9301.7;return we-Dm(we)};function en(Oe,_e){let we=n.mode==="title"||n.back?130:8,Ke=Math.ceil((n.s-we)/Ie),At=xt.uWet.value>0;kt.forEach((_t,W)=>{let Xt=Ke+((W-Ke)%3+3)%3,pt=(Xt%11+11)%11,Ot=Xt*Ie;if(_t.g.visible=_t.shade.visible=!At&&Ps(Ot-n.s)<a(),!_t.g.visible)return;let Ce=_e*.7+pt*2,Ht=Xt%2?1:-1,st=Wt(Ot)+Ht*(8.6+1.2*Et(pt,1))+1.7*gn(Ce),et=3.4+1.6*Et(pt,2)+.7*gn(Ce*2.1)+.12*gn(_e*15+W),D=-Ot+1.7*Ef(Ce*.8),A=.95*Ps(gn(_e*8.5+W*1.3))+.12;_t.g.position.set(st,et,D),_t.g.rotation.set(.5,Ce*.6+pt,.2*gn(Ce)),_t.g.scale.setScalar(1.15),_t.w[0].rotation.z=A,_t.w[1].rotation.z=gi-A,_t.shade.position.set(st-Ln[0]*et*.6,.07,D-Ln[2]*et*.6),_t.shade.scale.set(1.5,1,1.5)})}return{root:f,step(Oe,_e){let we=I(Oe,_e);de(Oe,_e),en(Oe,_e),pl(we)},fresh(){L=p=null,pl(0)},hungry(Oe){let _e=L&&!L.how&&!g.has(L.b)&&S.visible?L.b:null,we=_e?(_e.at-n.run-w)/Xi(n.speed,4):9;return we<Oe&&we>.12?_e:null},feed(Oe){L.how="fed",L.t=0,L.wait=Oe},mouth(Oe){return Oe.set(E.x,E.y-.5,E.z)},shift(Oe){E.z+=Oe},drift(Oe){return Qr.forEach((_e,we)=>{let Ke=_e.at-n.run;Ke<34&&Ke>-5&&(Oe=n.plan.grub===we?Is(Oe,-1,0)*_e.dir:_e.dir*5.6)}),Kr.forEach(_e=>{let we=_e.at-n.run;we<24&&we>-3&&(Oe=0)}),Oe},showAll(Oe){for(let _e of f.children)_e.visible=Oe},test:{get fly(){return L},get walk(){return p},bee:S,parts:j,p:E}}}var{min:ho,max:bi,abs:Pi,sin:dn,cos:Ls,exp:Cf,floor:Rf,atan2:Um,PI:wr,random:Zn,hypot:Fm}=Math,th=$t*2+$s,Ds=(i,e,t)=>i<e?e:i>t?t:i,Er=(i,e,t)=>i+(e-i)*t,cs=(i,e)=>1-Cf(-i*e),us=i=>(i=Ds(i,0,1),i*i*(3-2*i)),Tr=(i=0,e=0,t=0)=>new se(i,e,t),Pf=2.1;function Om({scene:i,M:e,blob:t,sheet:n,geo:s,G:r,act:o,X:a,Z:l,seen:u,camera:d,next:g,onward:f,met:x}){let _=new gt;i.add(_);let y=nt({lump:.42,freq:.55,round:!0}),h=nt({lump:.5,freq:.13,round:!0}),c=(H,ge,ie)=>{let Ae=new ut(typeof H=="string"?Ut(e[H]):H,ge);return Ae.frustumCulled=!1,ie.add(Ae),Ae},v=new Hn(1,1);v.rotateX(-wr/2);let w=(H,ge,ie,Ae=_)=>{let Qe=new Bi(H,ge,ie);return Qe.frustumCulled=!1,Ae.add(Qe),Qe},S=H=>{let ge=il[H],ie=12,Ae=new Hn(ge*2,ge*2,ie,ie),Qe=Object.keys(il).indexOf(H),Re=Ae.attributes.uv;Ae.rotateX(-wr/2);for(let Rt=0;Rt<Re.count;Rt++)Re.setXY(Rt,(Qe%4+Re.getX(Rt))/4,(3-Rf(Qe/4)+Re.getY(Rt))/4);let ot=c(Ae,Nn(n,.6),_);return ot.position.y=.06,ot.renderOrder=-4,ot},M=new ln,b=new Un,m=new Ei,E=Tr(),T=Tr(),P=Tr(),U=()=>r.mode==="collect"||r.mode==="both",z=(H,ge)=>{let ie=dn(H*91.7+ge*47.3)*9301.7;return ie-Rf(ie)},L=(H,ge,ie,Ae,Qe,Re,ot=0,Rt=0,It=0)=>H.setMatrixAt(ge,M.compose(T.set(ie,Ae,Qe),b.setFromEuler(m.set(ot,Rt,It)),E.set(Re,Re,Re))),I=44,N=["#46a04a","#7dc84c"].map(H=>w(Ut(as(e.jungleLeaf,"jungle",H)),y,I/2)),q=Array.from({length:I},()=>({t:9,life:1}));function F(H,ge,ie,Ae,Qe,Re,ot=0){for(let Rt of q){if(!H)break;if(Rt.t<Rt.life)continue;H--;let It=Zn()*6.283;Object.assign(Rt,{t:0,life:1.1+Zn()*.8,x:ge+(Zn()-.5)*Qe,y:ie+(Zn()-.5)*Qe*.6,z:Ae+(Zn()-.5)*2,vx:Ls(It)*Re,vy:Re*(.3+Zn()*.7),vz:dn(It)*Re+ot,r:Zn()*6,w:(Zn()-.5)*12,k:.32+Zn()*.3,fall:ot?1.5:7})}}function X(H){let ge=[0,0];q.forEach((ie,Ae)=>{if(ie.t+=H,ie.t>=ie.life)return;ie.vy-=ie.fall*H,ie.vx*=Cf(-.8*H),ie.x+=ie.vx*H,ie.y=bi(.1,ie.y+ie.vy*H),ie.z+=ie.vz*H,ie.r+=ie.w*H;let Qe=Ae%2;L(N[Qe],ge[Qe]++,ie.x,ie.y,ie.z,ie.k*ho(1,ie.t*8,(ie.life-ie.t)*4),ie.r,ie.r*.7,ie.r*.4)}),N.forEach((ie,Ae)=>{ie.count=ge[Ae],ie.visible=ge[Ae]>0,ie.instanceMatrix.needsUpdate=!0})}let G={p:0,swell:0,wind:0},k=null;function ae(H){let ge=G.p%1;G.p+=H/6.8;let ie=G.p%1,Ae=ie<.42?us(ie/.42):1-us((ie-.5)/.42),Qe=th-r.run,Re=r.mode==="title"?.35:us((170-Qe)/95),ot=r.mode==="title"?.35:.35+.65*us((190-Qe)/150);!(k&&k.big>0)&&Ce.wake<.2&&(ie<ge&&Sf(!0,ot),ge<.5&&ie>=.5&&Sf(!1,ot));let Rt=k?k.big:0;G.swell+=(Rt-G.swell)*cs(Rt>G.swell?3:9,H),G.wind+=((k?k.wind:0)-G.wind)*cs(k&&k.wind>0?14:3,H),xt.uHeave.value.set((.75+1.75*Ae)*(1-.8*Re)+1.5*G.swell,0,.0028,G.wind*(1+.13*dn(xt.uTime.value*11)))}let ce=1.12,be=-1.7,j=(H,ge)=>{let ie=new gt,Ae=new gt;_.add(ie),ie.scale.setScalar(H),ie.add(Ae),c(Ut(ge?ge(e.walker):e.walker),y,Ae);let Qe=new gt;Qe.position.set(0,2.9,.93),Ae.add(Qe);let Re=c("walkerEyes",y,Qe),ot=c("walkerLids",y,Qe),Rt=[-.5,.5].map(V=>{let le=c("walkerLeg",y,ie);return le.position.x=V,le}),It=[-1,1].map(V=>{let le=c(Ut(ge?ge(e.walkerArm):e.walkerArm),y,Ae);return le.position.set(V*.82,2.95,.15),le.rotation.y=V<0?wr:0,le});return{g:ie,body:Ae,eyes:Re,lids:ot,legs:Rt,arms:It,size:H,shade:S("walker"),up:0,vu:0,eye:0,raise:[0,0]}},ve=H=>{let ge=H.col.slice();for(let ie=0;ie<ge.length;ie+=4){let[Ae,Qe,Re]=[ge[ie],ge[ie+1],ge[ie+2]];if(Qe>Ae*1.15&&Qe>110){let ot=Ds((Ae-40)/75,0,1);ge[ie]=Er(214,255,ot),ge[ie+1]=Er(96,146,ot),ge[ie+2]=Er(190,214,ot)}}return{...H,col:ge}},Te=j(ce,null),Le=j(.52,ve),K=null,p=new gt,me=nt({lump:.5,freq:.62,glow:.1});_.add(p),[[0,.52,0],[-.52,.12,.16],[.52,.12,.1]].forEach(([H,ge,ie],Ae)=>{let Qe=c(s.coin,me,p);Qe.position.set(H,ge,ie),Qe.rotation.z=[0,.35,-.35][Ae]});let de=0;function Ie(H,ge,ie,Ae,Qe,Re,ot,Rt,It,V,le){H.vu+=(((Rt?1:0)-H.up)*150-H.vu*11)*It,H.up+=H.vu*It,H.eye+=((Rt?1:0)-H.eye)*cs(11,It);let ue=Ds(H.vu*.035,-.12,.12),xe=dn(V*.9+H.size*9)>.988;H.g.position.set(ge,Ae,ie),H.g.rotation.y=Qe,H.body.position.y=H.up+.1*Pi(dn(ot))*Re,H.body.rotation.z=.09*dn(ot)*Re+.02*dn(V*1.1),H.body.scale.set(1-ue*.5,1+ue,1-ue*.5),H.eyes.visible=H.eye>.15&&!xe,H.eyes.scale.set(1,bi(.12,H.eye),1),H.lids.visible=!H.eyes.visible,H.legs.forEach((He,$e)=>{let dt=ot+$e*wr;He.position.y=H.up+bi(0,Ls(dt))*.22*Re,He.rotation.x=dn(dt)*.55*Re,He.visible=H.up>.05}),H.arms.forEach((He,$e)=>{let dt=le&&le[0]===($e?1:-1)?le[1]:0;H.raise[$e]+=(dt-H.raise[$e])*cs(12,It),He.rotation.z=-1.25+.25*dn(ot+$e*wr)*Re+H.raise[$e]}),H.shade.position.set(ge,.06,ie),H.shade.scale.setScalar(H.size*(1-ho(.5,Ae*.08)))}function Ye(H,ge){let ie=r.mode==="title"?null:g(eo,26),Ae=!!ie&&Pi(ie.at-r.run)<u();for(let Dt of[Te,Le])Dt.g.visible=Dt.shade.visible=Ae;if(!Ae){K=null,de=0,p.visible=!1;return}if(!K||K.g!==ie){K={g:ie,o:-11,y:0,vy:0,how:null,five:!1,said:!1,stride:0,f:r.f,calm:0,aside:0};for(let Dt of[Te,Le])Dt.up=Dt.vu=Dt.eye=0}let Qe=ie.dir,Re=(r.run-ie.at)*r.f,ot=-Re/bi(r.speed,4),Rt=Re>-54||K.said;Rt&&!K.said&&(K.said=!0,Lm()),K.f!==r.f&&!(r.turn>0)&&(K.f=r.f,Pi(Re)>7&&(K.how=null,K.five=!1));let It=0;K.how==="bump"?It=Ds((K.aside-K.o)*9,-15,15):Te.up>.8&&(It=r.f<0||Re>6?K.o<12.5?2.4:0:Re<-6.5?Ds((be-K.o)/bi(ot-.6,.15),0,3.6):0),K.o+=It*H,K.stride+=(2+ho(9,Pi(It))*2.2)*H*(Pi(It)>.05?1:0);let V=Qe*r.o,le=V>K.o+2.3||V<K.o-5.6,ue=f()&&!r.riding&&(!x.has(ie)||K.five);K.calm=bi(0,(K.calm||0)-H),!K.how&&Re>-5&&(K.how="pass",le&&ue&&!K.five&&o.count("dodge")),!U()&&K.how==="pass"&&le&&ue&&!K.five&&Re<-1&&(K.five=!0,x.add(ie)),Rt&&[[0,0,r.riding?2.7:2.15],[-3.5,1.1,r.riding?2.3:1.7]].forEach(([Dt,R,O])=>{let ne=V-(K.o+Dt),Y=-3.6-R*r.f-(r.riding?.6:0),J=ne<0?-1:1;if(!(Pi(ne)>=O||K.y>2||Re<Y||Re>2.4)){if(Re>-1.6){r.o+=Qe*J*(O-Pi(ne))*cs(16,H),r.vo*Qe*J<0&&(r.vo=0);return}K.calm>0||(K.calm=.7,K.how="bump",K.five=!1,K.aside=r.f<0?bi(K.o,V+8):ho(K.o-2,V-4.6),K.vy=7.5,Te.vu-=7,Le.vu-=7,o.bump(),F(16,a(ie.at)+Qe*K.o,4.6,l(ie.at)+1.5*r.f,4,4),x.has(ie)||o.spill(),x.add(ie),ca(),o.count("bump"))}}),(K.vy||K.y>0)&&(K.vy-=25*H,K.y+=K.vy*H,K.y<=0&&(K.y=K.vy=0,Te.vu-=5,Le.vu-=5,Wi())),K.five&&!K.done&&Re>-.8&&(K.done=!0,o.hand(P),F(9,P.x,P.y,P.z,.8,3.4),Im(),o.treat(p.position,3),o.party(1.1),o.count("five"),Te.vu+=6,Le.vu+=7);let xe=Ds(Pi(It),0,1),He=us((Re+26)/16)*(Re<5?1:0),$e=Qe*Er(.95,.12,He)*(xe||He?1:.3),dt=Rt&&Te.up>.6&&Re<1.6&&!r.riding&&f()&&K.how!=="bump",vt=dt?[Qe,K.five&&Re>-3.4?.36:1.15+.12*dn(ge*8)]:Re>0&&Re<14?[Qe,1.7+.35*dn(ge*9)]:null,he=a(ie.at)+Qe*K.o,Se=l(ie.at);Ie(Te,he,Se,K.y,$e,xe,K.stride,Rt,H,ge,vt);let Mt=dt&&!K.done&&(K.five||!x.has(ie));if(de+=((Mt?1:0)-de)*cs(Mt?9:30,H),p.visible=de>.03,p.visible){let Dt=Te.arms[Qe>0?1:0];Dt.updateWorldMatrix(!0,!1),Dt.localToWorld(p.position.set(2,1.25,0)),p.position.y+=.35,p.position.z+=.65,p.rotation.set(0,.5*dn(ge*2.2),.05*dn(ge*3)),p.scale.setScalar(1.5*de)}let at=K.o-3.5,Lt=K.o>-10.9?xe:0;Ie(Le,a(ie.at)+Qe*at,Se+1.1,K.y*.8+.22*Pi(dn(K.stride*1.9))*Lt,$e,Lt,K.stride*1.9,Rt&&Re>-48,H,ge+1,Re>-20&&Re<14?[Qe,1.6+.4*dn(ge*11)]:null)}let Xe=[Tr(),Tr(),Tr(),Tr()],kt=new gt;_.add(kt),c("crocTail",nt({lump:.5,freq:.3,round:!0,neck:Xe}),kt);let Et=9,en=w(v,Nn(t,.62),Et);en.renderOrder=-3;let Oe=17.5,_e=null,we=Tr();function Ke(H,ge){let ie=r.mode==="title"?null:g(to,26),Ae=!!ie&&Pi(ie.at-r.run)<u();if(kt.visible=en.visible=Ae,!Ae){_e=null;return}(!_e||_e.q!==ie)&&(_e={q:ie,how:null,phi:1.1,h:1.2,jump:!1,n:0});let Qe=ie.side,Re=(r.run-ie.at)*r.f,ot=-Re/bi(r.speed,4),Rt=f()&&!_e.how&&!x.has(ie),It=.55,V=17.8;_e.jump&&Rt&&o.hang(ot);let le=(_e.how?-1:1)*(1.1+.1*dn(ge*1.3)),ue=1.1+.45*dn(ge*1.9),xe=4,He=3.2,$e=Qe*r.o>-1.7;if(Rt&&ot<3.6&&ot>It){let Se=(3.6-ot)*2.75;le=1-.42*(.5-.5*Ls(Se)),ue=5+.5*dn(Se),He=6.4,xe=7;let Mt=Rf(Se/wr);Mt>_e.n&&(_e.n=Mt,Mt%2&&bf(.5))}else if((Rt||_e.how)&&ot<=It&&ot>-It){_e.sung||(_e.sung=!0,bf(1));let Se=(It-ot)/(2*It);le=Er(1,-1,us(Se)),ue=Er(4.4,r.riding?.9:U()&&($e||_e.jump)?2.75:1.35,us(Se*2.6)),He=4.6,xe=40}Rt&&r.riding&&ot<.36&&(_e.leap||(_e.leap=!0,o.hop(6.6))),Rt&&ot<.03&&(x.add(ie),r.riding?_e.how="over":_e.jump?(_e.how="over",o.mateHead(P),o.treat(P.setY(P.y-1),3),o.party(1.2),o.count("over")):$e?(_e.how="swish",r.whirl=1.5,o.spill(),o.hop(4.6),o.slow(5,1),r.shock=1.3,Ks(),Qu(),o.count("swish")):(_e.how="miss",o.count("missed")));let dt=cs(xe,H);_e.phi+=(le-_e.phi)*dt,_e.h+=(ue-_e.h)*dt,_e.arch=(_e.arch??He)+(He-(_e.arch??He))*cs(xe,H);let vt=_e.phi,he=.1*dn(ge*2.1);kt.position.set(a(ie.at)+Qe*Oe,0,l(ie.at)),kt.rotation.y=Qe*wr/2,Xe[0].set(0,-.2,0),Xe[1].set(Qe*dn(vt*.35)*V*.3,_e.arch,-Ls(vt*.35)*V*.3),Xe[2].set(Qe*dn(vt*.75+he)*V*.72,_e.arch*.75+_e.h*.4,-Ls(vt*.75+he)*V*.72),Xe[3].set(Qe*dn(vt)*V,_e.h,-Ls(vt)*V);for(let Se=0;Se<Et;Se++){let Mt=(Se+.5)/Et,at=1-Mt;we.set(0,0,0).addScaledVector(Xe[0],at*at*at).addScaledVector(Xe[1],3*at*at*Mt).addScaledVector(Xe[2],3*at*Mt*Mt).addScaledVector(Xe[3],Mt*Mt*Mt);let Lt=kt.position.x+Qe*we.z,Dt=kt.position.z-Qe*we.x,R=we.y/Ln[1],O=Er(4.2,2,Mt)*(1+we.y*.05);en.setMatrixAt(Se,M.compose(T.set(Lt-Ln[0]*R*.6,.075,Dt-Ln[2]*R*.6),b.identity(),E.set(O,1,O)))}en.instanceMatrix.needsUpdate=!0}let At=new gt;_.add(At);let _t=[[-1.1,.9,1],[1.2,.5,.85],[.1,-.6,1.1],[.2,1.9,.7]].map(([H,ge,ie])=>{let Ae=c("curl",nt({lump:.4,freq:.6,round:!0,glow:.16}),At);return Ae.position.set(H,ge,0),Ae.scale.setScalar(ie),Ae}),W=c(v,Nn(t,.7),_);W.renderOrder=-3,W.position.y=.07;let Xt=c(s.hatBush,y,_),pt={t:9};function Ot(H,ge){let ie=r.mode==="title"?null:g(ul,24);if(Xt.visible=pt.t<2,Xt.visible){let V=pt.t+=H,le=ho(1,V/1.7);Xt.position.set(pt.x+pt.s*4.5*le,pt.y+5.5*V-2.2*V*V,pt.z+(4+9*V)*V),Xt.rotation.set(V*5,V*7,V*3),Xt.scale.setScalar(ho(1,(2-V)*4))}if(!ie||Pi(ie.at-r.run)>110){k=null,At.visible=W.visible=!1;return}(!k||k.q!==ie)&&(k={q:ie,n:0,big:0,wind:0,how:null,held:!1,lock:null,t:0});let Ae=k,Qe=(ie.at-r.run)/bi(r.speed,4);if(f()&&!Ae.how&&!x.has(ie)){for(let[V,le,ue]of[[1,5,.35],[2,3.9,.65],[3,2.8,1]])Qe<le&&Ae.n<V&&(Ae.n=V,Ae.big=ue,Ae.wind=-.35*V,Cm(V));Qe<1.55&&Ae.n===3&&(Ae.n=4,Ae.big=0,Ae.wind=1.5,Ae.t=0,r.quake=1,Pm(),oe.wake=3,Ae.lock=Ds(r.o+r.vo*.15,-6,6)),Ae.n<4&&Ae.n>1&&Zn()<H*9*Ae.n&&F(1,a(r.run+8)+(Zn()-.5)*22,2+Zn()*4,l(r.run+4+Zn()*16),1,.6,-13),Ae.n===4&&Qe<.02&&(Ae.how=r.riding?"pass":Pi(r.o-Ae.lock)>2.7?"miss":Ae.held?"held":"blown",x.add(ie),Ae.how==="held"?(o.mateHead(P),o.treat(P.setY(P.y+.8),3),o.party(1.2),ca(),o.count("held")):Ae.how==="blown"?(o.mateHead(P),r.shock=1.4,o.slow(5,.9),F(8,P.x,P.y,P.z,2,3),co(),r.hat?(Xt.geometry=s[r.hat],Object.assign(pt,{t:0,x:P.x,y:P.y,z:P.z,s:r.o>0?-1:1}),r.hat=null,r.lost=!0,o.count("hat")):o.count("blown")):o.count("miss"))}else!Ae.how&&Ae.n<4&&(Ae.n=0,Ae.big=Ae.wind=0);if(Ae.n===4&&(Ae.t+=H,Ae.wind=1.5*Cf(-bi(0,Ae.t-.9)*2.4),Ae.t<1.5)){for(let V=0;V<2;V++)if(Zn()<.55){let le=34+Zn()*14;F(1,a(r.run+le)+(Zn()-.5)*26,1+Zn()*5,l(r.run+le),1,1.2,30+Zn()*10)}}let ot=Ae.n===4?Ae.how?Ae.t0=(Ae.t0??0)-H*34:Qe*(bi(r.speed,4)+24):99;if(At.visible=W.visible=Ae.n===4&&ot>-22&&ot<60&&Ae.lock!==null,!At.visible)return;let Rt=r.run+ot,It=ho(1,Ae.t*5);At.position.set(a(Rt)+Ae.lock,1.75+.15*dn(ge*17),l(Rt)),At.scale.setScalar(1.25*It),_t.forEach((V,le)=>{V.rotation.z=-ge*(9+le*2)+le}),W.position.x=At.position.x,W.position.z=At.position.z,W.scale.set(5*It,1,3.4*It),Zn()<H*26&&F(1,At.position.x,1.6,At.position.z,3,2,20)}let Ce={wake:0,look:[0,0],lids:[.42,.42]},Ht=new gt;_.add(Ht);let st=c("crocFace",h,Ht),et=c("crocFaceFar",h,Ht),D=S("crocFace"),A=.46,Z=nt({lump:.18,freq:.3,round:!0,glow:.06}),te=[-5.1,5.1].map(H=>{let ge=new gt;ge.position.set(H,6.7,-4.6),Ht.add(ge);let ie=c("crocEye",Z,ge),Ae=c("crocLid",h,ge);return ie.rotation.order="YXZ",{g:ge,ball:ie,lid:Ae,open:0,v:0}}),re=w(Ut(e.zed),nt({lump:.4,freq:.6,round:!0,glow:.22}),3);function Ee(H,ge){let ie=th-r.run,Ae=r.mode!=="title"&&ie<u();if(Ht.visible=D.visible=re.visible=Ae,!Ae){Ce.wake=0;return}let Qe=a(th),Re=l(th)-cf,ot=r.chestT||0,Rt=r.stage;st.visible=ie<90,et.visible=!st.visible,Ht.position.set(Qe,0,Re),D.position.set(Qe,.06,Re),Ht.scale.set(1,1+.018*dn(G.p*2*wr-.6),1);let It=0,V=0;if(Rt==="go")It=ie<46&&ie>27?.34:0;else if(Rt==="chest")It=ot>2&&ot%4>2.9?.3:0;else if(Rt==="open")It=ot<.8?0:1,ot>2.05&&ot<2.4&&(It=0),ot>.8&&ot<.8+H*1.5&&Ju(),ot>2.05&&ot<2.05+H*1.5&&wf();else if(Rt==="end"){let ue=(ot+.6)%5;It=ue>4.4&&ue<4.7?0:.85,ue>4.4&&ue-H<=4.4&&wf()}else Rt==="leap"&&(It=ot<2.7?1:0,V=ot<2.6?1:0);let le=Rt==="open"?ot>.7:Rt==="end"||Rt==="leap"&&ot<2.7;Ce.wake+=((le?1:0)-Ce.wake)*cs(5,H),Rt==="open"&&ot>.6&&!Ce.told&&(Ce.told=!0,oe.wake=6),Rt==="go"&&(Ce.told=!1),P.set(a(r.run)+r.o,1.6,l(r.run)),te.forEach((ue,xe)=>{let He=xe?It:V;ue.v+=((He-ue.open)*190-ue.v*22)*H,ue.open+=ue.v*H,ue.lid.rotation.x=Er(A,-.72,Ds(ue.open,0,1.1));let $e=P.x-(Qe+ue.g.position.x),dt=P.y-6.7,vt=P.z-(Re-4.6),he=Ds(Um($e,vt),-.45,.45),Se=Ds(-Um(dt,Fm($e,vt)),-.2,.26),Mt=cs(6,H);ue.ball.rotation.y+=(he-ue.ball.rotation.y)*Mt,ue.ball.rotation.x+=(Se-ue.ball.rotation.x)*Mt});for(let ue=0;ue<3;ue++){let xe=(ge/5.4+ue/3)%1,He=us(xe*5)*us((1-xe)*4)*(1-Ce.wake)*(.8+1.7*xe);L(re,ue,Qe+8.6+3.2*xe+.7*dn(xe*9+ue),9.4+9*xe,Re-3+2*xe,He,0,.25*dn(ge+ue),.22*dn(ge*1.4+ue*2))}re.instanceMatrix.needsUpdate=!0}let Ge=nt({backdrop:!0,up:!0,round:!0,lump:.07,freq:.3,haze:0,glow:.13}),oe={wake:0,next:9,flick:0},Q=new gt;_.add(Q);let ze=["moonCat","moonShut","moonOpen","moonTail"].map(H=>{let ge=c(H,Ge,Q);return ge.renderOrder=-9.5,ge}),[,rt,B,pe]=ze;pe.position.set(2.7,-4,-.6);let Pe=[.05,.088,4.9],Ue=[-1.925,.034,3.3];Q.rotation.order="YXZ";function De(H,ge){Q.visible=xt.uStorm.value<.3&&!xt.uMist.value,xt.uMoon.value=Q.visible?1:0;let[ie,Ae,Qe]=r.mode==="title"?Ue:Pe;P.set(dn(ie)*Ls(Ae),dn(Ae),-Ls(ie)*Ls(Ae)),xt.uSunDir.value.copy(P),Q.position.copy(d.position).addScaledVector(P,300),Q.rotation.set(Ae,-ie,0),Q.scale.setScalar(Qe),oe.wake=bi(0,oe.wake-H),(oe.next-=H)<0&&(oe.next=13+Zn()*10,oe.wake=bi(oe.wake,1.8));let Re=oe.wake>0;oe.flick+=((Re?1:0)-oe.flick)*cs(4,H),B.visible=Re,rt.visible=!Re,pe.rotation.z=.16*oe.flick*dn(ge*2.6)}let We=24,yt=3.4,Me=w(Ut(e.crumbFar),nt({lump:.4,freq:.6,round:!0,glow:.62,tint:[1,.8,.3]}),We);function wt(H){if(Me.visible=xt.uWet.value===0,!Me.visible)return;let ge=Math.ceil((r.s-(r.mode==="title"||r.back?72:8))/yt);for(let ie=0;ie<We;ie++){let Ae=ge+((ie-ge)%We+We)%We,Qe=(Ae%141+141)%141,Re=Ae*yt,ot=H*(.5+.3*z(Qe,3))+Qe,Rt=Wt(Re)+(Qe%2?1:-1)*(6.4+5*z(Qe,1))+1.3*dn(ot),It=us((Pi(Re-r.s)<72?72-Pi(Re-r.s):0)/14)*us((Fm(Rt-d.position.x,-Re-d.position.z)-4)/4);L(Me,ie,Rt,1.2+2.6*z(Qe,2)+.6*dn(ot*1.7),-Re+1.2*Ls(ot*.9),(.2+.09*dn(H*2.2+Qe*2))*It)}Me.instanceMatrix.needsUpdate=!0}function tt(){if(!f()||r.stage!=="go"||!U()||r.riding)return null;let H=bi(r.speed,4);if(_e&&!_e.how&&!_e.jump&&!x.has(_e.q)&&kt.visible){let ge=(_e.q.at-r.run)/H;if(ge<1.7&&ge>.08&&_e.q.side*r.o>-2.4)return{kind:"jump",tb:ge}}if(k&&!k.how&&!k.held&&!x.has(k.q)&&k.n>2)return{kind:"hold"};if(K&&!K.how&&!K.five&&!x.has(K.g)){let ge=r.run-K.g.at,ie=-ge/H;if(ie<2.2&&ie>.1&&K.g.dir*r.o>K.o+2.3)return{kind:"five"}}return null}function qe(){let H=tt();return H?(o.count("fed"),H.kind==="jump"?(_e.jump=!0,o.leap(bi(0,H.tb-.45)),"jump"):H.kind==="hold"?(k.held=!0,ml(),"hold"):(K.five=!0,x.add(K.g),ju(),"five")):!1}return{root:_,step(H,ge){ae(H),Ye(H,ge),Ke(H,ge),Ot(H,ge),Ee(H,ge),De(H,ge),wt(ge),X(H)},fresh(){K=_e=k=null,pt.t=9,Xt.visible=!1;for(let H of q)H.t=9;for(let H of te)H.open=H.v=0;Ce.wake=0,oe.wake=0,G.swell=G.wind=0,_.visible=r.place===2,r.place!==2&&(xt.uHeave.value.set(0,0,0,0),xt.uSunDir.value.copy(sl),xt.uMoon.value=0)},shift(H){for(let ge of q)ge.z+=H;pt.z+=H},meal:tt,press:qe,get five(){let H=tt();return H&&H.kind==="five"||K&&K.five&&r.run-K.g.at<.8?-K.g.dir:0},get holding(){return!!k&&k.held&&!k.how},drift(H){return eo.forEach(ge=>{let ie=ge.at-r.run;ie<36&&ie>-5&&(H=ge.dir*1.5)}),to.forEach(ge=>{let ie=ge.at-r.run;ie<32&&ie>-4&&(H=ge.side*1.2)}),ul.forEach(ge=>{let ie=ge.at-r.run;ie<30&&ie>-4&&(H=0)}),H},coinAt(H){let ge=eo.find(Ae=>H>Ae.at-28&&H<Ae.at+10);if(ge)return ge.dir*3.6;let ie=to.find(Ae=>H>Ae.at-28&&H<Ae.at+9);return ie?-ie.side*3.6:0},showAll(H){for(let ge of _.children)ge.visible=H;H&&(_.visible=B.visible=rt.visible=!0)},test:{get walk(){return K},get lash(){return _e},get blow(){return k},face:Ce,moon:oe,mum:Te,kid:Le,tail:kt,head:Ht,eyes:te,cat:Q,lungs:G,leaves:q,puff:At,hat:Xt}}}var Wn=$t*2+$s,po=[{at:Jr,side:-1},{at:Jr+$t,side:1}],Rr=[{at:Ti,sharks:1},{at:Ti+$t,sharks:2}],da=[{at:gr},{at:gr+$t}];var If=i=>i.place?[]:Rr,Bm=Wn-8.5,nh=1.7,km=1,AM=8.5,gl=2.5,zm=5,{min:Qs,max:Gn,abs:On,sin:Tt,cos:fo,exp:Gm,atan2:RM,asin:CM,floor:ih,PI:Jn,random:Ii,sign:PM}=Math,ri=(i,e,t)=>i<e?e:i>t?t:i,Ar=(i,e,t)=>i+(e-i)*t,Ns=(i,e)=>1-Gm(-i*e),Li=i=>(i=ri(i,0,1),i*i*(3-2*i)),Bn=(i=0,e=0,t=0)=>new se(i,e,t),Hm=[[po[0],{...po[0],at:Jr-$t}],[Rr[0],{...Rr[0],at:Ti-$t}]],Vm=(i,e,t)=>i<e&&i>-t,xl=()=>xt.uMist.value?$r+12:290;function Wm({scene:i,M:e,geo:t,bigShadow:n,greenShadow:s,wildShadow:r,blob:o,G:a,ptr:l,camera:u,act:d}){let g=(V,le,ue)=>{let xe=new ut(t[V]||(t[V]=Ut(e[V])),le);return xe.frustumCulled=!1,ue.add(xe),xe},f=(V,le=1,ue=nl,xe=n,He=2)=>{let $e=ue[V]*le,dt=new Hn($e*2,$e*2),vt=Object.keys(ue).indexOf(V),he=dt.attributes.uv;dt.rotateX(-Jn/2);for(let Mt=0;Mt<4;Mt++)he.setXY(Mt,(vt%4+he.getX(Mt))/4,(He-1-ih(vt/4)+he.getY(Mt))/He);let Se=new ut(dt,Nn(xe,.66));return Se.position.y=.06,Se.renderOrder=-4,Se.frustumCulled=!1,i.add(Se),Se},x=(V,le)=>a.back?V.findLast(ue=>ue.at<a.run+le):V.find(ue=>a.run<ue.at+le),_=V=>On(V.at-a.run)<xl(),y=()=>a.f>0&&!(a.turn>0),h=new Set,c=V=>Wt(a.s+V-a.run),v=V=>-(a.s+V-a.run),w=nt({lump:.5,freq:.2,round:!0}),S=nt({lump:.4,freq:.6,round:!0}),M=(V,le,ue,xe,He,$e,dt)=>{let vt=new gt,he=new gt,Se=[Bn(),Bn(),Bn(),Bn()];i.add(vt),g(V,w,vt),g(le,nt({lump:.5,freq:.2,round:!0,neck:Se}),vt),he.rotation.order="YXZ",he.scale.setScalar($e),vt.add(he),g(ue,S,he);let Mt=g(xe,S,he),at=g("hatBush",S,he);return Mt.position.set(...He),at.visible=!1,{root:vt,head:he,jaw:Mt,snack:at,bend:Se,shades:dt}},b=f("snapPot",1,Fu,s,4),m=[M("dinoBody","dinoNeck","dinoHead","dinoJaw",[0,-.08,0],1,[f("dinoLeft"),f("dinoRight")]),M("snapPot","snapStalk","snapHead","snapJaw",[0,-.04,-.1],1.18,[b,b])],E=new Hn(1,1);E.rotateX(-Jn/2);let T=new ut(E,Nn(o,.85));T.renderOrder=-3,T.frustumCulled=!1,i.add(T);let P=Bn(),U=Bn(),z=Bn(),L=Bn(),I=Bn(),N=null;function q(V,le){if(a.place>1){for(let ke of m){ke.root.visible=!1;for(let Ve of ke.shades)Ve.visible=!1}T.visible=!1,N=null;return}let ue=a.place===1,xe=m[a.place],He=xe.root,$e=xe.head,{jaw:dt,snack:vt,bend:he}=xe,Se=m[1-a.place];Se.root.visible=!1;for(let ke of Se.shades)ke.visible=!1;let Mt=a.mode==="title",at=Mt?Hm[0].find(ke=>Vm(ke.at-a.run,80,xl())):x(po,34);He.visible=!!at&&_(at);let Lt=!Mt&&!a.riding&&y()&&!(at&&h.has(at));if(xe.shades.forEach((ke,Ve)=>{ke.visible=He.visible&&(ue||(at.side<0?Ve===0:Ve===1))}),T.visible=He.visible,!He.visible){N=null;return}let Dt=at.side,R=c(at.at)+Dt*10.6,O=v(at.at+2.6),ne=c(at.at);(!N||N.d!==at)&&(N={d:at,t:99,how:null,lock:null},P.set(ne+Dt*6.5,7.2,v(at.at-1)),vt.visible=!1),He.position.set(R,ue?0:.06*Tt(le*1.7),O),He.rotation.y=Y0[Dt>0?0:1],xe.shades.forEach(ke=>{ke.position.x=R,ke.position.z=O});let Y=(at.at+1.3-a.run)/Gn(a.speed,4);d.mateHead(I);let J=3,Fe=ue?.16+.14*Gn(0,Tt(le*2.2)):.08+.05*Tt(le*2),Ze=ue?.1*Tt(le*1.6):0;if(U.set(ne+Dt*(6.2+.7*Tt(le*.9)),7.1+.35*Tt(le*1.3),v(at.at-1)),z.copy(I),!Mt&&a.riding){let ke=Li((26-(at.at-a.run))/14)*Li((a.run-at.at+24)/6+1);Y<2.6&&!N.said&&(N.said=!0,(ue?ml:xf)()),z.set(c(a.run+3)+a.o,4,v(a.run+3)),U.lerp(L.set(ne+Dt*Gn(4.4,Dt*a.o+2.6),4.9+.25*Tt(le*5),v(at.at-1)),ke),J=4.5,Fe+=.3*ke*On(Tt(le*6)),Ze=.12*ke*Tt(le*7)}else if(!Lt&&!N.how)N.lock=null,N.said=!1,!Mt&&On(at.at-a.run)<30&&(Fe+=.12*Gn(0,Tt(le*5)),Ze+=.1*Tt(le*3));else if(!N.how){let ke=Ve=>Dt*ri(Dt*Ve,0,4.5);if(Y<2.7&&Y>.72)N.said||(N.said=!0,(ue?ml:xf)()),U.set(ne+ke(a.o)+Dt*.5,5.3+.2*Tt(le*6),v(at.at-.6)),J=4.5,Fe=.35+.15*Tt(le*7);else if(Y<=.72){N.lock===null&&(N.lock=ke(a.o+a.vo*.12),N.rear=0),N.rear+=V,Fe=.85;let Ve=On(a.o-N.lock),mn=ue&&a.hat?Ve<2.9?"hat":"miss":Ve<1.3?"hit":Ve<2.9&&a.hat?"hat":"miss";Y>.42?(U.set(ne+N.lock+Dt*.8,6.4,v(at.at-.2)),J=9):(J=13,Y>.14||mn==="miss"?U.set(ne+N.lock,mn==="miss"?1.9:4.6,v(at.at)-.5):(U.copy(I),U.x+=Dt*.5,U.y+=mn==="hat"?1.75:2,U.z-=.7),z.set(U.x,U.y-3,U.z+1.2)),mn==="hat"&&Y<.26&&P.lerp(L.copy(I).add(F[a.place]),Li(1-Y/.26)),Y<.09&&mn==="hat"&&(Fe=.1),Y<=0&&X(at,mn)}}if(N.how){N.t+=V;let ke=N.t;if(N.how==="hat"&&ke<2.3){U.set(ne+Dt*Ar(1.5,3.2,Li(ke)),Ar(4.2,5.4,Li(ke*1.4)),v(Qs(at.at+5.5,a.run+1.5+ke*1.6))),J=6,z.copy(u.position),Fe=ke<.35?.1:.25+.25*Tt(ke*20),Ze=.12*Tt(ke*10);let Ve=ke<1.6?1-ih(Gn(0,ke-.4)/.32)*.16:Gn(0,1-(ke-1.6)*5);vt.visible=Ve>.02,vt.scale.setScalar(Gn(Ve,.01));let mn=-1.15+.2*Tt(ke*20),tn=.8*Ve;vt.position.set(0,-.2-tn*fo(mn),-1.75-.35*Ve-tn*Tt(mn)),vt.rotation.set(mn,0,0)}else if(N.how==="fed"&&ke<3.6){let Ve=ke-N.wait;U.set(ne+Dt*4.2,5.1+(Ve>0?.25*Tt(Ve*9):0),v(at.at+.4)),J=7,z.copy(Ve<0&&H?H.p:I),Fe=Ve<0?.95:Ve<.18?.06:Ve<2?.22+.24*Tt(Ve*20):.16,Ze=Ve>2?.22*Tt(Ve*10):.06*Tt(Ve*10),Ve>=0&&!N.ate&&(N.ate=!0,d.treat(P,3),d.party(1.2));let mn=Ve<0?0:1-ih(Gn(0,Ve-.25)/.36)*.24;vt.visible=mn>.05,vt.scale.setScalar(Gn(mn,.01)*1.05),vt.position.set(0,-.14,-1.42),vt.rotation.set(.1,0,.1*Tt(Ve*20))}else N.how==="miss"&&ke<1.2?(U.set(ne+N.lock+Dt*.4*Li(ke*2),ke<.45?1.8:3.4,v(at.at)-.5),J=8,z.set(U.x,ke<.45?-1.5:1.5,U.z+2),Ze=ke>.45?.5*Tt(ke*24):0,Fe=.05+(ke>.45?.2:0)):N.how==="hit"&&ke<1.2?(U.set(ne+Dt*3,5.6,v(at.at+2)),J=7,Fe=.2+.2*On(Tt(ke*14))):vt.visible=!1}P.lerp(U,Ns(J,V)),P.y=Gn(P.y,.7),He.updateMatrixWorld(),L.copy(P),He.worldToLocal(L),$e.position.copy(L);let Be=L.x,Je=L.y,mt=L.z;L.copy(z),He.worldToLocal(L),L.x-=Be,L.y-=Je,L.z-=mt,L.normalize();let ft=ri(RM(-L.x,-L.z),-1.5,1.5)*.8,Ct=ri(CM(ri(L.y,-1,1)),-1.2,.4),ht=Ns(10,V);$e.rotation.y+=(ft+Ze-$e.rotation.y)*ht,$e.rotation.x+=(Ct-$e.rotation.x)*ht,$e.rotation.z=Ze*.6,dt.rotation.x+=(-Fe-dt.rotation.x)*Ns(22,V),he[0].set(0,ue?2.7:3.55,ue?0:.1),he[3].set(Be,Je,mt);let ct=$e.rotation.y,Jt=$e.rotation.x;he[2].set(Be+Tt(ct)*2.2*fo(Jt),Je+Gn(.5,-Tt(Jt)*2.4+.5),mt+fo(ct)*2.2*fo(Jt)),ue?he[1].set(Be*.05+.35*Tt(le*1.3),7.2,mt*.05):he[1].set(Be*.12,Gn(6.6,Ar(6.6,Je+.6,.35)),-2.9);let cn=P.y/Ln[1]*.6,un=ri(3.8-P.y*.2,1.8,3.6);T.position.set(P.x-Ln[0]*cn,.07,P.z-Ln[2]*cn),T.scale.set(un,1,un)}let F=[Bn(0,1.75,-.7),Bn(0,1.75,-.7)];function X(V,le){h.add(V),N.how=le,N.t=0,_f(),le==="hat"?(m[a.place].snack.geometry=t[a.hat],a.hat=null,a.lost=!0,a.shock=2,d.slow(2.6,1.9),vf(),d.count("hat")):le==="hit"?(d.hop(5),a.shock=1.2,d.slow(6,.7),d.spill(),d.count("hit")):(d.puffs(L.set(c(V.at)+N.lock,.3,v(V.at)),9),Wi(),d.count("miss"))}let G=-3.4,k=nt({lump:.6,freq:.5,round:!0}),ae=nt({lump:.5,freq:.35,round:!0}),ce=[0,1].map(()=>{let V=new gt;g("shark",ae,V),i.add(V);let le=g("foam",k,i);return V.rotation.order="YXZ",{g:V,f:le,o:4,dir:1,y:G,vy:0,v:0,turn:-Jn/2,pitch:0,froth:0,duck:null,duckT:0}}),be=2.25,j=1.75,ve=.02,Te=-.16,Le=null,K=new Set;function p(V,le){if(a.place){for(let he of ce)he.g.visible&&(he.g.visible=he.f.visible=!1,he.y=G,he.vy=he.froth=he.pitch=0,he.duck=null);return!1}let ue=a.mode==="title",xe=ue?Hm[1].find(he=>Vm(he.at-a.run,100,170)):x(Rr,26),He=Rr.indexOf(xe),$e=xe&&On(xe.at-a.run)<100,dt=xe&&h.has(xe)?xe.side||1:0,vt=!1;if(ce.forEach((he,Se)=>{if(he.g.visible=!!$e&&Se<xe.sharks,he.f.visible=he.g.visible,!he.g.visible){he.y=G,he.vy=he.froth=he.pitch=0,he.duck=null;return}let Mt=xe.sharks>1?Se?1.7:-5.6:-5.2,at=xe.sharks>1?Se?5.6:-1.7:5.2,Lt=(xe.at-a.run)*a.f,Dt=Le&&Le.k===he,R=Ar(Mt,at,.5+.5*Tt(le*.8+Se*2.2)),O=3.4;Lt<-3&&(R=ri(R,Mt,at)),dt?(R=dt*(xe.sharks>1&&dt>0==(Se===0)?5.2:7.9),O=7.5):!ue&&Lt<40&&Lt>-1&&(a.mode==="collect"?R=a.plan.cut===He&&Se===0?ri(a.o,Mt,at):xe.sharks>1?Se?at:Mt:a.dodge>0?Mt+1:at-1:(R=ri(a.o,Mt,at),O=xe.sharks>1?2:2.4));let ne=ri((R-he.o)*3,-O,O);he.v+=(ne-he.v)*Ns(5,V),Dt||(he.o+=he.v*V),On(he.v)>.7&&(he.dir=PM(he.v)),!ue&&!he.duck&&!(dt&&On(he.o-a.o)>2.7)&&Lt>-2&&(Lt<9||(Lt-2.6)/Gn(a.speed,4)<1.15)?(he.duck=xe,he.duckT=0):he.duck&&(he.duck!==xe||Lt<-12||dt&&On(he.o-a.o)>3.2)&&(he.duck=null);let Y=xe.at,J=0,Fe=he.y;if(Dt){let Ct=Le.t;J=Li((Ct-.12)/.6)*(1-Li((Ct-1.6)/.55)),he.y=Ar(G,Te+.05*Tt(Ct*21),J),he.vy=0,Y=a.run+ve,he.dir=1,he.turn=-Jn/2,he.v=0,he.o=a.o-.2+.45*J*Tt(Ct*10.5)}else{let Ct=he.duckT;he.duck&&(he.duckT+=V);let ht=he.duck?Ct<.18?-.6:G:dt?-1+.8*On(Tt(le*5+Se*1.4)):-1.45+.65*Tt(le*3.2+Se*2.6);he.vy+=((ht-he.y)*42-13*he.vy)*V,he.y+=he.vy*V}let Ze=-2.75,Be=c(Y)+he.o;(Fe-Ze)*(he.y-Ze)<0&&d.drops(L.set(Be,.2,v(Y)),9,2.4),he.pitch+=(ri((he.y-Fe)/Gn(V,.001)*.1,-.55,.4)+J*(.07+.045*Tt(Le?Le.t*10.5+1.2:0))-he.pitch)*Ns(9,V);let Je=he.dir>0?-Jn/2:Jn/2;he.turn+=ri((Je-he.turn)*6,-4.5,4.5)*V,he.g.position.set(Be,he.y,v(Y)),he.g.rotation.set(he.pitch,he.turn+(Dt?0:.12*Tt(le*7+Se)),Dt?0:.08*Tt(le*3.1));let mt=Dt?J>.1?1:0:he.duck?he.duckT<.3?1.15:Lt>4.5?.55:0:1;he.froth+=(mt-he.froth)*Ns(Dt?7:9,V);let ft=he.froth;if(he.f.visible=ft>.02,he.f.position.set(Be,.06,v(Y)),he.f.rotation.y=he.turn,he.f.scale.set(ft*(1+.08*Tt(le*9)),ft*(1+.25*Tt(le*7+Se)),ft*(1+.05*Tt(le*8+1))),he.drip=(he.drip||0)-V,he.drip<0&&he.y>-2.2&&(he.drip=.07,d.drops(L.set(Be+(Ii()-.5)*1.4,.15,v(Y)+(Ii()-.5)*.5),1,1.6,!0)),!ue&&!Le&&!K.has(He)&&y()&&a.run>=xe.at-.25&&Se===xe.sharks-1){K.add(He);let Ct=!dt&&a.run<xe.at+3&&ce.slice(0,xe.sharks).find(ht=>On(ht.o-a.o)<1.65);Ct&&!a.riding?(Le={k:Ct,t:0},yf(),d.slow(1.3,2.4),a.shock=2.6,d.count("cut")):d.count("swim")}}),xe&&On(xe.at-a.run)<10&&(vt=!0),Le){let he=Le.t;Le.t+=V;let Se=Le.t;for(let Mt of[.65,1.1,1.55])he<Mt&&Se>=Mt&&yf();he<.7&&Se>=.7&&d.spill(),he<be&&Se>=be&&la(),a.gap=Se<be?j*Li((Se-.02)/.3)+.03*Tt(Se*40):j*(1-Li((Se-be)/.16))-.14*Tt(ri((Se-be-.16)/.3,0,1)*Jn),he<be+.16&&Se>=be+.16&&(d.hop(3.6),d.drops(L.set(c(a.run)+a.o,.3,v(a.run)),14,4)),Se>be+.6&&(Le=null,a.gap=0)}return vt}let me=new gt;i.add(me),g("stall",nt({lump:.45,freq:.4,round:!0}),me).scale.setScalar(km);let de=f("stall",km),Ie=1.382,Ye=-.16,Xe=new WeakMap,kt=["hatBush","hatCow"],Et=(V,le)=>{if(Xe.has(V))return Xe.get(V);let ue=V.attributes.position,xe=fo(Ye),He=Tt(Ye),$e=9,dt=-9,vt=0;for(let Se of new Set(V.index.array)){let Mt=ue.getX(Se),at=ue.getY(Se),Lt=ue.getZ(Se);if(dt=Gn(dt,at),vt=Gn(vt,On(Mt),On(Lt)),!(le&&Math.hypot(Mt,Lt)<.62))for(let Dt of[Jn-.2,Jn,Jn+.2])$e=Qs($e,at*xe-(Lt*fo(Dt)-Mt*Tt(Dt))*He)}let he={low:$e,wide:vt,mid:($e+dt)/2,up:ri(.98-(dt-$e),.05,.3)};return Xe.set(V,he),he},en=new WeakMap,Oe=V=>{let le=t[V];if(V!=="hatPirate")return le;if(en.has(le))return en.get(le);let ue=le.attributes.position,xe=le.attributes.col,He=le.index.array,$e=he=>ue.getY(he)<.53&&xe.getX(he)<.32&&xe.getY(he)<.32,dt=[];for(let he=0;he<He.length;he+=3)$e(He[he])&&$e(He[he+1])&&$e(He[he+2])||dt.push(He[he],He[he+1],He[he+2]);let vt=le.clone();return vt.setIndex(dt),en.set(le,vt),vt},_e=sa.slice(0,3).map((V,le)=>{let ue=g(V,S,me);ue.renderOrder=2;let xe=new ut(E,Nn(o,.62));return xe.renderOrder=1,xe.frustumCulled=!1,me.add(xe),{n:V,m:ue,dark:xe,up:0,x:(le-1)*1.42}}),we=null,Ke=null,At=()=>{let V=_e.map(ue=>ue.n),le=sa.filter(ue=>!V.includes(ue)&&ue!==a.hat);_e.forEach(ue=>{ue.n=le.splice(ih(Ii()*le.length),1)[0]})},_t=g("hatBush",S,i);_t.visible=!1;function W(V,le){let ue=x(da,30);if(ue!==Ke&&(Ke=ue,ue&&At()),me.visible=de.visible=a.mode!=="title"&&!!ue&&_(ue),!me.visible)return;me.position.set(c(ue.at)+AM,0,v(ue.at)),de.position.x=me.position.x,de.position.z=me.position.z,a.stage==="go"&&a.lost&&!we&&y()&&ue.at+1-a.run<.4&&ue.at+1-a.run>-3&&(we={q:ue,t:0,pick:1,done:-1},a.stage="shop",document.body.classList.add("shop"),d.price(Qs(zm,je.coins)));let xe=we&&we.done<0;if(we&&(we.t+=V),xe&&l.seen){let He=Xt();He>=0&&(we.pick=He)}if(_e.forEach((He,$e)=>{let dt=xe&&we.pick===$e;He.up+=((dt?1:0)-He.up)*Ns(12,V);let vt=Et(He.m.geometry=Oe(He.n),kt.includes(He.n));He.low=Ie-vt.low,He.mid=vt.mid;let he=vt.wide*2.5*(1-.35*He.up);He.dark.position.set(He.x+.05,Ie+.01,.1),He.dark.scale.set(he,1,he*.9),He.dark.visible=He.m.visible=!(we&&we.done>=0&&we.pick===$e),He.m.position.set(He.x,He.low+He.up*vt.up*(1+.45*On(Tt(le*5))),.12+He.up*.4),He.m.rotation.set(Ye,Jn+Ar(.2*Tt(le+$e),.55*Tt(le*3),He.up),0)}),we&&we.done>=0){let He=we.done;we.done+=V;let $e=ri((we.done-.35)/.7,0,1);d.mateHead(I,!0);let dt=_e[we.pick];$e<1?(_t.visible=!0,L.set(me.position.x+dt.x,1.3,me.position.z+.12).lerp(I,Li($e)),L.y+=Tt($e*Jn)*2.6,_t.position.copy(L),_t.rotation.set(0,Jn+Li($e)*Jn*5,0)):(_t.visible=!1,a.hat||(a.hat=dt.n,a.lost=!1,d.party(1.4),Yu(6))),we.done>1.9&&(we=null,a.stage="go",document.body.classList.remove("shop"))}}let Xt=()=>{let V=-1,le=.34;return _e.forEach((ue,xe)=>{ue.m.getWorldPosition(L),L.y+=(ue.mid||.6)+ea(L.x,L.z,u.position),L.project(u);let He=Math.hypot((L.x-l.x)*u.aspect,L.y-l.y);He<le&&(le=He,V=xe)}),V},pt=new gt,Ot=new gt;i.add(pt),pt.scale.setScalar(nh),pt.add(Ot),Ot.position.set(0,1.4,-1);let Ce=g("chestBase",nt({lump:.45,freq:.5,round:!0}),pt);Ce.geometry.computeBoundingBox();let Ht=Ce.geometry.boundingBox.max.x*nh,st=Ce.geometry.boundingBox.max.z*nh;g("chestLid",nt({lump:.45,freq:.5,round:!0}),Ot);let et=f("chest",nh),D=["#46a04a","#7dbb3c","#2f8a6b"],A=[["flowerPink","flowerPurple","flowerBlue"].map(V=>Ut(e[V])),D.map(V=>Ut(as(e.jungleLeaf,"jungle",V))),[0,1,2].map(()=>Ut(e.lamb))],Z=9,te=9,re=A[0].map(V=>{let le=new Bi(V,nt({lump:.4,freq:.8,glow:.05}),te);return le.frustumCulled=!1,i.add(le),le}),Ee=[],Ge=(V,le)=>{if(a.place<2)return 0;let ue=Gn(On(V)/5.4,le/2.9);return Pf*(1-Li((ue-.82)/.26))},oe=9,Q={t:0,lid:0,vl:0,hopT:9},ze=new ln,rt=new Un,B=new Ei,pe=Bn();function Pe(V,le){for(let ue=0;ue<V;ue++)Ee.push({yaw:Jn+(Ii()-.5)*2.4,x:(Ii()-.5)*2.6,y:2.4+a.high,z:(Ii()-.5)*1.2,vx:(Ii()-.5)*8,vy:le+Ii()*4.5,vz:(Ii()-.35)*6,r:Ii()*6,w:(Ii()-.5)*9,k:(.55+Ii()*.45)*(a.place>1?1.5:1),t:0});for(;Ee.length>te*3;)Ee.shift()}function Ue(V,le){let ue=a.mode!=="title"&&Wn-a.run<xl();if(pt.visible=et.visible=ue,re.forEach(Se=>{Se.visible=ue&&Ee.length>0}),!ue)return;a.stage==="gone"&&d.travel();let xe=c(Wn),He=v(Wn);Q.t+=V,Q.hopT+=V,oe+=V,a.chestT=Q.t;let $e=a.place===2;a.stage==="go"&&a.run>=Bm-.4&&(a.stage="chest",Q.t=0,document.body.classList.add("chest"),Ku());let dt=0,vt=0,he=0;if(a.stage==="chest"){let Se=Q.t%1.5;vt=Se<.5?.45*Tt(Se/.5*Jn):0,he=Se<.5?.05*Tt(Se*38):0,dt=Se<.5?.12*Tt(Se/.5*Jn):0}if(a.stage==="open"&&(dt=1.95,Q.t>($e?3.3:1.5)&&(a.stage="end",Q.t=0,document.body.classList.remove("chest"),document.body.classList.add("end"),d.ended())),a.stage==="end"&&(dt=1.95),a.stage==="leap"&&(dt=Q.t>gl+.05?0:1.95,Q.t>gl*.6&&!Q.stuck&&(Q.stuck=!0,la(),d.party(.9)),Q.t>gl+.05&&!Q.shut&&(Q.shut=!0,Q.hopT=0,Wi(),Ku(),Pe($e?3:12,5)),Q.t>gl+1.4)){a.stage="gone";return}Q.hopT<.45&&(vt=.7*Tt(Q.hopT/.45*Jn),he=.07*Tt(Q.hopT*40)),Q.vl+=((dt-Q.lid)*160-Q.vl*13)*V,Q.lid=Gn(0,Q.lid+Q.vl*V),Ot.rotation.x=-Q.lid,pt.position.set(xe,vt+a.high,He),pt.rotation.z=he,et.position.set(xe,.06+a.high,He),et.scale.setScalar($e?.62:1),Ee.forEach(Se=>{Se.t+=V;let Mt=Ge(Se.x,Se.z)+($e?0:.16);$e&&Se.y<=Mt+.01&&Se.vy<=0&&Ii()<V*.55&&(Se.vy=3.4,Se.turn=(Ii()-.5)*2),Se.turn&&(Se.yaw+=Se.turn*V*2,Se.y<=Mt&&(Se.turn=0)),(Se.y>Mt||Se.vy>0)&&(Se.vy-=12*V,Se.x+=Se.vx*V,Se.y+=Se.vy*V,Se.z+=Se.vz*V,Se.r+=Se.w*V,Se.y<Mt&&(Se.y=Mt,Se.vy=Se.vy<-3?-Se.vy*.35:0,Se.vx*=.5,Se.vz*=.5,Se.vy||(Se.vx=Se.vz=0)))}),Ee.forEach((Se,Mt)=>{if(Se.vy>0)return;let at=.8*Se.k,Lt=Ns(7,V);for(let O=0;O<Mt;O++){let ne=Ee[O];if(ne.vy>0)continue;let Y=Se.x-ne.x,J=Se.z-ne.z,Fe=at+.8*ne.k,Ze=Math.hypot(Y,J)||.01;if(Ze>=Fe)continue;let Be=(Fe-Ze)/Ze*.5*Lt;Y=(Y||.01)*Be,J*=Be,Se.x+=Y,Se.z+=J,ne.x-=Y,ne.z-=J}let Dt=Ht+at-On(Se.x),R=st+at-On(Se.z);if(Dt>0&&R>0&&(Dt<R?Se.x+=(Se.x<0?-Dt:Dt)*Lt*1.6:Se.z+=(Se.z<0?-R:R)*Lt*1.6),$e&&a.stage!=="leap"){let O=Se.x-a.o,ne=Se.z-(Wn-a.run),Y=1.3+at-On(O),J=3+at-On(ne);Y>0&&J>0&&(Se.x+=(O<0?-Y:Y)*Lt*1.6)}}),re.forEach((Se,Mt)=>{for(let at=0;at<te;at++){let Lt=Ee[at*3+Mt];if(!Lt)ze.makeScale(0,0,0);else{let Dt=$e?Lt.landed=Lt.landed||Lt.y<Ge(Lt.x,Lt.z)+.02:Lt.y<=.17?1:0;Lt.flat=(Lt.flat||0)+(Dt-(Lt.flat||0))*Ns(8,V),ze.compose(L.set(xe+Lt.x,Lt.y,He+Lt.z),$e?rt.setFromEuler(B.set(Tt(Lt.r)*.9*(1-Lt.flat),Lt.yaw,fo(Lt.r)*.9*(1-Lt.flat))):rt.setFromEuler(B.set(-1.35*Lt.flat,0,Lt.r)),pe.setScalar(Lt.k*Qs(1,Lt.t*6)))}Se.setMatrixAt(at,ze)}Se.instanceMatrix.needsUpdate=!0})}let De=[[Bn(4.4,8.4,24),Bn(0,3.5,-4)],[Bn(7.4,7,8.5),Bn(3.9,5.7,-18)],[Bn(7.6,8.4,30),Bn(-.6,4.3,-2)]],We={on:!1,p:Bn(),l:Bn()},yt=0,Me=Nm({scene:i,M:e,blob:o,G:a,act:d,X:c,Z:v,seen:xl,camera:u,next:x,onward:y,met:h}),wt=Om({scene:i,M:e,blob:o,sheet:r,geo:t,G:a,act:d,X:c,Z:v,seen:xl,camera:u,next:x,onward:y,met:h}),tt={snag:g("snag",S,i),fish:g("fish",S,i),flower:g("flowerPink",S,i)},qe=3.2;for(let V in tt)tt[V].visible=!1;let H=null,ge=0,ie=null,Ae=Bn(),Qe=Bn(),Re=()=>{if(a.place>1||!y()||a.stage!=="go"||a.mode!=="collect"&&a.mode!=="both"||a.riding||Le||H)return null;let V=Gn(a.speed,4),le=N&&!N.how&&!h.has(N.d)&&m[a.place].root.visible?N.d:null,ue=le?(le.at+1.3-a.run)/V:9;if(ue<qe&&ue>.1)return{food:"snag",long:Qs(.55,Gn(.12,ue*.7)),who:le};if(a.place){let $e=Me.hungry(qe);return $e?{food:"flower",long:.5,who:$e}:null}let xe=Rr.find($e=>a.run<$e.at),He=xe?(xe.at-a.run)/V:9;return xe&&!h.has(xe)&&He<qe+.4&&He>.35?{food:"fish",long:.75,who:xe}:null};function ot(){if(a.place>1)return wt.press();let V=Re();return V?(d.hand(Ae),H={...V,t:0,from:Ae.clone(),p:Ae.clone(),done:!1},h.add(V.who),ju(),d.count("fed"),V.food==="snag"?(N.how="fed",N.t=0,N.ate=!1,N.wait=V.long,m[a.place].snack.geometry=t.snag):V.food==="flower"?Me.feed(V.long):V.who.side=a.o>0?-1:1,!0):!1}function Rt(V,le){let ue=Re();ge+=((ue?1:0)-ge)*Ns(14,V),a.hold=!!ue,a.five=a.place>1?wt.five:0,a.brace=a.place>1&&wt.holding,ue&&(ie=ue.food);for(let dt in tt)tt[dt].visible=!1;if(d.hand(Ae),ie&&ge>.03&&!H){let dt=tt[ie];dt.visible=!0,dt.scale.setScalar(.72*ge),dt.position.set(Ae.x,Ae.y+(ie==="flower"?.5:ie==="fish"?.42:.22)*ge+.06*Tt(le*9),Ae.z),dt.rotation.set(ie==="fish"?1.2:0,ie==="fish"?0:.3,(ie==="fish"?.35:.16)*Tt(le*(ie==="fish"?24:9)))}if(!H)return;let xe=tt[H.food],He=m[a.place].head;H.t+=V;let $e=Qs(1,H.t/H.long);H.food==="snag"?(U.set(0,-.14,-1.42),He.updateWorldMatrix(!0,!1),He.localToWorld(U)):H.food==="flower"?Me.mouth(U):U.set(c(H.who.at)+H.who.side*7,.1,v(H.who.at)),H.done||(Qe.copy(H.p),H.p.lerpVectors(H.from,U,$e),H.p.y+=Tt($e*Jn)*(H.food==="fish"?3:1.5),xe.visible=!0,xe.scale.setScalar(Ar(.72,1.05,$e)),xe.position.copy(H.p),xe.rotation.set(H.t*9,H.food==="fish"?Jn/2*-H.who.side:0,0)),$e>=1&&!H.done&&(H.done=!0,H.food==="snag"?(_f(),eh()):H.food==="fish"?($u(),eh(),d.drops(U,16,4),d.treat(L.copy(U).setY(1),3),d.party(1.2)):(eh(),d.treat(U,3),d.party(1.2))),H.done&&H.food==="flower"&&Me.root.visible&&H.t<5?(xe.visible=!0,xe.scale.setScalar(1),xe.position.copy(U),xe.position.y-=.35,xe.rotation.set(.5,0,.3*Tt(le*6))):H.done&&(H=null)}function It(V){if(a.stage==="shop"&&we&&we.done<0&&we.t>.5){if(V){let ue=Xt();if(ue<0)return!0;we.pick=ue}let le=Qs(zm,je.coins);return we.done=0,_t.geometry=t[_e[we.pick].n],d.pay(le,L.set(me.position.x,2.4,me.position.z)),Zu(le),d.price(0),!0}return a.stage==="chest"&&Q.t>.4?(a.stage="open",Q.t=0,Q.vl=6,Ju(),Ku(),lo(),Pe(a.place>1?Z:te*3,6),d.burst(L.set(c(Wn),2.6+a.high,v(Wn)),26,6),d.party(2),!0):(a.stage==="open"&&(oe=0),a.stage!=="go")}return{press:It,skipShop(){we&&we.done<0&&(we=null,a.stage="go",document.body.classList.remove("shop"),d.price(0))},pick(V){we&&we.done<0&&(l.seen=!1,we.pick=ri(we.pick+V,0,2),Sr())},fresh(){re.forEach((V,le)=>{V.geometry=A[a.place][le]}),a.high=a.place>1?Pf:0,Me.root.visible=a.place===1,Me.fresh(),wt.fresh(),h.clear(),H=null,ge=0,ie=null,a.hold=!1;for(let V in tt)tt[V].visible=!1;N=null,Le=null,K.clear(),we=Ke=null,_t.visible=m[0].snack.visible=m[1].snack.visible=!1,Ee.length=0,Q={t:0,lid:0,vl:0,hopT:9};for(let V of ce)V.o=4,V.y=G,V.v=V.vy=V.froth=V.pitch=0,V.duck=null;a.gap=0},speed(V){if(a.stage!=="go")return 0;if(a.f<0)return V;let le=ue=>{let xe=ue-a.run;xe>-3&&(V=Qs(V,Gn(xe*1.5,.8)))};if(a.lost)for(let ue of da)a.run<ue.at+1.5&&le(ue.at+1.2);return a.run>Wn-60&&le(Bm+.2),V},edge(V){let le=8.8,ue=(xe,He,$e)=>{let dt=On(xe-a.run)-He;dt<28&&(le=Qs(le,Ar($e,8.8,Li(ri(dt/28,0,1)))))};for(let xe of da)V>0&&ue(xe.at,5,5);if(a.place<2)for(let xe of po)xe.side===V&&ue(xe.at,9,7.2);for(let xe of If(a))ue(xe.at,9,7.2);return le},drift(V){if(a.f<0)return V;if(a.run>Wn-45)return 0;if(a.lost){for(let le of da)if(On(le.at-6-a.run)<16)return 3.3}return a.mode!=="collect"?V:a.place>1?wt.drift(V):(po.forEach(le=>{le.at-a.run<36&&a.run<le.at+3&&(V=-le.side*2)}),a.place?Me.drift(V):(Rr.forEach((le,ue)=>{let xe=le.at-a.run;xe<40&&xe>-4&&(xe>38&&(a.dodge=ce[0].o>0?-1:1),V=a.plan.cut===ue?ce[0].o:le.sharks>1?0:3.3*a.dodge)}),V))},get lookAtStall(){return!!we},get friend(){return a.f>0&&a.place<2&&m[a.place].root.visible&&P.z<v(a.run-6)?P:null},get cutting(){return!!Le},coinAt(V){if(a.place>1)return wt.coinAt(V);let le=po.find(xe=>V>xe.at-30&&V<xe.at+10);if(le)return-le.side*3.3;if(!a.place)return 0;let ue=Qr.find(xe=>V>xe.at-26&&V<xe.at+9);return ue?ue.dir*4.4:0},get hungry(){return!!(a.place>1?wt.meal():Re())},feed:ot,shift(V){P.z+=V,Me.shift(V),wt.shift(V),H&&(H.from.z+=V,H.p.z+=V)},busy(V){return(a.place>1?[...eo,...to,...ul]:[...po,...a.place?Kr:Rr]).some(le=>V>le.at-42&&V<le.at+14)},step(V,le){yt=V,Rt(V,le),q(V,le),a.place===1&&Me.step(V,le),a.place===2&&wt.step(V,le);let ue=p(V,le);return W(V,le),Ue(V,le),ue},leap(){return a.stage==="leap"?ri(Q.t/gl,0,1):a.stage==="gone"?1:-1},get choosing(){return a.stage==="end"&&Q.t>.4&&oe>.7},poke(){oe=0},dive(){this.choosing&&(a.stage="leap",Q.t=0,document.body.classList.remove("end"),document.body.classList.add("chest"),Qu())},camera(V,le){if(we)return V.set(c(we.q.at)+5.9,3.1,v(we.q.at)+7.6),le.set(c(we.q.at)+6.5,1.95,v(we.q.at)),!0;if(Le&&Le.t<be+.15)return V.set(c(a.run)+a.o+8.2,4.2,v(a.run)+6.2),le.set(c(a.run)+a.o-.3,1.2,v(a.run)+.2),!0;if(a.stage!=="go"&&a.stage!=="shop"&&a.place>1){let ue=c(Wn),xe=v(Wn),He=a.stage==="end"?De[2]:a.stage==="open"&&Q.t>.75&&Q.t<2.85?De[1]:De[0],$e=We.on?1-Gm(-3.4*yt):1;return We.on=!0,We.p.lerp(He[0],$e),We.l.lerp(He[1],$e),V.set(ue,0,xe).add(We.p),le.set(ue,0,xe).add(We.l),!0}if(We.on=!1,a.stage!=="go"&&a.stage!=="shop"){let ue=c(Wn),xe=v(Wn);return a.stage==="end"?(V.set(ue+11.6,6,xe+20.6),le.set(ue-1.3,1.5,xe+3.4)):(V.set(ue+9.6,5,xe+16.2),le.set(ue-1.2,2.3,xe+3)),!0}return!1},hint(V){return a.stage==="chest"&&Q.t>1?(V.set(c(Wn)+.4,1.2+a.high,v(Wn)+1.6),!0):we&&we.done<0&&we.t>2.5&&!l.seen?(_e[we.pick].m.getWorldPosition(V),V.y+=.4,!0):!1},showAll(V){Me.showAll(V),wt.showAll(V),V&&(Me.root.visible=!0);for(let le of[T,...m.flatMap(ue=>[ue.root,ue.snack,...ue.shades]),...ce.flatMap(ue=>[ue.g,ue.f]),me,de,_t,...Object.values(tt),pt,et,...re])le.visible=V;V&&Ee.push({x:0,y:1,z:0,vx:0,vy:0,vz:0,r:0,w:0,k:1,t:1})},test:{sharks:ce,critters:Me,wild:wt,met:h,FOOD:tt,hp:P,SIP:F,BEASTS:m,get toss(){return H},get bite(){return N},get shop(){return we},get chest(){return Q},petals:Ee,hats:_e}}}var{sin:xi,cos:Xm,max:qm,min:IM,abs:Ym,exp:LM,PI:fa}=Math,_l=(i=0,e=0,t=0)=>new se(i,e,t),vl=(i,e)=>1-LM(-i*e),yl=(i,e,t)=>i+(e-i)*t,$m=.55,Lf={mate:[0,2.76,.86],driver:[0,2.66,-.22]},DM=[[-1,-.9],[1,-.9],[-1,2],[1,2]],NM=[0,.5,.55,.05];function Zm(i){let e=new gt,t=new gt,n=new gt,s=new gt,r=[_l(),_l(),_l(),_l()],o=nt({lump:.5,freq:.2,round:!0}),a=nt({lump:.4,freq:.6,round:!0}),l=(c,v,w)=>{let S=new ut(i.get(c),v);return S.frustumCulled=!1,w.add(S),S};e.add(t,s),t.scale.setScalar($m),t.add(n),l("rideBody",o,n),l("dinoNeck",nt({lump:.5,freq:.2,round:!0,neck:r}),n);let u=new gt;u.rotation.order="YXZ",n.add(u),l("dinoHead",a,u);let d=l("dinoJaw",a,u);d.position.y=-.08;let g=DM.map(([c,v])=>{let w=new gt;return w.position.set(c,3,v),l("rideLeg",o,w),t.add(w),w}),f=l("saddle",nt({lump:.4,freq:.5,round:!0}),s),x=_l(0,8.3,-4.9),_=0,y=0,h=0;return e.visible=!1,{root:e,deck:s,head:u,colour(c){f.geometry=i.get("saddle",{blanket:c})},step(c,v,{speed:w,steer:S,up:M,shock:b,party:m,look:E,dive:T=0,low:P=!1}){let U=IM(1,w/9),z=w>.4?.9+U*1.75:0,L=Math.floor(_*2);_+=z*c;let I=.12+.46*U,N=M>.4;g.forEach((ae,ce)=>{let be=(_+NM[ce])*2*fa,j=N?ce<2?yl(.75,1.5,T):-.75:z?xi(be)*I:0;ae.rotation.x+=(j-ae.rotation.x)*vl(N?9:30,c),ae.position.y=3+(N||!z?0:qm(0,Xm(be))*.42*U)});let q=z?Ym(xi(_*2*fa+.6)):0,F=q*.34*U+.05*xi(v*2.1);n.position.y=F,n.rotation.set(z?.035*U*xi(_*4*fa):0,0,.03*U*xi(_*2*fa)),s.position.y=F*$m,s.rotation.set(n.rotation.x*.8,0,n.rotation.z*.8);let X=.55*xi(v*.7)*qm(0,xi(v*.23)),G=E!==null?E:-S*1.5+X;h+=(G-h)*vl(4,c),x.x+=(-xi(h)*2.6-x.x)*vl(5,c),x.y+=((b?9:(P?6.6:8.3)+.35*xi(_*4*fa)*U+.15*xi(v*1.4))-x.y)*vl(8,c),x.z=yl(P?-5.3:-4.9,-4.2,Ym(xi(h))),T&&(x.x*=1-T,x.y=yl(x.y,3.7,T),x.z=yl(x.z,-7.2,T),h*=1-T),u.position.copy(x);let k=b?.35:-.12+.1*xi(_*4*fa+1)*U;return u.rotation.set(k,h*.9,.06*xi(v*1.9)),y+=((b||m?.55+.2*xi(v*14):.1+.05*xi(v*2.4))-y)*vl(14,c),d.rotation.x=-y,r[0].set(0,3.55,.1),r[3].copy(x),r[2].set(x.x+xi(h)*1.9,x.y+.7*(1-T),x.z+Xm(h)*2.2),r[1].set(x.x*.12,yl(P?5.9:6.6,3.7,T),-2.7),z&&!N&&Math.floor(_*2)!==L}}}var{sin:Us,exp:UM,max:FM,min:OM,PI:BM}=Math;function Jm(i,e,t){let n=nt({lump:.4,freq:.7,round:!0}),s={},r=(c,v,w=[0,0,0])=>{let S=new ut(i.get(c),n);return S.position.set(...w),S.frustumCulled=!1,v.add(S),S},o=(c,v,w=[0,0,0])=>{let S=new gt;return S.position.set(...w),S.visible=!1,v.add(S),s[c]={g:S,at:w,t:9},S};r("toySurf",o("surf",e)),r("toyDuck",o("duck",e)),r("toyTeddy",o("teddy",e)),r("toyHorns",o("horns",e)),r("toyPuss",o("cat",e)),r("toySunnies",o("sunnies",e)),r("toyGarland",o("flowers",t));let a=o("dog",t,[.5,1.07,1.72]),l=r("pup",a),u=r("pupHead",a,[0,.78,-.06]),d=r("pupTail",a,[0,.2,.33]);a.rotation.y=-.25;let g=o("flag",t,[-1,2.44,.14]);r("toyFlag",g);let f=o("balloons",t,[-1.08,1.5,2.5]);r("balloons",f);let x=o("pinwheel",t,[.96,2.44,.14]);r("pinStick",x);let _=r("pinWheel",x,[0,.9,.07]),y=o("rockets",t);r("toyRockets",y);let h=[-1.36,1.36].map(c=>r("flame",y,[c,1.18,2.1]));return{show(c){for(let{id:v}of Ci)s[v].g.visible=c.includes(v)},pop(c){let v=s[c];v.g.visible=!0,v.t=0},step(c,v,w,S,M){let b=OM(1,w/9),m=.2+.8*b;for(let{id:E}of Ci){let T=s[E];if(T.t>1.2)continue;T.t+=c;let P=T.t>1.2?1:FM(.01,1-UM(-T.t*6)*Math.cos(T.t*15)*1);T.g.scale.setScalar(P),T.g.position.set(T.at[0],T.at[1]+(T.at[1]?0:(1-P)*1.5),T.at[2])}a.visible&&(u.rotation.set(.1*Us(v*2.3),M*.8,.1*Us(v*1.3)),d.rotation.z=.7*Us(v*13),l.rotation.z=-S*.25,a.position.y=s.dog.at[1]+.03*Math.abs(Us(v*9))*b),g.visible&&g.rotation.set(.1*m+.05*Us(v*7),.35*Us(v*6)*m,.07*Us(v*5)-S*.4),f.visible&&f.rotation.set(.32*m+.08*Us(v*2.7),0,.12*Us(v*2.1)-S*.6+.12),x.visible&&(_.rotation.z-=c*(1.2+w*1.1)),y.visible&&h.forEach((E,T)=>{E.scale.set(1,1,.45+.75*b+.18*Us(v*31+T*2)),E.rotation.z=Math.floor(v*12+T)*1.3%(BM*2)})}}}var kM=[.88,.604,.852,.8,.904,.768,.855,.788,.809,.843],mo=(i,e)=>{let t=String(e);i.dataset.n!==t&&(i.dataset.n=t,i.setAttribute("aria-label",t),i.setAttribute("role","img"),i.replaceChildren(...[...t].map(n=>{let s=document.createElement("i"),r=kM[n];return s.className="digit",s.style.backgroundPosition=`${n*100/9}% 0`,s.style.margin=`-.1em ${((r-1.2)/2).toFixed(3)}em`,s})))};var ui=i=>document.getElementById(i),{sin:hi,cos:sh,PI:go,min:rh,max:Km,exp:jm,abs:Qm}=Math,Df=(i,e)=>1-jm(-i*e),oh=["hat","hair","top","legs"],zM={hat:Ri,hair:ta,top:io,legs:na};function eg({kit:i,near:e,blob:t,shadowMap:n,ute:s,paint:r,toys:o,onDone:a,onCoins:l,worn:u}){let d=new kr,g=new li(17,16/9,1,200),f=ui("builder"),x=new ut(new Hn(2,2),new Vn({depthWrite:!1,depthTest:!1,uniforms:{a:{value:1.78},uDent:xt.uDent},vertexShader:"varying vec2 p; void main(){ p = position.xy; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:`uniform float a; uniform sampler2D uDent; varying vec2 p; void main(){ vec2 q = vec2(p.x * a, p.y); vec4 t = texture2D(uDent, q * 0.42 + 0.2), s = texture2D(uDent, q * vec2(0.10, 0.25) + 0.6); // rolled flat and patted down by hand, paler where the light falls
      float d = length((p - vec2(-0.49, 0.05)) * vec2(a, 1.15)) + (s.a - 0.5) * 0.5; vec3 c = mix(vec3(0.99, 0.87, 0.62), vec3(0.94, 0.65, 0.40), smoothstep(0.1, 1.5, d)); c = mix(c, vec3(0.86, 0.50, 0.33), smoothstep(-0.55, -1.25, p.y + (s.z - 0.55) * 0.3) * 0.8);
      gl_FragColor = vec4(c * (1.0 + dot(vec2(0.5) - t.xy, vec2(-0.6, 0.8)) * 0.62 + (t.z - 0.55) * 0.20), 1.0); }`}));x.renderOrder=-10,x.frustumCulled=!1,d.add(x);let _=nt({lump:.4,freq:.7,round:!0}),y=hl(e,_),h=new ut(i.get("stand"),nt({lump:.4,freq:.4,round:!0}));d.add(y.root,h);let c=new Hn(1,1);c.rotateX(-go/2);let v=new ut(c,Nn(t,.8));v.position.y=.012,v.renderOrder=-4,h.renderOrder=-8,d.add(v);let w=new Fa(3.7,40);w.rotateX(-go/2);{let me=w.attributes.position,de=qs.ute;for(let Ie=0;Ie<me.count;Ie++)w.attributes.uv.setXY(Ie,(me.getX(Ie)/de+1)/8,1-(me.getZ(Ie)/de+1)/8)}let S=new ut(w,Nn(n,.8));S.renderOrder=-4,d.add(S);let M=new se(0,-1,0),b=new se,m=new Un,E=new se,T={on:!1,who:0,t:0,air:0,up:0,pop:9,party:0,home:null,look:null,before:null,ute:"teal",turn:0,box:!1,back:!1},P=(me,de)=>{let Ie=document.createElement("div");Ie.innerHTML=me;let Ye=Ie.firstElementChild;return de.appendChild(Ye),Ye},U=oh.flatMap((me,de)=>[-1,1].map(Ie=>{let Ye=P(`<button class="arr r${de} ${Ie<0?"l":""}" aria-label="${Ie<0?"previous":"next"} ${me}"><img src="${f.dataset.arrow}" alt=""></button>`,f);return Ye.onclick=()=>ve(me,Ie),Ye}));oh.forEach((me,de)=>{let Ie=P(`<img class="what r${de}" src="${f.dataset[me]}" alt="">`,f);Ie.onclick=()=>ve(me,1)});let z=Array.from({length:12},(me,de)=>{let Ie=P('<button class="tile"><i></i><span></span></button>',ui("shelf"));return Ie.onclick=()=>Le(de),Ie}),I=["skin","tint","dye"].map(me=>{let de=ui("pot-"+me);return de.onclick=()=>K(me),de}).map(me=>{let de=me.querySelector("canvas"),Ie=de.getContext("2d"),Ye=new Image,Xe="#fff",kt=()=>{if(!Ye.naturalWidth)return;let[Et,en]=[de.width,de.height];Ie.globalCompositeOperation="source-over",Ie.clearRect(0,0,Et,en),Ie.drawImage(Ye,0,0,Et,en),Ie.globalCompositeOperation="multiply",Ie.fillStyle=Xe,Ie.fillRect(0,0,Et,en),Ie.globalCompositeOperation="destination-in",Ie.drawImage(Ye,0,0,Et,en)};return Ye.onload=kt,Ye.src=de.dataset.pot,Et=>{Et!==Xe&&(Xe=Et,kt())}}),N=[0,1,2].map(me=>{let de=ui("who"+me);return de.onclick=()=>{T.who!==me&&(k(),ce(me),Js())},de});ui("done").onclick=()=>{k(),ae(),a()},ui("buy").onclick=p,ui("tabpaint").onclick=()=>q(!1),ui("tabtoys").onclick=()=>q(!0);let q=me=>{T.box!==me&&(k(),T.box=me,T.back=!1,Js(),be())},F=me=>!me.price||je.owned.includes(me.id),X=me=>ra.find(de=>de.id===me&&!F(de)),G=()=>T.who===2?ls.find(me=>me.id===T.ute&&!F(me)):T.look&&["hat","top","legs"].map(me=>X(T.look[me])).find(Boolean);function k(){if(T.who===2)G()&&(T.ute=je.ute),je.ute=T.ute,r.set(T.ute);else if(T.look){for(let me of["hat","top","legs"])X(T.look[me])&&(T.look[me]=T.before[me]);je.looks[T.who]=T.look}}let ae=()=>oo();function ce(me){T.who=me,T.ute=je.ute,T.back=!1,me<2?(T.look={...je.looks[me]},T.before={...T.look},y.wear(T.look)):T.look=null,y.root.visible=me<2,s.visible=me===2,T.pop=0,f.classList.toggle("car",me===2),N.forEach((de,Ie)=>de.classList.toggle("on",Ie===me)),be()}function be(){let me=T.who===2?ls:ra,de=G(),Ie=T.who===2&&T.box;if(ui("tabpaint").classList.toggle("on",!T.box),ui("tabtoys").classList.toggle("on",T.box),z.forEach((Ye,Xe)=>{if(Ye.classList.toggle("toy",Ie),Ye.classList.toggle("shut",Ie&&!je.won.includes(Ci[Xe].id)),Ie){let{id:Oe}=Ci[Xe],_e=je.won.includes(Oe),we=_e?Xe:12;Ye.firstChild.style.backgroundPosition=`${we%7*100/6}% ${Math.floor(we/7)*100}%, center`,Ye.classList.toggle("on",_e&&u().includes(Oe)),Ye.lastChild.textContent="",delete Ye.lastChild.dataset.n,Ye.setAttribute("aria-label",_e?Oe:"a present still to win");return}let kt=me[Xe],Et=Xe+(T.who===2?12:0),en=T.who===2?T.ute===kt.id:oh.every(Oe=>Oe==="hair"||T.look[Oe]===kt.wear[Oe]);Ye.firstChild.style.backgroundPosition=`${Et%6*20}% ${Math.floor(Et/6)*100/3}%`,Ye.classList.toggle("on",en),F(kt)?(Ye.lastChild.textContent="",delete Ye.lastChild.dataset.n):mo(Ye.lastChild,kt.price),Ye.setAttribute("aria-label",kt.id)}),T.look){let Ye=io[T.look.top],Xe=Rs[Object.keys(Ye.dye)[0]];[ia[T.look.skin],no[T.look.tint],so[T.look.dye]||Xe].forEach((kt,Et)=>I[Et](kt))}ui("buy").style.display=de?"":"none",de&&(mo(ui("cost2"),de.price),ui("buy").classList.toggle("poor",je.coins<de.price)),mo(ui("jar"),je.coins),ui("heap2").style.transform=`translateY(${(100-96*rh(1,je.coins/ro)**.9).toFixed(1)}%)`}let j=()=>{T.look?y.wear(T.look):r.set(T.ute),T.pop=0,be()};function ve(me,de){{let Ie=Object.keys(zM[me]).filter(Xe=>!X(Xe)),Ye=Ie.indexOf(T.look[me]);T.look[me]=Ie[(Ye+de+Ie.length)%Ie.length]}T.air=me==="hair"?4:0,Sr(),j()}let Te=["dog","flag","balloons","pinwheel","rockets","flowers"];function Le(me){if(T.who===2&&T.box){let{id:de}=Ci[me];if(!je.won.includes(de)){Wi();let Ye=z[me];Ye.classList.remove("no"),Ye.offsetWidth,Ye.classList.add("no");return}let Ie=u().indexOf(de);for(let Ye of new Set([je.toys,u()])){let Xe=Ye.indexOf(de);Ie<0&&Xe<0?Ye.push(de):Ie>=0&&Xe>=0&&Ye.splice(Xe,1)}o.show(u()),T.back=Te.includes(de),Ie<0?(o.pop(de),Ks()):Sr(),oo(),T.pop=0,be();return}if(T.who===2){let de=ls[me];if(T.ute===de.id&&!F(de))return p();T.ute=de.id}else{let de=ra[me];if(!F(de)&&oh.every(Ie=>Ie==="hair"||T.look[Ie]===de.wear[Ie]))return p();Object.assign(T.look,de.wear,{dye:me?0:T.look.dye})}T.air=0,la(),j()}function K(me){let de={skin:ia,tint:no,dye:so}[me].length;T.air=me==="tint"?4:0,me==="tint"&&T.look.hair==="bald"?T.look.hair="short":T.look[me]=(T.look[me]+1)%de,la(),j()}function p(){let me=G();if(!me)return;let de=Ie=>{Ie.classList.remove("no"),Ie.offsetWidth,Ie.classList.add("no")};if(je.coins<me.price){co(),de(ui("buy")),de(ui("jar").parentNode);return}je.coins-=me.price,je.owned.push(me.id),l(),Zu(rh(8,me.price)),lo(),T.party=2.2,T.pop=0,k(),oo(),be()}return{S:T,scene:d,camera:g,redress(){T.look&&y.wear(T.look)},open(me=0){T.on=!0,T.t=0,T.air=T.up=0,T.home=s.parent,d.add(s),s.position.set(0,0,0),s.rotation.set(0,0,0),s.scale.set(1,1,1);for(let de of s.children)de.position.z=0,de.rotation.x=0;document.body.classList.add("build"),ce(me)},close(){T.on=!1,T.home.add(s),s.visible=!0,document.body.classList.remove("build")},step(me){T.t+=me,T.pop+=me,T.party=Km(0,T.party-me);let de=T.t,Ie=T.who===2,Ye=innerHeight,Xe=rh(Ye/100,innerWidth/178),kt=Ie?8.4:3.3,Et=Ie?28.7:11.3;xt.uTime.value=de;let en=T.pop<.55?hi(T.pop/.55*go):0,Oe=T.pop<.9?.1*hi(T.pop*16)*jm(-T.pop*4):0;if(Ie)s.position.y=.22*en+(T.party>0?.2*Qm(hi(de*9)):0),s.scale.set(1-Oe*.3,1+Oe*.7,1-Oe*.3),T.turn+=((T.back?1.75:0)-T.turn)*Df(3.5,me),o.step(me,de,3,0,.6*hi(de*.8));else{let Ce=rh(1,T.pop/.75),Ht=(1-(1-Ce)*(1-Ce))*go*2,st=T.party>0;y.root.rotation.y=go+.35+.42*hi(de*.6)+(T.pop<.75?Ht:0),y.root.position.y=.24*en+(st?.18*Qm(hi(de*9)):0),y.root.scale.set(1-Oe*.5,1+Oe,1-Oe*.5),y.head.rotation.set(0,.1*hi(de*.9),.05*hi(de*1.7)),y.legs.rotation.y=0,y.sway(de,3+4*en),T.air=Km(0,T.air-me),T.up+=((T.air>0?1:0)-T.up)*Df(T.air>0?9:12,me),!T.air&&T.up<.02&&(T.up=0),y.air(T.up,de),y.arms.forEach((et,D)=>{let A=D?1:-1;st||T.pop<.5?b.set(A*(.6+.2*hi(de*16)),1,.1):D&&de%9<1.6?b.set(.7+.3*hi(de*9),1,-.15):b.set(A*.62,-.8+.05*hi(de*2.2),-.05),m.setFromUnitVectors(M,b.normalize()),et.quaternion.slerp(m,Df(12,me))})}let _e=Ie?3.75:.86;h.scale.set(_e,Ie?1.6:1,_e),v.scale.set(1.35,1,1.35),v.position.y=.014,v.visible=!Ie,S.visible=Ie,S.position.set(-Ln[0]*s.position.y*.6,.03,-Ln[2]*s.position.y*.6);let we=Ie?go+.8+T.turn+(.55-.1*T.turn)*hi(de*.45):.35,Ke=43.5/100*kt,At=Ie?.3:.12,_t=sh(we),W=Ie?hi(we):-hi(we),Xt=Ie?-hi(we):hi(we),pt=sh(we),Ot=Ie?1.75:1.3;g.aspect=innerWidth/Ye,g.fov=2*Math.atan(kt/2*(Ye/(100*Xe))/Et)*180/go,g.near=Et*.7,g.far=Et*1.5,g.updateProjectionMatrix(),x.material.uniforms.a.value=g.aspect,E.set(_t*Ke,Ot,W*Ke),g.position.set(E.x+Xt*Et*sh(At),Ot+hi(At)*Et,E.z+pt*Et*sh(At)),g.lookAt(E)}}}var{min:IT,max:HM,sin:Ml,cos:tg,random:Cr}=Math,VM=i=>i<0?0:i>1?1:i,ah=i=>(i=VM(i),i*i*(3-2*i)),Ji=(...i)=>new se(...i),ng={uSunC:Ji(.56,.52,.54),uSkyC:Ji(.46,.48,.58),uGndC:Ji(.36,.25,.22),uRimC:Ji(.34,.33,.42),uFogC:Yr("#ad948f")},Uf={uSunC:Ji(.5,.46,.45),uSkyC:Ji(.6,.59,.62),uGndC:Ji(.46,.39,.36),uRimC:Ji(.4,.38,.4),uFogC:Yr("#dccdbb")},ig=Gi[0].light,GM=Uf.uFogC,sg=40;function Nf(i,e,t){let n=Ut(i),s=new Ha;s.index=n.index,s.setAttribute("position",n.attributes.position),s.setAttribute("nrm",n.attributes.nrm),s.instanceCount=e;let r=new Float32Array(e*4),o=11;for(let l=0;l<r.length;l++)o=o*16807%2147483647,r[l]=l%4===3?((l-3)/4+.5)/e:o/2147483647;s.setAttribute("seed",new Hr(r,4));let a=new ut(s,new Vn({uniforms:{uTime:xt.uTime,uL:xt.uL,uSunC:xt.uSunC,uSkyC:xt.uSkyC,uGndC:xt.uGndC,uFogC:xt.uFogC,uDent:xt.uDent,uBend:xt.uBend,uHeave:xt.uHeave,uRain:{value:0}},vertexShader:`attribute vec4 seed, nrm; uniform float uTime, uRain; varying vec3 vN, vC; varying vec2 vT; varying float vF; ${Bu}
      vec2 around(vec2 p){ return vec2(mod(p.x - cameraPosition.x, 40.0) - 20.0 + cameraPosition.x, mod(p.y - cameraPosition.z, ${sg}.0) - 35.0 + cameraPosition.z); }
      mat2 turn(float a){ float c = cos(a), s = sin(a); return mat2(c, s, -s, c); }
      void main(){ vec3 w, N = nrm.xyz; ${t} vN = N; vT = (position.xy + position.zz * vec2(0.55, 0.45)) * 0.17 + seed.xz * 7.0; float shade = fract(seed.y * 23.0); vC = mix(vec3(0.055, 0.21, 0.44), vec3(0.13, 0.36, 0.58), shade); vF = smoothstep(60.0, 260.0, distance(w, cameraPosition)) * 0.44; w = bend(w); gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.0); }`,fragmentShader:`uniform sampler2D uDent; uniform vec3 uL, uSunC, uSkyC, uGndC, uFogC; varying vec3 vN, vC; varying vec2 vT; varying float vF;
      void main(){ vec4 t = texture2D(uDent, vT); vec3 N = normalize(normalize(vN) + vec3(0.5 - t.x, 0.5 - t.y, t.x - 0.5) * 1.5); vec3 sun = clamp(dot(N, uL) * vec3(0.74, 0.80, 0.83) + vec3(0.26, 0.20, 0.17), 0.0, 1.0);
      vec3 c = vC * (0.80 + 0.4 * t.z) * (uSunC * sun * 1.25 + mix(uGndC, uSkyC, N.y * 0.5 + 0.5) + 0.07); gl_FragColor = vec4(sqrt(mix(c, uFogC, vF)), 1.0); }`}));return a.frustumCulled=!1,a.visible=!1,a}function rg({scene:i,M:e,world:t,camera:n}){let s=(F,X,G,k)=>`float big = fract(seed.x * 53.0); vec2 q = ${F===40?"around(seed.xz * 40.0)":`vec2(mod(seed.x * ${F}.0 - cameraPosition.x, ${F}.0) - ${F/2}.0 + cameraPosition.x, mod(seed.z * 120.0 - cameraPosition.z, 120.0) - 122.0 + cameraPosition.z)`}; float y = mod(seed.y * ${X}.0 - uTime * (14.0 + 5.0 * big), ${X}.0);
    float k = smoothstep(${G}, distance(q, cameraPosition.xz)) * step(seed.w, uRain) * (0.75 + 0.5 * big) * ${k}; vec3 p = position * vec3(0.15, 0.22 + 0.12 * fract(seed.z * 17.0), 0.15);
    mat2 spin = turn(seed.y * 40.0), tip = turn(-0.16 + (fract(seed.y * 37.0) - 0.5) * 1.1); p.xz = spin * p.xz; N.xz = spin * N.xz; p.xy = tip * p.xy; N.xy = tip * N.xy; w = vec3(q.x + y * 0.16, y, q.y) + p * k;`,r=Nf(e.crumb,190,s(40,16,"2.5, 6.0","1.0")),o=Nf(e.crumbFar,460,s(120,30,"28.0, 40.0","2.2")),a=Nf(e.splat,90,`float t = uTime * 1.15 + seed.x * 7.0, id = floor(t), f = floor(fract(t) * 11.0) / 11.0; vec2 h = fract(sin(vec2(dot(vec2(id, seed.x), vec2(12.7, 311.7)), dot(vec2(id, seed.z), vec2(26.9, 183.3)))) * 4375.85), q = around(h * vec2(40.0, ${sg}.0));
    float on = step(seed.w, uRain) * smoothstep(3.0, 6.0, distance(q, cameraPosition.xz)), out1 = f < 0.05 ? 0.45 : f < 0.14 ? 0.85 : 1.0, k = on * out1 * (1.0 - smoothstep(0.40, 0.88, f)) * (0.20 + 0.13 * fract(seed.y * 91.0)); float tall = f < 0.05 ? 2.6 : f < 0.14 ? 1.3 : 0.8;
    mat2 spin = turn(h.x * 40.0); vec3 p = position; p.xz = spin * p.xz; N.xz = spin * N.xz; w = vec3(q.x, 0.02, q.y) + vec3(p.x, p.y * tall, p.z) * k;`),l=new gt,u=nt({backdrop:!0,up:!0,round:!0,lump:.7,freq:.05,haze:.12,tint:[.33,.345,.43],glow:.03}),d=[],g=7,f=()=>(g=g*16807%2147483647)/2147483647;for(let[F,X,G,k]of[[215,33,1.75,.15],[170,32.5,1.6,.17],[128,31,1.35,.2]])for(let ae=-1.75+f()*.1;ae<1.75;ae+=k*(.85+.3*f())){let ce=F+f()*14,be=X+(f()-.5)*5;d.push({m:e[f()<.5?"cloud1Far":"cloud2Far"],x:Ml(ae)*ce,y:be,z:-tg(ae)*ce,s:G*(.85+.4*f()),r:-ae+(f()-.5)*.5,tint:.8+f()*.2})}let x=new ut(Ut(Yn(d)),u);x.frustumCulled=!1;let _={uDown:{value:0}},y=["bolt1","bolt2"].map(F=>new ut(Ut(e[F]),new Vn({uniforms:_,vertexShader:"attribute vec4 nrm; varying vec3 vN; varying float vH; void main(){ vH = position.y; vN = normalize(mat3(modelViewMatrix) * nrm.xyz); vec4 p = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * p; }",fragmentShader:"uniform float uDown; varying vec3 vN; varying float vH; void main(){ if (vH < 1.0 - uDown) discard; vec3 N = normalize(vN); float l = clamp(dot(N, vec3(-0.55, 0.45, 0.70)) * 0.75 + 0.25, 0.0, 1.0); gl_FragColor = vec4(mix(vec3(0.93, 0.58, 0.16), vec3(1.0, 0.93, 0.56), l), 1.0); }"}))),h=[r,o,a],c=new gt;c.add(...y),c.visible=!1,l.add(x,c),l.visible=!1,i.add(...h,l);for(let F of y)F.frustumCulled=!1;y.forEach(F=>{F.renderOrder=-8.4}),x.renderOrder=-8.3,a.renderOrder=-2,r.renderOrder=o.renderOrder=8;let v=12,w=6,S=nt({up:!0,round:!0,lump:.6,freq:.1,tint:[.98,.95,.94],glow:.16}),M=new Bi(Ut(e.cloud1Far),S,v);M.frustumCulled=!1,M.visible=!1,i.add(M);let b=new ln,m=Ji(),E=Ji(),T=new Un,P=Ji(0,1,0),U=(F,X)=>{let G=Ml(F*127.1+X*311.7)*43758.5;return G-Math.floor(G)},z=F=>{let X=Math.floor(-n.position.z/w)-1;for(let G=0;G<v;G++){let k=X+G,ae=(k%80+80)%80,ce=k%2?1:-1,be=k*w,j=ce*(11+9*U(ae,1))+1.8*Ml(F*.16+ae),ve=.22+.13*U(ae,2);M.setMatrixAt(G,b.compose(m.set(Wt(be)+j,ve*3.1+.2*Ml(F*.3+ae*2)+Jd(Wt(be)+j,-be,n.position),-be),T.setFromAxisAngle(P,U(ae,3)*6.28),E.set(ve*1.15,ve*1.45,ve*1.5)))}M.instanceMatrix.needsUpdate=!0},L=Ji(),I={kind:"sun",cloud:0,wet:0,mist:0,next:0,flash:9,boom:0},N=(F,X,G,k=0)=>{for(let be in ng)xt[be].value.lerpVectors(ig[be],ng[be],F),k&&xt[be].value.lerp(Uf[be],k);xt.uMist.value=k,xt.uSkyC.value.addScalar(X*.3),xt.uSunC.value.addScalar(X*.16),xt.uStorm.value=F,xt.uFlash.value=X,xt.uShade.value=(1-.55*F)*(1-.45*k),xt.uWet.value=G,u.uniforms.uGlow.value=.03+.22*X;let ae=1-.3*G;t.ground.uniforms.uTint.value.set(ae,ae*.99,1-.24*G);let ce=1-.5*F;t.clouds.uniforms.uTint.value.set(ce,ce,ce*1.04)},q=F=>{I.kind=F,I.mist=F==="fog"?1:0,I.wet=F==="rain"||F==="storm"?1:0,I.cloud=I.wet?F==="storm"?1:.78:0,I.next=3,I.flash=9,I.boom=0,t.rainy(I.wet>0),t.foggy(I.mist>0)};return{S:I,plan(F,X){if(!F)return q("sun");let G=ce=>je[ce]>0?(je[ce]--,!1):!X,k=G("dry");G("mist")?(je.mist=ff(),q("fog")):k?(je.dry=Cr()<.5?4:5,q(Cr()<.55?"rain":"storm")):q("sun"),yr()},go(F){ig=Gi[F].light,Uf.uFogC=Gi[F].mist||GM,xt.uSky.value=Gi[F].sky},force:q,clear(){N(0,0,0),fl(0)},step(F){if(I.flash+=F,I.kind==="storm"&&(I.next-=F)<=0){I.next=8+Cr()*7,I.flash=0,I.boom=.9+Cr()*.9,n.getWorldDirection(L);let ce=Math.atan2(L.x,-L.z)+(Cr()-.5)*.75,be=36,j=176,ve=be*(1.15+Cr()*.3),Te=Cr()<.5;c.position.set(Ml(ce)*j,-.075*j,-tg(ce)*j),c.rotation.y=-ce,c.scale.set(Cr()<.5?-ve:ve,be+.075*j-1,ve),y.forEach((Le,K)=>{Le.visible=K===0===Te})}I.boom>0&&(I.boom-=F)<=0&&ym(.9);let X=I.flash,G=X<.12?ah(X/.12):Math.exp(-(X-.12)*4.2);_.uDown.value=ah(X/.13)*(X<.5?1.1:HM(0,1.1*(1-ah((X-.5)/.3)))),N(ah(I.cloud),X<2?G:0,I.wet,I.mist),M.visible=I.mist>0,I.mist&&z(xt.uTime.value);let k=I.wet>0,ae=I.kind==="storm"?1:k?.7:0;for(let ce of h)ce.visible=k,ce.material.uniforms.uRain.value=ae;fl(ae),l.visible=k,k&&l.position.set(n.position.x,0,n.position.z),c.visible=X<1.6},get wet(){return I.wet},get rain(){return r},showAll(F){for(let X of[...h,M,l,c,...y])X.visible=F}}}var bt=i=>document.getElementById(i),Ff=i=>window.ASSETS&&window.ASSETS[i]||`${i}?v=${22}`,{min:kn,max:Kn,abs:Zt,sin:Ft,cos:Di,exp:pa,atan2:Sl,floor:Pr,PI:Qn,hypot:lh,random:wn}=Math,Mn=(i,e,t)=>i<e?e:i>t?t:i,Fn=(i,e,t)=>i+(e-i)*t,qi=(i,e)=>1-pa(-i*e),Ni=(i=0,e=0,t=0)=>new se(i,e,t);window.addEventListener("error",i=>{bt("stats").textContent=`problem: ${i.message} \xB7 v${22}`});window.addEventListener("unhandledrejection",i=>{bt("stats").textContent=`problem: ${i.reason&&i.reason.message||i.reason} \xB7 v${22}`});async function WM(){let i=bt("view"),e;try{e=new Lu({canvas:i,antialias:!0,powerPreference:"high-performance",stencil:!1})}catch{bt("loading").classList.add("no"),bt("stats").textContent=`no 3D \xB7 v${22} \xB7 ${navigator.userAgent}`;return}e.outputColorSpace=Br,e.setPixelRatio(1),e.setClearColor(15771752,1);let t=new kr,n=new li(46,16/9,.5,700);xt.uTex.value=Z0(),xt.uDent.value=J0(),xt.uBend.value=Zd;let s=C=>new Promise((ee,fe)=>new ka().load(Ff(C),ee,void 0,()=>fe(new Error(C)))),r=async C=>{if(window.ASSETS)return ku(Uint8Array.from(atob(window.ASSETS[C].split(",")[1]),fe=>fe.charCodeAt(0)).buffer);let ee=await fetch(Ff(C));if(!ee.ok)throw new Error(`${C} ${ee.status}`);return ku(await ee.arrayBuffer())},[o,a,l,u,d,g,f]=await Promise.all([r("models.bin"),r("garden.bin"),r("jungle.bin"),s("shadows.png"),s("shadows2.png"),s("shadows3.png"),s("shadows4.png")]),x={...o,...a,...l},_={};for(let C of["coin","coinFar","puff","loon"])_[C]=Ut(x[C]);let y=df(x);for(let C of sa)_[C]=y.get(C);let h=[rm(t,x,u),dm(t,x,g),pm(t,x,f)],c=h[0];t.add(em());let v=rg({scene:t,M:x,camera:n,world:{get ground(){return c.ground},get clouds(){return c.clouds},rainy:C=>c.rainy(C),foggy:C=>c.foggy(C)}}),w=nt({lump:.45,freq:.36,round:!0}),S=nt({lump:.4,freq:.7,round:!0}),M=new gt;M.name="ute",t.add(M);let b=gm(y,x),m=xm();m.set(je.ute);let E=[["panels","front"],["tray","back"]].map((C,ee)=>{let fe=new gt,Ne=new gt;return Ne.add(new ut(b[C[0]],m.mats[ee]),new ut(b[C[1]],w)),fe.add(Ne),M.add(fe),{g:fe,shell:Ne}}),T=E[1].shell,P=q0.map(([C,ee,fe],Ne)=>{let ye=new gt,lt=new ut(y.get("wheel"),S);return ye.position.set(C,ee,fe),ye.add(lt),E[Ne<2?0:1].g.add(ye),{hub:ye,w:lt}}),U=null,z=!1,L={get:(C,ee)=>(z&&U?U:y).get(C,ee)},I=hl(L,S),{root:N,chest:q,head:F,arms:X}=I;N.position.set(...Uu),T.add(N);let G=[.74,.7,.72],k=nt({lump:.4,freq:.7,round:!0,tint:G}),ae=hl(y,k,{seated:!0}),ce=Jm(y,E[0].shell,T),be=Zm(y);M.add(be.root);let j,ve=Uu,Te=!1,Le=()=>p.mode==="title"?je.toys:p.toys,K=C=>{Te=C,E.forEach(ee=>{ee.g.visible=!C}),be.root.visible=C,ve=C?Lf.mate:Uu,(C?be.deck:T).add(N),(C?be.deck:E[0].shell).add(ae.root),N.position.set(...ve),ae.root.position.set(...C?Lf.driver:[.44,.85,-.5]),ae.root.scale.setScalar(C?1:.82),k.uniforms.uTint.value.set(...C?[1,1,1]:G),ae.open=C,ae.look&&ae.wear(ae.look)},p={stage:"go",run:20,hat:null,lost:!1,y:0,vy:0,gap:0,shock:0,slowT:0,slowV:0,peek:0,dodge:1,wet:!1,plan:{hat:0,cut:1},tally:{},toys:[],mode:"title",s:20,o:0,vo:0,skid:0,drift:0,place:0,nose:0,tilt:0,speed:8,wheel:0,steer:0,yaw:0,lean:0,count:0,grab:0,party:0,view:0,time:0,camYaw:Si(20),puffT:0,face:.5,f:1,turn:0,spin:0,look:0,from0:0,swing:1,tapped:-9,whirl:0,quake:0,high:0,brace:!1,five:0,bump:0};K(!1);let me=C=>{if(C=C&&!!U,C!==z){z=C;for(let ee of sa)_[ee]=L.get(ee);_.mine=Wu(L,je.looks[0]),I.wear(je.looks[0]),j=void 0}},de=()=>{_.mine=Wu(L,je.looks[0]),I.wear(je.looks[0]),ae.wear(je.looks[1]),ae.arms.forEach((ee,fe)=>{let Ne=fe?1:-1;ee.quaternion.setFromUnitVectors(Ni(0,-1,0),Ni(-Ne*.06,-.16,-1).normalize())}),m.set(je.ute),ce.show(Le());let C=ls.find(ee=>ee.id===je.ute);be.colour([1,3,5].map(ee=>parseInt((C.id==="rainbow"?"#f07db0":C.c).slice(ee,ee+2),16))),j=void 0};de();let Ie=(()=>{let C=new Hn(qs.ute*2,qs.ute*2);C.rotateX(-Qn/2);let ee=C.attributes.uv;for(let Ne=0;Ne<4;Ne++)ee.setXY(Ne,ee.getX(Ne)/4,.75+ee.getY(Ne)/4);let fe=new ut(C,Nn(u,.66));return fe.position.y=.055,fe.renderOrder=-3,fe.material.depthTest=!1,fe.frustumCulled=!1,t.add(fe),fe})(),Ye=(()=>{let C=nl.ride,ee=new Hn(C*2,C*2),fe=Object.keys(nl).indexOf("ride"),Ne=ee.attributes.uv;ee.rotateX(-Qn/2);for(let lt=0;lt<4;lt++)Ne.setXY(lt,(fe%4+Ne.getX(lt))/4,(1-Pr(fe/4)+Ne.getY(lt))/2);let ye=new ut(ee,Nn(d,.66));return ye.position.y=.055,ye.renderOrder=-3,ye.material.depthTest=!1,ye.frustumCulled=!1,ye.visible=!1,t.add(ye),ye})(),Xe=new ut(y.get("gift"),S);Xe.visible=!1,M.add(Xe);for(let C of[M])C.traverse(ee=>{ee.frustumCulled=!1});let kt=14,Et=48,en=56,Oe=40,_e=56,we=(C,ee,fe)=>{let Ne=new Bi(C,ee,fe);return Ne.frustumCulled=!1,Ne.instanceMatrix.setUsage(wd),t.add(Ne),Ne},Ke=we(_.coin,nt({lump:.5,freq:.62,glow:.07}),Et),At=we(_.coinFar,Ke.material,Et),_t=nt({lump:.4,freq:.4,round:!0}),W=[null,[150,104,214],[84,156,226]].map(C=>we(C?y.get("loon",{pink:C}):_.loon,_t,6)),Xt=we(_.puff,nt({tint:[.8,.29,.12],lump:.6,freq:.32,glow:.12}),en),pt=we(Ut(x.crumb),nt({tint:[.93,.5,.012],lump:.8,freq:.3,glow:.12}),Oe),Ot=(()=>{let ee=new Uint8Array(4096);for(let Ne=0;Ne<1024;Ne++){let ye=lh(Ne%32-15.5,Pr(Ne/32)-15.5)/15.5;ee[Ne*4]=255*Mn(1-ye,0,1)**1.3*1,ee[Ne*4+3]=255}let fe=new ss(ee,32,32);return fe.magFilter=fe.minFilter=zn,fe.needsUpdate=!0,fe})(),Ce=new Hn(1,1);Ce.rotateX(-Qn/2);let Ht=we(Ce,Nn(Ot,.7),Et);Ht.position.y=.07,Ht.renderOrder=-3,Ht.material.depthTest=!1;let st=we(Ut(x.crumb),nt({tint:[.1,.31,.54],lump:.8,freq:.3,glow:.12}),_e),et=[],D=[],A=[],Z=[];for(let C=0;C<_e;C++)Z.push({t:9,life:1});for(let C=0;C<en;C++)D.push({t:9,life:1});for(let C=0;C<Oe;C++)A.push({t:9,life:1});p.hat=_.mine?"mine":null;let te={x:0,y:0,seen:!1},re={l:0,r:0},Ee=C=>Object.assign(C,{fly:-1,big:1,drop:1,pay:-1,dur:0,wait:0,gone:!!C.extra}),Ge=C=>p.s+C.run-p.run,oe=C=>(C.run-p.run)*p.f,Q=C=>C.kind==="high"||C.kind==="loon";function ze(){et.length=0;for(let ye=0;ye<kt;ye++)et.push(Ee({extra:!0,i:ye,run:0,o:0,y:1.35}));if(p.mode==="title")return;let C=ve[1]+3.5,ee=(ye,lt,Nt,Pt)=>et.push(Ee({i:et.length,run:ye,o:lt,y:Nt,kind:Pt})),fe=(ye,lt=ye)=>!If(p).some(Nt=>ye<Nt.at+13&&lt>Nt.at-13)&&!da.some(Nt=>ye<Nt.at+8&&lt>Nt.at-8),Ne=(ye,lt)=>ke.coinAt(ye)||3.4*Ft(lt*.95)+.9*Ft(lt*2.3);for(let ye=34,lt=0,Nt=0;ye<Wn-26;lt++){if(!fe(ye)){ye+=3,lt--;continue}if(p.mode==="drive"){ee(ye,Ne(ye,lt),1.35,"road"),ye+=17;continue}let Pt="ccaccl"[Nt%6],jt=!ke.busy(ye)&&fe(ye,ye+6);if(Nt++,Pt==="a"&&jt){let xn=p.mode==="both"?Mn(Ne(ye,lt),-2.2,2.2):0;[-.2,.15,-.2].forEach((an,Pn)=>ee(ye+Pn*2.7,xn+.25*(Pn-1),C+an,"high")),ye+=5.4+14}else Pt==="l"&&jt?(ee(ye,p.mode==="both"?Mn(Ne(ye,lt),-2.2,2.2):.3*Ft(lt),C+1.15,"loon"),ye+=15):p.mode==="both"?(ee(ye,Ne(ye,lt),1.35,"road"),ye+=14):(ee(ye,(lt%2?1:-1)*(3.3+2.9*Zt(Ft(lt*1.7))),1.9+1.7*Zt(Ft(lt*2.9+1)),"side"),ye+=13)}}function rt(C){p.place=C,xr(C),c=h[C],h.forEach(Ne=>{Ne.root.visible=Ne===c}),v.go(C),Xt.material.uniforms.uTint.value.set(...Gi[C].dust);let ee=document.documentElement.classList,fe=(C+1)%(je.found+1);h.forEach((Ne,ye)=>{ee.toggle("in"+ye,ye===C),ee.toggle("go"+ye,ye===fe)}),ee.toggle("found",je.found>0)}function B(C,ee=!1){let{hat:fe,lost:Ne}=p,ye=ee&&p.place<h.length-1;ee&&(je.place=ye?p.place+1:0,je.found=Kn(je.found,je.place),yr()),rt(je.place),p.paused=!1,p.mode=C,p.stage="go",document.body.className=C;let lt=C!=="title",Nt=ye?Te:p.next==="ride"||je.ride===0;ye||(p.rode=p.next==="ride",lt&&!Nt&&je.ride--),Nt!==Te&&K(Nt),p.riding=Nt,p.gift&&(p.gift=null,Xe.visible=!1),bt("prize").className="",bt("counter").classList.remove("full"),dt(),ye||(p.toys=[...je.toys]),ce.show(Le()),Object.assign(p,{s:lt?0:20,run:lt?0:20,o:0,vo:0,skid:0,drift:0,yaw:0,y:0,vy:0,gap:0,shock:0,slowT:0,peek:0,party:0,grab:0,nose:0,tilt:0,f:1,turn:0,spin:0,look:0,tapped:-9,whirl:0,quake:0,bump:0,brace:!1,chestT:0,target:null,hat:_.mine?"mine":null,lost:!1,view:lt?1:0,speed:lt?2:8,tally:{},plan:{hat:wn()<.6?0:1,cut:wn()<.4?0:1,bee:Pr(wn()*3),grub:Pr(wn()*3)}}),ye&&Object.assign(p,{hat:fe,lost:Ne}),ee&&(Object.assign(p,{y:10.5,vy:-1,party:1.6}),Tm()),p.camYaw=Si(p.s),lt&&p.next&&!Nt?v.force(p.next):v.plan(lt,Nt),lt&&(p.next=null,$e());for(let Pt of[D,A,Z])for(let jt of Pt)jt.t=9;ke&&ke.fresh(),De.price(0),Re.t=-1,Re.long=ot,O.pad=null,Ue(ye?p.count:0,!0),ze(),ft.fresh(),te.x=0,te.seen=!1,ge=null,M.visible=!0}let pe=(C,ee,fe)=>{C.style.transform=`translateY(${(100-96*kn(1,ee/fe)**.9).toFixed(1)}%)`},Pe=C=>{je.coins=Mn(je.coins+C,0,ro),yr(),pe(bt("heap2"),je.coins,ro)},Ue=(C,ee)=>{p.count=C,p.gift&&p.gift.t<1.3&&(C=dl),mo(bt("count"),C),pe(bt("heap"),C,dl);let fe=bt("counter");fe.classList.remove("bump"),fe.offsetWidth,C&&!ee&&fe.classList.add("bump")},De={travel(){he(()=>B(p.mode,!0),!0)},mateHead(C,ee){F.updateWorldMatrix(!0,!1),C.set(0,ee?0:.3,0).applyMatrix4(F.matrixWorld)},leap(C){Re.t=0,Re.got=!0,Re.kind=0,Re.long=Mn(C+ot/2,ot,1.9),Mf(),De.count("jump")},hang(C){Re.t>=0&&(Re.long=Kn(Re.long,Re.t+C+ot/2))},bump(){p.bump=14,p.speed=0,p.vy=3.4,p.y=Kn(p.y,.01),p.nose=.1,p.shock=.9,Ks()},slow(C,ee){p.slowV=C,p.slowT=ee},hop(C){p.vy=C,p.y=Kn(p.y,.01)},party(C){p.party=C},count(C){p.tally[C]=(p.tally[C]||0)+1},price(C){bt("price").style.display=C?"":"none",mo(bt("cost"),C)},spill(){let C=kn(5,p.count);if(!C){co();return}let ee=0;De.mateHead(Dn);for(let fe of We(C))Object.assign(Ee(fe),{gone:!1,run:p.run+14+ee*5,o:Mn(p.o*.5+(ee%2?1:-1)*(.6+wn()*2.4),-4,4),y:1.35,drop:0,wait:ee*.05,from:Dn.clone()}),ee++;Ue(p.count-ee),Pe(-ee),co(),Mm(ee)},pay(C,ee){let fe=0;De.mateHead(Dn);for(let Ne of We(C))Object.assign(Ee(Ne),{gone:!1,pay:0,wait:fe*.11,from:Dn.clone(),to:ee.clone()}),fe++;Ue(Kn(0,p.count-C)),Pe(-C)},treat(C,ee){let fe=0;for(let Ne of We(ee))Object.assign(Ee(Ne),{gone:!1,run:p.run,fly:0,dur:.45+fe*.16,from:Ni(C.x+(fe-(ee-1)/2)*.5,C.y+.3*(fe%2),C.z)}),fe++},puffs(C,ee){for(let fe of D){if(!ee)break;if(fe.t<fe.life)continue;ee--;let Ne=wn()*6.283;Object.assign(fe,{t:0,life:.7+wn()*.4,x:C.x+Di(Ne)*.4,y:.25,z:C.z+Ft(Ne)*.4,vx:Di(Ne)*3,vy:.8+wn(),vz:Ft(Ne)*3,size:.45+wn()*.4,r:wn()*6})}},drops(C,ee,fe,Ne){for(let ye of Z){if(!ee)break;if(ye.t<ye.life)continue;ee--;let lt=wn()*6.283,Nt=.4+wn()*.6;Object.assign(ye,{t:0,life:Ne?.45:.8,x:C.x,y:C.y,z:C.z,vx:Di(lt)*fe*Nt,vz:Ft(lt)*fe*Nt,vy:(Ne?1.6:3)+wn()*fe,size:(Ne?.1:.16)+wn()*.14})}},burst:(...C)=>qe(...C),hand:C=>C.copy(oi),ended(){let C=bt("won");C.innerHTML="",p.toys.forEach(ee=>{let fe=Ci.findIndex(ye=>ye.id===ee),Ne=document.createElement("i");Ne.style.backgroundPosition=`${fe%7*100/6}% ${Pr(fe/7)*100}%`,C.appendChild(Ne)}),bt("end").classList.toggle("loot",p.toys.length>0)}},We=C=>{let ee=et.filter(fe=>fe.extra&&fe.fly<0&&fe.pay<0&&fe.drop>=1);return[...ee.filter(fe=>fe.gone),...ee.filter(fe=>!fe.gone&&oe(fe)<-14)].slice(0,C)};function yt(C,ee){if(C.gone||C.fly>=0||C.drop<1)return;let fe=Ge(C);if(Q(C)&&De.count("high"),C.kind==="loon"){C.gone=!0,Kt.set(Wt(fe)+C.o,C.y,-fe),qe(Kt,16,5),Am(),De.treat(Kt.setY(C.y-1.2),2),De.count("pop");return}C.fly=0,C.dur=0,C.from=Ni(Wt(fe)+C.o,C.y,-fe),p.grab=.45,p.target=C,ee||Sr()}function Me(){let C=Ci.map(lt=>lt.id),ee=C.filter(lt=>!p.toys.includes(lt)),fe=ee.filter(lt=>!je.won.includes(lt)),Ne=fe.length&&wn()<.6?fe:ee.length?ee:C,ye=Ne[Pr(wn()*Ne.length)];je.won.includes(ye)||je.won.push(ye),p.toys.includes(ye)||p.toys.push(ye),p.gift={id:ye,t:0},Ue(Kn(0,p.count-dl),!0),yr(),bm(),bt("counter").classList.add("full")}function wt(C,ee){let fe=p.gift;if(!fe)return;let Ne=fe.t;fe.t+=C;let ye=fe.t,lt=Te?5.6:3.7,Nt=Pt=>Ne<Pt&&ye>=Pt;if(Nt(1.3)&&(bt("counter").classList.remove("full"),Ue(p.count,!0),De.party(3.2)),Xe.visible=ye>1&&ye<2.5,Xe.visible){let Pt=kn(1,(ye-1)/.45),jt=Kn(0,ye-1.45),xn=.22*pa(-jt*6)*Di(jt*24)*(ye>1.45?1:0),an=ye>2.25?1+(ye-2.25)*1.6:1;Xe.position.set(0,Fn(lt+7,lt,Pt*Pt),.6),Xe.scale.set(an*(1+xn*.6),an*(1-xn),an*(1+xn*.6)),Xe.rotation.set(0,.5,ye>1.6?.13*Ft((ye-1.6)*34)*kn(1,(ye-1.6)*2):0)}if(Nt(1.45)&&Wi(),Nt(2.5)){Xe.getWorldPosition(Dn),De.burst(Dn.clone(),40,8),wm(),lo(),ce.show(Le()),ce.pop(fe.id);let Pt=Ci.findIndex(jt=>jt.id===fe.id);bt("prize").firstElementChild.style.backgroundPosition=`${Pt%7*100/6}% ${Pr(Pt/7)*100}%`,bt("prize").className="on"}Nt(2.7)&&Ks(),ye>5.4&&(bt("prize").className="",p.gift=null)}function tt(C,ee){Ue(p.count+1),Pe(1),Yu(p.count-1),C.gone=!0,qe(ee,7,3),p.count>=dl&&!p.gift?Me():p.count%10===0&&(p.party=2.2,lo(),qe(ee,26,6))}function qe(C,ee,fe){for(let Ne of A){if(!ee)break;if(Ne.t<Ne.life)continue;ee--;let ye=wn()*6.283,lt=wn();Ne.t=0,Ne.life=.6+wn()*.5,Ne.x=C.x,Ne.y=C.y,Ne.z=C.z,Ne.vx=Di(ye)*fe*lt,Ne.vz=Ft(ye)*fe*lt-p.speed*p.f*.8,Ne.vy=2+wn()*fe,Ne.size=.12+wn()*.14}}let H=()=>{let C=null,ee=1,fe=Ni(),Ne=n.aspect;for(let ye of et){if(ye.gone||ye.fly>=0||ye.drop<1)continue;let lt=oe(ye),Nt=Ge(ye);if(lt>(v.S.mist?40:62)||lt<-9||(fe.set(Wt(Nt)+ye.o,ye.y+ea(Wt(Nt)+ye.o,-Nt,n.position),-Nt).project(n),fe.z>1||Zt(fe.x)>1.1))continue;let Pt=lh(n.position.x-Wt(Nt)-ye.o,n.position.z+Nt),jt=.6/(Pt*.4245),xn=lh((fe.x-te.x)*Ne,fe.y-te.y)/Kn(.17,jt*1.7);xn<ee&&(ee=xn,C=ye)}return C},ge=null,ie="remote",Ae=C=>{ie="remote",te.x=C.clientX/innerWidth*2-1,te.y=1-C.clientY/innerHeight*2,te.seen=te.steer=!0,re.l=re.r=0},Qe=window.PointerEvent?"pointer":"mouse";addEventListener(Qe+"move",Ae,{passive:!0}),addEventListener(Qe+"down",C=>{Ae(C),aa(),!(ct.S.on||p.paused)&&(C.target.closest&&C.target.closest("button")||ke.press(!0)||It("pointer"))});let Re={t:-1,kind:3,land:9,got:!1},ot=.9,Rt=1.55;function It(C){if(!(p.mode==="title"||p.stage!=="go"||p.paused||ct.S.on||p.tapBy!==C&&p.time-p.tapped<.3)){if(p.tapped=p.time,p.tapBy=C,ke.feed(oi)){p.grab=.35,p.target=null;return}if(C==="pointer"&&p.mode==="collect"){let ee=H();if(ee&&!Q(ee)){yt(ee);return}}Re.t<0&&(Re.t=0,Re.got=!1,Re.long=ot,Re.kind=(Re.kind+1)%4,Mf(),De.count("jump"))}}let V=1.5,le=()=>et.some(C=>!C.gone&&C.fly<0&&oe(C)<-5&&oe(C)>-170),ue=()=>p.mode!=="title"&&p.stage==="go"&&!p.paused&&!(p.turn>0)&&p.y<.2&&p.run<Wn-58&&!ke.cutting&&(p.f<0||p.run>14);function xe(){ue()&&(p.turn=V,p.from0=p.spin,p.swing=p.o*p.f>0?1:-1,te.steer=!1,te.x=0,Rm(),De.count("turn"))}bt("turn").onclick=()=>{xe(),bt("turn").blur()};let He="",$e=()=>{bt("about").textContent=p.next?`next drive: ${{fog:"fog",rain:"rain",storm:"thunderstorm",ride:"dinosaur ride"}[p.next]}`:He};bt("corner").onclick=()=>{if(p.mode!=="title"||vt)return;let C=[null,"fog","rain","storm","ride"];p.next=C[(C.indexOf(p.next||null)+1)%C.length],aa(),Js(),$e();let ee=p.next==="ride"||je.ride===0;ee!==Te&&(K(ee),p.riding=ee)};let dt=()=>{let C=p.mode!=="title"&&O.on;bt("tip").className=C?"on":"",p.tip=C?8:0},vt=!1,he=(C,ee)=>{vt||(vt=!0,ee||(aa(),Js(),C!=="title"&&Se()),bt("wipe").className="on",setTimeout(()=>{typeof C=="function"?C():B(C),setTimeout(()=>{bt("wipe").className="",vt=!1},90)},230))},Se=()=>{try{if(!document.fullscreenElement){let C=document.documentElement.requestFullscreen();C&&C.catch(()=>{})}}catch{}};bt("drive").onclick=()=>he("drive"),bt("collect").onclick=()=>he("collect"),bt("both").onclick=()=>he("both"),bt("build").onclick=bt("me").onclick=()=>he(()=>ct.open(p.mode==="drive"?1:0)),bt("home").onclick=()=>he("title"),bt("again").onclick=()=>{ke.choosing?he(p.mode):ke.poke()},bt("next").onclick=()=>{if(!ke.choosing||vt){ke.poke();return}Js(),ke.dive(),bt("next").blur()},bt("place").onclick=()=>he(()=>{je.place=(je.place+1)%(je.found+1),yr(),B("title")}),bt("pads").onclick=()=>{aa(),Js(),setTimeout(()=>{location.href=`pads.html?v=${22}`},150)};let Mt={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]},at=()=>ct.S.on||p.paused||p.mode==="title"||p.stage==="end",Lt=()=>{mf(!1,0),fl(0),pl(0)},Dt=C=>{C===!!p.paused||C&&(vt||ct.S.on||p.mode==="title"||p.stage==="end")||(p.paused=C,document.body.classList.toggle("paused",C),C?(Lt(),re.l=re.r=0):(te.seen=!1,document.activeElement&&document.activeElement.blur()),Js())};bt("onward").onclick=()=>Dt(!1),bt("home3").onclick=()=>he("title"),bt("halt").onclick=()=>Dt(!0),bt("me3").onclick=bt("me").onclick,addEventListener("keydown",C=>{let ee=Mt[C.key];if(C.key==="Enter"&&!at()&&!(document.activeElement&&document.activeElement.closest("button"))&&!C.repeat){C.preventDefault(),ke.press(!1)||It("key");return}if(ee){if(ee[1]>0&&!at()&&!C.repeat&&!(O.on&&Zt(O.y)>.3)&&xe(),C.preventDefault(),at()){ie="pad",C.repeat||R(...ee);return}ee[0]&&(ee[0]<0?re.l=1:re.r=1,C.repeat||ke.pick(ee[0]))}});function R(C,ee){let fe=document.activeElement,Ne=[...document.querySelectorAll("button")].filter(xn=>xn.offsetWidth&&getComputedStyle(xn).visibility!=="hidden"),ye=xn=>{let an=xn.getBoundingClientRect();return[an.left+an.width/2,an.top+an.height/2]};if(!Ne.includes(fe)){(ct.S.on?bt("shelf").firstChild:p.paused?bt("onward"):p.stage==="end"?bt("next"):C>0?bt("collect"):bt("drive")).focus({focusVisible:!0});return}let[lt,Nt]=ye(fe),Pt=null,jt=1e9;for(let xn of Ne){if(xn===fe)continue;let[an,Pn]=ye(xn),Ki=(an-lt)*C+(Pn-Nt)*ee,ds=Zt((an-lt)*ee)+Zt((Pn-Nt)*C);if(Ki<8||ds>Ki*2.2)continue;let js=Ki*(ds<(C?fe.offsetHeight:fe.offsetWidth)*.4?.4:1)+ds*1.8;js<jt&&(jt=js,Pt=xn)}Pt&&(Pt.focus({focusVisible:!0}),Sr())}let O={x:0,y:0,tilt:0,on:!1,down:!1,side:0,wait:0,back:!1,again:0,pad:null,pull:0},ne=()=>{let C=document.activeElement&&document.activeElement.closest("button");return C&&C.offsetWidth&&getComputedStyle(C).visibility!=="hidden"?C:null},Y=!1,J=()=>{let C=ie==="pad"&&at();if(C!==Y&&(Y=C,document.documentElement.classList.toggle("steer",C)),C&&!vt&&!ne()){let ee=ct.S.on?bt("shelf").firstChild:p.paused?bt("onward"):p.stage==="end"?bt("next"):bt("drive");ee&&ee.focus({focusVisible:!0})}};function Fe(C){if(J(),(O.wait-=C)>0)return;let ee=null,fe=0,Ne=0,ye=!1,lt=!1;try{for(let an of navigator.getGamepads?navigator.getGamepads():[])if(an&&an.connected&&an.axes.length>1&&an.buttons.length){let Pn=er=>!!(an.buttons[er]&&an.buttons[er].pressed),Ki=(Pn(15)?1:0)-(Pn(14)?1:0)||an.axes[0],ds=(Pn(13)?1:0)-(Pn(12)?1:0)||an.axes[1];ee=an;let js=p.mode==="both"&&!at();js&&O.pad===null&&(Zt(Ki)>.5||Zt(ds)>.5)&&(O.pad=an.index),(!js||O.pad===null||O.pad===an.index)&&(Zt(Ki)>Zt(fe)&&(fe=Ki),Zt(ds)>Zt(Ne)&&(Ne=ds)),ye=ye||Pn(0)||Pn(1)||Pn(2)||Pn(3),lt=lt||Pn(8)||Pn(9)||Pn(16)||Pn(17)||Pn(4)&&Pn(5)}}catch{ee=null}if(!!ee!==O.on&&(O.on=!!ee,document.documentElement.classList.toggle("pad",O.on),dt()),!ee){O.wait=.5,O.x=O.y=0,O.pad=null;return}O.y=Ne;let Nt=ie==="pad";(ye||lt||Zt(fe)>.5||Zt(Ne)>.5)&&(ie="pad"),O.x=Zt(fe)<.15?0:(fe-.15*Math.sign(fe))/.85;let Pt=Zt(Ne)>Zt(fe)&&Zt(Ne)>.6?Math.sign(Ne):0,jt=Pt?0:fe>.6?1:fe<-.6?-1:0,xn=(jt||Pt)&&(jt!==O.side||Pt!==O.tilt);if(xn?O.again=.45:(jt||Pt)&&at()&&(O.again-=C)<=0&&(O.again=.17,xn=!0),xn&&(at()?Nt&&ne()&&R(jt,Pt):jt&&p.stage!=="go"&&ke.pick(jt)),O.side=jt,O.tilt=Pt,Ne>.7&&Zt(fe)<.5&&!at()){let an=O.pull;O.pull+=C,an<.22&&O.pull>=.22&&xe()}else Ne<.4&&(O.pull=0);if(ye&&!O.down)if(aa(),at()){let an=ne();an&&Y&&an.click()}else ke.press(!1)||It("pad");O.down=ye,lt&&!O.back&&(ct.S.on?bt("done").click():p.stage==="end"?he("title"):Dt(!p.paused)),O.back=lt,J()}addEventListener("keyup",C=>{C.key==="ArrowLeft"&&(re.l=0),C.key==="ArrowRight"&&(re.r=0)}),addEventListener("contextmenu",C=>C.preventDefault());let Ze=[720,810,900,1080],Be=[24,25,30,48,50,60,72,75,90,100,120,144,165],Je=+new URLSearchParams(location.search).get("q")||0,mt=!1,ft={size:Ze.length-1,good:0,need:4,wait:30,hold:0,slow:0,sum:0,trial:null,n:0,t0:0,last:0,low:0,skip:2,fps:0,hz:60,work:0,gaps:[],fresh(){this.low=0,this.skip=2,this.slow=this.sum=0,this.trial&&(this.size=this.trial.from,this.trial=null,Ct())},to(C){this.size=C,this.slow=this.sum=this.good=0,this.skip=1,Ct()},tick(C,ee=0){if(!this.t0){this.t0=this.last=C;return}this.gaps.push(C-this.last),this.last=C,this.work+=ee,this.n++;let fe=C-this.t0;if(fe<1e3)return;this.fps=this.n*1e3/fe;let Ne=this.work/this.n,ye=this.gaps.sort((Pt,jt)=>Pt-jt),lt=1e3/ye[Pr(ye.length*.25)],Nt=Be.find(Pt=>Zt(Pt-lt)<Pt*.03);this.hz=Nt||Math.round(lt),this.n=0,this.t0=C,this.work=0,this.gaps.length=0,this.skip>0?this.skip--:((!this.low||this.fps<this.low)&&(this.low=this.fps),!Je&&!mt&&this.judge(this.fps)),bt("stats").textContent=`${Math.round(this.fps)} fps${this.low?` \xB7 lowest ${Math.round(this.low)}`:""} \xB7 ${i.height}p \xB7 screen ${this.hz} \xB7 work ${Ne.toFixed(1)} \xB7 v${22}`},judge(C){this.hold--;let ee=this.hz>=48&&this.hz<60?this.hz:60;if(this.trial){let fe=this.trial;if(fe.sum+=C,++fe.n<2)return;this.trial=null,fe.sum/2>fe.before+2.5?(this.need=kn(90,this.need*4),this.good=0):(this.hold=this.wait,this.wait=kn(600,this.wait*4),this.to(fe.from))}else C<ee*.9?(this.good=0,this.sum+=C,++this.slow>=2&&this.size>0&&this.hold<=0&&(this.trial={from:this.size,before:this.sum/this.slow,n:0,sum:0},this.to(Kn(0,this.size-(this.size===Ze.length-1?2:1))))):(this.slow=this.sum=0,C>ee*.95&&++this.good>=this.need&&this.size<Ze.length-1&&this.to(this.size+1))}};function Ct(){let C=innerWidth/innerHeight,ee=Math.round(innerHeight*(devicePixelRatio||1)),fe=Je||kn(mt?1440:Ze[ft.size],ee);e.setSize(Math.round(fe*C),fe,!1),n.aspect=C,n.fov=C<1.4?62:46,n.updateProjectionMatrix()}addEventListener("resize",Ct),Ct(),document.addEventListener("visibilitychange",()=>{vm(document.hidden),ft.n=0,ft.t0=0,ft.work=0,ft.gaps.length=0,ft.skip=2});let ct=eg({kit:y,near:{get:(C,ee,fe)=>(U||y).get(C,ee,fe)},blob:Ot,shadowMap:u,ute:M,paint:m,toys:ce,worn:Le,onCoins:()=>Pe(0),onDone:()=>he(()=>{let C=ct.S.hatWas,ee=je.looks[0];ct.close(),mt=!1,Jt&&(Jt.dispose(),Jt=null),ft.fresh(),Ct(),de();let fe=ee.hat+ee.dye;((p.mode==="title"||!p.lost)&&(p.hat==="mine"||!p.hat)||fe!==C)&&(p.hat=_.mine?"mine":null,p.lost=!1,ke.skipShop()),Ue(p.count,!0),Te!==p.riding&&K(p.riding),p.paused&&(vo(1e-4),Lt()),te.seen=!1,re.l=re.r=0,ch=performance.now()})}),Jt=null,cn=new ut(new Hn(2,2),new Vn({depthTest:!1,depthWrite:!1,uniforms:{map:{value:null}},vertexShader:"varying vec2 p; void main(){ p = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:"uniform sampler2D map; varying vec2 p; void main(){ gl_FragColor = vec4(texture2D(map, p).rgb, 1.0); }"}));cn.frustumCulled=!1,ct.paint=()=>{let C=i.width,ee=i.height;Jt?(Jt.width!==C||Jt.height!==ee)&&Jt.setSize(C,ee):(Jt=new vi(C,ee,{samples:4,minFilter:An,magFilter:An}),e.properties.get(Jt).__useRenderToTexture=!1),e.setRenderTarget(Jt),e.render(ct.scene,ct.camera),e.setRenderTarget(null),cn.material.uniforms.map.value=Jt.texture,e.render(cn,ct.camera)};let un=ct.open;ct.open=C=>{ct.S.hatWas=je.looks[0].hat+je.looks[0].dye,Lt(),v.clear(),xt.uHeave.value.set(0,0,0,0),xt.uSunDir.value.copy(sl),Te&&K(!1),Ye.visible=!1,un(C),mt=!0,ft.fresh(),Ct()};let ke=Wm({scene:t,M:x,geo:_,bigShadow:d,greenShadow:g,wildShadow:f,blob:Ot,G:p,ptr:te,camera:n,act:De}),Ve=new ln,mn=new Un,tn=new Un,Fs=new Ei,Dn=Ni(),_o=Ni(),oi=Ni(),Rn=Ni(),on=Ni(0,-1,0),Cn=Ni(),wi=Ni(),Sn=Ni(),Kt=Ni(),ni=(C,ee,fe,Ne,ye,lt,Nt,Pt,jt=0,xn=0,an=0)=>{C.setMatrixAt(ee,Ve.compose(Dn.set(fe,Ne,ye),mn.setFromEuler(Fs.set(jt,xn,an)),_o.set(lt,Nt,Pt)))},hs=C=>(C=Mn(C,0,1),C*C*(3-2*C)),og=C=>{let ee=Mn((C-.6)/.2,0,1),fe=Ft(ee*Qn);return{along:hs(C/.46),y:C<.3?5.7*Ft(C/.3*Qn/2):C<.6?Fn(5.7,2.3,((C-.3)/.3)**2):C<.8?2.3+.1*Ft(ee*38)*fe:Fn(2.3,-5.2,((C-.8)/.2)**2),pitch:C<.14?.5*hs(C/.14):Fn(.5,-Qn/2,hs((C-.14)/.38)),roll:.13*Ft(ee*32)*fe}},Of=.5;function vo(C){p.time+=C,xt.uTime.value=p.time,Fe(C);let ee=p.mode!=="title",fe=p.mode==="drive"||p.mode==="both",Ne=ke.leap(),ye=p.mode==="drive"?13:p.mode==="both"?10:p.mode==="collect"?8.5:8;p.slowT=Kn(0,p.slowT-C),p.shock=Kn(0,p.shock-C),p.wet&&(ye=kn(ye,8.5)),p.slowT>0&&(ye=kn(ye,p.slowV));let lt=ye;ee&&(ye=ke.speed(ye));let Nt=p.turn>0;Nt&&(ye=kn(ye,4.2)),p.speed+=(ye-p.speed)*qi(p.slowT>0||ye<lt?7:1.7,C),ye===0&&p.speed<.05&&(p.speed=0),p.bump>0&&(p.speed=0,p.bump=p.bump<.6?0:p.bump*pa(-4.6*C),p.bump||(p.nose=0)),Ne>=0&&(p.speed=0);let Pt=Ne>=0?og(Ne):null;Pt?p.from||(p.from={o:p.o,run:p.run}):p.from=null,Pt&&(p.vo=0,p.o=Fn(p.from.o,0,Pt.along));let jt=1.2*Ft(p.time*.5),xn=null;fe&&(p.mode==="drive"&&(re.l||re.r)&&p.stage==="go"&&(te.x=Mn(te.x+(re.r-re.l)*C*1.4,-.75,.75),te.seen=te.steer=!0),O.x?(xn=p.f*Math.sign(O.x)*Math.pow(Zt(O.x),1.4),jt=p.o+xn*3,te.steer=!1):p.mode==="drive"&&te.seen&&te.steer!==!1?jt=p.f*te.x*n.aspect*.4245*10.5/(1-Of):(jt=O.on?p.o:0,O.on&&(xn=0)),jt=Mn(jt,-ke.edge(-1),ke.edge(1)));let an=jt;ee&&(jt=ke.drift(jt));let Pn=fe&&p.stage==="go"&&jt===an,Ki=Math.sign(p.vo),ds=ee&&Pn?v.wet:0,js=Ki&&p.o*Ki>ke.edge(Ki)-.6?1:1-.62*ds,er;if(Pn&&xn!==null){let $=Mn(xn*6.5,(-ke.edge(-1)-p.o)*3,(ke.edge(1)-p.o)*3);er=($-p.vo)*(Zt($)<Zt(p.vo)?8:5)*js,p.skid=$-p.vo}else{let $=Pn?4.4:fe&&p.stage==="go"?6.5:2.4,Vt=(jt-p.o)*$/2;er=((Pn?Mn(Vt,-7.5,7.5):Vt)-p.vo)*2*$*js,p.skid=Mn(Vt,-7.5,7.5)-p.vo}let bl=p.f;Nt&&(p.turn=Kn(0,p.turn-C),p.spin=p.from0+p.swing*Qn*hs(1-p.turn/V),bl=Di(p.spin),p.f=bl<0?-1:1,er=0,p.skid=0,p.vo=-Ft(p.spin)*p.speed,jt=p.o,!p.turn&&Zt(p.spin)>4&&(p.look-=p.spin,p.spin=0)),p.look+=(p.spin-p.look)*qi(Nt?3.2:4.5,C),p.back=ee&&Di(p.look)<0,p.f<0&&!Nt&&(p.run<14||!et.some($=>!$.gone&&oe($)>-3&&oe($)<170))?(p.done1=(p.done1||0)+C)>.35&&(p.done1=0,xe()):p.done1=0,p.drift+=(Mn(p.skid*p.f*.055,-.26,.26)*ds-p.drift)*qi(6,C),p.vo=Mn(p.vo+er*C,-11,11),p.stage==="go"||Ne>=0?p.o+=p.vo*C:p.vo=0;{let $=(p.speed*bl-p.bump*p.f)*C;p.s+=$,p.run+=$}let Gf=p.s>$t?1:p.s<0?-1:0;if(Gf){let $=Gf*$t;p.s-=$,ee||(p.run-=$);for(let Vt of et)Vt.from&&(Vt.from.z+=$),Vt.to&&(Vt.to.z+=$);for(let Vt of[D,A,Z])for(let fn of Vt)fn.z+=$;ke.shift($)}(p.y>0||p.vy>0)&&(p.vy-=17*C,p.y+=p.vy*C,p.y<=0&&(p.y=0,p.vy<-2.4?(p.vy*=-.38,p.y=.01,Wi(),Zt(p.o)<pn&&!p.wet&&De.puffs(Kt.set(Wt(p.s)+p.o,0,-p.s+1),5)):p.vy=0));let Wf=Si(p.s),ma=Wt(p.s)+p.o,Ir=-p.s,ag=Sl(Wf*Kn(p.speed,1)+(Nt?0:p.f*p.vo),Kn(p.speed,1));p.yaw+=(ag-p.yaw)*qi(16,C),p.steer+=((Nt?-.55*p.swing:Mn(p.f*(jt-p.o)*.16+(Si(p.s+6*p.f)-Wf)*1.2,-.55,.55))-p.steer)*qi(18,C),p.lean+=((Nt?.08*p.swing*Ft(Qn*p.turn/V):Mn(-er*p.f*.0016,-.09,.09))-p.lean)*qi(9,C);let Xf=Zt(p.o)<pn-.6,uh=Xf?.012:.03,bn=p.time,wl=Pt?Pt.y+p.high*Pt.along:p.y,hh=Pt?Ir-Pt.along*(Wn-1.5-p.from.run):Ir,dh=Pt?Fn(ma,Wt(p.s+Wn-p.run),Pt.along):ma;M.visible=Ne<1,p.whirl=Kn(0,p.whirl-C);let ga=(p.spin-p.yaw-p.drift+4*Qn*(p.whirl>0?hs(1-p.whirl/1.5):0))*(Pt?1-Pt.along:1);M.position.set(dh,wl,hh),Pt?M.rotation.set(Pt.pitch,ga,Pt.roll,"YXZ"):(p.tilt+=((p.y>.02?p.nose:0)-p.tilt)*qi(11,C),M.rotation.set(Mn(p.vy*.02,-.12,.12)+p.tilt,ga,0,"YXZ")),Ie.position.set(dh-Ln[0]*wl*.6,.055,hh-Ln[2]*wl*.6),Ie.rotation.y=Ye.rotation.y=ga-(Di(p.spin)<0?Qn:0),Ye.position.copy(Ie.position),Ie.visible=Ne<.36&&!Te,Ye.visible=Ne<.36&&Te;let fh=kn(1,p.speed/6),lg=uh*(Ft(bn*21)+Ft(bn*33.7))*fh+.006*Ft(bn*40)+.012;for(let $ of E)$.shell.rotation.set(uh*.35*Ft(bn*17)*fh,0,-p.lean+uh*.4*Ft(bn*13.3)*fh),$.shell.position.y=lg+.9*Zt($.shell.rotation.z)+1.7*Zt($.shell.rotation.x);if(E[0].g.position.z=-p.gap,E[1].g.position.z=p.gap*.85,E[0].g.rotation.x=Mn(p.gap,-.2,1.3)*.14,E[1].g.rotation.x=-Mn(p.gap,-.2,1.3)*.12,M.scale.z=p.gap<0?1+p.gap:1,p.wheel-=p.speed*C/.52,P.forEach(($,Vt)=>{$.w.rotation.x=p.wheel,$.hub.rotation.y=Vt<2?-p.steer:0}),Te){let $=ke.friend,Vt=null;if($){let fn=Sl(-($.x-dh),-($.z-hh));Vt=Mn(Sl(Ft(fn-ga),Di(fn-ga)),-1.25,1.25)}be.root.rotation.z=-p.lean*1.2,be.root.position.y=Pt?-.9*Pt.along:0,be.step(C,bn,{speed:p.speed,steer:p.steer,up:wl,shock:p.shock>0,party:p.party>0,look:Vt,dive:Pt?Pt.along:0,low:!ee})&&ee&&Sm(p.foot=!p.foot),!p.rode&&p.run>240&&ee&&(p.rode=!0,je.ride=pf(),yr())}else ce.step(C,bn,p.speed,p.steer,Mn(-p.face,-1.2,1.2));wt(C,bn),p.tip>0&&(p.tip-=C)<=0&&(bt("tip").className="");let yo=p.grab>0&&p.target?p.target:null,qf=1e9;if(!yo&&ee)for(let $ of et){let Vt=oe($);!$.gone&&$.fly<0&&$.pay<0&&$.drop>=1&&Vt>-2&&Vt<26&&Vt<qf&&(qf=Vt,yo=$)}p.grab=Kn(0,p.grab-C),p.party=Kn(0,p.party-C),M.updateMatrixWorld();let Mo=.35*Ft(bn*.6),El=0,xa=0,cg=0;if(yo){let $=Ge(yo);Rn.set(Wt($)+yo.o,yo.y,-$),N.worldToLocal(Rn),Mo=Mn(Sl(Rn.x,-Rn.z+1.5)*1.15,-1.7,1.7),xa=Mn(1-(lh(Rn.x,Rn.z)-3)/14,.25,1),El=Mn((Rn.y-1)*.12,0,.5)}p.mode==="title"&&(Mo=Ft(bn*.7)*.5),ke.lookAtStall?(Mo=1.25,El=.15,xa=0):(p.stage==="chest"||p.stage==="open"||p.stage==="end")&&(Mo=0,xa=0),p.party>0&&(Mo=p.party>.5?Qn-.35:0),me(p.stage==="shop"),p.hat!==j&&(j=p.hat,I.setHat(p.hat?_[p.hat]:null,p.hat==="mine"?(Ri[je.looks[0].hat]||{}).over:mm(p.hat).over,p.hat==="mine"?(Ri[je.looks[0].hat]||{}).m:p.hat)),I.sway(bn,p.speed*.5),ae.head.rotation.y=Mn(-p.steer*.7,-.4,.4),p.face+=(Mo-p.face)*qi(p.party?7:8,C),q.rotation.y=-p.face,F.rotation.set(-El*.6,0,.05*Ft(bn*3)),I.legs.rotation.y=-p.face*.75;let Yf=0,Lr=0;Re.t>=0&&(Re.t+=C,Lr=kn(1,Re.t/Re.long),Yf=(Rt+.9*(Re.long-ot))*(1-Math.pow(Zt(2*Lr-1),2+2.4*(Re.long-ot))),Lr>=1&&(Re.t=-1,Re.land=0,Wi())),Re.land+=C,(p.party>0||p.stage!=="go")&&(Re.land=9);let ph=Re.t>=0&&Re.kind===1?-2*Qn*hs((Lr-.12)/.72):0,ug=Re.t>=0&&Re.kind===2?2*Qn*hs((Lr-.08)/.8):0,$f=Re.t>=0&&Re.kind===3?Ft(Lr*Qn):0,mh=Re.t>=0?-.1*Ft(kn(1,Lr*3)*Qn)-.2*$f:Re.land<.6?.2*pa(-Re.land*7)*Di(Re.land*22):0;N.rotation.set(ph,ug,.35*$f*Ft(bn*20)),N.scale.set(1+mh*.5,1-mh,1+mh*.5),N.position.z=ve[2]-1*Ft(ph),N.position.y=ve[1]+Yf+1*(1-Di(ph))+(p.party>0&&Re.t<0?Zt(Ft(bn*9))*.28:0)+(Te?0:Kn(0,T.position.y));let Tl=p.grab>0;X.forEach(($,Vt)=>{let fn=Vt?1:-1,Xn=Vt===1;cg=Xn,p.shock>0?Rn.set(fn*(.35+.1*Ft(bn*30)),1,-.1):Re.t>=0?Rn.set(fn*(Re.kind===0?1.1:Re.kind===3?.25:.45),Re.kind===3?.2:1,Re.kind===3?-.9:-.1):p.brace?Rn.set(fn*.16,1,.02):p.five===fn?Rn.set(fn*.95,.85+.12*Ft(bn*9),-.35):p.hold&&Xn?Rn.set(.42+.22*Ft(bn*9),1,-.25):p.party>0?Rn.set(fn*(.55+.25*Ft(bn*16)),1,.1):p.mode==="title"&&Xn?Rn.set(.75+.35*Ft(bn*7),1,-.2):Xn&&(xa>0||Tl)?Rn.set(.25,Fn(-.1,.75,Tl?1:xa)+El,Tl?-1.1:-.75):Rn.set(fn*.85,-.75+.08*Ft(bn*5),.15),tn.setFromUnitVectors(on,Rn.normalize()),$.quaternion.slerp(tn,qi(Tl?26:9,C))}),X[1].updateWorldMatrix(!0,!1),oi.set(0,-.55,0).applyMatrix4(X[1].matrixWorld),ge=p.mode==="collect"&&te.seen&&p.stage==="go"?H():null;let gh=p.camYaw-p.look,hg=Nt||Zt(p.spin-p.look)>.3,xh=[0,0,0],Yi=0,Zf=0,Jf=0;if(et.forEach($=>{if($.gone)return;let Vt=oe($);if($.fly<0&&$.pay<0&&$.drop>=1&&(Vt>95||Vt<(hg?-95:-12)))return;let fn=Ge($),Xn=Wt(fn)+$.o,fs=$.y+.12*Ft(bn*2.6+$.i),Qi=-fn,ii=1,bo=.55*Ft(bn*2.1+$.i*.8);if($.pay>=0){$.wait-=C,$.wait<0&&($.pay+=C/.55);let ai=kn(1,$.pay);Xn=Fn($.from.x,$.to.x,ai),fs=Fn($.from.y,$.to.y,ai)+Ft(ai*Qn)*1.6,Qi=Fn($.from.z,$.to.z,ai),ii=$.pay>0?.75:0,bo=ai*10,$.pay>=1&&($.pay=-1,$.gone=!0,ii=0)}else if($.drop<1){$.wait-=C,$.wait<0&&($.drop=kn(1,$.drop+C/.75));let ai=$.drop;Xn=Fn($.from.x,Xn,ai),Qi=Fn($.from.z,Qi,ai),fs=Fn($.from.y,$.y,ai)+Ft(ai*Qn)*3,ii=$.wait<0?kn(1,ai*8):0,bo=ai*12}else if($.fly<0){let ai=Re.t>=0&&p.stage==="go";(Q($)?ai&&Zt(Vt)<3.2&&Zt($.o-p.o)<4.2:fe&&p.stage==="go"&&Zt(Vt-.6)<2.3&&Zt($.o-p.o)<2.7)?yt($,!0):ai&&p.mode==="collect"&&!Q($)&&!Re.got&&Vt>-3&&Vt<10&&(Re.got=!0,yt($)),$.big+=(($===ge?1.4:p.mode==="collect"?1.12:1)-$.big)*qi(14,C),ii=p.mode==="title"?0:$.big*Mn((95-Zt(Vt))/15,0,1)}if($.fly>=0){let ai=$.from.distanceTo(oi);$.dur=$.dur&&$.fly>0?$.dur:Mn(ai*.018,.2,.5),$.fly+=C/$.dur;let _a=kn(1,$.fly),Il=_a*_a*(3-2*_a);Xn=Fn($.from.x,oi.x,Il),fs=Fn($.from.y,oi.y+.35,Il)+Ft(_a*Qn)*.8,Qi=Fn($.from.z,oi.z,Il),ii=Fn($.big,.55,Il),bo=_a*9,p.grab=Kn(p.grab,.1),p.target=$,$.fly>=1&&($.fly=-1,$.dur=0,tt($,oi),ii=0)}let tp=.22*Ft($.i*2.3),np=1+.045*Ft($.i*3.7);if(ii<.01||$.gone||Yi>=Et)return;let xg=Yi++,Sh=$.i%3;$.kind==="loon"?xh[Sh]<6&&ni(W[Sh],xh[Sh]++,Xn,fs,Qi,ii,ii,ii,.05*Ft(bn*1.7+$.i),bo*.6-gh,.1*Ft(bn*1.3+$.i*2)):$.fly<0&&Zt(Vt)>24?ni(At,Jf++,Xn,fs,Qi,ii,ii*np,ii,0,-gh+bo,tp):ni(Ke,Zf++,Xn,fs,Qi,ii,ii*np,ii,0,-gh+bo,tp);let ip=fs/Ln[1];ni(Ht,xg,Xn-Ln[0]*ip,0,Qi-Ln[2]*ip,1.5*ii,1,1.15*ii)}),W.forEach(($,Vt)=>{$.count=xh[Vt],$.instanceMatrix.needsUpdate=!0}),Ht.count=Yi,Ke.count=Zf,At.count=Jf,At.instanceMatrix.needsUpdate=Ke.instanceMatrix.needsUpdate=Ht.instanceMatrix.needsUpdate=!0,p.puffT-=C,p.puffT<=0&&v.wet>.35&&!p.wet&&p.speed>3&&p.y<.1&&Ne<0){p.puffT=.11-.07*kn(1,Zt(p.drift)*4),p.side=!p.side;let $=p.side?1:-1;De.drops(Kt.set(ma+$*1,.12,Ir+1.7*p.f),1,.9,!0)}if(p.puffT<=0&&Xf&&!p.wet&&p.speed>1&&p.y<.1&&Ne<0){p.puffT=(Nt?.14:.34)/p.speed,p.side=!p.side;let $=D.find(Vt=>Vt.t>=Vt.life);if($){let Vt=p.side?1:-1,fn=Di(p.yaw-p.spin),Xn=Ft(p.yaw-p.spin),fs=Vt*.98,Qi=1.75+wn()*.3;Object.assign($,{t:0,life:.75+wn()*.5,x:ma+fs*fn-Qi*Xn,y:.16,z:Ir+Qi*fn+fs*Xn,vx:Vt*(.9+wn()*1.9)+p.vo*.4,vy:.5+wn()*1,vz:-p.speed*bl*.8,size:.3+wn()*.32,r:wn()*6})}}Yi=0,D.forEach($=>{if($.t+=C,$.t>=$.life)return;let Vt=Yi++,fn=$.t/$.life,Xn=$.size*kn(1,fn*5)*(.45+fn*1.5)*kn(1,(1-fn)*2.2);$.vz*=pa(-1.5*C),$.vx*=pa(-1.2*C),$.x+=$.vx*C,$.y+=$.vy*C,$.z+=$.vz*C,ni(Xt,Vt,$.x,$.y,$.z,Xn,Xn*.86,Xn,$.r+fn*1.5,$.r,fn)}),Xt.count=Yi,Xt.instanceMatrix.needsUpdate=!0,Yi=0,A.forEach($=>{if($.t+=C,$.t>=$.life)return;let Vt=Yi++;$.vy-=9*C,$.x+=$.vx*C,$.y+=$.vy*C,$.z+=$.vz*C;let fn=$.size*kn(1,(1-$.t/$.life)*3);ni(pt,Vt,$.x,$.y,$.z,fn*1.25,fn*(.75+Vt%3*.15),fn,$.t*7,$.t*5,Vt)}),pt.count=Yi,pt.instanceMatrix.needsUpdate=!0,Yi=0,Z.forEach($=>{if($.t+=C,$.t>=$.life||$.y<0){$.t=9;return}let Vt=Yi++;$.vy-=12*C,$.x+=$.vx*C,$.y+=$.vy*C,$.z+=$.vz*C;let fn=$.size*kn(1,(1-$.t/$.life)*3);ni(st,Vt,$.x,$.y,$.z,fn,fn*1.25,fn,$.t*4,0,0)}),st.count=Yi,st.instanceMatrix.needsUpdate=!0;let _h=ke.step(C,bn);if(_h&&!p.wet&&ee&&$u(),p.wet=_h,_h&&p.speed>1&&(p.sprayT=(p.sprayT||0)-C)<0){p.sprayT=.045,p.side=!p.side;let $=p.side?1:-1;De.drops(Kt.set(ma+$*1.05,.15,Ir+(wn()-.4)*3),1,1.8)}let dg=(p.place<2?1:ee?.55:0)*Sl(p.f*(Wt(p.s+16*p.f)-Wt(p.s)),16);p.camYaw+=(dg-p.camYaw)*qi(3,C),p.view+=((ee?1:0)-p.view)*qi(2.6,C),Zt(p.view-(ee?1:0))<.002&&(p.view=ee?1:0);let tr=p.view,So=Te?1:0,fg=Fn(Qn+.86+(p.place===2?0:.1*Ft(bn*.25)),0,tr),Kf=Fn(10.4+2.6*So,9.3+2.4*So,tr)+Ft(tr*Qn)*2.5,pg=Fn(2.3+.5*So,4.7+2.1*So,tr),mg=Fn(1,Of,tr),Qf=Wt(p.s)+mg*p.o,vh=p.camYaw-p.look,jf=vh+fg;n.position.set(Qf-Ft(jf)*Kf,pg+.8*Ft(p.look)**2,Ir+Di(jf)*Kf);let ep=Fn(0,7,tr);Cn.set(Qf+Ft(vh)*ep,Fn(.1+1.1*So,1.15+.3*So,tr),Ir-Di(vh)*ep),n.lookAt(Cn);let yh=ee&&ke.camera(wi,Sn);if(p.peek+=((yh?1:0)-p.peek)*qi(ke.cutting?6:yh?2.6:3.2,C),!yh&&p.peek<.003&&(p.peek=0),p.peek>0){let $=p.peek*p.peek*(3-2*p.peek);n.position.lerp(wi,$),Cn.lerp(Sn,$)}p.place===2&&(p.quake=Kn(0,p.quake-C*1.6),n.position.y+=Ou(n.position.z)+.1*p.quake*Ft(bn*38),Cn.y+=Ou(Cn.z)+.55*tr*(1-p.peek)),n.lookAt(Cn),n.updateMatrixWorld();let Al=bt("hint"),Rl=ee&&ke.hint(Kt);Rl&&(Kt.y+=ea(Kt.x,Kt.z,n.position),Kt.project(n),Al.style.transform=`translate(${((Kt.x+1)/2*innerWidth).toFixed(1)}px, ${((1-Kt.y)/2*innerHeight).toFixed(1)}px)`),Rl!==Al.on&&(Al.on=Rl,Al.style.display=Rl?"block":"none");let gg=p.mode==="collect"||p.mode==="both",Cl=ee&&gg&&p.stage==="go"&&p.f>0&&!Nt&&Re.t<0&&(ke.hungry||(p.tally.high||0)<5&&et.some($=>!$.gone&&Q($)&&$.fly<0&&oe($)>-1&&oe($)<9&&Zt($.o-p.o)<4.2)),Pl=bt("tap");Cl&&(De.mateHead(Kt),Kt.y+=ea(Kt.x,Kt.z,n.position),Kt.project(n),Pl.style.transform=`translate(${((Kt.x+1)/2*innerWidth).toFixed(1)}px, ${((1-Kt.y)/2*innerHeight).toFixed(1)}px)`),Cl!==Pl.on&&(Pl.on=Cl,Pl.className=Cl?"on":"");let Mh=ee&&p.stage==="go"&&p.run<Wn-58&&!ke.cutting&&(p.f<0||Nt||p.run>14&&le());Mh!==p.able&&(p.able=Mh,document.body.classList.toggle("turnable",Mh)),c.update(p.s,n.position,bn,!ee,p.back),v.step(C),mf(ee&&Ne<0&&!Te,Mn(Zt(p.vo)/8,0,1))}for(let C of h)C.showAll(!0);K(!0),be.colour([24,154,148]),Xe.visible=!0,ce.show(Ci.map(C=>C.id)),vo(.016),E.forEach(C=>{C.g.visible=!0}),Ye.visible=Xe.visible=!0,ke.showAll(!0),v.showAll(!0);for(let C of[Ke,At,Ht,...W,Xt,pt,st])C.count=1;e.compile(t,n),e.render(t,n),un(0),ct.step(.016),M.visible=!0,e.compile(ct.scene,ct.camera),ct.paint(),ct.close(),Jt.dispose(),Jt=null,v.showAll(!1),p.riding=je.ride===0,K(p.riding),Xe.visible=!1,de(),Pe(0),Ue(0,!0),vo(.016);for(let C of h)C.showAll(!1);ke.showAll(!1),rt(je.place),p.camYaw=Si(p.s),ke.fresh(),v.force("sun"),vo(.016),document.body.className="title",bt("loading").remove();let ch=performance.now(),Bf=0;window.ASSETS||fetch(Ff("people.bin")).then(C=>C.ok?C.arrayBuffer():Promise.reject(C.status)).then(C=>{U=df(ku(C)),ct.redress()}).catch(()=>{});function kf(C){requestAnimationFrame(kf);let ee=Mn((C-ch)/1e3,.001,.05);ch=C;let fe=performance.now();ft.tick(C,Bf),ct.S.on?(Fe(ee),ct.step(ee),ct.paint()):p.paused?(Fe(ee),e.render(t,n)):(vo(ee),e.render(t,n)),Bf=performance.now()-fe}requestAnimationFrame(kf);let zf=e.getContext(),Hf=zf.getExtension("WEBGL_debug_renderer_info"),Vf=/Chrom(?:e|ium)\/(\d+)/.exec(navigator.userAgent);He=`${Vf?"Chromium "+Vf[1]:"browser ?"} \xB7 ${Hf?zf.getParameter(Hf.UNMASKED_RENDERER_WEBGL):"?"} \xB7 ${innerWidth}\xD7${innerHeight}`,$e(),window.__game={settle:rt,lands:h,mount:K,ride:be,toys:ce,spring:Re,tap:It,turnRound:xe,layCoins:ze,grabCoin:yt,coinS:Ge,ahead:oe,full:Me,gift:Xe,about:$e,get riding(){return Te},G:p,coins:et,renderer:e,stats:ft,ptr:te,camera:n,step:vo,scene:t,level:ke,go:B,act:De,choose:he,stick:O,builder:ct,saved:je,dress:de,buddy:I,driver:ae,weather:v},window.ASSETS||fetch("version.json?t="+Date.now(),{cache:"no-store"}).then(C=>C.json()).then(({version:C})=>{C!==22&&new URLSearchParams(location.search).get("v")!==String(C)&&location.replace(`?v=${C}`)}).catch(()=>{})}WM();})();
