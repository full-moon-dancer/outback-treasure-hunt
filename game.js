/* Includes three.js, MIT licence, https://threejs.org */
(()=>{var Pp=0,Jh=1,Ip=2;var za=1,Lp=2,qo=3,dr=0,oi=1,bs=2,Gr=0,Yo=1,Kh=2,Qh=3,jh=4,zc=5;var Wr=100,Dp=101,Np=102,Up=103,Fp=104,ka=200,kc=201,Hc=202,Op=203,ed=204,td=205,Bp=206,zp=207,kp=208,Hp=209,Vp=210,Gp=211,Wp=212,Xp=213,qp=214,ac=0,lc=1,cc=2,Bo=3,uc=4,hc=5,dc=6,fc=7,nd=0,Yp=1,$p=2,ws=0,id=1,sd=2,rd=3,od=4,ad=5,ld=6,cd=7;var ud=300,Ws=301,fr=302,Ha=303,Va=304,ar=1e3,xs=1001,pc=1002,bn=1003,Vc=1004;var hd=1005;var Fn=1006,Zp=1007;var Es=1008;var Ui=1009,dd=1010,fd=1011,$o=1012,Gc=1013,ss=1014,Fi=1015,rs=1016,Wc=1017,Xc=1018,Xr=1020,pd=35902,md=35899,gd=1021,xd=1022,_i=1023,vs=1026,Ts=1027,qc=1028,Yc=1029,pr=1030,$c=1031;var Zc=1033,Ga=33776,Wa=33777,Xa=33778,qa=33779,Jc=35840,Kc=35841,Qc=35842,jc=35843,eu=36196,tu=37492,nu=37496,iu=37488,su=37489,Ya=37490,ru=37491,ou=37808,au=37809,lu=37810,cu=37811,uu=37812,hu=37813,du=37814,fu=37815,pu=37816,mu=37817,gu=37818,xu=37819,_u=37820,vu=37821,yu=36492,Mu=36494,Su=36495,bu=36283,wu=36284,$a=36285,Eu=36286;var Sa=2300,mc=2301,sc=2302,Wh=2303,Xh=2400,qh=2401,Yh=2402;var Jp=3200;var _d=0,Kp=1,Xs="",Li="srgb",Br="srgb-linear",ba="linear",fn="srgb";var rc=7680;var Qp=519,jp=512,e0=513,t0=514,vd=515,n0=516,i0=517,yd=518,Md=519,s0=35044,Sd=35048;var bd="300 es",Yi=2e3,wa=2001;function mg(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var gg={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(gg.Float16Array=Float16Array);function xg(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function zo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function r0(){let i=zo("canvas");return i.style.display="block",i}var ip={},ko=null;function wd(...i){let e="THREE."+i.shift();ko?ko("log",e,...i):console.log(e,...i)}function o0(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function It(...i){i=o0(i);let e="THREE."+i.shift();if(ko)ko("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Ct(...i){i=o0(i);let e="THREE."+i.shift();if(ko)ko("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function _s(...i){let e=i.join(" ");e in ip||(ip[e]=!0,It(...i))}function a0(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var l0={[ac]:ac,[cc]:dc,[uc]:uc,[Bo]:hc,[lc]:lc,[dc]:cc,[fc]:fc,[hc]:Bo},ys=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},hi=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Mh=Math.PI/180,gc=180/Math.PI;function Za(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(hi[i&255]+hi[i>>8&255]+hi[i>>16&255]+hi[i>>24&255]+"-"+hi[e&255]+hi[e>>8&255]+"-"+hi[e>>16&15|64]+hi[e>>24&255]+"-"+hi[t&63|128]+hi[t>>8&255]+"-"+hi[t>>16&255]+hi[t>>24&255]+hi[n&255]+hi[n>>8&255]+hi[n>>16&255]+hi[n>>24&255]).toLowerCase()}function Jt(i,e,t){return Math.max(e,Math.min(t,i))}function _g(i,e){return(i%e+e)%e}function Sh(i,e,t){return(1-t)*i+t*e}function Tu(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Ed(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function vg(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Ed(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function yg(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Ed(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Pd=class Pd{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Jt(this.x,e.x,t.x),this.y=Jt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Jt(this.x,e,t),this.y=Jt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Jt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Jt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Pd.prototype.isVector2=!0;var Kt=Pd,In=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],f=n[s+2],p=n[s+3],d=r[o+0],g=r[o+1],_=r[o+2],y=r[o+3];if(p!==y||l!==d||c!==g||f!==_){let h=l*d+c*g+f*_+p*y;h<0&&(d=-d,g=-g,_=-_,y=-y,h=-h);let u=1-a;if(h<.9995){let v=Math.acos(h),w=Math.sin(v);u=Math.sin(u*v)/w,a=Math.sin(a*v)/w,l=l*u+d*a,c=c*u+g*a,f=f*u+_*a,p=p*u+y*a}else{l=l*u+d*a,c=c*u+g*a,f=f*u+_*a,p=p*u+y*a;let v=1/Math.sqrt(l*l+c*c+f*f+p*p);l*=v,c*=v,f*=v,p*=v}}e[t]=l,e[t+1]=c,e[t+2]=f,e[t+3]=p}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],f=n[s+3],p=r[o],d=r[o+1],g=r[o+2],_=r[o+3];return e[t]=a*_+f*p+l*g-c*d,e[t+1]=l*_+f*d+c*p-a*g,e[t+2]=c*_+f*g+a*d-l*p,e[t+3]=f*_-a*p-l*d-c*g,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),f=a(s/2),p=a(r/2),d=l(n/2),g=l(s/2),_=l(r/2);switch(o){case"XYZ":this._x=d*f*p+c*g*_,this._y=c*g*p-d*f*_,this._z=c*f*_+d*g*p,this._w=c*f*p-d*g*_;break;case"YXZ":this._x=d*f*p+c*g*_,this._y=c*g*p-d*f*_,this._z=c*f*_-d*g*p,this._w=c*f*p+d*g*_;break;case"ZXY":this._x=d*f*p-c*g*_,this._y=c*g*p+d*f*_,this._z=c*f*_+d*g*p,this._w=c*f*p-d*g*_;break;case"ZYX":this._x=d*f*p-c*g*_,this._y=c*g*p+d*f*_,this._z=c*f*_-d*g*p,this._w=c*f*p+d*g*_;break;case"YZX":this._x=d*f*p+c*g*_,this._y=c*g*p+d*f*_,this._z=c*f*_-d*g*p,this._w=c*f*p-d*g*_;break;case"XZY":this._x=d*f*p-c*g*_,this._y=c*g*p-d*f*_,this._z=c*f*_+d*g*p,this._w=c*f*p+d*g*_;break;default:It("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],f=t[6],p=t[10],d=n+a+p;if(d>0){let g=.5/Math.sqrt(d+1);this._w=.25/g,this._x=(f-l)*g,this._y=(r-c)*g,this._z=(o-s)*g}else if(n>a&&n>p){let g=2*Math.sqrt(1+n-a-p);this._w=(f-l)/g,this._x=.25*g,this._y=(s+o)/g,this._z=(r+c)/g}else if(a>p){let g=2*Math.sqrt(1+a-n-p);this._w=(r-c)/g,this._x=(s+o)/g,this._y=.25*g,this._z=(l+f)/g}else{let g=2*Math.sqrt(1+p-n-a);this._w=(o-s)/g,this._x=(r+c)/g,this._y=(l+f)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Jt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,f=t._w;return this._x=n*f+o*a+s*c-r*l,this._y=s*f+o*l+r*a-n*c,this._z=r*f+o*c+n*l-s*a,this._w=o*f-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),f=Math.sin(c);l=Math.sin(l*c)/f,t=Math.sin(t*c)/f,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Id=class Id{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(sp.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(sp.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),f=2*(a*t-r*s),p=2*(r*n-o*t);return this.x=t+l*c+o*p-a*f,this.y=n+l*f+a*c-r*p,this.z=s+l*p+r*f-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Jt(this.x,e.x,t.x),this.y=Jt(this.y,e.y,t.y),this.z=Jt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Jt(this.x,e,t),this.y=Jt(this.y,e,t),this.z=Jt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Jt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return bh.copy(this).projectOnVector(e),this.sub(bh)}reflect(e){return this.sub(bh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Jt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Id.prototype.isVector3=!0;var se=Id,bh=new se,sp=new In,Ld=class Ld{constructor(e,t,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let f=this.elements;return f[0]=e,f[1]=s,f[2]=a,f[3]=t,f[4]=r,f[5]=l,f[6]=n,f[7]=o,f[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],f=n[4],p=n[7],d=n[2],g=n[5],_=n[8],y=s[0],h=s[3],u=s[6],v=s[1],w=s[4],S=s[7],M=s[2],b=s[5],m=s[8];return r[0]=o*y+a*v+l*M,r[3]=o*h+a*w+l*b,r[6]=o*u+a*S+l*m,r[1]=c*y+f*v+p*M,r[4]=c*h+f*w+p*b,r[7]=c*u+f*S+p*m,r[2]=d*y+g*v+_*M,r[5]=d*h+g*w+_*b,r[8]=d*u+g*S+_*m,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],f=e[8];return t*o*f-t*a*c-n*r*f+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],f=e[8],p=f*o-a*c,d=a*l-f*r,g=c*r-o*l,_=t*p+n*d+s*g;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/_;return e[0]=p*y,e[1]=(s*c-f*n)*y,e[2]=(a*n-s*o)*y,e[3]=d*y,e[4]=(f*t-s*l)*y,e[5]=(s*r-a*t)*y,e[6]=g*y,e[7]=(n*l-c*t)*y,e[8]=(o*t-n*r)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return _s("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(wh.makeScale(e,t)),this}rotate(e){return _s("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(wh.makeRotation(-e)),this}translate(e,t){return _s("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(wh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Ld.prototype.isMatrix3=!0;var Ut=Ld,wh=new Ut,rp=new Ut().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),op=new Ut().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Mg(){let i={enabled:!0,workingColorSpace:Br,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===fn&&(s.r=Vs(s.r),s.g=Vs(s.g),s.b=Vs(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===fn&&(s.r=Oo(s.r),s.g=Oo(s.g),s.b=Oo(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Xs?ba:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Br]:{primaries:e,whitePoint:n,transfer:ba,toXYZ:rp,fromXYZ:op,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Li},outputColorSpaceConfig:{drawingBufferColorSpace:Li}},[Li]:{primaries:e,whitePoint:n,transfer:fn,toXYZ:rp,fromXYZ:op,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Li}}}),i}var Zt=Mg();function Vs(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Oo(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var So,xc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{So===void 0&&(So=zo("canvas")),So.width=e.width,So.height=e.height;let s=So.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=So}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=zo("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Vs(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Vs(t[n]/255)*255):t[n]=Vs(t[n]);return{data:t,width:e.width,height:e.height}}else return It("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Sg=0,Ho=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Sg++}),this.uuid=Za(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Eh(s[o].image)):r.push(Eh(s[o]))}else r=Eh(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Eh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?xc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(It("Texture: Unable to serialize Texture."),{})}var bg=0,Th=new se,gi=class i extends ys{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=xs,s=xs,r=Fn,o=Es,a=_i,l=Ui,c=i.DEFAULT_ANISOTROPY,f=Xs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:bg++}),this.uuid=Za(),this.name="",this.source=new Ho(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Kt(0,0),this.repeat=new Kt(1,1),this.center=new Kt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ut,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Th).x}get height(){return this.source.getSize(Th).y}get depth(){return this.source.getSize(Th).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){It(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){It(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ud)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ar:e.x=e.x-Math.floor(e.x);break;case xs:e.x=e.x<0?0:1;break;case pc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ar:e.y=e.y-Math.floor(e.y);break;case xs:e.y=e.y<0?0:1;break;case pc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};gi.DEFAULT_IMAGE=null;gi.DEFAULT_MAPPING=ud;gi.DEFAULT_ANISOTROPY=1;var Dd=class Dd{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=Jt(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],f=l[4],p=l[8],d=l[1],g=l[5],_=l[9],y=l[2],h=l[6],u=l[10];if(Math.abs(f-d)<.01&&Math.abs(p-y)<.01&&Math.abs(_-h)<.01){if(Math.abs(f+d)<.1&&Math.abs(p+y)<.1&&Math.abs(_+h)<.1&&Math.abs(c+g+u-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let w=(c+1)/2,S=(g+1)/2,M=(u+1)/2,b=(f+d)/4,m=(p+y)/4,E=(_+h)/4;return w>S&&w>M?w<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(w),s=b/n,r=m/n):S>M?S<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),n=b/s,r=E/s):M<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(M),n=m/r,s=E/r),this.set(n,s,r,t),this}let v=Math.sqrt((h-_)*(h-_)+(p-y)*(p-y)+(d-f)*(d-f));return Math.abs(v)<.001&&(v=1),this.x=(h-_)/v,this.y=(p-y)/v,this.z=(d-f)/v,this.w=Math.acos((c+g+u-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Jt(this.x,e.x,t.x),this.y=Jt(this.y,e.y,t.y),this.z=Jt(this.z,e.z,t.z),this.w=Jt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Jt(this.x,e,t),this.y=Jt(this.y,e,t),this.z=Jt(this.z,e,t),this.w=Jt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Jt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Dd.prototype.isVector4=!0;var yn=Dd,_c=class extends ys{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Fn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new yn(0,0,e,t),this.scissorTest=!1,this.viewport=new yn(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new gi({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Fn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=e,l.height=t,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Ho(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},xi=class extends _c{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Ea=class extends gi{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=bn,this.minFilter=bn,this.wrapR=xs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var vc=class extends gi{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=bn,this.minFilter=bn,this.wrapR=xs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Bc=class Bc{constructor(e,t,n,s,r,o,a,l,c,f,p,d,g,_,y,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,f,p,d,g,_,y,h)}set(e,t,n,s,r,o,a,l,c,f,p,d,g,_,y,h){let u=this.elements;return u[0]=e,u[4]=t,u[8]=n,u[12]=s,u[1]=r,u[5]=o,u[9]=a,u[13]=l,u[2]=c,u[6]=f,u[10]=p,u[14]=d,u[3]=g,u[7]=_,u[11]=y,u[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Bc().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/bo.setFromMatrixColumn(e,0).length(),r=1/bo.setFromMatrixColumn(e,1).length(),o=1/bo.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),f=Math.cos(r),p=Math.sin(r);if(e.order==="XYZ"){let d=o*f,g=o*p,_=a*f,y=a*p;t[0]=l*f,t[4]=-l*p,t[8]=c,t[1]=g+_*c,t[5]=d-y*c,t[9]=-a*l,t[2]=y-d*c,t[6]=_+g*c,t[10]=o*l}else if(e.order==="YXZ"){let d=l*f,g=l*p,_=c*f,y=c*p;t[0]=d+y*a,t[4]=_*a-g,t[8]=o*c,t[1]=o*p,t[5]=o*f,t[9]=-a,t[2]=g*a-_,t[6]=y+d*a,t[10]=o*l}else if(e.order==="ZXY"){let d=l*f,g=l*p,_=c*f,y=c*p;t[0]=d-y*a,t[4]=-o*p,t[8]=_+g*a,t[1]=g+_*a,t[5]=o*f,t[9]=y-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let d=o*f,g=o*p,_=a*f,y=a*p;t[0]=l*f,t[4]=_*c-g,t[8]=d*c+y,t[1]=l*p,t[5]=y*c+d,t[9]=g*c-_,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let d=o*l,g=o*c,_=a*l,y=a*c;t[0]=l*f,t[4]=y-d*p,t[8]=_*p+g,t[1]=p,t[5]=o*f,t[9]=-a*f,t[2]=-c*f,t[6]=g*p+_,t[10]=d-y*p}else if(e.order==="XZY"){let d=o*l,g=o*c,_=a*l,y=a*c;t[0]=l*f,t[4]=-p,t[8]=c*f,t[1]=d*p+y,t[5]=o*f,t[9]=g*p-_,t[2]=_*p-g,t[6]=a*f,t[10]=y*p+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(wg,e,Eg)}lookAt(e,t,n){let s=this.elements;return Pi.subVectors(e,t),Pi.lengthSq()===0&&(Pi.z=1),Pi.normalize(),ir.crossVectors(n,Pi),ir.lengthSq()===0&&(Math.abs(n.z)===1?Pi.x+=1e-4:Pi.z+=1e-4,Pi.normalize(),ir.crossVectors(n,Pi)),ir.normalize(),Ll.crossVectors(Pi,ir),s[0]=ir.x,s[4]=Ll.x,s[8]=Pi.x,s[1]=ir.y,s[5]=Ll.y,s[9]=Pi.y,s[2]=ir.z,s[6]=Ll.z,s[10]=Pi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],f=n[1],p=n[5],d=n[9],g=n[13],_=n[2],y=n[6],h=n[10],u=n[14],v=n[3],w=n[7],S=n[11],M=n[15],b=s[0],m=s[4],E=s[8],A=s[12],P=s[1],O=s[5],N=s[9],I=s[13],D=s[2],U=s[6],X=s[10],B=s[14],J=s[3],V=s[7],H=s[11],de=s[15];return r[0]=o*b+a*P+l*D+c*J,r[4]=o*m+a*O+l*U+c*V,r[8]=o*E+a*N+l*X+c*H,r[12]=o*A+a*I+l*B+c*de,r[1]=f*b+p*P+d*D+g*J,r[5]=f*m+p*O+d*U+g*V,r[9]=f*E+p*N+d*X+g*H,r[13]=f*A+p*I+d*B+g*de,r[2]=_*b+y*P+h*D+u*J,r[6]=_*m+y*O+h*U+u*V,r[10]=_*E+y*N+h*X+u*H,r[14]=_*A+y*I+h*B+u*de,r[3]=v*b+w*P+S*D+M*J,r[7]=v*m+w*O+S*U+M*V,r[11]=v*E+w*N+S*X+M*H,r[15]=v*A+w*I+S*B+M*de,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],f=e[2],p=e[6],d=e[10],g=e[14],_=e[3],y=e[7],h=e[11],u=e[15],v=l*g-c*d,w=a*g-c*p,S=a*d-l*p,M=o*g-c*f,b=o*d-l*f,m=o*p-a*f;return t*(y*v-h*w+u*S)-n*(_*v-h*M+u*b)+s*(_*w-y*M+u*m)-r*(_*S-y*b+h*m)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],f=e[10];return t*(o*f-a*c)-n*(r*f-a*l)+s*(r*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],f=e[8],p=e[9],d=e[10],g=e[11],_=e[12],y=e[13],h=e[14],u=e[15],v=t*a-n*o,w=t*l-s*o,S=t*c-r*o,M=n*l-s*a,b=n*c-r*a,m=s*c-r*l,E=f*y-p*_,A=f*h-d*_,P=f*u-g*_,O=p*h-d*y,N=p*u-g*y,I=d*u-g*h,D=v*I-w*N+S*O+M*P-b*A+m*E;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let U=1/D;return e[0]=(a*I-l*N+c*O)*U,e[1]=(s*N-n*I-r*O)*U,e[2]=(y*m-h*b+u*M)*U,e[3]=(d*b-p*m-g*M)*U,e[4]=(l*P-o*I-c*A)*U,e[5]=(t*I-s*P+r*A)*U,e[6]=(h*S-_*m-u*w)*U,e[7]=(f*m-d*S+g*w)*U,e[8]=(o*N-a*P+c*E)*U,e[9]=(n*P-t*N-r*E)*U,e[10]=(_*b-y*S+u*v)*U,e[11]=(p*S-f*b-g*v)*U,e[12]=(a*A-o*O-l*E)*U,e[13]=(t*O-n*A+s*E)*U,e[14]=(y*w-_*M-h*v)*U,e[15]=(f*M-p*w+d*v)*U,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,f=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,f*a+n,f*l-s*o,0,c*l-s*a,f*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,f=o+o,p=a+a,d=r*c,g=r*f,_=r*p,y=o*f,h=o*p,u=a*p,v=l*c,w=l*f,S=l*p,M=n.x,b=n.y,m=n.z;return s[0]=(1-(y+u))*M,s[1]=(g+S)*M,s[2]=(_-w)*M,s[3]=0,s[4]=(g-S)*b,s[5]=(1-(d+u))*b,s[6]=(h+v)*b,s[7]=0,s[8]=(_+w)*m,s[9]=(h-v)*m,s[10]=(1-(d+y))*m,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=bo.set(s[0],s[1],s[2]).length(),a=bo.set(s[4],s[5],s[6]).length(),l=bo.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Qi.copy(this);let c=1/o,f=1/a,p=1/l;return Qi.elements[0]*=c,Qi.elements[1]*=c,Qi.elements[2]*=c,Qi.elements[4]*=f,Qi.elements[5]*=f,Qi.elements[6]*=f,Qi.elements[8]*=p,Qi.elements[9]*=p,Qi.elements[10]*=p,t.setFromRotationMatrix(Qi),n.x=o,n.y=a,n.z=l,this}makePerspective(e,t,n,s,r,o,a=Yi,l=!1){let c=this.elements,f=2*r/(t-e),p=2*r/(n-s),d=(t+e)/(t-e),g=(n+s)/(n-s),_,y;if(l)_=r/(o-r),y=o*r/(o-r);else if(a===Yi)_=-(o+r)/(o-r),y=-2*o*r/(o-r);else if(a===wa)_=-o/(o-r),y=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=f,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=p,c[9]=g,c[13]=0,c[2]=0,c[6]=0,c[10]=_,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=Yi,l=!1){let c=this.elements,f=2/(t-e),p=2/(n-s),d=-(t+e)/(t-e),g=-(n+s)/(n-s),_,y;if(l)_=1/(o-r),y=o/(o-r);else if(a===Yi)_=-2/(o-r),y=-(o+r)/(o-r);else if(a===wa)_=-1/(o-r),y=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=f,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=p,c[9]=0,c[13]=g,c[2]=0,c[6]=0,c[10]=_,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};Bc.prototype.isMatrix4=!0;var en=Bc,bo=new se,Qi=new en,wg=new se(0,0,0),Eg=new se(1,1,1),ir=new se,Ll=new se,Pi=new se,ap=new en,lp=new In,Mi=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],f=s[9],p=s[2],d=s[6],g=s[10];switch(t){case"XYZ":this._y=Math.asin(Jt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-f,g),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Jt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(a,g),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-p,r),this._z=0);break;case"ZXY":this._x=Math.asin(Jt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-p,g),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Jt(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(d,g),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Jt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,c),this._y=Math.atan2(-p,r)):(this._x=0,this._y=Math.atan2(a,g));break;case"XZY":this._z=Math.asin(-Jt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-f,g),this._y=0);break;default:It("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return ap.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ap,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return lp.setFromEuler(this),this.setFromQuaternion(lp,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Mi.DEFAULT_ORDER="XYZ";var Ta=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Tg=0,cp=new se,wo=new In,Os=new en,Dl=new se,ga=new se,Ag=new se,Rg=new In,up=new se(1,0,0),hp=new se(0,1,0),dp=new se(0,0,1),fp={type:"added"},Cg={type:"removed"},Eo={type:"childadded",child:null},Ah={type:"childremoved",child:null},Rh=!0,Ch=!0,Ms=class i extends ys{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Tg++}),this.uuid=Za(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new se,t=new Mi,n=new In,s=new se(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new en},normalMatrix:{value:new Ut}}),this.matrix=new en,this.matrixWorld=new en,this.matrixAutoUpdate=Rh,this.matrixWorldAutoUpdate=Ch,this.matrixWorldNeedsUpdate=!1,this.layers=new Ta,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return wo.setFromAxisAngle(e,t),this.quaternion.multiply(wo),this}rotateOnWorldAxis(e,t){return wo.setFromAxisAngle(e,t),this.quaternion.premultiply(wo),this}rotateX(e){return this.rotateOnAxis(up,e)}rotateY(e){return this.rotateOnAxis(hp,e)}rotateZ(e){return this.rotateOnAxis(dp,e)}translateOnAxis(e,t){return cp.copy(e).applyQuaternion(this.quaternion),this.position.add(cp.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(up,e)}translateY(e){return this.translateOnAxis(hp,e)}translateZ(e){return this.translateOnAxis(dp,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Os.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Dl.copy(e):Dl.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ga.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Os.lookAt(ga,Dl,this.up):Os.lookAt(Dl,ga,this.up),this.quaternion.setFromRotationMatrix(Os),s&&(Os.extractRotation(s.matrixWorld),wo.setFromRotationMatrix(Os),this.quaternion.premultiply(wo.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ct("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(fp),Eo.child=e,this.dispatchEvent(Eo),Eo.child=null):Ct("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Cg),Ah.child=e,this.dispatchEvent(Ah),Ah.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Os.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Os.multiply(e.parent.matrixWorld)),e.applyMatrix4(Os),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(fp),Eo.child=e,this.dispatchEvent(Eo),Eo.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ga,e,Ag),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ga,Rg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,f=l.length;c<f;c++){let p=l[c];r(e.shapes,p)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),f=o(e.images),p=o(e.shapes),d=o(e.skeletons),g=o(e.animations),_=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),f.length>0&&(n.images=f),p.length>0&&(n.shapes=p),d.length>0&&(n.skeletons=d),g.length>0&&(n.animations=g),_.length>0&&(n.nodes=_)}return n.object=s,n;function o(a){let l=[];for(let c in a){let f=a[c];delete f.metadata,l.push(f)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return _s('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Rh}static set DEFAULT_MATRIX_AUTO_UPDATE(e){_s('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Rh=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return _s('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ch}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){_s('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ch=e}};Ms.DEFAULT_UP=new se(0,1,0);var ct=class extends Ms{constructor(){super(),this.isGroup=!0,this.type="Group"}},Pg={type:"move"},Vo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ct,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ct,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new se,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new se),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ct,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new se,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new se,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let y of e.hand.values()){let h=t.getJointPose(y,n),u=this._getHandJoint(c,y);h!==null&&(u.matrix.fromArray(h.transform.matrix),u.matrix.decompose(u.position,u.quaternion,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=h.radius),u.visible=h!==null}let f=c.joints["index-finger-tip"],p=c.joints["thumb-tip"],d=f.position.distanceTo(p.position),g=.02,_=.005;c.inputState.pinching&&d>g+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=g-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Pg)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new ct;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},c0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ji={h:0,s:0,l:0},Dr={h:0,s:0,l:0};function Ph(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var rn=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Li){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Zt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=Zt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Zt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=Zt.workingColorSpace){if(e=_g(e,1),t=Jt(t,0,1),n=Jt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Ph(o,r,e+1/3),this.g=Ph(o,r,e),this.b=Ph(o,r,e-1/3)}return Zt.colorSpaceToWorking(this,s),this}setStyle(e,t=Li){function n(r){r!==void 0&&parseFloat(r)<1&&It("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:It("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);It("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Li){let n=c0[e.toLowerCase()];return n!==void 0?this.setHex(n,t):It("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Vs(e.r),this.g=Vs(e.g),this.b=Vs(e.b),this}copyLinearToSRGB(e){return this.r=Oo(e.r),this.g=Oo(e.g),this.b=Oo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Li){return Zt.workingToColorSpace(di.copy(this),e),Math.round(Jt(di.r*255,0,255))*65536+Math.round(Jt(di.g*255,0,255))*256+Math.round(Jt(di.b*255,0,255))}getHexString(e=Li){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Zt.workingColorSpace){Zt.workingToColorSpace(di.copy(this),t);let n=di.r,s=di.g,r=di.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,f=(a+o)/2;if(a===o)l=0,c=0;else{let p=o-a;switch(c=f<=.5?p/(o+a):p/(2-o-a),o){case n:l=(s-r)/p+(s<r?6:0);break;case s:l=(r-n)/p+2;break;case r:l=(n-s)/p+4;break}l/=6}return e.h=l,e.s=c,e.l=f,e}getRGB(e,t=Zt.workingColorSpace){return Zt.workingToColorSpace(di.copy(this),t),e.r=di.r,e.g=di.g,e.b=di.b,e}getStyle(e=Li){Zt.workingToColorSpace(di.copy(this),e);let t=di.r,n=di.g,s=di.b;return e!==Li?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(ji),this.setHSL(ji.h+e,ji.s+t,ji.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ji),e.getHSL(Dr),ji.s===0&&(ji.h=Dr.h),Dr.s===0&&(Dr.h=ji.h);let n=Sh(ji.h,Dr.h,t),s=Sh(ji.s,Dr.s,t),r=Sh(ji.l,Dr.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},di=new rn;rn.NAMES=c0;var zr=class extends Ms{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Mi,this.environmentIntensity=1,this.environmentRotation=new Mi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},es=new se,Bs=new se,Ih=new se,zs=new se,To=new se,Ao=new se,pp=new se,Lh=new se,Dh=new se,Nh=new se,Uh=new yn,Fh=new yn,Oh=new yn,Aa=class i{constructor(e=new se,t=new se,n=new se){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),es.subVectors(e,t),s.cross(es);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){es.subVectors(s,t),Bs.subVectors(n,t),Ih.subVectors(e,t);let o=es.dot(es),a=es.dot(Bs),l=es.dot(Ih),c=Bs.dot(Bs),f=Bs.dot(Ih),p=o*c-a*a;if(p===0)return r.set(0,0,0),null;let d=1/p,g=(c*l-a*f)*d,_=(o*f-a*l)*d;return r.set(1-g-_,_,g)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,zs)===null?!1:zs.x>=0&&zs.y>=0&&zs.x+zs.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,zs)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,zs.x),l.addScaledVector(o,zs.y),l.addScaledVector(a,zs.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return Uh.setScalar(0),Fh.setScalar(0),Oh.setScalar(0),Uh.fromBufferAttribute(e,t),Fh.fromBufferAttribute(e,n),Oh.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Uh,r.x),o.addScaledVector(Fh,r.y),o.addScaledVector(Oh,r.z),o}static isFrontFacing(e,t,n,s){return es.subVectors(n,t),Bs.subVectors(e,t),es.cross(Bs).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return es.subVectors(this.c,this.b),Bs.subVectors(this.a,this.b),es.cross(Bs).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;To.subVectors(s,n),Ao.subVectors(r,n),Lh.subVectors(e,n);let l=To.dot(Lh),c=Ao.dot(Lh);if(l<=0&&c<=0)return t.copy(n);Dh.subVectors(e,s);let f=To.dot(Dh),p=Ao.dot(Dh);if(f>=0&&p<=f)return t.copy(s);let d=l*p-f*c;if(d<=0&&l>=0&&f<=0&&l-f>0)return o=l/(l-f),t.copy(n).addScaledVector(To,o);Nh.subVectors(e,r);let g=To.dot(Nh),_=Ao.dot(Nh);if(_>=0&&g<=_)return t.copy(r);let y=g*c-l*_;if(y<=0&&c>=0&&_<=0)return a=c/(c-_),t.copy(n).addScaledVector(Ao,a);let h=f*_-g*p;if(h<=0&&p-f>=0&&g-_>=0)return pp.subVectors(r,s),a=(p-f)/(p-f+(g-_)),t.copy(s).addScaledVector(pp,a);let u=1/(h+y+d);return o=y*u,a=d*u,t.copy(n).addScaledVector(To,o).addScaledVector(Ao,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Ss=class{constructor(e=new se(1/0,1/0,1/0),t=new se(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ts.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ts.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ts.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,ts):ts.fromBufferAttribute(r,o),ts.applyMatrix4(e.matrixWorld),this.expandByPoint(ts);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Nl.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Nl.copy(n.boundingBox)),Nl.applyMatrix4(e.matrixWorld),this.union(Nl)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,ts),ts.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(xa),Ul.subVectors(this.max,xa),Ro.subVectors(e.a,xa),Co.subVectors(e.b,xa),Po.subVectors(e.c,xa),!Bh(Ig,Ro,Co,Po,Ul)))return!1;sr.subVectors(Co,Ro),rr.subVectors(Po,Co),Nr.subVectors(Ro,Po);let t=[0,-sr.z,sr.y,0,-rr.z,rr.y,0,-Nr.z,Nr.y,sr.z,0,-sr.x,rr.z,0,-rr.x,Nr.z,0,-Nr.x,-sr.y,sr.x,0,-rr.y,rr.x,0,-Nr.y,Nr.x,0];return Bh(t,Ro,Co,Po,Ul)?(Fl.crossVectors(sr,rr),t=[Fl.x,Fl.y,Fl.z],Bh(t,Ro,Co,Po,Ul)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ts).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ts).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ks[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ks[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ks[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ks[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ks[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ks[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ks[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ks[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ks),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ks=[new se,new se,new se,new se,new se,new se,new se,new se],ts=new se,Nl=new Ss,Ro=new se,Co=new se,Po=new se,sr=new se,rr=new se,Nr=new se,xa=new se,Ul=new se,Fl=new se,Ur=new se,Ig=[1,0,0,0,1,0,0,0,1];function Bh(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Ur.fromArray(i,r);let a=s.x*Math.abs(Ur.x)+s.y*Math.abs(Ur.y)+s.z*Math.abs(Ur.z),l=e.dot(Ur),c=t.dot(Ur),f=n.dot(Ur);if(Math.max(-Math.max(l,c,f),Math.min(l,c,f))>a)return!1}return!0}var Hn=new se,Ol=new Kt,Lg=0,Sn=class extends ys{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Lg++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=s0,this.updateRanges=[],this.gpuType=Fi,this.version=0,this._normalizationScale=e!==void 0?Ed(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ol.fromBufferAttribute(this,t),Ol.applyMatrix3(e),this.setXY(t,Ol.x,Ol.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Hn.fromBufferAttribute(this,t),Hn.applyMatrix3(e),this.setXYZ(t,Hn.x,Hn.y,Hn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Hn.fromBufferAttribute(this,t),Hn.applyMatrix4(e),this.setXYZ(t,Hn.x,Hn.y,Hn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Hn.fromBufferAttribute(this,t),Hn.applyNormalMatrix(e),this.setXYZ(t,Hn.x,Hn.y,Hn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Hn.fromBufferAttribute(this,t),Hn.transformDirection(e),this.setXYZ(t,Hn.x,Hn.y,Hn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):vg(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):yg(e,this.array)}};var Ra=class extends Sn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Ca=class extends Sn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var ti=class extends Sn{constructor(e,t,n){super(new Float32Array(e),t,n)}},Dg=new Ss,_a=new se,zh=new se,lr=class{constructor(e=new se,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Dg.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;_a.subVectors(e,this.center);let t=_a.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(_a,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(zh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(_a.copy(e.center).add(zh)),this.expandByPoint(_a.copy(e.center).sub(zh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Ng=0,qi=new en,kh=new Ms,Io=new se,Ii=new Ss,va=new Ss,ms=new se,Bl=new se,zl=new se,$n=class i extends ys{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ng++}),this.uuid=Za(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(mg(e)?Ca:Ra)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ut().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return qi.makeRotationFromQuaternion(e),this.applyMatrix4(qi),this}rotateX(e){return qi.makeRotationX(e),this.applyMatrix4(qi),this}rotateY(e){return qi.makeRotationY(e),this.applyMatrix4(qi),this}rotateZ(e){return qi.makeRotationZ(e),this.applyMatrix4(qi),this}translate(e,t,n){return qi.makeTranslation(e,t,n),this.applyMatrix4(qi),this}scale(e,t,n){return qi.makeScale(e,t,n),this.applyMatrix4(qi),this}lookAt(e){return kh.lookAt(e),kh.updateMatrix(),this.applyMatrix4(kh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Io).negate(),this.translate(Io.x,Io.y,Io.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ti(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&It("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ss);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ct("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new se(-1/0,-1/0,-1/0),new se(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Ii.setFromBufferAttribute(r),this.morphTargetsRelative?(Bl.addVectors(this.boundingBox.min,Ii.min),zl.addVectors(this.boundingBox.max,Ii.max),this.boundingBox.expandByPoint(Bl),this.boundingBox.expandByPoint(zl)):(this.boundingBox.expandByPoint(Ii.min),this.boundingBox.expandByPoint(Ii.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ct('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new lr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ct("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new se,1/0);return}if(e){let n=this.boundingSphere.center;if(Ii.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];va.setFromBufferAttribute(a),this.morphTargetsRelative?(Bl.addVectors(Ii.min,va.min),zl.addVectors(Ii.max,va.max),Ii.expandByPoint(Bl),Ii.expandByPoint(zl)):(Ii.expandByPoint(va.min),Ii.expandByPoint(va.max))}Ii.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)ms.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(ms));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,f=a.count;c<f;c++)ms.fromBufferAttribute(a,c),l&&(Io.fromBufferAttribute(e,c),ms.add(Io)),s=Math.max(s,n.distanceToSquared(ms))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ct('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ct("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Sn(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let A=0;A<n.count;A++)a[A]=new se,l[A]=new se;let f=new se,p=new se,d=new se,g=new Kt,_=new Kt,y=new Kt,h=new se,u=new se;function v(A,P,O){c[A]=c[P]=c[O]=1,f.fromBufferAttribute(n,A),p.fromBufferAttribute(n,P),d.fromBufferAttribute(n,O),g.fromBufferAttribute(r,A),_.fromBufferAttribute(r,P),y.fromBufferAttribute(r,O),p.sub(f),d.sub(f),_.sub(g),y.sub(g);let N=1/(_.x*y.y-y.x*_.y);isFinite(N)&&(h.copy(p).multiplyScalar(y.y).addScaledVector(d,-_.y).multiplyScalar(N),u.copy(d).multiplyScalar(_.x).addScaledVector(p,-y.x).multiplyScalar(N),a[A].add(h),a[P].add(h),a[O].add(h),l[A].add(u),l[P].add(u),l[O].add(u))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let A=0,P=w.length;A<P;++A){let O=w[A],N=O.start,I=O.count;for(let D=N,U=Math.min(e.count,N+I);D<U;D+=3)v(e.getX(D+0),e.getX(D+1),e.getX(D+2))}let S=new se,M=new se,b=new se,m=new se;function E(A){b.fromBufferAttribute(s,A),m.copy(b);let P=a[A];S.copy(P),S.sub(b.multiplyScalar(b.dot(P))).normalize(),S.lengthSq()===0&&(Math.abs(m.x)<.9?S.set(1,0,0):S.set(0,1,0),S.crossVectors(m,S).normalize()),M.crossVectors(m,P);let N=M.dot(l[A])<0?-1:1;o.setXYZW(A,S.x,S.y,S.z,N)}for(let A=0,P=n.count;A<P;++A)c[A]&&E(A);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Sn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,g=n.count;d<g;d++)n.setXYZ(d,0,0,0);let s=new se,r=new se,o=new se,a=new se,l=new se,c=new se,f=new se,p=new se;if(e)for(let d=0,g=e.count;d<g;d+=3){let _=e.getX(d+0),y=e.getX(d+1),h=e.getX(d+2);s.fromBufferAttribute(t,_),r.fromBufferAttribute(t,y),o.fromBufferAttribute(t,h),f.subVectors(o,r),p.subVectors(s,r),f.cross(p),a.fromBufferAttribute(n,_),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,h),a.add(f),l.add(f),c.add(f),n.setXYZ(_,a.x,a.y,a.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(h,c.x,c.y,c.z)}else for(let d=0,g=t.count;d<g;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),f.subVectors(o,r),p.subVectors(s,r),f.cross(p),n.setXYZ(d+0,f.x,f.y,f.z),n.setXYZ(d+1,f.x,f.y,f.z),n.setXYZ(d+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)ms.fromBufferAttribute(e,t),ms.normalize(),e.setXYZ(t,ms.x,ms.y,ms.z)}toNonIndexed(){function e(a,l){let c=a.array,f=a.itemSize,p=a.normalized,d=new c.constructor(l.length*f),g=0,_=0;for(let y=0,h=l.length;y<h;y++){a.isInterleavedBufferAttribute?g=l[y]*a.data.stride+a.offset:g=l[y]*f;for(let u=0;u<f;u++)d[_++]=c[g++]}return new Sn(d,f,p)}if(this.index===null)return It("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let f=0,p=c.length;f<p;f++){let d=c[f],g=e(d,n);l.push(g)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],f=[];for(let p=0,d=c.length;p<d;p++){let g=c[p];f.push(g.toJSON(e.data))}f.length>0&&(s[l]=f,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let f=s[c];this.setAttribute(c,f.clone(t))}let r=e.morphAttributes;for(let c in r){let f=[],p=r[c];for(let d=0,g=p.length;d<g;d++)f.push(p[d].clone(t));this.morphAttributes[c]=f}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,f=o.length;c<f;c++){let p=o[c];this.addGroup(p.start,p.count,p.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Hh=new se,Ug=new se,Fg=new Ut,ns=class{constructor(e=new se(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Hh.subVectors(n,t).cross(Ug.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Hh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Fg.getNormalMatrix(e),s=this.coplanarPoint(Hh).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Og=0,kr=class extends ys{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Og++}),this.uuid=Za(),this.name="",this.type="Material",this.blending=Yo,this.side=dr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ed,this.blendDst=td,this.blendEquation=Wr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new rn(0,0,0),this.blendAlpha=0,this.depthFunc=Bo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Qp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=rc,this.stencilZFail=rc,this.stencilZPass=rc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){It(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){It(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new rn().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new ns().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Kt().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Kt().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Hs=new se,Vh=new se,kl=new se,Hl=new se,yc=class{constructor(e=new se,t=new se(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Hs)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Hs.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Hs.copy(this.origin).addScaledVector(this.direction,t),Hs.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Vh.copy(e).add(t).multiplyScalar(.5),kl.copy(t).sub(e).normalize(),Hl.copy(this.origin).sub(Vh);let r=e.distanceTo(t)*.5,o=-this.direction.dot(kl),a=Hl.dot(this.direction),l=-Hl.dot(kl),c=Hl.lengthSq(),f=Math.abs(1-o*o),p,d,g,_;if(f>0)if(p=o*l-a,d=o*a-l,_=r*f,p>=0)if(d>=-_)if(d<=_){let y=1/f;p*=y,d*=y,g=p*(p+o*d+2*a)+d*(o*p+d+2*l)+c}else d=r,p=Math.max(0,-(o*d+a)),g=-p*p+d*(d+2*l)+c;else d=-r,p=Math.max(0,-(o*d+a)),g=-p*p+d*(d+2*l)+c;else d<=-_?(p=Math.max(0,-(-o*r+a)),d=p>0?-r:Math.min(Math.max(-r,-l),r),g=-p*p+d*(d+2*l)+c):d<=_?(p=0,d=Math.min(Math.max(-r,-l),r),g=d*(d+2*l)+c):(p=Math.max(0,-(o*r+a)),d=p>0?r:Math.min(Math.max(-r,-l),r),g=-p*p+d*(d+2*l)+c);else d=o>0?-r:r,p=Math.max(0,-(o*d+a)),g=-p*p+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,p),s&&s.copy(Vh).addScaledVector(kl,d),g}intersectSphere(e,t){if(e.radius<0)return null;Hs.subVectors(e.center,this.origin);let n=Hs.dot(this.direction),s=Hs.dot(Hs)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,f=1/this.direction.y,p=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),f>=0?(r=(e.min.y-d.y)*f,o=(e.max.y-d.y)*f):(r=(e.max.y-d.y)*f,o=(e.min.y-d.y)*f),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),p>=0?(a=(e.min.z-d.z)*p,l=(e.max.z-d.z)*p):(a=(e.max.z-d.z)*p,l=(e.min.z-d.z)*p),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Hs)!==null}intersectTriangle(e,t,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,f=a.z,p=e.x-o.x,d=e.y-o.y,g=e.z-o.z,_=t.x-o.x,y=t.y-o.y,h=t.z-o.z,u=n.x-o.x,v=n.y-o.y,w=n.z-o.z,S=Math.abs(l),M=Math.abs(c),b=Math.abs(f),m,E,A,P,O,N,I,D,U,X,B,J;if(S>=M&&S>=b?(A=l,N=p,U=_,J=u,l>=0?(m=c,E=f,P=d,O=g,I=y,D=h,X=v,B=w):(m=f,E=c,P=g,O=d,I=h,D=y,X=w,B=v)):M>=b?(A=c,N=d,U=y,J=v,c>=0?(m=f,E=l,P=g,O=p,I=h,D=_,X=w,B=u):(m=l,E=f,P=p,O=g,I=_,D=h,X=u,B=w)):(A=f,N=g,U=h,J=w,f>=0?(m=l,E=c,P=p,O=d,I=_,D=y,X=u,B=v):(m=c,E=l,P=d,O=p,I=y,D=_,X=v,B=u)),A===0)return null;let V=m/A,H=E/A,de=1/A,pe=P-V*N,we=O-H*N,j=I-V*U,Ee=D-H*U,Ie=X-V*J,Oe=B-H*J,ie=Ie*Ee-Oe*j,x=pe*Oe-we*Ie,ye=j*we-Ee*pe;if(s){if(ie<0||x<0||ye<0)return null}else if((ie<0||x<0||ye<0)&&(ie>0||x>0||ye>0))return null;let fe=ie+x+ye;if(fe===0)return null;let Te=de*(ie*N+x*U+ye*J);return(fe>0?Te<0:Te>0)?null:this.at(Te/fe,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Mc=class extends kr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new rn(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mi,this.combine=nd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},mp=new en,Fr=new yc,Vl=new lr,gp=new se,Gl=new se,Wl=new se,Xl=new se,xp=new se,_p=new se,vp=new se,ql=new Kt,Yl=new Kt,$l=new Kt,Gh=new yn,Zl=new yn,yp=new se,Jl=new se,rt=class extends Ms{constructor(e=new $n,t=new Mc){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],o=s.morphAttributes[e],a=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(o&&l){Zl.setScalar(0);for(let c=0,f=o.length;c<f;c++){let p=l[c];p!==0&&(Gh.fromBufferAttribute(o[c],t),a?Zl.addScaledVector(Gh,p):Zl.addScaledVector(Gh.sub(n),p))}n.add(Zl)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Vl.copy(n.boundingSphere),Vl.applyMatrix4(r),Fr.copy(e.ray).recast(e.near),!(Vl.containsPoint(Fr.origin)===!1&&(Fr.intersectSphere(Vl,gp)===null||Fr.origin.distanceToSquared(gp)>(e.far-e.near)**2))&&(mp.copy(r).invert(),Fr.copy(e.ray).applyMatrix4(mp),!(n.boundingBox!==null&&Fr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Fr)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,f=r.attributes.uv1,p=r.attributes.normal,d=r.groups,g=r.drawRange;if(a!==null)if(Array.isArray(o))for(let _=0,y=d.length;_<y;_++){let h=d[_],u=o[h.materialIndex],v=Math.max(h.start,g.start),w=Math.min(a.count,Math.min(h.start+h.count,g.start+g.count));for(let S=v,M=w;S<M;S+=3){let b=a.getX(S),m=a.getX(S+1),E=a.getX(S+2);s=Kl(this,u,e,n,c,f,p,b,m,E),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=h.materialIndex,t.push(s))}}else{let _=Math.max(0,g.start),y=Math.min(a.count,g.start+g.count);for(let h=_,u=y;h<u;h+=3){let v=a.getX(h),w=a.getX(h+1),S=a.getX(h+2);s=Kl(this,o,e,n,c,f,p,v,w,S),s&&(s.faceIndex=Math.floor(h/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let _=0,y=d.length;_<y;_++){let h=d[_],u=o[h.materialIndex],v=Math.max(h.start,g.start),w=Math.min(l.count,Math.min(h.start+h.count,g.start+g.count));for(let S=v,M=w;S<M;S+=3){let b=S,m=S+1,E=S+2;s=Kl(this,u,e,n,c,f,p,b,m,E),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=h.materialIndex,t.push(s))}}else{let _=Math.max(0,g.start),y=Math.min(l.count,g.start+g.count);for(let h=_,u=y;h<u;h+=3){let v=h,w=h+1,S=h+2;s=Kl(this,o,e,n,c,f,p,v,w,S),s&&(s.faceIndex=Math.floor(h/3),t.push(s))}}}};function Bg(i,e,t,n,s,r,o,a){let l;if(e.side===oi?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===dr,a),l===null)return null;Jl.copy(a),Jl.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Jl);return c<t.near||c>t.far?null:{distance:c,point:Jl.clone(),object:i}}function Kl(i,e,t,n,s,r,o,a,l,c){i.getVertexAttribute("position",a,Gl),i.getVertexAttribute("position",l,Wl),i.getVertexAttribute("position",c,Xl);let f=Bg(i,e,t,n,Gl,Wl,Xl,yp);if(f){let p=new se;Aa.getBarycoord(yp,Gl,Wl,Xl,p),s&&(i.getVertexAttribute("uv",a,ql),i.getVertexAttribute("uv",l,Yl),i.getVertexAttribute("uv",c,$l),f.uv=new Kt().addScaledVector(ql,p.x).addScaledVector(Yl,p.y).addScaledVector($l,p.z)),r&&(i.getVertexAttribute("uv1",a,ql),i.getVertexAttribute("uv1",l,Yl),i.getVertexAttribute("uv1",c,$l),f.uv1=new Kt().addScaledVector(ql,p.x).addScaledVector(Yl,p.y).addScaledVector($l,p.z)),o&&(i.getVertexAttribute("normal",a,xp),i.getVertexAttribute("normal",l,_p),i.getVertexAttribute("normal",c,vp),f.normal=new se().addScaledVector(xp,p.x).addScaledVector(_p,p.y).addScaledVector(vp,p.z),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new se,materialIndex:0};Aa.getNormal(Gl,Wl,Xl,d.normal),f.face=d,f.barycoord=p}return f}var is=class extends gi{constructor(e=null,t=1,n=1,s,r,o,a,l,c=bn,f=bn,p,d){super(null,o,a,l,c,f,s,r,p,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Hr=class extends Sn{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Lo=new en,Mp=new en,Ql=[],Sp=new Ss,zg=new en,ya=new rt,Ma=new lr,Di=class extends rt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Hr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,zg)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ss),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Lo),Sp.copy(e.boundingBox).applyMatrix4(Lo),this.boundingBox.union(Sp)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new lr),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Lo),Ma.copy(e.boundingSphere).applyMatrix4(Lo),this.boundingSphere.union(Ma)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(ya.geometry=this.geometry,ya.material=this.material,ya.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ma.copy(this.boundingSphere),Ma.applyMatrix4(n),e.ray.intersectsSphere(Ma)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Lo),Mp.multiplyMatrices(n,Lo),ya.matrixWorld=Mp,ya.raycast(e,Ql);for(let o=0,a=Ql.length;o<a;o++){let l=Ql[o];l.instanceId=r,l.object=this,t.push(l)}Ql.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Hr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new is(new Float32Array(s*this.count),s,this.count,qc,Fi));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Or=new lr,kg=new Kt(.5,.5),jl=new se,Vr=class{constructor(e=new ns,t=new ns,n=new ns,s=new ns,r=new ns,o=new ns){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Yi,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],f=r[4],p=r[5],d=r[6],g=r[7],_=r[8],y=r[9],h=r[10],u=r[11],v=r[12],w=r[13],S=r[14],M=r[15];if(s[0].setComponents(c-o,g-f,u-_,M-v).normalize(),s[1].setComponents(c+o,g+f,u+_,M+v).normalize(),s[2].setComponents(c+a,g+p,u+y,M+w).normalize(),s[3].setComponents(c-a,g-p,u-y,M-w).normalize(),n)s[4].setComponents(l,d,h,S).normalize(),s[5].setComponents(c-l,g-d,u-h,M-S).normalize();else if(s[4].setComponents(c-l,g-d,u-h,M-S).normalize(),t===Yi)s[5].setComponents(c+l,g+d,u+h,M+S).normalize();else if(t===wa)s[5].setComponents(l,d,h,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Or.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Or.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Or)}intersectsSprite(e){Or.center.set(0,0,0);let t=kg.distanceTo(e.center);return Or.radius=.7071067811865476+t,Or.applyMatrix4(e.matrixWorld),this.intersectsSphere(Or)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(jl.x=s.normal.x>0?e.max.x:e.min.x,jl.y=s.normal.y>0?e.max.y:e.min.y,jl.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(jl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},bp=new en,Sc=class i{constructor(){this.coordinateSystem=Yi,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];bp.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Vr),n[s].setFromProjectionMatrix(bp,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Vr),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Pa=class extends gi{constructor(e=[],t=Ws,n,s,r,o,a,l,c,f){super(e,t,n,s,r,o,a,l,c,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};var Gs=class extends gi{constructor(e,t,n=ss,s,r,o,a=bn,l=bn,c,f=vs,p=1){if(f!==vs&&f!==Ts)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:p};super(d,s,r,o,a,l,f,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ho(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Ia=class extends Gs{constructor(e,t=ss,n=Ws,s,r,o=bn,a=bn,l,c=vs){let f={width:e,height:e,depth:1},p=[f,f,f,f,f,f];super(e,e,t,n,s,r,o,a,l,c),this.image=p,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},La=class extends gi{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Go=class i extends $n{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],f=[],p=[],d=0,g=0;_("z","y","x",-1,-1,n,t,e,o,r,0),_("z","y","x",1,-1,n,t,-e,o,r,1),_("x","z","y",1,1,e,n,t,s,o,2),_("x","z","y",1,-1,e,n,-t,s,o,3),_("x","y","z",1,-1,e,t,n,s,r,4),_("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ti(c,3)),this.setAttribute("normal",new ti(f,3)),this.setAttribute("uv",new ti(p,2));function _(y,h,u,v,w,S,M,b,m,E,A){let P=S/m,O=M/E,N=S/2,I=M/2,D=b/2,U=m+1,X=E+1,B=0,J=0,V=new se;for(let H=0;H<X;H++){let de=H*O-I;for(let pe=0;pe<U;pe++){let we=pe*P-N;V[y]=we*v,V[h]=de*w,V[u]=D,c.push(V.x,V.y,V.z),V[y]=0,V[h]=0,V[u]=b>0?1:-1,f.push(V.x,V.y,V.z),p.push(pe/m),p.push(1-H/E),B+=1}}for(let H=0;H<E;H++)for(let de=0;de<m;de++){let pe=d+de+U*H,we=d+de+U*(H+1),j=d+(de+1)+U*(H+1),Ee=d+(de+1)+U*H;l.push(pe,we,Ee),l.push(we,j,Ee),J+=6}a.addGroup(g,J,A),g+=J,d+=B}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Da=class i extends $n{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new se,f=new Kt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let p=0,d=3;p<=t;p++,d+=3){let g=n+p/t*s;c.x=e*Math.cos(g),c.y=e*Math.sin(g),o.push(c.x,c.y,c.z),a.push(0,0,1),f.x=(o[d]/e+1)/2,f.y=(o[d+1]/e+1)/2,l.push(f.x,f.y)}for(let p=1;p<=t;p++)r.push(p,p+1,0);this.setIndex(r),this.setAttribute("position",new ti(o,3)),this.setAttribute("normal",new ti(a,3)),this.setAttribute("uv",new ti(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}};var On=class i extends $n{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,f=l+1,p=e/a,d=t/l,g=[],_=[],y=[],h=[];for(let u=0;u<f;u++){let v=u*d-o;for(let w=0;w<c;w++){let S=w*p-r;_.push(S,-v,0),y.push(0,0,1),h.push(w/a),h.push(1-u/l)}}for(let u=0;u<l;u++)for(let v=0;v<a;v++){let w=v+c*u,S=v+c*(u+1),M=v+1+c*(u+1),b=v+1+c*u;g.push(w,S,b),g.push(S,M,b)}this.setIndex(g),this.setAttribute("position",new ti(_,3)),this.setAttribute("normal",new ti(y,3)),this.setAttribute("uv",new ti(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Na=class i extends $n{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,f=[],p=new se,d=new se,g=[],_=[],y=[],h=[];for(let u=0;u<=n;u++){let v=[],w=u/n,S=o+w*a,M=e*Math.cos(S),b=Math.sqrt(e*e-M*M),m=0;u===0&&o===0?m=.5/t:u===n&&l===Math.PI&&(m=-.5/t);for(let E=0;E<=t;E++){let A=E/t,P=s+A*r;p.x=-b*Math.cos(P),p.y=M,p.z=b*Math.sin(P),_.push(p.x,p.y,p.z),d.copy(p).normalize(),y.push(d.x,d.y,d.z),h.push(A+m,1-w),v.push(c++)}f.push(v)}for(let u=0;u<n;u++)for(let v=0;v<t;v++){let w=f[u][v+1],S=f[u][v],M=f[u+1][v],b=f[u+1][v+1];(u!==0||o>0)&&g.push(w,S,b),(u!==n-1||l<Math.PI)&&g.push(S,M,b)}this.setIndex(g),this.setAttribute("position",new ti(_,3)),this.setAttribute("normal",new ti(y,3)),this.setAttribute("uv",new ti(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};function qr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(wp(s))s.isRenderTargetTexture?(It("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(wp(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function fi(i){let e={};for(let t=0;t<i.length;t++){let n=qr(i[t]);for(let s in n)e[s]=n[s]}return e}function wp(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Hg(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Td(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Zt.workingColorSpace}var u0={clone:qr,merge:fi},Vg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Gg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Bn=class extends kr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Vg,this.fragmentShader=Gg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=qr(e.uniforms),this.uniformsGroups=Hg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new rn().setHex(s.value);break;case"v2":this.uniforms[n].value=new Kt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new se().fromArray(s.value);break;case"v4":this.uniforms[n].value=new yn().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Ut().fromArray(s.value);break;case"m4":this.uniforms[n].value=new en().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},bc=class extends Bn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var wc=class extends kr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Jp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ec=class extends kr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Do(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function ec(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var cr=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Tc=class extends cr{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Xh,endingEnd:Xh}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case qh:r=e,a=2*t-n;break;case Yh:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case qh:o=e,l=2*n-t;break;case Yh:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,f=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*f,this._offsetNext=o*f}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,f=this._offsetPrev,p=this._offsetNext,d=this._weightPrev,g=this._weightNext,_=(n-t)/(s-t),y=_*_,h=y*_,u=-d*h+2*d*y-d*_,v=(1+d)*h+(-1.5-2*d)*y+(-.5+d)*_+1,w=(-1-g)*h+(1.5+g)*y+.5*_,S=g*h-g*y;for(let M=0;M!==a;++M)r[M]=u*o[f+M]+v*o[c+M]+w*o[l+M]+S*o[p+M];return r}},Ac=class extends cr{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,f=(n-t)/(s-t),p=1-f;for(let d=0;d!==a;++d)r[d]=o[c+d]*p+o[l+d]*f;return r}},Rc=class extends cr{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Cc=class extends cr{interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,f=this.inTangents,p=this.outTangents;if(!f||!p){let _=(n-t)/(s-t),y=1-_;for(let h=0;h!==a;++h)r[h]=o[c+h]*y+o[l+h]*_;return r}let d=a*2,g=e-1;for(let _=0;_!==a;++_){let y=o[c+_],h=o[l+_],u=g*d+_*2,v=p[u],w=p[u+1],S=e*d+_*2,M=f[S],b=f[S+1],m=Xg(n,t,v,M,s);r[_]=h0(m,y,w,b,h)}return r}};function h0(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function Wg(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function Xg(i,e,t,n,s){let r=(i-e)/(s-e);for(let o=0;o<8;o++){let a=h0(r,e,t,n,s)-i;if(Math.abs(a)<1e-10)break;let l=Wg(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Ni=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Do(t,this.TimeBufferType),this.values=Do(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Do(e.times,Array),values:Do(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),ec(e.settings)&&(n.settings={inTangents:Do(e.settings.inTangents,Array),outTangents:Do(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Rc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ac(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Tc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Cc(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Sa:t=this.InterpolantFactoryMethodDiscrete;break;case mc:t=this.InterpolantFactoryMethodLinear;break;case sc:t=this.InterpolantFactoryMethodSmooth;break;case Wh:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return It("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Sa;case this.InterpolantFactoryMethodLinear:return mc;case this.InterpolantFactoryMethodSmooth:return sc;case this.InterpolantFactoryMethodBezier:return Wh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;ec(this.settings)&&(Ep(this.settings.inTangents,e),Ep(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;ec(this.settings)&&(Tp(this.settings.inTangents,e),Tp(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ct("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Ct("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){Ct("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){Ct("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&xg(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){Ct("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===sc,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],f=e[a+1];if(c!==f&&(a!==1||c!==e[0]))if(s)l=!0;else{let p=a*n,d=p-n,g=p+n;for(let _=0;_!==n;++_){let y=t[p+_];if(y!==t[d+_]||y!==t[g+_]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let p=a*n,d=o*n;for(let g=0;g!==n;++g)t[d+g]=t[p+g]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,ec(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Ep(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Tp(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Ni.prototype.ValueTypeName="";Ni.prototype.TimeBufferType=Float32Array;Ni.prototype.ValueBufferType=Float32Array;Ni.prototype.DefaultInterpolation=mc;var ur=class extends Ni{constructor(e,t,n){super(e,t,n)}};ur.prototype.ValueTypeName="bool";ur.prototype.ValueBufferType=Array;ur.prototype.DefaultInterpolation=Sa;ur.prototype.InterpolantFactoryMethodLinear=void 0;ur.prototype.InterpolantFactoryMethodSmooth=void 0;var Pc=class extends Ni{constructor(e,t,n,s){super(e,t,n,s)}};Pc.prototype.ValueTypeName="color";var Ic=class extends Ni{constructor(e,t,n,s){super(e,t,n,s)}};Ic.prototype.ValueTypeName="number";var Lc=class extends cr{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let f=c+a;c!==f;c+=4)In.slerpFlat(r,0,o,c-a,o,c,l);return r}},Ua=class extends Ni{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Lc(this.times,this.values,this.getValueSize(),e)}};Ua.prototype.ValueTypeName="quaternion";Ua.prototype.InterpolantFactoryMethodSmooth=void 0;var hr=class extends Ni{constructor(e,t,n){super(e,t,n)}};hr.prototype.ValueTypeName="string";hr.prototype.ValueBufferType=Array;hr.prototype.DefaultInterpolation=Sa;hr.prototype.InterpolantFactoryMethodLinear=void 0;hr.prototype.InterpolantFactoryMethodSmooth=void 0;var Dc=class extends Ni{constructor(e,t,n,s){super(e,t,n,s)}};Dc.prototype.ValueTypeName="vector";var oc={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(Ap(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!Ap(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Ap(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Nc=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(f){a++,r===!1&&s.onStart!==void 0&&s.onStart(f,o,a),r=!0},this.itemEnd=function(f){o++,s.onProgress!==void 0&&s.onProgress(f,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(f){s.onError!==void 0&&s.onError(f)},this.resolveURL=function(f){return f=f.normalize("NFC"),l?l(f):f},this.setURLModifier=function(f){return l=f,this},this.addHandler=function(f,p){return c.push(f,p),this},this.removeHandler=function(f){let p=c.indexOf(f);return p!==-1&&c.splice(p,2),this},this.getHandler=function(f){for(let p=0,d=c.length;p<d;p+=2){let g=c[p],_=c[p+1];if(g.global&&(g.lastIndex=0),g.test(f))return _}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},d0=new Nc,Wo=class{constructor(e){this.manager=e!==void 0?e:d0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Wo.DEFAULT_MATERIAL_NAME="__DEFAULT";var No=new WeakMap,Uc=class extends Wo{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=oc.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let p=No.get(o);p===void 0&&(p=[],No.set(o,p)),p.push({onLoad:t,onError:s})}return o}let a=zo("img");function l(){f(),t&&t(this);let p=No.get(this)||[];for(let d=0;d<p.length;d++){let g=p[d];g.onLoad&&g.onLoad(this)}No.delete(this),r.manager.itemEnd(e)}function c(p){f(),s&&s(p),oc.remove(`image:${e}`);let d=No.get(this)||[];for(let g=0;g<d.length;g++){let _=d[g];_.onError&&_.onError(p)}No.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function f(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),oc.add(`image:${e}`,a),r.manager.itemStart(e),a.fetchPriority=this.priority,a.src=e,a}};var Fa=class extends Wo{constructor(e){super(e)}load(e,t,n,s){let r=new gi,o=new Uc(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}};var tc=new se,nc=new In,gs=new se,Oa=class extends Ms{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new en,this.projectionMatrix=new en,this.projectionMatrixInverse=new en,this.coordinateSystem=Yi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(tc,nc,gs),gs.x===1&&gs.y===1&&gs.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(tc,nc,gs.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(tc,nc,gs),gs.x===1&&gs.y===1&&gs.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(tc,nc,gs.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},or=new se,Rp=new Kt,Cp=new Kt,ri=class extends Oa{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=gc*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Mh*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return gc*2*Math.atan(Math.tan(Mh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){or.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(or.x,or.y).multiplyScalar(-e/or.z),or.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(or.x,or.y).multiplyScalar(-e/or.z)}getViewSize(e,t){return this.getViewBounds(e,Rp,Cp),t.subVectors(Cp,Rp)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Mh*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Fc=class extends Oa{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=f*this.view.offsetY,l=a-f*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var Ba=class extends $n{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Uo=-90,Fo=1,Xo=class extends Ms{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new ri(Uo,Fo,e,t);s.layers=this.layers,this.add(s);let r=new ri(Uo,Fo,e,t);r.layers=this.layers,this.add(r);let o=new ri(Uo,Fo,e,t);o.layers=this.layers,this.add(o);let a=new ri(Uo,Fo,e,t);a.layers=this.layers,this.add(a);let l=new ri(Uo,Fo,e,t);l.layers=this.layers,this.add(l);let c=new ri(Uo,Fo,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===Yi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===wa)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,f]=this.children,p=e.getRenderTarget(),d=e.getActiveCubeFace(),g=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;let y=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;e.isWebGLRenderer===!0?h=e.state.buffers.depth.getReversed():h=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,s),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=y,e.setRenderTarget(n,5,s),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,f),e.setRenderTarget(p,d,g),e.xr.enabled=_,n.texture.needsPMREMUpdate=!0}},Oc=class extends ri{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Ad="\\[\\]\\.:\\/",qg=new RegExp("["+Ad+"]","g"),Rd="[^"+Ad+"]",Yg="[^"+Ad.replace("\\.","")+"]",$g=/((?:WC+[\/:])*)/.source.replace("WC",Rd),Zg=/(WCOD+)?/.source.replace("WCOD",Yg),Jg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Rd),Kg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Rd),Qg=new RegExp("^"+$g+Zg+Jg+Kg+"$"),jg=["material","materials","bones","map"],ic=["__proto__","constructor","prototype"],$h=class{constructor(e,t,n){let s=n||An.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},An=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(qg,"")}static parseTrackName(e){let t=Qg.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);jg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){It("PropertyBinding: No target node found for track: "+this.path+".");return}if(ic.includes(n)||ic.includes(t.objectIndex)||ic.includes(s)||ic.includes(r)){Ct("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){Ct("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ct("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ct("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let f=0;f<e.length;f++)if(e[f].name===c){c=f;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ct("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ct("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Ct("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){Ct("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;Ct("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Ct("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ct("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(o[r]===void 0){Ct("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};An.Composite=$h;An.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};An.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};An.prototype.GetterByBindingType=[An.prototype._getValue_direct,An.prototype._getValue_array,An.prototype._getValue_arrayElement,An.prototype._getValue_toArray];An.prototype.SetterByBindingTypeAndVersioning=[[An.prototype._setValue_direct,An.prototype._setValue_direct_setNeedsUpdate,An.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[An.prototype._setValue_array,An.prototype._setValue_array_setNeedsUpdate,An.prototype._setValue_array_setMatrixWorldNeedsUpdate],[An.prototype._setValue_arrayElement,An.prototype._setValue_arrayElement_setNeedsUpdate,An.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[An.prototype._setValue_fromArray,An.prototype._setValue_fromArray_setNeedsUpdate,An.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var WM=new Float32Array(1);var Nd=class Nd{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};Nd.prototype.isMatrix2=!0;var Zh=Nd;function Cd(i,e,t,n){let s=ex(n);switch(t){case gd:return i*e;case qc:return i*e/s.components*s.byteLength;case Yc:return i*e/s.components*s.byteLength;case pr:return i*e*2/s.components*s.byteLength;case $c:return i*e*2/s.components*s.byteLength;case xd:return i*e*3/s.components*s.byteLength;case _i:return i*e*4/s.components*s.byteLength;case Zc:return i*e*4/s.components*s.byteLength;case Ga:case Wa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Xa:case qa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Kc:case jc:return Math.max(i,16)*Math.max(e,8)/4;case Jc:case Qc:return Math.max(i,8)*Math.max(e,8)/2;case eu:case tu:case iu:case su:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case nu:case Ya:case ru:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ou:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case au:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case lu:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case cu:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case uu:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case hu:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case du:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case fu:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case pu:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case mu:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case gu:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case xu:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case _u:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case vu:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case yu:case Mu:case Su:return Math.ceil(i/4)*Math.ceil(e/4)*16;case bu:case wu:return Math.ceil(i/4)*Math.ceil(e/4)*8;case $a:case Eu:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function ex(i){switch(i){case Ui:case dd:return{byteLength:1,components:1};case $o:case fd:case rs:return{byteLength:2,components:1};case Wc:case Xc:return{byteLength:2,components:4};case ss:case Gc:case Fi:return{byteLength:4,components:1};case pd:case md:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?It("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function N0(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function nx(i){let e=new WeakMap;function t(l,c){let f=l.array,p=l.usage,d=f.byteLength,g=i.createBuffer();i.bindBuffer(c,g),i.bufferData(c,f,p),l.onUploadCallback();let _;if(f instanceof Float32Array)_=i.FLOAT;else if(typeof Float16Array<"u"&&f instanceof Float16Array)_=i.HALF_FLOAT;else if(f instanceof Uint16Array)_=i.UNSIGNED_SHORT;else if(f instanceof Int16Array)_=i.SHORT;else if(f instanceof Uint32Array)_=i.UNSIGNED_INT;else if(f instanceof Int32Array)_=i.INT;else if(f instanceof Int8Array)_=i.BYTE;else if(f instanceof Uint8Array)_=i.UNSIGNED_BYTE;else if(f instanceof Uint8ClampedArray)_=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:g,type:_,bytesPerElement:f.BYTES_PER_ELEMENT,version:l.version,size:d}}function n(l,c,f){let p=c.array,d=c.updateRanges;if(i.bindBuffer(f,l),d.length===0)i.bufferSubData(f,0,p);else{d.sort(s);let g=0;for(let _=1;_<d.length;_++){let y=d[g],h=d[_];h.start<=y.start+y.count+1?y.count=Math.max(y.count,h.start+h.count-y.start):(++g,d[g]=h)}d.length=g+1;for(let _=0,y=d.length;_<y;_++){let h=d[_];i.bufferSubData(f,h.start*p.BYTES_PER_ELEMENT,p,h.start,h.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let p=e.get(l);(!p||p.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let f=e.get(l);if(f===void 0)e.set(l,t(l,c));else if(f.version<l.version){if(f.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(f.buffer,l,c),f.version=l.version}}return{get:r,remove:o,update:a}}var ix=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,sx=`#ifdef USE_ALPHAHASH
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
#endif`,rx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ox=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ax=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,lx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,cx=`#ifdef USE_AOMAP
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
#endif`,ux=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,hx=`#ifdef USE_BATCHING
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
#endif`,dx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,fx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,px=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,mx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,gx=`#ifdef USE_IRIDESCENCE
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
#endif`,xx=`#ifdef USE_BUMPMAP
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
#endif`,_x=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,vx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,yx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Mx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Sx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,bx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,wx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Ex=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Tx=`#define PI 3.141592653589793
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
} // validated`,Ax=`vec3 transformedNormal = objectNormal;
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
#endif`,Rx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Cx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Px=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ix=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Lx="gl_FragColor = linearToOutputTexel( gl_FragColor );",Dx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Nx=`#ifdef USE_ENVMAP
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
#endif`,Ux=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Fx=`#ifdef USE_ENVMAP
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
#endif`,Ox=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Bx=`#ifdef USE_ENVMAP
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
#endif`,zx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,kx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Hx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Vx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Gx=`#ifdef USE_GRADIENTMAP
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
}`,Wx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Xx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,qx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Yx=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,$x=`#ifdef USE_ANISOTROPY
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
#endif`,Zx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Jx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Kx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Qx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,jx=`PhysicalMaterial material;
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
#endif`,e_=`uniform sampler2D dfgLUT;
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
}`,t_=`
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
#endif`,n_=`#if defined( RE_IndirectDiffuse )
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
#endif`,i_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,s_=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,r_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,o_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,a_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,l_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,c_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,u_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,h_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,d_=`#if defined( USE_POINTS_UV )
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
#endif`,f_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,p_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,m_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,g_=`#if defined( USE_MORPHCOLORS )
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
#endif`,x_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,__=`#ifdef USE_MORPHTARGETS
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
#endif`,v_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,y_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,M_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,S_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,b_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,w_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,E_=`#ifdef USE_NORMALMAP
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
#endif`,T_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,A_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,R_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,C_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,P_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,I_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,L_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,D_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,N_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,U_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,F_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,O_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,B_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,z_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,k_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,H_=`float getShadowMask() {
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
}`,V_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,G_=`#ifdef USE_SKINNING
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
#endif`,W_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,X_=`#ifdef USE_SKINNING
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
#endif`,q_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Y_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,$_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Z_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,J_=`#ifdef USE_TRANSMISSION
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
#endif`,K_=`#ifdef USE_TRANSMISSION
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
#endif`,Q_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,j_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ev=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,nv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,iv=`uniform sampler2D t2D;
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
}`,sv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,rv=`uniform float backgroundBlurriness;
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
}`,ov=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,av=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,lv=`#include <common>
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
}`,cv=`#if DEPTH_PACKING == 3200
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
}`,uv=`#define DISTANCE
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
}`,hv=`#define DISTANCE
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
}`,dv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,fv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,pv=`uniform float scale;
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
}`,mv=`uniform vec3 diffuse;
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
}`,gv=`#include <common>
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
}`,xv=`uniform vec3 diffuse;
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
}`,_v=`#define LAMBERT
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
}`,vv=`#define LAMBERT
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
}`,yv=`#define MATCAP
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
}`,Mv=`#define MATCAP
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
}`,Sv=`#define NORMAL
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
}`,bv=`#define NORMAL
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
}`,wv=`#define PHONG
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
}`,Ev=`#define PHONG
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
}`,Tv=`#define STANDARD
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
}`,Av=`#define STANDARD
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
}`,Rv=`#define TOON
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
}`,Cv=`#define TOON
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
}`,Pv=`uniform float size;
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
}`,Iv=`uniform vec3 diffuse;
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
}`,Lv=`#include <common>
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
}`,Dv=`uniform vec3 color;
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
}`,Nv=`uniform float rotation;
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
}`,Uv=`uniform vec3 diffuse;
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
}`,Xt={alphahash_fragment:ix,alphahash_pars_fragment:sx,alphamap_fragment:rx,alphamap_pars_fragment:ox,alphatest_fragment:ax,alphatest_pars_fragment:lx,aomap_fragment:cx,aomap_pars_fragment:ux,batching_pars_vertex:hx,batching_vertex:dx,begin_vertex:fx,beginnormal_vertex:px,bsdfs:mx,iridescence_fragment:gx,bumpmap_pars_fragment:xx,clipping_planes_fragment:_x,clipping_planes_pars_fragment:vx,clipping_planes_pars_vertex:yx,clipping_planes_vertex:Mx,color_fragment:Sx,color_pars_fragment:bx,color_pars_vertex:wx,color_vertex:Ex,common:Tx,defaultnormal_vertex:Ax,displacementmap_pars_vertex:Rx,displacementmap_vertex:Cx,emissivemap_fragment:Px,emissivemap_pars_fragment:Ix,colorspace_fragment:Lx,colorspace_pars_fragment:Dx,envmap_fragment:Nx,envmap_common_pars_fragment:Ux,envmap_pars_fragment:Fx,envmap_pars_vertex:Ox,envmap_physical_pars_fragment:$x,envmap_vertex:Bx,fog_vertex:zx,fog_pars_vertex:kx,fog_fragment:Hx,fog_pars_fragment:Vx,gradientmap_pars_fragment:Gx,lightmap_pars_fragment:Wx,lights_lambert_fragment:Xx,lights_lambert_pars_fragment:qx,lights_pars_begin:Yx,lights_toon_fragment:Zx,lights_toon_pars_fragment:Jx,lights_phong_fragment:Kx,lights_phong_pars_fragment:Qx,lights_physical_fragment:jx,lights_physical_pars_fragment:e_,lights_fragment_begin:t_,lights_fragment_maps:n_,lights_fragment_end:i_,lightprobes_pars_fragment:s_,logdepthbuf_fragment:r_,logdepthbuf_pars_fragment:o_,logdepthbuf_pars_vertex:a_,logdepthbuf_vertex:l_,map_fragment:c_,map_pars_fragment:u_,map_particle_fragment:h_,map_particle_pars_fragment:d_,metalnessmap_fragment:f_,metalnessmap_pars_fragment:p_,morphinstance_vertex:m_,morphcolor_vertex:g_,morphnormal_vertex:x_,morphtarget_pars_vertex:__,morphtarget_vertex:v_,normal_fragment_begin:y_,normal_fragment_maps:M_,normal_pars_fragment:S_,normal_pars_vertex:b_,normal_vertex:w_,normalmap_pars_fragment:E_,clearcoat_normal_fragment_begin:T_,clearcoat_normal_fragment_maps:A_,clearcoat_pars_fragment:R_,iridescence_pars_fragment:C_,opaque_fragment:P_,packing:I_,premultiplied_alpha_fragment:L_,project_vertex:D_,dithering_fragment:N_,dithering_pars_fragment:U_,roughnessmap_fragment:F_,roughnessmap_pars_fragment:O_,shadowmap_pars_fragment:B_,shadowmap_pars_vertex:z_,shadowmap_vertex:k_,shadowmask_pars_fragment:H_,skinbase_vertex:V_,skinning_pars_vertex:G_,skinning_vertex:W_,skinnormal_vertex:X_,specularmap_fragment:q_,specularmap_pars_fragment:Y_,tonemapping_fragment:$_,tonemapping_pars_fragment:Z_,transmission_fragment:J_,transmission_pars_fragment:K_,uv_pars_fragment:Q_,uv_pars_vertex:j_,uv_vertex:ev,worldpos_vertex:tv,background_vert:nv,background_frag:iv,backgroundCube_vert:sv,backgroundCube_frag:rv,cube_vert:ov,cube_frag:av,depth_vert:lv,depth_frag:cv,distance_vert:uv,distance_frag:hv,equirect_vert:dv,equirect_frag:fv,linedashed_vert:pv,linedashed_frag:mv,meshbasic_vert:gv,meshbasic_frag:xv,meshlambert_vert:_v,meshlambert_frag:vv,meshmatcap_vert:yv,meshmatcap_frag:Mv,meshnormal_vert:Sv,meshnormal_frag:bv,meshphong_vert:wv,meshphong_frag:Ev,meshphysical_vert:Tv,meshphysical_frag:Av,meshtoon_vert:Rv,meshtoon_frag:Cv,points_vert:Pv,points_frag:Iv,shadow_vert:Lv,shadow_frag:Dv,sprite_vert:Nv,sprite_frag:Uv},Qa=class extends xi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Pa(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Go(5,5,5),r=new Bn({name:"CubemapFromEquirect",uniforms:qr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:oi,blending:Gr});r.uniforms.tEquirect.value=t;let o=new rt(s,r),a=t.minFilter;return t.minFilter===Es&&(t.minFilter=Fn),new Xo(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},Cu=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Xo(1,10,null),this._boxMesh=new rt(new Go(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===Ws||e.mapping===fr?(this._cubemapMaterial===null&&(this._cubemapMaterial=p0(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=f0(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=p0(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=f0(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Pu(i,e,t){return new Qa(i,{minFilter:Es,generateMipmaps:e,type:rs,colorSpace:Br,depthBuffer:t})}function Jo(i,e,t){return new Bn({name:i,uniforms:e,vertexShader:Xt.cube_vert,fragmentShader:t,side:oi,blending:Gr,depthTest:!1,depthWrite:!1})}function f0(i){return Jo(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function p0(i){return Jo(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Fv=256,m0=256,Ov=512,Od=class{constructor(e){this._cubeMapGenerator=new Cu(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(Tu(6/r),16),Fv),a=Math.min(2*o,m0),l=2/a,c=2/o,f=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=Pu(o,!1,!1),n.texture.minFilter=Fn);let p=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Bv());let d=this._blurMaterial.uniforms;return d.envMap.value=p.texture,d.falloff.value=-.5/(f*f),d.level.value=Math.log2(p.width/a),d.sourceSize.value=a,d.radius.value=o>16?Math.ceil(4*f/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===Ws||e.mapping===fr?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Tu(s),m0),Ov);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Pu(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function Bv(){return Jo("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var je={common:{diffuse:{value:new rn(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ut},alphaMap:{value:null},alphaMapTransform:{value:new Ut},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ut}},envmap:{envMap:{value:null},envMapRotation:{value:new Ut},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ut}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ut}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ut},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ut},normalScale:{value:new Kt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ut},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ut}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ut}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ut}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new rn(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new rn(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ut},alphaTest:{value:0},uvTransform:{value:new Ut}},sprite:{diffuse:{value:new rn(16777215)},opacity:{value:1},center:{value:new Kt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ut},alphaMap:{value:null},alphaMapTransform:{value:new Ut},alphaTest:{value:0}}},Rs={basic:{uniforms:fi([je.common,je.specularmap,je.envmap,je.aomap,je.lightmap,je.fog]),vertexShader:Xt.meshbasic_vert,fragmentShader:Xt.meshbasic_frag},lambert:{uniforms:fi([je.common,je.specularmap,je.envmap,je.aomap,je.lightmap,je.emissivemap,je.bumpmap,je.normalmap,je.displacementmap,je.fog,je.lights,{emissive:{value:new rn(0)},envMapIntensity:{value:1}}]),vertexShader:Xt.meshlambert_vert,fragmentShader:Xt.meshlambert_frag},phong:{uniforms:fi([je.common,je.specularmap,je.envmap,je.aomap,je.lightmap,je.emissivemap,je.bumpmap,je.normalmap,je.displacementmap,je.fog,je.lights,{emissive:{value:new rn(0)},specular:{value:new rn(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Xt.meshphong_vert,fragmentShader:Xt.meshphong_frag},standard:{uniforms:fi([je.common,je.envmap,je.aomap,je.lightmap,je.emissivemap,je.bumpmap,je.normalmap,je.displacementmap,je.roughnessmap,je.metalnessmap,je.fog,je.lights,{emissive:{value:new rn(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Xt.meshphysical_vert,fragmentShader:Xt.meshphysical_frag},toon:{uniforms:fi([je.common,je.aomap,je.lightmap,je.emissivemap,je.bumpmap,je.normalmap,je.displacementmap,je.gradientmap,je.fog,je.lights,{emissive:{value:new rn(0)}}]),vertexShader:Xt.meshtoon_vert,fragmentShader:Xt.meshtoon_frag},matcap:{uniforms:fi([je.common,je.bumpmap,je.normalmap,je.displacementmap,je.fog,{matcap:{value:null}}]),vertexShader:Xt.meshmatcap_vert,fragmentShader:Xt.meshmatcap_frag},points:{uniforms:fi([je.points,je.fog]),vertexShader:Xt.points_vert,fragmentShader:Xt.points_frag},dashed:{uniforms:fi([je.common,je.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Xt.linedashed_vert,fragmentShader:Xt.linedashed_frag},depth:{uniforms:fi([je.common,je.displacementmap]),vertexShader:Xt.depth_vert,fragmentShader:Xt.depth_frag},normal:{uniforms:fi([je.common,je.bumpmap,je.normalmap,je.displacementmap,{opacity:{value:1}}]),vertexShader:Xt.meshnormal_vert,fragmentShader:Xt.meshnormal_frag},sprite:{uniforms:fi([je.sprite,je.fog]),vertexShader:Xt.sprite_vert,fragmentShader:Xt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ut},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Xt.background_vert,fragmentShader:Xt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ut}},vertexShader:Xt.backgroundCube_vert,fragmentShader:Xt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Xt.cube_vert,fragmentShader:Xt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Xt.equirect_vert,fragmentShader:Xt.equirect_frag},distance:{uniforms:fi([je.common,je.displacementmap,{referencePosition:{value:new se},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Xt.distance_vert,fragmentShader:Xt.distance_frag},shadow:{uniforms:fi([je.lights,je.fog,{color:{value:new rn(0)},opacity:{value:1}}]),vertexShader:Xt.shadow_vert,fragmentShader:Xt.shadow_frag}};Rs.physical={uniforms:fi([Rs.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ut},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ut},clearcoatNormalScale:{value:new Kt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ut},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ut},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ut},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ut},sheen:{value:0},sheenColor:{value:new rn(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ut},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ut},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ut},transmissionSamplerSize:{value:new Kt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ut},attenuationDistance:{value:0},attenuationColor:{value:new rn(0)},specularColor:{value:new rn(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ut},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ut},anisotropyVector:{value:new Kt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ut}}]),vertexShader:Xt.meshphysical_vert,fragmentShader:Xt.meshphysical_frag};var Au={r:0,b:0,g:0},zv=new en,U0=new Ut;U0.set(-1,0,0,0,1,0,0,0,1);function kv(i,e,t,n,s,r){let o=new rn(0),a=s===!0?0:1,l,c,f=null,p=0,d=null,g=new WeakMap,_=null;function y(M){let b=M.isScene===!0?M.background:null;if(b&&b.isTexture){let m=b.mapping;(m===Ws||m===fr||m===Ha||m===Va)&&M.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=h(M):b=e.get(b)}return b}function h(M){let b=M.background,m=g.get(M);m===void 0&&(m={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){m.texture.removeEventListener("dispose",m.onTextureDispose),m.texture=null,m.renderTarget.dispose(),m.renderTarget=null}},g.set(M,m));let E=M.backgroundBlurriness;if(m.texture!==b||m.version!==b.pmremVersion||m.blurriness!==E){let A=b.image;if(!(A&&(b.isCubeTexture===!0?A.length===6&&A.includes(void 0)===!1:A.height>0)))return null;_===null&&(_=new Od(i)),m.renderTarget=_.fromTexture(b,E,m.renderTarget),m.texture!==b&&(m.texture!==null&&m.texture.removeEventListener("dispose",m.onTextureDispose),b.addEventListener("dispose",m.onTextureDispose),m.texture=b),m.version=b.pmremVersion,m.blurriness=E}return m.renderTarget.texture}function u(M){let b=!1,m=y(M);m===null?w(o,a):m&&m.isColor&&(w(m,1),b=!0);let E=i.xr.getEnvironmentBlendMode();E==="additive"?t.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||b)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(M,b){let m=y(b);m&&m.isCubeTexture?(c===void 0&&(c=new rt(new Go(1,1,1),new Bn({name:"BackgroundCubeMaterial",uniforms:qr(Rs.backgroundCube.uniforms),vertexShader:Rs.backgroundCube.vertexShader,fragmentShader:Rs.backgroundCube.fragmentShader,side:oi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(E,A,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=m,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(zv.makeRotationFromEuler(b.backgroundRotation)).transpose(),m.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(U0),c.material.toneMapped=Zt.getTransfer(m.colorSpace)!==fn,(f!==m||p!==m.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,f=m,p=m.version,d=i.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null)):m&&m.isTexture&&(l===void 0&&(l=new rt(new On(2,2),new Bn({name:"BackgroundMaterial",uniforms:qr(Rs.background.uniforms),vertexShader:Rs.background.vertexShader,fragmentShader:Rs.background.fragmentShader,side:dr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=m,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=Zt.getTransfer(m.colorSpace)!==fn,m.matrixAutoUpdate===!0&&m.updateMatrix(),l.material.uniforms.uvTransform.value.copy(m.matrix),(f!==m||p!==m.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,f=m,p=m.version,d=i.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function w(M,b){M.getRGB(Au,Td(i)),t.buffers.color.setClear(Au.r,Au.g,Au.b,b,r)}function S(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),g=new WeakMap,_!==null&&(_.dispose(),_=null)}return{getClearColor:function(){return o},setClearColor:function(M,b=1){o.set(M),a=b,w(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(M){a=M,w(o,a)},render:u,addToRenderList:v,dispose:S}}function Hv(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(O,N,I,D,U){let X=!1,B=p(O,D,I,N);r!==B&&(r=B,c(r.object)),X=g(O,D,I,U),X&&_(O,D,I,U),U!==null&&e.update(U,i.ELEMENT_ARRAY_BUFFER),(X||o)&&(o=!1,S(O,N,I,D),U!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(U).buffer))}function l(){return i.createVertexArray()}function c(O){return i.bindVertexArray(O)}function f(O){return i.deleteVertexArray(O)}function p(O,N,I,D){let U=D.wireframe===!0,X=n[N.id];X===void 0&&(X={},n[N.id]=X);let B=O.isInstancedMesh===!0?O.id:0,J=X[B];J===void 0&&(J={},X[B]=J);let V=J[I.id];V===void 0&&(V={},J[I.id]=V);let H=V[U];return H===void 0&&(H=d(l()),V[U]=H),H}function d(O){let N=[],I=[],D=[];for(let U=0;U<t;U++)N[U]=0,I[U]=0,D[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:I,attributeDivisors:D,object:O,attributes:{},index:null}}function g(O,N,I,D){let U=r.attributes,X=N.attributes,B=0,J=I.getAttributes();for(let V in J)if(J[V].location>=0){let de=U[V],pe=X[V];if(pe===void 0&&(V==="instanceMatrix"&&O.instanceMatrix&&(pe=O.instanceMatrix),V==="instanceColor"&&O.instanceColor&&(pe=O.instanceColor)),de===void 0||de.attribute!==pe||pe&&de.data!==pe.data)return!0;B++}return r.attributesNum!==B||r.index!==D}function _(O,N,I,D){let U={},X=N.attributes,B=0,J=I.getAttributes();for(let V in J)if(J[V].location>=0){let de=X[V];de===void 0&&(V==="instanceMatrix"&&O.instanceMatrix&&(de=O.instanceMatrix),V==="instanceColor"&&O.instanceColor&&(de=O.instanceColor));let pe={};pe.attribute=de,de&&de.data&&(pe.data=de.data),U[V]=pe,B++}r.attributes=U,r.attributesNum=B,r.index=D}function y(){let O=r.newAttributes;for(let N=0,I=O.length;N<I;N++)O[N]=0}function h(O){u(O,0)}function u(O,N){let I=r.newAttributes,D=r.enabledAttributes,U=r.attributeDivisors;I[O]=1,D[O]===0&&(i.enableVertexAttribArray(O),D[O]=1),U[O]!==N&&(i.vertexAttribDivisor(O,N),U[O]=N)}function v(){let O=r.newAttributes,N=r.enabledAttributes;for(let I=0,D=N.length;I<D;I++)N[I]!==O[I]&&(i.disableVertexAttribArray(I),N[I]=0)}function w(O,N,I,D,U,X,B){B===!0?i.vertexAttribIPointer(O,N,I,U,X):i.vertexAttribPointer(O,N,I,D,U,X)}function S(O,N,I,D){y();let U=D.attributes,X=I.getAttributes(),B=N.defaultAttributeValues;for(let J in X){let V=X[J];if(V.location>=0){let H=U[J];if(H===void 0&&(J==="instanceMatrix"&&O.instanceMatrix&&(H=O.instanceMatrix),J==="instanceColor"&&O.instanceColor&&(H=O.instanceColor)),H!==void 0){let de=H.normalized,pe=H.itemSize,we=e.get(H);if(we===void 0)continue;let j=we.buffer,Ee=we.type,Ie=we.bytesPerElement,Oe=Ee===i.INT||Ee===i.UNSIGNED_INT||H.gpuType===Gc;if(H.isInterleavedBufferAttribute){let ie=H.data,x=ie.isInterleavedBuffer===!0?ie.stride:ie.itemSize,ye=H.offset;if(ie.isInstancedInterleavedBuffer||ie.isInstancedBufferAttribute){for(let fe=0;fe<V.locationSize;fe++)u(V.location+fe,ie.meshPerAttribute);O.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let fe=0;fe<V.locationSize;fe++)h(V.location+fe);i.bindBuffer(i.ARRAY_BUFFER,j);for(let fe=0;fe<V.locationSize;fe++)w(V.location+fe,pe/V.locationSize,Ee,de,x*Ie,(ye+pe/V.locationSize*fe)*Ie,Oe)}else{if(H.isInstancedBufferAttribute){for(let ie=0;ie<V.locationSize;ie++)u(V.location+ie,H.meshPerAttribute);O.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=H.meshPerAttribute*H.count)}else for(let ie=0;ie<V.locationSize;ie++)h(V.location+ie);i.bindBuffer(i.ARRAY_BUFFER,j);for(let ie=0;ie<V.locationSize;ie++)w(V.location+ie,pe/V.locationSize,Ee,de,pe*Ie,pe/V.locationSize*ie*Ie,Oe)}}else if(B!==void 0){let de=B[J];if(de!==void 0)switch(de.length){case 2:i.vertexAttrib2fv(V.location,de);break;case 3:i.vertexAttrib3fv(V.location,de);break;case 4:i.vertexAttrib4fv(V.location,de);break;default:i.vertexAttrib1fv(V.location,de)}}}}v()}function M(){A();for(let O in n){let N=n[O];for(let I in N){let D=N[I];for(let U in D){let X=D[U];for(let B in X)f(X[B].object),delete X[B];delete D[U]}}delete n[O]}}function b(O){if(n[O.id]===void 0)return;let N=n[O.id];for(let I in N){let D=N[I];for(let U in D){let X=D[U];for(let B in X)f(X[B].object),delete X[B];delete D[U]}}delete n[O.id]}function m(O){for(let N in n){let I=n[N];for(let D in I){let U=I[D];if(U[O.id]===void 0)continue;let X=U[O.id];for(let B in X)f(X[B].object),delete X[B];delete U[O.id]}}}function E(O){for(let N in n){let I=n[N],D=O.isInstancedMesh===!0?O.id:0,U=I[D];if(U!==void 0){for(let X in U){let B=U[X];for(let J in B)f(B[J].object),delete B[J];delete U[X]}delete I[D],Object.keys(I).length===0&&delete n[N]}}}function A(){P(),o=!0,r!==s&&(r=s,c(r.object))}function P(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:A,resetDefaultState:P,dispose:M,releaseStatesOfGeometry:b,releaseStatesOfObject:E,releaseStatesOfProgram:m,initAttributes:y,enableAttribute:h,disableUnusedAttributes:v}}function Vv(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function o(l,c,f){f!==0&&(i.drawArraysInstanced(n,l,c,f),t.update(c,n,f))}function a(l,c,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,f);let d=0;for(let g=0;g<f;g++)d+=c[g];t.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Gv(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let m=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(m.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(m){return!(m!==_i&&n.convert(m)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(m){let E=m===rs&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(m!==Ui&&m!==Fi&&!E&&n.convert(m)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(m){if(m==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";m="mediump"}return m==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",f=l(c);f!==c&&(It("WebGLRenderer:",c,"not supported, using",f,"instead."),c=f);let p=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&p===!1;t.reversedDepthBuffer===!0&&p===!1&&It("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&p===!0&&It("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let g=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),h=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),u=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),w=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),M=i.getParameter(i.MAX_SAMPLES),b=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:p,maxTextures:g,maxVertexTextures:_,maxTextureSize:y,maxCubemapSize:h,maxAttributes:u,maxVertexUniforms:v,maxVaryings:w,maxFragmentUniforms:S,maxSamples:M,samples:b}}function Wv(i){let e=this,t=null,n=0,s=!1,r=!1,o=new ns,a=new Ut,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(p,d){let g=p.length!==0||d||n!==0||s;return s=d,n=p.length,g},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(p,d){t=f(p,d,0)},this.setState=function(p,d,g){let _=p.clippingPlanes,y=p.clipIntersection,h=p.clipShadows,u=i.get(p);if(!s||_===null||_.length===0||r&&!h)r?f(null):c();else{let v=r?0:n,w=v*4,S=u.clippingState||null;l.value=S,S=f(_,d,w,g);for(let M=0;M!==w;++M)S[M]=t[M];u.clippingState=S,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function f(p,d,g,_){let y=p!==null?p.length:0,h=null;if(y!==0){if(h=l.value,_!==!0||h===null){let u=g+y*4,v=d.matrixWorldInverse;a.getNormalMatrix(v),(h===null||h.length<u)&&(h=new Float32Array(u));for(let w=0,S=g;w!==y;++w,S+=4)o.copy(p[w]).applyMatrix4(v,a),o.normal.toArray(h,S),h[S+3]=o.constant}l.value=h,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,h}}var g0=256,Xv=3,qv=20,F0=256,O0=16,Yv=3,$v=new se,Zv=new rn,Iu=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Cu(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=$v}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),f=this._getSourceTarget(!0);t>0&&(f.texture.mipmapsAutoUpdate=!1);let p=l.autoClear,d=l.autoClearColor,g=l.autoClearDepth,_=l.autoClearStencil,y=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(e.background=l.getClearColor(Zv));let h=new Xo(n,s,f);return h.position.copy(a),h.update(l,e),l.autoClear=p,l.autoClearColor=d,l.autoClearDepth=g,l.autoClearStencil=_,e.background=y,t>0&&(f.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(g0,Tu(e))}_fromTexture(e,t){e.mapping===Ws||e.mapping===fr?this._setSize(e.image.length===0?g0:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Pu(e,!1,!1),n=Math.log2(e)-Xv;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Pu(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Jv(),this._integrationMaterial=Kv());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/O0);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-Yv)r.roughness.value=a,this._cubeMapGenerator.render(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(F0*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Qv());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function Jv(){return Jo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${F0}u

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
	`)}function Kv(){return Jo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:O0}},`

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
	`)}function Qv(){return Jo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${qv}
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
	`)}function jv(i){let e=new WeakMap,t=new WeakMap,n=null;function s(d,g=!1){return d==null?null:g?o(d):r(d)}function r(d){if(d&&d.isTexture){let g=d.mapping;if(g===Ha||g===Va)if(e.has(d)){let _=e.get(d).texture;return a(_,d.mapping)}else{let _=d.image;if(_&&_.height>0){let y=new Qa(_.height);return y.fromEquirectangularTexture(i,d),e.set(d,y),d.addEventListener("dispose",c),a(y.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let g=d.mapping,_=g===Ha||g===Va,y=g===Ws||g===fr;if(_||y){let h=t.get(d),u=h!==void 0?h.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==u)return n===null&&(n=new Iu(i)),h=_?n.fromEquirectangular(d,h):n.fromCubemap(d,h),h.texture.pmremVersion=d.pmremVersion,t.set(d,h),h.texture;if(h!==void 0)return h.texture;{let v=d.image;return _&&v&&v.height>0||y&&v&&l(v)?(n===null&&(n=new Iu(i)),h=_?n.fromEquirectangular(d):n.fromCubemap(d),h.texture.pmremVersion=d.pmremVersion,t.set(d,h),d.addEventListener("dispose",f),h.texture):null}}}return d}function a(d,g){return g===Ha?d.mapping=Ws:g===Va&&(d.mapping=fr),d}function l(d){let g=0,_=6;for(let y=0;y<_;y++)d[y]!==void 0&&g++;return g===_}function c(d){let g=d.target;g.removeEventListener("dispose",c);let _=e.get(g);_!==void 0&&(e.delete(g),_.dispose())}function f(d){let g=d.target;g.removeEventListener("dispose",f);let _=t.get(g);_!==void 0&&(t.delete(g),_.dispose())}function p(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:p}}function ey(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&_s("WebGLRenderer: "+n+" extension not supported."),s}}}function ty(i,e,t,n){let s={},r=new WeakMap,o=new FinalizationRegistry(_=>delete s[_]);function a(_){l(_.target)}function l(_){_.index!==null&&e.remove(_.index);for(let h in _.attributes)e.remove(_.attributes[h]);_.removeEventListener("dispose",a),delete s[_.id],o.unregister(_);let y=r.get(_);y&&(e.remove(y),r.delete(_)),n.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,t.memory.geometries--}function c(_,y){return s[y.id]!==void 0||(y.addEventListener("dispose",a),s[y.id]=new WeakRef(y),o.register(y,y.id,y),t.memory.geometries++),y}function f(_){let y=_.attributes;for(let h in y)e.update(y[h],i.ARRAY_BUFFER)}function p(_){let y=_.index,h=_.attributes.position,u=0;if(h===void 0)return;let v=y!==null?y.count:h.count-1,w=h.count>=65535?Ca:Ra,S=new w(Math.ceil(v/3)*6,1),M=S.array;if(y!==null){let m=y.array;u=y.version;for(let E=0,A=0;E<v;E+=3){let P=m[E+0],O=m[E+1],N=m[E+2];M[A++]=P,M[A++]=O,M[A++]=O,M[A++]=N,M[A++]=N,M[A++]=P}}else{u=h.version;for(let m=0,E=0;m<v;m+=3){let A=m+0,P=m+1,O=m+2;M[E++]=A,M[E++]=P,M[E++]=P,M[E++]=O,M[E++]=O,M[E++]=A}}S.version=u;let b=r.get(_);b&&e.remove(b),r.set(_,S)}function d(_){let y=r.get(_);if(y){let h=_.index;h!==null&&y.version<h.version&&p(_)}else p(_);return r.get(_)}function g(){for(let _ in s){let y=s[_].deref();y!==void 0&&l(y)}}return{get:c,update:f,getWireframeAttribute:d,dispose:g}}function ny(i,e,t){let n;function s(p){n=p}let r,o;function a(p){r=p.type,o=p.bytesPerElement}function l(p,d){i.drawElements(n,d,r,p*o),t.update(d,n,1)}function c(p,d,g){g!==0&&(i.drawElementsInstanced(n,d,r,p*o,g),t.update(d,n,g))}function f(p,d,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,p,0,g);let y=0;for(let h=0;h<g;h++)y+=d[h];t.update(y,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=f}function iy(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:Ct("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function sy(i,e,t){let n=new WeakMap,s=new yn;function r(o,a,l){let c=o.morphTargetInfluences,f=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,p=f!==void 0?f.length:0,d=n.get(a);if(d===void 0||d.count!==p){let A=function(){m.dispose(),n.delete(a),a.removeEventListener("dispose",A)};d!==void 0&&d.texture.dispose();let g=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,h=a.morphAttributes.position||[],u=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],w=0;g===!0&&(w=1),_===!0&&(w=2),y===!0&&(w=3);let S=a.attributes.position.count*w,M=1;S>e.maxTextureSize&&(M=Math.ceil(S/e.maxTextureSize),S=e.maxTextureSize);let b=new Float32Array(S*M*4*p),m=new Ea(b,S,M,p);m.type=Fi,m.needsUpdate=!0;let E=w*4;for(let P=0;P<p;P++){let O=h[P],N=u[P],I=v[P],D=S*M*4*P;for(let U=0;U<O.count;U++){let X=U*E;g===!0&&(s.fromBufferAttribute(O,U),b[D+X+0]=s.x,b[D+X+1]=s.y,b[D+X+2]=s.z,b[D+X+3]=0),_===!0&&(s.fromBufferAttribute(N,U),b[D+X+4]=s.x,b[D+X+5]=s.y,b[D+X+6]=s.z,b[D+X+7]=0),y===!0&&(s.fromBufferAttribute(I,U),b[D+X+8]=s.x,b[D+X+9]=s.y,b[D+X+10]=s.z,b[D+X+11]=I.itemSize===4?s.w:1)}}d={count:p,texture:m,size:new Kt(S,M)},n.set(a,d),a.addEventListener("dispose",A)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let g=0;for(let y=0;y<c.length;y++)g+=c[y];let _=a.morphTargetsRelative?1:1-g;l.getUniforms().setValue(i,"morphTargetBaseInfluence",_),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function ry(i,e,t,n,s){let r=new WeakMap;function o(c){let f=s.render.frame,p=c.geometry,d=e.get(c,p);if(r.get(d)!==f&&(e.update(d),r.set(d,f)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==f&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,f))),c.isSkinnedMesh){let g=c.skeleton;r.get(g)!==f&&(g.update(),r.set(g,f))}return d}function a(){r=new WeakMap}function l(c){let f=c.target;f.removeEventListener("dispose",l),n.releaseStatesOfObject(f),t.remove(f.instanceMatrix),f.instanceColor!==null&&t.remove(f.instanceColor)}return{update:o,dispose:a}}var oy={[id]:"LINEAR_TONE_MAPPING",[sd]:"REINHARD_TONE_MAPPING",[rd]:"CINEON_TONE_MAPPING",[od]:"ACES_FILMIC_TONE_MAPPING",[ld]:"AGX_TONE_MAPPING",[cd]:"NEUTRAL_TONE_MAPPING",[ad]:"CUSTOM_TONE_MAPPING"};function ay(i,e,t,n,s,r){let o=new xi(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,f=new $n;f.setAttribute("position",new ti([-1,3,0,-1,-1,0,3,-1,0],3)),f.setAttribute("uv",new ti([0,2,0,0,2,0],2));let p=new bc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new rt(f,p),g=new Fc(-1,1,1,-1,0,1),_=null,y=null,h=!1,u,v=null,w=[],S=!1,M=performance.now();this.setSize=function(b,m){o.setSize(b,m),a!==null&&a.setSize(b,m),l!==null&&l.setSize(b,m);for(let E=0;E<w.length;E++){let A=w[E];A.setSize&&A.setSize(b,m)}},this.setEffects=function(b){w=b,S=w.length>0&&w[0].isRenderPass===!0;let m=o.width,E=o.height;w.length>0&&a===null&&(a=new xi(m,E,{type:rs,depthBuffer:!1,stencilBuffer:!1}),l=new xi(m,E,{type:rs,depthBuffer:!1,stencilBuffer:!1}));let A=s===!0&&w.some(P=>P.needsDepthTexture===!0);A!==(o.depthTexture!==null)&&(A===!0&&c===null&&(c=new Gs(m,E),r===!0&&(c.format=Ts,c.type=Xr)),o.dispose(),o.depthTexture=A?c:null,o.resolveDepthBuffer=A,o.storeMultisampledDepthBuffer=A);for(let P=0;P<w.length;P++){let O=w[P];O.setSize&&O.setSize(m,E),A&&O.needsDepthTexture===!0&&O.setDepthTexture&&O.setDepthTexture(c)}},this.begin=function(b,m){if(h||b.toneMapping===ws&&w.length===0)return!1;if(v=m,m!==null){let E=m.width,A=m.height;(o.width!==E||o.height!==A)&&this.setSize(E,A)}return S===!1&&b.setRenderTarget(o),u=b.toneMapping,b.toneMapping=ws,!0},this.hasRenderPass=function(){return S},this.end=function(b){b.toneMapping=u,h=!0;let m=performance.now(),E=(m-M)/1e3;M=m;let A=o,P=a;for(let O=0;O<w.length;O++){let N=w[O];N.enabled!==!1&&(N.render(b,P,A,E),N.needsSwap!==!1&&(A=P,P=P===a?l:a))}if(_!==b.outputColorSpace||y!==b.toneMapping){_=b.outputColorSpace,y=b.toneMapping,p.defines={},Zt.getTransfer(_)===fn&&(p.defines.SRGB_TRANSFER="");let O=oy[y];O&&(p.defines[O]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=A.texture,b.setRenderTarget(v),b.render(d,g),v=null,h=!1},this.isCompositing=function(){return h},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),f.dispose(),p.dispose()}}var B0=new gi,z0=new Gs(1,1),k0=new Ia(1),H0=new Ea,V0=new vc,G0=new Pa,x0=[],_0=[],v0=new Float32Array(16),y0=new Float32Array(9),M0=new Float32Array(4);function Ko(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=x0[s];if(r===void 0&&(r=new Float32Array(s),x0[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Zn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Jn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Du(i,e){let t=_0[e];t===void 0&&(t=new Int32Array(e),_0[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function ly(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function cy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Zn(t,e))return;i.uniform2fv(this.addr,e),Jn(t,e)}}function uy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Zn(t,e))return;i.uniform3fv(this.addr,e),Jn(t,e)}}function hy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Zn(t,e))return;i.uniform4fv(this.addr,e),Jn(t,e)}}function dy(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Zn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Jn(t,e)}else{if(Zn(t,n))return;M0.set(n),i.uniformMatrix2fv(this.addr,!1,M0),Jn(t,n)}}function fy(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Zn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Jn(t,e)}else{if(Zn(t,n))return;y0.set(n),i.uniformMatrix3fv(this.addr,!1,y0),Jn(t,n)}}function py(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Zn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Jn(t,e)}else{if(Zn(t,n))return;v0.set(n),i.uniformMatrix4fv(this.addr,!1,v0),Jn(t,n)}}function my(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function gy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Zn(t,e))return;i.uniform2iv(this.addr,e),Jn(t,e)}}function xy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Zn(t,e))return;i.uniform3iv(this.addr,e),Jn(t,e)}}function _y(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Zn(t,e))return;i.uniform4iv(this.addr,e),Jn(t,e)}}function vy(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function yy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Zn(t,e))return;i.uniform2uiv(this.addr,e),Jn(t,e)}}function My(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Zn(t,e))return;i.uniform3uiv(this.addr,e),Jn(t,e)}}function Sy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Zn(t,e))return;i.uniform4uiv(this.addr,e),Jn(t,e)}}function Nu(i){return i.version===0&&(i.compareFunction=Md,i.needsUpdate=!0),i}function by(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Nu(z0):r=B0,t.setTexture2D(e||r,s)}function wy(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||V0,s)}function Ey(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Nu(k0):r=G0,t.setTextureCube(e||r,s)}function Ty(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||H0,s)}function Ay(i){switch(i){case 5126:return ly;case 35664:return cy;case 35665:return uy;case 35666:return hy;case 35674:return dy;case 35675:return fy;case 35676:return py;case 5124:case 35670:return my;case 35667:case 35671:return gy;case 35668:case 35672:return xy;case 35669:case 35673:return _y;case 5125:return vy;case 36294:return yy;case 36295:return My;case 36296:return Sy;case 35678:case 36198:case 36298:case 36306:case 35682:return by;case 35679:case 36299:case 36307:return wy;case 35680:case 36300:case 36308:case 36293:return Ey;case 36289:case 36303:case 36311:case 36292:return Ty}}function Ry(i,e){i.uniform1fv(this.addr,e)}function Cy(i,e){let t=Ko(e,this.size,2);i.uniform2fv(this.addr,t)}function Py(i,e){let t=Ko(e,this.size,3);i.uniform3fv(this.addr,t)}function Iy(i,e){let t=Ko(e,this.size,4);i.uniform4fv(this.addr,t)}function Ly(i,e){let t=Ko(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Dy(i,e){let t=Ko(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Ny(i,e){let t=Ko(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Uy(i,e){i.uniform1iv(this.addr,e)}function Fy(i,e){i.uniform2iv(this.addr,e)}function Oy(i,e){i.uniform3iv(this.addr,e)}function By(i,e){i.uniform4iv(this.addr,e)}function zy(i,e){i.uniform1uiv(this.addr,e)}function ky(i,e){i.uniform2uiv(this.addr,e)}function Hy(i,e){i.uniform3uiv(this.addr,e)}function Vy(i,e){i.uniform4uiv(this.addr,e)}function Gy(i,e,t){let n=this.cache,s=e.length,r=Du(t,s);Zn(n,r)||(i.uniform1iv(this.addr,r),Jn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Nu(z0):o=B0;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function Wy(i,e,t){let n=this.cache,s=e.length,r=Du(t,s);Zn(n,r)||(i.uniform1iv(this.addr,r),Jn(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||V0,r[o])}function Xy(i,e,t){let n=this.cache,s=e.length,r=Du(t,s);Zn(n,r)||(i.uniform1iv(this.addr,r),Jn(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Nu(k0):o=G0;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function qy(i,e,t){let n=this.cache,s=e.length,r=Du(t,s);Zn(n,r)||(i.uniform1iv(this.addr,r),Jn(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||H0,r[o])}function Yy(i){switch(i){case 5126:return Ry;case 35664:return Cy;case 35665:return Py;case 35666:return Iy;case 35674:return Ly;case 35675:return Dy;case 35676:return Ny;case 5124:case 35670:return Uy;case 35667:case 35671:return Fy;case 35668:case 35672:return Oy;case 35669:case 35673:return By;case 5125:return zy;case 36294:return ky;case 36295:return Hy;case 36296:return Vy;case 35678:case 36198:case 36298:case 36306:case 35682:return Gy;case 35679:case 36299:case 36307:return Wy;case 35680:case 36300:case 36308:case 36293:return Xy;case 36289:case 36303:case 36311:case 36292:return qy}}var Bd=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Ay(t.type)}},zd=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Yy(t.type)}},kd=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},Ud=/(\w+)(\])?(\[|\.)?/g;function S0(i,e){i.seq.push(e),i.map[e.id]=e}function $y(i,e,t){let n=i.name,s=n.length;for(Ud.lastIndex=0;;){let r=Ud.exec(n),o=Ud.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){S0(t,c===void 0?new Bd(a,i,e):new zd(a,i,e));break}else{let p=t.map[a];p===void 0&&(p=new kd(a),S0(t,p)),t=p}}}var Zo=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);$y(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function b0(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Zy=37297,Jy=0;function Ky(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var w0=new Ut;function Qy(i){Zt._getMatrix(w0,Zt.workingColorSpace,i);let e=`mat3( ${w0.elements.map(t=>t.toFixed(4))} )`;switch(Zt.getTransfer(i)){case ba:return[e,"LinearTransferOETF"];case fn:return[e,"sRGBTransferOETF"];default:return It("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function E0(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+Ky(i.getShaderSource(e),a)}else return r}function jy(i,e){let t=Qy(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var e1={[id]:"Linear",[sd]:"Reinhard",[rd]:"Cineon",[od]:"ACESFilmic",[ld]:"AgX",[cd]:"Neutral",[ad]:"Custom"};function t1(i,e){let t=e1[e];return t===void 0?(It("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Ru=new se;function n1(){Zt.getLuminanceCoefficients(Ru);let i=Ru.x.toFixed(4),e=Ru.y.toFixed(4),t=Ru.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function i1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ka).join(`
`)}function s1(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function r1(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Ka(i){return i!==""}function T0(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function A0(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var o1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Hd(i){return i.replace(o1,a1)}function a1(i,e){let t=Xt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Hd(t)}var l1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function R0(i){return i.replace(l1,c1)}function c1(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function C0(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var u1={[za]:"SHADOWMAP_TYPE_PCF",[qo]:"SHADOWMAP_TYPE_VSM"};function h1(i){return u1[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var d1={[fr]:"ENVMAP_MODE_REFRACTION"};function f1(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":d1[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var p1={[nd]:"ENVMAP_BLENDING_MULTIPLY",[Yp]:"ENVMAP_BLENDING_MIX",[$p]:"ENVMAP_BLENDING_ADD"};function m1(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":p1[i.combine]||"ENVMAP_BLENDING_NONE"}function g1(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=h1(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",f=f1(t),p=m1(t),d=i1(t),g=s1(r),_=s.createProgram(),y,h,u=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ka).join(`
`),y.length>0&&(y+=`
`),h=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ka).join(`
`),h.length>0&&(h+=`
`)):(y=[C0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ka).join(`
`),h=[C0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+f:"",t.envMap?"#define "+p:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ws?"#define TONE_MAPPING":"",t.toneMapping!==ws?Xt.tonemapping_pars_fragment:"",t.toneMapping!==ws?t1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Xt.colorspace_pars_fragment,jy("linearToOutputTexel",t.outputColorSpace),n1(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ka).join(`
`)),o=Hd(o),o=T0(o,t),o=A0(o,t),a=Hd(a),a=T0(a,t),a=A0(a,t),o=R0(o),a=R0(a),t.isRawShaderMaterial!==!0&&(u=`#version 300 es
`,y=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,h=["#define varying in",t.glslVersion===bd?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===bd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+h);let v=u+y+o,w=u+h+a,S=b0(s,s.VERTEX_SHADER,v),M=b0(s,s.FRAGMENT_SHADER,w);s.attachShader(_,S),s.attachShader(_,M),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function b(P){if(i.debug.checkShaderErrors){let O=s.getProgramInfoLog(_)||"",N=s.getShaderInfoLog(S)||"",I=s.getShaderInfoLog(M)||"",D=O.trim(),U=N.trim(),X=I.trim(),B=!0,J=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(B=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,S,M);else{let V=E0(s,S,"vertex"),H=E0(s,M,"fragment");Ct("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+D+`
`+V+`
`+H)}else D!==""?It("WebGLProgram: Program Info Log:",D):(U===""||X==="")&&(J=!1);J&&(P.diagnostics={runnable:B,programLog:D,vertexShader:{log:U,prefix:y},fragmentShader:{log:X,prefix:h}})}s.deleteShader(S),s.deleteShader(M),m=new Zo(s,_),E=r1(s,_)}let m;this.getUniforms=function(){return m===void 0&&b(this),m};let E;this.getAttributes=function(){return E===void 0&&b(this),E};let A=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=s.getProgramParameter(_,Zy)),A},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Jy++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=S,this.fragmentShader=M,this}var x1=0,Vd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Gd(e),t.set(e,n)),n}},Gd=class{constructor(e){this.id=x1++,this.code=e,this.usedTimes=0}};function _1(i){return i===pr||i===Ya||i===$a}function v1(i,e,t,n,s,r){let o=new Ta,a=new Vd,l=new Set,c=[],f=new Map,p=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(m){return l.add(m),m===0?"uv":`uv${m}`}function _(m,E,A,P,O,N){let I=P.fog,D=O.geometry,U=m.isMeshStandardMaterial||m.isMeshLambertMaterial||m.isMeshPhongMaterial?P.environment:null,X=m.isMeshStandardMaterial||m.isMeshLambertMaterial&&!m.envMap||m.isMeshPhongMaterial&&!m.envMap,B=e.get(m.envMap||U,X),J=d[m.type],V=n.precision;m.precision!==null&&(V=n.getMaxPrecision(m.precision),V!==m.precision&&It("WebGLProgram.getParameters:",m.precision,"not supported, using",V,"instead."));let H=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,de=H!==void 0?H.length:0,pe=0;D.morphAttributes.position!==void 0&&(pe=1),D.morphAttributes.normal!==void 0&&(pe=2),D.morphAttributes.color!==void 0&&(pe=3);let we,j,Ee,Ie;if(J){let ce=Rs[J];we=ce.vertexShader,j=ce.fragmentShader}else{we=m.vertexShader,j=m.fragmentShader;let ce=a.getVertexShaderStage(m),F=a.getFragmentShaderStage(m);a.update(m,ce,F),Ee=ce.id,Ie=F.id}let Oe=i.getRenderTarget(),ie=i.state.buffers.depth.getReversed(),x=O.isInstancedMesh===!0,ye=O.isBatchedMesh===!0,fe=!!m.map,Te=!!m.matcap,Se=!!B,Xe=Se&&B.isPMREMTexture===!0,Bt=!!m.aoMap,He=!!m.lightMap,zt=!!m.bumpMap&&m.wireframe===!1,Be=!!m.normalMap,ke=!!m.displacementMap,nt=!!m.emissiveMap,Ze=!!m.metalnessMap,_t=!!m.roughnessMap,ut=m.anisotropy>0,G=m.clearcoat>0,Lt=m.diffuseRoughness>0,ht=m.dispersion>0,Mt=m.retroreflectivity>0,Ce=m.iridescence>0,kt=m.sheen>0,Qe=m.transmission>0,De=ut&&!!m.anisotropyMap,L=G&&!!m.clearcoatMap,T=G&&!!m.clearcoatNormalMap,$=G&&!!m.clearcoatRoughnessMap,ne=Lt&&!!m.diffuseRoughnessMap,K=Ce&&!!m.iridescenceMap,Pe=Ce&&!!m.iridescenceThicknessMap,Ve=kt&&!!m.sheenColorMap,ue=kt&&!!m.sheenRoughnessMap,ge=!!m.specularMap,Ue=!!m.specularColorMap,Je=!!m.specularIntensityMap,z=Qe&&!!m.transmissionMap,xe=Qe&&!!m.thicknessMap,he=!!m.gradientMap,Ne=!!m.alphaMap,Le=m.alphaTest>0,Ge=!!m.alphaHash,q=!!m.extensions,W=ws;m.toneMapped&&(Oe===null||Oe.isXRRenderTarget===!0)&&(W=i.toneMapping);let Q=Xe?B.isCompressedCubeTexture?B.image[0].mipmaps:B.mipmaps:null,re={shaderID:J,shaderType:m.type,shaderName:m.name,vertexShader:we,fragmentShader:j,defines:m.defines,customVertexShaderID:Ee,customFragmentShaderID:Ie,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:V,batching:ye,batchingColor:ye&&O._colorsTexture!==null,instancing:x,instancingColor:x&&O.instanceColor!==null,instancingMorph:x&&O.morphTexture!==null,outputColorSpace:Oe===null?i.outputColorSpace:Oe.isXRRenderTarget===!0?Oe.texture.colorSpace:Zt.workingColorSpace,alphaToCoverage:!!m.alphaToCoverage,map:fe,matcap:Te,envMap:Se,envMapMode:Se&&B.mapping,envMapPMREM:Xe,envMapMaxLod:Xe?Q.length-1:null,envMapSize:Xe?Q[0].width:null,aoMap:Bt,lightMap:He,bumpMap:zt,normalMap:Be,displacementMap:ke,emissiveMap:nt,normalMapObjectSpace:Be&&m.normalMapType===Kp,normalMapTangentSpace:Be&&m.normalMapType===_d,packedNormalMap:Be&&m.normalMapType===_d&&_1(m.normalMap.format),metalnessMap:Ze,roughnessMap:_t,anisotropy:ut,anisotropyMap:De,clearcoat:G,clearcoatMap:L,clearcoatNormalMap:T,clearcoatRoughnessMap:$,diffuseRoughness:Lt,diffuseRoughnessMap:ne,dispersion:ht,retroreflection:Mt,iridescence:Ce,iridescenceMap:K,iridescenceThicknessMap:Pe,sheen:kt,sheenColorMap:Ve,sheenRoughnessMap:ue,specularMap:ge,specularColorMap:Ue,specularIntensityMap:Je,transmission:Qe,transmissionMap:z,thicknessMap:xe,gradientMap:he,opaque:m.transparent===!1&&m.blending===Yo&&m.alphaToCoverage===!1,alphaMap:Ne,alphaTest:Le,alphaHash:Ge,combine:m.combine,mapUv:fe&&g(m.map.channel),aoMapUv:Bt&&g(m.aoMap.channel),lightMapUv:He&&g(m.lightMap.channel),bumpMapUv:zt&&g(m.bumpMap.channel),normalMapUv:Be&&g(m.normalMap.channel),displacementMapUv:ke&&g(m.displacementMap.channel),emissiveMapUv:nt&&g(m.emissiveMap.channel),metalnessMapUv:Ze&&g(m.metalnessMap.channel),roughnessMapUv:_t&&g(m.roughnessMap.channel),anisotropyMapUv:De&&g(m.anisotropyMap.channel),clearcoatMapUv:L&&g(m.clearcoatMap.channel),clearcoatNormalMapUv:T&&g(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:$&&g(m.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ne&&g(m.diffuseRoughnessMap.channel),iridescenceMapUv:K&&g(m.iridescenceMap.channel),iridescenceThicknessMapUv:Pe&&g(m.iridescenceThicknessMap.channel),sheenColorMapUv:Ve&&g(m.sheenColorMap.channel),sheenRoughnessMapUv:ue&&g(m.sheenRoughnessMap.channel),specularMapUv:ge&&g(m.specularMap.channel),specularColorMapUv:Ue&&g(m.specularColorMap.channel),specularIntensityMapUv:Je&&g(m.specularIntensityMap.channel),transmissionMapUv:z&&g(m.transmissionMap.channel),thicknessMapUv:xe&&g(m.thicknessMap.channel),alphaMapUv:Ne&&g(m.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(Be||ut),vertexNormals:!!D.attributes.normal,vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!D.attributes.uv&&(fe||Ne),fog:!!I,useFog:m.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:m.wireframe===!1&&(m.flatShading===!0||D.attributes.normal===void 0&&Be===!1&&(m.isMeshLambertMaterial||m.isMeshPhongMaterial||m.isMeshStandardMaterial||m.isMeshPhysicalMaterial)),sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:ie,skinning:O.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:de,morphTextureStride:pe,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbeGrids:N.filter(ce=>ce.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:m.dithering,shadowMapEnabled:i.shadowMap.enabled&&A.length>0,shadowMapType:i.shadowMap.type,toneMapping:W,decodeVideoTexture:fe&&m.map.isVideoTexture===!0&&Zt.getTransfer(m.map.colorSpace)===fn,decodeVideoTextureEmissive:nt&&m.emissiveMap.isVideoTexture===!0&&Zt.getTransfer(m.emissiveMap.colorSpace)===fn,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===bs,flipSided:m.side===oi,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:q&&m.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(q&&m.extensions.multiDraw===!0||ye)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return re.vertexUv1s=l.has(1),re.vertexUv2s=l.has(2),re.vertexUv3s=l.has(3),l.clear(),re}function y(m){let E=[];if(m.shaderID?E.push(m.shaderID):(E.push(m.customVertexShaderID),E.push(m.customFragmentShaderID)),m.defines!==void 0)for(let A in m.defines)E.push(A),E.push(m.defines[A]);return m.isRawShaderMaterial===!1&&(h(E,m),u(E,m)),E.push(m.customProgramCacheKey),E.join()}function h(m,E){m.push(E.precision),m.push(E.outputColorSpace),m.push(E.envMapMode),m.push(E.envMapPMREM),m.push(E.envMapMaxLod),m.push(E.envMapSize),m.push(E.mapUv),m.push(E.alphaMapUv),m.push(E.lightMapUv),m.push(E.aoMapUv),m.push(E.bumpMapUv),m.push(E.normalMapUv),m.push(E.displacementMapUv),m.push(E.emissiveMapUv),m.push(E.metalnessMapUv),m.push(E.roughnessMapUv),m.push(E.anisotropyMapUv),m.push(E.clearcoatMapUv),m.push(E.clearcoatNormalMapUv),m.push(E.clearcoatRoughnessMapUv),m.push(E.diffuseRoughnessMapUv),m.push(E.iridescenceMapUv),m.push(E.iridescenceThicknessMapUv),m.push(E.sheenColorMapUv),m.push(E.sheenRoughnessMapUv),m.push(E.specularMapUv),m.push(E.specularColorMapUv),m.push(E.specularIntensityMapUv),m.push(E.transmissionMapUv),m.push(E.thicknessMapUv),m.push(E.combine),m.push(E.fogExp2),m.push(E.sizeAttenuation),m.push(E.morphTargetsCount),m.push(E.numSunLights),m.push(E.numDirLights),m.push(E.numPointLights),m.push(E.numSpotLights),m.push(E.numSpotLightMaps),m.push(E.numHemiLights),m.push(E.numRectAreaLights),m.push(E.numSunLightShadows),m.push(E.numDirLightShadows),m.push(E.numPointLightShadows),m.push(E.numSpotLightShadows),m.push(E.numSpotLightShadowsWithMaps),m.push(E.numLightProbeGrids),m.push(E.shadowMapType),m.push(E.toneMapping),m.push(E.numClippingPlanes),m.push(E.numClipIntersection),m.push(E.depthPacking)}function u(m,E){o.disableAll(),E.instancing&&o.enable(0),E.instancingColor&&o.enable(1),E.instancingMorph&&o.enable(2),E.matcap&&o.enable(3),E.envMap&&o.enable(4),E.normalMapObjectSpace&&o.enable(5),E.normalMapTangentSpace&&o.enable(6),E.clearcoat&&o.enable(7),E.iridescence&&o.enable(8),E.alphaTest&&o.enable(9),E.vertexColors&&o.enable(10),E.vertexAlphas&&o.enable(11),E.vertexUv1s&&o.enable(12),E.vertexUv2s&&o.enable(13),E.vertexUv3s&&o.enable(14),E.vertexTangents&&o.enable(15),E.anisotropy&&o.enable(16),E.alphaHash&&o.enable(17),E.batching&&o.enable(18),E.dispersion&&o.enable(19),E.retroreflection&&o.enable(24),E.diffuseRoughness&&o.enable(25),E.batchingColor&&o.enable(20),E.gradientMap&&o.enable(21),E.packedNormalMap&&o.enable(22),E.vertexNormals&&o.enable(23),m.push(o.mask),o.disableAll(),E.fog&&o.enable(0),E.useFog&&o.enable(1),E.flatShading&&o.enable(2),E.logarithmicDepthBuffer&&o.enable(3),E.reversedDepthBuffer&&o.enable(4),E.skinning&&o.enable(5),E.morphTargets&&o.enable(6),E.morphNormals&&o.enable(7),E.morphColors&&o.enable(8),E.premultipliedAlpha&&o.enable(9),E.shadowMapEnabled&&o.enable(10),E.doubleSided&&o.enable(11),E.flipSided&&o.enable(12),E.useDepthPacking&&o.enable(13),E.dithering&&o.enable(14),E.transmission&&o.enable(15),E.sheen&&o.enable(16),E.opaque&&o.enable(17),E.pointsUvs&&o.enable(18),E.decodeVideoTexture&&o.enable(19),E.decodeVideoTextureEmissive&&o.enable(20),E.alphaToCoverage&&o.enable(21),E.numLightProbeGrids>0&&o.enable(22),E.hasPositionAttribute&&o.enable(23),m.push(o.mask)}function v(m){let E=d[m.type],A;if(E){let P=Rs[E];A=u0.clone(P.uniforms)}else A=m.uniforms;return A}function w(m,E){let A=f.get(E);return A!==void 0?++A.usedTimes:(A=new g1(i,E,m,s),c.push(A),f.set(E,A)),A}function S(m){if(--m.usedTimes===0){let E=c.indexOf(m);c[E]=c[c.length-1],c.pop(),f.delete(m.cacheKey),m.destroy()}}function M(m){a.remove(m)}function b(){a.dispose()}return{getParameters:_,getProgramCacheKey:y,getUniforms:v,acquireProgram:w,releaseProgram:S,releaseShaderCache:M,programs:c,dispose:b}}function y1(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function M1(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function P0(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function I0(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(d){let g=0;return d.isInstancedMesh&&(g+=2),d.isSkinnedMesh&&(g+=1),g}function a(d,g,_,y,h,u){let v=i[e];return v===void 0?(v={id:d.id,object:d,geometry:g,material:_,materialVariant:o(d),groupOrder:y,renderOrder:d.renderOrder,z:h,group:u},i[e]=v):(v.id=d.id,v.object=d,v.geometry=g,v.material=_,v.materialVariant=o(d),v.groupOrder=y,v.renderOrder=d.renderOrder,v.z=h,v.group=u),e++,v}function l(d,g,_,y,h,u,v){v.reversedDepth===!0&&(h=-h);let w=a(d,g,_,y,h,u);_.transmission>0?n.push(w):_.transparent===!0?s.push(w):t.push(w)}function c(d,g,_,y,h,u){let v=a(d,g,_,y,h,u);_.transmission>0?n.unshift(v):_.transparent===!0?s.unshift(v):t.unshift(v)}function f(d,g){t.length>1&&t.sort(d||M1),n.length>1&&n.sort(g||P0),s.length>1&&s.sort(g||P0)}function p(){for(let d=e,g=i.length;d<g;d++){let _=i[d];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:p,sort:f}}function S1(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new I0,i.set(n,[o])):s>=r.length?(o=new I0,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function b1(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new se,color:new rn};break;case"SpotLight":t={position:new se,direction:new se,color:new rn,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new se,color:new rn,distance:0,decay:0};break;case"HemisphereLight":t={direction:new se,skyColor:new rn,groundColor:new rn};break;case"RectAreaLight":t={color:new rn,position:new se,halfWidth:new se,halfHeight:new se};break}return i[e.id]=t,t}}}function w1(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Kt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Kt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Kt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var E1=0;function T1(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function A1(i){let e=new b1,t=w1(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new se,r=new en,o=new en;function a(c){let f=0,p=0,d=0,g=0,_=0,y=0,h=0,u=0,v=0,w=0,S=0,M=0,b=0,m=0,E=0,A=0;c.sort(T1);for(let O=0,N=c.length;O<N;O++){let I=c[O],D=I.color,U=I.intensity,X=I.distance,B=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===pr?B=I.shadow.map.texture:B=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)f+=D.r*U,p+=D.g*U,d+=D.b*U;else if(I.isSunLight){let J=e.get(I);if(J.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let V=I.shadow,H=t.get(I);H.shadowIntensity=V.intensity,H.shadowBias=V.bias,H.shadowNormalBias=V.normalBias,H.shadowRadius=V.radius,H.shadowMapSize.copy(V.mapSize).multiply(V.getFrameExtents()),n.sunShadow[_]=H,n.sunShadowMap[_]=B;let de=V.getViewportCount();for(let pe=0;pe<de;pe++)n.sunShadowMatrix[y+pe]=V.getMatrix(pe),n.sunShadowCascade[y+pe]=V._cascadeData[pe];y+=de,_++}n.sun[g]=J,g++}else if(I.isDirectionalLight){let J=e.get(I);if(J.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let V=I.shadow,H=t.get(I);H.shadowIntensity=V.intensity,H.shadowBias=V.bias,H.shadowNormalBias=V.normalBias,H.shadowRadius=V.radius,H.shadowMapSize=V.mapSize,n.directionalShadow[h]=H,n.directionalShadowMap[h]=B,n.directionalShadowMatrix[h]=I.shadow.matrix,M++}n.directional[h]=J,h++}else if(I.isSpotLight){let J=e.get(I);J.position.setFromMatrixPosition(I.matrixWorld),J.color.copy(D).multiplyScalar(U),J.distance=X,J.coneCos=Math.cos(I.angle),J.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),J.decay=I.decay,n.spot[v]=J;let V=I.shadow;if(I.map&&(n.spotLightMap[E]=I.map,E++,V.updateMatrices(I),I.castShadow&&A++),n.spotLightMatrix[v]=V.matrix,I.castShadow){let H=t.get(I);H.shadowIntensity=V.intensity,H.shadowBias=V.bias,H.shadowNormalBias=V.normalBias,H.shadowRadius=V.radius,H.shadowMapSize=V.mapSize,n.spotShadow[v]=H,n.spotShadowMap[v]=B,m++}v++}else if(I.isRectAreaLight){let J=e.get(I);J.color.copy(D).multiplyScalar(U),J.halfWidth.set(I.width*.5,0,0),J.halfHeight.set(0,I.height*.5,0),n.rectArea[w]=J,w++}else if(I.isPointLight){let J=e.get(I);if(J.color.copy(I.color).multiplyScalar(I.intensity),J.distance=I.distance,J.decay=I.decay,I.castShadow){let V=I.shadow,H=t.get(I);H.shadowIntensity=V.intensity,H.shadowBias=V.bias,H.shadowNormalBias=V.normalBias,H.shadowRadius=V.radius,H.shadowMapSize=V.mapSize,H.shadowCameraNear=V.camera.near,H.shadowCameraFar=V.camera.far,n.pointShadow[u]=H,n.pointShadowMap[u]=B,n.pointShadowMatrix[u]=I.shadow.matrix,b++}n.point[u]=J,u++}else if(I.isHemisphereLight){let J=e.get(I);J.skyColor.copy(I.color).multiplyScalar(U),J.groundColor.copy(I.groundColor).multiplyScalar(U),n.hemi[S]=J,S++}}w>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=je.LTC_FLOAT_1,n.rectAreaLTC2=je.LTC_FLOAT_2):(n.rectAreaLTC1=je.LTC_HALF_1,n.rectAreaLTC2=je.LTC_HALF_2)),n.ambient[0]=f,n.ambient[1]=p,n.ambient[2]=d;let P=n.hash;(P.sunLength!==g||P.directionalLength!==h||P.pointLength!==u||P.spotLength!==v||P.rectAreaLength!==w||P.hemiLength!==S||P.numSunShadows!==_||P.numDirectionalShadows!==M||P.numPointShadows!==b||P.numSpotShadows!==m||P.numSpotMaps!==E)&&(n.sun.length=g,n.directional.length=h,n.spot.length=v,n.rectArea.length=w,n.point.length=u,n.hemi.length=S,n.sunShadow.length=_,n.sunShadowMap.length=_,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.directionalShadowMatrix.length=M,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=m,n.spotShadowMap.length=m,n.spotLightMatrix.length=m+E-A,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=A,P.sunLength=g,P.directionalLength=h,P.pointLength=u,P.spotLength=v,P.rectAreaLength=w,P.hemiLength=S,P.numSunShadows=_,P.numDirectionalShadows=M,P.numPointShadows=b,P.numSpotShadows=m,P.numSpotMaps=E,n.version=E1++)}function l(c,f){let p=0,d=0,g=0,_=0,y=0,h=0,u=f.matrixWorldInverse;for(let v=0,w=c.length;v<w;v++){let S=c[v];if(S.isSunLight){let M=n.sun[p];M.direction.setFromMatrixPosition(S.matrixWorld),M.direction.transformDirection(u),p++}else if(S.isDirectionalLight){let M=n.directional[d];M.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(u),d++}else if(S.isSpotLight){let M=n.spot[_];M.position.setFromMatrixPosition(S.matrixWorld),M.position.applyMatrix4(u),M.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(u),_++}else if(S.isRectAreaLight){let M=n.rectArea[y];M.position.setFromMatrixPosition(S.matrixWorld),M.position.applyMatrix4(u),o.identity(),r.copy(S.matrixWorld),r.premultiply(u),o.extractRotation(r),M.halfWidth.set(S.width*.5,0,0),M.halfHeight.set(0,S.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),y++}else if(S.isPointLight){let M=n.point[g];M.position.setFromMatrixPosition(S.matrixWorld),M.position.applyMatrix4(u),g++}else if(S.isHemisphereLight){let M=n.hemi[h];M.direction.setFromMatrixPosition(S.matrixWorld),M.direction.transformDirection(u),h++}}}return{setup:a,setupView:l,state:n}}function L0(i){let e=new A1(i),t=[],n=[],s=[];function r(p){f.camera=p,t.length=0,n.length=0,s.length=0}function o(p){p.isLightProbeGrid?s.push(p):t.push(p)}function a(p){n.push(p)}function l(){e.setup(t),s.sort((p,d)=>p.priority-d.priority||p.id-d.id)}function c(p){e.setupView(t,p)}let f={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:f,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function R1(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new L0(i),e.set(s,[a])):r>=o.length?(a=new L0(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var C1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,P1=`uniform sampler2D shadow_pass;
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
}`,I1=[new se(1,0,0),new se(-1,0,0),new se(0,1,0),new se(0,-1,0),new se(0,0,1),new se(0,0,-1)],L1=[new se(0,-1,0),new se(0,-1,0),new se(0,0,1),new se(0,0,-1),new se(0,-1,0),new se(0,-1,0)],D0=new en,Ja=new se,Fd=new se;function D1(i,e,t){let n=new Vr,s=new Kt,r=new Kt,o=new yn,a=new wc,l=new Ec,c={},f=t.maxTextureSize,p={[dr]:oi,[oi]:dr,[bs]:bs},d=new Bn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Kt},radius:{value:4}},vertexShader:C1,fragmentShader:P1}),g=d.clone();g.defines.HORIZONTAL_PASS=1;let _=new $n;_.setAttribute("position",new Sn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new rt(_,d),h=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=za;let u=this.type;this.render=function(b,m,E){if(h.enabled===!1||h.autoUpdate===!1&&h.needsUpdate===!1||b.length===0)return;this.type===Lp&&(It("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=za);let A=i.getRenderTarget(),P=i.getActiveCubeFace(),O=i.getActiveMipmapLevel(),N=i.state;N.setBlending(Gr),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let I=u!==this.type;I&&m.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(U=>U.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,U=b.length;D<U;D++){let X=b[D],B=X.shadow;if(B===void 0){It("WebGLShadowMap:",X,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);let J=B.getFrameExtents();s.multiply(J),r.copy(B.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(r.x=Math.floor(f/J.x),s.x=r.x*J.x,B.mapSize.x=r.x),s.y>f&&(r.y=Math.floor(f/J.y),s.y=r.y*J.y,B.mapSize.y=r.y));let V=i.state.buffers.depth.getReversed();if(B.camera._reversedDepth=V,B.map===null||I===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===qo){if(X.isPointLight){It("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new xi(s.x,s.y,{format:pr,type:rs,minFilter:Fn,magFilter:Fn,generateMipmaps:!1}),B.map.texture.name=X.name+".shadowMap",B.map.depthTexture=new Gs(s.x,s.y,Fi),B.map.depthTexture.name=X.name+".shadowMapDepth",B.map.depthTexture.format=vs,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=bn,B.map.depthTexture.magFilter=bn}else X.isPointLight?(B.map=new Qa(s.x),B.map.depthTexture=new Ia(s.x,ss)):(B.map=new xi(s.x,s.y),B.map.depthTexture=new Gs(s.x,s.y,ss)),B.map.depthTexture.name=X.name+".shadowMap",B.map.depthTexture.format=vs,this.type===za?(B.map.depthTexture.compareFunction=V?yd:vd,B.map.depthTexture.minFilter=Fn,B.map.depthTexture.magFilter=Fn):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=bn,B.map.depthTexture.magFilter=bn);B.camera.updateProjectionMatrix()}B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==s.x||B.map.height!==s.y)&&B.map.setSize(s.x,s.y);let H=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();X.isPointLight!==!0&&B.updateMatrices(X,E);let de=(B.camera.layers.mask&4294967294)!==0?B.camera.layers:E.layers;for(let pe=0;pe<H;pe++){let we=B.getCamera(pe);if(X.isPointLight){let j=B.camera,Ee=B.matrix,Ie=X.distance||j.far;Ie!==j.far&&(j.far=Ie,j.updateProjectionMatrix()),Ja.setFromMatrixPosition(X.matrixWorld),j.position.copy(Ja),Fd.copy(j.position),Fd.add(I1[pe]),j.up.copy(L1[pe]),j.lookAt(Fd),j.updateMatrixWorld(),Ee.makeTranslation(-Ja.x,-Ja.y,-Ja.z),D0.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),B._frustum.setFromProjectionMatrix(D0,j.coordinateSystem,j.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)i.setRenderTarget(B.map,pe),i.clear();else{pe===0&&(i.setRenderTarget(B.map),i.clear());let j=B.getViewport(pe);o.set(r.x*j.x,r.y*j.y,r.x*j.z,r.y*j.w),N.viewport(o)}n=B.getFrustum(pe),S(m,E,we,X,de,this.type)}B.isPointLightShadow!==!0&&this.type===qo&&v(B,E),B.needsUpdate=!1}u=this.type,h.needsUpdate=!1,i.setRenderTarget(A,P,O)};function v(b,m){let E=e.update(y);d.defines.VSM_SAMPLES!==b.blurSamples&&(d.defines.VSM_SAMPLES=b.blurSamples,g.defines.VSM_SAMPLES=b.blurSamples,d.needsUpdate=!0,g.needsUpdate=!0),b.mapPass===null?b.mapPass=new xi(s.x,s.y,{format:pr,type:rs}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),d.uniforms.shadow_pass.value=b.map.depthTexture,d.uniforms.resolution.value.set(b.map.width,b.map.height),d.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(m,null,E,d,y,null),g.uniforms.shadow_pass.value=b.mapPass.texture,g.uniforms.resolution.value.set(b.map.width,b.map.height),g.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(m,null,E,g,y,null)}function w(b,m,E,A){let P=null,O=E.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(O!==void 0)P=O;else if(P=E.isPointLight===!0?l:a,i.localClippingEnabled&&m.clipShadows===!0&&Array.isArray(m.clippingPlanes)&&m.clippingPlanes.length!==0||m.displacementMap&&m.displacementScale!==0||m.alphaMap&&m.alphaTest>0||m.map&&m.alphaTest>0||m.alphaToCoverage===!0){let N=P.uuid,I=m.uuid,D=c[N];D===void 0&&(D={},c[N]=D);let U=D[I];U===void 0&&(U=P.clone(),D[I]=U,m.addEventListener("dispose",M)),P=U}if(P.visible=m.visible,P.wireframe=m.wireframe,A===qo?P.side=m.shadowSide!==null?m.shadowSide:m.side:P.side=m.shadowSide!==null?m.shadowSide:p[m.side],P.alphaMap=m.alphaMap,P.alphaTest=m.alphaToCoverage===!0?.5:m.alphaTest,P.map=m.map,P.clipShadows=m.clipShadows,P.clippingPlanes=m.clippingPlanes,P.clipIntersection=m.clipIntersection,P.displacementMap=m.displacementMap,P.displacementScale=m.displacementScale,P.displacementBias=m.displacementBias,P.wireframeLinewidth=m.wireframeLinewidth,P.linewidth=m.linewidth,E.isPointLight===!0&&P.isMeshDistanceMaterial===!0){let N=i.properties.get(P);N.light=E}return P}function S(b,m,E,A,P,O){if(b.visible===!1)return;if(b.layers.test(P)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&O===qo)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,b.matrixWorld);let D=e.update(b),U=b.material;if(Array.isArray(U)){let X=D.groups;for(let B=0,J=X.length;B<J;B++){let V=X[B],H=U[V.materialIndex];if(H&&H.visible){let de=w(b,H,A,O);b.onBeforeShadow(i,b,m,E,D,de,V),i.renderBufferDirect(E,null,D,de,b,V),b.onAfterShadow(i,b,m,E,D,de,V)}}}else if(U.visible){let X=w(b,U,A,O);b.onBeforeShadow(i,b,m,E,D,X,null),i.renderBufferDirect(E,null,D,X,b,null),b.onAfterShadow(i,b,m,E,D,X,null)}}let I=b.children;for(let D=0,U=I.length;D<U;D++)S(I[D],m,E,A,P,O)}function M(b){b.target.removeEventListener("dispose",M);for(let E in c){let A=c[E],P=b.target.uuid;P in A&&(A[P].dispose(),delete A[P])}}}function N1(i,e){function t(){let z=!1,xe=new yn,he=null,Ne=new yn(0,0,0,0);return{setMask:function(Le){he!==Le&&!z&&(i.colorMask(Le,Le,Le,Le),he=Le)},setLocked:function(Le){z=Le},setClear:function(Le,Ge,q,W,Q){Q===!0&&(Le*=W,Ge*=W,q*=W),xe.set(Le,Ge,q,W),Ne.equals(xe)===!1&&(i.clearColor(Le,Ge,q,W),Ne.copy(xe))},reset:function(){z=!1,he=null,Ne.set(-1,0,0,0)}}}function n(){let z=!1,xe=!1,he=null,Ne=null,Le=null;return{setReversed:function(Ge){if(xe!==Ge){let q=e.get("EXT_clip_control");Ge?q.clipControlEXT(q.LOWER_LEFT_EXT,q.ZERO_TO_ONE_EXT):q.clipControlEXT(q.LOWER_LEFT_EXT,q.NEGATIVE_ONE_TO_ONE_EXT),xe=Ge;let W=Le;Le=null,this.setClear(W)}},getReversed:function(){return xe},setTest:function(Ge){Ge?ie(i.DEPTH_TEST):x(i.DEPTH_TEST)},setMask:function(Ge){he!==Ge&&!z&&(i.depthMask(Ge),he=Ge)},setFunc:function(Ge){if(xe&&(Ge=l0[Ge]),Ne!==Ge){switch(Ge){case ac:i.depthFunc(i.NEVER);break;case lc:i.depthFunc(i.ALWAYS);break;case cc:i.depthFunc(i.LESS);break;case Bo:i.depthFunc(i.LEQUAL);break;case uc:i.depthFunc(i.EQUAL);break;case hc:i.depthFunc(i.GEQUAL);break;case dc:i.depthFunc(i.GREATER);break;case fc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ne=Ge}},setLocked:function(Ge){z=Ge},setClear:function(Ge){Le!==Ge&&(Le=Ge,xe&&(Ge=1-Ge),i.clearDepth(Ge))},reset:function(){z=!1,he=null,Ne=null,Le=null,xe=!1}}}function s(){let z=!1,xe=null,he=null,Ne=null,Le=null,Ge=null,q=null,W=null,Q=null;return{setTest:function(re){z||(re?ie(i.STENCIL_TEST):x(i.STENCIL_TEST))},setMask:function(re){xe!==re&&!z&&(i.stencilMask(re),xe=re)},setFunc:function(re,ce,F){(he!==re||Ne!==ce||Le!==F)&&(i.stencilFunc(re,ce,F),he=re,Ne=ce,Le=F)},setOp:function(re,ce,F){(Ge!==re||q!==ce||W!==F)&&(i.stencilOp(re,ce,F),Ge=re,q=ce,W=F)},setLocked:function(re){z=re},setClear:function(re){Q!==re&&(i.clearStencil(re),Q=re)},reset:function(){z=!1,xe=null,he=null,Ne=null,Le=null,Ge=null,q=null,W=null,Q=null}}}let r=new t,o=new n,a=new s,l={},c=new WeakMap,f={},p={},d={},g=new WeakMap,_=[],y=null,h=!1,u=null,v=null,w=null,S=null,M=null,b=null,m=null,E=new rn(0,0,0),A=0,P=!1,O=null,N=null,I=null,D=null,U=null,X=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,J=0,V=i.getParameter(i.VERSION);V.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(V)[1]),B=J>=1):V.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),B=J>=2);let H=null,de={},pe=i.getParameter(i.SCISSOR_BOX),we=i.getParameter(i.VIEWPORT),j=new yn().fromArray(pe),Ee=new yn().fromArray(we);function Ie(z,xe,he,Ne){let Le=new Uint8Array(4),Ge=i.createTexture();i.bindTexture(z,Ge),i.texParameteri(z,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(z,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let q=0;q<he;q++)z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY?i.texImage3D(xe,0,i.RGBA,1,1,Ne,0,i.RGBA,i.UNSIGNED_BYTE,Le):i.texImage2D(xe+q,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Le);return Ge}let Oe={};Oe[i.TEXTURE_2D]=Ie(i.TEXTURE_2D,i.TEXTURE_2D,1),Oe[i.TEXTURE_CUBE_MAP]=Ie(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Oe[i.TEXTURE_2D_ARRAY]=Ie(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Oe[i.TEXTURE_3D]=Ie(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ie(i.DEPTH_TEST),o.setFunc(Bo),Be(!1),ke(Jh),ie(i.CULL_FACE),He(Gr);function ie(z){f[z]!==!0&&(i.enable(z),f[z]=!0)}function x(z){f[z]!==!1&&(i.disable(z),f[z]=!1)}function ye(z,xe){return z===i.FRAMEBUFFER?d[i.DRAW_FRAMEBUFFER]===xe&&d[i.READ_FRAMEBUFFER]===xe?!1:(i.bindFramebuffer(i.FRAMEBUFFER,xe),d[i.DRAW_FRAMEBUFFER]=xe,d[i.READ_FRAMEBUFFER]=xe,!0):d[z]===xe?!1:(i.bindFramebuffer(z,xe),d[z]=xe,!0)}function fe(z){return z===i.FRAMEBUFFER&&(z=i.DRAW_FRAMEBUFFER),d[z]||null}function Te(z,xe){let he=_,Ne=!1;if(z){he=g.get(xe),he===void 0&&(he=[],g.set(xe,he));let Le=z.textures;if(he.length!==Le.length||he[0]!==i.COLOR_ATTACHMENT0){for(let Ge=0,q=Le.length;Ge<q;Ge++)he[Ge]=i.COLOR_ATTACHMENT0+Ge;he.length=Le.length,Ne=!0}}else he[0]!==i.BACK&&(he[0]=i.BACK,Ne=!0);Ne&&i.drawBuffers(he)}function Se(z){return y!==z?(i.useProgram(z),y=z,!0):!1}let Xe={[Wr]:i.FUNC_ADD,[Dp]:i.FUNC_SUBTRACT,[Np]:i.FUNC_REVERSE_SUBTRACT};Xe[Up]=i.MIN,Xe[Fp]=i.MAX;let Bt={[ka]:i.ZERO,[kc]:i.ONE,[Hc]:i.SRC_COLOR,[ed]:i.SRC_ALPHA,[Vp]:i.SRC_ALPHA_SATURATE,[kp]:i.DST_COLOR,[Bp]:i.DST_ALPHA,[Op]:i.ONE_MINUS_SRC_COLOR,[td]:i.ONE_MINUS_SRC_ALPHA,[Hp]:i.ONE_MINUS_DST_COLOR,[zp]:i.ONE_MINUS_DST_ALPHA,[Gp]:i.CONSTANT_COLOR,[Wp]:i.ONE_MINUS_CONSTANT_COLOR,[Xp]:i.CONSTANT_ALPHA,[qp]:i.ONE_MINUS_CONSTANT_ALPHA};function He(z,xe,he,Ne,Le,Ge,q,W,Q,re){if(z===Gr){h===!0&&(x(i.BLEND),h=!1);return}if(h===!1&&(ie(i.BLEND),h=!0),z!==zc){if(z!==u||re!==P){if((v!==Wr||M!==Wr)&&(i.blendEquation(i.FUNC_ADD),v=Wr,M=Wr),re)switch(z){case Yo:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Kh:i.blendFunc(i.ONE,i.ONE);break;case Qh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case jh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ct("WebGLState: Invalid blending: ",z);break}else switch(z){case Yo:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Kh:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Qh:Ct("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case jh:Ct("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ct("WebGLState: Invalid blending: ",z);break}w=null,S=null,b=null,m=null,E.set(0,0,0),A=0,u=z,P=re}return}Le=Le||xe,Ge=Ge||he,q=q||Ne,(xe!==v||Le!==M)&&(i.blendEquationSeparate(Xe[xe],Xe[Le]),v=xe,M=Le),(he!==w||Ne!==S||Ge!==b||q!==m)&&(i.blendFuncSeparate(Bt[he],Bt[Ne],Bt[Ge],Bt[q]),w=he,S=Ne,b=Ge,m=q),(W.equals(E)===!1||Q!==A)&&(i.blendColor(W.r,W.g,W.b,Q),E.copy(W),A=Q),u=z,P=!1}function zt(z,xe){z.side===bs?x(i.CULL_FACE):ie(i.CULL_FACE);let he=z.side===oi;xe&&(he=!he),Be(he),z.blending===Yo&&z.transparent===!1?He(Gr):He(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),o.setFunc(z.depthFunc),o.setTest(z.depthTest),o.setMask(z.depthWrite),r.setMask(z.colorWrite);let Ne=z.stencilWrite;a.setTest(Ne),Ne&&(a.setMask(z.stencilWriteMask),a.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),a.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),Ze(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?ie(i.SAMPLE_ALPHA_TO_COVERAGE):x(i.SAMPLE_ALPHA_TO_COVERAGE)}function Be(z){O!==z&&(z?i.frontFace(i.CW):i.frontFace(i.CCW),O=z)}function ke(z){z!==Pp?(ie(i.CULL_FACE),z!==N&&(z===Jh?i.cullFace(i.BACK):z===Ip?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):x(i.CULL_FACE),N=z}function nt(z){z!==I&&(B&&i.lineWidth(z),I=z)}function Ze(z,xe,he){z?(ie(i.POLYGON_OFFSET_FILL),(D!==xe||U!==he)&&(D=xe,U=he,o.getReversed()&&(xe=-xe,he=-he),i.polygonOffset(xe,he))):x(i.POLYGON_OFFSET_FILL)}function _t(z){z?ie(i.SCISSOR_TEST):x(i.SCISSOR_TEST)}function ut(z){z===void 0&&(z=i.TEXTURE0+X-1),H!==z&&(i.activeTexture(z),H=z)}function G(z,xe,he){he===void 0&&(H===null?he=i.TEXTURE0+X-1:he=H);let Ne=de[he];Ne===void 0&&(Ne={type:void 0,texture:void 0},de[he]=Ne),(Ne.type!==z||Ne.texture!==xe)&&(H!==he&&(i.activeTexture(he),H=he),i.bindTexture(z,xe||Oe[z]),Ne.type=z,Ne.texture=xe)}function Lt(){let z=de[H];z!==void 0&&z.type!==void 0&&(i.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function ht(){try{i.compressedTexImage2D(...arguments)}catch(z){Ct("WebGLState:",z)}}function Mt(){try{i.compressedTexImage3D(...arguments)}catch(z){Ct("WebGLState:",z)}}function Ce(){try{i.texSubImage2D(...arguments)}catch(z){Ct("WebGLState:",z)}}function kt(){try{i.texSubImage3D(...arguments)}catch(z){Ct("WebGLState:",z)}}function Qe(){try{i.compressedTexSubImage2D(...arguments)}catch(z){Ct("WebGLState:",z)}}function De(){try{i.compressedTexSubImage3D(...arguments)}catch(z){Ct("WebGLState:",z)}}function L(){try{i.texStorage2D(...arguments)}catch(z){Ct("WebGLState:",z)}}function T(){try{i.texStorage3D(...arguments)}catch(z){Ct("WebGLState:",z)}}function $(){try{i.texImage2D(...arguments)}catch(z){Ct("WebGLState:",z)}}function ne(){try{i.texImage3D(...arguments)}catch(z){Ct("WebGLState:",z)}}function K(z){return p[z]!==void 0?p[z]:i.getParameter(z)}function Pe(z,xe){p[z]!==xe&&(i.pixelStorei(z,xe),p[z]=xe)}function Ve(z){j.equals(z)===!1&&(i.scissor(z.x,z.y,z.z,z.w),j.copy(z))}function ue(z){Ee.equals(z)===!1&&(i.viewport(z.x,z.y,z.z,z.w),Ee.copy(z))}function ge(z,xe){let he=c.get(xe);he===void 0&&(he=new WeakMap,c.set(xe,he));let Ne=he.get(z);Ne===void 0&&(Ne=i.getUniformBlockIndex(xe,z.name),i.uniformBlockBinding(xe,Ne,Ne),he.set(z,Ne))}function Ue(z,xe,he){let Le=c.get(xe).get(z);l[Le]!==he&&(i.bindBufferBase(i.UNIFORM_BUFFER,Le,he),l[Le]=he)}function Je(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),f={},p={},H=null,de={},d={},l={},g=new WeakMap,_=[],y=null,h=!1,u=null,v=null,w=null,S=null,M=null,b=null,m=null,E=new rn(0,0,0),A=0,P=!1,O=null,N=null,I=null,D=null,U=null,j.set(0,0,i.canvas.width,i.canvas.height),Ee.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ie,disable:x,bindFramebuffer:ye,getBoundFramebuffer:fe,drawBuffers:Te,useProgram:Se,setBlending:He,setMaterial:zt,setFlipSided:Be,setCullFace:ke,setLineWidth:nt,setPolygonOffset:Ze,setScissorTest:_t,activeTexture:ut,bindTexture:G,unbindTexture:Lt,compressedTexImage2D:ht,compressedTexImage3D:Mt,texImage2D:$,texImage3D:ne,pixelStorei:Pe,getParameter:K,updateUBOMapping:ge,uniformBlockBinding:Ue,texStorage2D:L,texStorage3D:T,texSubImage2D:Ce,texSubImage3D:kt,compressedTexSubImage2D:Qe,compressedTexSubImage3D:De,scissor:Ve,viewport:ue,reset:Je}}function U1(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Kt,f=new WeakMap,p=new Set,d,g=new WeakMap,_=new Set,y=new FinalizationRegistry(L=>_.delete(L)),h=!1;try{h=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function u(L,T){return h?new OffscreenCanvas(L,T):zo("canvas")}function v(L,T,$){let ne=1,K=De(L);if((K.width>$||K.height>$)&&(ne=$/Math.max(K.width,K.height)),ne<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let Pe=Math.floor(ne*K.width),Ve=Math.floor(ne*K.height);d===void 0&&(d=u(Pe,Ve));let ue=T?u(Pe,Ve):d;return ue.width=Pe,ue.height=Ve,ue.getContext("2d").drawImage(L,0,0,Pe,Ve),It("WebGLRenderer: Texture has been resized from ("+K.width+"x"+K.height+") to ("+Pe+"x"+Ve+")."),ue}else return"data"in L&&It("WebGLRenderer: Image in DataTexture is too big ("+K.width+"x"+K.height+")."),L;return L}function w(L){return L.type===Fi&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:L.generateMipmaps}function S(L){i.generateMipmap(L)}function M(L){return L.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?i.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(L,T,$,ne,K,Pe=!1){if(L!==null){if(i[L]!==void 0)return i[L];It("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let Ve;ne&&(Ve=e.get("EXT_texture_norm16"),Ve||It("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ue=T;if(T===i.RED&&($===i.FLOAT&&(ue=i.R32F),$===i.HALF_FLOAT&&(ue=i.R16F),$===i.UNSIGNED_BYTE&&(ue=i.R8),$===i.UNSIGNED_SHORT&&Ve&&(ue=Ve.R16_EXT),$===i.SHORT&&Ve&&(ue=Ve.R16_SNORM_EXT)),T===i.RED_INTEGER&&($===i.UNSIGNED_BYTE&&(ue=i.R8UI),$===i.UNSIGNED_SHORT&&(ue=i.R16UI),$===i.UNSIGNED_INT&&(ue=i.R32UI),$===i.BYTE&&(ue=i.R8I),$===i.SHORT&&(ue=i.R16I),$===i.INT&&(ue=i.R32I)),T===i.RG&&($===i.FLOAT&&(ue=i.RG32F),$===i.HALF_FLOAT&&(ue=i.RG16F),$===i.UNSIGNED_BYTE&&(ue=i.RG8),$===i.UNSIGNED_SHORT&&Ve&&(ue=Ve.RG16_EXT),$===i.SHORT&&Ve&&(ue=Ve.RG16_SNORM_EXT)),T===i.RG_INTEGER&&($===i.UNSIGNED_BYTE&&(ue=i.RG8UI),$===i.UNSIGNED_SHORT&&(ue=i.RG16UI),$===i.UNSIGNED_INT&&(ue=i.RG32UI),$===i.BYTE&&(ue=i.RG8I),$===i.SHORT&&(ue=i.RG16I),$===i.INT&&(ue=i.RG32I)),T===i.RGB_INTEGER&&($===i.UNSIGNED_BYTE&&(ue=i.RGB8UI),$===i.UNSIGNED_SHORT&&(ue=i.RGB16UI),$===i.UNSIGNED_INT&&(ue=i.RGB32UI),$===i.BYTE&&(ue=i.RGB8I),$===i.SHORT&&(ue=i.RGB16I),$===i.INT&&(ue=i.RGB32I)),T===i.RGBA_INTEGER&&($===i.UNSIGNED_BYTE&&(ue=i.RGBA8UI),$===i.UNSIGNED_SHORT&&(ue=i.RGBA16UI),$===i.UNSIGNED_INT&&(ue=i.RGBA32UI),$===i.BYTE&&(ue=i.RGBA8I),$===i.SHORT&&(ue=i.RGBA16I),$===i.INT&&(ue=i.RGBA32I)),T===i.RGB&&($===i.UNSIGNED_SHORT&&Ve&&(ue=Ve.RGB16_EXT),$===i.SHORT&&Ve&&(ue=Ve.RGB16_SNORM_EXT),$===i.UNSIGNED_INT_5_9_9_9_REV&&(ue=i.RGB9_E5),$===i.UNSIGNED_INT_10F_11F_11F_REV&&(ue=i.R11F_G11F_B10F)),T===i.RGBA){let ge=Pe?ba:Zt.getTransfer(K);$===i.FLOAT&&(ue=i.RGBA32F),$===i.HALF_FLOAT&&(ue=i.RGBA16F),$===i.UNSIGNED_BYTE&&(ue=ge===fn?i.SRGB8_ALPHA8:i.RGBA8),$===i.UNSIGNED_SHORT&&Ve&&(ue=Ve.RGBA16_EXT),$===i.SHORT&&Ve&&(ue=Ve.RGBA16_SNORM_EXT),$===i.UNSIGNED_SHORT_4_4_4_4&&(ue=i.RGBA4),$===i.UNSIGNED_SHORT_5_5_5_1&&(ue=i.RGB5_A1)}return(ue===i.R16F||ue===i.R32F||ue===i.RG16F||ue===i.RG32F||ue===i.RGBA16F||ue===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ue}function m(L,T){let $;return L?T===null||T===ss||T===Xr?$=i.DEPTH24_STENCIL8:T===Fi?$=i.DEPTH32F_STENCIL8:T===$o&&($=i.DEPTH24_STENCIL8,It("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===ss||T===Xr?$=i.DEPTH_COMPONENT24:T===Fi?$=i.DEPTH_COMPONENT32F:T===$o&&($=i.DEPTH_COMPONENT16),$}function E(L,T){return w(L)===!0||L.isFramebufferTexture&&L.minFilter!==bn&&L.minFilter!==Fn?Math.log2(Math.max(T.width,T.height))+1:L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?T.mipmaps.length:1}function A(L){let T=new WeakRef(L);n.get(L).__ref=T,_.add(T),y.register(L,T,T)}function P(L){let T=n.get(L).__ref;T!==void 0&&(_.delete(T),y.unregister(T))}function O(L){I(L.target)}function N(L){D(L.target)}function I(L){L.removeEventListener("dispose",O),P(L),X(L),L.isVideoTexture&&f.delete(L),L.isHTMLTexture&&p.delete(L)}function D(L){L.removeEventListener("dispose",N),P(L),J(L)}function U(){for(let L of _){let T=L.deref();T!==void 0&&(T.isRenderTarget===!0?D(T):I(T))}_.clear(),p.clear()}function X(L){let T=n.get(L);if(T.__webglInit===void 0)return;let $=L.source,ne=g.get($);if(ne){let K=ne[T.__cacheKey];K.usedTimes--,K.usedTimes===0&&B(L),Object.keys(ne).length===0&&g.delete($)}n.remove(L)}function B(L){let T=n.get(L);i.deleteTexture(T.__webglTexture);let $=L.source,ne=g.get($);delete ne[T.__cacheKey],o.memory.textures--}function J(L){let T=n.get(L);T.__depthDisposeCallback&&T.__depthDisposeCallback();let $=L.depthTexture;if($&&$.renderTarget===L&&I($),L.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(T.__webglFramebuffer[K]))for(let Pe=0;Pe<T.__webglFramebuffer[K].length;Pe++)i.deleteFramebuffer(T.__webglFramebuffer[K][Pe]);else i.deleteFramebuffer(T.__webglFramebuffer[K]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[K])}else{if(Array.isArray(T.__webglFramebuffer))for(let K=0;K<T.__webglFramebuffer.length;K++)i.deleteFramebuffer(T.__webglFramebuffer[K]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let K=0;K<T.__webglColorRenderbuffer.length;K++)T.__webglColorRenderbuffer[K]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[K]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let ne=L.textures;for(let K=0,Pe=ne.length;K<Pe;K++){let Ve=n.get(ne[K]);Ve.__webglTexture&&(i.deleteTexture(Ve.__webglTexture),o.memory.textures--),n.remove(ne[K])}n.remove(L)}let V=0;function H(){V=0}function de(){return V}function pe(L){V=L}function we(){let L=V;return L>=s.maxTextures&&It("WebGLTextures: Trying to use "+(L+1)+" texture units while this GPU supports only "+s.maxTextures),V+=1,L}function j(L){let T=[];return T.push(L.wrapS),T.push(L.wrapT),T.push(L.wrapR||0),T.push(L.magFilter),T.push(L.minFilter),T.push(L.anisotropy),T.push(L.internalFormat),T.push(L.format),T.push(L.type),T.push(L.generateMipmaps),T.push(L.mipmapsAutoUpdate),T.push(L.premultiplyAlpha),T.push(L.flipY),T.push(L.unpackAlignment),T.push(L.colorSpace),T.join()}function Ee(L,T){let $=n.get(L);if(L.isVideoTexture&&kt(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&$.__version!==L.version){let ne=L.image;if(ne===null)It("WebGLRenderer: Texture marked for update but no image data found.");else if(ne.complete===!1)It("WebGLRenderer: Texture marked for update but image is incomplete");else{He($,L,T);return}}else L.isExternalTexture&&($.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,$.__webglTexture,i.TEXTURE0+T)}function Ie(L,T){let $=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&$.__version!==L.version){He($,L,T);return}else L.isExternalTexture&&($.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,$.__webglTexture,i.TEXTURE0+T)}function Oe(L,T){let $=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&$.__version!==L.version){He($,L,T);return}t.bindTexture(i.TEXTURE_3D,$.__webglTexture,i.TEXTURE0+T)}function ie(L,T){let $=n.get(L);if(L.version>0&&$.__version!==L.version){zt($,L,T);return}t.bindTexture(i.TEXTURE_CUBE_MAP,$.__webglTexture,i.TEXTURE0+T)}let x={[ar]:i.REPEAT,[xs]:i.CLAMP_TO_EDGE,[pc]:i.MIRRORED_REPEAT},ye={[bn]:i.NEAREST,[Vc]:i.NEAREST_MIPMAP_NEAREST,[hd]:i.NEAREST_MIPMAP_LINEAR,[Fn]:i.LINEAR,[Zp]:i.LINEAR_MIPMAP_NEAREST,[Es]:i.LINEAR_MIPMAP_LINEAR},fe={[jp]:i.NEVER,[Md]:i.ALWAYS,[e0]:i.LESS,[vd]:i.LEQUAL,[t0]:i.EQUAL,[yd]:i.GEQUAL,[n0]:i.GREATER,[i0]:i.NOTEQUAL};function Te(L,T){let $=T.magFilter,ne=T.minFilter;if(T.type===Fi&&T.format!==vs&&T.format!==Ts&&e.has("OES_texture_float_linear")===!1&&(($!==bn||ne!==bn&&ne!==Vc)&&_s("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),$=bn,ne=ne!==bn&&ne!==Fn&&T.mipmaps.length>0?Vc:bn),i.texParameteri(L,i.TEXTURE_WRAP_S,x[T.wrapS]),i.texParameteri(L,i.TEXTURE_WRAP_T,x[T.wrapT]),(L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY)&&i.texParameteri(L,i.TEXTURE_WRAP_R,x[T.wrapR]),i.texParameteri(L,i.TEXTURE_MAG_FILTER,ye[$]),i.texParameteri(L,i.TEXTURE_MIN_FILTER,ye[ne]),T.compareFunction&&(i.texParameteri(L,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(L,i.TEXTURE_COMPARE_FUNC,fe[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===bn||T.minFilter!==hd&&T.minFilter!==Es||T.type===Fi&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let K=e.get("EXT_texture_filter_anisotropic");i.texParameterf(L,K.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function Se(L,T){let $=!1;L.__webglInit===void 0&&(L.__webglInit=!0,T.addEventListener("dispose",O),A(T));let ne=T.source,K=g.get(ne);K===void 0&&(K={},g.set(ne,K));let Pe=j(T);if(Pe!==L.__cacheKey){K[Pe]===void 0&&(K[Pe]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,$=!0),K[Pe].usedTimes++;let Ve=K[L.__cacheKey];Ve!==void 0&&(K[L.__cacheKey].usedTimes--,Ve.usedTimes===0&&B(T)),L.__cacheKey=Pe,L.__webglTexture=K[Pe].texture}return $}function Xe(L,T,$){return Math.floor(Math.floor(L/$)/T)}function Bt(L,T,$,ne){let Pe=L.updateRanges;if(Pe.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,T.width,T.height,$,ne,T.data);else{Pe.sort((Je,z)=>Je.start-z.start);let Ve=0;for(let Je=1;Je<Pe.length;Je++){let z=Pe[Ve],xe=Pe[Je],he=z.start+z.count,Ne=Xe(xe.start,T.width,4),Le=Xe(z.start,T.width,4);xe.start<=he+1&&Ne===Le&&Xe(xe.start+xe.count-1,T.width,4)===Ne?z.count=Math.max(z.count,xe.start+xe.count-z.start):(++Ve,Pe[Ve]=xe)}Pe.length=Ve+1;let ue=t.getParameter(i.UNPACK_ROW_LENGTH),ge=t.getParameter(i.UNPACK_SKIP_PIXELS),Ue=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,T.width);for(let Je=0,z=Pe.length;Je<z;Je++){let xe=Pe[Je],he=Math.floor(xe.start/4),Ne=Math.ceil(xe.count/4),Le=he%T.width,Ge=Math.floor(he/T.width),q=Ne,W=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Le),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ge),t.texSubImage2D(i.TEXTURE_2D,0,Le,Ge,q,W,$,ne,T.data)}L.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,ue),t.pixelStorei(i.UNPACK_SKIP_PIXELS,ge),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ue)}}function He(L,T,$){let ne=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(ne=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(ne=i.TEXTURE_3D);let K=Se(L,T),Pe=T.source;t.bindTexture(ne,L.__webglTexture,i.TEXTURE0+$);let Ve=n.get(Pe);if(Pe.version!==Ve.__version||K===!0){if(t.activeTexture(i.TEXTURE0+$),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let W=Zt.getPrimaries(Zt.workingColorSpace),Q=T.colorSpace===Xs?null:Zt.getPrimaries(T.colorSpace),re=T.colorSpace===Xs||W===Q?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,re)}t.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment);let ge=v(T.image,!1,s.maxTextureSize);ge=Qe(T,ge);let Ue=r.convert(T.format,T.colorSpace),Je=r.convert(T.type),z=b(T.internalFormat,Ue,Je,T.normalized,T.colorSpace,T.isVideoTexture);Te(ne,T);let xe,he=T.mipmaps,Ne=T.isVideoTexture!==!0,Le=Ve.__version===void 0||K===!0,Ge=Pe.dataReady,q=E(T,ge);if(T.isDepthTexture)z=m(T.format===Ts,T.type),Le&&(Ne?t.texStorage2D(i.TEXTURE_2D,1,z,ge.width,ge.height):t.texImage2D(i.TEXTURE_2D,0,z,ge.width,ge.height,0,Ue,Je,null));else if(T.isDataTexture)if(he.length>0){Ne&&Le&&t.texStorage2D(i.TEXTURE_2D,q,z,he[0].width,he[0].height);for(let W=0,Q=he.length;W<Q;W++)xe=he[W],Ne?Ge&&t.texSubImage2D(i.TEXTURE_2D,W,0,0,xe.width,xe.height,Ue,Je,xe.data):t.texImage2D(i.TEXTURE_2D,W,z,xe.width,xe.height,0,Ue,Je,xe.data);T.generateMipmaps=!1}else Ne?(Le&&t.texStorage2D(i.TEXTURE_2D,q,z,ge.width,ge.height),Ge&&Bt(T,ge,Ue,Je)):t.texImage2D(i.TEXTURE_2D,0,z,ge.width,ge.height,0,Ue,Je,ge.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){Ne&&Le&&t.texStorage3D(i.TEXTURE_2D_ARRAY,q,z,he[0].width,he[0].height,ge.depth);for(let W=0,Q=he.length;W<Q;W++)if(xe=he[W],T.format!==_i)if(Ue!==null)if(Ne){if(Ge)if(T.layerUpdates.size>0){let re=Cd(xe.width,xe.height,T.format,T.type);for(let ce of T.layerUpdates){let F=xe.data.subarray(ce*re/xe.data.BYTES_PER_ELEMENT,(ce+1)*re/xe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,W,0,0,ce,xe.width,xe.height,1,Ue,F)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,W,0,0,0,xe.width,xe.height,ge.depth,Ue,xe.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,W,z,xe.width,xe.height,ge.depth,0,xe.data,0,0);else It("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ne?Ge&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,W,0,0,0,xe.width,xe.height,ge.depth,Ue,Je,xe.data):t.texImage3D(i.TEXTURE_2D_ARRAY,W,z,xe.width,xe.height,ge.depth,0,Ue,Je,xe.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{Ne&&Le&&t.texStorage2D(i.TEXTURE_2D,q,z,he[0].width,he[0].height);for(let W=0,Q=he.length;W<Q;W++)xe=he[W],T.format!==_i?Ue!==null?Ne?Ge&&t.compressedTexSubImage2D(i.TEXTURE_2D,W,0,0,xe.width,xe.height,Ue,xe.data):t.compressedTexImage2D(i.TEXTURE_2D,W,z,xe.width,xe.height,0,xe.data):It("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ne?Ge&&t.texSubImage2D(i.TEXTURE_2D,W,0,0,xe.width,xe.height,Ue,Je,xe.data):t.texImage2D(i.TEXTURE_2D,W,z,xe.width,xe.height,0,Ue,Je,xe.data)}else if(T.isDataArrayTexture)if(Ne){if(Le&&t.texStorage3D(i.TEXTURE_2D_ARRAY,q,z,ge.width,ge.height,ge.depth),Ge)if(T.layerUpdates.size>0){let W=Cd(ge.width,ge.height,T.format,T.type);for(let Q of T.layerUpdates){let re=ge.data.subarray(Q*W/ge.data.BYTES_PER_ELEMENT,(Q+1)*W/ge.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Q,ge.width,ge.height,1,Ue,Je,re)}T.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ge.width,ge.height,ge.depth,Ue,Je,ge.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,z,ge.width,ge.height,ge.depth,0,Ue,Je,ge.data);else if(T.isData3DTexture)Ne?(Le&&t.texStorage3D(i.TEXTURE_3D,q,z,ge.width,ge.height,ge.depth),Ge&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ge.width,ge.height,ge.depth,Ue,Je,ge.data)):t.texImage3D(i.TEXTURE_3D,0,z,ge.width,ge.height,ge.depth,0,Ue,Je,ge.data);else if(T.isFramebufferTexture){if(Le)if(Ne)t.texStorage2D(i.TEXTURE_2D,q,z,ge.width,ge.height);else{let W=ge.width,Q=ge.height;for(let re=0;re<q;re++)t.texImage2D(i.TEXTURE_2D,re,z,W,Q,0,Ue,Je,null),W>>=1,Q>>=1}}else if(T.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let W=i.canvas;if(W.getAttribute("content")!=="drawable"&&W.setAttribute("content","drawable"),ge.hasAttribute("drawable")||ge.setAttribute("drawable",""),ge.parentNode!==W){W.appendChild(ge),p.add(T),W.onpaint=F=>{let Y=F.changedElements;for(let le of p)Y.includes(le.image)&&(le.needsUpdate=!0)},W.requestPaint();return}let Q;try{Q=W.getElementImageDefaultSize(ge)}catch(F){if(F.name!=="InvalidStateError")throw F;W.requestPaint();return}let re=Math.ceil(Q.width),ce=Math.ceil(Q.height);if(re===0||ce===0)return;(Le||L.__width!==re||L.__height!==ce)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,re,ce,0,i.RGBA,i.UNSIGNED_BYTE,null),L.__width=re,L.__height=ce),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,ge,{width:re,height:ce}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(he.length>0){if(Ne&&Le){let W=De(he[0]);t.texStorage2D(i.TEXTURE_2D,q,z,W.width,W.height)}for(let W=0,Q=he.length;W<Q;W++)xe=he[W],Ne?Ge&&t.texSubImage2D(i.TEXTURE_2D,W,0,0,Ue,Je,xe):t.texImage2D(i.TEXTURE_2D,W,z,Ue,Je,xe);T.generateMipmaps=!1}else if(Ne){if(Le){let W=De(ge);t.texStorage2D(i.TEXTURE_2D,q,z,W.width,W.height)}Ge&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ue,Je,ge)}else t.texImage2D(i.TEXTURE_2D,0,z,Ue,Je,ge);w(T)&&T.mipmapsAutoUpdate===!0&&S(ne),Ve.__version=Pe.version,T.onUpdate&&T.onUpdate(T)}L.__version=T.version}function zt(L,T,$){if(T.image.length!==6)return;let ne=Se(L,T),K=T.source;t.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+$);let Pe=n.get(K);if(K.version!==Pe.__version||ne===!0){t.activeTexture(i.TEXTURE0+$);let Ve=Zt.getPrimaries(Zt.workingColorSpace),ue=T.colorSpace===Xs?null:Zt.getPrimaries(T.colorSpace),ge=T.colorSpace===Xs||Ve===ue?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ge);let Ue=T.isCompressedTexture||T.image[0].isCompressedTexture,Je=T.image[0]&&T.image[0].isDataTexture,z=[];for(let ce=0;ce<6;ce++)!Ue&&!Je?z[ce]=v(T.image[ce],!0,s.maxCubemapSize):z[ce]=Je?T.image[ce].image:T.image[ce],z[ce]=Qe(T,z[ce]);let xe=z[0],he=r.convert(T.format,T.colorSpace),Ne=r.convert(T.type),Le=b(T.internalFormat,he,Ne,T.normalized,T.colorSpace),Ge=T.isVideoTexture!==!0,q=Pe.__version===void 0||ne===!0,W=K.dataReady,Q=E(T,xe);Te(i.TEXTURE_CUBE_MAP,T);let re;if(T.isDepthTexture){if(Le=m(T.format===Ts,T.type),q)if(Ge)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Le,xe.width,xe.height);else for(let ce=0;ce<6;ce++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,Le,xe.width,xe.height,0,he,Ne,null)}else if(Ue){Ge&&q&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Q,Le,xe.width,xe.height);for(let ce=0;ce<6;ce++){re=z[ce].mipmaps;for(let F=0;F<re.length;F++){let Y=re[F];T.format!==_i?he!==null?Ge?W&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,F,0,0,Y.width,Y.height,he,Y.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,F,Le,Y.width,Y.height,0,Y.data):It("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ge?W&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,F,0,0,Y.width,Y.height,he,Ne,Y.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,F,Le,Y.width,Y.height,0,he,Ne,Y.data)}}}else{if(re=T.mipmaps,Ge&&q){re.length>0&&Q++;let ce=De(z[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Q,Le,ce.width,ce.height)}for(let ce=0;ce<6;ce++)if(Je){Ge?W&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,0,0,z[ce].width,z[ce].height,he,Ne,z[ce].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,Le,z[ce].width,z[ce].height,0,he,Ne,z[ce].data);for(let F=0;F<re.length;F++){let le=re[F].image[ce].image;Ge?W&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,F+1,0,0,le.width,le.height,he,Ne,le.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,F+1,Le,le.width,le.height,0,he,Ne,le.data)}}else{Ge?W&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,0,0,he,Ne,z[ce]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,Le,he,Ne,z[ce]);for(let F=0;F<re.length;F++){let Y=re[F];Ge?W&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,F+1,0,0,he,Ne,Y.image[ce]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,F+1,Le,he,Ne,Y.image[ce])}}}w(T)&&T.mipmapsAutoUpdate===!0&&S(i.TEXTURE_CUBE_MAP),Pe.__version=K.version,T.onUpdate&&T.onUpdate(T)}L.__version=T.version}function Be(L,T,$,ne,K,Pe){let Ve=r.convert($.format,$.colorSpace),ue=r.convert($.type),ge=b($.internalFormat,Ve,ue,$.normalized,$.colorSpace),Ue=n.get(T),Je=n.get($);if(Je.__renderTarget=T,!Ue.__hasExternalTextures){let z=Math.max(1,T.width>>Pe),xe=Math.max(1,T.height>>Pe);K===i.TEXTURE_3D||K===i.TEXTURE_2D_ARRAY?t.texImage3D(K,Pe,ge,z,xe,T.depth,0,Ve,ue,null):t.texImage2D(K,Pe,ge,z,xe,0,Ve,ue,null)}t.bindFramebuffer(i.FRAMEBUFFER,L),Ce(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ne,K,Je.__webglTexture,0,Mt(T)):(K===i.TEXTURE_2D||K>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&K<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ne,K,Je.__webglTexture,Pe),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ke(L,T,$){if(i.bindRenderbuffer(i.RENDERBUFFER,L),T.depthBuffer){let ne=T.depthTexture,K=ne&&ne.isDepthTexture?ne.type:null,Pe=m(T.stencilBuffer,K),Ve=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Ce(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Mt(T),Pe,T.width,T.height):$?i.renderbufferStorageMultisample(i.RENDERBUFFER,Mt(T),Pe,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,Pe,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ve,i.RENDERBUFFER,L)}else{let ne=T.textures;for(let K=0;K<ne.length;K++){let Pe=ne[K],Ve=r.convert(Pe.format,Pe.colorSpace),ue=r.convert(Pe.type),ge=b(Pe.internalFormat,Ve,ue,Pe.normalized,Pe.colorSpace);Ce(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Mt(T),ge,T.width,T.height):$?i.renderbufferStorageMultisample(i.RENDERBUFFER,Mt(T),ge,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,ge,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function nt(L,T,$){let ne=T.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,L),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let K=n.get(T.depthTexture);K.__renderTarget=T;let Pe=ne?T.depthTexture.image[0]:T.depthTexture.image;(!K.__webglTexture||Pe.width!==T.width||Pe.height!==T.height)&&(Pe.width=T.width,Pe.height=T.height,T.depthTexture.needsUpdate=!0),ne?ie(T.depthTexture,0):Ee(T.depthTexture,0);let Ve=K.__webglTexture,ue=Mt(T),ge=ne?i.TEXTURE_CUBE_MAP_POSITIVE_X+$:i.TEXTURE_2D,Ue=T.depthTexture.format===Ts?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(T.depthTexture.format===vs)Ce(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ue,ge,Ve,0,ue):i.framebufferTexture2D(i.FRAMEBUFFER,Ue,ge,Ve,0);else if(T.depthTexture.format===Ts)Ce(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ue,ge,Ve,0,ue):i.framebufferTexture2D(i.FRAMEBUFFER,Ue,ge,Ve,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ze(L){let T=n.get(L),$=L.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==L.depthTexture){let ne=L.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),ne){let K=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,ne.removeEventListener("dispose",K)};ne.addEventListener("dispose",K),T.__depthDisposeCallback=K}T.__boundDepthTexture=ne}if(L.depthTexture&&!T.__autoAllocateDepthBuffer)if($)for(let ne=0;ne<6;ne++)nt(T.__webglFramebuffer[ne],L,ne);else L.texture.mipmaps.length>0?nt(T.__webglFramebuffer[0],L,0):nt(T.__webglFramebuffer,L,0);else if($){T.__webglDepthbuffer=[];for(let ne=0;ne<6;ne++)if(t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[ne]),T.__webglDepthbuffer[ne]===void 0)T.__webglDepthbuffer[ne]=i.createRenderbuffer(),ke(T.__webglDepthbuffer[ne],L,!1);else{let K=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Pe=T.__webglDepthbuffer[ne];i.bindRenderbuffer(i.RENDERBUFFER,Pe),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,Pe)}}else if(L.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),ke(T.__webglDepthbuffer,L,!1);else{let K=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Pe=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Pe),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,Pe)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function _t(L,T,$){let ne=n.get(L);T!==void 0&&Be(ne.__webglFramebuffer,L,L.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),$!==void 0&&Ze(L)}function ut(L){let T=L.texture,$=n.get(L),ne=n.get(T);L.addEventListener("dispose",N),A(L);let K=L.textures,Pe=L.isWebGLCubeRenderTarget===!0,Ve=K.length>1;if(Ve||(ne.__webglTexture===void 0&&(ne.__webglTexture=i.createTexture()),ne.__version=T.version,o.memory.textures++),Pe){$.__webglFramebuffer=[];for(let ue=0;ue<6;ue++)if(T.mipmaps.length>0){$.__webglFramebuffer[ue]=[];for(let ge=0;ge<T.mipmaps.length;ge++)$.__webglFramebuffer[ue][ge]=i.createFramebuffer()}else $.__webglFramebuffer[ue]=i.createFramebuffer()}else{if(T.mipmaps.length>0){$.__webglFramebuffer=[];for(let ue=0;ue<T.mipmaps.length;ue++)$.__webglFramebuffer[ue]=i.createFramebuffer()}else $.__webglFramebuffer=i.createFramebuffer();if(Ve)for(let ue=0,ge=K.length;ue<ge;ue++){let Ue=n.get(K[ue]);Ue.__webglTexture===void 0&&(Ue.__webglTexture=i.createTexture(),o.memory.textures++)}if(L.samples>0&&Ce(L)===!1){$.__webglMultisampledFramebuffer=i.createFramebuffer(),$.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let ue=0;ue<K.length;ue++){let ge=K[ue];$.__webglColorRenderbuffer[ue]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,$.__webglColorRenderbuffer[ue]);let Ue=r.convert(ge.format,ge.colorSpace),Je=r.convert(ge.type),z=b(ge.internalFormat,Ue,Je,ge.normalized,ge.colorSpace,L.isXRRenderTarget===!0),xe=Mt(L);i.renderbufferStorageMultisample(i.RENDERBUFFER,xe,z,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ue,i.RENDERBUFFER,$.__webglColorRenderbuffer[ue])}i.bindRenderbuffer(i.RENDERBUFFER,null),L.depthBuffer&&($.__webglDepthRenderbuffer=i.createRenderbuffer(),ke($.__webglDepthRenderbuffer,L,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Pe){t.bindTexture(i.TEXTURE_CUBE_MAP,ne.__webglTexture),Te(i.TEXTURE_CUBE_MAP,T);for(let ue=0;ue<6;ue++)if(T.mipmaps.length>0)for(let ge=0;ge<T.mipmaps.length;ge++)Be($.__webglFramebuffer[ue][ge],L,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,ge);else Be($.__webglFramebuffer[ue],L,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0);w(T)?S(i.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}else if(Ve){for(let ue=0,ge=K.length;ue<ge;ue++){let Ue=K[ue],Je=n.get(Ue),z=i.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(z=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(z,Je.__webglTexture),Te(z,Ue),Be($.__webglFramebuffer,L,Ue,i.COLOR_ATTACHMENT0+ue,z,0),w(Ue)&&S(z)}t.unbindTexture()}else{let ue=i.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(ue=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ue,ne.__webglTexture),Te(ue,T),T.mipmaps.length>0)for(let ge=0;ge<T.mipmaps.length;ge++)Be($.__webglFramebuffer[ge],L,T,i.COLOR_ATTACHMENT0,ue,ge);else Be($.__webglFramebuffer,L,T,i.COLOR_ATTACHMENT0,ue,0);w(T)?S(ue):T.mipmaps.length>0&&i.texParameteri(ue,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}L.depthBuffer&&Ze(L)}function G(L){let T=L.textures;for(let $=0,ne=T.length;$<ne;$++){let K=T[$];if(w(K)&&K.mipmapsAutoUpdate===!0){let Pe=M(L),Ve=n.get(K).__webglTexture;t.bindTexture(Pe,Ve),S(Pe),t.unbindTexture()}}}let Lt=[];function ht(L){if(L.samples>0){if(Ce(L)===!1){let T=L.textures,$=L.width,ne=L.height,K=i.COLOR_BUFFER_BIT,Pe=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ve=n.get(L),ue=T.length>1;if(ue)for(let Ue=0;Ue<T.length;Ue++)t.bindFramebuffer(i.FRAMEBUFFER,Ve.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ue,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ve.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ue,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ve.__webglMultisampledFramebuffer),L.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ve.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ve.__webglFramebuffer);for(let Ue=0;Ue<T.length;Ue++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(K|=i.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(K|=i.STENCIL_BUFFER_BIT)),ue){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ve.__webglColorRenderbuffer[Ue]);let Je=n.get(T[Ue]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Je,0)}i.blitFramebuffer(0,0,$,ne,0,0,$,ne,K,i.NEAREST),l===!0&&(Lt.length=0,Lt.push(i.COLOR_ATTACHMENT0+Ue),L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&Lt.push(Pe),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Lt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ue)for(let Ue=0;Ue<T.length;Ue++){t.bindFramebuffer(i.FRAMEBUFFER,Ve.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ue,i.RENDERBUFFER,Ve.__webglColorRenderbuffer[Ue]);let Je=n.get(T[Ue]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ve.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ue,i.TEXTURE_2D,Je,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ve.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&l){let T=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function Mt(L){return Math.min(s.maxSamples,L.samples)}function Ce(L){let T=n.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function kt(L){let T=o.render.frame;f.get(L)!==T&&(f.set(L,T),L.update())}function Qe(L,T){let $=L.colorSpace,ne=L.format,K=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||$!==Br&&$!==Xs&&(Zt.getTransfer($)===fn?(ne!==_i||K!==Ui)&&It("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ct("WebGLTextures: Unsupported texture color space:",$)),T}function De(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=we,this.resetTextureUnits=H,this.getTextureUnits=de,this.setTextureUnits=pe,this.setTexture2D=Ee,this.setTexture2DArray=Ie,this.setTexture3D=Oe,this.setTextureCube=ie,this.rebindTextures=_t,this.setupRenderTarget=ut,this.updateRenderTargetMipmap=G,this.updateMultisampleRenderTarget=ht,this.setupDepthRenderbuffer=Ze,this.setupFrameBufferTexture=Be,this.useMultisampledRTT=Ce,this.dispose=U}function F1(i,e){function t(n,s=Xs){let r,o=Zt.getTransfer(s);if(n===Ui)return i.UNSIGNED_BYTE;if(n===Wc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Xc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===pd)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===md)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===dd)return i.BYTE;if(n===fd)return i.SHORT;if(n===$o)return i.UNSIGNED_SHORT;if(n===Gc)return i.INT;if(n===ss)return i.UNSIGNED_INT;if(n===Fi)return i.FLOAT;if(n===rs)return i.HALF_FLOAT;if(n===gd)return i.ALPHA;if(n===xd)return i.RGB;if(n===_i)return i.RGBA;if(n===vs)return i.DEPTH_COMPONENT;if(n===Ts)return i.DEPTH_STENCIL;if(n===qc)return i.RED;if(n===Yc)return i.RED_INTEGER;if(n===pr)return i.RG;if(n===$c)return i.RG_INTEGER;if(n===Zc)return i.RGBA_INTEGER;if(n===Ga||n===Wa||n===Xa||n===qa)if(o===fn)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ga)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Wa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Xa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===qa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ga)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Wa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Xa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===qa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Jc||n===Kc||n===Qc||n===jc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Jc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Kc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Qc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===jc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===eu||n===tu||n===nu||n===iu||n===su||n===Ya||n===ru)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===eu||n===tu)return o===fn?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===nu)return o===fn?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===iu)return r.COMPRESSED_R11_EAC;if(n===su)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Ya)return r.COMPRESSED_RG11_EAC;if(n===ru)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===ou||n===au||n===lu||n===cu||n===uu||n===hu||n===du||n===fu||n===pu||n===mu||n===gu||n===xu||n===_u||n===vu)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ou)return o===fn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===au)return o===fn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===lu)return o===fn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===cu)return o===fn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===uu)return o===fn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===hu)return o===fn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===du)return o===fn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===fu)return o===fn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===pu)return o===fn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===mu)return o===fn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===gu)return o===fn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===xu)return o===fn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===_u)return o===fn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===vu)return o===fn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===yu||n===Mu||n===Su)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===yu)return o===fn?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Mu)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Su)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===bu||n===wu||n===$a||n===Eu)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===bu)return r.COMPRESSED_RED_RGTC1_EXT;if(n===wu)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===$a)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Eu)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Xr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var O1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,B1=`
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

}`,Wd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new La(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Bn({vertexShader:O1,fragmentShader:B1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new rt(new On(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Xd=class extends ys{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,f=null,p=null,d=null,g=null,_=null,y=typeof XRWebGLBinding<"u",h=new Wd,u={},v=t.getContextAttributes(),w=null,S=null,M=[],b=[],m=new Kt,E=null,A=null,P=new ri;P.viewport=new yn;let O=new ri;O.viewport=new yn;let N=[P,O],I=new Oc,D=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let Ee=M[j];return Ee===void 0&&(Ee=new Vo,M[j]=Ee),Ee.getTargetRaySpace()},this.getControllerGrip=function(j){let Ee=M[j];return Ee===void 0&&(Ee=new Vo,M[j]=Ee),Ee.getGripSpace()},this.getHand=function(j){let Ee=M[j];return Ee===void 0&&(Ee=new Vo,M[j]=Ee),Ee.getHandSpace()};function X(j){let Ee=b.indexOf(j.inputSource);if(Ee===-1)return;let Ie=M[Ee];Ie!==void 0&&(Ie.update(j.inputSource,j.frame,c||o),Ie.dispatchEvent({type:j.type,data:j.inputSource}))}function B(){s.removeEventListener("select",X),s.removeEventListener("selectstart",X),s.removeEventListener("selectend",X),s.removeEventListener("squeeze",X),s.removeEventListener("squeezestart",X),s.removeEventListener("squeezeend",X),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",J);for(let j=0;j<M.length;j++){let Ee=b[j];Ee!==null&&(b[j]=null,M[j].disconnect(Ee))}D=null,U=null,h.reset();for(let j in u)delete u[j];if(e.setRenderTarget(w),g=null,d=null,p=null,s=null,S=null,we.stop(),n.isPresenting=!1,e.setPixelRatio(E),e.setSize(m.width,m.height,!1),A!==null){let j=A.camera;j.fov=A.fov,j.zoom=A.zoom,j.updateProjectionMatrix(),A=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,n.isPresenting===!0&&It("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){a=j,n.isPresenting===!0&&It("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(j){c=j},this.getBaseLayer=function(){return d!==null?d:g},this.getBinding=function(){return p===null&&y&&(p=new XRWebGLBinding(s,t)),p},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(j){if(s=j,s!==null){if(w=e.getRenderTarget(),s.addEventListener("select",X),s.addEventListener("selectstart",X),s.addEventListener("selectend",X),s.addEventListener("squeeze",X),s.addEventListener("squeezestart",X),s.addEventListener("squeezeend",X),s.addEventListener("end",B),s.addEventListener("inputsourceschange",J),v.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(m),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ie=null,Oe=null,ie=null;v.depth&&(ie=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ie=v.stencil?Ts:vs,Oe=v.stencil?Xr:ss);let x={colorFormat:t.RGBA8,depthFormat:ie,scaleFactor:r};p=this.getBinding(),d=p.createProjectionLayer(x),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),S=new xi(d.textureWidth,d.textureHeight,{format:_i,type:Ui,depthTexture:new Gs(d.textureWidth,d.textureHeight,Oe,void 0,void 0,void 0,void 0,void 0,void 0,Ie),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Ie={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};g=new XRWebGLLayer(s,t,Ie),s.updateRenderState({baseLayer:g}),e.setPixelRatio(1),e.setSize(g.framebufferWidth,g.framebufferHeight,!1),S=new xi(g.framebufferWidth,g.framebufferHeight,{format:_i,type:Ui,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1,storeMultisampledDepthBuffer:g.ignoreDepthValues===!1,storeMultisampledStencilBuffer:g.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),we.setContext(s),we.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()};function J(j){for(let Ee=0;Ee<j.removed.length;Ee++){let Ie=j.removed[Ee],Oe=b.indexOf(Ie);Oe>=0&&(b[Oe]=null,M[Oe].disconnect(Ie))}for(let Ee=0;Ee<j.added.length;Ee++){let Ie=j.added[Ee],Oe=b.indexOf(Ie);if(Oe===-1){for(let x=0;x<M.length;x++)if(x>=b.length){b.push(Ie),Oe=x;break}else if(b[x]===null){b[x]=Ie,Oe=x;break}if(Oe===-1)break}let ie=M[Oe];ie&&ie.connect(Ie)}}function V(j,Ee){Ee===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(Ee.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(s===null)return;let Ee=j.near,Ie=j.far;h.texture!==null&&(h.depthNear>0&&(Ee=h.depthNear),h.depthFar>0&&(Ie=h.depthFar)),I.near=O.near=P.near=Ee,I.far=O.far=P.far=Ie,(D!==I.near||U!==I.far)&&(s.updateRenderState({depthNear:I.near,depthFar:I.far}),D=I.near,U=I.far),I.layers.mask=j.layers.mask|6,P.layers.mask=I.layers.mask&-5,O.layers.mask=I.layers.mask&-3;let Oe=j.parent,ie=I.cameras;V(I,Oe);for(let x=0;x<ie.length;x++)V(ie[x],Oe);I.projectionMatrix.copy(P.projectionMatrix),I.projectionMatrixInverse.copy(P.projectionMatrixInverse),A===null&&j.isPerspectiveCamera&&(A={camera:j,fov:j.fov,zoom:j.zoom}),H(j,I,Oe)};function H(j,Ee,Ie){Ie===null?j.matrix.copy(Ee.matrixWorld):(j.matrix.copy(Ie.matrixWorld),j.matrix.invert(),j.matrix.multiply(Ee.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(Ee.projectionMatrix),j.projectionMatrixInverse.copy(Ee.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=gc*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(d===null&&g===null))return l},this.setFoveation=function(j){l=j,d!==null&&(d.fixedFoveation=j),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=j)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(I)},this.getCameraTexture=function(j){return u[j]};let de=null;function pe(j,Ee){if(f=Ee.getViewerPose(c||o),_=Ee,f!==null){let Ie=f.views;g!==null&&(e.setRenderTargetFramebuffer(S,g.framebuffer),e.setRenderTarget(S));let Oe=!1;Ie.length!==I.cameras.length&&(I.cameras.length=0,Oe=!0);for(let fe=0;fe<Ie.length;fe++){let Te=Ie[fe],Se=null;if(g!==null)Se=g.getViewport(Te);else{let Bt=p.getViewSubImage(d,Te);Se=Bt.viewport,fe===0&&(e.setRenderTargetTextures(S,Bt.colorTexture,Bt.depthStencilTexture),e.setRenderTarget(S))}let Xe=N[fe];Xe===void 0&&(Xe=new ri,Xe.layers.enable(fe),Xe.viewport=new yn,N[fe]=Xe),Xe.matrix.fromArray(Te.transform.matrix),Xe.matrix.decompose(Xe.position,Xe.quaternion,Xe.scale),Xe.projectionMatrix.fromArray(Te.projectionMatrix),Xe.projectionMatrixInverse.copy(Xe.projectionMatrix).invert(),Xe.viewport.set(Se.x,Se.y,Se.width,Se.height),fe===0&&(I.matrix.copy(Xe.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),Oe===!0&&I.cameras.push(Xe)}let ie=s.enabledFeatures;if(ie&&ie.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){p=n.getBinding();let fe=p.getDepthInformation(Ie[0]);fe&&fe.isValid&&fe.texture&&h.init(fe,s.renderState)}if(ie&&ie.includes("camera-access")&&y){e.state.unbindTexture(),p=n.getBinding();for(let fe=0;fe<Ie.length;fe++){let Te=Ie[fe].camera;if(Te){let Se=u[Te];Se||(Se=new La,u[Te]=Se);let Xe=p.getCameraImage(Te);Se.sourceTexture=Xe}}}}for(let Ie=0;Ie<M.length;Ie++){let Oe=b[Ie],ie=M[Ie];Oe!==null&&ie!==void 0&&ie.update(Oe,Ee,c||o)}de&&de(j,Ee),Ee.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Ee}),_=null}let we=new N0;we.setAnimationLoop(pe),this.setAnimationLoop=function(j){de=j},this.dispose=function(){}}},z1=new en,W0=new Ut;W0.set(-1,0,0,0,1,0,0,0,1);function k1(i,e){function t(h,u){h.matrixAutoUpdate===!0&&h.updateMatrix(),u.value.copy(h.matrix)}function n(h,u){u.color.getRGB(h.fogColor.value,Td(i)),u.isFog?(h.fogNear.value=u.near,h.fogFar.value=u.far):u.isFogExp2&&(h.fogDensity.value=u.density)}function s(h,u,v,w,S){u.isNodeMaterial?u.uniformsNeedUpdate=!1:u.isMeshBasicMaterial?r(h,u):u.isMeshLambertMaterial?(r(h,u),u.envMap&&(h.envMapIntensity.value=u.envMapIntensity)):u.isMeshToonMaterial?(r(h,u),p(h,u)):u.isMeshPhongMaterial?(r(h,u),f(h,u),u.envMap&&(h.envMapIntensity.value=u.envMapIntensity)):u.isMeshStandardMaterial?(r(h,u),d(h,u),u.isMeshPhysicalMaterial&&g(h,u,S)):u.isMeshMatcapMaterial?(r(h,u),_(h,u)):u.isMeshDepthMaterial?r(h,u):u.isMeshDistanceMaterial?(r(h,u),y(h,u)):u.isMeshNormalMaterial?r(h,u):u.isLineBasicMaterial?(o(h,u),u.isLineDashedMaterial&&a(h,u)):u.isPointsMaterial?l(h,u,v,w):u.isSpriteMaterial?c(h,u):u.isShadowMaterial?(h.color.value.copy(u.color),h.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function r(h,u){h.opacity.value=u.opacity,u.color&&h.diffuse.value.copy(u.color),u.emissive&&h.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(h.map.value=u.map,t(u.map,h.mapTransform)),u.alphaMap&&(h.alphaMap.value=u.alphaMap,t(u.alphaMap,h.alphaMapTransform)),u.bumpMap&&(h.bumpMap.value=u.bumpMap,t(u.bumpMap,h.bumpMapTransform),h.bumpScale.value=u.bumpScale,u.side===oi&&(h.bumpScale.value*=-1)),u.normalMap&&(h.normalMap.value=u.normalMap,t(u.normalMap,h.normalMapTransform),h.normalScale.value.copy(u.normalScale),u.side===oi&&h.normalScale.value.negate()),u.displacementMap&&(h.displacementMap.value=u.displacementMap,t(u.displacementMap,h.displacementMapTransform),h.displacementScale.value=u.displacementScale,h.displacementBias.value=u.displacementBias),u.emissiveMap&&(h.emissiveMap.value=u.emissiveMap,t(u.emissiveMap,h.emissiveMapTransform)),u.specularMap&&(h.specularMap.value=u.specularMap,t(u.specularMap,h.specularMapTransform)),u.alphaTest>0&&(h.alphaTest.value=u.alphaTest);let v=e.get(u),w=v.envMap,S=v.envMapRotation;w&&(h.envMap.value=w,h.envMapRotation.value.setFromMatrix4(z1.makeRotationFromEuler(S)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&h.envMapRotation.value.premultiply(W0),h.reflectivity.value=u.reflectivity,h.ior.value=u.ior,h.refractionRatio.value=u.refractionRatio),u.lightMap&&(h.lightMap.value=u.lightMap,h.lightMapIntensity.value=u.lightMapIntensity,t(u.lightMap,h.lightMapTransform)),u.aoMap&&(h.aoMap.value=u.aoMap,h.aoMapIntensity.value=u.aoMapIntensity,t(u.aoMap,h.aoMapTransform))}function o(h,u){h.diffuse.value.copy(u.color),h.opacity.value=u.opacity,u.map&&(h.map.value=u.map,t(u.map,h.mapTransform))}function a(h,u){h.dashSize.value=u.dashSize,h.totalSize.value=u.dashSize+u.gapSize,h.scale.value=u.scale}function l(h,u,v,w){h.diffuse.value.copy(u.color),h.opacity.value=u.opacity,h.size.value=u.size*v,h.scale.value=w*.5,u.map&&(h.map.value=u.map,t(u.map,h.uvTransform)),u.alphaMap&&(h.alphaMap.value=u.alphaMap,t(u.alphaMap,h.alphaMapTransform)),u.alphaTest>0&&(h.alphaTest.value=u.alphaTest)}function c(h,u){h.diffuse.value.copy(u.color),h.opacity.value=u.opacity,h.rotation.value=u.rotation,u.map&&(h.map.value=u.map,t(u.map,h.mapTransform)),u.alphaMap&&(h.alphaMap.value=u.alphaMap,t(u.alphaMap,h.alphaMapTransform)),u.alphaTest>0&&(h.alphaTest.value=u.alphaTest)}function f(h,u){h.specular.value.copy(u.specular),h.shininess.value=Math.max(u.shininess,1e-4)}function p(h,u){u.gradientMap&&(h.gradientMap.value=u.gradientMap)}function d(h,u){h.metalness.value=u.metalness,u.metalnessMap&&(h.metalnessMap.value=u.metalnessMap,t(u.metalnessMap,h.metalnessMapTransform)),h.roughness.value=u.roughness,u.roughnessMap&&(h.roughnessMap.value=u.roughnessMap,t(u.roughnessMap,h.roughnessMapTransform)),u.envMap&&(h.envMapIntensity.value=u.envMapIntensity)}function g(h,u,v){h.ior.value=u.ior,u.diffuseRoughness>0&&(h.diffuseRoughness.value=u.diffuseRoughness,u.diffuseRoughnessMap&&(h.diffuseRoughnessMap.value=u.diffuseRoughnessMap,t(u.diffuseRoughnessMap,h.diffuseRoughnessMapTransform))),u.sheen>0&&(h.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),h.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(h.sheenColorMap.value=u.sheenColorMap,t(u.sheenColorMap,h.sheenColorMapTransform)),u.sheenRoughnessMap&&(h.sheenRoughnessMap.value=u.sheenRoughnessMap,t(u.sheenRoughnessMap,h.sheenRoughnessMapTransform))),u.clearcoat>0&&(h.clearcoat.value=u.clearcoat,h.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(h.clearcoatMap.value=u.clearcoatMap,t(u.clearcoatMap,h.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(h.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,t(u.clearcoatRoughnessMap,h.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(h.clearcoatNormalMap.value=u.clearcoatNormalMap,t(u.clearcoatNormalMap,h.clearcoatNormalMapTransform),h.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===oi&&h.clearcoatNormalScale.value.negate())),u.dispersion>0&&(h.dispersion.value=u.dispersion),u.retroreflectivity>0&&(h.retroreflectivity.value=u.retroreflectivity),u.iridescence>0&&(h.iridescence.value=u.iridescence,h.iridescenceIOR.value=u.iridescenceIOR,h.iridescenceThicknessMinimum.value=u.iridescenceThicknessMinimum,h.iridescenceThicknessMaximum.value=u.iridescenceThicknessMaximum,u.iridescenceMap&&(h.iridescenceMap.value=u.iridescenceMap,t(u.iridescenceMap,h.iridescenceMapTransform)),u.iridescenceThicknessMap&&(h.iridescenceThicknessMap.value=u.iridescenceThicknessMap,t(u.iridescenceThicknessMap,h.iridescenceThicknessMapTransform))),u.transmission>0&&(h.transmission.value=u.transmission,h.transmissionSamplerMap.value=v.texture,h.transmissionSamplerSize.value.set(v.width,v.height),u.transmissionMap&&(h.transmissionMap.value=u.transmissionMap,t(u.transmissionMap,h.transmissionMapTransform)),h.thickness.value=u.thickness,u.thicknessMap&&(h.thicknessMap.value=u.thicknessMap,t(u.thicknessMap,h.thicknessMapTransform)),h.attenuationDistance.value=u.attenuationDistance,h.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(h.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(h.anisotropyMap.value=u.anisotropyMap,t(u.anisotropyMap,h.anisotropyMapTransform))),h.specularIntensity.value=u.specularIntensity,h.specularColor.value.copy(u.specularColor),u.specularColorMap&&(h.specularColorMap.value=u.specularColorMap,t(u.specularColorMap,h.specularColorMapTransform)),u.specularIntensityMap&&(h.specularIntensityMap.value=u.specularIntensityMap,t(u.specularIntensityMap,h.specularIntensityMapTransform))}function _(h,u){u.matcap&&(h.matcap.value=u.matcap)}function y(h,u){let v=e.get(u).light;h.referencePosition.value.setFromMatrixPosition(v.matrixWorld),h.nearDistance.value=v.shadow.camera.near,h.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function H1(i,e,t,n){let s={},r={};function o(v,w){let S=w.program;n.uniformBlockBinding(v,S,s[v.id])}function a(v,w){let S=s[v.id];S===void 0&&(_(v),S=l(v),s[v.id]=S,v.addEventListener("dispose",h));let M=w.program;n.updateUBOMapping(v,M);let b=e.render.frame;r[v.id]!==b&&(c(v),r[v.id]=b)}function l(v){let w=i.createBuffer(),S=v.__size,M=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,w),i.bufferData(i.UNIFORM_BUFFER,S,M),i.bindBuffer(i.UNIFORM_BUFFER,null),w}function c(v){let w=s[v.id],S=v.uniforms,M=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let b=0,m=S.length;b<m;b++){let E=S[b];if(Array.isArray(E))for(let A=0,P=E.length;A<P;A++)f(E[A],b,A,M);else f(E,b,0,M)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(v,w,S,M){if(d(v,w,S,M)===!0){let b=v.__offset,m=v.value;if(Array.isArray(m)){let E=0;for(let A=0;A<m.length;A++){let P=m[A],O=y(P,!0);p(P,v.__data,E),E+=O.storage/Float32Array.BYTES_PER_ELEMENT}}else p(m,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,b,v.__data)}}function p(v,w,S){typeof v=="number"||typeof v=="boolean"?w[S]=v:v.isMatrix3?(w[S]=v.elements[0],w[S+1]=v.elements[1],w[S+2]=v.elements[2],w[S+3]=0,w[S+4]=v.elements[3],w[S+5]=v.elements[4],w[S+6]=v.elements[5],w[S+7]=0,w[S+8]=v.elements[6],w[S+9]=v.elements[7],w[S+10]=v.elements[8],w[S+11]=0):ArrayBuffer.isView(v)?w.set(v.subarray(0,w.length-S),S):v.toArray(w,S)}function d(v,w,S,M){let b=v.value,m=w+"_"+S;if(Array.isArray(b)){M[m]===void 0&&(M[m]=[]);let E=M[m],A=!1;for(let P=0;P<b.length;P++)g(b[P],E,P)===!0&&(A=!0);return A}return g(b,M,m)}function g(v,w,S){if(w[S]===void 0)return typeof v=="number"||typeof v=="boolean"?w[S]=v:ArrayBuffer.isView(v)?w[S]=v.slice():w[S]=v.clone(),!0;{let M=w[S];if(typeof v=="number"||typeof v=="boolean"){if(M!==v)return w[S]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(M.equals(v)===!1)return M.copy(v),!0}}return!1}function _(v){let w=v.uniforms,S=0,M=16;for(let m=0,E=w.length;m<E;m++){let A=Array.isArray(w[m])?w[m]:[w[m]];for(let P=0,O=A.length;P<O;P++){let N=A[P],I=Array.isArray(N.value)?N.value:[N.value],D=Array.isArray(w[m])||Array.isArray(N.value),U=S;for(let B=0,J=I.length;B<J;B++){let V=I[B],H=y(V,D),de=S%M,pe=de%H.boundary,we=de+pe;S+=pe,we!==0&&M-we<H.storage&&(S+=M-we),B===0&&(U=S),S+=H.storage}let X=N.type==="int"?Int32Array:N.type==="uint"?Uint32Array:Float32Array;N.__data=new X((S-U)/Float32Array.BYTES_PER_ELEMENT),N.__offset=U}}let b=S%M;return b>0&&(S+=M-b),v.__size=S,v.__cache={},this}function y(v,w){let S={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(S.boundary=4,S.storage=4):v.isVector2?(S.boundary=8,S.storage=8):v.isVector3||v.isColor?(S.boundary=16,S.storage=12):v.isVector4?(S.boundary=16,S.storage=16):v.isMatrix3?(S.boundary=16,S.storage=48):v.isMatrix4?(S.boundary=16,S.storage=64):v.isTexture?It("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(S.boundary=16,S.storage=v.byteLength):It("WebGLRenderer: Unsupported uniform value type.",v),w===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function h(v){let w=v.target;w.removeEventListener("dispose",h),i.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function u(){for(let v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:o,update:a,dispose:u}}var V1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),As=null;function G1(){return As===null&&(As=new is(V1,16,16,pr,rs),As.name="DFG_LUT",As.minFilter=Fn,As.magFilter=Fn,As.wrapS=xs,As.wrapT=xs,As.generateMipmaps=!1,As.needsUpdate=!0),As}var Lu=class{constructor(e={}){let{canvas:t=r0(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:d=!1,outputBufferType:g=Ui}=e;this.isWebGLRenderer=!0;let _;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=n.getContextAttributes().alpha}else _=o;let y=g,h=new Set([Zc,$c,Yc]),u=new Set([Ui,ss,$o,Xr,Wc,Xc]),v=new Uint32Array(4),w=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[],intensity:[]},M=null,b=null,m=[],E=[],A=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ws,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,O=!1,N=null,I=null,D=null,U=null;this._outputColorSpace=Li;let X=0,B=0,J=null,V=-1,H=null,de=new yn,pe=new yn,we=null,j=new rn(0),Ee=0,Ie=t.width,Oe=t.height,ie=1,x=null,ye=null,fe=new yn(0,0,Ie,Oe),Te=new yn(0,0,Ie,Oe),Se=!1,Xe=new Vr,Bt=new Sc,He=!1,zt=!1,Be=new en,ke=new se,nt=new yn,Ze={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},_t=!1;function ut(){return J===null?ie:1}let G=n;function Lt(C,k){return t.getContext(C,k)}let ht,Mt,Ce,kt,Qe,De,L,T,$,ne,K,Pe,Ve,ue,ge,Ue,Je,z,xe,he,Ne,Le,Ge;try{let C={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:f,failIfMajorPerformanceCaveat:p};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",Q,!1),t.addEventListener("webglcontextrestored",re,!1),t.addEventListener("webglcontextcreationerror",ce,!1),G===null){let k="webgl2";if(G=Lt(k,C),G===null)throw Lt(k)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}q()}catch(C){throw t.removeEventListener("webglcontextlost",Q,!1),t.removeEventListener("webglcontextrestored",re,!1),t.removeEventListener("webglcontextcreationerror",ce,!1),Ct("WebGLRenderer: "+C.message),C}function q(){ht=new ey(G),ht.init(),Ne=new F1(G,ht),Mt=new Gv(G,ht,e,Ne),Ce=new N1(G,ht),Mt.reversedDepthBuffer&&d&&Ce.buffers.depth.setReversed(!0),I=G.createFramebuffer(),D=G.createFramebuffer(),U=G.createFramebuffer(),kt=new iy(G),Qe=new y1,De=new U1(G,ht,Ce,Qe,Mt,Ne,kt),L=new jv(P),T=new nx(G),Le=new Hv(G,T),$=new ty(G,T,kt,Le),ne=new ry(G,$,T,Le,kt),z=new sy(G,Mt,De),ge=new Wv(Qe),K=new v1(P,L,ht,Mt,Le,ge),Pe=new k1(P,Qe),Ve=new S1,ue=new R1(ht),Je=new kv(P,L,Ce,ne,_,l),Ue=new D1(P,ne,Mt),Ge=new H1(G,kt,Mt,Ce),xe=new Vv(G,ht,kt),he=new ny(G,ht,kt),kt.programs=K.programs,P.capabilities=Mt,P.extensions=ht,P.properties=Qe,P.renderLists=Ve,P.shadowMap=Ue,P.state=Ce,P.info=kt}y!==Ui&&(A=new ay(y,t.width,t.height,a,s,r));let W=new Xd(P,G);this.xr=W,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){let C=ht.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=ht.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return ie},this.setPixelRatio=function(C){C===void 0||C===ie||(ie=C,this.setSize(Ie,Oe,!1))},this.getSize=function(C){return C.set(Ie,Oe)},this.setSize=function(C,k,ae=!0){if(W.isPresenting){It("WebGLRenderer: Can't change size while VR device is presenting.");return}Ie=C,Oe=k,t.width=Math.floor(C*ie),t.height=Math.floor(k*ie),ae===!0&&(t.style.width=C+"px",t.style.height=k+"px"),A!==null&&A.setSize(t.width,t.height),this.setViewport(0,0,C,k)},this.getDrawingBufferSize=function(C){return C.set(Ie*ie,Oe*ie).floor()},this.setDrawingBufferSize=function(C,k,ae){Ie=C,Oe=k,ie=ae,t.width=Math.floor(C*ae),t.height=Math.floor(k*ae),A!==null&&A.setSize(t.width,t.height),this.setViewport(0,0,C,k)},this.setEffects=function(C){if(y===Ui){Ct("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(C){for(let k=0;k<C.length;k++)if(C[k].isOutputPass===!0){It("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}A.setEffects(C||[])},this.getCurrentViewport=function(C){return C.copy(de)},this.getViewport=function(C){return C.copy(fe)},this.setViewport=function(C,k,ae,te){C.isVector4?fe.set(C.x,C.y,C.z,C.w):fe.set(C,k,ae,te),Ce.viewport(de.copy(fe).multiplyScalar(ut()).round())},this.getScissor=function(C){return C.copy(Te)},this.setScissor=function(C,k,ae,te){C.isVector4?Te.set(C.x,C.y,C.z,C.w):Te.set(C,k,ae,te),Ce.scissor(pe.copy(Te).multiplyScalar(ut()).round())},this.getScissorTest=function(){return Se},this.setScissorTest=function(C){Ce.setScissorTest(Se=C)},this.setOpaqueSort=function(C){x=C},this.setTransparentSort=function(C){ye=C},this.getClearColor=function(C){return C.copy(Je.getClearColor())},this.setClearColor=function(){Je.setClearColor(...arguments)},this.getClearAlpha=function(){return Je.getClearAlpha()},this.setClearAlpha=function(){Je.setClearAlpha(...arguments)},this.clear=function(C=!0,k=!0,ae=!0){let te=0;if(C){let oe=!1;if(J!==null){let qe=J.texture.format;oe=h.has(qe)}if(oe){let qe=J.texture.type,it=u.has(qe),$e=Je.getClearColor(),Re=Je.getClearAlpha(),We=$e.r,tt=$e.g,Nt=$e.b;it?(v[0]=We,v[1]=tt,v[2]=Nt,v[3]=Re,G.clearBufferuiv(G.COLOR,0,v)):(w[0]=We,w[1]=tt,w[2]=Nt,w[3]=Re,G.clearBufferiv(G.COLOR,0,w))}else te|=G.COLOR_BUFFER_BIT}k&&(te|=G.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ae&&(te|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),te!==0&&G.clear(te)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(C){C.setRenderer(this),N=C},this.dispose=function(){t.removeEventListener("webglcontextlost",Q,!1),t.removeEventListener("webglcontextrestored",re,!1),t.removeEventListener("webglcontextcreationerror",ce,!1),A!==null&&A.dispose(),Je.dispose(),Ve.dispose(),ue.dispose(),De.dispose(),Qe.dispose(),L.dispose(),ne.dispose(),$.dispose(),Le.dispose(),Ge.dispose(),K.dispose(),W.dispose(),W.removeEventListener("sessionstart",Ye),W.removeEventListener("sessionend",Tt),_e.stop()};function Q(C){C.preventDefault(),wd("WebGLRenderer: Context Lost."),O=!0}function re(){wd("WebGLRenderer: Context Restored."),O=!1;let C=kt.autoReset,k=Ue.enabled,ae=Ue.autoUpdate,te=Ue.needsUpdate,oe=Ue.type;q(),kt.autoReset=C,Ue.enabled=k,Ue.autoUpdate=ae,Ue.needsUpdate=te,Ue.type=oe}function ce(C){Ct("WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function F(C){let k=C.target;k.removeEventListener("dispose",F),Y(k)}function Y(C){le(C),Qe.remove(C)}function le(C){let k=Qe.get(C).programs;k!==void 0&&(k.forEach(function(ae){K.releaseProgram(ae)}),(C.isShaderMaterial||C.isNodeMaterial)&&K.releaseShaderCache(C))}this.renderBufferDirect=function(C,k,ae,te,oe,qe){k===null&&(k=Ze);let it=oe.isMesh&&oe.matrixWorld.determinantAffine()<0,$e=Pn(C,k,ae,te,oe);Ce.setMaterial(te,it);let Re=ae.index,We=1;if(te.wireframe===!0){if(Re=$.getWireframeAttribute(ae),Re===void 0)return;We=2}let tt=ae.drawRange,Nt=ae.attributes.position,dt=tt.start*We,ot=(tt.start+tt.count)*We;qe!==null&&(dt=Math.max(dt,qe.start*We),ot=Math.min(ot,(qe.start+qe.count)*We)),Re!==null?(dt=Math.max(dt,0),ot=Math.min(ot,Re.count)):Nt!=null&&(dt=Math.max(dt,0),ot=Math.min(ot,Nt.count));let $t=ot-dt;if($t<0||$t===1/0)return;Le.setup(oe,te,$e,ae,Re);let un,hn=xe;if(Re!==null&&(un=T.get(Re),hn=he,hn.setIndex(un)),oe.isMesh)te.wireframe===!0?(Ce.setLineWidth(te.wireframeLinewidth*ut()),hn.setMode(G.LINES)):hn.setMode(G.TRIANGLES);else if(oe.isLine){let gt=te.linewidth;gt===void 0&&(gt=1),Ce.setLineWidth(gt*ut()),oe.isLineSegments?hn.setMode(G.LINES):oe.isLineLoop?hn.setMode(G.LINE_LOOP):hn.setMode(G.LINE_STRIP)}else oe.isPoints?hn.setMode(G.POINTS):oe.isSprite&&hn.setMode(G.TRIANGLES);if(oe.isBatchedMesh)if(ht.get("WEBGL_multi_draw"))hn.renderMultiDraw(oe._multiDrawStarts,oe._multiDrawCounts,oe._multiDrawCount);else{let gt=oe._multiDrawStarts,at=oe._multiDrawCounts,ni=oe._multiDrawCount,tn=Re?T.get(Re).bytesPerElement:1,Fs=Qe.get(te).currentProgram.getUniforms();for(let Cn=0;Cn<ni;Cn++)Fs.setValue(G,"_gl_DrawID",Cn),hn.render(gt[Cn]/tn,at[Cn])}else if(oe.isInstancedMesh)hn.renderInstances(dt,$t,oe.count);else if(ae.isInstancedBufferGeometry){let gt=ae._maxInstanceCount!==void 0?ae._maxInstanceCount:1/0,at=Math.min(ae.instanceCount,gt);hn.renderInstances(dt,$t,at)}else hn.render(dt,$t)};function ve(C,k,ae,te){N!==null&&C.isNodeMaterial&&N.setObject(te,C),He===!0&&ge.setState(C,ae,!1),C.transparent===!0&&C.side===bs&&C.forceSinglePass===!1?(C.side=oi,C.needsUpdate=!0,Yt(C,k,te),C.side=dr,C.needsUpdate=!0,Yt(C,k,te),C.side=bs):Yt(C,k,te)}this.compile=function(C,k,ae=null){ae===null&&(ae=C),N!==null&&N.renderStart(C,k,ae),b=ue.get(ae),b.init(k),E.push(b),ae.traverseVisible(function(oe){oe.isLight&&oe.layers.test(k.layers)&&(b.pushLight(oe),oe.castShadow&&b.pushShadow(oe))}),C!==ae&&C.traverseVisible(function(oe){oe.isLight&&oe.layers.test(k.layers)&&(b.pushLight(oe),oe.castShadow&&b.pushShadow(oe))}),b.setupLights(),N!==null&&N.updateLights(b.state.lightsArray),zt=this.localClippingEnabled,He=ge.init(this.clippingPlanes,zt),He===!0&&ge.setGlobalState(this.clippingPlanes,k),N!==null&&Ue.render(b.state.shadowsArray,ae,k);let te=new Set;return C.traverse(function(oe){if(!(oe.isMesh||oe.isPoints||oe.isLine||oe.isSprite))return;let qe=oe.material;if(qe)if(Array.isArray(qe))for(let it=0;it<qe.length;it++){let $e=qe[it];ve($e,ae,k,oe),te.add($e)}else ve(qe,ae,k,oe),te.add(qe)}),b=E.pop(),N!==null&&N.renderEnd(),te},this.compileAsync=function(C,k,ae=null){let te=this.compile(C,k,ae);return new Promise(oe=>{function qe(){if(te.forEach(function(it){let Re=Qe.get(it).currentProgram;(Re===void 0||Re.isReady())&&te.delete(it)}),te.size===0){oe(C);return}setTimeout(qe,10)}ht.get("KHR_parallel_shader_compile")!==null?qe():setTimeout(qe,10)})};let ze=null;function Me(C){ze&&ze(C)}function Ye(){_e.stop()}function Tt(){_e.start()}let _e=new N0;_e.setAnimationLoop(Me),typeof self<"u"&&_e.setContext(self),this.setAnimationLoop=function(C){ze=C,W.setAnimationLoop(C),C===null?_e.stop():_e.start()},W.addEventListener("sessionstart",Ye),W.addEventListener("sessionend",Tt),this.render=function(C,k){if(k!==void 0&&k.isCamera!==!0){Ct("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(O===!0)return;N!==null&&N.renderStart(C,k);let ae=W.enabled===!0&&W.isPresenting===!0,te=A!==null&&(J===null||ae)&&A.begin(P,J);if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),W.enabled===!0&&W.isPresenting===!0&&(A===null||A.isCompositing()===!1)&&(W.cameraAutoUpdate===!0&&W.updateCamera(k),k=W.getCamera()),C.isScene===!0&&C.onBeforeRender(P,C,k,J),b=ue.get(C,E.length),b.init(k),b.state.textureUnits=De.getTextureUnits(),E.push(b),Be.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),k.isArrayCamera?Bt.setFromArrayCamera(k):Xe.setFromProjectionMatrix(Be,Yi,k.reversedDepth),zt=this.localClippingEnabled,He=ge.init(this.clippingPlanes,zt),M=Ve.get(C,m.length),M.init(),m.push(M),this.info.render.frame++,W.enabled===!0&&W.isPresenting===!0){let it=P.xr.getDepthSensingMesh();it!==null&&Ae(it,k,-1/0,P.sortObjects)}Ae(C,k,0,P.sortObjects),M.finish(),N!==null&&N.updateLights(b.state.lightsArray),P.sortObjects===!0&&M.sort(x,ye),_t=W.enabled===!1||W.isPresenting===!1||W.hasDepthSensing()===!1,_t&&Je.addToRenderList(M,C),this.info.autoReset===!0&&this.info.reset(),He===!0&&ge.beginShadows();let oe=b.state.shadowsArray;if(Ue.render(oe,C,k),He===!0&&ge.endShadows(),(te&&A.hasRenderPass())===!1){let it=M.opaque,$e=M.transmissive;if(b.setupLights(),k.isArrayCamera){let Re=k.cameras;if($e.length>0)for(let We=0,tt=Re.length;We<tt;We++){let Nt=Re[We];lt(it,$e,C,Nt)}_t&&Je.render(C);for(let We=0,tt=Re.length;We<tt;We++){let Nt=Re[We];Rt(M,C,Nt,Nt.viewport)}}else $e.length>0&&lt(it,$e,C,k),_t&&Je.render(C),Rt(M,C,k)}J!==null&&B===0&&(De.updateMultisampleRenderTarget(J),De.updateRenderTargetMipmap(J)),te&&A.end(P),C.isScene===!0&&C.onAfterRender(P,C,k),Le.resetDefaultState(),V=-1,H=null,E.pop(),E.length>0?(b=E[E.length-1],De.setTextureUnits(b.state.textureUnits),He===!0&&ge.setGlobalState(P.clippingPlanes,b.state.camera)):b=null,m.pop(),m.length>0?M=m[m.length-1]:M=null,N!==null&&N.renderEnd()};function Ae(C,k,ae,te){if(C.visible===!1)return;if(C.layers.test(k.layers)){if(C.isGroup)ae=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(k);else if(C.isLight)b.pushLight(C),C.castShadow&&b.pushShadow(C);else if(C.isSprite){let it=k.isArrayCamera?Bt:Xe;if(!C.frustumCulled||C.intersectsFrustum(it)){te&&nt.setFromMatrixPosition(C.matrixWorld).applyMatrix4(Be);let $e=ne.update(C),Re=C.material;Re.visible&&M.push(C,$e,Re,ae,nt.z,null,k)}}else if(C.isMesh||C.isLine||C.isPoints){let it=k.isArrayCamera?Bt:Xe;if(!C.frustumCulled||C.intersectsFrustum(it)){let $e=ne.update(C),Re=C.material;if(te&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),nt.copy(C.boundingSphere.center)):($e.boundingSphere===null&&$e.computeBoundingSphere(),nt.copy($e.boundingSphere.center)),nt.applyMatrix4(C.matrixWorld).applyMatrix4(Be)),Array.isArray(Re)){let We=$e.groups;for(let tt=0,Nt=We.length;tt<Nt;tt++){let dt=We[tt],ot=Re[dt.materialIndex];ot&&ot.visible&&M.push(C,$e,ot,ae,nt.z,dt,k)}}else Re.visible&&M.push(C,$e,Re,ae,nt.z,null,k)}}}let qe=C.children;for(let it=0,$e=qe.length;it<$e;it++)Ae(qe[it],k,ae,te)}function Rt(C,k,ae,te){let{opaque:oe,transmissive:qe,transparent:it}=C;b.setupLightsView(ae),He===!0&&ge.setGlobalState(P.clippingPlanes,ae),te&&Ce.viewport(de.copy(te)),oe.length>0&&mt(oe,k,ae),qe.length>0&&mt(qe,k,ae),it.length>0&&mt(it,k,ae),Ce.buffers.depth.setTest(!0),Ce.buffers.depth.setMask(!0),Ce.buffers.color.setMask(!0),Ce.setPolygonOffset(!1)}function lt(C,k,ae,te){if((ae.isScene===!0?ae.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[te.id]===void 0){let dt=ht.has("EXT_color_buffer_half_float")||ht.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[te.id]=new xi(1,1,{generateMipmaps:!0,type:dt?rs:Ui,minFilter:Es,samples:Math.max(4,Mt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Zt.workingColorSpace})}let qe=b.state.transmissionRenderTarget[te.id],it=te.viewport||de;qe.setSize(it.z*P.transmissionResolutionScale,it.w*P.transmissionResolutionScale);let $e=P.getRenderTarget(),Re=P.getActiveCubeFace(),We=P.getActiveMipmapLevel();P.setRenderTarget(qe),P.getClearColor(j),Ee=P.getClearAlpha(),Ee<1&&P.setClearColor(16777215,.5),P.clear(),_t&&Je.render(ae);let tt=P.toneMapping;P.toneMapping=ws;let Nt=te.viewport;if(te.viewport!==void 0&&(te.viewport=void 0),b.setupLightsView(te),He===!0&&ge.setGlobalState(P.clippingPlanes,te),mt(C,ae,te),De.updateMultisampleRenderTarget(qe),De.updateRenderTargetMipmap(qe),ht.has("WEBGL_multisampled_render_to_texture")===!1){let dt=!1;for(let ot=0,$t=k.length;ot<$t;ot++){let un=k[ot],{object:hn,geometry:gt,material:at,group:ni}=un;if(at.side===bs&&hn.layers.test(te.layers)){let tn=at.side;at.side=oi,at.needsUpdate=!0,At(hn,ae,te,gt,at,ni),at.side=tn,at.needsUpdate=!0,dt=!0}}dt===!0&&(De.updateMultisampleRenderTarget(qe),De.updateRenderTargetMipmap(qe))}P.setRenderTarget($e,Re,We),P.setClearColor(j,Ee),Nt!==void 0&&(te.viewport=Nt),P.toneMapping=tt}function mt(C,k,ae){let te=k.isScene===!0?k.overrideMaterial:null;for(let oe=0,qe=C.length;oe<qe;oe++){let it=C[oe],{object:$e,geometry:Re,group:We}=it,tt=it.material;tt.allowOverride===!0&&te!==null&&(tt=te),$e.layers.test(ae.layers)&&At($e,k,ae,Re,tt,We)}}function At(C,k,ae,te,oe,qe){N!==null&&oe.isNodeMaterial&&N.setObject(C,oe),C.onBeforeRender(P,k,ae,te,oe,qe),C.modelViewMatrix.multiplyMatrices(ae.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),oe.onBeforeRender(P,k,ae,te,C,qe),oe.transparent===!0&&oe.side===bs&&oe.forceSinglePass===!1?(oe.side=oi,oe.needsUpdate=!0,P.renderBufferDirect(ae,k,te,oe,C,qe),oe.side=dr,oe.needsUpdate=!0,P.renderBufferDirect(ae,k,te,oe,C,qe),oe.side=bs):P.renderBufferDirect(ae,k,te,oe,C,qe),C.onAfterRender(P,k,ae,te,oe,qe)}function Vt(C){let k=0;for(let ae of C)ae.texture!==null&&k++;return k}function Yt(C,k,ae){k.isScene!==!0&&(k=Ze);let te=Qe.get(C),oe=b.state.lights,qe=b.state.shadowsArray,it=oe.state.version,$e=K.getParameters(C,oe.state,qe,k,ae,b.state.lightProbeGridArray),Re=K.getProgramCacheKey($e),We=te.programs;te.environment=C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial?k.environment:null,te.fog=k.fog;let tt=C.isMeshStandardMaterial||C.isMeshLambertMaterial&&!C.envMap||C.isMeshPhongMaterial&&!C.envMap;te.envMap=L.get(C.envMap||te.environment,tt),te.envMapRotation=te.environment!==null&&C.envMap===null?k.environmentRotation:C.envMapRotation,We===void 0&&(C.addEventListener("dispose",F),We=new Map,te.programs=We,te.programVariants=new Map);let Nt=We.get(Re);if(Nt!==void 0){if(te.currentProgram===Nt&&te.lightsStateVersion===it)return cn(C,$e),Nt}else $e.uniforms=K.getUniforms(C),N!==null&&C.isNodeMaterial&&N.build(C,ae,$e),C.onBeforeCompile($e,P),Nt=K.acquireProgram($e,Re),We.set(Re,Nt),te.uniforms=$e.uniforms;let dt=te.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(dt.clippingPlanes=ge.uniform),cn(C,$e),te.needsLights=Yn(C),te.lightsStateVersion=it,te.needsLights&&(dt.ambientLightColor.value=oe.state.ambient,dt.sunLights.value=oe.state.sun,dt.sunLightShadows.value=oe.state.sunShadow,dt.directionalLights.value=oe.state.directional,dt.directionalLightShadows.value=oe.state.directionalShadow,dt.spotLights.value=oe.state.spot,dt.spotLightShadows.value=oe.state.spotShadow,dt.rectAreaLights.value=oe.state.rectArea,dt.ltc_1.value=oe.state.rectAreaLTC1,dt.ltc_2.value=oe.state.rectAreaLTC2,dt.pointLights.value=oe.state.point,dt.pointLightShadows.value=oe.state.pointShadow,dt.hemisphereLights.value=oe.state.hemi,dt.sunShadowMatrix.value=oe.state.sunShadowMatrix,dt.sunShadowCascade.value=oe.state.sunShadowCascade,dt.directionalShadowMatrix.value=oe.state.directionalShadowMatrix,dt.spotLightMatrix.value=oe.state.spotLightMatrix,dt.spotLightMap.value=oe.state.spotLightMap,dt.pointShadowMatrix.value=oe.state.pointShadowMatrix),te.numLightProbeGrids=Vt(b.state.lightProbeGridArray),te.currentProgram=Nt,te.uniformsList=null,Nt}function sn(C,k,ae,te,oe){let qe=Qe.get(C),it=qe.currentProgram.id+","+te+","+oe,$e=qe.programVariants.get(it);return $e===void 0?($e=Yt(C,k,ae),qe.programVariants.set(it,$e)):(qe.currentProgram=$e,qe.uniformsList=null,qe.outputColorSpace=te,qe.toneMapping=oe),$e}function Ot(C){if(C.uniformsList===null){let k=C.currentProgram.getUniforms();C.uniformsList=Zo.seqWithValue(k.seq,C.uniforms)}return C.uniformsList}function cn(C,k){let ae=Qe.get(C);ae.outputColorSpace=k.outputColorSpace,ae.batching=k.batching,ae.batchingColor=k.batchingColor,ae.instancing=k.instancing,ae.instancingColor=k.instancingColor,ae.instancingMorph=k.instancingMorph,ae.skinning=k.skinning,ae.morphTargets=k.morphTargets,ae.morphNormals=k.morphNormals,ae.morphColors=k.morphColors,ae.morphTargetsCount=k.morphTargetsCount,ae.numClippingPlanes=k.numClippingPlanes,ae.numIntersection=k.numClipIntersection,ae.vertexAlphas=k.vertexAlphas,ae.vertexTangents=k.vertexTangents,ae.toneMapping=k.toneMapping}function Pn(C,k,ae,te,oe){k.isScene!==!0&&(k=Ze),De.resetTextureUnits();let qe=k.fog,it=te.isMeshStandardMaterial||te.isMeshLambertMaterial||te.isMeshPhongMaterial?k.environment:null,$e=J===null?P.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:Zt.workingColorSpace,Re=te.isMeshStandardMaterial||te.isMeshLambertMaterial&&!te.envMap||te.isMeshPhongMaterial&&!te.envMap,We=L.get(te.envMap||it,Re),tt=te.vertexColors===!0&&!!ae.attributes.color&&ae.attributes.color.itemSize===4,Nt=!!ae.attributes.tangent&&(!!te.normalMap||te.anisotropy>0),dt=!!ae.morphAttributes.position,ot=!!ae.morphAttributes.normal,$t=!!ae.morphAttributes.color,un=ws;te.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(un=P.toneMapping);let hn=ae.morphAttributes.position||ae.morphAttributes.normal||ae.morphAttributes.color,gt=hn!==void 0?hn.length:0,at=Qe.get(te),ni=b.state.lights;if(He===!0&&(zt===!0||C!==H)){let xn=C===H&&te.id===V;ge.setState(te,C,xn)}let tn=!1,Fs=!1;te.version===at.__version?at.needsLights&&at.lightsStateVersion!==ni.state.version||oe.isBatchedMesh&&at.batching===!1||!oe.isBatchedMesh&&at.batching===!0||oe.isBatchedMesh&&at.batchingColor===!0&&oe._colorsTexture===null||oe.isBatchedMesh&&at.batchingColor===!1&&oe._colorsTexture!==null||oe.isInstancedMesh&&at.instancing===!1||!oe.isInstancedMesh&&at.instancing===!0||oe.isSkinnedMesh&&at.skinning===!1||!oe.isSkinnedMesh&&at.skinning===!0||oe.isInstancedMesh&&at.instancingColor===!0&&oe.instanceColor===null||oe.isInstancedMesh&&at.instancingColor===!1&&oe.instanceColor!==null||oe.isInstancedMesh&&at.instancingMorph===!0&&oe.morphTexture===null||oe.isInstancedMesh&&at.instancingMorph===!1&&oe.morphTexture!==null||at.envMap!==We||te.fog===!0&&at.fog!==qe||at.numClippingPlanes!==void 0&&(at.numClippingPlanes!==ge.numPlanes||at.numIntersection!==ge.numIntersection)||at.vertexAlphas!==tt||at.vertexTangents!==Nt||at.morphTargets!==dt||at.morphNormals!==ot||at.morphColors!==$t||at.morphTargetsCount!==gt||at.numLightProbeGrids!==Vt(b.state.lightProbeGridArray)?tn=!0:(at.outputColorSpace!==$e||at.toneMapping!==un)&&(Fs=!0):(tn=!0,at.__version=te.version);let Cn=at.currentProgram;(tn===!0||Fs===!0)&&(Cn=Fs===!0?sn(te,k,oe,$e,un):Yt(te,k,oe),N&&te.isNodeMaterial&&N.onUpdateProgram(te,Cn,at));let go=!1,ii=!1,wn=!1,Qt=Cn.getUniforms(),En=at.uniforms;if(Ce.useProgram(Cn.program)&&(go=!0,ii=!0,wn=!0),te.id!==V&&(V=te.id,ii=!0),go||H!==C){Ce.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),Qt.setValue(G,"projectionMatrix",C.projectionMatrix),Qt.setValue(G,"viewMatrix",C.matrixWorldInverse);let Wt=Qt.map.cameraPosition;Wt!==void 0&&Wt.setValue(G,ke.setFromMatrixPosition(C.matrixWorld)),Mt.logarithmicDepthBuffer&&Qt.setValue(G,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(te.isMeshPhongMaterial||te.isMeshToonMaterial||te.isMeshLambertMaterial||te.isMeshBasicMaterial||te.isMeshStandardMaterial||te.isShaderMaterial)&&Qt.setValue(G,"isOrthographic",C.isOrthographicCamera===!0),H!==C&&(H=C,ii=!0,wn=!0)}if(at.needsLights&&(ni.state.sunShadowMap.length>0&&Qt.setValue(G,"sunShadowMap",ni.state.sunShadowMap,De),ni.state.directionalShadowMap.length>0&&Qt.setValue(G,"directionalShadowMap",ni.state.directionalShadowMap,De),ni.state.spotShadowMap.length>0&&Qt.setValue(G,"spotShadowMap",ni.state.spotShadowMap,De),ni.state.pointShadowMap.length>0&&Qt.setValue(G,"pointShadowMap",ni.state.pointShadowMap,De)),oe.isSkinnedMesh){Qt.setOptional(G,oe,"bindMatrix"),Qt.setOptional(G,oe,"bindMatrixInverse");let xn=oe.skeleton;xn&&(xn.boneTexture===null&&xn.computeBoneTexture(),Qt.setValue(G,"boneTexture",xn.boneTexture,De))}oe.isBatchedMesh&&(Qt.setOptional(G,oe,"batchingTexture"),Qt.setValue(G,"batchingTexture",oe._matricesTexture,De),Qt.setOptional(G,oe,"batchingIdTexture"),Qt.setValue(G,"batchingIdTexture",oe._indirectTexture,De),Qt.setOptional(G,oe,"batchingColorTexture"),oe._colorsTexture!==null&&Qt.setValue(G,"batchingColorTexture",oe._colorsTexture,De));let yi=ae.morphAttributes;if((yi.position!==void 0||yi.normal!==void 0||yi.color!==void 0)&&z.update(oe,ae,Cn),(ii||at.receiveShadow!==oe.receiveShadow)&&(at.receiveShadow=oe.receiveShadow,Qt.setValue(G,"receiveShadow",oe.receiveShadow)),(te.isMeshStandardMaterial||te.isMeshLambertMaterial||te.isMeshPhongMaterial)&&te.envMap===null&&k.environment!==null&&(En.envMapIntensity.value=k.environmentIntensity),En.dfgLUT!==void 0&&(En.dfgLUT.value=G1()),ii){if(Qt.setValue(G,"toneMappingExposure",P.toneMappingExposure),at.needsLights&&Mn(En,wn),qe&&te.fog===!0&&Pe.refreshFogUniforms(En,qe),Pe.refreshMaterialUniforms(En,te,ie,Oe,b.state.transmissionRenderTarget[C.id]),at.needsLights&&at.numLightProbeGrids>0){let xn=S,Wt=0;for(let jn of b.state.lightProbeGridArray)jn.texture!==null&&(xn.textures[Wt]=jn.texture,xn.min[Wt]=jn.boundingBox.min,xn.max[Wt]=jn.boundingBox.max,xn.resolution[Wt]=jn.resolution,xn.intensity[Wt]=jn.intensity,Wt++);for(let jn in xn)xn[jn].length=Wt;En.probesSH.value=xn.textures,En.probesMin.value=xn.min,En.probesMax.value=xn.max,En.probesResolution.value=xn.resolution,En.probesIntensity.value=xn.intensity}Zo.upload(G,Ot(at),En,De)}if(te.isShaderMaterial&&te.uniformsNeedUpdate===!0&&(Zo.upload(G,Ot(at),En,De),te.uniformsNeedUpdate=!1),te.isSpriteMaterial&&Qt.setValue(G,"center",oe.center),Qt.setValue(G,"modelViewMatrix",oe.modelViewMatrix),Qt.setValue(G,"normalMatrix",oe.normalMatrix),Qt.setValue(G,"modelMatrix",oe.matrixWorld),te.uniformsGroups!==void 0){let xn=te.uniformsGroups;for(let Wt=0,jn=xn.length;Wt<jn;Wt++){let ds=xn[Wt];Ge.update(ds,Cn),Ge.bind(ds,Cn)}}return Cn}function Mn(C,k){C.ambientLightColor.needsUpdate=k,C.sunLights.needsUpdate=k,C.sunLightShadows.needsUpdate=k,C.directionalLights.needsUpdate=k,C.directionalLightShadows.needsUpdate=k,C.pointLights.needsUpdate=k,C.pointLightShadows.needsUpdate=k,C.spotLights.needsUpdate=k,C.spotLightShadows.needsUpdate=k,C.rectAreaLights.needsUpdate=k,C.hemisphereLights.needsUpdate=k}function Yn(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return X},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return J},this.setRenderTargetTextures=function(C,k,ae){let te=Qe.get(C);te.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,te.__autoAllocateDepthBuffer===!1&&(te.__useRenderToTexture=!1),Qe.get(C.texture).__webglTexture=k,Qe.get(C.depthTexture).__webglTexture=te.__autoAllocateDepthBuffer?void 0:ae,te.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,k){let ae=Qe.get(C);ae.__webglFramebuffer=k,ae.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(C,k=0,ae=0){J=C,X=k,B=ae;let te=null,oe=!1,qe=!1;if(C){let $e=Qe.get(C);if($e.__useDefaultFramebuffer!==void 0){Ce.bindFramebuffer(G.FRAMEBUFFER,$e.__webglFramebuffer),de.copy(C.viewport),pe.copy(C.scissor),we=C.scissorTest,Ce.viewport(de),Ce.scissor(pe),Ce.setScissorTest(we),V=-1;return}else if($e.__webglFramebuffer===void 0)De.setupRenderTarget(C);else if($e.__hasExternalTextures)De.rebindTextures(C,Qe.get(C.texture).__webglTexture,Qe.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let tt=C.depthTexture;if($e.__boundDepthTexture!==tt){if(tt!==null&&Qe.has(tt)&&(C.width!==tt.image.width||C.height!==tt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");De.setupDepthRenderbuffer(C)}}let Re=C.texture;(Re.isData3DTexture||Re.isDataArrayTexture||Re.isCompressedArrayTexture)&&(qe=!0);let We=Qe.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(We[k])?te=We[k][ae]:te=We[k],oe=!0):C.samples>0&&De.useMultisampledRTT(C)===!1?te=Qe.get(C).__webglMultisampledFramebuffer:Array.isArray(We)?te=We[ae]:te=We,de.copy(C.viewport),pe.copy(C.scissor),we=C.scissorTest}else de.copy(fe).multiplyScalar(ie).round(),pe.copy(Te).multiplyScalar(ie).round(),we=Se;if(ae!==0&&(te=I),Ce.bindFramebuffer(G.FRAMEBUFFER,te)&&Ce.drawBuffers(C,te),Ce.viewport(de),Ce.scissor(pe),Ce.setScissorTest(we),oe){let $e=Qe.get(C.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+k,$e.__webglTexture,ae)}else if(qe){let $e=k;for(let Re=0;Re<C.textures.length;Re++){let We=Qe.get(C.textures[Re]);G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0+Re,We.__webglTexture,ae,$e)}}else if(C!==null&&ae!==0){let $e=Qe.get(C.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,$e.__webglTexture,ae)}V=-1};function Ci(C){let k=Qe.get(C);return(k.__readFormat!==C.format||k.__readType!==C.type)&&(k.__readFormat=C.format,k.__readType=C.type,k.__formatReadable=Mt.textureFormatReadable(C.format),k.__typeReadable=Mt.textureTypeReadable(C.type)),k}this.readRenderTargetPixels=function(C,k,ae,te,oe,qe,it,$e=0){if(!(C&&C.isWebGLRenderTarget)){Ct("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Re=Qe.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&it!==void 0&&(Re=Re[it]),Array.isArray(Re)&&(Re=Re[0]),Re){let We=Ce.getBoundFramebuffer(G.READ_FRAMEBUFFER);Ce.bindFramebuffer(G.READ_FRAMEBUFFER,Re);try{let tt=C.textures[$e],Nt=tt.format,dt=tt.type;C.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+$e);let ot=Ci(tt);if(ot.__formatReadable===!1){Ct("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ot.__typeReadable===!1){Ct("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=C.width-te&&ae>=0&&ae<=C.height-oe&&G.readPixels(k,ae,te,oe,Ne.convert(Nt),Ne.convert(dt),qe)}finally{Ce.bindFramebuffer(G.READ_FRAMEBUFFER,We)}}},this.readRenderTargetPixelsAsync=async function(C,k,ae,te,oe,qe,it,$e=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Re=Qe.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&it!==void 0&&(Re=Re[it]),Array.isArray(Re)&&(Re=Re[0]),Re)if(k>=0&&k<=C.width-te&&ae>=0&&ae<=C.height-oe){let We=Ce.getBoundFramebuffer(G.READ_FRAMEBUFFER);Ce.bindFramebuffer(G.READ_FRAMEBUFFER,Re);let tt=C.textures[$e],Nt=tt.format,dt=tt.type;C.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+$e);let ot=Ci(tt);if(ot.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ot.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let $t=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,$t),G.bufferData(G.PIXEL_PACK_BUFFER,qe.byteLength,G.STREAM_READ),G.readPixels(k,ae,te,oe,Ne.convert(Nt),Ne.convert(dt),0),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),Ce.bindFramebuffer(G.READ_FRAMEBUFFER,We);let un=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await a0(G,un,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,$t),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,qe),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),G.deleteBuffer($t),G.deleteSync(un),qe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,k=null,ae=0){let te=Math.pow(2,-ae),oe=Math.floor(C.image.width*te),qe=Math.floor(C.image.height*te),it=k!==null?k.x:0,$e=k!==null?k.y:0;De.setTexture2D(C,0),Ce.activeTexture(G.TEXTURE0),G.copyTexSubImage2D(G.TEXTURE_2D,ae,0,0,it,$e,oe,qe),Ce.unbindTexture()},this.copyTextureToTexture=function(C,k,ae=null,te=null,oe=0,qe=0){let it,$e,Re,We,tt,Nt,dt,ot,$t,un=C.isCompressedTexture?C.mipmaps[qe]:C.image;if(ae!==null)it=ae.max.x-ae.min.x,$e=ae.max.y-ae.min.y,Re=ae.isBox3?ae.max.z-ae.min.z:1,We=ae.min.x,tt=ae.min.y,Nt=ae.isBox3?ae.min.z:0;else{let Qt=Math.pow(2,-oe);it=Math.floor(C.width*Qt),$e=Math.floor(C.height*Qt),C.isDataArrayTexture?Re=un.depth:C.isData3DTexture?Re=Math.floor(un.depth*Qt):Re=1,We=0,tt=0,Nt=0}te!==null?(dt=te.x,ot=te.y,$t=te.z):(dt=0,ot=0,$t=0);let hn=Ne.convert(k.format),gt=Ne.convert(k.type),at;k.isData3DTexture?(De.setTexture3D(k,0),at=G.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(De.setTexture2DArray(k,0),at=G.TEXTURE_2D_ARRAY):(De.setTexture2D(k,0),at=G.TEXTURE_2D),Ce.activeTexture(G.TEXTURE0),Ce.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,k.flipY),Ce.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),Ce.pixelStorei(G.UNPACK_ALIGNMENT,k.unpackAlignment);let ni=Ce.getParameter(G.UNPACK_ROW_LENGTH),tn=Ce.getParameter(G.UNPACK_IMAGE_HEIGHT),Fs=Ce.getParameter(G.UNPACK_SKIP_PIXELS),Cn=Ce.getParameter(G.UNPACK_SKIP_ROWS),go=Ce.getParameter(G.UNPACK_SKIP_IMAGES);Ce.pixelStorei(G.UNPACK_ROW_LENGTH,un.width),Ce.pixelStorei(G.UNPACK_IMAGE_HEIGHT,un.height),Ce.pixelStorei(G.UNPACK_SKIP_PIXELS,We),Ce.pixelStorei(G.UNPACK_SKIP_ROWS,tt),Ce.pixelStorei(G.UNPACK_SKIP_IMAGES,Nt);let ii=C.isDataArrayTexture||C.isData3DTexture,wn=k.isDataArrayTexture||k.isData3DTexture;if(C.isDepthTexture){let Qt=Qe.get(C),En=Qe.get(k),yi=Qe.get(Qt.__renderTarget),xn=Qe.get(En.__renderTarget);Ce.bindFramebuffer(G.READ_FRAMEBUFFER,yi.__webglFramebuffer),Ce.bindFramebuffer(G.DRAW_FRAMEBUFFER,xn.__webglFramebuffer);for(let Wt=0;Wt<Re;Wt++)ii&&(G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Qe.get(C).__webglTexture,oe,Nt+Wt),G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Qe.get(k).__webglTexture,qe,$t+Wt)),G.blitFramebuffer(We,tt,We+it,tt+$e,dt,ot,dt+it,ot+$e,G.DEPTH_BUFFER_BIT,G.NEAREST);Ce.bindFramebuffer(G.READ_FRAMEBUFFER,null),Ce.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else if(oe!==0||C.isRenderTargetTexture||Qe.has(C)){let Qt=Qe.get(C),En=Qe.get(k);Ce.bindFramebuffer(G.READ_FRAMEBUFFER,D),Ce.bindFramebuffer(G.DRAW_FRAMEBUFFER,U);for(let yi=0;yi<Re;yi++)ii?G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Qt.__webglTexture,oe,Nt+yi):G.framebufferTexture2D(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Qt.__webglTexture,oe),wn?G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,En.__webglTexture,qe,$t+yi):G.framebufferTexture2D(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,En.__webglTexture,qe),oe!==0?G.blitFramebuffer(We,tt,We+it,tt+$e,dt,ot,dt+it,ot+$e,G.COLOR_BUFFER_BIT,G.NEAREST):wn?G.copyTexSubImage3D(at,qe,dt,ot,$t+yi,We,tt,it,$e):G.copyTexSubImage2D(at,qe,dt,ot,We,tt,it,$e);Ce.bindFramebuffer(G.READ_FRAMEBUFFER,null),Ce.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else wn?C.isDataTexture||C.isData3DTexture?G.texSubImage3D(at,qe,dt,ot,$t,it,$e,Re,hn,gt,un.data):k.isCompressedArrayTexture?G.compressedTexSubImage3D(at,qe,dt,ot,$t,un.width,un.height,Re,hn,un.data):G.texSubImage3D(at,qe,dt,ot,$t,it,$e,Re,hn,gt,un):C.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,qe,dt,ot,it,$e,hn,gt,un.data):C.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,qe,dt,ot,un.width,un.height,hn,un.data):G.texSubImage2D(G.TEXTURE_2D,qe,dt,ot,it,$e,hn,gt,un);Ce.pixelStorei(G.UNPACK_ROW_LENGTH,ni),Ce.pixelStorei(G.UNPACK_IMAGE_HEIGHT,tn),Ce.pixelStorei(G.UNPACK_SKIP_PIXELS,Fs),Ce.pixelStorei(G.UNPACK_SKIP_ROWS,Cn),Ce.pixelStorei(G.UNPACK_SKIP_IMAGES,go),qe===0&&k.generateMipmaps===!0&&k.mipmapsAutoUpdate===!0&&G.generateMipmap(at),Ce.unbindTexture()},this.initRenderTarget=function(C){Qe.get(C).__webglFramebuffer===void 0&&De.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?De.setTextureCube(C,0):C.isData3DTexture?De.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?De.setTexture2DArray(C,0):De.setTexture2D(C,0),Ce.unbindTexture()},this.resetState=function(){X=0,B=0,J=null,Ce.reset(),Le.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Yi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Zt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Zt._getUnpackColorSpace()}};var Rn=[.6101936608636911,.7086119932610606,.3543059966305303],X0=[[-.93,.52,-1.78],[.93,.52,-1.78],[-.93,.52,1.28],[.93,.52,1.28]],Uu=[-.42,1.06,1.3],qs={ute:5.2,gum1:11,gum2:11,gum3:8,spinifex:1.7,rock1:1.9,rock2:1.9,mound:3.4,dune:14},ja={dinoRight:12,dinoLeft:12,stall:6,chest:4,ride:5.2},Fu={daisy:12.5,bloom:10.5,tulip:10,wattle:12,brush:12,toadstool:6,tuft:5,clover:3.2,ladybird:2,can:9,snapPot:8.5},el={fig:14,fanpalm:12,treefern:8.5,bigleaf:5,fern:2.6,hibiscus:4,scute:2.8,walker:9,crocFace:24},q0=[2.073639537722758,-2.073639537722758],Y0={dino:[0,.44,.2],pack:[0,.74,.2],cape:[0,.96,.17],roo:[0,.42,.18],cat:[0,.42,.2],shark:[0,.52,.18]},Cs={teal:"#189a93",alloy:"#c3c3d2",dark:"#2f2a48",tyre:"#37303a",hub:"#e9e4ec",red:"#ea2a20",cream:"#f6ecdd",seat:"#8a5a3c",shirt:"#dd2f26",navy:"#2c2f5c",skin:"#f3b48e",cheek:"#ee8a76",hair:"#5d3520",hat:"#a96a35",band:"#4a2c1c",yellow:"#f4bd1e",gold:"#f7bb1c",goldDeep:"#d98f0c",black:"#1d1820",bark:"#f0dcc0",barkPink:"#d9a583",leaf:"#7f9f4c",leafCool:"#8aa86a",dino:"#6fae45",dinoDark:"#4b8f3a",dinoBelly:"#a9cf6d",shark:"#74808f",wood:"#9a5a2c",woodDark:"#7c4522",pink:"#f27fb2",purple:"#9b6bd3",blue:"#4b9be0",tongue:"#ec7f8c",spin:"#cdb552",spinTip:"#e6d58a",rock:"#efb888",rockRed:"#cf6a43",mound:"#c9592f",hill:"#e0704a",hillFar:"#df7f58",hillPale:"#ec8d5e",sand:"#ff9d5c",sandDeep:"#f58c4e",cloud:"#fbe0cc",orange:"#f58a1f",cape:"#ff9a1c",tray:"#c3c3d1",suitWhite:"#eceef3",steel:"#b4bece",steelDark:"#8490a6",hero:"#7b4fc6",heroTrim:"#ffb21e",roo:"#b87a45",rooLight:"#eccb9c",cowHat:"#d8a05a",felt:"#c39d72",plait:"#5a3a26",vest:"#7a4526",denim:"#4a78b8",fire:"#e2a52a",fireBand:"#f1f4d8",helmet:"#df3324",robe:"#5546b4",cat:"#f486b8",catTrim:"#a472dc",sharkSkin:"#75869a",sharkBelly:"#eaf0f5",spike:"#f7c52c",pirate:"#342c44",stripe:"#d8342c",boot:"#5b3a24",cuff:"#8a5a34",skirt:"#f58cc0",shoe:"#8e63cf",tie:"#ff6fae",sock:"#fbf3e4",leather:"#6b4128",kerchief:"#d93a2c",panel:"#8d98ab",button:"#3d8fe0",wicker:"#d9a04e",wickerDark:"#a96a2e",blanket:"#189a94",rope:"#6b4129",tan:"#c98647",tanLight:"#f0cfa0",nose:"#2a2026",bandana:"#dd3226",duck:"#ffcb1f",beak:"#f5821e",surf:"#fbeedb",surfPink:"#f27fb3",surfBlue:"#4b9be1",teddy:"#a8713f",teddyLight:"#dfb27c",horn:"#f3e3c4",hornTip:"#5b4436",tabby:"#ee9238",tabbyDark:"#b85f1c",rocket:"#e23a2d",flameOut:"#ff8a1c",flameIn:"#ffd23c",frame:"#f27fb4",lens:"#241c2c",gift:"#8f5fd6",ribbon:"#ffc928",jar:"#a9d8e6",jarRim:"#6fb4cc",bread:"#f6dfb2",crust:"#c9843f",snag:"#a4502b",sauce:"#d92b20",fish:"#ff8f3a",fishFin:"#f4682a",stem:"#74ab3c",stemDark:"#4f8c34",leafy:"#86bf48",petalWhite:"#fbf3e8",petal:"#f37fb4",tulip:"#ea4a5e",wattle:"#ffcd2a",wattleLeaf:"#86a86c",brush:"#df2a3b",brushTip:"#ffb84a",toad:"#e2382d",stalk:"#f3e4cc",blade:"#6fb23f",bladeTip:"#b7dc66",tin:"#4aa3cc",tinRim:"#9ad4e8",terra:"#c9683c",terraRim:"#dc8150",soil:"#5b3b2b",snap:"#64b53d",snapDark:"#3f8e37",snapPink:"#f0638e",bee:"#ffc41f",beeDark:"#3b2a31",wing:"#e2f1f6",grub:"#9ad14d",grubFoot:"#f5a42d",jungle:"#46a04a",jungleVein:"#8fcf62",picket:"#f8efe1",flutter:"#f58cc2",croc:"#6fa552",crocDark:"#3f7d49",crocPale:"#b9d27e",bark2:"#94604f",bark2Pale:"#bd8465",canopy:"#2f9d62",canopyLight:"#6cc258",palm:"#3fb163",palmDark:"#1f8157",frond:"#7ccb52",frondDark:"#2f9455",vine:"#4c9b45",hib:"#ff7fbe",hibDeep:"#d8488f",moon:"#fff0bd",moonDent:"#f3d58c",moonPink:"#ff9db6",ink:"#3b2a4a",star:"#ffe27a",eyeGold:"#ffc936",iris:"#58c27a",wool:"#fbf4e6",woolDark:"#4a3a44",gust:"#e4eefb",zed:"#f2ecff"};var Yr=i=>{let e=[1,3,5].map(t=>parseInt(i.slice(t,t+2),16)/255);return new se(e[0]*e[0],e[1]*e[1],e[2]*e[2])};var tl=new se(Math.sin(1.08),.1,-Math.cos(1.08)).normalize(),W1="#f2b067",pn=(...i)=>new se(...i),Bi=[{sky:[pn(.957,.694,.396),pn(.892,.7,.462),pn(.725,.69,.625),pn(.44,.655,.735),pn(.285,.615,.755),pn(1,.885,.63)],light:{uSunC:pn(1.12,.9,.66),uSkyC:pn(.4,.42,.56),uGndC:pn(.46,.24,.16),uRimC:pn(1,.55,.22),uFogC:Yr(W1)},dust:[.8,.29,.12]},{sky:[pn(.985,.8,.765),pn(.955,.795,.8),pn(.825,.79,.86),pn(.555,.745,.9),pn(.36,.665,.88),pn(1,.945,.84)],light:{uSunC:pn(1.1,.97,.8),uSkyC:pn(.44,.47,.6),uGndC:pn(.3,.34,.17),uRimC:pn(.95,.66,.46),uFogC:Yr("#f3cbbd")},dust:[.5,.25,.12]},{sky:[pn(.975,.62,.66),pn(.83,.525,.73),pn(.56,.415,.76),pn(.34,.335,.69),pn(.185,.215,.53),pn(.9,.7,.86)],light:{uSunC:pn(1,.93,.98),uSkyC:pn(.46,.46,.76),uGndC:pn(.27,.27,.34),uRimC:pn(.85,.66,1),uFogC:Yr("#c08fc4")},mist:Yr("#d3bfdb"),dust:[.42,.21,.17]}],ft={uL:{value:new se(...Rn)},uSunDir:{value:tl.clone()},uSunC:{value:Bi[0].light.uSunC.clone()},uSkyC:{value:Bi[0].light.uSkyC.clone()},uGndC:{value:Bi[0].light.uGndC.clone()},uRimC:{value:Bi[0].light.uRimC.clone()},uFogC:{value:Bi[0].light.uFogC.clone()},uTex:{value:null},uDent:{value:null},uBend:{value:0},uHeave:{value:new yn},uSoft:{value:null},uTime:{value:0},uStorm:{value:0},uFlash:{value:0},uShade:{value:1},uWet:{value:0},uMist:{value:0},uSky:{value:Bi[0].sky}};function $0(){let e=new Uint8Array(262144),t=[[8,.55],[21,.3],[47,.15]],n=new Float32Array(4096),s=7;for(let l=0;l<4096;l++)s=s*16807%2147483647,n[l]=s/2147483647;let r=(l,c,f)=>n[l*57+c*911+f*1733+l*c%13*71&4095],o=new Float32Array(256*256*4);for(let[l,c]of t)for(let f=0;f<256;f++){let p=f/256*l,d=Math.floor(p),g=(d+1)%l,_=p-d;_=_*_*(3-2*_);for(let y=0;y<256;y++){let h=y/256*l,u=Math.floor(h),v=(u+1)%l,w=h-u;w=w*w*(3-2*w);for(let S=0;S<4;S++){let M=r(u,d,S+l),b=r(v,d,S+l),m=r(u,g,S+l),E=r(v,g,S+l),A=M+(b-M)*w;o[(f*256+y)*4+S]+=c*(A+(m+(E-m)*w-A)*_)}}}for(let l=0;l<o.length;l++)e[l]=Math.max(0,Math.min(255,o[l]*255));let a=new is(e,256,256,_i);return a.wrapS=a.wrapT=ar,a.magFilter=Fn,a.minFilter=Es,a.generateMipmaps=!0,a.anisotropy=2,a.needsUpdate=!0,a}var qd=i=>i<0?0:i>1?1:i*i*(3-2*i);function Z0(){let t=new Float32Array(262144),n=new Float32Array(512*512),s=new Uint8Array(512*512*4),r=11,o=()=>(r=r*16807%2147483647)/2147483647,a=(y,h,u)=>{let v=Float32Array.from({length:h*h},o);for(let w=0;w<512;w++){let S=w/512*h,M=S|0,b=(M+1)%h,m=S-M;m=m*m*(3-2*m);for(let E=0;E<512;E++){let A=E/512*h,P=A|0,O=(P+1)%h,N=A-P;N=N*N*(3-2*N);let I=v[M*h+P],D=v[M*h+O],U=v[b*h+P],X=v[b*h+O],B=I+(D-I)*N;y[w*512+E]+=u*(B+(U+(X-U)*N-B)*m-.5)}}};a(n,5,.75),a(n,13,.45),a(t,7,9),a(t,19,2.2);let l=Array.from({length:6},()=>o()*9);for(let y=0;y<120;y++){let h=o()*6.283,u=Math.cos(h),v=Math.sin(h),w=y%9===2,S=w?48+o()*30:24+o()*30,M=w?19+o()*9:S*(.6+o()*.3),b=Math.floor(o()*512),m=Math.floor(o()*512),E=2.3+o()*2.4,A=(o()-.5)*2.6,P=o()*9,O=y%11===3,N=Math.ceil(S*1.35),I=t[m*512+b];for(let D=-N;D<=N;D++)for(let U=-N;U<=N;U++){let X=(U*u+D*v)/S,B=(D*u-U*v)/M,J=1+.1*Math.sin(Math.atan2(B,X)*2+P)+.06*Math.sin(Math.atan2(B,X)*3+P*2),V=Math.sqrt(X*X+B*B)/J;if(V>1.34)continue;let H=(m+D&511)*512+(b+U&511),de=qd((1.12-V)/.62)*.82,pe=Math.exp(-(V-1.06)*(V-1.06)*26);t[H]+=(I-E*(1-V*V*.8)+A*X-t[H])*de+.42*pe,O&&V<.7&&(t[H]+=.17*qd((.7-V)/.4)*Math.sin(D*1.15+5*Math.exp(-U*U/160)+Math.sin(U*.2+l[y%6])*1.4)*qd(.5+.7*Math.sin(U*.31+P)+.6*Math.sin(D*.23+P*2)))}}for(let y=0;y<16;y++){let h=o()*512,u=o()*512,v=o()*6.283,w=(o()-.5)*.12,S=7+o()*16;for(let M=0;M<S;M++){v+=w,h+=Math.cos(v),u+=Math.sin(v);let b=Math.sin((M+.5)/S*Math.PI);for(let m=-4;m<=4;m++)for(let E=-4;E<=4;E++){let A=Math.round(h)+E-h,P=Math.round(u)+m-u,O=A*A+P*P;t[(Math.round(u)+m&511)*512+(Math.round(h)+E&511)]-=.16*b*Math.exp(-O/2.6)}}}a(t,59,.4),a(t,101,.16);let c=y=>y/(1+Math.abs(y)*1.7),f=y=>Math.max(0,Math.min(255,Math.round(y*255)));for(let y=0;y<512;y++)for(let h=0;h<512;h++){let u=y*512+h,v=t[y*512+(h+1&511)]-t[y*512+(h-1&511)],w=t[(y+1&511)*512+h]-t[(y-1&511)*512+h];s[u*4]=f(.5+c(v*.44)),s[u*4+1]=f(.5+c(w*.44)),s[u*4+2]=f(.55+t[u]*.045),s[u*4+3]=f(.5+n[u])}let p=new is(s,512,512,_i);p.wrapS=p.wrapT=ar,p.magFilter=Fn,p.minFilter=Es,p.generateMipmaps=!0,p.anisotropy=2,p.needsUpdate=!0;let d=512/4,g=new Uint8Array(d*d*4);for(let y=0;y<d;y++)for(let h=0;h<d;h++)for(let u=0;u<4;u++){let v=0;for(let w=-2;w<6;w++)for(let S=-2;S<6;S++)v+=s[((y*4+w&511)*512+(h*4+S&511))*4+u];g[(y*d+h)*4+u]=Math.round(v/64)}let _=new is(g,d,d,_i);return _.wrapS=_.wrapT=ar,_.magFilter=_.minFilter=Fn,_.needsUpdate=!0,ft.uSoft.value=_,p}var J0=25,Yd=36e-5,X1=(i,e,t)=>Yd*Math.max(0,Math.hypot(i-t.x,e-t.z)-J0)**2,$r=44,K0=`uniform float uMist; float murk(float d) { return uMist * (0.10 + 0.90 * smoothstep(7.0, ${$r}.0, d)); }`,Q0=12*Math.PI/480,Ou=i=>{let e=ft.uHeave.value;return e.x*(.5-.5*Math.cos(i*Q0+e.y))},$d=(i,e,t)=>Ou(e)-ft.uHeave.value.z*Math.min(50,Math.max(0,Math.abs(i-t.x)-14))**2,Qo=(i,e,t)=>$d(i,e,t)-X1(i,e,t),Bu=`uniform float uBend; uniform vec4 uHeave; vec3 bend(vec3 w) { float up = clamp(w.y - 1.2, 0.0, 9.0); vec2 q = w.xz - cameraPosition.xz; w.xz += uHeave.w * up * vec2(clamp(q.x * 0.10, -1.0, 1.0) * 0.17, 0.10); w.y -= abs(uHeave.w) * up * 0.03; float r = length(q), d = max(r - ${J0}.0, 0.0), e = clamp(abs(q.x) - 14.0, 0.0, 50.0); w.y += uHeave.x * (0.5 - 0.5 * cos(w.z * ${Q0.toFixed(8)} + uHeave.y)) * (1.0 - smoothstep(170.0, 235.0, r)) - uBend * d * d - uHeave.z * e * e; return w; }`,q1=`
attribute vec4 nrm; attribute vec4 col;
uniform vec3 uTint; uniform float uFreq, uHaze, uTime, uStorm;
${K0}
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
    w.xyz = bend(w.xyz);
  #endif
  vV = cameraPosition - w.xyz;
  #ifdef BACKDROP
    float fog = max(uHaze + 0.22 * uStorm, uMist);
  #else
    float fog = smoothstep(60.0, 260.0, length(vV)) * (0.10 + 0.34 * uStorm); fog = max(fog, murk(length(vV))); // hardly any haze: clay keeps its colour however far away it is
  #endif
  vS = vec3(col.a, nrm.w, fog);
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
}`,Y1=`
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
}`;function et({tint:i=[1,1,1],lump:e=.5,freq:t=.62,glow:n=0,ground:s=!1,water:r=!1,neck:o=null,paint:a=!1,round:l=a,backdrop:c=!1,up:f=!1,haze:p=.3,tracks:d=!1,foam:g=!1,melt:_=!1}={}){let y=new Bn({vertexShader:q1,fragmentShader:Y1,defines:{},uniforms:{...ft,uTint:{value:new se(...i)},uLump:{value:e},uFreq:{value:t},uGlow:{value:n},uHaze:{value:p}}});return(s||r)&&(y.defines.GROUND=1),r&&(y.defines.WATER=1),o&&(y.defines.NECK=1,y.uniforms.uP={value:o}),a&&(y.defines.PAINT=1,y.uniforms.uKind={value:0}),l&&(y.defines.ROUND=1),c&&(y.defines.BACKDROP=1),f&&(y.defines.UP=1),d&&(y.defines.TRACKS=1),g&&(y.defines.FOAM=1),_&&(y.defines.MELT=1,y.uniforms.uMelt={value:1}),y}function Ln(i,e=.62){return new Bn({blending:zc,blendSrc:ka,blendDst:Hc,blendSrcAlpha:ka,blendDstAlpha:kc,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3,uniforms:{map:{value:i},k:{value:e},uShade:ft.uShade,uBend:ft.uBend,uHeave:ft.uHeave,uMist:ft.uMist},vertexShader:`varying vec3 vT; ${Bu} ${K0} void main(){ mat4 m = modelMatrix;
      #ifdef USE_INSTANCING
        m = m * instanceMatrix;
      #endif
      vec4 w = m * vec4(position,1.0); float edge = sqrt(max(cameraPosition.y, 1.0) / max(uBend, 1e-5) + 625.0); vT = vec3(uv, 1.0 - smoothstep(0.7, 0.97, length(cameraPosition.xz - w.xz) / edge)); vT.z *= 1.0 - murk(distance(cameraPosition, w.xyz)); w.xyz = bend(w.xyz); gl_Position = projectionMatrix * viewMatrix * w; }`,fragmentShader:"uniform sampler2D map; uniform float k, uShade; varying vec3 vT; void main(){ gl_FragColor = vec4(mix(vec3(1.0), vec3(0.36, 0.15, 0.27), texture2D(map, vT.xy).r * k * uShade * vT.z), 1.0); }"})}function j0(){let i=new rt(new Na(1,48,20,0,Math.PI*2,0,Math.PI*.6),new Bn({side:oi,depthWrite:!1,uniforms:{uSoft:ft.uSoft,uSunDir:ft.uSunDir,uFogC:ft.uFogC,uStorm:ft.uStorm,uFlash:ft.uFlash,uMist:ft.uMist,uSky:ft.uSky},vertexShader:`varying vec3 vD; varying vec2 vT; void main(){ vD = position; float across = atan(position.x, abs(position.z) + 1e-4); vT = vec2(across * 0.55 + position.y * 0.5, position.y * 1.35 + 0.42); // mirrored behind you, so there's no join
      vec4 p = projectionMatrix * mat4(mat3(viewMatrix)) * vec4(position, 1.0); gl_Position = p.xyww; }`,fragmentShader:`varying vec3 vD; varying vec2 vT; uniform vec3 uSunDir, uFogC; uniform float uStorm, uFlash, uMist; uniform vec3 uSky[6]; uniform sampler2D uSoft;
      void main(){
        vec3 d = vD; vec4 t = texture2D(uSoft, vT);
        float y = max(d.y + (t.a - 0.5) * 0.026 + (t.z - 0.55) * 0.012, 0.0);
        vec3 c = mix(uSky[0], uSky[1], smoothstep(0.0, 0.07, y));
        c = mix(c, uSky[2], smoothstep(0.05, 0.14, y));
        c = mix(c, uSky[3], smoothstep(0.115, 0.215, y));
        c = mix(c, uSky[4], smoothstep(0.20, 0.40, y));
        float s = 0.5 + 0.5 * dot(d, uSunDir); s *= s; s *= s * s; c = mix(c, uSky[5], s * (1.0 - 0.62 * smoothstep(0.02, 0.55, y))); // no sun, just a warm glow painted on the side the light comes from
        c = mix(c, mix(sqrt(uFogC), vec3(0.36, 0.39, 0.49), smoothstep(0.0, 0.30, y)), uStorm * 0.94) + uFlash * vec3(0.20, 0.19, 0.24); // clouds over; lightning glows softly
        c = mix(c, sqrt(uFogC) * (1.0 + smoothstep(0.03, 0.30, y) * (0.09 * s - 0.09 + (t.a - 0.5) * 0.20)), uMist); float still = 1.0 - uMist * (1.0 - smoothstep(0.10, 0.35, y)); // no brush marks low down in fog, where the land melts into it
        c *= 1.0 + (dot(vec2(0.5) - t.xy, vec2(-0.5, 0.86)) * 0.11 + (t.z - 0.55) * 0.05) * still;
        gl_FragColor = vec4(c, 1.0);
      }`}));return i.frustumCulled=!1,i.renderOrder=-10,i}function zu(i){let e=new Uint32Array(i,0,1)[0],t=JSON.parse(new TextDecoder().decode(new Uint8Array(i,4,e))),n=4+e,s={};for(let r in t){let o=t[r],a=new Int16Array(i,n+o.p,o.n*4),l=new Float32Array(o.n*3),c=o.s/32767;for(let f=0;f<o.n;f++)l[f*3]=a[f*4]*c,l[f*3+1]=a[f*4+1]*c,l[f*3+2]=a[f*4+2]*c;s[r]={n:o.n,pos:l,nrm:new Int8Array(i,n+o.r,o.n*4),col:new Uint8Array(i,n+o.c,o.n*4),idx:new Uint16Array(i,n+o.i,o.t)}}return s}function bt(i){let e=new $n;return e.setAttribute("position",new Sn(i.pos,3)),e.setAttribute("nrm",new Sn(i.nrm,4,!0)),e.setAttribute("col",new Sn(i.col,4,!0)),e.setIndex(new Sn(i.idx,1)),e.computeBoundingSphere(),e}function Vn(i){let e=0,t=0;for(let o of i)e+=o.m.n,t+=o.m.idx.length;let n={n:e,pos:new Float32Array(e*3),nrm:new Int8Array(e*4),col:new Uint8Array(e*4),idx:e>65535?new Uint32Array(t):new Uint16Array(t)},s=0,r=0;for(let{m:o,x:a=0,y:l=0,z:c=0,s:f=1,r:p=0,tint:d=1}of i){let g=Math.cos(p)*f,_=Math.sin(p)*f,y=Math.cos(p),h=Math.sin(p);for(let u=0;u<o.n;u++){let v=s+u,w=o.pos[u*3],S=o.pos[u*3+2],M=o.nrm[u*4],b=o.nrm[u*4+2];n.pos[v*3]=w*g+S*_+a,n.pos[v*3+1]=o.pos[u*3+1]*f+l,n.pos[v*3+2]=S*g-w*_+c,n.nrm[v*4]=M*y+b*h,n.nrm[v*4+1]=o.nrm[u*4+1],n.nrm[v*4+2]=b*y-M*h,n.nrm[v*4+3]=o.nrm[u*4+3];for(let m=0;m<3;m++)n.col[v*4+m]=Math.min(255,o.col[u*4+m]*d);n.col[v*4+3]=o.col[u*4+3]}for(let u=0;u<o.idx.length;u++)n.idx[r+u]=o.idx[u]+s;s+=o.n,r+=o.idx.length}return n}var Ht=480,vt=60,an=4.7,Si=450,tm=8,Jr=205,xr=275,$s=160,em=(i,e)=>(i=(i%Ht+Ht)%Ht,Math.abs(i-Si)<17||Math.abs(i-Jr)<17&&Math.abs(e)<24||Math.abs(i-xr)<14&&e>2&&e<15||Math.abs(i-$s)<14&&Math.abs(e)<9),Ys=Math.PI*2/Ht,nm=[[[15,1,0],[6,3,1]],[[9,2,.6],[4.5,3,2.4]],[[12,2,.5236],[4,5,.5236]]],[mr,gr]=nm[0],_r=i=>{[mr,gr]=nm[i]},Dt=i=>mr[0]*Math.sin(mr[1]*Ys*i+mr[2])+gr[0]*Math.sin(gr[1]*Ys*i+gr[2]),bi=i=>mr[0]*mr[1]*Ys*Math.cos(mr[1]*Ys*i+mr[2])+gr[0]*gr[1]*Ys*Math.cos(gr[1]*Ys*i+gr[2]),vi=i=>()=>(i=i*16807%2147483647,i/2147483647),Qd=(i,e)=>.22*Math.sin(Ys*17*i+e)+.14*Math.sin(Ys*41*i+e*2.3)+.075*Math.sin(Ys*97*i+e*5.1),mn=i=>[1,3,5].map(e=>parseInt(i.slice(e,e+2),16)),jd=mn("#ff9d5c"),im=mn("#c45f40"),$1=mn("#ad4f36"),Z1=mn("#db7a50"),J1=[jd,im,$1,Z1];function nl(i,e,[t,n,s,r]=J1,o=!0,a=[75,52,32,14]){let l=[...a.map(y=>[-y,0,0,t]),[-an-.16,0,.15,t,1],[-an-.03,.02,1.1,t,1],[-an,.05,1.5,r,1],[-an+.14,.13,.55,r,1],[-an+.36,.15,-.1,n,1],[-an+.68,.07,-.32,n,1],[-an+1.15,0,-.04,n,1],[-1.62,.02,.1,n],[-1.42,.02,-.55,n,0,.3],[-1.28,0,-.2,s,0,1],[-.68,0,.2,s,0,1],[-.54,.02,.55,n,0,.3],[-.34,.02,-.1,n],[.34,.02,.1,n],[.54,.02,-.55,n,0,.3],[.68,0,-.2,s,0,1],[1.28,0,.2,s,0,1],[1.42,.02,.55,n,0,.3],[1.62,.02,-.1,n],[an-1.15,0,.04,n,2],[an-.68,.07,.32,n,2],[an-.36,.15,.1,n,2],[an-.14,.13,-.55,r,2],[an,.05,-1.5,r,2],[an+.03,.02,-1.1,t,2],[an+.16,0,-.15,t,2],...a.slice().reverse().map(y=>[y,0,0,t])],c=(e+1)*l.length,f=new Float32Array(c*3),p=new Int8Array(c*4),d=new Uint8Array(c*4),g=[],_=0;for(let y=0;y<=e;y++)for(let h=0;h<l.length;h++,_++){let u=i*vt+y/e*vt,[v,w,S,M,b,m=0]=l[h],E=o?Math.min(1,Math.max(0,(Math.abs((u%Ht+Ht)%Ht-Si)-9.6)/3)):1,A=w*E,P=S*E;f.set([Dt(u)+v+(b?Qd(u,b):0),A,-y/e*vt],_*3);let O=Math.hypot(P,1);if(p.set([-P/O*127,127/O,0,127-32*m],_*4),d.set([M[0],M[1],M[2],255],_*4),y<e&&h<l.length-1){let N=_,I=_+l.length;g.push(N,N+1,I,I,N+1,I+1)}}return{n:c,pos:f,nrm:p,col:d,idx:new Uint16Array(g)}}var Zd=i=>Si+6*Math.sin(i*.03)*Math.min(1,Math.abs(i)/14),Jd=i=>tm+1.4*Math.sin(i*.06+1)*Math.min(1,Math.abs(i)/10);function K1(i){let e=[230,185,145,115,92,75,60,52,45,39,34,29,25,21,18,15,12.5,10,8,6,an+.01,an,3,1.5],t=[...e.map(h=>-h),0,...e.slice().reverse()],n=mn("#c98350"),s=mn("#9c4a30"),r=mn("#3f9fd8"),o=mn("#2f86c6"),a=Zd,l=Jd,c=[],f=[],p=[],d=[],g=(h,u,v,w,S)=>{let M=Math.abs(u)<an+.1&&Math.abs(u)>an-.1;c.push(Dt(h)+u+(M?Qd(h,u<0?1:2):0),v,-(h-420));let b=Math.hypot(1,w);f.push(0,127/b,w/b*127,127),p.push(...S,255)},_=h=>{let u=c.length/3;h.forEach((v,w)=>t.forEach((S,M)=>{if(v(S),w&&M){let b=u+w*t.length+M,m=b-t.length,E=c[b*3+2]<c[m*3+2];d.push(...E?[m-1,m,b-1,m,b,b-1]:[m-1,b-1,m,m,b-1,b])}}))},y=h=>Math.abs(h)<=an;if(i)_([-1,-.6,0,.6,1].map(h=>u=>g(a(u)+h*(l(u)-.1),u,.075,0,Math.abs(h)===1?r:o)));else for(let h of[-1,1])_([[3.6,-.03,0],[2.2,.1,-.1],[1.1,.2,0],[.3,.13,.35],[-.5,-.06,.3]].map(([u,v,w],S)=>M=>g(a(M)+h*(l(M)+u),M,v<0?v:v*(y(M)?.45:1),w*h*(y(M)?.5:1),y(M)?S>2?s:im:S>2?n:jd)));return{n:c.length/3,pos:new Float32Array(c),nrm:new Int8Array(f),col:new Uint8Array(p),idx:new Uint16Array(d)}}function Kd(i,e,t,n,s,r){let o=(t+1)*n,a={n:o,pos:new Float32Array(o*3),nrm:new Int8Array(o*4),col:new Uint8Array(o*4),idx:new Uint16Array(t*(n-1)*6)},l=mn(s),c=mn(r),f=(p,d)=>{let g=Math.min(1,Math.max(0,p/t)),_=i(g),y=i(Math.min(1,g+.01)),h=i(Math.max(0,g-.01)),u=y[0]-h[0],v=y[1]-h[1],w=Math.hypot(u,v)||1,S=-.25+d/(n-1)*(Math.PI+.5),M=e(g,S);return[_[0]-v/w*Math.cos(S)*M,Math.sin(S)*M*.82,_[1]+u/w*Math.cos(S)*M]};for(let p=0,d=0,g=0;p<=t;p++)for(let _=0;_<n;_++,d++){let y=f(p,_),h=f(Math.max(0,p-.3),_),u=f(Math.min(t,p+.3),_),v=f(p,_-.3),w=f(p,_+.3),S=u.map((A,P)=>A-h[P]),M=w.map((A,P)=>A-v[P]),b=[S[1]*M[2]-S[2]*M[1],S[2]*M[0]-S[0]*M[2],S[0]*M[1]-S[1]*M[0]],m=Math.hypot(...b)||1;b=b.map(A=>A/m),b[1]<0&&_>0&&_<n-1&&(b=b.map(A=>-A));let E=Math.min(1,Math.max(0,1.15-y[1]/(e(.5,1.5)*.6)));a.pos.set(y,d*3),a.nrm.set([b[0]*127,b[1]*127,b[2]*127,127-E*45],d*4),a.col.set([...l.map((A,P)=>A+(c[P]-A)*E),255-E*105],d*4),p&&_&&(a.idx.set([d-n-1,d-1,d-n,d-n,d-1,d],g),g+=6)}return a}function Q1(){let i=vi(77),e=[];for(let t=0;t<4;t++)for(let n=-64+i()*5;n<64;n+=6.4+i()*3.6){let s=Zd(n)+((t-1.5)/1.9+(i()-.5)*.12)*(Jd(n)-.6),r=1.5+i()*1.5,o=i()*9,a=(i()-.5)*.22,l=.2+i()*.1,c=Math.abs(n)<36,f=p=>.3*Math.sin((p*2-1)*2.4+o);for(let p of[0,1]){let d=r*(p?.78:1),g=p?-.3-l*.5:0;e.push({m:Kd(_=>[-Math.cos(_*Math.PI)*d+g*.7,f(.5-.5*Math.cos(_*Math.PI))+g],(_,y)=>l*(p?1.05:1)*Math.sqrt(Math.sin(_*Math.PI))*(1-.25*Math.cos(_*Math.PI)**2)*(1+.13*Math.sin(_*9+o)+.08*Math.sin(_*17+y*2+o))+.004,c?11:7,c?6:5,p?"#4fa3d8":"#a3d3ea","#2f7fbd"),x:Dt(s)+n,y:.075,z:-(s-420),r:a})}}for(let t of[-1,1])e.push({m:Kd(n=>{let s=-66+n*132,r=Zd(s)+t*(Jd(s)+.04+.07*Math.sin(s*1.7+t));return[Dt(r)+s,-(r-420)]},(n,s)=>{let r=-66+n*132;return .25*(1+.16*Math.sin(r*2.1+t)+.12*Math.sin(r*3.3+t*2+s)+.06*Math.sin(r*.7))*Math.min(1,(66.3-Math.abs(r))/6)},180,5,"#9fd0e8","#4a92c4"),y:.045});return Vn(e)}function j1(){let i=[];for(let e of[-1,1])for(let t of[-1,1]){let n=tm+.35,s=15,r=Kd(o=>{let a=Si+t*eM(n,s,o);return[Dt(a)+e*(an-.3)+Qd(a,e<0?1:2),-(a-420)]},o=>.36*Math.min(1,o*7+.35,(1-o)*2.2+.1)*(1+.07*Math.sin(o*11+e+t)),18,7,"#cd6847","#c86244");for(let o=3;o<r.nrm.length;o+=4)r.nrm[o]=127,r.col[o]=255;i.push({m:r,y:-.13})}return i}var eM=(i,e,t)=>i+(e-i)*t;function Zr(i,e,t,n=e){let s=vi(i*7919+13),r=[2,3,5].map(_=>[_,s()*6.283,.13/Math.sqrt(_)*(.6+.8*s())]),o=18,a=[[1,-.02,1.4],[.975,.7,.8],[.9,1,.08]],l=[],c=[],f=[],p=[];a.forEach(([_,y,h],u)=>{for(let v=0;v<=o;v++){let w=v/o*Math.PI*2,S=_*r.reduce((b,[m,E,A])=>b+A*Math.sin(m*w+E),1),M=Math.hypot(1,h);if(l.push(Math.cos(w)*S,y*t,Math.sin(w)*S*.8),c.push(Math.cos(w)*h/M*127,127/M,Math.sin(w)*h/M*127,127),f.push(...u<2?n:e,u?255:190),u&&v<o){let b=u*(o+1)+v,m=b-o-1;p.push(m,b,m+1,m+1,b,b+1)}}});let d=l.length/3,g=(a.length-1)*(o+1);l.push(0,t*.92,0),c.push(0,127,0,127),f.push(...e,255);for(let _=0;_<o;_++)p.push(g+_,d,g+_+1);return{n:d+1,pos:new Float32Array(l),nrm:new Int8Array(c),col:new Uint8Array(f),idx:new Uint16Array(p)}}function ef(i,e,t=qs,n=1){if(n>1)return tM(i,e,t,n);let s=i.length,r=new Float32Array(s*12),o=new Float32Array(s*8),a=new Uint16Array(s*6);i.forEach(({name:c,x:f,z:p,s:d},g)=>{let _=t[c]*d,y=e.indexOf(c),h=y%4/4,u=1-(y>>2)/4;[[-1,-1],[1,-1],[1,1],[-1,1]].forEach(([v,w],S)=>{r.set([f+v*_,.02,p+w*_],(g*4+S)*3),o.set([h+(v+1)/8,u-(w+1)/8],(g*4+S)*2)}),a.set([0,2,1,0,3,2].map(v=>v+g*4),g*6)});let l=new $n;return l.setAttribute("position",new Sn(r,3)),l.setAttribute("uv",new Sn(o,2)),l.setIndex(new Sn(a,1)),l.computeBoundingSphere(),l}function tM(i,e,t,n){let s=[],r=[],o=[];for(let{name:l,x:c,z:f,s:p}of i){let d=t[l]*p,g=e.indexOf(l),_=s.length/3,y=d>4?n:1;for(let h=0;h<=y;h++)for(let u=0;u<=y;u++){let v=u/y*2-1,w=h/y*2-1;if(s.push(c+v*d,.02,f+w*d),r.push(g%4/4+(v+1)/8,1-(g>>2)/4-(w+1)/8),u<y&&h<y){let S=_+h*(y+1)+u,M=S+y+1;o.push(S,M,S+1,S+1,M,M+1)}}}let a=new $n;return a.setAttribute("position",new Sn(new Float32Array(s),3)),a.setAttribute("uv",new Sn(new Float32Array(r),2)),a.setIndex(s.length/3>65535?new Sn(new Uint32Array(o),1):new Sn(new Uint16Array(o),1)),a.computeBoundingSphere(),a}function il(i,e){let n=[],s=[],r=[],o=[],a=[30,50,70,90,110,130,155,190,240,320];a.forEach((c,f)=>{for(let p=0;p<=40;p++){let d=p/40*Math.PI*2;if(n.push(Math.sin(d)*c,-.3,-Math.cos(d)*c),s.push(0,127,0,127),r.push(...i,255),f<a.length-1&&p<40){let g=f*41+p,_=g+40+1;o.push(g,g+1,_,_,g+1,_+1)}}});let l=new rt(bt({pos:new Float32Array(n),nrm:new Int8Array(s),col:new Uint8Array(r),idx:new Uint16Array(o)}),e);return l.frustumCulled=!1,l.renderOrder=-8,l}function sm(i,e,t){let n={ground:et({ground:!0,lump:.5}),floor:et({ground:!0,tracks:!0,lump:.5}),dunes:et({round:!0,lump:.55,freq:.085}),stuff:et({lump:.5,freq:.24}),back:et({backdrop:!0,round:!0,lump:.6,freq:.014,haze:.06}),foam:et({foam:!0,round:!0,lump:.6,freq:.3}),shade:Ln(t,.6)};n.shade.depthTest=!1,n.dunes.uniforms.uTint=n.floor.uniforms.uTint=n.ground.uniforms.uTint;let s=new ct;i.add(s);let r=et({water:!0,lump:.5}),o=et({ground:!0,lump:.4}),a=Object.keys(qs),l=[],c=[],f=null,p=mn("#3f97cc"),d=mn("#7cc3e6");for(let M=0;M<Ht/vt;M++){let b=vi(1e3+M*77),m=[],E=[],A=[],P=[],O=[],N=vi(500+M*131),I=(H,de,pe,we,j,Ee,Ie=.25)=>{for(let Oe=0;Oe<12;Oe++){let ie=b()*vt,x=M*vt+ie,ye=de*(pe+(we-pe)*Math.pow(b(),1.4)),fe=j+(Ee-j)*b(),Te=Dt(x)+ye,Se=-ie,Xe=(H.startsWith("gum")?5.5:1.6)*fe;if(!(em(x,ye)||Math.abs(ye)-Math.abs(bi(x))*2<pe-.5||m.some(Bt=>Math.hypot(Bt.x-Te,Bt.z-Se)<Xe+Bt.room))){m.push({n:H,x:Te,z:Se,s:fe,r:(b()-.5)*Ie*2,tint:.94+b()*.1,room:Xe*.6}),qs[H]&&E.push({name:H,x:Te,z:Se,s:fe});return}}},D=()=>b()<.5?-1:1,U=H=>H[Math.floor(b()*H.length)];for(let H of[-1,1])if(N()<.75){let de=N()*vt,pe=M*vt+de,we=H*(34+N()*22),j=.8+N()*.6;if(Math.abs((pe%Ht+Ht)%Ht-Si)<32)continue;let Ee=Dt(pe)+we;m.push({x:Ee,z:-de,room:11*j}),P.push({x:Ee,z:-de,s:j,r:(N()-.5)*.9}),E.push({name:"dune",x:Ee,z:-de,s:j})}for(let H=0;H<13;H++){let de=N()*vt,pe=M*vt+de,we=1.6+N()*N()*5,j=N()<.5?-1:1,Ee=j*(an+3.6+we*1.3+N()*34);if(Math.abs((pe%Ht+Ht)%Ht-Si)<14+we*1.3||Math.abs(Ee)-Math.abs(bi(pe))*we<an+we*1.3)continue;let Ie=[[238,124,68],[255,184,122],[226,112,62],[255,172,104]][Math.floor(N()*4)];A.push({m:Zr(M*20+H,Ie,.15/we),x:Dt(pe)+Ee,z:-de,s:we,r:N()*6})}for(let H=0;H<5;H++){let de=(H+.2+N()*.6)*vt/5,pe=M*vt+de,we=.7+N()*.9,j=(N()-.5)*2*(H%2?9:3.6);em(pe,j)||(O.push({m:Zr(M*9+H+700,p,.06/we,d),x:Dt(pe)+j,z:-de,s:we,r:N()*6,y:.012}),c.push({s:pe,o:j,r:we}))}for(let H=0;H<6;H++)I(U(["gum1","gum2","gum3"]),H%2?1:-1,12,52,.85,1.2);for(let H=0;H<13;H++)I("spinifex",D(),11,34,.8,1.45,3);for(let H=0;H<4;H++)I(U(["rock1","rock2"]),H%2?1:-1,12.8,28,.7,1.7);I("mound",D(),13,26,.9,1.3);for(let H=0;H<26;H++){let de=b()*vt,pe=M*vt+de,we=D(),j=we*(an+.5+b()*b()*6.5),Ee=.12+b()*.24,Ie=b()<.5?[205,98,62]:[240,188,138];Math.abs(pe-Si)<13||m.push({n:"crumb",c:Ie,x:Dt(pe)+j,y:Ee*.25,z:-de,s:Ee,r:b()*6,room:0})}let X=new ct,B=["","Far"].map(H=>{let de=new ct,pe=new rt(bt(Vn([{m:nl(M,H?24:60)},...A,...M===Math.floor(Si/vt)?j1():[]])),n.floor);if(pe.renderOrder=-7,de.add(pe,new rt(bt(Vn(m.filter(we=>we.n).map(({n:we,c:j,...Ee})=>{let Ie=e[we+H];return{...Ee,m:j?{...Ie,col:Ie.col.map((Oe,ie)=>(ie&3)===3?Oe:j[ie&3])}:Ie}}))),n.stuff)),P.length){let we=new rt(bt(Vn(P.map(j=>({...j,m:e["dune"+H]})))),n.dunes);we.renderOrder=-1,de.add(we)}return X.add(de),de}),J=new rt(ef(E,a),n.shade);if(J.renderOrder=-4,X.add(J),M===Math.floor(Si/vt)&&(f=new rt(bt(Q1()),n.foam),f.frustumCulled=!1,X.add(f)),M===Math.floor(Si/vt))for(let H of[!1,!0]){let de=new rt(bt(K1(H)),H?r:n.ground);de.renderOrder=H?-5:-6,X.add(de)}let V=new rt(bt(Vn(O)),o);V.renderOrder=-5,V.visible=!1,X.add(V),s.add(X),l.push({g:X,detail:B,pool:V})}let g=vi(5),_=[];[[-.75,1,1],[-.2,2,.9],[.3,1,1.25],[.62,2,1.25],[1.25,1,.9],[1.9,2,1.1],[2.5,1,1.05],[3.1,2,1],[3.7,1,1.1],[4.35,2,1.2],[4.95,1,.8]].forEach(([M,b,m])=>_.push({m:e["hill"+b],x:Math.sin(M)*265,z:-Math.cos(M)*265,y:5,s:m,r:-M}));let y=new ct;for(let M of _){let b=new rt(bt(Vn([M])),n.back);b.renderOrder=-9,y.add(b)}let h=[];for(let M=0;M<11;M++){let b=M/11*6.283+g()*.3-.2,m=(M%3?30:48)+g()*20;h.push({m:e[M%2?"cloud1":"cloud2"],x:Math.sin(b)*270,y:m,z:-Math.cos(b)*270,s:1.5+g()*1,r:-b})}let u=new rt(bt(Vn(h)),et({backdrop:!0,up:!0,round:!0,lump:.7,freq:.05,haze:.05,glow:.1}));u.frustumCulled=!1;let v=il(jd,n.ground),w=!1,S=!1;return u.renderOrder=-9,s.add(y,u,v),{root:s,ground:n.ground,clouds:u.material,pools:c,foggy(M){S=M,y.visible=u.visible=!M},rainy(M){for(let b of l)b.pool.visible=w||M},update(M,b,m,E=!1,A=!1){let P=E?380:130,O=E?-240:-vt-40,N=E?-360:-vt-18;for(let D=0;D<l.length;D++){let U=A?M-(D+1)*vt:D*vt-M;U-=Math.floor((U+P)/Ht)*Ht;let X=l[D],B=U>62||U<O;X.g.position.z=A?U+vt-M:-(M+U),X.g.visible=w||(S?U<$r+8&&U>N:U<300&&U>N),X.detail[0].visible=w||!B,X.detail[1].visible=w||B}let I=f.parent.position.z-b.z;f.visible=w||(E||A?I>-62&&I<220:I>-220&&I<62),y.position.set(b.x*.85,0,b.z),v.position.set(b.x,0,b.z),u.position.copy(y.position),u.rotation.y=m*.002},showAll(M){w=M,M&&(y.visible=u.visible=!0);for(let b of l)b.pool.visible=M;for(let b of l)b.g.traverse(m=>{m.frustumCulled=!M})}}}var{sin:sl,cos:rl,abs:wi,min:lm,max:nM,floor:ku,PI:tf,hypot:rm}=Math,iM=(i,e,t)=>nM(e,lm(t,i)),cm=mn("#8cc04c"),sM=[cm,mn("#a86d47"),mn("#93593a"),mn("#c18a5c")],um=[[120,178,66],[160,207,92],[110,168,62],[172,214,104]],Kr=[{at:120,side:1},{at:475,side:-1},{at:860,side:1}],Qr=[{at:370,dir:1},{at:590,dir:-1},{at:950,dir:1}],ol=(i,e)=>{let t=wi(((i-e)%Ht+Ht)%Ht);return Math.min(t,Ht-t)},om=(i,e)=>ol(i,Jr)<17&&wi(e)<24||ol(i,xr)<14&&e>2&&e<15||ol(i,$s)<14&&wi(e)<9||Qr.some(t=>ol(i,t.at)<5&&wi(e)<19)||Kr.some(t=>ol(i,t.at)<7&&wi(e)<14),os=(i,e,t)=>{let n=mn(Cs[e]),s=mn(t),r=i.col.slice();for(let o=0;o<r.length;o+=4)wi(r[o]-n[0])+wi(r[o+1]-n[1])+wi(r[o+2]-n[2])<24&&(r[o]=s[0],r[o+1]=s[1],r[o+2]=s[2]);return{...i,col:r}},rM="#f37fb4",oM="#a67be2",aM="#5ea9ee",lM=24,cM=54,uM=150,hM={bloom:["petal",rM,oM,aM,"#ff9d4d"],tulip:["tulip","#ea4a5e","#ffca3c","#f58cc2","#8f6fe0"],toadstool:["toad","#e2382d","#9b62d2","#f08a3c"],daisy:["petalWhite","#fbf3e8","#ffd9ea"]},am=(i,e)=>({...i,col:i.col.map((t,n)=>(n&3)===3?t:e[n&3])});function nf(i,{mats:e,models:t,kinds:n,shadows:s,blue:r,items:o,dark:a,pads:l,humps:c=[],wet:f,ground:p,cut:d}){let g=new ct,_=["","Far","Dot"].map(v=>{let w=v&&"Far",S=new ct,M=new rt(bt(Vn([{m:p(v?24:60)},...typeof l=="function"?l(v):l])),e.floor);if(M.renderOrder=-7,S.add(M),c.length){let b=new rt(bt(Vn(c.map(m=>({...m,m:am(t["dune"+w],um[1])})))),e.dunes);b.renderOrder=-1,S.add(b)}return g.add(S),S}),y=[0,1].map(v=>["","Far","Dot"].map(w=>{let S=new rt(bt(Vn(o.filter(M=>M.n&&-M.z>=vt/2==!!v).map(({n:M,c:b,v:m,away:E,...A})=>({...A,m:b?am(t[M+(w&&"Far")],b):n[M+(w||(E?"Far":""))][m]})))),e.stuff);return g.add(S),S})),h=new rt(ef(a,Object.keys(s),s,d),e.shade);h.renderOrder=-4,g.add(h);let u=new rt(bt(Vn(f)),r);return u.renderOrder=-5,u.visible=!1,g.add(u),i.add(g),{g,detail:_,halves:y,pool:u}}function hm(i,e,t){_r(1);let n=new ct;i.add(n);let s={ground:et({ground:!0,lump:.5}),floor:et({ground:!0,tracks:!0,lump:.5}),dunes:et({round:!0,lump:.55,freq:.085}),stuff:et({lump:.5,freq:.24}),back:et({backdrop:!0,lump:.6,freq:.02,haze:.1}),shade:Ln(t,.6),melt:[0,1,2,3].map(()=>et({lump:.5,freq:.24,melt:!0}))};s.shade.depthTest=!1,s.dunes.uniforms.uTint=s.floor.uniforms.uTint=s.ground.uniforms.uTint;let r=et({ground:!0,lump:.4}),o=[],a=[],l=mn("#3f97cc"),c=mn("#7cc3e6"),f={};for(let w of["daisy","bloom","tulip","wattle","brush","toadstool","tuft","clover","ladybird","can"])for(let S of["","Far","Dot"]){let M=hM[w];f[w+S]=M?M.slice(1).map(b=>os(e[w+S],M[0],b)):[e[w+S]]}for(let w=0;w<Ht/vt;w++){let S=vi(3100+w*91),M=vi(900+w*137),b=[],m=[],E=[],A=[],P=[],O=()=>S()<.5?-1:1,N=(D,U,X,B,J,V,H,de)=>{for(let pe=0;pe<14;pe++){let we=S()*vt,j=w*vt+we,Ee=U*(X+(B-X)*Math.pow(S(),1.35)),Ie=J+(V-J)*S(),Oe=Dt(j)+Ee,ie=-we,x=H*Ie;if(!(om(j,Ee)||wi(Ee)-wi(bi(j))*2<X-.5||b.some(ye=>rm(ye.x-Oe,ye.z-ie)<x+ye.room))){b.push({n:D,away:wi(Ee)>lM,v:ku(S()*f[D].length),x:Oe,z:ie,s:Ie,r:de===void 0?S()*6.28:(S()-.5)*de+(S()<.3?tf:0),tint:.95+S()*.08,room:x*.6}),m.push({name:D,x:Oe,z:ie,s:Ie});return}}};if(w===5){let D=w*vt+26,U=-23,X=Dt(D)+U;b.push({n:"can",v:0,x:X,z:-26,s:1.5,r:.5,tint:1,room:8}),m.push({name:"can",x:X,z:-26,s:1.5})}for(let D of[-1,1])if(M()<.8){let U=M()*vt,X=w*vt+U,B=D*(36+M()*22),J=.8+M()*.6,V=Dt(X)+B;if(b.some(H=>rm(H.x-V,H.z+U)<18))continue;A.push({x:V,z:-U,s:J,r:(M()-.5)*.9,tint:.97+M()*.06}),b.push({x:V,z:-U,room:10*J})}for(let D=0;D<13;D++){let U=M()*vt,X=w*vt+U,B=1.6+M()*M()*5,J=(M()<.5?-1:1)*(an+3.6+B*1.3+M()*34);wi(J)-wi(bi(X))*B<an+B*1.3||E.push({m:Zr(w*20+D+400,um[ku(M()*4)],.15/B),x:Dt(X)+J,z:-U,s:B,r:M()*6})}for(let D=0;D<5;D++){let U=(D+.2+M()*.6)*vt/5,X=w*vt+U,B=.7+M()*.9,J=(M()-.5)*2*(D%2?9:3.6);om(X,J)||(P.push({m:Zr(w*9+D+900,l,.06/B,c),x:Dt(X)+J,z:-U,s:B,r:M()*6,y:.012}),a.push({s:X,o:J,r:B}))}let I=["daisy","bloom","tulip","bloom","wattle","daisy","brush","tulip"];for(let D=0;D<14;D++)N(I[(D*3+w)%8],D%2?1:-1,D<9?12:24,D<9?24:56,.88,1.2,D<9?2.9:3.6,1);for(let D=0;D<2;D++)N("toadstool",D%2?1:-1,13.5,30,.6,1.25,3);for(let D=0;D<8;D++)N("tuft",O(),12.2,38,.8,1.4,1.5);for(let D=0;D<5;D++)N("clover",O(),11.5,24,.75,1.25,1.4,1.4);w%2&&N("ladybird",O(),12,15.5,1.1,1.5,1.4);for(let D=0;D<16;D++){let U=S()*vt,X=w*vt+U,B=O()*(an+.5+S()*S()*5.5),J=.14+S()*.26;b.push({n:"crumb",c:[[214,200,184],[186,170,160],[236,222,200]][ku(S()*3)],x:Dt(X)+B,y:J*.25,z:-U,s:J,r:S()*6,room:0})}o.push(nf(n,{mats:s,models:e,kinds:f,shadows:Fu,blue:r,items:b,dark:m,pads:E,humps:A,wet:P,ground:D=>nl(w,D,sM,!1)}))}_r(0);let p=vi(8),d=new ct,g=18,_=2*tf,y=(w,S,M)=>{let b=[],m=[],E=[],A=[];for(let N=0;N<=4;N++){let I=w+(S-w)*N/4;[[M-2,.2],[M-1.4,0],[M+1.4,0],[M+2,-.6]].forEach(([D,U],X)=>{if(b.push(sl(I)*268,D,-rl(I)*268),m.push(-sl(I)*120,-U*127,rl(I)*120,90),E.push(248,239,225,X?235:190),N&&X){let B=N*4+X,J=B-4;A.push(J-1,B-1,J,J,B-1,B)}})}return{n:b.length/3,pos:new Float32Array(b),nrm:new Int8Array(m),col:new Uint8Array(E),idx:new Uint16Array(A)}};for(let w=0;w<g;w++){let S=_/g,M=-S/2,b=S/2,m=[{m:y(M,b,13)},{m:y(M,b,27)}];for(let A=0;A<6;A++){let P=M+(A+.5)/6*(b-M);m.push({m:e.picket,x:sl(P)*266,z:-rl(P)*266,y:-4+p()*1.2,s:1.95+p()*.1,r:-P+(p()-.5)*.06})}for(let A=0;A<2;A++){let P=M+(A+.5)/2*(b-M),O=238+A%2*11,N=1.85+p()*.45;m.push({m:e.hedge,x:sl(P)*O,z:-rl(P)*O,y:1+p()*2,s:N,r:-P+(p()<.5?tf:0)+(p()-.5)*.12,tint:.92+p()*.1})}let E=new rt(bt(Vn(m)),s.back);E.renderOrder=-9,E.rotation.y=-(w+.5)*S,d.add(E)}let h=[];for(let w=0;w<11;w++){let S=w/11*6.283+p()*.3,M=(w%3?36:54)+p()*20;h.push({m:e[w%2?"cloud1":"cloud2"],x:sl(S)*275,y:M,z:-rl(S)*275,s:1.5+p()*1,r:-S})}let u=new rt(bt(Vn(h)),et({backdrop:!0,up:!0,round:!0,lump:.7,freq:.05,haze:.05,glow:.12}));u.frustumCulled=!1,u.renderOrder=-8.9;let v=il(cm,s.ground);return n.add(d,u,v),sf({root:n,mats:s,chunks:o,pools:a,back:d,clouds:u,plain:v})}function sf({root:i,mats:e,chunks:t,pools:n,back:s,clouds:r,plain:o,sky:a=null}){let l=!1,c=!1,f=.35,p=[null,null];return{root:i,ground:e.ground,clouds:r.material,pools:n,foggy(d){c=d,s.visible=r.visible=!d,a&&d&&(a.visible=!1)},rainy(d){for(let g of t)g.pool.visible=l||d;a&&(a.visible=l||!d)},update(d,g,_,y=!1,h=!1){let u=y?380:130,v=y?-240:-vt-40,w=y?-370:-vt-18;for(let S=0;S<t.length;S++){let M=h?d-(S+1)*vt:S*vt-d;M-=ku((M+u)/Ht)*Ht;let b=t[S],m=M>140||M<v-60?2:M>50||M<v?1:0;b.g.position.z=h?M+vt-d:-(d+M),b.g.visible=l||(c?M<$r+8&&M>w:M<330&&M>w),b.detail.forEach((E,A)=>{E.visible=l||A===m}),b.halves.forEach((E,A)=>{let P=M+(h?1-A:A)*vt/2,O=P>uM||P<v-60?2:P>cM||P<v?1:0,N=P>w+vt/2;if(O!==E.use){let D=lm(O,E.use);E.melt=null,P>0&&wi(O-E.use)===1&&(p[D]&&(p[D].melt=null),p[D]=E,E.melt={p:D,t:_}),E.use=O}let I=E.melt?(_-E.melt.t)/f:1;if((l||!(I>=0&&I<1))&&(E.melt=null),E.forEach((D,U)=>{D.visible=l||U===O&&N,l||(D.material=e.stuff)}),E.melt){let D=E.melt.p,U=iM(O===D?I:1-I,.01,.99);[0,1].forEach(X=>{let B=E[D+X];B.visible=N,B.material=e.melt[D*2+X],B.material.uniforms.uMelt.value=X?-U:U})}})}s.position.set(g.x*.85,0,g.z),o.position.x=g.x,o.position.z=g.z,r.position.copy(s.position),r.rotation.y=_*.002,a&&a.position.copy(s.position)},showAll(d){l=d,d&&t[0].halves[0].forEach((g,_)=>{g.material=e.melt[_]}),d&&(s.visible=r.visible=!0),a&&d&&(a.visible=!0);for(let g of t)g.pool.visible=d;for(let g of[...t.map(_=>_.g),s])g.traverse(_=>{_.frustumCulled=!d})}}}var{sin:as,cos:vr,abs:jr,max:HE,floor:rf,PI:dm,hypot:fm}=Math,dM=mn("#4d8a5c"),fM=[dM,mn("#b0705f"),mn("#965a50"),mn("#c98b74")],pM=["#6cab61","#7cb863","#5c9d5d","#8ac26b","#66a874"].map(mn),mM=[75,62,52,44,37,31,25,20,15,10.5],eo=[{at:120,dir:1},{at:370,dir:-1},{at:590,dir:1},{at:880,dir:-1}],al=[{at:205},{at:685}],to=[{at:450,side:1},{at:812,side:-1},{at:985,side:1}],af=13.8,Hu=(i,e)=>{let t=jr(((i-e)%Ht+Ht)%Ht);return Math.min(t,Ht-t)},gM=$s+af+3,of=(i,e)=>Hu(i,xr)<14&&e>2&&e<15||Hu(i,gM)<25&&jr(e)<14||eo.some(t=>Hu(i,t.at)<6&&jr(e)<20)||to.some(t=>Hu(i,t.at)<7&&e*t.side>0&&jr(e)<26),xM={hibiscus:["hib","#ff7fbe","#a77bf2","#62aef8","#ff7fbe"]};function _M(i,e,t,n){let s=vi(i*6151+7),r=[2,3].map(_=>[_,s()*6.283,.05]),o=t>9?[[1,-.02,1.5],[.93,.8,.7]]:[[1,.1,.9]],a=[],l=[],c=[],f=[],p=e.map(_=>_*.86);o.forEach(([_,y,h],u)=>{for(let v=0;v<=t;v++){let w=v/t*dm*2,S=_*(1+.05*vr(6*w)+r.reduce((b,[m,E,A])=>b+A*as(m*w+E),0)),M=fm(1,h);if(a.push(vr(w)*S,y*n,as(w)*S*.87),l.push(vr(w)*h/M*127,127/M,as(w)*h/M*127,127),c.push(...u||t<10?e:p,u||t<10?255:170),u&&v<t){let b=u*(t+1)+v,m=b-t-1;f.push(m,b,m+1,m+1,b,b+1)}}});let d=a.length/3,g=(o.length-1)*(t+1);a.push(0,n*1.25,0),l.push(0,127,0,127),c.push(...e,255);for(let _=0;_<t;_++)f.push(g+_,d,g+_+1);return{n:d+1,pos:new Float32Array(a),nrm:new Int8Array(l),col:new Uint8Array(c),idx:new Uint16Array(f)}}function pm(i,e,t){_r(2);let n=new ct;i.add(n);let s={ground:et({ground:!0,lump:.5}),floor:et({ground:!0,tracks:!0,lump:.5}),dunes:et({round:!0,lump:.55,freq:.085}),stuff:et({lump:.5,freq:.24}),back:et({backdrop:!0,round:!0,lump:.6,freq:.02,haze:.26}),shade:Ln(t,.6),melt:[0,1,2,3].map(()=>et({lump:.5,freq:.24,melt:!0}))};s.shade.depthTest=!1,s.floor.uniforms.uTint=s.ground.uniforms.uTint;let r=et({ground:!0,lump:.4}),o=[],a=[],l=mn("#3f7fcc"),c=mn("#86a8ea"),f={};for(let v of["fig","fanpalm","treefern","bigleaf","fern","hibiscus","scute"])for(let w of["","Far","Dot"]){let S=xM[v];f[v+w]=S?S.slice(1).map(M=>os(e[v+w],S[0],M)):[e[v+w]]}for(let v=0;v<Ht/vt;v++){let w=vi(5200+v*97),S=vi(1700+v*149),M=[],b=[],m=[],E=()=>w()<.5?-1:1,A=(N,I,D,U,X,B,J,V)=>{for(let H=0;H<14;H++){let de=w()*vt,pe=v*vt+de,we=I*(D+(U-D)*Math.pow(w(),1.3)),j=X+(B-X)*w(),Ee=Dt(pe)+we,Ie=-de,Oe=J*j;if(!(of(pe,we)||jr(we)-jr(bi(pe))*2<D-.5||M.some(ie=>fm(ie.x-Ee,ie.z-Ie)<Oe+ie.room))){M.push({n:N,away:jr(we)>24,v:rf(w()*f[N].length),x:Ee,z:Ie,s:j,r:V===void 0?w()*6.28:(w()-.5)*V,tint:.95+w()*.08,room:Oe*.6}),b.push({name:N,x:Ee,z:Ie,s:j});return}}};for(let N of[-1,1])for(let I=0;I<12;I++){let D=(I+.5+(N>0?.25:-.1))*5,U=v*vt+D,X=N*(11.6+.25*as(I*2.1+v)),B=.98+.26*as(I*1.9+v*2+N);of(U,X)||(M.push({n:"scute",v:0,x:Dt(U)+X,z:-D,s:B,r:-Math.atan(bi(U))+.1*as(I*3.3),tint:.96+.06*as(I*2.7),room:.7}),b.push({name:"scute",x:Dt(U)+X,z:-D,s:B}))}let P=N=>{let I=[],D=N==="Dot"?3:N?5:7,U=N==="Dot"?5:N?6:12;for(let X=0;X<18;X++)for(let B of[-1,1])for(let J=0;J<D;J++){let V=vi(v*5e3+X*40+J*2+(B>0?1:0)+3),H=(X+.25+J%2*.5)*vt/18,de=v*vt+H,pe=1.72+.2*V(),we=B*(7.5+J*3.15+.2*V());I.push({m:_M(X*31+J*7+v,pM[rf(V()*5)],U,.17/pe),x:Dt(de)+we,z:-H,s:pe,r:(V()-.5)*.3})}return I};for(let N=0;N<5;N++){let I=(N+.2+S()*.6)*vt/5,D=v*vt+I,U=.7+S()*.9,X=(S()-.5)*2*3.6;of(D,X)||(m.push({m:Zr(v*9+N+1100,l,.06/U,c),x:Dt(D)+X,z:-I,s:U,r:S()*6,y:.012}),a.push({s:D,o:X,r:U}))}let O=["fig","fanpalm","treefern","fig","fanpalm","treefern","fanpalm"];for(let N=0;N<12;N++)A(O[(N*2+v)%7],N%2?1:-1,N<8?14.4:24,N<8?25:44,.85,1.15,3.3,1.2);for(let N=0;N<4;N++)A("bigleaf",N%2?1:-1,13.8,26,.8,1.15,2.2,1);for(let N=0;N<4;N++)A("hibiscus",N%2?1:-1,13.4,22,.8,1.15,1.7,.9);for(let N=0;N<7;N++)A("fern",E(),13.2,30,.8,1.25,1.4);for(let N=0;N<14;N++){let I=w()*vt,D=v*vt+I,U=E()*(an+.4+w()*w()*4.5),X=.14+w()*.22;M.push({n:"crumb",c:[[214,176,200],[170,140,180],[232,205,214]][rf(w()*3)],x:Dt(D)+U,y:X*.25,z:-I,s:X,r:w()*6,room:0})}o.push(nf(n,{mats:s,models:e,kinds:f,shadows:el,blue:r,items:M,dark:b,pads:P,wet:m,cut:4,ground:N=>nl(v,N,fM,!1,mM)}))}_r(0);let p=vi(15),d=new ct;for(let v=0;v<12;v++){let w=v/12*2*dm+p()*.2-.3,S=.85+p()*.4,M=new rt(bt(e["ridge"+(1+v%2)]),s.back);M.position.set(as(w)*262,-3,-vr(w)*262),M.rotation.y=-w,M.scale.setScalar(S),M.renderOrder=-9,d.add(M)}let g=[],_=[];for(let v=0;v<9;v++){let w=v/9*6.283+p()*.3,S=(v%3?34:56)+p()*18;g.push({m:e[v%2?"cloud1":"cloud2"],x:as(w)*285,y:S,z:-vr(w)*285,s:1.2+p()*.8,r:-w,tint:1})}for(let v of g)v.m={...v.m,col:v.m.col.map((w,S)=>w*[.93,.7,.9,1][S&3])};for(let v=0;v<64;v++){let w=v*2.39996,S=.055+.62*Math.pow(p(),1.5),M=330;_.push({m:e.star,x:as(w)*vr(S)*M,y:as(S)*M,z:-vr(w)*vr(S)*M,s:1.5+p()*1.7,r:-w})}let y=new rt(bt(Vn(g)),et({backdrop:!0,up:!0,round:!0,lump:.7,freq:.05,haze:.05,glow:.1}));y.frustumCulled=!1,y.renderOrder=-8.9;let h=new rt(bt(Vn(_)),et({backdrop:!0,up:!0,round:!0,lump:.4,freq:.3,haze:0,glow:.42}));h.frustumCulled=!1,h.renderOrder=-9.6;let u=il(mn("#3f7d63"),s.ground);return u.position.y=-2.4,n.add(d,y,h,u),sf({root:n,mats:s,chunks:o,pools:a,back:d,clouds:y,plain:u,sky:h})}var ta=["#f3b48e","#fbd3b6","#dc9c70","#bb7a4b","#8d5836","#633f29"],no=["#5d3520","#2b2226","#ecbd55","#cf6a2f","#9a6533","#e9e2d8","#f27fb2","#5a8fe0","#8d5fd0"],so=[null,"#ea3a2c","#f58a1f","#f7c325","#5fb04a","#1fa39b","#3f86dd","#8a5fd0","#f27fb2","#3a3446","#f4eee4"],$i={none:{},bush:{m:"hatBush",over:"top",dye:{hat:1,band:.45}},felt:{m:"hatFelt",over:"top",dye:{felt:1,plait:.45}},cap:{m:"hatCap",over:"top"},pink:{m:"hatPink",over:"top",dye:{pink:1}},dino:{m:"hatDino",over:"all",dye:{dino:1,dinoDark:.7}},astro:{m:"hatAstro",over:"all",dye:{suitWhite:1}},pirate:{m:"hatPirate",over:"top",dye:{pirate:1}},hero:{m:"hatHero",dye:{heroTrim:1}},cow:{m:"hatCow",over:"top",dye:{cowHat:1}},roo:{m:"hatRoo",over:"all",dye:{roo:1,rooLight:1.5}},fire:{m:"hatFire",over:"top",dye:{helmet:1}},cat:{m:"hatCat",over:"all",dye:{cat:1}},shark:{m:"hatShark",over:"all",dye:{sharkSkin:1}},knight:{m:"hatKnight",over:"all",dye:{stripe:1}},wizard:{m:"hatWizard",over:"top",dye:{robe:1}}},jo={short:"hairShort",long:"hairLong",curly:"hairCurly",pigs:"hairPigs",spiky:"hairSpiky",bun:"hairBun",pony:"hairPony",bob:"hairBob",mohawk:"hairMohawk",bald:null},io={tee:{m:"body",arm:["shirt"],dye:{shirt:1}},stripes:{m:"bodyStripes",arm:["shirt"],dye:{shirt:1}},overalls:{m:"bodyOveralls",arm:["shirt"],dye:{shirt:1}},dino:{m:"bodyDino",back:"dino",arm:["dino","dino"],dye:{dino:1,dinoBelly:1.5}},astro:{m:"bodyAstro",back:"pack",arm:["suitWhite","button"],dye:{suitWhite:1}},pirate:{m:"bodyPirate",arm:["stripe"],dye:{stripe:1}},hero:{m:"bodyHero",back:"cape",arm:["hero","heroTrim"],dye:{hero:1}},cow:{m:"bodyCow",arm:["denim"],dye:{denim:1}},roo:{m:"bodyRoo",back:"roo",arm:["roo","roo"],dye:{roo:1,rooLight:1.5}},fire:{m:"bodyFire",arm:["fire","leather"],dye:{fire:1}},cat:{m:"bodyCat",back:"cat",arm:["cat","cat"],dye:{cat:1}},shark:{m:"bodyShark",back:"shark",arm:["sharkSkin","sharkSkin"],dye:{sharkSkin:1}},knight:{m:"bodyKnight",arm:["steel","steelDark"],dye:{button:1}},wizard:{m:"bodyWizard",arm:["robe"],dye:{robe:1}}},ea={pants:{m:"legs"},shorts:{m:"legsShorts",bare:!0},skirt:{m:"legsSkirt",bare:!0,dye:{skirt:1}},dino:{m:"legsPaws",dye:{dino:1}},astro:{m:"legsBoots",paint:{navy:"suitWhite",boot:"panel",cuff:"button"},dye:{navy:1}},pirate:{m:"legsBoots",paint:{navy:"pirate",boot:"boot",cuff:"leather"}},hero:{m:"legsBoots",paint:{navy:"hero",boot:"heroTrim",cuff:"heroTrim"},dye:{navy:1}},cow:{m:"legsBoots",paint:{navy:"denim"},dye:{}},roo:{m:"legsPaws",paint:{dino:"roo"},dye:{dino:1}},fire:{m:"legsBoots",paint:{navy:"fire",boot:"pirate",cuff:"fireBand"},dye:{navy:1}},cat:{m:"legsPaws",paint:{dino:"cat"},dye:{dino:1}},shark:{m:"legsPaws",paint:{dino:"sharkSkin"},dye:{dino:1}},knight:{m:"legsBoots",paint:{navy:"steel",boot:"steelDark",cuff:"steel"}},wizard:{m:"legsRobe",dye:{robe:1}}},na=[{id:"plain",wear:{hat:"bush",top:"tee",legs:"pants"}},{id:"dino"},{id:"astro"},{id:"pirate"},{id:"hero"},{id:"cow"},{id:"fire"},{id:"roo"},{id:"cat"},{id:"shark",price:30},{id:"knight",price:40},{id:"wizard",price:50}].map(i=>({...i,wear:i.wear||{hat:i.id,top:i.id,legs:i.id}})),cf=[{hat:"bush",hair:"short",top:"tee",legs:"pants",skin:0,tint:0,dye:0},{hat:"bush",hair:"short",top:"tee",legs:"pants",skin:0,tint:0,dye:3}],Ps=i=>[1,3,5].map(e=>parseInt(i.slice(e,e+2),16)),lf=i=>i[0]<<16|i[1]<<8|i[2],vM=(i,e)=>Ps(i).map(t=>Math.round(e>1?t+(255-t)*(e-1):t*e));function uf(i){let e={},t=new Map,n=d=>e[d]||(e[d]=bt(i[d])),s={},r=56,o=.76,a=d=>Math.floor((d/o+1)*r/2),l=d=>{if(s[d])return s[d];let{pos:g,idx:_}=i[d],y=s[d]=new Float32Array(r*r).fill(9);for(let h=0;h<_.length;h+=3){let[u,v,w]=[_[h]*3,_[h+1]*3,_[h+2]*3],S=(b,m)=>Math.hypot(g[b]-g[m],g[b+2]-g[m+2]),M=Math.min(24,Math.ceil(Math.max(S(u,v),S(v,w),S(w,u))/(o/r)));for(let b=0;b<=M;b++)for(let m=0;m<=M-b;m++){let E=b/M,A=m/M,P=1-E-A,O=a(g[u]*P+g[v]*E+g[w]*A),N=a(g[u+2]*P+g[v+2]*E+g[w+2]*A);O>=0&&N>=0&&O<r&&N<r&&(y[N*r+O]=Math.min(y[N*r+O],g[u+1]*P+g[v+1]*E+g[w+1]*A))}}return y},c={hatCap:[.455,.47,.34],hatPirate:[.44,.44,.28]},f=(d,g)=>{let _=`${d}<${g}`;if(e[_])return e[_];let y=i[d.slice(0,-3)],h=y.pos.slice(),[u,v,w]=c[g],S=d==="hairBunHat"?1:d==="hairMohawkHat"?.56:v;for(let M=0;M<h.length;M+=3){let b=h[M+1],m=Math.hypot(h[M],h[M+2]);if(!(b<=u))if(m<S){let E=Math.min(1,w/m);h[M]*=E,h[M+2]*=E,h[M+1]=Math.min(b,u+.05)}else h[M+1]=u+.09*Math.tanh((b-u)/.09)}return e[_]=bt({...y,pos:h})},p=(d,g)=>{if(c[g])return f(d,g);let _=`${d}<${g}`;if(e[_])return e[_];let y=l(g),h=i[d].pos.slice();for(let u=0;u<h.length;u+=3){let v=a(h[u]*1.015),w=a(h[u+2]*1.015);if(v<0||w<0||v>=r||w>=r)continue;let S=9;for(let M=-1;M<2;M++)for(let b=-1;b<2;b++)v+M>=0&&w+b>=0&&v+M<r&&w+b<r&&(S=Math.min(S,y[(w+b)*r+v+M]));h[u+1]=Math.min(h[u+1],S-.012)}return e[_]=bt({...i[d],pos:h})};return{get(d,g,_){let y=g?Object.keys(g):[];if(!y.length)return n(d);let h=d+JSON.stringify(g)+(_||""),u=t.get(h);if(u)return u;let v=_?p(d,_):n(d),w=new Map(y.map(M=>[lf(Ps(Cs[M])),g[M]])),S=new Uint8Array(i[c[_]?d.slice(0,-3):d].col);for(let M=0;M<S.length;M+=4){let b=w.get(S[M]<<16|S[M+1]<<8|S[M+2]);b&&(S[M]=b[0],S[M+1]=b[1],S[M+2]=b[2])}return u=new $n,u.setAttribute("position",v.attributes.position),u.setAttribute("nrm",v.attributes.nrm),u.setAttribute("col",new Sn(S,4,!0)),u.setIndex(v.index),u.boundingSphere=v.boundingSphere,t.set(h,u),u}}}var Vu=(i,e)=>{let t={};for(let n in i.paint||{})t[n]=Ps(Cs[i.paint[n]]);if(e)for(let n in i.dye||{})t[n]=vM(e,i.dye[n]);return t},Gu=(i,e)=>{let t=$i[e.hat];return t&&t.m?i.get(t.m,Vu(t,so[e.dye])):null};function ll(i,e,{seated:t=!1}={}){let n=new ct,s=new ct,r=new ct,o=new ct,a=h=>{let u=new rt(i.get("face"),e);return u.frustumCulled=!1,h.add(u),u},l=a(n);n.add(s);let c=a(s);s.add(r,o),r.position.y=.98;let f=a(r),p=a(r),d=a(r),g=a(o),_=[-1,1].map(h=>{let u=a(s);return u.position.set(h*.27,.9,0),u});l.visible=!t,p.scale.set(1.015,1,1.015);let y={root:n,chest:s,head:r,legs:l,arms:_,back:o,hat:d,look:null,kind:null,wear(h,u){y.look=h;let v=io[h.top]||io.tee,w=ea[h.legs]||ea.pants,S=so[h.dye],M=Vu(v,S),b=Ps(ta[h.skin]);c.geometry=i.get(v.m,M),l.geometry=i.get(w.m,w.bare?{...Vu(w,S),skin:b}:Vu(w,S));let[m,E]=v.arm,A=P=>M[P]||Ps(Cs[P]);_.forEach(P=>{P.geometry=i.get("arm",{shirt:A(m),skin:E?A(E):b})}),f.geometry=i.get("face",{skin:b,cheek:b.map((P,O)=>Math.round(P*[.98,.76,.83][O]))}),y.kind=v.back||null,g.visible=!!v.back&&!t,g.visible&&(g.geometry=i.get("back"+v.back[0].toUpperCase()+v.back.slice(1),v.back==="cape"?{}:M),o.position.set(...Y0[v.back])),y.setHat(u?null:Gu(i,h),($i[h.hat]||{}).over,($i[h.hat]||{}).m)},air(h,u){if(!d.visible)return;let v=h>.02;if(d.position.y=.66*h+(v?.025*Math.sin(u*3)*h:0),d.rotation.set(.1*h,0,.1*h*Math.sin(u*2.1)),v===y.up)return;y.up=v;let w=jo[y.look.hair],S=v?null:($i[y.look.hat]||{}).over;p.visible=!!w&&S!=="all",p.visible&&(p.geometry=i.get(S==="top"?w+"Hat":w,{hair:Ps(no[y.look.tint])},S==="top"&&$i[y.look.hat].m))},setHat(h,u,v){y.up=!1,d.visible=!!h,h&&(d.geometry=h);let w=jo[y.look.hair],S=h?u:null;if(p.visible=!!w&&S!=="all",p.visible&&(p.geometry=i.get(S==="top"?w+"Hat":w,{hair:Ps(no[y.look.tint])},S==="top"&&v)),t&&h&&y.open)d.scale.y=1,d.position.y=0;else if(t&&h){let M=h.boundingBox||(h.computeBoundingBox(),h.boundingBox),b=M.max.y>.76?.31/(M.max.y-.45):1;d.scale.y=b,d.position.y=.45*(1-b)}},sway(h,u){g.visible&&(y.kind==="cape"?o.rotation.set(-.02-u*.022-.05*Math.sin(h*9),0,.03*Math.sin(h*5)):y.kind!=="pack"?o.rotation.set(.05*Math.sin(h*7),.28*Math.sin(h*5),0):o.rotation.set(0,0,0))}};return y}var Ei=["surf","dog","flag","cat","pinwheel","balloons","duck","flowers","horns","rockets","teddy","sunnies"].map(i=>({id:i})),ro=100,cl=20,ls=[{id:"teal",c:"#189a93"},{id:"red",c:"#e23a2c"},{id:"yellow",c:"#f6b91d"},{id:"green",c:"#5aa83f"},{id:"blue",c:"#3a7fd8"},{id:"purple",c:"#8a5fd0"},{id:"pink",c:"#f07db0"},{id:"white",c:"#efe8dc"},{id:"flames",c:"#33293f",kind:2},{id:"spots",c:"#7cb944",kind:3},{id:"rainbow",c:"#ffffff",kind:1,price:30},{id:"gold",c:"#f7b91a",kind:4,price:60}];function mm(i,e){let t=(a,l)=>{let c=i.get(a),f=lf(Ps(Cs[l])),p=e[a].col,d=[],g=[],_=c.index.array;for(let y=0;y<_.length;y+=3){let h=_[y]*4;(lf([p[h],p[h+1],p[h+2]])===f?d:g).push(_[y],_[y+1],_[y+2])}return[d,g].map(y=>{let h=new $n;for(let u of["position","nrm","col"])h.setAttribute(u,c.attributes[u]);return h.setIndex(y),h})},[n,s]=t("uteFront","teal"),[r,o]=t("uteBack","tray");return{panels:n,front:s,tray:r,back:o}}function gm(){let i=["teal","tray"].map(t=>{let n=et({lump:.45,freq:.36,paint:!0});return n.userData.own=Ps(Cs[t]).map(s=>s/255),n}),e=t=>{let n=ls.find(r=>r.id===t)||ls[0],s=Ps(n.c).map(r=>r/255);i.forEach((r,o)=>{let a=o===1&&!n.kind,l=a?r.userData.own:s;r.uniforms.uTint.value.set(...l.map((c,f)=>(c/r.userData.own[f])**2)),r.uniforms.uKind.value=a?0:n.kind||0})};return e("teal"),{mats:i,set:e}}var xm="outback-treasure-hunt",hf=()=>11+Math.floor(Math.random()*2),df=()=>21+Math.floor(Math.random()*14),Ke={coins:0,owned:[],looks:cf.map(i=>({...i})),ute:"teal",dry:4,mist:hf(),ride:df(),won:[],toys:[],bare:1,found:0,place:0},yr=(i,e)=>Number.isInteger(i)&&i>=0&&i<e?i:0,yM=(i,e)=>{i=i&&typeof i=="object"?i:{};let t=(n,s)=>Object.prototype.hasOwnProperty.call(s,i[n])?i[n]:e[n];return{hat:t("hat",$i),hair:t("hair",jo),top:t("top",io),legs:t("legs",ea),skin:yr(i.skin,ta.length),tint:yr(i.tint,no.length),dye:i.dye===void 0?e.dye:yr(i.dye,so.length)}};try{let i=JSON.parse(localStorage.getItem(xm));if(i&&typeof i=="object"){Ke.coins=Number.isInteger(i.coins)&&i.coins>=0?Math.min(i.coins,ro):0;let e=[...na,...ls].filter(n=>n.price).map(n=>n.id);Ke.owned=Array.isArray(i.owned)?e.filter(n=>i.owned.includes(n)):[],Ke.found=yr(i.found,3),Ke.place=yr(i.place,Ke.found+1),i.dry!==void 0&&(Ke.dry=yr(i.dry,6)),Number.isInteger(i.mist)&&(Ke.mist=yr(i.mist,13)),Number.isInteger(i.ride)&&(Ke.ride=yr(i.ride,36));let t=n=>Array.isArray(n)?Ei.map(s=>s.id).filter(s=>n.includes(s)):[];Ke.won=t(i.won),Ke.toys=i.bare===1?t(i.toys).filter(n=>Ke.won.includes(n)):[],Ke.looks=cf.map((n,s)=>yM(Array.isArray(i.looks)?i.looks[s]:null,n)),ls.some(n=>n.id===i.ute&&(!n.price||Ke.owned.includes(n.id)))&&(Ke.ute=i.ute)}}catch{}var Wu=0,oo=()=>{clearTimeout(Wu),Wu=0;try{localStorage.setItem(xm,JSON.stringify(Ke))}catch{}},Mr=()=>{Wu||(Wu=setTimeout(oo,1500))};addEventListener("pagehide",oo);document.addEventListener("visibilitychange",()=>{document.hidden&&oo()});var Ft,Zs,ia;function sa(){if(Ft){Ft.state==="suspended"&&Ft.resume();return}let i=window.AudioContext||window.webkitAudioContext;if(!i)return;Ft=new i,Zs=Ft.createGain(),Zs.gain.value=.5,Zs.connect(Ft.destination);let e=Ft.createOscillator(),t=Ft.createOscillator(),n=Ft.createBiquadFilter(),s=Ft.createGain(),r=Ft.createOscillator(),o=Ft.createGain();e.type="sawtooth",e.frequency.value=52,t.type="triangle",t.frequency.value=104,n.type="lowpass",n.frequency.value=260,s.gain.value=0,r.frequency.value=13,o.gain.value=.02,r.connect(o),o.connect(s.gain),e.connect(n),t.connect(n),n.connect(s),s.connect(Zs),e.start(),t.start(),r.start(),ia={o1:e,o2:t,g:s,putt:r,pg:o}}function ff(i,e){if(!Ft)return;let t=Ft.currentTime;ia.g.gain.setTargetAtTime(i?.075:0,t,.2),ia.pg.gain.setTargetAtTime(i?.025:0,t,.2),ia.o1.frequency.setTargetAtTime(50+e*16,t,.12),ia.o2.frequency.setTargetAtTime(100+e*32,t,.12),ia.putt.frequency.setTargetAtTime(12+e*5,t,.12)}function Et(i,e,t,n,s="sine",r=1){if(!Ft)return;let o=Ft.currentTime+e,a=Ft.createOscillator(),l=Ft.createGain();a.type=s,a.frequency.setValueAtTime(i,o),r!==1&&a.frequency.exponentialRampToValueAtTime(i*r,o+t),l.gain.setValueAtTime(1e-4,o),l.gain.exponentialRampToValueAtTime(n,o+.008),l.gain.exponentialRampToValueAtTime(1e-4,o+t),a.connect(l),l.connect(Zs),a.start(o),a.stop(o+t+.02)}var MM=[523,587,659,784,880,1047,1175,1319,1568,1760],qu=i=>{let e=MM[i%10];Et(e,0,.12,.3,"triangle"),Et(e*1.5,.07,.35,.28,"triangle"),Et(e*3,.07,.25,.06)},br=()=>Et(260,0,.12,.16,"sine",2.2),zi=()=>Et(150,0,.12,.2,"sine",.6),Js=()=>{Et(420,0,.09,.3,"triangle",1.5),Et(840,.06,.16,.2,"triangle")},lo=()=>[523,659,784,1047,784,1047,1319].forEach((i,e)=>{Et(i,.18+e*.1,e===6?.6:.16,.24,"triangle"),Et(i/2,.18+e*.1,.16,.12,"square")}),_m=i=>{Ft&&(i?Ft.suspend():Ft.resume())},Xu,ao,pf=()=>{if(!Xu){Xu=Ft.createBuffer(1,Ft.sampleRate,Ft.sampleRate);let e=Xu.getChannelData(0);for(let t=0;t<e.length;t++)e[t]=Math.random()*2-1}let i=Ft.createBufferSource();return i.buffer=Xu,i.loop=!0,i};function ul(i){if(!(!Ft||!ao&&i<.01)){if(!ao){let e=pf(),t=Ft.createBiquadFilter(),n=Ft.createBiquadFilter(),s=Ft.createGain();n.type="highpass",n.frequency.value=700,t.type="lowpass",t.frequency.value=4200,s.gain.value=0,e.connect(n),n.connect(t),t.connect(s),s.connect(Zs),e.start(),ao={g:s,v:0}}Math.abs(i-ao.v)<.02&&(i>0||ao.v===0)||(ao.v=i,ao.g.gain.setTargetAtTime(i*.13,Ft.currentTime,.25))}}function vm(i=1){if(!Ft)return;let e=Ft.currentTime,t=pf(),n=Ft.createBiquadFilter(),s=Ft.createGain();t.playbackRate.value=.5,n.type="lowpass",n.frequency.setValueAtTime(260,e),n.frequency.exponentialRampToValueAtTime(90,e+3),s.gain.setValueAtTime(1e-4,e),[[.18,.75],[.42,.4],[.75,.62],[1.15,.3],[1.5,.42],[2.2,.14],[3.3,1e-4]].forEach(([r,o])=>s.gain.exponentialRampToValueAtTime(Math.max(1e-4,o*i),e+r)),t.connect(n),n.connect(s),s.connect(Zs),t.start(e,Math.random()*.5),t.stop(e+3.4)}function Gn(i,e,t,n,s,r=1){if(!Ft)return;let o=Ft.currentTime+i,a=pf(),l=Ft.createBiquadFilter(),c=Ft.createGain();l.type="bandpass",l.Q.value=r,l.frequency.setValueAtTime(n,o),l.frequency.exponentialRampToValueAtTime(s,o+e),c.gain.setValueAtTime(1e-4,o),c.gain.exponentialRampToValueAtTime(t,o+.015),c.gain.exponentialRampToValueAtTime(1e-4,o+e),a.connect(l),l.connect(c),c.connect(Zs),a.start(o,Math.random()*.5),a.stop(o+e+.02)}var Yu=()=>{Gn(0,.7,.5,1800,500,.7),Gn(.08,.5,.25,3500,1200,.8)},mf=()=>{Et(150,0,.55,.3,"sawtooth",.7),Et(226,.02,.5,.14,"triangle",.7)},gf=()=>{Gn(0,.12,.7,900,300,2),Et(120,0,.14,.4,"triangle",.5),Gn(.14,.08,.4,700,300,2)},xf=()=>{for(let i=0;i<4;i++)Gn(.45+i*.32,.12,.35,650,350,2)},_f=()=>{for(let i=0;i<6;i++)Gn(i*.07,.07,.35,i%2?2600:1700,i%2?1800:2600,5)},ra=()=>{Gn(0,.25,.4,400,1500,3),Et(180,.02,.2,.35,"sine",2.6),Et(520,.2,.12,.25,"triangle",1.5)},co=()=>{Et(440,0,.16,.22,"triangle",.8),Et(330,.15,.3,.22,"triangle",.7)},ym=i=>{for(let e=0;e<i;e++)Et(1500+e*379%900,.06+e*.07,.14,.12,"triangle")},$u=i=>{for(let e=0;e<i;e++)Et(1100-e*60,e*.11,.12,.2,"triangle");Et(1320,i*.11+.05,.4,.25,"triangle"),Et(1980,i*.11+.05,.35,.12)},Zu=()=>{Et(190,0,.6,.12,"sawtooth",1.7),Gn(0,.5,.12,500,900,6)},Ju=()=>[1047,1319,1568,2093,2637,3136].forEach((i,e)=>Et(i,.35+e*.07,.5,.13)),Ku=()=>{Et(300,0,1.1,.25,"triangle",4),Et(303,0,1.1,.15,"sine",4)},Mm=i=>{Et(i?74:86,0,.13,.42,"sine",.55),Gn(0,.06,.1,420,200,1)},Sm=()=>{for(let i=0;i<11;i++)Et(170+i*9,i*.085,.07,.1+i*.018,"triangle",.7)},bm=()=>{Gn(0,.18,.5,700,2600,1.5),[784,988,1175,1568,1976,2349].forEach((i,e)=>Et(i,.04+e*.055,.5,.15,"triangle"))},Sr;function hl(i){if(!(!Ft||!Sr&&i<.02)){if(!Sr){let e=Ft.createOscillator(),t=Ft.createOscillator(),n=Ft.createGain(),s=Ft.createBiquadFilter(),r=Ft.createGain();e.type="sawtooth",e.frequency.value=128,t.frequency.value=7,n.gain.value=9,t.connect(n),n.connect(e.frequency),s.type="lowpass",s.frequency.value=620,r.gain.value=0,e.connect(s),s.connect(r),r.connect(Zs),e.start(),t.start(),Sr={o:e,g:r,v:0}}Math.abs(i-Sr.v)<.015&&(i>0||Sr.v===0)||(Sr.v=i,Sr.g.gain.setTargetAtTime(i*.075,Ft.currentTime,.08),Sr.o.frequency.setTargetAtTime(118+i*52,Ft.currentTime,.1))}}var wm=()=>{Et(190,0,.5,.16,"sawtooth",1.9),Et(196,.02,.5,.12,"triangle",1.9)},oa=()=>[620,740,660,800,700,900].forEach((i,e)=>Et(i,.18+e*.075,.09,.14,"triangle",1.25)),dl=()=>{Et(120,0,.4,.26,"sawtooth",1.8),Et(300,.3,.22,.2,"triangle",.6),Et(180,.46,.25,.22,"triangle",1.7)},Em=()=>Et(900,0,.75,.2,"triangle",.3),vf=()=>Et(330,0,.22,.24,"triangle",2.1),Tm=()=>{Gn(0,.07,.6,1600,500,1),Et(700,0,.09,.3,"triangle",.4)},Qu=()=>{Et(380,0,.35,.2,"sine",1.9),Gn(0,.2,.12,900,2200,1)},ju=()=>{xf(),Et(294,.5,.28,.22,"triangle",1.25),Et(392,.85,.5,.24,"triangle",.85)},Am=()=>{Gn(0,.9,.35,1500,420,1.6),Et(250,0,.6,.12,"sawtooth",.6)},Ks=()=>{Et(210,0,.32,.3,"triangle",2.4),Et(330,.16,.22,.2,"sine",1.7)},yf=(i,e)=>{if(i){Gn(0,2.5,.2*e,130,240,2.5);for(let t=0;t<12;t++)Et(50+t*1.2,.15+t*.17,.15,.15*e,"sawtooth",.85)}else Gn(0,1.7,.14*e,640,230,1.2),Et(420,.1,1.2,.025*e,"sine",.6)},Rm=i=>{Gn(0,.5+.1*i,.1+.07*i,380+90*i,800+260*i,2.2),Et(130+26*i,0,.45+.1*i,.07+.035*i,"sawtooth",1.45)},Cm=()=>{Gn(0,.1,.45,2600,3800,1.5),Gn(.1,1.5,.75,1500,210,.7),Et(210,.1,.55,.3,"sawtooth",.4),Et(105,.12,.7,.3,"triangle",.45)},Mf=i=>Gn(0,.45,.34*i,300,1500,1.1),Pm=()=>{Gn(0,.07,.7,1500,900,.9),Et(520,.05,.12,.2,"triangle",1.6)},Im=()=>{Et(150,0,.7,.13,"sawtooth",1.9),Et(230,.55,.3,.16,"triangle",1.5)},Sf=()=>{Et(880,0,.12,.2,"triangle",1.3),Et(1320,.11,.4,.22,"triangle")};var{min:SM,max:ki,abs:Is,sin:ln,cos:bf,exp:Ef,floor:Lm,atan2:bM,PI:pi}=Math,Ls=(i,e,t)=>i<e?e:i>t?t:i,la=(i,e,t)=>i+(e-i)*t,wf=(i,e)=>1-Ef(-i*e),wr=i=>(i=Ls(i,0,1),i*i*(3-2*i)),uo=(i=0,e=0,t=0)=>new se(i,e,t);function Dm({scene:i,M:e,blob:t,G:n,act:s,X:r,Z:o,seen:a,camera:l,next:c,onward:f,met:p}){let d=new ct;i.add(d);let g=et({lump:.55,freq:.45,round:!0}),_=et({lump:.4,freq:.6,round:!0}),y=(Be,ke,nt)=>{let Ze=new rt(Be,ke);return Ze.frustumCulled=!1,nt.add(Ze),Ze},h=new On(1,1);h.rotateX(-pi/2);let u=Be=>{let ke=y(h,Ln(t,Be),d);return ke.renderOrder=-3,ke.position.y=.07,ke},v=1.3,w=4.5,S=new ct;S.rotation.order="YXZ",S.scale.setScalar(v),d.add(S),y(bt(e.beeBody),g,S);let M=bt(e.beeWing),b=[0,1].map(Be=>{let ke=y(M,_,S);return ke.position.set(Be?-.42:.42,.74,0),ke}),m=u(.95),E=uo(),A=uo(),P=uo(),O=uo(),N=uo(),I=null;function D(Be,ke){let nt=n.mode==="title",Ze=nt?Kr[0]:c(Kr,30);if(S.visible=m.visible=!!Ze&&(nt||Is(Ze.at-n.run)<a()),!S.visible)return I=null,0;(!I||I.b!==Ze)&&(I={b:Ze,lock:null,how:null,t:0,said:!1},E.set(r(Ze.at)+Ze.side*7,5,o(Ze.at+1))),P.copy(E);let _t=Ze.side,ut=Ze.at-n.run,G=(ut-w)/ki(n.speed,4),Lt=3.5,ht=pi,Mt=0,Ce=0;if(nt)O.set(.64+.03*ln(ke*.7),.36+.05*ln(ke*1.9),.5).unproject(l).sub(l.position).normalize().multiplyScalar(17).add(l.position),O.distanceTo(E)>8&&E.copy(O),Lt=7,ht=bM(E.x-l.position.x,E.z-l.position.z)+.35*ln(ke*.8),Mt=.14*ln(ke*2.6);else if(I.how){let ne=I.t+=Be;if(I.how==="fed"&&ne<2.6){let K=ne-I.wait,Pe=ki(n.run+9,Ze.at-14);O.set(r(Pe)+_t*3.2+(K>0?1.7*ln(K*5.2):0),4.4+(K>0?1.4*(1-bf(K*5.2)):0),o(Pe)),Lt=K>0?9:6,Mt=K>0?.4*ln(K*11):0}else if(I.how==="hit"&&ne<1.9){let K=wr(ne/.7),Pe=n.run+w+.2+8.3*K;O.set(r(Pe)+la(I.lock,n.o*.4+3.4*ln(ne*4.4),K),2+2.8*wr(ne/.45)+.6*K*ln(ne*8),o(Pe+1.5*K*bf(ne*4.4))),Lt=60,Mt=.55*ln(ne*4.4+1.5)}else if(I.how==="miss"&&ne<.8){let K=I.lock-n.o;O.set(r(Ze.at)+I.lock+(K<0?-1:1)*ki(0,2.75-Is(K)),1.15,o(Ze.at)),Lt=14,ht=pi+ne*9,Mt=.4*ln(ne*20)}else O.set(r(ki(Ze.at,n.run+16))+_t*26,15,o(ki(Ze.at,n.run+16))),Lt=1.7,ht=_t>0?-pi/2:pi/2}else if(n.riding||!f()||p.has(Ze)){I.lock=null,I.said=!1;let ne=wr((26-ut)/14);O.set(r(Ze.at)+_t*la(6.6,4.6,ne)+.6*ln(ke*3),5+.5*ne+.4*ln(ke*2.3),o(Ze.at+1)),Mt=.3*ne*ln(ke*7)}else if(G>2.5)O.set(r(Ze.at)+_t*(6.4+.9*ln(ke*.9)),5+.45*ln(ke*2),o(Ze.at+1));else if(G>.95){I.said||(I.said=!0,wm());let ne=wr((2.5-G)/.9);O.set(r(Ze.at)+la(_t*6.4,n.o*.7+_t*1.6,ne),5.2+1.7*ne+.25*ln(ke*9),o(Ze.at+1)),Lt=5,Mt=.28*ne*ln(ke*13),Ce=-.25*ne}else{I.lock===null&&(I.lock=Ls(n.o+n.vo*.12,-6.5,6.5),N.copy(E),N.z-=o(Ze.at));let ne=Ls((.95-G)/.95,0,1),K=ne*ne*(2.2-1.2*ne);if(O.set(la(N.x,r(Ze.at)+I.lock,wr(ne*1.15)),la(N.y,2,K),o(Ze.at)+la(N.z,0,ne)),Lt=60,Ce=-.75*ln(SM(1,ne*1.2)*pi),ut<w+.1){let Pe=Is(n.o-I.lock)<2.3?"hit":"miss";p.add(Ze),I.how=Pe,I.t=0,Pe==="hit"?(s.spill(),s.hop(3),n.shock=.9,s.slow(8,.4),s.count("bee")):(s.puffs(O.set(r(Ze.at)+I.lock,.3,o(Ze.at)),7),zi(),s.count("beemiss")),O.copy(E)}}E.lerp(O,wf(Lt,Be));let kt=Ls((E.x-P.x)/ki(Be,.001)*.05,-.6,.6);S.position.copy(E);let Qe=(ht-S.rotation.y)%(2*pi);Qe>pi&&(Qe-=2*pi),Qe<-pi&&(Qe+=2*pi);let De=wf(8,Be);S.rotation.y+=Qe*De,S.rotation.z+=(Mt+kt-S.rotation.z)*De,S.rotation.x+=(Ce-S.rotation.x)*De;let L=.3+.62*ln(ke*47);b[0].rotation.z=L,b[1].rotation.z=pi-L;let T=E.y/Rn[1],$=Ls(4.4-E.y*.3,1.6,3.8);return m.position.x=E.x-Rn[0]*T*.5,m.position.z=E.z-Rn[2]*T*.5,m.scale.set($,1,$),nt?0:Ls(1.15-Is(ut)/34,0,1)*(I.lock!==null&&!I.how?1.4:1)}let U=8,X=1.16,B=1.12,J=new ct;d.add(J);let V=["#f58cc2","#a67be2","#5ea9ee"].map(Be=>bt(os(e.grubSeg,"grub",Be))),H=y(bt(os(e.grubHead,"grub","#f58cc2")),_,J),de=(Be,ke,nt)=>{let Ze=new Di(Be,ke,nt);return Ze.frustumCulled=!1,J.add(Ze),Ze};H.rotation.order="YXZ";let pe=V.map(Be=>de(Be,_,3)),we=de(h,Ln(t,.8),U+1),j=Array.from({length:U+1},(Be,ke)=>({row:ke?pe[ke%3]:null,at:Lm((ke-1)/3),sq:0,v:0,x:0,y:0})),Ee=new en,Ie=new In,Oe=uo(),ie=uo(0,1,0);we.renderOrder=-3,pe.forEach((Be,ke)=>{Be.count=j.filter(nt=>nt.row===Be).length});let x=null,ye=.7;function fe(Be,ke){let nt=n.mode==="title",Ze=nt?null:c(Qr,24);if(J.visible=!!Ze&&Is(Ze.at-n.run)<a(),!J.visible){x=null;return}if(!x||x.g!==Ze){x={g:Ze,o:-8.5,over:null,t:0,shy:0,f:n.f};for(let $ of j)$.sq=$.v=0}let _t=Ze.dir,ut=(n.run-Ze.at)*n.f,G=-ut/ki(n.speed,4);x.f!==n.f&&!(n.turn>0)&&(x.f=n.f,Is(ut)>5&&(x.over=null,x.t=0));let Lt=Qr.indexOf(Ze),ht=0;n.f<0?ht=ut>8||x.o>ye+.4?1.6:0:ut<-9?ht=Ls((ye-x.o)/ki(G-.7,.15),0,2.4):ut>8&&(ht=1.6),x.o+=ht*Be,x.over===null&&ut>-4.6&&(x.over=!n.riding&&_t*n.o<x.o+2&&_t*n.o>x.o-11,x.over||s.count("dodge")),x.over&&x.t===0?ut<-2.2?(n.y=ki(n.y,.75*wr((ut+4.6)/2.4)),n.vy=0,n.nose=.42):(x.t=.001,n.y=ki(n.y,.75),n.vy=6.6,n.nose=0,s.party(1.1),Ks(),oa(),s.count("bounce")):x.t>0&&(x.t+=Be);let Mt=x.over===!1&&ut>-8&&ut<5?ki(0,x.o+2.1-_t*n.o):0;x.shy+=(Mt-x.shy)*wf(14,Be);let Ce=ke*5.2,kt=Ls(ht,0,1),Qe=x.t>0?Ef(-x.t*1.6):0,De=o(Ze.at),L=r(Ze.at);j.forEach(($,ne)=>{let K=x.o-x.shy*Ef(-ne*.5)-(ne?1.36+(ne-1)*X:0)-.1*ln(Ce-ne*.8)*kt,Pe=L+_t*K,Ve=x.over&&ut>-3.4&&ut<2.8&&Is(_t*K-n.o)<1.7?.42*wr((ut+3.4)/1.6):0;$.v+=((Ve-$.sq)*260-$.v*11)*Be,$.sq+=$.v*Be;let ue=Ls($.sq,-.25,.5),ge=De+.45*ln(ne*.75+.6)*(ne?1:0),Ue=.16*ki(0,ln(Ce-ne*.8))*kt+Qe*.3*Is(ln(x.t*13-ne*.7));$.x=Pe,$.y=Ue,Oe.set(B*(1+ue*.55),B*(1-ue),B*(1+ue*.55)),$.row?$.row.setMatrixAt($.at,Ee.compose(A.set(Pe,Ue,ge),Ie.setFromAxisAngle(ie,-_t*pi/2),Oe)):(H.position.set(Pe,Ue,ge),H.scale.copy(Oe)),we.setMatrixAt(ne,Ee.compose(A.set(Pe-.35,.07,ge-.2),Ie.identity(),Oe.set(ne?2.5:2.9,1,ne?2.4:2.8)))});for(let $ of[...pe,we])$.instanceMatrix.needsUpdate=!0;let T=wr((ut+24)/12)*(ut<6?1:0);H.rotation.y=-_t*pi/2*(1-T)+-_t*pi*.92*T,H.rotation.x=.1*ln(ke*2.3)*kt,H.rotation.z=Qe*.25*ln(x.t*12),!(!n.riding||ut<-3||ut>3||x.t)&&(x.t=.001,oa())}let Te=58,Se=["#f58cc2","#5ea9ee","#ffb04a"].map(Be=>bt(os(e.flutter,"flutter",Be))),Xe=bt(e.flutterBody),Bt=[0,1,2].map(Be=>{let ke=new ct,nt=[0,1].map(()=>y(Se[Be%3],_,ke));return y(Xe,_,ke),ke.rotation.order="YXZ",d.add(ke),nt[0].position.x=.05,nt[1].position.x=-.05,{g:ke,w:nt,shade:u(.6)}}),He=(Be,ke)=>{let nt=ln(Be*91.7+ke*47.3)*9301.7;return nt-Lm(nt)};function zt(Be,ke){let nt=n.mode==="title"||n.back?130:8,Ze=Math.ceil((n.s-nt)/Te),_t=ft.uWet.value>0;Bt.forEach((ut,G)=>{let Lt=Ze+((G-Ze)%3+3)%3,ht=(Lt%11+11)%11,Mt=Lt*Te;if(ut.g.visible=ut.shade.visible=!_t&&Is(Mt-n.s)<a(),!ut.g.visible)return;let Ce=ke*.7+ht*2,kt=Lt%2?1:-1,Qe=Dt(Mt)+kt*(8.6+1.2*He(ht,1))+1.7*ln(Ce),De=3.4+1.6*He(ht,2)+.7*ln(Ce*2.1)+.12*ln(ke*15+G),L=-Mt+1.7*bf(Ce*.8),T=.95*Is(ln(ke*8.5+G*1.3))+.12;ut.g.position.set(Qe,De,L),ut.g.rotation.set(.5,Ce*.6+ht,.2*ln(Ce)),ut.g.scale.setScalar(1.15),ut.w[0].rotation.z=T,ut.w[1].rotation.z=pi-T,ut.shade.position.set(Qe-Rn[0]*De*.6,.07,L-Rn[2]*De*.6),ut.shade.scale.set(1.5,1,1.5)})}return{root:d,step(Be,ke){let nt=D(Be,ke);fe(Be,ke),zt(Be,ke),hl(nt)},fresh(){I=x=null,hl(0)},hungry(Be){let ke=I&&!I.how&&!p.has(I.b)&&S.visible?I.b:null,nt=ke?(ke.at-n.run-w)/ki(n.speed,4):9;return nt<Be&&nt>.12?ke:null},feed(Be){I.how="fed",I.t=0,I.wait=Be},mouth(Be){return Be.set(E.x,E.y-.5,E.z)},shift(Be){E.z+=Be},drift(Be){return Qr.forEach((ke,nt)=>{let Ze=ke.at-n.run;Ze<34&&Ze>-5&&(Be=n.plan.grub===nt?Ls(Be,-1,0)*ke.dir:ke.dir*5.6)}),Kr.forEach(ke=>{let nt=ke.at-n.run;nt<24&&nt>-3&&(Be=0)}),Be},showAll(Be){for(let ke of d.children)ke.visible=Be},test:{get fly(){return I},get walk(){return x},bee:S,parts:j,p:E}}}var{min:fl,max:Hi,abs:Qs,sin:nn,cos:cs,exp:Af,floor:Tf,atan2:pl,PI:Vi,random:Wn,hypot:wM}=Math,eh=Ht*2+$s,hs=(i,e,t)=>i<e?e:i>t?t:i,js=(i,e,t)=>i+(e-i)*t,us=(i,e)=>1-Af(-i*e),Ds=i=>(i=hs(i,0,1),i*i*(3-2*i)),Er=(i=0,e=0,t=0)=>new se(i,e,t),Rf=2.1;function Nm({scene:i,M:e,blob:t,sheet:n,geo:s,G:r,act:o,X:a,Z:l,seen:c,camera:f,next:p,onward:d,met:g}){let _=new ct;i.add(_);let y=et({lump:.42,freq:.55,round:!0}),h=et({lump:.5,freq:.13,round:!0}),u=(q,W,Q)=>{let re=new rt(typeof q=="string"?bt(e[q]):q,W);return re.frustumCulled=!1,Q.add(re),re},v=new On(1,1);v.rotateX(-Vi/2);let w=(q,W,Q,re=_)=>{let ce=new Di(q,W,Q);return ce.frustumCulled=!1,re.add(ce),ce},S=q=>{let W=el[q],Q=12,re=new On(W*2,W*2,Q,Q),ce=Object.keys(el).indexOf(q),F=re.attributes.uv;re.rotateX(-Vi/2);for(let le=0;le<F.count;le++)F.setXY(le,(ce%4+F.getX(le))/4,(3-Tf(ce/4)+F.getY(le))/4);let Y=u(re,Ln(n,.6),_);return Y.position.y=.06,Y.renderOrder=-4,Y},M=new en,b=new In,m=new Mi,E=Er(),A=Er(),P=Er(),O=()=>r.mode==="collect"||r.mode==="both",N=(q,W)=>{let Q=nn(q*91.7+W*47.3)*9301.7;return Q-Tf(Q)},I=(q,W,Q,re,ce,F,Y=0,le=0,ve=0)=>q.setMatrixAt(W,M.compose(A.set(Q,re,ce),b.setFromEuler(m.set(Y,le,ve)),E.set(F,F,F))),D=44,U=["#46a04a","#7dc84c"].map(q=>w(bt(os(e.jungleLeaf,"jungle",q)),y,D/2)),X=Array.from({length:D},()=>({t:9,life:1}));function B(q,W,Q,re,ce,F,Y=0){for(let le of X){if(!q)break;if(le.t<le.life)continue;q--;let ve=Wn()*6.283;Object.assign(le,{t:0,life:1.1+Wn()*.8,x:W+(Wn()-.5)*ce,y:Q+(Wn()-.5)*ce*.6,z:re+(Wn()-.5)*2,vx:cs(ve)*F,vy:F*(.3+Wn()*.7),vz:nn(ve)*F+Y,r:Wn()*6,w:(Wn()-.5)*12,k:.32+Wn()*.3,fall:Y?1.5:7})}}function J(q){let W=[0,0];X.forEach((Q,re)=>{if(Q.t+=q,Q.t>=Q.life)return;Q.vy-=Q.fall*q,Q.vx*=Af(-.8*q),Q.x+=Q.vx*q,Q.y=Hi(.1,Q.y+Q.vy*q),Q.z+=Q.vz*q,Q.r+=Q.w*q;let ce=re%2;I(U[ce],W[ce]++,Q.x,Q.y,Q.z,Q.k*fl(1,Q.t*8,(Q.life-Q.t)*4),Q.r,Q.r*.7,Q.r*.4)}),U.forEach((Q,re)=>{Q.count=W[re],Q.visible=W[re]>0,Q.instanceMatrix.needsUpdate=!0})}let V={p:0,swell:0,wind:0},H=null;function de(q){let W=V.p%1;V.p+=q/6.8;let Q=V.p%1,re=Q<.42?Ds(Q/.42):1-Ds((Q-.5)/.42),ce=eh-r.run,F=r.mode==="title"?.35:Ds((170-ce)/95),Y=r.mode==="title"?.35:.35+.65*Ds((190-ce)/150);!(H&&H.big>0)&&Lt.wake<.2&&(Q<W&&yf(!0,Y),W<.5&&Q>=.5&&yf(!1,Y));let le=H?H.big:0;V.swell+=(le-V.swell)*us(le>V.swell?3:9,q),V.wind+=((H?H.wind:0)-V.wind)*us(H&&H.wind>0?14:3,q),ft.uHeave.value.set((.75+1.75*re)*(1-.8*F)+1.5*V.swell,0,.0028,V.wind*(1+.16*nn(ft.uTime.value*26)))}let pe=1.12,we=-1.7,j=(q,W)=>{let Q=new ct,re=new ct;_.add(Q),Q.scale.setScalar(q),Q.add(re),u(bt(W?W(e.walker):e.walker),y,re);let ce=new ct;ce.position.set(0,2.9,.93),re.add(ce);let F=u("walkerEyes",y,ce),Y=u("walkerLids",y,ce),le=[-.5,.5].map(ze=>{let Me=u("walkerLeg",y,Q);return Me.position.x=ze,Me}),ve=[-1,1].map(ze=>{let Me=u(bt(W?W(e.walkerArm):e.walkerArm),y,re);return Me.position.set(ze*.82,2.95,.15),Me.rotation.y=ze<0?Vi:0,Me});return{g:Q,body:re,eyes:F,lids:Y,legs:le,arms:ve,size:q,shade:S("walker"),up:0,vu:0,eye:0,raise:[0,0]}},Ee=q=>{let W=q.col.slice();for(let Q=0;Q<W.length;Q+=4){let[re,ce,F]=[W[Q],W[Q+1],W[Q+2]];if(ce>re*1.15&&ce>110){let Y=hs((re-40)/75,0,1);W[Q]=js(214,255,Y),W[Q+1]=js(96,146,Y),W[Q+2]=js(190,214,Y)}}return{...q,col:W}},Ie=j(pe,null),Oe=j(.52,Ee),ie=null;function x(q,W,Q,re,ce,F,Y,le,ve,ze,Me){q.vu+=(((le?1:0)-q.up)*150-q.vu*11)*ve,q.up+=q.vu*ve,q.eye+=((le?1:0)-q.eye)*us(11,ve);let Ye=hs(q.vu*.035,-.12,.12),Tt=nn(ze*.9+q.size*9)>.985?.1:1;q.g.position.set(W,re,Q),q.g.rotation.y=ce,q.body.position.y=q.up+.1*Qs(nn(Y))*F,q.body.rotation.z=.09*nn(Y)*F+.02*nn(ze*1.1),q.body.scale.set(1-Ye*.5,1+Ye,1-Ye*.5),q.eyes.visible=q.eye>.15,q.eyes.scale.set(1,Hi(.12,q.eye*Tt),1),q.lids.visible=!q.eyes.visible,q.legs.forEach((_e,Ae)=>{let Rt=Y+Ae*Vi;_e.position.y=q.up+Hi(0,cs(Rt))*.22*F,_e.rotation.x=nn(Rt)*.55*F,_e.visible=q.up>.05}),q.arms.forEach((_e,Ae)=>{let Rt=Me&&Me[0]===(Ae?1:-1)?Me[1]:0;q.raise[Ae]+=(Rt-q.raise[Ae])*us(12,ve),_e.rotation.z=-1.25+.25*nn(Y+Ae*Vi)*F+q.raise[Ae]}),q.shade.position.set(W,.06,Q),q.shade.scale.setScalar(q.size*(1-fl(.5,re*.08)))}function ye(q,W){let Q=r.mode==="title"?null:p(eo,26),re=!!Q&&Qs(Q.at-r.run)<c();for(let Yt of[Ie,Oe])Yt.g.visible=Yt.shade.visible=re;if(!re){ie=null;return}if(!ie||ie.g!==Q){ie={g:Q,o:-11,y:0,vy:0,how:null,five:!1,said:!1,stride:0,f:r.f,low:0};for(let Yt of[Ie,Oe])Yt.up=Yt.vu=Yt.eye=0}let ce=Q.dir,F=(r.run-Q.at)*r.f,Y=-F/Hi(r.speed,4),le=F>-54||ie.said;le&&!ie.said&&(ie.said=!0,Im()),ie.f!==r.f&&!(r.turn>0)&&(ie.f=r.f,Qs(F)>7&&(ie.how=null,ie.five=!1));let ve=0;Ie.up>.8&&(ve=r.f<0||F>6?ie.o<12.5?2.4:0:F<-6.5?hs((we-ie.o)/Hi(Y-.6,.15),0,3.6):0),ie.o+=ve*q,ie.stride+=(2+ve*2.2)*q*(ve>.05?1:0);let ze=ce*r.o>ie.o+2.3||ce*r.o<ie.o-5.6,Me=d()&&!r.riding&&!g.has(Q);!ie.how&&F>-7&&(ie.how=!ze&&Me?"hop":"pass",ie.how==="hop"?(ie.vy=13,Ks(),o.count("treehop")):Me&&!ie.five&&o.count("dodge"),ze||g.add(Q)),(ie.vy||ie.y>0)&&(ie.vy-=25*q,ie.y+=ie.vy*q,ie.y<=0&&(ie.y=ie.vy=0,Ie.vu-=5,Oe.vu-=5,zi())),ie.how==="hop"&&!ie.low&&F>-2.4&&(ie.low=1,B(12,a(Q.at)+r.o,3.4,l(Q.at),3,3),o.spill(),r.shock=.8,oa()),ie.five&&!ie.done&&F>-.8&&(ie.done=!0,o.hand(P),B(9,P.x,P.y,P.z,.8,3.4),Pm(),o.treat(P,3),o.party(1.1),Ie.vu+=6,Oe.vu+=7);let Ye=hs(ve,0,1),Tt=Ds((F+26)/16)*(F<5?1:0),_e=ce*js(.95,.12,Tt)*(Ye||Tt?1:.3),Ae=ze&&F<1.6&&Y<2.6&&!r.riding,Rt=Ae?[ce,ie.five&&F>-3.4?.36:1.15+.12*nn(W*8)]:F>0&&F<14?[ce,1.7+.35*nn(W*9)]:null,lt=a(Q.at)+ce*ie.o,mt=l(Q.at);x(Ie,lt,mt,ie.y,_e,Ye,ie.stride,le,q,W,Rt);let At=ie.o-3.5,Vt=ie.o>-10.9?Ye:0;x(Oe,a(Q.at)+ce*At,mt+1.1,ie.y*.8+.22*Qs(nn(ie.stride*1.9))*Vt,_e,Vt,ie.stride*1.9,le&&F>-48,q,W+1,F>-20&&F<14?[ce,1.6+.4*nn(W*11)]:null)}let fe=[Er(),Er(),Er(),Er()],Te=new ct;_.add(Te),u("crocTail",et({lump:.5,freq:.3,round:!0,neck:fe}),Te);let Se=9,Xe=w(v,Ln(t,.62),Se);Xe.renderOrder=-3;let Bt=17.5,He=null,zt=Er();function Be(q,W){let Q=r.mode==="title"?null:p(to,26),re=!!Q&&Qs(Q.at-r.run)<c();if(Te.visible=Xe.visible=re,!re){He=null;return}(!He||He.q!==Q)&&(He={q:Q,how:null,phi:1.1,h:1.2,jump:!1,n:0});let ce=Q.side,F=(r.run-Q.at)*r.f,Y=-F/Hi(r.speed,4),le=d()&&!He.how&&!g.has(Q),ve=.55,ze=17.8;He.jump&&le&&o.hang(Y);let Me=(He.how?-1:1)*(1.1+.1*nn(W*1.3)),Ye=1.1+.45*nn(W*1.9),Tt=4,_e=3.2,Ae=ce*r.o>-1.7;if(le&&Y<3.6&&Y>ve){let At=(3.6-Y)*2.75;Me=1-.42*(.5-.5*cs(At)),Ye=5+.5*nn(At),_e=6.4,Tt=7;let Vt=Tf(At/Vi);Vt>He.n&&(He.n=Vt,Vt%2&&Mf(.5))}else if((le||He.how)&&Y<=ve&&Y>-ve){He.sung||(He.sung=!0,Mf(1));let At=(ve-Y)/(2*ve);Me=js(1,-1,Ds(At)),Ye=js(4.4,r.riding?.9:O()&&(Ae||He.jump)?2.75:1.35,Ds(At*2.6)),_e=4.6,Tt=40}le&&r.riding&&Y<.36&&(He.leap||(He.leap=!0,o.hop(6.6))),le&&Y<.03&&(g.add(Q),r.riding?He.how="over":He.jump?(He.how="over",o.mateHead(P),o.treat(P.setY(P.y-1),3),o.party(1.2),o.count("over")):Ae?(He.how="swish",r.whirl=1.5,o.spill(),o.hop(4.6),o.slow(5,1),r.shock=1.3,Ks(),Ku(),o.count("swish")):(He.how="miss",o.count("missed")));let Rt=us(Tt,q);He.phi+=(Me-He.phi)*Rt,He.h+=(Ye-He.h)*Rt,He.arch=(He.arch??_e)+(_e-(He.arch??_e))*us(Tt,q);let lt=He.phi,mt=.1*nn(W*2.1);Te.position.set(a(Q.at)+ce*Bt,0,l(Q.at)),Te.rotation.y=ce*Vi/2,fe[0].set(0,-.2,0),fe[1].set(ce*nn(lt*.35)*ze*.3,He.arch,-cs(lt*.35)*ze*.3),fe[2].set(ce*nn(lt*.75+mt)*ze*.72,He.arch*.75+He.h*.4,-cs(lt*.75+mt)*ze*.72),fe[3].set(ce*nn(lt)*ze,He.h,-cs(lt)*ze);for(let At=0;At<Se;At++){let Vt=(At+.5)/Se,Yt=1-Vt;zt.set(0,0,0).addScaledVector(fe[0],Yt*Yt*Yt).addScaledVector(fe[1],3*Yt*Yt*Vt).addScaledVector(fe[2],3*Yt*Vt*Vt).addScaledVector(fe[3],Vt*Vt*Vt);let sn=Te.position.x+ce*zt.z,Ot=Te.position.z-ce*zt.x,cn=zt.y/Rn[1],Pn=js(4.2,2,Vt)*(1+zt.y*.05);Xe.setMatrixAt(At,M.compose(A.set(sn-Rn[0]*cn*.6,.075,Ot-Rn[2]*cn*.6),b.identity(),E.set(Pn,1,Pn)))}Xe.instanceMatrix.needsUpdate=!0}let ke=new ct;_.add(ke);let nt=[[-1.1,.9,1],[1.2,.5,.85],[.1,-.6,1.1],[.2,1.9,.7]].map(([q,W,Q])=>{let re=u("curl",et({lump:.4,freq:.6,round:!0,glow:.16}),ke);return re.position.set(q,W,0),re.scale.setScalar(Q),re}),Ze=u(v,Ln(t,.7),_);Ze.renderOrder=-3,Ze.position.y=.07;let _t=u(s.hatBush,y,_),ut={t:9};function G(q,W){let Q=r.mode==="title"?null:p(al,24);if(_t.visible=ut.t<2,_t.visible){let ze=ut.t+=q,Me=fl(1,ze/1.7);_t.position.set(ut.x+ut.s*4.5*Me,ut.y+5.5*ze-2.2*ze*ze,ut.z+(4+9*ze)*ze),_t.rotation.set(ze*5,ze*7,ze*3),_t.scale.setScalar(fl(1,(2-ze)*4))}if(!Q||Qs(Q.at-r.run)>110){H=null,ke.visible=Ze.visible=!1;return}(!H||H.q!==Q)&&(H={q:Q,n:0,big:0,wind:0,how:null,held:!1,lock:null,t:0});let re=H,ce=(Q.at-r.run)/Hi(r.speed,4);if(d()&&!re.how&&!g.has(Q)){for(let[ze,Me,Ye]of[[1,5,.35],[2,3.9,.65],[3,2.8,1]])ce<Me&&re.n<ze&&(re.n=ze,re.big=Ye,re.wind=-.35*ze,Rm(ze));ce<1.55&&re.n===3&&(re.n=4,re.big=0,re.wind=1.5,re.t=0,r.quake=1,Cm(),K.wake=3,re.lock=hs(r.o+r.vo*.15,-6,6)),re.n<4&&re.n>1&&Wn()<q*9*re.n&&B(1,a(r.run+8)+(Wn()-.5)*22,2+Wn()*4,l(r.run+4+Wn()*16),1,.6,-13),re.n===4&&ce<.02&&(re.how=r.riding?"pass":Qs(r.o-re.lock)>2.7?"miss":re.held?"held":"blown",g.add(Q),re.how==="held"?(o.mateHead(P),o.treat(P.setY(P.y+.8),3),o.party(1.2),oa(),o.count("held")):re.how==="blown"?(o.mateHead(P),r.shock=1.4,o.slow(5,.9),B(8,P.x,P.y,P.z,2,3),co(),r.hat?(_t.geometry=s[r.hat],Object.assign(ut,{t:0,x:P.x,y:P.y,z:P.z,s:r.o>0?-1:1}),r.hat=null,r.lost=!0,o.count("hat")):o.count("blown")):o.count("miss"))}else!re.how&&re.n<4&&(re.n=0,re.big=re.wind=0);if(re.n===4&&(re.t+=q,re.wind=1.5*Af(-Hi(0,re.t-.9)*2.4),re.t<1.5)){for(let ze=0;ze<2;ze++)if(Wn()<.55){let Me=34+Wn()*14;B(1,a(r.run+Me)+(Wn()-.5)*26,1+Wn()*5,l(r.run+Me),1,1.2,30+Wn()*10)}}let Y=re.n===4?re.how?re.t0=(re.t0??0)-q*34:ce*(Hi(r.speed,4)+24):99;if(ke.visible=Ze.visible=re.n===4&&Y>-22&&Y<60&&re.lock!==null,!ke.visible)return;let le=r.run+Y,ve=fl(1,re.t*5);ke.position.set(a(le)+re.lock,1.75+.15*nn(W*17),l(le)),ke.scale.setScalar(1.25*ve),nt.forEach((ze,Me)=>{ze.rotation.z=-W*(9+Me*2)+Me}),Ze.position.x=ke.position.x,Ze.position.z=ke.position.z,Ze.scale.set(5*ve,1,3.4*ve),Wn()<q*26&&B(1,ke.position.x,1.6,ke.position.z,3,2,20)}let Lt={wake:0,look:[0,0],lids:[.42,.42]},ht=new ct;_.add(ht);let Mt=u("crocFace",h,ht),Ce=u("crocFaceFar",h,ht),kt=S("crocFace"),Qe=.46,De=et({lump:.18,freq:.3,round:!0,glow:.06}),L=[-5.1,5.1].map(q=>{let W=new ct;W.position.set(q,6.7,-4.6),ht.add(W);let Q=u("crocEye",De,W),re=u("crocLid",h,W);return Q.rotation.order="YXZ",{g:W,ball:Q,lid:re,open:0,v:0}}),T=w(bt(e.zed),et({lump:.4,freq:.6,round:!0,glow:.22}),3);function $(q,W){let Q=eh-r.run,re=r.mode!=="title"&&Q<c();if(ht.visible=kt.visible=T.visible=re,!re){Lt.wake=0;return}let ce=a(eh),F=l(eh)-af,Y=r.chestT||0,le=r.stage;Mt.visible=Q<90,Ce.visible=!Mt.visible,ht.position.set(ce,0,F),kt.position.set(ce,.06,F),ht.scale.set(1,1+.018*nn(V.p*2*Vi-.6),1);let ve=0,ze=0;if(le==="go")ve=Q<46&&Q>27?.34:0;else if(le==="chest")ve=Y>2&&Y%4>2.9?.3:0;else if(le==="open")ve=Y<.8?0:1,Y>2.05&&Y<2.4&&(ve=0),Y>.8&&Y<.8+q*1.5&&Zu(),Y>2.05&&Y<2.05+q*1.5&&Sf();else if(le==="end"){let Ye=(Y+.6)%5;ve=Ye>4.4&&Ye<4.7?0:.85,Ye>4.4&&Ye-q<=4.4&&Sf()}else le==="leap"&&(ve=Y<2.7?1:0,ze=Y<2.6?1:0);let Me=le==="open"?Y>.7:le==="end"||le==="leap"&&Y<2.7;Lt.wake+=((Me?1:0)-Lt.wake)*us(5,q),le==="open"&&Y>.6&&!Lt.told&&(Lt.told=!0,K.wake=6),le==="go"&&(Lt.told=!1),P.set(a(r.run)+r.o,1.6,l(r.run)),L.forEach((Ye,Tt)=>{let _e=Tt?ve:ze;Ye.v+=((_e-Ye.open)*190-Ye.v*22)*q,Ye.open+=Ye.v*q,Ye.lid.rotation.x=js(Qe,-.72,hs(Ye.open,0,1.1));let Ae=P.x-(ce+Ye.g.position.x),Rt=P.y-6.7,lt=P.z-(F-4.6),mt=hs(pl(Ae,lt),-.45,.45),At=hs(-pl(Rt,wM(Ae,lt)),-.2,.26),Vt=us(6,q);Ye.ball.rotation.y+=(mt-Ye.ball.rotation.y)*Vt,Ye.ball.rotation.x+=(At-Ye.ball.rotation.x)*Vt});for(let Ye=0;Ye<3;Ye++){let Tt=(W/5.4+Ye/3)%1,_e=Ds(Tt*5)*Ds((1-Tt)*4)*(1-Lt.wake)*(.8+1.7*Tt);I(T,Ye,ce+8.6+3.2*Tt+.7*nn(Tt*9+Ye),9.4+9*Tt,F-3+2*Tt,_e,0,.25*nn(W+Ye),.22*nn(W*1.4+Ye*2))}T.instanceMatrix.needsUpdate=!0}let ne=et({backdrop:!0,up:!0,round:!0,lump:.28,freq:.3,haze:0,glow:.24}),K={wake:0,next:9,az:0,snap:!0},Pe=new ct;_.add(Pe);let Ve=["moonCat","moonShut","moonOpen","moonTail"].map(q=>{let W=u(q,ne,Pe);return W.renderOrder=-9.5,W}),[,ue,ge,Ue]=Ve;Ue.position.set(3.3,-2.3,1.7);function Je(q,W){Pe.visible=ft.uStorm.value<.3&&!ft.uMist.value,f.getWorldDirection(P);let Q=pl(P.x,-P.z),re=.108;r.mode==="title"?(P.set(.485,.585,.5).unproject(f).sub(f.position).normalize(),Q=pl(P.x,-P.z),re=Math.asin(P.y),K.snap=!0):r.stage==="end"?(P.set(.5,.52,.5).unproject(f).sub(f.position).normalize(),Q=pl(P.x,-P.z),re=Math.asin(P.y)):Q+=.17;let ce=(Q-K.az)%(2*Vi);ce>Vi&&(ce-=2*Vi),ce<-Vi&&(ce+=2*Vi),K.az+=K.snap?ce:hs(ce,-.5,.5)*us(r.back?3:1.7,q)+(ce-hs(ce,-.5,.5))*us(4,q),K.el=K.snap?re:js(K.el,re,us(1,q)),r.mode!=="title"&&(K.snap=!1),Pe.position.set(f.position.x+nn(K.az)*cs(K.el)*300,f.position.y+nn(K.el)*300,f.position.z-cs(K.az)*cs(K.el)*300),Pe.rotation.set(0,-K.az,.02*nn(W*.5));let F=.012*nn(W*1.15),Y=r.mode==="title"?3.5:4.5;Pe.scale.set(Y*(1-F*.4),Y*(1+F),Y),ft.uSunDir.value.set(nn(K.az),.13,-cs(K.az)).normalize(),K.wake=Hi(0,K.wake-q),(K.next-=q)<0&&(K.next=13+Wn()*10,K.wake=Hi(K.wake,1.8));let le=K.wake>0;ge.visible=le,ue.visible=!le,Ue.rotation.z=(le?.26:.13)*nn(W*(le?2.6:1.2))}let z=24,xe=3.4,he=w(bt(e.crumbFar),et({lump:.4,freq:.6,round:!0,glow:.62,tint:[1,.8,.3]}),z);function Ne(q){if(he.visible=ft.uWet.value===0,!he.visible)return;let W=Math.ceil((r.s-(r.mode==="title"||r.back?72:8))/xe);for(let Q=0;Q<z;Q++){let re=W+((Q-W)%z+z)%z,ce=(re%141+141)%141,F=re*xe,Y=q*(.5+.3*N(ce,3))+ce,le=Dt(F)+(ce%2?1:-1)*(6.4+5*N(ce,1))+1.3*nn(Y),ve=Ds((Qs(F-r.s)<72?72-Qs(F-r.s):0)/14);I(he,Q,le,1.2+2.6*N(ce,2)+.6*nn(Y*1.7),-F+1.2*cs(Y*.9),(.2+.09*nn(q*2.2+ce*2))*ve)}he.instanceMatrix.needsUpdate=!0}function Le(){if(!d()||r.stage!=="go"||!O()||r.riding)return null;let q=Hi(r.speed,4);if(He&&!He.how&&!He.jump&&!g.has(He.q)&&Te.visible){let W=(He.q.at-r.run)/q;if(W<1.7&&W>.08&&He.q.side*r.o>-2.4)return{kind:"jump",tb:W}}if(H&&!H.how&&!H.held&&!g.has(H.q)&&H.n>2)return{kind:"hold"};if(ie&&!ie.how&&!ie.five&&!g.has(ie.g)){let W=r.run-ie.g.at,Q=-W/q;if(Q<2.2&&Q>.1&&ie.g.dir*r.o>ie.o+2.3)return{kind:"five"}}return null}function Ge(){let q=Le();return q?(o.count("fed"),q.kind==="jump"?(He.jump=!0,o.leap(Hi(0,q.tb-.45)),"jump"):q.kind==="hold"?(H.held=!0,dl(),"hold"):(ie.five=!0,g.add(ie.g),Qu(),"five")):!1}return{root:_,step(q,W){de(q),ye(q,W),Be(q,W),G(q,W),$(q,W),Je(q,W),Ne(W),J(q)},fresh(){ie=He=H=null,ut.t=9,_t.visible=!1;for(let q of X)q.t=9;for(let q of L)q.open=q.v=0;Lt.wake=0,K.snap=!0,K.wake=0,V.swell=V.wind=0,_.visible=r.place===2,r.place!==2&&(ft.uHeave.value.set(0,0,0,0),ft.uSunDir.value.copy(tl))},shift(q){for(let W of X)W.z+=q;ut.z+=q},meal:Le,press:Ge,get five(){let q=Le();return q&&q.kind==="five"||ie&&ie.five&&r.run-ie.g.at<.8?-ie.g.dir:0},get holding(){return!!H&&H.held&&!H.how},drift(q){return eo.forEach(W=>{let Q=W.at-r.run;Q<36&&Q>-5&&(q=W.dir*1.5)}),to.forEach(W=>{let Q=W.at-r.run;Q<32&&Q>-4&&(q=W.side*1.2)}),al.forEach(W=>{let Q=W.at-r.run;Q<30&&Q>-4&&(q=0)}),q},coinAt(q){let W=eo.find(re=>q>re.at-28&&q<re.at+10);if(W)return W.dir*3.6;let Q=to.find(re=>q>re.at-28&&q<re.at+9);return Q?-Q.side*3.6:0},showAll(q){for(let W of _.children)W.visible=q;q&&(_.visible=ge.visible=ue.visible=!0)},test:{get walk(){return ie},get lash(){return He},get blow(){return H},face:Lt,moon:K,mum:Ie,kid:Oe,tail:Te,head:ht,eyes:L,cat:Pe,lungs:V,leaves:X,puff:ke,hat:_t}}}var zn=Ht*2+$s,ho=[{at:Jr,side:-1},{at:Jr+Ht,side:1}],Rr=[{at:Si,sharks:1},{at:Si+Ht,sharks:2}],ca=[{at:xr},{at:xr+Ht}],EM=["hatBush","hatCap","hatPink"];var Pf=i=>i.place?[]:Rr,Um=zn-8.5,th=1.7,Fm=1,TM=8.5,ml=2.5,Om=5,{min:Tr,max:Kn,abs:Xn,sin:yt,cos:gl,exp:km,atan2:AM,asin:RM,floor:Cf,PI:ai,random:Gi,sign:CM}=Math,li=(i,e,t)=>i<e?e:i>t?t:i,Ar=(i,e,t)=>i+(e-i)*t,Ns=(i,e)=>1-km(-i*e),Ti=i=>(i=li(i,0,1),i*i*(3-2*i)),Nn=(i=0,e=0,t=0)=>new se(i,e,t),Bm=[[ho[0],{...ho[0],at:Jr-Ht}],[Rr[0],{...Rr[0],at:Si-Ht}]],zm=(i,e,t)=>i<e&&i>-t,xl=()=>ft.uMist.value?$r+12:290;function Hm({scene:i,M:e,geo:t,bigShadow:n,greenShadow:s,wildShadow:r,blob:o,G:a,ptr:l,camera:c,act:f}){let p=(F,Y,le)=>{let ve=new rt(t[F]||(t[F]=bt(e[F])),Y);return ve.frustumCulled=!1,le.add(ve),ve},d=(F,Y=1,le=ja,ve=n,ze=2)=>{let Me=le[F]*Y,Ye=new On(Me*2,Me*2),Tt=Object.keys(le).indexOf(F),_e=Ye.attributes.uv;Ye.rotateX(-ai/2);for(let Rt=0;Rt<4;Rt++)_e.setXY(Rt,(Tt%4+_e.getX(Rt))/4,(ze-1-Cf(Tt/4)+_e.getY(Rt))/ze);let Ae=new rt(Ye,Ln(ve,.66));return Ae.position.y=.06,Ae.renderOrder=-4,Ae.frustumCulled=!1,i.add(Ae),Ae},g=(F,Y)=>a.back?F.findLast(le=>le.at<a.run+Y):F.find(le=>a.run<le.at+Y),_=F=>Xn(F.at-a.run)<xl(),y=()=>a.f>0&&!(a.turn>0),h=new Set,u=F=>Dt(a.s+F-a.run),v=F=>-(a.s+F-a.run),w=et({lump:.5,freq:.2,round:!0}),S=et({lump:.4,freq:.6,round:!0}),M=(F,Y,le,ve,ze,Me,Ye)=>{let Tt=new ct,_e=new ct,Ae=[Nn(),Nn(),Nn(),Nn()];i.add(Tt),p(F,w,Tt),p(Y,et({lump:.5,freq:.2,round:!0,neck:Ae}),Tt),_e.rotation.order="YXZ",_e.scale.setScalar(Me),Tt.add(_e),p(le,S,_e);let Rt=p(ve,S,_e),lt=p("hatBush",S,_e);return Rt.position.set(...ze),lt.visible=!1,{root:Tt,head:_e,jaw:Rt,snack:lt,bend:Ae,shades:Ye}},b=d("snapPot",1,Fu,s,4),m=[M("dinoBody","dinoNeck","dinoHead","dinoJaw",[0,-.08,0],1,[d("dinoLeft"),d("dinoRight")]),M("snapPot","snapStalk","snapHead","snapJaw",[0,-.04,-.1],1.18,[b,b])],E=new On(1,1);E.rotateX(-ai/2);let A=new rt(E,Ln(o,.85));A.renderOrder=-3,A.frustumCulled=!1,i.add(A);let P=Nn(),O=Nn(),N=Nn(),I=Nn(),D=Nn(),U=null;function X(F,Y){if(a.place>1){for(let Re of m){Re.root.visible=!1;for(let We of Re.shades)We.visible=!1}A.visible=!1,U=null;return}let le=a.place===1,ve=m[a.place],ze=ve.root,Me=ve.head,{jaw:Ye,snack:Tt,bend:_e}=ve,Ae=m[1-a.place];Ae.root.visible=!1;for(let Re of Ae.shades)Re.visible=!1;let Rt=a.mode==="title",lt=Rt?Bm[0].find(Re=>zm(Re.at-a.run,80,xl())):g(ho,34);ze.visible=!!lt&&_(lt);let mt=!Rt&&!a.riding&&y()&&!(lt&&h.has(lt));if(ve.shades.forEach((Re,We)=>{Re.visible=ze.visible&&(le||(lt.side<0?We===0:We===1))}),A.visible=ze.visible,!ze.visible){U=null;return}let At=lt.side,Vt=u(lt.at)+At*10.6,Yt=v(lt.at+2.6),sn=u(lt.at);(!U||U.d!==lt)&&(U={d:lt,t:99,how:null,lock:null},P.set(sn+At*6.5,7.2,v(lt.at-1)),Tt.visible=!1),ze.position.set(Vt,le?0:.06*yt(Y*1.7),Yt),ze.rotation.y=q0[At>0?0:1],ve.shades.forEach(Re=>{Re.position.x=Vt,Re.position.z=Yt});let Ot=(lt.at+1.3-a.run)/Kn(a.speed,4);f.mateHead(D);let cn=3,Pn=le?.16+.14*Kn(0,yt(Y*2.2)):.08+.05*yt(Y*2),Mn=le?.1*yt(Y*1.6):0;if(O.set(sn+At*(6.2+.7*yt(Y*.9)),7.1+.35*yt(Y*1.3),v(lt.at-1)),N.copy(D),!Rt&&a.riding){let Re=Ti((26-(lt.at-a.run))/14)*Ti((a.run-lt.at+24)/6+1);Ot<2.6&&!U.said&&(U.said=!0,(le?dl:mf)()),N.set(u(a.run+3)+a.o,4,v(a.run+3)),O.lerp(I.set(sn+At*Kn(4.4,At*a.o+2.6),4.9+.25*yt(Y*5),v(lt.at-1)),Re),cn=4.5,Pn+=.3*Re*Xn(yt(Y*6)),Mn=.12*Re*yt(Y*7)}else if(!mt&&!U.how)U.lock=null,U.said=!1,!Rt&&Xn(lt.at-a.run)<30&&(Pn+=.12*Kn(0,yt(Y*5)),Mn+=.1*yt(Y*3));else if(!U.how){let Re=We=>At*li(At*We,0,4.5);if(Ot<2.7&&Ot>.72)U.said||(U.said=!0,(le?dl:mf)()),O.set(sn+Re(a.o)+At*.5,5.3+.2*yt(Y*6),v(lt.at-.6)),cn=4.5,Pn=.35+.15*yt(Y*7);else if(Ot<=.72){U.lock===null&&(U.lock=Re(a.o+a.vo*.12),U.rear=0),U.rear+=F,Pn=.85;let We=Xn(a.o-U.lock),tt=le&&a.hat?We<2.9?"hat":"miss":We<1.3?"hit":We<2.9&&a.hat?"hat":"miss";Ot>.42?(O.set(sn+U.lock+At*.8,6.4,v(lt.at-.2)),cn=9):(cn=13,Ot>.14||tt==="miss"?O.set(sn+U.lock,tt==="miss"?1.9:4.6,v(lt.at)-.5):(O.copy(D),O.x+=At*.5,O.y+=tt==="hat"?1.75:2,O.z-=.7),N.set(O.x,O.y-3,O.z+1.2)),tt==="hat"&&Ot<.26&&P.lerp(I.copy(D).add(B[a.place]),Ti(1-Ot/.26)),Ot<.09&&tt==="hat"&&(Pn=.1),Ot<=0&&J(lt,tt)}}if(U.how){U.t+=F;let Re=U.t;if(U.how==="hat"&&Re<2.3){O.set(sn+At*Ar(1.5,3.2,Ti(Re)),Ar(4.2,5.4,Ti(Re*1.4)),v(Tr(lt.at+5.5,a.run+1.5+Re*1.6))),cn=6,N.copy(c.position),Pn=Re<.35?.1:.25+.25*yt(Re*20),Mn=.12*yt(Re*10);let We=Re<1.6?1-Cf(Kn(0,Re-.4)/.32)*.16:Kn(0,1-(Re-1.6)*5);Tt.visible=We>.02,Tt.scale.setScalar(Kn(We,.01));let tt=-1.15+.2*yt(Re*20),Nt=.8*We;Tt.position.set(0,-.2-Nt*gl(tt),-1.75-.35*We-Nt*yt(tt)),Tt.rotation.set(tt,0,0)}else if(U.how==="fed"&&Re<3.6){let We=Re-U.wait;O.set(sn+At*4.2,5.1+(We>0?.25*yt(We*9):0),v(lt.at+.4)),cn=7,N.copy(We<0&&he?he.p:D),Pn=We<0?.95:We<.18?.06:We<2?.22+.24*yt(We*20):.16,Mn=We>2?.22*yt(We*10):.06*yt(We*10),We>=0&&!U.ate&&(U.ate=!0,f.treat(P,3),f.party(1.2));let tt=We<0?0:1-Cf(Kn(0,We-.25)/.36)*.24;Tt.visible=tt>.05,Tt.scale.setScalar(Kn(tt,.01)*1.05),Tt.position.set(0,-.14,-1.42),Tt.rotation.set(.1,0,.1*yt(We*20))}else U.how==="miss"&&Re<1.2?(O.set(sn+U.lock+At*.4*Ti(Re*2),Re<.45?1.8:3.4,v(lt.at)-.5),cn=8,N.set(O.x,Re<.45?-1.5:1.5,O.z+2),Mn=Re>.45?.5*yt(Re*24):0,Pn=.05+(Re>.45?.2:0)):U.how==="hit"&&Re<1.2?(O.set(sn+At*3,5.6,v(lt.at+2)),cn=7,Pn=.2+.2*Xn(yt(Re*14))):Tt.visible=!1}P.lerp(O,Ns(cn,F)),P.y=Kn(P.y,.7),ze.updateMatrixWorld(),I.copy(P),ze.worldToLocal(I),Me.position.copy(I);let Yn=I.x,Ci=I.y,C=I.z;I.copy(N),ze.worldToLocal(I),I.x-=Yn,I.y-=Ci,I.z-=C,I.normalize();let k=li(AM(-I.x,-I.z),-1.5,1.5)*.8,ae=li(RM(li(I.y,-1,1)),-1.2,.4),te=Ns(10,F);Me.rotation.y+=(k+Mn-Me.rotation.y)*te,Me.rotation.x+=(ae-Me.rotation.x)*te,Me.rotation.z=Mn*.6,Ye.rotation.x+=(-Pn-Ye.rotation.x)*Ns(22,F),_e[0].set(0,le?2.7:3.55,le?0:.1),_e[3].set(Yn,Ci,C);let oe=Me.rotation.y,qe=Me.rotation.x;_e[2].set(Yn+yt(oe)*2.2*gl(qe),Ci+Kn(.5,-yt(qe)*2.4+.5),C+gl(oe)*2.2*gl(qe)),le?_e[1].set(Yn*.05+.35*yt(Y*1.3),7.2,C*.05):_e[1].set(Yn*.12,Kn(6.6,Ar(6.6,Ci+.6,.35)),-2.9);let it=P.y/Rn[1]*.6,$e=li(3.8-P.y*.2,1.8,3.6);A.position.set(P.x-Rn[0]*it,.07,P.z-Rn[2]*it),A.scale.set($e,1,$e)}let B=[Nn(0,1.75,-.7),Nn(0,1.75,-.7)];function J(F,Y){h.add(F),U.how=Y,U.t=0,gf(),Y==="hat"?(m[a.place].snack.geometry=t[a.hat],a.hat=null,a.lost=!0,a.shock=2,f.slow(2.6,1.9),xf(),f.count("hat")):Y==="hit"?(f.hop(5),a.shock=1.2,f.slow(6,.7),f.spill(),f.count("hit")):(f.puffs(I.set(u(F.at)+U.lock,.3,v(F.at)),9),zi(),f.count("miss"))}let V=-3.4,H=et({lump:.6,freq:.5,round:!0}),de=et({lump:.5,freq:.35,round:!0}),pe=[0,1].map(()=>{let F=new ct;p("shark",de,F),i.add(F);let Y=p("foam",H,i);return F.rotation.order="YXZ",{g:F,f:Y,o:4,dir:1,y:V,vy:0,v:0,turn:-ai/2,pitch:0,froth:0,duck:null,duckT:0}}),we=2.25,j=1.75,Ee=.02,Ie=-.16,Oe=null,ie=new Set;function x(F,Y){if(a.place){for(let _e of pe)_e.g.visible&&(_e.g.visible=_e.f.visible=!1,_e.y=V,_e.vy=_e.froth=_e.pitch=0,_e.duck=null);return!1}let le=a.mode==="title",ve=le?Bm[1].find(_e=>zm(_e.at-a.run,100,170)):g(Rr,26),ze=Rr.indexOf(ve),Me=ve&&Xn(ve.at-a.run)<100,Ye=ve&&h.has(ve)?ve.side||1:0,Tt=!1;if(pe.forEach((_e,Ae)=>{if(_e.g.visible=!!Me&&Ae<ve.sharks,_e.f.visible=_e.g.visible,!_e.g.visible){_e.y=V,_e.vy=_e.froth=_e.pitch=0,_e.duck=null;return}let Rt=ve.sharks>1?Ae?1.7:-5.6:-5.2,lt=ve.sharks>1?Ae?5.6:-1.7:5.2,mt=(ve.at-a.run)*a.f,At=Oe&&Oe.k===_e,Vt=Ar(Rt,lt,.5+.5*yt(Y*.8+Ae*2.2)),Yt=3.4;mt<-3&&(Vt=li(Vt,Rt,lt)),Ye?(Vt=Ye*(ve.sharks>1&&Ye>0==(Ae===0)?5.2:7.9),Yt=7.5):!le&&mt<40&&mt>-1&&(a.mode==="collect"?Vt=a.plan.cut===ze&&Ae===0?li(a.o,Rt,lt):ve.sharks>1?Ae?lt:Rt:a.dodge>0?Rt+1:lt-1:(Vt=li(a.o,Rt,lt),Yt=ve.sharks>1?2:2.4));let sn=li((Vt-_e.o)*3,-Yt,Yt);_e.v+=(sn-_e.v)*Ns(5,F),At||(_e.o+=_e.v*F),Xn(_e.v)>.7&&(_e.dir=CM(_e.v)),!le&&!_e.duck&&!(Ye&&Xn(_e.o-a.o)>2.7)&&mt>-2&&(mt<9||(mt-2.6)/Kn(a.speed,4)<1.15)?(_e.duck=ve,_e.duckT=0):_e.duck&&(_e.duck!==ve||mt<-12||Ye&&Xn(_e.o-a.o)>3.2)&&(_e.duck=null);let Ot=ve.at,cn=0,Pn=_e.y;if(At){let ae=Oe.t;cn=Ti((ae-.12)/.6)*(1-Ti((ae-1.6)/.55)),_e.y=Ar(V,Ie+.05*yt(ae*21),cn),_e.vy=0,Ot=a.run+Ee,_e.dir=1,_e.turn=-ai/2,_e.v=0,_e.o=a.o-.2+.45*cn*yt(ae*10.5)}else{let ae=_e.duckT;_e.duck&&(_e.duckT+=F);let te=_e.duck?ae<.18?-.6:V:Ye?-1+.8*Xn(yt(Y*5+Ae*1.4)):-1.45+.65*yt(Y*3.2+Ae*2.6);_e.vy+=((te-_e.y)*42-13*_e.vy)*F,_e.y+=_e.vy*F}let Mn=-2.75,Yn=u(Ot)+_e.o;(Pn-Mn)*(_e.y-Mn)<0&&f.drops(I.set(Yn,.2,v(Ot)),9,2.4),_e.pitch+=(li((_e.y-Pn)/Kn(F,.001)*.1,-.55,.4)+cn*(.07+.045*yt(Oe?Oe.t*10.5+1.2:0))-_e.pitch)*Ns(9,F);let Ci=_e.dir>0?-ai/2:ai/2;_e.turn+=li((Ci-_e.turn)*6,-4.5,4.5)*F,_e.g.position.set(Yn,_e.y,v(Ot)),_e.g.rotation.set(_e.pitch,_e.turn+(At?0:.12*yt(Y*7+Ae)),At?0:.08*yt(Y*3.1));let C=At?cn>.1?1:0:_e.duck?_e.duckT<.3?1.15:mt>4.5?.55:0:1;_e.froth+=(C-_e.froth)*Ns(At?7:9,F);let k=_e.froth;if(_e.f.visible=k>.02,_e.f.position.set(Yn,.06,v(Ot)),_e.f.rotation.y=_e.turn,_e.f.scale.set(k*(1+.08*yt(Y*9)),k*(1+.25*yt(Y*7+Ae)),k*(1+.05*yt(Y*8+1))),_e.drip=(_e.drip||0)-F,_e.drip<0&&_e.y>-2.2&&(_e.drip=.07,f.drops(I.set(Yn+(Gi()-.5)*1.4,.15,v(Ot)+(Gi()-.5)*.5),1,1.6,!0)),!le&&!Oe&&!ie.has(ze)&&y()&&a.run>=ve.at-.25&&Ae===ve.sharks-1){ie.add(ze);let ae=!Ye&&a.run<ve.at+3&&pe.slice(0,ve.sharks).find(te=>Xn(te.o-a.o)<1.65);ae&&!a.riding?(Oe={k:ae,t:0},_f(),f.slow(1.3,2.4),a.shock=2.6,f.count("cut")):f.count("swim")}}),ve&&Xn(ve.at-a.run)<10&&(Tt=!0),Oe){let _e=Oe.t;Oe.t+=F;let Ae=Oe.t;for(let Rt of[.65,1.1,1.55])_e<Rt&&Ae>=Rt&&_f();_e<.7&&Ae>=.7&&f.spill(),_e<we&&Ae>=we&&ra(),a.gap=Ae<we?j*Ti((Ae-.02)/.3)+.03*yt(Ae*40):j*(1-Ti((Ae-we)/.16))-.14*yt(li((Ae-we-.16)/.3,0,1)*ai),_e<we+.16&&Ae>=we+.16&&(f.hop(3.6),f.drops(I.set(u(a.run)+a.o,.3,v(a.run)),14,4)),Ae>we+.6&&(Oe=null,a.gap=0)}return Tt}let ye=new ct;i.add(ye),p("stall",et({lump:.45,freq:.4,round:!0}),ye).scale.setScalar(Fm);let fe=d("stall",Fm),Te=EM.map((F,Y)=>{let le=p(F,S,ye);return{n:F,m:le,up:0,x:(Y-1)*1.42}}),Se=null,Xe=p("hatBush",S,i);Xe.visible=!1;function Bt(F,Y){let le=g(ca,30);if(ye.visible=fe.visible=a.mode!=="title"&&!!le&&_(le),!ye.visible)return;ye.position.set(u(le.at)+TM,0,v(le.at)),fe.position.x=ye.position.x,fe.position.z=ye.position.z,a.stage==="go"&&a.lost&&!Se&&y()&&le.at+1-a.run<.4&&le.at+1-a.run>-3&&(Se={q:le,t:0,pick:1,done:-1},a.stage="shop",document.body.classList.add("shop"),f.price(Tr(Om,Ke.coins)));let ve=Se&&Se.done<0;if(Se&&(Se.t+=F),ve&&l.seen){let ze=He();ze>=0&&(Se.pick=ze)}if(Te.forEach((ze,Me)=>{let Ye=ve&&Se.pick===Me;ze.up+=((Ye?1:0)-ze.up)*Ns(12,F),ze.m.geometry=t[ze.n],ze.m.visible=!(Se&&Se.done>=0&&Se.pick===Me),ze.m.position.set(ze.x,.91+ze.up*(.3+.14*Xn(yt(Y*5))),.12),ze.m.rotation.set(-.16,ai+Ar(.2*yt(Y+Me),.55*yt(Y*3),ze.up),0)}),Se&&Se.done>=0){let ze=Se.done;Se.done+=F;let Me=li((Se.done-.35)/.7,0,1);f.mateHead(D,!0);let Ye=Te[Se.pick];Me<1?(Xe.visible=!0,I.set(ye.position.x+Ye.x,1.3,ye.position.z+.12).lerp(D,Ti(Me)),I.y+=yt(Me*ai)*2.6,Xe.position.copy(I),Xe.rotation.set(0,ai+Ti(Me)*ai*5,0)):(Xe.visible=!1,a.hat||(a.hat=Ye.n,a.lost=!1,f.party(1.4),qu(6))),Se.done>1.9&&(Se=null,a.stage="go",document.body.classList.remove("shop"))}}let He=()=>{let F=-1,Y=.34;return Te.forEach((le,ve)=>{le.m.getWorldPosition(I),I.y+=.62+Qo(I.x,I.z,c.position),I.project(c);let ze=Math.hypot((I.x-l.x)*c.aspect,I.y-l.y);ze<Y&&(Y=ze,F=ve)}),F},zt=new ct,Be=new ct;i.add(zt),zt.scale.setScalar(th),zt.add(Be),Be.position.set(0,1.4,-1);let ke=p("chestBase",et({lump:.45,freq:.5,round:!0}),zt);ke.geometry.computeBoundingBox();let nt=ke.geometry.boundingBox.max.x*th,Ze=ke.geometry.boundingBox.max.z*th;p("chestLid",et({lump:.45,freq:.5,round:!0}),Be);let _t=d("chest",th),ut=["#46a04a","#7dbb3c","#2f8a6b"],G=[["flowerPink","flowerPurple","flowerBlue"].map(F=>bt(e[F])),ut.map(F=>bt(os(e.jungleLeaf,"jungle",F))),[0,1,2].map(()=>bt(e.lamb))],Lt=9,ht=9,Mt=G[0].map(F=>{let Y=new Di(F,et({lump:.4,freq:.8,glow:.05}),ht);return Y.frustumCulled=!1,i.add(Y),Y}),Ce=[],kt=(F,Y)=>{if(a.place<2)return 0;let le=Kn(Xn(F)/5.4,Y/2.9);return Rf*(1-Ti((le-.82)/.26))},Qe=9,De={t:0,lid:0,vl:0,hopT:9},L=new en,T=new In,$=new Mi,ne=Nn();function K(F,Y){for(let le=0;le<F;le++)Ce.push({yaw:ai+(Gi()-.5)*2.4,x:(Gi()-.5)*2.6,y:2.4+a.high,z:(Gi()-.5)*1.2,vx:(Gi()-.5)*8,vy:Y+Gi()*4.5,vz:(Gi()-.35)*6,r:Gi()*6,w:(Gi()-.5)*9,k:(.55+Gi()*.45)*(a.place>1?1.5:1),t:0});for(;Ce.length>ht*3;)Ce.shift()}function Pe(F,Y){let le=a.mode!=="title"&&zn-a.run<xl();if(zt.visible=_t.visible=le,Mt.forEach(Ae=>{Ae.visible=le&&Ce.length>0}),!le)return;a.stage==="gone"&&f.travel();let ve=u(zn),ze=v(zn);De.t+=F,De.hopT+=F,Qe+=F,a.chestT=De.t;let Me=a.place===2;a.stage==="go"&&a.run>=Um-.4&&(a.stage="chest",De.t=0,document.body.classList.add("chest"),Ju());let Ye=0,Tt=0,_e=0;if(a.stage==="chest"){let Ae=De.t%1.5;Tt=Ae<.5?.45*yt(Ae/.5*ai):0,_e=Ae<.5?.05*yt(Ae*38):0,Ye=Ae<.5?.12*yt(Ae/.5*ai):0}if(a.stage==="open"&&(Ye=1.95,De.t>(Me?3.3:1.5)&&(a.stage="end",De.t=0,document.body.classList.remove("chest"),document.body.classList.add("end"),f.ended())),a.stage==="end"&&(Ye=1.95),a.stage==="leap"&&(Ye=De.t>ml+.05?0:1.95,De.t>ml*.6&&!De.stuck&&(De.stuck=!0,ra(),f.party(.9)),De.t>ml+.05&&!De.shut&&(De.shut=!0,De.hopT=0,zi(),Ju(),K(Me?3:12,5)),De.t>ml+1.4)){a.stage="gone";return}De.hopT<.45&&(Tt=.7*yt(De.hopT/.45*ai),_e=.07*yt(De.hopT*40)),De.vl+=((Ye-De.lid)*160-De.vl*13)*F,De.lid=Kn(0,De.lid+De.vl*F),Be.rotation.x=-De.lid,zt.position.set(ve,Tt+a.high,ze),zt.rotation.z=_e,_t.position.set(ve,.06+a.high,ze),_t.scale.setScalar(Me?.62:1),Ce.forEach(Ae=>{Ae.t+=F;let Rt=kt(Ae.x,Ae.z)+(Me?0:.16);Me&&Ae.y<=Rt+.01&&Ae.vy<=0&&Gi()<F*.55&&(Ae.vy=3.4,Ae.turn=(Gi()-.5)*2),Ae.turn&&(Ae.yaw+=Ae.turn*F*2,Ae.y<=Rt&&(Ae.turn=0)),(Ae.y>Rt||Ae.vy>0)&&(Ae.vy-=12*F,Ae.x+=Ae.vx*F,Ae.y+=Ae.vy*F,Ae.z+=Ae.vz*F,Ae.r+=Ae.w*F,Ae.y<Rt&&(Ae.y=Rt,Ae.vy=Ae.vy<-3?-Ae.vy*.35:0,Ae.vx*=.5,Ae.vz*=.5,Ae.vy||(Ae.vx=Ae.vz=0)))}),Ce.forEach((Ae,Rt)=>{if(Ae.vy>0)return;let lt=.8*Ae.k,mt=Ns(7,F);for(let Yt=0;Yt<Rt;Yt++){let sn=Ce[Yt];if(sn.vy>0)continue;let Ot=Ae.x-sn.x,cn=Ae.z-sn.z,Pn=lt+.8*sn.k,Mn=Math.hypot(Ot,cn)||.01;if(Mn>=Pn)continue;let Yn=(Pn-Mn)/Mn*.5*mt;Ot=(Ot||.01)*Yn,cn*=Yn,Ae.x+=Ot,Ae.z+=cn,sn.x-=Ot,sn.z-=cn}let At=nt+lt-Xn(Ae.x),Vt=Ze+lt-Xn(Ae.z);if(At>0&&Vt>0&&(At<Vt?Ae.x+=(Ae.x<0?-At:At)*mt*1.6:Ae.z+=(Ae.z<0?-Vt:Vt)*mt*1.6),Me&&a.stage!=="leap"){let Yt=Ae.x-a.o,sn=Ae.z-(zn-a.run),Ot=1.3+lt-Xn(Yt),cn=3+lt-Xn(sn);Ot>0&&cn>0&&(Ae.x+=(Yt<0?-Ot:Ot)*mt*1.6)}}),Mt.forEach((Ae,Rt)=>{for(let lt=0;lt<ht;lt++){let mt=Ce[lt*3+Rt];if(!mt)L.makeScale(0,0,0);else{let At=Me?mt.landed=mt.landed||mt.y<kt(mt.x,mt.z)+.02:mt.y<=.17?1:0;mt.flat=(mt.flat||0)+(At-(mt.flat||0))*Ns(8,F),L.compose(I.set(ve+mt.x,mt.y,ze+mt.z),Me?T.setFromEuler($.set(yt(mt.r)*.9*(1-mt.flat),mt.yaw,gl(mt.r)*.9*(1-mt.flat))):T.setFromEuler($.set(-1.35*mt.flat,0,mt.r)),ne.setScalar(mt.k*Tr(1,mt.t*6)))}Ae.setMatrixAt(lt,L)}Ae.instanceMatrix.needsUpdate=!0})}let Ve=[[Nn(4.4,8.4,24),Nn(0,3.5,-4)],[Nn(7.4,7,8.5),Nn(3.9,5.7,-18)],[Nn(4.6,9.2,27),Nn(-.2,3.6,-2)]],ue={on:!1,p:Nn(),l:Nn()},ge=0,Ue=Dm({scene:i,M:e,blob:o,G:a,act:f,X:u,Z:v,seen:xl,camera:c,next:g,onward:y,met:h}),Je=Nm({scene:i,M:e,blob:o,sheet:r,geo:t,G:a,act:f,X:u,Z:v,seen:xl,camera:c,next:g,onward:y,met:h}),z={snag:p("snag",S,i),fish:p("fish",S,i),flower:p("flowerPink",S,i)},xe=3.2;for(let F in z)z[F].visible=!1;let he=null,Ne=0,Le=null,Ge=Nn(),q=Nn(),W=()=>{if(a.place>1||!y()||a.stage!=="go"||a.mode!=="collect"&&a.mode!=="both"||a.riding||Oe||he)return null;let F=Kn(a.speed,4),Y=U&&!U.how&&!h.has(U.d)&&m[a.place].root.visible?U.d:null,le=Y?(Y.at+1.3-a.run)/F:9;if(le<xe&&le>.1)return{food:"snag",long:Tr(.55,Kn(.12,le*.7)),who:Y};if(a.place){let Me=Ue.hungry(xe);return Me?{food:"flower",long:.5,who:Me}:null}let ve=Rr.find(Me=>a.run<Me.at),ze=ve?(ve.at-a.run)/F:9;return ve&&!h.has(ve)&&ze<xe+.4&&ze>.35?{food:"fish",long:.75,who:ve}:null};function Q(){if(a.place>1)return Je.press();let F=W();return F?(f.hand(Ge),he={...F,t:0,from:Ge.clone(),p:Ge.clone(),done:!1},h.add(F.who),Qu(),f.count("fed"),F.food==="snag"?(U.how="fed",U.t=0,U.ate=!1,U.wait=F.long,m[a.place].snack.geometry=t.snag):F.food==="flower"?Ue.feed(F.long):F.who.side=a.o>0?-1:1,!0):!1}function re(F,Y){let le=W();Ne+=((le?1:0)-Ne)*Ns(14,F),a.hold=!!le,a.five=a.place>1?Je.five:0,a.brace=a.place>1&&Je.holding,le&&(Le=le.food);for(let Ye in z)z[Ye].visible=!1;if(f.hand(Ge),Le&&Ne>.03&&!he){let Ye=z[Le];Ye.visible=!0,Ye.scale.setScalar(.72*Ne),Ye.position.set(Ge.x,Ge.y+(Le==="flower"?.5:Le==="fish"?.42:.22)*Ne+.06*yt(Y*9),Ge.z),Ye.rotation.set(Le==="fish"?1.2:0,Le==="fish"?0:.3,(Le==="fish"?.35:.16)*yt(Y*(Le==="fish"?24:9)))}if(!he)return;let ve=z[he.food],ze=m[a.place].head;he.t+=F;let Me=Tr(1,he.t/he.long);he.food==="snag"?(O.set(0,-.14,-1.42),ze.updateWorldMatrix(!0,!1),ze.localToWorld(O)):he.food==="flower"?Ue.mouth(O):O.set(u(he.who.at)+he.who.side*7,.1,v(he.who.at)),he.done||(q.copy(he.p),he.p.lerpVectors(he.from,O,Me),he.p.y+=yt(Me*ai)*(he.food==="fish"?3:1.5),ve.visible=!0,ve.scale.setScalar(Ar(.72,1.05,Me)),ve.position.copy(he.p),ve.rotation.set(he.t*9,he.food==="fish"?ai/2*-he.who.side:0,0)),Me>=1&&!he.done&&(he.done=!0,he.food==="snag"?(gf(),ju()):he.food==="fish"?(Yu(),ju(),f.drops(O,16,4),f.treat(I.copy(O).setY(1),3),f.party(1.2)):(ju(),f.treat(O,3),f.party(1.2))),he.done&&he.food==="flower"&&Ue.root.visible&&he.t<5?(ve.visible=!0,ve.scale.setScalar(1),ve.position.copy(O),ve.position.y-=.35,ve.rotation.set(.5,0,.3*yt(Y*6))):he.done&&(he=null)}function ce(F){if(a.stage==="shop"&&Se&&Se.done<0&&Se.t>.5){if(F){let le=He();if(le<0)return!0;Se.pick=le}let Y=Tr(Om,Ke.coins);return Se.done=0,Xe.geometry=t[Te[Se.pick].n],f.pay(Y,I.set(ye.position.x,2.4,ye.position.z)),$u(Y),f.price(0),!0}return a.stage==="chest"&&De.t>.4?(a.stage="open",De.t=0,De.vl=6,Zu(),Ju(),lo(),K(a.place>1?Lt:ht*3,6),f.burst(I.set(u(zn),2.6+a.high,v(zn)),26,6),f.party(2),!0):(a.stage==="open"&&(Qe=0),a.stage!=="go")}return{press:ce,skipShop(){Se&&Se.done<0&&(Se=null,a.stage="go",document.body.classList.remove("shop"),f.price(0))},pick(F){Se&&Se.done<0&&(l.seen=!1,Se.pick=li(Se.pick+F,0,2),br())},fresh(){Mt.forEach((F,Y)=>{F.geometry=G[a.place][Y]}),a.high=a.place>1?Rf:0,Ue.root.visible=a.place===1,Ue.fresh(),Je.fresh(),h.clear(),he=null,Ne=0,Le=null,a.hold=!1;for(let F in z)z[F].visible=!1;U=null,Oe=null,ie.clear(),Se=null,Xe.visible=m[0].snack.visible=m[1].snack.visible=!1,Ce.length=0,De={t:0,lid:0,vl:0,hopT:9};for(let F of pe)F.o=4,F.y=V,F.v=F.vy=F.froth=F.pitch=0,F.duck=null;a.gap=0},speed(F){if(a.stage!=="go")return 0;if(a.f<0)return F;let Y=le=>{let ve=le-a.run;ve>-3&&(F=Tr(F,Kn(ve*1.5,.8)))};if(a.lost)for(let le of ca)a.run<le.at+1.5&&Y(le.at+1.2);return a.run>zn-60&&Y(Um+.2),F},edge(F){let Y=8.8,le=(ve,ze,Me)=>{let Ye=Xn(ve-a.run)-ze;Ye<28&&(Y=Tr(Y,Ar(Me,8.8,Ti(li(Ye/28,0,1)))))};for(let ve of ca)F>0&&le(ve.at,5,5);if(a.place<2)for(let ve of ho)ve.side===F&&le(ve.at,9,7.2);for(let ve of Pf(a))le(ve.at,9,7.2);return Y},drift(F){if(a.f<0)return F;if(a.run>zn-45)return 0;if(a.lost){for(let Y of ca)if(Xn(Y.at-6-a.run)<16)return 3.3}return a.mode!=="collect"?F:a.place>1?Je.drift(F):(ho.forEach(Y=>{Y.at-a.run<36&&a.run<Y.at+3&&(F=-Y.side*2)}),a.place?Ue.drift(F):(Rr.forEach((Y,le)=>{let ve=Y.at-a.run;ve<40&&ve>-4&&(ve>38&&(a.dodge=pe[0].o>0?-1:1),F=a.plan.cut===le?pe[0].o:Y.sharks>1?0:3.3*a.dodge)}),F))},get lookAtStall(){return!!Se},get friend(){return a.f>0&&a.place<2&&m[a.place].root.visible&&P.z<v(a.run-6)?P:null},get cutting(){return!!Oe},coinAt(F){if(a.place>1)return Je.coinAt(F);let Y=ho.find(ve=>F>ve.at-30&&F<ve.at+10);if(Y)return-Y.side*3.3;if(!a.place)return 0;let le=Qr.find(ve=>F>ve.at-26&&F<ve.at+9);return le?le.dir*4.4:0},get hungry(){return!!(a.place>1?Je.meal():W())},feed:Q,shift(F){P.z+=F,Ue.shift(F),Je.shift(F),he&&(he.from.z+=F,he.p.z+=F)},busy(F){return(a.place>1?[...eo,...to,...al]:[...ho,...a.place?Kr:Rr]).some(Y=>F>Y.at-42&&F<Y.at+14)},step(F,Y){ge=F,re(F,Y),X(F,Y),a.place===1&&Ue.step(F,Y),a.place===2&&Je.step(F,Y);let le=x(F,Y);return Bt(F,Y),Pe(F,Y),le},leap(){return a.stage==="leap"?li(De.t/ml,0,1):a.stage==="gone"?1:-1},get choosing(){return a.stage==="end"&&De.t>.4&&Qe>.7},poke(){Qe=0},dive(){this.choosing&&(a.stage="leap",De.t=0,document.body.classList.remove("end"),document.body.classList.add("chest"),Ku())},camera(F,Y){if(Se)return F.set(u(Se.q.at)+5.9,3.1,v(Se.q.at)+7.6),Y.set(u(Se.q.at)+6.5,1.95,v(Se.q.at)),!0;if(Oe&&Oe.t<we+.15)return F.set(u(a.run)+a.o+8.2,4.2,v(a.run)+6.2),Y.set(u(a.run)+a.o-.3,1.2,v(a.run)+.2),!0;if(a.stage!=="go"&&a.stage!=="shop"&&a.place>1){let le=u(zn),ve=v(zn),ze=a.stage==="end"?Ve[2]:a.stage==="open"&&De.t>.75&&De.t<2.85?Ve[1]:Ve[0],Me=ue.on?1-km(-3.4*ge):1;return ue.on=!0,ue.p.lerp(ze[0],Me),ue.l.lerp(ze[1],Me),F.set(le,0,ve).add(ue.p),Y.set(le,0,ve).add(ue.l),!0}if(ue.on=!1,a.stage!=="go"&&a.stage!=="shop"){let le=u(zn),ve=v(zn);return a.stage==="end"?(F.set(le+11.6,6,ve+20.6),Y.set(le-1.3,1.5,ve+3.4)):(F.set(le+9.6,5,ve+16.2),Y.set(le-1.2,2.3,ve+3)),!0}return!1},hint(F){return a.stage==="chest"&&De.t>1?(F.set(u(zn)+.4,1.2+a.high,v(zn)+1.6),!0):Se&&Se.done<0&&Se.t>2.5&&!l.seen?(Te[Se.pick].m.getWorldPosition(F),F.y+=.4,!0):!1},showAll(F){Ue.showAll(F),Je.showAll(F),F&&(Ue.root.visible=!0);for(let Y of[A,...m.flatMap(le=>[le.root,le.snack,...le.shades]),...pe.flatMap(le=>[le.g,le.f]),ye,fe,Xe,...Object.values(z),zt,_t,...Mt])Y.visible=F;F&&Ce.push({x:0,y:1,z:0,vx:0,vy:0,vz:0,r:0,w:0,k:1,t:1})},test:{sharks:pe,critters:Ue,wild:Je,met:h,FOOD:z,hp:P,SIP:B,BEASTS:m,get toss(){return he},get bite(){return U},get shop(){return Se},get chest(){return De},petals:Ce,hats:Te}}}var{sin:mi,cos:Vm,max:Gm,min:PM,abs:Wm,exp:IM,PI:ua}=Math,_l=(i=0,e=0,t=0)=>new se(i,e,t),vl=(i,e)=>1-IM(-i*e),yl=(i,e,t)=>i+(e-i)*t,Xm=.55,If={mate:[0,2.76,.86],driver:[0,2.66,-.22]},LM=[[-1,-.9],[1,-.9],[-1,2],[1,2]],DM=[0,.5,.55,.05];function qm(i){let e=new ct,t=new ct,n=new ct,s=new ct,r=[_l(),_l(),_l(),_l()],o=et({lump:.5,freq:.2,round:!0}),a=et({lump:.4,freq:.6,round:!0}),l=(u,v,w)=>{let S=new rt(i.get(u),v);return S.frustumCulled=!1,w.add(S),S};e.add(t,s),t.scale.setScalar(Xm),t.add(n),l("rideBody",o,n),l("dinoNeck",et({lump:.5,freq:.2,round:!0,neck:r}),n);let c=new ct;c.rotation.order="YXZ",n.add(c),l("dinoHead",a,c);let f=l("dinoJaw",a,c);f.position.y=-.08;let p=LM.map(([u,v])=>{let w=new ct;return w.position.set(u,3,v),l("rideLeg",o,w),t.add(w),w}),d=l("saddle",et({lump:.4,freq:.5,round:!0}),s),g=_l(0,8.3,-4.9),_=0,y=0,h=0;return e.visible=!1,{root:e,deck:s,head:c,colour(u){d.geometry=i.get("saddle",{blanket:u})},step(u,v,{speed:w,steer:S,up:M,shock:b,party:m,look:E,dive:A=0,low:P=!1}){let O=PM(1,w/9),N=w>.4?.9+O*1.75:0,I=Math.floor(_*2);_+=N*u;let D=.12+.46*O,U=M>.4;p.forEach((de,pe)=>{let we=(_+DM[pe])*2*ua,j=U?pe<2?yl(.75,1.5,A):-.75:N?mi(we)*D:0;de.rotation.x+=(j-de.rotation.x)*vl(U?9:30,u),de.position.y=3+(U||!N?0:Gm(0,Vm(we))*.42*O)});let X=N?Wm(mi(_*2*ua+.6)):0,B=X*.34*O+.05*mi(v*2.1);n.position.y=B,n.rotation.set(N?.035*O*mi(_*4*ua):0,0,.03*O*mi(_*2*ua)),s.position.y=B*Xm,s.rotation.set(n.rotation.x*.8,0,n.rotation.z*.8);let J=.55*mi(v*.7)*Gm(0,mi(v*.23)),V=E!==null?E:-S*1.5+J;h+=(V-h)*vl(4,u),g.x+=(-mi(h)*2.6-g.x)*vl(5,u),g.y+=((b?9:(P?6.6:8.3)+.35*mi(_*4*ua)*O+.15*mi(v*1.4))-g.y)*vl(8,u),g.z=yl(P?-5.3:-4.9,-4.2,Wm(mi(h))),A&&(g.x*=1-A,g.y=yl(g.y,3.7,A),g.z=yl(g.z,-7.2,A),h*=1-A),c.position.copy(g);let H=b?.35:-.12+.1*mi(_*4*ua+1)*O;return c.rotation.set(H,h*.9,.06*mi(v*1.9)),y+=((b||m?.55+.2*mi(v*14):.1+.05*mi(v*2.4))-y)*vl(14,u),f.rotation.x=-y,r[0].set(0,3.55,.1),r[3].copy(g),r[2].set(g.x+mi(h)*1.9,g.y+.7*(1-A),g.z+Vm(h)*2.2),r[1].set(g.x*.12,yl(P?5.9:6.6,3.7,A),-2.7),N&&!U&&Math.floor(_*2)!==I}}}var{sin:Us,exp:NM,max:UM,min:FM,PI:OM}=Math;function Ym(i,e,t){let n=et({lump:.4,freq:.7,round:!0}),s={},r=(u,v,w=[0,0,0])=>{let S=new rt(i.get(u),n);return S.position.set(...w),S.frustumCulled=!1,v.add(S),S},o=(u,v,w=[0,0,0])=>{let S=new ct;return S.position.set(...w),S.visible=!1,v.add(S),s[u]={g:S,at:w,t:9},S};r("toySurf",o("surf",e)),r("toyDuck",o("duck",e)),r("toyTeddy",o("teddy",e)),r("toyHorns",o("horns",e)),r("toyPuss",o("cat",e)),r("toySunnies",o("sunnies",e)),r("toyGarland",o("flowers",t));let a=o("dog",t,[.5,1.07,1.72]),l=r("pup",a),c=r("pupHead",a,[0,.78,-.06]),f=r("pupTail",a,[0,.2,.33]);a.rotation.y=-.25;let p=o("flag",t,[-1,2.44,.14]);r("toyFlag",p);let d=o("balloons",t,[-1.08,1.5,2.5]);r("balloons",d);let g=o("pinwheel",t,[.96,2.44,.14]);r("pinStick",g);let _=r("pinWheel",g,[0,.9,.07]),y=o("rockets",t);r("toyRockets",y);let h=[-1.36,1.36].map(u=>r("flame",y,[u,1.18,2.1]));return{show(u){for(let{id:v}of Ei)s[v].g.visible=u.includes(v)},pop(u){let v=s[u];v.g.visible=!0,v.t=0},step(u,v,w,S,M){let b=FM(1,w/9),m=.2+.8*b;for(let{id:E}of Ei){let A=s[E];if(A.t>1.2)continue;A.t+=u;let P=A.t>1.2?1:UM(.01,1-NM(-A.t*6)*Math.cos(A.t*15)*1);A.g.scale.setScalar(P),A.g.position.set(A.at[0],A.at[1]+(A.at[1]?0:(1-P)*1.5),A.at[2])}a.visible&&(c.rotation.set(.1*Us(v*2.3),M*.8,.1*Us(v*1.3)),f.rotation.z=.7*Us(v*13),l.rotation.z=-S*.25,a.position.y=s.dog.at[1]+.03*Math.abs(Us(v*9))*b),p.visible&&p.rotation.set(.1*m+.05*Us(v*7),.35*Us(v*6)*m,.07*Us(v*5)-S*.4),d.visible&&d.rotation.set(.32*m+.08*Us(v*2.7),0,.12*Us(v*2.1)-S*.6+.12),g.visible&&(_.rotation.z-=u*(1.2+w*1.1)),y.visible&&h.forEach((E,A)=>{E.scale.set(1,1,.45+.75*b+.18*Us(v*31+A*2)),E.rotation.z=Math.floor(v*12+A)*1.3%(OM*2)})}}}var BM=[.88,.604,.852,.8,.904,.768,.855,.788,.809,.843],fo=(i,e)=>{let t=String(e);i.dataset.n!==t&&(i.dataset.n=t,i.setAttribute("aria-label",t),i.setAttribute("role","img"),i.replaceChildren(...[...t].map(n=>{let s=document.createElement("i"),r=BM[n];return s.className="digit",s.style.backgroundPosition=`${n*100/9}% 0`,s.style.margin=`-.1em ${((r-1.2)/2).toFixed(3)}em`,s})))};var ci=i=>document.getElementById(i),{sin:ui,cos:nh,PI:po,min:ih,max:$m,exp:Jm,abs:Zm}=Math,Lf=(i,e)=>1-Jm(-i*e),sh=["hat","hair","top","legs"],zM={hat:$i,hair:jo,top:io,legs:ea};function Km({kit:i,near:e,blob:t,shadowMap:n,ute:s,paint:r,toys:o,onDone:a,onCoins:l,worn:c}){let f=new zr,p=new ri(17,16/9,1,200),d=ci("builder"),g=new rt(new On(2,2),new Bn({depthWrite:!1,depthTest:!1,uniforms:{a:{value:1.78},uDent:ft.uDent},vertexShader:"varying vec2 p; void main(){ p = position.xy; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:`uniform float a; uniform sampler2D uDent; varying vec2 p; void main(){ vec2 q = vec2(p.x * a, p.y); vec4 t = texture2D(uDent, q * 0.42 + 0.2), s = texture2D(uDent, q * vec2(0.10, 0.25) + 0.6); // rolled flat and patted down by hand, paler where the light falls
      float d = length((p - vec2(-0.49, 0.05)) * vec2(a, 1.15)) + (s.a - 0.5) * 0.5; vec3 c = mix(vec3(0.99, 0.87, 0.62), vec3(0.94, 0.65, 0.40), smoothstep(0.1, 1.5, d)); c = mix(c, vec3(0.86, 0.50, 0.33), smoothstep(-0.55, -1.25, p.y + (s.z - 0.55) * 0.3) * 0.8);
      gl_FragColor = vec4(c * (1.0 + dot(vec2(0.5) - t.xy, vec2(-0.6, 0.8)) * 0.62 + (t.z - 0.55) * 0.20), 1.0); }`}));g.renderOrder=-10,g.frustumCulled=!1,f.add(g);let _=et({lump:.4,freq:.7,round:!0}),y=ll(e,_),h=new rt(i.get("stand"),et({lump:.4,freq:.4,round:!0}));f.add(y.root,h);let u=new On(1,1);u.rotateX(-po/2);let v=new rt(u,Ln(t,.8));v.position.y=.012,v.renderOrder=-4,h.renderOrder=-8,f.add(v);let w=new Da(3.7,40);w.rotateX(-po/2);{let ye=w.attributes.position,fe=qs.ute;for(let Te=0;Te<ye.count;Te++)w.attributes.uv.setXY(Te,(ye.getX(Te)/fe+1)/8,1-(ye.getZ(Te)/fe+1)/8)}let S=new rt(w,Ln(n,.8));S.renderOrder=-4,f.add(S);let M=new se(0,-1,0),b=new se,m=new In,E=new se,A={on:!1,who:0,t:0,air:0,up:0,pop:9,party:0,home:null,look:null,before:null,ute:"teal",turn:0,box:!1,back:!1},P=(ye,fe)=>{let Te=document.createElement("div");Te.innerHTML=ye;let Se=Te.firstElementChild;return fe.appendChild(Se),Se},O=sh.flatMap((ye,fe)=>[-1,1].map(Te=>{let Se=P(`<button class="arr r${fe} ${Te<0?"l":""}" aria-label="${Te<0?"previous":"next"} ${ye}"><img src="${d.dataset.arrow}" alt=""></button>`,d);return Se.onclick=()=>Ee(ye,Te),Se}));sh.forEach((ye,fe)=>{let Te=P(`<img class="what r${fe}" src="${d.dataset[ye]}" alt="">`,d);Te.onclick=()=>Ee(ye,1)});let N=Array.from({length:12},(ye,fe)=>{let Te=P('<button class="tile"><i></i><span></span></button>',ci("shelf"));return Te.onclick=()=>Oe(fe),Te}),D=["skin","tint","dye"].map(ye=>{let fe=ci("pot-"+ye);return fe.onclick=()=>ie(ye),fe}).map(ye=>{let fe=ye.querySelector("canvas"),Te=fe.getContext("2d"),Se=new Image,Xe="#fff",Bt=()=>{if(!Se.naturalWidth)return;let[He,zt]=[fe.width,fe.height];Te.globalCompositeOperation="source-over",Te.clearRect(0,0,He,zt),Te.drawImage(Se,0,0,He,zt),Te.globalCompositeOperation="multiply",Te.fillStyle=Xe,Te.fillRect(0,0,He,zt),Te.globalCompositeOperation="destination-in",Te.drawImage(Se,0,0,He,zt)};return Se.onload=Bt,Se.src=fe.dataset.pot,He=>{He!==Xe&&(Xe=He,Bt())}}),U=[0,1,2].map(ye=>{let fe=ci("who"+ye);return fe.onclick=()=>{A.who!==ye&&(H(),pe(ye),Js())},fe});ci("done").onclick=()=>{H(),de(),a()},ci("buy").onclick=x,ci("tabpaint").onclick=()=>X(!1),ci("tabtoys").onclick=()=>X(!0);let X=ye=>{A.box!==ye&&(H(),A.box=ye,A.back=!1,Js(),we())},B=ye=>!ye.price||Ke.owned.includes(ye.id),J=ye=>na.find(fe=>fe.id===ye&&!B(fe)),V=()=>A.who===2?ls.find(ye=>ye.id===A.ute&&!B(ye)):A.look&&["hat","top","legs"].map(ye=>J(A.look[ye])).find(Boolean);function H(){if(A.who===2)V()&&(A.ute=Ke.ute),Ke.ute=A.ute,r.set(A.ute);else if(A.look){for(let ye of["hat","top","legs"])J(A.look[ye])&&(A.look[ye]=A.before[ye]);Ke.looks[A.who]=A.look}}let de=()=>oo();function pe(ye){A.who=ye,A.ute=Ke.ute,A.back=!1,ye<2?(A.look={...Ke.looks[ye]},A.before={...A.look},y.wear(A.look)):A.look=null,y.root.visible=ye<2,s.visible=ye===2,A.pop=0,d.classList.toggle("car",ye===2),U.forEach((fe,Te)=>fe.classList.toggle("on",Te===ye)),we()}function we(){let ye=A.who===2?ls:na,fe=V(),Te=A.who===2&&A.box;if(ci("tabpaint").classList.toggle("on",!A.box),ci("tabtoys").classList.toggle("on",A.box),N.forEach((Se,Xe)=>{if(Se.classList.toggle("toy",Te),Se.classList.toggle("shut",Te&&!Ke.won.includes(Ei[Xe].id)),Te){let{id:Be}=Ei[Xe],ke=Ke.won.includes(Be),nt=ke?Xe:12;Se.firstChild.style.backgroundPosition=`${nt%7*100/6}% ${Math.floor(nt/7)*100}%, center`,Se.classList.toggle("on",ke&&c().includes(Be)),Se.lastChild.textContent="",delete Se.lastChild.dataset.n,Se.setAttribute("aria-label",ke?Be:"a present still to win");return}let Bt=ye[Xe],He=Xe+(A.who===2?12:0),zt=A.who===2?A.ute===Bt.id:sh.every(Be=>Be==="hair"||A.look[Be]===Bt.wear[Be]);Se.firstChild.style.backgroundPosition=`${He%6*20}% ${Math.floor(He/6)*100/3}%`,Se.classList.toggle("on",zt),B(Bt)?(Se.lastChild.textContent="",delete Se.lastChild.dataset.n):fo(Se.lastChild,Bt.price),Se.setAttribute("aria-label",Bt.id)}),A.look){let Se=io[A.look.top],Xe=Cs[Object.keys(Se.dye)[0]];[ta[A.look.skin],no[A.look.tint],so[A.look.dye]||Xe].forEach((Bt,He)=>D[He](Bt))}ci("buy").style.display=fe?"":"none",fe&&(fo(ci("cost2"),fe.price),ci("buy").classList.toggle("poor",Ke.coins<fe.price)),fo(ci("jar"),Ke.coins),ci("heap2").style.transform=`translateY(${(100-96*ih(1,Ke.coins/ro)**.9).toFixed(1)}%)`}let j=()=>{A.look?y.wear(A.look):r.set(A.ute),A.pop=0,we()};function Ee(ye,fe){{let Te=Object.keys(zM[ye]).filter(Xe=>!J(Xe)),Se=Te.indexOf(A.look[ye]);A.look[ye]=Te[(Se+fe+Te.length)%Te.length]}A.air=ye==="hair"?4:0,br(),j()}let Ie=["dog","flag","balloons","pinwheel","rockets","flowers"];function Oe(ye){if(A.who===2&&A.box){let{id:fe}=Ei[ye];if(!Ke.won.includes(fe)){zi();let Se=N[ye];Se.classList.remove("no"),Se.offsetWidth,Se.classList.add("no");return}let Te=c().indexOf(fe);for(let Se of new Set([Ke.toys,c()])){let Xe=Se.indexOf(fe);Te<0&&Xe<0?Se.push(fe):Te>=0&&Xe>=0&&Se.splice(Xe,1)}o.show(c()),A.back=Ie.includes(fe),Te<0?(o.pop(fe),Ks()):br(),oo(),A.pop=0,we();return}if(A.who===2){let fe=ls[ye];if(A.ute===fe.id&&!B(fe))return x();A.ute=fe.id}else{let fe=na[ye];if(!B(fe)&&sh.every(Te=>Te==="hair"||A.look[Te]===fe.wear[Te]))return x();Object.assign(A.look,fe.wear,{dye:ye?0:A.look.dye})}A.air=0,ra(),j()}function ie(ye){let fe={skin:ta,tint:no,dye:so}[ye].length;A.air=ye==="tint"?4:0,ye==="tint"&&A.look.hair==="bald"?A.look.hair="short":A.look[ye]=(A.look[ye]+1)%fe,ra(),j()}function x(){let ye=V();if(!ye)return;let fe=Te=>{Te.classList.remove("no"),Te.offsetWidth,Te.classList.add("no")};if(Ke.coins<ye.price){co(),fe(ci("buy")),fe(ci("jar").parentNode);return}Ke.coins-=ye.price,Ke.owned.push(ye.id),l(),$u(ih(8,ye.price)),lo(),A.party=2.2,A.pop=0,H(),oo(),we()}return{S:A,scene:f,camera:p,redress(){A.look&&y.wear(A.look)},open(ye=0){A.on=!0,A.t=0,A.air=A.up=0,A.home=s.parent,f.add(s),s.position.set(0,0,0),s.rotation.set(0,0,0),s.scale.set(1,1,1);for(let fe of s.children)fe.position.z=0,fe.rotation.x=0;document.body.classList.add("build"),pe(ye)},close(){A.on=!1,A.home.add(s),s.visible=!0,document.body.classList.remove("build")},step(ye){A.t+=ye,A.pop+=ye,A.party=$m(0,A.party-ye);let fe=A.t,Te=A.who===2,Se=innerHeight,Xe=ih(Se/100,innerWidth/178),Bt=Te?8.4:3.3,He=Te?28.7:11.3;ft.uTime.value=fe;let zt=A.pop<.55?ui(A.pop/.55*po):0,Be=A.pop<.9?.1*ui(A.pop*16)*Jm(-A.pop*4):0;if(Te)s.position.y=.22*zt+(A.party>0?.2*Zm(ui(fe*9)):0),s.scale.set(1-Be*.3,1+Be*.7,1-Be*.3),A.turn+=((A.back?1.75:0)-A.turn)*Lf(3.5,ye),o.step(ye,fe,3,0,.6*ui(fe*.8));else{let Ce=ih(1,A.pop/.75),kt=(1-(1-Ce)*(1-Ce))*po*2,Qe=A.party>0;y.root.rotation.y=po+.35+.42*ui(fe*.6)+(A.pop<.75?kt:0),y.root.position.y=.24*zt+(Qe?.18*Zm(ui(fe*9)):0),y.root.scale.set(1-Be*.5,1+Be,1-Be*.5),y.head.rotation.set(0,.1*ui(fe*.9),.05*ui(fe*1.7)),y.legs.rotation.y=0,y.sway(fe,3+4*zt),A.air=$m(0,A.air-ye),A.up+=((A.air>0?1:0)-A.up)*Lf(A.air>0?9:12,ye),!A.air&&A.up<.02&&(A.up=0),y.air(A.up,fe),y.arms.forEach((De,L)=>{let T=L?1:-1;Qe||A.pop<.5?b.set(T*(.6+.2*ui(fe*16)),1,.1):L&&fe%9<1.6?b.set(.7+.3*ui(fe*9),1,-.15):b.set(T*.62,-.8+.05*ui(fe*2.2),-.05),m.setFromUnitVectors(M,b.normalize()),De.quaternion.slerp(m,Lf(12,ye))})}let ke=Te?3.75:.86;h.scale.set(ke,Te?1.6:1,ke),v.scale.set(1.35,1,1.35),v.position.y=.014,v.visible=!Te,S.visible=Te,S.position.set(-Rn[0]*s.position.y*.6,.03,-Rn[2]*s.position.y*.6);let nt=Te?po+.8+A.turn+(.55-.1*A.turn)*ui(fe*.45):.35,Ze=43.5/100*Bt,_t=Te?.3:.12,ut=nh(nt),G=Te?ui(nt):-ui(nt),Lt=Te?-ui(nt):ui(nt),ht=nh(nt),Mt=Te?1.75:1.3;p.aspect=innerWidth/Se,p.fov=2*Math.atan(Bt/2*(Se/(100*Xe))/He)*180/po,p.near=He*.7,p.far=He*1.5,p.updateProjectionMatrix(),g.material.uniforms.a.value=p.aspect,E.set(ut*Ze,Mt,G*Ze),p.position.set(E.x+Lt*He*nh(_t),Mt+ui(_t)*He,E.z+ht*He*nh(_t)),p.lookAt(E)}}}var{min:PT,max:kM,sin:Ml,cos:Qm,random:Cr}=Math,HM=i=>i<0?0:i>1?1:i,rh=i=>(i=HM(i),i*i*(3-2*i)),Zi=(...i)=>new se(...i),jm={uSunC:Zi(.56,.52,.54),uSkyC:Zi(.46,.48,.58),uGndC:Zi(.36,.25,.22),uRimC:Zi(.34,.33,.42),uFogC:Yr("#ad948f")},Nf={uSunC:Zi(.5,.46,.45),uSkyC:Zi(.6,.59,.62),uGndC:Zi(.46,.39,.36),uRimC:Zi(.4,.38,.4),uFogC:Yr("#dccdbb")},eg=Bi[0].light,VM=Nf.uFogC,tg=40;function Df(i,e,t){let n=bt(i),s=new Ba;s.index=n.index,s.setAttribute("position",n.attributes.position),s.setAttribute("nrm",n.attributes.nrm),s.instanceCount=e;let r=new Float32Array(e*4),o=11;for(let l=0;l<r.length;l++)o=o*16807%2147483647,r[l]=l%4===3?((l-3)/4+.5)/e:o/2147483647;s.setAttribute("seed",new Hr(r,4));let a=new rt(s,new Bn({uniforms:{uTime:ft.uTime,uL:ft.uL,uSunC:ft.uSunC,uSkyC:ft.uSkyC,uGndC:ft.uGndC,uFogC:ft.uFogC,uDent:ft.uDent,uBend:ft.uBend,uHeave:ft.uHeave,uRain:{value:0}},vertexShader:`attribute vec4 seed, nrm; uniform float uTime, uRain; varying vec3 vN, vC; varying vec2 vT; varying float vF; ${Bu}
      vec2 around(vec2 p){ return vec2(mod(p.x - cameraPosition.x, 40.0) - 20.0 + cameraPosition.x, mod(p.y - cameraPosition.z, ${tg}.0) - 35.0 + cameraPosition.z); }
      mat2 turn(float a){ float c = cos(a), s = sin(a); return mat2(c, s, -s, c); }
      void main(){ vec3 w, N = nrm.xyz; ${t} vN = N; vT = (position.xy + position.zz * vec2(0.55, 0.45)) * 0.17 + seed.xz * 7.0; float shade = fract(seed.y * 23.0); vC = mix(vec3(0.055, 0.21, 0.44), vec3(0.13, 0.36, 0.58), shade); vF = smoothstep(60.0, 260.0, distance(w, cameraPosition)) * 0.44; w = bend(w); gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.0); }`,fragmentShader:`uniform sampler2D uDent; uniform vec3 uL, uSunC, uSkyC, uGndC, uFogC; varying vec3 vN, vC; varying vec2 vT; varying float vF;
      void main(){ vec4 t = texture2D(uDent, vT); vec3 N = normalize(normalize(vN) + vec3(0.5 - t.x, 0.5 - t.y, t.x - 0.5) * 1.5); vec3 sun = clamp(dot(N, uL) * vec3(0.74, 0.80, 0.83) + vec3(0.26, 0.20, 0.17), 0.0, 1.0);
      vec3 c = vC * (0.80 + 0.4 * t.z) * (uSunC * sun * 1.25 + mix(uGndC, uSkyC, N.y * 0.5 + 0.5) + 0.07); gl_FragColor = vec4(sqrt(mix(c, uFogC, vF)), 1.0); }`}));return a.frustumCulled=!1,a.visible=!1,a}function ng({scene:i,M:e,world:t,camera:n}){let s=(B,J,V,H)=>`float big = fract(seed.x * 53.0); vec2 q = ${B===40?"around(seed.xz * 40.0)":`vec2(mod(seed.x * ${B}.0 - cameraPosition.x, ${B}.0) - ${B/2}.0 + cameraPosition.x, mod(seed.z * 120.0 - cameraPosition.z, 120.0) - 122.0 + cameraPosition.z)`}; float y = mod(seed.y * ${J}.0 - uTime * (14.0 + 5.0 * big), ${J}.0);
    float k = smoothstep(${V}, distance(q, cameraPosition.xz)) * step(seed.w, uRain) * (0.75 + 0.5 * big) * ${H}; vec3 p = position * vec3(0.15, 0.22 + 0.12 * fract(seed.z * 17.0), 0.15);
    mat2 spin = turn(seed.y * 40.0), tip = turn(-0.16 + (fract(seed.y * 37.0) - 0.5) * 1.1); p.xz = spin * p.xz; N.xz = spin * N.xz; p.xy = tip * p.xy; N.xy = tip * N.xy; w = vec3(q.x + y * 0.16, y, q.y) + p * k;`,r=Df(e.crumb,190,s(40,16,"2.5, 6.0","1.0")),o=Df(e.crumbFar,460,s(120,30,"28.0, 40.0","2.2")),a=Df(e.splat,90,`float t = uTime * 1.15 + seed.x * 7.0, id = floor(t), f = floor(fract(t) * 11.0) / 11.0; vec2 h = fract(sin(vec2(dot(vec2(id, seed.x), vec2(12.7, 311.7)), dot(vec2(id, seed.z), vec2(26.9, 183.3)))) * 4375.85), q = around(h * vec2(40.0, ${tg}.0));
    float on = step(seed.w, uRain) * smoothstep(3.0, 6.0, distance(q, cameraPosition.xz)), out1 = f < 0.05 ? 0.45 : f < 0.14 ? 0.85 : 1.0, k = on * out1 * (1.0 - smoothstep(0.40, 0.88, f)) * (0.20 + 0.13 * fract(seed.y * 91.0)); float tall = f < 0.05 ? 2.6 : f < 0.14 ? 1.3 : 0.8;
    mat2 spin = turn(h.x * 40.0); vec3 p = position; p.xz = spin * p.xz; N.xz = spin * N.xz; w = vec3(q.x, 0.02, q.y) + vec3(p.x, p.y * tall, p.z) * k;`),l=new ct,c=et({backdrop:!0,up:!0,round:!0,lump:.7,freq:.05,haze:.12,tint:[.33,.345,.43],glow:.03}),f=[],p=7,d=()=>(p=p*16807%2147483647)/2147483647;for(let[B,J,V,H]of[[215,33,1.75,.15],[170,32.5,1.6,.17],[128,31,1.35,.2]])for(let de=-1.75+d()*.1;de<1.75;de+=H*(.85+.3*d())){let pe=B+d()*14,we=J+(d()-.5)*5;f.push({m:e[d()<.5?"cloud1Far":"cloud2Far"],x:Ml(de)*pe,y:we,z:-Qm(de)*pe,s:V*(.85+.4*d()),r:-de+(d()-.5)*.5,tint:.8+d()*.2})}let g=new rt(bt(Vn(f)),c);g.frustumCulled=!1;let _={uDown:{value:0}},y=["bolt1","bolt2"].map(B=>new rt(bt(e[B]),new Bn({uniforms:_,vertexShader:"attribute vec4 nrm; varying vec3 vN; varying float vH; void main(){ vH = position.y; vN = normalize(mat3(modelViewMatrix) * nrm.xyz); vec4 p = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * p; }",fragmentShader:"uniform float uDown; varying vec3 vN; varying float vH; void main(){ if (vH < 1.0 - uDown) discard; vec3 N = normalize(vN); float l = clamp(dot(N, vec3(-0.55, 0.45, 0.70)) * 0.75 + 0.25, 0.0, 1.0); gl_FragColor = vec4(mix(vec3(0.93, 0.58, 0.16), vec3(1.0, 0.93, 0.56), l), 1.0); }"}))),h=[r,o,a],u=new ct;u.add(...y),u.visible=!1,l.add(g,u),l.visible=!1,i.add(...h,l);for(let B of y)B.frustumCulled=!1;y.forEach(B=>{B.renderOrder=-8.4}),g.renderOrder=-8.3,a.renderOrder=-2,r.renderOrder=o.renderOrder=8;let v=12,w=6,S=et({up:!0,round:!0,lump:.6,freq:.1,tint:[.98,.95,.94],glow:.16}),M=new Di(bt(e.cloud1Far),S,v);M.frustumCulled=!1,M.visible=!1,i.add(M);let b=new en,m=Zi(),E=Zi(),A=new In,P=Zi(0,1,0),O=(B,J)=>{let V=Ml(B*127.1+J*311.7)*43758.5;return V-Math.floor(V)},N=B=>{let J=Math.floor(-n.position.z/w)-1;for(let V=0;V<v;V++){let H=J+V,de=(H%80+80)%80,pe=H%2?1:-1,we=H*w,j=pe*(11+9*O(de,1))+1.8*Ml(B*.16+de),Ee=.22+.13*O(de,2);M.setMatrixAt(V,b.compose(m.set(Dt(we)+j,Ee*3.1+.2*Ml(B*.3+de*2)+$d(Dt(we)+j,-we,n.position),-we),A.setFromAxisAngle(P,O(de,3)*6.28),E.set(Ee*1.15,Ee*1.45,Ee*1.5)))}M.instanceMatrix.needsUpdate=!0},I=Zi(),D={kind:"sun",cloud:0,wet:0,mist:0,next:0,flash:9,boom:0},U=(B,J,V,H=0)=>{for(let we in jm)ft[we].value.lerpVectors(eg[we],jm[we],B),H&&ft[we].value.lerp(Nf[we],H);ft.uMist.value=H,ft.uSkyC.value.addScalar(J*.3),ft.uSunC.value.addScalar(J*.16),ft.uStorm.value=B,ft.uFlash.value=J,ft.uShade.value=(1-.55*B)*(1-.45*H),ft.uWet.value=V,c.uniforms.uGlow.value=.03+.22*J;let de=1-.3*V;t.ground.uniforms.uTint.value.set(de,de*.99,1-.24*V);let pe=1-.5*B;t.clouds.uniforms.uTint.value.set(pe,pe,pe*1.04)},X=B=>{D.kind=B,D.mist=B==="fog"?1:0,D.wet=B==="rain"||B==="storm"?1:0,D.cloud=D.wet?B==="storm"?1:.78:0,D.next=3,D.flash=9,D.boom=0,t.rainy(D.wet>0),t.foggy(D.mist>0)};return{S:D,plan(B,J){if(!B)return X("sun");let V=pe=>Ke[pe]>0?(Ke[pe]--,!1):!J,H=V("dry");V("mist")?(Ke.mist=hf(),X("fog")):H?(Ke.dry=Cr()<.5?4:5,X(Cr()<.55?"rain":"storm")):X("sun"),Mr()},go(B){eg=Bi[B].light,Nf.uFogC=Bi[B].mist||VM,ft.uSky.value=Bi[B].sky},force:X,clear(){U(0,0,0),ul(0)},step(B){if(D.flash+=B,D.kind==="storm"&&(D.next-=B)<=0){D.next=8+Cr()*7,D.flash=0,D.boom=.9+Cr()*.9,n.getWorldDirection(I);let pe=Math.atan2(I.x,-I.z)+(Cr()-.5)*.75,we=36,j=176,Ee=we*(1.15+Cr()*.3),Ie=Cr()<.5;u.position.set(Ml(pe)*j,-.075*j,-Qm(pe)*j),u.rotation.y=-pe,u.scale.set(Cr()<.5?-Ee:Ee,we+.075*j-1,Ee),y.forEach((Oe,ie)=>{Oe.visible=ie===0===Ie})}D.boom>0&&(D.boom-=B)<=0&&vm(.9);let J=D.flash,V=J<.12?rh(J/.12):Math.exp(-(J-.12)*4.2);_.uDown.value=rh(J/.13)*(J<.5?1.1:kM(0,1.1*(1-rh((J-.5)/.3)))),U(rh(D.cloud),J<2?V:0,D.wet,D.mist),M.visible=D.mist>0,D.mist&&N(ft.uTime.value);let H=D.wet>0,de=D.kind==="storm"?1:H?.7:0;for(let pe of h)pe.visible=H,pe.material.uniforms.uRain.value=de;ul(de),l.visible=H,H&&l.position.set(n.position.x,0,n.position.z),u.visible=J<1.6},get wet(){return D.wet},get rain(){return r},showAll(B){for(let J of[...h,M,l,u,...y])J.visible=B}}}var pt=i=>document.getElementById(i),Uf=i=>window.ASSETS&&window.ASSETS[i]||`${i}?v=${17}`,{min:Un,max:Qn,abs:Gt,sin:wt,cos:Ai,exp:bl,atan2:Sl,floor:Pr,PI:qn,hypot:oh,random:vn}=Math,gn=(i,e,t)=>i<e?e:i>t?t:i,Dn=(i,e,t)=>i+(e-i)*t,Wi=(i,e)=>1-bl(-i*e),Ri=(i=0,e=0,t=0)=>new se(i,e,t);window.addEventListener("error",i=>{pt("stats").textContent=`problem: ${i.message} \xB7 v${17}`});window.addEventListener("unhandledrejection",i=>{pt("stats").textContent=`problem: ${i.reason&&i.reason.message||i.reason} \xB7 v${17}`});async function GM(){let i=pt("view"),e;try{e=new Lu({canvas:i,antialias:!0,powerPreference:"high-performance",stencil:!1})}catch{pt("loading").classList.add("no"),pt("stats").textContent=`no 3D \xB7 v${17} \xB7 ${navigator.userAgent}`;return}e.outputColorSpace=Br,e.setPixelRatio(1),e.setClearColor(15771752,1);let t=new zr,n=new ri(46,16/9,.5,700);ft.uTex.value=$0(),ft.uDent.value=Z0(),ft.uBend.value=Yd;let s=R=>new Promise((ee,me)=>new Fa().load(Uf(R),ee,void 0,()=>me(new Error(R)))),r=async R=>{if(window.ASSETS)return zu(Uint8Array.from(atob(window.ASSETS[R].split(",")[1]),me=>me.charCodeAt(0)).buffer);let ee=await fetch(Uf(R));if(!ee.ok)throw new Error(`${R} ${ee.status}`);return zu(await ee.arrayBuffer())},[o,a,l,c,f,p,d]=await Promise.all([r("models.bin"),r("garden.bin"),r("jungle.bin"),s("shadows.png"),s("shadows2.png"),s("shadows3.png"),s("shadows4.png")]),g={...o,...a,...l},_={};for(let R of["coin","coinFar","puff","loon"])_[R]=bt(g[R]);let y=uf(g);for(let R of["hatBush","hatCap","hatPink"])_[R]=y.get(R);let h=[sm(t,g,c),hm(t,g,p),pm(t,g,d)],u=h[0];t.add(j0());let v=ng({scene:t,M:g,camera:n,world:{get ground(){return u.ground},get clouds(){return u.clouds},rainy:R=>u.rainy(R),foggy:R=>u.foggy(R)}}),w=et({lump:.45,freq:.36,round:!0}),S=et({lump:.4,freq:.7,round:!0}),M=new ct;M.name="ute",t.add(M);let b=mm(y,g),m=gm();m.set(Ke.ute);let E=[["panels","front"],["tray","back"]].map((R,ee)=>{let me=new ct,Fe=new ct;return Fe.add(new rt(b[R[0]],m.mats[ee]),new rt(b[R[1]],w)),me.add(Fe),M.add(me),{g:me,shell:Fe}}),A=E[1].shell,P=X0.map(([R,ee,me],Fe)=>{let be=new ct,st=new rt(y.get("wheel"),S);return be.position.set(R,ee,me),be.add(st),E[Fe<2?0:1].g.add(be),{hub:be,w:st}}),O=null,N=!1,I={get:(R,ee)=>(N&&O?O:y).get(R,ee)},D=ll(I,S),{root:U,chest:X,head:B,arms:J}=D;U.position.set(...Uu),A.add(U);let V=[.74,.7,.72],H=et({lump:.4,freq:.7,round:!0,tint:V}),de=ll(y,H,{seated:!0}),pe=Ym(y,E[0].shell,A),we=qm(y);M.add(we.root);let j,Ee=Uu,Ie=!1,Oe=()=>x.mode==="title"?Ke.toys:x.toys,ie=R=>{Ie=R,E.forEach(ee=>{ee.g.visible=!R}),we.root.visible=R,Ee=R?If.mate:Uu,(R?we.deck:A).add(U),(R?we.deck:E[0].shell).add(de.root),U.position.set(...Ee),de.root.position.set(...R?If.driver:[.44,.85,-.5]),de.root.scale.setScalar(R?1:.82),H.uniforms.uTint.value.set(...R?[1,1,1]:V),de.open=R,de.look&&de.wear(de.look)},x={stage:"go",run:20,hat:null,lost:!1,y:0,vy:0,gap:0,shock:0,slowT:0,slowV:0,peek:0,dodge:1,wet:!1,plan:{hat:0,cut:1},tally:{},toys:[],mode:"title",s:20,o:0,vo:0,skid:0,drift:0,place:0,nose:0,tilt:0,speed:8,wheel:0,steer:0,yaw:0,lean:0,count:0,grab:0,party:0,view:0,time:0,camYaw:bi(20),puffT:0,face:.5,f:1,turn:0,spin:0,look:0,from0:0,swing:1,tapped:-9,whirl:0,quake:0,high:0,brace:!1,five:0};ie(!1);let ye=R=>{if(R=R&&!!O,R!==N){N=R;for(let ee of["hatBush","hatCap","hatPink"])_[ee]=I.get(ee);_.mine=Gu(I,Ke.looks[0]),D.wear(Ke.looks[0]),j=void 0}},fe=()=>{_.mine=Gu(I,Ke.looks[0]),D.wear(Ke.looks[0]),de.wear(Ke.looks[1]),de.arms.forEach((ee,me)=>{let Fe=me?1:-1;ee.quaternion.setFromUnitVectors(Ri(0,-1,0),Ri(-Fe*.06,-.16,-1).normalize())}),m.set(Ke.ute),pe.show(Oe());let R=ls.find(ee=>ee.id===Ke.ute);we.colour([1,3,5].map(ee=>parseInt((R.id==="rainbow"?"#f07db0":R.c).slice(ee,ee+2),16))),j=void 0};fe();let Te=(()=>{let R=new On(qs.ute*2,qs.ute*2);R.rotateX(-qn/2);let ee=R.attributes.uv;for(let Fe=0;Fe<4;Fe++)ee.setXY(Fe,ee.getX(Fe)/4,.75+ee.getY(Fe)/4);let me=new rt(R,Ln(c,.66));return me.position.y=.055,me.renderOrder=-3,me.material.depthTest=!1,me.frustumCulled=!1,t.add(me),me})(),Se=(()=>{let R=ja.ride,ee=new On(R*2,R*2),me=Object.keys(ja).indexOf("ride"),Fe=ee.attributes.uv;ee.rotateX(-qn/2);for(let st=0;st<4;st++)Fe.setXY(st,(me%4+Fe.getX(st))/4,(1-Pr(me/4)+Fe.getY(st))/2);let be=new rt(ee,Ln(f,.66));return be.position.y=.055,be.renderOrder=-3,be.material.depthTest=!1,be.frustumCulled=!1,be.visible=!1,t.add(be),be})(),Xe=new rt(y.get("gift"),S);Xe.visible=!1,M.add(Xe);for(let R of[M])R.traverse(ee=>{ee.frustumCulled=!1});let Bt=14,He=48,zt=56,Be=40,ke=56,nt=(R,ee,me)=>{let Fe=new Di(R,ee,me);return Fe.frustumCulled=!1,Fe.instanceMatrix.setUsage(Sd),t.add(Fe),Fe},Ze=nt(_.coin,et({lump:.5,freq:.62,glow:.07}),He),_t=nt(_.coinFar,Ze.material,He),ut=et({lump:.4,freq:.4,round:!0}),G=[null,[150,104,214],[84,156,226]].map(R=>nt(R?y.get("loon",{pink:R}):_.loon,ut,6)),Lt=nt(_.puff,et({tint:[.8,.29,.12],lump:.6,freq:.32,glow:.12}),zt),ht=nt(bt(g.crumb),et({tint:[.93,.5,.012],lump:.8,freq:.3,glow:.12}),Be),Mt=(()=>{let ee=new Uint8Array(4096);for(let Fe=0;Fe<1024;Fe++){let be=oh(Fe%32-15.5,Pr(Fe/32)-15.5)/15.5;ee[Fe*4]=255*gn(1-be,0,1)**1.3*1,ee[Fe*4+3]=255}let me=new is(ee,32,32);return me.magFilter=me.minFilter=Fn,me.needsUpdate=!0,me})(),Ce=new On(1,1);Ce.rotateX(-qn/2);let kt=nt(Ce,Ln(Mt,.7),He);kt.position.y=.07,kt.renderOrder=-3,kt.material.depthTest=!1;let Qe=nt(bt(g.crumb),et({tint:[.1,.31,.54],lump:.8,freq:.3,glow:.12}),ke),De=[],L=[],T=[],$=[];for(let R=0;R<ke;R++)$.push({t:9,life:1});for(let R=0;R<zt;R++)L.push({t:9,life:1});for(let R=0;R<Be;R++)T.push({t:9,life:1});x.hat=_.mine?"mine":null;let ne={x:0,y:0,seen:!1},K={l:0,r:0},Pe=R=>Object.assign(R,{fly:-1,big:1,drop:1,pay:-1,dur:0,wait:0,gone:!!R.extra}),Ve=R=>x.s+R.run-x.run,ue=R=>(R.run-x.run)*x.f,ge=R=>R.kind==="high"||R.kind==="loon";function Ue(){De.length=0;for(let be=0;be<Bt;be++)De.push(Pe({extra:!0,i:be,run:0,o:0,y:1.35}));if(x.mode==="title")return;let R=Ee[1]+3.5,ee=(be,st,St,xt)=>De.push(Pe({i:De.length,run:be,o:st,y:St,kind:xt})),me=(be,st=be)=>!Pf(x).some(St=>be<St.at+13&&st>St.at-13)&&!ca.some(St=>be<St.at+8&&st>St.at-8),Fe=(be,st)=>gt.coinAt(be)||3.4*wt(st*.95)+.9*wt(st*2.3);for(let be=34,st=0,St=0;be<zn-26;st++){if(!me(be)){be+=3,st--;continue}if(x.mode==="drive"){ee(be,Fe(be,st),1.35,"road"),be+=17;continue}let xt="ccaccl"[St%6],qt=!gt.busy(be)&&me(be,be+6);if(St++,xt==="a"&&qt){let dn=x.mode==="both"?gn(Fe(be,st),-2.2,2.2):0;[-.2,.15,-.2].forEach((jt,Tn)=>ee(be+Tn*2.7,dn+.25*(Tn-1),R+jt,"high")),be+=5.4+14}else xt==="l"&&qt?(ee(be,x.mode==="both"?gn(Fe(be,st),-2.2,2.2):.3*wt(st),R+1.15,"loon"),be+=15):x.mode==="both"?(ee(be,Fe(be,st),1.35,"road"),be+=14):(ee(be,(st%2?1:-1)*(3.3+2.9*Gt(wt(st*1.7))),1.9+1.7*Gt(wt(st*2.9+1)),"side"),be+=13)}}function Je(R){x.place=R,_r(R),u=h[R],h.forEach(Fe=>{Fe.root.visible=Fe===u}),v.go(R),Lt.material.uniforms.uTint.value.set(...Bi[R].dust);let ee=document.documentElement.classList,me=(R+1)%(Ke.found+1);h.forEach((Fe,be)=>{ee.toggle("in"+be,be===R),ee.toggle("go"+be,be===me)}),ee.toggle("found",Ke.found>0)}function z(R,ee=!1){let{hat:me,lost:Fe}=x,be=ee&&x.place<h.length-1;ee&&(Ke.place=be?x.place+1:0,Ke.found=Qn(Ke.found,Ke.place),Mr()),Je(Ke.place),x.paused=!1,x.mode=R,x.stage="go",document.body.className=R;let st=R!=="title",St=be?Ie:x.next==="ride"||Ke.ride===0;be||(x.rode=x.next==="ride",st&&!St&&Ke.ride--),St!==Ie&&ie(St),x.riding=St,x.gift&&(x.gift=null,Xe.visible=!1),pt("prize").className="",pt("counter").classList.remove("full"),Yt(),be||(x.toys=[...Ke.toys]),pe.show(Oe()),Object.assign(x,{s:st?0:20,run:st?0:20,o:0,vo:0,skid:0,drift:0,yaw:0,y:0,vy:0,gap:0,shock:0,slowT:0,peek:0,party:0,grab:0,nose:0,tilt:0,f:1,turn:0,spin:0,look:0,tapped:-9,whirl:0,quake:0,brace:!1,chestT:0,target:null,hat:_.mine?"mine":null,lost:!1,view:st?1:0,speed:st?2:8,tally:{},plan:{hat:vn()<.6?0:1,cut:vn()<.4?0:1,bee:Pr(vn()*3),grub:Pr(vn()*3)}}),be&&Object.assign(x,{hat:me,lost:Fe}),ee&&(Object.assign(x,{y:10.5,vy:-1,party:1.6}),Em()),x.camYaw=bi(x.s),st&&x.next&&!St?v.force(x.next):v.plan(st,St),st&&(x.next=null,Vt());for(let xt of[L,T,$])for(let qt of xt)qt.t=9;gt&&gt.fresh(),Le.price(0),Me.t=-1,Me.long=Ye,k.pad=null,Ne(be?x.count:0,!0),Ue(),tt.fresh(),ne.x=0,ne.seen=!1,Y=null,M.visible=!0}let xe=(R,ee,me)=>{R.style.transform=`translateY(${(100-96*Un(1,ee/me)**.9).toFixed(1)}%)`},he=R=>{Ke.coins=gn(Ke.coins+R,0,ro),Mr(),xe(pt("heap2"),Ke.coins,ro)},Ne=(R,ee)=>{x.count=R,x.gift&&x.gift.t<1.3&&(R=cl),fo(pt("count"),R),xe(pt("heap"),R,cl);let me=pt("counter");me.classList.remove("bump"),me.offsetWidth,R&&!ee&&me.classList.add("bump")},Le={travel(){Ot(()=>z(x.mode,!0),!0)},mateHead(R,ee){B.updateWorldMatrix(!0,!1),R.set(0,ee?0:.3,0).applyMatrix4(B.matrixWorld)},leap(R){Me.t=0,Me.got=!0,Me.kind=0,Me.long=gn(R+Ye/2,Ye,1.9),vf(),Le.count("jump")},hang(R){Me.t>=0&&(Me.long=Qn(Me.long,Me.t+R+Ye/2))},slow(R,ee){x.slowV=R,x.slowT=ee},hop(R){x.vy=R,x.y=Qn(x.y,.01)},party(R){x.party=R},count(R){x.tally[R]=(x.tally[R]||0)+1},price(R){pt("price").style.display=R?"":"none",fo(pt("cost"),R)},spill(){let R=Un(5,x.count);if(!R){co();return}let ee=0;Le.mateHead(Cn);for(let me of Ge(R))Object.assign(Pe(me),{gone:!1,run:x.run+14+ee*5,o:gn(x.o*.5+(ee%2?1:-1)*(.6+vn()*2.4),-4,4),y:1.35,drop:0,wait:ee*.05,from:Cn.clone()}),ee++;Ne(x.count-ee),he(-ee),co(),ym(ee)},pay(R,ee){let me=0;Le.mateHead(Cn);for(let Fe of Ge(R))Object.assign(Pe(Fe),{gone:!1,pay:0,wait:me*.11,from:Cn.clone(),to:ee.clone()}),me++;Ne(Qn(0,x.count-R)),he(-R)},treat(R,ee){let me=0;for(let Fe of Ge(ee))Object.assign(Pe(Fe),{gone:!1,run:x.run,fly:0,dur:.45+me*.16,from:Ri(R.x+(me-(ee-1)/2)*.5,R.y+.3*(me%2),R.z)}),me++},puffs(R,ee){for(let me of L){if(!ee)break;if(me.t<me.life)continue;ee--;let Fe=vn()*6.283;Object.assign(me,{t:0,life:.7+vn()*.4,x:R.x+Ai(Fe)*.4,y:.25,z:R.z+wt(Fe)*.4,vx:Ai(Fe)*3,vy:.8+vn(),vz:wt(Fe)*3,size:.45+vn()*.4,r:vn()*6})}},drops(R,ee,me,Fe){for(let be of $){if(!ee)break;if(be.t<be.life)continue;ee--;let st=vn()*6.283,St=.4+vn()*.6;Object.assign(be,{t:0,life:Fe?.45:.8,x:R.x,y:R.y,z:R.z,vx:Ai(st)*me*St,vz:wt(st)*me*St,vy:(Fe?1.6:3)+vn()*me,size:(Fe?.1:.16)+vn()*.14})}},burst:(...R)=>ce(...R),hand:R=>R.copy(ii),ended(){let R=pt("won");R.innerHTML="",x.toys.forEach(ee=>{let me=Ei.findIndex(be=>be.id===ee),Fe=document.createElement("i");Fe.style.backgroundPosition=`${me%7*100/6}% ${Pr(me/7)*100}%`,R.appendChild(Fe)}),pt("end").classList.toggle("loot",x.toys.length>0)}},Ge=R=>{let ee=De.filter(me=>me.extra&&me.fly<0&&me.pay<0&&me.drop>=1);return[...ee.filter(me=>me.gone),...ee.filter(me=>!me.gone&&ue(me)<-14)].slice(0,R)};function q(R,ee){if(R.gone||R.fly>=0||R.drop<1)return;let me=Ve(R);if(ge(R)&&Le.count("high"),R.kind==="loon"){R.gone=!0,Wt.set(Dt(me)+R.o,R.y,-me),ce(Wt,16,5),Tm(),Le.treat(Wt.setY(R.y-1.2),2),Le.count("pop");return}R.fly=0,R.dur=0,R.from=Ri(Dt(me)+R.o,R.y,-me),x.grab=.45,x.target=R,ee||br()}function W(){let R=Ei.map(st=>st.id),ee=R.filter(st=>!x.toys.includes(st)),me=ee.filter(st=>!Ke.won.includes(st)),Fe=me.length&&vn()<.6?me:ee.length?ee:R,be=Fe[Pr(vn()*Fe.length)];Ke.won.includes(be)||Ke.won.push(be),x.toys.includes(be)||x.toys.push(be),x.gift={id:be,t:0},Ne(Qn(0,x.count-cl),!0),Mr(),Sm(),pt("counter").classList.add("full")}function Q(R,ee){let me=x.gift;if(!me)return;let Fe=me.t;me.t+=R;let be=me.t,st=Ie?5.6:3.7,St=xt=>Fe<xt&&be>=xt;if(St(1.3)&&(pt("counter").classList.remove("full"),Ne(x.count,!0),Le.party(3.2)),Xe.visible=be>1&&be<2.5,Xe.visible){let xt=Un(1,(be-1)/.45),qt=Qn(0,be-1.45),dn=.22*bl(-qt*6)*Ai(qt*24)*(be>1.45?1:0),jt=be>2.25?1+(be-2.25)*1.6:1;Xe.position.set(0,Dn(st+7,st,xt*xt),.6),Xe.scale.set(jt*(1+dn*.6),jt*(1-dn),jt*(1+dn*.6)),Xe.rotation.set(0,.5,be>1.6?.13*wt((be-1.6)*34)*Un(1,(be-1.6)*2):0)}if(St(1.45)&&zi(),St(2.5)){Xe.getWorldPosition(Cn),Le.burst(Cn.clone(),40,8),bm(),lo(),pe.show(Oe()),pe.pop(me.id);let xt=Ei.findIndex(qt=>qt.id===me.id);pt("prize").firstElementChild.style.backgroundPosition=`${xt%7*100/6}% ${Pr(xt/7)*100}%`,pt("prize").className="on"}St(2.7)&&Ks(),be>5.4&&(pt("prize").className="",x.gift=null)}function re(R,ee){Ne(x.count+1),he(1),qu(x.count-1),R.gone=!0,ce(ee,7,3),x.count>=cl&&!x.gift?W():x.count%10===0&&(x.party=2.2,lo(),ce(ee,26,6))}function ce(R,ee,me){for(let Fe of T){if(!ee)break;if(Fe.t<Fe.life)continue;ee--;let be=vn()*6.283,st=vn();Fe.t=0,Fe.life=.6+vn()*.5,Fe.x=R.x,Fe.y=R.y,Fe.z=R.z,Fe.vx=Ai(be)*me*st,Fe.vz=wt(be)*me*st-x.speed*x.f*.8,Fe.vy=2+vn()*me,Fe.size=.12+vn()*.14}}let F=()=>{let R=null,ee=1,me=Ri(),Fe=n.aspect;for(let be of De){if(be.gone||be.fly>=0||be.drop<1)continue;let st=ue(be),St=Ve(be);if(st>(v.S.mist?40:62)||st<-9||(me.set(Dt(St)+be.o,be.y+Qo(Dt(St)+be.o,-St,n.position),-St).project(n),me.z>1||Gt(me.x)>1.1))continue;let xt=oh(n.position.x-Dt(St)-be.o,n.position.z+St),qt=.6/(xt*.4245),dn=oh((me.x-ne.x)*Fe,me.y-ne.y)/Qn(.17,qt*1.7);dn<ee&&(ee=dn,R=be)}return R},Y=null,le="remote",ve=R=>{le="remote",ne.x=R.clientX/innerWidth*2-1,ne.y=1-R.clientY/innerHeight*2,ne.seen=ne.steer=!0,K.l=K.r=0},ze=window.PointerEvent?"pointer":"mouse";addEventListener(ze+"move",ve,{passive:!0}),addEventListener(ze+"down",R=>{ve(R),sa(),!(ot.S.on||x.paused)&&(R.target.closest&&R.target.closest("button")||gt.press(!0)||_e("pointer"))});let Me={t:-1,kind:3,land:9,got:!1},Ye=.9,Tt=1.55;function _e(R){if(!(x.mode==="title"||x.stage!=="go"||x.paused||ot.S.on||x.tapBy!==R&&x.time-x.tapped<.3)){if(x.tapped=x.time,x.tapBy=R,gt.feed(ii)){x.grab=.35,x.target=null;return}if(R==="pointer"&&x.mode==="collect"){let ee=F();if(ee&&!ge(ee)){q(ee);return}}Me.t<0&&(Me.t=0,Me.got=!1,Me.long=Ye,Me.kind=(Me.kind+1)%4,vf(),Le.count("jump"))}}let Ae=1.5,Rt=()=>De.some(R=>!R.gone&&R.fly<0&&ue(R)<-5&&ue(R)>-170),lt=()=>x.mode!=="title"&&x.stage==="go"&&!x.paused&&!(x.turn>0)&&x.y<.2&&x.run<zn-58&&!gt.cutting&&(x.f<0||x.run>14);function mt(){lt()&&(x.turn=Ae,x.from0=x.spin,x.swing=x.o*x.f>0?1:-1,ne.steer=!1,ne.x=0,Am(),Le.count("turn"))}pt("turn").onclick=()=>{mt(),pt("turn").blur()};let At="",Vt=()=>{pt("about").textContent=x.next?`next drive: ${{fog:"fog",rain:"rain",storm:"thunderstorm",ride:"dinosaur ride"}[x.next]}`:At};pt("corner").onclick=()=>{if(x.mode!=="title"||sn)return;let R=[null,"fog","rain","storm","ride"];x.next=R[(R.indexOf(x.next||null)+1)%R.length],sa(),Js(),Vt();let ee=x.next==="ride"||Ke.ride===0;ee!==Ie&&(ie(ee),x.riding=ee)};let Yt=()=>{let R=x.mode!=="title"&&k.on;pt("tip").className=R?"on":"",x.tip=R?8:0},sn=!1,Ot=(R,ee)=>{sn||(sn=!0,ee||(sa(),Js(),R!=="title"&&cn()),pt("wipe").className="on",setTimeout(()=>{typeof R=="function"?R():z(R),setTimeout(()=>{pt("wipe").className="",sn=!1},90)},230))},cn=()=>{try{if(!document.fullscreenElement){let R=document.documentElement.requestFullscreen();R&&R.catch(()=>{})}}catch{}};pt("drive").onclick=()=>Ot("drive"),pt("collect").onclick=()=>Ot("collect"),pt("both").onclick=()=>Ot("both"),pt("build").onclick=pt("me").onclick=()=>Ot(()=>ot.open(x.mode==="drive"?1:0)),pt("home").onclick=()=>Ot("title"),pt("again").onclick=()=>{gt.choosing?Ot(x.mode):gt.poke()},pt("next").onclick=()=>{if(!gt.choosing||sn){gt.poke();return}Js(),gt.dive(),pt("next").blur()},pt("place").onclick=()=>Ot(()=>{Ke.place=(Ke.place+1)%(Ke.found+1),Mr(),z("title")}),pt("pads").onclick=()=>{sa(),Js(),setTimeout(()=>{location.href=`pads.html?v=${17}`},150)};let Pn={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]},Mn=()=>ot.S.on||x.paused||x.mode==="title"||x.stage==="end",Yn=()=>{ff(!1,0),ul(0),hl(0)},Ci=R=>{R===!!x.paused||R&&(sn||ot.S.on||x.mode==="title"||x.stage==="end")||(x.paused=R,document.body.classList.toggle("paused",R),R?(Yn(),K.l=K.r=0):(ne.seen=!1,document.activeElement&&document.activeElement.blur()),Js())};pt("onward").onclick=()=>Ci(!1),pt("home3").onclick=()=>Ot("title"),pt("halt").onclick=()=>Ci(!0),pt("me3").onclick=pt("me").onclick,addEventListener("keydown",R=>{let ee=Pn[R.key];if(R.key==="Enter"&&!Mn()&&!(document.activeElement&&document.activeElement.closest("button"))&&!R.repeat){R.preventDefault(),gt.press(!1)||_e("key");return}if(ee){if(ee[1]>0&&!Mn()&&!R.repeat&&!(k.on&&Gt(k.y)>.3)&&mt(),R.preventDefault(),Mn()){le="pad",R.repeat||C(...ee);return}ee[0]&&(ee[0]<0?K.l=1:K.r=1,R.repeat||gt.pick(ee[0]))}});function C(R,ee){let me=document.activeElement,Fe=[...document.querySelectorAll("button")].filter(dn=>dn.offsetWidth&&getComputedStyle(dn).visibility!=="hidden"),be=dn=>{let jt=dn.getBoundingClientRect();return[jt.left+jt.width/2,jt.top+jt.height/2]};if(!Fe.includes(me)){(ot.S.on?pt("shelf").firstChild:x.paused?pt("onward"):x.stage==="end"?pt("next"):R>0?pt("collect"):pt("drive")).focus({focusVisible:!0});return}let[st,St]=be(me),xt=null,qt=1e9;for(let dn of Fe){if(dn===me)continue;let[jt,Tn]=be(dn),Ji=(jt-st)*R+(Tn-St)*ee,fs=Gt((jt-st)*ee)+Gt((Tn-St)*R);if(Ji<8||fs>Ji*2.2)continue;let er=Ji*(fs<(R?me.offsetHeight:me.offsetWidth)*.4?.4:1)+fs*1.8;er<qt&&(qt=er,xt=dn)}xt&&(xt.focus({focusVisible:!0}),br())}let k={x:0,y:0,tilt:0,on:!1,down:!1,side:0,wait:0,back:!1,again:0,pad:null,pull:0},ae=()=>{let R=document.activeElement&&document.activeElement.closest("button");return R&&R.offsetWidth&&getComputedStyle(R).visibility!=="hidden"?R:null},te=!1,oe=()=>{let R=le==="pad"&&Mn();if(R!==te&&(te=R,document.documentElement.classList.toggle("steer",R)),R&&!sn&&!ae()){let ee=ot.S.on?pt("shelf").firstChild:x.paused?pt("onward"):x.stage==="end"?pt("next"):pt("drive");ee&&ee.focus({focusVisible:!0})}};function qe(R){if(oe(),(k.wait-=R)>0)return;let ee=null,me=0,Fe=0,be=!1,st=!1;try{for(let jt of navigator.getGamepads?navigator.getGamepads():[])if(jt&&jt.connected&&jt.axes.length>1&&jt.buttons.length){let Tn=tr=>!!(jt.buttons[tr]&&jt.buttons[tr].pressed),Ji=(Tn(15)?1:0)-(Tn(14)?1:0)||jt.axes[0],fs=(Tn(13)?1:0)-(Tn(12)?1:0)||jt.axes[1];ee=jt;let er=x.mode==="both"&&!Mn();er&&k.pad===null&&(Gt(Ji)>.5||Gt(fs)>.5)&&(k.pad=jt.index),(!er||k.pad===null||k.pad===jt.index)&&(Gt(Ji)>Gt(me)&&(me=Ji),Gt(fs)>Gt(Fe)&&(Fe=fs)),be=be||Tn(0)||Tn(1)||Tn(2)||Tn(3),st=st||Tn(8)||Tn(9)||Tn(16)||Tn(17)||Tn(4)&&Tn(5)}}catch{ee=null}if(!!ee!==k.on&&(k.on=!!ee,document.documentElement.classList.toggle("pad",k.on),Yt()),!ee){k.wait=.5,k.x=k.y=0,k.pad=null;return}k.y=Fe;let St=le==="pad";(be||st||Gt(me)>.5||Gt(Fe)>.5)&&(le="pad"),k.x=Gt(me)<.15?0:(me-.15*Math.sign(me))/.85;let xt=Gt(Fe)>Gt(me)&&Gt(Fe)>.6?Math.sign(Fe):0,qt=xt?0:me>.6?1:me<-.6?-1:0,dn=(qt||xt)&&(qt!==k.side||xt!==k.tilt);if(dn?k.again=.45:(qt||xt)&&Mn()&&(k.again-=R)<=0&&(k.again=.17,dn=!0),dn&&(Mn()?St&&ae()&&C(qt,xt):qt&&x.stage!=="go"&&gt.pick(qt)),k.side=qt,k.tilt=xt,Fe>.7&&Gt(me)<.5&&!Mn()){let jt=k.pull;k.pull+=R,jt<.22&&k.pull>=.22&&mt()}else Fe<.4&&(k.pull=0);if(be&&!k.down)if(sa(),Mn()){let jt=ae();jt&&te&&jt.click()}else gt.press(!1)||_e("pad");k.down=be,st&&!k.back&&(ot.S.on?pt("done").click():x.stage==="end"?Ot("title"):Ci(!x.paused)),k.back=st,oe()}addEventListener("keyup",R=>{R.key==="ArrowLeft"&&(K.l=0),R.key==="ArrowRight"&&(K.r=0)}),addEventListener("contextmenu",R=>R.preventDefault());let it=[720,810,900,1080],$e=[24,25,30,48,50,60,72,75,90,100,120,144,165],Re=+new URLSearchParams(location.search).get("q")||0,We=!1,tt={size:it.length-1,good:0,need:4,wait:30,hold:0,slow:0,sum:0,trial:null,n:0,t0:0,last:0,low:0,skip:2,fps:0,hz:60,work:0,gaps:[],fresh(){this.low=0,this.skip=2,this.slow=this.sum=0,this.trial&&(this.size=this.trial.from,this.trial=null,Nt())},to(R){this.size=R,this.slow=this.sum=this.good=0,this.skip=1,Nt()},tick(R,ee=0){if(!this.t0){this.t0=this.last=R;return}this.gaps.push(R-this.last),this.last=R,this.work+=ee,this.n++;let me=R-this.t0;if(me<1e3)return;this.fps=this.n*1e3/me;let Fe=this.work/this.n,be=this.gaps.sort((xt,qt)=>xt-qt),st=1e3/be[Pr(be.length*.25)],St=$e.find(xt=>Gt(xt-st)<xt*.03);this.hz=St||Math.round(st),this.n=0,this.t0=R,this.work=0,this.gaps.length=0,this.skip>0?this.skip--:((!this.low||this.fps<this.low)&&(this.low=this.fps),!Re&&!We&&this.judge(this.fps)),pt("stats").textContent=`${Math.round(this.fps)} fps${this.low?` \xB7 lowest ${Math.round(this.low)}`:""} \xB7 ${i.height}p \xB7 screen ${this.hz} \xB7 work ${Fe.toFixed(1)} \xB7 v${17}`},judge(R){this.hold--;let ee=this.hz>=48&&this.hz<60?this.hz:60;if(this.trial){let me=this.trial;if(me.sum+=R,++me.n<2)return;this.trial=null,me.sum/2>me.before+2.5?(this.need=Un(90,this.need*4),this.good=0):(this.hold=this.wait,this.wait=Un(600,this.wait*4),this.to(me.from))}else R<ee*.9?(this.good=0,this.sum+=R,++this.slow>=2&&this.size>0&&this.hold<=0&&(this.trial={from:this.size,before:this.sum/this.slow,n:0,sum:0},this.to(Qn(0,this.size-(this.size===it.length-1?2:1))))):(this.slow=this.sum=0,R>ee*.95&&++this.good>=this.need&&this.size<it.length-1&&this.to(this.size+1))}};function Nt(){let R=innerWidth/innerHeight,ee=Math.round(innerHeight*(devicePixelRatio||1)),me=Re||Un(We?1440:it[tt.size],ee);e.setSize(Math.round(me*R),me,!1),n.aspect=R,n.fov=R<1.4?62:46,n.updateProjectionMatrix()}addEventListener("resize",Nt),Nt(),document.addEventListener("visibilitychange",()=>{_m(document.hidden),tt.n=0,tt.t0=0,tt.work=0,tt.gaps.length=0,tt.skip=2});let ot=Km({kit:y,near:{get:(R,ee,me)=>(O||y).get(R,ee,me)},blob:Mt,shadowMap:c,ute:M,paint:m,toys:pe,worn:Oe,onCoins:()=>he(0),onDone:()=>Ot(()=>{let R=ot.S.hatWas,ee=Ke.looks[0];ot.close(),We=!1,$t&&($t.dispose(),$t=null),tt.fresh(),Nt(),fe();let me=ee.hat+ee.dye;((x.mode==="title"||!x.lost)&&(x.hat==="mine"||!x.hat)||me!==R)&&(x.hat=_.mine?"mine":null,x.lost=!1,gt.skipShop()),Ne(x.count,!0),Ie!==x.riding&&ie(x.riding),x.paused&&(xo(1e-4),Yn()),ne.seen=!1,K.l=K.r=0,ah=performance.now()})}),$t=null,un=new rt(new On(2,2),new Bn({depthTest:!1,depthWrite:!1,uniforms:{map:{value:null}},vertexShader:"varying vec2 p; void main(){ p = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:"uniform sampler2D map; varying vec2 p; void main(){ gl_FragColor = vec4(texture2D(map, p).rgb, 1.0); }"}));un.frustumCulled=!1,ot.paint=()=>{let R=i.width,ee=i.height;$t?($t.width!==R||$t.height!==ee)&&$t.setSize(R,ee):($t=new xi(R,ee,{samples:4,minFilter:bn,magFilter:bn}),e.properties.get($t).__useRenderToTexture=!1),e.setRenderTarget($t),e.render(ot.scene,ot.camera),e.setRenderTarget(null),un.material.uniforms.map.value=$t.texture,e.render(un,ot.camera)};let hn=ot.open;ot.open=R=>{ot.S.hatWas=Ke.looks[0].hat+Ke.looks[0].dye,Yn(),v.clear(),ft.uHeave.value.set(0,0,0,0),ft.uSunDir.value.copy(tl),Ie&&ie(!1),Se.visible=!1,hn(R),We=!0,tt.fresh(),Nt()};let gt=Hm({scene:t,M:g,geo:_,bigShadow:f,greenShadow:p,wildShadow:d,blob:Mt,G:x,ptr:ne,camera:n,act:Le}),at=new en,ni=new In,tn=new In,Fs=new Mi,Cn=Ri(),go=Ri(),ii=Ri(),wn=Ri(),Qt=Ri(0,-1,0),En=Ri(),yi=Ri(),xn=Ri(),Wt=Ri(),jn=(R,ee,me,Fe,be,st,St,xt,qt=0,dn=0,jt=0)=>{R.setMatrixAt(ee,at.compose(Cn.set(me,Fe,be),ni.setFromEuler(Fs.set(qt,dn,jt)),go.set(st,St,xt)))},ds=R=>(R=gn(R,0,1),R*R*(3-2*R)),ig=R=>{let ee=gn((R-.6)/.2,0,1),me=wt(ee*qn);return{along:ds(R/.46),y:R<.3?5.7*wt(R/.3*qn/2):R<.6?Dn(5.7,2.3,((R-.3)/.3)**2):R<.8?2.3+.1*wt(ee*38)*me:Dn(2.3,-5.2,((R-.8)/.2)**2),pitch:R<.14?.5*ds(R/.14):Dn(.5,-qn/2,ds((R-.14)/.38)),roll:.13*wt(ee*32)*me}},Ff=.5;function xo(R){x.time+=R,ft.uTime.value=x.time,qe(R);let ee=x.mode!=="title",me=x.mode==="drive"||x.mode==="both",Fe=gt.leap(),be=x.mode==="drive"?13:x.mode==="both"?10:x.mode==="collect"?8.5:8;x.slowT=Qn(0,x.slowT-R),x.shock=Qn(0,x.shock-R),x.wet&&(be=Un(be,8.5)),x.slowT>0&&(be=Un(be,x.slowV));let st=be;ee&&(be=gt.speed(be));let St=x.turn>0;St&&(be=Un(be,4.2)),x.speed+=(be-x.speed)*Wi(x.slowT>0||be<st?7:1.7,R),be===0&&x.speed<.05&&(x.speed=0),Fe>=0&&(x.speed=0);let xt=Fe>=0?ig(Fe):null;xt?x.from||(x.from={o:x.o,run:x.run}):x.from=null,xt&&(x.vo=0,x.o=Dn(x.from.o,0,xt.along));let qt=1.2*wt(x.time*.5),dn=null;me&&(x.mode==="drive"&&(K.l||K.r)&&x.stage==="go"&&(ne.x=gn(ne.x+(K.r-K.l)*R*1.4,-.75,.75),ne.seen=ne.steer=!0),k.x?(dn=x.f*Math.sign(k.x)*Math.pow(Gt(k.x),1.4),qt=x.o+dn*3,ne.steer=!1):x.mode==="drive"&&ne.seen&&ne.steer!==!1?qt=x.f*ne.x*n.aspect*.4245*10.5/(1-Ff):(qt=k.on?x.o:0,k.on&&(dn=0)),qt=gn(qt,-gt.edge(-1),gt.edge(1)));let jt=qt;ee&&(qt=gt.drift(qt));let Tn=me&&x.stage==="go"&&qt===jt,Ji=Math.sign(x.vo),fs=ee&&Tn?v.wet:0,er=Ji&&x.o*Ji>gt.edge(Ji)-.6?1:1-.62*fs,tr;if(Tn&&dn!==null){let Z=gn(dn*6.5,(-gt.edge(-1)-x.o)*3,(gt.edge(1)-x.o)*3);tr=(Z-x.vo)*(Gt(Z)<Gt(x.vo)?8:5)*er,x.skid=Z-x.vo}else{let Z=Tn?4.4:me&&x.stage==="go"?6.5:2.4,Pt=(qt-x.o)*Z/2;tr=((Tn?gn(Pt,-7.5,7.5):Pt)-x.vo)*2*Z*er,x.skid=gn(Pt,-7.5,7.5)-x.vo}let ha=x.f;St&&(x.turn=Qn(0,x.turn-R),x.spin=x.from0+x.swing*qn*ds(1-x.turn/Ae),ha=Ai(x.spin),x.f=ha<0?-1:1,tr=0,x.skid=0,x.vo=-wt(x.spin)*x.speed,qt=x.o,!x.turn&&Gt(x.spin)>4&&(x.look-=x.spin,x.spin=0)),x.look+=(x.spin-x.look)*Wi(St?3.2:4.5,R),x.back=ee&&Ai(x.look)<0,x.f<0&&!St&&(x.run<14||!De.some(Z=>!Z.gone&&ue(Z)>-3&&ue(Z)<170))?(x.done1=(x.done1||0)+R)>.35&&(x.done1=0,mt()):x.done1=0,x.drift+=(gn(x.skid*x.f*.055,-.26,.26)*fs-x.drift)*Wi(6,R),x.vo=gn(x.vo+tr*R,-11,11),x.stage==="go"||Fe>=0?x.o+=x.vo*R:x.vo=0,x.s+=x.speed*ha*R,x.run+=x.speed*ha*R;let Vf=x.s>Ht?1:x.s<0?-1:0;if(Vf){let Z=Vf*Ht;x.s-=Z,ee||(x.run-=Z);for(let Pt of De)Pt.from&&(Pt.from.z+=Z),Pt.to&&(Pt.to.z+=Z);for(let Pt of[L,T,$])for(let on of Pt)on.z+=Z;gt.shift(Z)}(x.y>0||x.vy>0)&&(x.vy-=17*R,x.y+=x.vy*R,x.y<=0&&(x.y=0,x.vy<-2.4?(x.vy*=-.38,x.y=.01,zi(),Gt(x.o)<an&&!x.wet&&Le.puffs(Wt.set(Dt(x.s)+x.o,0,-x.s+1),5)):x.vy=0));let Gf=bi(x.s),da=Dt(x.s)+x.o,Ir=-x.s,sg=Sl(Gf*Qn(x.speed,1)+(St?0:x.f*x.vo),Qn(x.speed,1));x.yaw+=(sg-x.yaw)*Wi(16,R),x.steer+=((St?-.55*x.swing:gn(x.f*(qt-x.o)*.16+(bi(x.s+6*x.f)-Gf)*1.2,-.55,.55))-x.steer)*Wi(18,R),x.lean+=((St?.08*x.swing*wt(qn*x.turn/Ae):gn(-tr*x.f*.0016,-.09,.09))-x.lean)*Wi(9,R);let Wf=Gt(x.o)<an-.6,lh=Wf?.012:.03,_n=x.time,wl=xt?xt.y+x.high*xt.along:x.y,ch=xt?Ir-xt.along*(zn-1.5-x.from.run):Ir,uh=xt?Dn(da,Dt(x.s+zn-x.run),xt.along):da;M.visible=Fe<1,x.whirl=Qn(0,x.whirl-R);let fa=(x.spin-x.yaw-x.drift+4*qn*(x.whirl>0?ds(1-x.whirl/1.5):0))*(xt?1-xt.along:1);M.position.set(uh,wl,ch),xt?M.rotation.set(xt.pitch,fa,xt.roll,"YXZ"):(x.tilt+=((x.y>.02?x.nose:0)-x.tilt)*Wi(11,R),M.rotation.set(gn(x.vy*.02,-.12,.12)+x.tilt,fa,0,"YXZ")),Te.position.set(uh-Rn[0]*wl*.6,.055,ch-Rn[2]*wl*.6),Te.rotation.y=Se.rotation.y=fa-(Ai(x.spin)<0?qn:0),Se.position.copy(Te.position),Te.visible=Fe<.36&&!Ie,Se.visible=Fe<.36&&Ie;let hh=Un(1,x.speed/6),rg=lh*(wt(_n*21)+wt(_n*33.7))*hh+.006*wt(_n*40)+.012;for(let Z of E)Z.shell.rotation.set(lh*.35*wt(_n*17)*hh,0,-x.lean+lh*.4*wt(_n*13.3)*hh),Z.shell.position.y=rg+.9*Gt(Z.shell.rotation.z)+1.7*Gt(Z.shell.rotation.x);if(E[0].g.position.z=-x.gap,E[1].g.position.z=x.gap*.85,E[0].g.rotation.x=gn(x.gap,-.2,1.3)*.14,E[1].g.rotation.x=-gn(x.gap,-.2,1.3)*.12,M.scale.z=x.gap<0?1+x.gap:1,x.wheel-=x.speed*R/.52,P.forEach((Z,Pt)=>{Z.w.rotation.x=x.wheel,Z.hub.rotation.y=Pt<2?-x.steer:0}),Ie){let Z=gt.friend,Pt=null;if(Z){let on=Sl(-(Z.x-uh),-(Z.z-ch));Pt=gn(Sl(wt(on-fa),Ai(on-fa)),-1.25,1.25)}we.root.rotation.z=-x.lean*1.2,we.root.position.y=xt?-.9*xt.along:0,we.step(R,_n,{speed:x.speed,steer:x.steer,up:wl,shock:x.shock>0,party:x.party>0,look:Pt,dive:xt?xt.along:0,low:!ee})&&ee&&Mm(x.foot=!x.foot),!x.rode&&x.run>240&&ee&&(x.rode=!0,Ke.ride=df(),Mr())}else pe.step(R,_n,x.speed,x.steer,gn(-x.face,-1.2,1.2));Q(R,_n),x.tip>0&&(x.tip-=R)<=0&&(pt("tip").className="");let _o=x.grab>0&&x.target?x.target:null,Xf=1e9;if(!_o&&ee)for(let Z of De){let Pt=ue(Z);!Z.gone&&Z.fly<0&&Z.pay<0&&Z.drop>=1&&Pt>-2&&Pt<26&&Pt<Xf&&(Xf=Pt,_o=Z)}x.grab=Qn(0,x.grab-R),x.party=Qn(0,x.party-R),M.updateMatrixWorld();let vo=.35*wt(_n*.6),El=0,pa=0,og=0;if(_o){let Z=Ve(_o);wn.set(Dt(Z)+_o.o,_o.y,-Z),U.worldToLocal(wn),vo=gn(Sl(wn.x,-wn.z+1.5)*1.15,-1.7,1.7),pa=gn(1-(oh(wn.x,wn.z)-3)/14,.25,1),El=gn((wn.y-1)*.12,0,.5)}x.mode==="title"&&(vo=wt(_n*.7)*.5),gt.lookAtStall?(vo=1.25,El=.15,pa=0):(x.stage==="chest"||x.stage==="open"||x.stage==="end")&&(vo=0,pa=0),x.party>0&&(vo=x.party>.5?qn-.35:0),ye(x.stage==="shop"),x.hat!==j&&(j=x.hat,D.setHat(x.hat?_[x.hat]:null,x.hat==="mine"?($i[Ke.looks[0].hat]||{}).over:"top",x.hat==="mine"?($i[Ke.looks[0].hat]||{}).m:x.hat)),D.sway(_n,x.speed*.5),de.head.rotation.y=gn(-x.steer*.7,-.4,.4),x.face+=(vo-x.face)*Wi(x.party?7:8,R),X.rotation.y=-x.face,B.rotation.set(-El*.6,0,.05*wt(_n*3)),D.legs.rotation.y=-x.face*.75;let qf=0,Lr=0;Me.t>=0&&(Me.t+=R,Lr=Un(1,Me.t/Me.long),qf=(Tt+.9*(Me.long-Ye))*(1-Math.pow(Gt(2*Lr-1),2+2.4*(Me.long-Ye))),Lr>=1&&(Me.t=-1,Me.land=0,zi())),Me.land+=R,(x.party>0||x.stage!=="go")&&(Me.land=9);let dh=Me.t>=0&&Me.kind===1?-2*qn*ds((Lr-.12)/.72):0,ag=Me.t>=0&&Me.kind===2?2*qn*ds((Lr-.08)/.8):0,Yf=Me.t>=0&&Me.kind===3?wt(Lr*qn):0,fh=Me.t>=0?-.1*wt(Un(1,Lr*3)*qn)-.2*Yf:Me.land<.6?.2*bl(-Me.land*7)*Ai(Me.land*22):0;U.rotation.set(dh,ag,.35*Yf*wt(_n*20)),U.scale.set(1+fh*.5,1-fh,1+fh*.5),U.position.z=Ee[2]-1*wt(dh),U.position.y=Ee[1]+qf+1*(1-Ai(dh))+(x.party>0&&Me.t<0?Gt(wt(_n*9))*.28:0)+(Ie?0:Qn(0,A.position.y));let Tl=x.grab>0;J.forEach((Z,Pt)=>{let on=Pt?1:-1,kn=Pt===1;og=kn,x.shock>0?wn.set(on*(.35+.1*wt(_n*30)),1,-.1):Me.t>=0?wn.set(on*(Me.kind===0?1.1:Me.kind===3?.25:.45),Me.kind===3?.2:1,Me.kind===3?-.9:-.1):x.brace?wn.set(on*.16,1,.02):x.five===on?wn.set(on*.95,.85+.12*wt(_n*9),-.35):x.hold&&kn?wn.set(.42+.22*wt(_n*9),1,-.25):x.party>0?wn.set(on*(.55+.25*wt(_n*16)),1,.1):x.mode==="title"&&kn?wn.set(.75+.35*wt(_n*7),1,-.2):kn&&(pa>0||Tl)?wn.set(.25,Dn(-.1,.75,Tl?1:pa)+El,Tl?-1.1:-.75):wn.set(on*.85,-.75+.08*wt(_n*5),.15),tn.setFromUnitVectors(Qt,wn.normalize()),Z.quaternion.slerp(tn,Wi(Tl?26:9,R))}),J[1].updateWorldMatrix(!0,!1),ii.set(0,-.55,0).applyMatrix4(J[1].matrixWorld),Y=x.mode==="collect"&&ne.seen&&x.stage==="go"?F():null;let ph=x.camYaw-x.look,lg=St||Gt(x.spin-x.look)>.3,mh=[0,0,0],Xi=0,$f=0,Zf=0;if(De.forEach(Z=>{if(Z.gone)return;let Pt=ue(Z);if(Z.fly<0&&Z.pay<0&&Z.drop>=1&&(Pt>95||Pt<(lg?-95:-12)))return;let on=Ve(Z),kn=Dt(on)+Z.o,ps=Z.y+.12*wt(_n*2.6+Z.i),Ki=-on,ei=1,Mo=.55*wt(_n*2.1+Z.i*.8);if(Z.pay>=0){Z.wait-=R,Z.wait<0&&(Z.pay+=R/.55);let si=Un(1,Z.pay);kn=Dn(Z.from.x,Z.to.x,si),ps=Dn(Z.from.y,Z.to.y,si)+wt(si*qn)*1.6,Ki=Dn(Z.from.z,Z.to.z,si),ei=Z.pay>0?.75:0,Mo=si*10,Z.pay>=1&&(Z.pay=-1,Z.gone=!0,ei=0)}else if(Z.drop<1){Z.wait-=R,Z.wait<0&&(Z.drop=Un(1,Z.drop+R/.75));let si=Z.drop;kn=Dn(Z.from.x,kn,si),Ki=Dn(Z.from.z,Ki,si),ps=Dn(Z.from.y,Z.y,si)+wt(si*qn)*3,ei=Z.wait<0?Un(1,si*8):0,Mo=si*12}else if(Z.fly<0){let si=Me.t>=0&&x.stage==="go";(ge(Z)?si&&Gt(Pt)<3.2&&Gt(Z.o-x.o)<4.2:me&&x.stage==="go"&&Gt(Pt-.6)<2.3&&Gt(Z.o-x.o)<2.7)?q(Z,!0):si&&x.mode==="collect"&&!ge(Z)&&!Me.got&&Pt>-3&&Pt<10&&(Me.got=!0,q(Z)),Z.big+=((Z===Y?1.4:x.mode==="collect"?1.12:1)-Z.big)*Wi(14,R),ei=x.mode==="title"?0:Z.big*gn((95-Gt(Pt))/15,0,1)}if(Z.fly>=0){let si=Z.from.distanceTo(ii);Z.dur=Z.dur&&Z.fly>0?Z.dur:gn(si*.018,.2,.5),Z.fly+=R/Z.dur;let ma=Un(1,Z.fly),Il=ma*ma*(3-2*ma);kn=Dn(Z.from.x,ii.x,Il),ps=Dn(Z.from.y,ii.y+.35,Il)+wt(ma*qn)*.8,Ki=Dn(Z.from.z,ii.z,Il),ei=Dn(Z.big,.55,Il),Mo=ma*9,x.grab=Qn(x.grab,.1),x.target=Z,Z.fly>=1&&(Z.fly=-1,Z.dur=0,re(Z,ii),ei=0)}let ep=.22*wt(Z.i*2.3),tp=1+.045*wt(Z.i*3.7);if(ei<.01||Z.gone||Xi>=He)return;let pg=Xi++,yh=Z.i%3;Z.kind==="loon"?mh[yh]<6&&jn(G[yh],mh[yh]++,kn,ps,Ki,ei,ei,ei,.05*wt(_n*1.7+Z.i),Mo*.6-ph,.1*wt(_n*1.3+Z.i*2)):Z.fly<0&&Gt(Pt)>24?jn(_t,Zf++,kn,ps,Ki,ei,ei*tp,ei,0,-ph+Mo,ep):jn(Ze,$f++,kn,ps,Ki,ei,ei*tp,ei,0,-ph+Mo,ep);let np=ps/Rn[1];jn(kt,pg,kn-Rn[0]*np,0,Ki-Rn[2]*np,1.5*ei,1,1.15*ei)}),G.forEach((Z,Pt)=>{Z.count=mh[Pt],Z.instanceMatrix.needsUpdate=!0}),kt.count=Xi,Ze.count=$f,_t.count=Zf,_t.instanceMatrix.needsUpdate=Ze.instanceMatrix.needsUpdate=kt.instanceMatrix.needsUpdate=!0,x.puffT-=R,x.puffT<=0&&v.wet>.35&&!x.wet&&x.speed>3&&x.y<.1&&Fe<0){x.puffT=.11-.07*Un(1,Gt(x.drift)*4),x.side=!x.side;let Z=x.side?1:-1;Le.drops(Wt.set(da+Z*1,.12,Ir+1.7*x.f),1,.9,!0)}if(x.puffT<=0&&Wf&&!x.wet&&x.speed>1&&x.y<.1&&Fe<0){x.puffT=(St?.14:.34)/x.speed,x.side=!x.side;let Z=L.find(Pt=>Pt.t>=Pt.life);if(Z){let Pt=x.side?1:-1,on=Ai(x.yaw-x.spin),kn=wt(x.yaw-x.spin),ps=Pt*.98,Ki=1.75+vn()*.3;Object.assign(Z,{t:0,life:.75+vn()*.5,x:da+ps*on-Ki*kn,y:.16,z:Ir+Ki*on+ps*kn,vx:Pt*(.9+vn()*1.9)+x.vo*.4,vy:.5+vn()*1,vz:-x.speed*ha*.8,size:.3+vn()*.32,r:vn()*6})}}Xi=0,L.forEach(Z=>{if(Z.t+=R,Z.t>=Z.life)return;let Pt=Xi++,on=Z.t/Z.life,kn=Z.size*Un(1,on*5)*(.45+on*1.5)*Un(1,(1-on)*2.2);Z.vz*=bl(-1.5*R),Z.vx*=bl(-1.2*R),Z.x+=Z.vx*R,Z.y+=Z.vy*R,Z.z+=Z.vz*R,jn(Lt,Pt,Z.x,Z.y,Z.z,kn,kn*.86,kn,Z.r+on*1.5,Z.r,on)}),Lt.count=Xi,Lt.instanceMatrix.needsUpdate=!0,Xi=0,T.forEach(Z=>{if(Z.t+=R,Z.t>=Z.life)return;let Pt=Xi++;Z.vy-=9*R,Z.x+=Z.vx*R,Z.y+=Z.vy*R,Z.z+=Z.vz*R;let on=Z.size*Un(1,(1-Z.t/Z.life)*3);jn(ht,Pt,Z.x,Z.y,Z.z,on*1.25,on*(.75+Pt%3*.15),on,Z.t*7,Z.t*5,Pt)}),ht.count=Xi,ht.instanceMatrix.needsUpdate=!0,Xi=0,$.forEach(Z=>{if(Z.t+=R,Z.t>=Z.life||Z.y<0){Z.t=9;return}let Pt=Xi++;Z.vy-=12*R,Z.x+=Z.vx*R,Z.y+=Z.vy*R,Z.z+=Z.vz*R;let on=Z.size*Un(1,(1-Z.t/Z.life)*3);jn(Qe,Pt,Z.x,Z.y,Z.z,on,on*1.25,on,Z.t*4,0,0)}),Qe.count=Xi,Qe.instanceMatrix.needsUpdate=!0;let gh=gt.step(R,_n);if(gh&&!x.wet&&ee&&Yu(),x.wet=gh,gh&&x.speed>1&&(x.sprayT=(x.sprayT||0)-R)<0){x.sprayT=.045,x.side=!x.side;let Z=x.side?1:-1;Le.drops(Wt.set(da+Z*1.05,.15,Ir+(vn()-.4)*3),1,1.8)}let cg=Sl(x.f*(Dt(x.s+16*x.f)-Dt(x.s)),16);x.camYaw+=(cg-x.camYaw)*Wi(3,R),x.view+=((ee?1:0)-x.view)*Wi(2.6,R),Gt(x.view-(ee?1:0))<.002&&(x.view=ee?1:0);let nr=x.view,yo=Ie?1:0,ug=Dn(qn+.86+.1*wt(_n*.25),0,nr),Jf=Dn(10.4+2.6*yo,9.3+2.4*yo,nr)+wt(nr*qn)*2.5,hg=Dn(2.3+.5*yo,4.7+2.1*yo,nr),dg=Dn(1,Ff,nr),Kf=Dt(x.s)+dg*x.o,xh=x.camYaw-x.look,Qf=xh+ug;n.position.set(Kf-wt(Qf)*Jf,hg+.8*wt(x.look)**2,Ir+Ai(Qf)*Jf);let jf=Dn(0,7,nr);En.set(Kf+wt(xh)*jf,Dn(.1+1.1*yo,1.15+.3*yo,nr),Ir-Ai(xh)*jf),n.lookAt(En);let _h=ee&&gt.camera(yi,xn);if(x.peek+=((_h?1:0)-x.peek)*Wi(gt.cutting?6:_h?2.6:3.2,R),!_h&&x.peek<.003&&(x.peek=0),x.peek>0){let Z=x.peek*x.peek*(3-2*x.peek);n.position.lerp(yi,Z),En.lerp(xn,Z)}x.place===2&&(x.quake=Qn(0,x.quake-R*1.6),n.position.y+=Ou(n.position.z)+.1*x.quake*wt(_n*38),En.y+=Ou(En.z)+.55*nr*(1-x.peek)),n.lookAt(En),n.updateMatrixWorld();let Al=pt("hint"),Rl=ee&&gt.hint(Wt);Rl&&(Wt.y+=Qo(Wt.x,Wt.z,n.position),Wt.project(n),Al.style.transform=`translate(${((Wt.x+1)/2*innerWidth).toFixed(1)}px, ${((1-Wt.y)/2*innerHeight).toFixed(1)}px)`),Rl!==Al.on&&(Al.on=Rl,Al.style.display=Rl?"block":"none");let fg=x.mode==="collect"||x.mode==="both",Cl=ee&&fg&&x.stage==="go"&&x.f>0&&!St&&Me.t<0&&(gt.hungry||(x.tally.high||0)<5&&De.some(Z=>!Z.gone&&ge(Z)&&Z.fly<0&&ue(Z)>-1&&ue(Z)<9&&Gt(Z.o-x.o)<4.2)),Pl=pt("tap");Cl&&(Le.mateHead(Wt),Wt.y+=Qo(Wt.x,Wt.z,n.position),Wt.project(n),Pl.style.transform=`translate(${((Wt.x+1)/2*innerWidth).toFixed(1)}px, ${((1-Wt.y)/2*innerHeight).toFixed(1)}px)`),Cl!==Pl.on&&(Pl.on=Cl,Pl.className=Cl?"on":"");let vh=ee&&x.stage==="go"&&x.run<zn-58&&!gt.cutting&&(x.f<0||St||x.run>14&&Rt());vh!==x.able&&(x.able=vh,document.body.classList.toggle("turnable",vh)),u.update(x.s,n.position,_n,!ee,x.back),v.step(R),ff(ee&&Fe<0&&!Ie,gn(Gt(x.vo)/8,0,1))}for(let R of h)R.showAll(!0);ie(!0),we.colour([24,154,148]),Xe.visible=!0,pe.show(Ei.map(R=>R.id)),xo(.016),E.forEach(R=>{R.g.visible=!0}),Se.visible=Xe.visible=!0,gt.showAll(!0),v.showAll(!0);for(let R of[Ze,_t,kt,...G,Lt,ht,Qe])R.count=1;e.compile(t,n),e.render(t,n),hn(0),ot.step(.016),M.visible=!0,e.compile(ot.scene,ot.camera),ot.paint(),ot.close(),$t.dispose(),$t=null,v.showAll(!1),x.riding=Ke.ride===0,ie(x.riding),Xe.visible=!1,fe(),he(0),Ne(0,!0),xo(.016);for(let R of h)R.showAll(!1);gt.showAll(!1),Je(Ke.place),x.camYaw=bi(x.s),gt.fresh(),v.force("sun"),xo(.016),document.body.className="title",pt("loading").remove();let ah=performance.now(),Of=0;window.ASSETS||fetch(Uf("people.bin")).then(R=>R.ok?R.arrayBuffer():Promise.reject(R.status)).then(R=>{O=uf(zu(R)),ot.redress()}).catch(()=>{});function Bf(R){requestAnimationFrame(Bf);let ee=gn((R-ah)/1e3,.001,.05);ah=R;let me=performance.now();tt.tick(R,Of),ot.S.on?(qe(ee),ot.step(ee),ot.paint()):x.paused?(qe(ee),e.render(t,n)):(xo(ee),e.render(t,n)),Of=performance.now()-me}requestAnimationFrame(Bf);let zf=e.getContext(),kf=zf.getExtension("WEBGL_debug_renderer_info"),Hf=/Chrom(?:e|ium)\/(\d+)/.exec(navigator.userAgent);At=`${Hf?"Chromium "+Hf[1]:"browser ?"} \xB7 ${kf?zf.getParameter(kf.UNMASKED_RENDERER_WEBGL):"?"} \xB7 ${innerWidth}\xD7${innerHeight}`,Vt(),window.__game={settle:Je,lands:h,mount:ie,ride:we,toys:pe,spring:Me,tap:_e,turnRound:mt,layCoins:Ue,grabCoin:q,coinS:Ve,ahead:ue,full:W,gift:Xe,about:Vt,get riding(){return Ie},G:x,coins:De,renderer:e,stats:tt,ptr:ne,camera:n,step:xo,scene:t,level:gt,go:z,act:Le,choose:Ot,stick:k,builder:ot,saved:Ke,dress:fe,buddy:D,driver:de,weather:v},window.ASSETS||fetch("version.json?t="+Date.now(),{cache:"no-store"}).then(R=>R.json()).then(({version:R})=>{R!==17&&new URLSearchParams(location.search).get("v")!==String(R)&&location.replace(`?v=${R}`)}).catch(()=>{})}GM();})();
