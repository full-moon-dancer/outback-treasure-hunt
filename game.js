/* Includes three.js, MIT licence, https://threejs.org */
(()=>{var Ip=0,Qh=1,Lp=2;var Ha=1,Dp=2,Yo=3,ur=0,ai=1,Ss=2,Gr=0,$o=1,jh=2,ed=3,td=4,kc=5;var Wr=100,Np=101,Up=102,Fp=103,Op=104,Va=200,zc=201,Hc=202,Bp=203,nd=204,id=205,kp=206,zp=207,Hp=208,Vp=209,Gp=210,Wp=211,Xp=212,qp=213,Yp=214,ac=0,lc=1,cc=2,ko=3,uc=4,hc=5,dc=6,fc=7,sd=0,$p=1,Zp=2,bs=0,rd=1,od=2,ad=3,ld=4,cd=5,ud=6,hd=7;var dd=300,Ws=301,hr=302,Ga=303,Wa=304,rr=1e3,gs=1001,pc=1002,Tn=1003,Vc=1004;var fd=1005;var Bn=1006,Jp=1007;var ws=1008;var zi=1009,pd=1010,md=1011,Zo=1012,Gc=1013,rs=1014,Hi=1015,os=1016,Wc=1017,Xc=1018,Xr=1020,gd=35902,xd=35899,_d=1021,vd=1022,yi=1023,_s=1026,Es=1027,qc=1028,Yc=1029,dr=1030,$c=1031;var Zc=1033,Xa=33776,qa=33777,Ya=33778,$a=33779,Jc=35840,Kc=35841,Qc=35842,jc=35843,eu=36196,tu=37492,nu=37496,iu=37488,su=37489,Za=37490,ru=37491,ou=37808,au=37809,lu=37810,cu=37811,uu=37812,hu=37813,du=37814,fu=37815,pu=37816,mu=37817,gu=37818,xu=37819,_u=37820,vu=37821,yu=36492,Mu=36494,Su=36495,bu=36283,wu=36284,Ja=36285,Eu=36286;var wa=2300,mc=2301,sc=2302,qh=2303,Yh=2400,$h=2401,Zh=2402;var Kp=3200;var yd=0,Qp=1,Xs="",Oi="srgb",Br="srgb-linear",Ea="linear",xn="srgb";var rc=7680;var jp=519,e0=512,t0=513,n0=514,Md=515,i0=516,s0=517,Sd=518,bd=519,r0=35044,wd=35048;var Ed="300 es",Zi=2e3,Ta=2001;function _g(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var vg={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(vg.Float16Array=Float16Array);function yg(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function zo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function o0(){let i=zo("canvas");return i.style.display="block",i}var sp={},Ho=null;function Td(...i){let e="THREE."+i.shift();Ho?Ho("log",e,...i):console.log(e,...i)}function a0(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Bt(...i){i=a0(i);let e="THREE."+i.shift();if(Ho)Ho("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Ut(...i){i=a0(i);let e="THREE."+i.shift();if(Ho)Ho("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function xs(...i){let e=i.join(" ");e in sp||(sp[e]=!0,Bt(...i))}function l0(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var c0={[ac]:ac,[cc]:dc,[uc]:uc,[ko]:hc,[lc]:lc,[dc]:cc,[fc]:fc,[hc]:ko},vs=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},di=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var bh=Math.PI/180,gc=180/Math.PI;function Ka(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(di[i&255]+di[i>>8&255]+di[i>>16&255]+di[i>>24&255]+"-"+di[e&255]+di[e>>8&255]+"-"+di[e>>16&15|64]+di[e>>24&255]+"-"+di[t&63|128]+di[t>>8&255]+"-"+di[t>>16&255]+di[t>>24&255]+di[n&255]+di[n>>8&255]+di[n>>16&255]+di[n>>24&255]).toLowerCase()}function tn(i,e,t){return Math.max(e,Math.min(t,i))}function Mg(i,e){return(i%e+e)%e}function wh(i,e,t){return(1-t)*i+t*e}function Tu(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Ad(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Sg(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Ad(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function bg(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Ad(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Ld=class Ld{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=tn(this.x,e.x,t.x),this.y=tn(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=tn(this.x,e,t),this.y=tn(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(tn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(tn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Ld.prototype.isVector2=!0;var nn=Ld,Dn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],u=n[s+1],d=n[s+2],g=n[s+3],f=r[o+0],x=r[o+1],_=r[o+2],y=r[o+3];if(g!==y||l!==f||u!==x||d!==_){let h=l*f+u*x+d*_+g*y;h<0&&(f=-f,x=-x,_=-_,y=-y,h=-h);let c=1-a;if(h<.9995){let v=Math.acos(h),w=Math.sin(v);c=Math.sin(c*v)/w,a=Math.sin(a*v)/w,l=l*c+f*a,u=u*c+x*a,d=d*c+_*a,g=g*c+y*a}else{l=l*c+f*a,u=u*c+x*a,d=d*c+_*a,g=g*c+y*a;let v=1/Math.sqrt(l*l+u*u+d*d+g*g);l*=v,u*=v,d*=v,g*=v}}e[t]=l,e[t+1]=u,e[t+2]=d,e[t+3]=g}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],u=n[s+2],d=n[s+3],g=r[o],f=r[o+1],x=r[o+2],_=r[o+3];return e[t]=a*_+d*g+l*x-u*f,e[t+1]=l*_+d*f+u*g-a*x,e[t+2]=u*_+d*x+a*f-l*g,e[t+3]=d*_-a*g-l*f-u*x,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,u=a(n/2),d=a(s/2),g=a(r/2),f=l(n/2),x=l(s/2),_=l(r/2);switch(o){case"XYZ":this._x=f*d*g+u*x*_,this._y=u*x*g-f*d*_,this._z=u*d*_+f*x*g,this._w=u*d*g-f*x*_;break;case"YXZ":this._x=f*d*g+u*x*_,this._y=u*x*g-f*d*_,this._z=u*d*_-f*x*g,this._w=u*d*g+f*x*_;break;case"ZXY":this._x=f*d*g-u*x*_,this._y=u*x*g+f*d*_,this._z=u*d*_+f*x*g,this._w=u*d*g-f*x*_;break;case"ZYX":this._x=f*d*g-u*x*_,this._y=u*x*g+f*d*_,this._z=u*d*_-f*x*g,this._w=u*d*g+f*x*_;break;case"YZX":this._x=f*d*g+u*x*_,this._y=u*x*g+f*d*_,this._z=u*d*_-f*x*g,this._w=u*d*g-f*x*_;break;case"XZY":this._x=f*d*g-u*x*_,this._y=u*x*g-f*d*_,this._z=u*d*_+f*x*g,this._w=u*d*g+f*x*_;break;default:Bt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],u=t[2],d=t[6],g=t[10],f=n+a+g;if(f>0){let x=.5/Math.sqrt(f+1);this._w=.25/x,this._x=(d-l)*x,this._y=(r-u)*x,this._z=(o-s)*x}else if(n>a&&n>g){let x=2*Math.sqrt(1+n-a-g);this._w=(d-l)/x,this._x=.25*x,this._y=(s+o)/x,this._z=(r+u)/x}else if(a>g){let x=2*Math.sqrt(1+a-n-g);this._w=(r-u)/x,this._x=(s+o)/x,this._y=.25*x,this._z=(l+d)/x}else{let x=2*Math.sqrt(1+g-n-a);this._w=(o-s)/x,this._x=(r+u)/x,this._y=(l+d)/x,this._z=.25*x}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(tn(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,u=t._z,d=t._w;return this._x=n*d+o*a+s*u-r*l,this._y=s*d+o*l+r*a-n*u,this._z=r*d+o*u+n*l-s*a,this._w=o*d-n*a-s*l-r*u,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let u=Math.acos(a),d=Math.sin(u);l=Math.sin(l*u)/d,t=Math.sin(t*u)/d,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Dd=class Dd{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(rp.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(rp.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,u=2*(o*s-a*n),d=2*(a*t-r*s),g=2*(r*n-o*t);return this.x=t+l*u+o*g-a*d,this.y=n+l*d+a*u-r*g,this.z=s+l*g+r*d-o*u,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=tn(this.x,e.x,t.x),this.y=tn(this.y,e.y,t.y),this.z=tn(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=tn(this.x,e,t),this.y=tn(this.y,e,t),this.z=tn(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(tn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Eh.copy(this).projectOnVector(e),this.sub(Eh)}reflect(e){return this.sub(Eh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(tn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Dd.prototype.isVector3=!0;var ie=Dd,Eh=new ie,rp=new Dn,Nd=class Nd{constructor(e,t,n,s,r,o,a,l,u){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,u)}set(e,t,n,s,r,o,a,l,u){let d=this.elements;return d[0]=e,d[1]=s,d[2]=a,d[3]=t,d[4]=r,d[5]=l,d[6]=n,d[7]=o,d[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],u=n[1],d=n[4],g=n[7],f=n[2],x=n[5],_=n[8],y=s[0],h=s[3],c=s[6],v=s[1],w=s[4],S=s[7],M=s[2],b=s[5],m=s[8];return r[0]=o*y+a*v+l*M,r[3]=o*h+a*w+l*b,r[6]=o*c+a*S+l*m,r[1]=u*y+d*v+g*M,r[4]=u*h+d*w+g*b,r[7]=u*c+d*S+g*m,r[2]=f*y+x*v+_*M,r[5]=f*h+x*w+_*b,r[8]=f*c+x*S+_*m,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],u=e[7],d=e[8];return t*o*d-t*a*u-n*r*d+n*a*l+s*r*u-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],u=e[7],d=e[8],g=d*o-a*u,f=a*l-d*r,x=u*r-o*l,_=t*g+n*f+s*x;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/_;return e[0]=g*y,e[1]=(s*u-d*n)*y,e[2]=(a*n-s*o)*y,e[3]=f*y,e[4]=(d*t-s*l)*y,e[5]=(s*r-a*t)*y,e[6]=x*y,e[7]=(n*l-u*t)*y,e[8]=(o*t-n*r)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),u=Math.sin(r);return this.set(n*l,n*u,-n*(l*o+u*a)+o+e,-s*u,s*l,-s*(-u*o+l*a)+a+t,0,0,1),this}scale(e,t){return xs("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Th.makeScale(e,t)),this}rotate(e){return xs("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Th.makeRotation(-e)),this}translate(e,t){return xs("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Th.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Nd.prototype.isMatrix3=!0;var Ht=Nd,Th=new Ht,op=new Ht().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ap=new Ht().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function wg(){let i={enabled:!0,workingColorSpace:Br,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===xn&&(s.r=Vs(s.r),s.g=Vs(s.g),s.b=Vs(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===xn&&(s.r=Bo(s.r),s.g=Bo(s.g),s.b=Bo(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Xs?Ea:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Br]:{primaries:e,whitePoint:n,transfer:Ea,toXYZ:op,fromXYZ:ap,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Oi},outputColorSpaceConfig:{drawingBufferColorSpace:Oi}},[Oi]:{primaries:e,whitePoint:n,transfer:xn,toXYZ:op,fromXYZ:ap,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Oi}}}),i}var en=wg();function Vs(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Bo(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var bo,xc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{bo===void 0&&(bo=zo("canvas")),bo.width=e.width,bo.height=e.height;let s=bo.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=bo}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=zo("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Vs(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Vs(t[n]/255)*255):t[n]=Vs(t[n]);return{data:t,width:e.width,height:e.height}}else return Bt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Eg=0,Vo=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Eg++}),this.uuid=Ka(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Ah(s[o].image)):r.push(Ah(s[o]))}else r=Ah(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Ah(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?xc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Bt("Texture: Unable to serialize Texture."),{})}var Tg=0,Rh=new ie,_i=class i extends vs{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=gs,s=gs,r=Bn,o=ws,a=yi,l=zi,u=i.DEFAULT_ANISOTROPY,d=Xs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Tg++}),this.uuid=Ka(),this.name="",this.source=new Vo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=u,this.format=a,this.internalFormat=null,this.type=l,this.offset=new nn(0,0),this.repeat=new nn(1,1),this.center=new nn(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ht,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Rh).x}get height(){return this.source.getSize(Rh).y}get depth(){return this.source.getSize(Rh).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Bt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Bt(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==dd)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case rr:e.x=e.x-Math.floor(e.x);break;case gs:e.x=e.x<0?0:1;break;case pc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case rr:e.y=e.y-Math.floor(e.y);break;case gs:e.y=e.y<0?0:1;break;case pc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};_i.DEFAULT_IMAGE=null;_i.DEFAULT_MAPPING=dd;_i.DEFAULT_ANISOTROPY=1;var Ud=class Ud{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=tn(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,u=l[0],d=l[4],g=l[8],f=l[1],x=l[5],_=l[9],y=l[2],h=l[6],c=l[10];if(Math.abs(d-f)<.01&&Math.abs(g-y)<.01&&Math.abs(_-h)<.01){if(Math.abs(d+f)<.1&&Math.abs(g+y)<.1&&Math.abs(_+h)<.1&&Math.abs(u+x+c-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let w=(u+1)/2,S=(x+1)/2,M=(c+1)/2,b=(d+f)/4,m=(g+y)/4,E=(_+h)/4;return w>S&&w>M?w<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(w),s=b/n,r=m/n):S>M?S<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),n=b/s,r=E/s):M<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(M),n=m/r,s=E/r),this.set(n,s,r,t),this}let v=Math.sqrt((h-_)*(h-_)+(g-y)*(g-y)+(f-d)*(f-d));return Math.abs(v)<.001&&(v=1),this.x=(h-_)/v,this.y=(g-y)/v,this.z=(f-d)/v,this.w=Math.acos((u+x+c-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=tn(this.x,e.x,t.x),this.y=tn(this.y,e.y,t.y),this.z=tn(this.z,e.z,t.z),this.w=tn(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=tn(this.x,e,t),this.y=tn(this.y,e,t),this.z=tn(this.z,e,t),this.w=tn(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(tn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Ud.prototype.isVector4=!0;var wn=Ud,_c=class extends vs{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Bn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new wn(0,0,e,t),this.scissorTest=!1,this.viewport=new wn(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new _i({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Bn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=e,l.height=t,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Vo(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},vi=class extends _c{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Aa=class extends _i{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Tn,this.minFilter=Tn,this.wrapR=gs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var vc=class extends _i{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Tn,this.minFilter=Tn,this.wrapR=gs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Bc=class Bc{constructor(e,t,n,s,r,o,a,l,u,d,g,f,x,_,y,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,u,d,g,f,x,_,y,h)}set(e,t,n,s,r,o,a,l,u,d,g,f,x,_,y,h){let c=this.elements;return c[0]=e,c[4]=t,c[8]=n,c[12]=s,c[1]=r,c[5]=o,c[9]=a,c[13]=l,c[2]=u,c[6]=d,c[10]=g,c[14]=f,c[3]=x,c[7]=_,c[11]=y,c[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Bc().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/wo.setFromMatrixColumn(e,0).length(),r=1/wo.setFromMatrixColumn(e,1).length(),o=1/wo.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),u=Math.sin(s),d=Math.cos(r),g=Math.sin(r);if(e.order==="XYZ"){let f=o*d,x=o*g,_=a*d,y=a*g;t[0]=l*d,t[4]=-l*g,t[8]=u,t[1]=x+_*u,t[5]=f-y*u,t[9]=-a*l,t[2]=y-f*u,t[6]=_+x*u,t[10]=o*l}else if(e.order==="YXZ"){let f=l*d,x=l*g,_=u*d,y=u*g;t[0]=f+y*a,t[4]=_*a-x,t[8]=o*u,t[1]=o*g,t[5]=o*d,t[9]=-a,t[2]=x*a-_,t[6]=y+f*a,t[10]=o*l}else if(e.order==="ZXY"){let f=l*d,x=l*g,_=u*d,y=u*g;t[0]=f-y*a,t[4]=-o*g,t[8]=_+x*a,t[1]=x+_*a,t[5]=o*d,t[9]=y-f*a,t[2]=-o*u,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let f=o*d,x=o*g,_=a*d,y=a*g;t[0]=l*d,t[4]=_*u-x,t[8]=f*u+y,t[1]=l*g,t[5]=y*u+f,t[9]=x*u-_,t[2]=-u,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let f=o*l,x=o*u,_=a*l,y=a*u;t[0]=l*d,t[4]=y-f*g,t[8]=_*g+x,t[1]=g,t[5]=o*d,t[9]=-a*d,t[2]=-u*d,t[6]=x*g+_,t[10]=f-y*g}else if(e.order==="XZY"){let f=o*l,x=o*u,_=a*l,y=a*u;t[0]=l*d,t[4]=-g,t[8]=u*d,t[1]=f*g+y,t[5]=o*d,t[9]=x*g-_,t[2]=_*g-x,t[6]=a*d,t[10]=y*g+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Ag,e,Rg)}lookAt(e,t,n){let s=this.elements;return Ui.subVectors(e,t),Ui.lengthSq()===0&&(Ui.z=1),Ui.normalize(),tr.crossVectors(n,Ui),tr.lengthSq()===0&&(Math.abs(n.z)===1?Ui.x+=1e-4:Ui.z+=1e-4,Ui.normalize(),tr.crossVectors(n,Ui)),tr.normalize(),Ll.crossVectors(Ui,tr),s[0]=tr.x,s[4]=Ll.x,s[8]=Ui.x,s[1]=tr.y,s[5]=Ll.y,s[9]=Ui.y,s[2]=tr.z,s[6]=Ll.z,s[10]=Ui.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],u=n[12],d=n[1],g=n[5],f=n[9],x=n[13],_=n[2],y=n[6],h=n[10],c=n[14],v=n[3],w=n[7],S=n[11],M=n[15],b=s[0],m=s[4],E=s[8],T=s[12],P=s[1],U=s[5],H=s[9],D=s[13],I=s[2],N=s[6],Y=s[10],F=s[14],X=s[3],V=s[7],z=s[11],oe=s[15];return r[0]=o*b+a*P+l*I+u*X,r[4]=o*m+a*U+l*N+u*V,r[8]=o*E+a*H+l*Y+u*z,r[12]=o*T+a*D+l*F+u*oe,r[1]=d*b+g*P+f*I+x*X,r[5]=d*m+g*U+f*N+x*V,r[9]=d*E+g*H+f*Y+x*z,r[13]=d*T+g*D+f*F+x*oe,r[2]=_*b+y*P+h*I+c*X,r[6]=_*m+y*U+h*N+c*V,r[10]=_*E+y*H+h*Y+c*z,r[14]=_*T+y*D+h*F+c*oe,r[3]=v*b+w*P+S*I+M*X,r[7]=v*m+w*U+S*N+M*V,r[11]=v*E+w*H+S*Y+M*z,r[15]=v*T+w*D+S*F+M*oe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],u=e[13],d=e[2],g=e[6],f=e[10],x=e[14],_=e[3],y=e[7],h=e[11],c=e[15],v=l*x-u*f,w=a*x-u*g,S=a*f-l*g,M=o*x-u*d,b=o*f-l*d,m=o*g-a*d;return t*(y*v-h*w+c*S)-n*(_*v-h*M+c*b)+s*(_*w-y*M+c*m)-r*(_*S-y*b+h*m)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],a=e[9],l=e[2],u=e[6],d=e[10];return t*(o*d-a*u)-n*(r*d-a*l)+s*(r*u-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],u=e[7],d=e[8],g=e[9],f=e[10],x=e[11],_=e[12],y=e[13],h=e[14],c=e[15],v=t*a-n*o,w=t*l-s*o,S=t*u-r*o,M=n*l-s*a,b=n*u-r*a,m=s*u-r*l,E=d*y-g*_,T=d*h-f*_,P=d*c-x*_,U=g*h-f*y,H=g*c-x*y,D=f*c-x*h,I=v*D-w*H+S*U+M*P-b*T+m*E;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let N=1/I;return e[0]=(a*D-l*H+u*U)*N,e[1]=(s*H-n*D-r*U)*N,e[2]=(y*m-h*b+c*M)*N,e[3]=(f*b-g*m-x*M)*N,e[4]=(l*P-o*D-u*T)*N,e[5]=(t*D-s*P+r*T)*N,e[6]=(h*S-_*m-c*w)*N,e[7]=(d*m-f*S+x*w)*N,e[8]=(o*H-a*P+u*E)*N,e[9]=(n*P-t*H-r*E)*N,e[10]=(_*b-y*S+c*v)*N,e[11]=(g*S-d*b-x*v)*N,e[12]=(a*T-o*U-l*E)*N,e[13]=(t*U-n*T+s*E)*N,e[14]=(y*w-_*M-h*v)*N,e[15]=(d*M-g*w+f*v)*N,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,u=r*o,d=r*a;return this.set(u*o+n,u*a-s*l,u*l+s*a,0,u*a+s*l,d*a+n,d*l-s*o,0,u*l-s*a,d*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,u=r+r,d=o+o,g=a+a,f=r*u,x=r*d,_=r*g,y=o*d,h=o*g,c=a*g,v=l*u,w=l*d,S=l*g,M=n.x,b=n.y,m=n.z;return s[0]=(1-(y+c))*M,s[1]=(x+S)*M,s[2]=(_-w)*M,s[3]=0,s[4]=(x-S)*b,s[5]=(1-(f+c))*b,s[6]=(h+v)*b,s[7]=0,s[8]=(_+w)*m,s[9]=(h-v)*m,s[10]=(1-(f+y))*m,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=wo.set(s[0],s[1],s[2]).length(),a=wo.set(s[4],s[5],s[6]).length(),l=wo.set(s[8],s[9],s[10]).length();r<0&&(o=-o),ji.copy(this);let u=1/o,d=1/a,g=1/l;return ji.elements[0]*=u,ji.elements[1]*=u,ji.elements[2]*=u,ji.elements[4]*=d,ji.elements[5]*=d,ji.elements[6]*=d,ji.elements[8]*=g,ji.elements[9]*=g,ji.elements[10]*=g,t.setFromRotationMatrix(ji),n.x=o,n.y=a,n.z=l,this}makePerspective(e,t,n,s,r,o,a=Zi,l=!1){let u=this.elements,d=2*r/(t-e),g=2*r/(n-s),f=(t+e)/(t-e),x=(n+s)/(n-s),_,y;if(l)_=r/(o-r),y=o*r/(o-r);else if(a===Zi)_=-(o+r)/(o-r),y=-2*o*r/(o-r);else if(a===Ta)_=-o/(o-r),y=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return u[0]=d,u[4]=0,u[8]=f,u[12]=0,u[1]=0,u[5]=g,u[9]=x,u[13]=0,u[2]=0,u[6]=0,u[10]=_,u[14]=y,u[3]=0,u[7]=0,u[11]=-1,u[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=Zi,l=!1){let u=this.elements,d=2/(t-e),g=2/(n-s),f=-(t+e)/(t-e),x=-(n+s)/(n-s),_,y;if(l)_=1/(o-r),y=o/(o-r);else if(a===Zi)_=-2/(o-r),y=-(o+r)/(o-r);else if(a===Ta)_=-1/(o-r),y=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return u[0]=d,u[4]=0,u[8]=0,u[12]=f,u[1]=0,u[5]=g,u[9]=0,u[13]=x,u[2]=0,u[6]=0,u[10]=_,u[14]=y,u[3]=0,u[7]=0,u[11]=0,u[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};Bc.prototype.isMatrix4=!0;var an=Bc,wo=new ie,ji=new an,Ag=new ie(0,0,0),Rg=new ie(1,1,1),tr=new ie,Ll=new ie,Ui=new ie,lp=new an,cp=new Dn,Ei=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],u=s[5],d=s[9],g=s[2],f=s[6],x=s[10];switch(t){case"XYZ":this._y=Math.asin(tn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-d,x),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,u),this._z=0);break;case"YXZ":this._x=Math.asin(-tn(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(a,x),this._z=Math.atan2(l,u)):(this._y=Math.atan2(-g,r),this._z=0);break;case"ZXY":this._x=Math.asin(tn(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-g,x),this._z=Math.atan2(-o,u)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-tn(g,-1,1)),Math.abs(g)<.9999999?(this._x=Math.atan2(f,x),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,u));break;case"YZX":this._z=Math.asin(tn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,u),this._y=Math.atan2(-g,r)):(this._x=0,this._y=Math.atan2(a,x));break;case"XZY":this._z=Math.asin(-tn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,u),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-d,x),this._y=0);break;default:Bt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return lp.makeRotationFromQuaternion(e),this.setFromRotationMatrix(lp,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return cp.setFromEuler(this),this.setFromQuaternion(cp,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ei.DEFAULT_ORDER="XYZ";var Ra=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Cg=0,up=new ie,Eo=new Dn,Os=new an,Dl=new ie,_a=new ie,Pg=new ie,Ig=new Dn,hp=new ie(1,0,0),dp=new ie(0,1,0),fp=new ie(0,0,1),pp={type:"added"},Lg={type:"removed"},To={type:"childadded",child:null},Ch={type:"childremoved",child:null},Ph=!0,Ih=!0,ys=class i extends vs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Cg++}),this.uuid=Ka(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new ie,t=new Ei,n=new Dn,s=new ie(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new an},normalMatrix:{value:new Ht}}),this.matrix=new an,this.matrixWorld=new an,this.matrixAutoUpdate=Ph,this.matrixWorldAutoUpdate=Ih,this.matrixWorldNeedsUpdate=!1,this.layers=new Ra,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Eo.setFromAxisAngle(e,t),this.quaternion.multiply(Eo),this}rotateOnWorldAxis(e,t){return Eo.setFromAxisAngle(e,t),this.quaternion.premultiply(Eo),this}rotateX(e){return this.rotateOnAxis(hp,e)}rotateY(e){return this.rotateOnAxis(dp,e)}rotateZ(e){return this.rotateOnAxis(fp,e)}translateOnAxis(e,t){return up.copy(e).applyQuaternion(this.quaternion),this.position.add(up.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(hp,e)}translateY(e){return this.translateOnAxis(dp,e)}translateZ(e){return this.translateOnAxis(fp,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Os.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Dl.copy(e):Dl.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),_a.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Os.lookAt(_a,Dl,this.up):Os.lookAt(Dl,_a,this.up),this.quaternion.setFromRotationMatrix(Os),s&&(Os.extractRotation(s.matrixWorld),Eo.setFromRotationMatrix(Os),this.quaternion.premultiply(Eo.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ut("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(pp),To.child=e,this.dispatchEvent(To),To.child=null):Ut("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Lg),Ch.child=e,this.dispatchEvent(Ch),Ch.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Os.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Os.multiply(e.parent.matrixWorld)),e.applyMatrix4(Os),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(pp),To.child=e,this.dispatchEvent(To),To.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_a,e,Pg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_a,Ig,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let u=0,d=l.length;u<d;u++){let g=l[u];r(e.shapes,g)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,u=this.material.length;l<u;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),u=o(e.textures),d=o(e.images),g=o(e.shapes),f=o(e.skeletons),x=o(e.animations),_=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),u.length>0&&(n.textures=u),d.length>0&&(n.images=d),g.length>0&&(n.shapes=g),f.length>0&&(n.skeletons=f),x.length>0&&(n.animations=x),_.length>0&&(n.nodes=_)}return n.object=s,n;function o(a){let l=[];for(let u in a){let d=a[u];delete d.metadata,l.push(d)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return xs('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ph}static set DEFAULT_MATRIX_AUTO_UPDATE(e){xs('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ph=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return xs('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ih}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){xs('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ih=e}};ys.DEFAULT_UP=new ie(0,1,0);var dt=class extends ys{constructor(){super(),this.isGroup=!0,this.type="Group"}},Dg={type:"move"},Go=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new dt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new dt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new ie,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new ie),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new dt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new ie,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new ie,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,u=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(u&&e.hand){o=!0;for(let y of e.hand.values()){let h=t.getJointPose(y,n),c=this._getHandJoint(u,y);h!==null&&(c.matrix.fromArray(h.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,c.jointRadius=h.radius),c.visible=h!==null}let d=u.joints["index-finger-tip"],g=u.joints["thumb-tip"],f=d.position.distanceTo(g.position),x=.02,_=.005;u.inputState.pinching&&f>x+_?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!u.inputState.pinching&&f<=x-_&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Dg)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),u!==null&&(u.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new dt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},u0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},es={h:0,s:0,l:0},Dr={h:0,s:0,l:0};function Lh(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var un=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Oi){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,en.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=en.workingColorSpace){return this.r=e,this.g=t,this.b=n,en.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=en.workingColorSpace){if(e=Mg(e,1),t=tn(t,0,1),n=tn(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Lh(o,r,e+1/3),this.g=Lh(o,r,e),this.b=Lh(o,r,e-1/3)}return en.colorSpaceToWorking(this,s),this}setStyle(e,t=Oi){function n(r){r!==void 0&&parseFloat(r)<1&&Bt("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Bt("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);Bt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Oi){let n=u0[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Bt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Vs(e.r),this.g=Vs(e.g),this.b=Vs(e.b),this}copyLinearToSRGB(e){return this.r=Bo(e.r),this.g=Bo(e.g),this.b=Bo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Oi){return en.workingToColorSpace(fi.copy(this),e),Math.round(tn(fi.r*255,0,255))*65536+Math.round(tn(fi.g*255,0,255))*256+Math.round(tn(fi.b*255,0,255))}getHexString(e=Oi){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=en.workingColorSpace){en.workingToColorSpace(fi.copy(this),t);let n=fi.r,s=fi.g,r=fi.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,u,d=(a+o)/2;if(a===o)l=0,u=0;else{let g=o-a;switch(u=d<=.5?g/(o+a):g/(2-o-a),o){case n:l=(s-r)/g+(s<r?6:0);break;case s:l=(r-n)/g+2;break;case r:l=(n-s)/g+4;break}l/=6}return e.h=l,e.s=u,e.l=d,e}getRGB(e,t=en.workingColorSpace){return en.workingToColorSpace(fi.copy(this),t),e.r=fi.r,e.g=fi.g,e.b=fi.b,e}getStyle(e=Oi){en.workingToColorSpace(fi.copy(this),e);let t=fi.r,n=fi.g,s=fi.b;return e!==Oi?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(es),this.setHSL(es.h+e,es.s+t,es.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(es),e.getHSL(Dr),es.s===0&&(es.h=Dr.h),Dr.s===0&&(Dr.h=es.h);let n=wh(es.h,Dr.h,t),s=wh(es.s,Dr.s,t),r=wh(es.l,Dr.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},fi=new un;un.NAMES=u0;var kr=class extends ys{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ei,this.environmentIntensity=1,this.environmentRotation=new Ei,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},ts=new ie,Bs=new ie,Dh=new ie,ks=new ie,Ao=new ie,Ro=new ie,mp=new ie,Nh=new ie,Uh=new ie,Fh=new ie,Oh=new wn,Bh=new wn,kh=new wn,Ca=class i{constructor(e=new ie,t=new ie,n=new ie){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),ts.subVectors(e,t),s.cross(ts);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){ts.subVectors(s,t),Bs.subVectors(n,t),Dh.subVectors(e,t);let o=ts.dot(ts),a=ts.dot(Bs),l=ts.dot(Dh),u=Bs.dot(Bs),d=Bs.dot(Dh),g=o*u-a*a;if(g===0)return r.set(0,0,0),null;let f=1/g,x=(u*l-a*d)*f,_=(o*d-a*l)*f;return r.set(1-x-_,_,x)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,ks)===null?!1:ks.x>=0&&ks.y>=0&&ks.x+ks.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,ks)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ks.x),l.addScaledVector(o,ks.y),l.addScaledVector(a,ks.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return Oh.setScalar(0),Bh.setScalar(0),kh.setScalar(0),Oh.fromBufferAttribute(e,t),Bh.fromBufferAttribute(e,n),kh.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Oh,r.x),o.addScaledVector(Bh,r.y),o.addScaledVector(kh,r.z),o}static isFrontFacing(e,t,n,s){return ts.subVectors(n,t),Bs.subVectors(e,t),ts.cross(Bs).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ts.subVectors(this.c,this.b),Bs.subVectors(this.a,this.b),ts.cross(Bs).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;Ao.subVectors(s,n),Ro.subVectors(r,n),Nh.subVectors(e,n);let l=Ao.dot(Nh),u=Ro.dot(Nh);if(l<=0&&u<=0)return t.copy(n);Uh.subVectors(e,s);let d=Ao.dot(Uh),g=Ro.dot(Uh);if(d>=0&&g<=d)return t.copy(s);let f=l*g-d*u;if(f<=0&&l>=0&&d<=0&&l-d>0)return o=l/(l-d),t.copy(n).addScaledVector(Ao,o);Fh.subVectors(e,r);let x=Ao.dot(Fh),_=Ro.dot(Fh);if(_>=0&&x<=_)return t.copy(r);let y=x*u-l*_;if(y<=0&&u>=0&&_<=0)return a=u/(u-_),t.copy(n).addScaledVector(Ro,a);let h=d*_-x*g;if(h<=0&&g-d>=0&&x-_>=0)return mp.subVectors(r,s),a=(g-d)/(g-d+(x-_)),t.copy(s).addScaledVector(mp,a);let c=1/(h+y+f);return o=y*c,a=f*c,t.copy(n).addScaledVector(Ao,o).addScaledVector(Ro,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Ms=class{constructor(e=new ie(1/0,1/0,1/0),t=new ie(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ns.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ns.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ns.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,ns):ns.fromBufferAttribute(r,o),ns.applyMatrix4(e.matrixWorld),this.expandByPoint(ns);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Nl.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Nl.copy(n.boundingBox)),Nl.applyMatrix4(e.matrixWorld),this.union(Nl)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,ns),ns.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(va),Ul.subVectors(this.max,va),Co.subVectors(e.a,va),Po.subVectors(e.b,va),Io.subVectors(e.c,va),!zh(Ng,Co,Po,Io,Ul)))return!1;nr.subVectors(Po,Co),ir.subVectors(Io,Po),Nr.subVectors(Co,Io);let t=[0,-nr.z,nr.y,0,-ir.z,ir.y,0,-Nr.z,Nr.y,nr.z,0,-nr.x,ir.z,0,-ir.x,Nr.z,0,-Nr.x,-nr.y,nr.x,0,-ir.y,ir.x,0,-Nr.y,Nr.x,0];return zh(t,Co,Po,Io,Ul)?(Fl.crossVectors(nr,ir),t=[Fl.x,Fl.y,Fl.z],zh(t,Co,Po,Io,Ul)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ns).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ns).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(zs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),zs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),zs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),zs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),zs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),zs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),zs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),zs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(zs),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},zs=[new ie,new ie,new ie,new ie,new ie,new ie,new ie,new ie],ns=new ie,Nl=new Ms,Co=new ie,Po=new ie,Io=new ie,nr=new ie,ir=new ie,Nr=new ie,va=new ie,Ul=new ie,Fl=new ie,Ur=new ie,Ng=[1,0,0,0,1,0,0,0,1];function zh(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Ur.fromArray(i,r);let a=s.x*Math.abs(Ur.x)+s.y*Math.abs(Ur.y)+s.z*Math.abs(Ur.z),l=e.dot(Ur),u=t.dot(Ur),d=n.dot(Ur);if(Math.max(-Math.max(l,u,d),Math.min(l,u,d))>a)return!1}return!0}var Gn=new ie,Ol=new nn,Ug=0,En=class extends vs{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ug++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=r0,this.updateRanges=[],this.gpuType=Hi,this.version=0,this._normalizationScale=e!==void 0?Ad(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ol.fromBufferAttribute(this,t),Ol.applyMatrix3(e),this.setXY(t,Ol.x,Ol.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Gn.fromBufferAttribute(this,t),Gn.applyMatrix3(e),this.setXYZ(t,Gn.x,Gn.y,Gn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Gn.fromBufferAttribute(this,t),Gn.applyMatrix4(e),this.setXYZ(t,Gn.x,Gn.y,Gn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Gn.fromBufferAttribute(this,t),Gn.applyNormalMatrix(e),this.setXYZ(t,Gn.x,Gn.y,Gn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Gn.fromBufferAttribute(this,t),Gn.transformDirection(e),this.setXYZ(t,Gn.x,Gn.y,Gn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Sg(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):bg(e,this.array)}};var Pa=class extends En{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Ia=class extends En{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var ni=class extends En{constructor(e,t,n){super(new Float32Array(e),t,n)}},Fg=new Ms,ya=new ie,Hh=new ie,or=class{constructor(e=new ie,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Fg.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ya.subVectors(e,this.center);let t=ya.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(ya,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Hh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ya.copy(e.center).add(Hh)),this.expandByPoint(ya.copy(e.center).sub(Hh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Og=0,$i=new an,Vh=new ys,Lo=new ie,Fi=new Ms,Ma=new Ms,ps=new ie,Bl=new ie,kl=new ie,Jn=class i extends vs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Og++}),this.uuid=Ka(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(_g(e)?Ia:Pa)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ht().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return $i.makeRotationFromQuaternion(e),this.applyMatrix4($i),this}rotateX(e){return $i.makeRotationX(e),this.applyMatrix4($i),this}rotateY(e){return $i.makeRotationY(e),this.applyMatrix4($i),this}rotateZ(e){return $i.makeRotationZ(e),this.applyMatrix4($i),this}translate(e,t,n){return $i.makeTranslation(e,t,n),this.applyMatrix4($i),this}scale(e,t,n){return $i.makeScale(e,t,n),this.applyMatrix4($i),this}lookAt(e){return Vh.lookAt(e),Vh.updateMatrix(),this.applyMatrix4(Vh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Lo).negate(),this.translate(Lo.x,Lo.y,Lo.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ni(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Bt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ms);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ut("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new ie(-1/0,-1/0,-1/0),new ie(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Fi.setFromBufferAttribute(r),this.morphTargetsRelative?(Bl.addVectors(this.boundingBox.min,Fi.min),kl.addVectors(this.boundingBox.max,Fi.max),this.boundingBox.expandByPoint(Bl),this.boundingBox.expandByPoint(kl)):(this.boundingBox.expandByPoint(Fi.min),this.boundingBox.expandByPoint(Fi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ut('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new or);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ut("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new ie,1/0);return}if(e){let n=this.boundingSphere.center;if(Fi.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Ma.setFromBufferAttribute(a),this.morphTargetsRelative?(Bl.addVectors(Fi.min,Ma.min),kl.addVectors(Fi.max,Ma.max),Fi.expandByPoint(Bl),Fi.expandByPoint(kl)):(Fi.expandByPoint(Ma.min),Fi.expandByPoint(Ma.max))}Fi.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)ps.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(ps));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let u=0,d=a.count;u<d;u++)ps.fromBufferAttribute(a,u),l&&(Lo.fromBufferAttribute(e,u),ps.add(Lo)),s=Math.max(s,n.distanceToSquared(ps))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ut('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ut("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new En(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],u=new Uint8Array(n.count);for(let T=0;T<n.count;T++)a[T]=new ie,l[T]=new ie;let d=new ie,g=new ie,f=new ie,x=new nn,_=new nn,y=new nn,h=new ie,c=new ie;function v(T,P,U){u[T]=u[P]=u[U]=1,d.fromBufferAttribute(n,T),g.fromBufferAttribute(n,P),f.fromBufferAttribute(n,U),x.fromBufferAttribute(r,T),_.fromBufferAttribute(r,P),y.fromBufferAttribute(r,U),g.sub(d),f.sub(d),_.sub(x),y.sub(x);let H=1/(_.x*y.y-y.x*_.y);isFinite(H)&&(h.copy(g).multiplyScalar(y.y).addScaledVector(f,-_.y).multiplyScalar(H),c.copy(f).multiplyScalar(_.x).addScaledVector(g,-y.x).multiplyScalar(H),a[T].add(h),a[P].add(h),a[U].add(h),l[T].add(c),l[P].add(c),l[U].add(c))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let T=0,P=w.length;T<P;++T){let U=w[T],H=U.start,D=U.count;for(let I=H,N=Math.min(e.count,H+D);I<N;I+=3)v(e.getX(I+0),e.getX(I+1),e.getX(I+2))}let S=new ie,M=new ie,b=new ie,m=new ie;function E(T){b.fromBufferAttribute(s,T),m.copy(b);let P=a[T];S.copy(P),S.sub(b.multiplyScalar(b.dot(P))).normalize(),S.lengthSq()===0&&(Math.abs(m.x)<.9?S.set(1,0,0):S.set(0,1,0),S.crossVectors(m,S).normalize()),M.crossVectors(m,P);let H=M.dot(l[T])<0?-1:1;o.setXYZW(T,S.x,S.y,S.z,H)}for(let T=0,P=n.count;T<P;++T)u[T]&&E(T);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new En(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,x=n.count;f<x;f++)n.setXYZ(f,0,0,0);let s=new ie,r=new ie,o=new ie,a=new ie,l=new ie,u=new ie,d=new ie,g=new ie;if(e)for(let f=0,x=e.count;f<x;f+=3){let _=e.getX(f+0),y=e.getX(f+1),h=e.getX(f+2);s.fromBufferAttribute(t,_),r.fromBufferAttribute(t,y),o.fromBufferAttribute(t,h),d.subVectors(o,r),g.subVectors(s,r),d.cross(g),a.fromBufferAttribute(n,_),l.fromBufferAttribute(n,y),u.fromBufferAttribute(n,h),a.add(d),l.add(d),u.add(d),n.setXYZ(_,a.x,a.y,a.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(h,u.x,u.y,u.z)}else for(let f=0,x=t.count;f<x;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),d.subVectors(o,r),g.subVectors(s,r),d.cross(g),n.setXYZ(f+0,d.x,d.y,d.z),n.setXYZ(f+1,d.x,d.y,d.z),n.setXYZ(f+2,d.x,d.y,d.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)ps.fromBufferAttribute(e,t),ps.normalize(),e.setXYZ(t,ps.x,ps.y,ps.z)}toNonIndexed(){function e(a,l){let u=a.array,d=a.itemSize,g=a.normalized,f=new u.constructor(l.length*d),x=0,_=0;for(let y=0,h=l.length;y<h;y++){a.isInterleavedBufferAttribute?x=l[y]*a.data.stride+a.offset:x=l[y]*d;for(let c=0;c<d;c++)f[_++]=u[x++]}return new En(f,d,g)}if(this.index===null)return Bt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],u=e(l,n);t.setAttribute(a,u)}let r=this.morphAttributes;for(let a in r){let l=[],u=r[a];for(let d=0,g=u.length;d<g;d++){let f=u[d],x=e(f,n);l.push(x)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let u=o[a];t.addGroup(u.start,u.count,u.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let u in l)l[u]!==void 0&&(e[u]=l[u]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let u=n[l];e.data.attributes[l]=u.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let u=this.morphAttributes[l],d=[];for(let g=0,f=u.length;g<f;g++){let x=u[g];d.push(x.toJSON(e.data))}d.length>0&&(s[l]=d,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let u in s){let d=s[u];this.setAttribute(u,d.clone(t))}let r=e.morphAttributes;for(let u in r){let d=[],g=r[u];for(let f=0,x=g.length;f<x;f++)d.push(g[f].clone(t));this.morphAttributes[u]=d}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let u=0,d=o.length;u<d;u++){let g=o[u];this.addGroup(g.start,g.count,g.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Gh=new ie,Bg=new ie,kg=new Ht,is=class{constructor(e=new ie(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Gh.subVectors(n,t).cross(Bg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Gh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||kg.getNormalMatrix(e),s=this.coplanarPoint(Gh).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},zg=0,zr=class extends vs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:zg++}),this.uuid=Ka(),this.name="",this.type="Material",this.blending=$o,this.side=ur,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=nd,this.blendDst=id,this.blendEquation=Wr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new un(0,0,0),this.blendAlpha=0,this.depthFunc=ko,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=jp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=rc,this.stencilZFail=rc,this.stencilZPass=rc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Bt(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Bt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new un().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new is().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new nn().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new nn().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Hs=new ie,Wh=new ie,zl=new ie,Hl=new ie,yc=class{constructor(e=new ie,t=new ie(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Hs)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Hs.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Hs.copy(this.origin).addScaledVector(this.direction,t),Hs.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Wh.copy(e).add(t).multiplyScalar(.5),zl.copy(t).sub(e).normalize(),Hl.copy(this.origin).sub(Wh);let r=e.distanceTo(t)*.5,o=-this.direction.dot(zl),a=Hl.dot(this.direction),l=-Hl.dot(zl),u=Hl.lengthSq(),d=Math.abs(1-o*o),g,f,x,_;if(d>0)if(g=o*l-a,f=o*a-l,_=r*d,g>=0)if(f>=-_)if(f<=_){let y=1/d;g*=y,f*=y,x=g*(g+o*f+2*a)+f*(o*g+f+2*l)+u}else f=r,g=Math.max(0,-(o*f+a)),x=-g*g+f*(f+2*l)+u;else f=-r,g=Math.max(0,-(o*f+a)),x=-g*g+f*(f+2*l)+u;else f<=-_?(g=Math.max(0,-(-o*r+a)),f=g>0?-r:Math.min(Math.max(-r,-l),r),x=-g*g+f*(f+2*l)+u):f<=_?(g=0,f=Math.min(Math.max(-r,-l),r),x=f*(f+2*l)+u):(g=Math.max(0,-(o*r+a)),f=g>0?r:Math.min(Math.max(-r,-l),r),x=-g*g+f*(f+2*l)+u);else f=o>0?-r:r,g=Math.max(0,-(o*f+a)),x=-g*g+f*(f+2*l)+u;return n&&n.copy(this.origin).addScaledVector(this.direction,g),s&&s.copy(Wh).addScaledVector(zl,f),x}intersectSphere(e,t){if(e.radius<0)return null;Hs.subVectors(e.center,this.origin);let n=Hs.dot(this.direction),s=Hs.dot(Hs)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,u=1/this.direction.x,d=1/this.direction.y,g=1/this.direction.z,f=this.origin;return u>=0?(n=(e.min.x-f.x)*u,s=(e.max.x-f.x)*u):(n=(e.max.x-f.x)*u,s=(e.min.x-f.x)*u),d>=0?(r=(e.min.y-f.y)*d,o=(e.max.y-f.y)*d):(r=(e.max.y-f.y)*d,o=(e.min.y-f.y)*d),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),g>=0?(a=(e.min.z-f.z)*g,l=(e.max.z-f.z)*g):(a=(e.max.z-f.z)*g,l=(e.min.z-f.z)*g),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Hs)!==null}intersectTriangle(e,t,n,s,r){let o=this.origin,a=this.direction,l=a.x,u=a.y,d=a.z,g=e.x-o.x,f=e.y-o.y,x=e.z-o.z,_=t.x-o.x,y=t.y-o.y,h=t.z-o.z,c=n.x-o.x,v=n.y-o.y,w=n.z-o.z,S=Math.abs(l),M=Math.abs(u),b=Math.abs(d),m,E,T,P,U,H,D,I,N,Y,F,X;if(S>=M&&S>=b?(T=l,H=g,N=_,X=c,l>=0?(m=u,E=d,P=f,U=x,D=y,I=h,Y=v,F=w):(m=d,E=u,P=x,U=f,D=h,I=y,Y=w,F=v)):M>=b?(T=u,H=f,N=y,X=v,u>=0?(m=d,E=l,P=x,U=g,D=h,I=_,Y=w,F=c):(m=l,E=d,P=g,U=x,D=_,I=h,Y=c,F=w)):(T=d,H=x,N=h,X=w,d>=0?(m=l,E=u,P=g,U=f,D=_,I=y,Y=c,F=v):(m=u,E=l,P=f,U=g,D=y,I=_,Y=v,F=c)),T===0)return null;let V=m/T,z=E/T,oe=1/T,ce=P-V*H,be=U-z*H,Q=D-V*N,_e=I-z*N,Ee=Y-V*X,Ne=F-z*X,K=Ee*_e-Ne*Q,p=ce*Ne-be*Ee,ge=Q*be-_e*ce;if(s){if(K<0||p<0||ge<0)return null}else if((K<0||p<0||ge<0)&&(K>0||p>0||ge>0))return null;let de=K+p+ge;if(de===0)return null;let Re=oe*(K*H+p*N+ge*X);return(de>0?Re<0:Re>0)?null:this.at(Re/de,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Mc=class extends zr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new un(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ei,this.combine=sd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},gp=new an,Fr=new yc,Vl=new or,xp=new ie,Gl=new ie,Wl=new ie,Xl=new ie,_p=new ie,vp=new ie,yp=new ie,ql=new nn,Yl=new nn,$l=new nn,Xh=new wn,Zl=new wn,Mp=new ie,Jl=new ie,ut=class extends ys{constructor(e=new Jn,t=new Mc){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],o=s.morphAttributes[e],a=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(o&&l){Zl.setScalar(0);for(let u=0,d=o.length;u<d;u++){let g=l[u];g!==0&&(Xh.fromBufferAttribute(o[u],t),a?Zl.addScaledVector(Xh,g):Zl.addScaledVector(Xh.sub(n),g))}n.add(Zl)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Vl.copy(n.boundingSphere),Vl.applyMatrix4(r),Fr.copy(e.ray).recast(e.near),!(Vl.containsPoint(Fr.origin)===!1&&(Fr.intersectSphere(Vl,xp)===null||Fr.origin.distanceToSquared(xp)>(e.far-e.near)**2))&&(gp.copy(r).invert(),Fr.copy(e.ray).applyMatrix4(gp),!(n.boundingBox!==null&&Fr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Fr)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,u=r.attributes.uv,d=r.attributes.uv1,g=r.attributes.normal,f=r.groups,x=r.drawRange;if(a!==null)if(Array.isArray(o))for(let _=0,y=f.length;_<y;_++){let h=f[_],c=o[h.materialIndex],v=Math.max(h.start,x.start),w=Math.min(a.count,Math.min(h.start+h.count,x.start+x.count));for(let S=v,M=w;S<M;S+=3){let b=a.getX(S),m=a.getX(S+1),E=a.getX(S+2);s=Kl(this,c,e,n,u,d,g,b,m,E),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=h.materialIndex,t.push(s))}}else{let _=Math.max(0,x.start),y=Math.min(a.count,x.start+x.count);for(let h=_,c=y;h<c;h+=3){let v=a.getX(h),w=a.getX(h+1),S=a.getX(h+2);s=Kl(this,o,e,n,u,d,g,v,w,S),s&&(s.faceIndex=Math.floor(h/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let _=0,y=f.length;_<y;_++){let h=f[_],c=o[h.materialIndex],v=Math.max(h.start,x.start),w=Math.min(l.count,Math.min(h.start+h.count,x.start+x.count));for(let S=v,M=w;S<M;S+=3){let b=S,m=S+1,E=S+2;s=Kl(this,c,e,n,u,d,g,b,m,E),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=h.materialIndex,t.push(s))}}else{let _=Math.max(0,x.start),y=Math.min(l.count,x.start+x.count);for(let h=_,c=y;h<c;h+=3){let v=h,w=h+1,S=h+2;s=Kl(this,o,e,n,u,d,g,v,w,S),s&&(s.faceIndex=Math.floor(h/3),t.push(s))}}}};function Hg(i,e,t,n,s,r,o,a){let l;if(e.side===ai?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===ur,a),l===null)return null;Jl.copy(a),Jl.applyMatrix4(i.matrixWorld);let u=t.ray.origin.distanceTo(Jl);return u<t.near||u>t.far?null:{distance:u,point:Jl.clone(),object:i}}function Kl(i,e,t,n,s,r,o,a,l,u){i.getVertexAttribute("position",a,Gl),i.getVertexAttribute("position",l,Wl),i.getVertexAttribute("position",u,Xl);let d=Hg(i,e,t,n,Gl,Wl,Xl,Mp);if(d){let g=new ie;Ca.getBarycoord(Mp,Gl,Wl,Xl,g),s&&(i.getVertexAttribute("uv",a,ql),i.getVertexAttribute("uv",l,Yl),i.getVertexAttribute("uv",u,$l),d.uv=new nn().addScaledVector(ql,g.x).addScaledVector(Yl,g.y).addScaledVector($l,g.z)),r&&(i.getVertexAttribute("uv1",a,ql),i.getVertexAttribute("uv1",l,Yl),i.getVertexAttribute("uv1",u,$l),d.uv1=new nn().addScaledVector(ql,g.x).addScaledVector(Yl,g.y).addScaledVector($l,g.z)),o&&(i.getVertexAttribute("normal",a,_p),i.getVertexAttribute("normal",l,vp),i.getVertexAttribute("normal",u,yp),d.normal=new ie().addScaledVector(_p,g.x).addScaledVector(vp,g.y).addScaledVector(yp,g.z),d.normal.dot(n.direction)>0&&d.normal.multiplyScalar(-1));let f={a,b:l,c:u,normal:new ie,materialIndex:0};Ca.getNormal(Gl,Wl,Xl,f.normal),d.face=f,d.barycoord=g}return d}var ss=class extends _i{constructor(e=null,t=1,n=1,s,r,o,a,l,u=Tn,d=Tn,g,f){super(null,o,a,l,u,d,s,r,g,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Hr=class extends En{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Do=new an,Sp=new an,Ql=[],bp=new Ms,Vg=new an,Sa=new ut,ba=new or,Bi=class extends ut{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Hr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Vg)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ms),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Do),bp.copy(e.boundingBox).applyMatrix4(Do),this.boundingBox.union(bp)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new or),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Do),ba.copy(e.boundingSphere).applyMatrix4(Do),this.boundingSphere.union(ba)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Sa.geometry=this.geometry,Sa.material=this.material,Sa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ba.copy(this.boundingSphere),ba.applyMatrix4(n),e.ray.intersectsSphere(ba)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Do),Sp.multiplyMatrices(n,Do),Sa.matrixWorld=Sp,Sa.raycast(e,Ql);for(let o=0,a=Ql.length;o<a;o++){let l=Ql[o];l.instanceId=r,l.object=this,t.push(l)}Ql.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Hr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ss(new Float32Array(s*this.count),s,this.count,qc,Hi));let r=this.morphTexture.source.data.data,o=0;for(let u=0;u<n.length;u++)o+=n[u];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Or=new or,Gg=new nn(.5,.5),jl=new ie,Vr=class{constructor(e=new is,t=new is,n=new is,s=new is,r=new is,o=new is){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Zi,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],u=r[3],d=r[4],g=r[5],f=r[6],x=r[7],_=r[8],y=r[9],h=r[10],c=r[11],v=r[12],w=r[13],S=r[14],M=r[15];if(s[0].setComponents(u-o,x-d,c-_,M-v).normalize(),s[1].setComponents(u+o,x+d,c+_,M+v).normalize(),s[2].setComponents(u+a,x+g,c+y,M+w).normalize(),s[3].setComponents(u-a,x-g,c-y,M-w).normalize(),n)s[4].setComponents(l,f,h,S).normalize(),s[5].setComponents(u-l,x-f,c-h,M-S).normalize();else if(s[4].setComponents(u-l,x-f,c-h,M-S).normalize(),t===Zi)s[5].setComponents(u+l,x+f,c+h,M+S).normalize();else if(t===Ta)s[5].setComponents(l,f,h,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Or.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Or.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Or)}intersectsSprite(e){Or.center.set(0,0,0);let t=Gg.distanceTo(e.center);return Or.radius=.7071067811865476+t,Or.applyMatrix4(e.matrixWorld),this.intersectsSphere(Or)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(jl.x=s.normal.x>0?e.max.x:e.min.x,jl.y=s.normal.y>0?e.max.y:e.min.y,jl.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(jl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},wp=new an,Sc=class i{constructor(){this.coordinateSystem=Zi,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];wp.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Vr),n[s].setFromProjectionMatrix(wp,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Vr),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var La=class extends _i{constructor(e=[],t=Ws,n,s,r,o,a,l,u,d){super(e,t,n,s,r,o,a,l,u,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};var Gs=class extends _i{constructor(e,t,n=rs,s,r,o,a=Tn,l=Tn,u,d=_s,g=1){if(d!==_s&&d!==Es)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:g};super(f,s,r,o,a,l,d,n,u),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Vo(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Da=class extends Gs{constructor(e,t=rs,n=Ws,s,r,o=Tn,a=Tn,l,u=_s){let d={width:e,height:e,depth:1},g=[d,d,d,d,d,d];super(e,e,t,n,s,r,o,a,l,u),this.image=g,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Na=class extends _i{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Wo=class i extends Jn{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],u=[],d=[],g=[],f=0,x=0;_("z","y","x",-1,-1,n,t,e,o,r,0),_("z","y","x",1,-1,n,t,-e,o,r,1),_("x","z","y",1,1,e,n,t,s,o,2),_("x","z","y",1,-1,e,n,-t,s,o,3),_("x","y","z",1,-1,e,t,n,s,r,4),_("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ni(u,3)),this.setAttribute("normal",new ni(d,3)),this.setAttribute("uv",new ni(g,2));function _(y,h,c,v,w,S,M,b,m,E,T){let P=S/m,U=M/E,H=S/2,D=M/2,I=b/2,N=m+1,Y=E+1,F=0,X=0,V=new ie;for(let z=0;z<Y;z++){let oe=z*U-D;for(let ce=0;ce<N;ce++){let be=ce*P-H;V[y]=be*v,V[h]=oe*w,V[c]=I,u.push(V.x,V.y,V.z),V[y]=0,V[h]=0,V[c]=b>0?1:-1,d.push(V.x,V.y,V.z),g.push(ce/m),g.push(1-z/E),F+=1}}for(let z=0;z<E;z++)for(let oe=0;oe<m;oe++){let ce=f+oe+N*z,be=f+oe+N*(z+1),Q=f+(oe+1)+N*(z+1),_e=f+(oe+1)+N*z;l.push(ce,be,_e),l.push(be,Q,_e),X+=6}a.addGroup(x,X,T),x+=X,f+=F}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Ua=class i extends Jn{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],u=new ie,d=new nn;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let g=0,f=3;g<=t;g++,f+=3){let x=n+g/t*s;u.x=e*Math.cos(x),u.y=e*Math.sin(x),o.push(u.x,u.y,u.z),a.push(0,0,1),d.x=(o[f]/e+1)/2,d.y=(o[f+1]/e+1)/2,l.push(d.x,d.y)}for(let g=1;g<=t;g++)r.push(g,g+1,0);this.setIndex(r),this.setAttribute("position",new ni(o,3)),this.setAttribute("normal",new ni(a,3)),this.setAttribute("uv",new ni(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}};var kn=class i extends Jn{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),u=a+1,d=l+1,g=e/a,f=t/l,x=[],_=[],y=[],h=[];for(let c=0;c<d;c++){let v=c*f-o;for(let w=0;w<u;w++){let S=w*g-r;_.push(S,-v,0),y.push(0,0,1),h.push(w/a),h.push(1-c/l)}}for(let c=0;c<l;c++)for(let v=0;v<a;v++){let w=v+u*c,S=v+u*(c+1),M=v+1+u*(c+1),b=v+1+u*c;x.push(w,S,b),x.push(S,M,b)}this.setIndex(x),this.setAttribute("position",new ni(_,3)),this.setAttribute("normal",new ni(y,3)),this.setAttribute("uv",new ni(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Fa=class i extends Jn{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),u=0,d=[],g=new ie,f=new ie,x=[],_=[],y=[],h=[];for(let c=0;c<=n;c++){let v=[],w=c/n,S=o+w*a,M=e*Math.cos(S),b=Math.sqrt(e*e-M*M),m=0;c===0&&o===0?m=.5/t:c===n&&l===Math.PI&&(m=-.5/t);for(let E=0;E<=t;E++){let T=E/t,P=s+T*r;g.x=-b*Math.cos(P),g.y=M,g.z=b*Math.sin(P),_.push(g.x,g.y,g.z),f.copy(g).normalize(),y.push(f.x,f.y,f.z),h.push(T+m,1-w),v.push(u++)}d.push(v)}for(let c=0;c<n;c++)for(let v=0;v<t;v++){let w=d[c][v+1],S=d[c][v],M=d[c+1][v],b=d[c+1][v+1];(c!==0||o>0)&&x.push(w,S,b),(c!==n-1||l<Math.PI)&&x.push(S,M,b)}this.setIndex(x),this.setAttribute("position",new ni(_,3)),this.setAttribute("normal",new ni(y,3)),this.setAttribute("uv",new ni(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};function qr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Ep(s))s.isRenderTargetTexture?(Bt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Ep(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function pi(i){let e={};for(let t=0;t<i.length;t++){let n=qr(i[t]);for(let s in n)e[s]=n[s]}return e}function Ep(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Wg(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Rd(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:en.workingColorSpace}var h0={clone:qr,merge:pi},Xg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,qg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,zn=class extends zr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Xg,this.fragmentShader=qg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=qr(e.uniforms),this.uniformsGroups=Wg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new un().setHex(s.value);break;case"v2":this.uniforms[n].value=new nn().fromArray(s.value);break;case"v3":this.uniforms[n].value=new ie().fromArray(s.value);break;case"v4":this.uniforms[n].value=new wn().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Ht().fromArray(s.value);break;case"m4":this.uniforms[n].value=new an().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},bc=class extends zn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var wc=class extends zr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Kp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ec=class extends zr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function No(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function ec(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var ar=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Tc=class extends ar{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Yh,endingEnd:Yh}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case $h:r=e,a=2*t-n;break;case Zh:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case $h:o=e,l=2*n-t;break;case Zh:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let u=(n-t)*.5,d=this.valueSize;this._weightPrev=u/(t-a),this._weightNext=u/(l-n),this._offsetPrev=r*d,this._offsetNext=o*d}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,u=l-a,d=this._offsetPrev,g=this._offsetNext,f=this._weightPrev,x=this._weightNext,_=(n-t)/(s-t),y=_*_,h=y*_,c=-f*h+2*f*y-f*_,v=(1+f)*h+(-1.5-2*f)*y+(-.5+f)*_+1,w=(-1-x)*h+(1.5+x)*y+.5*_,S=x*h-x*y;for(let M=0;M!==a;++M)r[M]=c*o[d+M]+v*o[u+M]+w*o[l+M]+S*o[g+M];return r}},Ac=class extends ar{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,u=l-a,d=(n-t)/(s-t),g=1-d;for(let f=0;f!==a;++f)r[f]=o[u+f]*g+o[l+f]*d;return r}},Rc=class extends ar{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Cc=class extends ar{interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,u=l-a,d=this.inTangents,g=this.outTangents;if(!d||!g){let _=(n-t)/(s-t),y=1-_;for(let h=0;h!==a;++h)r[h]=o[u+h]*y+o[l+h]*_;return r}let f=a*2,x=e-1;for(let _=0;_!==a;++_){let y=o[u+_],h=o[l+_],c=x*f+_*2,v=g[c],w=g[c+1],S=e*f+_*2,M=d[S],b=d[S+1],m=$g(n,t,v,M,s);r[_]=d0(m,y,w,b,h)}return r}};function d0(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function Yg(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function $g(i,e,t,n,s){let r=(i-e)/(s-e);for(let o=0;o<8;o++){let a=d0(r,e,t,n,s)-i;if(Math.abs(a)<1e-10)break;let l=Yg(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var ki=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=No(t,this.TimeBufferType),this.values=No(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:No(e.times,Array),values:No(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),ec(e.settings)&&(n.settings={inTangents:No(e.settings.inTangents,Array),outTangents:No(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Rc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ac(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Tc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Cc(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case wa:t=this.InterpolantFactoryMethodDiscrete;break;case mc:t=this.InterpolantFactoryMethodLinear;break;case sc:t=this.InterpolantFactoryMethodSmooth;break;case qh:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Bt("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return wa;case this.InterpolantFactoryMethodLinear:return mc;case this.InterpolantFactoryMethodSmooth:return sc;case this.InterpolantFactoryMethodBezier:return qh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;ec(this.settings)&&(Tp(this.settings.inTangents,e),Tp(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;ec(this.settings)&&(Ap(this.settings.inTangents,e),Ap(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ut("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Ut("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){Ut("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){Ut("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&yg(s))for(let a=0,l=s.length;a!==l;++a){let u=s[a];if(isNaN(u)){Ut("KeyframeTrack: Value is not a valid number.",this,a,u),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===sc,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,u=e[a],d=e[a+1];if(u!==d&&(a!==1||u!==e[0]))if(s)l=!0;else{let g=a*n,f=g-n,x=g+n;for(let _=0;_!==n;++_){let y=t[g+_];if(y!==t[f+_]||y!==t[x+_]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let g=a*n,f=o*n;for(let x=0;x!==n;++x)t[f+x]=t[g+x]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,u=0;u!==n;++u)t[l+u]=t[a+u];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,ec(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Tp(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Ap(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}ki.prototype.ValueTypeName="";ki.prototype.TimeBufferType=Float32Array;ki.prototype.ValueBufferType=Float32Array;ki.prototype.DefaultInterpolation=mc;var lr=class extends ki{constructor(e,t,n){super(e,t,n)}};lr.prototype.ValueTypeName="bool";lr.prototype.ValueBufferType=Array;lr.prototype.DefaultInterpolation=wa;lr.prototype.InterpolantFactoryMethodLinear=void 0;lr.prototype.InterpolantFactoryMethodSmooth=void 0;var Pc=class extends ki{constructor(e,t,n,s){super(e,t,n,s)}};Pc.prototype.ValueTypeName="color";var Ic=class extends ki{constructor(e,t,n,s){super(e,t,n,s)}};Ic.prototype.ValueTypeName="number";var Lc=class extends ar{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),u=e*a;for(let d=u+a;u!==d;u+=4)Dn.slerpFlat(r,0,o,u-a,o,u,l);return r}},Oa=class extends ki{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Lc(this.times,this.values,this.getValueSize(),e)}};Oa.prototype.ValueTypeName="quaternion";Oa.prototype.InterpolantFactoryMethodSmooth=void 0;var cr=class extends ki{constructor(e,t,n){super(e,t,n)}};cr.prototype.ValueTypeName="string";cr.prototype.ValueBufferType=Array;cr.prototype.DefaultInterpolation=wa;cr.prototype.InterpolantFactoryMethodLinear=void 0;cr.prototype.InterpolantFactoryMethodSmooth=void 0;var Dc=class extends ki{constructor(e,t,n,s){super(e,t,n,s)}};Dc.prototype.ValueTypeName="vector";var oc={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(Rp(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!Rp(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Rp(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Nc=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,u=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(d){a++,r===!1&&s.onStart!==void 0&&s.onStart(d,o,a),r=!0},this.itemEnd=function(d){o++,s.onProgress!==void 0&&s.onProgress(d,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(d){s.onError!==void 0&&s.onError(d)},this.resolveURL=function(d){return d=d.normalize("NFC"),l?l(d):d},this.setURLModifier=function(d){return l=d,this},this.addHandler=function(d,g){return u.push(d,g),this},this.removeHandler=function(d){let g=u.indexOf(d);return g!==-1&&u.splice(g,2),this},this.getHandler=function(d){for(let g=0,f=u.length;g<f;g+=2){let x=u[g],_=u[g+1];if(x.global&&(x.lastIndex=0),x.test(d))return _}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},f0=new Nc,Xo=class{constructor(e){this.manager=e!==void 0?e:f0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Xo.DEFAULT_MATERIAL_NAME="__DEFAULT";var Uo=new WeakMap,Uc=class extends Xo{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=oc.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let g=Uo.get(o);g===void 0&&(g=[],Uo.set(o,g)),g.push({onLoad:t,onError:s})}return o}let a=zo("img");function l(){d(),t&&t(this);let g=Uo.get(this)||[];for(let f=0;f<g.length;f++){let x=g[f];x.onLoad&&x.onLoad(this)}Uo.delete(this),r.manager.itemEnd(e)}function u(g){d(),s&&s(g),oc.remove(`image:${e}`);let f=Uo.get(this)||[];for(let x=0;x<f.length;x++){let _=f[x];_.onError&&_.onError(g)}Uo.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function d(){a.removeEventListener("load",l,!1),a.removeEventListener("error",u,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",u,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),oc.add(`image:${e}`,a),r.manager.itemStart(e),a.fetchPriority=this.priority,a.src=e,a}};var Ba=class extends Xo{constructor(e){super(e)}load(e,t,n,s){let r=new _i,o=new Uc(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}};var tc=new ie,nc=new Dn,ms=new ie,ka=class extends ys{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new an,this.projectionMatrix=new an,this.projectionMatrixInverse=new an,this.coordinateSystem=Zi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(tc,nc,ms),ms.x===1&&ms.y===1&&ms.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(tc,nc,ms.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(tc,nc,ms),ms.x===1&&ms.y===1&&ms.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(tc,nc,ms.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},sr=new ie,Cp=new nn,Pp=new nn,oi=class extends ka{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=gc*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(bh*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return gc*2*Math.atan(Math.tan(bh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){sr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(sr.x,sr.y).multiplyScalar(-e/sr.z),sr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(sr.x,sr.y).multiplyScalar(-e/sr.z)}getViewSize(e,t){return this.getViewBounds(e,Cp,Pp),t.subVectors(Pp,Cp)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(bh*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,u=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/u,s*=o.width/l,n*=o.height/u}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Fc=class extends ka{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let u=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=u*this.view.offsetX,o=r+u*this.view.width,a-=d*this.view.offsetY,l=a-d*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var za=class extends Jn{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Fo=-90,Oo=1,qo=class extends ys{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new oi(Fo,Oo,e,t);s.layers=this.layers,this.add(s);let r=new oi(Fo,Oo,e,t);r.layers=this.layers,this.add(r);let o=new oi(Fo,Oo,e,t);o.layers=this.layers,this.add(o);let a=new oi(Fo,Oo,e,t);a.layers=this.layers,this.add(a);let l=new oi(Fo,Oo,e,t);l.layers=this.layers,this.add(l);let u=new oi(Fo,Oo,e,t);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let u of t)this.remove(u);if(e===Zi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ta)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let u of t)this.add(u),u.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,u,d]=this.children,g=e.getRenderTarget(),f=e.getActiveCubeFace(),x=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;let y=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;e.isWebGLRenderer===!0?h=e.state.buffers.depth.getReversed():h=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,s),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),n.texture.mipmapsAutoUpdate=y,e.setRenderTarget(n,5,s),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,d),e.setRenderTarget(g,f,x),e.xr.enabled=_,n.texture.needsPMREMUpdate=!0}},Oc=class extends oi{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Cd="\\[\\]\\.:\\/",Zg=new RegExp("["+Cd+"]","g"),Pd="[^"+Cd+"]",Jg="[^"+Cd.replace("\\.","")+"]",Kg=/((?:WC+[\/:])*)/.source.replace("WC",Pd),Qg=/(WCOD+)?/.source.replace("WCOD",Jg),jg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Pd),ex=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Pd),tx=new RegExp("^"+Kg+Qg+jg+ex+"$"),nx=["material","materials","bones","map"],ic=["__proto__","constructor","prototype"],Jh=class{constructor(e,t,n){let s=n||Pn.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Pn=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Zg,"")}static parseTrackName(e){let t=tx.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);nx.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Bt("PropertyBinding: No target node found for track: "+this.path+".");return}if(ic.includes(n)||ic.includes(t.objectIndex)||ic.includes(s)||ic.includes(r)){Ut("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let u=t.objectIndex;switch(n){case"materials":if(!e.material){Ut("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ut("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ut("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let d=0;d<e.length;d++)if(e[d].name===u){u=d;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ut("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ut("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Ut("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(u!==void 0){if(e[u]===void 0){Ut("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[u]}}let o=e[s];if(o===void 0){let u=t.nodeName;Ut("PropertyBinding: Trying to update property for track: "+u+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Ut("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ut("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(o[r]===void 0){Ut("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Pn.Composite=Jh;Pn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Pn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Pn.prototype.GetterByBindingType=[Pn.prototype._getValue_direct,Pn.prototype._getValue_array,Pn.prototype._getValue_arrayElement,Pn.prototype._getValue_toArray];Pn.prototype.SetterByBindingTypeAndVersioning=[[Pn.prototype._setValue_direct,Pn.prototype._setValue_direct_setNeedsUpdate,Pn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Pn.prototype._setValue_array,Pn.prototype._setValue_array_setNeedsUpdate,Pn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Pn.prototype._setValue_arrayElement,Pn.prototype._setValue_arrayElement_setNeedsUpdate,Pn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Pn.prototype._setValue_fromArray,Pn.prototype._setValue_fromArray_setNeedsUpdate,Pn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var XM=new Float32Array(1);var Fd=class Fd{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};Fd.prototype.isMatrix2=!0;var Kh=Fd;function Id(i,e,t,n){let s=ix(n);switch(t){case _d:return i*e;case qc:return i*e/s.components*s.byteLength;case Yc:return i*e/s.components*s.byteLength;case dr:return i*e*2/s.components*s.byteLength;case $c:return i*e*2/s.components*s.byteLength;case vd:return i*e*3/s.components*s.byteLength;case yi:return i*e*4/s.components*s.byteLength;case Zc:return i*e*4/s.components*s.byteLength;case Xa:case qa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ya:case $a:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Kc:case jc:return Math.max(i,16)*Math.max(e,8)/4;case Jc:case Qc:return Math.max(i,8)*Math.max(e,8)/2;case eu:case tu:case iu:case su:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case nu:case Za:case ru:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ou:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case au:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case lu:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case cu:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case uu:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case hu:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case du:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case fu:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case pu:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case mu:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case gu:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case xu:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case _u:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case vu:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case yu:case Mu:case Su:return Math.ceil(i/4)*Math.ceil(e/4)*16;case bu:case wu:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Ja:case Eu:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function ix(i){switch(i){case zi:case pd:return{byteLength:1,components:1};case Zo:case md:case os:return{byteLength:2,components:1};case Wc:case Xc:return{byteLength:2,components:4};case rs:case Gc:case Hi:return{byteLength:4,components:1};case gd:case xd:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Bt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function U0(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function rx(i){let e=new WeakMap;function t(l,u){let d=l.array,g=l.usage,f=d.byteLength,x=i.createBuffer();i.bindBuffer(u,x),i.bufferData(u,d,g),l.onUploadCallback();let _;if(d instanceof Float32Array)_=i.FLOAT;else if(typeof Float16Array<"u"&&d instanceof Float16Array)_=i.HALF_FLOAT;else if(d instanceof Uint16Array)_=i.UNSIGNED_SHORT;else if(d instanceof Int16Array)_=i.SHORT;else if(d instanceof Uint32Array)_=i.UNSIGNED_INT;else if(d instanceof Int32Array)_=i.INT;else if(d instanceof Int8Array)_=i.BYTE;else if(d instanceof Uint8Array)_=i.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)_=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:x,type:_,bytesPerElement:d.BYTES_PER_ELEMENT,version:l.version,size:f}}function n(l,u,d){let g=u.array,f=u.updateRanges;if(i.bindBuffer(d,l),f.length===0)i.bufferSubData(d,0,g);else{f.sort(s);let x=0;for(let _=1;_<f.length;_++){let y=f[x],h=f[_];h.start<=y.start+y.count+1?y.count=Math.max(y.count,h.start+h.count-y.start):(++x,f[x]=h)}f.length=x+1;for(let _=0,y=f.length;_<y;_++){let h=f[_];i.bufferSubData(d,h.start*g.BYTES_PER_ELEMENT,g,h.start,h.count)}u.clearUpdateRanges()}u.onUploadCallback()}function s(l,u){return l.start-u.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let u=e.get(l);u&&(i.deleteBuffer(u.buffer),e.delete(l))}function a(l,u){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let g=e.get(l);(!g||g.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let d=e.get(l);if(d===void 0)e.set(l,t(l,u));else if(d.version<l.version){if(d.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(d.buffer,l,u),d.version=l.version}}return{get:r,remove:o,update:a}}var ox=`#ifdef USE_ALPHAHASH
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
}`,Zt={alphahash_fragment:ox,alphahash_pars_fragment:ax,alphamap_fragment:lx,alphamap_pars_fragment:cx,alphatest_fragment:ux,alphatest_pars_fragment:hx,aomap_fragment:dx,aomap_pars_fragment:fx,batching_pars_vertex:px,batching_vertex:mx,begin_vertex:gx,beginnormal_vertex:xx,bsdfs:_x,iridescence_fragment:vx,bumpmap_pars_fragment:yx,clipping_planes_fragment:Mx,clipping_planes_pars_fragment:Sx,clipping_planes_pars_vertex:bx,clipping_planes_vertex:wx,color_fragment:Ex,color_pars_fragment:Tx,color_pars_vertex:Ax,color_vertex:Rx,common:Cx,defaultnormal_vertex:Px,displacementmap_pars_vertex:Ix,displacementmap_vertex:Lx,emissivemap_fragment:Dx,emissivemap_pars_fragment:Nx,colorspace_fragment:Ux,colorspace_pars_fragment:Fx,envmap_fragment:Ox,envmap_common_pars_fragment:Bx,envmap_pars_fragment:kx,envmap_pars_vertex:zx,envmap_physical_pars_fragment:Kx,envmap_vertex:Hx,fog_vertex:Vx,fog_pars_vertex:Gx,fog_fragment:Wx,fog_pars_fragment:Xx,gradientmap_pars_fragment:qx,lightmap_pars_fragment:Yx,lights_lambert_fragment:$x,lights_lambert_pars_fragment:Zx,lights_pars_begin:Jx,lights_toon_fragment:Qx,lights_toon_pars_fragment:jx,lights_phong_fragment:e_,lights_phong_pars_fragment:t_,lights_physical_fragment:n_,lights_physical_pars_fragment:i_,lights_fragment_begin:s_,lights_fragment_maps:r_,lights_fragment_end:o_,lightprobes_pars_fragment:a_,logdepthbuf_fragment:l_,logdepthbuf_pars_fragment:c_,logdepthbuf_pars_vertex:u_,logdepthbuf_vertex:h_,map_fragment:d_,map_pars_fragment:f_,map_particle_fragment:p_,map_particle_pars_fragment:m_,metalnessmap_fragment:g_,metalnessmap_pars_fragment:x_,morphinstance_vertex:__,morphcolor_vertex:v_,morphnormal_vertex:y_,morphtarget_pars_vertex:M_,morphtarget_vertex:S_,normal_fragment_begin:b_,normal_fragment_maps:w_,normal_pars_fragment:E_,normal_pars_vertex:T_,normal_vertex:A_,normalmap_pars_fragment:R_,clearcoat_normal_fragment_begin:C_,clearcoat_normal_fragment_maps:P_,clearcoat_pars_fragment:I_,iridescence_pars_fragment:L_,opaque_fragment:D_,packing:N_,premultiplied_alpha_fragment:U_,project_vertex:F_,dithering_fragment:O_,dithering_pars_fragment:B_,roughnessmap_fragment:k_,roughnessmap_pars_fragment:z_,shadowmap_pars_fragment:H_,shadowmap_pars_vertex:V_,shadowmap_vertex:G_,shadowmask_pars_fragment:W_,skinbase_vertex:X_,skinning_pars_vertex:q_,skinning_vertex:Y_,skinnormal_vertex:$_,specularmap_fragment:Z_,specularmap_pars_fragment:J_,tonemapping_fragment:K_,tonemapping_pars_fragment:Q_,transmission_fragment:j_,transmission_pars_fragment:ev,uv_pars_fragment:tv,uv_pars_vertex:nv,uv_vertex:iv,worldpos_vertex:sv,background_vert:rv,background_frag:ov,backgroundCube_vert:av,backgroundCube_frag:lv,cube_vert:cv,cube_frag:uv,depth_vert:hv,depth_frag:dv,distance_vert:fv,distance_frag:pv,equirect_vert:mv,equirect_frag:gv,linedashed_vert:xv,linedashed_frag:_v,meshbasic_vert:vv,meshbasic_frag:yv,meshlambert_vert:Mv,meshlambert_frag:Sv,meshmatcap_vert:bv,meshmatcap_frag:wv,meshnormal_vert:Ev,meshnormal_frag:Tv,meshphong_vert:Av,meshphong_frag:Rv,meshphysical_vert:Cv,meshphysical_frag:Pv,meshtoon_vert:Iv,meshtoon_frag:Lv,points_vert:Dv,points_frag:Nv,shadow_vert:Uv,shadow_frag:Fv,sprite_vert:Ov,sprite_frag:Bv},el=class extends vi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new La(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Wo(5,5,5),r=new zn({name:"CubemapFromEquirect",uniforms:qr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:ai,blending:Gr});r.uniforms.tEquirect.value=t;let o=new ut(s,r),a=t.minFilter;return t.minFilter===ws&&(t.minFilter=Bn),new qo(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},Cu=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new qo(1,10,null),this._boxMesh=new ut(new Wo(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===Ws||e.mapping===hr?(this._cubemapMaterial===null&&(this._cubemapMaterial=m0(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=p0(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=m0(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=p0(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Pu(i,e,t){return new el(i,{minFilter:ws,generateMipmaps:e,type:os,colorSpace:Br,depthBuffer:t})}function Ko(i,e,t){return new zn({name:i,uniforms:e,vertexShader:Zt.cube_vert,fragmentShader:t,side:ai,blending:Gr,depthTest:!1,depthWrite:!1})}function p0(i){return Ko(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function m0(i){return Ko(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var kv=256,g0=256,zv=512,kd=class{constructor(e){this._cubeMapGenerator=new Cu(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(Tu(6/r),16),kv),a=Math.min(2*o,g0),l=2/a,u=2/o,d=Math.max(Math.sqrt(Math.max(r*r-u*u/3-l*l/6,0)),.25*u);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=Pu(o,!1,!1),n.texture.minFilter=Bn);let g=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Hv());let f=this._blurMaterial.uniforms;return f.envMap.value=g.texture,f.falloff.value=-.5/(d*d),f.level.value=Math.log2(g.width/a),f.sourceSize.value=a,f.radius.value=o>16?Math.ceil(4*d/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===Ws||e.mapping===hr?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Tu(s),g0),zv);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Pu(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function Hv(){return Ko("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var st={common:{diffuse:{value:new un(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ht},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ht}},envmap:{envMap:{value:null},envMapRotation:{value:new Ht},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ht}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ht}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ht},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ht},normalScale:{value:new nn(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ht},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ht}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ht}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ht}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new un(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new un(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0},uvTransform:{value:new Ht}},sprite:{diffuse:{value:new un(16777215)},opacity:{value:1},center:{value:new nn(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ht},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0}}},As={basic:{uniforms:pi([st.common,st.specularmap,st.envmap,st.aomap,st.lightmap,st.fog]),vertexShader:Zt.meshbasic_vert,fragmentShader:Zt.meshbasic_frag},lambert:{uniforms:pi([st.common,st.specularmap,st.envmap,st.aomap,st.lightmap,st.emissivemap,st.bumpmap,st.normalmap,st.displacementmap,st.fog,st.lights,{emissive:{value:new un(0)},envMapIntensity:{value:1}}]),vertexShader:Zt.meshlambert_vert,fragmentShader:Zt.meshlambert_frag},phong:{uniforms:pi([st.common,st.specularmap,st.envmap,st.aomap,st.lightmap,st.emissivemap,st.bumpmap,st.normalmap,st.displacementmap,st.fog,st.lights,{emissive:{value:new un(0)},specular:{value:new un(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Zt.meshphong_vert,fragmentShader:Zt.meshphong_frag},standard:{uniforms:pi([st.common,st.envmap,st.aomap,st.lightmap,st.emissivemap,st.bumpmap,st.normalmap,st.displacementmap,st.roughnessmap,st.metalnessmap,st.fog,st.lights,{emissive:{value:new un(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Zt.meshphysical_vert,fragmentShader:Zt.meshphysical_frag},toon:{uniforms:pi([st.common,st.aomap,st.lightmap,st.emissivemap,st.bumpmap,st.normalmap,st.displacementmap,st.gradientmap,st.fog,st.lights,{emissive:{value:new un(0)}}]),vertexShader:Zt.meshtoon_vert,fragmentShader:Zt.meshtoon_frag},matcap:{uniforms:pi([st.common,st.bumpmap,st.normalmap,st.displacementmap,st.fog,{matcap:{value:null}}]),vertexShader:Zt.meshmatcap_vert,fragmentShader:Zt.meshmatcap_frag},points:{uniforms:pi([st.points,st.fog]),vertexShader:Zt.points_vert,fragmentShader:Zt.points_frag},dashed:{uniforms:pi([st.common,st.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Zt.linedashed_vert,fragmentShader:Zt.linedashed_frag},depth:{uniforms:pi([st.common,st.displacementmap]),vertexShader:Zt.depth_vert,fragmentShader:Zt.depth_frag},normal:{uniforms:pi([st.common,st.bumpmap,st.normalmap,st.displacementmap,{opacity:{value:1}}]),vertexShader:Zt.meshnormal_vert,fragmentShader:Zt.meshnormal_frag},sprite:{uniforms:pi([st.sprite,st.fog]),vertexShader:Zt.sprite_vert,fragmentShader:Zt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ht},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Zt.background_vert,fragmentShader:Zt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ht}},vertexShader:Zt.backgroundCube_vert,fragmentShader:Zt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Zt.cube_vert,fragmentShader:Zt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Zt.equirect_vert,fragmentShader:Zt.equirect_frag},distance:{uniforms:pi([st.common,st.displacementmap,{referencePosition:{value:new ie},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Zt.distance_vert,fragmentShader:Zt.distance_frag},shadow:{uniforms:pi([st.lights,st.fog,{color:{value:new un(0)},opacity:{value:1}}]),vertexShader:Zt.shadow_vert,fragmentShader:Zt.shadow_frag}};As.physical={uniforms:pi([As.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ht},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ht},clearcoatNormalScale:{value:new nn(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ht},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ht},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ht},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ht},sheen:{value:0},sheenColor:{value:new un(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ht},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ht},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ht},transmissionSamplerSize:{value:new nn},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ht},attenuationDistance:{value:0},attenuationColor:{value:new un(0)},specularColor:{value:new un(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ht},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ht},anisotropyVector:{value:new nn},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ht}}]),vertexShader:Zt.meshphysical_vert,fragmentShader:Zt.meshphysical_frag};var Au={r:0,b:0,g:0},Vv=new an,F0=new Ht;F0.set(-1,0,0,0,1,0,0,0,1);function Gv(i,e,t,n,s,r){let o=new un(0),a=s===!0?0:1,l,u,d=null,g=0,f=null,x=new WeakMap,_=null;function y(M){let b=M.isScene===!0?M.background:null;if(b&&b.isTexture){let m=b.mapping;(m===Ws||m===hr||m===Ga||m===Wa)&&M.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=h(M):b=e.get(b)}return b}function h(M){let b=M.background,m=x.get(M);m===void 0&&(m={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){m.texture.removeEventListener("dispose",m.onTextureDispose),m.texture=null,m.renderTarget.dispose(),m.renderTarget=null}},x.set(M,m));let E=M.backgroundBlurriness;if(m.texture!==b||m.version!==b.pmremVersion||m.blurriness!==E){let T=b.image;if(!(T&&(b.isCubeTexture===!0?T.length===6&&T.includes(void 0)===!1:T.height>0)))return null;_===null&&(_=new kd(i)),m.renderTarget=_.fromTexture(b,E,m.renderTarget),m.texture!==b&&(m.texture!==null&&m.texture.removeEventListener("dispose",m.onTextureDispose),b.addEventListener("dispose",m.onTextureDispose),m.texture=b),m.version=b.pmremVersion,m.blurriness=E}return m.renderTarget.texture}function c(M){let b=!1,m=y(M);m===null?w(o,a):m&&m.isColor&&(w(m,1),b=!0);let E=i.xr.getEnvironmentBlendMode();E==="additive"?t.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||b)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(M,b){let m=y(b);m&&m.isCubeTexture?(u===void 0&&(u=new ut(new Wo(1,1,1),new zn({name:"BackgroundCubeMaterial",uniforms:qr(As.backgroundCube.uniforms),vertexShader:As.backgroundCube.vertexShader,fragmentShader:As.backgroundCube.fragmentShader,side:ai,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(E,T,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(u)),u.material.uniforms.envMap.value=m,u.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Vv.makeRotationFromEuler(b.backgroundRotation)).transpose(),m.isRenderTargetTexture===!1&&u.material.uniforms.backgroundRotation.value.premultiply(F0),u.material.toneMapped=en.getTransfer(m.colorSpace)!==xn,(d!==m||g!==m.version||f!==i.toneMapping)&&(u.material.needsUpdate=!0,d=m,g=m.version,f=i.toneMapping),u.layers.enableAll(),M.unshift(u,u.geometry,u.material,0,0,null)):m&&m.isTexture&&(l===void 0&&(l=new ut(new kn(2,2),new zn({name:"BackgroundMaterial",uniforms:qr(As.background.uniforms),vertexShader:As.background.vertexShader,fragmentShader:As.background.fragmentShader,side:ur,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=m,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=en.getTransfer(m.colorSpace)!==xn,m.matrixAutoUpdate===!0&&m.updateMatrix(),l.material.uniforms.uvTransform.value.copy(m.matrix),(d!==m||g!==m.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,d=m,g=m.version,f=i.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function w(M,b){M.getRGB(Au,Rd(i)),t.buffers.color.setClear(Au.r,Au.g,Au.b,b,r)}function S(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),x=new WeakMap,_!==null&&(_.dispose(),_=null)}return{getClearColor:function(){return o},setClearColor:function(M,b=1){o.set(M),a=b,w(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(M){a=M,w(o,a)},render:c,addToRenderList:v,dispose:S}}function Wv(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(U,H,D,I,N){let Y=!1,F=g(U,I,D,H);r!==F&&(r=F,u(r.object)),Y=x(U,I,D,N),Y&&_(U,I,D,N),N!==null&&e.update(N,i.ELEMENT_ARRAY_BUFFER),(Y||o)&&(o=!1,S(U,H,D,I),N!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(N).buffer))}function l(){return i.createVertexArray()}function u(U){return i.bindVertexArray(U)}function d(U){return i.deleteVertexArray(U)}function g(U,H,D,I){let N=I.wireframe===!0,Y=n[H.id];Y===void 0&&(Y={},n[H.id]=Y);let F=U.isInstancedMesh===!0?U.id:0,X=Y[F];X===void 0&&(X={},Y[F]=X);let V=X[D.id];V===void 0&&(V={},X[D.id]=V);let z=V[N];return z===void 0&&(z=f(l()),V[N]=z),z}function f(U){let H=[],D=[],I=[];for(let N=0;N<t;N++)H[N]=0,D[N]=0,I[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:H,enabledAttributes:D,attributeDivisors:I,object:U,attributes:{},index:null}}function x(U,H,D,I){let N=r.attributes,Y=H.attributes,F=0,X=D.getAttributes();for(let V in X)if(X[V].location>=0){let oe=N[V],ce=Y[V];if(ce===void 0&&(V==="instanceMatrix"&&U.instanceMatrix&&(ce=U.instanceMatrix),V==="instanceColor"&&U.instanceColor&&(ce=U.instanceColor)),oe===void 0||oe.attribute!==ce||ce&&oe.data!==ce.data)return!0;F++}return r.attributesNum!==F||r.index!==I}function _(U,H,D,I){let N={},Y=H.attributes,F=0,X=D.getAttributes();for(let V in X)if(X[V].location>=0){let oe=Y[V];oe===void 0&&(V==="instanceMatrix"&&U.instanceMatrix&&(oe=U.instanceMatrix),V==="instanceColor"&&U.instanceColor&&(oe=U.instanceColor));let ce={};ce.attribute=oe,oe&&oe.data&&(ce.data=oe.data),N[V]=ce,F++}r.attributes=N,r.attributesNum=F,r.index=I}function y(){let U=r.newAttributes;for(let H=0,D=U.length;H<D;H++)U[H]=0}function h(U){c(U,0)}function c(U,H){let D=r.newAttributes,I=r.enabledAttributes,N=r.attributeDivisors;D[U]=1,I[U]===0&&(i.enableVertexAttribArray(U),I[U]=1),N[U]!==H&&(i.vertexAttribDivisor(U,H),N[U]=H)}function v(){let U=r.newAttributes,H=r.enabledAttributes;for(let D=0,I=H.length;D<I;D++)H[D]!==U[D]&&(i.disableVertexAttribArray(D),H[D]=0)}function w(U,H,D,I,N,Y,F){F===!0?i.vertexAttribIPointer(U,H,D,N,Y):i.vertexAttribPointer(U,H,D,I,N,Y)}function S(U,H,D,I){y();let N=I.attributes,Y=D.getAttributes(),F=H.defaultAttributeValues;for(let X in Y){let V=Y[X];if(V.location>=0){let z=N[X];if(z===void 0&&(X==="instanceMatrix"&&U.instanceMatrix&&(z=U.instanceMatrix),X==="instanceColor"&&U.instanceColor&&(z=U.instanceColor)),z!==void 0){let oe=z.normalized,ce=z.itemSize,be=e.get(z);if(be===void 0)continue;let Q=be.buffer,_e=be.type,Ee=be.bytesPerElement,Ne=_e===i.INT||_e===i.UNSIGNED_INT||z.gpuType===Gc;if(z.isInterleavedBufferAttribute){let K=z.data,p=K.isInterleavedBuffer===!0?K.stride:K.itemSize,ge=z.offset;if(K.isInstancedInterleavedBuffer||K.isInstancedBufferAttribute){for(let de=0;de<V.locationSize;de++)c(V.location+de,K.meshPerAttribute);U.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let de=0;de<V.locationSize;de++)h(V.location+de);i.bindBuffer(i.ARRAY_BUFFER,Q);for(let de=0;de<V.locationSize;de++)w(V.location+de,ce/V.locationSize,_e,oe,p*Ee,(ge+ce/V.locationSize*de)*Ee,Ne)}else{if(z.isInstancedBufferAttribute){for(let K=0;K<V.locationSize;K++)c(V.location+K,z.meshPerAttribute);U.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=z.meshPerAttribute*z.count)}else for(let K=0;K<V.locationSize;K++)h(V.location+K);i.bindBuffer(i.ARRAY_BUFFER,Q);for(let K=0;K<V.locationSize;K++)w(V.location+K,ce/V.locationSize,_e,oe,ce*Ee,ce/V.locationSize*K*Ee,Ne)}}else if(F!==void 0){let oe=F[X];if(oe!==void 0)switch(oe.length){case 2:i.vertexAttrib2fv(V.location,oe);break;case 3:i.vertexAttrib3fv(V.location,oe);break;case 4:i.vertexAttrib4fv(V.location,oe);break;default:i.vertexAttrib1fv(V.location,oe)}}}}v()}function M(){T();for(let U in n){let H=n[U];for(let D in H){let I=H[D];for(let N in I){let Y=I[N];for(let F in Y)d(Y[F].object),delete Y[F];delete I[N]}}delete n[U]}}function b(U){if(n[U.id]===void 0)return;let H=n[U.id];for(let D in H){let I=H[D];for(let N in I){let Y=I[N];for(let F in Y)d(Y[F].object),delete Y[F];delete I[N]}}delete n[U.id]}function m(U){for(let H in n){let D=n[H];for(let I in D){let N=D[I];if(N[U.id]===void 0)continue;let Y=N[U.id];for(let F in Y)d(Y[F].object),delete Y[F];delete N[U.id]}}}function E(U){for(let H in n){let D=n[H],I=U.isInstancedMesh===!0?U.id:0,N=D[I];if(N!==void 0){for(let Y in N){let F=N[Y];for(let X in F)d(F[X].object),delete F[X];delete N[Y]}delete D[I],Object.keys(D).length===0&&delete n[H]}}}function T(){P(),o=!0,r!==s&&(r=s,u(r.object))}function P(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:T,resetDefaultState:P,dispose:M,releaseStatesOfGeometry:b,releaseStatesOfObject:E,releaseStatesOfProgram:m,initAttributes:y,enableAttribute:h,disableUnusedAttributes:v}}function Xv(i,e,t){let n;function s(l){n=l}function r(l,u){i.drawArrays(n,l,u),t.update(u,n,1)}function o(l,u,d){d!==0&&(i.drawArraysInstanced(n,l,u,d),t.update(u,n,d))}function a(l,u,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,d);let f=0;for(let x=0;x<d;x++)f+=u[x];t.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function qv(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let m=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(m.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(m){return!(m!==yi&&n.convert(m)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(m){let E=m===os&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(m!==zi&&m!==Hi&&!E&&n.convert(m)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(m){if(m==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";m="mediump"}return m==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=t.precision!==void 0?t.precision:"highp",d=l(u);d!==u&&(Bt("WebGLRenderer:",u,"not supported, using",d,"instead."),u=d);let g=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&g===!1;t.reversedDepthBuffer===!0&&g===!1&&Bt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&g===!0&&Bt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let x=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),h=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),c=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),w=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),M=i.getParameter(i.MAX_SAMPLES),b=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:u,logarithmicDepthBuffer:f,reversedDepthBuffer:g,maxTextures:x,maxVertexTextures:_,maxTextureSize:y,maxCubemapSize:h,maxAttributes:c,maxVertexUniforms:v,maxVaryings:w,maxFragmentUniforms:S,maxSamples:M,samples:b}}function Yv(i){let e=this,t=null,n=0,s=!1,r=!1,o=new is,a=new Ht,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(g,f){let x=g.length!==0||f||n!==0||s;return s=f,n=g.length,x},this.beginShadows=function(){r=!0,d(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(g,f){t=d(g,f,0)},this.setState=function(g,f,x){let _=g.clippingPlanes,y=g.clipIntersection,h=g.clipShadows,c=i.get(g);if(!s||_===null||_.length===0||r&&!h)r?d(null):u();else{let v=r?0:n,w=v*4,S=c.clippingState||null;l.value=S,S=d(_,f,w,x);for(let M=0;M!==w;++M)S[M]=t[M];c.clippingState=S,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=v}};function u(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function d(g,f,x,_){let y=g!==null?g.length:0,h=null;if(y!==0){if(h=l.value,_!==!0||h===null){let c=x+y*4,v=f.matrixWorldInverse;a.getNormalMatrix(v),(h===null||h.length<c)&&(h=new Float32Array(c));for(let w=0,S=x;w!==y;++w,S+=4)o.copy(g[w]).applyMatrix4(v,a),o.normal.toArray(h,S),h[S+3]=o.constant}l.value=h,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,h}}var x0=256,$v=3,Zv=20,O0=256,B0=16,Jv=3,Kv=new ie,Qv=new un,Iu=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Cu(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=Kv}=r,l=this._renderer;this._setSize(o);let u=this._allocateTarget(),d=this._getSourceTarget(!0);t>0&&(d.texture.mipmapsAutoUpdate=!1);let g=l.autoClear,f=l.autoClearColor,x=l.autoClearDepth,_=l.autoClearStencil,y=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(e.background=l.getClearColor(Qv));let h=new qo(n,s,d);return h.position.copy(a),h.update(l,e),l.autoClear=g,l.autoClearColor=f,l.autoClearDepth=x,l.autoClearStencil=_,e.background=y,t>0&&(d.texture.mipmapsAutoUpdate=!0,this._blur(u,t)),this._applyPMREM(u),u}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(x0,Tu(e))}_fromTexture(e,t){e.mapping===Ws||e.mapping===hr?this._setSize(e.image.length===0?x0:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Pu(e,!1,!1),n=Math.log2(e)-$v;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Pu(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=jv(),this._integrationMaterial=ey());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/B0);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-Jv)r.roughness.value=a,this._cubeMapGenerator.render(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(O0*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=ty());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function jv(){return Ko("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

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
	`)}function ey(){return Ko("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:B0}},`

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
	`)}function ty(){return Ko("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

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
	`)}function ny(i){let e=new WeakMap,t=new WeakMap,n=null;function s(f,x=!1){return f==null?null:x?o(f):r(f)}function r(f){if(f&&f.isTexture){let x=f.mapping;if(x===Ga||x===Wa)if(e.has(f)){let _=e.get(f).texture;return a(_,f.mapping)}else{let _=f.image;if(_&&_.height>0){let y=new el(_.height);return y.fromEquirectangularTexture(i,f),e.set(f,y),f.addEventListener("dispose",u),a(y.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let x=f.mapping,_=x===Ga||x===Wa,y=x===Ws||x===hr;if(_||y){let h=t.get(f),c=h!==void 0?h.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==c)return n===null&&(n=new Iu(i)),h=_?n.fromEquirectangular(f,h):n.fromCubemap(f,h),h.texture.pmremVersion=f.pmremVersion,t.set(f,h),h.texture;if(h!==void 0)return h.texture;{let v=f.image;return _&&v&&v.height>0||y&&v&&l(v)?(n===null&&(n=new Iu(i)),h=_?n.fromEquirectangular(f):n.fromCubemap(f),h.texture.pmremVersion=f.pmremVersion,t.set(f,h),f.addEventListener("dispose",d),h.texture):null}}}return f}function a(f,x){return x===Ga?f.mapping=Ws:x===Wa&&(f.mapping=hr),f}function l(f){let x=0,_=6;for(let y=0;y<_;y++)f[y]!==void 0&&x++;return x===_}function u(f){let x=f.target;x.removeEventListener("dispose",u);let _=e.get(x);_!==void 0&&(e.delete(x),_.dispose())}function d(f){let x=f.target;x.removeEventListener("dispose",d);let _=t.get(x);_!==void 0&&(t.delete(x),_.dispose())}function g(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:g}}function iy(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&xs("WebGLRenderer: "+n+" extension not supported."),s}}}function sy(i,e,t,n){let s={},r=new WeakMap,o=new FinalizationRegistry(_=>delete s[_]);function a(_){l(_.target)}function l(_){_.index!==null&&e.remove(_.index);for(let h in _.attributes)e.remove(_.attributes[h]);_.removeEventListener("dispose",a),delete s[_.id],o.unregister(_);let y=r.get(_);y&&(e.remove(y),r.delete(_)),n.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,t.memory.geometries--}function u(_,y){return s[y.id]!==void 0||(y.addEventListener("dispose",a),s[y.id]=new WeakRef(y),o.register(y,y.id,y),t.memory.geometries++),y}function d(_){let y=_.attributes;for(let h in y)e.update(y[h],i.ARRAY_BUFFER)}function g(_){let y=_.index,h=_.attributes.position,c=0;if(h===void 0)return;let v=y!==null?y.count:h.count-1,w=h.count>=65535?Ia:Pa,S=new w(Math.ceil(v/3)*6,1),M=S.array;if(y!==null){let m=y.array;c=y.version;for(let E=0,T=0;E<v;E+=3){let P=m[E+0],U=m[E+1],H=m[E+2];M[T++]=P,M[T++]=U,M[T++]=U,M[T++]=H,M[T++]=H,M[T++]=P}}else{c=h.version;for(let m=0,E=0;m<v;m+=3){let T=m+0,P=m+1,U=m+2;M[E++]=T,M[E++]=P,M[E++]=P,M[E++]=U,M[E++]=U,M[E++]=T}}S.version=c;let b=r.get(_);b&&e.remove(b),r.set(_,S)}function f(_){let y=r.get(_);if(y){let h=_.index;h!==null&&y.version<h.version&&g(_)}else g(_);return r.get(_)}function x(){for(let _ in s){let y=s[_].deref();y!==void 0&&l(y)}}return{get:u,update:d,getWireframeAttribute:f,dispose:x}}function ry(i,e,t){let n;function s(g){n=g}let r,o;function a(g){r=g.type,o=g.bytesPerElement}function l(g,f){i.drawElements(n,f,r,g*o),t.update(f,n,1)}function u(g,f,x){x!==0&&(i.drawElementsInstanced(n,f,r,g*o,x),t.update(f,n,x))}function d(g,f,x){if(x===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,g,0,x);let y=0;for(let h=0;h<x;h++)y+=f[h];t.update(y,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=u,this.renderMultiDraw=d}function oy(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:Ut("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function ay(i,e,t){let n=new WeakMap,s=new wn;function r(o,a,l){let u=o.morphTargetInfluences,d=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,g=d!==void 0?d.length:0,f=n.get(a);if(f===void 0||f.count!==g){let T=function(){m.dispose(),n.delete(a),a.removeEventListener("dispose",T)};f!==void 0&&f.texture.dispose();let x=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,h=a.morphAttributes.position||[],c=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],w=0;x===!0&&(w=1),_===!0&&(w=2),y===!0&&(w=3);let S=a.attributes.position.count*w,M=1;S>e.maxTextureSize&&(M=Math.ceil(S/e.maxTextureSize),S=e.maxTextureSize);let b=new Float32Array(S*M*4*g),m=new Aa(b,S,M,g);m.type=Hi,m.needsUpdate=!0;let E=w*4;for(let P=0;P<g;P++){let U=h[P],H=c[P],D=v[P],I=S*M*4*P;for(let N=0;N<U.count;N++){let Y=N*E;x===!0&&(s.fromBufferAttribute(U,N),b[I+Y+0]=s.x,b[I+Y+1]=s.y,b[I+Y+2]=s.z,b[I+Y+3]=0),_===!0&&(s.fromBufferAttribute(H,N),b[I+Y+4]=s.x,b[I+Y+5]=s.y,b[I+Y+6]=s.z,b[I+Y+7]=0),y===!0&&(s.fromBufferAttribute(D,N),b[I+Y+8]=s.x,b[I+Y+9]=s.y,b[I+Y+10]=s.z,b[I+Y+11]=D.itemSize===4?s.w:1)}}f={count:g,texture:m,size:new nn(S,M)},n.set(a,f),a.addEventListener("dispose",T)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let x=0;for(let y=0;y<u.length;y++)x+=u[y];let _=a.morphTargetsRelative?1:1-x;l.getUniforms().setValue(i,"morphTargetBaseInfluence",_),l.getUniforms().setValue(i,"morphTargetInfluences",u)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function ly(i,e,t,n,s){let r=new WeakMap;function o(u){let d=s.render.frame,g=u.geometry,f=e.get(u,g);if(r.get(f)!==d&&(e.update(f),r.set(f,d)),u.isInstancedMesh&&(u.hasEventListener("dispose",l)===!1&&u.addEventListener("dispose",l),r.get(u)!==d&&(t.update(u.instanceMatrix,i.ARRAY_BUFFER),u.instanceColor!==null&&t.update(u.instanceColor,i.ARRAY_BUFFER),r.set(u,d))),u.isSkinnedMesh){let x=u.skeleton;r.get(x)!==d&&(x.update(),r.set(x,d))}return f}function a(){r=new WeakMap}function l(u){let d=u.target;d.removeEventListener("dispose",l),n.releaseStatesOfObject(d),t.remove(d.instanceMatrix),d.instanceColor!==null&&t.remove(d.instanceColor)}return{update:o,dispose:a}}var cy={[rd]:"LINEAR_TONE_MAPPING",[od]:"REINHARD_TONE_MAPPING",[ad]:"CINEON_TONE_MAPPING",[ld]:"ACES_FILMIC_TONE_MAPPING",[ud]:"AGX_TONE_MAPPING",[hd]:"NEUTRAL_TONE_MAPPING",[cd]:"CUSTOM_TONE_MAPPING"};function uy(i,e,t,n,s,r){let o=new vi(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,u=null,d=new Jn;d.setAttribute("position",new ni([-1,3,0,-1,-1,0,3,-1,0],3)),d.setAttribute("uv",new ni([0,2,0,0,2,0],2));let g=new bc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new ut(d,g),x=new Fc(-1,1,1,-1,0,1),_=null,y=null,h=!1,c,v=null,w=[],S=!1,M=performance.now();this.setSize=function(b,m){o.setSize(b,m),a!==null&&a.setSize(b,m),l!==null&&l.setSize(b,m);for(let E=0;E<w.length;E++){let T=w[E];T.setSize&&T.setSize(b,m)}},this.setEffects=function(b){w=b,S=w.length>0&&w[0].isRenderPass===!0;let m=o.width,E=o.height;w.length>0&&a===null&&(a=new vi(m,E,{type:os,depthBuffer:!1,stencilBuffer:!1}),l=new vi(m,E,{type:os,depthBuffer:!1,stencilBuffer:!1}));let T=s===!0&&w.some(P=>P.needsDepthTexture===!0);T!==(o.depthTexture!==null)&&(T===!0&&u===null&&(u=new Gs(m,E),r===!0&&(u.format=Es,u.type=Xr)),o.dispose(),o.depthTexture=T?u:null,o.resolveDepthBuffer=T,o.storeMultisampledDepthBuffer=T);for(let P=0;P<w.length;P++){let U=w[P];U.setSize&&U.setSize(m,E),T&&U.needsDepthTexture===!0&&U.setDepthTexture&&U.setDepthTexture(u)}},this.begin=function(b,m){if(h||b.toneMapping===bs&&w.length===0)return!1;if(v=m,m!==null){let E=m.width,T=m.height;(o.width!==E||o.height!==T)&&this.setSize(E,T)}return S===!1&&b.setRenderTarget(o),c=b.toneMapping,b.toneMapping=bs,!0},this.hasRenderPass=function(){return S},this.end=function(b){b.toneMapping=c,h=!0;let m=performance.now(),E=(m-M)/1e3;M=m;let T=o,P=a;for(let U=0;U<w.length;U++){let H=w[U];H.enabled!==!1&&(H.render(b,P,T,E),H.needsSwap!==!1&&(T=P,P=P===a?l:a))}if(_!==b.outputColorSpace||y!==b.toneMapping){_=b.outputColorSpace,y=b.toneMapping,g.defines={},en.getTransfer(_)===xn&&(g.defines.SRGB_TRANSFER="");let U=cy[y];U&&(g.defines[U]=""),g.needsUpdate=!0}g.uniforms.tDiffuse.value=T.texture,b.setRenderTarget(v),b.render(f,x),v=null,h=!1},this.isCompositing=function(){return h},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),u!==null&&u.dispose(),d.dispose(),g.dispose()}}var k0=new _i,z0=new Gs(1,1),H0=new Da(1),V0=new Aa,G0=new vc,W0=new La,_0=[],v0=[],y0=new Float32Array(16),M0=new Float32Array(9),S0=new Float32Array(4);function Qo(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=_0[s];if(r===void 0&&(r=new Float32Array(s),_0[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Kn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Qn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Du(i,e){let t=v0[e];t===void 0&&(t=new Int32Array(e),v0[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function hy(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function dy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Kn(t,e))return;i.uniform2fv(this.addr,e),Qn(t,e)}}function fy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Kn(t,e))return;i.uniform3fv(this.addr,e),Qn(t,e)}}function py(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Kn(t,e))return;i.uniform4fv(this.addr,e),Qn(t,e)}}function my(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Kn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Qn(t,e)}else{if(Kn(t,n))return;S0.set(n),i.uniformMatrix2fv(this.addr,!1,S0),Qn(t,n)}}function gy(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Kn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Qn(t,e)}else{if(Kn(t,n))return;M0.set(n),i.uniformMatrix3fv(this.addr,!1,M0),Qn(t,n)}}function xy(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Kn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Qn(t,e)}else{if(Kn(t,n))return;y0.set(n),i.uniformMatrix4fv(this.addr,!1,y0),Qn(t,n)}}function _y(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function vy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Kn(t,e))return;i.uniform2iv(this.addr,e),Qn(t,e)}}function yy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Kn(t,e))return;i.uniform3iv(this.addr,e),Qn(t,e)}}function My(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Kn(t,e))return;i.uniform4iv(this.addr,e),Qn(t,e)}}function Sy(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function by(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Kn(t,e))return;i.uniform2uiv(this.addr,e),Qn(t,e)}}function wy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Kn(t,e))return;i.uniform3uiv(this.addr,e),Qn(t,e)}}function Ey(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Kn(t,e))return;i.uniform4uiv(this.addr,e),Qn(t,e)}}function Nu(i){return i.version===0&&(i.compareFunction=bd,i.needsUpdate=!0),i}function Ty(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Nu(z0):r=k0,t.setTexture2D(e||r,s)}function Ay(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||G0,s)}function Ry(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Nu(H0):r=W0,t.setTextureCube(e||r,s)}function Cy(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||V0,s)}function Py(i){switch(i){case 5126:return hy;case 35664:return dy;case 35665:return fy;case 35666:return py;case 35674:return my;case 35675:return gy;case 35676:return xy;case 5124:case 35670:return _y;case 35667:case 35671:return vy;case 35668:case 35672:return yy;case 35669:case 35673:return My;case 5125:return Sy;case 36294:return by;case 36295:return wy;case 36296:return Ey;case 35678:case 36198:case 36298:case 36306:case 35682:return Ty;case 35679:case 36299:case 36307:return Ay;case 35680:case 36300:case 36308:case 36293:return Ry;case 36289:case 36303:case 36311:case 36292:return Cy}}function Iy(i,e){i.uniform1fv(this.addr,e)}function Ly(i,e){let t=Qo(e,this.size,2);i.uniform2fv(this.addr,t)}function Dy(i,e){let t=Qo(e,this.size,3);i.uniform3fv(this.addr,t)}function Ny(i,e){let t=Qo(e,this.size,4);i.uniform4fv(this.addr,t)}function Uy(i,e){let t=Qo(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Fy(i,e){let t=Qo(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Oy(i,e){let t=Qo(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function By(i,e){i.uniform1iv(this.addr,e)}function ky(i,e){i.uniform2iv(this.addr,e)}function zy(i,e){i.uniform3iv(this.addr,e)}function Hy(i,e){i.uniform4iv(this.addr,e)}function Vy(i,e){i.uniform1uiv(this.addr,e)}function Gy(i,e){i.uniform2uiv(this.addr,e)}function Wy(i,e){i.uniform3uiv(this.addr,e)}function Xy(i,e){i.uniform4uiv(this.addr,e)}function qy(i,e,t){let n=this.cache,s=e.length,r=Du(t,s);Kn(n,r)||(i.uniform1iv(this.addr,r),Qn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Nu(z0):o=k0;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function Yy(i,e,t){let n=this.cache,s=e.length,r=Du(t,s);Kn(n,r)||(i.uniform1iv(this.addr,r),Qn(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||G0,r[o])}function $y(i,e,t){let n=this.cache,s=e.length,r=Du(t,s);Kn(n,r)||(i.uniform1iv(this.addr,r),Qn(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Nu(H0):o=W0;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function Zy(i,e,t){let n=this.cache,s=e.length,r=Du(t,s);Kn(n,r)||(i.uniform1iv(this.addr,r),Qn(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||V0,r[o])}function Jy(i){switch(i){case 5126:return Iy;case 35664:return Ly;case 35665:return Dy;case 35666:return Ny;case 35674:return Uy;case 35675:return Fy;case 35676:return Oy;case 5124:case 35670:return By;case 35667:case 35671:return ky;case 35668:case 35672:return zy;case 35669:case 35673:return Hy;case 5125:return Vy;case 36294:return Gy;case 36295:return Wy;case 36296:return Xy;case 35678:case 36198:case 36298:case 36306:case 35682:return qy;case 35679:case 36299:case 36307:return Yy;case 35680:case 36300:case 36308:case 36293:return $y;case 36289:case 36303:case 36311:case 36292:return Zy}}var zd=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Py(t.type)}},Hd=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Jy(t.type)}},Vd=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},Od=/(\w+)(\])?(\[|\.)?/g;function b0(i,e){i.seq.push(e),i.map[e.id]=e}function Ky(i,e,t){let n=i.name,s=n.length;for(Od.lastIndex=0;;){let r=Od.exec(n),o=Od.lastIndex,a=r[1],l=r[2]==="]",u=r[3];if(l&&(a=a|0),u===void 0||u==="["&&o+2===s){b0(t,u===void 0?new zd(a,i,e):new Hd(a,i,e));break}else{let g=t.map[a];g===void 0&&(g=new Vd(a),b0(t,g)),t=g}}}var Jo=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);Ky(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function w0(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Qy=37297,jy=0;function e1(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var E0=new Ht;function t1(i){en._getMatrix(E0,en.workingColorSpace,i);let e=`mat3( ${E0.elements.map(t=>t.toFixed(4))} )`;switch(en.getTransfer(i)){case Ea:return[e,"LinearTransferOETF"];case xn:return[e,"sRGBTransferOETF"];default:return Bt("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function T0(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+e1(i.getShaderSource(e),a)}else return r}function n1(i,e){let t=t1(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var i1={[rd]:"Linear",[od]:"Reinhard",[ad]:"Cineon",[ld]:"ACESFilmic",[ud]:"AgX",[hd]:"Neutral",[cd]:"Custom"};function s1(i,e){let t=i1[e];return t===void 0?(Bt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Ru=new ie;function r1(){en.getLuminanceCoefficients(Ru);let i=Ru.x.toFixed(4),e=Ru.y.toFixed(4),t=Ru.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function o1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ja).join(`
`)}function a1(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function l1(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function ja(i){return i!==""}function A0(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function R0(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var c1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Gd(i){return i.replace(c1,u1)}function u1(i,e){let t=Zt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Gd(t)}var h1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function C0(i){return i.replace(h1,d1)}function d1(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function P0(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var f1={[Ha]:"SHADOWMAP_TYPE_PCF",[Yo]:"SHADOWMAP_TYPE_VSM"};function p1(i){return f1[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var m1={[hr]:"ENVMAP_MODE_REFRACTION"};function g1(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":m1[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var x1={[sd]:"ENVMAP_BLENDING_MULTIPLY",[$p]:"ENVMAP_BLENDING_MIX",[Zp]:"ENVMAP_BLENDING_ADD"};function _1(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":x1[i.combine]||"ENVMAP_BLENDING_NONE"}function v1(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=p1(t),u=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",d=g1(t),g=_1(t),f=o1(t),x=a1(r),_=s.createProgram(),y,h,c=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(ja).join(`
`),y.length>0&&(y+=`
`),h=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(ja).join(`
`),h.length>0&&(h+=`
`)):(y=[P0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ja).join(`
`),h=[P0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",t.envMap?"#define "+g:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==bs?"#define TONE_MAPPING":"",t.toneMapping!==bs?Zt.tonemapping_pars_fragment:"",t.toneMapping!==bs?s1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Zt.colorspace_pars_fragment,n1("linearToOutputTexel",t.outputColorSpace),r1(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ja).join(`
`)),o=Gd(o),o=A0(o,t),o=R0(o,t),a=Gd(a),a=A0(a,t),a=R0(a,t),o=C0(o),a=C0(a),t.isRawShaderMaterial!==!0&&(c=`#version 300 es
`,y=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,h=["#define varying in",t.glslVersion===Ed?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Ed?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+h);let v=c+y+o,w=c+h+a,S=w0(s,s.VERTEX_SHADER,v),M=w0(s,s.FRAGMENT_SHADER,w);s.attachShader(_,S),s.attachShader(_,M),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function b(P){if(i.debug.checkShaderErrors){let U=s.getProgramInfoLog(_)||"",H=s.getShaderInfoLog(S)||"",D=s.getShaderInfoLog(M)||"",I=U.trim(),N=H.trim(),Y=D.trim(),F=!0,X=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(F=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,S,M);else{let V=T0(s,S,"vertex"),z=T0(s,M,"fragment");Ut("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+I+`
`+V+`
`+z)}else I!==""?Bt("WebGLProgram: Program Info Log:",I):(N===""||Y==="")&&(X=!1);X&&(P.diagnostics={runnable:F,programLog:I,vertexShader:{log:N,prefix:y},fragmentShader:{log:Y,prefix:h}})}s.deleteShader(S),s.deleteShader(M),m=new Jo(s,_),E=l1(s,_)}let m;this.getUniforms=function(){return m===void 0&&b(this),m};let E;this.getAttributes=function(){return E===void 0&&b(this),E};let T=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=s.getProgramParameter(_,Qy)),T},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=jy++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=S,this.fragmentShader=M,this}var y1=0,Wd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Xd(e),t.set(e,n)),n}},Xd=class{constructor(e){this.id=y1++,this.code=e,this.usedTimes=0}};function M1(i){return i===dr||i===Za||i===Ja}function S1(i,e,t,n,s,r){let o=new Ra,a=new Wd,l=new Set,u=[],d=new Map,g=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(m){return l.add(m),m===0?"uv":`uv${m}`}function _(m,E,T,P,U,H){let D=P.fog,I=U.geometry,N=m.isMeshStandardMaterial||m.isMeshLambertMaterial||m.isMeshPhongMaterial?P.environment:null,Y=m.isMeshStandardMaterial||m.isMeshLambertMaterial&&!m.envMap||m.isMeshPhongMaterial&&!m.envMap,F=e.get(m.envMap||N,Y),X=f[m.type],V=n.precision;m.precision!==null&&(V=n.getMaxPrecision(m.precision),V!==m.precision&&Bt("WebGLProgram.getParameters:",m.precision,"not supported, using",V,"instead."));let z=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,oe=z!==void 0?z.length:0,ce=0;I.morphAttributes.position!==void 0&&(ce=1),I.morphAttributes.normal!==void 0&&(ce=2),I.morphAttributes.color!==void 0&&(ce=3);let be,Q,_e,Ee;if(X){let $e=As[X];be=$e.vertexShader,Q=$e.fragmentShader}else{be=m.vertexShader,Q=m.fragmentShader;let $e=a.getVertexShaderStage(m),$=a.getFragmentShaderStage(m);a.update(m,$e,$),_e=$e.id,Ee=$.id}let Ne=i.getRenderTarget(),K=i.state.buffers.depth.getReversed(),p=U.isInstancedMesh===!0,ge=U.isBatchedMesh===!0,de=!!m.map,Re=!!m.matcap,Ze=!!F,ze=Ze&&F.isPMREMTexture===!0,He=!!m.aoMap,_t=!!m.lightMap,sn=!!m.bumpMap&&m.wireframe===!1,Le=!!m.normalMap,ve=!!m.displacementMap,tt=!!m.emissiveMap,Ye=!!m.metalnessMap,vt=!!m.roughnessMap,bt=m.anisotropy>0,W=m.clearcoat>0,Gt=m.diffuseRoughness>0,mt=m.dispersion>0,Nt=m.retroreflectivity>0,Te=m.iridescence>0,Ft=m.sheen>0,et=m.transmission>0,je=bt&&!!m.anisotropyMap,L=W&&!!m.clearcoatMap,A=W&&!!m.clearcoatNormalMap,J=W&&!!m.clearcoatRoughnessMap,q=Gt&&!!m.diffuseRoughnessMap,re=Te&&!!m.iridescenceMap,Ie=Te&&!!m.iridescenceThicknessMap,Ve=Ft&&!!m.sheenColorMap,ae=Ft&&!!m.sheenRoughnessMap,ue=!!m.specularMap,Ge=!!m.specularColorMap,it=!!m.specularIntensityMap,B=et&&!!m.transmissionMap,me=et&&!!m.thicknessMap,Me=!!m.gradientMap,Ae=!!m.alphaMap,Ce=m.alphaTest>0,Xe=!!m.alphaHash,Be=!!m.extensions,we=bs;m.toneMapped&&(Ne===null||Ne.isXRRenderTarget===!0)&&(we=i.toneMapping);let wt=ze?F.isCompressedCubeTexture?F.image[0].mipmaps:F.mipmaps:null,ot={shaderID:X,shaderType:m.type,shaderName:m.name,vertexShader:be,fragmentShader:Q,defines:m.defines,customVertexShaderID:_e,customFragmentShaderID:Ee,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:V,batching:ge,batchingColor:ge&&U._colorsTexture!==null,instancing:p,instancingColor:p&&U.instanceColor!==null,instancingMorph:p&&U.morphTexture!==null,outputColorSpace:Ne===null?i.outputColorSpace:Ne.isXRRenderTarget===!0?Ne.texture.colorSpace:en.workingColorSpace,alphaToCoverage:!!m.alphaToCoverage,map:de,matcap:Re,envMap:Ze,envMapMode:Ze&&F.mapping,envMapPMREM:ze,envMapMaxLod:ze?wt.length-1:null,envMapSize:ze?wt[0].width:null,aoMap:He,lightMap:_t,bumpMap:sn,normalMap:Le,displacementMap:ve,emissiveMap:tt,normalMapObjectSpace:Le&&m.normalMapType===Qp,normalMapTangentSpace:Le&&m.normalMapType===yd,packedNormalMap:Le&&m.normalMapType===yd&&M1(m.normalMap.format),metalnessMap:Ye,roughnessMap:vt,anisotropy:bt,anisotropyMap:je,clearcoat:W,clearcoatMap:L,clearcoatNormalMap:A,clearcoatRoughnessMap:J,diffuseRoughness:Gt,diffuseRoughnessMap:q,dispersion:mt,retroreflection:Nt,iridescence:Te,iridescenceMap:re,iridescenceThicknessMap:Ie,sheen:Ft,sheenColorMap:Ve,sheenRoughnessMap:ae,specularMap:ue,specularColorMap:Ge,specularIntensityMap:it,transmission:et,transmissionMap:B,thicknessMap:me,gradientMap:Me,opaque:m.transparent===!1&&m.blending===$o&&m.alphaToCoverage===!1,alphaMap:Ae,alphaTest:Ce,alphaHash:Xe,combine:m.combine,mapUv:de&&x(m.map.channel),aoMapUv:He&&x(m.aoMap.channel),lightMapUv:_t&&x(m.lightMap.channel),bumpMapUv:sn&&x(m.bumpMap.channel),normalMapUv:Le&&x(m.normalMap.channel),displacementMapUv:ve&&x(m.displacementMap.channel),emissiveMapUv:tt&&x(m.emissiveMap.channel),metalnessMapUv:Ye&&x(m.metalnessMap.channel),roughnessMapUv:vt&&x(m.roughnessMap.channel),anisotropyMapUv:je&&x(m.anisotropyMap.channel),clearcoatMapUv:L&&x(m.clearcoatMap.channel),clearcoatNormalMapUv:A&&x(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:J&&x(m.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:q&&x(m.diffuseRoughnessMap.channel),iridescenceMapUv:re&&x(m.iridescenceMap.channel),iridescenceThicknessMapUv:Ie&&x(m.iridescenceThicknessMap.channel),sheenColorMapUv:Ve&&x(m.sheenColorMap.channel),sheenRoughnessMapUv:ae&&x(m.sheenRoughnessMap.channel),specularMapUv:ue&&x(m.specularMap.channel),specularColorMapUv:Ge&&x(m.specularColorMap.channel),specularIntensityMapUv:it&&x(m.specularIntensityMap.channel),transmissionMapUv:B&&x(m.transmissionMap.channel),thicknessMapUv:me&&x(m.thicknessMap.channel),alphaMapUv:Ae&&x(m.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(Le||bt),vertexNormals:!!I.attributes.normal,vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!I.attributes.uv&&(de||Ae),fog:!!D,useFog:m.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:m.wireframe===!1&&(m.flatShading===!0||I.attributes.normal===void 0&&Le===!1&&(m.isMeshLambertMaterial||m.isMeshPhongMaterial||m.isMeshStandardMaterial||m.isMeshPhysicalMaterial)),sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:g,reversedDepthBuffer:K,skinning:U.isSkinnedMesh===!0,hasPositionAttribute:I.attributes.position!==void 0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:oe,morphTextureStride:ce,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbeGrids:H.filter($e=>$e.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:m.dithering,shadowMapEnabled:i.shadowMap.enabled&&T.length>0,shadowMapType:i.shadowMap.type,toneMapping:we,decodeVideoTexture:de&&m.map.isVideoTexture===!0&&en.getTransfer(m.map.colorSpace)===xn,decodeVideoTextureEmissive:tt&&m.emissiveMap.isVideoTexture===!0&&en.getTransfer(m.emissiveMap.colorSpace)===xn,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===Ss,flipSided:m.side===ai,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:Be&&m.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Be&&m.extensions.multiDraw===!0||ge)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return ot.vertexUv1s=l.has(1),ot.vertexUv2s=l.has(2),ot.vertexUv3s=l.has(3),l.clear(),ot}function y(m){let E=[];if(m.shaderID?E.push(m.shaderID):(E.push(m.customVertexShaderID),E.push(m.customFragmentShaderID)),m.defines!==void 0)for(let T in m.defines)E.push(T),E.push(m.defines[T]);return m.isRawShaderMaterial===!1&&(h(E,m),c(E,m)),E.push(m.customProgramCacheKey),E.join()}function h(m,E){m.push(E.precision),m.push(E.outputColorSpace),m.push(E.envMapMode),m.push(E.envMapPMREM),m.push(E.envMapMaxLod),m.push(E.envMapSize),m.push(E.mapUv),m.push(E.alphaMapUv),m.push(E.lightMapUv),m.push(E.aoMapUv),m.push(E.bumpMapUv),m.push(E.normalMapUv),m.push(E.displacementMapUv),m.push(E.emissiveMapUv),m.push(E.metalnessMapUv),m.push(E.roughnessMapUv),m.push(E.anisotropyMapUv),m.push(E.clearcoatMapUv),m.push(E.clearcoatNormalMapUv),m.push(E.clearcoatRoughnessMapUv),m.push(E.diffuseRoughnessMapUv),m.push(E.iridescenceMapUv),m.push(E.iridescenceThicknessMapUv),m.push(E.sheenColorMapUv),m.push(E.sheenRoughnessMapUv),m.push(E.specularMapUv),m.push(E.specularColorMapUv),m.push(E.specularIntensityMapUv),m.push(E.transmissionMapUv),m.push(E.thicknessMapUv),m.push(E.combine),m.push(E.fogExp2),m.push(E.sizeAttenuation),m.push(E.morphTargetsCount),m.push(E.numSunLights),m.push(E.numDirLights),m.push(E.numPointLights),m.push(E.numSpotLights),m.push(E.numSpotLightMaps),m.push(E.numHemiLights),m.push(E.numRectAreaLights),m.push(E.numSunLightShadows),m.push(E.numDirLightShadows),m.push(E.numPointLightShadows),m.push(E.numSpotLightShadows),m.push(E.numSpotLightShadowsWithMaps),m.push(E.numLightProbeGrids),m.push(E.shadowMapType),m.push(E.toneMapping),m.push(E.numClippingPlanes),m.push(E.numClipIntersection),m.push(E.depthPacking)}function c(m,E){o.disableAll(),E.instancing&&o.enable(0),E.instancingColor&&o.enable(1),E.instancingMorph&&o.enable(2),E.matcap&&o.enable(3),E.envMap&&o.enable(4),E.normalMapObjectSpace&&o.enable(5),E.normalMapTangentSpace&&o.enable(6),E.clearcoat&&o.enable(7),E.iridescence&&o.enable(8),E.alphaTest&&o.enable(9),E.vertexColors&&o.enable(10),E.vertexAlphas&&o.enable(11),E.vertexUv1s&&o.enable(12),E.vertexUv2s&&o.enable(13),E.vertexUv3s&&o.enable(14),E.vertexTangents&&o.enable(15),E.anisotropy&&o.enable(16),E.alphaHash&&o.enable(17),E.batching&&o.enable(18),E.dispersion&&o.enable(19),E.retroreflection&&o.enable(24),E.diffuseRoughness&&o.enable(25),E.batchingColor&&o.enable(20),E.gradientMap&&o.enable(21),E.packedNormalMap&&o.enable(22),E.vertexNormals&&o.enable(23),m.push(o.mask),o.disableAll(),E.fog&&o.enable(0),E.useFog&&o.enable(1),E.flatShading&&o.enable(2),E.logarithmicDepthBuffer&&o.enable(3),E.reversedDepthBuffer&&o.enable(4),E.skinning&&o.enable(5),E.morphTargets&&o.enable(6),E.morphNormals&&o.enable(7),E.morphColors&&o.enable(8),E.premultipliedAlpha&&o.enable(9),E.shadowMapEnabled&&o.enable(10),E.doubleSided&&o.enable(11),E.flipSided&&o.enable(12),E.useDepthPacking&&o.enable(13),E.dithering&&o.enable(14),E.transmission&&o.enable(15),E.sheen&&o.enable(16),E.opaque&&o.enable(17),E.pointsUvs&&o.enable(18),E.decodeVideoTexture&&o.enable(19),E.decodeVideoTextureEmissive&&o.enable(20),E.alphaToCoverage&&o.enable(21),E.numLightProbeGrids>0&&o.enable(22),E.hasPositionAttribute&&o.enable(23),m.push(o.mask)}function v(m){let E=f[m.type],T;if(E){let P=As[E];T=h0.clone(P.uniforms)}else T=m.uniforms;return T}function w(m,E){let T=d.get(E);return T!==void 0?++T.usedTimes:(T=new v1(i,E,m,s),u.push(T),d.set(E,T)),T}function S(m){if(--m.usedTimes===0){let E=u.indexOf(m);u[E]=u[u.length-1],u.pop(),d.delete(m.cacheKey),m.destroy()}}function M(m){a.remove(m)}function b(){a.dispose()}return{getParameters:_,getProgramCacheKey:y,getUniforms:v,acquireProgram:w,releaseProgram:S,releaseShaderCache:M,programs:u,dispose:b}}function b1(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function w1(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function I0(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function L0(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(f){let x=0;return f.isInstancedMesh&&(x+=2),f.isSkinnedMesh&&(x+=1),x}function a(f,x,_,y,h,c){let v=i[e];return v===void 0?(v={id:f.id,object:f,geometry:x,material:_,materialVariant:o(f),groupOrder:y,renderOrder:f.renderOrder,z:h,group:c},i[e]=v):(v.id=f.id,v.object=f,v.geometry=x,v.material=_,v.materialVariant=o(f),v.groupOrder=y,v.renderOrder=f.renderOrder,v.z=h,v.group=c),e++,v}function l(f,x,_,y,h,c,v){v.reversedDepth===!0&&(h=-h);let w=a(f,x,_,y,h,c);_.transmission>0?n.push(w):_.transparent===!0?s.push(w):t.push(w)}function u(f,x,_,y,h,c){let v=a(f,x,_,y,h,c);_.transmission>0?n.unshift(v):_.transparent===!0?s.unshift(v):t.unshift(v)}function d(f,x){t.length>1&&t.sort(f||w1),n.length>1&&n.sort(x||I0),s.length>1&&s.sort(x||I0)}function g(){for(let f=e,x=i.length;f<x;f++){let _=i[f];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:u,finish:g,sort:d}}function E1(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new L0,i.set(n,[o])):s>=r.length?(o=new L0,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function T1(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new ie,color:new un};break;case"SpotLight":t={position:new ie,direction:new ie,color:new un,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new ie,color:new un,distance:0,decay:0};break;case"HemisphereLight":t={direction:new ie,skyColor:new un,groundColor:new un};break;case"RectAreaLight":t={color:new un,position:new ie,halfWidth:new ie,halfHeight:new ie};break}return i[e.id]=t,t}}}function A1(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new nn};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new nn};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new nn,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var R1=0;function C1(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function P1(i){let e=new T1,t=A1(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new ie,r=new an,o=new an;function a(u){let d=0,g=0,f=0,x=0,_=0,y=0,h=0,c=0,v=0,w=0,S=0,M=0,b=0,m=0,E=0,T=0;u.sort(C1);for(let U=0,H=u.length;U<H;U++){let D=u[U],I=D.color,N=D.intensity,Y=D.distance,F=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===dr?F=D.shadow.map.texture:F=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)d+=I.r*N,g+=I.g*N,f+=I.b*N;else if(D.isSunLight){let X=e.get(D);if(X.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let V=D.shadow,z=t.get(D);z.shadowIntensity=V.intensity,z.shadowBias=V.bias,z.shadowNormalBias=V.normalBias,z.shadowRadius=V.radius,z.shadowMapSize.copy(V.mapSize).multiply(V.getFrameExtents()),n.sunShadow[_]=z,n.sunShadowMap[_]=F;let oe=V.getViewportCount();for(let ce=0;ce<oe;ce++)n.sunShadowMatrix[y+ce]=V.getMatrix(ce),n.sunShadowCascade[y+ce]=V._cascadeData[ce];y+=oe,_++}n.sun[x]=X,x++}else if(D.isDirectionalLight){let X=e.get(D);if(X.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let V=D.shadow,z=t.get(D);z.shadowIntensity=V.intensity,z.shadowBias=V.bias,z.shadowNormalBias=V.normalBias,z.shadowRadius=V.radius,z.shadowMapSize=V.mapSize,n.directionalShadow[h]=z,n.directionalShadowMap[h]=F,n.directionalShadowMatrix[h]=D.shadow.matrix,M++}n.directional[h]=X,h++}else if(D.isSpotLight){let X=e.get(D);X.position.setFromMatrixPosition(D.matrixWorld),X.color.copy(I).multiplyScalar(N),X.distance=Y,X.coneCos=Math.cos(D.angle),X.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),X.decay=D.decay,n.spot[v]=X;let V=D.shadow;if(D.map&&(n.spotLightMap[E]=D.map,E++,V.updateMatrices(D),D.castShadow&&T++),n.spotLightMatrix[v]=V.matrix,D.castShadow){let z=t.get(D);z.shadowIntensity=V.intensity,z.shadowBias=V.bias,z.shadowNormalBias=V.normalBias,z.shadowRadius=V.radius,z.shadowMapSize=V.mapSize,n.spotShadow[v]=z,n.spotShadowMap[v]=F,m++}v++}else if(D.isRectAreaLight){let X=e.get(D);X.color.copy(I).multiplyScalar(N),X.halfWidth.set(D.width*.5,0,0),X.halfHeight.set(0,D.height*.5,0),n.rectArea[w]=X,w++}else if(D.isPointLight){let X=e.get(D);if(X.color.copy(D.color).multiplyScalar(D.intensity),X.distance=D.distance,X.decay=D.decay,D.castShadow){let V=D.shadow,z=t.get(D);z.shadowIntensity=V.intensity,z.shadowBias=V.bias,z.shadowNormalBias=V.normalBias,z.shadowRadius=V.radius,z.shadowMapSize=V.mapSize,z.shadowCameraNear=V.camera.near,z.shadowCameraFar=V.camera.far,n.pointShadow[c]=z,n.pointShadowMap[c]=F,n.pointShadowMatrix[c]=D.shadow.matrix,b++}n.point[c]=X,c++}else if(D.isHemisphereLight){let X=e.get(D);X.skyColor.copy(D.color).multiplyScalar(N),X.groundColor.copy(D.groundColor).multiplyScalar(N),n.hemi[S]=X,S++}}w>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=st.LTC_FLOAT_1,n.rectAreaLTC2=st.LTC_FLOAT_2):(n.rectAreaLTC1=st.LTC_HALF_1,n.rectAreaLTC2=st.LTC_HALF_2)),n.ambient[0]=d,n.ambient[1]=g,n.ambient[2]=f;let P=n.hash;(P.sunLength!==x||P.directionalLength!==h||P.pointLength!==c||P.spotLength!==v||P.rectAreaLength!==w||P.hemiLength!==S||P.numSunShadows!==_||P.numDirectionalShadows!==M||P.numPointShadows!==b||P.numSpotShadows!==m||P.numSpotMaps!==E)&&(n.sun.length=x,n.directional.length=h,n.spot.length=v,n.rectArea.length=w,n.point.length=c,n.hemi.length=S,n.sunShadow.length=_,n.sunShadowMap.length=_,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.directionalShadowMatrix.length=M,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=m,n.spotShadowMap.length=m,n.spotLightMatrix.length=m+E-T,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=T,P.sunLength=x,P.directionalLength=h,P.pointLength=c,P.spotLength=v,P.rectAreaLength=w,P.hemiLength=S,P.numSunShadows=_,P.numDirectionalShadows=M,P.numPointShadows=b,P.numSpotShadows=m,P.numSpotMaps=E,n.version=R1++)}function l(u,d){let g=0,f=0,x=0,_=0,y=0,h=0,c=d.matrixWorldInverse;for(let v=0,w=u.length;v<w;v++){let S=u[v];if(S.isSunLight){let M=n.sun[g];M.direction.setFromMatrixPosition(S.matrixWorld),M.direction.transformDirection(c),g++}else if(S.isDirectionalLight){let M=n.directional[f];M.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(c),f++}else if(S.isSpotLight){let M=n.spot[_];M.position.setFromMatrixPosition(S.matrixWorld),M.position.applyMatrix4(c),M.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(c),_++}else if(S.isRectAreaLight){let M=n.rectArea[y];M.position.setFromMatrixPosition(S.matrixWorld),M.position.applyMatrix4(c),o.identity(),r.copy(S.matrixWorld),r.premultiply(c),o.extractRotation(r),M.halfWidth.set(S.width*.5,0,0),M.halfHeight.set(0,S.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),y++}else if(S.isPointLight){let M=n.point[x];M.position.setFromMatrixPosition(S.matrixWorld),M.position.applyMatrix4(c),x++}else if(S.isHemisphereLight){let M=n.hemi[h];M.direction.setFromMatrixPosition(S.matrixWorld),M.direction.transformDirection(c),h++}}}return{setup:a,setupView:l,state:n}}function D0(i){let e=new P1(i),t=[],n=[],s=[];function r(g){d.camera=g,t.length=0,n.length=0,s.length=0}function o(g){g.isLightProbeGrid?s.push(g):t.push(g)}function a(g){n.push(g)}function l(){e.setup(t),s.sort((g,f)=>g.priority-f.priority||g.id-f.id)}function u(g){e.setupView(t,g)}let d={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:d,setupLights:l,setupLightsView:u,pushLight:o,pushShadow:a}}function I1(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new D0(i),e.set(s,[a])):r>=o.length?(a=new D0(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var L1=`void main() {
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
}`,N1=[new ie(1,0,0),new ie(-1,0,0),new ie(0,1,0),new ie(0,-1,0),new ie(0,0,1),new ie(0,0,-1)],U1=[new ie(0,-1,0),new ie(0,-1,0),new ie(0,0,1),new ie(0,0,-1),new ie(0,-1,0),new ie(0,-1,0)],N0=new an,Qa=new ie,Bd=new ie;function F1(i,e,t){let n=new Vr,s=new nn,r=new nn,o=new wn,a=new wc,l=new Ec,u={},d=t.maxTextureSize,g={[ur]:ai,[ai]:ur,[Ss]:Ss},f=new zn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new nn},radius:{value:4}},vertexShader:L1,fragmentShader:D1}),x=f.clone();x.defines.HORIZONTAL_PASS=1;let _=new Jn;_.setAttribute("position",new En(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new ut(_,f),h=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ha;let c=this.type;this.render=function(b,m,E){if(h.enabled===!1||h.autoUpdate===!1&&h.needsUpdate===!1||b.length===0)return;this.type===Dp&&(Bt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ha);let T=i.getRenderTarget(),P=i.getActiveCubeFace(),U=i.getActiveMipmapLevel(),H=i.state;H.setBlending(Gr),H.buffers.depth.getReversed()===!0?H.buffers.color.setClear(0,0,0,0):H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);let D=c!==this.type;D&&m.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(N=>N.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,N=b.length;I<N;I++){let Y=b[I],F=Y.shadow;if(F===void 0){Bt("WebGLShadowMap:",Y,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;s.copy(F.mapSize);let X=F.getFrameExtents();s.multiply(X),r.copy(F.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(r.x=Math.floor(d/X.x),s.x=r.x*X.x,F.mapSize.x=r.x),s.y>d&&(r.y=Math.floor(d/X.y),s.y=r.y*X.y,F.mapSize.y=r.y));let V=i.state.buffers.depth.getReversed();if(F.camera._reversedDepth=V,F.map===null||D===!0){if(F.map!==null&&(F.map.depthTexture!==null&&(F.map.depthTexture.dispose(),F.map.depthTexture=null),F.map.dispose()),this.type===Yo){if(Y.isPointLight){Bt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}F.map=new vi(s.x,s.y,{format:dr,type:os,minFilter:Bn,magFilter:Bn,generateMipmaps:!1}),F.map.texture.name=Y.name+".shadowMap",F.map.depthTexture=new Gs(s.x,s.y,Hi),F.map.depthTexture.name=Y.name+".shadowMapDepth",F.map.depthTexture.format=_s,F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=Tn,F.map.depthTexture.magFilter=Tn}else Y.isPointLight?(F.map=new el(s.x),F.map.depthTexture=new Da(s.x,rs)):(F.map=new vi(s.x,s.y),F.map.depthTexture=new Gs(s.x,s.y,rs)),F.map.depthTexture.name=Y.name+".shadowMap",F.map.depthTexture.format=_s,this.type===Ha?(F.map.depthTexture.compareFunction=V?Sd:Md,F.map.depthTexture.minFilter=Bn,F.map.depthTexture.magFilter=Bn):(F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=Tn,F.map.depthTexture.magFilter=Tn);F.camera.updateProjectionMatrix()}F.map.isWebGLCubeRenderTarget!==!0&&(F.map.width!==s.x||F.map.height!==s.y)&&F.map.setSize(s.x,s.y);let z=F.map.isWebGLCubeRenderTarget?6:F.getViewportCount();Y.isPointLight!==!0&&F.updateMatrices(Y,E);let oe=(F.camera.layers.mask&4294967294)!==0?F.camera.layers:E.layers;for(let ce=0;ce<z;ce++){let be=F.getCamera(ce);if(Y.isPointLight){let Q=F.camera,_e=F.matrix,Ee=Y.distance||Q.far;Ee!==Q.far&&(Q.far=Ee,Q.updateProjectionMatrix()),Qa.setFromMatrixPosition(Y.matrixWorld),Q.position.copy(Qa),Bd.copy(Q.position),Bd.add(N1[ce]),Q.up.copy(U1[ce]),Q.lookAt(Bd),Q.updateMatrixWorld(),_e.makeTranslation(-Qa.x,-Qa.y,-Qa.z),N0.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),F._frustum.setFromProjectionMatrix(N0,Q.coordinateSystem,Q.reversedDepth)}if(F.map.isWebGLCubeRenderTarget)i.setRenderTarget(F.map,ce),i.clear();else{ce===0&&(i.setRenderTarget(F.map),i.clear());let Q=F.getViewport(ce);o.set(r.x*Q.x,r.y*Q.y,r.x*Q.z,r.y*Q.w),H.viewport(o)}n=F.getFrustum(ce),S(m,E,be,Y,oe,this.type)}F.isPointLightShadow!==!0&&this.type===Yo&&v(F,E),F.needsUpdate=!1}c=this.type,h.needsUpdate=!1,i.setRenderTarget(T,P,U)};function v(b,m){let E=e.update(y);f.defines.VSM_SAMPLES!==b.blurSamples&&(f.defines.VSM_SAMPLES=b.blurSamples,x.defines.VSM_SAMPLES=b.blurSamples,f.needsUpdate=!0,x.needsUpdate=!0),b.mapPass===null?b.mapPass=new vi(s.x,s.y,{format:dr,type:os}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),f.uniforms.shadow_pass.value=b.map.depthTexture,f.uniforms.resolution.value.set(b.map.width,b.map.height),f.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(m,null,E,f,y,null),x.uniforms.shadow_pass.value=b.mapPass.texture,x.uniforms.resolution.value.set(b.map.width,b.map.height),x.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(m,null,E,x,y,null)}function w(b,m,E,T){let P=null,U=E.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(U!==void 0)P=U;else if(P=E.isPointLight===!0?l:a,i.localClippingEnabled&&m.clipShadows===!0&&Array.isArray(m.clippingPlanes)&&m.clippingPlanes.length!==0||m.displacementMap&&m.displacementScale!==0||m.alphaMap&&m.alphaTest>0||m.map&&m.alphaTest>0||m.alphaToCoverage===!0){let H=P.uuid,D=m.uuid,I=u[H];I===void 0&&(I={},u[H]=I);let N=I[D];N===void 0&&(N=P.clone(),I[D]=N,m.addEventListener("dispose",M)),P=N}if(P.visible=m.visible,P.wireframe=m.wireframe,T===Yo?P.side=m.shadowSide!==null?m.shadowSide:m.side:P.side=m.shadowSide!==null?m.shadowSide:g[m.side],P.alphaMap=m.alphaMap,P.alphaTest=m.alphaToCoverage===!0?.5:m.alphaTest,P.map=m.map,P.clipShadows=m.clipShadows,P.clippingPlanes=m.clippingPlanes,P.clipIntersection=m.clipIntersection,P.displacementMap=m.displacementMap,P.displacementScale=m.displacementScale,P.displacementBias=m.displacementBias,P.wireframeLinewidth=m.wireframeLinewidth,P.linewidth=m.linewidth,E.isPointLight===!0&&P.isMeshDistanceMaterial===!0){let H=i.properties.get(P);H.light=E}return P}function S(b,m,E,T,P,U){if(b.visible===!1)return;if(b.layers.test(P)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&U===Yo)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,b.matrixWorld);let I=e.update(b),N=b.material;if(Array.isArray(N)){let Y=I.groups;for(let F=0,X=Y.length;F<X;F++){let V=Y[F],z=N[V.materialIndex];if(z&&z.visible){let oe=w(b,z,T,U);b.onBeforeShadow(i,b,m,E,I,oe,V),i.renderBufferDirect(E,null,I,oe,b,V),b.onAfterShadow(i,b,m,E,I,oe,V)}}}else if(N.visible){let Y=w(b,N,T,U);b.onBeforeShadow(i,b,m,E,I,Y,null),i.renderBufferDirect(E,null,I,Y,b,null),b.onAfterShadow(i,b,m,E,I,Y,null)}}let D=b.children;for(let I=0,N=D.length;I<N;I++)S(D[I],m,E,T,P,U)}function M(b){b.target.removeEventListener("dispose",M);for(let E in u){let T=u[E],P=b.target.uuid;P in T&&(T[P].dispose(),delete T[P])}}}function O1(i,e){function t(){let B=!1,me=new wn,Me=null,Ae=new wn(0,0,0,0);return{setMask:function(Ce){Me!==Ce&&!B&&(i.colorMask(Ce,Ce,Ce,Ce),Me=Ce)},setLocked:function(Ce){B=Ce},setClear:function(Ce,Xe,Be,we,wt){wt===!0&&(Ce*=we,Xe*=we,Be*=we),me.set(Ce,Xe,Be,we),Ae.equals(me)===!1&&(i.clearColor(Ce,Xe,Be,we),Ae.copy(me))},reset:function(){B=!1,Me=null,Ae.set(-1,0,0,0)}}}function n(){let B=!1,me=!1,Me=null,Ae=null,Ce=null;return{setReversed:function(Xe){if(me!==Xe){let Be=e.get("EXT_clip_control");Xe?Be.clipControlEXT(Be.LOWER_LEFT_EXT,Be.ZERO_TO_ONE_EXT):Be.clipControlEXT(Be.LOWER_LEFT_EXT,Be.NEGATIVE_ONE_TO_ONE_EXT),me=Xe;let we=Ce;Ce=null,this.setClear(we)}},getReversed:function(){return me},setTest:function(Xe){Xe?K(i.DEPTH_TEST):p(i.DEPTH_TEST)},setMask:function(Xe){Me!==Xe&&!B&&(i.depthMask(Xe),Me=Xe)},setFunc:function(Xe){if(me&&(Xe=c0[Xe]),Ae!==Xe){switch(Xe){case ac:i.depthFunc(i.NEVER);break;case lc:i.depthFunc(i.ALWAYS);break;case cc:i.depthFunc(i.LESS);break;case ko:i.depthFunc(i.LEQUAL);break;case uc:i.depthFunc(i.EQUAL);break;case hc:i.depthFunc(i.GEQUAL);break;case dc:i.depthFunc(i.GREATER);break;case fc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ae=Xe}},setLocked:function(Xe){B=Xe},setClear:function(Xe){Ce!==Xe&&(Ce=Xe,me&&(Xe=1-Xe),i.clearDepth(Xe))},reset:function(){B=!1,Me=null,Ae=null,Ce=null,me=!1}}}function s(){let B=!1,me=null,Me=null,Ae=null,Ce=null,Xe=null,Be=null,we=null,wt=null;return{setTest:function(ot){B||(ot?K(i.STENCIL_TEST):p(i.STENCIL_TEST))},setMask:function(ot){me!==ot&&!B&&(i.stencilMask(ot),me=ot)},setFunc:function(ot,$e,$){(Me!==ot||Ae!==$e||Ce!==$)&&(i.stencilFunc(ot,$e,$),Me=ot,Ae=$e,Ce=$)},setOp:function(ot,$e,$){(Xe!==ot||Be!==$e||we!==$)&&(i.stencilOp(ot,$e,$),Xe=ot,Be=$e,we=$)},setLocked:function(ot){B=ot},setClear:function(ot){wt!==ot&&(i.clearStencil(ot),wt=ot)},reset:function(){B=!1,me=null,Me=null,Ae=null,Ce=null,Xe=null,Be=null,we=null,wt=null}}}let r=new t,o=new n,a=new s,l={},u=new WeakMap,d={},g={},f={},x=new WeakMap,_=[],y=null,h=!1,c=null,v=null,w=null,S=null,M=null,b=null,m=null,E=new un(0,0,0),T=0,P=!1,U=null,H=null,D=null,I=null,N=null,Y=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),F=!1,X=0,V=i.getParameter(i.VERSION);V.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(V)[1]),F=X>=1):V.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),F=X>=2);let z=null,oe={},ce=i.getParameter(i.SCISSOR_BOX),be=i.getParameter(i.VIEWPORT),Q=new wn().fromArray(ce),_e=new wn().fromArray(be);function Ee(B,me,Me,Ae){let Ce=new Uint8Array(4),Xe=i.createTexture();i.bindTexture(B,Xe),i.texParameteri(B,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(B,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Be=0;Be<Me;Be++)B===i.TEXTURE_3D||B===i.TEXTURE_2D_ARRAY?i.texImage3D(me,0,i.RGBA,1,1,Ae,0,i.RGBA,i.UNSIGNED_BYTE,Ce):i.texImage2D(me+Be,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ce);return Xe}let Ne={};Ne[i.TEXTURE_2D]=Ee(i.TEXTURE_2D,i.TEXTURE_2D,1),Ne[i.TEXTURE_CUBE_MAP]=Ee(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ne[i.TEXTURE_2D_ARRAY]=Ee(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ne[i.TEXTURE_3D]=Ee(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),K(i.DEPTH_TEST),o.setFunc(ko),Le(!1),ve(Qh),K(i.CULL_FACE),_t(Gr);function K(B){d[B]!==!0&&(i.enable(B),d[B]=!0)}function p(B){d[B]!==!1&&(i.disable(B),d[B]=!1)}function ge(B,me){return B===i.FRAMEBUFFER?f[i.DRAW_FRAMEBUFFER]===me&&f[i.READ_FRAMEBUFFER]===me?!1:(i.bindFramebuffer(i.FRAMEBUFFER,me),f[i.DRAW_FRAMEBUFFER]=me,f[i.READ_FRAMEBUFFER]=me,!0):f[B]===me?!1:(i.bindFramebuffer(B,me),f[B]=me,!0)}function de(B){return B===i.FRAMEBUFFER&&(B=i.DRAW_FRAMEBUFFER),f[B]||null}function Re(B,me){let Me=_,Ae=!1;if(B){Me=x.get(me),Me===void 0&&(Me=[],x.set(me,Me));let Ce=B.textures;if(Me.length!==Ce.length||Me[0]!==i.COLOR_ATTACHMENT0){for(let Xe=0,Be=Ce.length;Xe<Be;Xe++)Me[Xe]=i.COLOR_ATTACHMENT0+Xe;Me.length=Ce.length,Ae=!0}}else Me[0]!==i.BACK&&(Me[0]=i.BACK,Ae=!0);Ae&&i.drawBuffers(Me)}function Ze(B){return y!==B?(i.useProgram(B),y=B,!0):!1}let ze={[Wr]:i.FUNC_ADD,[Np]:i.FUNC_SUBTRACT,[Up]:i.FUNC_REVERSE_SUBTRACT};ze[Fp]=i.MIN,ze[Op]=i.MAX;let He={[Va]:i.ZERO,[zc]:i.ONE,[Hc]:i.SRC_COLOR,[nd]:i.SRC_ALPHA,[Gp]:i.SRC_ALPHA_SATURATE,[Hp]:i.DST_COLOR,[kp]:i.DST_ALPHA,[Bp]:i.ONE_MINUS_SRC_COLOR,[id]:i.ONE_MINUS_SRC_ALPHA,[Vp]:i.ONE_MINUS_DST_COLOR,[zp]:i.ONE_MINUS_DST_ALPHA,[Wp]:i.CONSTANT_COLOR,[Xp]:i.ONE_MINUS_CONSTANT_COLOR,[qp]:i.CONSTANT_ALPHA,[Yp]:i.ONE_MINUS_CONSTANT_ALPHA};function _t(B,me,Me,Ae,Ce,Xe,Be,we,wt,ot){if(B===Gr){h===!0&&(p(i.BLEND),h=!1);return}if(h===!1&&(K(i.BLEND),h=!0),B!==kc){if(B!==c||ot!==P){if((v!==Wr||M!==Wr)&&(i.blendEquation(i.FUNC_ADD),v=Wr,M=Wr),ot)switch(B){case $o:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case jh:i.blendFunc(i.ONE,i.ONE);break;case ed:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case td:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ut("WebGLState: Invalid blending: ",B);break}else switch(B){case $o:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case jh:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case ed:Ut("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case td:Ut("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ut("WebGLState: Invalid blending: ",B);break}w=null,S=null,b=null,m=null,E.set(0,0,0),T=0,c=B,P=ot}return}Ce=Ce||me,Xe=Xe||Me,Be=Be||Ae,(me!==v||Ce!==M)&&(i.blendEquationSeparate(ze[me],ze[Ce]),v=me,M=Ce),(Me!==w||Ae!==S||Xe!==b||Be!==m)&&(i.blendFuncSeparate(He[Me],He[Ae],He[Xe],He[Be]),w=Me,S=Ae,b=Xe,m=Be),(we.equals(E)===!1||wt!==T)&&(i.blendColor(we.r,we.g,we.b,wt),E.copy(we),T=wt),c=B,P=!1}function sn(B,me){B.side===Ss?p(i.CULL_FACE):K(i.CULL_FACE);let Me=B.side===ai;me&&(Me=!Me),Le(Me),B.blending===$o&&B.transparent===!1?_t(Gr):_t(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),o.setFunc(B.depthFunc),o.setTest(B.depthTest),o.setMask(B.depthWrite),r.setMask(B.colorWrite);let Ae=B.stencilWrite;a.setTest(Ae),Ae&&(a.setMask(B.stencilWriteMask),a.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),a.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),Ye(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?K(i.SAMPLE_ALPHA_TO_COVERAGE):p(i.SAMPLE_ALPHA_TO_COVERAGE)}function Le(B){U!==B&&(B?i.frontFace(i.CW):i.frontFace(i.CCW),U=B)}function ve(B){B!==Ip?(K(i.CULL_FACE),B!==H&&(B===Qh?i.cullFace(i.BACK):B===Lp?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):p(i.CULL_FACE),H=B}function tt(B){B!==D&&(F&&i.lineWidth(B),D=B)}function Ye(B,me,Me){B?(K(i.POLYGON_OFFSET_FILL),(I!==me||N!==Me)&&(I=me,N=Me,o.getReversed()&&(me=-me,Me=-Me),i.polygonOffset(me,Me))):p(i.POLYGON_OFFSET_FILL)}function vt(B){B?K(i.SCISSOR_TEST):p(i.SCISSOR_TEST)}function bt(B){B===void 0&&(B=i.TEXTURE0+Y-1),z!==B&&(i.activeTexture(B),z=B)}function W(B,me,Me){Me===void 0&&(z===null?Me=i.TEXTURE0+Y-1:Me=z);let Ae=oe[Me];Ae===void 0&&(Ae={type:void 0,texture:void 0},oe[Me]=Ae),(Ae.type!==B||Ae.texture!==me)&&(z!==Me&&(i.activeTexture(Me),z=Me),i.bindTexture(B,me||Ne[B]),Ae.type=B,Ae.texture=me)}function Gt(){let B=oe[z];B!==void 0&&B.type!==void 0&&(i.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function mt(){try{i.compressedTexImage2D(...arguments)}catch(B){Ut("WebGLState:",B)}}function Nt(){try{i.compressedTexImage3D(...arguments)}catch(B){Ut("WebGLState:",B)}}function Te(){try{i.texSubImage2D(...arguments)}catch(B){Ut("WebGLState:",B)}}function Ft(){try{i.texSubImage3D(...arguments)}catch(B){Ut("WebGLState:",B)}}function et(){try{i.compressedTexSubImage2D(...arguments)}catch(B){Ut("WebGLState:",B)}}function je(){try{i.compressedTexSubImage3D(...arguments)}catch(B){Ut("WebGLState:",B)}}function L(){try{i.texStorage2D(...arguments)}catch(B){Ut("WebGLState:",B)}}function A(){try{i.texStorage3D(...arguments)}catch(B){Ut("WebGLState:",B)}}function J(){try{i.texImage2D(...arguments)}catch(B){Ut("WebGLState:",B)}}function q(){try{i.texImage3D(...arguments)}catch(B){Ut("WebGLState:",B)}}function re(B){return g[B]!==void 0?g[B]:i.getParameter(B)}function Ie(B,me){g[B]!==me&&(i.pixelStorei(B,me),g[B]=me)}function Ve(B){Q.equals(B)===!1&&(i.scissor(B.x,B.y,B.z,B.w),Q.copy(B))}function ae(B){_e.equals(B)===!1&&(i.viewport(B.x,B.y,B.z,B.w),_e.copy(B))}function ue(B,me){let Me=u.get(me);Me===void 0&&(Me=new WeakMap,u.set(me,Me));let Ae=Me.get(B);Ae===void 0&&(Ae=i.getUniformBlockIndex(me,B.name),i.uniformBlockBinding(me,Ae,Ae),Me.set(B,Ae))}function Ge(B,me,Me){let Ce=u.get(me).get(B);l[Ce]!==Me&&(i.bindBufferBase(i.UNIFORM_BUFFER,Ce,Me),l[Ce]=Me)}function it(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),d={},g={},z=null,oe={},f={},l={},x=new WeakMap,_=[],y=null,h=!1,c=null,v=null,w=null,S=null,M=null,b=null,m=null,E=new un(0,0,0),T=0,P=!1,U=null,H=null,D=null,I=null,N=null,Q.set(0,0,i.canvas.width,i.canvas.height),_e.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:K,disable:p,bindFramebuffer:ge,getBoundFramebuffer:de,drawBuffers:Re,useProgram:Ze,setBlending:_t,setMaterial:sn,setFlipSided:Le,setCullFace:ve,setLineWidth:tt,setPolygonOffset:Ye,setScissorTest:vt,activeTexture:bt,bindTexture:W,unbindTexture:Gt,compressedTexImage2D:mt,compressedTexImage3D:Nt,texImage2D:J,texImage3D:q,pixelStorei:Ie,getParameter:re,updateUBOMapping:ue,uniformBlockBinding:Ge,texStorage2D:L,texStorage3D:A,texSubImage2D:Te,texSubImage3D:Ft,compressedTexSubImage2D:et,compressedTexSubImage3D:je,scissor:Ve,viewport:ae,reset:it}}function B1(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new nn,d=new WeakMap,g=new Set,f,x=new WeakMap,_=new Set,y=new FinalizationRegistry(L=>_.delete(L)),h=!1;try{h=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function c(L,A){return h?new OffscreenCanvas(L,A):zo("canvas")}function v(L,A,J){let q=1,re=je(L);if((re.width>J||re.height>J)&&(q=J/Math.max(re.width,re.height)),q<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let Ie=Math.floor(q*re.width),Ve=Math.floor(q*re.height);f===void 0&&(f=c(Ie,Ve));let ae=A?c(Ie,Ve):f;return ae.width=Ie,ae.height=Ve,ae.getContext("2d").drawImage(L,0,0,Ie,Ve),Bt("WebGLRenderer: Texture has been resized from ("+re.width+"x"+re.height+") to ("+Ie+"x"+Ve+")."),ae}else return"data"in L&&Bt("WebGLRenderer: Image in DataTexture is too big ("+re.width+"x"+re.height+")."),L;return L}function w(L){return L.type===Hi&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:L.generateMipmaps}function S(L){i.generateMipmap(L)}function M(L){return L.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?i.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(L,A,J,q,re,Ie=!1){if(L!==null){if(i[L]!==void 0)return i[L];Bt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let Ve;q&&(Ve=e.get("EXT_texture_norm16"),Ve||Bt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ae=A;if(A===i.RED&&(J===i.FLOAT&&(ae=i.R32F),J===i.HALF_FLOAT&&(ae=i.R16F),J===i.UNSIGNED_BYTE&&(ae=i.R8),J===i.UNSIGNED_SHORT&&Ve&&(ae=Ve.R16_EXT),J===i.SHORT&&Ve&&(ae=Ve.R16_SNORM_EXT)),A===i.RED_INTEGER&&(J===i.UNSIGNED_BYTE&&(ae=i.R8UI),J===i.UNSIGNED_SHORT&&(ae=i.R16UI),J===i.UNSIGNED_INT&&(ae=i.R32UI),J===i.BYTE&&(ae=i.R8I),J===i.SHORT&&(ae=i.R16I),J===i.INT&&(ae=i.R32I)),A===i.RG&&(J===i.FLOAT&&(ae=i.RG32F),J===i.HALF_FLOAT&&(ae=i.RG16F),J===i.UNSIGNED_BYTE&&(ae=i.RG8),J===i.UNSIGNED_SHORT&&Ve&&(ae=Ve.RG16_EXT),J===i.SHORT&&Ve&&(ae=Ve.RG16_SNORM_EXT)),A===i.RG_INTEGER&&(J===i.UNSIGNED_BYTE&&(ae=i.RG8UI),J===i.UNSIGNED_SHORT&&(ae=i.RG16UI),J===i.UNSIGNED_INT&&(ae=i.RG32UI),J===i.BYTE&&(ae=i.RG8I),J===i.SHORT&&(ae=i.RG16I),J===i.INT&&(ae=i.RG32I)),A===i.RGB_INTEGER&&(J===i.UNSIGNED_BYTE&&(ae=i.RGB8UI),J===i.UNSIGNED_SHORT&&(ae=i.RGB16UI),J===i.UNSIGNED_INT&&(ae=i.RGB32UI),J===i.BYTE&&(ae=i.RGB8I),J===i.SHORT&&(ae=i.RGB16I),J===i.INT&&(ae=i.RGB32I)),A===i.RGBA_INTEGER&&(J===i.UNSIGNED_BYTE&&(ae=i.RGBA8UI),J===i.UNSIGNED_SHORT&&(ae=i.RGBA16UI),J===i.UNSIGNED_INT&&(ae=i.RGBA32UI),J===i.BYTE&&(ae=i.RGBA8I),J===i.SHORT&&(ae=i.RGBA16I),J===i.INT&&(ae=i.RGBA32I)),A===i.RGB&&(J===i.UNSIGNED_SHORT&&Ve&&(ae=Ve.RGB16_EXT),J===i.SHORT&&Ve&&(ae=Ve.RGB16_SNORM_EXT),J===i.UNSIGNED_INT_5_9_9_9_REV&&(ae=i.RGB9_E5),J===i.UNSIGNED_INT_10F_11F_11F_REV&&(ae=i.R11F_G11F_B10F)),A===i.RGBA){let ue=Ie?Ea:en.getTransfer(re);J===i.FLOAT&&(ae=i.RGBA32F),J===i.HALF_FLOAT&&(ae=i.RGBA16F),J===i.UNSIGNED_BYTE&&(ae=ue===xn?i.SRGB8_ALPHA8:i.RGBA8),J===i.UNSIGNED_SHORT&&Ve&&(ae=Ve.RGBA16_EXT),J===i.SHORT&&Ve&&(ae=Ve.RGBA16_SNORM_EXT),J===i.UNSIGNED_SHORT_4_4_4_4&&(ae=i.RGBA4),J===i.UNSIGNED_SHORT_5_5_5_1&&(ae=i.RGB5_A1)}return(ae===i.R16F||ae===i.R32F||ae===i.RG16F||ae===i.RG32F||ae===i.RGBA16F||ae===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ae}function m(L,A){let J;return L?A===null||A===rs||A===Xr?J=i.DEPTH24_STENCIL8:A===Hi?J=i.DEPTH32F_STENCIL8:A===Zo&&(J=i.DEPTH24_STENCIL8,Bt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===rs||A===Xr?J=i.DEPTH_COMPONENT24:A===Hi?J=i.DEPTH_COMPONENT32F:A===Zo&&(J=i.DEPTH_COMPONENT16),J}function E(L,A){return w(L)===!0||L.isFramebufferTexture&&L.minFilter!==Tn&&L.minFilter!==Bn?Math.log2(Math.max(A.width,A.height))+1:L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?A.mipmaps.length:1}function T(L){let A=new WeakRef(L);n.get(L).__ref=A,_.add(A),y.register(L,A,A)}function P(L){let A=n.get(L).__ref;A!==void 0&&(_.delete(A),y.unregister(A))}function U(L){D(L.target)}function H(L){I(L.target)}function D(L){L.removeEventListener("dispose",U),P(L),Y(L),L.isVideoTexture&&d.delete(L),L.isHTMLTexture&&g.delete(L)}function I(L){L.removeEventListener("dispose",H),P(L),X(L)}function N(){for(let L of _){let A=L.deref();A!==void 0&&(A.isRenderTarget===!0?I(A):D(A))}_.clear(),g.clear()}function Y(L){let A=n.get(L);if(A.__webglInit===void 0)return;let J=L.source,q=x.get(J);if(q){let re=q[A.__cacheKey];re.usedTimes--,re.usedTimes===0&&F(L),Object.keys(q).length===0&&x.delete(J)}n.remove(L)}function F(L){let A=n.get(L);i.deleteTexture(A.__webglTexture);let J=L.source,q=x.get(J);delete q[A.__cacheKey],o.memory.textures--}function X(L){let A=n.get(L);A.__depthDisposeCallback&&A.__depthDisposeCallback();let J=L.depthTexture;if(J&&J.renderTarget===L&&D(J),L.isWebGLCubeRenderTarget)for(let re=0;re<6;re++){if(Array.isArray(A.__webglFramebuffer[re]))for(let Ie=0;Ie<A.__webglFramebuffer[re].length;Ie++)i.deleteFramebuffer(A.__webglFramebuffer[re][Ie]);else i.deleteFramebuffer(A.__webglFramebuffer[re]);A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer[re])}else{if(Array.isArray(A.__webglFramebuffer))for(let re=0;re<A.__webglFramebuffer.length;re++)i.deleteFramebuffer(A.__webglFramebuffer[re]);else i.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&i.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let re=0;re<A.__webglColorRenderbuffer.length;re++)A.__webglColorRenderbuffer[re]&&i.deleteRenderbuffer(A.__webglColorRenderbuffer[re]);A.__webglDepthRenderbuffer&&i.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let q=L.textures;for(let re=0,Ie=q.length;re<Ie;re++){let Ve=n.get(q[re]);Ve.__webglTexture&&(i.deleteTexture(Ve.__webglTexture),o.memory.textures--),n.remove(q[re])}n.remove(L)}let V=0;function z(){V=0}function oe(){return V}function ce(L){V=L}function be(){let L=V;return L>=s.maxTextures&&Bt("WebGLTextures: Trying to use "+(L+1)+" texture units while this GPU supports only "+s.maxTextures),V+=1,L}function Q(L){let A=[];return A.push(L.wrapS),A.push(L.wrapT),A.push(L.wrapR||0),A.push(L.magFilter),A.push(L.minFilter),A.push(L.anisotropy),A.push(L.internalFormat),A.push(L.format),A.push(L.type),A.push(L.generateMipmaps),A.push(L.mipmapsAutoUpdate),A.push(L.premultiplyAlpha),A.push(L.flipY),A.push(L.unpackAlignment),A.push(L.colorSpace),A.join()}function _e(L,A){let J=n.get(L);if(L.isVideoTexture&&Ft(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&J.__version!==L.version){let q=L.image;if(q===null)Bt("WebGLRenderer: Texture marked for update but no image data found.");else if(q.complete===!1)Bt("WebGLRenderer: Texture marked for update but image is incomplete");else{_t(J,L,A);return}}else L.isExternalTexture&&(J.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,J.__webglTexture,i.TEXTURE0+A)}function Ee(L,A){let J=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&J.__version!==L.version){_t(J,L,A);return}else L.isExternalTexture&&(J.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,J.__webglTexture,i.TEXTURE0+A)}function Ne(L,A){let J=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&J.__version!==L.version){_t(J,L,A);return}t.bindTexture(i.TEXTURE_3D,J.__webglTexture,i.TEXTURE0+A)}function K(L,A){let J=n.get(L);if(L.version>0&&J.__version!==L.version){sn(J,L,A);return}t.bindTexture(i.TEXTURE_CUBE_MAP,J.__webglTexture,i.TEXTURE0+A)}let p={[rr]:i.REPEAT,[gs]:i.CLAMP_TO_EDGE,[pc]:i.MIRRORED_REPEAT},ge={[Tn]:i.NEAREST,[Vc]:i.NEAREST_MIPMAP_NEAREST,[fd]:i.NEAREST_MIPMAP_LINEAR,[Bn]:i.LINEAR,[Jp]:i.LINEAR_MIPMAP_NEAREST,[ws]:i.LINEAR_MIPMAP_LINEAR},de={[e0]:i.NEVER,[bd]:i.ALWAYS,[t0]:i.LESS,[Md]:i.LEQUAL,[n0]:i.EQUAL,[Sd]:i.GEQUAL,[i0]:i.GREATER,[s0]:i.NOTEQUAL};function Re(L,A){let J=A.magFilter,q=A.minFilter;if(A.type===Hi&&A.format!==_s&&A.format!==Es&&e.has("OES_texture_float_linear")===!1&&((J!==Tn||q!==Tn&&q!==Vc)&&xs("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),J=Tn,q=q!==Tn&&q!==Bn&&A.mipmaps.length>0?Vc:Tn),i.texParameteri(L,i.TEXTURE_WRAP_S,p[A.wrapS]),i.texParameteri(L,i.TEXTURE_WRAP_T,p[A.wrapT]),(L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY)&&i.texParameteri(L,i.TEXTURE_WRAP_R,p[A.wrapR]),i.texParameteri(L,i.TEXTURE_MAG_FILTER,ge[J]),i.texParameteri(L,i.TEXTURE_MIN_FILTER,ge[q]),A.compareFunction&&(i.texParameteri(L,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(L,i.TEXTURE_COMPARE_FUNC,de[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===Tn||A.minFilter!==fd&&A.minFilter!==ws||A.type===Hi&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){let re=e.get("EXT_texture_filter_anisotropic");i.texParameterf(L,re.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function Ze(L,A){let J=!1;L.__webglInit===void 0&&(L.__webglInit=!0,A.addEventListener("dispose",U),T(A));let q=A.source,re=x.get(q);re===void 0&&(re={},x.set(q,re));let Ie=Q(A);if(Ie!==L.__cacheKey){re[Ie]===void 0&&(re[Ie]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,J=!0),re[Ie].usedTimes++;let Ve=re[L.__cacheKey];Ve!==void 0&&(re[L.__cacheKey].usedTimes--,Ve.usedTimes===0&&F(A)),L.__cacheKey=Ie,L.__webglTexture=re[Ie].texture}return J}function ze(L,A,J){return Math.floor(Math.floor(L/J)/A)}function He(L,A,J,q){let Ie=L.updateRanges;if(Ie.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,A.width,A.height,J,q,A.data);else{Ie.sort((it,B)=>it.start-B.start);let Ve=0;for(let it=1;it<Ie.length;it++){let B=Ie[Ve],me=Ie[it],Me=B.start+B.count,Ae=ze(me.start,A.width,4),Ce=ze(B.start,A.width,4);me.start<=Me+1&&Ae===Ce&&ze(me.start+me.count-1,A.width,4)===Ae?B.count=Math.max(B.count,me.start+me.count-B.start):(++Ve,Ie[Ve]=me)}Ie.length=Ve+1;let ae=t.getParameter(i.UNPACK_ROW_LENGTH),ue=t.getParameter(i.UNPACK_SKIP_PIXELS),Ge=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,A.width);for(let it=0,B=Ie.length;it<B;it++){let me=Ie[it],Me=Math.floor(me.start/4),Ae=Math.ceil(me.count/4),Ce=Me%A.width,Xe=Math.floor(Me/A.width),Be=Ae,we=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Ce),t.pixelStorei(i.UNPACK_SKIP_ROWS,Xe),t.texSubImage2D(i.TEXTURE_2D,0,Ce,Xe,Be,we,J,q,A.data)}L.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,ae),t.pixelStorei(i.UNPACK_SKIP_PIXELS,ue),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ge)}}function _t(L,A,J){let q=i.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(q=i.TEXTURE_2D_ARRAY),A.isData3DTexture&&(q=i.TEXTURE_3D);let re=Ze(L,A),Ie=A.source;t.bindTexture(q,L.__webglTexture,i.TEXTURE0+J);let Ve=n.get(Ie);if(Ie.version!==Ve.__version||re===!0){if(t.activeTexture(i.TEXTURE0+J),(typeof ImageBitmap<"u"&&A.image instanceof ImageBitmap)===!1){let we=en.getPrimaries(en.workingColorSpace),wt=A.colorSpace===Xs?null:en.getPrimaries(A.colorSpace),ot=A.colorSpace===Xs||we===wt?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ot)}t.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment);let ue=v(A.image,!1,s.maxTextureSize);ue=et(A,ue);let Ge=r.convert(A.format,A.colorSpace),it=r.convert(A.type),B=b(A.internalFormat,Ge,it,A.normalized,A.colorSpace,A.isVideoTexture);Re(q,A);let me,Me=A.mipmaps,Ae=A.isVideoTexture!==!0,Ce=Ve.__version===void 0||re===!0,Xe=Ie.dataReady,Be=E(A,ue);if(A.isDepthTexture)B=m(A.format===Es,A.type),Ce&&(Ae?t.texStorage2D(i.TEXTURE_2D,1,B,ue.width,ue.height):t.texImage2D(i.TEXTURE_2D,0,B,ue.width,ue.height,0,Ge,it,null));else if(A.isDataTexture)if(Me.length>0){Ae&&Ce&&t.texStorage2D(i.TEXTURE_2D,Be,B,Me[0].width,Me[0].height);for(let we=0,wt=Me.length;we<wt;we++)me=Me[we],Ae?Xe&&t.texSubImage2D(i.TEXTURE_2D,we,0,0,me.width,me.height,Ge,it,me.data):t.texImage2D(i.TEXTURE_2D,we,B,me.width,me.height,0,Ge,it,me.data);A.generateMipmaps=!1}else Ae?(Ce&&t.texStorage2D(i.TEXTURE_2D,Be,B,ue.width,ue.height),Xe&&He(A,ue,Ge,it)):t.texImage2D(i.TEXTURE_2D,0,B,ue.width,ue.height,0,Ge,it,ue.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){Ae&&Ce&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Be,B,Me[0].width,Me[0].height,ue.depth);for(let we=0,wt=Me.length;we<wt;we++)if(me=Me[we],A.format!==yi)if(Ge!==null)if(Ae){if(Xe)if(A.layerUpdates.size>0){let ot=Id(me.width,me.height,A.format,A.type);for(let $e of A.layerUpdates){let $=me.data.subarray($e*ot/me.data.BYTES_PER_ELEMENT,($e+1)*ot/me.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,we,0,0,$e,me.width,me.height,1,Ge,$)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,we,0,0,0,me.width,me.height,ue.depth,Ge,me.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,we,B,me.width,me.height,ue.depth,0,me.data,0,0);else Bt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ae?Xe&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,we,0,0,0,me.width,me.height,ue.depth,Ge,it,me.data):t.texImage3D(i.TEXTURE_2D_ARRAY,we,B,me.width,me.height,ue.depth,0,Ge,it,me.data);A.layerUpdates.size>0&&A.clearLayerUpdates()}else{Ae&&Ce&&t.texStorage2D(i.TEXTURE_2D,Be,B,Me[0].width,Me[0].height);for(let we=0,wt=Me.length;we<wt;we++)me=Me[we],A.format!==yi?Ge!==null?Ae?Xe&&t.compressedTexSubImage2D(i.TEXTURE_2D,we,0,0,me.width,me.height,Ge,me.data):t.compressedTexImage2D(i.TEXTURE_2D,we,B,me.width,me.height,0,me.data):Bt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ae?Xe&&t.texSubImage2D(i.TEXTURE_2D,we,0,0,me.width,me.height,Ge,it,me.data):t.texImage2D(i.TEXTURE_2D,we,B,me.width,me.height,0,Ge,it,me.data)}else if(A.isDataArrayTexture)if(Ae){if(Ce&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Be,B,ue.width,ue.height,ue.depth),Xe)if(A.layerUpdates.size>0){let we=Id(ue.width,ue.height,A.format,A.type);for(let wt of A.layerUpdates){let ot=ue.data.subarray(wt*we/ue.data.BYTES_PER_ELEMENT,(wt+1)*we/ue.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,wt,ue.width,ue.height,1,Ge,it,ot)}A.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ue.width,ue.height,ue.depth,Ge,it,ue.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,B,ue.width,ue.height,ue.depth,0,Ge,it,ue.data);else if(A.isData3DTexture)Ae?(Ce&&t.texStorage3D(i.TEXTURE_3D,Be,B,ue.width,ue.height,ue.depth),Xe&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ue.width,ue.height,ue.depth,Ge,it,ue.data)):t.texImage3D(i.TEXTURE_3D,0,B,ue.width,ue.height,ue.depth,0,Ge,it,ue.data);else if(A.isFramebufferTexture){if(Ce)if(Ae)t.texStorage2D(i.TEXTURE_2D,Be,B,ue.width,ue.height);else{let we=ue.width,wt=ue.height;for(let ot=0;ot<Be;ot++)t.texImage2D(i.TEXTURE_2D,ot,B,we,wt,0,Ge,it,null),we>>=1,wt>>=1}}else if(A.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let we=i.canvas;if(we.getAttribute("content")!=="drawable"&&we.setAttribute("content","drawable"),ue.hasAttribute("drawable")||ue.setAttribute("drawable",""),ue.parentNode!==we){we.appendChild(ue),g.add(A),we.onpaint=$=>{let xe=$.changedElements;for(let le of g)xe.includes(le.image)&&(le.needsUpdate=!0)},we.requestPaint();return}let wt;try{wt=we.getElementImageDefaultSize(ue)}catch($){if($.name!=="InvalidStateError")throw $;we.requestPaint();return}let ot=Math.ceil(wt.width),$e=Math.ceil(wt.height);if(ot===0||$e===0)return;(Ce||L.__width!==ot||L.__height!==$e)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,ot,$e,0,i.RGBA,i.UNSIGNED_BYTE,null),L.__width=ot,L.__height=$e),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,ue,{width:ot,height:$e}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Me.length>0){if(Ae&&Ce){let we=je(Me[0]);t.texStorage2D(i.TEXTURE_2D,Be,B,we.width,we.height)}for(let we=0,wt=Me.length;we<wt;we++)me=Me[we],Ae?Xe&&t.texSubImage2D(i.TEXTURE_2D,we,0,0,Ge,it,me):t.texImage2D(i.TEXTURE_2D,we,B,Ge,it,me);A.generateMipmaps=!1}else if(Ae){if(Ce){let we=je(ue);t.texStorage2D(i.TEXTURE_2D,Be,B,we.width,we.height)}Xe&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ge,it,ue)}else t.texImage2D(i.TEXTURE_2D,0,B,Ge,it,ue);w(A)&&A.mipmapsAutoUpdate===!0&&S(q),Ve.__version=Ie.version,A.onUpdate&&A.onUpdate(A)}L.__version=A.version}function sn(L,A,J){if(A.image.length!==6)return;let q=Ze(L,A),re=A.source;t.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+J);let Ie=n.get(re);if(re.version!==Ie.__version||q===!0){t.activeTexture(i.TEXTURE0+J);let Ve=en.getPrimaries(en.workingColorSpace),ae=A.colorSpace===Xs?null:en.getPrimaries(A.colorSpace),ue=A.colorSpace===Xs||Ve===ae?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ue);let Ge=A.isCompressedTexture||A.image[0].isCompressedTexture,it=A.image[0]&&A.image[0].isDataTexture,B=[];for(let $e=0;$e<6;$e++)!Ge&&!it?B[$e]=v(A.image[$e],!0,s.maxCubemapSize):B[$e]=it?A.image[$e].image:A.image[$e],B[$e]=et(A,B[$e]);let me=B[0],Me=r.convert(A.format,A.colorSpace),Ae=r.convert(A.type),Ce=b(A.internalFormat,Me,Ae,A.normalized,A.colorSpace),Xe=A.isVideoTexture!==!0,Be=Ie.__version===void 0||q===!0,we=re.dataReady,wt=E(A,me);Re(i.TEXTURE_CUBE_MAP,A);let ot;if(A.isDepthTexture){if(Ce=m(A.format===Es,A.type),Be)if(Xe)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Ce,me.width,me.height);else for(let $e=0;$e<6;$e++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$e,0,Ce,me.width,me.height,0,Me,Ae,null)}else if(Ge){Xe&&Be&&t.texStorage2D(i.TEXTURE_CUBE_MAP,wt,Ce,me.width,me.height);for(let $e=0;$e<6;$e++){ot=B[$e].mipmaps;for(let $=0;$<ot.length;$++){let xe=ot[$];A.format!==yi?Me!==null?Xe?we&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$e,$,0,0,xe.width,xe.height,Me,xe.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$e,$,Ce,xe.width,xe.height,0,xe.data):Bt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Xe?we&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$e,$,0,0,xe.width,xe.height,Me,Ae,xe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$e,$,Ce,xe.width,xe.height,0,Me,Ae,xe.data)}}}else{if(ot=A.mipmaps,Xe&&Be){ot.length>0&&wt++;let $e=je(B[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,wt,Ce,$e.width,$e.height)}for(let $e=0;$e<6;$e++)if(it){Xe?we&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$e,0,0,0,B[$e].width,B[$e].height,Me,Ae,B[$e].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$e,0,Ce,B[$e].width,B[$e].height,0,Me,Ae,B[$e].data);for(let $=0;$<ot.length;$++){let le=ot[$].image[$e].image;Xe?we&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$e,$+1,0,0,le.width,le.height,Me,Ae,le.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$e,$+1,Ce,le.width,le.height,0,Me,Ae,le.data)}}else{Xe?we&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$e,0,0,0,Me,Ae,B[$e]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$e,0,Ce,Me,Ae,B[$e]);for(let $=0;$<ot.length;$++){let xe=ot[$];Xe?we&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$e,$+1,0,0,Me,Ae,xe.image[$e]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$e,$+1,Ce,Me,Ae,xe.image[$e])}}}w(A)&&A.mipmapsAutoUpdate===!0&&S(i.TEXTURE_CUBE_MAP),Ie.__version=re.version,A.onUpdate&&A.onUpdate(A)}L.__version=A.version}function Le(L,A,J,q,re,Ie){let Ve=r.convert(J.format,J.colorSpace),ae=r.convert(J.type),ue=b(J.internalFormat,Ve,ae,J.normalized,J.colorSpace),Ge=n.get(A),it=n.get(J);if(it.__renderTarget=A,!Ge.__hasExternalTextures){let B=Math.max(1,A.width>>Ie),me=Math.max(1,A.height>>Ie);re===i.TEXTURE_3D||re===i.TEXTURE_2D_ARRAY?t.texImage3D(re,Ie,ue,B,me,A.depth,0,Ve,ae,null):t.texImage2D(re,Ie,ue,B,me,0,Ve,ae,null)}t.bindFramebuffer(i.FRAMEBUFFER,L),Te(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,q,re,it.__webglTexture,0,Nt(A)):(re===i.TEXTURE_2D||re>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&re<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,q,re,it.__webglTexture,Ie),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ve(L,A,J){if(i.bindRenderbuffer(i.RENDERBUFFER,L),A.depthBuffer){let q=A.depthTexture,re=q&&q.isDepthTexture?q.type:null,Ie=m(A.stencilBuffer,re),Ve=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Te(A)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Nt(A),Ie,A.width,A.height):J?i.renderbufferStorageMultisample(i.RENDERBUFFER,Nt(A),Ie,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,Ie,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ve,i.RENDERBUFFER,L)}else{let q=A.textures;for(let re=0;re<q.length;re++){let Ie=q[re],Ve=r.convert(Ie.format,Ie.colorSpace),ae=r.convert(Ie.type),ue=b(Ie.internalFormat,Ve,ae,Ie.normalized,Ie.colorSpace);Te(A)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Nt(A),ue,A.width,A.height):J?i.renderbufferStorageMultisample(i.RENDERBUFFER,Nt(A),ue,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,ue,A.width,A.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function tt(L,A,J){let q=A.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,L),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let re=n.get(A.depthTexture);re.__renderTarget=A;let Ie=q?A.depthTexture.image[0]:A.depthTexture.image;(!re.__webglTexture||Ie.width!==A.width||Ie.height!==A.height)&&(Ie.width=A.width,Ie.height=A.height,A.depthTexture.needsUpdate=!0),q?K(A.depthTexture,0):_e(A.depthTexture,0);let Ve=re.__webglTexture,ae=Nt(A),ue=q?i.TEXTURE_CUBE_MAP_POSITIVE_X+J:i.TEXTURE_2D,Ge=A.depthTexture.format===Es?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(A.depthTexture.format===_s)Te(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ge,ue,Ve,0,ae):i.framebufferTexture2D(i.FRAMEBUFFER,Ge,ue,Ve,0);else if(A.depthTexture.format===Es)Te(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ge,ue,Ve,0,ae):i.framebufferTexture2D(i.FRAMEBUFFER,Ge,ue,Ve,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ye(L){let A=n.get(L),J=L.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==L.depthTexture){let q=L.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),q){let re=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,q.removeEventListener("dispose",re)};q.addEventListener("dispose",re),A.__depthDisposeCallback=re}A.__boundDepthTexture=q}if(L.depthTexture&&!A.__autoAllocateDepthBuffer)if(J)for(let q=0;q<6;q++)tt(A.__webglFramebuffer[q],L,q);else L.texture.mipmaps.length>0?tt(A.__webglFramebuffer[0],L,0):tt(A.__webglFramebuffer,L,0);else if(J){A.__webglDepthbuffer=[];for(let q=0;q<6;q++)if(t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[q]),A.__webglDepthbuffer[q]===void 0)A.__webglDepthbuffer[q]=i.createRenderbuffer(),ve(A.__webglDepthbuffer[q],L,!1);else{let re=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ie=A.__webglDepthbuffer[q];i.bindRenderbuffer(i.RENDERBUFFER,Ie),i.framebufferRenderbuffer(i.FRAMEBUFFER,re,i.RENDERBUFFER,Ie)}}else if(L.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=i.createRenderbuffer(),ve(A.__webglDepthbuffer,L,!1);else{let re=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ie=A.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Ie),i.framebufferRenderbuffer(i.FRAMEBUFFER,re,i.RENDERBUFFER,Ie)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function vt(L,A,J){let q=n.get(L);A!==void 0&&Le(q.__webglFramebuffer,L,L.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),J!==void 0&&Ye(L)}function bt(L){let A=L.texture,J=n.get(L),q=n.get(A);L.addEventListener("dispose",H),T(L);let re=L.textures,Ie=L.isWebGLCubeRenderTarget===!0,Ve=re.length>1;if(Ve||(q.__webglTexture===void 0&&(q.__webglTexture=i.createTexture()),q.__version=A.version,o.memory.textures++),Ie){J.__webglFramebuffer=[];for(let ae=0;ae<6;ae++)if(A.mipmaps.length>0){J.__webglFramebuffer[ae]=[];for(let ue=0;ue<A.mipmaps.length;ue++)J.__webglFramebuffer[ae][ue]=i.createFramebuffer()}else J.__webglFramebuffer[ae]=i.createFramebuffer()}else{if(A.mipmaps.length>0){J.__webglFramebuffer=[];for(let ae=0;ae<A.mipmaps.length;ae++)J.__webglFramebuffer[ae]=i.createFramebuffer()}else J.__webglFramebuffer=i.createFramebuffer();if(Ve)for(let ae=0,ue=re.length;ae<ue;ae++){let Ge=n.get(re[ae]);Ge.__webglTexture===void 0&&(Ge.__webglTexture=i.createTexture(),o.memory.textures++)}if(L.samples>0&&Te(L)===!1){J.__webglMultisampledFramebuffer=i.createFramebuffer(),J.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,J.__webglMultisampledFramebuffer);for(let ae=0;ae<re.length;ae++){let ue=re[ae];J.__webglColorRenderbuffer[ae]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,J.__webglColorRenderbuffer[ae]);let Ge=r.convert(ue.format,ue.colorSpace),it=r.convert(ue.type),B=b(ue.internalFormat,Ge,it,ue.normalized,ue.colorSpace,L.isXRRenderTarget===!0),me=Nt(L);i.renderbufferStorageMultisample(i.RENDERBUFFER,me,B,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ae,i.RENDERBUFFER,J.__webglColorRenderbuffer[ae])}i.bindRenderbuffer(i.RENDERBUFFER,null),L.depthBuffer&&(J.__webglDepthRenderbuffer=i.createRenderbuffer(),ve(J.__webglDepthRenderbuffer,L,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Ie){t.bindTexture(i.TEXTURE_CUBE_MAP,q.__webglTexture),Re(i.TEXTURE_CUBE_MAP,A);for(let ae=0;ae<6;ae++)if(A.mipmaps.length>0)for(let ue=0;ue<A.mipmaps.length;ue++)Le(J.__webglFramebuffer[ae][ue],L,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,ue);else Le(J.__webglFramebuffer[ae],L,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0);w(A)?S(i.TEXTURE_CUBE_MAP):A.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),t.unbindTexture()}else if(Ve){for(let ae=0,ue=re.length;ae<ue;ae++){let Ge=re[ae],it=n.get(Ge),B=i.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(B=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(B,it.__webglTexture),Re(B,Ge),Le(J.__webglFramebuffer,L,Ge,i.COLOR_ATTACHMENT0+ae,B,0),w(Ge)&&S(B)}t.unbindTexture()}else{let ae=i.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(ae=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ae,q.__webglTexture),Re(ae,A),A.mipmaps.length>0)for(let ue=0;ue<A.mipmaps.length;ue++)Le(J.__webglFramebuffer[ue],L,A,i.COLOR_ATTACHMENT0,ae,ue);else Le(J.__webglFramebuffer,L,A,i.COLOR_ATTACHMENT0,ae,0);w(A)?S(ae):A.mipmaps.length>0&&i.texParameteri(ae,i.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),t.unbindTexture()}L.depthBuffer&&Ye(L)}function W(L){let A=L.textures;for(let J=0,q=A.length;J<q;J++){let re=A[J];if(w(re)&&re.mipmapsAutoUpdate===!0){let Ie=M(L),Ve=n.get(re).__webglTexture;t.bindTexture(Ie,Ve),S(Ie),t.unbindTexture()}}}let Gt=[];function mt(L){if(L.samples>0){if(Te(L)===!1){let A=L.textures,J=L.width,q=L.height,re=i.COLOR_BUFFER_BIT,Ie=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ve=n.get(L),ae=A.length>1;if(ae)for(let Ge=0;Ge<A.length;Ge++)t.bindFramebuffer(i.FRAMEBUFFER,Ve.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ge,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ve.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ge,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ve.__webglMultisampledFramebuffer),L.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ve.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ve.__webglFramebuffer);for(let Ge=0;Ge<A.length;Ge++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(re|=i.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(re|=i.STENCIL_BUFFER_BIT)),ae){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ve.__webglColorRenderbuffer[Ge]);let it=n.get(A[Ge]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,it,0)}i.blitFramebuffer(0,0,J,q,0,0,J,q,re,i.NEAREST),l===!0&&(Gt.length=0,Gt.push(i.COLOR_ATTACHMENT0+Ge),L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&Gt.push(Ie),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Gt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ae)for(let Ge=0;Ge<A.length;Ge++){t.bindFramebuffer(i.FRAMEBUFFER,Ve.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ge,i.RENDERBUFFER,Ve.__webglColorRenderbuffer[Ge]);let it=n.get(A[Ge]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ve.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ge,i.TEXTURE_2D,it,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ve.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&l){let A=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[A])}}}function Nt(L){return Math.min(s.maxSamples,L.samples)}function Te(L){let A=n.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function Ft(L){let A=o.render.frame;d.get(L)!==A&&(d.set(L,A),L.update())}function et(L,A){let J=L.colorSpace,q=L.format,re=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||J!==Br&&J!==Xs&&(en.getTransfer(J)===xn?(q!==yi||re!==zi)&&Bt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ut("WebGLTextures: Unsupported texture color space:",J)),A}function je(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(u.width=L.naturalWidth||L.width,u.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(u.width=L.displayWidth,u.height=L.displayHeight):(u.width=L.width,u.height=L.height),u}this.allocateTextureUnit=be,this.resetTextureUnits=z,this.getTextureUnits=oe,this.setTextureUnits=ce,this.setTexture2D=_e,this.setTexture2DArray=Ee,this.setTexture3D=Ne,this.setTextureCube=K,this.rebindTextures=vt,this.setupRenderTarget=bt,this.updateRenderTargetMipmap=W,this.updateMultisampleRenderTarget=mt,this.setupDepthRenderbuffer=Ye,this.setupFrameBufferTexture=Le,this.useMultisampledRTT=Te,this.dispose=N}function k1(i,e){function t(n,s=Xs){let r,o=en.getTransfer(s);if(n===zi)return i.UNSIGNED_BYTE;if(n===Wc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Xc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===gd)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===xd)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===pd)return i.BYTE;if(n===md)return i.SHORT;if(n===Zo)return i.UNSIGNED_SHORT;if(n===Gc)return i.INT;if(n===rs)return i.UNSIGNED_INT;if(n===Hi)return i.FLOAT;if(n===os)return i.HALF_FLOAT;if(n===_d)return i.ALPHA;if(n===vd)return i.RGB;if(n===yi)return i.RGBA;if(n===_s)return i.DEPTH_COMPONENT;if(n===Es)return i.DEPTH_STENCIL;if(n===qc)return i.RED;if(n===Yc)return i.RED_INTEGER;if(n===dr)return i.RG;if(n===$c)return i.RG_INTEGER;if(n===Zc)return i.RGBA_INTEGER;if(n===Xa||n===qa||n===Ya||n===$a)if(o===xn)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Xa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===qa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ya)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===$a)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Xa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===qa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ya)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===$a)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Jc||n===Kc||n===Qc||n===jc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Jc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Kc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Qc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===jc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===eu||n===tu||n===nu||n===iu||n===su||n===Za||n===ru)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===eu||n===tu)return o===xn?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===nu)return o===xn?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===iu)return r.COMPRESSED_R11_EAC;if(n===su)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Za)return r.COMPRESSED_RG11_EAC;if(n===ru)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===ou||n===au||n===lu||n===cu||n===uu||n===hu||n===du||n===fu||n===pu||n===mu||n===gu||n===xu||n===_u||n===vu)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ou)return o===xn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===au)return o===xn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===lu)return o===xn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===cu)return o===xn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===uu)return o===xn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===hu)return o===xn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===du)return o===xn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===fu)return o===xn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===pu)return o===xn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===mu)return o===xn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===gu)return o===xn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===xu)return o===xn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===_u)return o===xn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===vu)return o===xn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===yu||n===Mu||n===Su)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===yu)return o===xn?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Mu)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Su)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===bu||n===wu||n===Ja||n===Eu)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===bu)return r.COMPRESSED_RED_RGTC1_EXT;if(n===wu)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ja)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Eu)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Xr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var z1=`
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

}`,qd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Na(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new zn({vertexShader:z1,fragmentShader:H1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ut(new kn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Yd=class extends vs{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,u=null,d=null,g=null,f=null,x=null,_=null,y=typeof XRWebGLBinding<"u",h=new qd,c={},v=t.getContextAttributes(),w=null,S=null,M=[],b=[],m=new nn,E=null,T=null,P=new oi;P.viewport=new wn;let U=new oi;U.viewport=new wn;let H=[P,U],D=new Oc,I=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let _e=M[Q];return _e===void 0&&(_e=new Go,M[Q]=_e),_e.getTargetRaySpace()},this.getControllerGrip=function(Q){let _e=M[Q];return _e===void 0&&(_e=new Go,M[Q]=_e),_e.getGripSpace()},this.getHand=function(Q){let _e=M[Q];return _e===void 0&&(_e=new Go,M[Q]=_e),_e.getHandSpace()};function Y(Q){let _e=b.indexOf(Q.inputSource);if(_e===-1)return;let Ee=M[_e];Ee!==void 0&&(Ee.update(Q.inputSource,Q.frame,u||o),Ee.dispatchEvent({type:Q.type,data:Q.inputSource}))}function F(){s.removeEventListener("select",Y),s.removeEventListener("selectstart",Y),s.removeEventListener("selectend",Y),s.removeEventListener("squeeze",Y),s.removeEventListener("squeezestart",Y),s.removeEventListener("squeezeend",Y),s.removeEventListener("end",F),s.removeEventListener("inputsourceschange",X);for(let Q=0;Q<M.length;Q++){let _e=b[Q];_e!==null&&(b[Q]=null,M[Q].disconnect(_e))}I=null,N=null,h.reset();for(let Q in c)delete c[Q];if(e.setRenderTarget(w),x=null,f=null,g=null,s=null,S=null,be.stop(),n.isPresenting=!1,e.setPixelRatio(E),e.setSize(m.width,m.height,!1),T!==null){let Q=T.camera;Q.fov=T.fov,Q.zoom=T.zoom,Q.updateProjectionMatrix(),T=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){r=Q,n.isPresenting===!0&&Bt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){a=Q,n.isPresenting===!0&&Bt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||o},this.setReferenceSpace=function(Q){u=Q},this.getBaseLayer=function(){return f!==null?f:x},this.getBinding=function(){return g===null&&y&&(g=new XRWebGLBinding(s,t)),g},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(Q){if(s=Q,s!==null){if(w=e.getRenderTarget(),s.addEventListener("select",Y),s.addEventListener("selectstart",Y),s.addEventListener("selectend",Y),s.addEventListener("squeeze",Y),s.addEventListener("squeezestart",Y),s.addEventListener("squeezeend",Y),s.addEventListener("end",F),s.addEventListener("inputsourceschange",X),v.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(m),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ee=null,Ne=null,K=null;v.depth&&(K=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ee=v.stencil?Es:_s,Ne=v.stencil?Xr:rs);let p={colorFormat:t.RGBA8,depthFormat:K,scaleFactor:r};g=this.getBinding(),f=g.createProjectionLayer(p),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new vi(f.textureWidth,f.textureHeight,{format:yi,type:zi,depthTexture:new Gs(f.textureWidth,f.textureHeight,Ne,void 0,void 0,void 0,void 0,void 0,void 0,Ee),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let Ee={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};x=new XRWebGLLayer(s,t,Ee),s.updateRenderState({baseLayer:x}),e.setPixelRatio(1),e.setSize(x.framebufferWidth,x.framebufferHeight,!1),S=new vi(x.framebufferWidth,x.framebufferHeight,{format:yi,type:zi,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:x.ignoreDepthValues===!1,resolveStencilBuffer:x.ignoreDepthValues===!1,storeMultisampledDepthBuffer:x.ignoreDepthValues===!1,storeMultisampledStencilBuffer:x.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),u=null,o=await s.requestReferenceSpace(a),be.setContext(s),be.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()};function X(Q){for(let _e=0;_e<Q.removed.length;_e++){let Ee=Q.removed[_e],Ne=b.indexOf(Ee);Ne>=0&&(b[Ne]=null,M[Ne].disconnect(Ee))}for(let _e=0;_e<Q.added.length;_e++){let Ee=Q.added[_e],Ne=b.indexOf(Ee);if(Ne===-1){for(let p=0;p<M.length;p++)if(p>=b.length){b.push(Ee),Ne=p;break}else if(b[p]===null){b[p]=Ee,Ne=p;break}if(Ne===-1)break}let K=M[Ne];K&&K.connect(Ee)}}function V(Q,_e){_e===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(_e.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(s===null)return;let _e=Q.near,Ee=Q.far;h.texture!==null&&(h.depthNear>0&&(_e=h.depthNear),h.depthFar>0&&(Ee=h.depthFar)),D.near=U.near=P.near=_e,D.far=U.far=P.far=Ee,(I!==D.near||N!==D.far)&&(s.updateRenderState({depthNear:D.near,depthFar:D.far}),I=D.near,N=D.far),D.layers.mask=Q.layers.mask|6,P.layers.mask=D.layers.mask&-5,U.layers.mask=D.layers.mask&-3;let Ne=Q.parent,K=D.cameras;V(D,Ne);for(let p=0;p<K.length;p++)V(K[p],Ne);D.projectionMatrix.copy(P.projectionMatrix),D.projectionMatrixInverse.copy(P.projectionMatrixInverse),T===null&&Q.isPerspectiveCamera&&(T={camera:Q,fov:Q.fov,zoom:Q.zoom}),z(Q,D,Ne)};function z(Q,_e,Ee){Ee===null?Q.matrix.copy(_e.matrixWorld):(Q.matrix.copy(Ee.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(_e.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(_e.projectionMatrix),Q.projectionMatrixInverse.copy(_e.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=gc*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(f===null&&x===null))return l},this.setFoveation=function(Q){l=Q,f!==null&&(f.fixedFoveation=Q),x!==null&&x.fixedFoveation!==void 0&&(x.fixedFoveation=Q)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(D)},this.getCameraTexture=function(Q){return c[Q]};let oe=null;function ce(Q,_e){if(d=_e.getViewerPose(u||o),_=_e,d!==null){let Ee=d.views;x!==null&&(e.setRenderTargetFramebuffer(S,x.framebuffer),e.setRenderTarget(S));let Ne=!1;Ee.length!==D.cameras.length&&(D.cameras.length=0,Ne=!0);for(let de=0;de<Ee.length;de++){let Re=Ee[de],Ze=null;if(x!==null)Ze=x.getViewport(Re);else{let He=g.getViewSubImage(f,Re);Ze=He.viewport,de===0&&(e.setRenderTargetTextures(S,He.colorTexture,He.depthStencilTexture),e.setRenderTarget(S))}let ze=H[de];ze===void 0&&(ze=new oi,ze.layers.enable(de),ze.viewport=new wn,H[de]=ze),ze.matrix.fromArray(Re.transform.matrix),ze.matrix.decompose(ze.position,ze.quaternion,ze.scale),ze.projectionMatrix.fromArray(Re.projectionMatrix),ze.projectionMatrixInverse.copy(ze.projectionMatrix).invert(),ze.viewport.set(Ze.x,Ze.y,Ze.width,Ze.height),de===0&&(D.matrix.copy(ze.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),Ne===!0&&D.cameras.push(ze)}let K=s.enabledFeatures;if(K&&K.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){g=n.getBinding();let de=g.getDepthInformation(Ee[0]);de&&de.isValid&&de.texture&&h.init(de,s.renderState)}if(K&&K.includes("camera-access")&&y){e.state.unbindTexture(),g=n.getBinding();for(let de=0;de<Ee.length;de++){let Re=Ee[de].camera;if(Re){let Ze=c[Re];Ze||(Ze=new Na,c[Re]=Ze);let ze=g.getCameraImage(Re);Ze.sourceTexture=ze}}}}for(let Ee=0;Ee<M.length;Ee++){let Ne=b[Ee],K=M[Ee];Ne!==null&&K!==void 0&&K.update(Ne,_e,u||o)}oe&&oe(Q,_e),_e.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:_e}),_=null}let be=new U0;be.setAnimationLoop(ce),this.setAnimationLoop=function(Q){oe=Q},this.dispose=function(){}}},V1=new an,X0=new Ht;X0.set(-1,0,0,0,1,0,0,0,1);function G1(i,e){function t(h,c){h.matrixAutoUpdate===!0&&h.updateMatrix(),c.value.copy(h.matrix)}function n(h,c){c.color.getRGB(h.fogColor.value,Rd(i)),c.isFog?(h.fogNear.value=c.near,h.fogFar.value=c.far):c.isFogExp2&&(h.fogDensity.value=c.density)}function s(h,c,v,w,S){c.isNodeMaterial?c.uniformsNeedUpdate=!1:c.isMeshBasicMaterial?r(h,c):c.isMeshLambertMaterial?(r(h,c),c.envMap&&(h.envMapIntensity.value=c.envMapIntensity)):c.isMeshToonMaterial?(r(h,c),g(h,c)):c.isMeshPhongMaterial?(r(h,c),d(h,c),c.envMap&&(h.envMapIntensity.value=c.envMapIntensity)):c.isMeshStandardMaterial?(r(h,c),f(h,c),c.isMeshPhysicalMaterial&&x(h,c,S)):c.isMeshMatcapMaterial?(r(h,c),_(h,c)):c.isMeshDepthMaterial?r(h,c):c.isMeshDistanceMaterial?(r(h,c),y(h,c)):c.isMeshNormalMaterial?r(h,c):c.isLineBasicMaterial?(o(h,c),c.isLineDashedMaterial&&a(h,c)):c.isPointsMaterial?l(h,c,v,w):c.isSpriteMaterial?u(h,c):c.isShadowMaterial?(h.color.value.copy(c.color),h.opacity.value=c.opacity):c.isShaderMaterial&&(c.uniformsNeedUpdate=!1)}function r(h,c){h.opacity.value=c.opacity,c.color&&h.diffuse.value.copy(c.color),c.emissive&&h.emissive.value.copy(c.emissive).multiplyScalar(c.emissiveIntensity),c.map&&(h.map.value=c.map,t(c.map,h.mapTransform)),c.alphaMap&&(h.alphaMap.value=c.alphaMap,t(c.alphaMap,h.alphaMapTransform)),c.bumpMap&&(h.bumpMap.value=c.bumpMap,t(c.bumpMap,h.bumpMapTransform),h.bumpScale.value=c.bumpScale,c.side===ai&&(h.bumpScale.value*=-1)),c.normalMap&&(h.normalMap.value=c.normalMap,t(c.normalMap,h.normalMapTransform),h.normalScale.value.copy(c.normalScale),c.side===ai&&h.normalScale.value.negate()),c.displacementMap&&(h.displacementMap.value=c.displacementMap,t(c.displacementMap,h.displacementMapTransform),h.displacementScale.value=c.displacementScale,h.displacementBias.value=c.displacementBias),c.emissiveMap&&(h.emissiveMap.value=c.emissiveMap,t(c.emissiveMap,h.emissiveMapTransform)),c.specularMap&&(h.specularMap.value=c.specularMap,t(c.specularMap,h.specularMapTransform)),c.alphaTest>0&&(h.alphaTest.value=c.alphaTest);let v=e.get(c),w=v.envMap,S=v.envMapRotation;w&&(h.envMap.value=w,h.envMapRotation.value.setFromMatrix4(V1.makeRotationFromEuler(S)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&h.envMapRotation.value.premultiply(X0),h.reflectivity.value=c.reflectivity,h.ior.value=c.ior,h.refractionRatio.value=c.refractionRatio),c.lightMap&&(h.lightMap.value=c.lightMap,h.lightMapIntensity.value=c.lightMapIntensity,t(c.lightMap,h.lightMapTransform)),c.aoMap&&(h.aoMap.value=c.aoMap,h.aoMapIntensity.value=c.aoMapIntensity,t(c.aoMap,h.aoMapTransform))}function o(h,c){h.diffuse.value.copy(c.color),h.opacity.value=c.opacity,c.map&&(h.map.value=c.map,t(c.map,h.mapTransform))}function a(h,c){h.dashSize.value=c.dashSize,h.totalSize.value=c.dashSize+c.gapSize,h.scale.value=c.scale}function l(h,c,v,w){h.diffuse.value.copy(c.color),h.opacity.value=c.opacity,h.size.value=c.size*v,h.scale.value=w*.5,c.map&&(h.map.value=c.map,t(c.map,h.uvTransform)),c.alphaMap&&(h.alphaMap.value=c.alphaMap,t(c.alphaMap,h.alphaMapTransform)),c.alphaTest>0&&(h.alphaTest.value=c.alphaTest)}function u(h,c){h.diffuse.value.copy(c.color),h.opacity.value=c.opacity,h.rotation.value=c.rotation,c.map&&(h.map.value=c.map,t(c.map,h.mapTransform)),c.alphaMap&&(h.alphaMap.value=c.alphaMap,t(c.alphaMap,h.alphaMapTransform)),c.alphaTest>0&&(h.alphaTest.value=c.alphaTest)}function d(h,c){h.specular.value.copy(c.specular),h.shininess.value=Math.max(c.shininess,1e-4)}function g(h,c){c.gradientMap&&(h.gradientMap.value=c.gradientMap)}function f(h,c){h.metalness.value=c.metalness,c.metalnessMap&&(h.metalnessMap.value=c.metalnessMap,t(c.metalnessMap,h.metalnessMapTransform)),h.roughness.value=c.roughness,c.roughnessMap&&(h.roughnessMap.value=c.roughnessMap,t(c.roughnessMap,h.roughnessMapTransform)),c.envMap&&(h.envMapIntensity.value=c.envMapIntensity)}function x(h,c,v){h.ior.value=c.ior,c.diffuseRoughness>0&&(h.diffuseRoughness.value=c.diffuseRoughness,c.diffuseRoughnessMap&&(h.diffuseRoughnessMap.value=c.diffuseRoughnessMap,t(c.diffuseRoughnessMap,h.diffuseRoughnessMapTransform))),c.sheen>0&&(h.sheenColor.value.copy(c.sheenColor).multiplyScalar(c.sheen),h.sheenRoughness.value=c.sheenRoughness,c.sheenColorMap&&(h.sheenColorMap.value=c.sheenColorMap,t(c.sheenColorMap,h.sheenColorMapTransform)),c.sheenRoughnessMap&&(h.sheenRoughnessMap.value=c.sheenRoughnessMap,t(c.sheenRoughnessMap,h.sheenRoughnessMapTransform))),c.clearcoat>0&&(h.clearcoat.value=c.clearcoat,h.clearcoatRoughness.value=c.clearcoatRoughness,c.clearcoatMap&&(h.clearcoatMap.value=c.clearcoatMap,t(c.clearcoatMap,h.clearcoatMapTransform)),c.clearcoatRoughnessMap&&(h.clearcoatRoughnessMap.value=c.clearcoatRoughnessMap,t(c.clearcoatRoughnessMap,h.clearcoatRoughnessMapTransform)),c.clearcoatNormalMap&&(h.clearcoatNormalMap.value=c.clearcoatNormalMap,t(c.clearcoatNormalMap,h.clearcoatNormalMapTransform),h.clearcoatNormalScale.value.copy(c.clearcoatNormalScale),c.side===ai&&h.clearcoatNormalScale.value.negate())),c.dispersion>0&&(h.dispersion.value=c.dispersion),c.retroreflectivity>0&&(h.retroreflectivity.value=c.retroreflectivity),c.iridescence>0&&(h.iridescence.value=c.iridescence,h.iridescenceIOR.value=c.iridescenceIOR,h.iridescenceThicknessMinimum.value=c.iridescenceThicknessMinimum,h.iridescenceThicknessMaximum.value=c.iridescenceThicknessMaximum,c.iridescenceMap&&(h.iridescenceMap.value=c.iridescenceMap,t(c.iridescenceMap,h.iridescenceMapTransform)),c.iridescenceThicknessMap&&(h.iridescenceThicknessMap.value=c.iridescenceThicknessMap,t(c.iridescenceThicknessMap,h.iridescenceThicknessMapTransform))),c.transmission>0&&(h.transmission.value=c.transmission,h.transmissionSamplerMap.value=v.texture,h.transmissionSamplerSize.value.set(v.width,v.height),c.transmissionMap&&(h.transmissionMap.value=c.transmissionMap,t(c.transmissionMap,h.transmissionMapTransform)),h.thickness.value=c.thickness,c.thicknessMap&&(h.thicknessMap.value=c.thicknessMap,t(c.thicknessMap,h.thicknessMapTransform)),h.attenuationDistance.value=c.attenuationDistance,h.attenuationColor.value.copy(c.attenuationColor)),c.anisotropy>0&&(h.anisotropyVector.value.set(c.anisotropy*Math.cos(c.anisotropyRotation),c.anisotropy*Math.sin(c.anisotropyRotation)),c.anisotropyMap&&(h.anisotropyMap.value=c.anisotropyMap,t(c.anisotropyMap,h.anisotropyMapTransform))),h.specularIntensity.value=c.specularIntensity,h.specularColor.value.copy(c.specularColor),c.specularColorMap&&(h.specularColorMap.value=c.specularColorMap,t(c.specularColorMap,h.specularColorMapTransform)),c.specularIntensityMap&&(h.specularIntensityMap.value=c.specularIntensityMap,t(c.specularIntensityMap,h.specularIntensityMapTransform))}function _(h,c){c.matcap&&(h.matcap.value=c.matcap)}function y(h,c){let v=e.get(c).light;h.referencePosition.value.setFromMatrixPosition(v.matrixWorld),h.nearDistance.value=v.shadow.camera.near,h.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function W1(i,e,t,n){let s={},r={};function o(v,w){let S=w.program;n.uniformBlockBinding(v,S,s[v.id])}function a(v,w){let S=s[v.id];S===void 0&&(_(v),S=l(v),s[v.id]=S,v.addEventListener("dispose",h));let M=w.program;n.updateUBOMapping(v,M);let b=e.render.frame;r[v.id]!==b&&(u(v),r[v.id]=b)}function l(v){let w=i.createBuffer(),S=v.__size,M=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,w),i.bufferData(i.UNIFORM_BUFFER,S,M),i.bindBuffer(i.UNIFORM_BUFFER,null),w}function u(v){let w=s[v.id],S=v.uniforms,M=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let b=0,m=S.length;b<m;b++){let E=S[b];if(Array.isArray(E))for(let T=0,P=E.length;T<P;T++)d(E[T],b,T,M);else d(E,b,0,M)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(v,w,S,M){if(f(v,w,S,M)===!0){let b=v.__offset,m=v.value;if(Array.isArray(m)){let E=0;for(let T=0;T<m.length;T++){let P=m[T],U=y(P,!0);g(P,v.__data,E),E+=U.storage/Float32Array.BYTES_PER_ELEMENT}}else g(m,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,b,v.__data)}}function g(v,w,S){typeof v=="number"||typeof v=="boolean"?w[S]=v:v.isMatrix3?(w[S]=v.elements[0],w[S+1]=v.elements[1],w[S+2]=v.elements[2],w[S+3]=0,w[S+4]=v.elements[3],w[S+5]=v.elements[4],w[S+6]=v.elements[5],w[S+7]=0,w[S+8]=v.elements[6],w[S+9]=v.elements[7],w[S+10]=v.elements[8],w[S+11]=0):ArrayBuffer.isView(v)?w.set(v.subarray(0,w.length-S),S):v.toArray(w,S)}function f(v,w,S,M){let b=v.value,m=w+"_"+S;if(Array.isArray(b)){M[m]===void 0&&(M[m]=[]);let E=M[m],T=!1;for(let P=0;P<b.length;P++)x(b[P],E,P)===!0&&(T=!0);return T}return x(b,M,m)}function x(v,w,S){if(w[S]===void 0)return typeof v=="number"||typeof v=="boolean"?w[S]=v:ArrayBuffer.isView(v)?w[S]=v.slice():w[S]=v.clone(),!0;{let M=w[S];if(typeof v=="number"||typeof v=="boolean"){if(M!==v)return w[S]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(M.equals(v)===!1)return M.copy(v),!0}}return!1}function _(v){let w=v.uniforms,S=0,M=16;for(let m=0,E=w.length;m<E;m++){let T=Array.isArray(w[m])?w[m]:[w[m]];for(let P=0,U=T.length;P<U;P++){let H=T[P],D=Array.isArray(H.value)?H.value:[H.value],I=Array.isArray(w[m])||Array.isArray(H.value),N=S;for(let F=0,X=D.length;F<X;F++){let V=D[F],z=y(V,I),oe=S%M,ce=oe%z.boundary,be=oe+ce;S+=ce,be!==0&&M-be<z.storage&&(S+=M-be),F===0&&(N=S),S+=z.storage}let Y=H.type==="int"?Int32Array:H.type==="uint"?Uint32Array:Float32Array;H.__data=new Y((S-N)/Float32Array.BYTES_PER_ELEMENT),H.__offset=N}}let b=S%M;return b>0&&(S+=M-b),v.__size=S,v.__cache={},this}function y(v,w){let S={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(S.boundary=4,S.storage=4):v.isVector2?(S.boundary=8,S.storage=8):v.isVector3||v.isColor?(S.boundary=16,S.storage=12):v.isVector4?(S.boundary=16,S.storage=16):v.isMatrix3?(S.boundary=16,S.storage=48):v.isMatrix4?(S.boundary=16,S.storage=64):v.isTexture?Bt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(S.boundary=16,S.storage=v.byteLength):Bt("WebGLRenderer: Unsupported uniform value type.",v),w===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function h(v){let w=v.target;w.removeEventListener("dispose",h),i.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function c(){for(let v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:o,update:a,dispose:c}}var X1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ts=null;function q1(){return Ts===null&&(Ts=new ss(X1,16,16,dr,os),Ts.name="DFG_LUT",Ts.minFilter=Bn,Ts.magFilter=Bn,Ts.wrapS=gs,Ts.wrapT=gs,Ts.generateMipmaps=!1,Ts.needsUpdate=!0),Ts}var Lu=class{constructor(e={}){let{canvas:t=o0(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:u=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:g=!1,reversedDepthBuffer:f=!1,outputBufferType:x=zi}=e;this.isWebGLRenderer=!0;let _;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=n.getContextAttributes().alpha}else _=o;let y=x,h=new Set([Zc,$c,Yc]),c=new Set([zi,rs,Zo,Xr,Wc,Xc]),v=new Uint32Array(4),w=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[],intensity:[]},M=null,b=null,m=[],E=[],T=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=bs,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,U=!1,H=null,D=null,I=null,N=null;this._outputColorSpace=Oi;let Y=0,F=0,X=null,V=-1,z=null,oe=new wn,ce=new wn,be=null,Q=new un(0),_e=0,Ee=t.width,Ne=t.height,K=1,p=null,ge=null,de=new wn(0,0,Ee,Ne),Re=new wn(0,0,Ee,Ne),Ze=!1,ze=new Vr,He=new Sc,_t=!1,sn=!1,Le=new an,ve=new ie,tt=new wn,Ye={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},vt=!1;function bt(){return X===null?K:1}let W=n;function Gt(R,O){return t.getContext(R,O)}let mt,Nt,Te,Ft,et,je,L,A,J,q,re,Ie,Ve,ae,ue,Ge,it,B,me,Me,Ae,Ce,Xe;try{let R={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:u,powerPreference:d,failIfMajorPerformanceCaveat:g};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",wt,!1),t.addEventListener("webglcontextrestored",ot,!1),t.addEventListener("webglcontextcreationerror",$e,!1),W===null){let O="webgl2";if(W=Gt(O,R),W===null)throw Gt(O)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Be()}catch(R){throw t.removeEventListener("webglcontextlost",wt,!1),t.removeEventListener("webglcontextrestored",ot,!1),t.removeEventListener("webglcontextcreationerror",$e,!1),Ut("WebGLRenderer: "+R.message),R}function Be(){mt=new iy(W),mt.init(),Ae=new k1(W,mt),Nt=new qv(W,mt,e,Ae),Te=new O1(W,mt),Nt.reversedDepthBuffer&&f&&Te.buffers.depth.setReversed(!0),D=W.createFramebuffer(),I=W.createFramebuffer(),N=W.createFramebuffer(),Ft=new oy(W),et=new b1,je=new B1(W,mt,Te,et,Nt,Ae,Ft),L=new ny(P),A=new rx(W),Ce=new Wv(W,A),J=new sy(W,A,Ft,Ce),q=new ly(W,J,A,Ce,Ft),B=new ay(W,Nt,je),ue=new Yv(et),re=new S1(P,L,mt,Nt,Ce,ue),Ie=new G1(P,et),Ve=new E1,ae=new I1(mt),it=new Gv(P,L,Te,q,_,l),Ge=new F1(P,q,Nt),Xe=new W1(W,Ft,Nt,Te),me=new Xv(W,mt,Ft),Me=new ry(W,mt,Ft),Ft.programs=re.programs,P.capabilities=Nt,P.extensions=mt,P.properties=et,P.renderLists=Ve,P.shadowMap=Ge,P.state=Te,P.info=Ft}y!==zi&&(T=new uy(y,t.width,t.height,a,s,r));let we=new Yd(P,W);this.xr=we,this.getContext=function(){return W},this.getContextAttributes=function(){return W.getContextAttributes()},this.forceContextLoss=function(){let R=mt.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=mt.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return K},this.setPixelRatio=function(R){R===void 0||R===K||(K=R,this.setSize(Ee,Ne,!1))},this.getSize=function(R){return R.set(Ee,Ne)},this.setSize=function(R,O,se=!0){if(we.isPresenting){Bt("WebGLRenderer: Can't change size while VR device is presenting.");return}Ee=R,Ne=O,t.width=Math.floor(R*K),t.height=Math.floor(O*K),se===!0&&(t.style.width=R+"px",t.style.height=O+"px"),T!==null&&T.setSize(t.width,t.height),this.setViewport(0,0,R,O)},this.getDrawingBufferSize=function(R){return R.set(Ee*K,Ne*K).floor()},this.setDrawingBufferSize=function(R,O,se){Ee=R,Ne=O,K=se,t.width=Math.floor(R*se),t.height=Math.floor(O*se),T!==null&&T.setSize(t.width,t.height),this.setViewport(0,0,R,O)},this.setEffects=function(R){if(y===zi){Ut("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let O=0;O<R.length;O++)if(R[O].isOutputPass===!0){Bt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}T.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(oe)},this.getViewport=function(R){return R.copy(de)},this.setViewport=function(R,O,se,ee){R.isVector4?de.set(R.x,R.y,R.z,R.w):de.set(R,O,se,ee),Te.viewport(oe.copy(de).multiplyScalar(bt()).round())},this.getScissor=function(R){return R.copy(Re)},this.setScissor=function(R,O,se,ee){R.isVector4?Re.set(R.x,R.y,R.z,R.w):Re.set(R,O,se,ee),Te.scissor(ce.copy(Re).multiplyScalar(bt()).round())},this.getScissorTest=function(){return Ze},this.setScissorTest=function(R){Te.setScissorTest(Ze=R)},this.setOpaqueSort=function(R){p=R},this.setTransparentSort=function(R){ge=R},this.getClearColor=function(R){return R.copy(it.getClearColor())},this.setClearColor=function(){it.setClearColor(...arguments)},this.getClearAlpha=function(){return it.getClearAlpha()},this.setClearAlpha=function(){it.setClearAlpha(...arguments)},this.clear=function(R=!0,O=!0,se=!0){let ee=0;if(R){let ne=!1;if(X!==null){let We=X.texture.format;ne=h.has(We)}if(ne){let We=X.texture.type,Je=c.has(We),qe=it.getClearColor(),Ke=it.getClearAlpha(),ft=qe.r,pt=qe.g,zt=qe.b;Je?(v[0]=ft,v[1]=pt,v[2]=zt,v[3]=Ke,W.clearBufferuiv(W.COLOR,0,v)):(w[0]=ft,w[1]=pt,w[2]=zt,w[3]=Ke,W.clearBufferiv(W.COLOR,0,w))}else ee|=W.COLOR_BUFFER_BIT}O&&(ee|=W.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),se&&(ee|=W.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ee!==0&&W.clear(ee)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),H=R},this.dispose=function(){t.removeEventListener("webglcontextlost",wt,!1),t.removeEventListener("webglcontextrestored",ot,!1),t.removeEventListener("webglcontextcreationerror",$e,!1),T!==null&&T.dispose(),it.dispose(),Ve.dispose(),ae.dispose(),je.dispose(),et.dispose(),L.dispose(),q.dispose(),J.dispose(),Ce.dispose(),Xe.dispose(),re.dispose(),we.dispose(),we.removeEventListener("sessionstart",te),we.removeEventListener("sessionend",he),De.stop()};function wt(R){R.preventDefault(),Td("WebGLRenderer: Context Lost."),U=!0}function ot(){Td("WebGLRenderer: Context Restored."),U=!1;let R=Ft.autoReset,O=Ge.enabled,se=Ge.autoUpdate,ee=Ge.needsUpdate,ne=Ge.type;Be(),Ft.autoReset=R,Ge.enabled=O,Ge.autoUpdate=se,Ge.needsUpdate=ee,Ge.type=ne}function $e(R){Ut("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function $(R){let O=R.target;O.removeEventListener("dispose",$),xe(O)}function xe(R){le(R),et.remove(R)}function le(R){let O=et.get(R).programs;O!==void 0&&(O.forEach(function(se){re.releaseProgram(se)}),(R.isShaderMaterial||R.isNodeMaterial)&&re.releaseShaderCache(R))}this.renderBufferDirect=function(R,O,se,ee,ne,We){O===null&&(O=Ye);let Je=ne.isMesh&&ne.matrixWorld.determinantAffine()<0,qe=Qt(R,O,se,ee,ne);Te.setMaterial(ee,Je);let Ke=se.index,ft=1;if(ee.wireframe===!0){if(Ke=J.getWireframeAttribute(se),Ke===void 0)return;ft=2}let pt=se.drawRange,zt=se.attributes.position,Ue=pt.start*ft,ke=(pt.start+pt.count)*ft;We!==null&&(Ue=Math.max(Ue,We.start*ft),ke=Math.min(ke,(We.start+We.count)*ft)),Ke!==null?(Ue=Math.max(Ue,0),ke=Math.min(ke,Ke.count)):zt!=null&&(Ue=Math.max(Ue,0),ke=Math.min(ke,zt.count));let Dt=ke-Ue;if(Dt<0||Dt===1/0)return;Ce.setup(ne,ee,qe,se,Ke);let cn,mn=me;if(Ke!==null&&(cn=A.get(Ke),mn=Me,mn.setIndex(cn)),ne.isMesh)ee.wireframe===!0?(Te.setLineWidth(ee.wireframeLinewidth*bt()),mn.setMode(W.LINES)):mn.setMode(W.TRIANGLES);else if(ne.isLine){let Et=ee.linewidth;Et===void 0&&(Et=1),Te.setLineWidth(Et*bt()),ne.isLineSegments?mn.setMode(W.LINES):ne.isLineLoop?mn.setMode(W.LINE_LOOP):mn.setMode(W.LINE_STRIP)}else ne.isPoints?mn.setMode(W.POINTS):ne.isSprite&&mn.setMode(W.TRIANGLES);if(ne.isBatchedMesh)if(mt.get("WEBGL_multi_draw"))mn.renderMultiDraw(ne._multiDrawStarts,ne._multiDrawCounts,ne._multiDrawCount);else{let Et=ne._multiDrawStarts,ht=ne._multiDrawCounts,ii=ne._multiDrawCount,ln=Ke?A.get(Ke).bytesPerElement:1,Fs=et.get(ee).currentProgram.getUniforms();for(let Ln=0;Ln<ii;Ln++)Fs.setValue(W,"_gl_DrawID",Ln),mn.render(Et[Ln]/ln,ht[Ln])}else if(ne.isInstancedMesh)mn.renderInstances(Ue,Dt,ne.count);else if(se.isInstancedBufferGeometry){let Et=se._maxInstanceCount!==void 0?se._maxInstanceCount:1/0,ht=Math.min(se.instanceCount,Et);mn.renderInstances(Ue,Dt,ht)}else mn.render(Ue,Dt)};function Pe(R,O,se,ee){H!==null&&R.isNodeMaterial&&H.setObject(ee,R),_t===!0&&ue.setState(R,se,!1),R.transparent===!0&&R.side===Ss&&R.forceSinglePass===!1?(R.side=ai,R.needsUpdate=!0,ct(R,O,ee),R.side=ur,R.needsUpdate=!0,ct(R,O,ee),R.side=Ss):ct(R,O,ee)}this.compile=function(R,O,se=null){se===null&&(se=R),H!==null&&H.renderStart(R,O,se),b=ae.get(se),b.init(O),E.push(b),se.traverseVisible(function(ne){ne.isLight&&ne.layers.test(O.layers)&&(b.pushLight(ne),ne.castShadow&&b.pushShadow(ne))}),R!==se&&R.traverseVisible(function(ne){ne.isLight&&ne.layers.test(O.layers)&&(b.pushLight(ne),ne.castShadow&&b.pushShadow(ne))}),b.setupLights(),H!==null&&H.updateLights(b.state.lightsArray),sn=this.localClippingEnabled,_t=ue.init(this.clippingPlanes,sn),_t===!0&&ue.setGlobalState(this.clippingPlanes,O),H!==null&&Ge.render(b.state.shadowsArray,se,O);let ee=new Set;return R.traverse(function(ne){if(!(ne.isMesh||ne.isPoints||ne.isLine||ne.isSprite))return;let We=ne.material;if(We)if(Array.isArray(We))for(let Je=0;Je<We.length;Je++){let qe=We[Je];Pe(qe,se,O,ne),ee.add(qe)}else Pe(We,se,O,ne),ee.add(We)}),b=E.pop(),H!==null&&H.renderEnd(),ee},this.compileAsync=function(R,O,se=null){let ee=this.compile(R,O,se);return new Promise(ne=>{function We(){if(ee.forEach(function(Je){let Ke=et.get(Je).currentProgram;(Ke===void 0||Ke.isReady())&&ee.delete(Je)}),ee.size===0){ne(R);return}setTimeout(We,10)}mt.get("KHR_parallel_shader_compile")!==null?We():setTimeout(We,10)})};let k=null;function G(R){k&&k(R)}function te(){De.stop()}function he(){De.start()}let De=new U0;De.setAnimationLoop(G),typeof self<"u"&&De.setContext(self),this.setAnimationLoop=function(R){k=R,we.setAnimationLoop(R),R===null?De.stop():De.start()},we.addEventListener("sessionstart",te),we.addEventListener("sessionend",he),this.render=function(R,O){if(O!==void 0&&O.isCamera!==!0){Ut("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;H!==null&&H.renderStart(R,O);let se=we.enabled===!0&&we.isPresenting===!0,ee=T!==null&&(X===null||se)&&T.begin(P,X);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),we.enabled===!0&&we.isPresenting===!0&&(T===null||T.isCompositing()===!1)&&(we.cameraAutoUpdate===!0&&we.updateCamera(O),O=we.getCamera()),R.isScene===!0&&R.onBeforeRender(P,R,O,X),b=ae.get(R,E.length),b.init(O),b.state.textureUnits=je.getTextureUnits(),E.push(b),Le.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),O.isArrayCamera?He.setFromArrayCamera(O):ze.setFromProjectionMatrix(Le,Zi,O.reversedDepth),sn=this.localClippingEnabled,_t=ue.init(this.clippingPlanes,sn),M=Ve.get(R,m.length),M.init(),m.push(M),this.info.render.frame++,we.enabled===!0&&we.isPresenting===!0){let Je=P.xr.getDepthSensingMesh();Je!==null&&Oe(Je,O,-1/0,P.sortObjects)}Oe(R,O,0,P.sortObjects),M.finish(),H!==null&&H.updateLights(b.state.lightsArray),P.sortObjects===!0&&M.sort(p,ge),vt=we.enabled===!1||we.isPresenting===!1||we.hasDepthSensing()===!1,vt&&it.addToRenderList(M,R),this.info.autoReset===!0&&this.info.reset(),_t===!0&&ue.beginShadows();let ne=b.state.shadowsArray;if(Ge.render(ne,R,O),_t===!0&&ue.endShadows(),(ee&&T.hasRenderPass())===!1){let Je=M.opaque,qe=M.transmissive;if(b.setupLights(),O.isArrayCamera){let Ke=O.cameras;if(qe.length>0)for(let ft=0,pt=Ke.length;ft<pt;ft++){let zt=Ke[ft];rt(Je,qe,R,zt)}vt&&it.render(R);for(let ft=0,pt=Ke.length;ft<pt;ft++){let zt=Ke[ft];at(M,R,zt,zt.viewport)}}else qe.length>0&&rt(Je,qe,R,O),vt&&it.render(R),at(M,R,O)}X!==null&&F===0&&(je.updateMultisampleRenderTarget(X),je.updateRenderTargetMipmap(X)),ee&&T.end(P),R.isScene===!0&&R.onAfterRender(P,R,O),Ce.resetDefaultState(),V=-1,z=null,E.pop(),E.length>0?(b=E[E.length-1],je.setTextureUnits(b.state.textureUnits),_t===!0&&ue.setGlobalState(P.clippingPlanes,b.state.camera)):b=null,m.pop(),m.length>0?M=m[m.length-1]:M=null,H!==null&&H.renderEnd()};function Oe(R,O,se,ee){if(R.visible===!1)return;if(R.layers.test(O.layers)){if(R.isGroup)se=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(O);else if(R.isLight)b.pushLight(R),R.castShadow&&b.pushShadow(R);else if(R.isSprite){let Je=O.isArrayCamera?He:ze;if(!R.frustumCulled||R.intersectsFrustum(Je)){ee&&tt.setFromMatrixPosition(R.matrixWorld).applyMatrix4(Le);let qe=q.update(R),Ke=R.material;Ke.visible&&M.push(R,qe,Ke,se,tt.z,null,O)}}else if(R.isMesh||R.isLine||R.isPoints){let Je=O.isArrayCamera?He:ze;if(!R.frustumCulled||R.intersectsFrustum(Je)){let qe=q.update(R),Ke=R.material;if(ee&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),tt.copy(R.boundingSphere.center)):(qe.boundingSphere===null&&qe.computeBoundingSphere(),tt.copy(qe.boundingSphere.center)),tt.applyMatrix4(R.matrixWorld).applyMatrix4(Le)),Array.isArray(Ke)){let ft=qe.groups;for(let pt=0,zt=ft.length;pt<zt;pt++){let Ue=ft[pt],ke=Ke[Ue.materialIndex];ke&&ke.visible&&M.push(R,qe,ke,se,tt.z,Ue,O)}}else Ke.visible&&M.push(R,qe,Ke,se,tt.z,null,O)}}}let We=R.children;for(let Je=0,qe=We.length;Je<qe;Je++)Oe(We[Je],O,se,ee)}function at(R,O,se,ee){let{opaque:ne,transmissive:We,transparent:Je}=R;b.setupLightsView(se),_t===!0&&ue.setGlobalState(P.clippingPlanes,se),ee&&Te.viewport(oe.copy(ee)),ne.length>0&&fe(ne,O,se),We.length>0&&fe(We,O,se),Je.length>0&&fe(Je,O,se),Te.buffers.depth.setTest(!0),Te.buffers.depth.setMask(!0),Te.buffers.color.setMask(!0),Te.setPolygonOffset(!1)}function rt(R,O,se,ee){if((se.isScene===!0?se.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[ee.id]===void 0){let Ue=mt.has("EXT_color_buffer_half_float")||mt.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[ee.id]=new vi(1,1,{generateMipmaps:!0,type:Ue?os:zi,minFilter:ws,samples:Math.max(4,Nt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:en.workingColorSpace})}let We=b.state.transmissionRenderTarget[ee.id],Je=ee.viewport||oe;We.setSize(Je.z*P.transmissionResolutionScale,Je.w*P.transmissionResolutionScale);let qe=P.getRenderTarget(),Ke=P.getActiveCubeFace(),ft=P.getActiveMipmapLevel();P.setRenderTarget(We),P.getClearColor(Q),_e=P.getClearAlpha(),_e<1&&P.setClearColor(16777215,.5),P.clear(),vt&&it.render(se);let pt=P.toneMapping;P.toneMapping=bs;let zt=ee.viewport;if(ee.viewport!==void 0&&(ee.viewport=void 0),b.setupLightsView(ee),_t===!0&&ue.setGlobalState(P.clippingPlanes,ee),fe(R,se,ee),je.updateMultisampleRenderTarget(We),je.updateRenderTargetMipmap(We),mt.has("WEBGL_multisampled_render_to_texture")===!1){let Ue=!1;for(let ke=0,Dt=O.length;ke<Dt;ke++){let cn=O[ke],{object:mn,geometry:Et,material:ht,group:ii}=cn;if(ht.side===Ss&&mn.layers.test(ee.layers)){let ln=ht.side;ht.side=ai,ht.needsUpdate=!0,Se(mn,se,ee,Et,ht,ii),ht.side=ln,ht.needsUpdate=!0,Ue=!0}}Ue===!0&&(je.updateMultisampleRenderTarget(We),je.updateRenderTargetMipmap(We))}P.setRenderTarget(qe,Ke,ft),P.setClearColor(Q,_e),zt!==void 0&&(ee.viewport=zt),P.toneMapping=pt}function fe(R,O,se){let ee=O.isScene===!0?O.overrideMaterial:null;for(let ne=0,We=R.length;ne<We;ne++){let Je=R[ne],{object:qe,geometry:Ke,group:ft}=Je,pt=Je.material;pt.allowOverride===!0&&ee!==null&&(pt=ee),qe.layers.test(se.layers)&&Se(qe,O,se,Ke,pt,ft)}}function Se(R,O,se,ee,ne,We){H!==null&&ne.isNodeMaterial&&H.setObject(R,ne),R.onBeforeRender(P,O,se,ee,ne,We),R.modelViewMatrix.multiplyMatrices(se.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),ne.onBeforeRender(P,O,se,ee,R,We),ne.transparent===!0&&ne.side===Ss&&ne.forceSinglePass===!1?(ne.side=ai,ne.needsUpdate=!0,P.renderBufferDirect(se,O,ee,ne,R,We),ne.side=ur,ne.needsUpdate=!0,P.renderBufferDirect(se,O,ee,ne,R,We),ne.side=Ss):P.renderBufferDirect(se,O,ee,ne,R,We),R.onAfterRender(P,O,se,ee,ne,We)}function yt(R){let O=0;for(let se of R)se.texture!==null&&O++;return O}function ct(R,O,se){O.isScene!==!0&&(O=Ye);let ee=et.get(R),ne=b.state.lights,We=b.state.shadowsArray,Je=ne.state.version,qe=re.getParameters(R,ne.state,We,O,se,b.state.lightProbeGridArray),Ke=re.getProgramCacheKey(qe),ft=ee.programs;ee.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?O.environment:null,ee.fog=O.fog;let pt=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;ee.envMap=L.get(R.envMap||ee.environment,pt),ee.envMapRotation=ee.environment!==null&&R.envMap===null?O.environmentRotation:R.envMapRotation,ft===void 0&&(R.addEventListener("dispose",$),ft=new Map,ee.programs=ft,ee.programVariants=new Map);let zt=ft.get(Ke);if(zt!==void 0){if(ee.currentProgram===zt&&ee.lightsStateVersion===Je)return jt(R,qe),zt}else qe.uniforms=re.getUniforms(R),H!==null&&R.isNodeMaterial&&H.build(R,se,qe),R.onBeforeCompile(qe,P),zt=re.acquireProgram(qe,Ke),ft.set(Ke,zt),ee.uniforms=qe.uniforms;let Ue=ee.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Ue.clippingPlanes=ue.uniform),jt(R,qe),ee.needsLights=Kt(R),ee.lightsStateVersion=Je,ee.needsLights&&(Ue.ambientLightColor.value=ne.state.ambient,Ue.sunLights.value=ne.state.sun,Ue.sunLightShadows.value=ne.state.sunShadow,Ue.directionalLights.value=ne.state.directional,Ue.directionalLightShadows.value=ne.state.directionalShadow,Ue.spotLights.value=ne.state.spot,Ue.spotLightShadows.value=ne.state.spotShadow,Ue.rectAreaLights.value=ne.state.rectArea,Ue.ltc_1.value=ne.state.rectAreaLTC1,Ue.ltc_2.value=ne.state.rectAreaLTC2,Ue.pointLights.value=ne.state.point,Ue.pointLightShadows.value=ne.state.pointShadow,Ue.hemisphereLights.value=ne.state.hemi,Ue.sunShadowMatrix.value=ne.state.sunShadowMatrix,Ue.sunShadowCascade.value=ne.state.sunShadowCascade,Ue.directionalShadowMatrix.value=ne.state.directionalShadowMatrix,Ue.spotLightMatrix.value=ne.state.spotLightMatrix,Ue.spotLightMap.value=ne.state.spotLightMap,Ue.pointShadowMatrix.value=ne.state.pointShadowMatrix),ee.numLightProbeGrids=yt(b.state.lightProbeGridArray),ee.currentProgram=zt,ee.uniformsList=null,zt}function xt(R,O,se,ee,ne){let We=et.get(R),Je=We.currentProgram.id+","+ee+","+ne,qe=We.programVariants.get(Je);return qe===void 0?(qe=ct(R,O,se),We.programVariants.set(Je,qe)):(We.currentProgram=qe,We.uniformsList=null,We.outputColorSpace=ee,We.toneMapping=ne),qe}function It(R){if(R.uniformsList===null){let O=R.currentProgram.getUniforms();R.uniformsList=Jo.seqWithValue(O.seq,R.uniforms)}return R.uniformsList}function jt(R,O){let se=et.get(R);se.outputColorSpace=O.outputColorSpace,se.batching=O.batching,se.batchingColor=O.batchingColor,se.instancing=O.instancing,se.instancingColor=O.instancingColor,se.instancingMorph=O.instancingMorph,se.skinning=O.skinning,se.morphTargets=O.morphTargets,se.morphNormals=O.morphNormals,se.morphColors=O.morphColors,se.morphTargetsCount=O.morphTargetsCount,se.numClippingPlanes=O.numClippingPlanes,se.numIntersection=O.numClipIntersection,se.vertexAlphas=O.vertexAlphas,se.vertexTangents=O.vertexTangents,se.toneMapping=O.toneMapping}function Qt(R,O,se,ee,ne){O.isScene!==!0&&(O=Ye),je.resetTextureUnits();let We=O.fog,Je=ee.isMeshStandardMaterial||ee.isMeshLambertMaterial||ee.isMeshPhongMaterial?O.environment:null,qe=X===null?P.outputColorSpace:X.isXRRenderTarget===!0?X.texture.colorSpace:en.workingColorSpace,Ke=ee.isMeshStandardMaterial||ee.isMeshLambertMaterial&&!ee.envMap||ee.isMeshPhongMaterial&&!ee.envMap,ft=L.get(ee.envMap||Je,Ke),pt=ee.vertexColors===!0&&!!se.attributes.color&&se.attributes.color.itemSize===4,zt=!!se.attributes.tangent&&(!!ee.normalMap||ee.anisotropy>0),Ue=!!se.morphAttributes.position,ke=!!se.morphAttributes.normal,Dt=!!se.morphAttributes.color,cn=bs;ee.toneMapped&&(X===null||X.isXRRenderTarget===!0)&&(cn=P.toneMapping);let mn=se.morphAttributes.position||se.morphAttributes.normal||se.morphAttributes.color,Et=mn!==void 0?mn.length:0,ht=et.get(ee),ii=b.state.lights;if(_t===!0&&(sn===!0||R!==z)){let Mn=R===z&&ee.id===V;ue.setState(ee,R,Mn)}let ln=!1,Fs=!1;ee.version===ht.__version?ht.needsLights&&ht.lightsStateVersion!==ii.state.version||ne.isBatchedMesh&&ht.batching===!1||!ne.isBatchedMesh&&ht.batching===!0||ne.isBatchedMesh&&ht.batchingColor===!0&&ne._colorsTexture===null||ne.isBatchedMesh&&ht.batchingColor===!1&&ne._colorsTexture!==null||ne.isInstancedMesh&&ht.instancing===!1||!ne.isInstancedMesh&&ht.instancing===!0||ne.isSkinnedMesh&&ht.skinning===!1||!ne.isSkinnedMesh&&ht.skinning===!0||ne.isInstancedMesh&&ht.instancingColor===!0&&ne.instanceColor===null||ne.isInstancedMesh&&ht.instancingColor===!1&&ne.instanceColor!==null||ne.isInstancedMesh&&ht.instancingMorph===!0&&ne.morphTexture===null||ne.isInstancedMesh&&ht.instancingMorph===!1&&ne.morphTexture!==null||ht.envMap!==ft||ee.fog===!0&&ht.fog!==We||ht.numClippingPlanes!==void 0&&(ht.numClippingPlanes!==ue.numPlanes||ht.numIntersection!==ue.numIntersection)||ht.vertexAlphas!==pt||ht.vertexTangents!==zt||ht.morphTargets!==Ue||ht.morphNormals!==ke||ht.morphColors!==Dt||ht.morphTargetsCount!==Et||ht.numLightProbeGrids!==yt(b.state.lightProbeGridArray)?ln=!0:(ht.outputColorSpace!==qe||ht.toneMapping!==cn)&&(Fs=!0):(ln=!0,ht.__version=ee.version);let Ln=ht.currentProgram;(ln===!0||Fs===!0)&&(Ln=Fs===!0?xt(ee,O,ne,qe,cn):ct(ee,O,ne),H&&ee.isNodeMaterial&&H.onUpdateProgram(ee,Ln,ht));let xo=!1,si=!1,An=!1,rn=Ln.getUniforms(),Rn=ht.uniforms;if(Te.useProgram(Ln.program)&&(xo=!0,si=!0,An=!0),ee.id!==V&&(V=ee.id,si=!0),xo||z!==R){Te.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),rn.setValue(W,"projectionMatrix",R.projectionMatrix),rn.setValue(W,"viewMatrix",R.matrixWorldInverse);let $t=rn.map.cameraPosition;$t!==void 0&&$t.setValue(W,ve.setFromMatrixPosition(R.matrixWorld)),Nt.logarithmicDepthBuffer&&rn.setValue(W,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(ee.isMeshPhongMaterial||ee.isMeshToonMaterial||ee.isMeshLambertMaterial||ee.isMeshBasicMaterial||ee.isMeshStandardMaterial||ee.isShaderMaterial)&&rn.setValue(W,"isOrthographic",R.isOrthographicCamera===!0),z!==R&&(z=R,si=!0,An=!0)}if(ht.needsLights&&(ii.state.sunShadowMap.length>0&&rn.setValue(W,"sunShadowMap",ii.state.sunShadowMap,je),ii.state.directionalShadowMap.length>0&&rn.setValue(W,"directionalShadowMap",ii.state.directionalShadowMap,je),ii.state.spotShadowMap.length>0&&rn.setValue(W,"spotShadowMap",ii.state.spotShadowMap,je),ii.state.pointShadowMap.length>0&&rn.setValue(W,"pointShadowMap",ii.state.pointShadowMap,je)),ne.isSkinnedMesh){rn.setOptional(W,ne,"bindMatrix"),rn.setOptional(W,ne,"bindMatrixInverse");let Mn=ne.skeleton;Mn&&(Mn.boneTexture===null&&Mn.computeBoneTexture(),rn.setValue(W,"boneTexture",Mn.boneTexture,je))}ne.isBatchedMesh&&(rn.setOptional(W,ne,"batchingTexture"),rn.setValue(W,"batchingTexture",ne._matricesTexture,je),rn.setOptional(W,ne,"batchingIdTexture"),rn.setValue(W,"batchingIdTexture",ne._indirectTexture,je),rn.setOptional(W,ne,"batchingColorTexture"),ne._colorsTexture!==null&&rn.setValue(W,"batchingColorTexture",ne._colorsTexture,je));let wi=se.morphAttributes;if((wi.position!==void 0||wi.normal!==void 0||wi.color!==void 0)&&B.update(ne,se,Ln),(si||ht.receiveShadow!==ne.receiveShadow)&&(ht.receiveShadow=ne.receiveShadow,rn.setValue(W,"receiveShadow",ne.receiveShadow)),(ee.isMeshStandardMaterial||ee.isMeshLambertMaterial||ee.isMeshPhongMaterial)&&ee.envMap===null&&O.environment!==null&&(Rn.envMapIntensity.value=O.environmentIntensity),Rn.dfgLUT!==void 0&&(Rn.dfgLUT.value=q1()),si){if(rn.setValue(W,"toneMappingExposure",P.toneMappingExposure),ht.needsLights&&Xt(Rn,An),We&&ee.fog===!0&&Ie.refreshFogUniforms(Rn,We),Ie.refreshMaterialUniforms(Rn,ee,K,Ne,b.state.transmissionRenderTarget[R.id]),ht.needsLights&&ht.numLightProbeGrids>0){let Mn=S,$t=0;for(let ei of b.state.lightProbeGridArray)ei.texture!==null&&(Mn.textures[$t]=ei.texture,Mn.min[$t]=ei.boundingBox.min,Mn.max[$t]=ei.boundingBox.max,Mn.resolution[$t]=ei.resolution,Mn.intensity[$t]=ei.intensity,$t++);for(let ei in Mn)Mn[ei].length=$t;Rn.probesSH.value=Mn.textures,Rn.probesMin.value=Mn.min,Rn.probesMax.value=Mn.max,Rn.probesResolution.value=Mn.resolution,Rn.probesIntensity.value=Mn.intensity}Jo.upload(W,It(ht),Rn,je)}if(ee.isShaderMaterial&&ee.uniformsNeedUpdate===!0&&(Jo.upload(W,It(ht),Rn,je),ee.uniformsNeedUpdate=!1),ee.isSpriteMaterial&&rn.setValue(W,"center",ne.center),rn.setValue(W,"modelViewMatrix",ne.modelViewMatrix),rn.setValue(W,"normalMatrix",ne.normalMatrix),rn.setValue(W,"modelMatrix",ne.matrixWorld),ee.uniformsGroups!==void 0){let Mn=ee.uniformsGroups;for(let $t=0,ei=Mn.length;$t<ei;$t++){let hs=Mn[$t];Xe.update(hs,Ln),Xe.bind(hs,Ln)}}return Ln}function Xt(R,O){R.ambientLightColor.needsUpdate=O,R.sunLights.needsUpdate=O,R.sunLightShadows.needsUpdate=O,R.directionalLights.needsUpdate=O,R.directionalLightShadows.needsUpdate=O,R.pointLights.needsUpdate=O,R.pointLightShadows.needsUpdate=O,R.spotLights.needsUpdate=O,R.spotLightShadows.needsUpdate=O,R.rectAreaLights.needsUpdate=O,R.hemisphereLights.needsUpdate=O}function Kt(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return Y},this.getActiveMipmapLevel=function(){return F},this.getRenderTarget=function(){return X},this.setRenderTargetTextures=function(R,O,se){let ee=et.get(R);ee.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,ee.__autoAllocateDepthBuffer===!1&&(ee.__useRenderToTexture=!1),et.get(R.texture).__webglTexture=O,et.get(R.depthTexture).__webglTexture=ee.__autoAllocateDepthBuffer?void 0:se,ee.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,O){let se=et.get(R);se.__webglFramebuffer=O,se.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(R,O=0,se=0){X=R,Y=O,F=se;let ee=null,ne=!1,We=!1;if(R){let qe=et.get(R);if(qe.__useDefaultFramebuffer!==void 0){Te.bindFramebuffer(W.FRAMEBUFFER,qe.__webglFramebuffer),oe.copy(R.viewport),ce.copy(R.scissor),be=R.scissorTest,Te.viewport(oe),Te.scissor(ce),Te.setScissorTest(be),V=-1;return}else if(qe.__webglFramebuffer===void 0)je.setupRenderTarget(R);else if(qe.__hasExternalTextures)je.rebindTextures(R,et.get(R.texture).__webglTexture,et.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let pt=R.depthTexture;if(qe.__boundDepthTexture!==pt){if(pt!==null&&et.has(pt)&&(R.width!==pt.image.width||R.height!==pt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");je.setupDepthRenderbuffer(R)}}let Ke=R.texture;(Ke.isData3DTexture||Ke.isDataArrayTexture||Ke.isCompressedArrayTexture)&&(We=!0);let ft=et.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(ft[O])?ee=ft[O][se]:ee=ft[O],ne=!0):R.samples>0&&je.useMultisampledRTT(R)===!1?ee=et.get(R).__webglMultisampledFramebuffer:Array.isArray(ft)?ee=ft[se]:ee=ft,oe.copy(R.viewport),ce.copy(R.scissor),be=R.scissorTest}else oe.copy(de).multiplyScalar(K).round(),ce.copy(Re).multiplyScalar(K).round(),be=Ze;if(se!==0&&(ee=D),Te.bindFramebuffer(W.FRAMEBUFFER,ee)&&Te.drawBuffers(R,ee),Te.viewport(oe),Te.scissor(ce),Te.setScissorTest(be),ne){let qe=et.get(R.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_CUBE_MAP_POSITIVE_X+O,qe.__webglTexture,se)}else if(We){let qe=O;for(let Ke=0;Ke<R.textures.length;Ke++){let ft=et.get(R.textures[Ke]);W.framebufferTextureLayer(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0+Ke,ft.__webglTexture,se,qe)}}else if(R!==null&&se!==0){let qe=et.get(R.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,qe.__webglTexture,se)}V=-1};function Wt(R){let O=et.get(R);return(O.__readFormat!==R.format||O.__readType!==R.type)&&(O.__readFormat=R.format,O.__readType=R.type,O.__formatReadable=Nt.textureFormatReadable(R.format),O.__typeReadable=Nt.textureTypeReadable(R.type)),O}this.readRenderTargetPixels=function(R,O,se,ee,ne,We,Je,qe=0){if(!(R&&R.isWebGLRenderTarget)){Ut("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ke=et.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Je!==void 0&&(Ke=Ke[Je]),Array.isArray(Ke)&&(Ke=Ke[0]),Ke){let ft=Te.getBoundFramebuffer(W.READ_FRAMEBUFFER);Te.bindFramebuffer(W.READ_FRAMEBUFFER,Ke);try{let pt=R.textures[qe],zt=pt.format,Ue=pt.type;R.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+qe);let ke=Wt(pt);if(ke.__formatReadable===!1){Ut("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ke.__typeReadable===!1){Ut("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=R.width-ee&&se>=0&&se<=R.height-ne&&W.readPixels(O,se,ee,ne,Ae.convert(zt),Ae.convert(Ue),We)}finally{Te.bindFramebuffer(W.READ_FRAMEBUFFER,ft)}}},this.readRenderTargetPixelsAsync=async function(R,O,se,ee,ne,We,Je,qe=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ke=et.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Je!==void 0&&(Ke=Ke[Je]),Array.isArray(Ke)&&(Ke=Ke[0]),Ke)if(O>=0&&O<=R.width-ee&&se>=0&&se<=R.height-ne){let ft=Te.getBoundFramebuffer(W.READ_FRAMEBUFFER);Te.bindFramebuffer(W.READ_FRAMEBUFFER,Ke);let pt=R.textures[qe],zt=pt.format,Ue=pt.type;R.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+qe);let ke=Wt(pt);if(ke.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ke.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Dt=W.createBuffer();W.bindBuffer(W.PIXEL_PACK_BUFFER,Dt),W.bufferData(W.PIXEL_PACK_BUFFER,We.byteLength,W.STREAM_READ),W.readPixels(O,se,ee,ne,Ae.convert(zt),Ae.convert(Ue),0),W.bindBuffer(W.PIXEL_PACK_BUFFER,null),Te.bindFramebuffer(W.READ_FRAMEBUFFER,ft);let cn=W.fenceSync(W.SYNC_GPU_COMMANDS_COMPLETE,0);return W.flush(),await l0(W,cn,4),W.bindBuffer(W.PIXEL_PACK_BUFFER,Dt),W.getBufferSubData(W.PIXEL_PACK_BUFFER,0,We),W.bindBuffer(W.PIXEL_PACK_BUFFER,null),W.deleteBuffer(Dt),W.deleteSync(cn),We}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,O=null,se=0){let ee=Math.pow(2,-se),ne=Math.floor(R.image.width*ee),We=Math.floor(R.image.height*ee),Je=O!==null?O.x:0,qe=O!==null?O.y:0;je.setTexture2D(R,0),Te.activeTexture(W.TEXTURE0),W.copyTexSubImage2D(W.TEXTURE_2D,se,0,0,Je,qe,ne,We),Te.unbindTexture()},this.copyTextureToTexture=function(R,O,se=null,ee=null,ne=0,We=0){let Je,qe,Ke,ft,pt,zt,Ue,ke,Dt,cn=R.isCompressedTexture?R.mipmaps[We]:R.image;if(se!==null)Je=se.max.x-se.min.x,qe=se.max.y-se.min.y,Ke=se.isBox3?se.max.z-se.min.z:1,ft=se.min.x,pt=se.min.y,zt=se.isBox3?se.min.z:0;else{let rn=Math.pow(2,-ne);Je=Math.floor(R.width*rn),qe=Math.floor(R.height*rn),R.isDataArrayTexture?Ke=cn.depth:R.isData3DTexture?Ke=Math.floor(cn.depth*rn):Ke=1,ft=0,pt=0,zt=0}ee!==null?(Ue=ee.x,ke=ee.y,Dt=ee.z):(Ue=0,ke=0,Dt=0);let mn=Ae.convert(O.format),Et=Ae.convert(O.type),ht;O.isData3DTexture?(je.setTexture3D(O,0),ht=W.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(je.setTexture2DArray(O,0),ht=W.TEXTURE_2D_ARRAY):(je.setTexture2D(O,0),ht=W.TEXTURE_2D),Te.activeTexture(W.TEXTURE0),Te.pixelStorei(W.UNPACK_FLIP_Y_WEBGL,O.flipY),Te.pixelStorei(W.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),Te.pixelStorei(W.UNPACK_ALIGNMENT,O.unpackAlignment);let ii=Te.getParameter(W.UNPACK_ROW_LENGTH),ln=Te.getParameter(W.UNPACK_IMAGE_HEIGHT),Fs=Te.getParameter(W.UNPACK_SKIP_PIXELS),Ln=Te.getParameter(W.UNPACK_SKIP_ROWS),xo=Te.getParameter(W.UNPACK_SKIP_IMAGES);Te.pixelStorei(W.UNPACK_ROW_LENGTH,cn.width),Te.pixelStorei(W.UNPACK_IMAGE_HEIGHT,cn.height),Te.pixelStorei(W.UNPACK_SKIP_PIXELS,ft),Te.pixelStorei(W.UNPACK_SKIP_ROWS,pt),Te.pixelStorei(W.UNPACK_SKIP_IMAGES,zt);let si=R.isDataArrayTexture||R.isData3DTexture,An=O.isDataArrayTexture||O.isData3DTexture;if(R.isDepthTexture){let rn=et.get(R),Rn=et.get(O),wi=et.get(rn.__renderTarget),Mn=et.get(Rn.__renderTarget);Te.bindFramebuffer(W.READ_FRAMEBUFFER,wi.__webglFramebuffer),Te.bindFramebuffer(W.DRAW_FRAMEBUFFER,Mn.__webglFramebuffer);for(let $t=0;$t<Ke;$t++)si&&(W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,et.get(R).__webglTexture,ne,zt+$t),W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,et.get(O).__webglTexture,We,Dt+$t)),W.blitFramebuffer(ft,pt,ft+Je,pt+qe,Ue,ke,Ue+Je,ke+qe,W.DEPTH_BUFFER_BIT,W.NEAREST);Te.bindFramebuffer(W.READ_FRAMEBUFFER,null),Te.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else if(ne!==0||R.isRenderTargetTexture||et.has(R)){let rn=et.get(R),Rn=et.get(O);Te.bindFramebuffer(W.READ_FRAMEBUFFER,I),Te.bindFramebuffer(W.DRAW_FRAMEBUFFER,N);for(let wi=0;wi<Ke;wi++)si?W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,rn.__webglTexture,ne,zt+wi):W.framebufferTexture2D(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,rn.__webglTexture,ne),An?W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Rn.__webglTexture,We,Dt+wi):W.framebufferTexture2D(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,Rn.__webglTexture,We),ne!==0?W.blitFramebuffer(ft,pt,ft+Je,pt+qe,Ue,ke,Ue+Je,ke+qe,W.COLOR_BUFFER_BIT,W.NEAREST):An?W.copyTexSubImage3D(ht,We,Ue,ke,Dt+wi,ft,pt,Je,qe):W.copyTexSubImage2D(ht,We,Ue,ke,ft,pt,Je,qe);Te.bindFramebuffer(W.READ_FRAMEBUFFER,null),Te.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else An?R.isDataTexture||R.isData3DTexture?W.texSubImage3D(ht,We,Ue,ke,Dt,Je,qe,Ke,mn,Et,cn.data):O.isCompressedArrayTexture?W.compressedTexSubImage3D(ht,We,Ue,ke,Dt,cn.width,cn.height,Ke,mn,cn.data):W.texSubImage3D(ht,We,Ue,ke,Dt,Je,qe,Ke,mn,Et,cn):R.isDataTexture?W.texSubImage2D(W.TEXTURE_2D,We,Ue,ke,Je,qe,mn,Et,cn.data):R.isCompressedTexture?W.compressedTexSubImage2D(W.TEXTURE_2D,We,Ue,ke,cn.width,cn.height,mn,cn.data):W.texSubImage2D(W.TEXTURE_2D,We,Ue,ke,Je,qe,mn,Et,cn);Te.pixelStorei(W.UNPACK_ROW_LENGTH,ii),Te.pixelStorei(W.UNPACK_IMAGE_HEIGHT,ln),Te.pixelStorei(W.UNPACK_SKIP_PIXELS,Fs),Te.pixelStorei(W.UNPACK_SKIP_ROWS,Ln),Te.pixelStorei(W.UNPACK_SKIP_IMAGES,xo),We===0&&O.generateMipmaps===!0&&O.mipmapsAutoUpdate===!0&&W.generateMipmap(ht),Te.unbindTexture()},this.initRenderTarget=function(R){et.get(R).__webglFramebuffer===void 0&&je.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?je.setTextureCube(R,0):R.isData3DTexture?je.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?je.setTexture2DArray(R,0):je.setTexture2D(R,0),Te.unbindTexture()},this.resetState=function(){Y=0,F=0,X=null,Te.reset(),Ce.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Zi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=en._getDrawingBufferColorSpace(e),t.unpackColorSpace=en._getUnpackColorSpace()}};var In=[.6101936608636911,.7086119932610606,.3543059966305303],q0=[[-.93,.52,-1.78],[.93,.52,-1.78],[-.93,.52,1.28],[.93,.52,1.28]],Uu=[-.42,1.06,1.3],qs={ute:5.2,gum1:11,gum2:11,gum3:8,spinifex:1.7,rock1:1.9,rock2:1.9,mound:3.4,dune:14},tl={dinoRight:12,dinoLeft:12,stall:6,chest:4,ride:5.2},Fu={daisy:12.5,bloom:10.5,tulip:10,wattle:12,brush:12,toadstool:6,tuft:5,clover:3.2,ladybird:2,can:9,snapPot:8.5},nl={fig:14,fanpalm:12,treefern:8.5,bigleaf:5,fern:2.6,hibiscus:4,scute:2.8,walker:9,crocFace:24,thicket:8,banana:6.5};var Y0=[2.073639537722758,-2.073639537722758],$0={dino:[0,.44,.2],pack:[0,.74,.2],cape:[0,.96,.17],roo:[0,.42,.18],cat:[0,.42,.2],shark:[0,.52,.18]},Rs={teal:"#189a93",alloy:"#c3c3d2",dark:"#2f2a48",tyre:"#37303a",hub:"#e9e4ec",red:"#ea2a20",cream:"#f6ecdd",seat:"#8a5a3c",shirt:"#dd2f26",navy:"#2c2f5c",skin:"#f3b48e",cheek:"#ee8a76",hair:"#5d3520",hat:"#a96a35",band:"#4a2c1c",yellow:"#f4bd1e",gold:"#f7bb1c",goldDeep:"#d98f0c",black:"#1d1820",bark:"#f0dcc0",barkPink:"#d9a583",leaf:"#7f9f4c",leafCool:"#8aa86a",dino:"#6fae45",dinoDark:"#4b8f3a",dinoBelly:"#a9cf6d",shark:"#74808f",wood:"#9a5a2c",woodDark:"#7c4522",pink:"#f27fb2",purple:"#9b6bd3",blue:"#4b9be0",tongue:"#ec7f8c",spin:"#cdb552",spinTip:"#e6d58a",rock:"#efb888",rockRed:"#cf6a43",mound:"#c9592f",hill:"#e0704a",hillFar:"#df7f58",hillPale:"#ec8d5e",sand:"#ff9d5c",sandDeep:"#f58c4e",cloud:"#fbe0cc",orange:"#f58a1f",cape:"#ff9a1c",tray:"#c3c3d1",suitWhite:"#eceef3",steel:"#b4bece",steelDark:"#8490a6",hero:"#7b4fc6",heroTrim:"#ffb21e",roo:"#b87a45",rooLight:"#eccb9c",cowHat:"#d8a05a",felt:"#c39d72",plait:"#5a3a26",vest:"#7a4526",denim:"#4a78b8",fire:"#e2a52a",fireBand:"#f1f4d8",helmet:"#df3324",robe:"#5546b4",cat:"#f486b8",catTrim:"#a472dc",sharkSkin:"#75869a",sharkBelly:"#eaf0f5",spike:"#f7c52c",pirate:"#342c44",stripe:"#d8342c",boot:"#5b3a24",cuff:"#8a5a34",skirt:"#f58cc0",shoe:"#8e63cf",tie:"#ff6fae",sock:"#fbf3e4",leather:"#6b4128",kerchief:"#d93a2c",panel:"#8d98ab",button:"#3d8fe0",wicker:"#d9a04e",wickerDark:"#a96a2e",blanket:"#189a94",rope:"#6b4129",tan:"#c98647",tanLight:"#f0cfa0",nose:"#2a2026",bandana:"#dd3226",duck:"#ffcb1f",beak:"#f5821e",surf:"#fbeedb",surfPink:"#f27fb3",surfBlue:"#4b9be1",teddy:"#a8713f",teddyLight:"#dfb27c",horn:"#f3e3c4",hornTip:"#5b4436",tabby:"#ee9238",tabbyDark:"#b85f1c",rocket:"#e23a2d",flameOut:"#ff8a1c",flameIn:"#ffd23c",frame:"#f27fb4",lens:"#241c2c",gift:"#8f5fd6",ribbon:"#ffc928",jar:"#a9d8e6",jarRim:"#6fb4cc",bread:"#f6dfb2",crust:"#c9843f",snag:"#a4502b",sauce:"#d92b20",fish:"#ff8f3a",fishFin:"#f4682a",stem:"#74ab3c",stemDark:"#4f8c34",leafy:"#86bf48",petalWhite:"#fbf3e8",petal:"#f37fb4",tulip:"#ea4a5e",wattle:"#ffcd2a",wattleLeaf:"#86a86c",brush:"#df2a3b",brushTip:"#ffb84a",toad:"#e2382d",stalk:"#f3e4cc",blade:"#6fb23f",bladeTip:"#b7dc66",tin:"#c9523a",tinRim:"#9ad4e8",terra:"#c9683c",terraRim:"#dc8150",soil:"#5b3b2b",snap:"#64b53d",snapDark:"#3f8e37",snapPink:"#f0638e",bee:"#ffc41f",beeDark:"#3b2a31",wing:"#e2f1f6",grub:"#9ad14d",grubFoot:"#f5a42d",jungle:"#46a04a",jungleVein:"#8fcf62",picket:"#f8efe1",flutter:"#f58cc2",croc:"#6fa552",crocDark:"#3f7d49",crocPale:"#b9d27e",bark2:"#94604f",bark2Pale:"#bd8465",canopy:"#2f9d62",canopyLight:"#6cc258",palm:"#3fb163",palmDark:"#1f8157",frond:"#7ccb52",frondDark:"#2f9455",vine:"#4c9b45",hib:"#ff7fbe",hibDeep:"#d8488f",moon:"#fbe7ae",moonDent:"#c9a570",moonPink:"#ff9db6",ink:"#3b2a4a",star:"#ffe27a",eyeGold:"#ffc936",iris:"#58c27a",wool:"#fbf4e6",woolDark:"#4a3a44",gust:"#e4eefb",zed:"#f2ecff",fleece:"#fbf3e2",fleeceShade:"#e9dcc4",face:"#4b3b47",faceLight:"#6a5563",hoof:"#33283a",white2:"#f7f5f0",steel2:"#cfd8e2",tinPale:"#dc6f50",timber:"#b98250",timberDark:"#8c5a35",rail:"#cfa878",railDark:"#a67c50",straw:"#eac25a",strawDark:"#cf9e3c",pine:"#2f7d4d",pinePale:"#4fa35f",down:"#7dbb45",downPale:"#a5d160",downGold:"#dccb5a",downDark:"#5da041",creamWall:"#f4e6c8",hero2:"#4b79b8",tray2:"#f2efe6"};var Yr=i=>{let e=[1,3,5].map(t=>parseInt(i.slice(t,t+2),16)/255);return new ie(e[0]*e[0],e[1]*e[1],e[2]*e[2])};var il=new ie(Math.sin(1.08),.1,-Math.cos(1.08)).normalize(),Y1="#f2b067",_n=(...i)=>new ie(...i),Gi=[{sky:[_n(.957,.694,.396),_n(.892,.7,.462),_n(.725,.69,.625),_n(.44,.655,.735),_n(.285,.615,.755),_n(1,.885,.63)],light:{uSunC:_n(1.12,.9,.66),uSkyC:_n(.4,.42,.56),uGndC:_n(.46,.24,.16),uRimC:_n(1,.55,.22),uFogC:Yr(Y1)},dust:[.8,.29,.12]},{sky:[_n(.985,.8,.765),_n(.955,.795,.8),_n(.825,.79,.86),_n(.555,.745,.9),_n(.36,.665,.88),_n(1,.945,.84)],light:{uSunC:_n(1.1,.97,.8),uSkyC:_n(.44,.47,.6),uGndC:_n(.3,.34,.17),uRimC:_n(.95,.66,.46),uFogC:Yr("#f3cbbd")},dust:[.5,.25,.12]},{sky:[_n(.975,.62,.66),_n(.83,.525,.73),_n(.56,.415,.76),_n(.34,.335,.69),_n(.185,.215,.53),_n(.9,.7,.86)],light:{uSunC:_n(1,.93,.98),uSkyC:_n(.46,.46,.76),uGndC:_n(.27,.27,.34),uRimC:_n(.85,.66,1),uFogC:Yr("#c08fc4")},mist:Yr("#d3bfdb"),dust:[.42,.21,.17]}],gt={uL:{value:new ie(...In)},uSunDir:{value:il.clone()},uSunC:{value:Gi[0].light.uSunC.clone()},uSkyC:{value:Gi[0].light.uSkyC.clone()},uGndC:{value:Gi[0].light.uGndC.clone()},uRimC:{value:Gi[0].light.uRimC.clone()},uFogC:{value:Gi[0].light.uFogC.clone()},uTex:{value:null},uDent:{value:null},uBend:{value:0},uHeave:{value:new wn},uSoft:{value:null},uTime:{value:0},uStorm:{value:0},uFlash:{value:0},uShade:{value:1},uMoon:{value:0},uWet:{value:0},uMist:{value:0},uSky:{value:Gi[0].sky}};function Z0(){let e=new Uint8Array(262144),t=[[8,.55],[21,.3],[47,.15]],n=new Float32Array(4096),s=7;for(let l=0;l<4096;l++)s=s*16807%2147483647,n[l]=s/2147483647;let r=(l,u,d)=>n[l*57+u*911+d*1733+l*u%13*71&4095],o=new Float32Array(256*256*4);for(let[l,u]of t)for(let d=0;d<256;d++){let g=d/256*l,f=Math.floor(g),x=(f+1)%l,_=g-f;_=_*_*(3-2*_);for(let y=0;y<256;y++){let h=y/256*l,c=Math.floor(h),v=(c+1)%l,w=h-c;w=w*w*(3-2*w);for(let S=0;S<4;S++){let M=r(c,f,S+l),b=r(v,f,S+l),m=r(c,x,S+l),E=r(v,x,S+l),T=M+(b-M)*w;o[(d*256+y)*4+S]+=u*(T+(m+(E-m)*w-T)*_)}}}for(let l=0;l<o.length;l++)e[l]=Math.max(0,Math.min(255,o[l]*255));let a=new ss(e,256,256,yi);return a.wrapS=a.wrapT=rr,a.magFilter=Bn,a.minFilter=ws,a.generateMipmaps=!0,a.anisotropy=2,a.needsUpdate=!0,a}var $d=i=>i<0?0:i>1?1:i*i*(3-2*i);function J0(){let t=new Float32Array(262144),n=new Float32Array(512*512),s=new Uint8Array(512*512*4),r=11,o=()=>(r=r*16807%2147483647)/2147483647,a=(y,h,c)=>{let v=Float32Array.from({length:h*h},o);for(let w=0;w<512;w++){let S=w/512*h,M=S|0,b=(M+1)%h,m=S-M;m=m*m*(3-2*m);for(let E=0;E<512;E++){let T=E/512*h,P=T|0,U=(P+1)%h,H=T-P;H=H*H*(3-2*H);let D=v[M*h+P],I=v[M*h+U],N=v[b*h+P],Y=v[b*h+U],F=D+(I-D)*H;y[w*512+E]+=c*(F+(N+(Y-N)*H-F)*m-.5)}}};a(n,5,.75),a(n,13,.45),a(t,7,9),a(t,19,2.2);let l=Array.from({length:6},()=>o()*9);for(let y=0;y<120;y++){let h=o()*6.283,c=Math.cos(h),v=Math.sin(h),w=y%9===2,S=w?48+o()*30:24+o()*30,M=w?19+o()*9:S*(.6+o()*.3),b=Math.floor(o()*512),m=Math.floor(o()*512),E=2.3+o()*2.4,T=(o()-.5)*2.6,P=o()*9,U=y%11===3,H=Math.ceil(S*1.35),D=t[m*512+b];for(let I=-H;I<=H;I++)for(let N=-H;N<=H;N++){let Y=(N*c+I*v)/S,F=(I*c-N*v)/M,X=1+.1*Math.sin(Math.atan2(F,Y)*2+P)+.06*Math.sin(Math.atan2(F,Y)*3+P*2),V=Math.sqrt(Y*Y+F*F)/X;if(V>1.34)continue;let z=(m+I&511)*512+(b+N&511),oe=$d((1.12-V)/.62)*.82,ce=Math.exp(-(V-1.06)*(V-1.06)*26);t[z]+=(D-E*(1-V*V*.8)+T*Y-t[z])*oe+.42*ce,U&&V<.7&&(t[z]+=.17*$d((.7-V)/.4)*Math.sin(I*1.15+5*Math.exp(-N*N/160)+Math.sin(N*.2+l[y%6])*1.4)*$d(.5+.7*Math.sin(N*.31+P)+.6*Math.sin(I*.23+P*2)))}}for(let y=0;y<16;y++){let h=o()*512,c=o()*512,v=o()*6.283,w=(o()-.5)*.12,S=7+o()*16;for(let M=0;M<S;M++){v+=w,h+=Math.cos(v),c+=Math.sin(v);let b=Math.sin((M+.5)/S*Math.PI);for(let m=-4;m<=4;m++)for(let E=-4;E<=4;E++){let T=Math.round(h)+E-h,P=Math.round(c)+m-c,U=T*T+P*P;t[(Math.round(c)+m&511)*512+(Math.round(h)+E&511)]-=.16*b*Math.exp(-U/2.6)}}}a(t,59,.4),a(t,101,.16);let u=y=>y/(1+Math.abs(y)*1.7),d=y=>Math.max(0,Math.min(255,Math.round(y*255)));for(let y=0;y<512;y++)for(let h=0;h<512;h++){let c=y*512+h,v=t[y*512+(h+1&511)]-t[y*512+(h-1&511)],w=t[(y+1&511)*512+h]-t[(y-1&511)*512+h];s[c*4]=d(.5+u(v*.44)),s[c*4+1]=d(.5+u(w*.44)),s[c*4+2]=d(.55+t[c]*.045),s[c*4+3]=d(.5+n[c])}let g=new ss(s,512,512,yi);g.wrapS=g.wrapT=rr,g.magFilter=Bn,g.minFilter=ws,g.generateMipmaps=!0,g.anisotropy=2,g.needsUpdate=!0;let f=512/4,x=new Uint8Array(f*f*4);for(let y=0;y<f;y++)for(let h=0;h<f;h++)for(let c=0;c<4;c++){let v=0;for(let w=-2;w<6;w++)for(let S=-2;S<6;S++)v+=s[((y*4+w&511)*512+(h*4+S&511))*4+c];x[(y*f+h)*4+c]=Math.round(v/64)}let _=new ss(x,f,f,yi);return _.wrapS=_.wrapT=rr,_.magFilter=_.minFilter=Bn,_.needsUpdate=!0,gt.uSoft.value=_,g}var K0=25,Zd=36e-5,$1=(i,e,t)=>Zd*Math.max(0,Math.hypot(i-t.x,e-t.z)-K0)**2,$r=44,Q0=`uniform float uMist; float murk(float d) { return uMist * (0.10 + 0.90 * smoothstep(7.0, ${$r}.0, d)); }`,j0=12*Math.PI/480,Ou=i=>{let e=gt.uHeave.value;return e.x*(.5-.5*Math.cos(i*j0+e.y))},Jd=(i,e,t)=>Ou(e)-gt.uHeave.value.z*Math.min(50,Math.max(0,Math.abs(i-t.x)-14))**2,jo=(i,e,t)=>Jd(i,e,t)-$1(i,e,t),Bu=`uniform float uBend; uniform vec4 uHeave; vec3 bend(vec3 w, float hang) { float up = hang > 0.5 ? 8.4 : clamp(w.y - 1.2, 0.0, 9.0); vec2 q = w.xz - cameraPosition.xz; w.z += uHeave.w * 0.11 * (up + hang * 1.5 * max(9.4 - w.y, 0.0)); w.y -= abs(uHeave.w) * up * 0.03; float r = length(q), d = max(r - ${K0}.0, 0.0), e = clamp(abs(q.x) - 14.0, 0.0, 50.0); w.y += uHeave.x * (0.5 - 0.5 * cos(w.z * ${j0.toFixed(8)} + uHeave.y)) * (1.0 - smoothstep(170.0, 235.0, r)) - uBend * d * d - uHeave.z * e * e; return w; } vec3 bend(vec3 w) { return bend(w, 0.0); }`,Z1=`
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
}`;function nt({tint:i=[1,1,1],lump:e=.5,freq:t=.62,glow:n=0,ground:s=!1,water:r=!1,neck:o=null,paint:a=!1,round:l=a,backdrop:u=!1,up:d=!1,haze:g=.3,tracks:f=!1,foam:x=!1,melt:_=!1}={}){let y=new zn({vertexShader:Z1,fragmentShader:J1,defines:{},uniforms:{...gt,uTint:{value:new ie(...i)},uLump:{value:e},uFreq:{value:t},uGlow:{value:n},uHaze:{value:g}}});return(s||r)&&(y.defines.GROUND=1),r&&(y.defines.WATER=1),o&&(y.defines.NECK=1,y.uniforms.uP={value:o}),a&&(y.defines.PAINT=1,y.uniforms.uKind={value:0}),l&&(y.defines.ROUND=1),u&&(y.defines.BACKDROP=1),d&&(y.defines.UP=1),f&&(y.defines.TRACKS=1),x&&(y.defines.FOAM=1),_&&(y.defines.MELT=1,y.uniforms.uMelt={value:1}),y}function Nn(i,e=.62){return new zn({blending:kc,blendSrc:Va,blendDst:Hc,blendSrcAlpha:Va,blendDstAlpha:zc,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3,uniforms:{map:{value:i},k:{value:e},uShade:gt.uShade,uBend:gt.uBend,uHeave:gt.uHeave,uMist:gt.uMist},vertexShader:`varying vec3 vT; ${Bu} ${Q0} void main(){ mat4 m = modelMatrix;
      #ifdef USE_INSTANCING
        m = m * instanceMatrix;
      #endif
      vec4 w = m * vec4(position,1.0); float edge = sqrt(max(cameraPosition.y, 1.0) / max(uBend, 1e-5) + 625.0); vT = vec3(uv, 1.0 - smoothstep(0.7, 0.97, length(cameraPosition.xz - w.xz) / edge)); vT.z *= 1.0 - murk(distance(cameraPosition, w.xyz)); w.xyz = bend(w.xyz); gl_Position = projectionMatrix * viewMatrix * w; }`,fragmentShader:"uniform sampler2D map; uniform float k, uShade; varying vec3 vT; void main(){ gl_FragColor = vec4(mix(vec3(1.0), vec3(0.36, 0.15, 0.27), texture2D(map, vT.xy).r * k * uShade * vT.z), 1.0); }"})}function em(){let i=new ut(new Fa(1,48,20,0,Math.PI*2,0,Math.PI*.6),new zn({side:ai,depthWrite:!1,uniforms:{uSoft:gt.uSoft,uSunDir:gt.uSunDir,uFogC:gt.uFogC,uStorm:gt.uStorm,uFlash:gt.uFlash,uMist:gt.uMist,uSky:gt.uSky,uMoon:gt.uMoon},vertexShader:`varying vec3 vD; varying vec2 vT; void main(){ vD = position; float across = atan(position.x, abs(position.z) + 1e-4); vT = vec2(across * 0.55 + position.y * 0.5, position.y * 1.35 + 0.42); // mirrored behind you, so there's no join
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
      }`}));return i.frustumCulled=!1,i.renderOrder=-10,i}function ku(i){let e=new Uint32Array(i,0,1)[0],t=JSON.parse(new TextDecoder().decode(new Uint8Array(i,4,e))),n=4+e,s={};for(let r in t){let o=t[r],a=new Int16Array(i,n+o.p,o.n*4),l=new Float32Array(o.n*3),u=o.s/32767;for(let d=0;d<o.n;d++)l[d*3]=a[d*4]*u,l[d*3+1]=a[d*4+1]*u,l[d*3+2]=a[d*4+2]*u;s[r]={n:o.n,pos:l,nrm:new Int8Array(i,n+o.r,o.n*4),col:new Uint8Array(i,n+o.c,o.n*4),idx:new Uint16Array(i,n+o.i,o.t)}}return s}function Ct(i){let e=new Jn;return e.setAttribute("position",new En(i.pos,3)),e.setAttribute("nrm",new En(i.nrm,4,!0)),e.setAttribute("col",new En(i.col,4,!0)),e.setIndex(new En(i.idx,1)),e.computeBoundingSphere(),e}function Wn(i){let e=0,t=0;for(let o of i)e+=o.m.n,t+=o.m.idx.length;let n={n:e,pos:new Float32Array(e*3),nrm:new Int8Array(e*4),col:new Uint8Array(e*4),idx:e>65535?new Uint32Array(t):new Uint16Array(t)},s=0,r=0;for(let{m:o,x:a=0,y:l=0,z:u=0,s:d=1,r:g=0,tint:f=1}of i){let x=Math.cos(g)*d,_=Math.sin(g)*d,y=Math.cos(g),h=Math.sin(g);for(let c=0;c<o.n;c++){let v=s+c,w=o.pos[c*3],S=o.pos[c*3+2],M=o.nrm[c*4],b=o.nrm[c*4+2];n.pos[v*3]=w*x+S*_+a,n.pos[v*3+1]=o.pos[c*3+1]*d+l,n.pos[v*3+2]=S*x-w*_+u,n.nrm[v*4]=M*y+b*h,n.nrm[v*4+1]=o.nrm[c*4+1],n.nrm[v*4+2]=b*y-M*h,n.nrm[v*4+3]=o.nrm[c*4+3];for(let m=0;m<3;m++)n.col[v*4+m]=Math.min(255,o.col[c*4+m]*f);n.col[v*4+3]=o.col[c*4+3]}for(let c=0;c<o.idx.length;c++)n.idx[r+c]=o.idx[c]+s;s+=o.n,r+=o.idx.length}return n}var qt=480,Mt=60,fn=4.7,Ti=450,nm=8,Jr=205,mr=275,$s=160,tm=(i,e)=>(i=(i%qt+qt)%qt,Math.abs(i-Ti)<17||Math.abs(i-Jr)<17&&Math.abs(e)<24||Math.abs(i-mr)<14&&e>2&&e<15||Math.abs(i-$s)<14&&Math.abs(e)<9),Ys=Math.PI*2/qt,im=[[[15,1,0],[6,3,1]],[[9,2,.6],[4.5,3,2.4]],[[12,2,.5236],[4,5,.5236]]],[fr,pr]=im[0],gr=i=>{[fr,pr]=im[i]},kt=i=>fr[0]*Math.sin(fr[1]*Ys*i+fr[2])+pr[0]*Math.sin(pr[1]*Ys*i+pr[2]),Si=i=>fr[0]*fr[1]*Ys*Math.cos(fr[1]*Ys*i+fr[2])+pr[0]*pr[1]*Ys*Math.cos(pr[1]*Ys*i+pr[2]),Mi=i=>()=>(i=i*16807%2147483647,i/2147483647),ef=(i,e)=>.22*Math.sin(Ys*17*i+e)+.14*Math.sin(Ys*41*i+e*2.3)+.075*Math.sin(Ys*97*i+e*5.1),vn=i=>[1,3,5].map(e=>parseInt(i.slice(e,e+2),16)),tf=vn("#ff9d5c"),sm=vn("#c45f40"),K1=vn("#ad4f36"),Q1=vn("#db7a50"),j1=[tf,sm,K1,Q1];function sl(i,e,[t,n,s,r]=j1,o=!0,a=[75,52,32,14]){let l=[...a.map(y=>[-y,0,0,t]),[-fn-.16,0,.15,t,1],[-fn-.03,.02,1.1,t,1],[-fn,.05,1.5,r,1],[-fn+.14,.13,.55,r,1],[-fn+.36,.15,-.1,n,1],[-fn+.68,.07,-.32,n,1],[-fn+1.15,0,-.04,n,1],[-1.62,.02,.1,n],[-1.42,.02,-.55,n,0,.3],[-1.28,0,-.2,s,0,1],[-.68,0,.2,s,0,1],[-.54,.02,.55,n,0,.3],[-.34,.02,-.1,n],[.34,.02,.1,n],[.54,.02,-.55,n,0,.3],[.68,0,-.2,s,0,1],[1.28,0,.2,s,0,1],[1.42,.02,.55,n,0,.3],[1.62,.02,-.1,n],[fn-1.15,0,.04,n,2],[fn-.68,.07,.32,n,2],[fn-.36,.15,.1,n,2],[fn-.14,.13,-.55,r,2],[fn,.05,-1.5,r,2],[fn+.03,.02,-1.1,t,2],[fn+.16,0,-.15,t,2],...a.slice().reverse().map(y=>[y,0,0,t])],u=(e+1)*l.length,d=new Float32Array(u*3),g=new Int8Array(u*4),f=new Uint8Array(u*4),x=[],_=0;for(let y=0;y<=e;y++)for(let h=0;h<l.length;h++,_++){let c=i*Mt+y/e*Mt,[v,w,S,M,b,m=0]=l[h],E=o?Math.min(1,Math.max(0,(Math.abs((c%qt+qt)%qt-Ti)-9.6)/3)):1,T=w*E,P=S*E;d.set([kt(c)+v+(b?ef(c,b):0),T,-y/e*Mt],_*3);let U=Math.hypot(P,1);if(g.set([-P/U*127,127/U,0,127-32*m],_*4),f.set([M[0],M[1],M[2],255],_*4),y<e&&h<l.length-1){let H=_,D=_+l.length;x.push(H,H+1,D,D,H+1,D+1)}}return{n:u,pos:d,nrm:g,col:f,idx:new Uint16Array(x)}}var Kd=i=>Ti+6*Math.sin(i*.03)*Math.min(1,Math.abs(i)/14),Qd=i=>nm+1.4*Math.sin(i*.06+1)*Math.min(1,Math.abs(i)/10);function eM(i){let e=[230,185,145,115,92,75,60,52,45,39,34,29,25,21,18,15,12.5,10,8,6,fn+.01,fn,3,1.5],t=[...e.map(h=>-h),0,...e.slice().reverse()],n=vn("#c98350"),s=vn("#9c4a30"),r=vn("#3f9fd8"),o=vn("#2f86c6"),a=Kd,l=Qd,u=[],d=[],g=[],f=[],x=(h,c,v,w,S)=>{let M=Math.abs(c)<fn+.1&&Math.abs(c)>fn-.1;u.push(kt(h)+c+(M?ef(h,c<0?1:2):0),v,-(h-420));let b=Math.hypot(1,w);d.push(0,127/b,w/b*127,127),g.push(...S,255)},_=h=>{let c=u.length/3;h.forEach((v,w)=>t.forEach((S,M)=>{if(v(S),w&&M){let b=c+w*t.length+M,m=b-t.length,E=u[b*3+2]<u[m*3+2];f.push(...E?[m-1,m,b-1,m,b,b-1]:[m-1,b-1,m,m,b-1,b])}}))},y=h=>Math.abs(h)<=fn;if(i)_([-1,-.6,0,.6,1].map(h=>c=>x(a(c)+h*(l(c)-.1),c,.075,0,Math.abs(h)===1?r:o)));else for(let h of[-1,1])_([[3.6,-.03,0],[2.2,.1,-.1],[1.1,.2,0],[.3,.13,.35],[-.5,-.06,.3]].map(([c,v,w],S)=>M=>x(a(M)+h*(l(M)+c),M,v<0?v:v*(y(M)?.45:1),w*h*(y(M)?.5:1),y(M)?S>2?s:sm:S>2?n:tf)));return{n:u.length/3,pos:new Float32Array(u),nrm:new Int8Array(d),col:new Uint8Array(g),idx:new Uint16Array(f)}}function jd(i,e,t,n,s,r){let o=(t+1)*n,a={n:o,pos:new Float32Array(o*3),nrm:new Int8Array(o*4),col:new Uint8Array(o*4),idx:new Uint16Array(t*(n-1)*6)},l=vn(s),u=vn(r),d=(g,f)=>{let x=Math.min(1,Math.max(0,g/t)),_=i(x),y=i(Math.min(1,x+.01)),h=i(Math.max(0,x-.01)),c=y[0]-h[0],v=y[1]-h[1],w=Math.hypot(c,v)||1,S=-.25+f/(n-1)*(Math.PI+.5),M=e(x,S);return[_[0]-v/w*Math.cos(S)*M,Math.sin(S)*M*.82,_[1]+c/w*Math.cos(S)*M]};for(let g=0,f=0,x=0;g<=t;g++)for(let _=0;_<n;_++,f++){let y=d(g,_),h=d(Math.max(0,g-.3),_),c=d(Math.min(t,g+.3),_),v=d(g,_-.3),w=d(g,_+.3),S=c.map((T,P)=>T-h[P]),M=w.map((T,P)=>T-v[P]),b=[S[1]*M[2]-S[2]*M[1],S[2]*M[0]-S[0]*M[2],S[0]*M[1]-S[1]*M[0]],m=Math.hypot(...b)||1;b=b.map(T=>T/m),b[1]<0&&_>0&&_<n-1&&(b=b.map(T=>-T));let E=Math.min(1,Math.max(0,1.15-y[1]/(e(.5,1.5)*.6)));a.pos.set(y,f*3),a.nrm.set([b[0]*127,b[1]*127,b[2]*127,127-E*45],f*4),a.col.set([...l.map((T,P)=>T+(u[P]-T)*E),255-E*105],f*4),g&&_&&(a.idx.set([f-n-1,f-1,f-n,f-n,f-1,f],x),x+=6)}return a}function tM(){let i=Mi(77),e=[];for(let t=0;t<4;t++)for(let n=-64+i()*5;n<64;n+=6.4+i()*3.6){let s=Kd(n)+((t-1.5)/1.9+(i()-.5)*.12)*(Qd(n)-.6),r=1.5+i()*1.5,o=i()*9,a=(i()-.5)*.22,l=.2+i()*.1,u=Math.abs(n)<36,d=g=>.3*Math.sin((g*2-1)*2.4+o);for(let g of[0,1]){let f=r*(g?.78:1),x=g?-.3-l*.5:0;e.push({m:jd(_=>[-Math.cos(_*Math.PI)*f+x*.7,d(.5-.5*Math.cos(_*Math.PI))+x],(_,y)=>l*(g?1.05:1)*Math.sqrt(Math.sin(_*Math.PI))*(1-.25*Math.cos(_*Math.PI)**2)*(1+.13*Math.sin(_*9+o)+.08*Math.sin(_*17+y*2+o))+.004,u?11:7,u?6:5,g?"#4fa3d8":"#a3d3ea","#2f7fbd"),x:kt(s)+n,y:.075,z:-(s-420),r:a})}}for(let t of[-1,1])e.push({m:jd(n=>{let s=-66+n*132,r=Kd(s)+t*(Qd(s)+.04+.07*Math.sin(s*1.7+t));return[kt(r)+s,-(r-420)]},(n,s)=>{let r=-66+n*132;return .25*(1+.16*Math.sin(r*2.1+t)+.12*Math.sin(r*3.3+t*2+s)+.06*Math.sin(r*.7))*Math.min(1,(66.3-Math.abs(r))/6)},180,5,"#9fd0e8","#4a92c4"),y:.045});return Wn(e)}function nM(){let i=[];for(let e of[-1,1])for(let t of[-1,1]){let n=nm+.35,s=15,r=jd(o=>{let a=Ti+t*iM(n,s,o);return[kt(a)+e*(fn-.3)+ef(a,e<0?1:2),-(a-420)]},o=>.36*Math.min(1,o*7+.35,(1-o)*2.2+.1)*(1+.07*Math.sin(o*11+e+t)),18,7,"#cd6847","#c86244");for(let o=3;o<r.nrm.length;o+=4)r.nrm[o]=127,r.col[o]=255;i.push({m:r,y:-.13})}return i}var iM=(i,e,t)=>i+(e-i)*t;function Zr(i,e,t,n=e){let s=Mi(i*7919+13),r=[2,3,5].map(_=>[_,s()*6.283,.13/Math.sqrt(_)*(.6+.8*s())]),o=18,a=[[1,-.02,1.4],[.975,.7,.8],[.9,1,.08]],l=[],u=[],d=[],g=[];a.forEach(([_,y,h],c)=>{for(let v=0;v<=o;v++){let w=v/o*Math.PI*2,S=_*r.reduce((b,[m,E,T])=>b+T*Math.sin(m*w+E),1),M=Math.hypot(1,h);if(l.push(Math.cos(w)*S,y*t,Math.sin(w)*S*.8),u.push(Math.cos(w)*h/M*127,127/M,Math.sin(w)*h/M*127,127),d.push(...c<2?n:e,c?255:190),c&&v<o){let b=c*(o+1)+v,m=b-o-1;g.push(m,b,m+1,m+1,b,b+1)}}});let f=l.length/3,x=(a.length-1)*(o+1);l.push(0,t*.92,0),u.push(0,127,0,127),d.push(...e,255);for(let _=0;_<o;_++)g.push(x+_,f,x+_+1);return{n:f+1,pos:new Float32Array(l),nrm:new Int8Array(u),col:new Uint8Array(d),idx:new Uint16Array(g)}}function nf(i,e,t=qs,n=1){if(n>1)return sM(i,e,t,n);let s=i.length,r=new Float32Array(s*12),o=new Float32Array(s*8),a=new Uint16Array(s*6);i.forEach(({name:u,x:d,z:g,s:f},x)=>{let _=t[u]*f,y=e.indexOf(u),h=y%4/4,c=1-(y>>2)/4;[[-1,-1],[1,-1],[1,1],[-1,1]].forEach(([v,w],S)=>{r.set([d+v*_,.02,g+w*_],(x*4+S)*3),o.set([h+(v+1)/8,c-(w+1)/8],(x*4+S)*2)}),a.set([0,2,1,0,3,2].map(v=>v+x*4),x*6)});let l=new Jn;return l.setAttribute("position",new En(r,3)),l.setAttribute("uv",new En(o,2)),l.setIndex(new En(a,1)),l.computeBoundingSphere(),l}function sM(i,e,t,n){let s=[],r=[],o=[];for(let{name:l,x:u,z:d,s:g}of i){let f=t[l]*g,x=e.indexOf(l),_=s.length/3,y=f>4?n:1;for(let h=0;h<=y;h++)for(let c=0;c<=y;c++){let v=c/y*2-1,w=h/y*2-1;if(s.push(u+v*f,.02,d+w*f),r.push(x%4/4+(v+1)/8,1-(x>>2)/4-(w+1)/8),c<y&&h<y){let S=_+h*(y+1)+c,M=S+y+1;o.push(S,M,S+1,S+1,M,M+1)}}}let a=new Jn;return a.setAttribute("position",new En(new Float32Array(s),3)),a.setAttribute("uv",new En(new Float32Array(r),2)),a.setIndex(s.length/3>65535?new En(new Uint32Array(o),1):new En(new Uint16Array(o),1)),a.computeBoundingSphere(),a}function rl(i,e){let n=[],s=[],r=[],o=[],a=[30,50,70,90,110,130,155,190,240,320];a.forEach((u,d)=>{for(let g=0;g<=40;g++){let f=g/40*Math.PI*2;if(n.push(Math.sin(f)*u,-.3,-Math.cos(f)*u),s.push(0,127,0,127),r.push(...i,255),d<a.length-1&&g<40){let x=d*41+g,_=x+40+1;o.push(x,x+1,_,_,x+1,_+1)}}});let l=new ut(Ct({pos:new Float32Array(n),nrm:new Int8Array(s),col:new Uint8Array(r),idx:new Uint16Array(o)}),e);return l.frustumCulled=!1,l.renderOrder=-8,l}function rm(i,e,t){let n={ground:nt({ground:!0,lump:.5}),floor:nt({ground:!0,tracks:!0,lump:.5}),dunes:nt({round:!0,lump:.55,freq:.085}),stuff:nt({lump:.5,freq:.24}),back:nt({backdrop:!0,round:!0,lump:.6,freq:.014,haze:.06}),foam:nt({foam:!0,round:!0,lump:.6,freq:.3}),shade:Nn(t,.6)};n.shade.depthTest=!1,n.dunes.uniforms.uTint=n.floor.uniforms.uTint=n.ground.uniforms.uTint;let s=new dt;i.add(s);let r=nt({water:!0,lump:.5}),o=nt({ground:!0,lump:.4}),a=Object.keys(qs),l=[],u=[],d=null,g=vn("#3f97cc"),f=vn("#7cc3e6");for(let M=0;M<qt/Mt;M++){let b=Mi(1e3+M*77),m=[],E=[],T=[],P=[],U=[],H=Mi(500+M*131),D=(z,oe,ce,be,Q,_e,Ee=.25)=>{for(let Ne=0;Ne<12;Ne++){let K=b()*Mt,p=M*Mt+K,ge=oe*(ce+(be-ce)*Math.pow(b(),1.4)),de=Q+(_e-Q)*b(),Re=kt(p)+ge,Ze=-K,ze=(z.startsWith("gum")?5.5:1.6)*de;if(!(tm(p,ge)||Math.abs(ge)-Math.abs(Si(p))*2<ce-.5||m.some(He=>Math.hypot(He.x-Re,He.z-Ze)<ze+He.room))){m.push({n:z,x:Re,z:Ze,s:de,r:(b()-.5)*Ee*2,tint:.94+b()*.1,room:ze*.6}),qs[z]&&E.push({name:z,x:Re,z:Ze,s:de});return}}},I=()=>b()<.5?-1:1,N=z=>z[Math.floor(b()*z.length)];for(let z of[-1,1])if(H()<.75){let oe=H()*Mt,ce=M*Mt+oe,be=z*(34+H()*22),Q=.8+H()*.6;if(Math.abs((ce%qt+qt)%qt-Ti)<32)continue;let _e=kt(ce)+be;m.push({x:_e,z:-oe,room:11*Q}),P.push({x:_e,z:-oe,s:Q,r:(H()-.5)*.9}),E.push({name:"dune",x:_e,z:-oe,s:Q})}for(let z=0;z<13;z++){let oe=H()*Mt,ce=M*Mt+oe,be=1.6+H()*H()*5,Q=H()<.5?-1:1,_e=Q*(fn+3.6+be*1.3+H()*34);if(Math.abs((ce%qt+qt)%qt-Ti)<14+be*1.3||Math.abs(_e)-Math.abs(Si(ce))*be<fn+be*1.3)continue;let Ee=[[238,124,68],[255,184,122],[226,112,62],[255,172,104]][Math.floor(H()*4)];T.push({m:Zr(M*20+z,Ee,.15/be),x:kt(ce)+_e,z:-oe,s:be,r:H()*6})}for(let z=0;z<5;z++){let oe=(z+.2+H()*.6)*Mt/5,ce=M*Mt+oe,be=.7+H()*.9,Q=(H()-.5)*2*(z%2?9:3.6);tm(ce,Q)||(U.push({m:Zr(M*9+z+700,g,.06/be,f),x:kt(ce)+Q,z:-oe,s:be,r:H()*6,y:.012}),u.push({s:ce,o:Q,r:be}))}for(let z=0;z<6;z++)D(N(["gum1","gum2","gum3"]),z%2?1:-1,12,52,.85,1.2);for(let z=0;z<13;z++)D("spinifex",I(),11,34,.8,1.45,3);for(let z=0;z<4;z++)D(N(["rock1","rock2"]),z%2?1:-1,12.8,28,.7,1.7);D("mound",I(),13,26,.9,1.3);for(let z=0;z<26;z++){let oe=b()*Mt,ce=M*Mt+oe,be=I(),Q=be*(fn+.5+b()*b()*6.5),_e=.12+b()*.24,Ee=b()<.5?[205,98,62]:[240,188,138];Math.abs(ce-Ti)<13||m.push({n:"crumb",c:Ee,x:kt(ce)+Q,y:_e*.25,z:-oe,s:_e,r:b()*6,room:0})}let Y=new dt,F=["","Far"].map(z=>{let oe=new dt,ce=new ut(Ct(Wn([{m:sl(M,z?24:60)},...T,...M===Math.floor(Ti/Mt)?nM():[]])),n.floor);if(ce.renderOrder=-7,oe.add(ce,new ut(Ct(Wn(m.filter(be=>be.n).map(({n:be,c:Q,..._e})=>{let Ee=e[be+z];return{..._e,m:Q?{...Ee,col:Ee.col.map((Ne,K)=>(K&3)===3?Ne:Q[K&3])}:Ee}}))),n.stuff)),P.length){let be=new ut(Ct(Wn(P.map(Q=>({...Q,m:e["dune"+z]})))),n.dunes);be.renderOrder=-1,oe.add(be)}return Y.add(oe),oe}),X=new ut(nf(E,a),n.shade);if(X.renderOrder=-4,Y.add(X),M===Math.floor(Ti/Mt)&&(d=new ut(Ct(tM()),n.foam),d.frustumCulled=!1,Y.add(d)),M===Math.floor(Ti/Mt))for(let z of[!1,!0]){let oe=new ut(Ct(eM(z)),z?r:n.ground);oe.renderOrder=z?-5:-6,Y.add(oe)}let V=new ut(Ct(Wn(U)),o);V.renderOrder=-5,V.visible=!1,Y.add(V),s.add(Y),l.push({g:Y,detail:F,pool:V})}let x=Mi(5),_=[];[[-.75,1,1],[-.2,2,.9],[.3,1,1.25],[.62,2,1.25],[1.25,1,.9],[1.9,2,1.1],[2.5,1,1.05],[3.1,2,1],[3.7,1,1.1],[4.35,2,1.2],[4.95,1,.8]].forEach(([M,b,m])=>_.push({m:e["hill"+b],x:Math.sin(M)*265,z:-Math.cos(M)*265,y:5,s:m,r:-M}));let y=new dt;for(let M of _){let b=new ut(Ct(Wn([M])),n.back);b.renderOrder=-9,y.add(b)}let h=[];for(let M=0;M<11;M++){let b=M/11*6.283+x()*.3-.2,m=(M%3?30:48)+x()*20;h.push({m:e[M%2?"cloud1":"cloud2"],x:Math.sin(b)*270,y:m,z:-Math.cos(b)*270,s:1.5+x()*1,r:-b})}let c=new ut(Ct(Wn(h)),nt({backdrop:!0,up:!0,round:!0,lump:.7,freq:.05,haze:.05,glow:.1}));c.frustumCulled=!1;let v=rl(tf,n.ground),w=!1,S=!1;return c.renderOrder=-9,s.add(y,c,v),{root:s,ground:n.ground,clouds:c.material,pools:u,foggy(M){S=M,y.visible=c.visible=!M},rainy(M){for(let b of l)b.pool.visible=w||M},update(M,b,m,E=!1,T=!1){let P=E?380:130,U=E?-240:-Mt-40,H=E?-360:-Mt-18;for(let I=0;I<l.length;I++){let N=T?M-(I+1)*Mt:I*Mt-M;N-=Math.floor((N+P)/qt)*qt;let Y=l[I],F=N>62||N<U;Y.g.position.z=T?N+Mt-M:-(M+N),Y.g.visible=w||(S?N<$r+8&&N>H:N<300&&N>H),Y.detail[0].visible=w||!F,Y.detail[1].visible=w||F}let D=d.parent.position.z-b.z;d.visible=w||(E||T?D>-62&&D<220:D>-220&&D<62),y.position.set(b.x*.85,0,b.z),v.position.set(b.x,0,b.z),c.position.copy(y.position),c.rotation.y=m*.002},showAll(M){w=M,M&&(y.visible=c.visible=!0);for(let b of l)b.pool.visible=M;for(let b of l)b.g.traverse(m=>{m.frustumCulled=!M})}}}var{sin:ol,cos:al,abs:Ai,min:cm,max:rM,floor:zu,PI:sf,hypot:om}=Math,oM=(i,e,t)=>rM(e,cm(t,i)),um=vn("#8cc04c"),aM=[um,vn("#a86d47"),vn("#93593a"),vn("#c18a5c")],hm=[[120,178,66],[160,207,92],[110,168,62],[172,214,104]],Kr=[{at:120,side:1},{at:475,side:-1},{at:860,side:1}],Qr=[{at:370,dir:1},{at:590,dir:-1},{at:950,dir:1}],ll=(i,e)=>{let t=Ai(((i-e)%qt+qt)%qt);return Math.min(t,qt-t)},am=(i,e)=>ll(i,Jr)<17&&Ai(e)<24||ll(i,mr)<14&&e>2&&e<15||ll(i,$s)<14&&Ai(e)<9||Qr.some(t=>ll(i,t.at)<5&&Ai(e)<19)||Kr.some(t=>ll(i,t.at)<7&&Ai(e)<14),as=(i,e,t)=>{let n=vn(Rs[e]),s=vn(t),r=i.col.slice();for(let o=0;o<r.length;o+=4)Ai(r[o]-n[0])+Ai(r[o+1]-n[1])+Ai(r[o+2]-n[2])<24&&(r[o]=s[0],r[o+1]=s[1],r[o+2]=s[2]);return{...i,col:r}},lM="#f37fb4",cM="#a67be2",uM="#5ea9ee",hM=24,dM={bloom:["petal",lM,cM,uM,"#ff9d4d"],tulip:["tulip","#ea4a5e","#ffca3c","#f58cc2","#8f6fe0"],toadstool:["toad","#e2382d","#9b62d2","#f08a3c"],daisy:["petalWhite","#fbf3e8","#ffd9ea"]},lm=(i,e)=>({...i,col:i.col.map((t,n)=>(n&3)===3?t:e[n&3])});function rf(i,{mats:e,models:t,kinds:n,shadows:s,blue:r,items:o,dark:a,pads:l,humps:u=[],wet:d,ground:g,cut:f}){let x=new dt,_=["","Far","Dot"].map(v=>{let w=v&&"Far",S=new dt,M=new ut(Ct(Wn([{m:g(v?24:60)},...typeof l=="function"?l(v):l])),e.floor);if(M.renderOrder=-7,S.add(M),u.length){let b=new ut(Ct(Wn(u.map(m=>({...m,m:lm(t["dune"+w],hm[1])})))),e.dunes);b.renderOrder=-1,S.add(b)}return x.add(S),S}),y=[0,1].map(v=>["","Far","Dot"].map(w=>{let S=new ut(Ct(Wn(o.filter(M=>M.n&&-M.z>=Mt/2==!!v).map(({n:M,c:b,v:m,away:E,...T})=>({...T,m:b?lm(t[M+(w&&"Far")],b):n[M+(w||(E?"Far":""))][m]})))),e.stuff);return x.add(S),S})),h=new ut(nf(a,Object.keys(s),s,f),e.shade);h.renderOrder=-4,x.add(h);let c=new ut(Ct(Wn(d)),r);return c.renderOrder=-5,c.visible=!1,x.add(c),i.add(x),{g:x,detail:_,halves:y,pool:c}}function dm(i,e,t){gr(1);let n=new dt;i.add(n);let s={ground:nt({ground:!0,lump:.5}),floor:nt({ground:!0,tracks:!0,lump:.5}),dunes:nt({round:!0,lump:.55,freq:.085}),stuff:nt({lump:.5,freq:.24}),back:nt({backdrop:!0,lump:.6,freq:.02,haze:.1}),shade:Nn(t,.6),melt:[0,1,2,3].map(()=>nt({lump:.5,freq:.24,melt:!0}))};s.shade.depthTest=!1,s.dunes.uniforms.uTint=s.floor.uniforms.uTint=s.ground.uniforms.uTint;let r=nt({ground:!0,lump:.4}),o=[],a=[],l=vn("#3f97cc"),u=vn("#7cc3e6"),d={};for(let w of["daisy","bloom","tulip","wattle","brush","toadstool","tuft","clover","ladybird","can"])for(let S of["","Far","Dot"]){let M=dM[w];d[w+S]=M?M.slice(1).map(b=>as(e[w+S],M[0],b)):[e[w+S]]}for(let w=0;w<qt/Mt;w++){let S=Mi(3100+w*91),M=Mi(900+w*137),b=[],m=[],E=[],T=[],P=[],U=()=>S()<.5?-1:1,H=(I,N,Y,F,X,V,z,oe)=>{for(let ce=0;ce<14;ce++){let be=S()*Mt,Q=w*Mt+be,_e=N*(Y+(F-Y)*Math.pow(S(),1.35)),Ee=X+(V-X)*S(),Ne=kt(Q)+_e,K=-be,p=z*Ee;if(!(am(Q,_e)||Ai(_e)-Ai(Si(Q))*2<Y-.5||b.some(ge=>om(ge.x-Ne,ge.z-K)<p+ge.room))){b.push({n:I,away:Ai(_e)>hM,v:zu(S()*d[I].length),x:Ne,z:K,s:Ee,r:oe===void 0?S()*6.28:(S()-.5)*oe+(S()<.3?sf:0),tint:.95+S()*.08,room:p*.6}),m.push({name:I,x:Ne,z:K,s:Ee});return}}};if(w===5){let I=w*Mt+26,N=-23,Y=kt(I)+N;b.push({n:"can",v:0,x:Y,z:-26,s:1.5,r:.5,tint:1,room:8}),m.push({name:"can",x:Y,z:-26,s:1.5})}for(let I of[-1,1])if(M()<.8){let N=M()*Mt,Y=w*Mt+N,F=I*(36+M()*22),X=.8+M()*.6,V=kt(Y)+F;if(b.some(z=>om(z.x-V,z.z+N)<18))continue;T.push({x:V,z:-N,s:X,r:(M()-.5)*.9,tint:.97+M()*.06}),b.push({x:V,z:-N,room:10*X})}for(let I=0;I<13;I++){let N=M()*Mt,Y=w*Mt+N,F=1.6+M()*M()*5,X=(M()<.5?-1:1)*(fn+3.6+F*1.3+M()*34);Ai(X)-Ai(Si(Y))*F<fn+F*1.3||E.push({m:Zr(w*20+I+400,hm[zu(M()*4)],.15/F),x:kt(Y)+X,z:-N,s:F,r:M()*6})}for(let I=0;I<5;I++){let N=(I+.2+M()*.6)*Mt/5,Y=w*Mt+N,F=.7+M()*.9,X=(M()-.5)*2*(I%2?9:3.6);am(Y,X)||(P.push({m:Zr(w*9+I+900,l,.06/F,u),x:kt(Y)+X,z:-N,s:F,r:M()*6,y:.012}),a.push({s:Y,o:X,r:F}))}let D=["daisy","bloom","tulip","bloom","wattle","daisy","brush","tulip"];for(let I=0;I<14;I++)H(D[(I*3+w)%8],I%2?1:-1,I<9?12:24,I<9?24:56,.88,1.2,I<9?2.9:3.6,1);for(let I=0;I<2;I++)H("toadstool",I%2?1:-1,13.5,30,.6,1.25,3);for(let I=0;I<8;I++)H("tuft",U(),12.2,38,.8,1.4,1.5);for(let I=0;I<5;I++)H("clover",U(),11.5,24,.75,1.25,1.4,1.4);w%2&&H("ladybird",U(),12,15.5,1.1,1.5,1.4);for(let I=0;I<16;I++){let N=S()*Mt,Y=w*Mt+N,F=U()*(fn+.5+S()*S()*5.5),X=.14+S()*.26;b.push({n:"crumb",c:[[214,200,184],[186,170,160],[236,222,200]][zu(S()*3)],x:kt(Y)+F,y:X*.25,z:-N,s:X,r:S()*6,room:0})}o.push(rf(n,{mats:s,models:e,kinds:d,shadows:Fu,blue:r,items:b,dark:m,pads:E,humps:T,wet:P,ground:I=>sl(w,I,aM,!1)}))}gr(0);let g=Mi(8),f=new dt,x=18,_=2*sf,y=(w,S,M)=>{let b=[],m=[],E=[],T=[];for(let H=0;H<=4;H++){let D=w+(S-w)*H/4;[[M-2,.2],[M-1.4,0],[M+1.4,0],[M+2,-.6]].forEach(([I,N],Y)=>{if(b.push(ol(D)*268,I,-al(D)*268),m.push(-ol(D)*120,-N*127,al(D)*120,90),E.push(248,239,225,Y?235:190),H&&Y){let F=H*4+Y,X=F-4;T.push(X-1,F-1,X,X,F-1,F)}})}return{n:b.length/3,pos:new Float32Array(b),nrm:new Int8Array(m),col:new Uint8Array(E),idx:new Uint16Array(T)}};for(let w=0;w<x;w++){let S=_/x,M=-S/2,b=S/2,m=[{m:y(M,b,13)},{m:y(M,b,27)}];for(let T=0;T<6;T++){let P=M+(T+.5)/6*(b-M);m.push({m:e.picket,x:ol(P)*266,z:-al(P)*266,y:-4+g()*1.2,s:1.95+g()*.1,r:-P+(g()-.5)*.06})}for(let T=0;T<2;T++){let P=M+(T+.5)/2*(b-M),U=238+T%2*11,H=1.85+g()*.45;m.push({m:e.hedge,x:ol(P)*U,z:-al(P)*U,y:1+g()*2,s:H,r:-P+(g()<.5?sf:0)+(g()-.5)*.12,tint:.92+g()*.1})}let E=new ut(Ct(Wn(m)),s.back);E.renderOrder=-9,E.rotation.y=-(w+.5)*S,f.add(E)}let h=[];for(let w=0;w<11;w++){let S=w/11*6.283+g()*.3,M=(w%3?36:54)+g()*20;h.push({m:e[w%2?"cloud1":"cloud2"],x:ol(S)*275,y:M,z:-al(S)*275,s:1.5+g()*1,r:-S})}let c=new ut(Ct(Wn(h)),nt({backdrop:!0,up:!0,round:!0,lump:.7,freq:.05,haze:.05,glow:.12}));c.frustumCulled=!1,c.renderOrder=-8.9;let v=rl(um,s.ground);return n.add(f,c,v),of({root:n,mats:s,chunks:o,pools:a,back:f,clouds:c,plain:v})}function of({root:i,mats:e,chunks:t,pools:n,back:s,clouds:r,plain:o,sky:a=null,lod:[l,u,d,g,f]=[54,150,330,-240,-370]}){let x=!1,_=!1,y=.35,h=[null,null];return{root:i,ground:e.ground,clouds:r.material,pools:n,foggy(c){_=c,s.visible=r.visible=!c,a&&c&&(a.visible=!1)},rainy(c){for(let v of t)v.pool.visible=x||c;a&&(a.visible=x||!c)},update(c,v,w,S=!1,M=!1){let b=S?380:130,m=S?g:-Mt-40,E=S?f:-Mt-18;for(let T=0;T<t.length;T++){let P=M?c-(T+1)*Mt:T*Mt-c;P-=zu((P+b)/qt)*qt;let U=t[T],H=P>140||P<m-60?2:P>50||P<m?1:0;U.g.position.z=M?P+Mt-c:-(c+P),U.g.visible=x||(_?P<$r+8&&P>E:P<d&&P>E),U.detail.forEach((D,I)=>{D.visible=x||I===H}),U.halves.forEach((D,I)=>{let N=P+(M?1-I:I)*Mt/2,Y=N>u||N<m-60?2:N>l||N<m?1:0,F=N>E+Mt/2;if(Y!==D.use){let V=cm(Y,D.use);D.melt=null,N>0&&Ai(Y-D.use)===1&&(h[V]&&(h[V].melt=null),h[V]=D,D.melt={p:V,t:w}),D.use=Y}let X=D.melt?(w-D.melt.t)/y:1;if((x||!(X>=0&&X<1))&&(D.melt=null),D.forEach((V,z)=>{V.visible=x||z===Y&&F,x||(V.material=e.stuff)}),D.melt){let V=D.melt.p,z=oM(Y===V?X:1-X,.01,.99);[0,1].forEach(oe=>{let ce=D[V+oe];ce.visible=F,ce.material=e.melt[V*2+oe],ce.material.uniforms.uMelt.value=oe?-z:z})}})}s.position.set(v.x*.85,0,v.z),o.position.x=v.x,o.position.z=v.z,r.position.copy(s.position),r.rotation.y=w*.002,a&&a.position.copy(s.position)},showAll(c){x=c,c&&t[0].halves[0].forEach((v,w)=>{v.material=e.melt[w]}),c&&(s.visible=r.visible=!0),a&&c&&(a.visible=!0);for(let v of t)v.pool.visible=c;for(let v of[...t.map(w=>w.g),s])v.traverse(w=>{w.frustumCulled=!c})}}}var{sin:mi,cos:xr,abs:jr,max:fM,floor:Hu,PI:lf,hypot:fm}=Math,pM=vn("#4d8a5c"),mM=[pM,vn("#b0705f"),vn("#965a50"),vn("#c98b74")],gM=["#6cab61","#7cb863","#5c9d5d","#8ac26b","#66a874"].map(vn),xM=[75,62,52,44,37,31,25,20,15,10.5],eo=[{at:120,dir:1},{at:370,dir:-1},{at:590,dir:1},{at:880,dir:-1}],cl=[{at:205},{at:685}],to=[{at:450,side:1},{at:812,side:-1},{at:985,side:1}],cf=13.8,_M=[35,70,104,228,318,408,432],Vu=(i,e)=>{let t=jr(((i-e)%qt+qt)%qt);return Math.min(t,qt-t)},vM=$s+cf+3,af=(i,e)=>Vu(i,mr)<14&&e>2&&e<15||Vu(i,vM)<25&&jr(e)<14||eo.some(t=>Vu(i,t.at)<6&&jr(e)<20)||to.some(t=>Vu(i,t.at)<7&&e*t.side>0&&jr(e)<26),yM={hibiscus:["hib","#ff7fbe","#a77bf2","#62aef8","#ff7fbe"]};function MM(i,e,t,n){let s=Mi(i*6151+7),r=[2,3].map(_=>[_,s()*6.283,.05]),o=t>9?[[1,-.02,1.5],[.93,.8,.7]]:[[1,.1,.9]],a=[],l=[],u=[],d=[],g=e.map(_=>_*.86);o.forEach(([_,y,h],c)=>{for(let v=0;v<=t;v++){let w=v/t*lf*2,S=_*(1+.05*xr(6*w)+r.reduce((b,[m,E,T])=>b+T*mi(m*w+E),0)),M=fm(1,h);if(a.push(xr(w)*S,y*n,mi(w)*S*.87),l.push(xr(w)*h/M*127,127/M,mi(w)*h/M*127,127),u.push(...c||t<10?e:g,c||t<10?255:170),c&&v<t){let b=c*(t+1)+v,m=b-t-1;d.push(m,b,m+1,m+1,b,b+1)}}});let f=a.length/3,x=(o.length-1)*(t+1);a.push(0,n*1.25,0),l.push(0,127,0,127),u.push(...e,255);for(let _=0;_<t;_++)d.push(x+_,f,x+_+1);return{n:f+1,pos:new Float32Array(a),nrm:new Int8Array(l),col:new Uint8Array(u),idx:new Uint16Array(d)}}function pm(i,e,t){gr(2);let n=new dt;i.add(n);let s={ground:nt({ground:!0,lump:.5}),floor:nt({ground:!0,tracks:!0,lump:.5}),dunes:nt({round:!0,lump:.55,freq:.085}),stuff:nt({lump:.5,freq:.24}),back:nt({backdrop:!0,round:!0,lump:.6,freq:.02,haze:.26}),shade:Nn(t,.6),melt:[0,1,2,3].map(()=>nt({lump:.5,freq:.24,melt:!0}))};s.shade.depthTest=!1,s.floor.uniforms.uTint=s.ground.uniforms.uTint;let r=nt({ground:!0,lump:.4}),o=[],a=[],l=vn("#3f7fcc"),u=vn("#86a8ea"),d={};for(let v of["fig","fanpalm","treefern","bigleaf","fern","hibiscus","scute","thicket","garland","banana"])for(let w of["","Far","Dot"]){let S=yM[v];d[v+w]=S?S.slice(1).map(M=>as(e[v+w],S[0],M)):[e[v+w]]}for(let v of["","Far","Dot"])d["garland"+v]=d["garland"+v].map(w=>{let S=w.nrm.slice();for(let M=3;M<S.length;M+=4)S[M]=-fM(1,S[M]);return{...w,nrm:S}});for(let v=0;v<qt/Mt;v++){let w=Mi(5200+v*97),S=Mi(1700+v*149),M=[],b=[],m=[],E=()=>w()<.5?-1:1,T=(I,N,Y,F,X,V,z,oe)=>{for(let ce=0;ce<14;ce++){let be=w()*Mt,Q=v*Mt+be,_e=N*(Y+(F-Y)*Math.pow(w(),1.3)),Ee=X+(V-X)*w(),Ne=kt(Q)+_e,K=-be,p=z*Ee;if(!(af(Q,_e)||jr(_e)-jr(Si(Q))*2<Y-.5||M.some(ge=>fm(ge.x-Ne,ge.z-K)<p+ge.room))){M.push({n:I,away:jr(_e)>24,v:Hu(w()*d[I].length),x:Ne,z:K,s:Ee,r:oe===void 0?w()*6.28:(w()-.5)*oe,tint:.95+w()*.08,room:p*.6}),b.push({name:I,x:Ne,z:K,s:Ee});return}}};for(let I of[-1,1])for(let N=0;N<12;N++){let Y=(N+.5+(I>0?.25:-.1))*5,F=v*Mt+Y,X=I*(11.6+.25*mi(N*2.1+v)),V=.98+.26*mi(N*1.9+v*2+I);af(F,X)||(M.push({n:"scute",v:0,x:kt(F)+X,z:-Y,s:V,r:-Math.atan(Si(F))+.1*mi(N*3.3),tint:.96+.06*mi(N*2.7),room:.7}),b.push({name:"scute",x:kt(F)+X,z:-Y,s:V}))}let P=I=>{let N=[],Y=I==="Dot"?3:I?4:5,F=I==="Dot"?5:I?6:12;for(let X=0;X<18;X++)for(let V of[-1,1])for(let z=0;z<Y;z++){let oe=Mi(v*5e3+X*40+z*2+(V>0?1:0)+3),ce=(X+.25+z%2*.5)*Mt/18,be=v*Mt+ce,Q=1.72+.2*oe(),_e=V*(7.5+z*3.15+.2*oe());N.push({m:MM(X*31+z*7+v,gM[Hu(oe()*5)],F,.17/Q),x:kt(be)+_e,z:-ce,s:Q,r:(oe()-.5)*.3})}return N};for(let I=0;I<5;I++){let N=(I+.2+S()*.6)*Mt/5,Y=v*Mt+N,F=.7+S()*.9,X=(S()-.5)*2*3.6;af(Y,X)||(m.push({m:Zr(v*9+I+1100,l,.06/F,u),x:kt(Y)+X,z:-N,s:F,r:S()*6,y:.012}),a.push({s:Y,o:X,r:F}))}let U=(I,N,Y,F,X,V=0,z=!0)=>{let oe=kt(N)+Y,ce=-(N-v*Mt);M.push({n:I,away:!1,v:0,x:oe,z:ce,s:F,r:X-Math.atan(Si(N)),tint:.95+w()*.08,room:V}),z&&b.push({name:I,x:oe,z:ce,s:F})},H=_M.filter(I=>Hu(I/Mt)===v);for(let I of H){U("garland",I,0,1,0,0,!1);for(let N of[-1,1])U("fig",I,N*(15.4+.4*mi(I)),1.12+.08*mi(I*N),N+I,2.6)}for(let I of[-1,1])for(let N=0;N<7;N++){let Y=v*Mt+(N+.5)*Mt/7;U("thicket",Y,I*(21.8+.9*mi(N*2.4+v+I)),1.04+.16*mi(N*1.7+v*3+I),-I*lf/2+.12*mi(N*3.1),0)}let D=["fig","fanpalm","treefern","banana","fanpalm","treefern","banana"];for(let I=0;I<12-H.length*2;I++)T(D[(I*2+v)%7],I%2?1:-1,13.9,18.2,.95,1.25,2.3,1.2);for(let I=0;I<4;I++)T(["fig","fanpalm","fig"][I%3],I%2?1:-1,25,33,1.1,1.4,2.6,1.2);for(let I=0;I<6;I++)T("bigleaf",I%2?1:-1,13.2,18.6,.9,1.35,1.5,1);for(let I=0;I<4;I++)T("hibiscus",I%2?1:-1,13.2,17,.8,1.15,1.5,.9);for(let I=0;I<8;I++)T("fern",E(),13,18.5,.8,1.35,1.1);for(let I=0;I<14;I++){let N=w()*Mt,Y=v*Mt+N,F=E()*(fn+.4+w()*w()*4.5),X=.14+w()*.22;M.push({n:"crumb",c:[[214,176,200],[170,140,180],[232,205,214]][Hu(w()*3)],x:kt(Y)+F,y:X*.25,z:-N,s:X,r:w()*6,room:0})}o.push(rf(n,{mats:s,models:e,kinds:d,shadows:nl,blue:r,items:M,dark:b,pads:P,wet:m,cut:4,ground:I=>sl(v,I,mM,!1,xM)}))}gr(0);let g=Mi(15),f=new dt;for(let v=0;v<12;v++){let w=v/12*2*lf+g()*.2-.3,S=.85+g()*.4,M=new ut(Ct(e["ridge"+(1+v%2)]),s.back);M.position.set(mi(w)*262,-3,-xr(w)*262),M.rotation.y=-w,M.scale.setScalar(S),M.renderOrder=-9,f.add(M)}let x=[],_=[];for(let v=0;v<9;v++){let w=v/9*6.283+g()*.3,S=(v%3?34:56)+g()*18;x.push({m:e[v%2?"cloud1":"cloud2"],x:mi(w)*285,y:S,z:-xr(w)*285,s:1.2+g()*.8,r:-w,tint:1})}for(let v of x)v.m={...v.m,col:v.m.col.map((w,S)=>w*[.93,.7,.9,1][S&3])};for(let v=0;v<64;v++){let w=v*2.39996,S=.055+.62*Math.pow(g(),1.5),M=330;_.push({m:e.star,x:mi(w)*xr(S)*M,y:mi(S)*M,z:-xr(w)*xr(S)*M,s:1.5+g()*1.7,r:-w})}let y=new ut(Ct(Wn(x)),nt({backdrop:!0,up:!0,round:!0,lump:.7,freq:.05,haze:.05,glow:.1}));y.frustumCulled=!1,y.renderOrder=-8.9;let h=new ut(Ct(Wn(_)),nt({backdrop:!0,up:!0,round:!0,lump:.4,freq:.3,haze:0,glow:.42}));h.frustumCulled=!1,h.renderOrder=-9.6;let c=rl(vn("#3f7d63"),s.ground);return c.position.y=-2.4,n.add(f,y,h,c),of({root:n,mats:s,chunks:o,pools:a,back:f,clouds:y,plain:c,sky:h,lod:[32,98,262,-70,-262]})}var na=["#f3b48e","#fbd3b6","#dc9c70","#bb7a4b","#8d5836","#633f29"],no=["#5d3520","#2b2226","#ecbd55","#cf6a2f","#9a6533","#e9e2d8","#f27fb2","#5a8fe0","#8d5fd0"],so=[null,"#ea3a2c","#f58a1f","#f7c325","#5fb04a","#1fa39b","#3f86dd","#8a5fd0","#f27fb2","#3a3446","#f4eee4"],Ri={none:{},bush:{m:"hatBush",over:"top",dye:{hat:1,band:.45}},felt:{m:"hatFelt",over:"top",dye:{felt:1,plait:.45}},cap:{m:"hatCap",over:"top"},pink:{m:"hatPink",over:"top",dye:{pink:1}},dino:{m:"hatDino",over:"all",dye:{dino:1,dinoDark:.7}},astro:{m:"hatAstro",over:"all",dye:{suitWhite:1}},pirate:{m:"hatPirate",over:"top",dye:{pirate:1}},hero:{m:"hatHero",dye:{heroTrim:1}},cow:{m:"hatCow",over:"top",dye:{cowHat:1}},roo:{m:"hatRoo",over:"all",dye:{roo:1,rooLight:1.5}},fire:{m:"hatFire",over:"top",dye:{helmet:1}},cat:{m:"hatCat",over:"all",dye:{cat:1}},shark:{m:"hatShark",over:"all",dye:{sharkSkin:1}},knight:{m:"hatKnight",over:"all",dye:{stripe:1}},wizard:{m:"hatWizard",over:"top",dye:{robe:1}}},ia=Object.values(Ri).filter(i=>i.m).map(i=>i.m),mm=i=>Object.values(Ri).find(e=>e.m===i)||{},ea={short:"hairShort",long:"hairLong",curly:"hairCurly",pigs:"hairPigs",spiky:"hairSpiky",bun:"hairBun",pony:"hairPony",bob:"hairBob",mohawk:"hairMohawk",bald:null},io={tee:{m:"body",arm:["shirt"],dye:{shirt:1}},stripes:{m:"bodyStripes",arm:["shirt"],dye:{shirt:1}},overalls:{m:"bodyOveralls",arm:["shirt"],dye:{shirt:1}},dino:{m:"bodyDino",back:"dino",arm:["dino","dino"],dye:{dino:1,dinoBelly:1.5}},astro:{m:"bodyAstro",back:"pack",arm:["suitWhite","button"],dye:{suitWhite:1}},pirate:{m:"bodyPirate",arm:["stripe"],dye:{stripe:1}},hero:{m:"bodyHero",back:"cape",arm:["hero","heroTrim"],dye:{hero:1}},cow:{m:"bodyCow",arm:["denim"],dye:{denim:1}},roo:{m:"bodyRoo",back:"roo",arm:["roo","roo"],dye:{roo:1,rooLight:1.5}},fire:{m:"bodyFire",arm:["fire","leather"],dye:{fire:1}},cat:{m:"bodyCat",back:"cat",arm:["cat","cat"],dye:{cat:1}},shark:{m:"bodyShark",back:"shark",arm:["sharkSkin","sharkSkin"],dye:{sharkSkin:1}},knight:{m:"bodyKnight",arm:["steel","steelDark"],dye:{button:1}},wizard:{m:"bodyWizard",arm:["robe"],dye:{robe:1}}},ta={pants:{m:"legs"},shorts:{m:"legsShorts",bare:!0},skirt:{m:"legsSkirt",bare:!0,dye:{skirt:1}},dino:{m:"legsPaws",dye:{dino:1}},astro:{m:"legsBoots",paint:{navy:"suitWhite",boot:"panel",cuff:"button"},dye:{navy:1}},pirate:{m:"legsBoots",paint:{navy:"pirate",boot:"boot",cuff:"leather"}},hero:{m:"legsBoots",paint:{navy:"hero",boot:"heroTrim",cuff:"heroTrim"},dye:{navy:1}},cow:{m:"legsBoots",paint:{navy:"denim"},dye:{}},roo:{m:"legsPaws",paint:{dino:"roo"},dye:{dino:1}},fire:{m:"legsBoots",paint:{navy:"fire",boot:"pirate",cuff:"fireBand"},dye:{navy:1}},cat:{m:"legsPaws",paint:{dino:"cat"},dye:{dino:1}},shark:{m:"legsPaws",paint:{dino:"sharkSkin"},dye:{dino:1}},knight:{m:"legsBoots",paint:{navy:"steel",boot:"steelDark",cuff:"steel"}},wizard:{m:"legsRobe",dye:{robe:1}}},sa=[{id:"plain",wear:{hat:"bush",top:"tee",legs:"pants"}},{id:"dino"},{id:"astro"},{id:"pirate"},{id:"hero"},{id:"cow"},{id:"fire"},{id:"roo"},{id:"cat"},{id:"shark",price:30},{id:"knight",price:40},{id:"wizard",price:50}].map(i=>({...i,wear:i.wear||{hat:i.id,top:i.id,legs:i.id}})),hf=[{hat:"bush",hair:"short",top:"tee",legs:"pants",skin:0,tint:0,dye:0},{hat:"bush",hair:"short",top:"tee",legs:"pants",skin:0,tint:0,dye:3}],Cs=i=>[1,3,5].map(e=>parseInt(i.slice(e,e+2),16)),uf=i=>i[0]<<16|i[1]<<8|i[2],SM=(i,e)=>Cs(i).map(t=>Math.round(e>1?t+(255-t)*(e-1):t*e));function df(i){let e={},t=new Map,n=f=>e[f]||(e[f]=Ct(i[f])),s={},r=56,o=.76,a=f=>Math.floor((f/o+1)*r/2),l=f=>{if(s[f])return s[f];let{pos:x,idx:_}=i[f],y=s[f]=new Float32Array(r*r).fill(9);for(let h=0;h<_.length;h+=3){let[c,v,w]=[_[h]*3,_[h+1]*3,_[h+2]*3],S=(b,m)=>Math.hypot(x[b]-x[m],x[b+2]-x[m+2]),M=Math.min(24,Math.ceil(Math.max(S(c,v),S(v,w),S(w,c))/(o/r)));for(let b=0;b<=M;b++)for(let m=0;m<=M-b;m++){let E=b/M,T=m/M,P=1-E-T,U=a(x[c]*P+x[v]*E+x[w]*T),H=a(x[c+2]*P+x[v+2]*E+x[w+2]*T);U>=0&&H>=0&&U<r&&H<r&&(y[H*r+U]=Math.min(y[H*r+U],x[c+1]*P+x[v+1]*E+x[w+1]*T))}}return y},u={hatCap:[.455,.47,.34],hatPirate:[.44,.44,.28]},d=(f,x)=>{let _=`${f}<${x}`;if(e[_])return e[_];let y=i[f.slice(0,-3)],h=y.pos.slice(),[c,v,w]=u[x],S=f==="hairBunHat"?1:f==="hairMohawkHat"?.56:v;for(let M=0;M<h.length;M+=3){let b=h[M+1],m=Math.hypot(h[M],h[M+2]);if(!(b<=c))if(m<S){let E=Math.min(1,w/m);h[M]*=E,h[M+2]*=E,h[M+1]=Math.min(b,c+.05)}else h[M+1]=c+.09*Math.tanh((b-c)/.09)}return e[_]=Ct({...y,pos:h})},g=(f,x)=>{if(u[x])return d(f,x);let _=`${f}<${x}`;if(e[_])return e[_];let y=l(x),h=i[f].pos.slice();for(let c=0;c<h.length;c+=3){let v=a(h[c]*1.015),w=a(h[c+2]*1.015);if(v<0||w<0||v>=r||w>=r)continue;let S=9;for(let M=-1;M<2;M++)for(let b=-1;b<2;b++)v+M>=0&&w+b>=0&&v+M<r&&w+b<r&&(S=Math.min(S,y[(w+b)*r+v+M]));h[c+1]=Math.min(h[c+1],S-.012)}return e[_]=Ct({...i[f],pos:h})};return{get(f,x,_){let y=x?Object.keys(x):[];if(!y.length)return n(f);let h=f+JSON.stringify(x)+(_||""),c=t.get(h);if(c)return c;let v=_?g(f,_):n(f),w=new Map(y.map(M=>[uf(Cs(Rs[M])),x[M]])),S=new Uint8Array(i[u[_]?f.slice(0,-3):f].col);for(let M=0;M<S.length;M+=4){let b=w.get(S[M]<<16|S[M+1]<<8|S[M+2]);b&&(S[M]=b[0],S[M+1]=b[1],S[M+2]=b[2])}return c=new Jn,c.setAttribute("position",v.attributes.position),c.setAttribute("nrm",v.attributes.nrm),c.setAttribute("col",new En(S,4,!0)),c.setIndex(v.index),c.boundingSphere=v.boundingSphere,t.set(h,c),c}}}var Gu=(i,e)=>{let t={};for(let n in i.paint||{})t[n]=Cs(Rs[i.paint[n]]);if(e)for(let n in i.dye||{})t[n]=SM(e,i.dye[n]);return t},Wu=(i,e)=>{let t=Ri[e.hat];return t&&t.m?i.get(t.m,Gu(t,so[e.dye])):null};function ul(i,e,{seated:t=!1}={}){let n=new dt,s=new dt,r=new dt,o=new dt,a=h=>{let c=new ut(i.get("face"),e);return c.frustumCulled=!1,h.add(c),c},l=a(n);n.add(s);let u=a(s);s.add(r,o),r.position.y=.98;let d=a(r),g=a(r),f=a(r),x=a(o),_=[-1,1].map(h=>{let c=a(s);return c.position.set(h*.27,.9,0),c});l.visible=!t,g.scale.set(1.015,1,1.015);let y={root:n,chest:s,head:r,legs:l,arms:_,back:o,hat:f,look:null,kind:null,wear(h,c){y.look=h;let v=io[h.top]||io.tee,w=ta[h.legs]||ta.pants,S=so[h.dye],M=Gu(v,S),b=Cs(na[h.skin]);u.geometry=i.get(v.m,M),l.geometry=i.get(w.m,w.bare?{...Gu(w,S),skin:b}:Gu(w,S));let[m,E]=v.arm,T=P=>M[P]||Cs(Rs[P]);_.forEach(P=>{P.geometry=i.get("arm",{shirt:T(m),skin:E?T(E):b})}),d.geometry=i.get("face",{skin:b,cheek:b.map((P,U)=>Math.round(P*[.98,.76,.83][U]))}),y.kind=v.back||null,x.visible=!!v.back&&!t,x.visible&&(x.geometry=i.get("back"+v.back[0].toUpperCase()+v.back.slice(1),v.back==="cape"?{}:M),o.position.set(...$0[v.back])),y.setHat(c?null:Wu(i,h),(Ri[h.hat]||{}).over,(Ri[h.hat]||{}).m)},air(h,c){if(!f.visible)return;let v=h>.02;if(f.position.y=.66*h+(v?.025*Math.sin(c*3)*h:0),f.rotation.set(.1*h,0,.1*h*Math.sin(c*2.1)),v===y.up)return;y.up=v;let w=ea[y.look.hair],S=v?null:(Ri[y.look.hat]||{}).over;g.visible=!!w&&S!=="all",g.visible&&(g.geometry=i.get(S==="top"?w+"Hat":w,{hair:Cs(no[y.look.tint])},S==="top"&&Ri[y.look.hat].m))},setHat(h,c,v){y.up=!1,f.visible=!!h,h&&(f.geometry=h);let w=ea[y.look.hair],S=h?c:null;if(g.visible=!!w&&S!=="all",g.visible&&(g.geometry=i.get(S==="top"?w+"Hat":w,{hair:Cs(no[y.look.tint])},S==="top"&&v)),t&&h&&y.open)f.scale.y=1,f.position.y=0;else if(t&&h){let M=h.boundingBox||(h.computeBoundingBox(),h.boundingBox),b=M.max.y>.76?.31/(M.max.y-.45):1;f.scale.y=b,f.position.y=.45*(1-b)}},sway(h,c){x.visible&&(y.kind==="cape"?o.rotation.set(-.02-c*.022-.05*Math.sin(h*9),0,.03*Math.sin(h*5)):y.kind!=="pack"?o.rotation.set(.05*Math.sin(h*7),.28*Math.sin(h*5),0):o.rotation.set(0,0,0))}};return y}var Ci=["surf","dog","flag","cat","pinwheel","balloons","duck","flowers","horns","rockets","teddy","sunnies"].map(i=>({id:i})),ro=100,hl=20,ls=[{id:"teal",c:"#189a93"},{id:"red",c:"#e23a2c"},{id:"yellow",c:"#f6b91d"},{id:"green",c:"#5aa83f"},{id:"blue",c:"#3a7fd8"},{id:"purple",c:"#8a5fd0"},{id:"pink",c:"#f07db0"},{id:"white",c:"#efe8dc"},{id:"flames",c:"#33293f",kind:2},{id:"spots",c:"#7cb944",kind:3},{id:"rainbow",c:"#ffffff",kind:1,price:30},{id:"gold",c:"#f7b91a",kind:4,price:60}];function gm(i,e){let t=(a,l)=>{let u=i.get(a),d=uf(Cs(Rs[l])),g=e[a].col,f=[],x=[],_=u.index.array;for(let y=0;y<_.length;y+=3){let h=_[y]*4;(uf([g[h],g[h+1],g[h+2]])===d?f:x).push(_[y],_[y+1],_[y+2])}return[f,x].map(y=>{let h=new Jn;for(let c of["position","nrm","col"])h.setAttribute(c,u.attributes[c]);return h.setIndex(y),h})},[n,s]=t("uteFront","teal"),[r,o]=t("uteBack","tray");return{panels:n,front:s,tray:r,back:o}}function xm(){let i=["teal","tray"].map(t=>{let n=nt({lump:.45,freq:.36,paint:!0});return n.userData.own=Cs(Rs[t]).map(s=>s/255),n}),e=t=>{let n=ls.find(r=>r.id===t)||ls[0],s=Cs(n.c).map(r=>r/255);i.forEach((r,o)=>{let a=o===1&&!n.kind,l=a?r.userData.own:s;r.uniforms.uTint.value.set(...l.map((u,d)=>(u/r.userData.own[d])**2)),r.uniforms.uKind.value=a?0:n.kind||0})};return e("teal"),{mats:i,set:e}}var _m="outback-treasure-hunt",ff=()=>11+Math.floor(Math.random()*2),pf=()=>21+Math.floor(Math.random()*14),Qe={coins:0,owned:[],looks:hf.map(i=>({...i})),ute:"teal",dry:4,mist:ff(),ride:pf(),won:[],toys:[],bare:1,found:0,place:0},_r=(i,e)=>Number.isInteger(i)&&i>=0&&i<e?i:0,bM=(i,e)=>{i=i&&typeof i=="object"?i:{};let t=(n,s)=>Object.prototype.hasOwnProperty.call(s,i[n])?i[n]:e[n];return{hat:t("hat",Ri),hair:t("hair",ea),top:t("top",io),legs:t("legs",ta),skin:_r(i.skin,na.length),tint:_r(i.tint,no.length),dye:i.dye===void 0?e.dye:_r(i.dye,so.length)}};try{let i=JSON.parse(localStorage.getItem(_m));if(i&&typeof i=="object"){Qe.coins=Number.isInteger(i.coins)&&i.coins>=0?Math.min(i.coins,ro):0;let e=[...sa,...ls].filter(n=>n.price).map(n=>n.id);Qe.owned=Array.isArray(i.owned)?e.filter(n=>i.owned.includes(n)):[],Qe.found=_r(i.found,3),Qe.place=_r(i.place,Qe.found+1),i.dry!==void 0&&(Qe.dry=_r(i.dry,6)),Number.isInteger(i.mist)&&(Qe.mist=_r(i.mist,13)),Number.isInteger(i.ride)&&(Qe.ride=_r(i.ride,36));let t=n=>Array.isArray(n)?Ci.map(s=>s.id).filter(s=>n.includes(s)):[];Qe.won=t(i.won),Qe.toys=i.bare===1?t(i.toys).filter(n=>Qe.won.includes(n)):[],Qe.looks=hf.map((n,s)=>bM(Array.isArray(i.looks)?i.looks[s]:null,n)),ls.some(n=>n.id===i.ute&&(!n.price||Qe.owned.includes(n.id)))&&(Qe.ute=i.ute)}}catch{}var Xu=0,oo=()=>{clearTimeout(Xu),Xu=0;try{localStorage.setItem(_m,JSON.stringify(Qe))}catch{}},vr=()=>{Xu||(Xu=setTimeout(oo,1500))};addEventListener("pagehide",oo);document.addEventListener("visibilitychange",()=>{document.hidden&&oo()});var Vt,Zs,ra;function oa(){if(Vt){Vt.state==="suspended"&&Vt.resume();return}let i=window.AudioContext||window.webkitAudioContext;if(!i)return;Vt=new i,Zs=Vt.createGain(),Zs.gain.value=.5,Zs.connect(Vt.destination);let e=Vt.createOscillator(),t=Vt.createOscillator(),n=Vt.createBiquadFilter(),s=Vt.createGain(),r=Vt.createOscillator(),o=Vt.createGain();e.type="sawtooth",e.frequency.value=52,t.type="triangle",t.frequency.value=104,n.type="lowpass",n.frequency.value=260,s.gain.value=0,r.frequency.value=13,o.gain.value=.02,r.connect(o),o.connect(s.gain),e.connect(n),t.connect(n),n.connect(s),s.connect(Zs),e.start(),t.start(),r.start(),ra={o1:e,o2:t,g:s,putt:r,pg:o}}function mf(i,e){if(!Vt)return;let t=Vt.currentTime;ra.g.gain.setTargetAtTime(i?.075:0,t,.2),ra.pg.gain.setTargetAtTime(i?.025:0,t,.2),ra.o1.frequency.setTargetAtTime(50+e*16,t,.12),ra.o2.frequency.setTargetAtTime(100+e*32,t,.12),ra.putt.frequency.setTargetAtTime(12+e*5,t,.12)}function Lt(i,e,t,n,s="sine",r=1){if(!Vt)return;let o=Vt.currentTime+e,a=Vt.createOscillator(),l=Vt.createGain();a.type=s,a.frequency.setValueAtTime(i,o),r!==1&&a.frequency.exponentialRampToValueAtTime(i*r,o+t),l.gain.setValueAtTime(1e-4,o),l.gain.exponentialRampToValueAtTime(n,o+.008),l.gain.exponentialRampToValueAtTime(1e-4,o+t),a.connect(l),l.connect(Zs),a.start(o),a.stop(o+t+.02)}var wM=[523,587,659,784,880,1047,1175,1319,1568,1760],Yu=i=>{let e=wM[i%10];Lt(e,0,.12,.3,"triangle"),Lt(e*1.5,.07,.35,.28,"triangle"),Lt(e*3,.07,.25,.06)},Mr=()=>Lt(260,0,.12,.16,"sine",2.2),Wi=()=>Lt(150,0,.12,.2,"sine",.6),Js=()=>{Lt(420,0,.09,.3,"triangle",1.5),Lt(840,.06,.16,.2,"triangle")},lo=()=>[523,659,784,1047,784,1047,1319].forEach((i,e)=>{Lt(i,.18+e*.1,e===6?.6:.16,.24,"triangle"),Lt(i/2,.18+e*.1,.16,.12,"square")}),vm=i=>{Vt&&(i?Vt.suspend():Vt.resume())},qu,ao,gf=()=>{if(!qu){qu=Vt.createBuffer(1,Vt.sampleRate,Vt.sampleRate);let e=qu.getChannelData(0);for(let t=0;t<e.length;t++)e[t]=Math.random()*2-1}let i=Vt.createBufferSource();return i.buffer=qu,i.loop=!0,i};function dl(i){if(!Vt||!ao&&i<.01)return;if(!ao){let n=gf(),s=Vt.createBiquadFilter(),r=Vt.createBiquadFilter(),o=Vt.createGain();r.type="highpass",r.frequency.value=260,s.type="lowpass",s.frequency.value=1500,s.Q.value=.2,o.gain.value=0,n.connect(r),r.connect(s),s.connect(o),o.connect(Zs),n.start(),ao={g:o,v:0}}if(Math.abs(i-ao.v)<.02&&(i>0||ao.v===0))return;ao.v=i;let e=ao.g.gain,t=Vt.currentTime;e.cancelScheduledValues(t),e.setTargetAtTime(i*.055,t,.4),i>0&&e.setTargetAtTime(i*.016,t+4,2.5)}function ym(i=1){if(!Vt)return;let e=Vt.currentTime,t=gf(),n=Vt.createBiquadFilter(),s=Vt.createGain();t.playbackRate.value=.5,n.type="lowpass",n.frequency.setValueAtTime(260,e),n.frequency.exponentialRampToValueAtTime(90,e+3),s.gain.setValueAtTime(1e-4,e),[[.18,.75],[.42,.4],[.75,.62],[1.15,.3],[1.5,.42],[2.2,.14],[3.3,1e-4]].forEach(([r,o])=>s.gain.exponentialRampToValueAtTime(Math.max(1e-4,o*i),e+r)),t.connect(n),n.connect(s),s.connect(Zs),t.start(e,Math.random()*.5),t.stop(e+3.4)}function Xn(i,e,t,n,s,r=1){if(!Vt)return;let o=Vt.currentTime+i,a=gf(),l=Vt.createBiquadFilter(),u=Vt.createGain();l.type="bandpass",l.Q.value=r,l.frequency.setValueAtTime(n,o),l.frequency.exponentialRampToValueAtTime(s,o+e),u.gain.setValueAtTime(1e-4,o),u.gain.exponentialRampToValueAtTime(t,o+.015),u.gain.exponentialRampToValueAtTime(1e-4,o+e),a.connect(l),l.connect(u),u.connect(Zs),a.start(o,Math.random()*.5),a.stop(o+e+.02)}var $u=()=>{Xn(0,.7,.5,1800,500,.7),Xn(.08,.5,.25,3500,1200,.8)},xf=()=>{Lt(150,0,.55,.3,"sawtooth",.7),Lt(226,.02,.5,.14,"triangle",.7)},_f=()=>{Xn(0,.12,.7,900,300,2),Lt(120,0,.14,.4,"triangle",.5),Xn(.14,.08,.4,700,300,2)},vf=()=>{for(let i=0;i<4;i++)Xn(.45+i*.32,.12,.35,650,350,2)},yf=()=>{for(let i=0;i<6;i++)Xn(i*.07,.07,.35,i%2?2600:1700,i%2?1800:2600,5)},aa=()=>{Xn(0,.25,.4,400,1500,3),Lt(180,.02,.2,.35,"sine",2.6),Lt(520,.2,.12,.25,"triangle",1.5)},co=()=>{Lt(440,0,.16,.22,"triangle",.8),Lt(330,.15,.3,.22,"triangle",.7)},Mm=i=>{for(let e=0;e<i;e++)Lt(1500+e*379%900,.06+e*.07,.14,.12,"triangle")},Zu=i=>{for(let e=0;e<i;e++)Lt(1100-e*60,e*.11,.12,.2,"triangle");Lt(1320,i*.11+.05,.4,.25,"triangle"),Lt(1980,i*.11+.05,.35,.12)},Ju=()=>{Lt(190,0,.6,.12,"sawtooth",1.7),Xn(0,.5,.12,500,900,6)},Ku=()=>[1047,1319,1568,2093,2637,3136].forEach((i,e)=>Lt(i,.35+e*.07,.5,.13)),Qu=()=>{Lt(300,0,1.1,.25,"triangle",4),Lt(303,0,1.1,.15,"sine",4)},Sm=i=>{Lt(i?74:86,0,.13,.42,"sine",.55),Xn(0,.06,.1,420,200,1)},bm=()=>{for(let i=0;i<11;i++)Lt(170+i*9,i*.085,.07,.1+i*.018,"triangle",.7)},wm=()=>{Xn(0,.18,.5,700,2600,1.5),[784,988,1175,1568,1976,2349].forEach((i,e)=>Lt(i,.04+e*.055,.5,.15,"triangle"))},yr;function fl(i){if(!(!Vt||!yr&&i<.02)){if(!yr){let e=Vt.createOscillator(),t=Vt.createOscillator(),n=Vt.createGain(),s=Vt.createBiquadFilter(),r=Vt.createGain();e.type="sawtooth",e.frequency.value=128,t.frequency.value=7,n.gain.value=9,t.connect(n),n.connect(e.frequency),s.type="lowpass",s.frequency.value=620,r.gain.value=0,e.connect(s),s.connect(r),r.connect(Zs),e.start(),t.start(),yr={o:e,g:r,v:0}}Math.abs(i-yr.v)<.015&&(i>0||yr.v===0)||(yr.v=i,yr.g.gain.setTargetAtTime(i*.075,Vt.currentTime,.08),yr.o.frequency.setTargetAtTime(118+i*52,Vt.currentTime,.1))}}var Em=()=>{Lt(190,0,.5,.16,"sawtooth",1.9),Lt(196,.02,.5,.12,"triangle",1.9)},la=()=>[620,740,660,800,700,900].forEach((i,e)=>Lt(i,.18+e*.075,.09,.14,"triangle",1.25)),pl=()=>{Lt(120,0,.4,.26,"sawtooth",1.8),Lt(300,.3,.22,.2,"triangle",.6),Lt(180,.46,.25,.22,"triangle",1.7)},Tm=()=>Lt(900,0,.75,.2,"triangle",.3),Mf=()=>Lt(330,0,.22,.24,"triangle",2.1),Am=()=>{Xn(0,.07,.6,1600,500,1),Lt(700,0,.09,.3,"triangle",.4)},ju=()=>{Lt(380,0,.35,.2,"sine",1.9),Xn(0,.2,.12,900,2200,1)},eh=()=>{vf(),Lt(294,.5,.28,.22,"triangle",1.25),Lt(392,.85,.5,.24,"triangle",.85)},Rm=()=>{Xn(0,.9,.35,1500,420,1.6),Lt(250,0,.6,.12,"sawtooth",.6)},Ks=()=>{Lt(210,0,.32,.3,"triangle",2.4),Lt(330,.16,.22,.2,"sine",1.7)},Sf=(i,e)=>{if(i){Xn(0,2.5,.2*e,130,240,2.5);for(let t=0;t<12;t++)Lt(50+t*1.2,.15+t*.17,.15,.15*e,"sawtooth",.85)}else Xn(0,1.7,.14*e,640,230,1.2),Lt(420,.1,1.2,.025*e,"sine",.6)},Cm=i=>{Xn(0,.5+.1*i,.1+.07*i,380+90*i,800+260*i,2.2),Lt(130+26*i,0,.45+.1*i,.07+.035*i,"sawtooth",1.45)},Pm=()=>{Xn(0,.1,.45,2600,3800,1.5),Xn(.1,1.5,.75,1500,210,.7),Lt(210,.1,.55,.3,"sawtooth",.4),Lt(105,.12,.7,.3,"triangle",.45)},bf=i=>Xn(0,.45,.34*i,300,1500,1.1),Im=()=>{Xn(0,.07,.7,1500,900,.9),Lt(520,.05,.12,.2,"triangle",1.6)},Lm=()=>{Lt(150,0,.7,.13,"sawtooth",1.9),Lt(230,.55,.3,.16,"triangle",1.5)},wf=()=>{Lt(880,0,.12,.2,"triangle",1.3),Lt(1320,.11,.4,.22,"triangle")};var{min:EM,max:Xi,abs:Ps,sin:pn,cos:Ef,exp:Af,floor:Dm,atan2:TM,PI:gi}=Math,Is=(i,e,t)=>i<e?e:i>t?t:i,ua=(i,e,t)=>i+(e-i)*t,Tf=(i,e)=>1-Af(-i*e),Sr=i=>(i=Is(i,0,1),i*i*(3-2*i)),uo=(i=0,e=0,t=0)=>new ie(i,e,t);function Nm({scene:i,M:e,blob:t,G:n,act:s,X:r,Z:o,seen:a,camera:l,next:u,onward:d,met:g}){let f=new dt;i.add(f);let x=nt({lump:.55,freq:.45,round:!0}),_=nt({lump:.4,freq:.6,round:!0}),y=(Le,ve,tt)=>{let Ye=new ut(Le,ve);return Ye.frustumCulled=!1,tt.add(Ye),Ye},h=new kn(1,1);h.rotateX(-gi/2);let c=Le=>{let ve=y(h,Nn(t,Le),f);return ve.renderOrder=-3,ve.position.y=.07,ve},v=1.3,w=4.5,S=new dt;S.rotation.order="YXZ",S.scale.setScalar(v),f.add(S),y(Ct(e.beeBody),x,S);let M=Ct(e.beeWing),b=[0,1].map(Le=>{let ve=y(M,_,S);return ve.position.set(Le?-.42:.42,.74,0),ve}),m=c(.95),E=uo(),T=uo(),P=uo(),U=uo(),H=uo(),D=null;function I(Le,ve){let tt=n.mode==="title",Ye=tt?Kr[0]:u(Kr,30);if(S.visible=m.visible=!!Ye&&(tt||Ps(Ye.at-n.run)<a()),!S.visible)return D=null,0;(!D||D.b!==Ye)&&(D={b:Ye,lock:null,how:null,t:0,said:!1},E.set(r(Ye.at)+Ye.side*7,5,o(Ye.at+1))),P.copy(E);let vt=Ye.side,bt=Ye.at-n.run,W=(bt-w)/Xi(n.speed,4),Gt=3.5,mt=gi,Nt=0,Te=0;if(tt)U.set(.64+.03*pn(ve*.7),.36+.05*pn(ve*1.9),.5).unproject(l).sub(l.position).normalize().multiplyScalar(17).add(l.position),U.distanceTo(E)>8&&E.copy(U),Gt=7,mt=TM(E.x-l.position.x,E.z-l.position.z)+.35*pn(ve*.8),Nt=.14*pn(ve*2.6);else if(D.how){let q=D.t+=Le;if(D.how==="fed"&&q<2.6){let re=q-D.wait,Ie=Xi(n.run+9,Ye.at-14);U.set(r(Ie)+vt*3.2+(re>0?1.7*pn(re*5.2):0),4.4+(re>0?1.4*(1-Ef(re*5.2)):0),o(Ie)),Gt=re>0?9:6,Nt=re>0?.4*pn(re*11):0}else if(D.how==="hit"&&q<1.9){let re=Sr(q/.7),Ie=n.run+w+.2+8.3*re;U.set(r(Ie)+ua(D.lock,n.o*.4+3.4*pn(q*4.4),re),2+2.8*Sr(q/.45)+.6*re*pn(q*8),o(Ie+1.5*re*Ef(q*4.4))),Gt=60,Nt=.55*pn(q*4.4+1.5)}else if(D.how==="miss"&&q<.8){let re=D.lock-n.o;U.set(r(Ye.at)+D.lock+(re<0?-1:1)*Xi(0,2.75-Ps(re)),1.15,o(Ye.at)),Gt=14,mt=gi+q*9,Nt=.4*pn(q*20)}else U.set(r(Xi(Ye.at,n.run+16))+vt*26,15,o(Xi(Ye.at,n.run+16))),Gt=1.7,mt=vt>0?-gi/2:gi/2}else if(n.riding||!d()||g.has(Ye)){D.lock=null,D.said=!1;let q=Sr((26-bt)/14);U.set(r(Ye.at)+vt*ua(6.6,4.6,q)+.6*pn(ve*3),5+.5*q+.4*pn(ve*2.3),o(Ye.at+1)),Nt=.3*q*pn(ve*7)}else if(W>2.5)U.set(r(Ye.at)+vt*(6.4+.9*pn(ve*.9)),5+.45*pn(ve*2),o(Ye.at+1));else if(W>.95){D.said||(D.said=!0,Em());let q=Sr((2.5-W)/.9);U.set(r(Ye.at)+ua(vt*6.4,n.o*.7+vt*1.6,q),5.2+1.7*q+.25*pn(ve*9),o(Ye.at+1)),Gt=5,Nt=.28*q*pn(ve*13),Te=-.25*q}else{D.lock===null&&(D.lock=Is(n.o+n.vo*.12,-6.5,6.5),H.copy(E),H.z-=o(Ye.at));let q=Is((.95-W)/.95,0,1),re=q*q*(2.2-1.2*q);if(U.set(ua(H.x,r(Ye.at)+D.lock,Sr(q*1.15)),ua(H.y,2,re),o(Ye.at)+ua(H.z,0,q)),Gt=60,Te=-.75*pn(EM(1,q*1.2)*gi),bt<w+.1){let Ie=Ps(n.o-D.lock)<2.3?"hit":"miss";g.add(Ye),D.how=Ie,D.t=0,Ie==="hit"?(s.spill(),s.hop(3),n.shock=.9,s.slow(8,.4),s.count("bee")):(s.puffs(U.set(r(Ye.at)+D.lock,.3,o(Ye.at)),7),Wi(),s.count("beemiss")),U.copy(E)}}E.lerp(U,Tf(Gt,Le));let Ft=Is((E.x-P.x)/Xi(Le,.001)*.05,-.6,.6);S.position.copy(E);let et=(mt-S.rotation.y)%(2*gi);et>gi&&(et-=2*gi),et<-gi&&(et+=2*gi);let je=Tf(8,Le);S.rotation.y+=et*je,S.rotation.z+=(Nt+Ft-S.rotation.z)*je,S.rotation.x+=(Te-S.rotation.x)*je;let L=.3+.62*pn(ve*47);b[0].rotation.z=L,b[1].rotation.z=gi-L;let A=E.y/In[1],J=Is(4.4-E.y*.3,1.6,3.8);return m.position.x=E.x-In[0]*A*.5,m.position.z=E.z-In[2]*A*.5,m.scale.set(J,1,J),tt?0:Is(1.15-Ps(bt)/34,0,1)*(D.lock!==null&&!D.how?1.4:1)}let N=8,Y=1.16,F=1.12,X=new dt;f.add(X);let V=["#f58cc2","#a67be2","#5ea9ee"].map(Le=>Ct(as(e.grubSeg,"grub",Le))),z=y(Ct(as(e.grubHead,"grub","#f58cc2")),_,X),oe=(Le,ve,tt)=>{let Ye=new Bi(Le,ve,tt);return Ye.frustumCulled=!1,X.add(Ye),Ye};z.rotation.order="YXZ";let ce=V.map(Le=>oe(Le,_,3)),be=oe(h,Nn(t,.8),N+1),Q=Array.from({length:N+1},(Le,ve)=>({row:ve?ce[ve%3]:null,at:Dm((ve-1)/3),sq:0,v:0,x:0,y:0})),_e=new an,Ee=new Dn,Ne=uo(),K=uo(0,1,0);be.renderOrder=-3,ce.forEach((Le,ve)=>{Le.count=Q.filter(tt=>tt.row===Le).length});let p=null,ge=.7;function de(Le,ve){let tt=n.mode==="title",Ye=tt?null:u(Qr,24);if(X.visible=!!Ye&&Ps(Ye.at-n.run)<a(),!X.visible){p=null;return}if(!p||p.g!==Ye){p={g:Ye,o:-8.5,over:null,t:0,shy:0,f:n.f};for(let J of Q)J.sq=J.v=0}let vt=Ye.dir,bt=(n.run-Ye.at)*n.f,W=-bt/Xi(n.speed,4);p.f!==n.f&&!(n.turn>0)&&(p.f=n.f,Ps(bt)>5&&(p.over=null,p.t=0));let Gt=Qr.indexOf(Ye),mt=0;n.f<0?mt=bt>8||p.o>ge+.4?1.6:0:bt<-9?mt=Is((ge-p.o)/Xi(W-.7,.15),0,2.4):bt>8&&(mt=1.6),p.o+=mt*Le,p.over===null&&bt>-4.6&&(p.over=!n.riding&&vt*n.o<p.o+2&&vt*n.o>p.o-11,p.over||s.count("dodge")),p.over&&p.t===0?bt<-2.2?(n.y=Xi(n.y,.75*Sr((bt+4.6)/2.4)),n.vy=0,n.nose=.42):(p.t=.001,n.y=Xi(n.y,.75),n.vy=6.6,n.nose=0,s.party(1.1),Ks(),la(),s.count("bounce")):p.t>0&&(p.t+=Le);let Nt=p.over===!1&&bt>-8&&bt<5?Xi(0,p.o+2.1-vt*n.o):0;p.shy+=(Nt-p.shy)*Tf(14,Le);let Te=ve*5.2,Ft=Is(mt,0,1),et=p.t>0?Af(-p.t*1.6):0,je=o(Ye.at),L=r(Ye.at);Q.forEach((J,q)=>{let re=p.o-p.shy*Af(-q*.5)-(q?1.36+(q-1)*Y:0)-.1*pn(Te-q*.8)*Ft,Ie=L+vt*re,Ve=p.over&&bt>-3.4&&bt<2.8&&Ps(vt*re-n.o)<1.7?.42*Sr((bt+3.4)/1.6):0;J.v+=((Ve-J.sq)*260-J.v*11)*Le,J.sq+=J.v*Le;let ae=Is(J.sq,-.25,.5),ue=je+.45*pn(q*.75+.6)*(q?1:0),Ge=.16*Xi(0,pn(Te-q*.8))*Ft+et*.3*Ps(pn(p.t*13-q*.7));J.x=Ie,J.y=Ge,Ne.set(F*(1+ae*.55),F*(1-ae),F*(1+ae*.55)),J.row?J.row.setMatrixAt(J.at,_e.compose(T.set(Ie,Ge,ue),Ee.setFromAxisAngle(K,-vt*gi/2),Ne)):(z.position.set(Ie,Ge,ue),z.scale.copy(Ne)),be.setMatrixAt(q,_e.compose(T.set(Ie-.35,.07,ue-.2),Ee.identity(),Ne.set(q?2.5:2.9,1,q?2.4:2.8)))});for(let J of[...ce,be])J.instanceMatrix.needsUpdate=!0;let A=Sr((bt+24)/12)*(bt<6?1:0);z.rotation.y=-vt*gi/2*(1-A)+-vt*gi*.92*A,z.rotation.x=.1*pn(ve*2.3)*Ft,z.rotation.z=et*.25*pn(p.t*12),!(!n.riding||bt<-3||bt>3||p.t)&&(p.t=.001,la())}let Re=58,Ze=["#f58cc2","#5ea9ee","#ffb04a"].map(Le=>Ct(as(e.flutter,"flutter",Le))),ze=Ct(e.flutterBody),He=[0,1,2].map(Le=>{let ve=new dt,tt=[0,1].map(()=>y(Ze[Le%3],_,ve));return y(ze,_,ve),ve.rotation.order="YXZ",f.add(ve),tt[0].position.x=.05,tt[1].position.x=-.05,{g:ve,w:tt,shade:c(.6)}}),_t=(Le,ve)=>{let tt=pn(Le*91.7+ve*47.3)*9301.7;return tt-Dm(tt)};function sn(Le,ve){let tt=n.mode==="title"||n.back?130:8,Ye=Math.ceil((n.s-tt)/Re),vt=gt.uWet.value>0;He.forEach((bt,W)=>{let Gt=Ye+((W-Ye)%3+3)%3,mt=(Gt%11+11)%11,Nt=Gt*Re;if(bt.g.visible=bt.shade.visible=!vt&&Ps(Nt-n.s)<a(),!bt.g.visible)return;let Te=ve*.7+mt*2,Ft=Gt%2?1:-1,et=kt(Nt)+Ft*(8.6+1.2*_t(mt,1))+1.7*pn(Te),je=3.4+1.6*_t(mt,2)+.7*pn(Te*2.1)+.12*pn(ve*15+W),L=-Nt+1.7*Ef(Te*.8),A=.95*Ps(pn(ve*8.5+W*1.3))+.12;bt.g.position.set(et,je,L),bt.g.rotation.set(.5,Te*.6+mt,.2*pn(Te)),bt.g.scale.setScalar(1.15),bt.w[0].rotation.z=A,bt.w[1].rotation.z=gi-A,bt.shade.position.set(et-In[0]*je*.6,.07,L-In[2]*je*.6),bt.shade.scale.set(1.5,1,1.5)})}return{root:f,step(Le,ve){let tt=I(Le,ve);de(Le,ve),sn(Le,ve),fl(tt)},fresh(){D=p=null,fl(0)},hungry(Le){let ve=D&&!D.how&&!g.has(D.b)&&S.visible?D.b:null,tt=ve?(ve.at-n.run-w)/Xi(n.speed,4):9;return tt<Le&&tt>.12?ve:null},feed(Le){D.how="fed",D.t=0,D.wait=Le},mouth(Le){return Le.set(E.x,E.y-.5,E.z)},shift(Le){E.z+=Le},drift(Le){return Qr.forEach((ve,tt)=>{let Ye=ve.at-n.run;Ye<34&&Ye>-5&&(Le=n.plan.grub===tt?Is(Le,-1,0)*ve.dir:ve.dir*5.6)}),Kr.forEach(ve=>{let tt=ve.at-n.run;tt<24&&tt>-3&&(Le=0)}),Le},showAll(Le){for(let ve of f.children)ve.visible=Le},test:{get fly(){return D},get walk(){return p},bee:S,parts:Q,p:E}}}var{min:ho,max:bi,abs:Pi,sin:hn,cos:Ls,exp:Cf,floor:Rf,atan2:Um,PI:br,random:qn,hypot:Fm}=Math,th=qt*2+$s,Ds=(i,e,t)=>i<e?e:i>t?t:i,wr=(i,e,t)=>i+(e-i)*t,cs=(i,e)=>1-Cf(-i*e),us=i=>(i=Ds(i,0,1),i*i*(3-2*i)),Er=(i=0,e=0,t=0)=>new ie(i,e,t),Pf=2.1;function Om({scene:i,M:e,blob:t,sheet:n,geo:s,G:r,act:o,X:a,Z:l,seen:u,camera:d,next:g,onward:f,met:x}){let _=new dt;i.add(_);let y=nt({lump:.42,freq:.55,round:!0}),h=nt({lump:.5,freq:.13,round:!0}),c=($,xe,le)=>{let Pe=new ut(typeof $=="string"?Ct(e[$]):$,xe);return Pe.frustumCulled=!1,le.add(Pe),Pe},v=new kn(1,1);v.rotateX(-br/2);let w=($,xe,le,Pe=_)=>{let k=new Bi($,xe,le);return k.frustumCulled=!1,Pe.add(k),k},S=$=>{let xe=nl[$],le=12,Pe=new kn(xe*2,xe*2,le,le),k=Object.keys(nl).indexOf($),G=Pe.attributes.uv;Pe.rotateX(-br/2);for(let he=0;he<G.count;he++)G.setXY(he,(k%4+G.getX(he))/4,(3-Rf(k/4)+G.getY(he))/4);let te=c(Pe,Nn(n,.6),_);return te.position.y=.06,te.renderOrder=-4,te},M=new an,b=new Dn,m=new Ei,E=Er(),T=Er(),P=Er(),U=()=>r.mode==="collect"||r.mode==="both",H=($,xe)=>{let le=hn($*91.7+xe*47.3)*9301.7;return le-Rf(le)},D=($,xe,le,Pe,k,G,te=0,he=0,De=0)=>$.setMatrixAt(xe,M.compose(T.set(le,Pe,k),b.setFromEuler(m.set(te,he,De)),E.set(G,G,G))),I=44,N=["#46a04a","#7dc84c"].map($=>w(Ct(as(e.jungleLeaf,"jungle",$)),y,I/2)),Y=Array.from({length:I},()=>({t:9,life:1}));function F($,xe,le,Pe,k,G,te=0){for(let he of Y){if(!$)break;if(he.t<he.life)continue;$--;let De=qn()*6.283;Object.assign(he,{t:0,life:1.1+qn()*.8,x:xe+(qn()-.5)*k,y:le+(qn()-.5)*k*.6,z:Pe+(qn()-.5)*2,vx:Ls(De)*G,vy:G*(.3+qn()*.7),vz:hn(De)*G+te,r:qn()*6,w:(qn()-.5)*12,k:.32+qn()*.3,fall:te?1.5:7})}}function X($){let xe=[0,0];Y.forEach((le,Pe)=>{if(le.t+=$,le.t>=le.life)return;le.vy-=le.fall*$,le.vx*=Cf(-.8*$),le.x+=le.vx*$,le.y=bi(.1,le.y+le.vy*$),le.z+=le.vz*$,le.r+=le.w*$;let k=Pe%2;D(N[k],xe[k]++,le.x,le.y,le.z,le.k*ho(1,le.t*8,(le.life-le.t)*4),le.r,le.r*.7,le.r*.4)}),N.forEach((le,Pe)=>{le.count=xe[Pe],le.visible=xe[Pe]>0,le.instanceMatrix.needsUpdate=!0})}let V={p:0,swell:0,wind:0},z=null;function oe($){let xe=V.p%1;V.p+=$/6.8;let le=V.p%1,Pe=le<.42?us(le/.42):1-us((le-.5)/.42),k=th-r.run,G=r.mode==="title"?.35:us((170-k)/95),te=r.mode==="title"?.35:.35+.65*us((190-k)/150);!(z&&z.big>0)&&Te.wake<.2&&(le<xe&&Sf(!0,te),xe<.5&&le>=.5&&Sf(!1,te));let he=z?z.big:0;V.swell+=(he-V.swell)*cs(he>V.swell?3:9,$),V.wind+=((z?z.wind:0)-V.wind)*cs(z&&z.wind>0?14:3,$),gt.uHeave.value.set((.75+1.75*Pe)*(1-.8*G)+1.5*V.swell,0,.0028,V.wind*(1+.13*hn(gt.uTime.value*11)))}let ce=1.12,be=-1.7,Q=($,xe)=>{let le=new dt,Pe=new dt;_.add(le),le.scale.setScalar($),le.add(Pe),c(Ct(xe?xe(e.walker):e.walker),y,Pe);let k=new dt;k.position.set(0,2.9,.93),Pe.add(k);let G=c("walkerEyes",y,k),te=c("walkerLids",y,k),he=[-.5,.5].map(Oe=>{let at=c("walkerLeg",y,le);return at.position.x=Oe,at}),De=[-1,1].map(Oe=>{let at=c(Ct(xe?xe(e.walkerArm):e.walkerArm),y,Pe);return at.position.set(Oe*.82,2.95,.15),at.rotation.y=Oe<0?br:0,at});return{g:le,body:Pe,eyes:G,lids:te,legs:he,arms:De,size:$,shade:S("walker"),up:0,vu:0,eye:0,raise:[0,0]}},_e=$=>{let xe=$.col.slice();for(let le=0;le<xe.length;le+=4){let[Pe,k,G]=[xe[le],xe[le+1],xe[le+2]];if(k>Pe*1.15&&k>110){let te=Ds((Pe-40)/75,0,1);xe[le]=wr(214,255,te),xe[le+1]=wr(96,146,te),xe[le+2]=wr(190,214,te)}}return{...$,col:xe}},Ee=Q(ce,null),Ne=Q(.52,_e),K=null,p=new dt,ge=nt({lump:.5,freq:.62,glow:.1});_.add(p),[[0,.52,0],[-.52,.12,.16],[.52,.12,.1]].forEach(([$,xe,le],Pe)=>{let k=c(s.coin,ge,p);k.position.set($,xe,le),k.rotation.z=[0,.35,-.35][Pe]});let de=0;function Re($,xe,le,Pe,k,G,te,he,De,Oe,at){$.vu+=(((he?1:0)-$.up)*150-$.vu*11)*De,$.up+=$.vu*De,$.eye+=((he?1:0)-$.eye)*cs(11,De);let rt=Ds($.vu*.035,-.12,.12),fe=hn(Oe*.9+$.size*9)>.988;$.g.position.set(xe,Pe,le),$.g.rotation.y=k,$.body.position.y=$.up+.1*Pi(hn(te))*G,$.body.rotation.z=.09*hn(te)*G+.02*hn(Oe*1.1),$.body.scale.set(1-rt*.5,1+rt,1-rt*.5),$.eyes.visible=$.eye>.15&&!fe,$.eyes.scale.set(1,bi(.12,$.eye),1),$.lids.visible=!$.eyes.visible,$.legs.forEach((Se,yt)=>{let ct=te+yt*br;Se.position.y=$.up+bi(0,Ls(ct))*.22*G,Se.rotation.x=hn(ct)*.55*G,Se.visible=$.up>.05}),$.arms.forEach((Se,yt)=>{let ct=at&&at[0]===(yt?1:-1)?at[1]:0;$.raise[yt]+=(ct-$.raise[yt])*cs(12,De),Se.rotation.z=-1.25+.25*hn(te+yt*br)*G+$.raise[yt]}),$.shade.position.set(xe,.06,le),$.shade.scale.setScalar($.size*(1-ho(.5,Pe*.08)))}function Ze($,xe){let le=r.mode==="title"?null:g(eo,26),Pe=!!le&&Pi(le.at-r.run)<u();for(let Wt of[Ee,Ne])Wt.g.visible=Wt.shade.visible=Pe;if(!Pe){K=null,de=0,p.visible=!1;return}if(!K||K.g!==le){K={g:le,o:-11,y:0,vy:0,how:null,five:!1,said:!1,stride:0,f:r.f,calm:0,aside:0};for(let Wt of[Ee,Ne])Wt.up=Wt.vu=Wt.eye=0}let k=le.dir,G=(r.run-le.at)*r.f,te=-G/bi(r.speed,4),he=G>-54||K.said;he&&!K.said&&(K.said=!0,Lm()),K.f!==r.f&&!(r.turn>0)&&(K.f=r.f,Pi(G)>7&&(K.how=null,K.five=!1));let De=0;K.how==="bump"?De=Ds((K.aside-K.o)*9,-15,15):Ee.up>.8&&(De=r.f<0||G>6?K.o<12.5?2.4:0:G<-6.5?Ds((be-K.o)/bi(te-.6,.15),0,3.6):0),K.o+=De*$,K.stride+=(2+ho(9,Pi(De))*2.2)*$*(Pi(De)>.05?1:0);let Oe=k*r.o,at=Oe>K.o+2.3||Oe<K.o-5.6,rt=f()&&!r.riding&&(!x.has(le)||K.five);K.calm=bi(0,(K.calm||0)-$),!K.how&&G>-5&&(K.how="pass",at&&rt&&!K.five&&o.count("dodge")),!U()&&K.how==="pass"&&at&&rt&&!K.five&&G<-1&&(K.five=!0,x.add(le)),he&&[[0,0,r.riding?2.7:2.15],[-3.5,1.1,r.riding?2.3:1.7]].forEach(([Wt,R,O])=>{let se=Oe-(K.o+Wt),ee=-3.6-R*r.f-(r.riding?.6:0),ne=se<0?-1:1;if(!(Pi(se)>=O||K.y>2||G<ee||G>2.4)){if(G>-1.6){r.o+=k*ne*(O-Pi(se))*cs(16,$),r.vo*k*ne<0&&(r.vo=0);return}K.calm>0||(K.calm=.7,K.how="bump",K.five=!1,K.aside=r.f<0?bi(K.o,Oe+8):ho(K.o-2,Oe-4.6),K.vy=7.5,Ee.vu-=7,Ne.vu-=7,o.bump(),F(16,a(le.at)+k*K.o,4.6,l(le.at)+1.5*r.f,4,4),x.has(le)||o.spill(),x.add(le),la(),o.count("bump"))}}),(K.vy||K.y>0)&&(K.vy-=25*$,K.y+=K.vy*$,K.y<=0&&(K.y=K.vy=0,Ee.vu-=5,Ne.vu-=5,Wi())),K.five&&!K.done&&G>-.8&&(K.done=!0,o.hand(P),F(9,P.x,P.y,P.z,.8,3.4),Im(),o.treat(p.position,3),o.party(1.1),o.count("five"),Ee.vu+=6,Ne.vu+=7);let fe=Ds(Pi(De),0,1),Se=us((G+26)/16)*(G<5?1:0),yt=k*wr(.95,.12,Se)*(fe||Se?1:.3),ct=he&&Ee.up>.6&&G<1.6&&!r.riding&&f()&&K.how!=="bump",xt=ct?[k,K.five&&G>-3.4?.36:1.15+.12*hn(xe*8)]:G>0&&G<14?[k,1.7+.35*hn(xe*9)]:null,It=a(le.at)+k*K.o,jt=l(le.at);Re(Ee,It,jt,K.y,yt,fe,K.stride,he,$,xe,xt);let Qt=ct&&!K.done&&(K.five||!x.has(le));if(de+=((Qt?1:0)-de)*cs(Qt?9:30,$),p.visible=de>.03,p.visible){let Wt=Ee.arms[k>0?1:0];Wt.updateWorldMatrix(!0,!1),Wt.localToWorld(p.position.set(2,1.25,0)),p.position.y+=.35,p.position.z+=.65,p.rotation.set(0,.5*hn(xe*2.2),.05*hn(xe*3)),p.scale.setScalar(1.5*de)}let Xt=K.o-3.5,Kt=K.o>-10.9?fe:0;Re(Ne,a(le.at)+k*Xt,jt+1.1,K.y*.8+.22*Pi(hn(K.stride*1.9))*Kt,yt,Kt,K.stride*1.9,he&&G>-48,$,xe+1,G>-20&&G<14?[k,1.6+.4*hn(xe*11)]:null)}let ze=[Er(),Er(),Er(),Er()],He=new dt;_.add(He),c("crocTail",nt({lump:.5,freq:.3,round:!0,neck:ze}),He);let _t=9,sn=w(v,Nn(t,.62),_t);sn.renderOrder=-3;let Le=17.5,ve=null,tt=Er();function Ye($,xe){let le=r.mode==="title"?null:g(to,26),Pe=!!le&&Pi(le.at-r.run)<u();if(He.visible=sn.visible=Pe,!Pe){ve=null;return}(!ve||ve.q!==le)&&(ve={q:le,how:null,phi:1.1,h:1.2,jump:!1,n:0});let k=le.side,G=(r.run-le.at)*r.f,te=-G/bi(r.speed,4),he=f()&&!ve.how&&!x.has(le),De=.55,Oe=17.8;ve.jump&&he&&o.hang(te);let at=(ve.how?-1:1)*(1.1+.1*hn(xe*1.3)),rt=1.1+.45*hn(xe*1.9),fe=4,Se=3.2,yt=k*r.o>-1.7;if(he&&te<3.6&&te>De){let jt=(3.6-te)*2.75;at=1-.42*(.5-.5*Ls(jt)),rt=5+.5*hn(jt),Se=6.4,fe=7;let Qt=Rf(jt/br);Qt>ve.n&&(ve.n=Qt,Qt%2&&bf(.5))}else if((he||ve.how)&&te<=De&&te>-De){ve.sung||(ve.sung=!0,bf(1));let jt=(De-te)/(2*De);at=wr(1,-1,us(jt)),rt=wr(4.4,r.riding?.9:U()&&(yt||ve.jump)?2.75:1.35,us(jt*2.6)),Se=4.6,fe=40}he&&r.riding&&te<.36&&(ve.leap||(ve.leap=!0,o.hop(6.6))),he&&te<.03&&(x.add(le),r.riding?ve.how="over":ve.jump?(ve.how="over",o.mateHead(P),o.treat(P.setY(P.y-1),3),o.party(1.2),o.count("over")):yt?(ve.how="swish",r.whirl=1.5,o.spill(),o.hop(4.6),o.slow(5,1),r.shock=1.3,Ks(),Qu(),o.count("swish")):(ve.how="miss",o.count("missed")));let ct=cs(fe,$);ve.phi+=(at-ve.phi)*ct,ve.h+=(rt-ve.h)*ct,ve.arch=(ve.arch??Se)+(Se-(ve.arch??Se))*cs(fe,$);let xt=ve.phi,It=.1*hn(xe*2.1);He.position.set(a(le.at)+k*Le,0,l(le.at)),He.rotation.y=k*br/2,ze[0].set(0,-.2,0),ze[1].set(k*hn(xt*.35)*Oe*.3,ve.arch,-Ls(xt*.35)*Oe*.3),ze[2].set(k*hn(xt*.75+It)*Oe*.72,ve.arch*.75+ve.h*.4,-Ls(xt*.75+It)*Oe*.72),ze[3].set(k*hn(xt)*Oe,ve.h,-Ls(xt)*Oe);for(let jt=0;jt<_t;jt++){let Qt=(jt+.5)/_t,Xt=1-Qt;tt.set(0,0,0).addScaledVector(ze[0],Xt*Xt*Xt).addScaledVector(ze[1],3*Xt*Xt*Qt).addScaledVector(ze[2],3*Xt*Qt*Qt).addScaledVector(ze[3],Qt*Qt*Qt);let Kt=He.position.x+k*tt.z,Wt=He.position.z-k*tt.x,R=tt.y/In[1],O=wr(4.2,2,Qt)*(1+tt.y*.05);sn.setMatrixAt(jt,M.compose(T.set(Kt-In[0]*R*.6,.075,Wt-In[2]*R*.6),b.identity(),E.set(O,1,O)))}sn.instanceMatrix.needsUpdate=!0}let vt=new dt;_.add(vt);let bt=[[-1.1,.9,1],[1.2,.5,.85],[.1,-.6,1.1],[.2,1.9,.7]].map(([$,xe,le])=>{let Pe=c("curl",nt({lump:.4,freq:.6,round:!0,glow:.16}),vt);return Pe.position.set($,xe,0),Pe.scale.setScalar(le),Pe}),W=c(v,Nn(t,.7),_);W.renderOrder=-3,W.position.y=.07;let Gt=c(s.hatBush,y,_),mt={t:9};function Nt($,xe){let le=r.mode==="title"?null:g(cl,24);if(Gt.visible=mt.t<2,Gt.visible){let Oe=mt.t+=$,at=ho(1,Oe/1.7);Gt.position.set(mt.x+mt.s*4.5*at,mt.y+5.5*Oe-2.2*Oe*Oe,mt.z+(4+9*Oe)*Oe),Gt.rotation.set(Oe*5,Oe*7,Oe*3),Gt.scale.setScalar(ho(1,(2-Oe)*4))}if(!le||Pi(le.at-r.run)>110){z=null,vt.visible=W.visible=!1;return}(!z||z.q!==le)&&(z={q:le,n:0,big:0,wind:0,how:null,held:!1,lock:null,t:0});let Pe=z,k=(le.at-r.run)/bi(r.speed,4);if(f()&&!Pe.how&&!x.has(le)){for(let[Oe,at,rt]of[[1,5,.35],[2,3.9,.65],[3,2.8,1]])k<at&&Pe.n<Oe&&(Pe.n=Oe,Pe.big=rt,Pe.wind=-.35*Oe,Cm(Oe));k<1.55&&Pe.n===3&&(Pe.n=4,Pe.big=0,Pe.wind=1.5,Pe.t=0,r.quake=1,Pm(),ae.wake=3,Pe.lock=Ds(r.o+r.vo*.15,-6,6)),Pe.n<4&&Pe.n>1&&qn()<$*9*Pe.n&&F(1,a(r.run+8)+(qn()-.5)*22,2+qn()*4,l(r.run+4+qn()*16),1,.6,-13),Pe.n===4&&k<.02&&(Pe.how=r.riding?"pass":Pi(r.o-Pe.lock)>2.7?"miss":Pe.held?"held":"blown",x.add(le),Pe.how==="held"?(o.mateHead(P),o.treat(P.setY(P.y+.8),3),o.party(1.2),la(),o.count("held")):Pe.how==="blown"?(o.mateHead(P),r.shock=1.4,o.slow(5,.9),F(8,P.x,P.y,P.z,2,3),co(),r.hat?(Gt.geometry=s[r.hat],Object.assign(mt,{t:0,x:P.x,y:P.y,z:P.z,s:r.o>0?-1:1}),r.hat=null,r.lost=!0,o.count("hat")):o.count("blown")):o.count("miss"))}else!Pe.how&&Pe.n<4&&(Pe.n=0,Pe.big=Pe.wind=0);if(Pe.n===4&&(Pe.t+=$,Pe.wind=1.5*Cf(-bi(0,Pe.t-.9)*2.4),Pe.t<1.5)){for(let Oe=0;Oe<2;Oe++)if(qn()<.55){let at=34+qn()*14;F(1,a(r.run+at)+(qn()-.5)*26,1+qn()*5,l(r.run+at),1,1.2,30+qn()*10)}}let te=Pe.n===4?Pe.how?Pe.t0=(Pe.t0??0)-$*34:k*(bi(r.speed,4)+24):99;if(vt.visible=W.visible=Pe.n===4&&te>-22&&te<60&&Pe.lock!==null,!vt.visible)return;let he=r.run+te,De=ho(1,Pe.t*5);vt.position.set(a(he)+Pe.lock,1.75+.15*hn(xe*17),l(he)),vt.scale.setScalar(1.25*De),bt.forEach((Oe,at)=>{Oe.rotation.z=-xe*(9+at*2)+at}),W.position.x=vt.position.x,W.position.z=vt.position.z,W.scale.set(5*De,1,3.4*De),qn()<$*26&&F(1,vt.position.x,1.6,vt.position.z,3,2,20)}let Te={wake:0,look:[0,0],lids:[.42,.42]},Ft=new dt;_.add(Ft);let et=c("crocFace",h,Ft),je=c("crocFaceFar",h,Ft),L=S("crocFace"),A=.46,J=nt({lump:.18,freq:.3,round:!0,glow:.06}),q=[-5.1,5.1].map($=>{let xe=new dt;xe.position.set($,6.7,-4.6),Ft.add(xe);let le=c("crocEye",J,xe),Pe=c("crocLid",h,xe);return le.rotation.order="YXZ",{g:xe,ball:le,lid:Pe,open:0,v:0}}),re=w(Ct(e.zed),nt({lump:.4,freq:.6,round:!0,glow:.22}),3);function Ie($,xe){let le=th-r.run,Pe=r.mode!=="title"&&le<u();if(Ft.visible=L.visible=re.visible=Pe,!Pe){Te.wake=0;return}let k=a(th),G=l(th)-cf,te=r.chestT||0,he=r.stage;et.visible=le<90,je.visible=!et.visible,Ft.position.set(k,0,G),L.position.set(k,.06,G),Ft.scale.set(1,1+.018*hn(V.p*2*br-.6),1);let De=0,Oe=0;if(he==="go")De=le<46&&le>27?.34:0;else if(he==="chest")De=te>2&&te%4>2.9?.3:0;else if(he==="open")De=te<.8?0:1,te>2.05&&te<2.4&&(De=0),te>.8&&te<.8+$*1.5&&Ju(),te>2.05&&te<2.05+$*1.5&&wf();else if(he==="end"){let rt=(te+.6)%5;De=rt>4.4&&rt<4.7?0:.85,rt>4.4&&rt-$<=4.4&&wf()}else he==="leap"&&(De=te<2.7?1:0,Oe=te<2.6?1:0);let at=he==="open"?te>.7:he==="end"||he==="leap"&&te<2.7;Te.wake+=((at?1:0)-Te.wake)*cs(5,$),he==="open"&&te>.6&&!Te.told&&(Te.told=!0,ae.wake=6),he==="go"&&(Te.told=!1),P.set(a(r.run)+r.o,1.6,l(r.run)),q.forEach((rt,fe)=>{let Se=fe?De:Oe;rt.v+=((Se-rt.open)*190-rt.v*22)*$,rt.open+=rt.v*$,rt.lid.rotation.x=wr(A,-.72,Ds(rt.open,0,1.1));let yt=P.x-(k+rt.g.position.x),ct=P.y-6.7,xt=P.z-(G-4.6),It=Ds(Um(yt,xt),-.45,.45),jt=Ds(-Um(ct,Fm(yt,xt)),-.2,.26),Qt=cs(6,$);rt.ball.rotation.y+=(It-rt.ball.rotation.y)*Qt,rt.ball.rotation.x+=(jt-rt.ball.rotation.x)*Qt});for(let rt=0;rt<3;rt++){let fe=(xe/5.4+rt/3)%1,Se=us(fe*5)*us((1-fe)*4)*(1-Te.wake)*(.8+1.7*fe);D(re,rt,k+8.6+3.2*fe+.7*hn(fe*9+rt),9.4+9*fe,G-3+2*fe,Se,0,.25*hn(xe+rt),.22*hn(xe*1.4+rt*2))}re.instanceMatrix.needsUpdate=!0}let Ve=nt({backdrop:!0,up:!0,round:!0,lump:.07,freq:.3,haze:0,glow:.13}),ae={wake:0,next:9,flick:0},ue=new dt;_.add(ue);let Ge=["moonCat","moonShut","moonOpen","moonTail"].map($=>{let xe=c($,Ve,ue);return xe.renderOrder=-9.5,xe}),[,it,B,me]=Ge;me.position.set(2.7,-4,-.6);let Me=[.05,.088,4.9],Ae=[-1.925,.034,3.3];ue.rotation.order="YXZ";function Ce($,xe){ue.visible=gt.uStorm.value<.3&&!gt.uMist.value,gt.uMoon.value=ue.visible?1:0;let[le,Pe,k]=r.mode==="title"?Ae:Me;P.set(hn(le)*Ls(Pe),hn(Pe),-Ls(le)*Ls(Pe)),gt.uSunDir.value.copy(P),ue.position.copy(d.position).addScaledVector(P,300),ue.rotation.set(Pe,-le,0),ue.scale.setScalar(k),ae.wake=bi(0,ae.wake-$),(ae.next-=$)<0&&(ae.next=13+qn()*10,ae.wake=bi(ae.wake,1.8));let G=ae.wake>0;ae.flick+=((G?1:0)-ae.flick)*cs(4,$),B.visible=G,it.visible=!G,me.rotation.z=.16*ae.flick*hn(xe*2.6)}let Xe=24,Be=3.4,we=w(Ct(e.crumbFar),nt({lump:.4,freq:.6,round:!0,glow:.62,tint:[1,.8,.3]}),Xe);function wt($){if(we.visible=gt.uWet.value===0,!we.visible)return;let xe=Math.ceil((r.s-(r.mode==="title"||r.back?72:8))/Be);for(let le=0;le<Xe;le++){let Pe=xe+((le-xe)%Xe+Xe)%Xe,k=(Pe%141+141)%141,G=Pe*Be,te=$*(.5+.3*H(k,3))+k,he=kt(G)+(k%2?1:-1)*(6.4+5*H(k,1))+1.3*hn(te),De=us((Pi(G-r.s)<72?72-Pi(G-r.s):0)/14)*us((Fm(he-d.position.x,-G-d.position.z)-4)/4);D(we,le,he,1.2+2.6*H(k,2)+.6*hn(te*1.7),-G+1.2*Ls(te*.9),(.2+.09*hn($*2.2+k*2))*De)}we.instanceMatrix.needsUpdate=!0}function ot(){if(!f()||r.stage!=="go"||!U()||r.riding)return null;let $=bi(r.speed,4);if(ve&&!ve.how&&!ve.jump&&!x.has(ve.q)&&He.visible){let xe=(ve.q.at-r.run)/$;if(xe<1.7&&xe>.08&&ve.q.side*r.o>-2.4)return{kind:"jump",tb:xe}}if(z&&!z.how&&!z.held&&!x.has(z.q)&&z.n>2)return{kind:"hold"};if(K&&!K.how&&!K.five&&!x.has(K.g)){let xe=r.run-K.g.at,le=-xe/$;if(le<2.2&&le>.1&&K.g.dir*r.o>K.o+2.3)return{kind:"five"}}return null}function $e(){let $=ot();return $?(o.count("fed"),$.kind==="jump"?(ve.jump=!0,o.leap(bi(0,$.tb-.45)),"jump"):$.kind==="hold"?(z.held=!0,pl(),"hold"):(K.five=!0,x.add(K.g),ju(),"five")):!1}return{root:_,step($,xe){oe($),Ze($,xe),Ye($,xe),Nt($,xe),Ie($,xe),Ce($,xe),wt(xe),X($)},fresh(){K=ve=z=null,mt.t=9,Gt.visible=!1;for(let $ of Y)$.t=9;for(let $ of q)$.open=$.v=0;Te.wake=0,ae.wake=0,V.swell=V.wind=0,_.visible=r.place===2,r.place!==2&&(gt.uHeave.value.set(0,0,0,0),gt.uSunDir.value.copy(il),gt.uMoon.value=0)},shift($){for(let xe of Y)xe.z+=$;mt.z+=$},meal:ot,press:$e,get five(){let $=ot();return $&&$.kind==="five"||K&&K.five&&r.run-K.g.at<.8?-K.g.dir:0},get holding(){return!!z&&z.held&&!z.how},drift($){return eo.forEach(xe=>{let le=xe.at-r.run;le<36&&le>-5&&($=xe.dir*1.5)}),to.forEach(xe=>{let le=xe.at-r.run;le<32&&le>-4&&($=xe.side*1.2)}),cl.forEach(xe=>{let le=xe.at-r.run;le<30&&le>-4&&($=0)}),$},coinAt($){let xe=eo.find(Pe=>$>Pe.at-28&&$<Pe.at+10);if(xe)return xe.dir*3.6;let le=to.find(Pe=>$>Pe.at-28&&$<Pe.at+9);return le?-le.side*3.6:0},showAll($){for(let xe of _.children)xe.visible=$;$&&(_.visible=B.visible=it.visible=!0)},test:{get walk(){return K},get lash(){return ve},get blow(){return z},face:Te,moon:ae,mum:Ee,kid:Ne,tail:He,head:Ft,eyes:q,cat:ue,lungs:V,leaves:Y,puff:vt,hat:Gt}}}var Hn=qt*2+$s,fo=[{at:Jr,side:-1},{at:Jr+qt,side:1}],Rr=[{at:Ti,sharks:1},{at:Ti+qt,sharks:2}],ha=[{at:mr},{at:mr+qt}];var If=i=>i.place?[]:Rr,Bm=Hn-8.5,nh=1.7,km=1,AM=8.5,ml=2.5,zm=5,{min:Tr,max:jn,abs:Yn,sin:At,cos:gl,exp:Gm,atan2:RM,asin:CM,floor:ih,PI:li,random:Ii,sign:PM}=Math,ci=(i,e,t)=>i<e?e:i>t?t:i,Ar=(i,e,t)=>i+(e-i)*t,Ns=(i,e)=>1-Gm(-i*e),Li=i=>(i=ci(i,0,1),i*i*(3-2*i)),Fn=(i=0,e=0,t=0)=>new ie(i,e,t),Hm=[[fo[0],{...fo[0],at:Jr-qt}],[Rr[0],{...Rr[0],at:Ti-qt}]],Vm=(i,e,t)=>i<e&&i>-t,xl=()=>gt.uMist.value?$r+12:290;function Wm({scene:i,M:e,geo:t,bigShadow:n,greenShadow:s,wildShadow:r,blob:o,G:a,ptr:l,camera:u,act:d}){let g=(k,G,te)=>{let he=new ut(t[k]||(t[k]=Ct(e[k])),G);return he.frustumCulled=!1,te.add(he),he},f=(k,G=1,te=tl,he=n,De=2)=>{let Oe=te[k]*G,at=new kn(Oe*2,Oe*2),rt=Object.keys(te).indexOf(k),fe=at.attributes.uv;at.rotateX(-li/2);for(let yt=0;yt<4;yt++)fe.setXY(yt,(rt%4+fe.getX(yt))/4,(De-1-ih(rt/4)+fe.getY(yt))/De);let Se=new ut(at,Nn(he,.66));return Se.position.y=.06,Se.renderOrder=-4,Se.frustumCulled=!1,i.add(Se),Se},x=(k,G)=>a.back?k.findLast(te=>te.at<a.run+G):k.find(te=>a.run<te.at+G),_=k=>Yn(k.at-a.run)<xl(),y=()=>a.f>0&&!(a.turn>0),h=new Set,c=k=>kt(a.s+k-a.run),v=k=>-(a.s+k-a.run),w=nt({lump:.5,freq:.2,round:!0}),S=nt({lump:.4,freq:.6,round:!0}),M=(k,G,te,he,De,Oe,at)=>{let rt=new dt,fe=new dt,Se=[Fn(),Fn(),Fn(),Fn()];i.add(rt),g(k,w,rt),g(G,nt({lump:.5,freq:.2,round:!0,neck:Se}),rt),fe.rotation.order="YXZ",fe.scale.setScalar(Oe),rt.add(fe),g(te,S,fe);let yt=g(he,S,fe),ct=g("hatBush",S,fe);return yt.position.set(...De),ct.visible=!1,{root:rt,head:fe,jaw:yt,snack:ct,bend:Se,shades:at}},b=f("snapPot",1,Fu,s,4),m=[M("dinoBody","dinoNeck","dinoHead","dinoJaw",[0,-.08,0],1,[f("dinoLeft"),f("dinoRight")]),M("snapPot","snapStalk","snapHead","snapJaw",[0,-.04,-.1],1.18,[b,b])],E=new kn(1,1);E.rotateX(-li/2);let T=new ut(E,Nn(o,.85));T.renderOrder=-3,T.frustumCulled=!1,i.add(T);let P=Fn(),U=Fn(),H=Fn(),D=Fn(),I=Fn(),N=null;function Y(k,G){if(a.place>1){for(let Ue of m){Ue.root.visible=!1;for(let ke of Ue.shades)ke.visible=!1}T.visible=!1,N=null;return}let te=a.place===1,he=m[a.place],De=he.root,Oe=he.head,{jaw:at,snack:rt,bend:fe}=he,Se=m[1-a.place];Se.root.visible=!1;for(let Ue of Se.shades)Ue.visible=!1;let yt=a.mode==="title",ct=yt?Hm[0].find(Ue=>Vm(Ue.at-a.run,80,xl())):x(fo,34);De.visible=!!ct&&_(ct);let xt=!yt&&!a.riding&&y()&&!(ct&&h.has(ct));if(he.shades.forEach((Ue,ke)=>{Ue.visible=De.visible&&(te||(ct.side<0?ke===0:ke===1))}),T.visible=De.visible,!De.visible){N=null;return}let It=ct.side,jt=c(ct.at)+It*10.6,Qt=v(ct.at+2.6),Xt=c(ct.at);(!N||N.d!==ct)&&(N={d:ct,t:99,how:null,lock:null},P.set(Xt+It*6.5,7.2,v(ct.at-1)),rt.visible=!1),De.position.set(jt,te?0:.06*At(G*1.7),Qt),De.rotation.y=Y0[It>0?0:1],he.shades.forEach(Ue=>{Ue.position.x=jt,Ue.position.z=Qt});let Kt=(ct.at+1.3-a.run)/jn(a.speed,4);d.mateHead(I);let Wt=3,R=te?.16+.14*jn(0,At(G*2.2)):.08+.05*At(G*2),O=te?.1*At(G*1.6):0;if(U.set(Xt+It*(6.2+.7*At(G*.9)),7.1+.35*At(G*1.3),v(ct.at-1)),H.copy(I),!yt&&a.riding){let Ue=Li((26-(ct.at-a.run))/14)*Li((a.run-ct.at+24)/6+1);Kt<2.6&&!N.said&&(N.said=!0,(te?pl:xf)()),H.set(c(a.run+3)+a.o,4,v(a.run+3)),U.lerp(D.set(Xt+It*jn(4.4,It*a.o+2.6),4.9+.25*At(G*5),v(ct.at-1)),Ue),Wt=4.5,R+=.3*Ue*Yn(At(G*6)),O=.12*Ue*At(G*7)}else if(!xt&&!N.how)N.lock=null,N.said=!1,!yt&&Yn(ct.at-a.run)<30&&(R+=.12*jn(0,At(G*5)),O+=.1*At(G*3));else if(!N.how){let Ue=ke=>It*ci(It*ke,0,4.5);if(Kt<2.7&&Kt>.72)N.said||(N.said=!0,(te?pl:xf)()),U.set(Xt+Ue(a.o)+It*.5,5.3+.2*At(G*6),v(ct.at-.6)),Wt=4.5,R=.35+.15*At(G*7);else if(Kt<=.72){N.lock===null&&(N.lock=Ue(a.o+a.vo*.12),N.rear=0),N.rear+=k,R=.85;let ke=Yn(a.o-N.lock),Dt=te&&a.hat?ke<2.9?"hat":"miss":ke<1.3?"hit":ke<2.9&&a.hat?"hat":"miss";Kt>.42?(U.set(Xt+N.lock+It*.8,6.4,v(ct.at-.2)),Wt=9):(Wt=13,Kt>.14||Dt==="miss"?U.set(Xt+N.lock,Dt==="miss"?1.9:4.6,v(ct.at)-.5):(U.copy(I),U.x+=It*.5,U.y+=Dt==="hat"?1.75:2,U.z-=.7),H.set(U.x,U.y-3,U.z+1.2)),Dt==="hat"&&Kt<.26&&P.lerp(D.copy(I).add(F[a.place]),Li(1-Kt/.26)),Kt<.09&&Dt==="hat"&&(R=.1),Kt<=0&&X(ct,Dt)}}if(N.how){N.t+=k;let Ue=N.t;if(N.how==="hat"&&Ue<2.3){U.set(Xt+It*Ar(1.5,3.2,Li(Ue)),Ar(4.2,5.4,Li(Ue*1.4)),v(Tr(ct.at+5.5,a.run+1.5+Ue*1.6))),Wt=6,H.copy(u.position),R=Ue<.35?.1:.25+.25*At(Ue*20),O=.12*At(Ue*10);let ke=Ue<1.6?1-ih(jn(0,Ue-.4)/.32)*.16:jn(0,1-(Ue-1.6)*5);rt.visible=ke>.02,rt.scale.setScalar(jn(ke,.01));let Dt=-1.15+.2*At(Ue*20),cn=.8*ke;rt.position.set(0,-.2-cn*gl(Dt),-1.75-.35*ke-cn*At(Dt)),rt.rotation.set(Dt,0,0)}else if(N.how==="fed"&&Ue<3.6){let ke=Ue-N.wait;U.set(Xt+It*4.2,5.1+(ke>0?.25*At(ke*9):0),v(ct.at+.4)),Wt=7,H.copy(ke<0&&Be?Be.p:I),R=ke<0?.95:ke<.18?.06:ke<2?.22+.24*At(ke*20):.16,O=ke>2?.22*At(ke*10):.06*At(ke*10),ke>=0&&!N.ate&&(N.ate=!0,d.treat(P,3),d.party(1.2));let Dt=ke<0?0:1-ih(jn(0,ke-.25)/.36)*.24;rt.visible=Dt>.05,rt.scale.setScalar(jn(Dt,.01)*1.05),rt.position.set(0,-.14,-1.42),rt.rotation.set(.1,0,.1*At(ke*20))}else N.how==="miss"&&Ue<1.2?(U.set(Xt+N.lock+It*.4*Li(Ue*2),Ue<.45?1.8:3.4,v(ct.at)-.5),Wt=8,H.set(U.x,Ue<.45?-1.5:1.5,U.z+2),O=Ue>.45?.5*At(Ue*24):0,R=.05+(Ue>.45?.2:0)):N.how==="hit"&&Ue<1.2?(U.set(Xt+It*3,5.6,v(ct.at+2)),Wt=7,R=.2+.2*Yn(At(Ue*14))):rt.visible=!1}P.lerp(U,Ns(Wt,k)),P.y=jn(P.y,.7),De.updateMatrixWorld(),D.copy(P),De.worldToLocal(D),Oe.position.copy(D);let se=D.x,ee=D.y,ne=D.z;D.copy(H),De.worldToLocal(D),D.x-=se,D.y-=ee,D.z-=ne,D.normalize();let We=ci(RM(-D.x,-D.z),-1.5,1.5)*.8,Je=ci(CM(ci(D.y,-1,1)),-1.2,.4),qe=Ns(10,k);Oe.rotation.y+=(We+O-Oe.rotation.y)*qe,Oe.rotation.x+=(Je-Oe.rotation.x)*qe,Oe.rotation.z=O*.6,at.rotation.x+=(-R-at.rotation.x)*Ns(22,k),fe[0].set(0,te?2.7:3.55,te?0:.1),fe[3].set(se,ee,ne);let Ke=Oe.rotation.y,ft=Oe.rotation.x;fe[2].set(se+At(Ke)*2.2*gl(ft),ee+jn(.5,-At(ft)*2.4+.5),ne+gl(Ke)*2.2*gl(ft)),te?fe[1].set(se*.05+.35*At(G*1.3),7.2,ne*.05):fe[1].set(se*.12,jn(6.6,Ar(6.6,ee+.6,.35)),-2.9);let pt=P.y/In[1]*.6,zt=ci(3.8-P.y*.2,1.8,3.6);T.position.set(P.x-In[0]*pt,.07,P.z-In[2]*pt),T.scale.set(zt,1,zt)}let F=[Fn(0,1.75,-.7),Fn(0,1.75,-.7)];function X(k,G){h.add(k),N.how=G,N.t=0,_f(),G==="hat"?(m[a.place].snack.geometry=t[a.hat],a.hat=null,a.lost=!0,a.shock=2,d.slow(2.6,1.9),vf(),d.count("hat")):G==="hit"?(d.hop(5),a.shock=1.2,d.slow(6,.7),d.spill(),d.count("hit")):(d.puffs(D.set(c(k.at)+N.lock,.3,v(k.at)),9),Wi(),d.count("miss"))}let V=-3.4,z=nt({lump:.6,freq:.5,round:!0}),oe=nt({lump:.5,freq:.35,round:!0}),ce=[0,1].map(()=>{let k=new dt;g("shark",oe,k),i.add(k);let G=g("foam",z,i);return k.rotation.order="YXZ",{g:k,f:G,o:4,dir:1,y:V,vy:0,v:0,turn:-li/2,pitch:0,froth:0,duck:null,duckT:0}}),be=2.25,Q=1.75,_e=.02,Ee=-.16,Ne=null,K=new Set;function p(k,G){if(a.place){for(let fe of ce)fe.g.visible&&(fe.g.visible=fe.f.visible=!1,fe.y=V,fe.vy=fe.froth=fe.pitch=0,fe.duck=null);return!1}let te=a.mode==="title",he=te?Hm[1].find(fe=>Vm(fe.at-a.run,100,170)):x(Rr,26),De=Rr.indexOf(he),Oe=he&&Yn(he.at-a.run)<100,at=he&&h.has(he)?he.side||1:0,rt=!1;if(ce.forEach((fe,Se)=>{if(fe.g.visible=!!Oe&&Se<he.sharks,fe.f.visible=fe.g.visible,!fe.g.visible){fe.y=V,fe.vy=fe.froth=fe.pitch=0,fe.duck=null;return}let yt=he.sharks>1?Se?1.7:-5.6:-5.2,ct=he.sharks>1?Se?5.6:-1.7:5.2,xt=(he.at-a.run)*a.f,It=Ne&&Ne.k===fe,jt=Ar(yt,ct,.5+.5*At(G*.8+Se*2.2)),Qt=3.4;xt<-3&&(jt=ci(jt,yt,ct)),at?(jt=at*(he.sharks>1&&at>0==(Se===0)?5.2:7.9),Qt=7.5):!te&&xt<40&&xt>-1&&(a.mode==="collect"?jt=a.plan.cut===De&&Se===0?ci(a.o,yt,ct):he.sharks>1?Se?ct:yt:a.dodge>0?yt+1:ct-1:(jt=ci(a.o,yt,ct),Qt=he.sharks>1?2:2.4));let Xt=ci((jt-fe.o)*3,-Qt,Qt);fe.v+=(Xt-fe.v)*Ns(5,k),It||(fe.o+=fe.v*k),Yn(fe.v)>.7&&(fe.dir=PM(fe.v)),!te&&!fe.duck&&!(at&&Yn(fe.o-a.o)>2.7)&&xt>-2&&(xt<9||(xt-2.6)/jn(a.speed,4)<1.15)?(fe.duck=he,fe.duckT=0):fe.duck&&(fe.duck!==he||xt<-12||at&&Yn(fe.o-a.o)>3.2)&&(fe.duck=null);let Kt=he.at,Wt=0,R=fe.y;if(It){let Je=Ne.t;Wt=Li((Je-.12)/.6)*(1-Li((Je-1.6)/.55)),fe.y=Ar(V,Ee+.05*At(Je*21),Wt),fe.vy=0,Kt=a.run+_e,fe.dir=1,fe.turn=-li/2,fe.v=0,fe.o=a.o-.2+.45*Wt*At(Je*10.5)}else{let Je=fe.duckT;fe.duck&&(fe.duckT+=k);let qe=fe.duck?Je<.18?-.6:V:at?-1+.8*Yn(At(G*5+Se*1.4)):-1.45+.65*At(G*3.2+Se*2.6);fe.vy+=((qe-fe.y)*42-13*fe.vy)*k,fe.y+=fe.vy*k}let O=-2.75,se=c(Kt)+fe.o;(R-O)*(fe.y-O)<0&&d.drops(D.set(se,.2,v(Kt)),9,2.4),fe.pitch+=(ci((fe.y-R)/jn(k,.001)*.1,-.55,.4)+Wt*(.07+.045*At(Ne?Ne.t*10.5+1.2:0))-fe.pitch)*Ns(9,k);let ee=fe.dir>0?-li/2:li/2;fe.turn+=ci((ee-fe.turn)*6,-4.5,4.5)*k,fe.g.position.set(se,fe.y,v(Kt)),fe.g.rotation.set(fe.pitch,fe.turn+(It?0:.12*At(G*7+Se)),It?0:.08*At(G*3.1));let ne=It?Wt>.1?1:0:fe.duck?fe.duckT<.3?1.15:xt>4.5?.55:0:1;fe.froth+=(ne-fe.froth)*Ns(It?7:9,k);let We=fe.froth;if(fe.f.visible=We>.02,fe.f.position.set(se,.06,v(Kt)),fe.f.rotation.y=fe.turn,fe.f.scale.set(We*(1+.08*At(G*9)),We*(1+.25*At(G*7+Se)),We*(1+.05*At(G*8+1))),fe.drip=(fe.drip||0)-k,fe.drip<0&&fe.y>-2.2&&(fe.drip=.07,d.drops(D.set(se+(Ii()-.5)*1.4,.15,v(Kt)+(Ii()-.5)*.5),1,1.6,!0)),!te&&!Ne&&!K.has(De)&&y()&&a.run>=he.at-.25&&Se===he.sharks-1){K.add(De);let Je=!at&&a.run<he.at+3&&ce.slice(0,he.sharks).find(qe=>Yn(qe.o-a.o)<1.65);Je&&!a.riding?(Ne={k:Je,t:0},yf(),d.slow(1.3,2.4),a.shock=2.6,d.count("cut")):d.count("swim")}}),he&&Yn(he.at-a.run)<10&&(rt=!0),Ne){let fe=Ne.t;Ne.t+=k;let Se=Ne.t;for(let yt of[.65,1.1,1.55])fe<yt&&Se>=yt&&yf();fe<.7&&Se>=.7&&d.spill(),fe<be&&Se>=be&&aa(),a.gap=Se<be?Q*Li((Se-.02)/.3)+.03*At(Se*40):Q*(1-Li((Se-be)/.16))-.14*At(ci((Se-be-.16)/.3,0,1)*li),fe<be+.16&&Se>=be+.16&&(d.hop(3.6),d.drops(D.set(c(a.run)+a.o,.3,v(a.run)),14,4)),Se>be+.6&&(Ne=null,a.gap=0)}return rt}let ge=new dt;i.add(ge),g("stall",nt({lump:.45,freq:.4,round:!0}),ge).scale.setScalar(km);let de=f("stall",km),Re=t.hatBush;Re.computeBoundingBox();let Ze=.91+Re.boundingBox.min.y,ze=ia.slice(0,3).map((k,G)=>{let te=g(k,S,ge);return{n:k,m:te,up:0,x:(G-1)*1.42}}),He=null,_t=null,sn=()=>{let k=ze.map(te=>te.n),G=ia.filter(te=>!k.includes(te)&&te!==a.hat);ze.forEach(te=>{te.n=G.splice(ih(Ii()*G.length),1)[0]})},Le=g("hatBush",S,i);Le.visible=!1;function ve(k,G){let te=x(ha,30);if(te!==_t&&(_t=te,te&&sn()),ge.visible=de.visible=a.mode!=="title"&&!!te&&_(te),!ge.visible)return;ge.position.set(c(te.at)+AM,0,v(te.at)),de.position.x=ge.position.x,de.position.z=ge.position.z,a.stage==="go"&&a.lost&&!He&&y()&&te.at+1-a.run<.4&&te.at+1-a.run>-3&&(He={q:te,t:0,pick:1,done:-1},a.stage="shop",document.body.classList.add("shop"),d.price(Tr(zm,Qe.coins)));let he=He&&He.done<0;if(He&&(He.t+=k),he&&l.seen){let De=tt();De>=0&&(He.pick=De)}if(ze.forEach((De,Oe)=>{let at=he&&He.pick===Oe;De.up+=((at?1:0)-De.up)*Ns(12,k);let rt=De.m.geometry=t[De.n],fe=rt.boundingBox||(rt.computeBoundingBox(),rt.boundingBox);De.low=Ze-fe.min.y,De.mid=(fe.min.y+fe.max.y)/2,De.m.visible=!(He&&He.done>=0&&He.pick===Oe),De.m.position.set(De.x,De.low+De.up*(.3+.14*Yn(At(G*5))),.12),De.m.rotation.set(-.16,li+Ar(.2*At(G+Oe),.55*At(G*3),De.up),0)}),He&&He.done>=0){let De=He.done;He.done+=k;let Oe=ci((He.done-.35)/.7,0,1);d.mateHead(I,!0);let at=ze[He.pick];Oe<1?(Le.visible=!0,D.set(ge.position.x+at.x,1.3,ge.position.z+.12).lerp(I,Li(Oe)),D.y+=At(Oe*li)*2.6,Le.position.copy(D),Le.rotation.set(0,li+Li(Oe)*li*5,0)):(Le.visible=!1,a.hat||(a.hat=at.n,a.lost=!1,d.party(1.4),Yu(6))),He.done>1.9&&(He=null,a.stage="go",document.body.classList.remove("shop"))}}let tt=()=>{let k=-1,G=.34;return ze.forEach((te,he)=>{te.m.getWorldPosition(D),D.y+=(te.mid||.6)+jo(D.x,D.z,u.position),D.project(u);let De=Math.hypot((D.x-l.x)*u.aspect,D.y-l.y);De<G&&(G=De,k=he)}),k},Ye=new dt,vt=new dt;i.add(Ye),Ye.scale.setScalar(nh),Ye.add(vt),vt.position.set(0,1.4,-1);let bt=g("chestBase",nt({lump:.45,freq:.5,round:!0}),Ye);bt.geometry.computeBoundingBox();let W=bt.geometry.boundingBox.max.x*nh,Gt=bt.geometry.boundingBox.max.z*nh;g("chestLid",nt({lump:.45,freq:.5,round:!0}),vt);let mt=f("chest",nh),Nt=["#46a04a","#7dbb3c","#2f8a6b"],Te=[["flowerPink","flowerPurple","flowerBlue"].map(k=>Ct(e[k])),Nt.map(k=>Ct(as(e.jungleLeaf,"jungle",k))),[0,1,2].map(()=>Ct(e.lamb))],Ft=9,et=9,je=Te[0].map(k=>{let G=new Bi(k,nt({lump:.4,freq:.8,glow:.05}),et);return G.frustumCulled=!1,i.add(G),G}),L=[],A=(k,G)=>{if(a.place<2)return 0;let te=jn(Yn(k)/5.4,G/2.9);return Pf*(1-Li((te-.82)/.26))},J=9,q={t:0,lid:0,vl:0,hopT:9},re=new an,Ie=new Dn,Ve=new Ei,ae=Fn();function ue(k,G){for(let te=0;te<k;te++)L.push({yaw:li+(Ii()-.5)*2.4,x:(Ii()-.5)*2.6,y:2.4+a.high,z:(Ii()-.5)*1.2,vx:(Ii()-.5)*8,vy:G+Ii()*4.5,vz:(Ii()-.35)*6,r:Ii()*6,w:(Ii()-.5)*9,k:(.55+Ii()*.45)*(a.place>1?1.5:1),t:0});for(;L.length>et*3;)L.shift()}function Ge(k,G){let te=a.mode!=="title"&&Hn-a.run<xl();if(Ye.visible=mt.visible=te,je.forEach(Se=>{Se.visible=te&&L.length>0}),!te)return;a.stage==="gone"&&d.travel();let he=c(Hn),De=v(Hn);q.t+=k,q.hopT+=k,J+=k,a.chestT=q.t;let Oe=a.place===2;a.stage==="go"&&a.run>=Bm-.4&&(a.stage="chest",q.t=0,document.body.classList.add("chest"),Ku());let at=0,rt=0,fe=0;if(a.stage==="chest"){let Se=q.t%1.5;rt=Se<.5?.45*At(Se/.5*li):0,fe=Se<.5?.05*At(Se*38):0,at=Se<.5?.12*At(Se/.5*li):0}if(a.stage==="open"&&(at=1.95,q.t>(Oe?3.3:1.5)&&(a.stage="end",q.t=0,document.body.classList.remove("chest"),document.body.classList.add("end"),d.ended())),a.stage==="end"&&(at=1.95),a.stage==="leap"&&(at=q.t>ml+.05?0:1.95,q.t>ml*.6&&!q.stuck&&(q.stuck=!0,aa(),d.party(.9)),q.t>ml+.05&&!q.shut&&(q.shut=!0,q.hopT=0,Wi(),Ku(),ue(Oe?3:12,5)),q.t>ml+1.4)){a.stage="gone";return}q.hopT<.45&&(rt=.7*At(q.hopT/.45*li),fe=.07*At(q.hopT*40)),q.vl+=((at-q.lid)*160-q.vl*13)*k,q.lid=jn(0,q.lid+q.vl*k),vt.rotation.x=-q.lid,Ye.position.set(he,rt+a.high,De),Ye.rotation.z=fe,mt.position.set(he,.06+a.high,De),mt.scale.setScalar(Oe?.62:1),L.forEach(Se=>{Se.t+=k;let yt=A(Se.x,Se.z)+(Oe?0:.16);Oe&&Se.y<=yt+.01&&Se.vy<=0&&Ii()<k*.55&&(Se.vy=3.4,Se.turn=(Ii()-.5)*2),Se.turn&&(Se.yaw+=Se.turn*k*2,Se.y<=yt&&(Se.turn=0)),(Se.y>yt||Se.vy>0)&&(Se.vy-=12*k,Se.x+=Se.vx*k,Se.y+=Se.vy*k,Se.z+=Se.vz*k,Se.r+=Se.w*k,Se.y<yt&&(Se.y=yt,Se.vy=Se.vy<-3?-Se.vy*.35:0,Se.vx*=.5,Se.vz*=.5,Se.vy||(Se.vx=Se.vz=0)))}),L.forEach((Se,yt)=>{if(Se.vy>0)return;let ct=.8*Se.k,xt=Ns(7,k);for(let Qt=0;Qt<yt;Qt++){let Xt=L[Qt];if(Xt.vy>0)continue;let Kt=Se.x-Xt.x,Wt=Se.z-Xt.z,R=ct+.8*Xt.k,O=Math.hypot(Kt,Wt)||.01;if(O>=R)continue;let se=(R-O)/O*.5*xt;Kt=(Kt||.01)*se,Wt*=se,Se.x+=Kt,Se.z+=Wt,Xt.x-=Kt,Xt.z-=Wt}let It=W+ct-Yn(Se.x),jt=Gt+ct-Yn(Se.z);if(It>0&&jt>0&&(It<jt?Se.x+=(Se.x<0?-It:It)*xt*1.6:Se.z+=(Se.z<0?-jt:jt)*xt*1.6),Oe&&a.stage!=="leap"){let Qt=Se.x-a.o,Xt=Se.z-(Hn-a.run),Kt=1.3+ct-Yn(Qt),Wt=3+ct-Yn(Xt);Kt>0&&Wt>0&&(Se.x+=(Qt<0?-Kt:Kt)*xt*1.6)}}),je.forEach((Se,yt)=>{for(let ct=0;ct<et;ct++){let xt=L[ct*3+yt];if(!xt)re.makeScale(0,0,0);else{let It=Oe?xt.landed=xt.landed||xt.y<A(xt.x,xt.z)+.02:xt.y<=.17?1:0;xt.flat=(xt.flat||0)+(It-(xt.flat||0))*Ns(8,k),re.compose(D.set(he+xt.x,xt.y,De+xt.z),Oe?Ie.setFromEuler(Ve.set(At(xt.r)*.9*(1-xt.flat),xt.yaw,gl(xt.r)*.9*(1-xt.flat))):Ie.setFromEuler(Ve.set(-1.35*xt.flat,0,xt.r)),ae.setScalar(xt.k*Tr(1,xt.t*6)))}Se.setMatrixAt(ct,re)}Se.instanceMatrix.needsUpdate=!0})}let it=[[Fn(4.4,8.4,24),Fn(0,3.5,-4)],[Fn(7.4,7,8.5),Fn(3.9,5.7,-18)],[Fn(7.6,8.4,30),Fn(-.6,4.3,-2)]],B={on:!1,p:Fn(),l:Fn()},me=0,Me=Nm({scene:i,M:e,blob:o,G:a,act:d,X:c,Z:v,seen:xl,camera:u,next:x,onward:y,met:h}),Ae=Om({scene:i,M:e,blob:o,sheet:r,geo:t,G:a,act:d,X:c,Z:v,seen:xl,camera:u,next:x,onward:y,met:h}),Ce={snag:g("snag",S,i),fish:g("fish",S,i),flower:g("flowerPink",S,i)},Xe=3.2;for(let k in Ce)Ce[k].visible=!1;let Be=null,we=0,wt=null,ot=Fn(),$e=Fn(),$=()=>{if(a.place>1||!y()||a.stage!=="go"||a.mode!=="collect"&&a.mode!=="both"||a.riding||Ne||Be)return null;let k=jn(a.speed,4),G=N&&!N.how&&!h.has(N.d)&&m[a.place].root.visible?N.d:null,te=G?(G.at+1.3-a.run)/k:9;if(te<Xe&&te>.1)return{food:"snag",long:Tr(.55,jn(.12,te*.7)),who:G};if(a.place){let Oe=Me.hungry(Xe);return Oe?{food:"flower",long:.5,who:Oe}:null}let he=Rr.find(Oe=>a.run<Oe.at),De=he?(he.at-a.run)/k:9;return he&&!h.has(he)&&De<Xe+.4&&De>.35?{food:"fish",long:.75,who:he}:null};function xe(){if(a.place>1)return Ae.press();let k=$();return k?(d.hand(ot),Be={...k,t:0,from:ot.clone(),p:ot.clone(),done:!1},h.add(k.who),ju(),d.count("fed"),k.food==="snag"?(N.how="fed",N.t=0,N.ate=!1,N.wait=k.long,m[a.place].snack.geometry=t.snag):k.food==="flower"?Me.feed(k.long):k.who.side=a.o>0?-1:1,!0):!1}function le(k,G){let te=$();we+=((te?1:0)-we)*Ns(14,k),a.hold=!!te,a.five=a.place>1?Ae.five:0,a.brace=a.place>1&&Ae.holding,te&&(wt=te.food);for(let at in Ce)Ce[at].visible=!1;if(d.hand(ot),wt&&we>.03&&!Be){let at=Ce[wt];at.visible=!0,at.scale.setScalar(.72*we),at.position.set(ot.x,ot.y+(wt==="flower"?.5:wt==="fish"?.42:.22)*we+.06*At(G*9),ot.z),at.rotation.set(wt==="fish"?1.2:0,wt==="fish"?0:.3,(wt==="fish"?.35:.16)*At(G*(wt==="fish"?24:9)))}if(!Be)return;let he=Ce[Be.food],De=m[a.place].head;Be.t+=k;let Oe=Tr(1,Be.t/Be.long);Be.food==="snag"?(U.set(0,-.14,-1.42),De.updateWorldMatrix(!0,!1),De.localToWorld(U)):Be.food==="flower"?Me.mouth(U):U.set(c(Be.who.at)+Be.who.side*7,.1,v(Be.who.at)),Be.done||($e.copy(Be.p),Be.p.lerpVectors(Be.from,U,Oe),Be.p.y+=At(Oe*li)*(Be.food==="fish"?3:1.5),he.visible=!0,he.scale.setScalar(Ar(.72,1.05,Oe)),he.position.copy(Be.p),he.rotation.set(Be.t*9,Be.food==="fish"?li/2*-Be.who.side:0,0)),Oe>=1&&!Be.done&&(Be.done=!0,Be.food==="snag"?(_f(),eh()):Be.food==="fish"?($u(),eh(),d.drops(U,16,4),d.treat(D.copy(U).setY(1),3),d.party(1.2)):(eh(),d.treat(U,3),d.party(1.2))),Be.done&&Be.food==="flower"&&Me.root.visible&&Be.t<5?(he.visible=!0,he.scale.setScalar(1),he.position.copy(U),he.position.y-=.35,he.rotation.set(.5,0,.3*At(G*6))):Be.done&&(Be=null)}function Pe(k){if(a.stage==="shop"&&He&&He.done<0&&He.t>.5){if(k){let te=tt();if(te<0)return!0;He.pick=te}let G=Tr(zm,Qe.coins);return He.done=0,Le.geometry=t[ze[He.pick].n],d.pay(G,D.set(ge.position.x,2.4,ge.position.z)),Zu(G),d.price(0),!0}return a.stage==="chest"&&q.t>.4?(a.stage="open",q.t=0,q.vl=6,Ju(),Ku(),lo(),ue(a.place>1?Ft:et*3,6),d.burst(D.set(c(Hn),2.6+a.high,v(Hn)),26,6),d.party(2),!0):(a.stage==="open"&&(J=0),a.stage!=="go")}return{press:Pe,skipShop(){He&&He.done<0&&(He=null,a.stage="go",document.body.classList.remove("shop"),d.price(0))},pick(k){He&&He.done<0&&(l.seen=!1,He.pick=ci(He.pick+k,0,2),Mr())},fresh(){je.forEach((k,G)=>{k.geometry=Te[a.place][G]}),a.high=a.place>1?Pf:0,Me.root.visible=a.place===1,Me.fresh(),Ae.fresh(),h.clear(),Be=null,we=0,wt=null,a.hold=!1;for(let k in Ce)Ce[k].visible=!1;N=null,Ne=null,K.clear(),He=_t=null,Le.visible=m[0].snack.visible=m[1].snack.visible=!1,L.length=0,q={t:0,lid:0,vl:0,hopT:9};for(let k of ce)k.o=4,k.y=V,k.v=k.vy=k.froth=k.pitch=0,k.duck=null;a.gap=0},speed(k){if(a.stage!=="go")return 0;if(a.f<0)return k;let G=te=>{let he=te-a.run;he>-3&&(k=Tr(k,jn(he*1.5,.8)))};if(a.lost)for(let te of ha)a.run<te.at+1.5&&G(te.at+1.2);return a.run>Hn-60&&G(Bm+.2),k},edge(k){let G=8.8,te=(he,De,Oe)=>{let at=Yn(he-a.run)-De;at<28&&(G=Tr(G,Ar(Oe,8.8,Li(ci(at/28,0,1)))))};for(let he of ha)k>0&&te(he.at,5,5);if(a.place<2)for(let he of fo)he.side===k&&te(he.at,9,7.2);for(let he of If(a))te(he.at,9,7.2);return G},drift(k){if(a.f<0)return k;if(a.run>Hn-45)return 0;if(a.lost){for(let G of ha)if(Yn(G.at-6-a.run)<16)return 3.3}return a.mode!=="collect"?k:a.place>1?Ae.drift(k):(fo.forEach(G=>{G.at-a.run<36&&a.run<G.at+3&&(k=-G.side*2)}),a.place?Me.drift(k):(Rr.forEach((G,te)=>{let he=G.at-a.run;he<40&&he>-4&&(he>38&&(a.dodge=ce[0].o>0?-1:1),k=a.plan.cut===te?ce[0].o:G.sharks>1?0:3.3*a.dodge)}),k))},get lookAtStall(){return!!He},get friend(){return a.f>0&&a.place<2&&m[a.place].root.visible&&P.z<v(a.run-6)?P:null},get cutting(){return!!Ne},coinAt(k){if(a.place>1)return Ae.coinAt(k);let G=fo.find(he=>k>he.at-30&&k<he.at+10);if(G)return-G.side*3.3;if(!a.place)return 0;let te=Qr.find(he=>k>he.at-26&&k<he.at+9);return te?te.dir*4.4:0},get hungry(){return!!(a.place>1?Ae.meal():$())},feed:xe,shift(k){P.z+=k,Me.shift(k),Ae.shift(k),Be&&(Be.from.z+=k,Be.p.z+=k)},busy(k){return(a.place>1?[...eo,...to,...cl]:[...fo,...a.place?Kr:Rr]).some(G=>k>G.at-42&&k<G.at+14)},step(k,G){me=k,le(k,G),Y(k,G),a.place===1&&Me.step(k,G),a.place===2&&Ae.step(k,G);let te=p(k,G);return ve(k,G),Ge(k,G),te},leap(){return a.stage==="leap"?ci(q.t/ml,0,1):a.stage==="gone"?1:-1},get choosing(){return a.stage==="end"&&q.t>.4&&J>.7},poke(){J=0},dive(){this.choosing&&(a.stage="leap",q.t=0,document.body.classList.remove("end"),document.body.classList.add("chest"),Qu())},camera(k,G){if(He)return k.set(c(He.q.at)+5.9,3.1,v(He.q.at)+7.6),G.set(c(He.q.at)+6.5,1.95,v(He.q.at)),!0;if(Ne&&Ne.t<be+.15)return k.set(c(a.run)+a.o+8.2,4.2,v(a.run)+6.2),G.set(c(a.run)+a.o-.3,1.2,v(a.run)+.2),!0;if(a.stage!=="go"&&a.stage!=="shop"&&a.place>1){let te=c(Hn),he=v(Hn),De=a.stage==="end"?it[2]:a.stage==="open"&&q.t>.75&&q.t<2.85?it[1]:it[0],Oe=B.on?1-Gm(-3.4*me):1;return B.on=!0,B.p.lerp(De[0],Oe),B.l.lerp(De[1],Oe),k.set(te,0,he).add(B.p),G.set(te,0,he).add(B.l),!0}if(B.on=!1,a.stage!=="go"&&a.stage!=="shop"){let te=c(Hn),he=v(Hn);return a.stage==="end"?(k.set(te+11.6,6,he+20.6),G.set(te-1.3,1.5,he+3.4)):(k.set(te+9.6,5,he+16.2),G.set(te-1.2,2.3,he+3)),!0}return!1},hint(k){return a.stage==="chest"&&q.t>1?(k.set(c(Hn)+.4,1.2+a.high,v(Hn)+1.6),!0):He&&He.done<0&&He.t>2.5&&!l.seen?(ze[He.pick].m.getWorldPosition(k),k.y+=.4,!0):!1},showAll(k){Me.showAll(k),Ae.showAll(k),k&&(Me.root.visible=!0);for(let G of[T,...m.flatMap(te=>[te.root,te.snack,...te.shades]),...ce.flatMap(te=>[te.g,te.f]),ge,de,Le,...Object.values(Ce),Ye,mt,...je])G.visible=k;k&&L.push({x:0,y:1,z:0,vx:0,vy:0,vz:0,r:0,w:0,k:1,t:1})},test:{sharks:ce,critters:Me,wild:Ae,met:h,FOOD:Ce,hp:P,SIP:F,BEASTS:m,get toss(){return Be},get bite(){return N},get shop(){return He},get chest(){return q},petals:L,hats:ze}}}var{sin:xi,cos:Xm,max:qm,min:IM,abs:Ym,exp:LM,PI:da}=Math,_l=(i=0,e=0,t=0)=>new ie(i,e,t),vl=(i,e)=>1-LM(-i*e),yl=(i,e,t)=>i+(e-i)*t,$m=.55,Lf={mate:[0,2.76,.86],driver:[0,2.66,-.22]},DM=[[-1,-.9],[1,-.9],[-1,2],[1,2]],NM=[0,.5,.55,.05];function Zm(i){let e=new dt,t=new dt,n=new dt,s=new dt,r=[_l(),_l(),_l(),_l()],o=nt({lump:.5,freq:.2,round:!0}),a=nt({lump:.4,freq:.6,round:!0}),l=(c,v,w)=>{let S=new ut(i.get(c),v);return S.frustumCulled=!1,w.add(S),S};e.add(t,s),t.scale.setScalar($m),t.add(n),l("rideBody",o,n),l("dinoNeck",nt({lump:.5,freq:.2,round:!0,neck:r}),n);let u=new dt;u.rotation.order="YXZ",n.add(u),l("dinoHead",a,u);let d=l("dinoJaw",a,u);d.position.y=-.08;let g=DM.map(([c,v])=>{let w=new dt;return w.position.set(c,3,v),l("rideLeg",o,w),t.add(w),w}),f=l("saddle",nt({lump:.4,freq:.5,round:!0}),s),x=_l(0,8.3,-4.9),_=0,y=0,h=0;return e.visible=!1,{root:e,deck:s,head:u,colour(c){f.geometry=i.get("saddle",{blanket:c})},step(c,v,{speed:w,steer:S,up:M,shock:b,party:m,look:E,dive:T=0,low:P=!1}){let U=IM(1,w/9),H=w>.4?.9+U*1.75:0,D=Math.floor(_*2);_+=H*c;let I=.12+.46*U,N=M>.4;g.forEach((oe,ce)=>{let be=(_+NM[ce])*2*da,Q=N?ce<2?yl(.75,1.5,T):-.75:H?xi(be)*I:0;oe.rotation.x+=(Q-oe.rotation.x)*vl(N?9:30,c),oe.position.y=3+(N||!H?0:qm(0,Xm(be))*.42*U)});let Y=H?Ym(xi(_*2*da+.6)):0,F=Y*.34*U+.05*xi(v*2.1);n.position.y=F,n.rotation.set(H?.035*U*xi(_*4*da):0,0,.03*U*xi(_*2*da)),s.position.y=F*$m,s.rotation.set(n.rotation.x*.8,0,n.rotation.z*.8);let X=.55*xi(v*.7)*qm(0,xi(v*.23)),V=E!==null?E:-S*1.5+X;h+=(V-h)*vl(4,c),x.x+=(-xi(h)*2.6-x.x)*vl(5,c),x.y+=((b?9:(P?6.6:8.3)+.35*xi(_*4*da)*U+.15*xi(v*1.4))-x.y)*vl(8,c),x.z=yl(P?-5.3:-4.9,-4.2,Ym(xi(h))),T&&(x.x*=1-T,x.y=yl(x.y,3.7,T),x.z=yl(x.z,-7.2,T),h*=1-T),u.position.copy(x);let z=b?.35:-.12+.1*xi(_*4*da+1)*U;return u.rotation.set(z,h*.9,.06*xi(v*1.9)),y+=((b||m?.55+.2*xi(v*14):.1+.05*xi(v*2.4))-y)*vl(14,c),d.rotation.x=-y,r[0].set(0,3.55,.1),r[3].copy(x),r[2].set(x.x+xi(h)*1.9,x.y+.7*(1-T),x.z+Xm(h)*2.2),r[1].set(x.x*.12,yl(P?5.9:6.6,3.7,T),-2.7),H&&!N&&Math.floor(_*2)!==D}}}var{sin:Us,exp:UM,max:FM,min:OM,PI:BM}=Math;function Jm(i,e,t){let n=nt({lump:.4,freq:.7,round:!0}),s={},r=(c,v,w=[0,0,0])=>{let S=new ut(i.get(c),n);return S.position.set(...w),S.frustumCulled=!1,v.add(S),S},o=(c,v,w=[0,0,0])=>{let S=new dt;return S.position.set(...w),S.visible=!1,v.add(S),s[c]={g:S,at:w,t:9},S};r("toySurf",o("surf",e)),r("toyDuck",o("duck",e)),r("toyTeddy",o("teddy",e)),r("toyHorns",o("horns",e)),r("toyPuss",o("cat",e)),r("toySunnies",o("sunnies",e)),r("toyGarland",o("flowers",t));let a=o("dog",t,[.5,1.07,1.72]),l=r("pup",a),u=r("pupHead",a,[0,.78,-.06]),d=r("pupTail",a,[0,.2,.33]);a.rotation.y=-.25;let g=o("flag",t,[-1,2.44,.14]);r("toyFlag",g);let f=o("balloons",t,[-1.08,1.5,2.5]);r("balloons",f);let x=o("pinwheel",t,[.96,2.44,.14]);r("pinStick",x);let _=r("pinWheel",x,[0,.9,.07]),y=o("rockets",t);r("toyRockets",y);let h=[-1.36,1.36].map(c=>r("flame",y,[c,1.18,2.1]));return{show(c){for(let{id:v}of Ci)s[v].g.visible=c.includes(v)},pop(c){let v=s[c];v.g.visible=!0,v.t=0},step(c,v,w,S,M){let b=OM(1,w/9),m=.2+.8*b;for(let{id:E}of Ci){let T=s[E];if(T.t>1.2)continue;T.t+=c;let P=T.t>1.2?1:FM(.01,1-UM(-T.t*6)*Math.cos(T.t*15)*1);T.g.scale.setScalar(P),T.g.position.set(T.at[0],T.at[1]+(T.at[1]?0:(1-P)*1.5),T.at[2])}a.visible&&(u.rotation.set(.1*Us(v*2.3),M*.8,.1*Us(v*1.3)),d.rotation.z=.7*Us(v*13),l.rotation.z=-S*.25,a.position.y=s.dog.at[1]+.03*Math.abs(Us(v*9))*b),g.visible&&g.rotation.set(.1*m+.05*Us(v*7),.35*Us(v*6)*m,.07*Us(v*5)-S*.4),f.visible&&f.rotation.set(.32*m+.08*Us(v*2.7),0,.12*Us(v*2.1)-S*.6+.12),x.visible&&(_.rotation.z-=c*(1.2+w*1.1)),y.visible&&h.forEach((E,T)=>{E.scale.set(1,1,.45+.75*b+.18*Us(v*31+T*2)),E.rotation.z=Math.floor(v*12+T)*1.3%(BM*2)})}}}var kM=[.88,.604,.852,.8,.904,.768,.855,.788,.809,.843],po=(i,e)=>{let t=String(e);i.dataset.n!==t&&(i.dataset.n=t,i.setAttribute("aria-label",t),i.setAttribute("role","img"),i.replaceChildren(...[...t].map(n=>{let s=document.createElement("i"),r=kM[n];return s.className="digit",s.style.backgroundPosition=`${n*100/9}% 0`,s.style.margin=`-.1em ${((r-1.2)/2).toFixed(3)}em`,s})))};var ui=i=>document.getElementById(i),{sin:hi,cos:sh,PI:mo,min:rh,max:Km,exp:jm,abs:Qm}=Math,Df=(i,e)=>1-jm(-i*e),oh=["hat","hair","top","legs"],zM={hat:Ri,hair:ea,top:io,legs:ta};function eg({kit:i,near:e,blob:t,shadowMap:n,ute:s,paint:r,toys:o,onDone:a,onCoins:l,worn:u}){let d=new kr,g=new oi(17,16/9,1,200),f=ui("builder"),x=new ut(new kn(2,2),new zn({depthWrite:!1,depthTest:!1,uniforms:{a:{value:1.78},uDent:gt.uDent},vertexShader:"varying vec2 p; void main(){ p = position.xy; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:`uniform float a; uniform sampler2D uDent; varying vec2 p; void main(){ vec2 q = vec2(p.x * a, p.y); vec4 t = texture2D(uDent, q * 0.42 + 0.2), s = texture2D(uDent, q * vec2(0.10, 0.25) + 0.6); // rolled flat and patted down by hand, paler where the light falls
      float d = length((p - vec2(-0.49, 0.05)) * vec2(a, 1.15)) + (s.a - 0.5) * 0.5; vec3 c = mix(vec3(0.99, 0.87, 0.62), vec3(0.94, 0.65, 0.40), smoothstep(0.1, 1.5, d)); c = mix(c, vec3(0.86, 0.50, 0.33), smoothstep(-0.55, -1.25, p.y + (s.z - 0.55) * 0.3) * 0.8);
      gl_FragColor = vec4(c * (1.0 + dot(vec2(0.5) - t.xy, vec2(-0.6, 0.8)) * 0.62 + (t.z - 0.55) * 0.20), 1.0); }`}));x.renderOrder=-10,x.frustumCulled=!1,d.add(x);let _=nt({lump:.4,freq:.7,round:!0}),y=ul(e,_),h=new ut(i.get("stand"),nt({lump:.4,freq:.4,round:!0}));d.add(y.root,h);let c=new kn(1,1);c.rotateX(-mo/2);let v=new ut(c,Nn(t,.8));v.position.y=.012,v.renderOrder=-4,h.renderOrder=-8,d.add(v);let w=new Ua(3.7,40);w.rotateX(-mo/2);{let ge=w.attributes.position,de=qs.ute;for(let Re=0;Re<ge.count;Re++)w.attributes.uv.setXY(Re,(ge.getX(Re)/de+1)/8,1-(ge.getZ(Re)/de+1)/8)}let S=new ut(w,Nn(n,.8));S.renderOrder=-4,d.add(S);let M=new ie(0,-1,0),b=new ie,m=new Dn,E=new ie,T={on:!1,who:0,t:0,air:0,up:0,pop:9,party:0,home:null,look:null,before:null,ute:"teal",turn:0,box:!1,back:!1},P=(ge,de)=>{let Re=document.createElement("div");Re.innerHTML=ge;let Ze=Re.firstElementChild;return de.appendChild(Ze),Ze},U=oh.flatMap((ge,de)=>[-1,1].map(Re=>{let Ze=P(`<button class="arr r${de} ${Re<0?"l":""}" aria-label="${Re<0?"previous":"next"} ${ge}"><img src="${f.dataset.arrow}" alt=""></button>`,f);return Ze.onclick=()=>_e(ge,Re),Ze}));oh.forEach((ge,de)=>{let Re=P(`<img class="what r${de}" src="${f.dataset[ge]}" alt="">`,f);Re.onclick=()=>_e(ge,1)});let H=Array.from({length:12},(ge,de)=>{let Re=P('<button class="tile"><i></i><span></span></button>',ui("shelf"));return Re.onclick=()=>Ne(de),Re}),I=["skin","tint","dye"].map(ge=>{let de=ui("pot-"+ge);return de.onclick=()=>K(ge),de}).map(ge=>{let de=ge.querySelector("canvas"),Re=de.getContext("2d"),Ze=new Image,ze="#fff",He=()=>{if(!Ze.naturalWidth)return;let[_t,sn]=[de.width,de.height];Re.globalCompositeOperation="source-over",Re.clearRect(0,0,_t,sn),Re.drawImage(Ze,0,0,_t,sn),Re.globalCompositeOperation="multiply",Re.fillStyle=ze,Re.fillRect(0,0,_t,sn),Re.globalCompositeOperation="destination-in",Re.drawImage(Ze,0,0,_t,sn)};return Ze.onload=He,Ze.src=de.dataset.pot,_t=>{_t!==ze&&(ze=_t,He())}}),N=[0,1,2].map(ge=>{let de=ui("who"+ge);return de.onclick=()=>{T.who!==ge&&(z(),ce(ge),Js())},de});ui("done").onclick=()=>{z(),oe(),a()},ui("buy").onclick=p,ui("tabpaint").onclick=()=>Y(!1),ui("tabtoys").onclick=()=>Y(!0);let Y=ge=>{T.box!==ge&&(z(),T.box=ge,T.back=!1,Js(),be())},F=ge=>!ge.price||Qe.owned.includes(ge.id),X=ge=>sa.find(de=>de.id===ge&&!F(de)),V=()=>T.who===2?ls.find(ge=>ge.id===T.ute&&!F(ge)):T.look&&["hat","top","legs"].map(ge=>X(T.look[ge])).find(Boolean);function z(){if(T.who===2)V()&&(T.ute=Qe.ute),Qe.ute=T.ute,r.set(T.ute);else if(T.look){for(let ge of["hat","top","legs"])X(T.look[ge])&&(T.look[ge]=T.before[ge]);Qe.looks[T.who]=T.look}}let oe=()=>oo();function ce(ge){T.who=ge,T.ute=Qe.ute,T.back=!1,ge<2?(T.look={...Qe.looks[ge]},T.before={...T.look},y.wear(T.look)):T.look=null,y.root.visible=ge<2,s.visible=ge===2,T.pop=0,f.classList.toggle("car",ge===2),N.forEach((de,Re)=>de.classList.toggle("on",Re===ge)),be()}function be(){let ge=T.who===2?ls:sa,de=V(),Re=T.who===2&&T.box;if(ui("tabpaint").classList.toggle("on",!T.box),ui("tabtoys").classList.toggle("on",T.box),H.forEach((Ze,ze)=>{if(Ze.classList.toggle("toy",Re),Ze.classList.toggle("shut",Re&&!Qe.won.includes(Ci[ze].id)),Re){let{id:Le}=Ci[ze],ve=Qe.won.includes(Le),tt=ve?ze:12;Ze.firstChild.style.backgroundPosition=`${tt%7*100/6}% ${Math.floor(tt/7)*100}%, center`,Ze.classList.toggle("on",ve&&u().includes(Le)),Ze.lastChild.textContent="",delete Ze.lastChild.dataset.n,Ze.setAttribute("aria-label",ve?Le:"a present still to win");return}let He=ge[ze],_t=ze+(T.who===2?12:0),sn=T.who===2?T.ute===He.id:oh.every(Le=>Le==="hair"||T.look[Le]===He.wear[Le]);Ze.firstChild.style.backgroundPosition=`${_t%6*20}% ${Math.floor(_t/6)*100/3}%`,Ze.classList.toggle("on",sn),F(He)?(Ze.lastChild.textContent="",delete Ze.lastChild.dataset.n):po(Ze.lastChild,He.price),Ze.setAttribute("aria-label",He.id)}),T.look){let Ze=io[T.look.top],ze=Rs[Object.keys(Ze.dye)[0]];[na[T.look.skin],no[T.look.tint],so[T.look.dye]||ze].forEach((He,_t)=>I[_t](He))}ui("buy").style.display=de?"":"none",de&&(po(ui("cost2"),de.price),ui("buy").classList.toggle("poor",Qe.coins<de.price)),po(ui("jar"),Qe.coins),ui("heap2").style.transform=`translateY(${(100-96*rh(1,Qe.coins/ro)**.9).toFixed(1)}%)`}let Q=()=>{T.look?y.wear(T.look):r.set(T.ute),T.pop=0,be()};function _e(ge,de){{let Re=Object.keys(zM[ge]).filter(ze=>!X(ze)),Ze=Re.indexOf(T.look[ge]);T.look[ge]=Re[(Ze+de+Re.length)%Re.length]}T.air=ge==="hair"?4:0,Mr(),Q()}let Ee=["dog","flag","balloons","pinwheel","rockets","flowers"];function Ne(ge){if(T.who===2&&T.box){let{id:de}=Ci[ge];if(!Qe.won.includes(de)){Wi();let Ze=H[ge];Ze.classList.remove("no"),Ze.offsetWidth,Ze.classList.add("no");return}let Re=u().indexOf(de);for(let Ze of new Set([Qe.toys,u()])){let ze=Ze.indexOf(de);Re<0&&ze<0?Ze.push(de):Re>=0&&ze>=0&&Ze.splice(ze,1)}o.show(u()),T.back=Ee.includes(de),Re<0?(o.pop(de),Ks()):Mr(),oo(),T.pop=0,be();return}if(T.who===2){let de=ls[ge];if(T.ute===de.id&&!F(de))return p();T.ute=de.id}else{let de=sa[ge];if(!F(de)&&oh.every(Re=>Re==="hair"||T.look[Re]===de.wear[Re]))return p();Object.assign(T.look,de.wear,{dye:ge?0:T.look.dye})}T.air=0,aa(),Q()}function K(ge){let de={skin:na,tint:no,dye:so}[ge].length;T.air=ge==="tint"?4:0,ge==="tint"&&T.look.hair==="bald"?T.look.hair="short":T.look[ge]=(T.look[ge]+1)%de,aa(),Q()}function p(){let ge=V();if(!ge)return;let de=Re=>{Re.classList.remove("no"),Re.offsetWidth,Re.classList.add("no")};if(Qe.coins<ge.price){co(),de(ui("buy")),de(ui("jar").parentNode);return}Qe.coins-=ge.price,Qe.owned.push(ge.id),l(),Zu(rh(8,ge.price)),lo(),T.party=2.2,T.pop=0,z(),oo(),be()}return{S:T,scene:d,camera:g,redress(){T.look&&y.wear(T.look)},open(ge=0){T.on=!0,T.t=0,T.air=T.up=0,T.home=s.parent,d.add(s),s.position.set(0,0,0),s.rotation.set(0,0,0),s.scale.set(1,1,1);for(let de of s.children)de.position.z=0,de.rotation.x=0;document.body.classList.add("build"),ce(ge)},close(){T.on=!1,T.home.add(s),s.visible=!0,document.body.classList.remove("build")},step(ge){T.t+=ge,T.pop+=ge,T.party=Km(0,T.party-ge);let de=T.t,Re=T.who===2,Ze=innerHeight,ze=rh(Ze/100,innerWidth/178),He=Re?8.4:3.3,_t=Re?28.7:11.3;gt.uTime.value=de;let sn=T.pop<.55?hi(T.pop/.55*mo):0,Le=T.pop<.9?.1*hi(T.pop*16)*jm(-T.pop*4):0;if(Re)s.position.y=.22*sn+(T.party>0?.2*Qm(hi(de*9)):0),s.scale.set(1-Le*.3,1+Le*.7,1-Le*.3),T.turn+=((T.back?1.75:0)-T.turn)*Df(3.5,ge),o.step(ge,de,3,0,.6*hi(de*.8));else{let Te=rh(1,T.pop/.75),Ft=(1-(1-Te)*(1-Te))*mo*2,et=T.party>0;y.root.rotation.y=mo+.35+.42*hi(de*.6)+(T.pop<.75?Ft:0),y.root.position.y=.24*sn+(et?.18*Qm(hi(de*9)):0),y.root.scale.set(1-Le*.5,1+Le,1-Le*.5),y.head.rotation.set(0,.1*hi(de*.9),.05*hi(de*1.7)),y.legs.rotation.y=0,y.sway(de,3+4*sn),T.air=Km(0,T.air-ge),T.up+=((T.air>0?1:0)-T.up)*Df(T.air>0?9:12,ge),!T.air&&T.up<.02&&(T.up=0),y.air(T.up,de),y.arms.forEach((je,L)=>{let A=L?1:-1;et||T.pop<.5?b.set(A*(.6+.2*hi(de*16)),1,.1):L&&de%9<1.6?b.set(.7+.3*hi(de*9),1,-.15):b.set(A*.62,-.8+.05*hi(de*2.2),-.05),m.setFromUnitVectors(M,b.normalize()),je.quaternion.slerp(m,Df(12,ge))})}let ve=Re?3.75:.86;h.scale.set(ve,Re?1.6:1,ve),v.scale.set(1.35,1,1.35),v.position.y=.014,v.visible=!Re,S.visible=Re,S.position.set(-In[0]*s.position.y*.6,.03,-In[2]*s.position.y*.6);let tt=Re?mo+.8+T.turn+(.55-.1*T.turn)*hi(de*.45):.35,Ye=43.5/100*He,vt=Re?.3:.12,bt=sh(tt),W=Re?hi(tt):-hi(tt),Gt=Re?-hi(tt):hi(tt),mt=sh(tt),Nt=Re?1.75:1.3;g.aspect=innerWidth/Ze,g.fov=2*Math.atan(He/2*(Ze/(100*ze))/_t)*180/mo,g.near=_t*.7,g.far=_t*1.5,g.updateProjectionMatrix(),x.material.uniforms.a.value=g.aspect,E.set(bt*Ye,Nt,W*Ye),g.position.set(E.x+Gt*_t*sh(vt),Nt+hi(vt)*_t,E.z+mt*_t*sh(vt)),g.lookAt(E)}}}var{min:IT,max:HM,sin:Ml,cos:tg,random:Cr}=Math,VM=i=>i<0?0:i>1?1:i,ah=i=>(i=VM(i),i*i*(3-2*i)),Ji=(...i)=>new ie(...i),ng={uSunC:Ji(.56,.52,.54),uSkyC:Ji(.46,.48,.58),uGndC:Ji(.36,.25,.22),uRimC:Ji(.34,.33,.42),uFogC:Yr("#ad948f")},Uf={uSunC:Ji(.5,.46,.45),uSkyC:Ji(.6,.59,.62),uGndC:Ji(.46,.39,.36),uRimC:Ji(.4,.38,.4),uFogC:Yr("#dccdbb")},ig=Gi[0].light,GM=Uf.uFogC,sg=40;function Nf(i,e,t){let n=Ct(i),s=new za;s.index=n.index,s.setAttribute("position",n.attributes.position),s.setAttribute("nrm",n.attributes.nrm),s.instanceCount=e;let r=new Float32Array(e*4),o=11;for(let l=0;l<r.length;l++)o=o*16807%2147483647,r[l]=l%4===3?((l-3)/4+.5)/e:o/2147483647;s.setAttribute("seed",new Hr(r,4));let a=new ut(s,new zn({uniforms:{uTime:gt.uTime,uL:gt.uL,uSunC:gt.uSunC,uSkyC:gt.uSkyC,uGndC:gt.uGndC,uFogC:gt.uFogC,uDent:gt.uDent,uBend:gt.uBend,uHeave:gt.uHeave,uRain:{value:0}},vertexShader:`attribute vec4 seed, nrm; uniform float uTime, uRain; varying vec3 vN, vC; varying vec2 vT; varying float vF; ${Bu}
      vec2 around(vec2 p){ return vec2(mod(p.x - cameraPosition.x, 40.0) - 20.0 + cameraPosition.x, mod(p.y - cameraPosition.z, ${sg}.0) - 35.0 + cameraPosition.z); }
      mat2 turn(float a){ float c = cos(a), s = sin(a); return mat2(c, s, -s, c); }
      void main(){ vec3 w, N = nrm.xyz; ${t} vN = N; vT = (position.xy + position.zz * vec2(0.55, 0.45)) * 0.17 + seed.xz * 7.0; float shade = fract(seed.y * 23.0); vC = mix(vec3(0.055, 0.21, 0.44), vec3(0.13, 0.36, 0.58), shade); vF = smoothstep(60.0, 260.0, distance(w, cameraPosition)) * 0.44; w = bend(w); gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.0); }`,fragmentShader:`uniform sampler2D uDent; uniform vec3 uL, uSunC, uSkyC, uGndC, uFogC; varying vec3 vN, vC; varying vec2 vT; varying float vF;
      void main(){ vec4 t = texture2D(uDent, vT); vec3 N = normalize(normalize(vN) + vec3(0.5 - t.x, 0.5 - t.y, t.x - 0.5) * 1.5); vec3 sun = clamp(dot(N, uL) * vec3(0.74, 0.80, 0.83) + vec3(0.26, 0.20, 0.17), 0.0, 1.0);
      vec3 c = vC * (0.80 + 0.4 * t.z) * (uSunC * sun * 1.25 + mix(uGndC, uSkyC, N.y * 0.5 + 0.5) + 0.07); gl_FragColor = vec4(sqrt(mix(c, uFogC, vF)), 1.0); }`}));return a.frustumCulled=!1,a.visible=!1,a}function rg({scene:i,M:e,world:t,camera:n}){let s=(F,X,V,z)=>`float big = fract(seed.x * 53.0); vec2 q = ${F===40?"around(seed.xz * 40.0)":`vec2(mod(seed.x * ${F}.0 - cameraPosition.x, ${F}.0) - ${F/2}.0 + cameraPosition.x, mod(seed.z * 120.0 - cameraPosition.z, 120.0) - 122.0 + cameraPosition.z)`}; float y = mod(seed.y * ${X}.0 - uTime * (14.0 + 5.0 * big), ${X}.0);
    float k = smoothstep(${V}, distance(q, cameraPosition.xz)) * step(seed.w, uRain) * (0.75 + 0.5 * big) * ${z}; vec3 p = position * vec3(0.15, 0.22 + 0.12 * fract(seed.z * 17.0), 0.15);
    mat2 spin = turn(seed.y * 40.0), tip = turn(-0.16 + (fract(seed.y * 37.0) - 0.5) * 1.1); p.xz = spin * p.xz; N.xz = spin * N.xz; p.xy = tip * p.xy; N.xy = tip * N.xy; w = vec3(q.x + y * 0.16, y, q.y) + p * k;`,r=Nf(e.crumb,190,s(40,16,"2.5, 6.0","1.0")),o=Nf(e.crumbFar,460,s(120,30,"28.0, 40.0","2.2")),a=Nf(e.splat,90,`float t = uTime * 1.15 + seed.x * 7.0, id = floor(t), f = floor(fract(t) * 11.0) / 11.0; vec2 h = fract(sin(vec2(dot(vec2(id, seed.x), vec2(12.7, 311.7)), dot(vec2(id, seed.z), vec2(26.9, 183.3)))) * 4375.85), q = around(h * vec2(40.0, ${sg}.0));
    float on = step(seed.w, uRain) * smoothstep(3.0, 6.0, distance(q, cameraPosition.xz)), out1 = f < 0.05 ? 0.45 : f < 0.14 ? 0.85 : 1.0, k = on * out1 * (1.0 - smoothstep(0.40, 0.88, f)) * (0.20 + 0.13 * fract(seed.y * 91.0)); float tall = f < 0.05 ? 2.6 : f < 0.14 ? 1.3 : 0.8;
    mat2 spin = turn(h.x * 40.0); vec3 p = position; p.xz = spin * p.xz; N.xz = spin * N.xz; w = vec3(q.x, 0.02, q.y) + vec3(p.x, p.y * tall, p.z) * k;`),l=new dt,u=nt({backdrop:!0,up:!0,round:!0,lump:.7,freq:.05,haze:.12,tint:[.33,.345,.43],glow:.03}),d=[],g=7,f=()=>(g=g*16807%2147483647)/2147483647;for(let[F,X,V,z]of[[215,33,1.75,.15],[170,32.5,1.6,.17],[128,31,1.35,.2]])for(let oe=-1.75+f()*.1;oe<1.75;oe+=z*(.85+.3*f())){let ce=F+f()*14,be=X+(f()-.5)*5;d.push({m:e[f()<.5?"cloud1Far":"cloud2Far"],x:Ml(oe)*ce,y:be,z:-tg(oe)*ce,s:V*(.85+.4*f()),r:-oe+(f()-.5)*.5,tint:.8+f()*.2})}let x=new ut(Ct(Wn(d)),u);x.frustumCulled=!1;let _={uDown:{value:0}},y=["bolt1","bolt2"].map(F=>new ut(Ct(e[F]),new zn({uniforms:_,vertexShader:"attribute vec4 nrm; varying vec3 vN; varying float vH; void main(){ vH = position.y; vN = normalize(mat3(modelViewMatrix) * nrm.xyz); vec4 p = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * p; }",fragmentShader:"uniform float uDown; varying vec3 vN; varying float vH; void main(){ if (vH < 1.0 - uDown) discard; vec3 N = normalize(vN); float l = clamp(dot(N, vec3(-0.55, 0.45, 0.70)) * 0.75 + 0.25, 0.0, 1.0); gl_FragColor = vec4(mix(vec3(0.93, 0.58, 0.16), vec3(1.0, 0.93, 0.56), l), 1.0); }"}))),h=[r,o,a],c=new dt;c.add(...y),c.visible=!1,l.add(x,c),l.visible=!1,i.add(...h,l);for(let F of y)F.frustumCulled=!1;y.forEach(F=>{F.renderOrder=-8.4}),x.renderOrder=-8.3,a.renderOrder=-2,r.renderOrder=o.renderOrder=8;let v=12,w=6,S=nt({up:!0,round:!0,lump:.6,freq:.1,tint:[.98,.95,.94],glow:.16}),M=new Bi(Ct(e.cloud1Far),S,v);M.frustumCulled=!1,M.visible=!1,i.add(M);let b=new an,m=Ji(),E=Ji(),T=new Dn,P=Ji(0,1,0),U=(F,X)=>{let V=Ml(F*127.1+X*311.7)*43758.5;return V-Math.floor(V)},H=F=>{let X=Math.floor(-n.position.z/w)-1;for(let V=0;V<v;V++){let z=X+V,oe=(z%80+80)%80,ce=z%2?1:-1,be=z*w,Q=ce*(11+9*U(oe,1))+1.8*Ml(F*.16+oe),_e=.22+.13*U(oe,2);M.setMatrixAt(V,b.compose(m.set(kt(be)+Q,_e*3.1+.2*Ml(F*.3+oe*2)+Jd(kt(be)+Q,-be,n.position),-be),T.setFromAxisAngle(P,U(oe,3)*6.28),E.set(_e*1.15,_e*1.45,_e*1.5)))}M.instanceMatrix.needsUpdate=!0},D=Ji(),I={kind:"sun",cloud:0,wet:0,mist:0,next:0,flash:9,boom:0},N=(F,X,V,z=0)=>{for(let be in ng)gt[be].value.lerpVectors(ig[be],ng[be],F),z&&gt[be].value.lerp(Uf[be],z);gt.uMist.value=z,gt.uSkyC.value.addScalar(X*.3),gt.uSunC.value.addScalar(X*.16),gt.uStorm.value=F,gt.uFlash.value=X,gt.uShade.value=(1-.55*F)*(1-.45*z),gt.uWet.value=V,u.uniforms.uGlow.value=.03+.22*X;let oe=1-.3*V;t.ground.uniforms.uTint.value.set(oe,oe*.99,1-.24*V);let ce=1-.5*F;t.clouds.uniforms.uTint.value.set(ce,ce,ce*1.04)},Y=F=>{I.kind=F,I.mist=F==="fog"?1:0,I.wet=F==="rain"||F==="storm"?1:0,I.cloud=I.wet?F==="storm"?1:.78:0,I.next=3,I.flash=9,I.boom=0,t.rainy(I.wet>0),t.foggy(I.mist>0)};return{S:I,plan(F,X){if(!F)return Y("sun");let V=ce=>Qe[ce]>0?(Qe[ce]--,!1):!X,z=V("dry");V("mist")?(Qe.mist=ff(),Y("fog")):z?(Qe.dry=Cr()<.5?4:5,Y(Cr()<.55?"rain":"storm")):Y("sun"),vr()},go(F){ig=Gi[F].light,Uf.uFogC=Gi[F].mist||GM,gt.uSky.value=Gi[F].sky},force:Y,clear(){N(0,0,0),dl(0)},step(F){if(I.flash+=F,I.kind==="storm"&&(I.next-=F)<=0){I.next=8+Cr()*7,I.flash=0,I.boom=.9+Cr()*.9,n.getWorldDirection(D);let ce=Math.atan2(D.x,-D.z)+(Cr()-.5)*.75,be=36,Q=176,_e=be*(1.15+Cr()*.3),Ee=Cr()<.5;c.position.set(Ml(ce)*Q,-.075*Q,-tg(ce)*Q),c.rotation.y=-ce,c.scale.set(Cr()<.5?-_e:_e,be+.075*Q-1,_e),y.forEach((Ne,K)=>{Ne.visible=K===0===Ee})}I.boom>0&&(I.boom-=F)<=0&&ym(.9);let X=I.flash,V=X<.12?ah(X/.12):Math.exp(-(X-.12)*4.2);_.uDown.value=ah(X/.13)*(X<.5?1.1:HM(0,1.1*(1-ah((X-.5)/.3)))),N(ah(I.cloud),X<2?V:0,I.wet,I.mist),M.visible=I.mist>0,I.mist&&H(gt.uTime.value);let z=I.wet>0,oe=I.kind==="storm"?1:z?.7:0;for(let ce of h)ce.visible=z,ce.material.uniforms.uRain.value=oe;dl(oe),l.visible=z,z&&l.position.set(n.position.x,0,n.position.z),c.visible=X<1.6},get wet(){return I.wet},get rain(){return r},showAll(F){for(let X of[...h,M,l,c,...y])X.visible=F}}}var St=i=>document.getElementById(i),Ff=i=>window.ASSETS&&window.ASSETS[i]||`${i}?v=${21}`,{min:On,max:$n,abs:Yt,sin:Pt,cos:Di,exp:fa,atan2:Sl,floor:Pr,PI:Zn,hypot:lh,random:bn}=Math,yn=(i,e,t)=>i<e?e:i>t?t:i,Un=(i,e,t)=>i+(e-i)*t,qi=(i,e)=>1-fa(-i*e),Ni=(i=0,e=0,t=0)=>new ie(i,e,t);window.addEventListener("error",i=>{St("stats").textContent=`problem: ${i.message} \xB7 v${21}`});window.addEventListener("unhandledrejection",i=>{St("stats").textContent=`problem: ${i.reason&&i.reason.message||i.reason} \xB7 v${21}`});async function WM(){let i=St("view"),e;try{e=new Lu({canvas:i,antialias:!0,powerPreference:"high-performance",stencil:!1})}catch{St("loading").classList.add("no"),St("stats").textContent=`no 3D \xB7 v${21} \xB7 ${navigator.userAgent}`;return}e.outputColorSpace=Br,e.setPixelRatio(1),e.setClearColor(15771752,1);let t=new kr,n=new oi(46,16/9,.5,700);gt.uTex.value=Z0(),gt.uDent.value=J0(),gt.uBend.value=Zd;let s=C=>new Promise((j,pe)=>new Ba().load(Ff(C),j,void 0,()=>pe(new Error(C)))),r=async C=>{if(window.ASSETS)return ku(Uint8Array.from(atob(window.ASSETS[C].split(",")[1]),pe=>pe.charCodeAt(0)).buffer);let j=await fetch(Ff(C));if(!j.ok)throw new Error(`${C} ${j.status}`);return ku(await j.arrayBuffer())},[o,a,l,u,d,g,f]=await Promise.all([r("models.bin"),r("garden.bin"),r("jungle.bin"),s("shadows.png"),s("shadows2.png"),s("shadows3.png"),s("shadows4.png")]),x={...o,...a,...l},_={};for(let C of["coin","coinFar","puff","loon"])_[C]=Ct(x[C]);let y=df(x);for(let C of ia)_[C]=y.get(C);let h=[rm(t,x,u),dm(t,x,g),pm(t,x,f)],c=h[0];t.add(em());let v=rg({scene:t,M:x,camera:n,world:{get ground(){return c.ground},get clouds(){return c.clouds},rainy:C=>c.rainy(C),foggy:C=>c.foggy(C)}}),w=nt({lump:.45,freq:.36,round:!0}),S=nt({lump:.4,freq:.7,round:!0}),M=new dt;M.name="ute",t.add(M);let b=gm(y,x),m=xm();m.set(Qe.ute);let E=[["panels","front"],["tray","back"]].map((C,j)=>{let pe=new dt,Fe=new dt;return Fe.add(new ut(b[C[0]],m.mats[j]),new ut(b[C[1]],w)),pe.add(Fe),M.add(pe),{g:pe,shell:Fe}}),T=E[1].shell,P=q0.map(([C,j,pe],Fe)=>{let ye=new dt,lt=new ut(y.get("wheel"),S);return ye.position.set(C,j,pe),ye.add(lt),E[Fe<2?0:1].g.add(ye),{hub:ye,w:lt}}),U=null,H=!1,D={get:(C,j)=>(H&&U?U:y).get(C,j)},I=ul(D,S),{root:N,chest:Y,head:F,arms:X}=I;N.position.set(...Uu),T.add(N);let V=[.74,.7,.72],z=nt({lump:.4,freq:.7,round:!0,tint:V}),oe=ul(y,z,{seated:!0}),ce=Jm(y,E[0].shell,T),be=Zm(y);M.add(be.root);let Q,_e=Uu,Ee=!1,Ne=()=>p.mode==="title"?Qe.toys:p.toys,K=C=>{Ee=C,E.forEach(j=>{j.g.visible=!C}),be.root.visible=C,_e=C?Lf.mate:Uu,(C?be.deck:T).add(N),(C?be.deck:E[0].shell).add(oe.root),N.position.set(..._e),oe.root.position.set(...C?Lf.driver:[.44,.85,-.5]),oe.root.scale.setScalar(C?1:.82),z.uniforms.uTint.value.set(...C?[1,1,1]:V),oe.open=C,oe.look&&oe.wear(oe.look)},p={stage:"go",run:20,hat:null,lost:!1,y:0,vy:0,gap:0,shock:0,slowT:0,slowV:0,peek:0,dodge:1,wet:!1,plan:{hat:0,cut:1},tally:{},toys:[],mode:"title",s:20,o:0,vo:0,skid:0,drift:0,place:0,nose:0,tilt:0,speed:8,wheel:0,steer:0,yaw:0,lean:0,count:0,grab:0,party:0,view:0,time:0,camYaw:Si(20),puffT:0,face:.5,f:1,turn:0,spin:0,look:0,from0:0,swing:1,tapped:-9,whirl:0,quake:0,high:0,brace:!1,five:0,bump:0};K(!1);let ge=C=>{if(C=C&&!!U,C!==H){H=C;for(let j of ia)_[j]=D.get(j);_.mine=Wu(D,Qe.looks[0]),I.wear(Qe.looks[0]),Q=void 0}},de=()=>{_.mine=Wu(D,Qe.looks[0]),I.wear(Qe.looks[0]),oe.wear(Qe.looks[1]),oe.arms.forEach((j,pe)=>{let Fe=pe?1:-1;j.quaternion.setFromUnitVectors(Ni(0,-1,0),Ni(-Fe*.06,-.16,-1).normalize())}),m.set(Qe.ute),ce.show(Ne());let C=ls.find(j=>j.id===Qe.ute);be.colour([1,3,5].map(j=>parseInt((C.id==="rainbow"?"#f07db0":C.c).slice(j,j+2),16))),Q=void 0};de();let Re=(()=>{let C=new kn(qs.ute*2,qs.ute*2);C.rotateX(-Zn/2);let j=C.attributes.uv;for(let Fe=0;Fe<4;Fe++)j.setXY(Fe,j.getX(Fe)/4,.75+j.getY(Fe)/4);let pe=new ut(C,Nn(u,.66));return pe.position.y=.055,pe.renderOrder=-3,pe.material.depthTest=!1,pe.frustumCulled=!1,t.add(pe),pe})(),Ze=(()=>{let C=tl.ride,j=new kn(C*2,C*2),pe=Object.keys(tl).indexOf("ride"),Fe=j.attributes.uv;j.rotateX(-Zn/2);for(let lt=0;lt<4;lt++)Fe.setXY(lt,(pe%4+Fe.getX(lt))/4,(1-Pr(pe/4)+Fe.getY(lt))/2);let ye=new ut(j,Nn(d,.66));return ye.position.y=.055,ye.renderOrder=-3,ye.material.depthTest=!1,ye.frustumCulled=!1,ye.visible=!1,t.add(ye),ye})(),ze=new ut(y.get("gift"),S);ze.visible=!1,M.add(ze);for(let C of[M])C.traverse(j=>{j.frustumCulled=!1});let He=14,_t=48,sn=56,Le=40,ve=56,tt=(C,j,pe)=>{let Fe=new Bi(C,j,pe);return Fe.frustumCulled=!1,Fe.instanceMatrix.setUsage(wd),t.add(Fe),Fe},Ye=tt(_.coin,nt({lump:.5,freq:.62,glow:.07}),_t),vt=tt(_.coinFar,Ye.material,_t),bt=nt({lump:.4,freq:.4,round:!0}),W=[null,[150,104,214],[84,156,226]].map(C=>tt(C?y.get("loon",{pink:C}):_.loon,bt,6)),Gt=tt(_.puff,nt({tint:[.8,.29,.12],lump:.6,freq:.32,glow:.12}),sn),mt=tt(Ct(x.crumb),nt({tint:[.93,.5,.012],lump:.8,freq:.3,glow:.12}),Le),Nt=(()=>{let j=new Uint8Array(4096);for(let Fe=0;Fe<1024;Fe++){let ye=lh(Fe%32-15.5,Pr(Fe/32)-15.5)/15.5;j[Fe*4]=255*yn(1-ye,0,1)**1.3*1,j[Fe*4+3]=255}let pe=new ss(j,32,32);return pe.magFilter=pe.minFilter=Bn,pe.needsUpdate=!0,pe})(),Te=new kn(1,1);Te.rotateX(-Zn/2);let Ft=tt(Te,Nn(Nt,.7),_t);Ft.position.y=.07,Ft.renderOrder=-3,Ft.material.depthTest=!1;let et=tt(Ct(x.crumb),nt({tint:[.1,.31,.54],lump:.8,freq:.3,glow:.12}),ve),je=[],L=[],A=[],J=[];for(let C=0;C<ve;C++)J.push({t:9,life:1});for(let C=0;C<sn;C++)L.push({t:9,life:1});for(let C=0;C<Le;C++)A.push({t:9,life:1});p.hat=_.mine?"mine":null;let q={x:0,y:0,seen:!1},re={l:0,r:0},Ie=C=>Object.assign(C,{fly:-1,big:1,drop:1,pay:-1,dur:0,wait:0,gone:!!C.extra}),Ve=C=>p.s+C.run-p.run,ae=C=>(C.run-p.run)*p.f,ue=C=>C.kind==="high"||C.kind==="loon";function Ge(){je.length=0;for(let ye=0;ye<He;ye++)je.push(Ie({extra:!0,i:ye,run:0,o:0,y:1.35}));if(p.mode==="title")return;let C=_e[1]+3.5,j=(ye,lt,Rt,Tt)=>je.push(Ie({i:je.length,run:ye,o:lt,y:Rt,kind:Tt})),pe=(ye,lt=ye)=>!If(p).some(Rt=>ye<Rt.at+13&&lt>Rt.at-13)&&!ha.some(Rt=>ye<Rt.at+8&&lt>Rt.at-8),Fe=(ye,lt)=>Et.coinAt(ye)||3.4*Pt(lt*.95)+.9*Pt(lt*2.3);for(let ye=34,lt=0,Rt=0;ye<Hn-26;lt++){if(!pe(ye)){ye+=3,lt--;continue}if(p.mode==="drive"){j(ye,Fe(ye,lt),1.35,"road"),ye+=17;continue}let Tt="ccaccl"[Rt%6],Jt=!Et.busy(ye)&&pe(ye,ye+6);if(Rt++,Tt==="a"&&Jt){let gn=p.mode==="both"?yn(Fe(ye,lt),-2.2,2.2):0;[-.2,.15,-.2].forEach((on,Cn)=>j(ye+Cn*2.7,gn+.25*(Cn-1),C+on,"high")),ye+=5.4+14}else Tt==="l"&&Jt?(j(ye,p.mode==="both"?yn(Fe(ye,lt),-2.2,2.2):.3*Pt(lt),C+1.15,"loon"),ye+=15):p.mode==="both"?(j(ye,Fe(ye,lt),1.35,"road"),ye+=14):(j(ye,(lt%2?1:-1)*(3.3+2.9*Yt(Pt(lt*1.7))),1.9+1.7*Yt(Pt(lt*2.9+1)),"side"),ye+=13)}}function it(C){p.place=C,gr(C),c=h[C],h.forEach(Fe=>{Fe.root.visible=Fe===c}),v.go(C),Gt.material.uniforms.uTint.value.set(...Gi[C].dust);let j=document.documentElement.classList,pe=(C+1)%(Qe.found+1);h.forEach((Fe,ye)=>{j.toggle("in"+ye,ye===C),j.toggle("go"+ye,ye===pe)}),j.toggle("found",Qe.found>0)}function B(C,j=!1){let{hat:pe,lost:Fe}=p,ye=j&&p.place<h.length-1;j&&(Qe.place=ye?p.place+1:0,Qe.found=$n(Qe.found,Qe.place),vr()),it(Qe.place),p.paused=!1,p.mode=C,p.stage="go",document.body.className=C;let lt=C!=="title",Rt=ye?Ee:p.next==="ride"||Qe.ride===0;ye||(p.rode=p.next==="ride",lt&&!Rt&&Qe.ride--),Rt!==Ee&&K(Rt),p.riding=Rt,p.gift&&(p.gift=null,ze.visible=!1),St("prize").className="",St("counter").classList.remove("full"),ct(),ye||(p.toys=[...Qe.toys]),ce.show(Ne()),Object.assign(p,{s:lt?0:20,run:lt?0:20,o:0,vo:0,skid:0,drift:0,yaw:0,y:0,vy:0,gap:0,shock:0,slowT:0,peek:0,party:0,grab:0,nose:0,tilt:0,f:1,turn:0,spin:0,look:0,tapped:-9,whirl:0,quake:0,bump:0,brace:!1,chestT:0,target:null,hat:_.mine?"mine":null,lost:!1,view:lt?1:0,speed:lt?2:8,tally:{},plan:{hat:bn()<.6?0:1,cut:bn()<.4?0:1,bee:Pr(bn()*3),grub:Pr(bn()*3)}}),ye&&Object.assign(p,{hat:pe,lost:Fe}),j&&(Object.assign(p,{y:10.5,vy:-1,party:1.6}),Tm()),p.camYaw=Si(p.s),lt&&p.next&&!Rt?v.force(p.next):v.plan(lt,Rt),lt&&(p.next=null,yt());for(let Tt of[L,A,J])for(let Jt of Tt)Jt.t=9;Et&&Et.fresh(),Ce.price(0),G.t=-1,G.long=te,O.pad=null,Ae(ye?p.count:0,!0),Ge(),pt.fresh(),q.x=0,q.seen=!1,xe=null,M.visible=!0}let me=(C,j,pe)=>{C.style.transform=`translateY(${(100-96*On(1,j/pe)**.9).toFixed(1)}%)`},Me=C=>{Qe.coins=yn(Qe.coins+C,0,ro),vr(),me(St("heap2"),Qe.coins,ro)},Ae=(C,j)=>{p.count=C,p.gift&&p.gift.t<1.3&&(C=hl),po(St("count"),C),me(St("heap"),C,hl);let pe=St("counter");pe.classList.remove("bump"),pe.offsetWidth,C&&!j&&pe.classList.add("bump")},Ce={travel(){It(()=>B(p.mode,!0),!0)},mateHead(C,j){F.updateWorldMatrix(!0,!1),C.set(0,j?0:.3,0).applyMatrix4(F.matrixWorld)},leap(C){G.t=0,G.got=!0,G.kind=0,G.long=yn(C+te/2,te,1.9),Mf(),Ce.count("jump")},hang(C){G.t>=0&&(G.long=$n(G.long,G.t+C+te/2))},bump(){p.bump=14,p.speed=0,p.vy=3.4,p.y=$n(p.y,.01),p.nose=.1,p.shock=.9,Ks()},slow(C,j){p.slowV=C,p.slowT=j},hop(C){p.vy=C,p.y=$n(p.y,.01)},party(C){p.party=C},count(C){p.tally[C]=(p.tally[C]||0)+1},price(C){St("price").style.display=C?"":"none",po(St("cost"),C)},spill(){let C=On(5,p.count);if(!C){co();return}let j=0;Ce.mateHead(Ln);for(let pe of Xe(C))Object.assign(Ie(pe),{gone:!1,run:p.run+14+j*5,o:yn(p.o*.5+(j%2?1:-1)*(.6+bn()*2.4),-4,4),y:1.35,drop:0,wait:j*.05,from:Ln.clone()}),j++;Ae(p.count-j),Me(-j),co(),Mm(j)},pay(C,j){let pe=0;Ce.mateHead(Ln);for(let Fe of Xe(C))Object.assign(Ie(Fe),{gone:!1,pay:0,wait:pe*.11,from:Ln.clone(),to:j.clone()}),pe++;Ae($n(0,p.count-C)),Me(-C)},treat(C,j){let pe=0;for(let Fe of Xe(j))Object.assign(Ie(Fe),{gone:!1,run:p.run,fly:0,dur:.45+pe*.16,from:Ni(C.x+(pe-(j-1)/2)*.5,C.y+.3*(pe%2),C.z)}),pe++},puffs(C,j){for(let pe of L){if(!j)break;if(pe.t<pe.life)continue;j--;let Fe=bn()*6.283;Object.assign(pe,{t:0,life:.7+bn()*.4,x:C.x+Di(Fe)*.4,y:.25,z:C.z+Pt(Fe)*.4,vx:Di(Fe)*3,vy:.8+bn(),vz:Pt(Fe)*3,size:.45+bn()*.4,r:bn()*6})}},drops(C,j,pe,Fe){for(let ye of J){if(!j)break;if(ye.t<ye.life)continue;j--;let lt=bn()*6.283,Rt=.4+bn()*.6;Object.assign(ye,{t:0,life:Fe?.45:.8,x:C.x,y:C.y,z:C.z,vx:Di(lt)*pe*Rt,vz:Pt(lt)*pe*Rt,vy:(Fe?1.6:3)+bn()*pe,size:(Fe?.1:.16)+bn()*.14})}},burst:(...C)=>$e(...C),hand:C=>C.copy(si),ended(){let C=St("won");C.innerHTML="",p.toys.forEach(j=>{let pe=Ci.findIndex(ye=>ye.id===j),Fe=document.createElement("i");Fe.style.backgroundPosition=`${pe%7*100/6}% ${Pr(pe/7)*100}%`,C.appendChild(Fe)}),St("end").classList.toggle("loot",p.toys.length>0)}},Xe=C=>{let j=je.filter(pe=>pe.extra&&pe.fly<0&&pe.pay<0&&pe.drop>=1);return[...j.filter(pe=>pe.gone),...j.filter(pe=>!pe.gone&&ae(pe)<-14)].slice(0,C)};function Be(C,j){if(C.gone||C.fly>=0||C.drop<1)return;let pe=Ve(C);if(ue(C)&&Ce.count("high"),C.kind==="loon"){C.gone=!0,$t.set(kt(pe)+C.o,C.y,-pe),$e($t,16,5),Am(),Ce.treat($t.setY(C.y-1.2),2),Ce.count("pop");return}C.fly=0,C.dur=0,C.from=Ni(kt(pe)+C.o,C.y,-pe),p.grab=.45,p.target=C,j||Mr()}function we(){let C=Ci.map(lt=>lt.id),j=C.filter(lt=>!p.toys.includes(lt)),pe=j.filter(lt=>!Qe.won.includes(lt)),Fe=pe.length&&bn()<.6?pe:j.length?j:C,ye=Fe[Pr(bn()*Fe.length)];Qe.won.includes(ye)||Qe.won.push(ye),p.toys.includes(ye)||p.toys.push(ye),p.gift={id:ye,t:0},Ae($n(0,p.count-hl),!0),vr(),bm(),St("counter").classList.add("full")}function wt(C,j){let pe=p.gift;if(!pe)return;let Fe=pe.t;pe.t+=C;let ye=pe.t,lt=Ee?5.6:3.7,Rt=Tt=>Fe<Tt&&ye>=Tt;if(Rt(1.3)&&(St("counter").classList.remove("full"),Ae(p.count,!0),Ce.party(3.2)),ze.visible=ye>1&&ye<2.5,ze.visible){let Tt=On(1,(ye-1)/.45),Jt=$n(0,ye-1.45),gn=.22*fa(-Jt*6)*Di(Jt*24)*(ye>1.45?1:0),on=ye>2.25?1+(ye-2.25)*1.6:1;ze.position.set(0,Un(lt+7,lt,Tt*Tt),.6),ze.scale.set(on*(1+gn*.6),on*(1-gn),on*(1+gn*.6)),ze.rotation.set(0,.5,ye>1.6?.13*Pt((ye-1.6)*34)*On(1,(ye-1.6)*2):0)}if(Rt(1.45)&&Wi(),Rt(2.5)){ze.getWorldPosition(Ln),Ce.burst(Ln.clone(),40,8),wm(),lo(),ce.show(Ne()),ce.pop(pe.id);let Tt=Ci.findIndex(Jt=>Jt.id===pe.id);St("prize").firstElementChild.style.backgroundPosition=`${Tt%7*100/6}% ${Pr(Tt/7)*100}%`,St("prize").className="on"}Rt(2.7)&&Ks(),ye>5.4&&(St("prize").className="",p.gift=null)}function ot(C,j){Ae(p.count+1),Me(1),Yu(p.count-1),C.gone=!0,$e(j,7,3),p.count>=hl&&!p.gift?we():p.count%10===0&&(p.party=2.2,lo(),$e(j,26,6))}function $e(C,j,pe){for(let Fe of A){if(!j)break;if(Fe.t<Fe.life)continue;j--;let ye=bn()*6.283,lt=bn();Fe.t=0,Fe.life=.6+bn()*.5,Fe.x=C.x,Fe.y=C.y,Fe.z=C.z,Fe.vx=Di(ye)*pe*lt,Fe.vz=Pt(ye)*pe*lt-p.speed*p.f*.8,Fe.vy=2+bn()*pe,Fe.size=.12+bn()*.14}}let $=()=>{let C=null,j=1,pe=Ni(),Fe=n.aspect;for(let ye of je){if(ye.gone||ye.fly>=0||ye.drop<1)continue;let lt=ae(ye),Rt=Ve(ye);if(lt>(v.S.mist?40:62)||lt<-9||(pe.set(kt(Rt)+ye.o,ye.y+jo(kt(Rt)+ye.o,-Rt,n.position),-Rt).project(n),pe.z>1||Yt(pe.x)>1.1))continue;let Tt=lh(n.position.x-kt(Rt)-ye.o,n.position.z+Rt),Jt=.6/(Tt*.4245),gn=lh((pe.x-q.x)*Fe,pe.y-q.y)/$n(.17,Jt*1.7);gn<j&&(j=gn,C=ye)}return C},xe=null,le="remote",Pe=C=>{le="remote",q.x=C.clientX/innerWidth*2-1,q.y=1-C.clientY/innerHeight*2,q.seen=q.steer=!0,re.l=re.r=0},k=window.PointerEvent?"pointer":"mouse";addEventListener(k+"move",Pe,{passive:!0}),addEventListener(k+"down",C=>{Pe(C),oa(),!(ke.S.on||p.paused)&&(C.target.closest&&C.target.closest("button")||Et.press(!0)||De("pointer"))});let G={t:-1,kind:3,land:9,got:!1},te=.9,he=1.55;function De(C){if(!(p.mode==="title"||p.stage!=="go"||p.paused||ke.S.on||p.tapBy!==C&&p.time-p.tapped<.3)){if(p.tapped=p.time,p.tapBy=C,Et.feed(si)){p.grab=.35,p.target=null;return}if(C==="pointer"&&p.mode==="collect"){let j=$();if(j&&!ue(j)){Be(j);return}}G.t<0&&(G.t=0,G.got=!1,G.long=te,G.kind=(G.kind+1)%4,Mf(),Ce.count("jump"))}}let Oe=1.5,at=()=>je.some(C=>!C.gone&&C.fly<0&&ae(C)<-5&&ae(C)>-170),rt=()=>p.mode!=="title"&&p.stage==="go"&&!p.paused&&!(p.turn>0)&&p.y<.2&&p.run<Hn-58&&!Et.cutting&&(p.f<0||p.run>14);function fe(){rt()&&(p.turn=Oe,p.from0=p.spin,p.swing=p.o*p.f>0?1:-1,q.steer=!1,q.x=0,Rm(),Ce.count("turn"))}St("turn").onclick=()=>{fe(),St("turn").blur()};let Se="",yt=()=>{St("about").textContent=p.next?`next drive: ${{fog:"fog",rain:"rain",storm:"thunderstorm",ride:"dinosaur ride"}[p.next]}`:Se};St("corner").onclick=()=>{if(p.mode!=="title"||xt)return;let C=[null,"fog","rain","storm","ride"];p.next=C[(C.indexOf(p.next||null)+1)%C.length],oa(),Js(),yt();let j=p.next==="ride"||Qe.ride===0;j!==Ee&&(K(j),p.riding=j)};let ct=()=>{let C=p.mode!=="title"&&O.on;St("tip").className=C?"on":"",p.tip=C?8:0},xt=!1,It=(C,j)=>{xt||(xt=!0,j||(oa(),Js(),C!=="title"&&jt()),St("wipe").className="on",setTimeout(()=>{typeof C=="function"?C():B(C),setTimeout(()=>{St("wipe").className="",xt=!1},90)},230))},jt=()=>{try{if(!document.fullscreenElement){let C=document.documentElement.requestFullscreen();C&&C.catch(()=>{})}}catch{}};St("drive").onclick=()=>It("drive"),St("collect").onclick=()=>It("collect"),St("both").onclick=()=>It("both"),St("build").onclick=St("me").onclick=()=>It(()=>ke.open(p.mode==="drive"?1:0)),St("home").onclick=()=>It("title"),St("again").onclick=()=>{Et.choosing?It(p.mode):Et.poke()},St("next").onclick=()=>{if(!Et.choosing||xt){Et.poke();return}Js(),Et.dive(),St("next").blur()},St("place").onclick=()=>It(()=>{Qe.place=(Qe.place+1)%(Qe.found+1),vr(),B("title")}),St("pads").onclick=()=>{oa(),Js(),setTimeout(()=>{location.href=`pads.html?v=${21}`},150)};let Qt={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]},Xt=()=>ke.S.on||p.paused||p.mode==="title"||p.stage==="end",Kt=()=>{mf(!1,0),dl(0),fl(0)},Wt=C=>{C===!!p.paused||C&&(xt||ke.S.on||p.mode==="title"||p.stage==="end")||(p.paused=C,document.body.classList.toggle("paused",C),C?(Kt(),re.l=re.r=0):(q.seen=!1,document.activeElement&&document.activeElement.blur()),Js())};St("onward").onclick=()=>Wt(!1),St("home3").onclick=()=>It("title"),St("halt").onclick=()=>Wt(!0),St("me3").onclick=St("me").onclick,addEventListener("keydown",C=>{let j=Qt[C.key];if(C.key==="Enter"&&!Xt()&&!(document.activeElement&&document.activeElement.closest("button"))&&!C.repeat){C.preventDefault(),Et.press(!1)||De("key");return}if(j){if(j[1]>0&&!Xt()&&!C.repeat&&!(O.on&&Yt(O.y)>.3)&&fe(),C.preventDefault(),Xt()){le="pad",C.repeat||R(...j);return}j[0]&&(j[0]<0?re.l=1:re.r=1,C.repeat||Et.pick(j[0]))}});function R(C,j){let pe=document.activeElement,Fe=[...document.querySelectorAll("button")].filter(gn=>gn.offsetWidth&&getComputedStyle(gn).visibility!=="hidden"),ye=gn=>{let on=gn.getBoundingClientRect();return[on.left+on.width/2,on.top+on.height/2]};if(!Fe.includes(pe)){(ke.S.on?St("shelf").firstChild:p.paused?St("onward"):p.stage==="end"?St("next"):C>0?St("collect"):St("drive")).focus({focusVisible:!0});return}let[lt,Rt]=ye(pe),Tt=null,Jt=1e9;for(let gn of Fe){if(gn===pe)continue;let[on,Cn]=ye(gn),Ki=(on-lt)*C+(Cn-Rt)*j,ds=Yt((on-lt)*j)+Yt((Cn-Rt)*C);if(Ki<8||ds>Ki*2.2)continue;let Qs=Ki*(ds<(C?pe.offsetHeight:pe.offsetWidth)*.4?.4:1)+ds*1.8;Qs<Jt&&(Jt=Qs,Tt=gn)}Tt&&(Tt.focus({focusVisible:!0}),Mr())}let O={x:0,y:0,tilt:0,on:!1,down:!1,side:0,wait:0,back:!1,again:0,pad:null,pull:0},se=()=>{let C=document.activeElement&&document.activeElement.closest("button");return C&&C.offsetWidth&&getComputedStyle(C).visibility!=="hidden"?C:null},ee=!1,ne=()=>{let C=le==="pad"&&Xt();if(C!==ee&&(ee=C,document.documentElement.classList.toggle("steer",C)),C&&!xt&&!se()){let j=ke.S.on?St("shelf").firstChild:p.paused?St("onward"):p.stage==="end"?St("next"):St("drive");j&&j.focus({focusVisible:!0})}};function We(C){if(ne(),(O.wait-=C)>0)return;let j=null,pe=0,Fe=0,ye=!1,lt=!1;try{for(let on of navigator.getGamepads?navigator.getGamepads():[])if(on&&on.connected&&on.axes.length>1&&on.buttons.length){let Cn=js=>!!(on.buttons[js]&&on.buttons[js].pressed),Ki=(Cn(15)?1:0)-(Cn(14)?1:0)||on.axes[0],ds=(Cn(13)?1:0)-(Cn(12)?1:0)||on.axes[1];j=on;let Qs=p.mode==="both"&&!Xt();Qs&&O.pad===null&&(Yt(Ki)>.5||Yt(ds)>.5)&&(O.pad=on.index),(!Qs||O.pad===null||O.pad===on.index)&&(Yt(Ki)>Yt(pe)&&(pe=Ki),Yt(ds)>Yt(Fe)&&(Fe=ds)),ye=ye||Cn(0)||Cn(1)||Cn(2)||Cn(3),lt=lt||Cn(8)||Cn(9)||Cn(16)||Cn(17)||Cn(4)&&Cn(5)}}catch{j=null}if(!!j!==O.on&&(O.on=!!j,document.documentElement.classList.toggle("pad",O.on),ct()),!j){O.wait=.5,O.x=O.y=0,O.pad=null;return}O.y=Fe;let Rt=le==="pad";(ye||lt||Yt(pe)>.5||Yt(Fe)>.5)&&(le="pad"),O.x=Yt(pe)<.15?0:(pe-.15*Math.sign(pe))/.85;let Tt=Yt(Fe)>Yt(pe)&&Yt(Fe)>.6?Math.sign(Fe):0,Jt=Tt?0:pe>.6?1:pe<-.6?-1:0,gn=(Jt||Tt)&&(Jt!==O.side||Tt!==O.tilt);if(gn?O.again=.45:(Jt||Tt)&&Xt()&&(O.again-=C)<=0&&(O.again=.17,gn=!0),gn&&(Xt()?Rt&&se()&&R(Jt,Tt):Jt&&p.stage!=="go"&&Et.pick(Jt)),O.side=Jt,O.tilt=Tt,Fe>.7&&Yt(pe)<.5&&!Xt()){let on=O.pull;O.pull+=C,on<.22&&O.pull>=.22&&fe()}else Fe<.4&&(O.pull=0);if(ye&&!O.down)if(oa(),Xt()){let on=se();on&&ee&&on.click()}else Et.press(!1)||De("pad");O.down=ye,lt&&!O.back&&(ke.S.on?St("done").click():p.stage==="end"?It("title"):Wt(!p.paused)),O.back=lt,ne()}addEventListener("keyup",C=>{C.key==="ArrowLeft"&&(re.l=0),C.key==="ArrowRight"&&(re.r=0)}),addEventListener("contextmenu",C=>C.preventDefault());let Je=[720,810,900,1080],qe=[24,25,30,48,50,60,72,75,90,100,120,144,165],Ke=+new URLSearchParams(location.search).get("q")||0,ft=!1,pt={size:Je.length-1,good:0,need:4,wait:30,hold:0,slow:0,sum:0,trial:null,n:0,t0:0,last:0,low:0,skip:2,fps:0,hz:60,work:0,gaps:[],fresh(){this.low=0,this.skip=2,this.slow=this.sum=0,this.trial&&(this.size=this.trial.from,this.trial=null,zt())},to(C){this.size=C,this.slow=this.sum=this.good=0,this.skip=1,zt()},tick(C,j=0){if(!this.t0){this.t0=this.last=C;return}this.gaps.push(C-this.last),this.last=C,this.work+=j,this.n++;let pe=C-this.t0;if(pe<1e3)return;this.fps=this.n*1e3/pe;let Fe=this.work/this.n,ye=this.gaps.sort((Tt,Jt)=>Tt-Jt),lt=1e3/ye[Pr(ye.length*.25)],Rt=qe.find(Tt=>Yt(Tt-lt)<Tt*.03);this.hz=Rt||Math.round(lt),this.n=0,this.t0=C,this.work=0,this.gaps.length=0,this.skip>0?this.skip--:((!this.low||this.fps<this.low)&&(this.low=this.fps),!Ke&&!ft&&this.judge(this.fps)),St("stats").textContent=`${Math.round(this.fps)} fps${this.low?` \xB7 lowest ${Math.round(this.low)}`:""} \xB7 ${i.height}p \xB7 screen ${this.hz} \xB7 work ${Fe.toFixed(1)} \xB7 v${21}`},judge(C){this.hold--;let j=this.hz>=48&&this.hz<60?this.hz:60;if(this.trial){let pe=this.trial;if(pe.sum+=C,++pe.n<2)return;this.trial=null,pe.sum/2>pe.before+2.5?(this.need=On(90,this.need*4),this.good=0):(this.hold=this.wait,this.wait=On(600,this.wait*4),this.to(pe.from))}else C<j*.9?(this.good=0,this.sum+=C,++this.slow>=2&&this.size>0&&this.hold<=0&&(this.trial={from:this.size,before:this.sum/this.slow,n:0,sum:0},this.to($n(0,this.size-(this.size===Je.length-1?2:1))))):(this.slow=this.sum=0,C>j*.95&&++this.good>=this.need&&this.size<Je.length-1&&this.to(this.size+1))}};function zt(){let C=innerWidth/innerHeight,j=Math.round(innerHeight*(devicePixelRatio||1)),pe=Ke||On(ft?1440:Je[pt.size],j);e.setSize(Math.round(pe*C),pe,!1),n.aspect=C,n.fov=C<1.4?62:46,n.updateProjectionMatrix()}addEventListener("resize",zt),zt(),document.addEventListener("visibilitychange",()=>{vm(document.hidden),pt.n=0,pt.t0=0,pt.work=0,pt.gaps.length=0,pt.skip=2});let ke=eg({kit:y,near:{get:(C,j,pe)=>(U||y).get(C,j,pe)},blob:Nt,shadowMap:u,ute:M,paint:m,toys:ce,worn:Ne,onCoins:()=>Me(0),onDone:()=>It(()=>{let C=ke.S.hatWas,j=Qe.looks[0];ke.close(),ft=!1,Dt&&(Dt.dispose(),Dt=null),pt.fresh(),zt(),de();let pe=j.hat+j.dye;((p.mode==="title"||!p.lost)&&(p.hat==="mine"||!p.hat)||pe!==C)&&(p.hat=_.mine?"mine":null,p.lost=!1,Et.skipShop()),Ae(p.count,!0),Ee!==p.riding&&K(p.riding),p.paused&&(_o(1e-4),Kt()),q.seen=!1,re.l=re.r=0,ch=performance.now()})}),Dt=null,cn=new ut(new kn(2,2),new zn({depthTest:!1,depthWrite:!1,uniforms:{map:{value:null}},vertexShader:"varying vec2 p; void main(){ p = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:"uniform sampler2D map; varying vec2 p; void main(){ gl_FragColor = vec4(texture2D(map, p).rgb, 1.0); }"}));cn.frustumCulled=!1,ke.paint=()=>{let C=i.width,j=i.height;Dt?(Dt.width!==C||Dt.height!==j)&&Dt.setSize(C,j):(Dt=new vi(C,j,{samples:4,minFilter:Tn,magFilter:Tn}),e.properties.get(Dt).__useRenderToTexture=!1),e.setRenderTarget(Dt),e.render(ke.scene,ke.camera),e.setRenderTarget(null),cn.material.uniforms.map.value=Dt.texture,e.render(cn,ke.camera)};let mn=ke.open;ke.open=C=>{ke.S.hatWas=Qe.looks[0].hat+Qe.looks[0].dye,Kt(),v.clear(),gt.uHeave.value.set(0,0,0,0),gt.uSunDir.value.copy(il),Ee&&K(!1),Ze.visible=!1,mn(C),ft=!0,pt.fresh(),zt()};let Et=Wm({scene:t,M:x,geo:_,bigShadow:d,greenShadow:g,wildShadow:f,blob:Nt,G:p,ptr:q,camera:n,act:Ce}),ht=new an,ii=new Dn,ln=new Dn,Fs=new Ei,Ln=Ni(),xo=Ni(),si=Ni(),An=Ni(),rn=Ni(0,-1,0),Rn=Ni(),wi=Ni(),Mn=Ni(),$t=Ni(),ei=(C,j,pe,Fe,ye,lt,Rt,Tt,Jt=0,gn=0,on=0)=>{C.setMatrixAt(j,ht.compose(Ln.set(pe,Fe,ye),ii.setFromEuler(Fs.set(Jt,gn,on)),xo.set(lt,Rt,Tt)))},hs=C=>(C=yn(C,0,1),C*C*(3-2*C)),og=C=>{let j=yn((C-.6)/.2,0,1),pe=Pt(j*Zn);return{along:hs(C/.46),y:C<.3?5.7*Pt(C/.3*Zn/2):C<.6?Un(5.7,2.3,((C-.3)/.3)**2):C<.8?2.3+.1*Pt(j*38)*pe:Un(2.3,-5.2,((C-.8)/.2)**2),pitch:C<.14?.5*hs(C/.14):Un(.5,-Zn/2,hs((C-.14)/.38)),roll:.13*Pt(j*32)*pe}},Of=.5;function _o(C){p.time+=C,gt.uTime.value=p.time,We(C);let j=p.mode!=="title",pe=p.mode==="drive"||p.mode==="both",Fe=Et.leap(),ye=p.mode==="drive"?13:p.mode==="both"?10:p.mode==="collect"?8.5:8;p.slowT=$n(0,p.slowT-C),p.shock=$n(0,p.shock-C),p.wet&&(ye=On(ye,8.5)),p.slowT>0&&(ye=On(ye,p.slowV));let lt=ye;j&&(ye=Et.speed(ye));let Rt=p.turn>0;Rt&&(ye=On(ye,4.2)),p.speed+=(ye-p.speed)*qi(p.slowT>0||ye<lt?7:1.7,C),ye===0&&p.speed<.05&&(p.speed=0),p.bump>0&&(p.speed=0,p.bump=p.bump<.6?0:p.bump*fa(-4.6*C),p.bump||(p.nose=0)),Fe>=0&&(p.speed=0);let Tt=Fe>=0?og(Fe):null;Tt?p.from||(p.from={o:p.o,run:p.run}):p.from=null,Tt&&(p.vo=0,p.o=Un(p.from.o,0,Tt.along));let Jt=1.2*Pt(p.time*.5),gn=null;pe&&(p.mode==="drive"&&(re.l||re.r)&&p.stage==="go"&&(q.x=yn(q.x+(re.r-re.l)*C*1.4,-.75,.75),q.seen=q.steer=!0),O.x?(gn=p.f*Math.sign(O.x)*Math.pow(Yt(O.x),1.4),Jt=p.o+gn*3,q.steer=!1):p.mode==="drive"&&q.seen&&q.steer!==!1?Jt=p.f*q.x*n.aspect*.4245*10.5/(1-Of):(Jt=O.on?p.o:0,O.on&&(gn=0)),Jt=yn(Jt,-Et.edge(-1),Et.edge(1)));let on=Jt;j&&(Jt=Et.drift(Jt));let Cn=pe&&p.stage==="go"&&Jt===on,Ki=Math.sign(p.vo),ds=j&&Cn?v.wet:0,Qs=Ki&&p.o*Ki>Et.edge(Ki)-.6?1:1-.62*ds,js;if(Cn&&gn!==null){let Z=yn(gn*6.5,(-Et.edge(-1)-p.o)*3,(Et.edge(1)-p.o)*3);js=(Z-p.vo)*(Yt(Z)<Yt(p.vo)?8:5)*Qs,p.skid=Z-p.vo}else{let Z=Cn?4.4:pe&&p.stage==="go"?6.5:2.4,Ot=(Jt-p.o)*Z/2;js=((Cn?yn(Ot,-7.5,7.5):Ot)-p.vo)*2*Z*Qs,p.skid=yn(Ot,-7.5,7.5)-p.vo}let bl=p.f;Rt&&(p.turn=$n(0,p.turn-C),p.spin=p.from0+p.swing*Zn*hs(1-p.turn/Oe),bl=Di(p.spin),p.f=bl<0?-1:1,js=0,p.skid=0,p.vo=-Pt(p.spin)*p.speed,Jt=p.o,!p.turn&&Yt(p.spin)>4&&(p.look-=p.spin,p.spin=0)),p.look+=(p.spin-p.look)*qi(Rt?3.2:4.5,C),p.back=j&&Di(p.look)<0,p.f<0&&!Rt&&(p.run<14||!je.some(Z=>!Z.gone&&ae(Z)>-3&&ae(Z)<170))?(p.done1=(p.done1||0)+C)>.35&&(p.done1=0,fe()):p.done1=0,p.drift+=(yn(p.skid*p.f*.055,-.26,.26)*ds-p.drift)*qi(6,C),p.vo=yn(p.vo+js*C,-11,11),p.stage==="go"||Fe>=0?p.o+=p.vo*C:p.vo=0;{let Z=(p.speed*bl-p.bump*p.f)*C;p.s+=Z,p.run+=Z}let Gf=p.s>qt?1:p.s<0?-1:0;if(Gf){let Z=Gf*qt;p.s-=Z,j||(p.run-=Z);for(let Ot of je)Ot.from&&(Ot.from.z+=Z),Ot.to&&(Ot.to.z+=Z);for(let Ot of[L,A,J])for(let dn of Ot)dn.z+=Z;Et.shift(Z)}(p.y>0||p.vy>0)&&(p.vy-=17*C,p.y+=p.vy*C,p.y<=0&&(p.y=0,p.vy<-2.4?(p.vy*=-.38,p.y=.01,Wi(),Yt(p.o)<fn&&!p.wet&&Ce.puffs($t.set(kt(p.s)+p.o,0,-p.s+1),5)):p.vy=0));let Wf=Si(p.s),pa=kt(p.s)+p.o,Ir=-p.s,ag=Sl(Wf*$n(p.speed,1)+(Rt?0:p.f*p.vo),$n(p.speed,1));p.yaw+=(ag-p.yaw)*qi(16,C),p.steer+=((Rt?-.55*p.swing:yn(p.f*(Jt-p.o)*.16+(Si(p.s+6*p.f)-Wf)*1.2,-.55,.55))-p.steer)*qi(18,C),p.lean+=((Rt?.08*p.swing*Pt(Zn*p.turn/Oe):yn(-js*p.f*.0016,-.09,.09))-p.lean)*qi(9,C);let Xf=Yt(p.o)<fn-.6,uh=Xf?.012:.03,Sn=p.time,wl=Tt?Tt.y+p.high*Tt.along:p.y,hh=Tt?Ir-Tt.along*(Hn-1.5-p.from.run):Ir,dh=Tt?Un(pa,kt(p.s+Hn-p.run),Tt.along):pa;M.visible=Fe<1,p.whirl=$n(0,p.whirl-C);let ma=(p.spin-p.yaw-p.drift+4*Zn*(p.whirl>0?hs(1-p.whirl/1.5):0))*(Tt?1-Tt.along:1);M.position.set(dh,wl,hh),Tt?M.rotation.set(Tt.pitch,ma,Tt.roll,"YXZ"):(p.tilt+=((p.y>.02?p.nose:0)-p.tilt)*qi(11,C),M.rotation.set(yn(p.vy*.02,-.12,.12)+p.tilt,ma,0,"YXZ")),Re.position.set(dh-In[0]*wl*.6,.055,hh-In[2]*wl*.6),Re.rotation.y=Ze.rotation.y=ma-(Di(p.spin)<0?Zn:0),Ze.position.copy(Re.position),Re.visible=Fe<.36&&!Ee,Ze.visible=Fe<.36&&Ee;let fh=On(1,p.speed/6),lg=uh*(Pt(Sn*21)+Pt(Sn*33.7))*fh+.006*Pt(Sn*40)+.012;for(let Z of E)Z.shell.rotation.set(uh*.35*Pt(Sn*17)*fh,0,-p.lean+uh*.4*Pt(Sn*13.3)*fh),Z.shell.position.y=lg+.9*Yt(Z.shell.rotation.z)+1.7*Yt(Z.shell.rotation.x);if(E[0].g.position.z=-p.gap,E[1].g.position.z=p.gap*.85,E[0].g.rotation.x=yn(p.gap,-.2,1.3)*.14,E[1].g.rotation.x=-yn(p.gap,-.2,1.3)*.12,M.scale.z=p.gap<0?1+p.gap:1,p.wheel-=p.speed*C/.52,P.forEach((Z,Ot)=>{Z.w.rotation.x=p.wheel,Z.hub.rotation.y=Ot<2?-p.steer:0}),Ee){let Z=Et.friend,Ot=null;if(Z){let dn=Sl(-(Z.x-dh),-(Z.z-hh));Ot=yn(Sl(Pt(dn-ma),Di(dn-ma)),-1.25,1.25)}be.root.rotation.z=-p.lean*1.2,be.root.position.y=Tt?-.9*Tt.along:0,be.step(C,Sn,{speed:p.speed,steer:p.steer,up:wl,shock:p.shock>0,party:p.party>0,look:Ot,dive:Tt?Tt.along:0,low:!j})&&j&&Sm(p.foot=!p.foot),!p.rode&&p.run>240&&j&&(p.rode=!0,Qe.ride=pf(),vr())}else ce.step(C,Sn,p.speed,p.steer,yn(-p.face,-1.2,1.2));wt(C,Sn),p.tip>0&&(p.tip-=C)<=0&&(St("tip").className="");let vo=p.grab>0&&p.target?p.target:null,qf=1e9;if(!vo&&j)for(let Z of je){let Ot=ae(Z);!Z.gone&&Z.fly<0&&Z.pay<0&&Z.drop>=1&&Ot>-2&&Ot<26&&Ot<qf&&(qf=Ot,vo=Z)}p.grab=$n(0,p.grab-C),p.party=$n(0,p.party-C),M.updateMatrixWorld();let yo=.35*Pt(Sn*.6),El=0,ga=0,cg=0;if(vo){let Z=Ve(vo);An.set(kt(Z)+vo.o,vo.y,-Z),N.worldToLocal(An),yo=yn(Sl(An.x,-An.z+1.5)*1.15,-1.7,1.7),ga=yn(1-(lh(An.x,An.z)-3)/14,.25,1),El=yn((An.y-1)*.12,0,.5)}p.mode==="title"&&(yo=Pt(Sn*.7)*.5),Et.lookAtStall?(yo=1.25,El=.15,ga=0):(p.stage==="chest"||p.stage==="open"||p.stage==="end")&&(yo=0,ga=0),p.party>0&&(yo=p.party>.5?Zn-.35:0),ge(p.stage==="shop"),p.hat!==Q&&(Q=p.hat,I.setHat(p.hat?_[p.hat]:null,p.hat==="mine"?(Ri[Qe.looks[0].hat]||{}).over:mm(p.hat).over,p.hat==="mine"?(Ri[Qe.looks[0].hat]||{}).m:p.hat)),I.sway(Sn,p.speed*.5),oe.head.rotation.y=yn(-p.steer*.7,-.4,.4),p.face+=(yo-p.face)*qi(p.party?7:8,C),Y.rotation.y=-p.face,F.rotation.set(-El*.6,0,.05*Pt(Sn*3)),I.legs.rotation.y=-p.face*.75;let Yf=0,Lr=0;G.t>=0&&(G.t+=C,Lr=On(1,G.t/G.long),Yf=(he+.9*(G.long-te))*(1-Math.pow(Yt(2*Lr-1),2+2.4*(G.long-te))),Lr>=1&&(G.t=-1,G.land=0,Wi())),G.land+=C,(p.party>0||p.stage!=="go")&&(G.land=9);let ph=G.t>=0&&G.kind===1?-2*Zn*hs((Lr-.12)/.72):0,ug=G.t>=0&&G.kind===2?2*Zn*hs((Lr-.08)/.8):0,$f=G.t>=0&&G.kind===3?Pt(Lr*Zn):0,mh=G.t>=0?-.1*Pt(On(1,Lr*3)*Zn)-.2*$f:G.land<.6?.2*fa(-G.land*7)*Di(G.land*22):0;N.rotation.set(ph,ug,.35*$f*Pt(Sn*20)),N.scale.set(1+mh*.5,1-mh,1+mh*.5),N.position.z=_e[2]-1*Pt(ph),N.position.y=_e[1]+Yf+1*(1-Di(ph))+(p.party>0&&G.t<0?Yt(Pt(Sn*9))*.28:0)+(Ee?0:$n(0,T.position.y));let Tl=p.grab>0;X.forEach((Z,Ot)=>{let dn=Ot?1:-1,Vn=Ot===1;cg=Vn,p.shock>0?An.set(dn*(.35+.1*Pt(Sn*30)),1,-.1):G.t>=0?An.set(dn*(G.kind===0?1.1:G.kind===3?.25:.45),G.kind===3?.2:1,G.kind===3?-.9:-.1):p.brace?An.set(dn*.16,1,.02):p.five===dn?An.set(dn*.95,.85+.12*Pt(Sn*9),-.35):p.hold&&Vn?An.set(.42+.22*Pt(Sn*9),1,-.25):p.party>0?An.set(dn*(.55+.25*Pt(Sn*16)),1,.1):p.mode==="title"&&Vn?An.set(.75+.35*Pt(Sn*7),1,-.2):Vn&&(ga>0||Tl)?An.set(.25,Un(-.1,.75,Tl?1:ga)+El,Tl?-1.1:-.75):An.set(dn*.85,-.75+.08*Pt(Sn*5),.15),ln.setFromUnitVectors(rn,An.normalize()),Z.quaternion.slerp(ln,qi(Tl?26:9,C))}),X[1].updateWorldMatrix(!0,!1),si.set(0,-.55,0).applyMatrix4(X[1].matrixWorld),xe=p.mode==="collect"&&q.seen&&p.stage==="go"?$():null;let gh=p.camYaw-p.look,hg=Rt||Yt(p.spin-p.look)>.3,xh=[0,0,0],Yi=0,Zf=0,Jf=0;if(je.forEach(Z=>{if(Z.gone)return;let Ot=ae(Z);if(Z.fly<0&&Z.pay<0&&Z.drop>=1&&(Ot>95||Ot<(hg?-95:-12)))return;let dn=Ve(Z),Vn=kt(dn)+Z.o,fs=Z.y+.12*Pt(Sn*2.6+Z.i),Qi=-dn,ti=1,So=.55*Pt(Sn*2.1+Z.i*.8);if(Z.pay>=0){Z.wait-=C,Z.wait<0&&(Z.pay+=C/.55);let ri=On(1,Z.pay);Vn=Un(Z.from.x,Z.to.x,ri),fs=Un(Z.from.y,Z.to.y,ri)+Pt(ri*Zn)*1.6,Qi=Un(Z.from.z,Z.to.z,ri),ti=Z.pay>0?.75:0,So=ri*10,Z.pay>=1&&(Z.pay=-1,Z.gone=!0,ti=0)}else if(Z.drop<1){Z.wait-=C,Z.wait<0&&(Z.drop=On(1,Z.drop+C/.75));let ri=Z.drop;Vn=Un(Z.from.x,Vn,ri),Qi=Un(Z.from.z,Qi,ri),fs=Un(Z.from.y,Z.y,ri)+Pt(ri*Zn)*3,ti=Z.wait<0?On(1,ri*8):0,So=ri*12}else if(Z.fly<0){let ri=G.t>=0&&p.stage==="go";(ue(Z)?ri&&Yt(Ot)<3.2&&Yt(Z.o-p.o)<4.2:pe&&p.stage==="go"&&Yt(Ot-.6)<2.3&&Yt(Z.o-p.o)<2.7)?Be(Z,!0):ri&&p.mode==="collect"&&!ue(Z)&&!G.got&&Ot>-3&&Ot<10&&(G.got=!0,Be(Z)),Z.big+=((Z===xe?1.4:p.mode==="collect"?1.12:1)-Z.big)*qi(14,C),ti=p.mode==="title"?0:Z.big*yn((95-Yt(Ot))/15,0,1)}if(Z.fly>=0){let ri=Z.from.distanceTo(si);Z.dur=Z.dur&&Z.fly>0?Z.dur:yn(ri*.018,.2,.5),Z.fly+=C/Z.dur;let xa=On(1,Z.fly),Il=xa*xa*(3-2*xa);Vn=Un(Z.from.x,si.x,Il),fs=Un(Z.from.y,si.y+.35,Il)+Pt(xa*Zn)*.8,Qi=Un(Z.from.z,si.z,Il),ti=Un(Z.big,.55,Il),So=xa*9,p.grab=$n(p.grab,.1),p.target=Z,Z.fly>=1&&(Z.fly=-1,Z.dur=0,ot(Z,si),ti=0)}let tp=.22*Pt(Z.i*2.3),np=1+.045*Pt(Z.i*3.7);if(ti<.01||Z.gone||Yi>=_t)return;let xg=Yi++,Sh=Z.i%3;Z.kind==="loon"?xh[Sh]<6&&ei(W[Sh],xh[Sh]++,Vn,fs,Qi,ti,ti,ti,.05*Pt(Sn*1.7+Z.i),So*.6-gh,.1*Pt(Sn*1.3+Z.i*2)):Z.fly<0&&Yt(Ot)>24?ei(vt,Jf++,Vn,fs,Qi,ti,ti*np,ti,0,-gh+So,tp):ei(Ye,Zf++,Vn,fs,Qi,ti,ti*np,ti,0,-gh+So,tp);let ip=fs/In[1];ei(Ft,xg,Vn-In[0]*ip,0,Qi-In[2]*ip,1.5*ti,1,1.15*ti)}),W.forEach((Z,Ot)=>{Z.count=xh[Ot],Z.instanceMatrix.needsUpdate=!0}),Ft.count=Yi,Ye.count=Zf,vt.count=Jf,vt.instanceMatrix.needsUpdate=Ye.instanceMatrix.needsUpdate=Ft.instanceMatrix.needsUpdate=!0,p.puffT-=C,p.puffT<=0&&v.wet>.35&&!p.wet&&p.speed>3&&p.y<.1&&Fe<0){p.puffT=.11-.07*On(1,Yt(p.drift)*4),p.side=!p.side;let Z=p.side?1:-1;Ce.drops($t.set(pa+Z*1,.12,Ir+1.7*p.f),1,.9,!0)}if(p.puffT<=0&&Xf&&!p.wet&&p.speed>1&&p.y<.1&&Fe<0){p.puffT=(Rt?.14:.34)/p.speed,p.side=!p.side;let Z=L.find(Ot=>Ot.t>=Ot.life);if(Z){let Ot=p.side?1:-1,dn=Di(p.yaw-p.spin),Vn=Pt(p.yaw-p.spin),fs=Ot*.98,Qi=1.75+bn()*.3;Object.assign(Z,{t:0,life:.75+bn()*.5,x:pa+fs*dn-Qi*Vn,y:.16,z:Ir+Qi*dn+fs*Vn,vx:Ot*(.9+bn()*1.9)+p.vo*.4,vy:.5+bn()*1,vz:-p.speed*bl*.8,size:.3+bn()*.32,r:bn()*6})}}Yi=0,L.forEach(Z=>{if(Z.t+=C,Z.t>=Z.life)return;let Ot=Yi++,dn=Z.t/Z.life,Vn=Z.size*On(1,dn*5)*(.45+dn*1.5)*On(1,(1-dn)*2.2);Z.vz*=fa(-1.5*C),Z.vx*=fa(-1.2*C),Z.x+=Z.vx*C,Z.y+=Z.vy*C,Z.z+=Z.vz*C,ei(Gt,Ot,Z.x,Z.y,Z.z,Vn,Vn*.86,Vn,Z.r+dn*1.5,Z.r,dn)}),Gt.count=Yi,Gt.instanceMatrix.needsUpdate=!0,Yi=0,A.forEach(Z=>{if(Z.t+=C,Z.t>=Z.life)return;let Ot=Yi++;Z.vy-=9*C,Z.x+=Z.vx*C,Z.y+=Z.vy*C,Z.z+=Z.vz*C;let dn=Z.size*On(1,(1-Z.t/Z.life)*3);ei(mt,Ot,Z.x,Z.y,Z.z,dn*1.25,dn*(.75+Ot%3*.15),dn,Z.t*7,Z.t*5,Ot)}),mt.count=Yi,mt.instanceMatrix.needsUpdate=!0,Yi=0,J.forEach(Z=>{if(Z.t+=C,Z.t>=Z.life||Z.y<0){Z.t=9;return}let Ot=Yi++;Z.vy-=12*C,Z.x+=Z.vx*C,Z.y+=Z.vy*C,Z.z+=Z.vz*C;let dn=Z.size*On(1,(1-Z.t/Z.life)*3);ei(et,Ot,Z.x,Z.y,Z.z,dn,dn*1.25,dn,Z.t*4,0,0)}),et.count=Yi,et.instanceMatrix.needsUpdate=!0;let _h=Et.step(C,Sn);if(_h&&!p.wet&&j&&$u(),p.wet=_h,_h&&p.speed>1&&(p.sprayT=(p.sprayT||0)-C)<0){p.sprayT=.045,p.side=!p.side;let Z=p.side?1:-1;Ce.drops($t.set(pa+Z*1.05,.15,Ir+(bn()-.4)*3),1,1.8)}let dg=(p.place<2?1:j?.55:0)*Sl(p.f*(kt(p.s+16*p.f)-kt(p.s)),16);p.camYaw+=(dg-p.camYaw)*qi(3,C),p.view+=((j?1:0)-p.view)*qi(2.6,C),Yt(p.view-(j?1:0))<.002&&(p.view=j?1:0);let er=p.view,Mo=Ee?1:0,fg=Un(Zn+.86+(p.place===2?0:.1*Pt(Sn*.25)),0,er),Kf=Un(10.4+2.6*Mo,9.3+2.4*Mo,er)+Pt(er*Zn)*2.5,pg=Un(2.3+.5*Mo,4.7+2.1*Mo,er),mg=Un(1,Of,er),Qf=kt(p.s)+mg*p.o,vh=p.camYaw-p.look,jf=vh+fg;n.position.set(Qf-Pt(jf)*Kf,pg+.8*Pt(p.look)**2,Ir+Di(jf)*Kf);let ep=Un(0,7,er);Rn.set(Qf+Pt(vh)*ep,Un(.1+1.1*Mo,1.15+.3*Mo,er),Ir-Di(vh)*ep),n.lookAt(Rn);let yh=j&&Et.camera(wi,Mn);if(p.peek+=((yh?1:0)-p.peek)*qi(Et.cutting?6:yh?2.6:3.2,C),!yh&&p.peek<.003&&(p.peek=0),p.peek>0){let Z=p.peek*p.peek*(3-2*p.peek);n.position.lerp(wi,Z),Rn.lerp(Mn,Z)}p.place===2&&(p.quake=$n(0,p.quake-C*1.6),n.position.y+=Ou(n.position.z)+.1*p.quake*Pt(Sn*38),Rn.y+=Ou(Rn.z)+.55*er*(1-p.peek)),n.lookAt(Rn),n.updateMatrixWorld();let Al=St("hint"),Rl=j&&Et.hint($t);Rl&&($t.y+=jo($t.x,$t.z,n.position),$t.project(n),Al.style.transform=`translate(${(($t.x+1)/2*innerWidth).toFixed(1)}px, ${((1-$t.y)/2*innerHeight).toFixed(1)}px)`),Rl!==Al.on&&(Al.on=Rl,Al.style.display=Rl?"block":"none");let gg=p.mode==="collect"||p.mode==="both",Cl=j&&gg&&p.stage==="go"&&p.f>0&&!Rt&&G.t<0&&(Et.hungry||(p.tally.high||0)<5&&je.some(Z=>!Z.gone&&ue(Z)&&Z.fly<0&&ae(Z)>-1&&ae(Z)<9&&Yt(Z.o-p.o)<4.2)),Pl=St("tap");Cl&&(Ce.mateHead($t),$t.y+=jo($t.x,$t.z,n.position),$t.project(n),Pl.style.transform=`translate(${(($t.x+1)/2*innerWidth).toFixed(1)}px, ${((1-$t.y)/2*innerHeight).toFixed(1)}px)`),Cl!==Pl.on&&(Pl.on=Cl,Pl.className=Cl?"on":"");let Mh=j&&p.stage==="go"&&p.run<Hn-58&&!Et.cutting&&(p.f<0||Rt||p.run>14&&at());Mh!==p.able&&(p.able=Mh,document.body.classList.toggle("turnable",Mh)),c.update(p.s,n.position,Sn,!j,p.back),v.step(C),mf(j&&Fe<0&&!Ee,yn(Yt(p.vo)/8,0,1))}for(let C of h)C.showAll(!0);K(!0),be.colour([24,154,148]),ze.visible=!0,ce.show(Ci.map(C=>C.id)),_o(.016),E.forEach(C=>{C.g.visible=!0}),Ze.visible=ze.visible=!0,Et.showAll(!0),v.showAll(!0);for(let C of[Ye,vt,Ft,...W,Gt,mt,et])C.count=1;e.compile(t,n),e.render(t,n),mn(0),ke.step(.016),M.visible=!0,e.compile(ke.scene,ke.camera),ke.paint(),ke.close(),Dt.dispose(),Dt=null,v.showAll(!1),p.riding=Qe.ride===0,K(p.riding),ze.visible=!1,de(),Me(0),Ae(0,!0),_o(.016);for(let C of h)C.showAll(!1);Et.showAll(!1),it(Qe.place),p.camYaw=Si(p.s),Et.fresh(),v.force("sun"),_o(.016),document.body.className="title",St("loading").remove();let ch=performance.now(),Bf=0;window.ASSETS||fetch(Ff("people.bin")).then(C=>C.ok?C.arrayBuffer():Promise.reject(C.status)).then(C=>{U=df(ku(C)),ke.redress()}).catch(()=>{});function kf(C){requestAnimationFrame(kf);let j=yn((C-ch)/1e3,.001,.05);ch=C;let pe=performance.now();pt.tick(C,Bf),ke.S.on?(We(j),ke.step(j),ke.paint()):p.paused?(We(j),e.render(t,n)):(_o(j),e.render(t,n)),Bf=performance.now()-pe}requestAnimationFrame(kf);let zf=e.getContext(),Hf=zf.getExtension("WEBGL_debug_renderer_info"),Vf=/Chrom(?:e|ium)\/(\d+)/.exec(navigator.userAgent);Se=`${Vf?"Chromium "+Vf[1]:"browser ?"} \xB7 ${Hf?zf.getParameter(Hf.UNMASKED_RENDERER_WEBGL):"?"} \xB7 ${innerWidth}\xD7${innerHeight}`,yt(),window.__game={settle:it,lands:h,mount:K,ride:be,toys:ce,spring:G,tap:De,turnRound:fe,layCoins:Ge,grabCoin:Be,coinS:Ve,ahead:ae,full:we,gift:ze,about:yt,get riding(){return Ee},G:p,coins:je,renderer:e,stats:pt,ptr:q,camera:n,step:_o,scene:t,level:Et,go:B,act:Ce,choose:It,stick:O,builder:ke,saved:Qe,dress:de,buddy:I,driver:oe,weather:v},window.ASSETS||fetch("version.json?t="+Date.now(),{cache:"no-store"}).then(C=>C.json()).then(({version:C})=>{C!==21&&new URLSearchParams(location.search).get("v")!==String(C)&&location.replace(`?v=${C}`)}).catch(()=>{})}WM();})();
