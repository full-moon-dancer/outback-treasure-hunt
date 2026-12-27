/* Includes three.js, MIT licence, https://threejs.org */
(()=>{var Cp=0,Zh=1,Pp=2;var za=1,Ip=2,qo=3,ur=0,oi=1,ys=2,Gr=0,Yo=1,Jh=2,Kh=3,Qh=4,Bc=5;var Wr=100,Lp=101,Dp=102,Np=103,Up=104,ka=200,zc=201,kc=202,Fp=203,jh=204,ed=205,Op=206,Bp=207,zp=208,kp=209,Hp=210,Vp=211,Gp=212,Wp=213,Xp=214,oc=0,ac=1,lc=2,Bo=3,cc=4,uc=5,hc=6,dc=7,td=0,qp=1,Yp=2,Ms=0,nd=1,id=2,sd=3,rd=4,od=5,ad=6,ld=7;var cd=300,Gs=301,hr=302,Ha=303,Va=304,rr=1e3,ps=1001,fc=1002,En=1003,Hc=1004;var ud=1005;var On=1006,$p=1007;var Ss=1008;var Ui=1009,hd=1010,dd=1011,$o=1012,Vc=1013,is=1014,Fi=1015,ss=1016,Gc=1017,Wc=1018,Xr=1020,fd=35902,pd=35899,md=1021,gd=1022,vi=1023,gs=1026,bs=1027,Xc=1028,qc=1029,dr=1030,Yc=1031;var $c=1033,Ga=33776,Wa=33777,Xa=33778,qa=33779,Zc=35840,Jc=35841,Kc=35842,Qc=35843,jc=36196,eu=37492,tu=37496,nu=37488,iu=37489,Ya=37490,su=37491,ru=37808,ou=37809,au=37810,lu=37811,cu=37812,uu=37813,hu=37814,du=37815,fu=37816,pu=37817,mu=37818,gu=37819,xu=37820,_u=37821,vu=36492,yu=36494,Mu=36495,Su=36283,bu=36284,$a=36285,wu=36286;var Sa=2300,pc=2301,ic=2302,Gh=2303,Wh=2400,Xh=2401,qh=2402;var Zp=3200;var xd=0,Jp=1,Ws="",Li="srgb",Br="srgb-linear",ba="linear",gn="srgb";var sc=7680;var Kp=519,Qp=512,jp=513,e0=514,_d=515,t0=516,n0=517,vd=518,yd=519,i0=35044,Md=35048;var Sd="300 es",qi=2e3,wa=2001;function gg(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var xg={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(xg.Float16Array=Float16Array);function _g(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function zo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function s0(){let i=zo("canvas");return i.style.display="block",i}var np={},ko=null;function bd(...i){let e="THREE."+i.shift();ko?ko("log",e,...i):console.log(e,...i)}function r0(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Dt(...i){i=r0(i);let e="THREE."+i.shift();if(ko)ko("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function It(...i){i=r0(i);let e="THREE."+i.shift();if(ko)ko("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function ms(...i){let e=i.join(" ");e in np||(np[e]=!0,Dt(...i))}function o0(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var a0={[oc]:oc,[lc]:hc,[cc]:cc,[Bo]:uc,[ac]:ac,[hc]:lc,[dc]:dc,[uc]:Bo},xs=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},hi=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var yh=Math.PI/180,mc=180/Math.PI;function Za(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(hi[i&255]+hi[i>>8&255]+hi[i>>16&255]+hi[i>>24&255]+"-"+hi[e&255]+hi[e>>8&255]+"-"+hi[e>>16&15|64]+hi[e>>24&255]+"-"+hi[t&63|128]+hi[t>>8&255]+"-"+hi[t>>16&255]+hi[t>>24&255]+hi[n&255]+hi[n>>8&255]+hi[n>>16&255]+hi[n>>24&255]).toLowerCase()}function jt(i,e,t){return Math.max(e,Math.min(t,i))}function vg(i,e){return(i%e+e)%e}function Mh(i,e,t){return(1-t)*i+t*e}function Eu(i){return Math.pow(2,Math.floor(Math.log2(i)))}function wd(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function yg(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=wd(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Mg(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=wd(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Cd=class Cd{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=jt(this.x,e.x,t.x),this.y=jt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=jt(this.x,e,t),this.y=jt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(jt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(jt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Cd.prototype.isVector2=!0;var en=Cd,Ln=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],u=n[s+1],f=n[s+2],p=n[s+3],h=r[o+0],g=r[o+1],_=r[o+2],y=r[o+3];if(p!==y||l!==h||u!==g||f!==_){let d=l*h+u*g+f*_+p*y;d<0&&(h=-h,g=-g,_=-_,y=-y,d=-d);let c=1-a;if(d<.9995){let v=Math.acos(d),w=Math.sin(v);c=Math.sin(c*v)/w,a=Math.sin(a*v)/w,l=l*c+h*a,u=u*c+g*a,f=f*c+_*a,p=p*c+y*a}else{l=l*c+h*a,u=u*c+g*a,f=f*c+_*a,p=p*c+y*a;let v=1/Math.sqrt(l*l+u*u+f*f+p*p);l*=v,u*=v,f*=v,p*=v}}e[t]=l,e[t+1]=u,e[t+2]=f,e[t+3]=p}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],u=n[s+2],f=n[s+3],p=r[o],h=r[o+1],g=r[o+2],_=r[o+3];return e[t]=a*_+f*p+l*g-u*h,e[t+1]=l*_+f*h+u*p-a*g,e[t+2]=u*_+f*g+a*h-l*p,e[t+3]=f*_-a*p-l*h-u*g,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,u=a(n/2),f=a(s/2),p=a(r/2),h=l(n/2),g=l(s/2),_=l(r/2);switch(o){case"XYZ":this._x=h*f*p+u*g*_,this._y=u*g*p-h*f*_,this._z=u*f*_+h*g*p,this._w=u*f*p-h*g*_;break;case"YXZ":this._x=h*f*p+u*g*_,this._y=u*g*p-h*f*_,this._z=u*f*_-h*g*p,this._w=u*f*p+h*g*_;break;case"ZXY":this._x=h*f*p-u*g*_,this._y=u*g*p+h*f*_,this._z=u*f*_+h*g*p,this._w=u*f*p-h*g*_;break;case"ZYX":this._x=h*f*p-u*g*_,this._y=u*g*p+h*f*_,this._z=u*f*_-h*g*p,this._w=u*f*p+h*g*_;break;case"YZX":this._x=h*f*p+u*g*_,this._y=u*g*p+h*f*_,this._z=u*f*_-h*g*p,this._w=u*f*p-h*g*_;break;case"XZY":this._x=h*f*p-u*g*_,this._y=u*g*p-h*f*_,this._z=u*f*_+h*g*p,this._w=u*f*p+h*g*_;break;default:Dt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],u=t[2],f=t[6],p=t[10],h=n+a+p;if(h>0){let g=.5/Math.sqrt(h+1);this._w=.25/g,this._x=(f-l)*g,this._y=(r-u)*g,this._z=(o-s)*g}else if(n>a&&n>p){let g=2*Math.sqrt(1+n-a-p);this._w=(f-l)/g,this._x=.25*g,this._y=(s+o)/g,this._z=(r+u)/g}else if(a>p){let g=2*Math.sqrt(1+a-n-p);this._w=(r-u)/g,this._x=(s+o)/g,this._y=.25*g,this._z=(l+f)/g}else{let g=2*Math.sqrt(1+p-n-a);this._w=(o-s)/g,this._x=(r+u)/g,this._y=(l+f)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(jt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,u=t._z,f=t._w;return this._x=n*f+o*a+s*u-r*l,this._y=s*f+o*l+r*a-n*u,this._z=r*f+o*u+n*l-s*a,this._w=o*f-n*a-s*l-r*u,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let u=Math.acos(a),f=Math.sin(u);l=Math.sin(l*u)/f,t=Math.sin(t*u)/f,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Pd=class Pd{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ip.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ip.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,u=2*(o*s-a*n),f=2*(a*t-r*s),p=2*(r*n-o*t);return this.x=t+l*u+o*p-a*f,this.y=n+l*f+a*u-r*p,this.z=s+l*p+r*f-o*u,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=jt(this.x,e.x,t.x),this.y=jt(this.y,e.y,t.y),this.z=jt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=jt(this.x,e,t),this.y=jt(this.y,e,t),this.z=jt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(jt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Sh.copy(this).projectOnVector(e),this.sub(Sh)}reflect(e){return this.sub(Sh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(jt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Pd.prototype.isVector3=!0;var ne=Pd,Sh=new ne,ip=new Ln,Id=class Id{constructor(e,t,n,s,r,o,a,l,u){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,u)}set(e,t,n,s,r,o,a,l,u){let f=this.elements;return f[0]=e,f[1]=s,f[2]=a,f[3]=t,f[4]=r,f[5]=l,f[6]=n,f[7]=o,f[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],u=n[1],f=n[4],p=n[7],h=n[2],g=n[5],_=n[8],y=s[0],d=s[3],c=s[6],v=s[1],w=s[4],S=s[7],M=s[2],b=s[5],m=s[8];return r[0]=o*y+a*v+l*M,r[3]=o*d+a*w+l*b,r[6]=o*c+a*S+l*m,r[1]=u*y+f*v+p*M,r[4]=u*d+f*w+p*b,r[7]=u*c+f*S+p*m,r[2]=h*y+g*v+_*M,r[5]=h*d+g*w+_*b,r[8]=h*c+g*S+_*m,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],u=e[7],f=e[8];return t*o*f-t*a*u-n*r*f+n*a*l+s*r*u-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],u=e[7],f=e[8],p=f*o-a*u,h=a*l-f*r,g=u*r-o*l,_=t*p+n*h+s*g;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/_;return e[0]=p*y,e[1]=(s*u-f*n)*y,e[2]=(a*n-s*o)*y,e[3]=h*y,e[4]=(f*t-s*l)*y,e[5]=(s*r-a*t)*y,e[6]=g*y,e[7]=(n*l-u*t)*y,e[8]=(o*t-n*r)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),u=Math.sin(r);return this.set(n*l,n*u,-n*(l*o+u*a)+o+e,-s*u,s*l,-s*(-u*o+l*a)+a+t,0,0,1),this}scale(e,t){return ms("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(bh.makeScale(e,t)),this}rotate(e){return ms("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(bh.makeRotation(-e)),this}translate(e,t){return ms("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(bh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Id.prototype.isMatrix3=!0;var Ot=Id,bh=new Ot,sp=new Ot().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),rp=new Ot().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Sg(){let i={enabled:!0,workingColorSpace:Br,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===gn&&(s.r=Hs(s.r),s.g=Hs(s.g),s.b=Hs(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===gn&&(s.r=Oo(s.r),s.g=Oo(s.g),s.b=Oo(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ws?ba:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Br]:{primaries:e,whitePoint:n,transfer:ba,toXYZ:sp,fromXYZ:rp,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Li},outputColorSpaceConfig:{drawingBufferColorSpace:Li}},[Li]:{primaries:e,whitePoint:n,transfer:gn,toXYZ:sp,fromXYZ:rp,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Li}}}),i}var Qt=Sg();function Hs(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Oo(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var So,gc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{So===void 0&&(So=zo("canvas")),So.width=e.width,So.height=e.height;let s=So.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=So}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=zo("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Hs(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Hs(t[n]/255)*255):t[n]=Hs(t[n]);return{data:t,width:e.width,height:e.height}}else return Dt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},bg=0,Ho=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:bg++}),this.uuid=Za(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(wh(s[o].image)):r.push(wh(s[o]))}else r=wh(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function wh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?gc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Dt("Texture: Unable to serialize Texture."),{})}var wg=0,Eh=new ne,xi=class i extends xs{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=ps,s=ps,r=On,o=Ss,a=vi,l=Ui,u=i.DEFAULT_ANISOTROPY,f=Ws){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:wg++}),this.uuid=Za(),this.name="",this.source=new Ho(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=u,this.format=a,this.internalFormat=null,this.type=l,this.offset=new en(0,0),this.repeat=new en(1,1),this.center=new en(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ot,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Eh).x}get height(){return this.source.getSize(Eh).y}get depth(){return this.source.getSize(Eh).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Dt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Dt(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==cd)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case rr:e.x=e.x-Math.floor(e.x);break;case ps:e.x=e.x<0?0:1;break;case fc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case rr:e.y=e.y-Math.floor(e.y);break;case ps:e.y=e.y<0?0:1;break;case fc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};xi.DEFAULT_IMAGE=null;xi.DEFAULT_MAPPING=cd;xi.DEFAULT_ANISOTROPY=1;var Ld=class Ld{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=jt(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,u=l[0],f=l[4],p=l[8],h=l[1],g=l[5],_=l[9],y=l[2],d=l[6],c=l[10];if(Math.abs(f-h)<.01&&Math.abs(p-y)<.01&&Math.abs(_-d)<.01){if(Math.abs(f+h)<.1&&Math.abs(p+y)<.1&&Math.abs(_+d)<.1&&Math.abs(u+g+c-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let w=(u+1)/2,S=(g+1)/2,M=(c+1)/2,b=(f+h)/4,m=(p+y)/4,E=(_+d)/4;return w>S&&w>M?w<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(w),s=b/n,r=m/n):S>M?S<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),n=b/s,r=E/s):M<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(M),n=m/r,s=E/r),this.set(n,s,r,t),this}let v=Math.sqrt((d-_)*(d-_)+(p-y)*(p-y)+(h-f)*(h-f));return Math.abs(v)<.001&&(v=1),this.x=(d-_)/v,this.y=(p-y)/v,this.z=(h-f)/v,this.w=Math.acos((u+g+c-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=jt(this.x,e.x,t.x),this.y=jt(this.y,e.y,t.y),this.z=jt(this.z,e.z,t.z),this.w=jt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=jt(this.x,e,t),this.y=jt(this.y,e,t),this.z=jt(this.z,e,t),this.w=jt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(jt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Ld.prototype.isVector4=!0;var bn=Ld,xc=class extends xs{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:On,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new bn(0,0,e,t),this.scissorTest=!1,this.viewport=new bn(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new xi({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:On,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=e,l.height=t,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Ho(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},_i=class extends xc{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Ea=class extends xi{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=En,this.minFilter=En,this.wrapR=ps,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var _c=class extends xi{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=En,this.minFilter=En,this.wrapR=ps,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Oc=class Oc{constructor(e,t,n,s,r,o,a,l,u,f,p,h,g,_,y,d){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,u,f,p,h,g,_,y,d)}set(e,t,n,s,r,o,a,l,u,f,p,h,g,_,y,d){let c=this.elements;return c[0]=e,c[4]=t,c[8]=n,c[12]=s,c[1]=r,c[5]=o,c[9]=a,c[13]=l,c[2]=u,c[6]=f,c[10]=p,c[14]=h,c[3]=g,c[7]=_,c[11]=y,c[15]=d,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Oc().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/bo.setFromMatrixColumn(e,0).length(),r=1/bo.setFromMatrixColumn(e,1).length(),o=1/bo.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),u=Math.sin(s),f=Math.cos(r),p=Math.sin(r);if(e.order==="XYZ"){let h=o*f,g=o*p,_=a*f,y=a*p;t[0]=l*f,t[4]=-l*p,t[8]=u,t[1]=g+_*u,t[5]=h-y*u,t[9]=-a*l,t[2]=y-h*u,t[6]=_+g*u,t[10]=o*l}else if(e.order==="YXZ"){let h=l*f,g=l*p,_=u*f,y=u*p;t[0]=h+y*a,t[4]=_*a-g,t[8]=o*u,t[1]=o*p,t[5]=o*f,t[9]=-a,t[2]=g*a-_,t[6]=y+h*a,t[10]=o*l}else if(e.order==="ZXY"){let h=l*f,g=l*p,_=u*f,y=u*p;t[0]=h-y*a,t[4]=-o*p,t[8]=_+g*a,t[1]=g+_*a,t[5]=o*f,t[9]=y-h*a,t[2]=-o*u,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let h=o*f,g=o*p,_=a*f,y=a*p;t[0]=l*f,t[4]=_*u-g,t[8]=h*u+y,t[1]=l*p,t[5]=y*u+h,t[9]=g*u-_,t[2]=-u,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let h=o*l,g=o*u,_=a*l,y=a*u;t[0]=l*f,t[4]=y-h*p,t[8]=_*p+g,t[1]=p,t[5]=o*f,t[9]=-a*f,t[2]=-u*f,t[6]=g*p+_,t[10]=h-y*p}else if(e.order==="XZY"){let h=o*l,g=o*u,_=a*l,y=a*u;t[0]=l*f,t[4]=-p,t[8]=u*f,t[1]=h*p+y,t[5]=o*f,t[9]=g*p-_,t[2]=_*p-g,t[6]=a*f,t[10]=y*p+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Eg,e,Tg)}lookAt(e,t,n){let s=this.elements;return Pi.subVectors(e,t),Pi.lengthSq()===0&&(Pi.z=1),Pi.normalize(),tr.crossVectors(n,Pi),tr.lengthSq()===0&&(Math.abs(n.z)===1?Pi.x+=1e-4:Pi.z+=1e-4,Pi.normalize(),tr.crossVectors(n,Pi)),tr.normalize(),Il.crossVectors(Pi,tr),s[0]=tr.x,s[4]=Il.x,s[8]=Pi.x,s[1]=tr.y,s[5]=Il.y,s[9]=Pi.y,s[2]=tr.z,s[6]=Il.z,s[10]=Pi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],u=n[12],f=n[1],p=n[5],h=n[9],g=n[13],_=n[2],y=n[6],d=n[10],c=n[14],v=n[3],w=n[7],S=n[11],M=n[15],b=s[0],m=s[4],E=s[8],A=s[12],I=s[1],O=s[5],U=s[9],L=s[13],N=s[2],F=s[6],q=s[10],B=s[14],J=s[3],X=s[7],G=s[11],ce=s[15];return r[0]=o*b+a*I+l*N+u*J,r[4]=o*m+a*O+l*F+u*X,r[8]=o*E+a*U+l*q+u*G,r[12]=o*A+a*L+l*B+u*ce,r[1]=f*b+p*I+h*N+g*J,r[5]=f*m+p*O+h*F+g*X,r[9]=f*E+p*U+h*q+g*G,r[13]=f*A+p*L+h*B+g*ce,r[2]=_*b+y*I+d*N+c*J,r[6]=_*m+y*O+d*F+c*X,r[10]=_*E+y*U+d*q+c*G,r[14]=_*A+y*L+d*B+c*ce,r[3]=v*b+w*I+S*N+M*J,r[7]=v*m+w*O+S*F+M*X,r[11]=v*E+w*U+S*q+M*G,r[15]=v*A+w*L+S*B+M*ce,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],u=e[13],f=e[2],p=e[6],h=e[10],g=e[14],_=e[3],y=e[7],d=e[11],c=e[15],v=l*g-u*h,w=a*g-u*p,S=a*h-l*p,M=o*g-u*f,b=o*h-l*f,m=o*p-a*f;return t*(y*v-d*w+c*S)-n*(_*v-d*M+c*b)+s*(_*w-y*M+c*m)-r*(_*S-y*b+d*m)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],a=e[9],l=e[2],u=e[6],f=e[10];return t*(o*f-a*u)-n*(r*f-a*l)+s*(r*u-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],u=e[7],f=e[8],p=e[9],h=e[10],g=e[11],_=e[12],y=e[13],d=e[14],c=e[15],v=t*a-n*o,w=t*l-s*o,S=t*u-r*o,M=n*l-s*a,b=n*u-r*a,m=s*u-r*l,E=f*y-p*_,A=f*d-h*_,I=f*c-g*_,O=p*d-h*y,U=p*c-g*y,L=h*c-g*d,N=v*L-w*U+S*O+M*I-b*A+m*E;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let F=1/N;return e[0]=(a*L-l*U+u*O)*F,e[1]=(s*U-n*L-r*O)*F,e[2]=(y*m-d*b+c*M)*F,e[3]=(h*b-p*m-g*M)*F,e[4]=(l*I-o*L-u*A)*F,e[5]=(t*L-s*I+r*A)*F,e[6]=(d*S-_*m-c*w)*F,e[7]=(f*m-h*S+g*w)*F,e[8]=(o*U-a*I+u*E)*F,e[9]=(n*I-t*U-r*E)*F,e[10]=(_*b-y*S+c*v)*F,e[11]=(p*S-f*b-g*v)*F,e[12]=(a*A-o*O-l*E)*F,e[13]=(t*O-n*A+s*E)*F,e[14]=(y*w-_*M-d*v)*F,e[15]=(f*M-p*w+h*v)*F,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,u=r*o,f=r*a;return this.set(u*o+n,u*a-s*l,u*l+s*a,0,u*a+s*l,f*a+n,f*l-s*o,0,u*l-s*a,f*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,u=r+r,f=o+o,p=a+a,h=r*u,g=r*f,_=r*p,y=o*f,d=o*p,c=a*p,v=l*u,w=l*f,S=l*p,M=n.x,b=n.y,m=n.z;return s[0]=(1-(y+c))*M,s[1]=(g+S)*M,s[2]=(_-w)*M,s[3]=0,s[4]=(g-S)*b,s[5]=(1-(h+c))*b,s[6]=(d+v)*b,s[7]=0,s[8]=(_+w)*m,s[9]=(d-v)*m,s[10]=(1-(h+y))*m,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=bo.set(s[0],s[1],s[2]).length(),a=bo.set(s[4],s[5],s[6]).length(),l=bo.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Ki.copy(this);let u=1/o,f=1/a,p=1/l;return Ki.elements[0]*=u,Ki.elements[1]*=u,Ki.elements[2]*=u,Ki.elements[4]*=f,Ki.elements[5]*=f,Ki.elements[6]*=f,Ki.elements[8]*=p,Ki.elements[9]*=p,Ki.elements[10]*=p,t.setFromRotationMatrix(Ki),n.x=o,n.y=a,n.z=l,this}makePerspective(e,t,n,s,r,o,a=qi,l=!1){let u=this.elements,f=2*r/(t-e),p=2*r/(n-s),h=(t+e)/(t-e),g=(n+s)/(n-s),_,y;if(l)_=r/(o-r),y=o*r/(o-r);else if(a===qi)_=-(o+r)/(o-r),y=-2*o*r/(o-r);else if(a===wa)_=-o/(o-r),y=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return u[0]=f,u[4]=0,u[8]=h,u[12]=0,u[1]=0,u[5]=p,u[9]=g,u[13]=0,u[2]=0,u[6]=0,u[10]=_,u[14]=y,u[3]=0,u[7]=0,u[11]=-1,u[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=qi,l=!1){let u=this.elements,f=2/(t-e),p=2/(n-s),h=-(t+e)/(t-e),g=-(n+s)/(n-s),_,y;if(l)_=1/(o-r),y=o/(o-r);else if(a===qi)_=-2/(o-r),y=-(o+r)/(o-r);else if(a===wa)_=-1/(o-r),y=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return u[0]=f,u[4]=0,u[8]=0,u[12]=h,u[1]=0,u[5]=p,u[9]=0,u[13]=g,u[2]=0,u[6]=0,u[10]=_,u[14]=y,u[3]=0,u[7]=0,u[11]=0,u[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};Oc.prototype.isMatrix4=!0;var rn=Oc,bo=new ne,Ki=new rn,Eg=new ne(0,0,0),Tg=new ne(1,1,1),tr=new ne,Il=new ne,Pi=new ne,op=new rn,ap=new Ln,Si=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],u=s[5],f=s[9],p=s[2],h=s[6],g=s[10];switch(t){case"XYZ":this._y=Math.asin(jt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-f,g),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(h,u),this._z=0);break;case"YXZ":this._x=Math.asin(-jt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(a,g),this._z=Math.atan2(l,u)):(this._y=Math.atan2(-p,r),this._z=0);break;case"ZXY":this._x=Math.asin(jt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-p,g),this._z=Math.atan2(-o,u)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-jt(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(h,g),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,u));break;case"YZX":this._z=Math.asin(jt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,u),this._y=Math.atan2(-p,r)):(this._x=0,this._y=Math.atan2(a,g));break;case"XZY":this._z=Math.asin(-jt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,u),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-f,g),this._y=0);break;default:Dt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return op.makeRotationFromQuaternion(e),this.setFromRotationMatrix(op,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ap.setFromEuler(this),this.setFromQuaternion(ap,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Si.DEFAULT_ORDER="XYZ";var Ta=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Ag=0,lp=new ne,wo=new Ln,Fs=new rn,Ll=new ne,ga=new ne,Rg=new ne,Cg=new Ln,cp=new ne(1,0,0),up=new ne(0,1,0),hp=new ne(0,0,1),dp={type:"added"},Pg={type:"removed"},Eo={type:"childadded",child:null},Th={type:"childremoved",child:null},Ah=!0,Rh=!0,_s=class i extends xs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ag++}),this.uuid=Za(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new ne,t=new Si,n=new Ln,s=new ne(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new rn},normalMatrix:{value:new Ot}}),this.matrix=new rn,this.matrixWorld=new rn,this.matrixAutoUpdate=Ah,this.matrixWorldAutoUpdate=Rh,this.matrixWorldNeedsUpdate=!1,this.layers=new Ta,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return wo.setFromAxisAngle(e,t),this.quaternion.multiply(wo),this}rotateOnWorldAxis(e,t){return wo.setFromAxisAngle(e,t),this.quaternion.premultiply(wo),this}rotateX(e){return this.rotateOnAxis(cp,e)}rotateY(e){return this.rotateOnAxis(up,e)}rotateZ(e){return this.rotateOnAxis(hp,e)}translateOnAxis(e,t){return lp.copy(e).applyQuaternion(this.quaternion),this.position.add(lp.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(cp,e)}translateY(e){return this.translateOnAxis(up,e)}translateZ(e){return this.translateOnAxis(hp,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Fs.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ll.copy(e):Ll.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ga.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Fs.lookAt(ga,Ll,this.up):Fs.lookAt(Ll,ga,this.up),this.quaternion.setFromRotationMatrix(Fs),s&&(Fs.extractRotation(s.matrixWorld),wo.setFromRotationMatrix(Fs),this.quaternion.premultiply(wo.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(It("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(dp),Eo.child=e,this.dispatchEvent(Eo),Eo.child=null):It("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Pg),Th.child=e,this.dispatchEvent(Th),Th.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Fs.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Fs.multiply(e.parent.matrixWorld)),e.applyMatrix4(Fs),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(dp),Eo.child=e,this.dispatchEvent(Eo),Eo.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ga,e,Rg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ga,Cg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let u=0,f=l.length;u<f;u++){let p=l[u];r(e.shapes,p)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,u=this.material.length;l<u;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),u=o(e.textures),f=o(e.images),p=o(e.shapes),h=o(e.skeletons),g=o(e.animations),_=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),u.length>0&&(n.textures=u),f.length>0&&(n.images=f),p.length>0&&(n.shapes=p),h.length>0&&(n.skeletons=h),g.length>0&&(n.animations=g),_.length>0&&(n.nodes=_)}return n.object=s,n;function o(a){let l=[];for(let u in a){let f=a[u];delete f.metadata,l.push(f)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ms('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ah}static set DEFAULT_MATRIX_AUTO_UPDATE(e){ms('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ah=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ms('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Rh}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){ms('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Rh=e}};_s.DEFAULT_UP=new ne(0,1,0);var ct=class extends _s{constructor(){super(),this.isGroup=!0,this.type="Group"}},Ig={type:"move"},Vo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ct,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ct,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new ne,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new ne),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ct,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new ne,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new ne,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,u=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(u&&e.hand){o=!0;for(let y of e.hand.values()){let d=t.getJointPose(y,n),c=this._getHandJoint(u,y);d!==null&&(c.matrix.fromArray(d.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,c.jointRadius=d.radius),c.visible=d!==null}let f=u.joints["index-finger-tip"],p=u.joints["thumb-tip"],h=f.position.distanceTo(p.position),g=.02,_=.005;u.inputState.pinching&&h>g+_?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!u.inputState.pinching&&h<=g-_&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Ig)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),u!==null&&(u.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new ct;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},l0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Qi={h:0,s:0,l:0},Dr={h:0,s:0,l:0};function Ch(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var an=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Li){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Qt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=Qt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Qt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=Qt.workingColorSpace){if(e=vg(e,1),t=jt(t,0,1),n=jt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Ch(o,r,e+1/3),this.g=Ch(o,r,e),this.b=Ch(o,r,e-1/3)}return Qt.colorSpaceToWorking(this,s),this}setStyle(e,t=Li){function n(r){r!==void 0&&parseFloat(r)<1&&Dt("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Dt("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);Dt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Li){let n=l0[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Dt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Hs(e.r),this.g=Hs(e.g),this.b=Hs(e.b),this}copyLinearToSRGB(e){return this.r=Oo(e.r),this.g=Oo(e.g),this.b=Oo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Li){return Qt.workingToColorSpace(di.copy(this),e),Math.round(jt(di.r*255,0,255))*65536+Math.round(jt(di.g*255,0,255))*256+Math.round(jt(di.b*255,0,255))}getHexString(e=Li){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Qt.workingColorSpace){Qt.workingToColorSpace(di.copy(this),t);let n=di.r,s=di.g,r=di.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,u,f=(a+o)/2;if(a===o)l=0,u=0;else{let p=o-a;switch(u=f<=.5?p/(o+a):p/(2-o-a),o){case n:l=(s-r)/p+(s<r?6:0);break;case s:l=(r-n)/p+2;break;case r:l=(n-s)/p+4;break}l/=6}return e.h=l,e.s=u,e.l=f,e}getRGB(e,t=Qt.workingColorSpace){return Qt.workingToColorSpace(di.copy(this),t),e.r=di.r,e.g=di.g,e.b=di.b,e}getStyle(e=Li){Qt.workingToColorSpace(di.copy(this),e);let t=di.r,n=di.g,s=di.b;return e!==Li?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Qi),this.setHSL(Qi.h+e,Qi.s+t,Qi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Qi),e.getHSL(Dr),Qi.s===0&&(Qi.h=Dr.h),Dr.s===0&&(Dr.h=Qi.h);let n=Mh(Qi.h,Dr.h,t),s=Mh(Qi.s,Dr.s,t),r=Mh(Qi.l,Dr.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},di=new an;an.NAMES=l0;var zr=class extends _s{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Si,this.environmentIntensity=1,this.environmentRotation=new Si,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},ji=new ne,Os=new ne,Ph=new ne,Bs=new ne,To=new ne,Ao=new ne,fp=new ne,Ih=new ne,Lh=new ne,Dh=new ne,Nh=new bn,Uh=new bn,Fh=new bn,Aa=class i{constructor(e=new ne,t=new ne,n=new ne){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),ji.subVectors(e,t),s.cross(ji);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){ji.subVectors(s,t),Os.subVectors(n,t),Ph.subVectors(e,t);let o=ji.dot(ji),a=ji.dot(Os),l=ji.dot(Ph),u=Os.dot(Os),f=Os.dot(Ph),p=o*u-a*a;if(p===0)return r.set(0,0,0),null;let h=1/p,g=(u*l-a*f)*h,_=(o*f-a*l)*h;return r.set(1-g-_,_,g)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Bs)===null?!1:Bs.x>=0&&Bs.y>=0&&Bs.x+Bs.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,Bs)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Bs.x),l.addScaledVector(o,Bs.y),l.addScaledVector(a,Bs.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return Nh.setScalar(0),Uh.setScalar(0),Fh.setScalar(0),Nh.fromBufferAttribute(e,t),Uh.fromBufferAttribute(e,n),Fh.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Nh,r.x),o.addScaledVector(Uh,r.y),o.addScaledVector(Fh,r.z),o}static isFrontFacing(e,t,n,s){return ji.subVectors(n,t),Os.subVectors(e,t),ji.cross(Os).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ji.subVectors(this.c,this.b),Os.subVectors(this.a,this.b),ji.cross(Os).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;To.subVectors(s,n),Ao.subVectors(r,n),Ih.subVectors(e,n);let l=To.dot(Ih),u=Ao.dot(Ih);if(l<=0&&u<=0)return t.copy(n);Lh.subVectors(e,s);let f=To.dot(Lh),p=Ao.dot(Lh);if(f>=0&&p<=f)return t.copy(s);let h=l*p-f*u;if(h<=0&&l>=0&&f<=0&&l-f>0)return o=l/(l-f),t.copy(n).addScaledVector(To,o);Dh.subVectors(e,r);let g=To.dot(Dh),_=Ao.dot(Dh);if(_>=0&&g<=_)return t.copy(r);let y=g*u-l*_;if(y<=0&&u>=0&&_<=0)return a=u/(u-_),t.copy(n).addScaledVector(Ao,a);let d=f*_-g*p;if(d<=0&&p-f>=0&&g-_>=0)return fp.subVectors(r,s),a=(p-f)/(p-f+(g-_)),t.copy(s).addScaledVector(fp,a);let c=1/(d+y+h);return o=y*c,a=h*c,t.copy(n).addScaledVector(To,o).addScaledVector(Ao,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},vs=class{constructor(e=new ne(1/0,1/0,1/0),t=new ne(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(es.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(es.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=es.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,es):es.fromBufferAttribute(r,o),es.applyMatrix4(e.matrixWorld),this.expandByPoint(es);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Dl.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Dl.copy(n.boundingBox)),Dl.applyMatrix4(e.matrixWorld),this.union(Dl)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,es),es.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(xa),Nl.subVectors(this.max,xa),Ro.subVectors(e.a,xa),Co.subVectors(e.b,xa),Po.subVectors(e.c,xa),!Oh(Lg,Ro,Co,Po,Nl)))return!1;nr.subVectors(Co,Ro),ir.subVectors(Po,Co),Nr.subVectors(Ro,Po);let t=[0,-nr.z,nr.y,0,-ir.z,ir.y,0,-Nr.z,Nr.y,nr.z,0,-nr.x,ir.z,0,-ir.x,Nr.z,0,-Nr.x,-nr.y,nr.x,0,-ir.y,ir.x,0,-Nr.y,Nr.x,0];return Oh(t,Ro,Co,Po,Nl)?(Ul.crossVectors(nr,ir),t=[Ul.x,Ul.y,Ul.z],Oh(t,Ro,Co,Po,Nl)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,es).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(es).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(zs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),zs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),zs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),zs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),zs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),zs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),zs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),zs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(zs),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},zs=[new ne,new ne,new ne,new ne,new ne,new ne,new ne,new ne],es=new ne,Dl=new vs,Ro=new ne,Co=new ne,Po=new ne,nr=new ne,ir=new ne,Nr=new ne,xa=new ne,Nl=new ne,Ul=new ne,Ur=new ne,Lg=[1,0,0,0,1,0,0,0,1];function Oh(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Ur.fromArray(i,r);let a=s.x*Math.abs(Ur.x)+s.y*Math.abs(Ur.y)+s.z*Math.abs(Ur.z),l=e.dot(Ur),u=t.dot(Ur),f=n.dot(Ur);if(Math.max(-Math.max(l,u,f),Math.min(l,u,f))>a)return!1}return!0}var Vn=new ne,Fl=new en,Dg=0,wn=class extends xs{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Dg++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=i0,this.updateRanges=[],this.gpuType=Fi,this.version=0,this._normalizationScale=e!==void 0?wd(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Fl.fromBufferAttribute(this,t),Fl.applyMatrix3(e),this.setXY(t,Fl.x,Fl.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Vn.fromBufferAttribute(this,t),Vn.applyMatrix3(e),this.setXYZ(t,Vn.x,Vn.y,Vn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Vn.fromBufferAttribute(this,t),Vn.applyMatrix4(e),this.setXYZ(t,Vn.x,Vn.y,Vn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Vn.fromBufferAttribute(this,t),Vn.applyNormalMatrix(e),this.setXYZ(t,Vn.x,Vn.y,Vn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Vn.fromBufferAttribute(this,t),Vn.transformDirection(e),this.setXYZ(t,Vn.x,Vn.y,Vn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):yg(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Mg(e,this.array)}};var Ra=class extends wn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Ca=class extends wn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var ti=class extends wn{constructor(e,t,n){super(new Float32Array(e),t,n)}},Ng=new vs,_a=new ne,Bh=new ne,or=class{constructor(e=new ne,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Ng.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;_a.subVectors(e,this.center);let t=_a.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(_a,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Bh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(_a.copy(e.center).add(Bh)),this.expandByPoint(_a.copy(e.center).sub(Bh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Ug=0,Xi=new rn,zh=new _s,Io=new ne,Ii=new vs,va=new vs,ds=new ne,Ol=new ne,Bl=new ne,$n=class i extends xs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ug++}),this.uuid=Za(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(gg(e)?Ca:Ra)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ot().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Xi.makeRotationFromQuaternion(e),this.applyMatrix4(Xi),this}rotateX(e){return Xi.makeRotationX(e),this.applyMatrix4(Xi),this}rotateY(e){return Xi.makeRotationY(e),this.applyMatrix4(Xi),this}rotateZ(e){return Xi.makeRotationZ(e),this.applyMatrix4(Xi),this}translate(e,t,n){return Xi.makeTranslation(e,t,n),this.applyMatrix4(Xi),this}scale(e,t,n){return Xi.makeScale(e,t,n),this.applyMatrix4(Xi),this}lookAt(e){return zh.lookAt(e),zh.updateMatrix(),this.applyMatrix4(zh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Io).negate(),this.translate(Io.x,Io.y,Io.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ti(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Dt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new vs);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){It("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new ne(-1/0,-1/0,-1/0),new ne(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Ii.setFromBufferAttribute(r),this.morphTargetsRelative?(Ol.addVectors(this.boundingBox.min,Ii.min),Bl.addVectors(this.boundingBox.max,Ii.max),this.boundingBox.expandByPoint(Ol),this.boundingBox.expandByPoint(Bl)):(this.boundingBox.expandByPoint(Ii.min),this.boundingBox.expandByPoint(Ii.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&It('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new or);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){It("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new ne,1/0);return}if(e){let n=this.boundingSphere.center;if(Ii.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];va.setFromBufferAttribute(a),this.morphTargetsRelative?(Ol.addVectors(Ii.min,va.min),Bl.addVectors(Ii.max,va.max),Ii.expandByPoint(Ol),Ii.expandByPoint(Bl)):(Ii.expandByPoint(va.min),Ii.expandByPoint(va.max))}Ii.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)ds.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(ds));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let u=0,f=a.count;u<f;u++)ds.fromBufferAttribute(a,u),l&&(Io.fromBufferAttribute(e,u),ds.add(Io)),s=Math.max(s,n.distanceToSquared(ds))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&It('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){It("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new wn(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],u=new Uint8Array(n.count);for(let A=0;A<n.count;A++)a[A]=new ne,l[A]=new ne;let f=new ne,p=new ne,h=new ne,g=new en,_=new en,y=new en,d=new ne,c=new ne;function v(A,I,O){u[A]=u[I]=u[O]=1,f.fromBufferAttribute(n,A),p.fromBufferAttribute(n,I),h.fromBufferAttribute(n,O),g.fromBufferAttribute(r,A),_.fromBufferAttribute(r,I),y.fromBufferAttribute(r,O),p.sub(f),h.sub(f),_.sub(g),y.sub(g);let U=1/(_.x*y.y-y.x*_.y);isFinite(U)&&(d.copy(p).multiplyScalar(y.y).addScaledVector(h,-_.y).multiplyScalar(U),c.copy(h).multiplyScalar(_.x).addScaledVector(p,-y.x).multiplyScalar(U),a[A].add(d),a[I].add(d),a[O].add(d),l[A].add(c),l[I].add(c),l[O].add(c))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let A=0,I=w.length;A<I;++A){let O=w[A],U=O.start,L=O.count;for(let N=U,F=Math.min(e.count,U+L);N<F;N+=3)v(e.getX(N+0),e.getX(N+1),e.getX(N+2))}let S=new ne,M=new ne,b=new ne,m=new ne;function E(A){b.fromBufferAttribute(s,A),m.copy(b);let I=a[A];S.copy(I),S.sub(b.multiplyScalar(b.dot(I))).normalize(),S.lengthSq()===0&&(Math.abs(m.x)<.9?S.set(1,0,0):S.set(0,1,0),S.crossVectors(m,S).normalize()),M.crossVectors(m,I);let U=M.dot(l[A])<0?-1:1;o.setXYZW(A,S.x,S.y,S.z,U)}for(let A=0,I=n.count;A<I;++A)u[A]&&E(A);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new wn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,g=n.count;h<g;h++)n.setXYZ(h,0,0,0);let s=new ne,r=new ne,o=new ne,a=new ne,l=new ne,u=new ne,f=new ne,p=new ne;if(e)for(let h=0,g=e.count;h<g;h+=3){let _=e.getX(h+0),y=e.getX(h+1),d=e.getX(h+2);s.fromBufferAttribute(t,_),r.fromBufferAttribute(t,y),o.fromBufferAttribute(t,d),f.subVectors(o,r),p.subVectors(s,r),f.cross(p),a.fromBufferAttribute(n,_),l.fromBufferAttribute(n,y),u.fromBufferAttribute(n,d),a.add(f),l.add(f),u.add(f),n.setXYZ(_,a.x,a.y,a.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(d,u.x,u.y,u.z)}else for(let h=0,g=t.count;h<g;h+=3)s.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),o.fromBufferAttribute(t,h+2),f.subVectors(o,r),p.subVectors(s,r),f.cross(p),n.setXYZ(h+0,f.x,f.y,f.z),n.setXYZ(h+1,f.x,f.y,f.z),n.setXYZ(h+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)ds.fromBufferAttribute(e,t),ds.normalize(),e.setXYZ(t,ds.x,ds.y,ds.z)}toNonIndexed(){function e(a,l){let u=a.array,f=a.itemSize,p=a.normalized,h=new u.constructor(l.length*f),g=0,_=0;for(let y=0,d=l.length;y<d;y++){a.isInterleavedBufferAttribute?g=l[y]*a.data.stride+a.offset:g=l[y]*f;for(let c=0;c<f;c++)h[_++]=u[g++]}return new wn(h,f,p)}if(this.index===null)return Dt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],u=e(l,n);t.setAttribute(a,u)}let r=this.morphAttributes;for(let a in r){let l=[],u=r[a];for(let f=0,p=u.length;f<p;f++){let h=u[f],g=e(h,n);l.push(g)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let u=o[a];t.addGroup(u.start,u.count,u.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let u in l)l[u]!==void 0&&(e[u]=l[u]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let u=n[l];e.data.attributes[l]=u.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let u=this.morphAttributes[l],f=[];for(let p=0,h=u.length;p<h;p++){let g=u[p];f.push(g.toJSON(e.data))}f.length>0&&(s[l]=f,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let u in s){let f=s[u];this.setAttribute(u,f.clone(t))}let r=e.morphAttributes;for(let u in r){let f=[],p=r[u];for(let h=0,g=p.length;h<g;h++)f.push(p[h].clone(t));this.morphAttributes[u]=f}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let u=0,f=o.length;u<f;u++){let p=o[u];this.addGroup(p.start,p.count,p.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var kh=new ne,Fg=new ne,Og=new Ot,ts=class{constructor(e=new ne(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=kh.subVectors(n,t).cross(Fg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(kh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Og.getNormalMatrix(e),s=this.coplanarPoint(kh).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Bg=0,kr=class extends xs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Bg++}),this.uuid=Za(),this.name="",this.type="Material",this.blending=Yo,this.side=ur,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=jh,this.blendDst=ed,this.blendEquation=Wr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new an(0,0,0),this.blendAlpha=0,this.depthFunc=Bo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Kp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=sc,this.stencilZFail=sc,this.stencilZPass=sc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Dt(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Dt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new an().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new ts().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new en().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new en().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var ks=new ne,Hh=new ne,zl=new ne,kl=new ne,vc=class{constructor(e=new ne,t=new ne(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ks)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ks.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ks.copy(this.origin).addScaledVector(this.direction,t),ks.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Hh.copy(e).add(t).multiplyScalar(.5),zl.copy(t).sub(e).normalize(),kl.copy(this.origin).sub(Hh);let r=e.distanceTo(t)*.5,o=-this.direction.dot(zl),a=kl.dot(this.direction),l=-kl.dot(zl),u=kl.lengthSq(),f=Math.abs(1-o*o),p,h,g,_;if(f>0)if(p=o*l-a,h=o*a-l,_=r*f,p>=0)if(h>=-_)if(h<=_){let y=1/f;p*=y,h*=y,g=p*(p+o*h+2*a)+h*(o*p+h+2*l)+u}else h=r,p=Math.max(0,-(o*h+a)),g=-p*p+h*(h+2*l)+u;else h=-r,p=Math.max(0,-(o*h+a)),g=-p*p+h*(h+2*l)+u;else h<=-_?(p=Math.max(0,-(-o*r+a)),h=p>0?-r:Math.min(Math.max(-r,-l),r),g=-p*p+h*(h+2*l)+u):h<=_?(p=0,h=Math.min(Math.max(-r,-l),r),g=h*(h+2*l)+u):(p=Math.max(0,-(o*r+a)),h=p>0?r:Math.min(Math.max(-r,-l),r),g=-p*p+h*(h+2*l)+u);else h=o>0?-r:r,p=Math.max(0,-(o*h+a)),g=-p*p+h*(h+2*l)+u;return n&&n.copy(this.origin).addScaledVector(this.direction,p),s&&s.copy(Hh).addScaledVector(zl,h),g}intersectSphere(e,t){if(e.radius<0)return null;ks.subVectors(e.center,this.origin);let n=ks.dot(this.direction),s=ks.dot(ks)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,u=1/this.direction.x,f=1/this.direction.y,p=1/this.direction.z,h=this.origin;return u>=0?(n=(e.min.x-h.x)*u,s=(e.max.x-h.x)*u):(n=(e.max.x-h.x)*u,s=(e.min.x-h.x)*u),f>=0?(r=(e.min.y-h.y)*f,o=(e.max.y-h.y)*f):(r=(e.max.y-h.y)*f,o=(e.min.y-h.y)*f),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),p>=0?(a=(e.min.z-h.z)*p,l=(e.max.z-h.z)*p):(a=(e.max.z-h.z)*p,l=(e.min.z-h.z)*p),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,ks)!==null}intersectTriangle(e,t,n,s,r){let o=this.origin,a=this.direction,l=a.x,u=a.y,f=a.z,p=e.x-o.x,h=e.y-o.y,g=e.z-o.z,_=t.x-o.x,y=t.y-o.y,d=t.z-o.z,c=n.x-o.x,v=n.y-o.y,w=n.z-o.z,S=Math.abs(l),M=Math.abs(u),b=Math.abs(f),m,E,A,I,O,U,L,N,F,q,B,J;if(S>=M&&S>=b?(A=l,U=p,F=_,J=c,l>=0?(m=u,E=f,I=h,O=g,L=y,N=d,q=v,B=w):(m=f,E=u,I=g,O=h,L=d,N=y,q=w,B=v)):M>=b?(A=u,U=h,F=y,J=v,u>=0?(m=f,E=l,I=g,O=p,L=d,N=_,q=w,B=c):(m=l,E=f,I=p,O=g,L=_,N=d,q=c,B=w)):(A=f,U=g,F=d,J=w,f>=0?(m=l,E=u,I=p,O=h,L=_,N=y,q=c,B=v):(m=u,E=l,I=h,O=p,L=y,N=_,q=v,B=c)),A===0)return null;let X=m/A,G=E/A,ce=1/A,fe=I-X*U,Se=O-G*U,K=L-X*F,we=N-G*F,Te=q-X*J,Fe=B-G*J,Q=Te*we-Fe*K,x=fe*Fe-Se*Te,xe=K*Se-we*fe;if(s){if(Q<0||x<0||xe<0)return null}else if((Q<0||x<0||xe<0)&&(Q>0||x>0||xe>0))return null;let pe=Q+x+xe;if(pe===0)return null;let Ae=ce*(Q*U+x*F+xe*J);return(pe>0?Ae<0:Ae>0)?null:this.at(Ae/pe,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},yc=class extends kr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new an(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Si,this.combine=td,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},pp=new rn,Fr=new vc,Hl=new or,mp=new ne,Vl=new ne,Gl=new ne,Wl=new ne,gp=new ne,xp=new ne,_p=new ne,Xl=new en,ql=new en,Yl=new en,Vh=new bn,$l=new bn,vp=new ne,Zl=new ne,rt=class extends _s{constructor(e=new $n,t=new yc){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],o=s.morphAttributes[e],a=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(o&&l){$l.setScalar(0);for(let u=0,f=o.length;u<f;u++){let p=l[u];p!==0&&(Vh.fromBufferAttribute(o[u],t),a?$l.addScaledVector(Vh,p):$l.addScaledVector(Vh.sub(n),p))}n.add($l)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Hl.copy(n.boundingSphere),Hl.applyMatrix4(r),Fr.copy(e.ray).recast(e.near),!(Hl.containsPoint(Fr.origin)===!1&&(Fr.intersectSphere(Hl,mp)===null||Fr.origin.distanceToSquared(mp)>(e.far-e.near)**2))&&(pp.copy(r).invert(),Fr.copy(e.ray).applyMatrix4(pp),!(n.boundingBox!==null&&Fr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Fr)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,u=r.attributes.uv,f=r.attributes.uv1,p=r.attributes.normal,h=r.groups,g=r.drawRange;if(a!==null)if(Array.isArray(o))for(let _=0,y=h.length;_<y;_++){let d=h[_],c=o[d.materialIndex],v=Math.max(d.start,g.start),w=Math.min(a.count,Math.min(d.start+d.count,g.start+g.count));for(let S=v,M=w;S<M;S+=3){let b=a.getX(S),m=a.getX(S+1),E=a.getX(S+2);s=Jl(this,c,e,n,u,f,p,b,m,E),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=d.materialIndex,t.push(s))}}else{let _=Math.max(0,g.start),y=Math.min(a.count,g.start+g.count);for(let d=_,c=y;d<c;d+=3){let v=a.getX(d),w=a.getX(d+1),S=a.getX(d+2);s=Jl(this,o,e,n,u,f,p,v,w,S),s&&(s.faceIndex=Math.floor(d/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let _=0,y=h.length;_<y;_++){let d=h[_],c=o[d.materialIndex],v=Math.max(d.start,g.start),w=Math.min(l.count,Math.min(d.start+d.count,g.start+g.count));for(let S=v,M=w;S<M;S+=3){let b=S,m=S+1,E=S+2;s=Jl(this,c,e,n,u,f,p,b,m,E),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=d.materialIndex,t.push(s))}}else{let _=Math.max(0,g.start),y=Math.min(l.count,g.start+g.count);for(let d=_,c=y;d<c;d+=3){let v=d,w=d+1,S=d+2;s=Jl(this,o,e,n,u,f,p,v,w,S),s&&(s.faceIndex=Math.floor(d/3),t.push(s))}}}};function zg(i,e,t,n,s,r,o,a){let l;if(e.side===oi?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===ur,a),l===null)return null;Zl.copy(a),Zl.applyMatrix4(i.matrixWorld);let u=t.ray.origin.distanceTo(Zl);return u<t.near||u>t.far?null:{distance:u,point:Zl.clone(),object:i}}function Jl(i,e,t,n,s,r,o,a,l,u){i.getVertexAttribute("position",a,Vl),i.getVertexAttribute("position",l,Gl),i.getVertexAttribute("position",u,Wl);let f=zg(i,e,t,n,Vl,Gl,Wl,vp);if(f){let p=new ne;Aa.getBarycoord(vp,Vl,Gl,Wl,p),s&&(i.getVertexAttribute("uv",a,Xl),i.getVertexAttribute("uv",l,ql),i.getVertexAttribute("uv",u,Yl),f.uv=new en().addScaledVector(Xl,p.x).addScaledVector(ql,p.y).addScaledVector(Yl,p.z)),r&&(i.getVertexAttribute("uv1",a,Xl),i.getVertexAttribute("uv1",l,ql),i.getVertexAttribute("uv1",u,Yl),f.uv1=new en().addScaledVector(Xl,p.x).addScaledVector(ql,p.y).addScaledVector(Yl,p.z)),o&&(i.getVertexAttribute("normal",a,gp),i.getVertexAttribute("normal",l,xp),i.getVertexAttribute("normal",u,_p),f.normal=new ne().addScaledVector(gp,p.x).addScaledVector(xp,p.y).addScaledVector(_p,p.z),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));let h={a,b:l,c:u,normal:new ne,materialIndex:0};Aa.getNormal(Vl,Gl,Wl,h.normal),f.face=h,f.barycoord=p}return f}var ns=class extends xi{constructor(e=null,t=1,n=1,s,r,o,a,l,u=En,f=En,p,h){super(null,o,a,l,u,f,s,r,p,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Hr=class extends wn{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Lo=new rn,yp=new rn,Kl=[],Mp=new vs,kg=new rn,ya=new rt,Ma=new or,Di=class extends rt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Hr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,kg)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new vs),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Lo),Mp.copy(e.boundingBox).applyMatrix4(Lo),this.boundingBox.union(Mp)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new or),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Lo),Ma.copy(e.boundingSphere).applyMatrix4(Lo),this.boundingSphere.union(Ma)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(ya.geometry=this.geometry,ya.material=this.material,ya.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ma.copy(this.boundingSphere),Ma.applyMatrix4(n),e.ray.intersectsSphere(Ma)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Lo),yp.multiplyMatrices(n,Lo),ya.matrixWorld=yp,ya.raycast(e,Kl);for(let o=0,a=Kl.length;o<a;o++){let l=Kl[o];l.instanceId=r,l.object=this,t.push(l)}Kl.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Hr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ns(new Float32Array(s*this.count),s,this.count,Xc,Fi));let r=this.morphTexture.source.data.data,o=0;for(let u=0;u<n.length;u++)o+=n[u];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Or=new or,Hg=new en(.5,.5),Ql=new ne,Vr=class{constructor(e=new ts,t=new ts,n=new ts,s=new ts,r=new ts,o=new ts){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=qi,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],u=r[3],f=r[4],p=r[5],h=r[6],g=r[7],_=r[8],y=r[9],d=r[10],c=r[11],v=r[12],w=r[13],S=r[14],M=r[15];if(s[0].setComponents(u-o,g-f,c-_,M-v).normalize(),s[1].setComponents(u+o,g+f,c+_,M+v).normalize(),s[2].setComponents(u+a,g+p,c+y,M+w).normalize(),s[3].setComponents(u-a,g-p,c-y,M-w).normalize(),n)s[4].setComponents(l,h,d,S).normalize(),s[5].setComponents(u-l,g-h,c-d,M-S).normalize();else if(s[4].setComponents(u-l,g-h,c-d,M-S).normalize(),t===qi)s[5].setComponents(u+l,g+h,c+d,M+S).normalize();else if(t===wa)s[5].setComponents(l,h,d,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Or.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Or.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Or)}intersectsSprite(e){Or.center.set(0,0,0);let t=Hg.distanceTo(e.center);return Or.radius=.7071067811865476+t,Or.applyMatrix4(e.matrixWorld),this.intersectsSphere(Or)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Ql.x=s.normal.x>0?e.max.x:e.min.x,Ql.y=s.normal.y>0?e.max.y:e.min.y,Ql.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ql)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Sp=new rn,Mc=class i{constructor(){this.coordinateSystem=qi,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Sp.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Vr),n[s].setFromProjectionMatrix(Sp,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Vr),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Pa=class extends xi{constructor(e=[],t=Gs,n,s,r,o,a,l,u,f){super(e,t,n,s,r,o,a,l,u,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};var Vs=class extends xi{constructor(e,t,n=is,s,r,o,a=En,l=En,u,f=gs,p=1){if(f!==gs&&f!==bs)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:p};super(h,s,r,o,a,l,f,n,u),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ho(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Ia=class extends Vs{constructor(e,t=is,n=Gs,s,r,o=En,a=En,l,u=gs){let f={width:e,height:e,depth:1},p=[f,f,f,f,f,f];super(e,e,t,n,s,r,o,a,l,u),this.image=p,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},La=class extends xi{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Go=class i extends $n{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],u=[],f=[],p=[],h=0,g=0;_("z","y","x",-1,-1,n,t,e,o,r,0),_("z","y","x",1,-1,n,t,-e,o,r,1),_("x","z","y",1,1,e,n,t,s,o,2),_("x","z","y",1,-1,e,n,-t,s,o,3),_("x","y","z",1,-1,e,t,n,s,r,4),_("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ti(u,3)),this.setAttribute("normal",new ti(f,3)),this.setAttribute("uv",new ti(p,2));function _(y,d,c,v,w,S,M,b,m,E,A){let I=S/m,O=M/E,U=S/2,L=M/2,N=b/2,F=m+1,q=E+1,B=0,J=0,X=new ne;for(let G=0;G<q;G++){let ce=G*O-L;for(let fe=0;fe<F;fe++){let Se=fe*I-U;X[y]=Se*v,X[d]=ce*w,X[c]=N,u.push(X.x,X.y,X.z),X[y]=0,X[d]=0,X[c]=b>0?1:-1,f.push(X.x,X.y,X.z),p.push(fe/m),p.push(1-G/E),B+=1}}for(let G=0;G<E;G++)for(let ce=0;ce<m;ce++){let fe=h+ce+F*G,Se=h+ce+F*(G+1),K=h+(ce+1)+F*(G+1),we=h+(ce+1)+F*G;l.push(fe,Se,we),l.push(Se,K,we),J+=6}a.addGroup(g,J,A),g+=J,h+=B}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Da=class i extends $n{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],u=new ne,f=new en;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let p=0,h=3;p<=t;p++,h+=3){let g=n+p/t*s;u.x=e*Math.cos(g),u.y=e*Math.sin(g),o.push(u.x,u.y,u.z),a.push(0,0,1),f.x=(o[h]/e+1)/2,f.y=(o[h+1]/e+1)/2,l.push(f.x,f.y)}for(let p=1;p<=t;p++)r.push(p,p+1,0);this.setIndex(r),this.setAttribute("position",new ti(o,3)),this.setAttribute("normal",new ti(a,3)),this.setAttribute("uv",new ti(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}};var Bn=class i extends $n{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),u=a+1,f=l+1,p=e/a,h=t/l,g=[],_=[],y=[],d=[];for(let c=0;c<f;c++){let v=c*h-o;for(let w=0;w<u;w++){let S=w*p-r;_.push(S,-v,0),y.push(0,0,1),d.push(w/a),d.push(1-c/l)}}for(let c=0;c<l;c++)for(let v=0;v<a;v++){let w=v+u*c,S=v+u*(c+1),M=v+1+u*(c+1),b=v+1+u*c;g.push(w,S,b),g.push(S,M,b)}this.setIndex(g),this.setAttribute("position",new ti(_,3)),this.setAttribute("normal",new ti(y,3)),this.setAttribute("uv",new ti(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Na=class i extends $n{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),u=0,f=[],p=new ne,h=new ne,g=[],_=[],y=[],d=[];for(let c=0;c<=n;c++){let v=[],w=c/n,S=o+w*a,M=e*Math.cos(S),b=Math.sqrt(e*e-M*M),m=0;c===0&&o===0?m=.5/t:c===n&&l===Math.PI&&(m=-.5/t);for(let E=0;E<=t;E++){let A=E/t,I=s+A*r;p.x=-b*Math.cos(I),p.y=M,p.z=b*Math.sin(I),_.push(p.x,p.y,p.z),h.copy(p).normalize(),y.push(h.x,h.y,h.z),d.push(A+m,1-w),v.push(u++)}f.push(v)}for(let c=0;c<n;c++)for(let v=0;v<t;v++){let w=f[c][v+1],S=f[c][v],M=f[c+1][v],b=f[c+1][v+1];(c!==0||o>0)&&g.push(w,S,b),(c!==n-1||l<Math.PI)&&g.push(S,M,b)}this.setIndex(g),this.setAttribute("position",new ti(_,3)),this.setAttribute("normal",new ti(y,3)),this.setAttribute("uv",new ti(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};function qr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(bp(s))s.isRenderTargetTexture?(Dt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(bp(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function fi(i){let e={};for(let t=0;t<i.length;t++){let n=qr(i[t]);for(let s in n)e[s]=n[s]}return e}function bp(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Vg(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Ed(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Qt.workingColorSpace}var c0={clone:qr,merge:fi},Gg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Wg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,zn=class extends kr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Gg,this.fragmentShader=Wg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=qr(e.uniforms),this.uniformsGroups=Vg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new an().setHex(s.value);break;case"v2":this.uniforms[n].value=new en().fromArray(s.value);break;case"v3":this.uniforms[n].value=new ne().fromArray(s.value);break;case"v4":this.uniforms[n].value=new bn().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Ot().fromArray(s.value);break;case"m4":this.uniforms[n].value=new rn().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Sc=class extends zn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var bc=class extends kr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Zp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},wc=class extends kr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Do(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function jl(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var ar=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ec=class extends ar{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Wh,endingEnd:Wh}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Xh:r=e,a=2*t-n;break;case qh:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Xh:o=e,l=2*n-t;break;case qh:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let u=(n-t)*.5,f=this.valueSize;this._weightPrev=u/(t-a),this._weightNext=u/(l-n),this._offsetPrev=r*f,this._offsetNext=o*f}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,u=l-a,f=this._offsetPrev,p=this._offsetNext,h=this._weightPrev,g=this._weightNext,_=(n-t)/(s-t),y=_*_,d=y*_,c=-h*d+2*h*y-h*_,v=(1+h)*d+(-1.5-2*h)*y+(-.5+h)*_+1,w=(-1-g)*d+(1.5+g)*y+.5*_,S=g*d-g*y;for(let M=0;M!==a;++M)r[M]=c*o[f+M]+v*o[u+M]+w*o[l+M]+S*o[p+M];return r}},Tc=class extends ar{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,u=l-a,f=(n-t)/(s-t),p=1-f;for(let h=0;h!==a;++h)r[h]=o[u+h]*p+o[l+h]*f;return r}},Ac=class extends ar{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Rc=class extends ar{interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,u=l-a,f=this.inTangents,p=this.outTangents;if(!f||!p){let _=(n-t)/(s-t),y=1-_;for(let d=0;d!==a;++d)r[d]=o[u+d]*y+o[l+d]*_;return r}let h=a*2,g=e-1;for(let _=0;_!==a;++_){let y=o[u+_],d=o[l+_],c=g*h+_*2,v=p[c],w=p[c+1],S=e*h+_*2,M=f[S],b=f[S+1],m=qg(n,t,v,M,s);r[_]=u0(m,y,w,b,d)}return r}};function u0(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function Xg(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function qg(i,e,t,n,s){let r=(i-e)/(s-e);for(let o=0;o<8;o++){let a=u0(r,e,t,n,s)-i;if(Math.abs(a)<1e-10)break;let l=Xg(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Ni=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Do(t,this.TimeBufferType),this.values=Do(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Do(e.times,Array),values:Do(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),jl(e.settings)&&(n.settings={inTangents:Do(e.settings.inTangents,Array),outTangents:Do(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Ac(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Tc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ec(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Rc(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Sa:t=this.InterpolantFactoryMethodDiscrete;break;case pc:t=this.InterpolantFactoryMethodLinear;break;case ic:t=this.InterpolantFactoryMethodSmooth;break;case Gh:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Dt("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Sa;case this.InterpolantFactoryMethodLinear:return pc;case this.InterpolantFactoryMethodSmooth:return ic;case this.InterpolantFactoryMethodBezier:return Gh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;jl(this.settings)&&(wp(this.settings.inTangents,e),wp(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;jl(this.settings)&&(Ep(this.settings.inTangents,e),Ep(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(It("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(It("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){It("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){It("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&_g(s))for(let a=0,l=s.length;a!==l;++a){let u=s[a];if(isNaN(u)){It("KeyframeTrack: Value is not a valid number.",this,a,u),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ic,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,u=e[a],f=e[a+1];if(u!==f&&(a!==1||u!==e[0]))if(s)l=!0;else{let p=a*n,h=p-n,g=p+n;for(let _=0;_!==n;++_){let y=t[p+_];if(y!==t[h+_]||y!==t[g+_]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let p=a*n,h=o*n;for(let g=0;g!==n;++g)t[h+g]=t[p+g]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,u=0;u!==n;++u)t[l+u]=t[a+u];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,jl(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function wp(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Ep(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Ni.prototype.ValueTypeName="";Ni.prototype.TimeBufferType=Float32Array;Ni.prototype.ValueBufferType=Float32Array;Ni.prototype.DefaultInterpolation=pc;var lr=class extends Ni{constructor(e,t,n){super(e,t,n)}};lr.prototype.ValueTypeName="bool";lr.prototype.ValueBufferType=Array;lr.prototype.DefaultInterpolation=Sa;lr.prototype.InterpolantFactoryMethodLinear=void 0;lr.prototype.InterpolantFactoryMethodSmooth=void 0;var Cc=class extends Ni{constructor(e,t,n,s){super(e,t,n,s)}};Cc.prototype.ValueTypeName="color";var Pc=class extends Ni{constructor(e,t,n,s){super(e,t,n,s)}};Pc.prototype.ValueTypeName="number";var Ic=class extends ar{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),u=e*a;for(let f=u+a;u!==f;u+=4)Ln.slerpFlat(r,0,o,u-a,o,u,l);return r}},Ua=class extends Ni{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Ic(this.times,this.values,this.getValueSize(),e)}};Ua.prototype.ValueTypeName="quaternion";Ua.prototype.InterpolantFactoryMethodSmooth=void 0;var cr=class extends Ni{constructor(e,t,n){super(e,t,n)}};cr.prototype.ValueTypeName="string";cr.prototype.ValueBufferType=Array;cr.prototype.DefaultInterpolation=Sa;cr.prototype.InterpolantFactoryMethodLinear=void 0;cr.prototype.InterpolantFactoryMethodSmooth=void 0;var Lc=class extends Ni{constructor(e,t,n,s){super(e,t,n,s)}};Lc.prototype.ValueTypeName="vector";var rc={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(Tp(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!Tp(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Tp(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Dc=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,u=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(f){a++,r===!1&&s.onStart!==void 0&&s.onStart(f,o,a),r=!0},this.itemEnd=function(f){o++,s.onProgress!==void 0&&s.onProgress(f,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(f){s.onError!==void 0&&s.onError(f)},this.resolveURL=function(f){return f=f.normalize("NFC"),l?l(f):f},this.setURLModifier=function(f){return l=f,this},this.addHandler=function(f,p){return u.push(f,p),this},this.removeHandler=function(f){let p=u.indexOf(f);return p!==-1&&u.splice(p,2),this},this.getHandler=function(f){for(let p=0,h=u.length;p<h;p+=2){let g=u[p],_=u[p+1];if(g.global&&(g.lastIndex=0),g.test(f))return _}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},h0=new Dc,Wo=class{constructor(e){this.manager=e!==void 0?e:h0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Wo.DEFAULT_MATERIAL_NAME="__DEFAULT";var No=new WeakMap,Nc=class extends Wo{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=rc.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let p=No.get(o);p===void 0&&(p=[],No.set(o,p)),p.push({onLoad:t,onError:s})}return o}let a=zo("img");function l(){f(),t&&t(this);let p=No.get(this)||[];for(let h=0;h<p.length;h++){let g=p[h];g.onLoad&&g.onLoad(this)}No.delete(this),r.manager.itemEnd(e)}function u(p){f(),s&&s(p),rc.remove(`image:${e}`);let h=No.get(this)||[];for(let g=0;g<h.length;g++){let _=h[g];_.onError&&_.onError(p)}No.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function f(){a.removeEventListener("load",l,!1),a.removeEventListener("error",u,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",u,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),rc.add(`image:${e}`,a),r.manager.itemStart(e),a.fetchPriority=this.priority,a.src=e,a}};var Fa=class extends Wo{constructor(e){super(e)}load(e,t,n,s){let r=new xi,o=new Nc(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}};var ec=new ne,tc=new Ln,fs=new ne,Oa=class extends _s{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new rn,this.projectionMatrix=new rn,this.projectionMatrixInverse=new rn,this.coordinateSystem=qi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ec,tc,fs),fs.x===1&&fs.y===1&&fs.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ec,tc,fs.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(ec,tc,fs),fs.x===1&&fs.y===1&&fs.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ec,tc,fs.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},sr=new ne,Ap=new en,Rp=new en,ri=class extends Oa{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=mc*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(yh*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return mc*2*Math.atan(Math.tan(yh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){sr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(sr.x,sr.y).multiplyScalar(-e/sr.z),sr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(sr.x,sr.y).multiplyScalar(-e/sr.z)}getViewSize(e,t){return this.getViewBounds(e,Ap,Rp),t.subVectors(Rp,Ap)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(yh*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,u=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/u,s*=o.width/l,n*=o.height/u}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Uc=class extends Oa{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let u=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=u*this.view.offsetX,o=r+u*this.view.width,a-=f*this.view.offsetY,l=a-f*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var Ba=class extends $n{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Uo=-90,Fo=1,Xo=class extends _s{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new ri(Uo,Fo,e,t);s.layers=this.layers,this.add(s);let r=new ri(Uo,Fo,e,t);r.layers=this.layers,this.add(r);let o=new ri(Uo,Fo,e,t);o.layers=this.layers,this.add(o);let a=new ri(Uo,Fo,e,t);a.layers=this.layers,this.add(a);let l=new ri(Uo,Fo,e,t);l.layers=this.layers,this.add(l);let u=new ri(Uo,Fo,e,t);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let u of t)this.remove(u);if(e===qi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===wa)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let u of t)this.add(u),u.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,u,f]=this.children,p=e.getRenderTarget(),h=e.getActiveCubeFace(),g=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;let y=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let d=!1;e.isWebGLRenderer===!0?d=e.state.buffers.depth.getReversed():d=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),n.texture.mipmapsAutoUpdate=y,e.setRenderTarget(n,5,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,f),e.setRenderTarget(p,h,g),e.xr.enabled=_,n.texture.needsPMREMUpdate=!0}},Fc=class extends ri{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Td="\\[\\]\\.:\\/",Yg=new RegExp("["+Td+"]","g"),Ad="[^"+Td+"]",$g="[^"+Td.replace("\\.","")+"]",Zg=/((?:WC+[\/:])*)/.source.replace("WC",Ad),Jg=/(WCOD+)?/.source.replace("WCOD",$g),Kg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ad),Qg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ad),jg=new RegExp("^"+Zg+Jg+Kg+Qg+"$"),ex=["material","materials","bones","map"],nc=["__proto__","constructor","prototype"],Yh=class{constructor(e,t,n){let s=n||Cn.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Cn=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Yg,"")}static parseTrackName(e){let t=jg.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);ex.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Dt("PropertyBinding: No target node found for track: "+this.path+".");return}if(nc.includes(n)||nc.includes(t.objectIndex)||nc.includes(s)||nc.includes(r)){It("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let u=t.objectIndex;switch(n){case"materials":if(!e.material){It("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){It("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){It("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let f=0;f<e.length;f++)if(e[f].name===u){u=f;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){It("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){It("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){It("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(u!==void 0){if(e[u]===void 0){It("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[u]}}let o=e[s];if(o===void 0){let u=t.nodeName;It("PropertyBinding: Trying to update property for track: "+u+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){It("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){It("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(o[r]===void 0){It("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Cn.Composite=Yh;Cn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Cn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Cn.prototype.GetterByBindingType=[Cn.prototype._getValue_direct,Cn.prototype._getValue_array,Cn.prototype._getValue_arrayElement,Cn.prototype._getValue_toArray];Cn.prototype.SetterByBindingTypeAndVersioning=[[Cn.prototype._setValue_direct,Cn.prototype._setValue_direct_setNeedsUpdate,Cn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Cn.prototype._setValue_array,Cn.prototype._setValue_array_setNeedsUpdate,Cn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Cn.prototype._setValue_arrayElement,Cn.prototype._setValue_arrayElement_setNeedsUpdate,Cn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Cn.prototype._setValue_fromArray,Cn.prototype._setValue_fromArray_setNeedsUpdate,Cn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var WM=new Float32Array(1);var Dd=class Dd{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};Dd.prototype.isMatrix2=!0;var $h=Dd;function Rd(i,e,t,n){let s=tx(n);switch(t){case md:return i*e;case Xc:return i*e/s.components*s.byteLength;case qc:return i*e/s.components*s.byteLength;case dr:return i*e*2/s.components*s.byteLength;case Yc:return i*e*2/s.components*s.byteLength;case gd:return i*e*3/s.components*s.byteLength;case vi:return i*e*4/s.components*s.byteLength;case $c:return i*e*4/s.components*s.byteLength;case Ga:case Wa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Xa:case qa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Jc:case Qc:return Math.max(i,16)*Math.max(e,8)/4;case Zc:case Kc:return Math.max(i,8)*Math.max(e,8)/2;case jc:case eu:case nu:case iu:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case tu:case Ya:case su:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ru:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ou:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case au:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case lu:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case cu:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case uu:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case hu:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case du:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case fu:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case pu:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case mu:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case gu:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case xu:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case _u:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case vu:case yu:case Mu:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Su:case bu:return Math.ceil(i/4)*Math.ceil(e/4)*8;case $a:case wu:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function tx(i){switch(i){case Ui:case hd:return{byteLength:1,components:1};case $o:case dd:case ss:return{byteLength:2,components:1};case Gc:case Wc:return{byteLength:2,components:4};case is:case Vc:case Fi:return{byteLength:4,components:1};case fd:case pd:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Dt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function D0(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function ix(i){let e=new WeakMap;function t(l,u){let f=l.array,p=l.usage,h=f.byteLength,g=i.createBuffer();i.bindBuffer(u,g),i.bufferData(u,f,p),l.onUploadCallback();let _;if(f instanceof Float32Array)_=i.FLOAT;else if(typeof Float16Array<"u"&&f instanceof Float16Array)_=i.HALF_FLOAT;else if(f instanceof Uint16Array)_=i.UNSIGNED_SHORT;else if(f instanceof Int16Array)_=i.SHORT;else if(f instanceof Uint32Array)_=i.UNSIGNED_INT;else if(f instanceof Int32Array)_=i.INT;else if(f instanceof Int8Array)_=i.BYTE;else if(f instanceof Uint8Array)_=i.UNSIGNED_BYTE;else if(f instanceof Uint8ClampedArray)_=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:g,type:_,bytesPerElement:f.BYTES_PER_ELEMENT,version:l.version,size:h}}function n(l,u,f){let p=u.array,h=u.updateRanges;if(i.bindBuffer(f,l),h.length===0)i.bufferSubData(f,0,p);else{h.sort(s);let g=0;for(let _=1;_<h.length;_++){let y=h[g],d=h[_];d.start<=y.start+y.count+1?y.count=Math.max(y.count,d.start+d.count-y.start):(++g,h[g]=d)}h.length=g+1;for(let _=0,y=h.length;_<y;_++){let d=h[_];i.bufferSubData(f,d.start*p.BYTES_PER_ELEMENT,p,d.start,d.count)}u.clearUpdateRanges()}u.onUploadCallback()}function s(l,u){return l.start-u.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let u=e.get(l);u&&(i.deleteBuffer(u.buffer),e.delete(l))}function a(l,u){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let p=e.get(l);(!p||p.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let f=e.get(l);if(f===void 0)e.set(l,t(l,u));else if(f.version<l.version){if(f.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(f.buffer,l,u),f.version=l.version}}return{get:r,remove:o,update:a}}var sx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,rx=`#ifdef USE_ALPHAHASH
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
#endif`,ox=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ax=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,lx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,cx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ux=`#ifdef USE_AOMAP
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
#endif`,hx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,dx=`#ifdef USE_BATCHING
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
#endif`,fx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,px=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,mx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,gx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,xx=`#ifdef USE_IRIDESCENCE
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
#endif`,_x=`#ifdef USE_BUMPMAP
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
#endif`,vx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,yx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Mx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Sx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,bx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,wx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Ex=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Tx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Ax=`#define PI 3.141592653589793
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
} // validated`,Rx=`vec3 transformedNormal = objectNormal;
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
#endif`,Cx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Px=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ix=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Lx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Dx="gl_FragColor = linearToOutputTexel( gl_FragColor );",Nx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ux=`#ifdef USE_ENVMAP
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
#endif`,Fx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Ox=`#ifdef USE_ENVMAP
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
#endif`,Bx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,zx=`#ifdef USE_ENVMAP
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
#endif`,kx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Hx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Vx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Gx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Wx=`#ifdef USE_GRADIENTMAP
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
}`,Xx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,qx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Yx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,$x=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Zx=`#ifdef USE_ANISOTROPY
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
#endif`,Jx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Kx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Qx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,jx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,e_=`PhysicalMaterial material;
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
#endif`,t_=`uniform sampler2D dfgLUT;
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
}`,n_=`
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
#endif`,i_=`#if defined( RE_IndirectDiffuse )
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
#endif`,s_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,r_=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,o_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,a_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,l_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,c_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,u_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,h_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,d_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,f_=`#if defined( USE_POINTS_UV )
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
#endif`,p_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,m_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,g_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,x_=`#if defined( USE_MORPHCOLORS )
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
#endif`,__=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,v_=`#ifdef USE_MORPHTARGETS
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
#endif`,y_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,M_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,S_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,b_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,w_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,E_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,T_=`#ifdef USE_NORMALMAP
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
#endif`,A_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,R_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,C_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,P_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,I_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,L_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,D_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,N_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,U_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,F_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,O_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,B_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,z_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,k_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,H_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,V_=`float getShadowMask() {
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
}`,G_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,W_=`#ifdef USE_SKINNING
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
#endif`,X_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,q_=`#ifdef USE_SKINNING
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
#endif`,Y_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,$_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Z_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,J_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,K_=`#ifdef USE_TRANSMISSION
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
#endif`,Q_=`#ifdef USE_TRANSMISSION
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
#endif`,j_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ev=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,nv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,iv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,sv=`uniform sampler2D t2D;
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
}`,rv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ov=`uniform float backgroundBlurriness;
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
}`,av=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,lv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cv=`#include <common>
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
}`,uv=`#if DEPTH_PACKING == 3200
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
}`,hv=`#define DISTANCE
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
}`,dv=`#define DISTANCE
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
}`,fv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,pv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,mv=`uniform float scale;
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
}`,gv=`uniform vec3 diffuse;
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
}`,xv=`#include <common>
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
}`,_v=`uniform vec3 diffuse;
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
}`,vv=`#define LAMBERT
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
}`,yv=`#define LAMBERT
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
}`,Mv=`#define MATCAP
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
}`,Sv=`#define MATCAP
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
}`,bv=`#define NORMAL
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
}`,wv=`#define NORMAL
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
}`,Ev=`#define PHONG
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
}`,Tv=`#define PHONG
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
}`,Av=`#define STANDARD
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
}`,Rv=`#define STANDARD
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
}`,Cv=`#define TOON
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
}`,Pv=`#define TOON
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
}`,Iv=`uniform float size;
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
}`,Lv=`uniform vec3 diffuse;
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
}`,Dv=`#include <common>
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
}`,Nv=`uniform vec3 color;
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
}`,Uv=`uniform float rotation;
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
}`,Fv=`uniform vec3 diffuse;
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
}`,qt={alphahash_fragment:sx,alphahash_pars_fragment:rx,alphamap_fragment:ox,alphamap_pars_fragment:ax,alphatest_fragment:lx,alphatest_pars_fragment:cx,aomap_fragment:ux,aomap_pars_fragment:hx,batching_pars_vertex:dx,batching_vertex:fx,begin_vertex:px,beginnormal_vertex:mx,bsdfs:gx,iridescence_fragment:xx,bumpmap_pars_fragment:_x,clipping_planes_fragment:vx,clipping_planes_pars_fragment:yx,clipping_planes_pars_vertex:Mx,clipping_planes_vertex:Sx,color_fragment:bx,color_pars_fragment:wx,color_pars_vertex:Ex,color_vertex:Tx,common:Ax,defaultnormal_vertex:Rx,displacementmap_pars_vertex:Cx,displacementmap_vertex:Px,emissivemap_fragment:Ix,emissivemap_pars_fragment:Lx,colorspace_fragment:Dx,colorspace_pars_fragment:Nx,envmap_fragment:Ux,envmap_common_pars_fragment:Fx,envmap_pars_fragment:Ox,envmap_pars_vertex:Bx,envmap_physical_pars_fragment:Zx,envmap_vertex:zx,fog_vertex:kx,fog_pars_vertex:Hx,fog_fragment:Vx,fog_pars_fragment:Gx,gradientmap_pars_fragment:Wx,lightmap_pars_fragment:Xx,lights_lambert_fragment:qx,lights_lambert_pars_fragment:Yx,lights_pars_begin:$x,lights_toon_fragment:Jx,lights_toon_pars_fragment:Kx,lights_phong_fragment:Qx,lights_phong_pars_fragment:jx,lights_physical_fragment:e_,lights_physical_pars_fragment:t_,lights_fragment_begin:n_,lights_fragment_maps:i_,lights_fragment_end:s_,lightprobes_pars_fragment:r_,logdepthbuf_fragment:o_,logdepthbuf_pars_fragment:a_,logdepthbuf_pars_vertex:l_,logdepthbuf_vertex:c_,map_fragment:u_,map_pars_fragment:h_,map_particle_fragment:d_,map_particle_pars_fragment:f_,metalnessmap_fragment:p_,metalnessmap_pars_fragment:m_,morphinstance_vertex:g_,morphcolor_vertex:x_,morphnormal_vertex:__,morphtarget_pars_vertex:v_,morphtarget_vertex:y_,normal_fragment_begin:M_,normal_fragment_maps:S_,normal_pars_fragment:b_,normal_pars_vertex:w_,normal_vertex:E_,normalmap_pars_fragment:T_,clearcoat_normal_fragment_begin:A_,clearcoat_normal_fragment_maps:R_,clearcoat_pars_fragment:C_,iridescence_pars_fragment:P_,opaque_fragment:I_,packing:L_,premultiplied_alpha_fragment:D_,project_vertex:N_,dithering_fragment:U_,dithering_pars_fragment:F_,roughnessmap_fragment:O_,roughnessmap_pars_fragment:B_,shadowmap_pars_fragment:z_,shadowmap_pars_vertex:k_,shadowmap_vertex:H_,shadowmask_pars_fragment:V_,skinbase_vertex:G_,skinning_pars_vertex:W_,skinning_vertex:X_,skinnormal_vertex:q_,specularmap_fragment:Y_,specularmap_pars_fragment:$_,tonemapping_fragment:Z_,tonemapping_pars_fragment:J_,transmission_fragment:K_,transmission_pars_fragment:Q_,uv_pars_fragment:j_,uv_pars_vertex:ev,uv_vertex:tv,worldpos_vertex:nv,background_vert:iv,background_frag:sv,backgroundCube_vert:rv,backgroundCube_frag:ov,cube_vert:av,cube_frag:lv,depth_vert:cv,depth_frag:uv,distance_vert:hv,distance_frag:dv,equirect_vert:fv,equirect_frag:pv,linedashed_vert:mv,linedashed_frag:gv,meshbasic_vert:xv,meshbasic_frag:_v,meshlambert_vert:vv,meshlambert_frag:yv,meshmatcap_vert:Mv,meshmatcap_frag:Sv,meshnormal_vert:bv,meshnormal_frag:wv,meshphong_vert:Ev,meshphong_frag:Tv,meshphysical_vert:Av,meshphysical_frag:Rv,meshtoon_vert:Cv,meshtoon_frag:Pv,points_vert:Iv,points_frag:Lv,shadow_vert:Dv,shadow_frag:Nv,sprite_vert:Uv,sprite_frag:Fv},Qa=class extends _i{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Pa(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Go(5,5,5),r=new zn({name:"CubemapFromEquirect",uniforms:qr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:oi,blending:Gr});r.uniforms.tEquirect.value=t;let o=new rt(s,r),a=t.minFilter;return t.minFilter===Ss&&(t.minFilter=On),new Xo(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},Ru=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Xo(1,10,null),this._boxMesh=new rt(new Go(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===Gs||e.mapping===hr?(this._cubemapMaterial===null&&(this._cubemapMaterial=f0(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=d0(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=f0(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=d0(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Cu(i,e,t){return new Qa(i,{minFilter:Ss,generateMipmaps:e,type:ss,colorSpace:Br,depthBuffer:t})}function Jo(i,e,t){return new zn({name:i,uniforms:e,vertexShader:qt.cube_vert,fragmentShader:t,side:oi,blending:Gr,depthTest:!1,depthWrite:!1})}function d0(i){return Jo(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function f0(i){return Jo(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Ov=256,p0=256,Bv=512,Fd=class{constructor(e){this._cubeMapGenerator=new Ru(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(Eu(6/r),16),Ov),a=Math.min(2*o,p0),l=2/a,u=2/o,f=Math.max(Math.sqrt(Math.max(r*r-u*u/3-l*l/6,0)),.25*u);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=Cu(o,!1,!1),n.texture.minFilter=On);let p=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=zv());let h=this._blurMaterial.uniforms;return h.envMap.value=p.texture,h.falloff.value=-.5/(f*f),h.level.value=Math.log2(p.width/a),h.sourceSize.value=a,h.radius.value=o>16?Math.ceil(4*f/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===Gs||e.mapping===hr?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Eu(s),p0),Bv);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Cu(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function zv(){return Jo("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var je={common:{diffuse:{value:new an(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ot},alphaMap:{value:null},alphaMapTransform:{value:new Ot},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ot}},envmap:{envMap:{value:null},envMapRotation:{value:new Ot},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ot}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ot}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ot},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ot},normalScale:{value:new en(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ot},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ot}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ot}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ot}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new an(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new an(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ot},alphaTest:{value:0},uvTransform:{value:new Ot}},sprite:{diffuse:{value:new an(16777215)},opacity:{value:1},center:{value:new en(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ot},alphaMap:{value:null},alphaMapTransform:{value:new Ot},alphaTest:{value:0}}},Es={basic:{uniforms:fi([je.common,je.specularmap,je.envmap,je.aomap,je.lightmap,je.fog]),vertexShader:qt.meshbasic_vert,fragmentShader:qt.meshbasic_frag},lambert:{uniforms:fi([je.common,je.specularmap,je.envmap,je.aomap,je.lightmap,je.emissivemap,je.bumpmap,je.normalmap,je.displacementmap,je.fog,je.lights,{emissive:{value:new an(0)},envMapIntensity:{value:1}}]),vertexShader:qt.meshlambert_vert,fragmentShader:qt.meshlambert_frag},phong:{uniforms:fi([je.common,je.specularmap,je.envmap,je.aomap,je.lightmap,je.emissivemap,je.bumpmap,je.normalmap,je.displacementmap,je.fog,je.lights,{emissive:{value:new an(0)},specular:{value:new an(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:qt.meshphong_vert,fragmentShader:qt.meshphong_frag},standard:{uniforms:fi([je.common,je.envmap,je.aomap,je.lightmap,je.emissivemap,je.bumpmap,je.normalmap,je.displacementmap,je.roughnessmap,je.metalnessmap,je.fog,je.lights,{emissive:{value:new an(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:qt.meshphysical_vert,fragmentShader:qt.meshphysical_frag},toon:{uniforms:fi([je.common,je.aomap,je.lightmap,je.emissivemap,je.bumpmap,je.normalmap,je.displacementmap,je.gradientmap,je.fog,je.lights,{emissive:{value:new an(0)}}]),vertexShader:qt.meshtoon_vert,fragmentShader:qt.meshtoon_frag},matcap:{uniforms:fi([je.common,je.bumpmap,je.normalmap,je.displacementmap,je.fog,{matcap:{value:null}}]),vertexShader:qt.meshmatcap_vert,fragmentShader:qt.meshmatcap_frag},points:{uniforms:fi([je.points,je.fog]),vertexShader:qt.points_vert,fragmentShader:qt.points_frag},dashed:{uniforms:fi([je.common,je.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:qt.linedashed_vert,fragmentShader:qt.linedashed_frag},depth:{uniforms:fi([je.common,je.displacementmap]),vertexShader:qt.depth_vert,fragmentShader:qt.depth_frag},normal:{uniforms:fi([je.common,je.bumpmap,je.normalmap,je.displacementmap,{opacity:{value:1}}]),vertexShader:qt.meshnormal_vert,fragmentShader:qt.meshnormal_frag},sprite:{uniforms:fi([je.sprite,je.fog]),vertexShader:qt.sprite_vert,fragmentShader:qt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ot},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:qt.background_vert,fragmentShader:qt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ot}},vertexShader:qt.backgroundCube_vert,fragmentShader:qt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:qt.cube_vert,fragmentShader:qt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:qt.equirect_vert,fragmentShader:qt.equirect_frag},distance:{uniforms:fi([je.common,je.displacementmap,{referencePosition:{value:new ne},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:qt.distance_vert,fragmentShader:qt.distance_frag},shadow:{uniforms:fi([je.lights,je.fog,{color:{value:new an(0)},opacity:{value:1}}]),vertexShader:qt.shadow_vert,fragmentShader:qt.shadow_frag}};Es.physical={uniforms:fi([Es.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ot},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ot},clearcoatNormalScale:{value:new en(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ot},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ot},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ot},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ot},sheen:{value:0},sheenColor:{value:new an(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ot},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ot},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ot},transmissionSamplerSize:{value:new en},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ot},attenuationDistance:{value:0},attenuationColor:{value:new an(0)},specularColor:{value:new an(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ot},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ot},anisotropyVector:{value:new en},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ot}}]),vertexShader:qt.meshphysical_vert,fragmentShader:qt.meshphysical_frag};var Tu={r:0,b:0,g:0},kv=new rn,N0=new Ot;N0.set(-1,0,0,0,1,0,0,0,1);function Hv(i,e,t,n,s,r){let o=new an(0),a=s===!0?0:1,l,u,f=null,p=0,h=null,g=new WeakMap,_=null;function y(M){let b=M.isScene===!0?M.background:null;if(b&&b.isTexture){let m=b.mapping;(m===Gs||m===hr||m===Ha||m===Va)&&M.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=d(M):b=e.get(b)}return b}function d(M){let b=M.background,m=g.get(M);m===void 0&&(m={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){m.texture.removeEventListener("dispose",m.onTextureDispose),m.texture=null,m.renderTarget.dispose(),m.renderTarget=null}},g.set(M,m));let E=M.backgroundBlurriness;if(m.texture!==b||m.version!==b.pmremVersion||m.blurriness!==E){let A=b.image;if(!(A&&(b.isCubeTexture===!0?A.length===6&&A.includes(void 0)===!1:A.height>0)))return null;_===null&&(_=new Fd(i)),m.renderTarget=_.fromTexture(b,E,m.renderTarget),m.texture!==b&&(m.texture!==null&&m.texture.removeEventListener("dispose",m.onTextureDispose),b.addEventListener("dispose",m.onTextureDispose),m.texture=b),m.version=b.pmremVersion,m.blurriness=E}return m.renderTarget.texture}function c(M){let b=!1,m=y(M);m===null?w(o,a):m&&m.isColor&&(w(m,1),b=!0);let E=i.xr.getEnvironmentBlendMode();E==="additive"?t.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||b)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(M,b){let m=y(b);m&&m.isCubeTexture?(u===void 0&&(u=new rt(new Go(1,1,1),new zn({name:"BackgroundCubeMaterial",uniforms:qr(Es.backgroundCube.uniforms),vertexShader:Es.backgroundCube.vertexShader,fragmentShader:Es.backgroundCube.fragmentShader,side:oi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(E,A,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(u)),u.material.uniforms.envMap.value=m,u.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(kv.makeRotationFromEuler(b.backgroundRotation)).transpose(),m.isRenderTargetTexture===!1&&u.material.uniforms.backgroundRotation.value.premultiply(N0),u.material.toneMapped=Qt.getTransfer(m.colorSpace)!==gn,(f!==m||p!==m.version||h!==i.toneMapping)&&(u.material.needsUpdate=!0,f=m,p=m.version,h=i.toneMapping),u.layers.enableAll(),M.unshift(u,u.geometry,u.material,0,0,null)):m&&m.isTexture&&(l===void 0&&(l=new rt(new Bn(2,2),new zn({name:"BackgroundMaterial",uniforms:qr(Es.background.uniforms),vertexShader:Es.background.vertexShader,fragmentShader:Es.background.fragmentShader,side:ur,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=m,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=Qt.getTransfer(m.colorSpace)!==gn,m.matrixAutoUpdate===!0&&m.updateMatrix(),l.material.uniforms.uvTransform.value.copy(m.matrix),(f!==m||p!==m.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,f=m,p=m.version,h=i.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function w(M,b){M.getRGB(Tu,Ed(i)),t.buffers.color.setClear(Tu.r,Tu.g,Tu.b,b,r)}function S(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),g=new WeakMap,_!==null&&(_.dispose(),_=null)}return{getClearColor:function(){return o},setClearColor:function(M,b=1){o.set(M),a=b,w(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(M){a=M,w(o,a)},render:c,addToRenderList:v,dispose:S}}function Vv(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null),r=s,o=!1;function a(O,U,L,N,F){let q=!1,B=p(O,N,L,U);r!==B&&(r=B,u(r.object)),q=g(O,N,L,F),q&&_(O,N,L,F),F!==null&&e.update(F,i.ELEMENT_ARRAY_BUFFER),(q||o)&&(o=!1,S(O,U,L,N),F!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(F).buffer))}function l(){return i.createVertexArray()}function u(O){return i.bindVertexArray(O)}function f(O){return i.deleteVertexArray(O)}function p(O,U,L,N){let F=N.wireframe===!0,q=n[U.id];q===void 0&&(q={},n[U.id]=q);let B=O.isInstancedMesh===!0?O.id:0,J=q[B];J===void 0&&(J={},q[B]=J);let X=J[L.id];X===void 0&&(X={},J[L.id]=X);let G=X[F];return G===void 0&&(G=h(l()),X[F]=G),G}function h(O){let U=[],L=[],N=[];for(let F=0;F<t;F++)U[F]=0,L[F]=0,N[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:L,attributeDivisors:N,object:O,attributes:{},index:null}}function g(O,U,L,N){let F=r.attributes,q=U.attributes,B=0,J=L.getAttributes();for(let X in J)if(J[X].location>=0){let ce=F[X],fe=q[X];if(fe===void 0&&(X==="instanceMatrix"&&O.instanceMatrix&&(fe=O.instanceMatrix),X==="instanceColor"&&O.instanceColor&&(fe=O.instanceColor)),ce===void 0||ce.attribute!==fe||fe&&ce.data!==fe.data)return!0;B++}return r.attributesNum!==B||r.index!==N}function _(O,U,L,N){let F={},q=U.attributes,B=0,J=L.getAttributes();for(let X in J)if(J[X].location>=0){let ce=q[X];ce===void 0&&(X==="instanceMatrix"&&O.instanceMatrix&&(ce=O.instanceMatrix),X==="instanceColor"&&O.instanceColor&&(ce=O.instanceColor));let fe={};fe.attribute=ce,ce&&ce.data&&(fe.data=ce.data),F[X]=fe,B++}r.attributes=F,r.attributesNum=B,r.index=N}function y(){let O=r.newAttributes;for(let U=0,L=O.length;U<L;U++)O[U]=0}function d(O){c(O,0)}function c(O,U){let L=r.newAttributes,N=r.enabledAttributes,F=r.attributeDivisors;L[O]=1,N[O]===0&&(i.enableVertexAttribArray(O),N[O]=1),F[O]!==U&&(i.vertexAttribDivisor(O,U),F[O]=U)}function v(){let O=r.newAttributes,U=r.enabledAttributes;for(let L=0,N=U.length;L<N;L++)U[L]!==O[L]&&(i.disableVertexAttribArray(L),U[L]=0)}function w(O,U,L,N,F,q,B){B===!0?i.vertexAttribIPointer(O,U,L,F,q):i.vertexAttribPointer(O,U,L,N,F,q)}function S(O,U,L,N){y();let F=N.attributes,q=L.getAttributes(),B=U.defaultAttributeValues;for(let J in q){let X=q[J];if(X.location>=0){let G=F[J];if(G===void 0&&(J==="instanceMatrix"&&O.instanceMatrix&&(G=O.instanceMatrix),J==="instanceColor"&&O.instanceColor&&(G=O.instanceColor)),G!==void 0){let ce=G.normalized,fe=G.itemSize,Se=e.get(G);if(Se===void 0)continue;let K=Se.buffer,we=Se.type,Te=Se.bytesPerElement,Fe=we===i.INT||we===i.UNSIGNED_INT||G.gpuType===Vc;if(G.isInterleavedBufferAttribute){let Q=G.data,x=Q.isInterleavedBuffer===!0?Q.stride:Q.itemSize,xe=G.offset;if(Q.isInstancedInterleavedBuffer||Q.isInstancedBufferAttribute){for(let pe=0;pe<X.locationSize;pe++)c(X.location+pe,Q.meshPerAttribute);O.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let pe=0;pe<X.locationSize;pe++)d(X.location+pe);i.bindBuffer(i.ARRAY_BUFFER,K);for(let pe=0;pe<X.locationSize;pe++)w(X.location+pe,fe/X.locationSize,we,ce,x*Te,(xe+fe/X.locationSize*pe)*Te,Fe)}else{if(G.isInstancedBufferAttribute){for(let Q=0;Q<X.locationSize;Q++)c(X.location+Q,G.meshPerAttribute);O.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=G.meshPerAttribute*G.count)}else for(let Q=0;Q<X.locationSize;Q++)d(X.location+Q);i.bindBuffer(i.ARRAY_BUFFER,K);for(let Q=0;Q<X.locationSize;Q++)w(X.location+Q,fe/X.locationSize,we,ce,fe*Te,fe/X.locationSize*Q*Te,Fe)}}else if(B!==void 0){let ce=B[J];if(ce!==void 0)switch(ce.length){case 2:i.vertexAttrib2fv(X.location,ce);break;case 3:i.vertexAttrib3fv(X.location,ce);break;case 4:i.vertexAttrib4fv(X.location,ce);break;default:i.vertexAttrib1fv(X.location,ce)}}}}v()}function M(){A();for(let O in n){let U=n[O];for(let L in U){let N=U[L];for(let F in N){let q=N[F];for(let B in q)f(q[B].object),delete q[B];delete N[F]}}delete n[O]}}function b(O){if(n[O.id]===void 0)return;let U=n[O.id];for(let L in U){let N=U[L];for(let F in N){let q=N[F];for(let B in q)f(q[B].object),delete q[B];delete N[F]}}delete n[O.id]}function m(O){for(let U in n){let L=n[U];for(let N in L){let F=L[N];if(F[O.id]===void 0)continue;let q=F[O.id];for(let B in q)f(q[B].object),delete q[B];delete F[O.id]}}}function E(O){for(let U in n){let L=n[U],N=O.isInstancedMesh===!0?O.id:0,F=L[N];if(F!==void 0){for(let q in F){let B=F[q];for(let J in B)f(B[J].object),delete B[J];delete F[q]}delete L[N],Object.keys(L).length===0&&delete n[U]}}}function A(){I(),o=!0,r!==s&&(r=s,u(r.object))}function I(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:A,resetDefaultState:I,dispose:M,releaseStatesOfGeometry:b,releaseStatesOfObject:E,releaseStatesOfProgram:m,initAttributes:y,enableAttribute:d,disableUnusedAttributes:v}}function Gv(i,e,t){let n;function s(l){n=l}function r(l,u){i.drawArrays(n,l,u),t.update(u,n,1)}function o(l,u,f){f!==0&&(i.drawArraysInstanced(n,l,u,f),t.update(u,n,f))}function a(l,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,f);let h=0;for(let g=0;g<f;g++)h+=u[g];t.update(h,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Wv(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let m=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(m.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(m){return!(m!==vi&&n.convert(m)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(m){let E=m===ss&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(m!==Ui&&m!==Fi&&!E&&n.convert(m)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(m){if(m==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";m="mediump"}return m==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=t.precision!==void 0?t.precision:"highp",f=l(u);f!==u&&(Dt("WebGLRenderer:",u,"not supported, using",f,"instead."),u=f);let p=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&p===!1;t.reversedDepthBuffer===!0&&p===!1&&Dt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&p===!0&&Dt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let g=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),d=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),c=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),w=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),M=i.getParameter(i.MAX_SAMPLES),b=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:u,logarithmicDepthBuffer:h,reversedDepthBuffer:p,maxTextures:g,maxVertexTextures:_,maxTextureSize:y,maxCubemapSize:d,maxAttributes:c,maxVertexUniforms:v,maxVaryings:w,maxFragmentUniforms:S,maxSamples:M,samples:b}}function Xv(i){let e=this,t=null,n=0,s=!1,r=!1,o=new ts,a=new Ot,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(p,h){let g=p.length!==0||h||n!==0||s;return s=h,n=p.length,g},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(p,h){t=f(p,h,0)},this.setState=function(p,h,g){let _=p.clippingPlanes,y=p.clipIntersection,d=p.clipShadows,c=i.get(p);if(!s||_===null||_.length===0||r&&!d)r?f(null):u();else{let v=r?0:n,w=v*4,S=c.clippingState||null;l.value=S,S=f(_,h,w,g);for(let M=0;M!==w;++M)S[M]=t[M];c.clippingState=S,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=v}};function u(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function f(p,h,g,_){let y=p!==null?p.length:0,d=null;if(y!==0){if(d=l.value,_!==!0||d===null){let c=g+y*4,v=h.matrixWorldInverse;a.getNormalMatrix(v),(d===null||d.length<c)&&(d=new Float32Array(c));for(let w=0,S=g;w!==y;++w,S+=4)o.copy(p[w]).applyMatrix4(v,a),o.normal.toArray(d,S),d[S+3]=o.constant}l.value=d,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,d}}var m0=256,qv=3,Yv=20,U0=256,F0=16,$v=3,Zv=new ne,Jv=new an,Pu=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Ru(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=Zv}=r,l=this._renderer;this._setSize(o);let u=this._allocateTarget(),f=this._getSourceTarget(!0);t>0&&(f.texture.mipmapsAutoUpdate=!1);let p=l.autoClear,h=l.autoClearColor,g=l.autoClearDepth,_=l.autoClearStencil,y=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(e.background=l.getClearColor(Jv));let d=new Xo(n,s,f);return d.position.copy(a),d.update(l,e),l.autoClear=p,l.autoClearColor=h,l.autoClearDepth=g,l.autoClearStencil=_,e.background=y,t>0&&(f.texture.mipmapsAutoUpdate=!0,this._blur(u,t)),this._applyPMREM(u),u}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(m0,Eu(e))}_fromTexture(e,t){e.mapping===Gs||e.mapping===hr?this._setSize(e.image.length===0?m0:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Cu(e,!1,!1),n=Math.log2(e)-qv;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Cu(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Kv(),this._integrationMaterial=Qv());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/F0);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-$v)r.roughness.value=a,this._cubeMapGenerator.render(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(U0*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=jv());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function Kv(){return Jo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${U0}u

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
	`)}function Qv(){return Jo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:F0}},`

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
	`)}function jv(){return Jo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Yv}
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
	`)}function ey(i){let e=new WeakMap,t=new WeakMap,n=null;function s(h,g=!1){return h==null?null:g?o(h):r(h)}function r(h){if(h&&h.isTexture){let g=h.mapping;if(g===Ha||g===Va)if(e.has(h)){let _=e.get(h).texture;return a(_,h.mapping)}else{let _=h.image;if(_&&_.height>0){let y=new Qa(_.height);return y.fromEquirectangularTexture(i,h),e.set(h,y),h.addEventListener("dispose",u),a(y.texture,h.mapping)}else return null}}return h}function o(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let g=h.mapping,_=g===Ha||g===Va,y=g===Gs||g===hr;if(_||y){let d=t.get(h),c=d!==void 0?d.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==c)return n===null&&(n=new Pu(i)),d=_?n.fromEquirectangular(h,d):n.fromCubemap(h,d),d.texture.pmremVersion=h.pmremVersion,t.set(h,d),d.texture;if(d!==void 0)return d.texture;{let v=h.image;return _&&v&&v.height>0||y&&v&&l(v)?(n===null&&(n=new Pu(i)),d=_?n.fromEquirectangular(h):n.fromCubemap(h),d.texture.pmremVersion=h.pmremVersion,t.set(h,d),h.addEventListener("dispose",f),d.texture):null}}}return h}function a(h,g){return g===Ha?h.mapping=Gs:g===Va&&(h.mapping=hr),h}function l(h){let g=0,_=6;for(let y=0;y<_;y++)h[y]!==void 0&&g++;return g===_}function u(h){let g=h.target;g.removeEventListener("dispose",u);let _=e.get(g);_!==void 0&&(e.delete(g),_.dispose())}function f(h){let g=h.target;g.removeEventListener("dispose",f);let _=t.get(g);_!==void 0&&(t.delete(g),_.dispose())}function p(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:p}}function ty(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&ms("WebGLRenderer: "+n+" extension not supported."),s}}}function ny(i,e,t,n){let s={},r=new WeakMap,o=new FinalizationRegistry(_=>delete s[_]);function a(_){l(_.target)}function l(_){_.index!==null&&e.remove(_.index);for(let d in _.attributes)e.remove(_.attributes[d]);_.removeEventListener("dispose",a),delete s[_.id],o.unregister(_);let y=r.get(_);y&&(e.remove(y),r.delete(_)),n.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,t.memory.geometries--}function u(_,y){return s[y.id]!==void 0||(y.addEventListener("dispose",a),s[y.id]=new WeakRef(y),o.register(y,y.id,y),t.memory.geometries++),y}function f(_){let y=_.attributes;for(let d in y)e.update(y[d],i.ARRAY_BUFFER)}function p(_){let y=_.index,d=_.attributes.position,c=0;if(d===void 0)return;let v=y!==null?y.count:d.count-1,w=d.count>=65535?Ca:Ra,S=new w(Math.ceil(v/3)*6,1),M=S.array;if(y!==null){let m=y.array;c=y.version;for(let E=0,A=0;E<v;E+=3){let I=m[E+0],O=m[E+1],U=m[E+2];M[A++]=I,M[A++]=O,M[A++]=O,M[A++]=U,M[A++]=U,M[A++]=I}}else{c=d.version;for(let m=0,E=0;m<v;m+=3){let A=m+0,I=m+1,O=m+2;M[E++]=A,M[E++]=I,M[E++]=I,M[E++]=O,M[E++]=O,M[E++]=A}}S.version=c;let b=r.get(_);b&&e.remove(b),r.set(_,S)}function h(_){let y=r.get(_);if(y){let d=_.index;d!==null&&y.version<d.version&&p(_)}else p(_);return r.get(_)}function g(){for(let _ in s){let y=s[_].deref();y!==void 0&&l(y)}}return{get:u,update:f,getWireframeAttribute:h,dispose:g}}function iy(i,e,t){let n;function s(p){n=p}let r,o;function a(p){r=p.type,o=p.bytesPerElement}function l(p,h){i.drawElements(n,h,r,p*o),t.update(h,n,1)}function u(p,h,g){g!==0&&(i.drawElementsInstanced(n,h,r,p*o,g),t.update(h,n,g))}function f(p,h,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,p,0,g);let y=0;for(let d=0;d<g;d++)y+=h[d];t.update(y,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=u,this.renderMultiDraw=f}function sy(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:It("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function ry(i,e,t){let n=new WeakMap,s=new bn;function r(o,a,l){let u=o.morphTargetInfluences,f=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,p=f!==void 0?f.length:0,h=n.get(a);if(h===void 0||h.count!==p){let A=function(){m.dispose(),n.delete(a),a.removeEventListener("dispose",A)};h!==void 0&&h.texture.dispose();let g=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,d=a.morphAttributes.position||[],c=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],w=0;g===!0&&(w=1),_===!0&&(w=2),y===!0&&(w=3);let S=a.attributes.position.count*w,M=1;S>e.maxTextureSize&&(M=Math.ceil(S/e.maxTextureSize),S=e.maxTextureSize);let b=new Float32Array(S*M*4*p),m=new Ea(b,S,M,p);m.type=Fi,m.needsUpdate=!0;let E=w*4;for(let I=0;I<p;I++){let O=d[I],U=c[I],L=v[I],N=S*M*4*I;for(let F=0;F<O.count;F++){let q=F*E;g===!0&&(s.fromBufferAttribute(O,F),b[N+q+0]=s.x,b[N+q+1]=s.y,b[N+q+2]=s.z,b[N+q+3]=0),_===!0&&(s.fromBufferAttribute(U,F),b[N+q+4]=s.x,b[N+q+5]=s.y,b[N+q+6]=s.z,b[N+q+7]=0),y===!0&&(s.fromBufferAttribute(L,F),b[N+q+8]=s.x,b[N+q+9]=s.y,b[N+q+10]=s.z,b[N+q+11]=L.itemSize===4?s.w:1)}}h={count:p,texture:m,size:new en(S,M)},n.set(a,h),a.addEventListener("dispose",A)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let g=0;for(let y=0;y<u.length;y++)g+=u[y];let _=a.morphTargetsRelative?1:1-g;l.getUniforms().setValue(i,"morphTargetBaseInfluence",_),l.getUniforms().setValue(i,"morphTargetInfluences",u)}l.getUniforms().setValue(i,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function oy(i,e,t,n,s){let r=new WeakMap;function o(u){let f=s.render.frame,p=u.geometry,h=e.get(u,p);if(r.get(h)!==f&&(e.update(h),r.set(h,f)),u.isInstancedMesh&&(u.hasEventListener("dispose",l)===!1&&u.addEventListener("dispose",l),r.get(u)!==f&&(t.update(u.instanceMatrix,i.ARRAY_BUFFER),u.instanceColor!==null&&t.update(u.instanceColor,i.ARRAY_BUFFER),r.set(u,f))),u.isSkinnedMesh){let g=u.skeleton;r.get(g)!==f&&(g.update(),r.set(g,f))}return h}function a(){r=new WeakMap}function l(u){let f=u.target;f.removeEventListener("dispose",l),n.releaseStatesOfObject(f),t.remove(f.instanceMatrix),f.instanceColor!==null&&t.remove(f.instanceColor)}return{update:o,dispose:a}}var ay={[nd]:"LINEAR_TONE_MAPPING",[id]:"REINHARD_TONE_MAPPING",[sd]:"CINEON_TONE_MAPPING",[rd]:"ACES_FILMIC_TONE_MAPPING",[ad]:"AGX_TONE_MAPPING",[ld]:"NEUTRAL_TONE_MAPPING",[od]:"CUSTOM_TONE_MAPPING"};function ly(i,e,t,n,s,r){let o=new _i(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,u=null,f=new $n;f.setAttribute("position",new ti([-1,3,0,-1,-1,0,3,-1,0],3)),f.setAttribute("uv",new ti([0,2,0,0,2,0],2));let p=new Sc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new rt(f,p),g=new Uc(-1,1,1,-1,0,1),_=null,y=null,d=!1,c,v=null,w=[],S=!1,M=performance.now();this.setSize=function(b,m){o.setSize(b,m),a!==null&&a.setSize(b,m),l!==null&&l.setSize(b,m);for(let E=0;E<w.length;E++){let A=w[E];A.setSize&&A.setSize(b,m)}},this.setEffects=function(b){w=b,S=w.length>0&&w[0].isRenderPass===!0;let m=o.width,E=o.height;w.length>0&&a===null&&(a=new _i(m,E,{type:ss,depthBuffer:!1,stencilBuffer:!1}),l=new _i(m,E,{type:ss,depthBuffer:!1,stencilBuffer:!1}));let A=s===!0&&w.some(I=>I.needsDepthTexture===!0);A!==(o.depthTexture!==null)&&(A===!0&&u===null&&(u=new Vs(m,E),r===!0&&(u.format=bs,u.type=Xr)),o.dispose(),o.depthTexture=A?u:null,o.resolveDepthBuffer=A,o.storeMultisampledDepthBuffer=A);for(let I=0;I<w.length;I++){let O=w[I];O.setSize&&O.setSize(m,E),A&&O.needsDepthTexture===!0&&O.setDepthTexture&&O.setDepthTexture(u)}},this.begin=function(b,m){if(d||b.toneMapping===Ms&&w.length===0)return!1;if(v=m,m!==null){let E=m.width,A=m.height;(o.width!==E||o.height!==A)&&this.setSize(E,A)}return S===!1&&b.setRenderTarget(o),c=b.toneMapping,b.toneMapping=Ms,!0},this.hasRenderPass=function(){return S},this.end=function(b){b.toneMapping=c,d=!0;let m=performance.now(),E=(m-M)/1e3;M=m;let A=o,I=a;for(let O=0;O<w.length;O++){let U=w[O];U.enabled!==!1&&(U.render(b,I,A,E),U.needsSwap!==!1&&(A=I,I=I===a?l:a))}if(_!==b.outputColorSpace||y!==b.toneMapping){_=b.outputColorSpace,y=b.toneMapping,p.defines={},Qt.getTransfer(_)===gn&&(p.defines.SRGB_TRANSFER="");let O=ay[y];O&&(p.defines[O]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=A.texture,b.setRenderTarget(v),b.render(h,g),v=null,d=!1},this.isCompositing=function(){return d},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),u!==null&&u.dispose(),f.dispose(),p.dispose()}}var O0=new xi,B0=new Vs(1,1),z0=new Ia(1),k0=new Ea,H0=new _c,V0=new Pa,g0=[],x0=[],_0=new Float32Array(16),v0=new Float32Array(9),y0=new Float32Array(4);function Ko(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=g0[s];if(r===void 0&&(r=new Float32Array(s),g0[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Zn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Jn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Lu(i,e){let t=x0[e];t===void 0&&(t=new Int32Array(e),x0[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function cy(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function uy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Zn(t,e))return;i.uniform2fv(this.addr,e),Jn(t,e)}}function hy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Zn(t,e))return;i.uniform3fv(this.addr,e),Jn(t,e)}}function dy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Zn(t,e))return;i.uniform4fv(this.addr,e),Jn(t,e)}}function fy(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Zn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Jn(t,e)}else{if(Zn(t,n))return;y0.set(n),i.uniformMatrix2fv(this.addr,!1,y0),Jn(t,n)}}function py(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Zn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Jn(t,e)}else{if(Zn(t,n))return;v0.set(n),i.uniformMatrix3fv(this.addr,!1,v0),Jn(t,n)}}function my(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Zn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Jn(t,e)}else{if(Zn(t,n))return;_0.set(n),i.uniformMatrix4fv(this.addr,!1,_0),Jn(t,n)}}function gy(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function xy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Zn(t,e))return;i.uniform2iv(this.addr,e),Jn(t,e)}}function _y(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Zn(t,e))return;i.uniform3iv(this.addr,e),Jn(t,e)}}function vy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Zn(t,e))return;i.uniform4iv(this.addr,e),Jn(t,e)}}function yy(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function My(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Zn(t,e))return;i.uniform2uiv(this.addr,e),Jn(t,e)}}function Sy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Zn(t,e))return;i.uniform3uiv(this.addr,e),Jn(t,e)}}function by(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Zn(t,e))return;i.uniform4uiv(this.addr,e),Jn(t,e)}}function Du(i){return i.version===0&&(i.compareFunction=yd,i.needsUpdate=!0),i}function wy(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Du(B0):r=O0,t.setTexture2D(e||r,s)}function Ey(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||H0,s)}function Ty(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Du(z0):r=V0,t.setTextureCube(e||r,s)}function Ay(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||k0,s)}function Ry(i){switch(i){case 5126:return cy;case 35664:return uy;case 35665:return hy;case 35666:return dy;case 35674:return fy;case 35675:return py;case 35676:return my;case 5124:case 35670:return gy;case 35667:case 35671:return xy;case 35668:case 35672:return _y;case 35669:case 35673:return vy;case 5125:return yy;case 36294:return My;case 36295:return Sy;case 36296:return by;case 35678:case 36198:case 36298:case 36306:case 35682:return wy;case 35679:case 36299:case 36307:return Ey;case 35680:case 36300:case 36308:case 36293:return Ty;case 36289:case 36303:case 36311:case 36292:return Ay}}function Cy(i,e){i.uniform1fv(this.addr,e)}function Py(i,e){let t=Ko(e,this.size,2);i.uniform2fv(this.addr,t)}function Iy(i,e){let t=Ko(e,this.size,3);i.uniform3fv(this.addr,t)}function Ly(i,e){let t=Ko(e,this.size,4);i.uniform4fv(this.addr,t)}function Dy(i,e){let t=Ko(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Ny(i,e){let t=Ko(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Uy(i,e){let t=Ko(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Fy(i,e){i.uniform1iv(this.addr,e)}function Oy(i,e){i.uniform2iv(this.addr,e)}function By(i,e){i.uniform3iv(this.addr,e)}function zy(i,e){i.uniform4iv(this.addr,e)}function ky(i,e){i.uniform1uiv(this.addr,e)}function Hy(i,e){i.uniform2uiv(this.addr,e)}function Vy(i,e){i.uniform3uiv(this.addr,e)}function Gy(i,e){i.uniform4uiv(this.addr,e)}function Wy(i,e,t){let n=this.cache,s=e.length,r=Lu(t,s);Zn(n,r)||(i.uniform1iv(this.addr,r),Jn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Du(B0):o=O0;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function Xy(i,e,t){let n=this.cache,s=e.length,r=Lu(t,s);Zn(n,r)||(i.uniform1iv(this.addr,r),Jn(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||H0,r[o])}function qy(i,e,t){let n=this.cache,s=e.length,r=Lu(t,s);Zn(n,r)||(i.uniform1iv(this.addr,r),Jn(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Du(z0):o=V0;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function Yy(i,e,t){let n=this.cache,s=e.length,r=Lu(t,s);Zn(n,r)||(i.uniform1iv(this.addr,r),Jn(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||k0,r[o])}function $y(i){switch(i){case 5126:return Cy;case 35664:return Py;case 35665:return Iy;case 35666:return Ly;case 35674:return Dy;case 35675:return Ny;case 35676:return Uy;case 5124:case 35670:return Fy;case 35667:case 35671:return Oy;case 35668:case 35672:return By;case 35669:case 35673:return zy;case 5125:return ky;case 36294:return Hy;case 36295:return Vy;case 36296:return Gy;case 35678:case 36198:case 36298:case 36306:case 35682:return Wy;case 35679:case 36299:case 36307:return Xy;case 35680:case 36300:case 36308:case 36293:return qy;case 36289:case 36303:case 36311:case 36292:return Yy}}var Od=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Ry(t.type)}},Bd=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=$y(t.type)}},zd=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},Nd=/(\w+)(\])?(\[|\.)?/g;function M0(i,e){i.seq.push(e),i.map[e.id]=e}function Zy(i,e,t){let n=i.name,s=n.length;for(Nd.lastIndex=0;;){let r=Nd.exec(n),o=Nd.lastIndex,a=r[1],l=r[2]==="]",u=r[3];if(l&&(a=a|0),u===void 0||u==="["&&o+2===s){M0(t,u===void 0?new Od(a,i,e):new Bd(a,i,e));break}else{let p=t.map[a];p===void 0&&(p=new zd(a),M0(t,p)),t=p}}}var Zo=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);Zy(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function S0(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Jy=37297,Ky=0;function Qy(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var b0=new Ot;function jy(i){Qt._getMatrix(b0,Qt.workingColorSpace,i);let e=`mat3( ${b0.elements.map(t=>t.toFixed(4))} )`;switch(Qt.getTransfer(i)){case ba:return[e,"LinearTransferOETF"];case gn:return[e,"sRGBTransferOETF"];default:return Dt("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function w0(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+Qy(i.getShaderSource(e),a)}else return r}function e1(i,e){let t=jy(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var t1={[nd]:"Linear",[id]:"Reinhard",[sd]:"Cineon",[rd]:"ACESFilmic",[ad]:"AgX",[ld]:"Neutral",[od]:"Custom"};function n1(i,e){let t=t1[e];return t===void 0?(Dt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Au=new ne;function i1(){Qt.getLuminanceCoefficients(Au);let i=Au.x.toFixed(4),e=Au.y.toFixed(4),t=Au.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function s1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ka).join(`
`)}function r1(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function o1(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Ka(i){return i!==""}function E0(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function T0(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var a1=/^[ \t]*#include +<([\w\d./]+)>/gm;function kd(i){return i.replace(a1,l1)}function l1(i,e){let t=qt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return kd(t)}var c1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function A0(i){return i.replace(c1,u1)}function u1(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function R0(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var h1={[za]:"SHADOWMAP_TYPE_PCF",[qo]:"SHADOWMAP_TYPE_VSM"};function d1(i){return h1[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var f1={[hr]:"ENVMAP_MODE_REFRACTION"};function p1(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":f1[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var m1={[td]:"ENVMAP_BLENDING_MULTIPLY",[qp]:"ENVMAP_BLENDING_MIX",[Yp]:"ENVMAP_BLENDING_ADD"};function g1(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":m1[i.combine]||"ENVMAP_BLENDING_NONE"}function x1(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=d1(t),u=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",f=p1(t),p=g1(t),h=s1(t),g=r1(r),_=s.createProgram(),y,d,c=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ka).join(`
`),y.length>0&&(y+=`
`),d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ka).join(`
`),d.length>0&&(d+=`
`)):(y=[R0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ka).join(`
`),d=[R0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",t.envMap?"#define "+p:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ms?"#define TONE_MAPPING":"",t.toneMapping!==Ms?qt.tonemapping_pars_fragment:"",t.toneMapping!==Ms?n1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",qt.colorspace_pars_fragment,e1("linearToOutputTexel",t.outputColorSpace),i1(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ka).join(`
`)),o=kd(o),o=E0(o,t),o=T0(o,t),a=kd(a),a=E0(a,t),a=T0(a,t),o=A0(o),a=A0(a),t.isRawShaderMaterial!==!0&&(c=`#version 300 es
`,y=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,d=["#define varying in",t.glslVersion===Sd?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Sd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let v=c+y+o,w=c+d+a,S=S0(s,s.VERTEX_SHADER,v),M=S0(s,s.FRAGMENT_SHADER,w);s.attachShader(_,S),s.attachShader(_,M),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function b(I){if(i.debug.checkShaderErrors){let O=s.getProgramInfoLog(_)||"",U=s.getShaderInfoLog(S)||"",L=s.getShaderInfoLog(M)||"",N=O.trim(),F=U.trim(),q=L.trim(),B=!0,J=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(B=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,S,M);else{let X=w0(s,S,"vertex"),G=w0(s,M,"fragment");It("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+N+`
`+X+`
`+G)}else N!==""?Dt("WebGLProgram: Program Info Log:",N):(F===""||q==="")&&(J=!1);J&&(I.diagnostics={runnable:B,programLog:N,vertexShader:{log:F,prefix:y},fragmentShader:{log:q,prefix:d}})}s.deleteShader(S),s.deleteShader(M),m=new Zo(s,_),E=o1(s,_)}let m;this.getUniforms=function(){return m===void 0&&b(this),m};let E;this.getAttributes=function(){return E===void 0&&b(this),E};let A=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=s.getProgramParameter(_,Jy)),A},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Ky++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=S,this.fragmentShader=M,this}var _1=0,Hd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Vd(e),t.set(e,n)),n}},Vd=class{constructor(e){this.id=_1++,this.code=e,this.usedTimes=0}};function v1(i){return i===dr||i===Ya||i===$a}function y1(i,e,t,n,s,r){let o=new Ta,a=new Hd,l=new Set,u=[],f=new Map,p=n.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(m){return l.add(m),m===0?"uv":`uv${m}`}function _(m,E,A,I,O,U){let L=I.fog,N=O.geometry,F=m.isMeshStandardMaterial||m.isMeshLambertMaterial||m.isMeshPhongMaterial?I.environment:null,q=m.isMeshStandardMaterial||m.isMeshLambertMaterial&&!m.envMap||m.isMeshPhongMaterial&&!m.envMap,B=e.get(m.envMap||F,q),J=h[m.type],X=n.precision;m.precision!==null&&(X=n.getMaxPrecision(m.precision),X!==m.precision&&Dt("WebGLProgram.getParameters:",m.precision,"not supported, using",X,"instead."));let G=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,ce=G!==void 0?G.length:0,fe=0;N.morphAttributes.position!==void 0&&(fe=1),N.morphAttributes.normal!==void 0&&(fe=2),N.morphAttributes.color!==void 0&&(fe=3);let Se,K,we,Te;if(J){let Xe=Es[J];Se=Xe.vertexShader,K=Xe.fragmentShader}else{Se=m.vertexShader,K=m.fragmentShader;let Xe=a.getVertexShaderStage(m),P=a.getFragmentShaderStage(m);a.update(m,Xe,P),we=Xe.id,Te=P.id}let Fe=i.getRenderTarget(),Q=i.state.buffers.depth.getReversed(),x=O.isInstancedMesh===!0,xe=O.isBatchedMesh===!0,pe=!!m.map,Ae=!!m.matcap,ye=!!B,ze=ye&&B.isPMREMTexture===!0,Rt=!!m.aoMap,gt=!!m.lightMap,Vt=!!m.bumpMap&&m.wireframe===!1,Oe=!!m.normalMap,_e=!!m.displacementMap,Qe=!!m.emissiveMap,Ze=!!m.metalnessMap,pt=!!m.roughnessMap,vt=m.anisotropy>0,W=m.clearcoat>0,zt=m.diffuseRoughness>0,ut=m.dispersion>0,Tt=m.retroreflectivity>0,be=m.iridescence>0,Pt=m.sheen>0,Je=m.transmission>0,Ce=vt&&!!m.anisotropyMap,D=W&&!!m.clearcoatMap,T=W&&!!m.clearcoatNormalMap,$=W&&!!m.clearcoatRoughnessMap,te=zt&&!!m.diffuseRoughnessMap,re=be&&!!m.iridescenceMap,Ie=be&&!!m.iridescenceThicknessMap,Be=Pt&&!!m.sheenColorMap,ie=Pt&&!!m.sheenRoughnessMap,he=!!m.specularMap,Ne=!!m.specularColorMap,qe=!!m.specularIntensityMap,k=Je&&!!m.transmissionMap,ge=Je&&!!m.thicknessMap,ue=!!m.gradientMap,Le=!!m.alphaMap,Pe=m.alphaTest>0,ke=!!m.alphaHash,ft=!!m.extensions,Re=Ms;m.toneMapped&&(Fe===null||Fe.isXRRenderTarget===!0)&&(Re=i.toneMapping);let Nt=ze?B.isCompressedCubeTexture?B.image[0].mipmaps:B.mipmaps:null,ot={shaderID:J,shaderType:m.type,shaderName:m.name,vertexShader:Se,fragmentShader:K,defines:m.defines,customVertexShaderID:we,customFragmentShaderID:Te,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:X,batching:xe,batchingColor:xe&&O._colorsTexture!==null,instancing:x,instancingColor:x&&O.instanceColor!==null,instancingMorph:x&&O.morphTexture!==null,outputColorSpace:Fe===null?i.outputColorSpace:Fe.isXRRenderTarget===!0?Fe.texture.colorSpace:Qt.workingColorSpace,alphaToCoverage:!!m.alphaToCoverage,map:pe,matcap:Ae,envMap:ye,envMapMode:ye&&B.mapping,envMapPMREM:ze,envMapMaxLod:ze?Nt.length-1:null,envMapSize:ze?Nt[0].width:null,aoMap:Rt,lightMap:gt,bumpMap:Vt,normalMap:Oe,displacementMap:_e,emissiveMap:Qe,normalMapObjectSpace:Oe&&m.normalMapType===Jp,normalMapTangentSpace:Oe&&m.normalMapType===xd,packedNormalMap:Oe&&m.normalMapType===xd&&v1(m.normalMap.format),metalnessMap:Ze,roughnessMap:pt,anisotropy:vt,anisotropyMap:Ce,clearcoat:W,clearcoatMap:D,clearcoatNormalMap:T,clearcoatRoughnessMap:$,diffuseRoughness:zt,diffuseRoughnessMap:te,dispersion:ut,retroreflection:Tt,iridescence:be,iridescenceMap:re,iridescenceThicknessMap:Ie,sheen:Pt,sheenColorMap:Be,sheenRoughnessMap:ie,specularMap:he,specularColorMap:Ne,specularIntensityMap:qe,transmission:Je,transmissionMap:k,thicknessMap:ge,gradientMap:ue,opaque:m.transparent===!1&&m.blending===Yo&&m.alphaToCoverage===!1,alphaMap:Le,alphaTest:Pe,alphaHash:ke,combine:m.combine,mapUv:pe&&g(m.map.channel),aoMapUv:Rt&&g(m.aoMap.channel),lightMapUv:gt&&g(m.lightMap.channel),bumpMapUv:Vt&&g(m.bumpMap.channel),normalMapUv:Oe&&g(m.normalMap.channel),displacementMapUv:_e&&g(m.displacementMap.channel),emissiveMapUv:Qe&&g(m.emissiveMap.channel),metalnessMapUv:Ze&&g(m.metalnessMap.channel),roughnessMapUv:pt&&g(m.roughnessMap.channel),anisotropyMapUv:Ce&&g(m.anisotropyMap.channel),clearcoatMapUv:D&&g(m.clearcoatMap.channel),clearcoatNormalMapUv:T&&g(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:$&&g(m.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:te&&g(m.diffuseRoughnessMap.channel),iridescenceMapUv:re&&g(m.iridescenceMap.channel),iridescenceThicknessMapUv:Ie&&g(m.iridescenceThicknessMap.channel),sheenColorMapUv:Be&&g(m.sheenColorMap.channel),sheenRoughnessMapUv:ie&&g(m.sheenRoughnessMap.channel),specularMapUv:he&&g(m.specularMap.channel),specularColorMapUv:Ne&&g(m.specularColorMap.channel),specularIntensityMapUv:qe&&g(m.specularIntensityMap.channel),transmissionMapUv:k&&g(m.transmissionMap.channel),thicknessMapUv:ge&&g(m.thicknessMap.channel),alphaMapUv:Le&&g(m.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(Oe||vt),vertexNormals:!!N.attributes.normal,vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!N.attributes.uv&&(pe||Le),fog:!!L,useFog:m.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:m.wireframe===!1&&(m.flatShading===!0||N.attributes.normal===void 0&&Oe===!1&&(m.isMeshLambertMaterial||m.isMeshPhongMaterial||m.isMeshStandardMaterial||m.isMeshPhysicalMaterial)),sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:Q,skinning:O.isSkinnedMesh===!0,hasPositionAttribute:N.attributes.position!==void 0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:ce,morphTextureStride:fe,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbeGrids:U.filter(Xe=>Xe.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:m.dithering,shadowMapEnabled:i.shadowMap.enabled&&A.length>0,shadowMapType:i.shadowMap.type,toneMapping:Re,decodeVideoTexture:pe&&m.map.isVideoTexture===!0&&Qt.getTransfer(m.map.colorSpace)===gn,decodeVideoTextureEmissive:Qe&&m.emissiveMap.isVideoTexture===!0&&Qt.getTransfer(m.emissiveMap.colorSpace)===gn,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===ys,flipSided:m.side===oi,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:ft&&m.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ft&&m.extensions.multiDraw===!0||xe)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return ot.vertexUv1s=l.has(1),ot.vertexUv2s=l.has(2),ot.vertexUv3s=l.has(3),l.clear(),ot}function y(m){let E=[];if(m.shaderID?E.push(m.shaderID):(E.push(m.customVertexShaderID),E.push(m.customFragmentShaderID)),m.defines!==void 0)for(let A in m.defines)E.push(A),E.push(m.defines[A]);return m.isRawShaderMaterial===!1&&(d(E,m),c(E,m)),E.push(m.customProgramCacheKey),E.join()}function d(m,E){m.push(E.precision),m.push(E.outputColorSpace),m.push(E.envMapMode),m.push(E.envMapPMREM),m.push(E.envMapMaxLod),m.push(E.envMapSize),m.push(E.mapUv),m.push(E.alphaMapUv),m.push(E.lightMapUv),m.push(E.aoMapUv),m.push(E.bumpMapUv),m.push(E.normalMapUv),m.push(E.displacementMapUv),m.push(E.emissiveMapUv),m.push(E.metalnessMapUv),m.push(E.roughnessMapUv),m.push(E.anisotropyMapUv),m.push(E.clearcoatMapUv),m.push(E.clearcoatNormalMapUv),m.push(E.clearcoatRoughnessMapUv),m.push(E.diffuseRoughnessMapUv),m.push(E.iridescenceMapUv),m.push(E.iridescenceThicknessMapUv),m.push(E.sheenColorMapUv),m.push(E.sheenRoughnessMapUv),m.push(E.specularMapUv),m.push(E.specularColorMapUv),m.push(E.specularIntensityMapUv),m.push(E.transmissionMapUv),m.push(E.thicknessMapUv),m.push(E.combine),m.push(E.fogExp2),m.push(E.sizeAttenuation),m.push(E.morphTargetsCount),m.push(E.numSunLights),m.push(E.numDirLights),m.push(E.numPointLights),m.push(E.numSpotLights),m.push(E.numSpotLightMaps),m.push(E.numHemiLights),m.push(E.numRectAreaLights),m.push(E.numSunLightShadows),m.push(E.numDirLightShadows),m.push(E.numPointLightShadows),m.push(E.numSpotLightShadows),m.push(E.numSpotLightShadowsWithMaps),m.push(E.numLightProbeGrids),m.push(E.shadowMapType),m.push(E.toneMapping),m.push(E.numClippingPlanes),m.push(E.numClipIntersection),m.push(E.depthPacking)}function c(m,E){o.disableAll(),E.instancing&&o.enable(0),E.instancingColor&&o.enable(1),E.instancingMorph&&o.enable(2),E.matcap&&o.enable(3),E.envMap&&o.enable(4),E.normalMapObjectSpace&&o.enable(5),E.normalMapTangentSpace&&o.enable(6),E.clearcoat&&o.enable(7),E.iridescence&&o.enable(8),E.alphaTest&&o.enable(9),E.vertexColors&&o.enable(10),E.vertexAlphas&&o.enable(11),E.vertexUv1s&&o.enable(12),E.vertexUv2s&&o.enable(13),E.vertexUv3s&&o.enable(14),E.vertexTangents&&o.enable(15),E.anisotropy&&o.enable(16),E.alphaHash&&o.enable(17),E.batching&&o.enable(18),E.dispersion&&o.enable(19),E.retroreflection&&o.enable(24),E.diffuseRoughness&&o.enable(25),E.batchingColor&&o.enable(20),E.gradientMap&&o.enable(21),E.packedNormalMap&&o.enable(22),E.vertexNormals&&o.enable(23),m.push(o.mask),o.disableAll(),E.fog&&o.enable(0),E.useFog&&o.enable(1),E.flatShading&&o.enable(2),E.logarithmicDepthBuffer&&o.enable(3),E.reversedDepthBuffer&&o.enable(4),E.skinning&&o.enable(5),E.morphTargets&&o.enable(6),E.morphNormals&&o.enable(7),E.morphColors&&o.enable(8),E.premultipliedAlpha&&o.enable(9),E.shadowMapEnabled&&o.enable(10),E.doubleSided&&o.enable(11),E.flipSided&&o.enable(12),E.useDepthPacking&&o.enable(13),E.dithering&&o.enable(14),E.transmission&&o.enable(15),E.sheen&&o.enable(16),E.opaque&&o.enable(17),E.pointsUvs&&o.enable(18),E.decodeVideoTexture&&o.enable(19),E.decodeVideoTextureEmissive&&o.enable(20),E.alphaToCoverage&&o.enable(21),E.numLightProbeGrids>0&&o.enable(22),E.hasPositionAttribute&&o.enable(23),m.push(o.mask)}function v(m){let E=h[m.type],A;if(E){let I=Es[E];A=c0.clone(I.uniforms)}else A=m.uniforms;return A}function w(m,E){let A=f.get(E);return A!==void 0?++A.usedTimes:(A=new x1(i,E,m,s),u.push(A),f.set(E,A)),A}function S(m){if(--m.usedTimes===0){let E=u.indexOf(m);u[E]=u[u.length-1],u.pop(),f.delete(m.cacheKey),m.destroy()}}function M(m){a.remove(m)}function b(){a.dispose()}return{getParameters:_,getProgramCacheKey:y,getUniforms:v,acquireProgram:w,releaseProgram:S,releaseShaderCache:M,programs:u,dispose:b}}function M1(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function S1(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function C0(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function P0(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(h){let g=0;return h.isInstancedMesh&&(g+=2),h.isSkinnedMesh&&(g+=1),g}function a(h,g,_,y,d,c){let v=i[e];return v===void 0?(v={id:h.id,object:h,geometry:g,material:_,materialVariant:o(h),groupOrder:y,renderOrder:h.renderOrder,z:d,group:c},i[e]=v):(v.id=h.id,v.object=h,v.geometry=g,v.material=_,v.materialVariant=o(h),v.groupOrder=y,v.renderOrder=h.renderOrder,v.z=d,v.group=c),e++,v}function l(h,g,_,y,d,c,v){v.reversedDepth===!0&&(d=-d);let w=a(h,g,_,y,d,c);_.transmission>0?n.push(w):_.transparent===!0?s.push(w):t.push(w)}function u(h,g,_,y,d,c){let v=a(h,g,_,y,d,c);_.transmission>0?n.unshift(v):_.transparent===!0?s.unshift(v):t.unshift(v)}function f(h,g){t.length>1&&t.sort(h||S1),n.length>1&&n.sort(g||C0),s.length>1&&s.sort(g||C0)}function p(){for(let h=e,g=i.length;h<g;h++){let _=i[h];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:u,finish:p,sort:f}}function b1(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new P0,i.set(n,[o])):s>=r.length?(o=new P0,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function w1(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new ne,color:new an};break;case"SpotLight":t={position:new ne,direction:new ne,color:new an,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new ne,color:new an,distance:0,decay:0};break;case"HemisphereLight":t={direction:new ne,skyColor:new an,groundColor:new an};break;case"RectAreaLight":t={color:new an,position:new ne,halfWidth:new ne,halfHeight:new ne};break}return i[e.id]=t,t}}}function E1(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new en};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new en};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new en,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var T1=0;function A1(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function R1(i){let e=new w1,t=E1(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new ne,r=new rn,o=new rn;function a(u){let f=0,p=0,h=0,g=0,_=0,y=0,d=0,c=0,v=0,w=0,S=0,M=0,b=0,m=0,E=0,A=0;u.sort(A1);for(let O=0,U=u.length;O<U;O++){let L=u[O],N=L.color,F=L.intensity,q=L.distance,B=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===dr?B=L.shadow.map.texture:B=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)f+=N.r*F,p+=N.g*F,h+=N.b*F;else if(L.isSunLight){let J=e.get(L);if(J.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let X=L.shadow,G=t.get(L);G.shadowIntensity=X.intensity,G.shadowBias=X.bias,G.shadowNormalBias=X.normalBias,G.shadowRadius=X.radius,G.shadowMapSize.copy(X.mapSize).multiply(X.getFrameExtents()),n.sunShadow[_]=G,n.sunShadowMap[_]=B;let ce=X.getViewportCount();for(let fe=0;fe<ce;fe++)n.sunShadowMatrix[y+fe]=X.getMatrix(fe),n.sunShadowCascade[y+fe]=X._cascadeData[fe];y+=ce,_++}n.sun[g]=J,g++}else if(L.isDirectionalLight){let J=e.get(L);if(J.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let X=L.shadow,G=t.get(L);G.shadowIntensity=X.intensity,G.shadowBias=X.bias,G.shadowNormalBias=X.normalBias,G.shadowRadius=X.radius,G.shadowMapSize=X.mapSize,n.directionalShadow[d]=G,n.directionalShadowMap[d]=B,n.directionalShadowMatrix[d]=L.shadow.matrix,M++}n.directional[d]=J,d++}else if(L.isSpotLight){let J=e.get(L);J.position.setFromMatrixPosition(L.matrixWorld),J.color.copy(N).multiplyScalar(F),J.distance=q,J.coneCos=Math.cos(L.angle),J.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),J.decay=L.decay,n.spot[v]=J;let X=L.shadow;if(L.map&&(n.spotLightMap[E]=L.map,E++,X.updateMatrices(L),L.castShadow&&A++),n.spotLightMatrix[v]=X.matrix,L.castShadow){let G=t.get(L);G.shadowIntensity=X.intensity,G.shadowBias=X.bias,G.shadowNormalBias=X.normalBias,G.shadowRadius=X.radius,G.shadowMapSize=X.mapSize,n.spotShadow[v]=G,n.spotShadowMap[v]=B,m++}v++}else if(L.isRectAreaLight){let J=e.get(L);J.color.copy(N).multiplyScalar(F),J.halfWidth.set(L.width*.5,0,0),J.halfHeight.set(0,L.height*.5,0),n.rectArea[w]=J,w++}else if(L.isPointLight){let J=e.get(L);if(J.color.copy(L.color).multiplyScalar(L.intensity),J.distance=L.distance,J.decay=L.decay,L.castShadow){let X=L.shadow,G=t.get(L);G.shadowIntensity=X.intensity,G.shadowBias=X.bias,G.shadowNormalBias=X.normalBias,G.shadowRadius=X.radius,G.shadowMapSize=X.mapSize,G.shadowCameraNear=X.camera.near,G.shadowCameraFar=X.camera.far,n.pointShadow[c]=G,n.pointShadowMap[c]=B,n.pointShadowMatrix[c]=L.shadow.matrix,b++}n.point[c]=J,c++}else if(L.isHemisphereLight){let J=e.get(L);J.skyColor.copy(L.color).multiplyScalar(F),J.groundColor.copy(L.groundColor).multiplyScalar(F),n.hemi[S]=J,S++}}w>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=je.LTC_FLOAT_1,n.rectAreaLTC2=je.LTC_FLOAT_2):(n.rectAreaLTC1=je.LTC_HALF_1,n.rectAreaLTC2=je.LTC_HALF_2)),n.ambient[0]=f,n.ambient[1]=p,n.ambient[2]=h;let I=n.hash;(I.sunLength!==g||I.directionalLength!==d||I.pointLength!==c||I.spotLength!==v||I.rectAreaLength!==w||I.hemiLength!==S||I.numSunShadows!==_||I.numDirectionalShadows!==M||I.numPointShadows!==b||I.numSpotShadows!==m||I.numSpotMaps!==E)&&(n.sun.length=g,n.directional.length=d,n.spot.length=v,n.rectArea.length=w,n.point.length=c,n.hemi.length=S,n.sunShadow.length=_,n.sunShadowMap.length=_,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.directionalShadowMatrix.length=M,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=m,n.spotShadowMap.length=m,n.spotLightMatrix.length=m+E-A,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=A,I.sunLength=g,I.directionalLength=d,I.pointLength=c,I.spotLength=v,I.rectAreaLength=w,I.hemiLength=S,I.numSunShadows=_,I.numDirectionalShadows=M,I.numPointShadows=b,I.numSpotShadows=m,I.numSpotMaps=E,n.version=T1++)}function l(u,f){let p=0,h=0,g=0,_=0,y=0,d=0,c=f.matrixWorldInverse;for(let v=0,w=u.length;v<w;v++){let S=u[v];if(S.isSunLight){let M=n.sun[p];M.direction.setFromMatrixPosition(S.matrixWorld),M.direction.transformDirection(c),p++}else if(S.isDirectionalLight){let M=n.directional[h];M.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(c),h++}else if(S.isSpotLight){let M=n.spot[_];M.position.setFromMatrixPosition(S.matrixWorld),M.position.applyMatrix4(c),M.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(c),_++}else if(S.isRectAreaLight){let M=n.rectArea[y];M.position.setFromMatrixPosition(S.matrixWorld),M.position.applyMatrix4(c),o.identity(),r.copy(S.matrixWorld),r.premultiply(c),o.extractRotation(r),M.halfWidth.set(S.width*.5,0,0),M.halfHeight.set(0,S.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),y++}else if(S.isPointLight){let M=n.point[g];M.position.setFromMatrixPosition(S.matrixWorld),M.position.applyMatrix4(c),g++}else if(S.isHemisphereLight){let M=n.hemi[d];M.direction.setFromMatrixPosition(S.matrixWorld),M.direction.transformDirection(c),d++}}}return{setup:a,setupView:l,state:n}}function I0(i){let e=new R1(i),t=[],n=[],s=[];function r(p){f.camera=p,t.length=0,n.length=0,s.length=0}function o(p){p.isLightProbeGrid?s.push(p):t.push(p)}function a(p){n.push(p)}function l(){e.setup(t),s.sort((p,h)=>p.priority-h.priority||p.id-h.id)}function u(p){e.setupView(t,p)}let f={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:f,setupLights:l,setupLightsView:u,pushLight:o,pushShadow:a}}function C1(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new I0(i),e.set(s,[a])):r>=o.length?(a=new I0(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var P1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,I1=`uniform sampler2D shadow_pass;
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
}`,L1=[new ne(1,0,0),new ne(-1,0,0),new ne(0,1,0),new ne(0,-1,0),new ne(0,0,1),new ne(0,0,-1)],D1=[new ne(0,-1,0),new ne(0,-1,0),new ne(0,0,1),new ne(0,0,-1),new ne(0,-1,0),new ne(0,-1,0)],L0=new rn,Ja=new ne,Ud=new ne;function N1(i,e,t){let n=new Vr,s=new en,r=new en,o=new bn,a=new bc,l=new wc,u={},f=t.maxTextureSize,p={[ur]:oi,[oi]:ur,[ys]:ys},h=new zn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new en},radius:{value:4}},vertexShader:P1,fragmentShader:I1}),g=h.clone();g.defines.HORIZONTAL_PASS=1;let _=new $n;_.setAttribute("position",new wn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new rt(_,h),d=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=za;let c=this.type;this.render=function(b,m,E){if(d.enabled===!1||d.autoUpdate===!1&&d.needsUpdate===!1||b.length===0)return;this.type===Ip&&(Dt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=za);let A=i.getRenderTarget(),I=i.getActiveCubeFace(),O=i.getActiveMipmapLevel(),U=i.state;U.setBlending(Gr),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let L=c!==this.type;L&&m.traverse(function(N){N.material&&(Array.isArray(N.material)?N.material.forEach(F=>F.needsUpdate=!0):N.material.needsUpdate=!0)});for(let N=0,F=b.length;N<F;N++){let q=b[N],B=q.shadow;if(B===void 0){Dt("WebGLShadowMap:",q,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);let J=B.getFrameExtents();s.multiply(J),r.copy(B.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(r.x=Math.floor(f/J.x),s.x=r.x*J.x,B.mapSize.x=r.x),s.y>f&&(r.y=Math.floor(f/J.y),s.y=r.y*J.y,B.mapSize.y=r.y));let X=i.state.buffers.depth.getReversed();if(B.camera._reversedDepth=X,B.map===null||L===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===qo){if(q.isPointLight){Dt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new _i(s.x,s.y,{format:dr,type:ss,minFilter:On,magFilter:On,generateMipmaps:!1}),B.map.texture.name=q.name+".shadowMap",B.map.depthTexture=new Vs(s.x,s.y,Fi),B.map.depthTexture.name=q.name+".shadowMapDepth",B.map.depthTexture.format=gs,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=En,B.map.depthTexture.magFilter=En}else q.isPointLight?(B.map=new Qa(s.x),B.map.depthTexture=new Ia(s.x,is)):(B.map=new _i(s.x,s.y),B.map.depthTexture=new Vs(s.x,s.y,is)),B.map.depthTexture.name=q.name+".shadowMap",B.map.depthTexture.format=gs,this.type===za?(B.map.depthTexture.compareFunction=X?vd:_d,B.map.depthTexture.minFilter=On,B.map.depthTexture.magFilter=On):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=En,B.map.depthTexture.magFilter=En);B.camera.updateProjectionMatrix()}B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==s.x||B.map.height!==s.y)&&B.map.setSize(s.x,s.y);let G=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();q.isPointLight!==!0&&B.updateMatrices(q,E);let ce=(B.camera.layers.mask&4294967294)!==0?B.camera.layers:E.layers;for(let fe=0;fe<G;fe++){let Se=B.getCamera(fe);if(q.isPointLight){let K=B.camera,we=B.matrix,Te=q.distance||K.far;Te!==K.far&&(K.far=Te,K.updateProjectionMatrix()),Ja.setFromMatrixPosition(q.matrixWorld),K.position.copy(Ja),Ud.copy(K.position),Ud.add(L1[fe]),K.up.copy(D1[fe]),K.lookAt(Ud),K.updateMatrixWorld(),we.makeTranslation(-Ja.x,-Ja.y,-Ja.z),L0.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),B._frustum.setFromProjectionMatrix(L0,K.coordinateSystem,K.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)i.setRenderTarget(B.map,fe),i.clear();else{fe===0&&(i.setRenderTarget(B.map),i.clear());let K=B.getViewport(fe);o.set(r.x*K.x,r.y*K.y,r.x*K.z,r.y*K.w),U.viewport(o)}n=B.getFrustum(fe),S(m,E,Se,q,ce,this.type)}B.isPointLightShadow!==!0&&this.type===qo&&v(B,E),B.needsUpdate=!1}c=this.type,d.needsUpdate=!1,i.setRenderTarget(A,I,O)};function v(b,m){let E=e.update(y);h.defines.VSM_SAMPLES!==b.blurSamples&&(h.defines.VSM_SAMPLES=b.blurSamples,g.defines.VSM_SAMPLES=b.blurSamples,h.needsUpdate=!0,g.needsUpdate=!0),b.mapPass===null?b.mapPass=new _i(s.x,s.y,{format:dr,type:ss}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),h.uniforms.shadow_pass.value=b.map.depthTexture,h.uniforms.resolution.value.set(b.map.width,b.map.height),h.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(m,null,E,h,y,null),g.uniforms.shadow_pass.value=b.mapPass.texture,g.uniforms.resolution.value.set(b.map.width,b.map.height),g.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(m,null,E,g,y,null)}function w(b,m,E,A){let I=null,O=E.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(O!==void 0)I=O;else if(I=E.isPointLight===!0?l:a,i.localClippingEnabled&&m.clipShadows===!0&&Array.isArray(m.clippingPlanes)&&m.clippingPlanes.length!==0||m.displacementMap&&m.displacementScale!==0||m.alphaMap&&m.alphaTest>0||m.map&&m.alphaTest>0||m.alphaToCoverage===!0){let U=I.uuid,L=m.uuid,N=u[U];N===void 0&&(N={},u[U]=N);let F=N[L];F===void 0&&(F=I.clone(),N[L]=F,m.addEventListener("dispose",M)),I=F}if(I.visible=m.visible,I.wireframe=m.wireframe,A===qo?I.side=m.shadowSide!==null?m.shadowSide:m.side:I.side=m.shadowSide!==null?m.shadowSide:p[m.side],I.alphaMap=m.alphaMap,I.alphaTest=m.alphaToCoverage===!0?.5:m.alphaTest,I.map=m.map,I.clipShadows=m.clipShadows,I.clippingPlanes=m.clippingPlanes,I.clipIntersection=m.clipIntersection,I.displacementMap=m.displacementMap,I.displacementScale=m.displacementScale,I.displacementBias=m.displacementBias,I.wireframeLinewidth=m.wireframeLinewidth,I.linewidth=m.linewidth,E.isPointLight===!0&&I.isMeshDistanceMaterial===!0){let U=i.properties.get(I);U.light=E}return I}function S(b,m,E,A,I,O){if(b.visible===!1)return;if(b.layers.test(I)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&O===qo)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,b.matrixWorld);let N=e.update(b),F=b.material;if(Array.isArray(F)){let q=N.groups;for(let B=0,J=q.length;B<J;B++){let X=q[B],G=F[X.materialIndex];if(G&&G.visible){let ce=w(b,G,A,O);b.onBeforeShadow(i,b,m,E,N,ce,X),i.renderBufferDirect(E,null,N,ce,b,X),b.onAfterShadow(i,b,m,E,N,ce,X)}}}else if(F.visible){let q=w(b,F,A,O);b.onBeforeShadow(i,b,m,E,N,q,null),i.renderBufferDirect(E,null,N,q,b,null),b.onAfterShadow(i,b,m,E,N,q,null)}}let L=b.children;for(let N=0,F=L.length;N<F;N++)S(L[N],m,E,A,I,O)}function M(b){b.target.removeEventListener("dispose",M);for(let E in u){let A=u[E],I=b.target.uuid;I in A&&(A[I].dispose(),delete A[I])}}}function U1(i,e){function t(){let k=!1,ge=new bn,ue=null,Le=new bn(0,0,0,0);return{setMask:function(Pe){ue!==Pe&&!k&&(i.colorMask(Pe,Pe,Pe,Pe),ue=Pe)},setLocked:function(Pe){k=Pe},setClear:function(Pe,ke,ft,Re,Nt){Nt===!0&&(Pe*=Re,ke*=Re,ft*=Re),ge.set(Pe,ke,ft,Re),Le.equals(ge)===!1&&(i.clearColor(Pe,ke,ft,Re),Le.copy(ge))},reset:function(){k=!1,ue=null,Le.set(-1,0,0,0)}}}function n(){let k=!1,ge=!1,ue=null,Le=null,Pe=null;return{setReversed:function(ke){if(ge!==ke){let ft=e.get("EXT_clip_control");ke?ft.clipControlEXT(ft.LOWER_LEFT_EXT,ft.ZERO_TO_ONE_EXT):ft.clipControlEXT(ft.LOWER_LEFT_EXT,ft.NEGATIVE_ONE_TO_ONE_EXT),ge=ke;let Re=Pe;Pe=null,this.setClear(Re)}},getReversed:function(){return ge},setTest:function(ke){ke?Q(i.DEPTH_TEST):x(i.DEPTH_TEST)},setMask:function(ke){ue!==ke&&!k&&(i.depthMask(ke),ue=ke)},setFunc:function(ke){if(ge&&(ke=a0[ke]),Le!==ke){switch(ke){case oc:i.depthFunc(i.NEVER);break;case ac:i.depthFunc(i.ALWAYS);break;case lc:i.depthFunc(i.LESS);break;case Bo:i.depthFunc(i.LEQUAL);break;case cc:i.depthFunc(i.EQUAL);break;case uc:i.depthFunc(i.GEQUAL);break;case hc:i.depthFunc(i.GREATER);break;case dc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Le=ke}},setLocked:function(ke){k=ke},setClear:function(ke){Pe!==ke&&(Pe=ke,ge&&(ke=1-ke),i.clearDepth(ke))},reset:function(){k=!1,ue=null,Le=null,Pe=null,ge=!1}}}function s(){let k=!1,ge=null,ue=null,Le=null,Pe=null,ke=null,ft=null,Re=null,Nt=null;return{setTest:function(ot){k||(ot?Q(i.STENCIL_TEST):x(i.STENCIL_TEST))},setMask:function(ot){ge!==ot&&!k&&(i.stencilMask(ot),ge=ot)},setFunc:function(ot,Xe,P){(ue!==ot||Le!==Xe||Pe!==P)&&(i.stencilFunc(ot,Xe,P),ue=ot,Le=Xe,Pe=P)},setOp:function(ot,Xe,P){(ke!==ot||ft!==Xe||Re!==P)&&(i.stencilOp(ot,Xe,P),ke=ot,ft=Xe,Re=P)},setLocked:function(ot){k=ot},setClear:function(ot){Nt!==ot&&(i.clearStencil(ot),Nt=ot)},reset:function(){k=!1,ge=null,ue=null,Le=null,Pe=null,ke=null,ft=null,Re=null,Nt=null}}}let r=new t,o=new n,a=new s,l={},u=new WeakMap,f={},p={},h={},g=new WeakMap,_=[],y=null,d=!1,c=null,v=null,w=null,S=null,M=null,b=null,m=null,E=new an(0,0,0),A=0,I=!1,O=null,U=null,L=null,N=null,F=null,q=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,J=0,X=i.getParameter(i.VERSION);X.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(X)[1]),B=J>=1):X.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),B=J>=2);let G=null,ce={},fe=i.getParameter(i.SCISSOR_BOX),Se=i.getParameter(i.VIEWPORT),K=new bn().fromArray(fe),we=new bn().fromArray(Se);function Te(k,ge,ue,Le){let Pe=new Uint8Array(4),ke=i.createTexture();i.bindTexture(k,ke),i.texParameteri(k,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(k,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ft=0;ft<ue;ft++)k===i.TEXTURE_3D||k===i.TEXTURE_2D_ARRAY?i.texImage3D(ge,0,i.RGBA,1,1,Le,0,i.RGBA,i.UNSIGNED_BYTE,Pe):i.texImage2D(ge+ft,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Pe);return ke}let Fe={};Fe[i.TEXTURE_2D]=Te(i.TEXTURE_2D,i.TEXTURE_2D,1),Fe[i.TEXTURE_CUBE_MAP]=Te(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Fe[i.TEXTURE_2D_ARRAY]=Te(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Fe[i.TEXTURE_3D]=Te(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Q(i.DEPTH_TEST),o.setFunc(Bo),Oe(!1),_e(Zh),Q(i.CULL_FACE),gt(Gr);function Q(k){f[k]!==!0&&(i.enable(k),f[k]=!0)}function x(k){f[k]!==!1&&(i.disable(k),f[k]=!1)}function xe(k,ge){return k===i.FRAMEBUFFER?h[i.DRAW_FRAMEBUFFER]===ge&&h[i.READ_FRAMEBUFFER]===ge?!1:(i.bindFramebuffer(i.FRAMEBUFFER,ge),h[i.DRAW_FRAMEBUFFER]=ge,h[i.READ_FRAMEBUFFER]=ge,!0):h[k]===ge?!1:(i.bindFramebuffer(k,ge),h[k]=ge,!0)}function pe(k){return k===i.FRAMEBUFFER&&(k=i.DRAW_FRAMEBUFFER),h[k]||null}function Ae(k,ge){let ue=_,Le=!1;if(k){ue=g.get(ge),ue===void 0&&(ue=[],g.set(ge,ue));let Pe=k.textures;if(ue.length!==Pe.length||ue[0]!==i.COLOR_ATTACHMENT0){for(let ke=0,ft=Pe.length;ke<ft;ke++)ue[ke]=i.COLOR_ATTACHMENT0+ke;ue.length=Pe.length,Le=!0}}else ue[0]!==i.BACK&&(ue[0]=i.BACK,Le=!0);Le&&i.drawBuffers(ue)}function ye(k){return y!==k?(i.useProgram(k),y=k,!0):!1}let ze={[Wr]:i.FUNC_ADD,[Lp]:i.FUNC_SUBTRACT,[Dp]:i.FUNC_REVERSE_SUBTRACT};ze[Np]=i.MIN,ze[Up]=i.MAX;let Rt={[ka]:i.ZERO,[zc]:i.ONE,[kc]:i.SRC_COLOR,[jh]:i.SRC_ALPHA,[Hp]:i.SRC_ALPHA_SATURATE,[zp]:i.DST_COLOR,[Op]:i.DST_ALPHA,[Fp]:i.ONE_MINUS_SRC_COLOR,[ed]:i.ONE_MINUS_SRC_ALPHA,[kp]:i.ONE_MINUS_DST_COLOR,[Bp]:i.ONE_MINUS_DST_ALPHA,[Vp]:i.CONSTANT_COLOR,[Gp]:i.ONE_MINUS_CONSTANT_COLOR,[Wp]:i.CONSTANT_ALPHA,[Xp]:i.ONE_MINUS_CONSTANT_ALPHA};function gt(k,ge,ue,Le,Pe,ke,ft,Re,Nt,ot){if(k===Gr){d===!0&&(x(i.BLEND),d=!1);return}if(d===!1&&(Q(i.BLEND),d=!0),k!==Bc){if(k!==c||ot!==I){if((v!==Wr||M!==Wr)&&(i.blendEquation(i.FUNC_ADD),v=Wr,M=Wr),ot)switch(k){case Yo:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Jh:i.blendFunc(i.ONE,i.ONE);break;case Kh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Qh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:It("WebGLState: Invalid blending: ",k);break}else switch(k){case Yo:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Jh:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Kh:It("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Qh:It("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:It("WebGLState: Invalid blending: ",k);break}w=null,S=null,b=null,m=null,E.set(0,0,0),A=0,c=k,I=ot}return}Pe=Pe||ge,ke=ke||ue,ft=ft||Le,(ge!==v||Pe!==M)&&(i.blendEquationSeparate(ze[ge],ze[Pe]),v=ge,M=Pe),(ue!==w||Le!==S||ke!==b||ft!==m)&&(i.blendFuncSeparate(Rt[ue],Rt[Le],Rt[ke],Rt[ft]),w=ue,S=Le,b=ke,m=ft),(Re.equals(E)===!1||Nt!==A)&&(i.blendColor(Re.r,Re.g,Re.b,Nt),E.copy(Re),A=Nt),c=k,I=!1}function Vt(k,ge){k.side===ys?x(i.CULL_FACE):Q(i.CULL_FACE);let ue=k.side===oi;ge&&(ue=!ue),Oe(ue),k.blending===Yo&&k.transparent===!1?gt(Gr):gt(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),o.setFunc(k.depthFunc),o.setTest(k.depthTest),o.setMask(k.depthWrite),r.setMask(k.colorWrite);let Le=k.stencilWrite;a.setTest(Le),Le&&(a.setMask(k.stencilWriteMask),a.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),a.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),Ze(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?Q(i.SAMPLE_ALPHA_TO_COVERAGE):x(i.SAMPLE_ALPHA_TO_COVERAGE)}function Oe(k){O!==k&&(k?i.frontFace(i.CW):i.frontFace(i.CCW),O=k)}function _e(k){k!==Cp?(Q(i.CULL_FACE),k!==U&&(k===Zh?i.cullFace(i.BACK):k===Pp?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):x(i.CULL_FACE),U=k}function Qe(k){k!==L&&(B&&i.lineWidth(k),L=k)}function Ze(k,ge,ue){k?(Q(i.POLYGON_OFFSET_FILL),(N!==ge||F!==ue)&&(N=ge,F=ue,o.getReversed()&&(ge=-ge,ue=-ue),i.polygonOffset(ge,ue))):x(i.POLYGON_OFFSET_FILL)}function pt(k){k?Q(i.SCISSOR_TEST):x(i.SCISSOR_TEST)}function vt(k){k===void 0&&(k=i.TEXTURE0+q-1),G!==k&&(i.activeTexture(k),G=k)}function W(k,ge,ue){ue===void 0&&(G===null?ue=i.TEXTURE0+q-1:ue=G);let Le=ce[ue];Le===void 0&&(Le={type:void 0,texture:void 0},ce[ue]=Le),(Le.type!==k||Le.texture!==ge)&&(G!==ue&&(i.activeTexture(ue),G=ue),i.bindTexture(k,ge||Fe[k]),Le.type=k,Le.texture=ge)}function zt(){let k=ce[G];k!==void 0&&k.type!==void 0&&(i.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function ut(){try{i.compressedTexImage2D(...arguments)}catch(k){It("WebGLState:",k)}}function Tt(){try{i.compressedTexImage3D(...arguments)}catch(k){It("WebGLState:",k)}}function be(){try{i.texSubImage2D(...arguments)}catch(k){It("WebGLState:",k)}}function Pt(){try{i.texSubImage3D(...arguments)}catch(k){It("WebGLState:",k)}}function Je(){try{i.compressedTexSubImage2D(...arguments)}catch(k){It("WebGLState:",k)}}function Ce(){try{i.compressedTexSubImage3D(...arguments)}catch(k){It("WebGLState:",k)}}function D(){try{i.texStorage2D(...arguments)}catch(k){It("WebGLState:",k)}}function T(){try{i.texStorage3D(...arguments)}catch(k){It("WebGLState:",k)}}function $(){try{i.texImage2D(...arguments)}catch(k){It("WebGLState:",k)}}function te(){try{i.texImage3D(...arguments)}catch(k){It("WebGLState:",k)}}function re(k){return p[k]!==void 0?p[k]:i.getParameter(k)}function Ie(k,ge){p[k]!==ge&&(i.pixelStorei(k,ge),p[k]=ge)}function Be(k){K.equals(k)===!1&&(i.scissor(k.x,k.y,k.z,k.w),K.copy(k))}function ie(k){we.equals(k)===!1&&(i.viewport(k.x,k.y,k.z,k.w),we.copy(k))}function he(k,ge){let ue=u.get(ge);ue===void 0&&(ue=new WeakMap,u.set(ge,ue));let Le=ue.get(k);Le===void 0&&(Le=i.getUniformBlockIndex(ge,k.name),i.uniformBlockBinding(ge,Le,Le),ue.set(k,Le))}function Ne(k,ge,ue){let Pe=u.get(ge).get(k);l[Pe]!==ue&&(i.bindBufferBase(i.UNIFORM_BUFFER,Pe,ue),l[Pe]=ue)}function qe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),f={},p={},G=null,ce={},h={},l={},g=new WeakMap,_=[],y=null,d=!1,c=null,v=null,w=null,S=null,M=null,b=null,m=null,E=new an(0,0,0),A=0,I=!1,O=null,U=null,L=null,N=null,F=null,K.set(0,0,i.canvas.width,i.canvas.height),we.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Q,disable:x,bindFramebuffer:xe,getBoundFramebuffer:pe,drawBuffers:Ae,useProgram:ye,setBlending:gt,setMaterial:Vt,setFlipSided:Oe,setCullFace:_e,setLineWidth:Qe,setPolygonOffset:Ze,setScissorTest:pt,activeTexture:vt,bindTexture:W,unbindTexture:zt,compressedTexImage2D:ut,compressedTexImage3D:Tt,texImage2D:$,texImage3D:te,pixelStorei:Ie,getParameter:re,updateUBOMapping:he,uniformBlockBinding:Ne,texStorage2D:D,texStorage3D:T,texSubImage2D:be,texSubImage3D:Pt,compressedTexSubImage2D:Je,compressedTexSubImage3D:Ce,scissor:Be,viewport:ie,reset:qe}}function F1(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new en,f=new WeakMap,p=new Set,h,g=new WeakMap,_=new Set,y=new FinalizationRegistry(D=>_.delete(D)),d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function c(D,T){return d?new OffscreenCanvas(D,T):zo("canvas")}function v(D,T,$){let te=1,re=Ce(D);if((re.width>$||re.height>$)&&(te=$/Math.max(re.width,re.height)),te<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){let Ie=Math.floor(te*re.width),Be=Math.floor(te*re.height);h===void 0&&(h=c(Ie,Be));let ie=T?c(Ie,Be):h;return ie.width=Ie,ie.height=Be,ie.getContext("2d").drawImage(D,0,0,Ie,Be),Dt("WebGLRenderer: Texture has been resized from ("+re.width+"x"+re.height+") to ("+Ie+"x"+Be+")."),ie}else return"data"in D&&Dt("WebGLRenderer: Image in DataTexture is too big ("+re.width+"x"+re.height+")."),D;return D}function w(D){return D.type===Fi&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:D.generateMipmaps}function S(D){i.generateMipmap(D)}function M(D){return D.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?i.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(D,T,$,te,re,Ie=!1){if(D!==null){if(i[D]!==void 0)return i[D];Dt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let Be;te&&(Be=e.get("EXT_texture_norm16"),Be||Dt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ie=T;if(T===i.RED&&($===i.FLOAT&&(ie=i.R32F),$===i.HALF_FLOAT&&(ie=i.R16F),$===i.UNSIGNED_BYTE&&(ie=i.R8),$===i.UNSIGNED_SHORT&&Be&&(ie=Be.R16_EXT),$===i.SHORT&&Be&&(ie=Be.R16_SNORM_EXT)),T===i.RED_INTEGER&&($===i.UNSIGNED_BYTE&&(ie=i.R8UI),$===i.UNSIGNED_SHORT&&(ie=i.R16UI),$===i.UNSIGNED_INT&&(ie=i.R32UI),$===i.BYTE&&(ie=i.R8I),$===i.SHORT&&(ie=i.R16I),$===i.INT&&(ie=i.R32I)),T===i.RG&&($===i.FLOAT&&(ie=i.RG32F),$===i.HALF_FLOAT&&(ie=i.RG16F),$===i.UNSIGNED_BYTE&&(ie=i.RG8),$===i.UNSIGNED_SHORT&&Be&&(ie=Be.RG16_EXT),$===i.SHORT&&Be&&(ie=Be.RG16_SNORM_EXT)),T===i.RG_INTEGER&&($===i.UNSIGNED_BYTE&&(ie=i.RG8UI),$===i.UNSIGNED_SHORT&&(ie=i.RG16UI),$===i.UNSIGNED_INT&&(ie=i.RG32UI),$===i.BYTE&&(ie=i.RG8I),$===i.SHORT&&(ie=i.RG16I),$===i.INT&&(ie=i.RG32I)),T===i.RGB_INTEGER&&($===i.UNSIGNED_BYTE&&(ie=i.RGB8UI),$===i.UNSIGNED_SHORT&&(ie=i.RGB16UI),$===i.UNSIGNED_INT&&(ie=i.RGB32UI),$===i.BYTE&&(ie=i.RGB8I),$===i.SHORT&&(ie=i.RGB16I),$===i.INT&&(ie=i.RGB32I)),T===i.RGBA_INTEGER&&($===i.UNSIGNED_BYTE&&(ie=i.RGBA8UI),$===i.UNSIGNED_SHORT&&(ie=i.RGBA16UI),$===i.UNSIGNED_INT&&(ie=i.RGBA32UI),$===i.BYTE&&(ie=i.RGBA8I),$===i.SHORT&&(ie=i.RGBA16I),$===i.INT&&(ie=i.RGBA32I)),T===i.RGB&&($===i.UNSIGNED_SHORT&&Be&&(ie=Be.RGB16_EXT),$===i.SHORT&&Be&&(ie=Be.RGB16_SNORM_EXT),$===i.UNSIGNED_INT_5_9_9_9_REV&&(ie=i.RGB9_E5),$===i.UNSIGNED_INT_10F_11F_11F_REV&&(ie=i.R11F_G11F_B10F)),T===i.RGBA){let he=Ie?ba:Qt.getTransfer(re);$===i.FLOAT&&(ie=i.RGBA32F),$===i.HALF_FLOAT&&(ie=i.RGBA16F),$===i.UNSIGNED_BYTE&&(ie=he===gn?i.SRGB8_ALPHA8:i.RGBA8),$===i.UNSIGNED_SHORT&&Be&&(ie=Be.RGBA16_EXT),$===i.SHORT&&Be&&(ie=Be.RGBA16_SNORM_EXT),$===i.UNSIGNED_SHORT_4_4_4_4&&(ie=i.RGBA4),$===i.UNSIGNED_SHORT_5_5_5_1&&(ie=i.RGB5_A1)}return(ie===i.R16F||ie===i.R32F||ie===i.RG16F||ie===i.RG32F||ie===i.RGBA16F||ie===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ie}function m(D,T){let $;return D?T===null||T===is||T===Xr?$=i.DEPTH24_STENCIL8:T===Fi?$=i.DEPTH32F_STENCIL8:T===$o&&($=i.DEPTH24_STENCIL8,Dt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===is||T===Xr?$=i.DEPTH_COMPONENT24:T===Fi?$=i.DEPTH_COMPONENT32F:T===$o&&($=i.DEPTH_COMPONENT16),$}function E(D,T){return w(D)===!0||D.isFramebufferTexture&&D.minFilter!==En&&D.minFilter!==On?Math.log2(Math.max(T.width,T.height))+1:D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?T.mipmaps.length:1}function A(D){let T=new WeakRef(D);n.get(D).__ref=T,_.add(T),y.register(D,T,T)}function I(D){let T=n.get(D).__ref;T!==void 0&&(_.delete(T),y.unregister(T))}function O(D){L(D.target)}function U(D){N(D.target)}function L(D){D.removeEventListener("dispose",O),I(D),q(D),D.isVideoTexture&&f.delete(D),D.isHTMLTexture&&p.delete(D)}function N(D){D.removeEventListener("dispose",U),I(D),J(D)}function F(){for(let D of _){let T=D.deref();T!==void 0&&(T.isRenderTarget===!0?N(T):L(T))}_.clear(),p.clear()}function q(D){let T=n.get(D);if(T.__webglInit===void 0)return;let $=D.source,te=g.get($);if(te){let re=te[T.__cacheKey];re.usedTimes--,re.usedTimes===0&&B(D),Object.keys(te).length===0&&g.delete($)}n.remove(D)}function B(D){let T=n.get(D);i.deleteTexture(T.__webglTexture);let $=D.source,te=g.get($);delete te[T.__cacheKey],o.memory.textures--}function J(D){let T=n.get(D);T.__depthDisposeCallback&&T.__depthDisposeCallback();let $=D.depthTexture;if($&&$.renderTarget===D&&L($),D.isWebGLCubeRenderTarget)for(let re=0;re<6;re++){if(Array.isArray(T.__webglFramebuffer[re]))for(let Ie=0;Ie<T.__webglFramebuffer[re].length;Ie++)i.deleteFramebuffer(T.__webglFramebuffer[re][Ie]);else i.deleteFramebuffer(T.__webglFramebuffer[re]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[re])}else{if(Array.isArray(T.__webglFramebuffer))for(let re=0;re<T.__webglFramebuffer.length;re++)i.deleteFramebuffer(T.__webglFramebuffer[re]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let re=0;re<T.__webglColorRenderbuffer.length;re++)T.__webglColorRenderbuffer[re]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[re]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let te=D.textures;for(let re=0,Ie=te.length;re<Ie;re++){let Be=n.get(te[re]);Be.__webglTexture&&(i.deleteTexture(Be.__webglTexture),o.memory.textures--),n.remove(te[re])}n.remove(D)}let X=0;function G(){X=0}function ce(){return X}function fe(D){X=D}function Se(){let D=X;return D>=s.maxTextures&&Dt("WebGLTextures: Trying to use "+(D+1)+" texture units while this GPU supports only "+s.maxTextures),X+=1,D}function K(D){let T=[];return T.push(D.wrapS),T.push(D.wrapT),T.push(D.wrapR||0),T.push(D.magFilter),T.push(D.minFilter),T.push(D.anisotropy),T.push(D.internalFormat),T.push(D.format),T.push(D.type),T.push(D.generateMipmaps),T.push(D.mipmapsAutoUpdate),T.push(D.premultiplyAlpha),T.push(D.flipY),T.push(D.unpackAlignment),T.push(D.colorSpace),T.join()}function we(D,T){let $=n.get(D);if(D.isVideoTexture&&Pt(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&$.__version!==D.version){let te=D.image;if(te===null)Dt("WebGLRenderer: Texture marked for update but no image data found.");else if(te.complete===!1)Dt("WebGLRenderer: Texture marked for update but image is incomplete");else{gt($,D,T);return}}else D.isExternalTexture&&($.__webglTexture=D.sourceTexture?D.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,$.__webglTexture,i.TEXTURE0+T)}function Te(D,T){let $=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&$.__version!==D.version){gt($,D,T);return}else D.isExternalTexture&&($.__webglTexture=D.sourceTexture?D.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,$.__webglTexture,i.TEXTURE0+T)}function Fe(D,T){let $=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&$.__version!==D.version){gt($,D,T);return}t.bindTexture(i.TEXTURE_3D,$.__webglTexture,i.TEXTURE0+T)}function Q(D,T){let $=n.get(D);if(D.version>0&&$.__version!==D.version){Vt($,D,T);return}t.bindTexture(i.TEXTURE_CUBE_MAP,$.__webglTexture,i.TEXTURE0+T)}let x={[rr]:i.REPEAT,[ps]:i.CLAMP_TO_EDGE,[fc]:i.MIRRORED_REPEAT},xe={[En]:i.NEAREST,[Hc]:i.NEAREST_MIPMAP_NEAREST,[ud]:i.NEAREST_MIPMAP_LINEAR,[On]:i.LINEAR,[$p]:i.LINEAR_MIPMAP_NEAREST,[Ss]:i.LINEAR_MIPMAP_LINEAR},pe={[Qp]:i.NEVER,[yd]:i.ALWAYS,[jp]:i.LESS,[_d]:i.LEQUAL,[e0]:i.EQUAL,[vd]:i.GEQUAL,[t0]:i.GREATER,[n0]:i.NOTEQUAL};function Ae(D,T){let $=T.magFilter,te=T.minFilter;if(T.type===Fi&&T.format!==gs&&T.format!==bs&&e.has("OES_texture_float_linear")===!1&&(($!==En||te!==En&&te!==Hc)&&ms("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),$=En,te=te!==En&&te!==On&&T.mipmaps.length>0?Hc:En),i.texParameteri(D,i.TEXTURE_WRAP_S,x[T.wrapS]),i.texParameteri(D,i.TEXTURE_WRAP_T,x[T.wrapT]),(D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY)&&i.texParameteri(D,i.TEXTURE_WRAP_R,x[T.wrapR]),i.texParameteri(D,i.TEXTURE_MAG_FILTER,xe[$]),i.texParameteri(D,i.TEXTURE_MIN_FILTER,xe[te]),T.compareFunction&&(i.texParameteri(D,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(D,i.TEXTURE_COMPARE_FUNC,pe[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===En||T.minFilter!==ud&&T.minFilter!==Ss||T.type===Fi&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let re=e.get("EXT_texture_filter_anisotropic");i.texParameterf(D,re.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function ye(D,T){let $=!1;D.__webglInit===void 0&&(D.__webglInit=!0,T.addEventListener("dispose",O),A(T));let te=T.source,re=g.get(te);re===void 0&&(re={},g.set(te,re));let Ie=K(T);if(Ie!==D.__cacheKey){re[Ie]===void 0&&(re[Ie]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,$=!0),re[Ie].usedTimes++;let Be=re[D.__cacheKey];Be!==void 0&&(re[D.__cacheKey].usedTimes--,Be.usedTimes===0&&B(T)),D.__cacheKey=Ie,D.__webglTexture=re[Ie].texture}return $}function ze(D,T,$){return Math.floor(Math.floor(D/$)/T)}function Rt(D,T,$,te){let Ie=D.updateRanges;if(Ie.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,T.width,T.height,$,te,T.data);else{Ie.sort((qe,k)=>qe.start-k.start);let Be=0;for(let qe=1;qe<Ie.length;qe++){let k=Ie[Be],ge=Ie[qe],ue=k.start+k.count,Le=ze(ge.start,T.width,4),Pe=ze(k.start,T.width,4);ge.start<=ue+1&&Le===Pe&&ze(ge.start+ge.count-1,T.width,4)===Le?k.count=Math.max(k.count,ge.start+ge.count-k.start):(++Be,Ie[Be]=ge)}Ie.length=Be+1;let ie=t.getParameter(i.UNPACK_ROW_LENGTH),he=t.getParameter(i.UNPACK_SKIP_PIXELS),Ne=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,T.width);for(let qe=0,k=Ie.length;qe<k;qe++){let ge=Ie[qe],ue=Math.floor(ge.start/4),Le=Math.ceil(ge.count/4),Pe=ue%T.width,ke=Math.floor(ue/T.width),ft=Le,Re=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Pe),t.pixelStorei(i.UNPACK_SKIP_ROWS,ke),t.texSubImage2D(i.TEXTURE_2D,0,Pe,ke,ft,Re,$,te,T.data)}D.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,ie),t.pixelStorei(i.UNPACK_SKIP_PIXELS,he),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ne)}}function gt(D,T,$){let te=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(te=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(te=i.TEXTURE_3D);let re=ye(D,T),Ie=T.source;t.bindTexture(te,D.__webglTexture,i.TEXTURE0+$);let Be=n.get(Ie);if(Ie.version!==Be.__version||re===!0){if(t.activeTexture(i.TEXTURE0+$),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let Re=Qt.getPrimaries(Qt.workingColorSpace),Nt=T.colorSpace===Ws?null:Qt.getPrimaries(T.colorSpace),ot=T.colorSpace===Ws||Re===Nt?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ot)}t.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment);let he=v(T.image,!1,s.maxTextureSize);he=Je(T,he);let Ne=r.convert(T.format,T.colorSpace),qe=r.convert(T.type),k=b(T.internalFormat,Ne,qe,T.normalized,T.colorSpace,T.isVideoTexture);Ae(te,T);let ge,ue=T.mipmaps,Le=T.isVideoTexture!==!0,Pe=Be.__version===void 0||re===!0,ke=Ie.dataReady,ft=E(T,he);if(T.isDepthTexture)k=m(T.format===bs,T.type),Pe&&(Le?t.texStorage2D(i.TEXTURE_2D,1,k,he.width,he.height):t.texImage2D(i.TEXTURE_2D,0,k,he.width,he.height,0,Ne,qe,null));else if(T.isDataTexture)if(ue.length>0){Le&&Pe&&t.texStorage2D(i.TEXTURE_2D,ft,k,ue[0].width,ue[0].height);for(let Re=0,Nt=ue.length;Re<Nt;Re++)ge=ue[Re],Le?ke&&t.texSubImage2D(i.TEXTURE_2D,Re,0,0,ge.width,ge.height,Ne,qe,ge.data):t.texImage2D(i.TEXTURE_2D,Re,k,ge.width,ge.height,0,Ne,qe,ge.data);T.generateMipmaps=!1}else Le?(Pe&&t.texStorage2D(i.TEXTURE_2D,ft,k,he.width,he.height),ke&&Rt(T,he,Ne,qe)):t.texImage2D(i.TEXTURE_2D,0,k,he.width,he.height,0,Ne,qe,he.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){Le&&Pe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ft,k,ue[0].width,ue[0].height,he.depth);for(let Re=0,Nt=ue.length;Re<Nt;Re++)if(ge=ue[Re],T.format!==vi)if(Ne!==null)if(Le){if(ke)if(T.layerUpdates.size>0){let ot=Rd(ge.width,ge.height,T.format,T.type);for(let Xe of T.layerUpdates){let P=ge.data.subarray(Xe*ot/ge.data.BYTES_PER_ELEMENT,(Xe+1)*ot/ge.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Re,0,0,Xe,ge.width,ge.height,1,Ne,P)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Re,0,0,0,ge.width,ge.height,he.depth,Ne,ge.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Re,k,ge.width,ge.height,he.depth,0,ge.data,0,0);else Dt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Le?ke&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Re,0,0,0,ge.width,ge.height,he.depth,Ne,qe,ge.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Re,k,ge.width,ge.height,he.depth,0,Ne,qe,ge.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{Le&&Pe&&t.texStorage2D(i.TEXTURE_2D,ft,k,ue[0].width,ue[0].height);for(let Re=0,Nt=ue.length;Re<Nt;Re++)ge=ue[Re],T.format!==vi?Ne!==null?Le?ke&&t.compressedTexSubImage2D(i.TEXTURE_2D,Re,0,0,ge.width,ge.height,Ne,ge.data):t.compressedTexImage2D(i.TEXTURE_2D,Re,k,ge.width,ge.height,0,ge.data):Dt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Le?ke&&t.texSubImage2D(i.TEXTURE_2D,Re,0,0,ge.width,ge.height,Ne,qe,ge.data):t.texImage2D(i.TEXTURE_2D,Re,k,ge.width,ge.height,0,Ne,qe,ge.data)}else if(T.isDataArrayTexture)if(Le){if(Pe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ft,k,he.width,he.height,he.depth),ke)if(T.layerUpdates.size>0){let Re=Rd(he.width,he.height,T.format,T.type);for(let Nt of T.layerUpdates){let ot=he.data.subarray(Nt*Re/he.data.BYTES_PER_ELEMENT,(Nt+1)*Re/he.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Nt,he.width,he.height,1,Ne,qe,ot)}T.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,he.width,he.height,he.depth,Ne,qe,he.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,k,he.width,he.height,he.depth,0,Ne,qe,he.data);else if(T.isData3DTexture)Le?(Pe&&t.texStorage3D(i.TEXTURE_3D,ft,k,he.width,he.height,he.depth),ke&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,he.width,he.height,he.depth,Ne,qe,he.data)):t.texImage3D(i.TEXTURE_3D,0,k,he.width,he.height,he.depth,0,Ne,qe,he.data);else if(T.isFramebufferTexture){if(Pe)if(Le)t.texStorage2D(i.TEXTURE_2D,ft,k,he.width,he.height);else{let Re=he.width,Nt=he.height;for(let ot=0;ot<ft;ot++)t.texImage2D(i.TEXTURE_2D,ot,k,Re,Nt,0,Ne,qe,null),Re>>=1,Nt>>=1}}else if(T.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let Re=i.canvas;if(Re.getAttribute("content")!=="drawable"&&Re.setAttribute("content","drawable"),he.hasAttribute("drawable")||he.setAttribute("drawable",""),he.parentNode!==Re){Re.appendChild(he),p.add(T),Re.onpaint=P=>{let V=P.changedElements;for(let H of p)V.includes(H.image)&&(H.needsUpdate=!0)},Re.requestPaint();return}let Nt;try{Nt=Re.getElementImageDefaultSize(he)}catch(P){if(P.name!=="InvalidStateError")throw P;Re.requestPaint();return}let ot=Math.ceil(Nt.width),Xe=Math.ceil(Nt.height);if(ot===0||Xe===0)return;(Pe||D.__width!==ot||D.__height!==Xe)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,ot,Xe,0,i.RGBA,i.UNSIGNED_BYTE,null),D.__width=ot,D.__height=Xe),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,he,{width:ot,height:Xe}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ue.length>0){if(Le&&Pe){let Re=Ce(ue[0]);t.texStorage2D(i.TEXTURE_2D,ft,k,Re.width,Re.height)}for(let Re=0,Nt=ue.length;Re<Nt;Re++)ge=ue[Re],Le?ke&&t.texSubImage2D(i.TEXTURE_2D,Re,0,0,Ne,qe,ge):t.texImage2D(i.TEXTURE_2D,Re,k,Ne,qe,ge);T.generateMipmaps=!1}else if(Le){if(Pe){let Re=Ce(he);t.texStorage2D(i.TEXTURE_2D,ft,k,Re.width,Re.height)}ke&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ne,qe,he)}else t.texImage2D(i.TEXTURE_2D,0,k,Ne,qe,he);w(T)&&T.mipmapsAutoUpdate===!0&&S(te),Be.__version=Ie.version,T.onUpdate&&T.onUpdate(T)}D.__version=T.version}function Vt(D,T,$){if(T.image.length!==6)return;let te=ye(D,T),re=T.source;t.bindTexture(i.TEXTURE_CUBE_MAP,D.__webglTexture,i.TEXTURE0+$);let Ie=n.get(re);if(re.version!==Ie.__version||te===!0){t.activeTexture(i.TEXTURE0+$);let Be=Qt.getPrimaries(Qt.workingColorSpace),ie=T.colorSpace===Ws?null:Qt.getPrimaries(T.colorSpace),he=T.colorSpace===Ws||Be===ie?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,he);let Ne=T.isCompressedTexture||T.image[0].isCompressedTexture,qe=T.image[0]&&T.image[0].isDataTexture,k=[];for(let Xe=0;Xe<6;Xe++)!Ne&&!qe?k[Xe]=v(T.image[Xe],!0,s.maxCubemapSize):k[Xe]=qe?T.image[Xe].image:T.image[Xe],k[Xe]=Je(T,k[Xe]);let ge=k[0],ue=r.convert(T.format,T.colorSpace),Le=r.convert(T.type),Pe=b(T.internalFormat,ue,Le,T.normalized,T.colorSpace),ke=T.isVideoTexture!==!0,ft=Ie.__version===void 0||te===!0,Re=re.dataReady,Nt=E(T,ge);Ae(i.TEXTURE_CUBE_MAP,T);let ot;if(T.isDepthTexture){if(Pe=m(T.format===bs,T.type),ft)if(ke)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Pe,ge.width,ge.height);else for(let Xe=0;Xe<6;Xe++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,0,Pe,ge.width,ge.height,0,ue,Le,null)}else if(Ne){ke&&ft&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Nt,Pe,ge.width,ge.height);for(let Xe=0;Xe<6;Xe++){ot=k[Xe].mipmaps;for(let P=0;P<ot.length;P++){let V=ot[P];T.format!==vi?ue!==null?ke?Re&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,P,0,0,V.width,V.height,ue,V.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,P,Pe,V.width,V.height,0,V.data):Dt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ke?Re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,P,0,0,V.width,V.height,ue,Le,V.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,P,Pe,V.width,V.height,0,ue,Le,V.data)}}}else{if(ot=T.mipmaps,ke&&ft){ot.length>0&&Nt++;let Xe=Ce(k[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Nt,Pe,Xe.width,Xe.height)}for(let Xe=0;Xe<6;Xe++)if(qe){ke?Re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,0,0,0,k[Xe].width,k[Xe].height,ue,Le,k[Xe].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,0,Pe,k[Xe].width,k[Xe].height,0,ue,Le,k[Xe].data);for(let P=0;P<ot.length;P++){let H=ot[P].image[Xe].image;ke?Re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,P+1,0,0,H.width,H.height,ue,Le,H.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,P+1,Pe,H.width,H.height,0,ue,Le,H.data)}}else{ke?Re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,0,0,0,ue,Le,k[Xe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,0,Pe,ue,Le,k[Xe]);for(let P=0;P<ot.length;P++){let V=ot[P];ke?Re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,P+1,0,0,ue,Le,V.image[Xe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,P+1,Pe,ue,Le,V.image[Xe])}}}w(T)&&T.mipmapsAutoUpdate===!0&&S(i.TEXTURE_CUBE_MAP),Ie.__version=re.version,T.onUpdate&&T.onUpdate(T)}D.__version=T.version}function Oe(D,T,$,te,re,Ie){let Be=r.convert($.format,$.colorSpace),ie=r.convert($.type),he=b($.internalFormat,Be,ie,$.normalized,$.colorSpace),Ne=n.get(T),qe=n.get($);if(qe.__renderTarget=T,!Ne.__hasExternalTextures){let k=Math.max(1,T.width>>Ie),ge=Math.max(1,T.height>>Ie);re===i.TEXTURE_3D||re===i.TEXTURE_2D_ARRAY?t.texImage3D(re,Ie,he,k,ge,T.depth,0,Be,ie,null):t.texImage2D(re,Ie,he,k,ge,0,Be,ie,null)}t.bindFramebuffer(i.FRAMEBUFFER,D),be(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,te,re,qe.__webglTexture,0,Tt(T)):(re===i.TEXTURE_2D||re>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&re<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,te,re,qe.__webglTexture,Ie),t.bindFramebuffer(i.FRAMEBUFFER,null)}function _e(D,T,$){if(i.bindRenderbuffer(i.RENDERBUFFER,D),T.depthBuffer){let te=T.depthTexture,re=te&&te.isDepthTexture?te.type:null,Ie=m(T.stencilBuffer,re),Be=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;be(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Tt(T),Ie,T.width,T.height):$?i.renderbufferStorageMultisample(i.RENDERBUFFER,Tt(T),Ie,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,Ie,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Be,i.RENDERBUFFER,D)}else{let te=T.textures;for(let re=0;re<te.length;re++){let Ie=te[re],Be=r.convert(Ie.format,Ie.colorSpace),ie=r.convert(Ie.type),he=b(Ie.internalFormat,Be,ie,Ie.normalized,Ie.colorSpace);be(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Tt(T),he,T.width,T.height):$?i.renderbufferStorageMultisample(i.RENDERBUFFER,Tt(T),he,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,he,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Qe(D,T,$){let te=T.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,D),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let re=n.get(T.depthTexture);re.__renderTarget=T;let Ie=te?T.depthTexture.image[0]:T.depthTexture.image;(!re.__webglTexture||Ie.width!==T.width||Ie.height!==T.height)&&(Ie.width=T.width,Ie.height=T.height,T.depthTexture.needsUpdate=!0),te?Q(T.depthTexture,0):we(T.depthTexture,0);let Be=re.__webglTexture,ie=Tt(T),he=te?i.TEXTURE_CUBE_MAP_POSITIVE_X+$:i.TEXTURE_2D,Ne=T.depthTexture.format===bs?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(T.depthTexture.format===gs)be(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ne,he,Be,0,ie):i.framebufferTexture2D(i.FRAMEBUFFER,Ne,he,Be,0);else if(T.depthTexture.format===bs)be(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ne,he,Be,0,ie):i.framebufferTexture2D(i.FRAMEBUFFER,Ne,he,Be,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ze(D){let T=n.get(D),$=D.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==D.depthTexture){let te=D.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),te){let re=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,te.removeEventListener("dispose",re)};te.addEventListener("dispose",re),T.__depthDisposeCallback=re}T.__boundDepthTexture=te}if(D.depthTexture&&!T.__autoAllocateDepthBuffer)if($)for(let te=0;te<6;te++)Qe(T.__webglFramebuffer[te],D,te);else D.texture.mipmaps.length>0?Qe(T.__webglFramebuffer[0],D,0):Qe(T.__webglFramebuffer,D,0);else if($){T.__webglDepthbuffer=[];for(let te=0;te<6;te++)if(t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[te]),T.__webglDepthbuffer[te]===void 0)T.__webglDepthbuffer[te]=i.createRenderbuffer(),_e(T.__webglDepthbuffer[te],D,!1);else{let re=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ie=T.__webglDepthbuffer[te];i.bindRenderbuffer(i.RENDERBUFFER,Ie),i.framebufferRenderbuffer(i.FRAMEBUFFER,re,i.RENDERBUFFER,Ie)}}else if(D.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),_e(T.__webglDepthbuffer,D,!1);else{let re=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ie=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Ie),i.framebufferRenderbuffer(i.FRAMEBUFFER,re,i.RENDERBUFFER,Ie)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function pt(D,T,$){let te=n.get(D);T!==void 0&&Oe(te.__webglFramebuffer,D,D.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),$!==void 0&&Ze(D)}function vt(D){let T=D.texture,$=n.get(D),te=n.get(T);D.addEventListener("dispose",U),A(D);let re=D.textures,Ie=D.isWebGLCubeRenderTarget===!0,Be=re.length>1;if(Be||(te.__webglTexture===void 0&&(te.__webglTexture=i.createTexture()),te.__version=T.version,o.memory.textures++),Ie){$.__webglFramebuffer=[];for(let ie=0;ie<6;ie++)if(T.mipmaps.length>0){$.__webglFramebuffer[ie]=[];for(let he=0;he<T.mipmaps.length;he++)$.__webglFramebuffer[ie][he]=i.createFramebuffer()}else $.__webglFramebuffer[ie]=i.createFramebuffer()}else{if(T.mipmaps.length>0){$.__webglFramebuffer=[];for(let ie=0;ie<T.mipmaps.length;ie++)$.__webglFramebuffer[ie]=i.createFramebuffer()}else $.__webglFramebuffer=i.createFramebuffer();if(Be)for(let ie=0,he=re.length;ie<he;ie++){let Ne=n.get(re[ie]);Ne.__webglTexture===void 0&&(Ne.__webglTexture=i.createTexture(),o.memory.textures++)}if(D.samples>0&&be(D)===!1){$.__webglMultisampledFramebuffer=i.createFramebuffer(),$.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let ie=0;ie<re.length;ie++){let he=re[ie];$.__webglColorRenderbuffer[ie]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,$.__webglColorRenderbuffer[ie]);let Ne=r.convert(he.format,he.colorSpace),qe=r.convert(he.type),k=b(he.internalFormat,Ne,qe,he.normalized,he.colorSpace,D.isXRRenderTarget===!0),ge=Tt(D);i.renderbufferStorageMultisample(i.RENDERBUFFER,ge,k,D.width,D.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ie,i.RENDERBUFFER,$.__webglColorRenderbuffer[ie])}i.bindRenderbuffer(i.RENDERBUFFER,null),D.depthBuffer&&($.__webglDepthRenderbuffer=i.createRenderbuffer(),_e($.__webglDepthRenderbuffer,D,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Ie){t.bindTexture(i.TEXTURE_CUBE_MAP,te.__webglTexture),Ae(i.TEXTURE_CUBE_MAP,T);for(let ie=0;ie<6;ie++)if(T.mipmaps.length>0)for(let he=0;he<T.mipmaps.length;he++)Oe($.__webglFramebuffer[ie][he],D,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,he);else Oe($.__webglFramebuffer[ie],D,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0);w(T)?S(i.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}else if(Be){for(let ie=0,he=re.length;ie<he;ie++){let Ne=re[ie],qe=n.get(Ne),k=i.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(k=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(k,qe.__webglTexture),Ae(k,Ne),Oe($.__webglFramebuffer,D,Ne,i.COLOR_ATTACHMENT0+ie,k,0),w(Ne)&&S(k)}t.unbindTexture()}else{let ie=i.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(ie=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ie,te.__webglTexture),Ae(ie,T),T.mipmaps.length>0)for(let he=0;he<T.mipmaps.length;he++)Oe($.__webglFramebuffer[he],D,T,i.COLOR_ATTACHMENT0,ie,he);else Oe($.__webglFramebuffer,D,T,i.COLOR_ATTACHMENT0,ie,0);w(T)?S(ie):T.mipmaps.length>0&&i.texParameteri(ie,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}D.depthBuffer&&Ze(D)}function W(D){let T=D.textures;for(let $=0,te=T.length;$<te;$++){let re=T[$];if(w(re)&&re.mipmapsAutoUpdate===!0){let Ie=M(D),Be=n.get(re).__webglTexture;t.bindTexture(Ie,Be),S(Ie),t.unbindTexture()}}}let zt=[];function ut(D){if(D.samples>0){if(be(D)===!1){let T=D.textures,$=D.width,te=D.height,re=i.COLOR_BUFFER_BIT,Ie=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Be=n.get(D),ie=T.length>1;if(ie)for(let Ne=0;Ne<T.length;Ne++)t.bindFramebuffer(i.FRAMEBUFFER,Be.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ne,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Be.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ne,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Be.__webglMultisampledFramebuffer),D.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Be.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Be.__webglFramebuffer);for(let Ne=0;Ne<T.length;Ne++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(re|=i.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(re|=i.STENCIL_BUFFER_BIT)),ie){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Be.__webglColorRenderbuffer[Ne]);let qe=n.get(T[Ne]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,qe,0)}i.blitFramebuffer(0,0,$,te,0,0,$,te,re,i.NEAREST),l===!0&&(zt.length=0,zt.push(i.COLOR_ATTACHMENT0+Ne),D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&zt.push(Ie),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,zt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ie)for(let Ne=0;Ne<T.length;Ne++){t.bindFramebuffer(i.FRAMEBUFFER,Be.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ne,i.RENDERBUFFER,Be.__webglColorRenderbuffer[Ne]);let qe=n.get(T[Ne]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Be.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ne,i.TEXTURE_2D,qe,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Be.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&l){let T=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function Tt(D){return Math.min(s.maxSamples,D.samples)}function be(D){let T=n.get(D);return D.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Pt(D){let T=o.render.frame;f.get(D)!==T&&(f.set(D,T),D.update())}function Je(D,T){let $=D.colorSpace,te=D.format,re=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||$!==Br&&$!==Ws&&(Qt.getTransfer($)===gn?(te!==vi||re!==Ui)&&Dt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):It("WebGLTextures: Unsupported texture color space:",$)),T}function Ce(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(u.width=D.naturalWidth||D.width,u.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(u.width=D.displayWidth,u.height=D.displayHeight):(u.width=D.width,u.height=D.height),u}this.allocateTextureUnit=Se,this.resetTextureUnits=G,this.getTextureUnits=ce,this.setTextureUnits=fe,this.setTexture2D=we,this.setTexture2DArray=Te,this.setTexture3D=Fe,this.setTextureCube=Q,this.rebindTextures=pt,this.setupRenderTarget=vt,this.updateRenderTargetMipmap=W,this.updateMultisampleRenderTarget=ut,this.setupDepthRenderbuffer=Ze,this.setupFrameBufferTexture=Oe,this.useMultisampledRTT=be,this.dispose=F}function O1(i,e){function t(n,s=Ws){let r,o=Qt.getTransfer(s);if(n===Ui)return i.UNSIGNED_BYTE;if(n===Gc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Wc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===fd)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===pd)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===hd)return i.BYTE;if(n===dd)return i.SHORT;if(n===$o)return i.UNSIGNED_SHORT;if(n===Vc)return i.INT;if(n===is)return i.UNSIGNED_INT;if(n===Fi)return i.FLOAT;if(n===ss)return i.HALF_FLOAT;if(n===md)return i.ALPHA;if(n===gd)return i.RGB;if(n===vi)return i.RGBA;if(n===gs)return i.DEPTH_COMPONENT;if(n===bs)return i.DEPTH_STENCIL;if(n===Xc)return i.RED;if(n===qc)return i.RED_INTEGER;if(n===dr)return i.RG;if(n===Yc)return i.RG_INTEGER;if(n===$c)return i.RGBA_INTEGER;if(n===Ga||n===Wa||n===Xa||n===qa)if(o===gn)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ga)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Wa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Xa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===qa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ga)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Wa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Xa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===qa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Zc||n===Jc||n===Kc||n===Qc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Zc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Jc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Kc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Qc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===jc||n===eu||n===tu||n===nu||n===iu||n===Ya||n===su)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===jc||n===eu)return o===gn?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===tu)return o===gn?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===nu)return r.COMPRESSED_R11_EAC;if(n===iu)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Ya)return r.COMPRESSED_RG11_EAC;if(n===su)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===ru||n===ou||n===au||n===lu||n===cu||n===uu||n===hu||n===du||n===fu||n===pu||n===mu||n===gu||n===xu||n===_u)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ru)return o===gn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ou)return o===gn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===au)return o===gn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===lu)return o===gn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===cu)return o===gn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===uu)return o===gn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===hu)return o===gn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===du)return o===gn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===fu)return o===gn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===pu)return o===gn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===mu)return o===gn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===gu)return o===gn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===xu)return o===gn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===_u)return o===gn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===vu||n===yu||n===Mu)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===vu)return o===gn?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===yu)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Mu)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Su||n===bu||n===$a||n===wu)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Su)return r.COMPRESSED_RED_RGTC1_EXT;if(n===bu)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===$a)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===wu)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Xr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var B1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,z1=`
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

}`,Gd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new La(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new zn({vertexShader:B1,fragmentShader:z1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new rt(new Bn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Wd=class extends xs{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,u=null,f=null,p=null,h=null,g=null,_=null,y=typeof XRWebGLBinding<"u",d=new Gd,c={},v=t.getContextAttributes(),w=null,S=null,M=[],b=[],m=new en,E=null,A=null,I=new ri;I.viewport=new bn;let O=new ri;O.viewport=new bn;let U=[I,O],L=new Fc,N=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let we=M[K];return we===void 0&&(we=new Vo,M[K]=we),we.getTargetRaySpace()},this.getControllerGrip=function(K){let we=M[K];return we===void 0&&(we=new Vo,M[K]=we),we.getGripSpace()},this.getHand=function(K){let we=M[K];return we===void 0&&(we=new Vo,M[K]=we),we.getHandSpace()};function q(K){let we=b.indexOf(K.inputSource);if(we===-1)return;let Te=M[we];Te!==void 0&&(Te.update(K.inputSource,K.frame,u||o),Te.dispatchEvent({type:K.type,data:K.inputSource}))}function B(){s.removeEventListener("select",q),s.removeEventListener("selectstart",q),s.removeEventListener("selectend",q),s.removeEventListener("squeeze",q),s.removeEventListener("squeezestart",q),s.removeEventListener("squeezeend",q),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",J);for(let K=0;K<M.length;K++){let we=b[K];we!==null&&(b[K]=null,M[K].disconnect(we))}N=null,F=null,d.reset();for(let K in c)delete c[K];if(e.setRenderTarget(w),g=null,h=null,p=null,s=null,S=null,Se.stop(),n.isPresenting=!1,e.setPixelRatio(E),e.setSize(m.width,m.height,!1),A!==null){let K=A.camera;K.fov=A.fov,K.zoom=A.zoom,K.updateProjectionMatrix(),A=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,n.isPresenting===!0&&Dt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){a=K,n.isPresenting===!0&&Dt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||o},this.setReferenceSpace=function(K){u=K},this.getBaseLayer=function(){return h!==null?h:g},this.getBinding=function(){return p===null&&y&&(p=new XRWebGLBinding(s,t)),p},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(w=e.getRenderTarget(),s.addEventListener("select",q),s.addEventListener("selectstart",q),s.addEventListener("selectend",q),s.addEventListener("squeeze",q),s.addEventListener("squeezestart",q),s.addEventListener("squeezeend",q),s.addEventListener("end",B),s.addEventListener("inputsourceschange",J),v.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(m),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let Te=null,Fe=null,Q=null;v.depth&&(Q=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Te=v.stencil?bs:gs,Fe=v.stencil?Xr:is);let x={colorFormat:t.RGBA8,depthFormat:Q,scaleFactor:r};p=this.getBinding(),h=p.createProjectionLayer(x),s.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),S=new _i(h.textureWidth,h.textureHeight,{format:vi,type:Ui,depthTexture:new Vs(h.textureWidth,h.textureHeight,Fe,void 0,void 0,void 0,void 0,void 0,void 0,Te),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let Te={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};g=new XRWebGLLayer(s,t,Te),s.updateRenderState({baseLayer:g}),e.setPixelRatio(1),e.setSize(g.framebufferWidth,g.framebufferHeight,!1),S=new _i(g.framebufferWidth,g.framebufferHeight,{format:vi,type:Ui,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1,storeMultisampledDepthBuffer:g.ignoreDepthValues===!1,storeMultisampledStencilBuffer:g.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),u=null,o=await s.requestReferenceSpace(a),Se.setContext(s),Se.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return d.getDepthTexture()};function J(K){for(let we=0;we<K.removed.length;we++){let Te=K.removed[we],Fe=b.indexOf(Te);Fe>=0&&(b[Fe]=null,M[Fe].disconnect(Te))}for(let we=0;we<K.added.length;we++){let Te=K.added[we],Fe=b.indexOf(Te);if(Fe===-1){for(let x=0;x<M.length;x++)if(x>=b.length){b.push(Te),Fe=x;break}else if(b[x]===null){b[x]=Te,Fe=x;break}if(Fe===-1)break}let Q=M[Fe];Q&&Q.connect(Te)}}function X(K,we){we===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(we.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let we=K.near,Te=K.far;d.texture!==null&&(d.depthNear>0&&(we=d.depthNear),d.depthFar>0&&(Te=d.depthFar)),L.near=O.near=I.near=we,L.far=O.far=I.far=Te,(N!==L.near||F!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),N=L.near,F=L.far),L.layers.mask=K.layers.mask|6,I.layers.mask=L.layers.mask&-5,O.layers.mask=L.layers.mask&-3;let Fe=K.parent,Q=L.cameras;X(L,Fe);for(let x=0;x<Q.length;x++)X(Q[x],Fe);L.projectionMatrix.copy(I.projectionMatrix),L.projectionMatrixInverse.copy(I.projectionMatrixInverse),A===null&&K.isPerspectiveCamera&&(A={camera:K,fov:K.fov,zoom:K.zoom}),G(K,L,Fe)};function G(K,we,Te){Te===null?K.matrix.copy(we.matrixWorld):(K.matrix.copy(Te.matrixWorld),K.matrix.invert(),K.matrix.multiply(we.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(we.projectionMatrix),K.projectionMatrixInverse.copy(we.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=mc*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(h===null&&g===null))return l},this.setFoveation=function(K){l=K,h!==null&&(h.fixedFoveation=K),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=K)},this.hasDepthSensing=function(){return d.texture!==null},this.getDepthSensingMesh=function(){return d.getMesh(L)},this.getCameraTexture=function(K){return c[K]};let ce=null;function fe(K,we){if(f=we.getViewerPose(u||o),_=we,f!==null){let Te=f.views;g!==null&&(e.setRenderTargetFramebuffer(S,g.framebuffer),e.setRenderTarget(S));let Fe=!1;Te.length!==L.cameras.length&&(L.cameras.length=0,Fe=!0);for(let pe=0;pe<Te.length;pe++){let Ae=Te[pe],ye=null;if(g!==null)ye=g.getViewport(Ae);else{let Rt=p.getViewSubImage(h,Ae);ye=Rt.viewport,pe===0&&(e.setRenderTargetTextures(S,Rt.colorTexture,Rt.depthStencilTexture),e.setRenderTarget(S))}let ze=U[pe];ze===void 0&&(ze=new ri,ze.layers.enable(pe),ze.viewport=new bn,U[pe]=ze),ze.matrix.fromArray(Ae.transform.matrix),ze.matrix.decompose(ze.position,ze.quaternion,ze.scale),ze.projectionMatrix.fromArray(Ae.projectionMatrix),ze.projectionMatrixInverse.copy(ze.projectionMatrix).invert(),ze.viewport.set(ye.x,ye.y,ye.width,ye.height),pe===0&&(L.matrix.copy(ze.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),Fe===!0&&L.cameras.push(ze)}let Q=s.enabledFeatures;if(Q&&Q.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){p=n.getBinding();let pe=p.getDepthInformation(Te[0]);pe&&pe.isValid&&pe.texture&&d.init(pe,s.renderState)}if(Q&&Q.includes("camera-access")&&y){e.state.unbindTexture(),p=n.getBinding();for(let pe=0;pe<Te.length;pe++){let Ae=Te[pe].camera;if(Ae){let ye=c[Ae];ye||(ye=new La,c[Ae]=ye);let ze=p.getCameraImage(Ae);ye.sourceTexture=ze}}}}for(let Te=0;Te<M.length;Te++){let Fe=b[Te],Q=M[Te];Fe!==null&&Q!==void 0&&Q.update(Fe,we,u||o)}ce&&ce(K,we),we.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:we}),_=null}let Se=new D0;Se.setAnimationLoop(fe),this.setAnimationLoop=function(K){ce=K},this.dispose=function(){}}},k1=new rn,G0=new Ot;G0.set(-1,0,0,0,1,0,0,0,1);function H1(i,e){function t(d,c){d.matrixAutoUpdate===!0&&d.updateMatrix(),c.value.copy(d.matrix)}function n(d,c){c.color.getRGB(d.fogColor.value,Ed(i)),c.isFog?(d.fogNear.value=c.near,d.fogFar.value=c.far):c.isFogExp2&&(d.fogDensity.value=c.density)}function s(d,c,v,w,S){c.isNodeMaterial?c.uniformsNeedUpdate=!1:c.isMeshBasicMaterial?r(d,c):c.isMeshLambertMaterial?(r(d,c),c.envMap&&(d.envMapIntensity.value=c.envMapIntensity)):c.isMeshToonMaterial?(r(d,c),p(d,c)):c.isMeshPhongMaterial?(r(d,c),f(d,c),c.envMap&&(d.envMapIntensity.value=c.envMapIntensity)):c.isMeshStandardMaterial?(r(d,c),h(d,c),c.isMeshPhysicalMaterial&&g(d,c,S)):c.isMeshMatcapMaterial?(r(d,c),_(d,c)):c.isMeshDepthMaterial?r(d,c):c.isMeshDistanceMaterial?(r(d,c),y(d,c)):c.isMeshNormalMaterial?r(d,c):c.isLineBasicMaterial?(o(d,c),c.isLineDashedMaterial&&a(d,c)):c.isPointsMaterial?l(d,c,v,w):c.isSpriteMaterial?u(d,c):c.isShadowMaterial?(d.color.value.copy(c.color),d.opacity.value=c.opacity):c.isShaderMaterial&&(c.uniformsNeedUpdate=!1)}function r(d,c){d.opacity.value=c.opacity,c.color&&d.diffuse.value.copy(c.color),c.emissive&&d.emissive.value.copy(c.emissive).multiplyScalar(c.emissiveIntensity),c.map&&(d.map.value=c.map,t(c.map,d.mapTransform)),c.alphaMap&&(d.alphaMap.value=c.alphaMap,t(c.alphaMap,d.alphaMapTransform)),c.bumpMap&&(d.bumpMap.value=c.bumpMap,t(c.bumpMap,d.bumpMapTransform),d.bumpScale.value=c.bumpScale,c.side===oi&&(d.bumpScale.value*=-1)),c.normalMap&&(d.normalMap.value=c.normalMap,t(c.normalMap,d.normalMapTransform),d.normalScale.value.copy(c.normalScale),c.side===oi&&d.normalScale.value.negate()),c.displacementMap&&(d.displacementMap.value=c.displacementMap,t(c.displacementMap,d.displacementMapTransform),d.displacementScale.value=c.displacementScale,d.displacementBias.value=c.displacementBias),c.emissiveMap&&(d.emissiveMap.value=c.emissiveMap,t(c.emissiveMap,d.emissiveMapTransform)),c.specularMap&&(d.specularMap.value=c.specularMap,t(c.specularMap,d.specularMapTransform)),c.alphaTest>0&&(d.alphaTest.value=c.alphaTest);let v=e.get(c),w=v.envMap,S=v.envMapRotation;w&&(d.envMap.value=w,d.envMapRotation.value.setFromMatrix4(k1.makeRotationFromEuler(S)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&d.envMapRotation.value.premultiply(G0),d.reflectivity.value=c.reflectivity,d.ior.value=c.ior,d.refractionRatio.value=c.refractionRatio),c.lightMap&&(d.lightMap.value=c.lightMap,d.lightMapIntensity.value=c.lightMapIntensity,t(c.lightMap,d.lightMapTransform)),c.aoMap&&(d.aoMap.value=c.aoMap,d.aoMapIntensity.value=c.aoMapIntensity,t(c.aoMap,d.aoMapTransform))}function o(d,c){d.diffuse.value.copy(c.color),d.opacity.value=c.opacity,c.map&&(d.map.value=c.map,t(c.map,d.mapTransform))}function a(d,c){d.dashSize.value=c.dashSize,d.totalSize.value=c.dashSize+c.gapSize,d.scale.value=c.scale}function l(d,c,v,w){d.diffuse.value.copy(c.color),d.opacity.value=c.opacity,d.size.value=c.size*v,d.scale.value=w*.5,c.map&&(d.map.value=c.map,t(c.map,d.uvTransform)),c.alphaMap&&(d.alphaMap.value=c.alphaMap,t(c.alphaMap,d.alphaMapTransform)),c.alphaTest>0&&(d.alphaTest.value=c.alphaTest)}function u(d,c){d.diffuse.value.copy(c.color),d.opacity.value=c.opacity,d.rotation.value=c.rotation,c.map&&(d.map.value=c.map,t(c.map,d.mapTransform)),c.alphaMap&&(d.alphaMap.value=c.alphaMap,t(c.alphaMap,d.alphaMapTransform)),c.alphaTest>0&&(d.alphaTest.value=c.alphaTest)}function f(d,c){d.specular.value.copy(c.specular),d.shininess.value=Math.max(c.shininess,1e-4)}function p(d,c){c.gradientMap&&(d.gradientMap.value=c.gradientMap)}function h(d,c){d.metalness.value=c.metalness,c.metalnessMap&&(d.metalnessMap.value=c.metalnessMap,t(c.metalnessMap,d.metalnessMapTransform)),d.roughness.value=c.roughness,c.roughnessMap&&(d.roughnessMap.value=c.roughnessMap,t(c.roughnessMap,d.roughnessMapTransform)),c.envMap&&(d.envMapIntensity.value=c.envMapIntensity)}function g(d,c,v){d.ior.value=c.ior,c.diffuseRoughness>0&&(d.diffuseRoughness.value=c.diffuseRoughness,c.diffuseRoughnessMap&&(d.diffuseRoughnessMap.value=c.diffuseRoughnessMap,t(c.diffuseRoughnessMap,d.diffuseRoughnessMapTransform))),c.sheen>0&&(d.sheenColor.value.copy(c.sheenColor).multiplyScalar(c.sheen),d.sheenRoughness.value=c.sheenRoughness,c.sheenColorMap&&(d.sheenColorMap.value=c.sheenColorMap,t(c.sheenColorMap,d.sheenColorMapTransform)),c.sheenRoughnessMap&&(d.sheenRoughnessMap.value=c.sheenRoughnessMap,t(c.sheenRoughnessMap,d.sheenRoughnessMapTransform))),c.clearcoat>0&&(d.clearcoat.value=c.clearcoat,d.clearcoatRoughness.value=c.clearcoatRoughness,c.clearcoatMap&&(d.clearcoatMap.value=c.clearcoatMap,t(c.clearcoatMap,d.clearcoatMapTransform)),c.clearcoatRoughnessMap&&(d.clearcoatRoughnessMap.value=c.clearcoatRoughnessMap,t(c.clearcoatRoughnessMap,d.clearcoatRoughnessMapTransform)),c.clearcoatNormalMap&&(d.clearcoatNormalMap.value=c.clearcoatNormalMap,t(c.clearcoatNormalMap,d.clearcoatNormalMapTransform),d.clearcoatNormalScale.value.copy(c.clearcoatNormalScale),c.side===oi&&d.clearcoatNormalScale.value.negate())),c.dispersion>0&&(d.dispersion.value=c.dispersion),c.retroreflectivity>0&&(d.retroreflectivity.value=c.retroreflectivity),c.iridescence>0&&(d.iridescence.value=c.iridescence,d.iridescenceIOR.value=c.iridescenceIOR,d.iridescenceThicknessMinimum.value=c.iridescenceThicknessMinimum,d.iridescenceThicknessMaximum.value=c.iridescenceThicknessMaximum,c.iridescenceMap&&(d.iridescenceMap.value=c.iridescenceMap,t(c.iridescenceMap,d.iridescenceMapTransform)),c.iridescenceThicknessMap&&(d.iridescenceThicknessMap.value=c.iridescenceThicknessMap,t(c.iridescenceThicknessMap,d.iridescenceThicknessMapTransform))),c.transmission>0&&(d.transmission.value=c.transmission,d.transmissionSamplerMap.value=v.texture,d.transmissionSamplerSize.value.set(v.width,v.height),c.transmissionMap&&(d.transmissionMap.value=c.transmissionMap,t(c.transmissionMap,d.transmissionMapTransform)),d.thickness.value=c.thickness,c.thicknessMap&&(d.thicknessMap.value=c.thicknessMap,t(c.thicknessMap,d.thicknessMapTransform)),d.attenuationDistance.value=c.attenuationDistance,d.attenuationColor.value.copy(c.attenuationColor)),c.anisotropy>0&&(d.anisotropyVector.value.set(c.anisotropy*Math.cos(c.anisotropyRotation),c.anisotropy*Math.sin(c.anisotropyRotation)),c.anisotropyMap&&(d.anisotropyMap.value=c.anisotropyMap,t(c.anisotropyMap,d.anisotropyMapTransform))),d.specularIntensity.value=c.specularIntensity,d.specularColor.value.copy(c.specularColor),c.specularColorMap&&(d.specularColorMap.value=c.specularColorMap,t(c.specularColorMap,d.specularColorMapTransform)),c.specularIntensityMap&&(d.specularIntensityMap.value=c.specularIntensityMap,t(c.specularIntensityMap,d.specularIntensityMapTransform))}function _(d,c){c.matcap&&(d.matcap.value=c.matcap)}function y(d,c){let v=e.get(c).light;d.referencePosition.value.setFromMatrixPosition(v.matrixWorld),d.nearDistance.value=v.shadow.camera.near,d.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function V1(i,e,t,n){let s={},r={};function o(v,w){let S=w.program;n.uniformBlockBinding(v,S,s[v.id])}function a(v,w){let S=s[v.id];S===void 0&&(_(v),S=l(v),s[v.id]=S,v.addEventListener("dispose",d));let M=w.program;n.updateUBOMapping(v,M);let b=e.render.frame;r[v.id]!==b&&(u(v),r[v.id]=b)}function l(v){let w=i.createBuffer(),S=v.__size,M=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,w),i.bufferData(i.UNIFORM_BUFFER,S,M),i.bindBuffer(i.UNIFORM_BUFFER,null),w}function u(v){let w=s[v.id],S=v.uniforms,M=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let b=0,m=S.length;b<m;b++){let E=S[b];if(Array.isArray(E))for(let A=0,I=E.length;A<I;A++)f(E[A],b,A,M);else f(E,b,0,M)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(v,w,S,M){if(h(v,w,S,M)===!0){let b=v.__offset,m=v.value;if(Array.isArray(m)){let E=0;for(let A=0;A<m.length;A++){let I=m[A],O=y(I,!0);p(I,v.__data,E),E+=O.storage/Float32Array.BYTES_PER_ELEMENT}}else p(m,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,b,v.__data)}}function p(v,w,S){typeof v=="number"||typeof v=="boolean"?w[S]=v:v.isMatrix3?(w[S]=v.elements[0],w[S+1]=v.elements[1],w[S+2]=v.elements[2],w[S+3]=0,w[S+4]=v.elements[3],w[S+5]=v.elements[4],w[S+6]=v.elements[5],w[S+7]=0,w[S+8]=v.elements[6],w[S+9]=v.elements[7],w[S+10]=v.elements[8],w[S+11]=0):ArrayBuffer.isView(v)?w.set(v.subarray(0,w.length-S),S):v.toArray(w,S)}function h(v,w,S,M){let b=v.value,m=w+"_"+S;if(Array.isArray(b)){M[m]===void 0&&(M[m]=[]);let E=M[m],A=!1;for(let I=0;I<b.length;I++)g(b[I],E,I)===!0&&(A=!0);return A}return g(b,M,m)}function g(v,w,S){if(w[S]===void 0)return typeof v=="number"||typeof v=="boolean"?w[S]=v:ArrayBuffer.isView(v)?w[S]=v.slice():w[S]=v.clone(),!0;{let M=w[S];if(typeof v=="number"||typeof v=="boolean"){if(M!==v)return w[S]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(M.equals(v)===!1)return M.copy(v),!0}}return!1}function _(v){let w=v.uniforms,S=0,M=16;for(let m=0,E=w.length;m<E;m++){let A=Array.isArray(w[m])?w[m]:[w[m]];for(let I=0,O=A.length;I<O;I++){let U=A[I],L=Array.isArray(U.value)?U.value:[U.value],N=Array.isArray(w[m])||Array.isArray(U.value),F=S;for(let B=0,J=L.length;B<J;B++){let X=L[B],G=y(X,N),ce=S%M,fe=ce%G.boundary,Se=ce+fe;S+=fe,Se!==0&&M-Se<G.storage&&(S+=M-Se),B===0&&(F=S),S+=G.storage}let q=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new q((S-F)/Float32Array.BYTES_PER_ELEMENT),U.__offset=F}}let b=S%M;return b>0&&(S+=M-b),v.__size=S,v.__cache={},this}function y(v,w){let S={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(S.boundary=4,S.storage=4):v.isVector2?(S.boundary=8,S.storage=8):v.isVector3||v.isColor?(S.boundary=16,S.storage=12):v.isVector4?(S.boundary=16,S.storage=16):v.isMatrix3?(S.boundary=16,S.storage=48):v.isMatrix4?(S.boundary=16,S.storage=64):v.isTexture?Dt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(S.boundary=16,S.storage=v.byteLength):Dt("WebGLRenderer: Unsupported uniform value type.",v),w===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function d(v){let w=v.target;w.removeEventListener("dispose",d),i.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function c(){for(let v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:o,update:a,dispose:c}}var G1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ws=null;function W1(){return ws===null&&(ws=new ns(G1,16,16,dr,ss),ws.name="DFG_LUT",ws.minFilter=On,ws.magFilter=On,ws.wrapS=ps,ws.wrapT=ps,ws.generateMipmaps=!1,ws.needsUpdate=!0),ws}var Iu=class{constructor(e={}){let{canvas:t=s0(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:u=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:h=!1,outputBufferType:g=Ui}=e;this.isWebGLRenderer=!0;let _;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=n.getContextAttributes().alpha}else _=o;let y=g,d=new Set([$c,Yc,qc]),c=new Set([Ui,is,$o,Xr,Gc,Wc]),v=new Uint32Array(4),w=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[],intensity:[]},M=null,b=null,m=[],E=[],A=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ms,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let I=this,O=!1,U=null,L=null,N=null,F=null;this._outputColorSpace=Li;let q=0,B=0,J=null,X=-1,G=null,ce=new bn,fe=new bn,Se=null,K=new an(0),we=0,Te=t.width,Fe=t.height,Q=1,x=null,xe=null,pe=new bn(0,0,Te,Fe),Ae=new bn(0,0,Te,Fe),ye=!1,ze=new Vr,Rt=new Mc,gt=!1,Vt=!1,Oe=new rn,_e=new ne,Qe=new bn,Ze={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},pt=!1;function vt(){return J===null?Q:1}let W=n;function zt(C,z){return t.getContext(C,z)}let ut,Tt,be,Pt,Je,Ce,D,T,$,te,re,Ie,Be,ie,he,Ne,qe,k,ge,ue,Le,Pe,ke;try{let C={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:u,powerPreference:f,failIfMajorPerformanceCaveat:p};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",Nt,!1),t.addEventListener("webglcontextrestored",ot,!1),t.addEventListener("webglcontextcreationerror",Xe,!1),W===null){let z="webgl2";if(W=zt(z,C),W===null)throw zt(z)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ft()}catch(C){throw t.removeEventListener("webglcontextlost",Nt,!1),t.removeEventListener("webglcontextrestored",ot,!1),t.removeEventListener("webglcontextcreationerror",Xe,!1),It("WebGLRenderer: "+C.message),C}function ft(){ut=new ty(W),ut.init(),Le=new O1(W,ut),Tt=new Wv(W,ut,e,Le),be=new U1(W,ut),Tt.reversedDepthBuffer&&h&&be.buffers.depth.setReversed(!0),L=W.createFramebuffer(),N=W.createFramebuffer(),F=W.createFramebuffer(),Pt=new sy(W),Je=new M1,Ce=new F1(W,ut,be,Je,Tt,Le,Pt),D=new ey(I),T=new ix(W),Pe=new Vv(W,T),$=new ny(W,T,Pt,Pe),te=new oy(W,$,T,Pe,Pt),k=new ry(W,Tt,Ce),he=new Xv(Je),re=new y1(I,D,ut,Tt,Pe,he),Ie=new H1(I,Je),Be=new b1,ie=new C1(ut),qe=new Hv(I,D,be,te,_,l),Ne=new N1(I,te,Tt),ke=new V1(W,Pt,Tt,be),ge=new Gv(W,ut,Pt),ue=new iy(W,ut,Pt),Pt.programs=re.programs,I.capabilities=Tt,I.extensions=ut,I.properties=Je,I.renderLists=Be,I.shadowMap=Ne,I.state=be,I.info=Pt}y!==Ui&&(A=new ly(y,t.width,t.height,a,s,r));let Re=new Wd(I,W);this.xr=Re,this.getContext=function(){return W},this.getContextAttributes=function(){return W.getContextAttributes()},this.forceContextLoss=function(){let C=ut.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=ut.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return Q},this.setPixelRatio=function(C){C===void 0||C===Q||(Q=C,this.setSize(Te,Fe,!1))},this.getSize=function(C){return C.set(Te,Fe)},this.setSize=function(C,z,oe=!0){if(Re.isPresenting){Dt("WebGLRenderer: Can't change size while VR device is presenting.");return}Te=C,Fe=z,t.width=Math.floor(C*Q),t.height=Math.floor(z*Q),oe===!0&&(t.style.width=C+"px",t.style.height=z+"px"),A!==null&&A.setSize(t.width,t.height),this.setViewport(0,0,C,z)},this.getDrawingBufferSize=function(C){return C.set(Te*Q,Fe*Q).floor()},this.setDrawingBufferSize=function(C,z,oe){Te=C,Fe=z,Q=oe,t.width=Math.floor(C*oe),t.height=Math.floor(z*oe),A!==null&&A.setSize(t.width,t.height),this.setViewport(0,0,C,z)},this.setEffects=function(C){if(y===Ui){It("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(C){for(let z=0;z<C.length;z++)if(C[z].isOutputPass===!0){Dt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}A.setEffects(C||[])},this.getCurrentViewport=function(C){return C.copy(ce)},this.getViewport=function(C){return C.copy(pe)},this.setViewport=function(C,z,oe,ee){C.isVector4?pe.set(C.x,C.y,C.z,C.w):pe.set(C,z,oe,ee),be.viewport(ce.copy(pe).multiplyScalar(vt()).round())},this.getScissor=function(C){return C.copy(Ae)},this.setScissor=function(C,z,oe,ee){C.isVector4?Ae.set(C.x,C.y,C.z,C.w):Ae.set(C,z,oe,ee),be.scissor(fe.copy(Ae).multiplyScalar(vt()).round())},this.getScissorTest=function(){return ye},this.setScissorTest=function(C){be.setScissorTest(ye=C)},this.setOpaqueSort=function(C){x=C},this.setTransparentSort=function(C){xe=C},this.getClearColor=function(C){return C.copy(qe.getClearColor())},this.setClearColor=function(){qe.setClearColor(...arguments)},this.getClearAlpha=function(){return qe.getClearAlpha()},this.setClearAlpha=function(){qe.setClearAlpha(...arguments)},this.clear=function(C=!0,z=!0,oe=!0){let ee=0;if(C){let se=!1;if(J!==null){let Ge=J.texture.format;se=d.has(Ge)}if(se){let Ge=J.texture.type,tt=c.has(Ge),We=qe.getClearColor(),Ee=qe.getClearAlpha(),Ve=We.r,et=We.g,Ft=We.b;tt?(v[0]=Ve,v[1]=et,v[2]=Ft,v[3]=Ee,W.clearBufferuiv(W.COLOR,0,v)):(w[0]=Ve,w[1]=et,w[2]=Ft,w[3]=Ee,W.clearBufferiv(W.COLOR,0,w))}else ee|=W.COLOR_BUFFER_BIT}z&&(ee|=W.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),oe&&(ee|=W.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ee!==0&&W.clear(ee)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(C){C.setRenderer(this),U=C},this.dispose=function(){t.removeEventListener("webglcontextlost",Nt,!1),t.removeEventListener("webglcontextrestored",ot,!1),t.removeEventListener("webglcontextcreationerror",Xe,!1),A!==null&&A.dispose(),qe.dispose(),Be.dispose(),ie.dispose(),Ce.dispose(),Je.dispose(),D.dispose(),te.dispose(),$.dispose(),Pe.dispose(),ke.dispose(),re.dispose(),Re.dispose(),Re.removeEventListener("sessionstart",De),Re.removeEventListener("sessionend",Ye),le.stop()};function Nt(C){C.preventDefault(),bd("WebGLRenderer: Context Lost."),O=!0}function ot(){bd("WebGLRenderer: Context Restored."),O=!1;let C=Pt.autoReset,z=Ne.enabled,oe=Ne.autoUpdate,ee=Ne.needsUpdate,se=Ne.type;ft(),Pt.autoReset=C,Ne.enabled=z,Ne.autoUpdate=oe,Ne.needsUpdate=ee,Ne.type=se}function Xe(C){It("WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function P(C){let z=C.target;z.removeEventListener("dispose",P),V(z)}function V(C){H(C),Je.remove(C)}function H(C){let z=Je.get(C).programs;z!==void 0&&(z.forEach(function(oe){re.releaseProgram(oe)}),(C.isShaderMaterial||C.isNodeMaterial)&&re.releaseShaderCache(C))}this.renderBufferDirect=function(C,z,oe,ee,se,Ge){z===null&&(z=Ze);let tt=se.isMesh&&se.matrixWorld.determinantAffine()<0,We=Zt(C,z,oe,ee,se);be.setMaterial(ee,tt);let Ee=oe.index,Ve=1;if(ee.wireframe===!0){if(Ee=$.getWireframeAttribute(oe),Ee===void 0)return;Ve=2}let et=oe.drawRange,Ft=oe.attributes.position,dt=et.start*Ve,at=(et.start+et.count)*Ve;Ge!==null&&(dt=Math.max(dt,Ge.start*Ve),at=Math.min(at,(Ge.start+Ge.count)*Ve)),Ee!==null?(dt=Math.max(dt,0),at=Math.min(at,Ee.count)):Ft!=null&&(dt=Math.max(dt,0),at=Math.min(at,Ft.count));let Kt=at-dt;if(Kt<0||Kt===1/0)return;Pe.setup(se,ee,We,oe,Ee);let fn,pn=ge;if(Ee!==null&&(fn=T.get(Ee),pn=ue,pn.setIndex(fn)),se.isMesh)ee.wireframe===!0?(be.setLineWidth(ee.wireframeLinewidth*vt()),pn.setMode(W.LINES)):pn.setMode(W.TRIANGLES);else if(se.isLine){let xt=ee.linewidth;xt===void 0&&(xt=1),be.setLineWidth(xt*vt()),se.isLineSegments?pn.setMode(W.LINES):se.isLineLoop?pn.setMode(W.LINE_LOOP):pn.setMode(W.LINE_STRIP)}else se.isPoints?pn.setMode(W.POINTS):se.isSprite&&pn.setMode(W.TRIANGLES);if(se.isBatchedMesh)if(ut.get("WEBGL_multi_draw"))pn.renderMultiDraw(se._multiDrawStarts,se._multiDrawCounts,se._multiDrawCount);else{let xt=se._multiDrawStarts,lt=se._multiDrawCounts,ni=se._multiDrawCount,on=Ee?T.get(Ee).bytesPerElement:1,Us=Je.get(ee).currentProgram.getUniforms();for(let In=0;In<ni;In++)Us.setValue(W,"_gl_DrawID",In),pn.render(xt[In]/on,lt[In])}else if(se.isInstancedMesh)pn.renderInstances(dt,Kt,se.count);else if(oe.isInstancedBufferGeometry){let xt=oe._maxInstanceCount!==void 0?oe._maxInstanceCount:1/0,lt=Math.min(oe.instanceCount,xt);pn.renderInstances(dt,Kt,lt)}else pn.render(dt,Kt)};function Y(C,z,oe,ee){U!==null&&C.isNodeMaterial&&U.setObject(ee,C),gt===!0&&he.setState(C,oe,!1),C.transparent===!0&&C.side===ys&&C.forceSinglePass===!1?(C.side=oi,C.needsUpdate=!0,tn(C,z,ee),C.side=ur,C.needsUpdate=!0,tn(C,z,ee),C.side=ys):tn(C,z,ee)}this.compile=function(C,z,oe=null){oe===null&&(oe=C),U!==null&&U.renderStart(C,z,oe),b=ie.get(oe),b.init(z),E.push(b),oe.traverseVisible(function(se){se.isLight&&se.layers.test(z.layers)&&(b.pushLight(se),se.castShadow&&b.pushShadow(se))}),C!==oe&&C.traverseVisible(function(se){se.isLight&&se.layers.test(z.layers)&&(b.pushLight(se),se.castShadow&&b.pushShadow(se))}),b.setupLights(),U!==null&&U.updateLights(b.state.lightsArray),Vt=this.localClippingEnabled,gt=he.init(this.clippingPlanes,Vt),gt===!0&&he.setGlobalState(this.clippingPlanes,z),U!==null&&Ne.render(b.state.shadowsArray,oe,z);let ee=new Set;return C.traverse(function(se){if(!(se.isMesh||se.isPoints||se.isLine||se.isSprite))return;let Ge=se.material;if(Ge)if(Array.isArray(Ge))for(let tt=0;tt<Ge.length;tt++){let We=Ge[tt];Y(We,oe,z,se),ee.add(We)}else Y(Ge,oe,z,se),ee.add(Ge)}),b=E.pop(),U!==null&&U.renderEnd(),ee},this.compileAsync=function(C,z,oe=null){let ee=this.compile(C,z,oe);return new Promise(se=>{function Ge(){if(ee.forEach(function(tt){let Ee=Je.get(tt).currentProgram;(Ee===void 0||Ee.isReady())&&ee.delete(tt)}),ee.size===0){se(C);return}setTimeout(Ge,10)}ut.get("KHR_parallel_shader_compile")!==null?Ge():setTimeout(Ge,10)})};let ve=null;function ae(C){ve&&ve(C)}function De(){le.stop()}function Ye(){le.start()}let le=new D0;le.setAnimationLoop(ae),typeof self<"u"&&le.setContext(self),this.setAnimationLoop=function(C){ve=C,Re.setAnimationLoop(C),C===null?le.stop():le.start()},Re.addEventListener("sessionstart",De),Re.addEventListener("sessionend",Ye),this.render=function(C,z){if(z!==void 0&&z.isCamera!==!0){It("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(O===!0)return;U!==null&&U.renderStart(C,z);let oe=Re.enabled===!0&&Re.isPresenting===!0,ee=A!==null&&(J===null||oe)&&A.begin(I,J);if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),Re.enabled===!0&&Re.isPresenting===!0&&(A===null||A.isCompositing()===!1)&&(Re.cameraAutoUpdate===!0&&Re.updateCamera(z),z=Re.getCamera()),C.isScene===!0&&C.onBeforeRender(I,C,z,J),b=ie.get(C,E.length),b.init(z),b.state.textureUnits=Ce.getTextureUnits(),E.push(b),Oe.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),z.isArrayCamera?Rt.setFromArrayCamera(z):ze.setFromProjectionMatrix(Oe,qi,z.reversedDepth),Vt=this.localClippingEnabled,gt=he.init(this.clippingPlanes,Vt),M=Be.get(C,m.length),M.init(),m.push(M),this.info.render.frame++,Re.enabled===!0&&Re.isPresenting===!0){let tt=I.xr.getDepthSensingMesh();tt!==null&&de(tt,z,-1/0,I.sortObjects)}de(C,z,0,I.sortObjects),M.finish(),U!==null&&U.updateLights(b.state.lightsArray),I.sortObjects===!0&&M.sort(x,xe),pt=Re.enabled===!1||Re.isPresenting===!1||Re.hasDepthSensing()===!1,pt&&qe.addToRenderList(M,C),this.info.autoReset===!0&&this.info.reset(),gt===!0&&he.beginShadows();let se=b.state.shadowsArray;if(Ne.render(se,C,z),gt===!0&&he.endShadows(),(ee&&A.hasRenderPass())===!1){let tt=M.opaque,We=M.transmissive;if(b.setupLights(),z.isArrayCamera){let Ee=z.cameras;if(We.length>0)for(let Ve=0,et=Ee.length;Ve<et;Ve++){let Ft=Ee[Ve];He(tt,We,C,Ft)}pt&&qe.render(C);for(let Ve=0,et=Ee.length;Ve<et;Ve++){let Ft=Ee[Ve];nt(M,C,Ft,Ft.viewport)}}else We.length>0&&He(tt,We,C,z),pt&&qe.render(C),nt(M,C,z)}J!==null&&B===0&&(Ce.updateMultisampleRenderTarget(J),Ce.updateRenderTargetMipmap(J)),ee&&A.end(I),C.isScene===!0&&C.onAfterRender(I,C,z),Pe.resetDefaultState(),X=-1,G=null,E.pop(),E.length>0?(b=E[E.length-1],Ce.setTextureUnits(b.state.textureUnits),gt===!0&&he.setGlobalState(I.clippingPlanes,b.state.camera)):b=null,m.pop(),m.length>0?M=m[m.length-1]:M=null,U!==null&&U.renderEnd()};function de(C,z,oe,ee){if(C.visible===!1)return;if(C.layers.test(z.layers)){if(C.isGroup)oe=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(z);else if(C.isLight)b.pushLight(C),C.castShadow&&b.pushShadow(C);else if(C.isSprite){let tt=z.isArrayCamera?Rt:ze;if(!C.frustumCulled||C.intersectsFrustum(tt)){ee&&Qe.setFromMatrixPosition(C.matrixWorld).applyMatrix4(Oe);let We=te.update(C),Ee=C.material;Ee.visible&&M.push(C,We,Ee,oe,Qe.z,null,z)}}else if(C.isMesh||C.isLine||C.isPoints){let tt=z.isArrayCamera?Rt:ze;if(!C.frustumCulled||C.intersectsFrustum(tt)){let We=te.update(C),Ee=C.material;if(ee&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),Qe.copy(C.boundingSphere.center)):(We.boundingSphere===null&&We.computeBoundingSphere(),Qe.copy(We.boundingSphere.center)),Qe.applyMatrix4(C.matrixWorld).applyMatrix4(Oe)),Array.isArray(Ee)){let Ve=We.groups;for(let et=0,Ft=Ve.length;et<Ft;et++){let dt=Ve[et],at=Ee[dt.materialIndex];at&&at.visible&&M.push(C,We,at,oe,Qe.z,dt,z)}}else Ee.visible&&M.push(C,We,Ee,oe,Qe.z,null,z)}}}let Ge=C.children;for(let tt=0,We=Ge.length;tt<We;tt++)de(Ge[tt],z,oe,ee)}function nt(C,z,oe,ee){let{opaque:se,transmissive:Ge,transparent:tt}=C;b.setupLightsView(oe),gt===!0&&he.setGlobalState(I.clippingPlanes,oe),ee&&be.viewport(ce.copy(ee)),se.length>0&&st(se,z,oe),Ge.length>0&&st(Ge,z,oe),tt.length>0&&st(tt,z,oe),be.buffers.depth.setTest(!0),be.buffers.depth.setMask(!0),be.buffers.color.setMask(!0),be.setPolygonOffset(!1)}function He(C,z,oe,ee){if((oe.isScene===!0?oe.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[ee.id]===void 0){let dt=ut.has("EXT_color_buffer_half_float")||ut.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[ee.id]=new _i(1,1,{generateMipmaps:!0,type:dt?ss:Ui,minFilter:Ss,samples:Math.max(4,Tt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Qt.workingColorSpace})}let Ge=b.state.transmissionRenderTarget[ee.id],tt=ee.viewport||ce;Ge.setSize(tt.z*I.transmissionResolutionScale,tt.w*I.transmissionResolutionScale);let We=I.getRenderTarget(),Ee=I.getActiveCubeFace(),Ve=I.getActiveMipmapLevel();I.setRenderTarget(Ge),I.getClearColor(K),we=I.getClearAlpha(),we<1&&I.setClearColor(16777215,.5),I.clear(),pt&&qe.render(oe);let et=I.toneMapping;I.toneMapping=Ms;let Ft=ee.viewport;if(ee.viewport!==void 0&&(ee.viewport=void 0),b.setupLightsView(ee),gt===!0&&he.setGlobalState(I.clippingPlanes,ee),st(C,oe,ee),Ce.updateMultisampleRenderTarget(Ge),Ce.updateRenderTargetMipmap(Ge),ut.has("WEBGL_multisampled_render_to_texture")===!1){let dt=!1;for(let at=0,Kt=z.length;at<Kt;at++){let fn=z[at],{object:pn,geometry:xt,material:lt,group:ni}=fn;if(lt.side===ys&&pn.layers.test(ee.layers)){let on=lt.side;lt.side=oi,lt.needsUpdate=!0,yt(pn,oe,ee,xt,lt,ni),lt.side=on,lt.needsUpdate=!0,dt=!0}}dt===!0&&(Ce.updateMultisampleRenderTarget(Ge),Ce.updateRenderTargetMipmap(Ge))}I.setRenderTarget(We,Ee,Ve),I.setClearColor(K,we),Ft!==void 0&&(ee.viewport=Ft),I.toneMapping=et}function st(C,z,oe){let ee=z.isScene===!0?z.overrideMaterial:null;for(let se=0,Ge=C.length;se<Ge;se++){let tt=C[se],{object:We,geometry:Ee,group:Ve}=tt,et=tt.material;et.allowOverride===!0&&ee!==null&&(et=ee),We.layers.test(oe.layers)&&yt(We,z,oe,Ee,et,Ve)}}function yt(C,z,oe,ee,se,Ge){U!==null&&se.isNodeMaterial&&U.setObject(C,se),C.onBeforeRender(I,z,oe,ee,se,Ge),C.modelViewMatrix.multiplyMatrices(oe.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),se.onBeforeRender(I,z,oe,ee,C,Ge),se.transparent===!0&&se.side===ys&&se.forceSinglePass===!1?(se.side=oi,se.needsUpdate=!0,I.renderBufferDirect(oe,z,ee,se,C,Ge),se.side=ur,se.needsUpdate=!0,I.renderBufferDirect(oe,z,ee,se,C,Ge),se.side=ys):I.renderBufferDirect(oe,z,ee,se,C,Ge),C.onAfterRender(I,z,oe,ee,se,Ge)}function Yt(C){let z=0;for(let oe of C)oe.texture!==null&&z++;return z}function tn(C,z,oe){z.isScene!==!0&&(z=Ze);let ee=Je.get(C),se=b.state.lights,Ge=b.state.shadowsArray,tt=se.state.version,We=re.getParameters(C,se.state,Ge,z,oe,b.state.lightProbeGridArray),Ee=re.getProgramCacheKey(We),Ve=ee.programs;ee.environment=C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial?z.environment:null,ee.fog=z.fog;let et=C.isMeshStandardMaterial||C.isMeshLambertMaterial&&!C.envMap||C.isMeshPhongMaterial&&!C.envMap;ee.envMap=D.get(C.envMap||ee.environment,et),ee.envMapRotation=ee.environment!==null&&C.envMap===null?z.environmentRotation:C.envMapRotation,Ve===void 0&&(C.addEventListener("dispose",P),Ve=new Map,ee.programs=Ve,ee.programVariants=new Map);let Ft=Ve.get(Ee);if(Ft!==void 0){if(ee.currentProgram===Ft&&ee.lightsStateVersion===tt)return kt(C,We),Ft}else We.uniforms=re.getUniforms(C),U!==null&&C.isNodeMaterial&&U.build(C,oe,We),C.onBeforeCompile(We,I),Ft=re.acquireProgram(We,Ee),Ve.set(Ee,Ft),ee.uniforms=We.uniforms;let dt=ee.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(dt.clippingPlanes=he.uniform),kt(C,We),ee.needsLights=hn(C),ee.lightsStateVersion=tt,ee.needsLights&&(dt.ambientLightColor.value=se.state.ambient,dt.sunLights.value=se.state.sun,dt.sunLightShadows.value=se.state.sunShadow,dt.directionalLights.value=se.state.directional,dt.directionalLightShadows.value=se.state.directionalShadow,dt.spotLights.value=se.state.spot,dt.spotLightShadows.value=se.state.spotShadow,dt.rectAreaLights.value=se.state.rectArea,dt.ltc_1.value=se.state.rectAreaLTC1,dt.ltc_2.value=se.state.rectAreaLTC2,dt.pointLights.value=se.state.point,dt.pointLightShadows.value=se.state.pointShadow,dt.hemisphereLights.value=se.state.hemi,dt.sunShadowMatrix.value=se.state.sunShadowMatrix,dt.sunShadowCascade.value=se.state.sunShadowCascade,dt.directionalShadowMatrix.value=se.state.directionalShadowMatrix,dt.spotLightMatrix.value=se.state.spotLightMatrix,dt.spotLightMap.value=se.state.spotLightMap,dt.pointShadowMatrix.value=se.state.pointShadowMatrix),ee.numLightProbeGrids=Yt(b.state.lightProbeGridArray),ee.currentProgram=Ft,ee.uniformsList=null,Ft}function Ht(C,z,oe,ee,se){let Ge=Je.get(C),tt=Ge.currentProgram.id+","+ee+","+se,We=Ge.programVariants.get(tt);return We===void 0?(We=tn(C,z,oe),Ge.programVariants.set(tt,We)):(Ge.currentProgram=We,Ge.uniformsList=null,Ge.outputColorSpace=ee,Ge.toneMapping=se),We}function Ct(C){if(C.uniformsList===null){let z=C.currentProgram.getUniforms();C.uniformsList=Zo.seqWithValue(z.seq,C.uniforms)}return C.uniformsList}function kt(C,z){let oe=Je.get(C);oe.outputColorSpace=z.outputColorSpace,oe.batching=z.batching,oe.batchingColor=z.batchingColor,oe.instancing=z.instancing,oe.instancingColor=z.instancingColor,oe.instancingMorph=z.instancingMorph,oe.skinning=z.skinning,oe.morphTargets=z.morphTargets,oe.morphNormals=z.morphNormals,oe.morphColors=z.morphColors,oe.morphTargetsCount=z.morphTargetsCount,oe.numClippingPlanes=z.numClippingPlanes,oe.numIntersection=z.numClipIntersection,oe.vertexAlphas=z.vertexAlphas,oe.vertexTangents=z.vertexTangents,oe.toneMapping=z.toneMapping}function Zt(C,z,oe,ee,se){z.isScene!==!0&&(z=Ze),Ce.resetTextureUnits();let Ge=z.fog,tt=ee.isMeshStandardMaterial||ee.isMeshLambertMaterial||ee.isMeshPhongMaterial?z.environment:null,We=J===null?I.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:Qt.workingColorSpace,Ee=ee.isMeshStandardMaterial||ee.isMeshLambertMaterial&&!ee.envMap||ee.isMeshPhongMaterial&&!ee.envMap,Ve=D.get(ee.envMap||tt,Ee),et=ee.vertexColors===!0&&!!oe.attributes.color&&oe.attributes.color.itemSize===4,Ft=!!oe.attributes.tangent&&(!!ee.normalMap||ee.anisotropy>0),dt=!!oe.morphAttributes.position,at=!!oe.morphAttributes.normal,Kt=!!oe.morphAttributes.color,fn=Ms;ee.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(fn=I.toneMapping);let pn=oe.morphAttributes.position||oe.morphAttributes.normal||oe.morphAttributes.color,xt=pn!==void 0?pn.length:0,lt=Je.get(ee),ni=b.state.lights;if(gt===!0&&(Vt===!0||C!==G)){let yn=C===G&&ee.id===X;he.setState(ee,C,yn)}let on=!1,Us=!1;ee.version===lt.__version?lt.needsLights&&lt.lightsStateVersion!==ni.state.version||se.isBatchedMesh&&lt.batching===!1||!se.isBatchedMesh&&lt.batching===!0||se.isBatchedMesh&&lt.batchingColor===!0&&se._colorsTexture===null||se.isBatchedMesh&&lt.batchingColor===!1&&se._colorsTexture!==null||se.isInstancedMesh&&lt.instancing===!1||!se.isInstancedMesh&&lt.instancing===!0||se.isSkinnedMesh&&lt.skinning===!1||!se.isSkinnedMesh&&lt.skinning===!0||se.isInstancedMesh&&lt.instancingColor===!0&&se.instanceColor===null||se.isInstancedMesh&&lt.instancingColor===!1&&se.instanceColor!==null||se.isInstancedMesh&&lt.instancingMorph===!0&&se.morphTexture===null||se.isInstancedMesh&&lt.instancingMorph===!1&&se.morphTexture!==null||lt.envMap!==Ve||ee.fog===!0&&lt.fog!==Ge||lt.numClippingPlanes!==void 0&&(lt.numClippingPlanes!==he.numPlanes||lt.numIntersection!==he.numIntersection)||lt.vertexAlphas!==et||lt.vertexTangents!==Ft||lt.morphTargets!==dt||lt.morphNormals!==at||lt.morphColors!==Kt||lt.morphTargetsCount!==xt||lt.numLightProbeGrids!==Yt(b.state.lightProbeGridArray)?on=!0:(lt.outputColorSpace!==We||lt.toneMapping!==fn)&&(Us=!0):(on=!0,lt.__version=ee.version);let In=lt.currentProgram;(on===!0||Us===!0)&&(In=Us===!0?Ht(ee,z,se,We,fn):tn(ee,z,se),U&&ee.isNodeMaterial&&U.onUpdateProgram(ee,In,lt));let go=!1,ii=!1,Tn=!1,nn=In.getUniforms(),An=lt.uniforms;if(be.useProgram(In.program)&&(go=!0,ii=!0,Tn=!0),ee.id!==X&&(X=ee.id,ii=!0),go||G!==C){be.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),nn.setValue(W,"projectionMatrix",C.projectionMatrix),nn.setValue(W,"viewMatrix",C.matrixWorldInverse);let Xt=nn.map.cameraPosition;Xt!==void 0&&Xt.setValue(W,_e.setFromMatrixPosition(C.matrixWorld)),Tt.logarithmicDepthBuffer&&nn.setValue(W,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(ee.isMeshPhongMaterial||ee.isMeshToonMaterial||ee.isMeshLambertMaterial||ee.isMeshBasicMaterial||ee.isMeshStandardMaterial||ee.isShaderMaterial)&&nn.setValue(W,"isOrthographic",C.isOrthographicCamera===!0),G!==C&&(G=C,ii=!0,Tn=!0)}if(lt.needsLights&&(ni.state.sunShadowMap.length>0&&nn.setValue(W,"sunShadowMap",ni.state.sunShadowMap,Ce),ni.state.directionalShadowMap.length>0&&nn.setValue(W,"directionalShadowMap",ni.state.directionalShadowMap,Ce),ni.state.spotShadowMap.length>0&&nn.setValue(W,"spotShadowMap",ni.state.spotShadowMap,Ce),ni.state.pointShadowMap.length>0&&nn.setValue(W,"pointShadowMap",ni.state.pointShadowMap,Ce)),se.isSkinnedMesh){nn.setOptional(W,se,"bindMatrix"),nn.setOptional(W,se,"bindMatrixInverse");let yn=se.skeleton;yn&&(yn.boneTexture===null&&yn.computeBoneTexture(),nn.setValue(W,"boneTexture",yn.boneTexture,Ce))}se.isBatchedMesh&&(nn.setOptional(W,se,"batchingTexture"),nn.setValue(W,"batchingTexture",se._matricesTexture,Ce),nn.setOptional(W,se,"batchingIdTexture"),nn.setValue(W,"batchingIdTexture",se._indirectTexture,Ce),nn.setOptional(W,se,"batchingColorTexture"),se._colorsTexture!==null&&nn.setValue(W,"batchingColorTexture",se._colorsTexture,Ce));let Mi=oe.morphAttributes;if((Mi.position!==void 0||Mi.normal!==void 0||Mi.color!==void 0)&&k.update(se,oe,In),(ii||lt.receiveShadow!==se.receiveShadow)&&(lt.receiveShadow=se.receiveShadow,nn.setValue(W,"receiveShadow",se.receiveShadow)),(ee.isMeshStandardMaterial||ee.isMeshLambertMaterial||ee.isMeshPhongMaterial)&&ee.envMap===null&&z.environment!==null&&(An.envMapIntensity.value=z.environmentIntensity),An.dfgLUT!==void 0&&(An.dfgLUT.value=W1()),ii){if(nn.setValue(W,"toneMappingExposure",I.toneMappingExposure),lt.needsLights&&Jt(An,Tn),Ge&&ee.fog===!0&&Ie.refreshFogUniforms(An,Ge),Ie.refreshMaterialUniforms(An,ee,Q,Fe,b.state.transmissionRenderTarget[C.id]),lt.needsLights&&lt.numLightProbeGrids>0){let yn=S,Xt=0;for(let jn of b.state.lightProbeGridArray)jn.texture!==null&&(yn.textures[Xt]=jn.texture,yn.min[Xt]=jn.boundingBox.min,yn.max[Xt]=jn.boundingBox.max,yn.resolution[Xt]=jn.resolution,yn.intensity[Xt]=jn.intensity,Xt++);for(let jn in yn)yn[jn].length=Xt;An.probesSH.value=yn.textures,An.probesMin.value=yn.min,An.probesMax.value=yn.max,An.probesResolution.value=yn.resolution,An.probesIntensity.value=yn.intensity}Zo.upload(W,Ct(lt),An,Ce)}if(ee.isShaderMaterial&&ee.uniformsNeedUpdate===!0&&(Zo.upload(W,Ct(lt),An,Ce),ee.uniformsNeedUpdate=!1),ee.isSpriteMaterial&&nn.setValue(W,"center",se.center),nn.setValue(W,"modelViewMatrix",se.modelViewMatrix),nn.setValue(W,"normalMatrix",se.normalMatrix),nn.setValue(W,"modelMatrix",se.matrixWorld),ee.uniformsGroups!==void 0){let yn=ee.uniformsGroups;for(let Xt=0,jn=yn.length;Xt<jn;Xt++){let cs=yn[Xt];ke.update(cs,In),ke.bind(cs,In)}}return In}function Jt(C,z){C.ambientLightColor.needsUpdate=z,C.sunLights.needsUpdate=z,C.sunLightShadows.needsUpdate=z,C.directionalLights.needsUpdate=z,C.directionalLightShadows.needsUpdate=z,C.pointLights.needsUpdate=z,C.pointLightShadows.needsUpdate=z,C.spotLights.needsUpdate=z,C.spotLightShadows.needsUpdate=z,C.rectAreaLights.needsUpdate=z,C.hemisphereLights.needsUpdate=z}function hn(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return q},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return J},this.setRenderTargetTextures=function(C,z,oe){let ee=Je.get(C);ee.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,ee.__autoAllocateDepthBuffer===!1&&(ee.__useRenderToTexture=!1),Je.get(C.texture).__webglTexture=z,Je.get(C.depthTexture).__webglTexture=ee.__autoAllocateDepthBuffer?void 0:oe,ee.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,z){let oe=Je.get(C);oe.__webglFramebuffer=z,oe.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(C,z=0,oe=0){J=C,q=z,B=oe;let ee=null,se=!1,Ge=!1;if(C){let We=Je.get(C);if(We.__useDefaultFramebuffer!==void 0){be.bindFramebuffer(W.FRAMEBUFFER,We.__webglFramebuffer),ce.copy(C.viewport),fe.copy(C.scissor),Se=C.scissorTest,be.viewport(ce),be.scissor(fe),be.setScissorTest(Se),X=-1;return}else if(We.__webglFramebuffer===void 0)Ce.setupRenderTarget(C);else if(We.__hasExternalTextures)Ce.rebindTextures(C,Je.get(C.texture).__webglTexture,Je.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let et=C.depthTexture;if(We.__boundDepthTexture!==et){if(et!==null&&Je.has(et)&&(C.width!==et.image.width||C.height!==et.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ce.setupDepthRenderbuffer(C)}}let Ee=C.texture;(Ee.isData3DTexture||Ee.isDataArrayTexture||Ee.isCompressedArrayTexture)&&(Ge=!0);let Ve=Je.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Ve[z])?ee=Ve[z][oe]:ee=Ve[z],se=!0):C.samples>0&&Ce.useMultisampledRTT(C)===!1?ee=Je.get(C).__webglMultisampledFramebuffer:Array.isArray(Ve)?ee=Ve[oe]:ee=Ve,ce.copy(C.viewport),fe.copy(C.scissor),Se=C.scissorTest}else ce.copy(pe).multiplyScalar(Q).round(),fe.copy(Ae).multiplyScalar(Q).round(),Se=ye;if(oe!==0&&(ee=L),be.bindFramebuffer(W.FRAMEBUFFER,ee)&&be.drawBuffers(C,ee),be.viewport(ce),be.scissor(fe),be.setScissorTest(Se),se){let We=Je.get(C.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_CUBE_MAP_POSITIVE_X+z,We.__webglTexture,oe)}else if(Ge){let We=z;for(let Ee=0;Ee<C.textures.length;Ee++){let Ve=Je.get(C.textures[Ee]);W.framebufferTextureLayer(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0+Ee,Ve.__webglTexture,oe,We)}}else if(C!==null&&oe!==0){let We=Je.get(C.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,We.__webglTexture,oe)}X=-1};function gi(C){let z=Je.get(C);return(z.__readFormat!==C.format||z.__readType!==C.type)&&(z.__readFormat=C.format,z.__readType=C.type,z.__formatReadable=Tt.textureFormatReadable(C.format),z.__typeReadable=Tt.textureTypeReadable(C.type)),z}this.readRenderTargetPixels=function(C,z,oe,ee,se,Ge,tt,We=0){if(!(C&&C.isWebGLRenderTarget)){It("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ee=Je.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&tt!==void 0&&(Ee=Ee[tt]),Array.isArray(Ee)&&(Ee=Ee[0]),Ee){let Ve=be.getBoundFramebuffer(W.READ_FRAMEBUFFER);be.bindFramebuffer(W.READ_FRAMEBUFFER,Ee);try{let et=C.textures[We],Ft=et.format,dt=et.type;C.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+We);let at=gi(et);if(at.__formatReadable===!1){It("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(at.__typeReadable===!1){It("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=C.width-ee&&oe>=0&&oe<=C.height-se&&W.readPixels(z,oe,ee,se,Le.convert(Ft),Le.convert(dt),Ge)}finally{be.bindFramebuffer(W.READ_FRAMEBUFFER,Ve)}}},this.readRenderTargetPixelsAsync=async function(C,z,oe,ee,se,Ge,tt,We=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ee=Je.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&tt!==void 0&&(Ee=Ee[tt]),Array.isArray(Ee)&&(Ee=Ee[0]),Ee)if(z>=0&&z<=C.width-ee&&oe>=0&&oe<=C.height-se){let Ve=be.getBoundFramebuffer(W.READ_FRAMEBUFFER);be.bindFramebuffer(W.READ_FRAMEBUFFER,Ee);let et=C.textures[We],Ft=et.format,dt=et.type;C.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+We);let at=gi(et);if(at.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(at.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Kt=W.createBuffer();W.bindBuffer(W.PIXEL_PACK_BUFFER,Kt),W.bufferData(W.PIXEL_PACK_BUFFER,Ge.byteLength,W.STREAM_READ),W.readPixels(z,oe,ee,se,Le.convert(Ft),Le.convert(dt),0),W.bindBuffer(W.PIXEL_PACK_BUFFER,null),be.bindFramebuffer(W.READ_FRAMEBUFFER,Ve);let fn=W.fenceSync(W.SYNC_GPU_COMMANDS_COMPLETE,0);return W.flush(),await o0(W,fn,4),W.bindBuffer(W.PIXEL_PACK_BUFFER,Kt),W.getBufferSubData(W.PIXEL_PACK_BUFFER,0,Ge),W.bindBuffer(W.PIXEL_PACK_BUFFER,null),W.deleteBuffer(Kt),W.deleteSync(fn),Ge}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,z=null,oe=0){let ee=Math.pow(2,-oe),se=Math.floor(C.image.width*ee),Ge=Math.floor(C.image.height*ee),tt=z!==null?z.x:0,We=z!==null?z.y:0;Ce.setTexture2D(C,0),be.activeTexture(W.TEXTURE0),W.copyTexSubImage2D(W.TEXTURE_2D,oe,0,0,tt,We,se,Ge),be.unbindTexture()},this.copyTextureToTexture=function(C,z,oe=null,ee=null,se=0,Ge=0){let tt,We,Ee,Ve,et,Ft,dt,at,Kt,fn=C.isCompressedTexture?C.mipmaps[Ge]:C.image;if(oe!==null)tt=oe.max.x-oe.min.x,We=oe.max.y-oe.min.y,Ee=oe.isBox3?oe.max.z-oe.min.z:1,Ve=oe.min.x,et=oe.min.y,Ft=oe.isBox3?oe.min.z:0;else{let nn=Math.pow(2,-se);tt=Math.floor(C.width*nn),We=Math.floor(C.height*nn),C.isDataArrayTexture?Ee=fn.depth:C.isData3DTexture?Ee=Math.floor(fn.depth*nn):Ee=1,Ve=0,et=0,Ft=0}ee!==null?(dt=ee.x,at=ee.y,Kt=ee.z):(dt=0,at=0,Kt=0);let pn=Le.convert(z.format),xt=Le.convert(z.type),lt;z.isData3DTexture?(Ce.setTexture3D(z,0),lt=W.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(Ce.setTexture2DArray(z,0),lt=W.TEXTURE_2D_ARRAY):(Ce.setTexture2D(z,0),lt=W.TEXTURE_2D),be.activeTexture(W.TEXTURE0),be.pixelStorei(W.UNPACK_FLIP_Y_WEBGL,z.flipY),be.pixelStorei(W.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),be.pixelStorei(W.UNPACK_ALIGNMENT,z.unpackAlignment);let ni=be.getParameter(W.UNPACK_ROW_LENGTH),on=be.getParameter(W.UNPACK_IMAGE_HEIGHT),Us=be.getParameter(W.UNPACK_SKIP_PIXELS),In=be.getParameter(W.UNPACK_SKIP_ROWS),go=be.getParameter(W.UNPACK_SKIP_IMAGES);be.pixelStorei(W.UNPACK_ROW_LENGTH,fn.width),be.pixelStorei(W.UNPACK_IMAGE_HEIGHT,fn.height),be.pixelStorei(W.UNPACK_SKIP_PIXELS,Ve),be.pixelStorei(W.UNPACK_SKIP_ROWS,et),be.pixelStorei(W.UNPACK_SKIP_IMAGES,Ft);let ii=C.isDataArrayTexture||C.isData3DTexture,Tn=z.isDataArrayTexture||z.isData3DTexture;if(C.isDepthTexture){let nn=Je.get(C),An=Je.get(z),Mi=Je.get(nn.__renderTarget),yn=Je.get(An.__renderTarget);be.bindFramebuffer(W.READ_FRAMEBUFFER,Mi.__webglFramebuffer),be.bindFramebuffer(W.DRAW_FRAMEBUFFER,yn.__webglFramebuffer);for(let Xt=0;Xt<Ee;Xt++)ii&&(W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Je.get(C).__webglTexture,se,Ft+Xt),W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Je.get(z).__webglTexture,Ge,Kt+Xt)),W.blitFramebuffer(Ve,et,Ve+tt,et+We,dt,at,dt+tt,at+We,W.DEPTH_BUFFER_BIT,W.NEAREST);be.bindFramebuffer(W.READ_FRAMEBUFFER,null),be.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else if(se!==0||C.isRenderTargetTexture||Je.has(C)){let nn=Je.get(C),An=Je.get(z);be.bindFramebuffer(W.READ_FRAMEBUFFER,N),be.bindFramebuffer(W.DRAW_FRAMEBUFFER,F);for(let Mi=0;Mi<Ee;Mi++)ii?W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,nn.__webglTexture,se,Ft+Mi):W.framebufferTexture2D(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,nn.__webglTexture,se),Tn?W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,An.__webglTexture,Ge,Kt+Mi):W.framebufferTexture2D(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,An.__webglTexture,Ge),se!==0?W.blitFramebuffer(Ve,et,Ve+tt,et+We,dt,at,dt+tt,at+We,W.COLOR_BUFFER_BIT,W.NEAREST):Tn?W.copyTexSubImage3D(lt,Ge,dt,at,Kt+Mi,Ve,et,tt,We):W.copyTexSubImage2D(lt,Ge,dt,at,Ve,et,tt,We);be.bindFramebuffer(W.READ_FRAMEBUFFER,null),be.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else Tn?C.isDataTexture||C.isData3DTexture?W.texSubImage3D(lt,Ge,dt,at,Kt,tt,We,Ee,pn,xt,fn.data):z.isCompressedArrayTexture?W.compressedTexSubImage3D(lt,Ge,dt,at,Kt,fn.width,fn.height,Ee,pn,fn.data):W.texSubImage3D(lt,Ge,dt,at,Kt,tt,We,Ee,pn,xt,fn):C.isDataTexture?W.texSubImage2D(W.TEXTURE_2D,Ge,dt,at,tt,We,pn,xt,fn.data):C.isCompressedTexture?W.compressedTexSubImage2D(W.TEXTURE_2D,Ge,dt,at,fn.width,fn.height,pn,fn.data):W.texSubImage2D(W.TEXTURE_2D,Ge,dt,at,tt,We,pn,xt,fn);be.pixelStorei(W.UNPACK_ROW_LENGTH,ni),be.pixelStorei(W.UNPACK_IMAGE_HEIGHT,on),be.pixelStorei(W.UNPACK_SKIP_PIXELS,Us),be.pixelStorei(W.UNPACK_SKIP_ROWS,In),be.pixelStorei(W.UNPACK_SKIP_IMAGES,go),Ge===0&&z.generateMipmaps===!0&&z.mipmapsAutoUpdate===!0&&W.generateMipmap(lt),be.unbindTexture()},this.initRenderTarget=function(C){Je.get(C).__webglFramebuffer===void 0&&Ce.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?Ce.setTextureCube(C,0):C.isData3DTexture?Ce.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?Ce.setTexture2DArray(C,0):Ce.setTexture2D(C,0),be.unbindTexture()},this.resetState=function(){q=0,B=0,J=null,be.reset(),Pe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return qi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Qt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Qt._getUnpackColorSpace()}};var Pn=[.6101936608636911,.7086119932610606,.3543059966305303],W0=[[-.93,.52,-1.78],[.93,.52,-1.78],[-.93,.52,1.28],[.93,.52,1.28]],Nu=[-.42,1.06,1.3],Xs={ute:5.2,gum1:11,gum2:11,gum3:8,spinifex:1.7,rock1:1.9,rock2:1.9,mound:3.4,dune:14},ja={dinoRight:12,dinoLeft:12,stall:6,chest:4,ride:5.2},Uu={daisy:12.5,bloom:10.5,tulip:10,wattle:12,brush:12,toadstool:6,tuft:5,clover:3.2,ladybird:2,can:9,snapPot:8.5},el={fig:14,fanpalm:12,treefern:8.5,bigleaf:5,fern:2.6,hibiscus:4,scute:2.8,walker:9,crocFace:24},X0=[2.073639537722758,-2.073639537722758],q0={dino:[0,.44,.2],pack:[0,.74,.2],cape:[0,.96,.17],roo:[0,.42,.18],cat:[0,.42,.2],shark:[0,.52,.18]},Ts={teal:"#189a93",alloy:"#c3c3d2",dark:"#2f2a48",tyre:"#37303a",hub:"#e9e4ec",red:"#ea2a20",cream:"#f6ecdd",seat:"#8a5a3c",shirt:"#dd2f26",navy:"#2c2f5c",skin:"#f3b48e",cheek:"#ee8a76",hair:"#5d3520",hat:"#a96a35",band:"#4a2c1c",yellow:"#f4bd1e",gold:"#f7bb1c",goldDeep:"#d98f0c",black:"#1d1820",bark:"#f0dcc0",barkPink:"#d9a583",leaf:"#7f9f4c",leafCool:"#8aa86a",dino:"#6fae45",dinoDark:"#4b8f3a",dinoBelly:"#a9cf6d",shark:"#74808f",wood:"#9a5a2c",woodDark:"#7c4522",pink:"#f27fb2",purple:"#9b6bd3",blue:"#4b9be0",tongue:"#ec7f8c",spin:"#cdb552",spinTip:"#e6d58a",rock:"#efb888",rockRed:"#cf6a43",mound:"#c9592f",hill:"#e0704a",hillFar:"#df7f58",hillPale:"#ec8d5e",sand:"#ff9d5c",sandDeep:"#f58c4e",cloud:"#fbe0cc",orange:"#f58a1f",cape:"#ff9a1c",tray:"#c3c3d1",suitWhite:"#eceef3",steel:"#b4bece",steelDark:"#8490a6",hero:"#7b4fc6",heroTrim:"#ffb21e",roo:"#b87a45",rooLight:"#eccb9c",cowHat:"#d8a05a",felt:"#c39d72",plait:"#5a3a26",vest:"#7a4526",denim:"#4a78b8",fire:"#e2a52a",fireBand:"#f1f4d8",helmet:"#df3324",robe:"#5546b4",cat:"#f486b8",catTrim:"#a472dc",sharkSkin:"#75869a",sharkBelly:"#eaf0f5",spike:"#f7c52c",pirate:"#342c44",stripe:"#d8342c",boot:"#5b3a24",cuff:"#8a5a34",skirt:"#f58cc0",shoe:"#8e63cf",tie:"#ff6fae",sock:"#fbf3e4",leather:"#6b4128",kerchief:"#d93a2c",panel:"#8d98ab",button:"#3d8fe0",wicker:"#d9a04e",wickerDark:"#a96a2e",blanket:"#189a94",rope:"#6b4129",tan:"#c98647",tanLight:"#f0cfa0",nose:"#2a2026",bandana:"#dd3226",duck:"#ffcb1f",beak:"#f5821e",surf:"#fbeedb",surfPink:"#f27fb3",surfBlue:"#4b9be1",teddy:"#a8713f",teddyLight:"#dfb27c",horn:"#f3e3c4",hornTip:"#5b4436",tabby:"#ee9238",tabbyDark:"#b85f1c",rocket:"#e23a2d",flameOut:"#ff8a1c",flameIn:"#ffd23c",frame:"#f27fb4",lens:"#241c2c",gift:"#8f5fd6",ribbon:"#ffc928",jar:"#a9d8e6",jarRim:"#6fb4cc",bread:"#f6dfb2",crust:"#c9843f",snag:"#a4502b",sauce:"#d92b20",fish:"#ff8f3a",fishFin:"#f4682a",stem:"#74ab3c",stemDark:"#4f8c34",leafy:"#86bf48",petalWhite:"#fbf3e8",petal:"#f37fb4",tulip:"#ea4a5e",wattle:"#ffcd2a",wattleLeaf:"#86a86c",brush:"#df2a3b",brushTip:"#ffb84a",toad:"#e2382d",stalk:"#f3e4cc",blade:"#6fb23f",bladeTip:"#b7dc66",tin:"#4aa3cc",tinRim:"#9ad4e8",terra:"#c9683c",terraRim:"#dc8150",soil:"#5b3b2b",snap:"#64b53d",snapDark:"#3f8e37",snapPink:"#f0638e",bee:"#ffc41f",beeDark:"#3b2a31",wing:"#e2f1f6",grub:"#9ad14d",grubFoot:"#f5a42d",jungle:"#46a04a",jungleVein:"#8fcf62",picket:"#f8efe1",flutter:"#f58cc2",croc:"#6fa552",crocDark:"#3f7d49",crocPale:"#b9d27e",bark2:"#94604f",bark2Pale:"#bd8465",canopy:"#2f9d62",canopyLight:"#6cc258",palm:"#3fb163",palmDark:"#1f8157",frond:"#7ccb52",frondDark:"#2f9455",vine:"#4c9b45",hib:"#ff7fbe",hibDeep:"#d8488f",moon:"#fbe7ae",moonDent:"#c9a570",moonPink:"#ff9db6",ink:"#3b2a4a",star:"#ffe27a",eyeGold:"#ffc936",iris:"#58c27a",wool:"#fbf4e6",woolDark:"#4a3a44",gust:"#e4eefb",zed:"#f2ecff"};var Yr=i=>{let e=[1,3,5].map(t=>parseInt(i.slice(t,t+2),16)/255);return new ne(e[0]*e[0],e[1]*e[1],e[2]*e[2])};var tl=new ne(Math.sin(1.08),.1,-Math.cos(1.08)).normalize(),X1="#f2b067",xn=(...i)=>new ne(...i),Bi=[{sky:[xn(.957,.694,.396),xn(.892,.7,.462),xn(.725,.69,.625),xn(.44,.655,.735),xn(.285,.615,.755),xn(1,.885,.63)],light:{uSunC:xn(1.12,.9,.66),uSkyC:xn(.4,.42,.56),uGndC:xn(.46,.24,.16),uRimC:xn(1,.55,.22),uFogC:Yr(X1)},dust:[.8,.29,.12]},{sky:[xn(.985,.8,.765),xn(.955,.795,.8),xn(.825,.79,.86),xn(.555,.745,.9),xn(.36,.665,.88),xn(1,.945,.84)],light:{uSunC:xn(1.1,.97,.8),uSkyC:xn(.44,.47,.6),uGndC:xn(.3,.34,.17),uRimC:xn(.95,.66,.46),uFogC:Yr("#f3cbbd")},dust:[.5,.25,.12]},{sky:[xn(.975,.62,.66),xn(.83,.525,.73),xn(.56,.415,.76),xn(.34,.335,.69),xn(.185,.215,.53),xn(.9,.7,.86)],light:{uSunC:xn(1,.93,.98),uSkyC:xn(.46,.46,.76),uGndC:xn(.27,.27,.34),uRimC:xn(.85,.66,1),uFogC:Yr("#c08fc4")},mist:Yr("#d3bfdb"),dust:[.42,.21,.17]}],ht={uL:{value:new ne(...Pn)},uSunDir:{value:tl.clone()},uSunC:{value:Bi[0].light.uSunC.clone()},uSkyC:{value:Bi[0].light.uSkyC.clone()},uGndC:{value:Bi[0].light.uGndC.clone()},uRimC:{value:Bi[0].light.uRimC.clone()},uFogC:{value:Bi[0].light.uFogC.clone()},uTex:{value:null},uDent:{value:null},uBend:{value:0},uHeave:{value:new bn},uSoft:{value:null},uTime:{value:0},uStorm:{value:0},uFlash:{value:0},uShade:{value:1},uMoon:{value:0},uWet:{value:0},uMist:{value:0},uSky:{value:Bi[0].sky}};function Y0(){let e=new Uint8Array(262144),t=[[8,.55],[21,.3],[47,.15]],n=new Float32Array(4096),s=7;for(let l=0;l<4096;l++)s=s*16807%2147483647,n[l]=s/2147483647;let r=(l,u,f)=>n[l*57+u*911+f*1733+l*u%13*71&4095],o=new Float32Array(256*256*4);for(let[l,u]of t)for(let f=0;f<256;f++){let p=f/256*l,h=Math.floor(p),g=(h+1)%l,_=p-h;_=_*_*(3-2*_);for(let y=0;y<256;y++){let d=y/256*l,c=Math.floor(d),v=(c+1)%l,w=d-c;w=w*w*(3-2*w);for(let S=0;S<4;S++){let M=r(c,h,S+l),b=r(v,h,S+l),m=r(c,g,S+l),E=r(v,g,S+l),A=M+(b-M)*w;o[(f*256+y)*4+S]+=u*(A+(m+(E-m)*w-A)*_)}}}for(let l=0;l<o.length;l++)e[l]=Math.max(0,Math.min(255,o[l]*255));let a=new ns(e,256,256,vi);return a.wrapS=a.wrapT=rr,a.magFilter=On,a.minFilter=Ss,a.generateMipmaps=!0,a.anisotropy=2,a.needsUpdate=!0,a}var Xd=i=>i<0?0:i>1?1:i*i*(3-2*i);function $0(){let t=new Float32Array(262144),n=new Float32Array(512*512),s=new Uint8Array(512*512*4),r=11,o=()=>(r=r*16807%2147483647)/2147483647,a=(y,d,c)=>{let v=Float32Array.from({length:d*d},o);for(let w=0;w<512;w++){let S=w/512*d,M=S|0,b=(M+1)%d,m=S-M;m=m*m*(3-2*m);for(let E=0;E<512;E++){let A=E/512*d,I=A|0,O=(I+1)%d,U=A-I;U=U*U*(3-2*U);let L=v[M*d+I],N=v[M*d+O],F=v[b*d+I],q=v[b*d+O],B=L+(N-L)*U;y[w*512+E]+=c*(B+(F+(q-F)*U-B)*m-.5)}}};a(n,5,.75),a(n,13,.45),a(t,7,9),a(t,19,2.2);let l=Array.from({length:6},()=>o()*9);for(let y=0;y<120;y++){let d=o()*6.283,c=Math.cos(d),v=Math.sin(d),w=y%9===2,S=w?48+o()*30:24+o()*30,M=w?19+o()*9:S*(.6+o()*.3),b=Math.floor(o()*512),m=Math.floor(o()*512),E=2.3+o()*2.4,A=(o()-.5)*2.6,I=o()*9,O=y%11===3,U=Math.ceil(S*1.35),L=t[m*512+b];for(let N=-U;N<=U;N++)for(let F=-U;F<=U;F++){let q=(F*c+N*v)/S,B=(N*c-F*v)/M,J=1+.1*Math.sin(Math.atan2(B,q)*2+I)+.06*Math.sin(Math.atan2(B,q)*3+I*2),X=Math.sqrt(q*q+B*B)/J;if(X>1.34)continue;let G=(m+N&511)*512+(b+F&511),ce=Xd((1.12-X)/.62)*.82,fe=Math.exp(-(X-1.06)*(X-1.06)*26);t[G]+=(L-E*(1-X*X*.8)+A*q-t[G])*ce+.42*fe,O&&X<.7&&(t[G]+=.17*Xd((.7-X)/.4)*Math.sin(N*1.15+5*Math.exp(-F*F/160)+Math.sin(F*.2+l[y%6])*1.4)*Xd(.5+.7*Math.sin(F*.31+I)+.6*Math.sin(N*.23+I*2)))}}for(let y=0;y<16;y++){let d=o()*512,c=o()*512,v=o()*6.283,w=(o()-.5)*.12,S=7+o()*16;for(let M=0;M<S;M++){v+=w,d+=Math.cos(v),c+=Math.sin(v);let b=Math.sin((M+.5)/S*Math.PI);for(let m=-4;m<=4;m++)for(let E=-4;E<=4;E++){let A=Math.round(d)+E-d,I=Math.round(c)+m-c,O=A*A+I*I;t[(Math.round(c)+m&511)*512+(Math.round(d)+E&511)]-=.16*b*Math.exp(-O/2.6)}}}a(t,59,.4),a(t,101,.16);let u=y=>y/(1+Math.abs(y)*1.7),f=y=>Math.max(0,Math.min(255,Math.round(y*255)));for(let y=0;y<512;y++)for(let d=0;d<512;d++){let c=y*512+d,v=t[y*512+(d+1&511)]-t[y*512+(d-1&511)],w=t[(y+1&511)*512+d]-t[(y-1&511)*512+d];s[c*4]=f(.5+u(v*.44)),s[c*4+1]=f(.5+u(w*.44)),s[c*4+2]=f(.55+t[c]*.045),s[c*4+3]=f(.5+n[c])}let p=new ns(s,512,512,vi);p.wrapS=p.wrapT=rr,p.magFilter=On,p.minFilter=Ss,p.generateMipmaps=!0,p.anisotropy=2,p.needsUpdate=!0;let h=512/4,g=new Uint8Array(h*h*4);for(let y=0;y<h;y++)for(let d=0;d<h;d++)for(let c=0;c<4;c++){let v=0;for(let w=-2;w<6;w++)for(let S=-2;S<6;S++)v+=s[((y*4+w&511)*512+(d*4+S&511))*4+c];g[(y*h+d)*4+c]=Math.round(v/64)}let _=new ns(g,h,h,vi);return _.wrapS=_.wrapT=rr,_.magFilter=_.minFilter=On,_.needsUpdate=!0,ht.uSoft.value=_,p}var Z0=25,qd=36e-5,q1=(i,e,t)=>qd*Math.max(0,Math.hypot(i-t.x,e-t.z)-Z0)**2,$r=44,J0=`uniform float uMist; float murk(float d) { return uMist * (0.10 + 0.90 * smoothstep(7.0, ${$r}.0, d)); }`,K0=12*Math.PI/480,Fu=i=>{let e=ht.uHeave.value;return e.x*(.5-.5*Math.cos(i*K0+e.y))},Yd=(i,e,t)=>Fu(e)-ht.uHeave.value.z*Math.min(50,Math.max(0,Math.abs(i-t.x)-14))**2,Qo=(i,e,t)=>Yd(i,e,t)-q1(i,e,t),Ou=`uniform float uBend; uniform vec4 uHeave; vec3 bend(vec3 w) { float up = clamp(w.y - 1.2, 0.0, 9.0); vec2 q = w.xz - cameraPosition.xz; w.xz += uHeave.w * up * vec2(clamp(q.x * 0.10, -1.0, 1.0) * 0.17, 0.10); w.y -= abs(uHeave.w) * up * 0.03; float r = length(q), d = max(r - ${Z0}.0, 0.0), e = clamp(abs(q.x) - 14.0, 0.0, 50.0); w.y += uHeave.x * (0.5 - 0.5 * cos(w.z * ${K0.toFixed(8)} + uHeave.y)) * (1.0 - smoothstep(170.0, 235.0, r)) - uBend * d * d - uHeave.z * e * e; return w; }`,Y1=`
attribute vec4 nrm; attribute vec4 col;
uniform vec3 uTint; uniform float uFreq, uHaze, uTime, uStorm;
${J0}
invariant gl_Position; // so pieces drawn in different ways still meet exactly, with no pinholes between them
centroid varying vec3 vN; centroid varying vec3 vC; centroid varying vec3 vS; varying vec3 vV; varying vec2 vUv;
#ifdef ROUND
varying vec3 vO; varying vec3 vM;
#endif
#ifdef NECK
uniform vec3 uP[4];
#endif
${Ou}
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
}`,$1=`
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
}`;function Ke({tint:i=[1,1,1],lump:e=.5,freq:t=.62,glow:n=0,ground:s=!1,water:r=!1,neck:o=null,paint:a=!1,round:l=a,backdrop:u=!1,up:f=!1,haze:p=.3,tracks:h=!1,foam:g=!1,melt:_=!1}={}){let y=new zn({vertexShader:Y1,fragmentShader:$1,defines:{},uniforms:{...ht,uTint:{value:new ne(...i)},uLump:{value:e},uFreq:{value:t},uGlow:{value:n},uHaze:{value:p}}});return(s||r)&&(y.defines.GROUND=1),r&&(y.defines.WATER=1),o&&(y.defines.NECK=1,y.uniforms.uP={value:o}),a&&(y.defines.PAINT=1,y.uniforms.uKind={value:0}),l&&(y.defines.ROUND=1),u&&(y.defines.BACKDROP=1),f&&(y.defines.UP=1),h&&(y.defines.TRACKS=1),g&&(y.defines.FOAM=1),_&&(y.defines.MELT=1,y.uniforms.uMelt={value:1}),y}function Dn(i,e=.62){return new zn({blending:Bc,blendSrc:ka,blendDst:kc,blendSrcAlpha:ka,blendDstAlpha:zc,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3,uniforms:{map:{value:i},k:{value:e},uShade:ht.uShade,uBend:ht.uBend,uHeave:ht.uHeave,uMist:ht.uMist},vertexShader:`varying vec3 vT; ${Ou} ${J0} void main(){ mat4 m = modelMatrix;
      #ifdef USE_INSTANCING
        m = m * instanceMatrix;
      #endif
      vec4 w = m * vec4(position,1.0); float edge = sqrt(max(cameraPosition.y, 1.0) / max(uBend, 1e-5) + 625.0); vT = vec3(uv, 1.0 - smoothstep(0.7, 0.97, length(cameraPosition.xz - w.xz) / edge)); vT.z *= 1.0 - murk(distance(cameraPosition, w.xyz)); w.xyz = bend(w.xyz); gl_Position = projectionMatrix * viewMatrix * w; }`,fragmentShader:"uniform sampler2D map; uniform float k, uShade; varying vec3 vT; void main(){ gl_FragColor = vec4(mix(vec3(1.0), vec3(0.36, 0.15, 0.27), texture2D(map, vT.xy).r * k * uShade * vT.z), 1.0); }"})}function Q0(){let i=new rt(new Na(1,48,20,0,Math.PI*2,0,Math.PI*.6),new zn({side:oi,depthWrite:!1,uniforms:{uSoft:ht.uSoft,uSunDir:ht.uSunDir,uFogC:ht.uFogC,uStorm:ht.uStorm,uFlash:ht.uFlash,uMist:ht.uMist,uSky:ht.uSky,uMoon:ht.uMoon},vertexShader:`varying vec3 vD; varying vec2 vT; void main(){ vD = position; float across = atan(position.x, abs(position.z) + 1e-4); vT = vec2(across * 0.55 + position.y * 0.5, position.y * 1.35 + 0.42); // mirrored behind you, so there's no join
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
      }`}));return i.frustumCulled=!1,i.renderOrder=-10,i}function Bu(i){let e=new Uint32Array(i,0,1)[0],t=JSON.parse(new TextDecoder().decode(new Uint8Array(i,4,e))),n=4+e,s={};for(let r in t){let o=t[r],a=new Int16Array(i,n+o.p,o.n*4),l=new Float32Array(o.n*3),u=o.s/32767;for(let f=0;f<o.n;f++)l[f*3]=a[f*4]*u,l[f*3+1]=a[f*4+1]*u,l[f*3+2]=a[f*4+2]*u;s[r]={n:o.n,pos:l,nrm:new Int8Array(i,n+o.r,o.n*4),col:new Uint8Array(i,n+o.c,o.n*4),idx:new Uint16Array(i,n+o.i,o.t)}}return s}function wt(i){let e=new $n;return e.setAttribute("position",new wn(i.pos,3)),e.setAttribute("nrm",new wn(i.nrm,4,!0)),e.setAttribute("col",new wn(i.col,4,!0)),e.setIndex(new wn(i.idx,1)),e.computeBoundingSphere(),e}function Gn(i){let e=0,t=0;for(let o of i)e+=o.m.n,t+=o.m.idx.length;let n={n:e,pos:new Float32Array(e*3),nrm:new Int8Array(e*4),col:new Uint8Array(e*4),idx:e>65535?new Uint32Array(t):new Uint16Array(t)},s=0,r=0;for(let{m:o,x:a=0,y:l=0,z:u=0,s:f=1,r:p=0,tint:h=1}of i){let g=Math.cos(p)*f,_=Math.sin(p)*f,y=Math.cos(p),d=Math.sin(p);for(let c=0;c<o.n;c++){let v=s+c,w=o.pos[c*3],S=o.pos[c*3+2],M=o.nrm[c*4],b=o.nrm[c*4+2];n.pos[v*3]=w*g+S*_+a,n.pos[v*3+1]=o.pos[c*3+1]*f+l,n.pos[v*3+2]=S*g-w*_+u,n.nrm[v*4]=M*y+b*d,n.nrm[v*4+1]=o.nrm[c*4+1],n.nrm[v*4+2]=b*y-M*d,n.nrm[v*4+3]=o.nrm[c*4+3];for(let m=0;m<3;m++)n.col[v*4+m]=Math.min(255,o.col[c*4+m]*h);n.col[v*4+3]=o.col[c*4+3]}for(let c=0;c<o.idx.length;c++)n.idx[r+c]=o.idx[c]+s;s+=o.n,r+=o.idx.length}return n}var Gt=480,Mt=60,un=4.7,bi=450,em=8,Jr=205,mr=275,Ys=160,j0=(i,e)=>(i=(i%Gt+Gt)%Gt,Math.abs(i-bi)<17||Math.abs(i-Jr)<17&&Math.abs(e)<24||Math.abs(i-mr)<14&&e>2&&e<15||Math.abs(i-Ys)<14&&Math.abs(e)<9),qs=Math.PI*2/Gt,tm=[[[15,1,0],[6,3,1]],[[9,2,.6],[4.5,3,2.4]],[[12,2,.5236],[4,5,.5236]]],[fr,pr]=tm[0],gr=i=>{[fr,pr]=tm[i]},Ut=i=>fr[0]*Math.sin(fr[1]*qs*i+fr[2])+pr[0]*Math.sin(pr[1]*qs*i+pr[2]),wi=i=>fr[0]*fr[1]*qs*Math.cos(fr[1]*qs*i+fr[2])+pr[0]*pr[1]*qs*Math.cos(pr[1]*qs*i+pr[2]),yi=i=>()=>(i=i*16807%2147483647,i/2147483647),Kd=(i,e)=>.22*Math.sin(qs*17*i+e)+.14*Math.sin(qs*41*i+e*2.3)+.075*Math.sin(qs*97*i+e*5.1),_n=i=>[1,3,5].map(e=>parseInt(i.slice(e,e+2),16)),Qd=_n("#ff9d5c"),nm=_n("#c45f40"),Z1=_n("#ad4f36"),J1=_n("#db7a50"),K1=[Qd,nm,Z1,J1];function nl(i,e,[t,n,s,r]=K1,o=!0,a=[75,52,32,14]){let l=[...a.map(y=>[-y,0,0,t]),[-un-.16,0,.15,t,1],[-un-.03,.02,1.1,t,1],[-un,.05,1.5,r,1],[-un+.14,.13,.55,r,1],[-un+.36,.15,-.1,n,1],[-un+.68,.07,-.32,n,1],[-un+1.15,0,-.04,n,1],[-1.62,.02,.1,n],[-1.42,.02,-.55,n,0,.3],[-1.28,0,-.2,s,0,1],[-.68,0,.2,s,0,1],[-.54,.02,.55,n,0,.3],[-.34,.02,-.1,n],[.34,.02,.1,n],[.54,.02,-.55,n,0,.3],[.68,0,-.2,s,0,1],[1.28,0,.2,s,0,1],[1.42,.02,.55,n,0,.3],[1.62,.02,-.1,n],[un-1.15,0,.04,n,2],[un-.68,.07,.32,n,2],[un-.36,.15,.1,n,2],[un-.14,.13,-.55,r,2],[un,.05,-1.5,r,2],[un+.03,.02,-1.1,t,2],[un+.16,0,-.15,t,2],...a.slice().reverse().map(y=>[y,0,0,t])],u=(e+1)*l.length,f=new Float32Array(u*3),p=new Int8Array(u*4),h=new Uint8Array(u*4),g=[],_=0;for(let y=0;y<=e;y++)for(let d=0;d<l.length;d++,_++){let c=i*Mt+y/e*Mt,[v,w,S,M,b,m=0]=l[d],E=o?Math.min(1,Math.max(0,(Math.abs((c%Gt+Gt)%Gt-bi)-9.6)/3)):1,A=w*E,I=S*E;f.set([Ut(c)+v+(b?Kd(c,b):0),A,-y/e*Mt],_*3);let O=Math.hypot(I,1);if(p.set([-I/O*127,127/O,0,127-32*m],_*4),h.set([M[0],M[1],M[2],255],_*4),y<e&&d<l.length-1){let U=_,L=_+l.length;g.push(U,U+1,L,L,U+1,L+1)}}return{n:u,pos:f,nrm:p,col:h,idx:new Uint16Array(g)}}var $d=i=>bi+6*Math.sin(i*.03)*Math.min(1,Math.abs(i)/14),Zd=i=>em+1.4*Math.sin(i*.06+1)*Math.min(1,Math.abs(i)/10);function Q1(i){let e=[230,185,145,115,92,75,60,52,45,39,34,29,25,21,18,15,12.5,10,8,6,un+.01,un,3,1.5],t=[...e.map(d=>-d),0,...e.slice().reverse()],n=_n("#c98350"),s=_n("#9c4a30"),r=_n("#3f9fd8"),o=_n("#2f86c6"),a=$d,l=Zd,u=[],f=[],p=[],h=[],g=(d,c,v,w,S)=>{let M=Math.abs(c)<un+.1&&Math.abs(c)>un-.1;u.push(Ut(d)+c+(M?Kd(d,c<0?1:2):0),v,-(d-420));let b=Math.hypot(1,w);f.push(0,127/b,w/b*127,127),p.push(...S,255)},_=d=>{let c=u.length/3;d.forEach((v,w)=>t.forEach((S,M)=>{if(v(S),w&&M){let b=c+w*t.length+M,m=b-t.length,E=u[b*3+2]<u[m*3+2];h.push(...E?[m-1,m,b-1,m,b,b-1]:[m-1,b-1,m,m,b-1,b])}}))},y=d=>Math.abs(d)<=un;if(i)_([-1,-.6,0,.6,1].map(d=>c=>g(a(c)+d*(l(c)-.1),c,.075,0,Math.abs(d)===1?r:o)));else for(let d of[-1,1])_([[3.6,-.03,0],[2.2,.1,-.1],[1.1,.2,0],[.3,.13,.35],[-.5,-.06,.3]].map(([c,v,w],S)=>M=>g(a(M)+d*(l(M)+c),M,v<0?v:v*(y(M)?.45:1),w*d*(y(M)?.5:1),y(M)?S>2?s:nm:S>2?n:Qd)));return{n:u.length/3,pos:new Float32Array(u),nrm:new Int8Array(f),col:new Uint8Array(p),idx:new Uint16Array(h)}}function Jd(i,e,t,n,s,r){let o=(t+1)*n,a={n:o,pos:new Float32Array(o*3),nrm:new Int8Array(o*4),col:new Uint8Array(o*4),idx:new Uint16Array(t*(n-1)*6)},l=_n(s),u=_n(r),f=(p,h)=>{let g=Math.min(1,Math.max(0,p/t)),_=i(g),y=i(Math.min(1,g+.01)),d=i(Math.max(0,g-.01)),c=y[0]-d[0],v=y[1]-d[1],w=Math.hypot(c,v)||1,S=-.25+h/(n-1)*(Math.PI+.5),M=e(g,S);return[_[0]-v/w*Math.cos(S)*M,Math.sin(S)*M*.82,_[1]+c/w*Math.cos(S)*M]};for(let p=0,h=0,g=0;p<=t;p++)for(let _=0;_<n;_++,h++){let y=f(p,_),d=f(Math.max(0,p-.3),_),c=f(Math.min(t,p+.3),_),v=f(p,_-.3),w=f(p,_+.3),S=c.map((A,I)=>A-d[I]),M=w.map((A,I)=>A-v[I]),b=[S[1]*M[2]-S[2]*M[1],S[2]*M[0]-S[0]*M[2],S[0]*M[1]-S[1]*M[0]],m=Math.hypot(...b)||1;b=b.map(A=>A/m),b[1]<0&&_>0&&_<n-1&&(b=b.map(A=>-A));let E=Math.min(1,Math.max(0,1.15-y[1]/(e(.5,1.5)*.6)));a.pos.set(y,h*3),a.nrm.set([b[0]*127,b[1]*127,b[2]*127,127-E*45],h*4),a.col.set([...l.map((A,I)=>A+(u[I]-A)*E),255-E*105],h*4),p&&_&&(a.idx.set([h-n-1,h-1,h-n,h-n,h-1,h],g),g+=6)}return a}function j1(){let i=yi(77),e=[];for(let t=0;t<4;t++)for(let n=-64+i()*5;n<64;n+=6.4+i()*3.6){let s=$d(n)+((t-1.5)/1.9+(i()-.5)*.12)*(Zd(n)-.6),r=1.5+i()*1.5,o=i()*9,a=(i()-.5)*.22,l=.2+i()*.1,u=Math.abs(n)<36,f=p=>.3*Math.sin((p*2-1)*2.4+o);for(let p of[0,1]){let h=r*(p?.78:1),g=p?-.3-l*.5:0;e.push({m:Jd(_=>[-Math.cos(_*Math.PI)*h+g*.7,f(.5-.5*Math.cos(_*Math.PI))+g],(_,y)=>l*(p?1.05:1)*Math.sqrt(Math.sin(_*Math.PI))*(1-.25*Math.cos(_*Math.PI)**2)*(1+.13*Math.sin(_*9+o)+.08*Math.sin(_*17+y*2+o))+.004,u?11:7,u?6:5,p?"#4fa3d8":"#a3d3ea","#2f7fbd"),x:Ut(s)+n,y:.075,z:-(s-420),r:a})}}for(let t of[-1,1])e.push({m:Jd(n=>{let s=-66+n*132,r=$d(s)+t*(Zd(s)+.04+.07*Math.sin(s*1.7+t));return[Ut(r)+s,-(r-420)]},(n,s)=>{let r=-66+n*132;return .25*(1+.16*Math.sin(r*2.1+t)+.12*Math.sin(r*3.3+t*2+s)+.06*Math.sin(r*.7))*Math.min(1,(66.3-Math.abs(r))/6)},180,5,"#9fd0e8","#4a92c4"),y:.045});return Gn(e)}function eM(){let i=[];for(let e of[-1,1])for(let t of[-1,1]){let n=em+.35,s=15,r=Jd(o=>{let a=bi+t*tM(n,s,o);return[Ut(a)+e*(un-.3)+Kd(a,e<0?1:2),-(a-420)]},o=>.36*Math.min(1,o*7+.35,(1-o)*2.2+.1)*(1+.07*Math.sin(o*11+e+t)),18,7,"#cd6847","#c86244");for(let o=3;o<r.nrm.length;o+=4)r.nrm[o]=127,r.col[o]=255;i.push({m:r,y:-.13})}return i}var tM=(i,e,t)=>i+(e-i)*t;function Zr(i,e,t,n=e){let s=yi(i*7919+13),r=[2,3,5].map(_=>[_,s()*6.283,.13/Math.sqrt(_)*(.6+.8*s())]),o=18,a=[[1,-.02,1.4],[.975,.7,.8],[.9,1,.08]],l=[],u=[],f=[],p=[];a.forEach(([_,y,d],c)=>{for(let v=0;v<=o;v++){let w=v/o*Math.PI*2,S=_*r.reduce((b,[m,E,A])=>b+A*Math.sin(m*w+E),1),M=Math.hypot(1,d);if(l.push(Math.cos(w)*S,y*t,Math.sin(w)*S*.8),u.push(Math.cos(w)*d/M*127,127/M,Math.sin(w)*d/M*127,127),f.push(...c<2?n:e,c?255:190),c&&v<o){let b=c*(o+1)+v,m=b-o-1;p.push(m,b,m+1,m+1,b,b+1)}}});let h=l.length/3,g=(a.length-1)*(o+1);l.push(0,t*.92,0),u.push(0,127,0,127),f.push(...e,255);for(let _=0;_<o;_++)p.push(g+_,h,g+_+1);return{n:h+1,pos:new Float32Array(l),nrm:new Int8Array(u),col:new Uint8Array(f),idx:new Uint16Array(p)}}function jd(i,e,t=Xs,n=1){if(n>1)return nM(i,e,t,n);let s=i.length,r=new Float32Array(s*12),o=new Float32Array(s*8),a=new Uint16Array(s*6);i.forEach(({name:u,x:f,z:p,s:h},g)=>{let _=t[u]*h,y=e.indexOf(u),d=y%4/4,c=1-(y>>2)/4;[[-1,-1],[1,-1],[1,1],[-1,1]].forEach(([v,w],S)=>{r.set([f+v*_,.02,p+w*_],(g*4+S)*3),o.set([d+(v+1)/8,c-(w+1)/8],(g*4+S)*2)}),a.set([0,2,1,0,3,2].map(v=>v+g*4),g*6)});let l=new $n;return l.setAttribute("position",new wn(r,3)),l.setAttribute("uv",new wn(o,2)),l.setIndex(new wn(a,1)),l.computeBoundingSphere(),l}function nM(i,e,t,n){let s=[],r=[],o=[];for(let{name:l,x:u,z:f,s:p}of i){let h=t[l]*p,g=e.indexOf(l),_=s.length/3,y=h>4?n:1;for(let d=0;d<=y;d++)for(let c=0;c<=y;c++){let v=c/y*2-1,w=d/y*2-1;if(s.push(u+v*h,.02,f+w*h),r.push(g%4/4+(v+1)/8,1-(g>>2)/4-(w+1)/8),c<y&&d<y){let S=_+d*(y+1)+c,M=S+y+1;o.push(S,M,S+1,S+1,M,M+1)}}}let a=new $n;return a.setAttribute("position",new wn(new Float32Array(s),3)),a.setAttribute("uv",new wn(new Float32Array(r),2)),a.setIndex(s.length/3>65535?new wn(new Uint32Array(o),1):new wn(new Uint16Array(o),1)),a.computeBoundingSphere(),a}function il(i,e){let n=[],s=[],r=[],o=[],a=[30,50,70,90,110,130,155,190,240,320];a.forEach((u,f)=>{for(let p=0;p<=40;p++){let h=p/40*Math.PI*2;if(n.push(Math.sin(h)*u,-.3,-Math.cos(h)*u),s.push(0,127,0,127),r.push(...i,255),f<a.length-1&&p<40){let g=f*41+p,_=g+40+1;o.push(g,g+1,_,_,g+1,_+1)}}});let l=new rt(wt({pos:new Float32Array(n),nrm:new Int8Array(s),col:new Uint8Array(r),idx:new Uint16Array(o)}),e);return l.frustumCulled=!1,l.renderOrder=-8,l}function im(i,e,t){let n={ground:Ke({ground:!0,lump:.5}),floor:Ke({ground:!0,tracks:!0,lump:.5}),dunes:Ke({round:!0,lump:.55,freq:.085}),stuff:Ke({lump:.5,freq:.24}),back:Ke({backdrop:!0,round:!0,lump:.6,freq:.014,haze:.06}),foam:Ke({foam:!0,round:!0,lump:.6,freq:.3}),shade:Dn(t,.6)};n.shade.depthTest=!1,n.dunes.uniforms.uTint=n.floor.uniforms.uTint=n.ground.uniforms.uTint;let s=new ct;i.add(s);let r=Ke({water:!0,lump:.5}),o=Ke({ground:!0,lump:.4}),a=Object.keys(Xs),l=[],u=[],f=null,p=_n("#3f97cc"),h=_n("#7cc3e6");for(let M=0;M<Gt/Mt;M++){let b=yi(1e3+M*77),m=[],E=[],A=[],I=[],O=[],U=yi(500+M*131),L=(G,ce,fe,Se,K,we,Te=.25)=>{for(let Fe=0;Fe<12;Fe++){let Q=b()*Mt,x=M*Mt+Q,xe=ce*(fe+(Se-fe)*Math.pow(b(),1.4)),pe=K+(we-K)*b(),Ae=Ut(x)+xe,ye=-Q,ze=(G.startsWith("gum")?5.5:1.6)*pe;if(!(j0(x,xe)||Math.abs(xe)-Math.abs(wi(x))*2<fe-.5||m.some(Rt=>Math.hypot(Rt.x-Ae,Rt.z-ye)<ze+Rt.room))){m.push({n:G,x:Ae,z:ye,s:pe,r:(b()-.5)*Te*2,tint:.94+b()*.1,room:ze*.6}),Xs[G]&&E.push({name:G,x:Ae,z:ye,s:pe});return}}},N=()=>b()<.5?-1:1,F=G=>G[Math.floor(b()*G.length)];for(let G of[-1,1])if(U()<.75){let ce=U()*Mt,fe=M*Mt+ce,Se=G*(34+U()*22),K=.8+U()*.6;if(Math.abs((fe%Gt+Gt)%Gt-bi)<32)continue;let we=Ut(fe)+Se;m.push({x:we,z:-ce,room:11*K}),I.push({x:we,z:-ce,s:K,r:(U()-.5)*.9}),E.push({name:"dune",x:we,z:-ce,s:K})}for(let G=0;G<13;G++){let ce=U()*Mt,fe=M*Mt+ce,Se=1.6+U()*U()*5,K=U()<.5?-1:1,we=K*(un+3.6+Se*1.3+U()*34);if(Math.abs((fe%Gt+Gt)%Gt-bi)<14+Se*1.3||Math.abs(we)-Math.abs(wi(fe))*Se<un+Se*1.3)continue;let Te=[[238,124,68],[255,184,122],[226,112,62],[255,172,104]][Math.floor(U()*4)];A.push({m:Zr(M*20+G,Te,.15/Se),x:Ut(fe)+we,z:-ce,s:Se,r:U()*6})}for(let G=0;G<5;G++){let ce=(G+.2+U()*.6)*Mt/5,fe=M*Mt+ce,Se=.7+U()*.9,K=(U()-.5)*2*(G%2?9:3.6);j0(fe,K)||(O.push({m:Zr(M*9+G+700,p,.06/Se,h),x:Ut(fe)+K,z:-ce,s:Se,r:U()*6,y:.012}),u.push({s:fe,o:K,r:Se}))}for(let G=0;G<6;G++)L(F(["gum1","gum2","gum3"]),G%2?1:-1,12,52,.85,1.2);for(let G=0;G<13;G++)L("spinifex",N(),11,34,.8,1.45,3);for(let G=0;G<4;G++)L(F(["rock1","rock2"]),G%2?1:-1,12.8,28,.7,1.7);L("mound",N(),13,26,.9,1.3);for(let G=0;G<26;G++){let ce=b()*Mt,fe=M*Mt+ce,Se=N(),K=Se*(un+.5+b()*b()*6.5),we=.12+b()*.24,Te=b()<.5?[205,98,62]:[240,188,138];Math.abs(fe-bi)<13||m.push({n:"crumb",c:Te,x:Ut(fe)+K,y:we*.25,z:-ce,s:we,r:b()*6,room:0})}let q=new ct,B=["","Far"].map(G=>{let ce=new ct,fe=new rt(wt(Gn([{m:nl(M,G?24:60)},...A,...M===Math.floor(bi/Mt)?eM():[]])),n.floor);if(fe.renderOrder=-7,ce.add(fe,new rt(wt(Gn(m.filter(Se=>Se.n).map(({n:Se,c:K,...we})=>{let Te=e[Se+G];return{...we,m:K?{...Te,col:Te.col.map((Fe,Q)=>(Q&3)===3?Fe:K[Q&3])}:Te}}))),n.stuff)),I.length){let Se=new rt(wt(Gn(I.map(K=>({...K,m:e["dune"+G]})))),n.dunes);Se.renderOrder=-1,ce.add(Se)}return q.add(ce),ce}),J=new rt(jd(E,a),n.shade);if(J.renderOrder=-4,q.add(J),M===Math.floor(bi/Mt)&&(f=new rt(wt(j1()),n.foam),f.frustumCulled=!1,q.add(f)),M===Math.floor(bi/Mt))for(let G of[!1,!0]){let ce=new rt(wt(Q1(G)),G?r:n.ground);ce.renderOrder=G?-5:-6,q.add(ce)}let X=new rt(wt(Gn(O)),o);X.renderOrder=-5,X.visible=!1,q.add(X),s.add(q),l.push({g:q,detail:B,pool:X})}let g=yi(5),_=[];[[-.75,1,1],[-.2,2,.9],[.3,1,1.25],[.62,2,1.25],[1.25,1,.9],[1.9,2,1.1],[2.5,1,1.05],[3.1,2,1],[3.7,1,1.1],[4.35,2,1.2],[4.95,1,.8]].forEach(([M,b,m])=>_.push({m:e["hill"+b],x:Math.sin(M)*265,z:-Math.cos(M)*265,y:5,s:m,r:-M}));let y=new ct;for(let M of _){let b=new rt(wt(Gn([M])),n.back);b.renderOrder=-9,y.add(b)}let d=[];for(let M=0;M<11;M++){let b=M/11*6.283+g()*.3-.2,m=(M%3?30:48)+g()*20;d.push({m:e[M%2?"cloud1":"cloud2"],x:Math.sin(b)*270,y:m,z:-Math.cos(b)*270,s:1.5+g()*1,r:-b})}let c=new rt(wt(Gn(d)),Ke({backdrop:!0,up:!0,round:!0,lump:.7,freq:.05,haze:.05,glow:.1}));c.frustumCulled=!1;let v=il(Qd,n.ground),w=!1,S=!1;return c.renderOrder=-9,s.add(y,c,v),{root:s,ground:n.ground,clouds:c.material,pools:u,foggy(M){S=M,y.visible=c.visible=!M},rainy(M){for(let b of l)b.pool.visible=w||M},update(M,b,m,E=!1,A=!1){let I=E?380:130,O=E?-240:-Mt-40,U=E?-360:-Mt-18;for(let N=0;N<l.length;N++){let F=A?M-(N+1)*Mt:N*Mt-M;F-=Math.floor((F+I)/Gt)*Gt;let q=l[N],B=F>62||F<O;q.g.position.z=A?F+Mt-M:-(M+F),q.g.visible=w||(S?F<$r+8&&F>U:F<300&&F>U),q.detail[0].visible=w||!B,q.detail[1].visible=w||B}let L=f.parent.position.z-b.z;f.visible=w||(E||A?L>-62&&L<220:L>-220&&L<62),y.position.set(b.x*.85,0,b.z),v.position.set(b.x,0,b.z),c.position.copy(y.position),c.rotation.y=m*.002},showAll(M){w=M,M&&(y.visible=c.visible=!0);for(let b of l)b.pool.visible=M;for(let b of l)b.g.traverse(m=>{m.frustumCulled=!M})}}}var{sin:sl,cos:rl,abs:Ei,min:am,max:iM,floor:zu,PI:ef,hypot:sm}=Math,sM=(i,e,t)=>iM(e,am(t,i)),lm=_n("#8cc04c"),rM=[lm,_n("#a86d47"),_n("#93593a"),_n("#c18a5c")],cm=[[120,178,66],[160,207,92],[110,168,62],[172,214,104]],Kr=[{at:120,side:1},{at:475,side:-1},{at:860,side:1}],Qr=[{at:370,dir:1},{at:590,dir:-1},{at:950,dir:1}],ol=(i,e)=>{let t=Ei(((i-e)%Gt+Gt)%Gt);return Math.min(t,Gt-t)},rm=(i,e)=>ol(i,Jr)<17&&Ei(e)<24||ol(i,mr)<14&&e>2&&e<15||ol(i,Ys)<14&&Ei(e)<9||Qr.some(t=>ol(i,t.at)<5&&Ei(e)<19)||Kr.some(t=>ol(i,t.at)<7&&Ei(e)<14),rs=(i,e,t)=>{let n=_n(Ts[e]),s=_n(t),r=i.col.slice();for(let o=0;o<r.length;o+=4)Ei(r[o]-n[0])+Ei(r[o+1]-n[1])+Ei(r[o+2]-n[2])<24&&(r[o]=s[0],r[o+1]=s[1],r[o+2]=s[2]);return{...i,col:r}},oM="#f37fb4",aM="#a67be2",lM="#5ea9ee",cM=24,uM=54,hM=150,dM={bloom:["petal",oM,aM,lM,"#ff9d4d"],tulip:["tulip","#ea4a5e","#ffca3c","#f58cc2","#8f6fe0"],toadstool:["toad","#e2382d","#9b62d2","#f08a3c"],daisy:["petalWhite","#fbf3e8","#ffd9ea"]},om=(i,e)=>({...i,col:i.col.map((t,n)=>(n&3)===3?t:e[n&3])});function tf(i,{mats:e,models:t,kinds:n,shadows:s,blue:r,items:o,dark:a,pads:l,humps:u=[],wet:f,ground:p,cut:h}){let g=new ct,_=["","Far","Dot"].map(v=>{let w=v&&"Far",S=new ct,M=new rt(wt(Gn([{m:p(v?24:60)},...typeof l=="function"?l(v):l])),e.floor);if(M.renderOrder=-7,S.add(M),u.length){let b=new rt(wt(Gn(u.map(m=>({...m,m:om(t["dune"+w],cm[1])})))),e.dunes);b.renderOrder=-1,S.add(b)}return g.add(S),S}),y=[0,1].map(v=>["","Far","Dot"].map(w=>{let S=new rt(wt(Gn(o.filter(M=>M.n&&-M.z>=Mt/2==!!v).map(({n:M,c:b,v:m,away:E,...A})=>({...A,m:b?om(t[M+(w&&"Far")],b):n[M+(w||(E?"Far":""))][m]})))),e.stuff);return g.add(S),S})),d=new rt(jd(a,Object.keys(s),s,h),e.shade);d.renderOrder=-4,g.add(d);let c=new rt(wt(Gn(f)),r);return c.renderOrder=-5,c.visible=!1,g.add(c),i.add(g),{g,detail:_,halves:y,pool:c}}function um(i,e,t){gr(1);let n=new ct;i.add(n);let s={ground:Ke({ground:!0,lump:.5}),floor:Ke({ground:!0,tracks:!0,lump:.5}),dunes:Ke({round:!0,lump:.55,freq:.085}),stuff:Ke({lump:.5,freq:.24}),back:Ke({backdrop:!0,lump:.6,freq:.02,haze:.1}),shade:Dn(t,.6),melt:[0,1,2,3].map(()=>Ke({lump:.5,freq:.24,melt:!0}))};s.shade.depthTest=!1,s.dunes.uniforms.uTint=s.floor.uniforms.uTint=s.ground.uniforms.uTint;let r=Ke({ground:!0,lump:.4}),o=[],a=[],l=_n("#3f97cc"),u=_n("#7cc3e6"),f={};for(let w of["daisy","bloom","tulip","wattle","brush","toadstool","tuft","clover","ladybird","can"])for(let S of["","Far","Dot"]){let M=dM[w];f[w+S]=M?M.slice(1).map(b=>rs(e[w+S],M[0],b)):[e[w+S]]}for(let w=0;w<Gt/Mt;w++){let S=yi(3100+w*91),M=yi(900+w*137),b=[],m=[],E=[],A=[],I=[],O=()=>S()<.5?-1:1,U=(N,F,q,B,J,X,G,ce)=>{for(let fe=0;fe<14;fe++){let Se=S()*Mt,K=w*Mt+Se,we=F*(q+(B-q)*Math.pow(S(),1.35)),Te=J+(X-J)*S(),Fe=Ut(K)+we,Q=-Se,x=G*Te;if(!(rm(K,we)||Ei(we)-Ei(wi(K))*2<q-.5||b.some(xe=>sm(xe.x-Fe,xe.z-Q)<x+xe.room))){b.push({n:N,away:Ei(we)>cM,v:zu(S()*f[N].length),x:Fe,z:Q,s:Te,r:ce===void 0?S()*6.28:(S()-.5)*ce+(S()<.3?ef:0),tint:.95+S()*.08,room:x*.6}),m.push({name:N,x:Fe,z:Q,s:Te});return}}};if(w===5){let N=w*Mt+26,F=-23,q=Ut(N)+F;b.push({n:"can",v:0,x:q,z:-26,s:1.5,r:.5,tint:1,room:8}),m.push({name:"can",x:q,z:-26,s:1.5})}for(let N of[-1,1])if(M()<.8){let F=M()*Mt,q=w*Mt+F,B=N*(36+M()*22),J=.8+M()*.6,X=Ut(q)+B;if(b.some(G=>sm(G.x-X,G.z+F)<18))continue;A.push({x:X,z:-F,s:J,r:(M()-.5)*.9,tint:.97+M()*.06}),b.push({x:X,z:-F,room:10*J})}for(let N=0;N<13;N++){let F=M()*Mt,q=w*Mt+F,B=1.6+M()*M()*5,J=(M()<.5?-1:1)*(un+3.6+B*1.3+M()*34);Ei(J)-Ei(wi(q))*B<un+B*1.3||E.push({m:Zr(w*20+N+400,cm[zu(M()*4)],.15/B),x:Ut(q)+J,z:-F,s:B,r:M()*6})}for(let N=0;N<5;N++){let F=(N+.2+M()*.6)*Mt/5,q=w*Mt+F,B=.7+M()*.9,J=(M()-.5)*2*(N%2?9:3.6);rm(q,J)||(I.push({m:Zr(w*9+N+900,l,.06/B,u),x:Ut(q)+J,z:-F,s:B,r:M()*6,y:.012}),a.push({s:q,o:J,r:B}))}let L=["daisy","bloom","tulip","bloom","wattle","daisy","brush","tulip"];for(let N=0;N<14;N++)U(L[(N*3+w)%8],N%2?1:-1,N<9?12:24,N<9?24:56,.88,1.2,N<9?2.9:3.6,1);for(let N=0;N<2;N++)U("toadstool",N%2?1:-1,13.5,30,.6,1.25,3);for(let N=0;N<8;N++)U("tuft",O(),12.2,38,.8,1.4,1.5);for(let N=0;N<5;N++)U("clover",O(),11.5,24,.75,1.25,1.4,1.4);w%2&&U("ladybird",O(),12,15.5,1.1,1.5,1.4);for(let N=0;N<16;N++){let F=S()*Mt,q=w*Mt+F,B=O()*(un+.5+S()*S()*5.5),J=.14+S()*.26;b.push({n:"crumb",c:[[214,200,184],[186,170,160],[236,222,200]][zu(S()*3)],x:Ut(q)+B,y:J*.25,z:-F,s:J,r:S()*6,room:0})}o.push(tf(n,{mats:s,models:e,kinds:f,shadows:Uu,blue:r,items:b,dark:m,pads:E,humps:A,wet:I,ground:N=>nl(w,N,rM,!1)}))}gr(0);let p=yi(8),h=new ct,g=18,_=2*ef,y=(w,S,M)=>{let b=[],m=[],E=[],A=[];for(let U=0;U<=4;U++){let L=w+(S-w)*U/4;[[M-2,.2],[M-1.4,0],[M+1.4,0],[M+2,-.6]].forEach(([N,F],q)=>{if(b.push(sl(L)*268,N,-rl(L)*268),m.push(-sl(L)*120,-F*127,rl(L)*120,90),E.push(248,239,225,q?235:190),U&&q){let B=U*4+q,J=B-4;A.push(J-1,B-1,J,J,B-1,B)}})}return{n:b.length/3,pos:new Float32Array(b),nrm:new Int8Array(m),col:new Uint8Array(E),idx:new Uint16Array(A)}};for(let w=0;w<g;w++){let S=_/g,M=-S/2,b=S/2,m=[{m:y(M,b,13)},{m:y(M,b,27)}];for(let A=0;A<6;A++){let I=M+(A+.5)/6*(b-M);m.push({m:e.picket,x:sl(I)*266,z:-rl(I)*266,y:-4+p()*1.2,s:1.95+p()*.1,r:-I+(p()-.5)*.06})}for(let A=0;A<2;A++){let I=M+(A+.5)/2*(b-M),O=238+A%2*11,U=1.85+p()*.45;m.push({m:e.hedge,x:sl(I)*O,z:-rl(I)*O,y:1+p()*2,s:U,r:-I+(p()<.5?ef:0)+(p()-.5)*.12,tint:.92+p()*.1})}let E=new rt(wt(Gn(m)),s.back);E.renderOrder=-9,E.rotation.y=-(w+.5)*S,h.add(E)}let d=[];for(let w=0;w<11;w++){let S=w/11*6.283+p()*.3,M=(w%3?36:54)+p()*20;d.push({m:e[w%2?"cloud1":"cloud2"],x:sl(S)*275,y:M,z:-rl(S)*275,s:1.5+p()*1,r:-S})}let c=new rt(wt(Gn(d)),Ke({backdrop:!0,up:!0,round:!0,lump:.7,freq:.05,haze:.05,glow:.12}));c.frustumCulled=!1,c.renderOrder=-8.9;let v=il(lm,s.ground);return n.add(h,c,v),nf({root:n,mats:s,chunks:o,pools:a,back:h,clouds:c,plain:v})}function nf({root:i,mats:e,chunks:t,pools:n,back:s,clouds:r,plain:o,sky:a=null}){let l=!1,u=!1,f=.35,p=[null,null];return{root:i,ground:e.ground,clouds:r.material,pools:n,foggy(h){u=h,s.visible=r.visible=!h,a&&h&&(a.visible=!1)},rainy(h){for(let g of t)g.pool.visible=l||h;a&&(a.visible=l||!h)},update(h,g,_,y=!1,d=!1){let c=y?380:130,v=y?-240:-Mt-40,w=y?-370:-Mt-18;for(let S=0;S<t.length;S++){let M=d?h-(S+1)*Mt:S*Mt-h;M-=zu((M+c)/Gt)*Gt;let b=t[S],m=M>140||M<v-60?2:M>50||M<v?1:0;b.g.position.z=d?M+Mt-h:-(h+M),b.g.visible=l||(u?M<$r+8&&M>w:M<330&&M>w),b.detail.forEach((E,A)=>{E.visible=l||A===m}),b.halves.forEach((E,A)=>{let I=M+(d?1-A:A)*Mt/2,O=I>hM||I<v-60?2:I>uM||I<v?1:0,U=I>w+Mt/2;if(O!==E.use){let N=am(O,E.use);E.melt=null,I>0&&Ei(O-E.use)===1&&(p[N]&&(p[N].melt=null),p[N]=E,E.melt={p:N,t:_}),E.use=O}let L=E.melt?(_-E.melt.t)/f:1;if((l||!(L>=0&&L<1))&&(E.melt=null),E.forEach((N,F)=>{N.visible=l||F===O&&U,l||(N.material=e.stuff)}),E.melt){let N=E.melt.p,F=sM(O===N?L:1-L,.01,.99);[0,1].forEach(q=>{let B=E[N+q];B.visible=U,B.material=e.melt[N*2+q],B.material.uniforms.uMelt.value=q?-F:F})}})}s.position.set(g.x*.85,0,g.z),o.position.x=g.x,o.position.z=g.z,r.position.copy(s.position),r.rotation.y=_*.002,a&&a.position.copy(s.position)},showAll(h){l=h,h&&t[0].halves[0].forEach((g,_)=>{g.material=e.melt[_]}),h&&(s.visible=r.visible=!0),a&&h&&(a.visible=!0);for(let g of t)g.pool.visible=h;for(let g of[...t.map(_=>_.g),s])g.traverse(_=>{_.frustumCulled=!h})}}}var{sin:os,cos:xr,abs:jr,max:HE,floor:sf,PI:hm,hypot:dm}=Math,fM=_n("#4d8a5c"),pM=[fM,_n("#b0705f"),_n("#965a50"),_n("#c98b74")],mM=["#6cab61","#7cb863","#5c9d5d","#8ac26b","#66a874"].map(_n),gM=[75,62,52,44,37,31,25,20,15,10.5],eo=[{at:120,dir:1},{at:370,dir:-1},{at:590,dir:1},{at:880,dir:-1}],al=[{at:205},{at:685}],to=[{at:450,side:1},{at:812,side:-1},{at:985,side:1}],of=13.8,ku=(i,e)=>{let t=jr(((i-e)%Gt+Gt)%Gt);return Math.min(t,Gt-t)},xM=Ys+of+3,rf=(i,e)=>ku(i,mr)<14&&e>2&&e<15||ku(i,xM)<25&&jr(e)<14||eo.some(t=>ku(i,t.at)<6&&jr(e)<20)||to.some(t=>ku(i,t.at)<7&&e*t.side>0&&jr(e)<26),_M={hibiscus:["hib","#ff7fbe","#a77bf2","#62aef8","#ff7fbe"]};function vM(i,e,t,n){let s=yi(i*6151+7),r=[2,3].map(_=>[_,s()*6.283,.05]),o=t>9?[[1,-.02,1.5],[.93,.8,.7]]:[[1,.1,.9]],a=[],l=[],u=[],f=[],p=e.map(_=>_*.86);o.forEach(([_,y,d],c)=>{for(let v=0;v<=t;v++){let w=v/t*hm*2,S=_*(1+.05*xr(6*w)+r.reduce((b,[m,E,A])=>b+A*os(m*w+E),0)),M=dm(1,d);if(a.push(xr(w)*S,y*n,os(w)*S*.87),l.push(xr(w)*d/M*127,127/M,os(w)*d/M*127,127),u.push(...c||t<10?e:p,c||t<10?255:170),c&&v<t){let b=c*(t+1)+v,m=b-t-1;f.push(m,b,m+1,m+1,b,b+1)}}});let h=a.length/3,g=(o.length-1)*(t+1);a.push(0,n*1.25,0),l.push(0,127,0,127),u.push(...e,255);for(let _=0;_<t;_++)f.push(g+_,h,g+_+1);return{n:h+1,pos:new Float32Array(a),nrm:new Int8Array(l),col:new Uint8Array(u),idx:new Uint16Array(f)}}function fm(i,e,t){gr(2);let n=new ct;i.add(n);let s={ground:Ke({ground:!0,lump:.5}),floor:Ke({ground:!0,tracks:!0,lump:.5}),dunes:Ke({round:!0,lump:.55,freq:.085}),stuff:Ke({lump:.5,freq:.24}),back:Ke({backdrop:!0,round:!0,lump:.6,freq:.02,haze:.26}),shade:Dn(t,.6),melt:[0,1,2,3].map(()=>Ke({lump:.5,freq:.24,melt:!0}))};s.shade.depthTest=!1,s.floor.uniforms.uTint=s.ground.uniforms.uTint;let r=Ke({ground:!0,lump:.4}),o=[],a=[],l=_n("#3f7fcc"),u=_n("#86a8ea"),f={};for(let v of["fig","fanpalm","treefern","bigleaf","fern","hibiscus","scute"])for(let w of["","Far","Dot"]){let S=_M[v];f[v+w]=S?S.slice(1).map(M=>rs(e[v+w],S[0],M)):[e[v+w]]}for(let v=0;v<Gt/Mt;v++){let w=yi(5200+v*97),S=yi(1700+v*149),M=[],b=[],m=[],E=()=>w()<.5?-1:1,A=(U,L,N,F,q,B,J,X)=>{for(let G=0;G<14;G++){let ce=w()*Mt,fe=v*Mt+ce,Se=L*(N+(F-N)*Math.pow(w(),1.3)),K=q+(B-q)*w(),we=Ut(fe)+Se,Te=-ce,Fe=J*K;if(!(rf(fe,Se)||jr(Se)-jr(wi(fe))*2<N-.5||M.some(Q=>dm(Q.x-we,Q.z-Te)<Fe+Q.room))){M.push({n:U,away:jr(Se)>24,v:sf(w()*f[U].length),x:we,z:Te,s:K,r:X===void 0?w()*6.28:(w()-.5)*X,tint:.95+w()*.08,room:Fe*.6}),b.push({name:U,x:we,z:Te,s:K});return}}};for(let U of[-1,1])for(let L=0;L<12;L++){let N=(L+.5+(U>0?.25:-.1))*5,F=v*Mt+N,q=U*(11.6+.25*os(L*2.1+v)),B=.98+.26*os(L*1.9+v*2+U);rf(F,q)||(M.push({n:"scute",v:0,x:Ut(F)+q,z:-N,s:B,r:-Math.atan(wi(F))+.1*os(L*3.3),tint:.96+.06*os(L*2.7),room:.7}),b.push({name:"scute",x:Ut(F)+q,z:-N,s:B}))}let I=U=>{let L=[],N=U==="Dot"?3:U?5:7,F=U==="Dot"?5:U?6:12;for(let q=0;q<18;q++)for(let B of[-1,1])for(let J=0;J<N;J++){let X=yi(v*5e3+q*40+J*2+(B>0?1:0)+3),G=(q+.25+J%2*.5)*Mt/18,ce=v*Mt+G,fe=1.72+.2*X(),Se=B*(7.5+J*3.15+.2*X());L.push({m:vM(q*31+J*7+v,mM[sf(X()*5)],F,.17/fe),x:Ut(ce)+Se,z:-G,s:fe,r:(X()-.5)*.3})}return L};for(let U=0;U<5;U++){let L=(U+.2+S()*.6)*Mt/5,N=v*Mt+L,F=.7+S()*.9,q=(S()-.5)*2*3.6;rf(N,q)||(m.push({m:Zr(v*9+U+1100,l,.06/F,u),x:Ut(N)+q,z:-L,s:F,r:S()*6,y:.012}),a.push({s:N,o:q,r:F}))}let O=["fig","fanpalm","treefern","fig","fanpalm","treefern","fanpalm"];for(let U=0;U<12;U++)A(O[(U*2+v)%7],U%2?1:-1,U<8?14.4:24,U<8?25:44,.85,1.15,3.3,1.2);for(let U=0;U<4;U++)A("bigleaf",U%2?1:-1,13.8,26,.8,1.15,2.2,1);for(let U=0;U<4;U++)A("hibiscus",U%2?1:-1,13.4,22,.8,1.15,1.7,.9);for(let U=0;U<7;U++)A("fern",E(),13.2,30,.8,1.25,1.4);for(let U=0;U<14;U++){let L=w()*Mt,N=v*Mt+L,F=E()*(un+.4+w()*w()*4.5),q=.14+w()*.22;M.push({n:"crumb",c:[[214,176,200],[170,140,180],[232,205,214]][sf(w()*3)],x:Ut(N)+F,y:q*.25,z:-L,s:q,r:w()*6,room:0})}o.push(tf(n,{mats:s,models:e,kinds:f,shadows:el,blue:r,items:M,dark:b,pads:I,wet:m,cut:4,ground:U=>nl(v,U,pM,!1,gM)}))}gr(0);let p=yi(15),h=new ct;for(let v=0;v<12;v++){let w=v/12*2*hm+p()*.2-.3,S=.85+p()*.4,M=new rt(wt(e["ridge"+(1+v%2)]),s.back);M.position.set(os(w)*262,-3,-xr(w)*262),M.rotation.y=-w,M.scale.setScalar(S),M.renderOrder=-9,h.add(M)}let g=[],_=[];for(let v=0;v<9;v++){let w=v/9*6.283+p()*.3,S=(v%3?34:56)+p()*18;g.push({m:e[v%2?"cloud1":"cloud2"],x:os(w)*285,y:S,z:-xr(w)*285,s:1.2+p()*.8,r:-w,tint:1})}for(let v of g)v.m={...v.m,col:v.m.col.map((w,S)=>w*[.93,.7,.9,1][S&3])};for(let v=0;v<64;v++){let w=v*2.39996,S=.055+.62*Math.pow(p(),1.5),M=330;_.push({m:e.star,x:os(w)*xr(S)*M,y:os(S)*M,z:-xr(w)*xr(S)*M,s:1.5+p()*1.7,r:-w})}let y=new rt(wt(Gn(g)),Ke({backdrop:!0,up:!0,round:!0,lump:.7,freq:.05,haze:.05,glow:.1}));y.frustumCulled=!1,y.renderOrder=-8.9;let d=new rt(wt(Gn(_)),Ke({backdrop:!0,up:!0,round:!0,lump:.4,freq:.3,haze:0,glow:.42}));d.frustumCulled=!1,d.renderOrder=-9.6;let c=il(_n("#3f7d63"),s.ground);return c.position.y=-2.4,n.add(h,y,d,c),nf({root:n,mats:s,chunks:o,pools:a,back:h,clouds:y,plain:c,sky:d})}var ta=["#f3b48e","#fbd3b6","#dc9c70","#bb7a4b","#8d5836","#633f29"],no=["#5d3520","#2b2226","#ecbd55","#cf6a2f","#9a6533","#e9e2d8","#f27fb2","#5a8fe0","#8d5fd0"],so=[null,"#ea3a2c","#f58a1f","#f7c325","#5fb04a","#1fa39b","#3f86dd","#8a5fd0","#f27fb2","#3a3446","#f4eee4"],Yi={none:{},bush:{m:"hatBush",over:"top",dye:{hat:1,band:.45}},felt:{m:"hatFelt",over:"top",dye:{felt:1,plait:.45}},cap:{m:"hatCap",over:"top"},pink:{m:"hatPink",over:"top",dye:{pink:1}},dino:{m:"hatDino",over:"all",dye:{dino:1,dinoDark:.7}},astro:{m:"hatAstro",over:"all",dye:{suitWhite:1}},pirate:{m:"hatPirate",over:"top",dye:{pirate:1}},hero:{m:"hatHero",dye:{heroTrim:1}},cow:{m:"hatCow",over:"top",dye:{cowHat:1}},roo:{m:"hatRoo",over:"all",dye:{roo:1,rooLight:1.5}},fire:{m:"hatFire",over:"top",dye:{helmet:1}},cat:{m:"hatCat",over:"all",dye:{cat:1}},shark:{m:"hatShark",over:"all",dye:{sharkSkin:1}},knight:{m:"hatKnight",over:"all",dye:{stripe:1}},wizard:{m:"hatWizard",over:"top",dye:{robe:1}}},jo={short:"hairShort",long:"hairLong",curly:"hairCurly",pigs:"hairPigs",spiky:"hairSpiky",bun:"hairBun",pony:"hairPony",bob:"hairBob",mohawk:"hairMohawk",bald:null},io={tee:{m:"body",arm:["shirt"],dye:{shirt:1}},stripes:{m:"bodyStripes",arm:["shirt"],dye:{shirt:1}},overalls:{m:"bodyOveralls",arm:["shirt"],dye:{shirt:1}},dino:{m:"bodyDino",back:"dino",arm:["dino","dino"],dye:{dino:1,dinoBelly:1.5}},astro:{m:"bodyAstro",back:"pack",arm:["suitWhite","button"],dye:{suitWhite:1}},pirate:{m:"bodyPirate",arm:["stripe"],dye:{stripe:1}},hero:{m:"bodyHero",back:"cape",arm:["hero","heroTrim"],dye:{hero:1}},cow:{m:"bodyCow",arm:["denim"],dye:{denim:1}},roo:{m:"bodyRoo",back:"roo",arm:["roo","roo"],dye:{roo:1,rooLight:1.5}},fire:{m:"bodyFire",arm:["fire","leather"],dye:{fire:1}},cat:{m:"bodyCat",back:"cat",arm:["cat","cat"],dye:{cat:1}},shark:{m:"bodyShark",back:"shark",arm:["sharkSkin","sharkSkin"],dye:{sharkSkin:1}},knight:{m:"bodyKnight",arm:["steel","steelDark"],dye:{button:1}},wizard:{m:"bodyWizard",arm:["robe"],dye:{robe:1}}},ea={pants:{m:"legs"},shorts:{m:"legsShorts",bare:!0},skirt:{m:"legsSkirt",bare:!0,dye:{skirt:1}},dino:{m:"legsPaws",dye:{dino:1}},astro:{m:"legsBoots",paint:{navy:"suitWhite",boot:"panel",cuff:"button"},dye:{navy:1}},pirate:{m:"legsBoots",paint:{navy:"pirate",boot:"boot",cuff:"leather"}},hero:{m:"legsBoots",paint:{navy:"hero",boot:"heroTrim",cuff:"heroTrim"},dye:{navy:1}},cow:{m:"legsBoots",paint:{navy:"denim"},dye:{}},roo:{m:"legsPaws",paint:{dino:"roo"},dye:{dino:1}},fire:{m:"legsBoots",paint:{navy:"fire",boot:"pirate",cuff:"fireBand"},dye:{navy:1}},cat:{m:"legsPaws",paint:{dino:"cat"},dye:{dino:1}},shark:{m:"legsPaws",paint:{dino:"sharkSkin"},dye:{dino:1}},knight:{m:"legsBoots",paint:{navy:"steel",boot:"steelDark",cuff:"steel"}},wizard:{m:"legsRobe",dye:{robe:1}}},na=[{id:"plain",wear:{hat:"bush",top:"tee",legs:"pants"}},{id:"dino"},{id:"astro"},{id:"pirate"},{id:"hero"},{id:"cow"},{id:"fire"},{id:"roo"},{id:"cat"},{id:"shark",price:30},{id:"knight",price:40},{id:"wizard",price:50}].map(i=>({...i,wear:i.wear||{hat:i.id,top:i.id,legs:i.id}})),lf=[{hat:"bush",hair:"short",top:"tee",legs:"pants",skin:0,tint:0,dye:0},{hat:"bush",hair:"short",top:"tee",legs:"pants",skin:0,tint:0,dye:3}],As=i=>[1,3,5].map(e=>parseInt(i.slice(e,e+2),16)),af=i=>i[0]<<16|i[1]<<8|i[2],yM=(i,e)=>As(i).map(t=>Math.round(e>1?t+(255-t)*(e-1):t*e));function cf(i){let e={},t=new Map,n=h=>e[h]||(e[h]=wt(i[h])),s={},r=56,o=.76,a=h=>Math.floor((h/o+1)*r/2),l=h=>{if(s[h])return s[h];let{pos:g,idx:_}=i[h],y=s[h]=new Float32Array(r*r).fill(9);for(let d=0;d<_.length;d+=3){let[c,v,w]=[_[d]*3,_[d+1]*3,_[d+2]*3],S=(b,m)=>Math.hypot(g[b]-g[m],g[b+2]-g[m+2]),M=Math.min(24,Math.ceil(Math.max(S(c,v),S(v,w),S(w,c))/(o/r)));for(let b=0;b<=M;b++)for(let m=0;m<=M-b;m++){let E=b/M,A=m/M,I=1-E-A,O=a(g[c]*I+g[v]*E+g[w]*A),U=a(g[c+2]*I+g[v+2]*E+g[w+2]*A);O>=0&&U>=0&&O<r&&U<r&&(y[U*r+O]=Math.min(y[U*r+O],g[c+1]*I+g[v+1]*E+g[w+1]*A))}}return y},u={hatCap:[.455,.47,.34],hatPirate:[.44,.44,.28]},f=(h,g)=>{let _=`${h}<${g}`;if(e[_])return e[_];let y=i[h.slice(0,-3)],d=y.pos.slice(),[c,v,w]=u[g],S=h==="hairBunHat"?1:h==="hairMohawkHat"?.56:v;for(let M=0;M<d.length;M+=3){let b=d[M+1],m=Math.hypot(d[M],d[M+2]);if(!(b<=c))if(m<S){let E=Math.min(1,w/m);d[M]*=E,d[M+2]*=E,d[M+1]=Math.min(b,c+.05)}else d[M+1]=c+.09*Math.tanh((b-c)/.09)}return e[_]=wt({...y,pos:d})},p=(h,g)=>{if(u[g])return f(h,g);let _=`${h}<${g}`;if(e[_])return e[_];let y=l(g),d=i[h].pos.slice();for(let c=0;c<d.length;c+=3){let v=a(d[c]*1.015),w=a(d[c+2]*1.015);if(v<0||w<0||v>=r||w>=r)continue;let S=9;for(let M=-1;M<2;M++)for(let b=-1;b<2;b++)v+M>=0&&w+b>=0&&v+M<r&&w+b<r&&(S=Math.min(S,y[(w+b)*r+v+M]));d[c+1]=Math.min(d[c+1],S-.012)}return e[_]=wt({...i[h],pos:d})};return{get(h,g,_){let y=g?Object.keys(g):[];if(!y.length)return n(h);let d=h+JSON.stringify(g)+(_||""),c=t.get(d);if(c)return c;let v=_?p(h,_):n(h),w=new Map(y.map(M=>[af(As(Ts[M])),g[M]])),S=new Uint8Array(i[u[_]?h.slice(0,-3):h].col);for(let M=0;M<S.length;M+=4){let b=w.get(S[M]<<16|S[M+1]<<8|S[M+2]);b&&(S[M]=b[0],S[M+1]=b[1],S[M+2]=b[2])}return c=new $n,c.setAttribute("position",v.attributes.position),c.setAttribute("nrm",v.attributes.nrm),c.setAttribute("col",new wn(S,4,!0)),c.setIndex(v.index),c.boundingSphere=v.boundingSphere,t.set(d,c),c}}}var Hu=(i,e)=>{let t={};for(let n in i.paint||{})t[n]=As(Ts[i.paint[n]]);if(e)for(let n in i.dye||{})t[n]=yM(e,i.dye[n]);return t},Vu=(i,e)=>{let t=Yi[e.hat];return t&&t.m?i.get(t.m,Hu(t,so[e.dye])):null};function ll(i,e,{seated:t=!1}={}){let n=new ct,s=new ct,r=new ct,o=new ct,a=d=>{let c=new rt(i.get("face"),e);return c.frustumCulled=!1,d.add(c),c},l=a(n);n.add(s);let u=a(s);s.add(r,o),r.position.y=.98;let f=a(r),p=a(r),h=a(r),g=a(o),_=[-1,1].map(d=>{let c=a(s);return c.position.set(d*.27,.9,0),c});l.visible=!t,p.scale.set(1.015,1,1.015);let y={root:n,chest:s,head:r,legs:l,arms:_,back:o,hat:h,look:null,kind:null,wear(d,c){y.look=d;let v=io[d.top]||io.tee,w=ea[d.legs]||ea.pants,S=so[d.dye],M=Hu(v,S),b=As(ta[d.skin]);u.geometry=i.get(v.m,M),l.geometry=i.get(w.m,w.bare?{...Hu(w,S),skin:b}:Hu(w,S));let[m,E]=v.arm,A=I=>M[I]||As(Ts[I]);_.forEach(I=>{I.geometry=i.get("arm",{shirt:A(m),skin:E?A(E):b})}),f.geometry=i.get("face",{skin:b,cheek:b.map((I,O)=>Math.round(I*[.98,.76,.83][O]))}),y.kind=v.back||null,g.visible=!!v.back&&!t,g.visible&&(g.geometry=i.get("back"+v.back[0].toUpperCase()+v.back.slice(1),v.back==="cape"?{}:M),o.position.set(...q0[v.back])),y.setHat(c?null:Vu(i,d),(Yi[d.hat]||{}).over,(Yi[d.hat]||{}).m)},air(d,c){if(!h.visible)return;let v=d>.02;if(h.position.y=.66*d+(v?.025*Math.sin(c*3)*d:0),h.rotation.set(.1*d,0,.1*d*Math.sin(c*2.1)),v===y.up)return;y.up=v;let w=jo[y.look.hair],S=v?null:(Yi[y.look.hat]||{}).over;p.visible=!!w&&S!=="all",p.visible&&(p.geometry=i.get(S==="top"?w+"Hat":w,{hair:As(no[y.look.tint])},S==="top"&&Yi[y.look.hat].m))},setHat(d,c,v){y.up=!1,h.visible=!!d,d&&(h.geometry=d);let w=jo[y.look.hair],S=d?c:null;if(p.visible=!!w&&S!=="all",p.visible&&(p.geometry=i.get(S==="top"?w+"Hat":w,{hair:As(no[y.look.tint])},S==="top"&&v)),t&&d&&y.open)h.scale.y=1,h.position.y=0;else if(t&&d){let M=d.boundingBox||(d.computeBoundingBox(),d.boundingBox),b=M.max.y>.76?.31/(M.max.y-.45):1;h.scale.y=b,h.position.y=.45*(1-b)}},sway(d,c){g.visible&&(y.kind==="cape"?o.rotation.set(-.02-c*.022-.05*Math.sin(d*9),0,.03*Math.sin(d*5)):y.kind!=="pack"?o.rotation.set(.05*Math.sin(d*7),.28*Math.sin(d*5),0):o.rotation.set(0,0,0))}};return y}var Ti=["surf","dog","flag","cat","pinwheel","balloons","duck","flowers","horns","rockets","teddy","sunnies"].map(i=>({id:i})),ro=100,cl=20,as=[{id:"teal",c:"#189a93"},{id:"red",c:"#e23a2c"},{id:"yellow",c:"#f6b91d"},{id:"green",c:"#5aa83f"},{id:"blue",c:"#3a7fd8"},{id:"purple",c:"#8a5fd0"},{id:"pink",c:"#f07db0"},{id:"white",c:"#efe8dc"},{id:"flames",c:"#33293f",kind:2},{id:"spots",c:"#7cb944",kind:3},{id:"rainbow",c:"#ffffff",kind:1,price:30},{id:"gold",c:"#f7b91a",kind:4,price:60}];function pm(i,e){let t=(a,l)=>{let u=i.get(a),f=af(As(Ts[l])),p=e[a].col,h=[],g=[],_=u.index.array;for(let y=0;y<_.length;y+=3){let d=_[y]*4;(af([p[d],p[d+1],p[d+2]])===f?h:g).push(_[y],_[y+1],_[y+2])}return[h,g].map(y=>{let d=new $n;for(let c of["position","nrm","col"])d.setAttribute(c,u.attributes[c]);return d.setIndex(y),d})},[n,s]=t("uteFront","teal"),[r,o]=t("uteBack","tray");return{panels:n,front:s,tray:r,back:o}}function mm(){let i=["teal","tray"].map(t=>{let n=Ke({lump:.45,freq:.36,paint:!0});return n.userData.own=As(Ts[t]).map(s=>s/255),n}),e=t=>{let n=as.find(r=>r.id===t)||as[0],s=As(n.c).map(r=>r/255);i.forEach((r,o)=>{let a=o===1&&!n.kind,l=a?r.userData.own:s;r.uniforms.uTint.value.set(...l.map((u,f)=>(u/r.userData.own[f])**2)),r.uniforms.uKind.value=a?0:n.kind||0})};return e("teal"),{mats:i,set:e}}var gm="outback-treasure-hunt",uf=()=>11+Math.floor(Math.random()*2),hf=()=>21+Math.floor(Math.random()*14),$e={coins:0,owned:[],looks:lf.map(i=>({...i})),ute:"teal",dry:4,mist:uf(),ride:hf(),won:[],toys:[],bare:1,found:0,place:0},_r=(i,e)=>Number.isInteger(i)&&i>=0&&i<e?i:0,MM=(i,e)=>{i=i&&typeof i=="object"?i:{};let t=(n,s)=>Object.prototype.hasOwnProperty.call(s,i[n])?i[n]:e[n];return{hat:t("hat",Yi),hair:t("hair",jo),top:t("top",io),legs:t("legs",ea),skin:_r(i.skin,ta.length),tint:_r(i.tint,no.length),dye:i.dye===void 0?e.dye:_r(i.dye,so.length)}};try{let i=JSON.parse(localStorage.getItem(gm));if(i&&typeof i=="object"){$e.coins=Number.isInteger(i.coins)&&i.coins>=0?Math.min(i.coins,ro):0;let e=[...na,...as].filter(n=>n.price).map(n=>n.id);$e.owned=Array.isArray(i.owned)?e.filter(n=>i.owned.includes(n)):[],$e.found=_r(i.found,3),$e.place=_r(i.place,$e.found+1),i.dry!==void 0&&($e.dry=_r(i.dry,6)),Number.isInteger(i.mist)&&($e.mist=_r(i.mist,13)),Number.isInteger(i.ride)&&($e.ride=_r(i.ride,36));let t=n=>Array.isArray(n)?Ti.map(s=>s.id).filter(s=>n.includes(s)):[];$e.won=t(i.won),$e.toys=i.bare===1?t(i.toys).filter(n=>$e.won.includes(n)):[],$e.looks=lf.map((n,s)=>MM(Array.isArray(i.looks)?i.looks[s]:null,n)),as.some(n=>n.id===i.ute&&(!n.price||$e.owned.includes(n.id)))&&($e.ute=i.ute)}}catch{}var Gu=0,oo=()=>{clearTimeout(Gu),Gu=0;try{localStorage.setItem(gm,JSON.stringify($e))}catch{}},vr=()=>{Gu||(Gu=setTimeout(oo,1500))};addEventListener("pagehide",oo);document.addEventListener("visibilitychange",()=>{document.hidden&&oo()});var Bt,$s,ia;function sa(){if(Bt){Bt.state==="suspended"&&Bt.resume();return}let i=window.AudioContext||window.webkitAudioContext;if(!i)return;Bt=new i,$s=Bt.createGain(),$s.gain.value=.5,$s.connect(Bt.destination);let e=Bt.createOscillator(),t=Bt.createOscillator(),n=Bt.createBiquadFilter(),s=Bt.createGain(),r=Bt.createOscillator(),o=Bt.createGain();e.type="sawtooth",e.frequency.value=52,t.type="triangle",t.frequency.value=104,n.type="lowpass",n.frequency.value=260,s.gain.value=0,r.frequency.value=13,o.gain.value=.02,r.connect(o),o.connect(s.gain),e.connect(n),t.connect(n),n.connect(s),s.connect($s),e.start(),t.start(),r.start(),ia={o1:e,o2:t,g:s,putt:r,pg:o}}function df(i,e){if(!Bt)return;let t=Bt.currentTime;ia.g.gain.setTargetAtTime(i?.075:0,t,.2),ia.pg.gain.setTargetAtTime(i?.025:0,t,.2),ia.o1.frequency.setTargetAtTime(50+e*16,t,.12),ia.o2.frequency.setTargetAtTime(100+e*32,t,.12),ia.putt.frequency.setTargetAtTime(12+e*5,t,.12)}function At(i,e,t,n,s="sine",r=1){if(!Bt)return;let o=Bt.currentTime+e,a=Bt.createOscillator(),l=Bt.createGain();a.type=s,a.frequency.setValueAtTime(i,o),r!==1&&a.frequency.exponentialRampToValueAtTime(i*r,o+t),l.gain.setValueAtTime(1e-4,o),l.gain.exponentialRampToValueAtTime(n,o+.008),l.gain.exponentialRampToValueAtTime(1e-4,o+t),a.connect(l),l.connect($s),a.start(o),a.stop(o+t+.02)}var SM=[523,587,659,784,880,1047,1175,1319,1568,1760],Xu=i=>{let e=SM[i%10];At(e,0,.12,.3,"triangle"),At(e*1.5,.07,.35,.28,"triangle"),At(e*3,.07,.25,.06)},Mr=()=>At(260,0,.12,.16,"sine",2.2),zi=()=>At(150,0,.12,.2,"sine",.6),Zs=()=>{At(420,0,.09,.3,"triangle",1.5),At(840,.06,.16,.2,"triangle")},lo=()=>[523,659,784,1047,784,1047,1319].forEach((i,e)=>{At(i,.18+e*.1,e===6?.6:.16,.24,"triangle"),At(i/2,.18+e*.1,.16,.12,"square")}),xm=i=>{Bt&&(i?Bt.suspend():Bt.resume())},Wu,ao,ff=()=>{if(!Wu){Wu=Bt.createBuffer(1,Bt.sampleRate,Bt.sampleRate);let e=Wu.getChannelData(0);for(let t=0;t<e.length;t++)e[t]=Math.random()*2-1}let i=Bt.createBufferSource();return i.buffer=Wu,i.loop=!0,i};function ul(i){if(!(!Bt||!ao&&i<.01)){if(!ao){let e=ff(),t=Bt.createBiquadFilter(),n=Bt.createBiquadFilter(),s=Bt.createGain();n.type="highpass",n.frequency.value=700,t.type="lowpass",t.frequency.value=4200,s.gain.value=0,e.connect(n),n.connect(t),t.connect(s),s.connect($s),e.start(),ao={g:s,v:0}}Math.abs(i-ao.v)<.02&&(i>0||ao.v===0)||(ao.v=i,ao.g.gain.setTargetAtTime(i*.13,Bt.currentTime,.25))}}function _m(i=1){if(!Bt)return;let e=Bt.currentTime,t=ff(),n=Bt.createBiquadFilter(),s=Bt.createGain();t.playbackRate.value=.5,n.type="lowpass",n.frequency.setValueAtTime(260,e),n.frequency.exponentialRampToValueAtTime(90,e+3),s.gain.setValueAtTime(1e-4,e),[[.18,.75],[.42,.4],[.75,.62],[1.15,.3],[1.5,.42],[2.2,.14],[3.3,1e-4]].forEach(([r,o])=>s.gain.exponentialRampToValueAtTime(Math.max(1e-4,o*i),e+r)),t.connect(n),n.connect(s),s.connect($s),t.start(e,Math.random()*.5),t.stop(e+3.4)}function Wn(i,e,t,n,s,r=1){if(!Bt)return;let o=Bt.currentTime+i,a=ff(),l=Bt.createBiquadFilter(),u=Bt.createGain();l.type="bandpass",l.Q.value=r,l.frequency.setValueAtTime(n,o),l.frequency.exponentialRampToValueAtTime(s,o+e),u.gain.setValueAtTime(1e-4,o),u.gain.exponentialRampToValueAtTime(t,o+.015),u.gain.exponentialRampToValueAtTime(1e-4,o+e),a.connect(l),l.connect(u),u.connect($s),a.start(o,Math.random()*.5),a.stop(o+e+.02)}var qu=()=>{Wn(0,.7,.5,1800,500,.7),Wn(.08,.5,.25,3500,1200,.8)},pf=()=>{At(150,0,.55,.3,"sawtooth",.7),At(226,.02,.5,.14,"triangle",.7)},mf=()=>{Wn(0,.12,.7,900,300,2),At(120,0,.14,.4,"triangle",.5),Wn(.14,.08,.4,700,300,2)},gf=()=>{for(let i=0;i<4;i++)Wn(.45+i*.32,.12,.35,650,350,2)},xf=()=>{for(let i=0;i<6;i++)Wn(i*.07,.07,.35,i%2?2600:1700,i%2?1800:2600,5)},ra=()=>{Wn(0,.25,.4,400,1500,3),At(180,.02,.2,.35,"sine",2.6),At(520,.2,.12,.25,"triangle",1.5)},co=()=>{At(440,0,.16,.22,"triangle",.8),At(330,.15,.3,.22,"triangle",.7)},vm=i=>{for(let e=0;e<i;e++)At(1500+e*379%900,.06+e*.07,.14,.12,"triangle")},Yu=i=>{for(let e=0;e<i;e++)At(1100-e*60,e*.11,.12,.2,"triangle");At(1320,i*.11+.05,.4,.25,"triangle"),At(1980,i*.11+.05,.35,.12)},$u=()=>{At(190,0,.6,.12,"sawtooth",1.7),Wn(0,.5,.12,500,900,6)},Zu=()=>[1047,1319,1568,2093,2637,3136].forEach((i,e)=>At(i,.35+e*.07,.5,.13)),Ju=()=>{At(300,0,1.1,.25,"triangle",4),At(303,0,1.1,.15,"sine",4)},ym=i=>{At(i?74:86,0,.13,.42,"sine",.55),Wn(0,.06,.1,420,200,1)},Mm=()=>{for(let i=0;i<11;i++)At(170+i*9,i*.085,.07,.1+i*.018,"triangle",.7)},Sm=()=>{Wn(0,.18,.5,700,2600,1.5),[784,988,1175,1568,1976,2349].forEach((i,e)=>At(i,.04+e*.055,.5,.15,"triangle"))},yr;function hl(i){if(!(!Bt||!yr&&i<.02)){if(!yr){let e=Bt.createOscillator(),t=Bt.createOscillator(),n=Bt.createGain(),s=Bt.createBiquadFilter(),r=Bt.createGain();e.type="sawtooth",e.frequency.value=128,t.frequency.value=7,n.gain.value=9,t.connect(n),n.connect(e.frequency),s.type="lowpass",s.frequency.value=620,r.gain.value=0,e.connect(s),s.connect(r),r.connect($s),e.start(),t.start(),yr={o:e,g:r,v:0}}Math.abs(i-yr.v)<.015&&(i>0||yr.v===0)||(yr.v=i,yr.g.gain.setTargetAtTime(i*.075,Bt.currentTime,.08),yr.o.frequency.setTargetAtTime(118+i*52,Bt.currentTime,.1))}}var bm=()=>{At(190,0,.5,.16,"sawtooth",1.9),At(196,.02,.5,.12,"triangle",1.9)},oa=()=>[620,740,660,800,700,900].forEach((i,e)=>At(i,.18+e*.075,.09,.14,"triangle",1.25)),dl=()=>{At(120,0,.4,.26,"sawtooth",1.8),At(300,.3,.22,.2,"triangle",.6),At(180,.46,.25,.22,"triangle",1.7)},wm=()=>At(900,0,.75,.2,"triangle",.3),_f=()=>At(330,0,.22,.24,"triangle",2.1),Em=()=>{Wn(0,.07,.6,1600,500,1),At(700,0,.09,.3,"triangle",.4)},Ku=()=>{At(380,0,.35,.2,"sine",1.9),Wn(0,.2,.12,900,2200,1)},Qu=()=>{gf(),At(294,.5,.28,.22,"triangle",1.25),At(392,.85,.5,.24,"triangle",.85)},Tm=()=>{Wn(0,.9,.35,1500,420,1.6),At(250,0,.6,.12,"sawtooth",.6)},Rs=()=>{At(210,0,.32,.3,"triangle",2.4),At(330,.16,.22,.2,"sine",1.7)},vf=(i,e)=>{if(i){Wn(0,2.5,.2*e,130,240,2.5);for(let t=0;t<12;t++)At(50+t*1.2,.15+t*.17,.15,.15*e,"sawtooth",.85)}else Wn(0,1.7,.14*e,640,230,1.2),At(420,.1,1.2,.025*e,"sine",.6)},Am=i=>{Wn(0,.5+.1*i,.1+.07*i,380+90*i,800+260*i,2.2),At(130+26*i,0,.45+.1*i,.07+.035*i,"sawtooth",1.45)},Rm=()=>{Wn(0,.1,.45,2600,3800,1.5),Wn(.1,1.5,.75,1500,210,.7),At(210,.1,.55,.3,"sawtooth",.4),At(105,.12,.7,.3,"triangle",.45)},yf=i=>Wn(0,.45,.34*i,300,1500,1.1),Cm=()=>{Wn(0,.07,.7,1500,900,.9),At(520,.05,.12,.2,"triangle",1.6)},Pm=()=>{At(150,0,.7,.13,"sawtooth",1.9),At(230,.55,.3,.16,"triangle",1.5)},Mf=()=>{At(880,0,.12,.2,"triangle",1.3),At(1320,.11,.4,.22,"triangle")};var{min:bM,max:ki,abs:Cs,sin:dn,cos:Sf,exp:wf,floor:Im,atan2:wM,PI:pi}=Math,Ps=(i,e,t)=>i<e?e:i>t?t:i,la=(i,e,t)=>i+(e-i)*t,bf=(i,e)=>1-wf(-i*e),Sr=i=>(i=Ps(i,0,1),i*i*(3-2*i)),uo=(i=0,e=0,t=0)=>new ne(i,e,t);function Lm({scene:i,M:e,blob:t,G:n,act:s,X:r,Z:o,seen:a,camera:l,next:u,onward:f,met:p}){let h=new ct;i.add(h);let g=Ke({lump:.55,freq:.45,round:!0}),_=Ke({lump:.4,freq:.6,round:!0}),y=(Oe,_e,Qe)=>{let Ze=new rt(Oe,_e);return Ze.frustumCulled=!1,Qe.add(Ze),Ze},d=new Bn(1,1);d.rotateX(-pi/2);let c=Oe=>{let _e=y(d,Dn(t,Oe),h);return _e.renderOrder=-3,_e.position.y=.07,_e},v=1.3,w=4.5,S=new ct;S.rotation.order="YXZ",S.scale.setScalar(v),h.add(S),y(wt(e.beeBody),g,S);let M=wt(e.beeWing),b=[0,1].map(Oe=>{let _e=y(M,_,S);return _e.position.set(Oe?-.42:.42,.74,0),_e}),m=c(.95),E=uo(),A=uo(),I=uo(),O=uo(),U=uo(),L=null;function N(Oe,_e){let Qe=n.mode==="title",Ze=Qe?Kr[0]:u(Kr,30);if(S.visible=m.visible=!!Ze&&(Qe||Cs(Ze.at-n.run)<a()),!S.visible)return L=null,0;(!L||L.b!==Ze)&&(L={b:Ze,lock:null,how:null,t:0,said:!1},E.set(r(Ze.at)+Ze.side*7,5,o(Ze.at+1))),I.copy(E);let pt=Ze.side,vt=Ze.at-n.run,W=(vt-w)/ki(n.speed,4),zt=3.5,ut=pi,Tt=0,be=0;if(Qe)O.set(.64+.03*dn(_e*.7),.36+.05*dn(_e*1.9),.5).unproject(l).sub(l.position).normalize().multiplyScalar(17).add(l.position),O.distanceTo(E)>8&&E.copy(O),zt=7,ut=wM(E.x-l.position.x,E.z-l.position.z)+.35*dn(_e*.8),Tt=.14*dn(_e*2.6);else if(L.how){let te=L.t+=Oe;if(L.how==="fed"&&te<2.6){let re=te-L.wait,Ie=ki(n.run+9,Ze.at-14);O.set(r(Ie)+pt*3.2+(re>0?1.7*dn(re*5.2):0),4.4+(re>0?1.4*(1-Sf(re*5.2)):0),o(Ie)),zt=re>0?9:6,Tt=re>0?.4*dn(re*11):0}else if(L.how==="hit"&&te<1.9){let re=Sr(te/.7),Ie=n.run+w+.2+8.3*re;O.set(r(Ie)+la(L.lock,n.o*.4+3.4*dn(te*4.4),re),2+2.8*Sr(te/.45)+.6*re*dn(te*8),o(Ie+1.5*re*Sf(te*4.4))),zt=60,Tt=.55*dn(te*4.4+1.5)}else if(L.how==="miss"&&te<.8){let re=L.lock-n.o;O.set(r(Ze.at)+L.lock+(re<0?-1:1)*ki(0,2.75-Cs(re)),1.15,o(Ze.at)),zt=14,ut=pi+te*9,Tt=.4*dn(te*20)}else O.set(r(ki(Ze.at,n.run+16))+pt*26,15,o(ki(Ze.at,n.run+16))),zt=1.7,ut=pt>0?-pi/2:pi/2}else if(n.riding||!f()||p.has(Ze)){L.lock=null,L.said=!1;let te=Sr((26-vt)/14);O.set(r(Ze.at)+pt*la(6.6,4.6,te)+.6*dn(_e*3),5+.5*te+.4*dn(_e*2.3),o(Ze.at+1)),Tt=.3*te*dn(_e*7)}else if(W>2.5)O.set(r(Ze.at)+pt*(6.4+.9*dn(_e*.9)),5+.45*dn(_e*2),o(Ze.at+1));else if(W>.95){L.said||(L.said=!0,bm());let te=Sr((2.5-W)/.9);O.set(r(Ze.at)+la(pt*6.4,n.o*.7+pt*1.6,te),5.2+1.7*te+.25*dn(_e*9),o(Ze.at+1)),zt=5,Tt=.28*te*dn(_e*13),be=-.25*te}else{L.lock===null&&(L.lock=Ps(n.o+n.vo*.12,-6.5,6.5),U.copy(E),U.z-=o(Ze.at));let te=Ps((.95-W)/.95,0,1),re=te*te*(2.2-1.2*te);if(O.set(la(U.x,r(Ze.at)+L.lock,Sr(te*1.15)),la(U.y,2,re),o(Ze.at)+la(U.z,0,te)),zt=60,be=-.75*dn(bM(1,te*1.2)*pi),vt<w+.1){let Ie=Cs(n.o-L.lock)<2.3?"hit":"miss";p.add(Ze),L.how=Ie,L.t=0,Ie==="hit"?(s.spill(),s.hop(3),n.shock=.9,s.slow(8,.4),s.count("bee")):(s.puffs(O.set(r(Ze.at)+L.lock,.3,o(Ze.at)),7),zi(),s.count("beemiss")),O.copy(E)}}E.lerp(O,bf(zt,Oe));let Pt=Ps((E.x-I.x)/ki(Oe,.001)*.05,-.6,.6);S.position.copy(E);let Je=(ut-S.rotation.y)%(2*pi);Je>pi&&(Je-=2*pi),Je<-pi&&(Je+=2*pi);let Ce=bf(8,Oe);S.rotation.y+=Je*Ce,S.rotation.z+=(Tt+Pt-S.rotation.z)*Ce,S.rotation.x+=(be-S.rotation.x)*Ce;let D=.3+.62*dn(_e*47);b[0].rotation.z=D,b[1].rotation.z=pi-D;let T=E.y/Pn[1],$=Ps(4.4-E.y*.3,1.6,3.8);return m.position.x=E.x-Pn[0]*T*.5,m.position.z=E.z-Pn[2]*T*.5,m.scale.set($,1,$),Qe?0:Ps(1.15-Cs(vt)/34,0,1)*(L.lock!==null&&!L.how?1.4:1)}let F=8,q=1.16,B=1.12,J=new ct;h.add(J);let X=["#f58cc2","#a67be2","#5ea9ee"].map(Oe=>wt(rs(e.grubSeg,"grub",Oe))),G=y(wt(rs(e.grubHead,"grub","#f58cc2")),_,J),ce=(Oe,_e,Qe)=>{let Ze=new Di(Oe,_e,Qe);return Ze.frustumCulled=!1,J.add(Ze),Ze};G.rotation.order="YXZ";let fe=X.map(Oe=>ce(Oe,_,3)),Se=ce(d,Dn(t,.8),F+1),K=Array.from({length:F+1},(Oe,_e)=>({row:_e?fe[_e%3]:null,at:Im((_e-1)/3),sq:0,v:0,x:0,y:0})),we=new rn,Te=new Ln,Fe=uo(),Q=uo(0,1,0);Se.renderOrder=-3,fe.forEach((Oe,_e)=>{Oe.count=K.filter(Qe=>Qe.row===Oe).length});let x=null,xe=.7;function pe(Oe,_e){let Qe=n.mode==="title",Ze=Qe?null:u(Qr,24);if(J.visible=!!Ze&&Cs(Ze.at-n.run)<a(),!J.visible){x=null;return}if(!x||x.g!==Ze){x={g:Ze,o:-8.5,over:null,t:0,shy:0,f:n.f};for(let $ of K)$.sq=$.v=0}let pt=Ze.dir,vt=(n.run-Ze.at)*n.f,W=-vt/ki(n.speed,4);x.f!==n.f&&!(n.turn>0)&&(x.f=n.f,Cs(vt)>5&&(x.over=null,x.t=0));let zt=Qr.indexOf(Ze),ut=0;n.f<0?ut=vt>8||x.o>xe+.4?1.6:0:vt<-9?ut=Ps((xe-x.o)/ki(W-.7,.15),0,2.4):vt>8&&(ut=1.6),x.o+=ut*Oe,x.over===null&&vt>-4.6&&(x.over=!n.riding&&pt*n.o<x.o+2&&pt*n.o>x.o-11,x.over||s.count("dodge")),x.over&&x.t===0?vt<-2.2?(n.y=ki(n.y,.75*Sr((vt+4.6)/2.4)),n.vy=0,n.nose=.42):(x.t=.001,n.y=ki(n.y,.75),n.vy=6.6,n.nose=0,s.party(1.1),Rs(),oa(),s.count("bounce")):x.t>0&&(x.t+=Oe);let Tt=x.over===!1&&vt>-8&&vt<5?ki(0,x.o+2.1-pt*n.o):0;x.shy+=(Tt-x.shy)*bf(14,Oe);let be=_e*5.2,Pt=Ps(ut,0,1),Je=x.t>0?wf(-x.t*1.6):0,Ce=o(Ze.at),D=r(Ze.at);K.forEach(($,te)=>{let re=x.o-x.shy*wf(-te*.5)-(te?1.36+(te-1)*q:0)-.1*dn(be-te*.8)*Pt,Ie=D+pt*re,Be=x.over&&vt>-3.4&&vt<2.8&&Cs(pt*re-n.o)<1.7?.42*Sr((vt+3.4)/1.6):0;$.v+=((Be-$.sq)*260-$.v*11)*Oe,$.sq+=$.v*Oe;let ie=Ps($.sq,-.25,.5),he=Ce+.45*dn(te*.75+.6)*(te?1:0),Ne=.16*ki(0,dn(be-te*.8))*Pt+Je*.3*Cs(dn(x.t*13-te*.7));$.x=Ie,$.y=Ne,Fe.set(B*(1+ie*.55),B*(1-ie),B*(1+ie*.55)),$.row?$.row.setMatrixAt($.at,we.compose(A.set(Ie,Ne,he),Te.setFromAxisAngle(Q,-pt*pi/2),Fe)):(G.position.set(Ie,Ne,he),G.scale.copy(Fe)),Se.setMatrixAt(te,we.compose(A.set(Ie-.35,.07,he-.2),Te.identity(),Fe.set(te?2.5:2.9,1,te?2.4:2.8)))});for(let $ of[...fe,Se])$.instanceMatrix.needsUpdate=!0;let T=Sr((vt+24)/12)*(vt<6?1:0);G.rotation.y=-pt*pi/2*(1-T)+-pt*pi*.92*T,G.rotation.x=.1*dn(_e*2.3)*Pt,G.rotation.z=Je*.25*dn(x.t*12),!(!n.riding||vt<-3||vt>3||x.t)&&(x.t=.001,oa())}let Ae=58,ye=["#f58cc2","#5ea9ee","#ffb04a"].map(Oe=>wt(rs(e.flutter,"flutter",Oe))),ze=wt(e.flutterBody),Rt=[0,1,2].map(Oe=>{let _e=new ct,Qe=[0,1].map(()=>y(ye[Oe%3],_,_e));return y(ze,_,_e),_e.rotation.order="YXZ",h.add(_e),Qe[0].position.x=.05,Qe[1].position.x=-.05,{g:_e,w:Qe,shade:c(.6)}}),gt=(Oe,_e)=>{let Qe=dn(Oe*91.7+_e*47.3)*9301.7;return Qe-Im(Qe)};function Vt(Oe,_e){let Qe=n.mode==="title"||n.back?130:8,Ze=Math.ceil((n.s-Qe)/Ae),pt=ht.uWet.value>0;Rt.forEach((vt,W)=>{let zt=Ze+((W-Ze)%3+3)%3,ut=(zt%11+11)%11,Tt=zt*Ae;if(vt.g.visible=vt.shade.visible=!pt&&Cs(Tt-n.s)<a(),!vt.g.visible)return;let be=_e*.7+ut*2,Pt=zt%2?1:-1,Je=Ut(Tt)+Pt*(8.6+1.2*gt(ut,1))+1.7*dn(be),Ce=3.4+1.6*gt(ut,2)+.7*dn(be*2.1)+.12*dn(_e*15+W),D=-Tt+1.7*Sf(be*.8),T=.95*Cs(dn(_e*8.5+W*1.3))+.12;vt.g.position.set(Je,Ce,D),vt.g.rotation.set(.5,be*.6+ut,.2*dn(be)),vt.g.scale.setScalar(1.15),vt.w[0].rotation.z=T,vt.w[1].rotation.z=pi-T,vt.shade.position.set(Je-Pn[0]*Ce*.6,.07,D-Pn[2]*Ce*.6),vt.shade.scale.set(1.5,1,1.5)})}return{root:h,step(Oe,_e){let Qe=N(Oe,_e);pe(Oe,_e),Vt(Oe,_e),hl(Qe)},fresh(){L=x=null,hl(0)},hungry(Oe){let _e=L&&!L.how&&!p.has(L.b)&&S.visible?L.b:null,Qe=_e?(_e.at-n.run-w)/ki(n.speed,4):9;return Qe<Oe&&Qe>.12?_e:null},feed(Oe){L.how="fed",L.t=0,L.wait=Oe},mouth(Oe){return Oe.set(E.x,E.y-.5,E.z)},shift(Oe){E.z+=Oe},drift(Oe){return Qr.forEach((_e,Qe)=>{let Ze=_e.at-n.run;Ze<34&&Ze>-5&&(Oe=n.plan.grub===Qe?Ps(Oe,-1,0)*_e.dir:_e.dir*5.6)}),Kr.forEach(_e=>{let Qe=_e.at-n.run;Qe<24&&Qe>-3&&(Oe=0)}),Oe},showAll(Oe){for(let _e of h.children)_e.visible=Oe},test:{get fly(){return L},get walk(){return x},bee:S,parts:K,p:E}}}var{min:fl,max:Hi,abs:Js,sin:ln,cos:Is,exp:Tf,floor:Ef,atan2:Dm,PI:br,random:Xn,hypot:Nm}=Math,ju=Gt*2+Ys,Ks=(i,e,t)=>i<e?e:i>t?t:i,wr=(i,e,t)=>i+(e-i)*t,Ls=(i,e)=>1-Tf(-i*e),ls=i=>(i=Ks(i,0,1),i*i*(3-2*i)),Er=(i=0,e=0,t=0)=>new ne(i,e,t),Af=2.1;function Um({scene:i,M:e,blob:t,sheet:n,geo:s,G:r,act:o,X:a,Z:l,seen:u,camera:f,next:p,onward:h,met:g}){let _=new ct;i.add(_);let y=Ke({lump:.42,freq:.55,round:!0}),d=Ke({lump:.5,freq:.13,round:!0}),c=(P,V,H)=>{let Y=new rt(typeof P=="string"?wt(e[P]):P,V);return Y.frustumCulled=!1,H.add(Y),Y},v=new Bn(1,1);v.rotateX(-br/2);let w=(P,V,H,Y=_)=>{let ve=new Di(P,V,H);return ve.frustumCulled=!1,Y.add(ve),ve},S=P=>{let V=el[P],H=12,Y=new Bn(V*2,V*2,H,H),ve=Object.keys(el).indexOf(P),ae=Y.attributes.uv;Y.rotateX(-br/2);for(let Ye=0;Ye<ae.count;Ye++)ae.setXY(Ye,(ve%4+ae.getX(Ye))/4,(3-Ef(ve/4)+ae.getY(Ye))/4);let De=c(Y,Dn(n,.6),_);return De.position.y=.06,De.renderOrder=-4,De},M=new rn,b=new Ln,m=new Si,E=Er(),A=Er(),I=Er(),O=()=>r.mode==="collect"||r.mode==="both",U=(P,V)=>{let H=ln(P*91.7+V*47.3)*9301.7;return H-Ef(H)},L=(P,V,H,Y,ve,ae,De=0,Ye=0,le=0)=>P.setMatrixAt(V,M.compose(A.set(H,Y,ve),b.setFromEuler(m.set(De,Ye,le)),E.set(ae,ae,ae))),N=44,F=["#46a04a","#7dc84c"].map(P=>w(wt(rs(e.jungleLeaf,"jungle",P)),y,N/2)),q=Array.from({length:N},()=>({t:9,life:1}));function B(P,V,H,Y,ve,ae,De=0){for(let Ye of q){if(!P)break;if(Ye.t<Ye.life)continue;P--;let le=Xn()*6.283;Object.assign(Ye,{t:0,life:1.1+Xn()*.8,x:V+(Xn()-.5)*ve,y:H+(Xn()-.5)*ve*.6,z:Y+(Xn()-.5)*2,vx:Is(le)*ae,vy:ae*(.3+Xn()*.7),vz:ln(le)*ae+De,r:Xn()*6,w:(Xn()-.5)*12,k:.32+Xn()*.3,fall:De?1.5:7})}}function J(P){let V=[0,0];q.forEach((H,Y)=>{if(H.t+=P,H.t>=H.life)return;H.vy-=H.fall*P,H.vx*=Tf(-.8*P),H.x+=H.vx*P,H.y=Hi(.1,H.y+H.vy*P),H.z+=H.vz*P,H.r+=H.w*P;let ve=Y%2;L(F[ve],V[ve]++,H.x,H.y,H.z,H.k*fl(1,H.t*8,(H.life-H.t)*4),H.r,H.r*.7,H.r*.4)}),F.forEach((H,Y)=>{H.count=V[Y],H.visible=V[Y]>0,H.instanceMatrix.needsUpdate=!0})}let X={p:0,swell:0,wind:0},G=null;function ce(P){let V=X.p%1;X.p+=P/6.8;let H=X.p%1,Y=H<.42?ls(H/.42):1-ls((H-.5)/.42),ve=ju-r.run,ae=r.mode==="title"?.35:ls((170-ve)/95),De=r.mode==="title"?.35:.35+.65*ls((190-ve)/150);!(G&&G.big>0)&&be.wake<.2&&(H<V&&vf(!0,De),V<.5&&H>=.5&&vf(!1,De));let Ye=G?G.big:0;X.swell+=(Ye-X.swell)*Ls(Ye>X.swell?3:9,P),X.wind+=((G?G.wind:0)-X.wind)*Ls(G&&G.wind>0?14:3,P),ht.uHeave.value.set((.75+1.75*Y)*(1-.8*ae)+1.5*X.swell,0,.0028,X.wind*(1+.16*ln(ht.uTime.value*26)))}let fe=1.12,Se=-1.7,K=(P,V)=>{let H=new ct,Y=new ct;_.add(H),H.scale.setScalar(P),H.add(Y),c(wt(V?V(e.walker):e.walker),y,Y);let ve=new ct;ve.position.set(0,2.9,.93),Y.add(ve);let ae=c("walkerEyes",y,ve),De=c("walkerLids",y,ve),Ye=[-.5,.5].map(de=>{let nt=c("walkerLeg",y,H);return nt.position.x=de,nt}),le=[-1,1].map(de=>{let nt=c(wt(V?V(e.walkerArm):e.walkerArm),y,Y);return nt.position.set(de*.82,2.95,.15),nt.rotation.y=de<0?br:0,nt});return{g:H,body:Y,eyes:ae,lids:De,legs:Ye,arms:le,size:P,shade:S("walker"),up:0,vu:0,eye:0,raise:[0,0]}},we=P=>{let V=P.col.slice();for(let H=0;H<V.length;H+=4){let[Y,ve,ae]=[V[H],V[H+1],V[H+2]];if(ve>Y*1.15&&ve>110){let De=Ks((Y-40)/75,0,1);V[H]=wr(214,255,De),V[H+1]=wr(96,146,De),V[H+2]=wr(190,214,De)}}return{...P,col:V}},Te=K(fe,null),Fe=K(.52,we),Q=null,x=new ct,xe=Ke({lump:.5,freq:.62,glow:.1});_.add(x),[[0,.52,0],[-.52,.12,.16],[.52,.12,.1]].forEach(([P,V,H],Y)=>{let ve=c(s.coin,xe,x);ve.position.set(P,V,H),ve.rotation.z=[0,.35,-.35][Y]});let pe=0;function Ae(P,V,H,Y,ve,ae,De,Ye,le,de,nt){P.vu+=(((Ye?1:0)-P.up)*150-P.vu*11)*le,P.up+=P.vu*le,P.eye+=((Ye?1:0)-P.eye)*Ls(11,le);let He=Ks(P.vu*.035,-.12,.12),st=ln(de*.9+P.size*9)>.988;P.g.position.set(V,Y,H),P.g.rotation.y=ve,P.body.position.y=P.up+.1*Js(ln(De))*ae,P.body.rotation.z=.09*ln(De)*ae+.02*ln(de*1.1),P.body.scale.set(1-He*.5,1+He,1-He*.5),P.eyes.visible=P.eye>.15&&!st,P.eyes.scale.set(1,Hi(.12,P.eye),1),P.lids.visible=!P.eyes.visible,P.legs.forEach((yt,Yt)=>{let tn=De+Yt*br;yt.position.y=P.up+Hi(0,Is(tn))*.22*ae,yt.rotation.x=ln(tn)*.55*ae,yt.visible=P.up>.05}),P.arms.forEach((yt,Yt)=>{let tn=nt&&nt[0]===(Yt?1:-1)?nt[1]:0;P.raise[Yt]+=(tn-P.raise[Yt])*Ls(12,le),yt.rotation.z=-1.25+.25*ln(De+Yt*br)*ae+P.raise[Yt]}),P.shade.position.set(V,.06,H),P.shade.scale.setScalar(P.size*(1-fl(.5,Y*.08)))}function ye(P,V){let H=r.mode==="title"?null:p(eo,26),Y=!!H&&Js(H.at-r.run)<u();for(let hn of[Te,Fe])hn.g.visible=hn.shade.visible=Y;if(!Y){Q=null,pe=0,x.visible=!1;return}if(!Q||Q.g!==H){Q={g:H,o:-11,y:0,vy:0,how:null,five:!1,said:!1,stride:0,f:r.f,low:0};for(let hn of[Te,Fe])hn.up=hn.vu=hn.eye=0}let ve=H.dir,ae=(r.run-H.at)*r.f,De=-ae/Hi(r.speed,4),Ye=ae>-54||Q.said;Ye&&!Q.said&&(Q.said=!0,Pm()),Q.f!==r.f&&!(r.turn>0)&&(Q.f=r.f,Js(ae)>7&&(Q.how=null,Q.five=!1));let le=0;Te.up>.8&&(le=r.f<0||ae>6?Q.o<12.5?2.4:0:ae<-6.5?Ks((Se-Q.o)/Hi(De-.6,.15),0,3.6):0),Q.o+=le*P,Q.stride+=(2+le*2.2)*P*(le>.05?1:0);let de=ve*r.o>Q.o+2.3||ve*r.o<Q.o-5.6,nt=h()&&!r.riding&&(!g.has(H)||Q.five);!Q.how&&ae>-7&&(Q.how=!de&&nt?"hop":"pass",Q.how==="hop"?(Q.vy=13,Rs(),o.count("treehop")):nt&&!Q.five&&o.count("dodge"),de||g.add(H)),Q.how==="pass"&&!de&&nt&&!Q.done&&ae<-3.5&&(Q.how="hop",Q.five=!1,Q.vy=15,g.add(H),Rs(),o.count("treehop")),!O()&&Q.how==="pass"&&de&&nt&&!Q.five&&ae<-1&&(Q.five=!0,g.add(H)),(Q.vy||Q.y>0)&&(Q.vy-=25*P,Q.y+=Q.vy*P,Q.y<=0&&(Q.y=Q.vy=0,Te.vu-=5,Fe.vu-=5,zi())),Q.how==="hop"&&!Q.low&&ae>-2.4&&(Q.low=1,B(12,a(H.at)+r.o,3.4,l(H.at),3,3),o.spill(),r.shock=.8,oa()),Q.five&&!Q.done&&ae>-.8&&(Q.done=!0,o.hand(I),B(9,I.x,I.y,I.z,.8,3.4),Cm(),o.treat(x.position,3),o.party(1.1),o.count("five"),Te.vu+=6,Fe.vu+=7);let He=Ks(le,0,1),st=ls((ae+26)/16)*(ae<5?1:0),yt=ve*wr(.95,.12,st)*(He||st?1:.3),Yt=Ye&&Te.up>.6&&ae<1.6&&!r.riding&&h()&&Q.how!=="hop",tn=Yt?[ve,Q.five&&ae>-3.4?.36:1.15+.12*ln(V*8)]:ae>0&&ae<14?[ve,1.7+.35*ln(V*9)]:null,Ht=a(H.at)+ve*Q.o,Ct=l(H.at);Ae(Te,Ht,Ct,Q.y,yt,He,Q.stride,Ye,P,V,tn);let kt=Yt&&!Q.done&&(Q.five||!g.has(H));if(pe+=((kt?1:0)-pe)*Ls(kt?9:30,P),x.visible=pe>.03,x.visible){let hn=Te.arms[ve>0?1:0];hn.updateWorldMatrix(!0,!1),hn.localToWorld(x.position.set(2,1.25,0)),x.position.y+=.35,x.position.z+=.65,x.rotation.set(0,.5*ln(V*2.2),.05*ln(V*3)),x.scale.setScalar(1.5*pe)}let Zt=Q.o-3.5,Jt=Q.o>-10.9?He:0;Ae(Fe,a(H.at)+ve*Zt,Ct+1.1,Q.y*.8+.22*Js(ln(Q.stride*1.9))*Jt,yt,Jt,Q.stride*1.9,Ye&&ae>-48,P,V+1,ae>-20&&ae<14?[ve,1.6+.4*ln(V*11)]:null)}let ze=[Er(),Er(),Er(),Er()],Rt=new ct;_.add(Rt),c("crocTail",Ke({lump:.5,freq:.3,round:!0,neck:ze}),Rt);let gt=9,Vt=w(v,Dn(t,.62),gt);Vt.renderOrder=-3;let Oe=17.5,_e=null,Qe=Er();function Ze(P,V){let H=r.mode==="title"?null:p(to,26),Y=!!H&&Js(H.at-r.run)<u();if(Rt.visible=Vt.visible=Y,!Y){_e=null;return}(!_e||_e.q!==H)&&(_e={q:H,how:null,phi:1.1,h:1.2,jump:!1,n:0});let ve=H.side,ae=(r.run-H.at)*r.f,De=-ae/Hi(r.speed,4),Ye=h()&&!_e.how&&!g.has(H),le=.55,de=17.8;_e.jump&&Ye&&o.hang(De);let nt=(_e.how?-1:1)*(1.1+.1*ln(V*1.3)),He=1.1+.45*ln(V*1.9),st=4,yt=3.2,Yt=ve*r.o>-1.7;if(Ye&&De<3.6&&De>le){let kt=(3.6-De)*2.75;nt=1-.42*(.5-.5*Is(kt)),He=5+.5*ln(kt),yt=6.4,st=7;let Zt=Ef(kt/br);Zt>_e.n&&(_e.n=Zt,Zt%2&&yf(.5))}else if((Ye||_e.how)&&De<=le&&De>-le){_e.sung||(_e.sung=!0,yf(1));let kt=(le-De)/(2*le);nt=wr(1,-1,ls(kt)),He=wr(4.4,r.riding?.9:O()&&(Yt||_e.jump)?2.75:1.35,ls(kt*2.6)),yt=4.6,st=40}Ye&&r.riding&&De<.36&&(_e.leap||(_e.leap=!0,o.hop(6.6))),Ye&&De<.03&&(g.add(H),r.riding?_e.how="over":_e.jump?(_e.how="over",o.mateHead(I),o.treat(I.setY(I.y-1),3),o.party(1.2),o.count("over")):Yt?(_e.how="swish",r.whirl=1.5,o.spill(),o.hop(4.6),o.slow(5,1),r.shock=1.3,Rs(),Ju(),o.count("swish")):(_e.how="miss",o.count("missed")));let tn=Ls(st,P);_e.phi+=(nt-_e.phi)*tn,_e.h+=(He-_e.h)*tn,_e.arch=(_e.arch??yt)+(yt-(_e.arch??yt))*Ls(st,P);let Ht=_e.phi,Ct=.1*ln(V*2.1);Rt.position.set(a(H.at)+ve*Oe,0,l(H.at)),Rt.rotation.y=ve*br/2,ze[0].set(0,-.2,0),ze[1].set(ve*ln(Ht*.35)*de*.3,_e.arch,-Is(Ht*.35)*de*.3),ze[2].set(ve*ln(Ht*.75+Ct)*de*.72,_e.arch*.75+_e.h*.4,-Is(Ht*.75+Ct)*de*.72),ze[3].set(ve*ln(Ht)*de,_e.h,-Is(Ht)*de);for(let kt=0;kt<gt;kt++){let Zt=(kt+.5)/gt,Jt=1-Zt;Qe.set(0,0,0).addScaledVector(ze[0],Jt*Jt*Jt).addScaledVector(ze[1],3*Jt*Jt*Zt).addScaledVector(ze[2],3*Jt*Zt*Zt).addScaledVector(ze[3],Zt*Zt*Zt);let hn=Rt.position.x+ve*Qe.z,gi=Rt.position.z-ve*Qe.x,C=Qe.y/Pn[1],z=wr(4.2,2,Zt)*(1+Qe.y*.05);Vt.setMatrixAt(kt,M.compose(A.set(hn-Pn[0]*C*.6,.075,gi-Pn[2]*C*.6),b.identity(),E.set(z,1,z)))}Vt.instanceMatrix.needsUpdate=!0}let pt=new ct;_.add(pt);let vt=[[-1.1,.9,1],[1.2,.5,.85],[.1,-.6,1.1],[.2,1.9,.7]].map(([P,V,H])=>{let Y=c("curl",Ke({lump:.4,freq:.6,round:!0,glow:.16}),pt);return Y.position.set(P,V,0),Y.scale.setScalar(H),Y}),W=c(v,Dn(t,.7),_);W.renderOrder=-3,W.position.y=.07;let zt=c(s.hatBush,y,_),ut={t:9};function Tt(P,V){let H=r.mode==="title"?null:p(al,24);if(zt.visible=ut.t<2,zt.visible){let de=ut.t+=P,nt=fl(1,de/1.7);zt.position.set(ut.x+ut.s*4.5*nt,ut.y+5.5*de-2.2*de*de,ut.z+(4+9*de)*de),zt.rotation.set(de*5,de*7,de*3),zt.scale.setScalar(fl(1,(2-de)*4))}if(!H||Js(H.at-r.run)>110){G=null,pt.visible=W.visible=!1;return}(!G||G.q!==H)&&(G={q:H,n:0,big:0,wind:0,how:null,held:!1,lock:null,t:0});let Y=G,ve=(H.at-r.run)/Hi(r.speed,4);if(h()&&!Y.how&&!g.has(H)){for(let[de,nt,He]of[[1,5,.35],[2,3.9,.65],[3,2.8,1]])ve<nt&&Y.n<de&&(Y.n=de,Y.big=He,Y.wind=-.35*de,Am(de));ve<1.55&&Y.n===3&&(Y.n=4,Y.big=0,Y.wind=1.5,Y.t=0,r.quake=1,Rm(),ie.wake=3,Y.lock=Ks(r.o+r.vo*.15,-6,6)),Y.n<4&&Y.n>1&&Xn()<P*9*Y.n&&B(1,a(r.run+8)+(Xn()-.5)*22,2+Xn()*4,l(r.run+4+Xn()*16),1,.6,-13),Y.n===4&&ve<.02&&(Y.how=r.riding?"pass":Js(r.o-Y.lock)>2.7?"miss":Y.held?"held":"blown",g.add(H),Y.how==="held"?(o.mateHead(I),o.treat(I.setY(I.y+.8),3),o.party(1.2),oa(),o.count("held")):Y.how==="blown"?(o.mateHead(I),r.shock=1.4,o.slow(5,.9),B(8,I.x,I.y,I.z,2,3),co(),r.hat?(zt.geometry=s[r.hat],Object.assign(ut,{t:0,x:I.x,y:I.y,z:I.z,s:r.o>0?-1:1}),r.hat=null,r.lost=!0,o.count("hat")):o.count("blown")):o.count("miss"))}else!Y.how&&Y.n<4&&(Y.n=0,Y.big=Y.wind=0);if(Y.n===4&&(Y.t+=P,Y.wind=1.5*Tf(-Hi(0,Y.t-.9)*2.4),Y.t<1.5)){for(let de=0;de<2;de++)if(Xn()<.55){let nt=34+Xn()*14;B(1,a(r.run+nt)+(Xn()-.5)*26,1+Xn()*5,l(r.run+nt),1,1.2,30+Xn()*10)}}let De=Y.n===4?Y.how?Y.t0=(Y.t0??0)-P*34:ve*(Hi(r.speed,4)+24):99;if(pt.visible=W.visible=Y.n===4&&De>-22&&De<60&&Y.lock!==null,!pt.visible)return;let Ye=r.run+De,le=fl(1,Y.t*5);pt.position.set(a(Ye)+Y.lock,1.75+.15*ln(V*17),l(Ye)),pt.scale.setScalar(1.25*le),vt.forEach((de,nt)=>{de.rotation.z=-V*(9+nt*2)+nt}),W.position.x=pt.position.x,W.position.z=pt.position.z,W.scale.set(5*le,1,3.4*le),Xn()<P*26&&B(1,pt.position.x,1.6,pt.position.z,3,2,20)}let be={wake:0,look:[0,0],lids:[.42,.42]},Pt=new ct;_.add(Pt);let Je=c("crocFace",d,Pt),Ce=c("crocFaceFar",d,Pt),D=S("crocFace"),T=.46,$=Ke({lump:.18,freq:.3,round:!0,glow:.06}),te=[-5.1,5.1].map(P=>{let V=new ct;V.position.set(P,6.7,-4.6),Pt.add(V);let H=c("crocEye",$,V),Y=c("crocLid",d,V);return H.rotation.order="YXZ",{g:V,ball:H,lid:Y,open:0,v:0}}),re=w(wt(e.zed),Ke({lump:.4,freq:.6,round:!0,glow:.22}),3);function Ie(P,V){let H=ju-r.run,Y=r.mode!=="title"&&H<u();if(Pt.visible=D.visible=re.visible=Y,!Y){be.wake=0;return}let ve=a(ju),ae=l(ju)-of,De=r.chestT||0,Ye=r.stage;Je.visible=H<90,Ce.visible=!Je.visible,Pt.position.set(ve,0,ae),D.position.set(ve,.06,ae),Pt.scale.set(1,1+.018*ln(X.p*2*br-.6),1);let le=0,de=0;if(Ye==="go")le=H<46&&H>27?.34:0;else if(Ye==="chest")le=De>2&&De%4>2.9?.3:0;else if(Ye==="open")le=De<.8?0:1,De>2.05&&De<2.4&&(le=0),De>.8&&De<.8+P*1.5&&$u(),De>2.05&&De<2.05+P*1.5&&Mf();else if(Ye==="end"){let He=(De+.6)%5;le=He>4.4&&He<4.7?0:.85,He>4.4&&He-P<=4.4&&Mf()}else Ye==="leap"&&(le=De<2.7?1:0,de=De<2.6?1:0);let nt=Ye==="open"?De>.7:Ye==="end"||Ye==="leap"&&De<2.7;be.wake+=((nt?1:0)-be.wake)*Ls(5,P),Ye==="open"&&De>.6&&!be.told&&(be.told=!0,ie.wake=6),Ye==="go"&&(be.told=!1),I.set(a(r.run)+r.o,1.6,l(r.run)),te.forEach((He,st)=>{let yt=st?le:de;He.v+=((yt-He.open)*190-He.v*22)*P,He.open+=He.v*P,He.lid.rotation.x=wr(T,-.72,Ks(He.open,0,1.1));let Yt=I.x-(ve+He.g.position.x),tn=I.y-6.7,Ht=I.z-(ae-4.6),Ct=Ks(Dm(Yt,Ht),-.45,.45),kt=Ks(-Dm(tn,Nm(Yt,Ht)),-.2,.26),Zt=Ls(6,P);He.ball.rotation.y+=(Ct-He.ball.rotation.y)*Zt,He.ball.rotation.x+=(kt-He.ball.rotation.x)*Zt});for(let He=0;He<3;He++){let st=(V/5.4+He/3)%1,yt=ls(st*5)*ls((1-st)*4)*(1-be.wake)*(.8+1.7*st);L(re,He,ve+8.6+3.2*st+.7*ln(st*9+He),9.4+9*st,ae-3+2*st,yt,0,.25*ln(V+He),.22*ln(V*1.4+He*2))}re.instanceMatrix.needsUpdate=!0}let Be=Ke({backdrop:!0,up:!0,round:!0,lump:.07,freq:.3,haze:0,glow:.13}),ie={wake:0,next:9,flick:0},he=new ct;_.add(he);let Ne=["moonCat","moonShut","moonOpen","moonTail"].map(P=>{let V=c(P,Be,he);return V.renderOrder=-9.5,V}),[,qe,k,ge]=Ne;ge.position.set(2.7,-4,-.6);let ue=[.05,.088,4.9],Le=[-1.925,.034,3.3];he.rotation.order="YXZ";function Pe(P,V){he.visible=ht.uStorm.value<.3&&!ht.uMist.value,ht.uMoon.value=he.visible?1:0;let[H,Y,ve]=r.mode==="title"?Le:ue;I.set(ln(H)*Is(Y),ln(Y),-Is(H)*Is(Y)),ht.uSunDir.value.copy(I),he.position.copy(f.position).addScaledVector(I,300),he.rotation.set(Y,-H,0),he.scale.setScalar(ve),ie.wake=Hi(0,ie.wake-P),(ie.next-=P)<0&&(ie.next=13+Xn()*10,ie.wake=Hi(ie.wake,1.8));let ae=ie.wake>0;ie.flick+=((ae?1:0)-ie.flick)*Ls(4,P),k.visible=ae,qe.visible=!ae,ge.rotation.z=.16*ie.flick*ln(V*2.6)}let ke=24,ft=3.4,Re=w(wt(e.crumbFar),Ke({lump:.4,freq:.6,round:!0,glow:.62,tint:[1,.8,.3]}),ke);function Nt(P){if(Re.visible=ht.uWet.value===0,!Re.visible)return;let V=Math.ceil((r.s-(r.mode==="title"||r.back?72:8))/ft);for(let H=0;H<ke;H++){let Y=V+((H-V)%ke+ke)%ke,ve=(Y%141+141)%141,ae=Y*ft,De=P*(.5+.3*U(ve,3))+ve,Ye=Ut(ae)+(ve%2?1:-1)*(6.4+5*U(ve,1))+1.3*ln(De),le=ls((Js(ae-r.s)<72?72-Js(ae-r.s):0)/14)*ls((Nm(Ye-f.position.x,-ae-f.position.z)-4)/4);L(Re,H,Ye,1.2+2.6*U(ve,2)+.6*ln(De*1.7),-ae+1.2*Is(De*.9),(.2+.09*ln(P*2.2+ve*2))*le)}Re.instanceMatrix.needsUpdate=!0}function ot(){if(!h()||r.stage!=="go"||!O()||r.riding)return null;let P=Hi(r.speed,4);if(_e&&!_e.how&&!_e.jump&&!g.has(_e.q)&&Rt.visible){let V=(_e.q.at-r.run)/P;if(V<1.7&&V>.08&&_e.q.side*r.o>-2.4)return{kind:"jump",tb:V}}if(G&&!G.how&&!G.held&&!g.has(G.q)&&G.n>2)return{kind:"hold"};if(Q&&!Q.how&&!Q.five&&!g.has(Q.g)){let V=r.run-Q.g.at,H=-V/P;if(H<2.2&&H>.1&&Q.g.dir*r.o>Q.o+2.3)return{kind:"five"}}return null}function Xe(){let P=ot();return P?(o.count("fed"),P.kind==="jump"?(_e.jump=!0,o.leap(Hi(0,P.tb-.45)),"jump"):P.kind==="hold"?(G.held=!0,dl(),"hold"):(Q.five=!0,g.add(Q.g),Ku(),"five")):!1}return{root:_,step(P,V){ce(P),ye(P,V),Ze(P,V),Tt(P,V),Ie(P,V),Pe(P,V),Nt(V),J(P)},fresh(){Q=_e=G=null,ut.t=9,zt.visible=!1;for(let P of q)P.t=9;for(let P of te)P.open=P.v=0;be.wake=0,ie.wake=0,X.swell=X.wind=0,_.visible=r.place===2,r.place!==2&&(ht.uHeave.value.set(0,0,0,0),ht.uSunDir.value.copy(tl),ht.uMoon.value=0)},shift(P){for(let V of q)V.z+=P;ut.z+=P},meal:ot,press:Xe,get five(){let P=ot();return P&&P.kind==="five"||Q&&Q.five&&r.run-Q.g.at<.8?-Q.g.dir:0},get holding(){return!!G&&G.held&&!G.how},drift(P){return eo.forEach(V=>{let H=V.at-r.run;H<36&&H>-5&&(P=V.dir*1.5)}),to.forEach(V=>{let H=V.at-r.run;H<32&&H>-4&&(P=V.side*1.2)}),al.forEach(V=>{let H=V.at-r.run;H<30&&H>-4&&(P=0)}),P},coinAt(P){let V=eo.find(Y=>P>Y.at-28&&P<Y.at+10);if(V)return V.dir*3.6;let H=to.find(Y=>P>Y.at-28&&P<Y.at+9);return H?-H.side*3.6:0},showAll(P){for(let V of _.children)V.visible=P;P&&(_.visible=k.visible=qe.visible=!0)},test:{get walk(){return Q},get lash(){return _e},get blow(){return G},face:be,moon:ie,mum:Te,kid:Fe,tail:Rt,head:Pt,eyes:te,cat:he,lungs:X,leaves:q,puff:pt,hat:zt}}}var kn=Gt*2+Ys,ho=[{at:Jr,side:-1},{at:Jr+Gt,side:1}],Rr=[{at:bi,sharks:1},{at:bi+Gt,sharks:2}],ca=[{at:mr},{at:mr+Gt}],EM=["hatBush","hatCap","hatPink"];var Cf=i=>i.place?[]:Rr,Fm=kn-8.5,eh=1.7,Om=1,TM=8.5,pl=2.5,Bm=5,{min:Tr,max:Kn,abs:qn,sin:St,cos:ml,exp:Hm,atan2:AM,asin:RM,floor:Rf,PI:ai,random:Vi,sign:CM}=Math,li=(i,e,t)=>i<e?e:i>t?t:i,Ar=(i,e,t)=>i+(e-i)*t,Ds=(i,e)=>1-Hm(-i*e),Ai=i=>(i=li(i,0,1),i*i*(3-2*i)),Un=(i=0,e=0,t=0)=>new ne(i,e,t),zm=[[ho[0],{...ho[0],at:Jr-Gt}],[Rr[0],{...Rr[0],at:bi-Gt}]],km=(i,e,t)=>i<e&&i>-t,gl=()=>ht.uMist.value?$r+12:290;function Vm({scene:i,M:e,geo:t,bigShadow:n,greenShadow:s,wildShadow:r,blob:o,G:a,ptr:l,camera:u,act:f}){let p=(P,V,H)=>{let Y=new rt(t[P]||(t[P]=wt(e[P])),V);return Y.frustumCulled=!1,H.add(Y),Y},h=(P,V=1,H=ja,Y=n,ve=2)=>{let ae=H[P]*V,De=new Bn(ae*2,ae*2),Ye=Object.keys(H).indexOf(P),le=De.attributes.uv;De.rotateX(-ai/2);for(let nt=0;nt<4;nt++)le.setXY(nt,(Ye%4+le.getX(nt))/4,(ve-1-Rf(Ye/4)+le.getY(nt))/ve);let de=new rt(De,Dn(Y,.66));return de.position.y=.06,de.renderOrder=-4,de.frustumCulled=!1,i.add(de),de},g=(P,V)=>a.back?P.findLast(H=>H.at<a.run+V):P.find(H=>a.run<H.at+V),_=P=>qn(P.at-a.run)<gl(),y=()=>a.f>0&&!(a.turn>0),d=new Set,c=P=>Ut(a.s+P-a.run),v=P=>-(a.s+P-a.run),w=Ke({lump:.5,freq:.2,round:!0}),S=Ke({lump:.4,freq:.6,round:!0}),M=(P,V,H,Y,ve,ae,De)=>{let Ye=new ct,le=new ct,de=[Un(),Un(),Un(),Un()];i.add(Ye),p(P,w,Ye),p(V,Ke({lump:.5,freq:.2,round:!0,neck:de}),Ye),le.rotation.order="YXZ",le.scale.setScalar(ae),Ye.add(le),p(H,S,le);let nt=p(Y,S,le),He=p("hatBush",S,le);return nt.position.set(...ve),He.visible=!1,{root:Ye,head:le,jaw:nt,snack:He,bend:de,shades:De}},b=h("snapPot",1,Uu,s,4),m=[M("dinoBody","dinoNeck","dinoHead","dinoJaw",[0,-.08,0],1,[h("dinoLeft"),h("dinoRight")]),M("snapPot","snapStalk","snapHead","snapJaw",[0,-.04,-.1],1.18,[b,b])],E=new Bn(1,1);E.rotateX(-ai/2);let A=new rt(E,Dn(o,.85));A.renderOrder=-3,A.frustumCulled=!1,i.add(A);let I=Un(),O=Un(),U=Un(),L=Un(),N=Un(),F=null;function q(P,V){if(a.place>1){for(let Ee of m){Ee.root.visible=!1;for(let Ve of Ee.shades)Ve.visible=!1}A.visible=!1,F=null;return}let H=a.place===1,Y=m[a.place],ve=Y.root,ae=Y.head,{jaw:De,snack:Ye,bend:le}=Y,de=m[1-a.place];de.root.visible=!1;for(let Ee of de.shades)Ee.visible=!1;let nt=a.mode==="title",He=nt?zm[0].find(Ee=>km(Ee.at-a.run,80,gl())):g(ho,34);ve.visible=!!He&&_(He);let st=!nt&&!a.riding&&y()&&!(He&&d.has(He));if(Y.shades.forEach((Ee,Ve)=>{Ee.visible=ve.visible&&(H||(He.side<0?Ve===0:Ve===1))}),A.visible=ve.visible,!ve.visible){F=null;return}let yt=He.side,Yt=c(He.at)+yt*10.6,tn=v(He.at+2.6),Ht=c(He.at);(!F||F.d!==He)&&(F={d:He,t:99,how:null,lock:null},I.set(Ht+yt*6.5,7.2,v(He.at-1)),Ye.visible=!1),ve.position.set(Yt,H?0:.06*St(V*1.7),tn),ve.rotation.y=X0[yt>0?0:1],Y.shades.forEach(Ee=>{Ee.position.x=Yt,Ee.position.z=tn});let Ct=(He.at+1.3-a.run)/Kn(a.speed,4);f.mateHead(N);let kt=3,Zt=H?.16+.14*Kn(0,St(V*2.2)):.08+.05*St(V*2),Jt=H?.1*St(V*1.6):0;if(O.set(Ht+yt*(6.2+.7*St(V*.9)),7.1+.35*St(V*1.3),v(He.at-1)),U.copy(N),!nt&&a.riding){let Ee=Ai((26-(He.at-a.run))/14)*Ai((a.run-He.at+24)/6+1);Ct<2.6&&!F.said&&(F.said=!0,(H?dl:pf)()),U.set(c(a.run+3)+a.o,4,v(a.run+3)),O.lerp(L.set(Ht+yt*Kn(4.4,yt*a.o+2.6),4.9+.25*St(V*5),v(He.at-1)),Ee),kt=4.5,Zt+=.3*Ee*qn(St(V*6)),Jt=.12*Ee*St(V*7)}else if(!st&&!F.how)F.lock=null,F.said=!1,!nt&&qn(He.at-a.run)<30&&(Zt+=.12*Kn(0,St(V*5)),Jt+=.1*St(V*3));else if(!F.how){let Ee=Ve=>yt*li(yt*Ve,0,4.5);if(Ct<2.7&&Ct>.72)F.said||(F.said=!0,(H?dl:pf)()),O.set(Ht+Ee(a.o)+yt*.5,5.3+.2*St(V*6),v(He.at-.6)),kt=4.5,Zt=.35+.15*St(V*7);else if(Ct<=.72){F.lock===null&&(F.lock=Ee(a.o+a.vo*.12),F.rear=0),F.rear+=P,Zt=.85;let Ve=qn(a.o-F.lock),et=H&&a.hat?Ve<2.9?"hat":"miss":Ve<1.3?"hit":Ve<2.9&&a.hat?"hat":"miss";Ct>.42?(O.set(Ht+F.lock+yt*.8,6.4,v(He.at-.2)),kt=9):(kt=13,Ct>.14||et==="miss"?O.set(Ht+F.lock,et==="miss"?1.9:4.6,v(He.at)-.5):(O.copy(N),O.x+=yt*.5,O.y+=et==="hat"?1.75:2,O.z-=.7),U.set(O.x,O.y-3,O.z+1.2)),et==="hat"&&Ct<.26&&I.lerp(L.copy(N).add(B[a.place]),Ai(1-Ct/.26)),Ct<.09&&et==="hat"&&(Zt=.1),Ct<=0&&J(He,et)}}if(F.how){F.t+=P;let Ee=F.t;if(F.how==="hat"&&Ee<2.3){O.set(Ht+yt*Ar(1.5,3.2,Ai(Ee)),Ar(4.2,5.4,Ai(Ee*1.4)),v(Tr(He.at+5.5,a.run+1.5+Ee*1.6))),kt=6,U.copy(u.position),Zt=Ee<.35?.1:.25+.25*St(Ee*20),Jt=.12*St(Ee*10);let Ve=Ee<1.6?1-Rf(Kn(0,Ee-.4)/.32)*.16:Kn(0,1-(Ee-1.6)*5);Ye.visible=Ve>.02,Ye.scale.setScalar(Kn(Ve,.01));let et=-1.15+.2*St(Ee*20),Ft=.8*Ve;Ye.position.set(0,-.2-Ft*ml(et),-1.75-.35*Ve-Ft*St(et)),Ye.rotation.set(et,0,0)}else if(F.how==="fed"&&Ee<3.6){let Ve=Ee-F.wait;O.set(Ht+yt*4.2,5.1+(Ve>0?.25*St(Ve*9):0),v(He.at+.4)),kt=7,U.copy(Ve<0&&ue?ue.p:N),Zt=Ve<0?.95:Ve<.18?.06:Ve<2?.22+.24*St(Ve*20):.16,Jt=Ve>2?.22*St(Ve*10):.06*St(Ve*10),Ve>=0&&!F.ate&&(F.ate=!0,f.treat(I,3),f.party(1.2));let et=Ve<0?0:1-Rf(Kn(0,Ve-.25)/.36)*.24;Ye.visible=et>.05,Ye.scale.setScalar(Kn(et,.01)*1.05),Ye.position.set(0,-.14,-1.42),Ye.rotation.set(.1,0,.1*St(Ve*20))}else F.how==="miss"&&Ee<1.2?(O.set(Ht+F.lock+yt*.4*Ai(Ee*2),Ee<.45?1.8:3.4,v(He.at)-.5),kt=8,U.set(O.x,Ee<.45?-1.5:1.5,O.z+2),Jt=Ee>.45?.5*St(Ee*24):0,Zt=.05+(Ee>.45?.2:0)):F.how==="hit"&&Ee<1.2?(O.set(Ht+yt*3,5.6,v(He.at+2)),kt=7,Zt=.2+.2*qn(St(Ee*14))):Ye.visible=!1}I.lerp(O,Ds(kt,P)),I.y=Kn(I.y,.7),ve.updateMatrixWorld(),L.copy(I),ve.worldToLocal(L),ae.position.copy(L);let hn=L.x,gi=L.y,C=L.z;L.copy(U),ve.worldToLocal(L),L.x-=hn,L.y-=gi,L.z-=C,L.normalize();let z=li(AM(-L.x,-L.z),-1.5,1.5)*.8,oe=li(RM(li(L.y,-1,1)),-1.2,.4),ee=Ds(10,P);ae.rotation.y+=(z+Jt-ae.rotation.y)*ee,ae.rotation.x+=(oe-ae.rotation.x)*ee,ae.rotation.z=Jt*.6,De.rotation.x+=(-Zt-De.rotation.x)*Ds(22,P),le[0].set(0,H?2.7:3.55,H?0:.1),le[3].set(hn,gi,C);let se=ae.rotation.y,Ge=ae.rotation.x;le[2].set(hn+St(se)*2.2*ml(Ge),gi+Kn(.5,-St(Ge)*2.4+.5),C+ml(se)*2.2*ml(Ge)),H?le[1].set(hn*.05+.35*St(V*1.3),7.2,C*.05):le[1].set(hn*.12,Kn(6.6,Ar(6.6,gi+.6,.35)),-2.9);let tt=I.y/Pn[1]*.6,We=li(3.8-I.y*.2,1.8,3.6);A.position.set(I.x-Pn[0]*tt,.07,I.z-Pn[2]*tt),A.scale.set(We,1,We)}let B=[Un(0,1.75,-.7),Un(0,1.75,-.7)];function J(P,V){d.add(P),F.how=V,F.t=0,mf(),V==="hat"?(m[a.place].snack.geometry=t[a.hat],a.hat=null,a.lost=!0,a.shock=2,f.slow(2.6,1.9),gf(),f.count("hat")):V==="hit"?(f.hop(5),a.shock=1.2,f.slow(6,.7),f.spill(),f.count("hit")):(f.puffs(L.set(c(P.at)+F.lock,.3,v(P.at)),9),zi(),f.count("miss"))}let X=-3.4,G=Ke({lump:.6,freq:.5,round:!0}),ce=Ke({lump:.5,freq:.35,round:!0}),fe=[0,1].map(()=>{let P=new ct;p("shark",ce,P),i.add(P);let V=p("foam",G,i);return P.rotation.order="YXZ",{g:P,f:V,o:4,dir:1,y:X,vy:0,v:0,turn:-ai/2,pitch:0,froth:0,duck:null,duckT:0}}),Se=2.25,K=1.75,we=.02,Te=-.16,Fe=null,Q=new Set;function x(P,V){if(a.place){for(let le of fe)le.g.visible&&(le.g.visible=le.f.visible=!1,le.y=X,le.vy=le.froth=le.pitch=0,le.duck=null);return!1}let H=a.mode==="title",Y=H?zm[1].find(le=>km(le.at-a.run,100,170)):g(Rr,26),ve=Rr.indexOf(Y),ae=Y&&qn(Y.at-a.run)<100,De=Y&&d.has(Y)?Y.side||1:0,Ye=!1;if(fe.forEach((le,de)=>{if(le.g.visible=!!ae&&de<Y.sharks,le.f.visible=le.g.visible,!le.g.visible){le.y=X,le.vy=le.froth=le.pitch=0,le.duck=null;return}let nt=Y.sharks>1?de?1.7:-5.6:-5.2,He=Y.sharks>1?de?5.6:-1.7:5.2,st=(Y.at-a.run)*a.f,yt=Fe&&Fe.k===le,Yt=Ar(nt,He,.5+.5*St(V*.8+de*2.2)),tn=3.4;st<-3&&(Yt=li(Yt,nt,He)),De?(Yt=De*(Y.sharks>1&&De>0==(de===0)?5.2:7.9),tn=7.5):!H&&st<40&&st>-1&&(a.mode==="collect"?Yt=a.plan.cut===ve&&de===0?li(a.o,nt,He):Y.sharks>1?de?He:nt:a.dodge>0?nt+1:He-1:(Yt=li(a.o,nt,He),tn=Y.sharks>1?2:2.4));let Ht=li((Yt-le.o)*3,-tn,tn);le.v+=(Ht-le.v)*Ds(5,P),yt||(le.o+=le.v*P),qn(le.v)>.7&&(le.dir=CM(le.v)),!H&&!le.duck&&!(De&&qn(le.o-a.o)>2.7)&&st>-2&&(st<9||(st-2.6)/Kn(a.speed,4)<1.15)?(le.duck=Y,le.duckT=0):le.duck&&(le.duck!==Y||st<-12||De&&qn(le.o-a.o)>3.2)&&(le.duck=null);let Ct=Y.at,kt=0,Zt=le.y;if(yt){let oe=Fe.t;kt=Ai((oe-.12)/.6)*(1-Ai((oe-1.6)/.55)),le.y=Ar(X,Te+.05*St(oe*21),kt),le.vy=0,Ct=a.run+we,le.dir=1,le.turn=-ai/2,le.v=0,le.o=a.o-.2+.45*kt*St(oe*10.5)}else{let oe=le.duckT;le.duck&&(le.duckT+=P);let ee=le.duck?oe<.18?-.6:X:De?-1+.8*qn(St(V*5+de*1.4)):-1.45+.65*St(V*3.2+de*2.6);le.vy+=((ee-le.y)*42-13*le.vy)*P,le.y+=le.vy*P}let Jt=-2.75,hn=c(Ct)+le.o;(Zt-Jt)*(le.y-Jt)<0&&f.drops(L.set(hn,.2,v(Ct)),9,2.4),le.pitch+=(li((le.y-Zt)/Kn(P,.001)*.1,-.55,.4)+kt*(.07+.045*St(Fe?Fe.t*10.5+1.2:0))-le.pitch)*Ds(9,P);let gi=le.dir>0?-ai/2:ai/2;le.turn+=li((gi-le.turn)*6,-4.5,4.5)*P,le.g.position.set(hn,le.y,v(Ct)),le.g.rotation.set(le.pitch,le.turn+(yt?0:.12*St(V*7+de)),yt?0:.08*St(V*3.1));let C=yt?kt>.1?1:0:le.duck?le.duckT<.3?1.15:st>4.5?.55:0:1;le.froth+=(C-le.froth)*Ds(yt?7:9,P);let z=le.froth;if(le.f.visible=z>.02,le.f.position.set(hn,.06,v(Ct)),le.f.rotation.y=le.turn,le.f.scale.set(z*(1+.08*St(V*9)),z*(1+.25*St(V*7+de)),z*(1+.05*St(V*8+1))),le.drip=(le.drip||0)-P,le.drip<0&&le.y>-2.2&&(le.drip=.07,f.drops(L.set(hn+(Vi()-.5)*1.4,.15,v(Ct)+(Vi()-.5)*.5),1,1.6,!0)),!H&&!Fe&&!Q.has(ve)&&y()&&a.run>=Y.at-.25&&de===Y.sharks-1){Q.add(ve);let oe=!De&&a.run<Y.at+3&&fe.slice(0,Y.sharks).find(ee=>qn(ee.o-a.o)<1.65);oe&&!a.riding?(Fe={k:oe,t:0},xf(),f.slow(1.3,2.4),a.shock=2.6,f.count("cut")):f.count("swim")}}),Y&&qn(Y.at-a.run)<10&&(Ye=!0),Fe){let le=Fe.t;Fe.t+=P;let de=Fe.t;for(let nt of[.65,1.1,1.55])le<nt&&de>=nt&&xf();le<.7&&de>=.7&&f.spill(),le<Se&&de>=Se&&ra(),a.gap=de<Se?K*Ai((de-.02)/.3)+.03*St(de*40):K*(1-Ai((de-Se)/.16))-.14*St(li((de-Se-.16)/.3,0,1)*ai),le<Se+.16&&de>=Se+.16&&(f.hop(3.6),f.drops(L.set(c(a.run)+a.o,.3,v(a.run)),14,4)),de>Se+.6&&(Fe=null,a.gap=0)}return Ye}let xe=new ct;i.add(xe),p("stall",Ke({lump:.45,freq:.4,round:!0}),xe).scale.setScalar(Om);let pe=h("stall",Om),Ae=EM.map((P,V)=>{let H=p(P,S,xe);return{n:P,m:H,up:0,x:(V-1)*1.42}}),ye=null,ze=p("hatBush",S,i);ze.visible=!1;function Rt(P,V){let H=g(ca,30);if(xe.visible=pe.visible=a.mode!=="title"&&!!H&&_(H),!xe.visible)return;xe.position.set(c(H.at)+TM,0,v(H.at)),pe.position.x=xe.position.x,pe.position.z=xe.position.z,a.stage==="go"&&a.lost&&!ye&&y()&&H.at+1-a.run<.4&&H.at+1-a.run>-3&&(ye={q:H,t:0,pick:1,done:-1},a.stage="shop",document.body.classList.add("shop"),f.price(Tr(Bm,$e.coins)));let Y=ye&&ye.done<0;if(ye&&(ye.t+=P),Y&&l.seen){let ve=gt();ve>=0&&(ye.pick=ve)}if(Ae.forEach((ve,ae)=>{let De=Y&&ye.pick===ae;ve.up+=((De?1:0)-ve.up)*Ds(12,P),ve.m.geometry=t[ve.n],ve.m.visible=!(ye&&ye.done>=0&&ye.pick===ae),ve.m.position.set(ve.x,.91+ve.up*(.3+.14*qn(St(V*5))),.12),ve.m.rotation.set(-.16,ai+Ar(.2*St(V+ae),.55*St(V*3),ve.up),0)}),ye&&ye.done>=0){let ve=ye.done;ye.done+=P;let ae=li((ye.done-.35)/.7,0,1);f.mateHead(N,!0);let De=Ae[ye.pick];ae<1?(ze.visible=!0,L.set(xe.position.x+De.x,1.3,xe.position.z+.12).lerp(N,Ai(ae)),L.y+=St(ae*ai)*2.6,ze.position.copy(L),ze.rotation.set(0,ai+Ai(ae)*ai*5,0)):(ze.visible=!1,a.hat||(a.hat=De.n,a.lost=!1,f.party(1.4),Xu(6))),ye.done>1.9&&(ye=null,a.stage="go",document.body.classList.remove("shop"))}}let gt=()=>{let P=-1,V=.34;return Ae.forEach((H,Y)=>{H.m.getWorldPosition(L),L.y+=.62+Qo(L.x,L.z,u.position),L.project(u);let ve=Math.hypot((L.x-l.x)*u.aspect,L.y-l.y);ve<V&&(V=ve,P=Y)}),P},Vt=new ct,Oe=new ct;i.add(Vt),Vt.scale.setScalar(eh),Vt.add(Oe),Oe.position.set(0,1.4,-1);let _e=p("chestBase",Ke({lump:.45,freq:.5,round:!0}),Vt);_e.geometry.computeBoundingBox();let Qe=_e.geometry.boundingBox.max.x*eh,Ze=_e.geometry.boundingBox.max.z*eh;p("chestLid",Ke({lump:.45,freq:.5,round:!0}),Oe);let pt=h("chest",eh),vt=["#46a04a","#7dbb3c","#2f8a6b"],W=[["flowerPink","flowerPurple","flowerBlue"].map(P=>wt(e[P])),vt.map(P=>wt(rs(e.jungleLeaf,"jungle",P))),[0,1,2].map(()=>wt(e.lamb))],zt=9,ut=9,Tt=W[0].map(P=>{let V=new Di(P,Ke({lump:.4,freq:.8,glow:.05}),ut);return V.frustumCulled=!1,i.add(V),V}),be=[],Pt=(P,V)=>{if(a.place<2)return 0;let H=Kn(qn(P)/5.4,V/2.9);return Af*(1-Ai((H-.82)/.26))},Je=9,Ce={t:0,lid:0,vl:0,hopT:9},D=new rn,T=new Ln,$=new Si,te=Un();function re(P,V){for(let H=0;H<P;H++)be.push({yaw:ai+(Vi()-.5)*2.4,x:(Vi()-.5)*2.6,y:2.4+a.high,z:(Vi()-.5)*1.2,vx:(Vi()-.5)*8,vy:V+Vi()*4.5,vz:(Vi()-.35)*6,r:Vi()*6,w:(Vi()-.5)*9,k:(.55+Vi()*.45)*(a.place>1?1.5:1),t:0});for(;be.length>ut*3;)be.shift()}function Ie(P,V){let H=a.mode!=="title"&&kn-a.run<gl();if(Vt.visible=pt.visible=H,Tt.forEach(de=>{de.visible=H&&be.length>0}),!H)return;a.stage==="gone"&&f.travel();let Y=c(kn),ve=v(kn);Ce.t+=P,Ce.hopT+=P,Je+=P,a.chestT=Ce.t;let ae=a.place===2;a.stage==="go"&&a.run>=Fm-.4&&(a.stage="chest",Ce.t=0,document.body.classList.add("chest"),Zu());let De=0,Ye=0,le=0;if(a.stage==="chest"){let de=Ce.t%1.5;Ye=de<.5?.45*St(de/.5*ai):0,le=de<.5?.05*St(de*38):0,De=de<.5?.12*St(de/.5*ai):0}if(a.stage==="open"&&(De=1.95,Ce.t>(ae?3.3:1.5)&&(a.stage="end",Ce.t=0,document.body.classList.remove("chest"),document.body.classList.add("end"),f.ended())),a.stage==="end"&&(De=1.95),a.stage==="leap"&&(De=Ce.t>pl+.05?0:1.95,Ce.t>pl*.6&&!Ce.stuck&&(Ce.stuck=!0,ra(),f.party(.9)),Ce.t>pl+.05&&!Ce.shut&&(Ce.shut=!0,Ce.hopT=0,zi(),Zu(),re(ae?3:12,5)),Ce.t>pl+1.4)){a.stage="gone";return}Ce.hopT<.45&&(Ye=.7*St(Ce.hopT/.45*ai),le=.07*St(Ce.hopT*40)),Ce.vl+=((De-Ce.lid)*160-Ce.vl*13)*P,Ce.lid=Kn(0,Ce.lid+Ce.vl*P),Oe.rotation.x=-Ce.lid,Vt.position.set(Y,Ye+a.high,ve),Vt.rotation.z=le,pt.position.set(Y,.06+a.high,ve),pt.scale.setScalar(ae?.62:1),be.forEach(de=>{de.t+=P;let nt=Pt(de.x,de.z)+(ae?0:.16);ae&&de.y<=nt+.01&&de.vy<=0&&Vi()<P*.55&&(de.vy=3.4,de.turn=(Vi()-.5)*2),de.turn&&(de.yaw+=de.turn*P*2,de.y<=nt&&(de.turn=0)),(de.y>nt||de.vy>0)&&(de.vy-=12*P,de.x+=de.vx*P,de.y+=de.vy*P,de.z+=de.vz*P,de.r+=de.w*P,de.y<nt&&(de.y=nt,de.vy=de.vy<-3?-de.vy*.35:0,de.vx*=.5,de.vz*=.5,de.vy||(de.vx=de.vz=0)))}),be.forEach((de,nt)=>{if(de.vy>0)return;let He=.8*de.k,st=Ds(7,P);for(let tn=0;tn<nt;tn++){let Ht=be[tn];if(Ht.vy>0)continue;let Ct=de.x-Ht.x,kt=de.z-Ht.z,Zt=He+.8*Ht.k,Jt=Math.hypot(Ct,kt)||.01;if(Jt>=Zt)continue;let hn=(Zt-Jt)/Jt*.5*st;Ct=(Ct||.01)*hn,kt*=hn,de.x+=Ct,de.z+=kt,Ht.x-=Ct,Ht.z-=kt}let yt=Qe+He-qn(de.x),Yt=Ze+He-qn(de.z);if(yt>0&&Yt>0&&(yt<Yt?de.x+=(de.x<0?-yt:yt)*st*1.6:de.z+=(de.z<0?-Yt:Yt)*st*1.6),ae&&a.stage!=="leap"){let tn=de.x-a.o,Ht=de.z-(kn-a.run),Ct=1.3+He-qn(tn),kt=3+He-qn(Ht);Ct>0&&kt>0&&(de.x+=(tn<0?-Ct:Ct)*st*1.6)}}),Tt.forEach((de,nt)=>{for(let He=0;He<ut;He++){let st=be[He*3+nt];if(!st)D.makeScale(0,0,0);else{let yt=ae?st.landed=st.landed||st.y<Pt(st.x,st.z)+.02:st.y<=.17?1:0;st.flat=(st.flat||0)+(yt-(st.flat||0))*Ds(8,P),D.compose(L.set(Y+st.x,st.y,ve+st.z),ae?T.setFromEuler($.set(St(st.r)*.9*(1-st.flat),st.yaw,ml(st.r)*.9*(1-st.flat))):T.setFromEuler($.set(-1.35*st.flat,0,st.r)),te.setScalar(st.k*Tr(1,st.t*6)))}de.setMatrixAt(He,D)}de.instanceMatrix.needsUpdate=!0})}let Be=[[Un(4.4,8.4,24),Un(0,3.5,-4)],[Un(7.4,7,8.5),Un(3.9,5.7,-18)],[Un(7.6,8.4,30),Un(-.6,4.3,-2)]],ie={on:!1,p:Un(),l:Un()},he=0,Ne=Lm({scene:i,M:e,blob:o,G:a,act:f,X:c,Z:v,seen:gl,camera:u,next:g,onward:y,met:d}),qe=Um({scene:i,M:e,blob:o,sheet:r,geo:t,G:a,act:f,X:c,Z:v,seen:gl,camera:u,next:g,onward:y,met:d}),k={snag:p("snag",S,i),fish:p("fish",S,i),flower:p("flowerPink",S,i)},ge=3.2;for(let P in k)k[P].visible=!1;let ue=null,Le=0,Pe=null,ke=Un(),ft=Un(),Re=()=>{if(a.place>1||!y()||a.stage!=="go"||a.mode!=="collect"&&a.mode!=="both"||a.riding||Fe||ue)return null;let P=Kn(a.speed,4),V=F&&!F.how&&!d.has(F.d)&&m[a.place].root.visible?F.d:null,H=V?(V.at+1.3-a.run)/P:9;if(H<ge&&H>.1)return{food:"snag",long:Tr(.55,Kn(.12,H*.7)),who:V};if(a.place){let ae=Ne.hungry(ge);return ae?{food:"flower",long:.5,who:ae}:null}let Y=Rr.find(ae=>a.run<ae.at),ve=Y?(Y.at-a.run)/P:9;return Y&&!d.has(Y)&&ve<ge+.4&&ve>.35?{food:"fish",long:.75,who:Y}:null};function Nt(){if(a.place>1)return qe.press();let P=Re();return P?(f.hand(ke),ue={...P,t:0,from:ke.clone(),p:ke.clone(),done:!1},d.add(P.who),Ku(),f.count("fed"),P.food==="snag"?(F.how="fed",F.t=0,F.ate=!1,F.wait=P.long,m[a.place].snack.geometry=t.snag):P.food==="flower"?Ne.feed(P.long):P.who.side=a.o>0?-1:1,!0):!1}function ot(P,V){let H=Re();Le+=((H?1:0)-Le)*Ds(14,P),a.hold=!!H,a.five=a.place>1?qe.five:0,a.brace=a.place>1&&qe.holding,H&&(Pe=H.food);for(let De in k)k[De].visible=!1;if(f.hand(ke),Pe&&Le>.03&&!ue){let De=k[Pe];De.visible=!0,De.scale.setScalar(.72*Le),De.position.set(ke.x,ke.y+(Pe==="flower"?.5:Pe==="fish"?.42:.22)*Le+.06*St(V*9),ke.z),De.rotation.set(Pe==="fish"?1.2:0,Pe==="fish"?0:.3,(Pe==="fish"?.35:.16)*St(V*(Pe==="fish"?24:9)))}if(!ue)return;let Y=k[ue.food],ve=m[a.place].head;ue.t+=P;let ae=Tr(1,ue.t/ue.long);ue.food==="snag"?(O.set(0,-.14,-1.42),ve.updateWorldMatrix(!0,!1),ve.localToWorld(O)):ue.food==="flower"?Ne.mouth(O):O.set(c(ue.who.at)+ue.who.side*7,.1,v(ue.who.at)),ue.done||(ft.copy(ue.p),ue.p.lerpVectors(ue.from,O,ae),ue.p.y+=St(ae*ai)*(ue.food==="fish"?3:1.5),Y.visible=!0,Y.scale.setScalar(Ar(.72,1.05,ae)),Y.position.copy(ue.p),Y.rotation.set(ue.t*9,ue.food==="fish"?ai/2*-ue.who.side:0,0)),ae>=1&&!ue.done&&(ue.done=!0,ue.food==="snag"?(mf(),Qu()):ue.food==="fish"?(qu(),Qu(),f.drops(O,16,4),f.treat(L.copy(O).setY(1),3),f.party(1.2)):(Qu(),f.treat(O,3),f.party(1.2))),ue.done&&ue.food==="flower"&&Ne.root.visible&&ue.t<5?(Y.visible=!0,Y.scale.setScalar(1),Y.position.copy(O),Y.position.y-=.35,Y.rotation.set(.5,0,.3*St(V*6))):ue.done&&(ue=null)}function Xe(P){if(a.stage==="shop"&&ye&&ye.done<0&&ye.t>.5){if(P){let H=gt();if(H<0)return!0;ye.pick=H}let V=Tr(Bm,$e.coins);return ye.done=0,ze.geometry=t[Ae[ye.pick].n],f.pay(V,L.set(xe.position.x,2.4,xe.position.z)),Yu(V),f.price(0),!0}return a.stage==="chest"&&Ce.t>.4?(a.stage="open",Ce.t=0,Ce.vl=6,$u(),Zu(),lo(),re(a.place>1?zt:ut*3,6),f.burst(L.set(c(kn),2.6+a.high,v(kn)),26,6),f.party(2),!0):(a.stage==="open"&&(Je=0),a.stage!=="go")}return{press:Xe,skipShop(){ye&&ye.done<0&&(ye=null,a.stage="go",document.body.classList.remove("shop"),f.price(0))},pick(P){ye&&ye.done<0&&(l.seen=!1,ye.pick=li(ye.pick+P,0,2),Mr())},fresh(){Tt.forEach((P,V)=>{P.geometry=W[a.place][V]}),a.high=a.place>1?Af:0,Ne.root.visible=a.place===1,Ne.fresh(),qe.fresh(),d.clear(),ue=null,Le=0,Pe=null,a.hold=!1;for(let P in k)k[P].visible=!1;F=null,Fe=null,Q.clear(),ye=null,ze.visible=m[0].snack.visible=m[1].snack.visible=!1,be.length=0,Ce={t:0,lid:0,vl:0,hopT:9};for(let P of fe)P.o=4,P.y=X,P.v=P.vy=P.froth=P.pitch=0,P.duck=null;a.gap=0},speed(P){if(a.stage!=="go")return 0;if(a.f<0)return P;let V=H=>{let Y=H-a.run;Y>-3&&(P=Tr(P,Kn(Y*1.5,.8)))};if(a.lost)for(let H of ca)a.run<H.at+1.5&&V(H.at+1.2);return a.run>kn-60&&V(Fm+.2),P},edge(P){let V=8.8,H=(Y,ve,ae)=>{let De=qn(Y-a.run)-ve;De<28&&(V=Tr(V,Ar(ae,8.8,Ai(li(De/28,0,1)))))};for(let Y of ca)P>0&&H(Y.at,5,5);if(a.place<2)for(let Y of ho)Y.side===P&&H(Y.at,9,7.2);for(let Y of Cf(a))H(Y.at,9,7.2);return V},drift(P){if(a.f<0)return P;if(a.run>kn-45)return 0;if(a.lost){for(let V of ca)if(qn(V.at-6-a.run)<16)return 3.3}return a.mode!=="collect"?P:a.place>1?qe.drift(P):(ho.forEach(V=>{V.at-a.run<36&&a.run<V.at+3&&(P=-V.side*2)}),a.place?Ne.drift(P):(Rr.forEach((V,H)=>{let Y=V.at-a.run;Y<40&&Y>-4&&(Y>38&&(a.dodge=fe[0].o>0?-1:1),P=a.plan.cut===H?fe[0].o:V.sharks>1?0:3.3*a.dodge)}),P))},get lookAtStall(){return!!ye},get friend(){return a.f>0&&a.place<2&&m[a.place].root.visible&&I.z<v(a.run-6)?I:null},get cutting(){return!!Fe},coinAt(P){if(a.place>1)return qe.coinAt(P);let V=ho.find(Y=>P>Y.at-30&&P<Y.at+10);if(V)return-V.side*3.3;if(!a.place)return 0;let H=Qr.find(Y=>P>Y.at-26&&P<Y.at+9);return H?H.dir*4.4:0},get hungry(){return!!(a.place>1?qe.meal():Re())},feed:Nt,shift(P){I.z+=P,Ne.shift(P),qe.shift(P),ue&&(ue.from.z+=P,ue.p.z+=P)},busy(P){return(a.place>1?[...eo,...to,...al]:[...ho,...a.place?Kr:Rr]).some(V=>P>V.at-42&&P<V.at+14)},step(P,V){he=P,ot(P,V),q(P,V),a.place===1&&Ne.step(P,V),a.place===2&&qe.step(P,V);let H=x(P,V);return Rt(P,V),Ie(P,V),H},leap(){return a.stage==="leap"?li(Ce.t/pl,0,1):a.stage==="gone"?1:-1},get choosing(){return a.stage==="end"&&Ce.t>.4&&Je>.7},poke(){Je=0},dive(){this.choosing&&(a.stage="leap",Ce.t=0,document.body.classList.remove("end"),document.body.classList.add("chest"),Ju())},camera(P,V){if(ye)return P.set(c(ye.q.at)+5.9,3.1,v(ye.q.at)+7.6),V.set(c(ye.q.at)+6.5,1.95,v(ye.q.at)),!0;if(Fe&&Fe.t<Se+.15)return P.set(c(a.run)+a.o+8.2,4.2,v(a.run)+6.2),V.set(c(a.run)+a.o-.3,1.2,v(a.run)+.2),!0;if(a.stage!=="go"&&a.stage!=="shop"&&a.place>1){let H=c(kn),Y=v(kn),ve=a.stage==="end"?Be[2]:a.stage==="open"&&Ce.t>.75&&Ce.t<2.85?Be[1]:Be[0],ae=ie.on?1-Hm(-3.4*he):1;return ie.on=!0,ie.p.lerp(ve[0],ae),ie.l.lerp(ve[1],ae),P.set(H,0,Y).add(ie.p),V.set(H,0,Y).add(ie.l),!0}if(ie.on=!1,a.stage!=="go"&&a.stage!=="shop"){let H=c(kn),Y=v(kn);return a.stage==="end"?(P.set(H+11.6,6,Y+20.6),V.set(H-1.3,1.5,Y+3.4)):(P.set(H+9.6,5,Y+16.2),V.set(H-1.2,2.3,Y+3)),!0}return!1},hint(P){return a.stage==="chest"&&Ce.t>1?(P.set(c(kn)+.4,1.2+a.high,v(kn)+1.6),!0):ye&&ye.done<0&&ye.t>2.5&&!l.seen?(Ae[ye.pick].m.getWorldPosition(P),P.y+=.4,!0):!1},showAll(P){Ne.showAll(P),qe.showAll(P),P&&(Ne.root.visible=!0);for(let V of[A,...m.flatMap(H=>[H.root,H.snack,...H.shades]),...fe.flatMap(H=>[H.g,H.f]),xe,pe,ze,...Object.values(k),Vt,pt,...Tt])V.visible=P;P&&be.push({x:0,y:1,z:0,vx:0,vy:0,vz:0,r:0,w:0,k:1,t:1})},test:{sharks:fe,critters:Ne,wild:qe,met:d,FOOD:k,hp:I,SIP:B,BEASTS:m,get toss(){return ue},get bite(){return F},get shop(){return ye},get chest(){return Ce},petals:be,hats:Ae}}}var{sin:mi,cos:Gm,max:Wm,min:PM,abs:Xm,exp:IM,PI:ua}=Math,xl=(i=0,e=0,t=0)=>new ne(i,e,t),_l=(i,e)=>1-IM(-i*e),vl=(i,e,t)=>i+(e-i)*t,qm=.55,Pf={mate:[0,2.76,.86],driver:[0,2.66,-.22]},LM=[[-1,-.9],[1,-.9],[-1,2],[1,2]],DM=[0,.5,.55,.05];function Ym(i){let e=new ct,t=new ct,n=new ct,s=new ct,r=[xl(),xl(),xl(),xl()],o=Ke({lump:.5,freq:.2,round:!0}),a=Ke({lump:.4,freq:.6,round:!0}),l=(c,v,w)=>{let S=new rt(i.get(c),v);return S.frustumCulled=!1,w.add(S),S};e.add(t,s),t.scale.setScalar(qm),t.add(n),l("rideBody",o,n),l("dinoNeck",Ke({lump:.5,freq:.2,round:!0,neck:r}),n);let u=new ct;u.rotation.order="YXZ",n.add(u),l("dinoHead",a,u);let f=l("dinoJaw",a,u);f.position.y=-.08;let p=LM.map(([c,v])=>{let w=new ct;return w.position.set(c,3,v),l("rideLeg",o,w),t.add(w),w}),h=l("saddle",Ke({lump:.4,freq:.5,round:!0}),s),g=xl(0,8.3,-4.9),_=0,y=0,d=0;return e.visible=!1,{root:e,deck:s,head:u,colour(c){h.geometry=i.get("saddle",{blanket:c})},step(c,v,{speed:w,steer:S,up:M,shock:b,party:m,look:E,dive:A=0,low:I=!1}){let O=PM(1,w/9),U=w>.4?.9+O*1.75:0,L=Math.floor(_*2);_+=U*c;let N=.12+.46*O,F=M>.4;p.forEach((ce,fe)=>{let Se=(_+DM[fe])*2*ua,K=F?fe<2?vl(.75,1.5,A):-.75:U?mi(Se)*N:0;ce.rotation.x+=(K-ce.rotation.x)*_l(F?9:30,c),ce.position.y=3+(F||!U?0:Wm(0,Gm(Se))*.42*O)});let q=U?Xm(mi(_*2*ua+.6)):0,B=q*.34*O+.05*mi(v*2.1);n.position.y=B,n.rotation.set(U?.035*O*mi(_*4*ua):0,0,.03*O*mi(_*2*ua)),s.position.y=B*qm,s.rotation.set(n.rotation.x*.8,0,n.rotation.z*.8);let J=.55*mi(v*.7)*Wm(0,mi(v*.23)),X=E!==null?E:-S*1.5+J;d+=(X-d)*_l(4,c),g.x+=(-mi(d)*2.6-g.x)*_l(5,c),g.y+=((b?9:(I?6.6:8.3)+.35*mi(_*4*ua)*O+.15*mi(v*1.4))-g.y)*_l(8,c),g.z=vl(I?-5.3:-4.9,-4.2,Xm(mi(d))),A&&(g.x*=1-A,g.y=vl(g.y,3.7,A),g.z=vl(g.z,-7.2,A),d*=1-A),u.position.copy(g);let G=b?.35:-.12+.1*mi(_*4*ua+1)*O;return u.rotation.set(G,d*.9,.06*mi(v*1.9)),y+=((b||m?.55+.2*mi(v*14):.1+.05*mi(v*2.4))-y)*_l(14,c),f.rotation.x=-y,r[0].set(0,3.55,.1),r[3].copy(g),r[2].set(g.x+mi(d)*1.9,g.y+.7*(1-A),g.z+Gm(d)*2.2),r[1].set(g.x*.12,vl(I?5.9:6.6,3.7,A),-2.7),U&&!F&&Math.floor(_*2)!==L}}}var{sin:Ns,exp:NM,max:UM,min:FM,PI:OM}=Math;function $m(i,e,t){let n=Ke({lump:.4,freq:.7,round:!0}),s={},r=(c,v,w=[0,0,0])=>{let S=new rt(i.get(c),n);return S.position.set(...w),S.frustumCulled=!1,v.add(S),S},o=(c,v,w=[0,0,0])=>{let S=new ct;return S.position.set(...w),S.visible=!1,v.add(S),s[c]={g:S,at:w,t:9},S};r("toySurf",o("surf",e)),r("toyDuck",o("duck",e)),r("toyTeddy",o("teddy",e)),r("toyHorns",o("horns",e)),r("toyPuss",o("cat",e)),r("toySunnies",o("sunnies",e)),r("toyGarland",o("flowers",t));let a=o("dog",t,[.5,1.07,1.72]),l=r("pup",a),u=r("pupHead",a,[0,.78,-.06]),f=r("pupTail",a,[0,.2,.33]);a.rotation.y=-.25;let p=o("flag",t,[-1,2.44,.14]);r("toyFlag",p);let h=o("balloons",t,[-1.08,1.5,2.5]);r("balloons",h);let g=o("pinwheel",t,[.96,2.44,.14]);r("pinStick",g);let _=r("pinWheel",g,[0,.9,.07]),y=o("rockets",t);r("toyRockets",y);let d=[-1.36,1.36].map(c=>r("flame",y,[c,1.18,2.1]));return{show(c){for(let{id:v}of Ti)s[v].g.visible=c.includes(v)},pop(c){let v=s[c];v.g.visible=!0,v.t=0},step(c,v,w,S,M){let b=FM(1,w/9),m=.2+.8*b;for(let{id:E}of Ti){let A=s[E];if(A.t>1.2)continue;A.t+=c;let I=A.t>1.2?1:UM(.01,1-NM(-A.t*6)*Math.cos(A.t*15)*1);A.g.scale.setScalar(I),A.g.position.set(A.at[0],A.at[1]+(A.at[1]?0:(1-I)*1.5),A.at[2])}a.visible&&(u.rotation.set(.1*Ns(v*2.3),M*.8,.1*Ns(v*1.3)),f.rotation.z=.7*Ns(v*13),l.rotation.z=-S*.25,a.position.y=s.dog.at[1]+.03*Math.abs(Ns(v*9))*b),p.visible&&p.rotation.set(.1*m+.05*Ns(v*7),.35*Ns(v*6)*m,.07*Ns(v*5)-S*.4),h.visible&&h.rotation.set(.32*m+.08*Ns(v*2.7),0,.12*Ns(v*2.1)-S*.6+.12),g.visible&&(_.rotation.z-=c*(1.2+w*1.1)),y.visible&&d.forEach((E,A)=>{E.scale.set(1,1,.45+.75*b+.18*Ns(v*31+A*2)),E.rotation.z=Math.floor(v*12+A)*1.3%(OM*2)})}}}var BM=[.88,.604,.852,.8,.904,.768,.855,.788,.809,.843],fo=(i,e)=>{let t=String(e);i.dataset.n!==t&&(i.dataset.n=t,i.setAttribute("aria-label",t),i.setAttribute("role","img"),i.replaceChildren(...[...t].map(n=>{let s=document.createElement("i"),r=BM[n];return s.className="digit",s.style.backgroundPosition=`${n*100/9}% 0`,s.style.margin=`-.1em ${((r-1.2)/2).toFixed(3)}em`,s})))};var ci=i=>document.getElementById(i),{sin:ui,cos:th,PI:po,min:nh,max:Zm,exp:Km,abs:Jm}=Math,If=(i,e)=>1-Km(-i*e),ih=["hat","hair","top","legs"],zM={hat:Yi,hair:jo,top:io,legs:ea};function Qm({kit:i,near:e,blob:t,shadowMap:n,ute:s,paint:r,toys:o,onDone:a,onCoins:l,worn:u}){let f=new zr,p=new ri(17,16/9,1,200),h=ci("builder"),g=new rt(new Bn(2,2),new zn({depthWrite:!1,depthTest:!1,uniforms:{a:{value:1.78},uDent:ht.uDent},vertexShader:"varying vec2 p; void main(){ p = position.xy; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:`uniform float a; uniform sampler2D uDent; varying vec2 p; void main(){ vec2 q = vec2(p.x * a, p.y); vec4 t = texture2D(uDent, q * 0.42 + 0.2), s = texture2D(uDent, q * vec2(0.10, 0.25) + 0.6); // rolled flat and patted down by hand, paler where the light falls
      float d = length((p - vec2(-0.49, 0.05)) * vec2(a, 1.15)) + (s.a - 0.5) * 0.5; vec3 c = mix(vec3(0.99, 0.87, 0.62), vec3(0.94, 0.65, 0.40), smoothstep(0.1, 1.5, d)); c = mix(c, vec3(0.86, 0.50, 0.33), smoothstep(-0.55, -1.25, p.y + (s.z - 0.55) * 0.3) * 0.8);
      gl_FragColor = vec4(c * (1.0 + dot(vec2(0.5) - t.xy, vec2(-0.6, 0.8)) * 0.62 + (t.z - 0.55) * 0.20), 1.0); }`}));g.renderOrder=-10,g.frustumCulled=!1,f.add(g);let _=Ke({lump:.4,freq:.7,round:!0}),y=ll(e,_),d=new rt(i.get("stand"),Ke({lump:.4,freq:.4,round:!0}));f.add(y.root,d);let c=new Bn(1,1);c.rotateX(-po/2);let v=new rt(c,Dn(t,.8));v.position.y=.012,v.renderOrder=-4,d.renderOrder=-8,f.add(v);let w=new Da(3.7,40);w.rotateX(-po/2);{let xe=w.attributes.position,pe=Xs.ute;for(let Ae=0;Ae<xe.count;Ae++)w.attributes.uv.setXY(Ae,(xe.getX(Ae)/pe+1)/8,1-(xe.getZ(Ae)/pe+1)/8)}let S=new rt(w,Dn(n,.8));S.renderOrder=-4,f.add(S);let M=new ne(0,-1,0),b=new ne,m=new Ln,E=new ne,A={on:!1,who:0,t:0,air:0,up:0,pop:9,party:0,home:null,look:null,before:null,ute:"teal",turn:0,box:!1,back:!1},I=(xe,pe)=>{let Ae=document.createElement("div");Ae.innerHTML=xe;let ye=Ae.firstElementChild;return pe.appendChild(ye),ye},O=ih.flatMap((xe,pe)=>[-1,1].map(Ae=>{let ye=I(`<button class="arr r${pe} ${Ae<0?"l":""}" aria-label="${Ae<0?"previous":"next"} ${xe}"><img src="${h.dataset.arrow}" alt=""></button>`,h);return ye.onclick=()=>we(xe,Ae),ye}));ih.forEach((xe,pe)=>{let Ae=I(`<img class="what r${pe}" src="${h.dataset[xe]}" alt="">`,h);Ae.onclick=()=>we(xe,1)});let U=Array.from({length:12},(xe,pe)=>{let Ae=I('<button class="tile"><i></i><span></span></button>',ci("shelf"));return Ae.onclick=()=>Fe(pe),Ae}),N=["skin","tint","dye"].map(xe=>{let pe=ci("pot-"+xe);return pe.onclick=()=>Q(xe),pe}).map(xe=>{let pe=xe.querySelector("canvas"),Ae=pe.getContext("2d"),ye=new Image,ze="#fff",Rt=()=>{if(!ye.naturalWidth)return;let[gt,Vt]=[pe.width,pe.height];Ae.globalCompositeOperation="source-over",Ae.clearRect(0,0,gt,Vt),Ae.drawImage(ye,0,0,gt,Vt),Ae.globalCompositeOperation="multiply",Ae.fillStyle=ze,Ae.fillRect(0,0,gt,Vt),Ae.globalCompositeOperation="destination-in",Ae.drawImage(ye,0,0,gt,Vt)};return ye.onload=Rt,ye.src=pe.dataset.pot,gt=>{gt!==ze&&(ze=gt,Rt())}}),F=[0,1,2].map(xe=>{let pe=ci("who"+xe);return pe.onclick=()=>{A.who!==xe&&(G(),fe(xe),Zs())},pe});ci("done").onclick=()=>{G(),ce(),a()},ci("buy").onclick=x,ci("tabpaint").onclick=()=>q(!1),ci("tabtoys").onclick=()=>q(!0);let q=xe=>{A.box!==xe&&(G(),A.box=xe,A.back=!1,Zs(),Se())},B=xe=>!xe.price||$e.owned.includes(xe.id),J=xe=>na.find(pe=>pe.id===xe&&!B(pe)),X=()=>A.who===2?as.find(xe=>xe.id===A.ute&&!B(xe)):A.look&&["hat","top","legs"].map(xe=>J(A.look[xe])).find(Boolean);function G(){if(A.who===2)X()&&(A.ute=$e.ute),$e.ute=A.ute,r.set(A.ute);else if(A.look){for(let xe of["hat","top","legs"])J(A.look[xe])&&(A.look[xe]=A.before[xe]);$e.looks[A.who]=A.look}}let ce=()=>oo();function fe(xe){A.who=xe,A.ute=$e.ute,A.back=!1,xe<2?(A.look={...$e.looks[xe]},A.before={...A.look},y.wear(A.look)):A.look=null,y.root.visible=xe<2,s.visible=xe===2,A.pop=0,h.classList.toggle("car",xe===2),F.forEach((pe,Ae)=>pe.classList.toggle("on",Ae===xe)),Se()}function Se(){let xe=A.who===2?as:na,pe=X(),Ae=A.who===2&&A.box;if(ci("tabpaint").classList.toggle("on",!A.box),ci("tabtoys").classList.toggle("on",A.box),U.forEach((ye,ze)=>{if(ye.classList.toggle("toy",Ae),ye.classList.toggle("shut",Ae&&!$e.won.includes(Ti[ze].id)),Ae){let{id:Oe}=Ti[ze],_e=$e.won.includes(Oe),Qe=_e?ze:12;ye.firstChild.style.backgroundPosition=`${Qe%7*100/6}% ${Math.floor(Qe/7)*100}%, center`,ye.classList.toggle("on",_e&&u().includes(Oe)),ye.lastChild.textContent="",delete ye.lastChild.dataset.n,ye.setAttribute("aria-label",_e?Oe:"a present still to win");return}let Rt=xe[ze],gt=ze+(A.who===2?12:0),Vt=A.who===2?A.ute===Rt.id:ih.every(Oe=>Oe==="hair"||A.look[Oe]===Rt.wear[Oe]);ye.firstChild.style.backgroundPosition=`${gt%6*20}% ${Math.floor(gt/6)*100/3}%`,ye.classList.toggle("on",Vt),B(Rt)?(ye.lastChild.textContent="",delete ye.lastChild.dataset.n):fo(ye.lastChild,Rt.price),ye.setAttribute("aria-label",Rt.id)}),A.look){let ye=io[A.look.top],ze=Ts[Object.keys(ye.dye)[0]];[ta[A.look.skin],no[A.look.tint],so[A.look.dye]||ze].forEach((Rt,gt)=>N[gt](Rt))}ci("buy").style.display=pe?"":"none",pe&&(fo(ci("cost2"),pe.price),ci("buy").classList.toggle("poor",$e.coins<pe.price)),fo(ci("jar"),$e.coins),ci("heap2").style.transform=`translateY(${(100-96*nh(1,$e.coins/ro)**.9).toFixed(1)}%)`}let K=()=>{A.look?y.wear(A.look):r.set(A.ute),A.pop=0,Se()};function we(xe,pe){{let Ae=Object.keys(zM[xe]).filter(ze=>!J(ze)),ye=Ae.indexOf(A.look[xe]);A.look[xe]=Ae[(ye+pe+Ae.length)%Ae.length]}A.air=xe==="hair"?4:0,Mr(),K()}let Te=["dog","flag","balloons","pinwheel","rockets","flowers"];function Fe(xe){if(A.who===2&&A.box){let{id:pe}=Ti[xe];if(!$e.won.includes(pe)){zi();let ye=U[xe];ye.classList.remove("no"),ye.offsetWidth,ye.classList.add("no");return}let Ae=u().indexOf(pe);for(let ye of new Set([$e.toys,u()])){let ze=ye.indexOf(pe);Ae<0&&ze<0?ye.push(pe):Ae>=0&&ze>=0&&ye.splice(ze,1)}o.show(u()),A.back=Te.includes(pe),Ae<0?(o.pop(pe),Rs()):Mr(),oo(),A.pop=0,Se();return}if(A.who===2){let pe=as[xe];if(A.ute===pe.id&&!B(pe))return x();A.ute=pe.id}else{let pe=na[xe];if(!B(pe)&&ih.every(Ae=>Ae==="hair"||A.look[Ae]===pe.wear[Ae]))return x();Object.assign(A.look,pe.wear,{dye:xe?0:A.look.dye})}A.air=0,ra(),K()}function Q(xe){let pe={skin:ta,tint:no,dye:so}[xe].length;A.air=xe==="tint"?4:0,xe==="tint"&&A.look.hair==="bald"?A.look.hair="short":A.look[xe]=(A.look[xe]+1)%pe,ra(),K()}function x(){let xe=X();if(!xe)return;let pe=Ae=>{Ae.classList.remove("no"),Ae.offsetWidth,Ae.classList.add("no")};if($e.coins<xe.price){co(),pe(ci("buy")),pe(ci("jar").parentNode);return}$e.coins-=xe.price,$e.owned.push(xe.id),l(),Yu(nh(8,xe.price)),lo(),A.party=2.2,A.pop=0,G(),oo(),Se()}return{S:A,scene:f,camera:p,redress(){A.look&&y.wear(A.look)},open(xe=0){A.on=!0,A.t=0,A.air=A.up=0,A.home=s.parent,f.add(s),s.position.set(0,0,0),s.rotation.set(0,0,0),s.scale.set(1,1,1);for(let pe of s.children)pe.position.z=0,pe.rotation.x=0;document.body.classList.add("build"),fe(xe)},close(){A.on=!1,A.home.add(s),s.visible=!0,document.body.classList.remove("build")},step(xe){A.t+=xe,A.pop+=xe,A.party=Zm(0,A.party-xe);let pe=A.t,Ae=A.who===2,ye=innerHeight,ze=nh(ye/100,innerWidth/178),Rt=Ae?8.4:3.3,gt=Ae?28.7:11.3;ht.uTime.value=pe;let Vt=A.pop<.55?ui(A.pop/.55*po):0,Oe=A.pop<.9?.1*ui(A.pop*16)*Km(-A.pop*4):0;if(Ae)s.position.y=.22*Vt+(A.party>0?.2*Jm(ui(pe*9)):0),s.scale.set(1-Oe*.3,1+Oe*.7,1-Oe*.3),A.turn+=((A.back?1.75:0)-A.turn)*If(3.5,xe),o.step(xe,pe,3,0,.6*ui(pe*.8));else{let be=nh(1,A.pop/.75),Pt=(1-(1-be)*(1-be))*po*2,Je=A.party>0;y.root.rotation.y=po+.35+.42*ui(pe*.6)+(A.pop<.75?Pt:0),y.root.position.y=.24*Vt+(Je?.18*Jm(ui(pe*9)):0),y.root.scale.set(1-Oe*.5,1+Oe,1-Oe*.5),y.head.rotation.set(0,.1*ui(pe*.9),.05*ui(pe*1.7)),y.legs.rotation.y=0,y.sway(pe,3+4*Vt),A.air=Zm(0,A.air-xe),A.up+=((A.air>0?1:0)-A.up)*If(A.air>0?9:12,xe),!A.air&&A.up<.02&&(A.up=0),y.air(A.up,pe),y.arms.forEach((Ce,D)=>{let T=D?1:-1;Je||A.pop<.5?b.set(T*(.6+.2*ui(pe*16)),1,.1):D&&pe%9<1.6?b.set(.7+.3*ui(pe*9),1,-.15):b.set(T*.62,-.8+.05*ui(pe*2.2),-.05),m.setFromUnitVectors(M,b.normalize()),Ce.quaternion.slerp(m,If(12,xe))})}let _e=Ae?3.75:.86;d.scale.set(_e,Ae?1.6:1,_e),v.scale.set(1.35,1,1.35),v.position.y=.014,v.visible=!Ae,S.visible=Ae,S.position.set(-Pn[0]*s.position.y*.6,.03,-Pn[2]*s.position.y*.6);let Qe=Ae?po+.8+A.turn+(.55-.1*A.turn)*ui(pe*.45):.35,Ze=43.5/100*Rt,pt=Ae?.3:.12,vt=th(Qe),W=Ae?ui(Qe):-ui(Qe),zt=Ae?-ui(Qe):ui(Qe),ut=th(Qe),Tt=Ae?1.75:1.3;p.aspect=innerWidth/ye,p.fov=2*Math.atan(Rt/2*(ye/(100*ze))/gt)*180/po,p.near=gt*.7,p.far=gt*1.5,p.updateProjectionMatrix(),g.material.uniforms.a.value=p.aspect,E.set(vt*Ze,Tt,W*Ze),p.position.set(E.x+zt*gt*th(pt),Tt+ui(pt)*gt,E.z+ut*gt*th(pt)),p.lookAt(E)}}}var{min:PT,max:kM,sin:yl,cos:jm,random:Cr}=Math,HM=i=>i<0?0:i>1?1:i,sh=i=>(i=HM(i),i*i*(3-2*i)),$i=(...i)=>new ne(...i),eg={uSunC:$i(.56,.52,.54),uSkyC:$i(.46,.48,.58),uGndC:$i(.36,.25,.22),uRimC:$i(.34,.33,.42),uFogC:Yr("#ad948f")},Df={uSunC:$i(.5,.46,.45),uSkyC:$i(.6,.59,.62),uGndC:$i(.46,.39,.36),uRimC:$i(.4,.38,.4),uFogC:Yr("#dccdbb")},tg=Bi[0].light,VM=Df.uFogC,ng=40;function Lf(i,e,t){let n=wt(i),s=new Ba;s.index=n.index,s.setAttribute("position",n.attributes.position),s.setAttribute("nrm",n.attributes.nrm),s.instanceCount=e;let r=new Float32Array(e*4),o=11;for(let l=0;l<r.length;l++)o=o*16807%2147483647,r[l]=l%4===3?((l-3)/4+.5)/e:o/2147483647;s.setAttribute("seed",new Hr(r,4));let a=new rt(s,new zn({uniforms:{uTime:ht.uTime,uL:ht.uL,uSunC:ht.uSunC,uSkyC:ht.uSkyC,uGndC:ht.uGndC,uFogC:ht.uFogC,uDent:ht.uDent,uBend:ht.uBend,uHeave:ht.uHeave,uRain:{value:0}},vertexShader:`attribute vec4 seed, nrm; uniform float uTime, uRain; varying vec3 vN, vC; varying vec2 vT; varying float vF; ${Ou}
      vec2 around(vec2 p){ return vec2(mod(p.x - cameraPosition.x, 40.0) - 20.0 + cameraPosition.x, mod(p.y - cameraPosition.z, ${ng}.0) - 35.0 + cameraPosition.z); }
      mat2 turn(float a){ float c = cos(a), s = sin(a); return mat2(c, s, -s, c); }
      void main(){ vec3 w, N = nrm.xyz; ${t} vN = N; vT = (position.xy + position.zz * vec2(0.55, 0.45)) * 0.17 + seed.xz * 7.0; float shade = fract(seed.y * 23.0); vC = mix(vec3(0.055, 0.21, 0.44), vec3(0.13, 0.36, 0.58), shade); vF = smoothstep(60.0, 260.0, distance(w, cameraPosition)) * 0.44; w = bend(w); gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.0); }`,fragmentShader:`uniform sampler2D uDent; uniform vec3 uL, uSunC, uSkyC, uGndC, uFogC; varying vec3 vN, vC; varying vec2 vT; varying float vF;
      void main(){ vec4 t = texture2D(uDent, vT); vec3 N = normalize(normalize(vN) + vec3(0.5 - t.x, 0.5 - t.y, t.x - 0.5) * 1.5); vec3 sun = clamp(dot(N, uL) * vec3(0.74, 0.80, 0.83) + vec3(0.26, 0.20, 0.17), 0.0, 1.0);
      vec3 c = vC * (0.80 + 0.4 * t.z) * (uSunC * sun * 1.25 + mix(uGndC, uSkyC, N.y * 0.5 + 0.5) + 0.07); gl_FragColor = vec4(sqrt(mix(c, uFogC, vF)), 1.0); }`}));return a.frustumCulled=!1,a.visible=!1,a}function ig({scene:i,M:e,world:t,camera:n}){let s=(B,J,X,G)=>`float big = fract(seed.x * 53.0); vec2 q = ${B===40?"around(seed.xz * 40.0)":`vec2(mod(seed.x * ${B}.0 - cameraPosition.x, ${B}.0) - ${B/2}.0 + cameraPosition.x, mod(seed.z * 120.0 - cameraPosition.z, 120.0) - 122.0 + cameraPosition.z)`}; float y = mod(seed.y * ${J}.0 - uTime * (14.0 + 5.0 * big), ${J}.0);
    float k = smoothstep(${X}, distance(q, cameraPosition.xz)) * step(seed.w, uRain) * (0.75 + 0.5 * big) * ${G}; vec3 p = position * vec3(0.15, 0.22 + 0.12 * fract(seed.z * 17.0), 0.15);
    mat2 spin = turn(seed.y * 40.0), tip = turn(-0.16 + (fract(seed.y * 37.0) - 0.5) * 1.1); p.xz = spin * p.xz; N.xz = spin * N.xz; p.xy = tip * p.xy; N.xy = tip * N.xy; w = vec3(q.x + y * 0.16, y, q.y) + p * k;`,r=Lf(e.crumb,190,s(40,16,"2.5, 6.0","1.0")),o=Lf(e.crumbFar,460,s(120,30,"28.0, 40.0","2.2")),a=Lf(e.splat,90,`float t = uTime * 1.15 + seed.x * 7.0, id = floor(t), f = floor(fract(t) * 11.0) / 11.0; vec2 h = fract(sin(vec2(dot(vec2(id, seed.x), vec2(12.7, 311.7)), dot(vec2(id, seed.z), vec2(26.9, 183.3)))) * 4375.85), q = around(h * vec2(40.0, ${ng}.0));
    float on = step(seed.w, uRain) * smoothstep(3.0, 6.0, distance(q, cameraPosition.xz)), out1 = f < 0.05 ? 0.45 : f < 0.14 ? 0.85 : 1.0, k = on * out1 * (1.0 - smoothstep(0.40, 0.88, f)) * (0.20 + 0.13 * fract(seed.y * 91.0)); float tall = f < 0.05 ? 2.6 : f < 0.14 ? 1.3 : 0.8;
    mat2 spin = turn(h.x * 40.0); vec3 p = position; p.xz = spin * p.xz; N.xz = spin * N.xz; w = vec3(q.x, 0.02, q.y) + vec3(p.x, p.y * tall, p.z) * k;`),l=new ct,u=Ke({backdrop:!0,up:!0,round:!0,lump:.7,freq:.05,haze:.12,tint:[.33,.345,.43],glow:.03}),f=[],p=7,h=()=>(p=p*16807%2147483647)/2147483647;for(let[B,J,X,G]of[[215,33,1.75,.15],[170,32.5,1.6,.17],[128,31,1.35,.2]])for(let ce=-1.75+h()*.1;ce<1.75;ce+=G*(.85+.3*h())){let fe=B+h()*14,Se=J+(h()-.5)*5;f.push({m:e[h()<.5?"cloud1Far":"cloud2Far"],x:yl(ce)*fe,y:Se,z:-jm(ce)*fe,s:X*(.85+.4*h()),r:-ce+(h()-.5)*.5,tint:.8+h()*.2})}let g=new rt(wt(Gn(f)),u);g.frustumCulled=!1;let _={uDown:{value:0}},y=["bolt1","bolt2"].map(B=>new rt(wt(e[B]),new zn({uniforms:_,vertexShader:"attribute vec4 nrm; varying vec3 vN; varying float vH; void main(){ vH = position.y; vN = normalize(mat3(modelViewMatrix) * nrm.xyz); vec4 p = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * p; }",fragmentShader:"uniform float uDown; varying vec3 vN; varying float vH; void main(){ if (vH < 1.0 - uDown) discard; vec3 N = normalize(vN); float l = clamp(dot(N, vec3(-0.55, 0.45, 0.70)) * 0.75 + 0.25, 0.0, 1.0); gl_FragColor = vec4(mix(vec3(0.93, 0.58, 0.16), vec3(1.0, 0.93, 0.56), l), 1.0); }"}))),d=[r,o,a],c=new ct;c.add(...y),c.visible=!1,l.add(g,c),l.visible=!1,i.add(...d,l);for(let B of y)B.frustumCulled=!1;y.forEach(B=>{B.renderOrder=-8.4}),g.renderOrder=-8.3,a.renderOrder=-2,r.renderOrder=o.renderOrder=8;let v=12,w=6,S=Ke({up:!0,round:!0,lump:.6,freq:.1,tint:[.98,.95,.94],glow:.16}),M=new Di(wt(e.cloud1Far),S,v);M.frustumCulled=!1,M.visible=!1,i.add(M);let b=new rn,m=$i(),E=$i(),A=new Ln,I=$i(0,1,0),O=(B,J)=>{let X=yl(B*127.1+J*311.7)*43758.5;return X-Math.floor(X)},U=B=>{let J=Math.floor(-n.position.z/w)-1;for(let X=0;X<v;X++){let G=J+X,ce=(G%80+80)%80,fe=G%2?1:-1,Se=G*w,K=fe*(11+9*O(ce,1))+1.8*yl(B*.16+ce),we=.22+.13*O(ce,2);M.setMatrixAt(X,b.compose(m.set(Ut(Se)+K,we*3.1+.2*yl(B*.3+ce*2)+Yd(Ut(Se)+K,-Se,n.position),-Se),A.setFromAxisAngle(I,O(ce,3)*6.28),E.set(we*1.15,we*1.45,we*1.5)))}M.instanceMatrix.needsUpdate=!0},L=$i(),N={kind:"sun",cloud:0,wet:0,mist:0,next:0,flash:9,boom:0},F=(B,J,X,G=0)=>{for(let Se in eg)ht[Se].value.lerpVectors(tg[Se],eg[Se],B),G&&ht[Se].value.lerp(Df[Se],G);ht.uMist.value=G,ht.uSkyC.value.addScalar(J*.3),ht.uSunC.value.addScalar(J*.16),ht.uStorm.value=B,ht.uFlash.value=J,ht.uShade.value=(1-.55*B)*(1-.45*G),ht.uWet.value=X,u.uniforms.uGlow.value=.03+.22*J;let ce=1-.3*X;t.ground.uniforms.uTint.value.set(ce,ce*.99,1-.24*X);let fe=1-.5*B;t.clouds.uniforms.uTint.value.set(fe,fe,fe*1.04)},q=B=>{N.kind=B,N.mist=B==="fog"?1:0,N.wet=B==="rain"||B==="storm"?1:0,N.cloud=N.wet?B==="storm"?1:.78:0,N.next=3,N.flash=9,N.boom=0,t.rainy(N.wet>0),t.foggy(N.mist>0)};return{S:N,plan(B,J){if(!B)return q("sun");let X=fe=>$e[fe]>0?($e[fe]--,!1):!J,G=X("dry");X("mist")?($e.mist=uf(),q("fog")):G?($e.dry=Cr()<.5?4:5,q(Cr()<.55?"rain":"storm")):q("sun"),vr()},go(B){tg=Bi[B].light,Df.uFogC=Bi[B].mist||VM,ht.uSky.value=Bi[B].sky},force:q,clear(){F(0,0,0),ul(0)},step(B){if(N.flash+=B,N.kind==="storm"&&(N.next-=B)<=0){N.next=8+Cr()*7,N.flash=0,N.boom=.9+Cr()*.9,n.getWorldDirection(L);let fe=Math.atan2(L.x,-L.z)+(Cr()-.5)*.75,Se=36,K=176,we=Se*(1.15+Cr()*.3),Te=Cr()<.5;c.position.set(yl(fe)*K,-.075*K,-jm(fe)*K),c.rotation.y=-fe,c.scale.set(Cr()<.5?-we:we,Se+.075*K-1,we),y.forEach((Fe,Q)=>{Fe.visible=Q===0===Te})}N.boom>0&&(N.boom-=B)<=0&&_m(.9);let J=N.flash,X=J<.12?sh(J/.12):Math.exp(-(J-.12)*4.2);_.uDown.value=sh(J/.13)*(J<.5?1.1:kM(0,1.1*(1-sh((J-.5)/.3)))),F(sh(N.cloud),J<2?X:0,N.wet,N.mist),M.visible=N.mist>0,N.mist&&U(ht.uTime.value);let G=N.wet>0,ce=N.kind==="storm"?1:G?.7:0;for(let fe of d)fe.visible=G,fe.material.uniforms.uRain.value=ce;ul(ce),l.visible=G,G&&l.position.set(n.position.x,0,n.position.z),c.visible=J<1.6},get wet(){return N.wet},get rain(){return r},showAll(B){for(let J of[...d,M,l,c,...y])J.visible=B}}}var mt=i=>document.getElementById(i),Nf=i=>window.ASSETS&&window.ASSETS[i]||`${i}?v=${18}`,{min:Fn,max:Qn,abs:Wt,sin:Et,cos:Ri,exp:Sl,atan2:Ml,floor:Pr,PI:Yn,hypot:rh,random:Sn}=Math,vn=(i,e,t)=>i<e?e:i>t?t:i,Nn=(i,e,t)=>i+(e-i)*t,Gi=(i,e)=>1-Sl(-i*e),Ci=(i=0,e=0,t=0)=>new ne(i,e,t);window.addEventListener("error",i=>{mt("stats").textContent=`problem: ${i.message} \xB7 v${18}`});window.addEventListener("unhandledrejection",i=>{mt("stats").textContent=`problem: ${i.reason&&i.reason.message||i.reason} \xB7 v${18}`});async function GM(){let i=mt("view"),e;try{e=new Iu({canvas:i,antialias:!0,powerPreference:"high-performance",stencil:!1})}catch{mt("loading").classList.add("no"),mt("stats").textContent=`no 3D \xB7 v${18} \xB7 ${navigator.userAgent}`;return}e.outputColorSpace=Br,e.setPixelRatio(1),e.setClearColor(15771752,1);let t=new zr,n=new ri(46,16/9,.5,700);ht.uTex.value=Y0(),ht.uDent.value=$0(),ht.uBend.value=qd;let s=R=>new Promise((j,me)=>new Fa().load(Nf(R),j,void 0,()=>me(new Error(R)))),r=async R=>{if(window.ASSETS)return Bu(Uint8Array.from(atob(window.ASSETS[R].split(",")[1]),me=>me.charCodeAt(0)).buffer);let j=await fetch(Nf(R));if(!j.ok)throw new Error(`${R} ${j.status}`);return Bu(await j.arrayBuffer())},[o,a,l,u,f,p,h]=await Promise.all([r("models.bin"),r("garden.bin"),r("jungle.bin"),s("shadows.png"),s("shadows2.png"),s("shadows3.png"),s("shadows4.png")]),g={...o,...a,...l},_={};for(let R of["coin","coinFar","puff","loon"])_[R]=wt(g[R]);let y=cf(g);for(let R of["hatBush","hatCap","hatPink"])_[R]=y.get(R);let d=[im(t,g,u),um(t,g,p),fm(t,g,h)],c=d[0];t.add(Q0());let v=ig({scene:t,M:g,camera:n,world:{get ground(){return c.ground},get clouds(){return c.clouds},rainy:R=>c.rainy(R),foggy:R=>c.foggy(R)}}),w=Ke({lump:.45,freq:.36,round:!0}),S=Ke({lump:.4,freq:.7,round:!0}),M=new ct;M.name="ute",t.add(M);let b=pm(y,g),m=mm();m.set($e.ute);let E=[["panels","front"],["tray","back"]].map((R,j)=>{let me=new ct,Ue=new ct;return Ue.add(new rt(b[R[0]],m.mats[j]),new rt(b[R[1]],w)),me.add(Ue),M.add(me),{g:me,shell:Ue}}),A=E[1].shell,I=W0.map(([R,j,me],Ue)=>{let Me=new ct,it=new rt(y.get("wheel"),S);return Me.position.set(R,j,me),Me.add(it),E[Ue<2?0:1].g.add(Me),{hub:Me,w:it}}),O=null,U=!1,L={get:(R,j)=>(U&&O?O:y).get(R,j)},N=ll(L,S),{root:F,chest:q,head:B,arms:J}=N;F.position.set(...Nu),A.add(F);let X=[.74,.7,.72],G=Ke({lump:.4,freq:.7,round:!0,tint:X}),ce=ll(y,G,{seated:!0}),fe=$m(y,E[0].shell,A),Se=Ym(y);M.add(Se.root);let K,we=Nu,Te=!1,Fe=()=>x.mode==="title"?$e.toys:x.toys,Q=R=>{Te=R,E.forEach(j=>{j.g.visible=!R}),Se.root.visible=R,we=R?Pf.mate:Nu,(R?Se.deck:A).add(F),(R?Se.deck:E[0].shell).add(ce.root),F.position.set(...we),ce.root.position.set(...R?Pf.driver:[.44,.85,-.5]),ce.root.scale.setScalar(R?1:.82),G.uniforms.uTint.value.set(...R?[1,1,1]:X),ce.open=R,ce.look&&ce.wear(ce.look)},x={stage:"go",run:20,hat:null,lost:!1,y:0,vy:0,gap:0,shock:0,slowT:0,slowV:0,peek:0,dodge:1,wet:!1,plan:{hat:0,cut:1},tally:{},toys:[],mode:"title",s:20,o:0,vo:0,skid:0,drift:0,place:0,nose:0,tilt:0,speed:8,wheel:0,steer:0,yaw:0,lean:0,count:0,grab:0,party:0,view:0,time:0,camYaw:wi(20),puffT:0,face:.5,f:1,turn:0,spin:0,look:0,from0:0,swing:1,tapped:-9,whirl:0,quake:0,high:0,brace:!1,five:0};Q(!1);let xe=R=>{if(R=R&&!!O,R!==U){U=R;for(let j of["hatBush","hatCap","hatPink"])_[j]=L.get(j);_.mine=Vu(L,$e.looks[0]),N.wear($e.looks[0]),K=void 0}},pe=()=>{_.mine=Vu(L,$e.looks[0]),N.wear($e.looks[0]),ce.wear($e.looks[1]),ce.arms.forEach((j,me)=>{let Ue=me?1:-1;j.quaternion.setFromUnitVectors(Ci(0,-1,0),Ci(-Ue*.06,-.16,-1).normalize())}),m.set($e.ute),fe.show(Fe());let R=as.find(j=>j.id===$e.ute);Se.colour([1,3,5].map(j=>parseInt((R.id==="rainbow"?"#f07db0":R.c).slice(j,j+2),16))),K=void 0};pe();let Ae=(()=>{let R=new Bn(Xs.ute*2,Xs.ute*2);R.rotateX(-Yn/2);let j=R.attributes.uv;for(let Ue=0;Ue<4;Ue++)j.setXY(Ue,j.getX(Ue)/4,.75+j.getY(Ue)/4);let me=new rt(R,Dn(u,.66));return me.position.y=.055,me.renderOrder=-3,me.material.depthTest=!1,me.frustumCulled=!1,t.add(me),me})(),ye=(()=>{let R=ja.ride,j=new Bn(R*2,R*2),me=Object.keys(ja).indexOf("ride"),Ue=j.attributes.uv;j.rotateX(-Yn/2);for(let it=0;it<4;it++)Ue.setXY(it,(me%4+Ue.getX(it))/4,(1-Pr(me/4)+Ue.getY(it))/2);let Me=new rt(j,Dn(f,.66));return Me.position.y=.055,Me.renderOrder=-3,Me.material.depthTest=!1,Me.frustumCulled=!1,Me.visible=!1,t.add(Me),Me})(),ze=new rt(y.get("gift"),S);ze.visible=!1,M.add(ze);for(let R of[M])R.traverse(j=>{j.frustumCulled=!1});let Rt=14,gt=48,Vt=56,Oe=40,_e=56,Qe=(R,j,me)=>{let Ue=new Di(R,j,me);return Ue.frustumCulled=!1,Ue.instanceMatrix.setUsage(Md),t.add(Ue),Ue},Ze=Qe(_.coin,Ke({lump:.5,freq:.62,glow:.07}),gt),pt=Qe(_.coinFar,Ze.material,gt),vt=Ke({lump:.4,freq:.4,round:!0}),W=[null,[150,104,214],[84,156,226]].map(R=>Qe(R?y.get("loon",{pink:R}):_.loon,vt,6)),zt=Qe(_.puff,Ke({tint:[.8,.29,.12],lump:.6,freq:.32,glow:.12}),Vt),ut=Qe(wt(g.crumb),Ke({tint:[.93,.5,.012],lump:.8,freq:.3,glow:.12}),Oe),Tt=(()=>{let j=new Uint8Array(4096);for(let Ue=0;Ue<1024;Ue++){let Me=rh(Ue%32-15.5,Pr(Ue/32)-15.5)/15.5;j[Ue*4]=255*vn(1-Me,0,1)**1.3*1,j[Ue*4+3]=255}let me=new ns(j,32,32);return me.magFilter=me.minFilter=On,me.needsUpdate=!0,me})(),be=new Bn(1,1);be.rotateX(-Yn/2);let Pt=Qe(be,Dn(Tt,.7),gt);Pt.position.y=.07,Pt.renderOrder=-3,Pt.material.depthTest=!1;let Je=Qe(wt(g.crumb),Ke({tint:[.1,.31,.54],lump:.8,freq:.3,glow:.12}),_e),Ce=[],D=[],T=[],$=[];for(let R=0;R<_e;R++)$.push({t:9,life:1});for(let R=0;R<Vt;R++)D.push({t:9,life:1});for(let R=0;R<Oe;R++)T.push({t:9,life:1});x.hat=_.mine?"mine":null;let te={x:0,y:0,seen:!1},re={l:0,r:0},Ie=R=>Object.assign(R,{fly:-1,big:1,drop:1,pay:-1,dur:0,wait:0,gone:!!R.extra}),Be=R=>x.s+R.run-x.run,ie=R=>(R.run-x.run)*x.f,he=R=>R.kind==="high"||R.kind==="loon";function Ne(){Ce.length=0;for(let Me=0;Me<Rt;Me++)Ce.push(Ie({extra:!0,i:Me,run:0,o:0,y:1.35}));if(x.mode==="title")return;let R=we[1]+3.5,j=(Me,it,bt,_t)=>Ce.push(Ie({i:Ce.length,run:Me,o:it,y:bt,kind:_t})),me=(Me,it=Me)=>!Cf(x).some(bt=>Me<bt.at+13&&it>bt.at-13)&&!ca.some(bt=>Me<bt.at+8&&it>bt.at-8),Ue=(Me,it)=>xt.coinAt(Me)||3.4*Et(it*.95)+.9*Et(it*2.3);for(let Me=34,it=0,bt=0;Me<kn-26;it++){if(!me(Me)){Me+=3,it--;continue}if(x.mode==="drive"){j(Me,Ue(Me,it),1.35,"road"),Me+=17;continue}let _t="ccaccl"[bt%6],$t=!xt.busy(Me)&&me(Me,Me+6);if(bt++,_t==="a"&&$t){let mn=x.mode==="both"?vn(Ue(Me,it),-2.2,2.2):0;[-.2,.15,-.2].forEach((sn,Rn)=>j(Me+Rn*2.7,mn+.25*(Rn-1),R+sn,"high")),Me+=5.4+14}else _t==="l"&&$t?(j(Me,x.mode==="both"?vn(Ue(Me,it),-2.2,2.2):.3*Et(it),R+1.15,"loon"),Me+=15):x.mode==="both"?(j(Me,Ue(Me,it),1.35,"road"),Me+=14):(j(Me,(it%2?1:-1)*(3.3+2.9*Wt(Et(it*1.7))),1.9+1.7*Wt(Et(it*2.9+1)),"side"),Me+=13)}}function qe(R){x.place=R,gr(R),c=d[R],d.forEach(Ue=>{Ue.root.visible=Ue===c}),v.go(R),zt.material.uniforms.uTint.value.set(...Bi[R].dust);let j=document.documentElement.classList,me=(R+1)%($e.found+1);d.forEach((Ue,Me)=>{j.toggle("in"+Me,Me===R),j.toggle("go"+Me,Me===me)}),j.toggle("found",$e.found>0)}function k(R,j=!1){let{hat:me,lost:Ue}=x,Me=j&&x.place<d.length-1;j&&($e.place=Me?x.place+1:0,$e.found=Qn($e.found,$e.place),vr()),qe($e.place),x.paused=!1,x.mode=R,x.stage="go",document.body.className=R;let it=R!=="title",bt=Me?Te:x.next==="ride"||$e.ride===0;Me||(x.rode=x.next==="ride",it&&!bt&&$e.ride--),bt!==Te&&Q(bt),x.riding=bt,x.gift&&(x.gift=null,ze.visible=!1),mt("prize").className="",mt("counter").classList.remove("full"),tn(),Me||(x.toys=[...$e.toys]),fe.show(Fe()),Object.assign(x,{s:it?0:20,run:it?0:20,o:0,vo:0,skid:0,drift:0,yaw:0,y:0,vy:0,gap:0,shock:0,slowT:0,peek:0,party:0,grab:0,nose:0,tilt:0,f:1,turn:0,spin:0,look:0,tapped:-9,whirl:0,quake:0,brace:!1,chestT:0,target:null,hat:_.mine?"mine":null,lost:!1,view:it?1:0,speed:it?2:8,tally:{},plan:{hat:Sn()<.6?0:1,cut:Sn()<.4?0:1,bee:Pr(Sn()*3),grub:Pr(Sn()*3)}}),Me&&Object.assign(x,{hat:me,lost:Ue}),j&&(Object.assign(x,{y:10.5,vy:-1,party:1.6}),wm()),x.camYaw=wi(x.s),it&&x.next&&!bt?v.force(x.next):v.plan(it,bt),it&&(x.next=null,Yt());for(let _t of[D,T,$])for(let $t of _t)$t.t=9;xt&&xt.fresh(),Pe.price(0),ae.t=-1,ae.long=De,z.pad=null,Le(Me?x.count:0,!0),Ne(),et.fresh(),te.x=0,te.seen=!1,V=null,M.visible=!0}let ge=(R,j,me)=>{R.style.transform=`translateY(${(100-96*Fn(1,j/me)**.9).toFixed(1)}%)`},ue=R=>{$e.coins=vn($e.coins+R,0,ro),vr(),ge(mt("heap2"),$e.coins,ro)},Le=(R,j)=>{x.count=R,x.gift&&x.gift.t<1.3&&(R=cl),fo(mt("count"),R),ge(mt("heap"),R,cl);let me=mt("counter");me.classList.remove("bump"),me.offsetWidth,R&&!j&&me.classList.add("bump")},Pe={travel(){Ct(()=>k(x.mode,!0),!0)},mateHead(R,j){B.updateWorldMatrix(!0,!1),R.set(0,j?0:.3,0).applyMatrix4(B.matrixWorld)},leap(R){ae.t=0,ae.got=!0,ae.kind=0,ae.long=vn(R+De/2,De,1.9),_f(),Pe.count("jump")},hang(R){ae.t>=0&&(ae.long=Qn(ae.long,ae.t+R+De/2))},slow(R,j){x.slowV=R,x.slowT=j},hop(R){x.vy=R,x.y=Qn(x.y,.01)},party(R){x.party=R},count(R){x.tally[R]=(x.tally[R]||0)+1},price(R){mt("price").style.display=R?"":"none",fo(mt("cost"),R)},spill(){let R=Fn(5,x.count);if(!R){co();return}let j=0;Pe.mateHead(In);for(let me of ke(R))Object.assign(Ie(me),{gone:!1,run:x.run+14+j*5,o:vn(x.o*.5+(j%2?1:-1)*(.6+Sn()*2.4),-4,4),y:1.35,drop:0,wait:j*.05,from:In.clone()}),j++;Le(x.count-j),ue(-j),co(),vm(j)},pay(R,j){let me=0;Pe.mateHead(In);for(let Ue of ke(R))Object.assign(Ie(Ue),{gone:!1,pay:0,wait:me*.11,from:In.clone(),to:j.clone()}),me++;Le(Qn(0,x.count-R)),ue(-R)},treat(R,j){let me=0;for(let Ue of ke(j))Object.assign(Ie(Ue),{gone:!1,run:x.run,fly:0,dur:.45+me*.16,from:Ci(R.x+(me-(j-1)/2)*.5,R.y+.3*(me%2),R.z)}),me++},puffs(R,j){for(let me of D){if(!j)break;if(me.t<me.life)continue;j--;let Ue=Sn()*6.283;Object.assign(me,{t:0,life:.7+Sn()*.4,x:R.x+Ri(Ue)*.4,y:.25,z:R.z+Et(Ue)*.4,vx:Ri(Ue)*3,vy:.8+Sn(),vz:Et(Ue)*3,size:.45+Sn()*.4,r:Sn()*6})}},drops(R,j,me,Ue){for(let Me of $){if(!j)break;if(Me.t<Me.life)continue;j--;let it=Sn()*6.283,bt=.4+Sn()*.6;Object.assign(Me,{t:0,life:Ue?.45:.8,x:R.x,y:R.y,z:R.z,vx:Ri(it)*me*bt,vz:Et(it)*me*bt,vy:(Ue?1.6:3)+Sn()*me,size:(Ue?.1:.16)+Sn()*.14})}},burst:(...R)=>Xe(...R),hand:R=>R.copy(ii),ended(){let R=mt("won");R.innerHTML="",x.toys.forEach(j=>{let me=Ti.findIndex(Me=>Me.id===j),Ue=document.createElement("i");Ue.style.backgroundPosition=`${me%7*100/6}% ${Pr(me/7)*100}%`,R.appendChild(Ue)}),mt("end").classList.toggle("loot",x.toys.length>0)}},ke=R=>{let j=Ce.filter(me=>me.extra&&me.fly<0&&me.pay<0&&me.drop>=1);return[...j.filter(me=>me.gone),...j.filter(me=>!me.gone&&ie(me)<-14)].slice(0,R)};function ft(R,j){if(R.gone||R.fly>=0||R.drop<1)return;let me=Be(R);if(he(R)&&Pe.count("high"),R.kind==="loon"){R.gone=!0,Xt.set(Ut(me)+R.o,R.y,-me),Xe(Xt,16,5),Em(),Pe.treat(Xt.setY(R.y-1.2),2),Pe.count("pop");return}R.fly=0,R.dur=0,R.from=Ci(Ut(me)+R.o,R.y,-me),x.grab=.45,x.target=R,j||Mr()}function Re(){let R=Ti.map(it=>it.id),j=R.filter(it=>!x.toys.includes(it)),me=j.filter(it=>!$e.won.includes(it)),Ue=me.length&&Sn()<.6?me:j.length?j:R,Me=Ue[Pr(Sn()*Ue.length)];$e.won.includes(Me)||$e.won.push(Me),x.toys.includes(Me)||x.toys.push(Me),x.gift={id:Me,t:0},Le(Qn(0,x.count-cl),!0),vr(),Mm(),mt("counter").classList.add("full")}function Nt(R,j){let me=x.gift;if(!me)return;let Ue=me.t;me.t+=R;let Me=me.t,it=Te?5.6:3.7,bt=_t=>Ue<_t&&Me>=_t;if(bt(1.3)&&(mt("counter").classList.remove("full"),Le(x.count,!0),Pe.party(3.2)),ze.visible=Me>1&&Me<2.5,ze.visible){let _t=Fn(1,(Me-1)/.45),$t=Qn(0,Me-1.45),mn=.22*Sl(-$t*6)*Ri($t*24)*(Me>1.45?1:0),sn=Me>2.25?1+(Me-2.25)*1.6:1;ze.position.set(0,Nn(it+7,it,_t*_t),.6),ze.scale.set(sn*(1+mn*.6),sn*(1-mn),sn*(1+mn*.6)),ze.rotation.set(0,.5,Me>1.6?.13*Et((Me-1.6)*34)*Fn(1,(Me-1.6)*2):0)}if(bt(1.45)&&zi(),bt(2.5)){ze.getWorldPosition(In),Pe.burst(In.clone(),40,8),Sm(),lo(),fe.show(Fe()),fe.pop(me.id);let _t=Ti.findIndex($t=>$t.id===me.id);mt("prize").firstElementChild.style.backgroundPosition=`${_t%7*100/6}% ${Pr(_t/7)*100}%`,mt("prize").className="on"}bt(2.7)&&Rs(),Me>5.4&&(mt("prize").className="",x.gift=null)}function ot(R,j){Le(x.count+1),ue(1),Xu(x.count-1),R.gone=!0,Xe(j,7,3),x.count>=cl&&!x.gift?Re():x.count%10===0&&(x.party=2.2,lo(),Xe(j,26,6))}function Xe(R,j,me){for(let Ue of T){if(!j)break;if(Ue.t<Ue.life)continue;j--;let Me=Sn()*6.283,it=Sn();Ue.t=0,Ue.life=.6+Sn()*.5,Ue.x=R.x,Ue.y=R.y,Ue.z=R.z,Ue.vx=Ri(Me)*me*it,Ue.vz=Et(Me)*me*it-x.speed*x.f*.8,Ue.vy=2+Sn()*me,Ue.size=.12+Sn()*.14}}let P=()=>{let R=null,j=1,me=Ci(),Ue=n.aspect;for(let Me of Ce){if(Me.gone||Me.fly>=0||Me.drop<1)continue;let it=ie(Me),bt=Be(Me);if(it>(v.S.mist?40:62)||it<-9||(me.set(Ut(bt)+Me.o,Me.y+Qo(Ut(bt)+Me.o,-bt,n.position),-bt).project(n),me.z>1||Wt(me.x)>1.1))continue;let _t=rh(n.position.x-Ut(bt)-Me.o,n.position.z+bt),$t=.6/(_t*.4245),mn=rh((me.x-te.x)*Ue,me.y-te.y)/Qn(.17,$t*1.7);mn<j&&(j=mn,R=Me)}return R},V=null,H="remote",Y=R=>{H="remote",te.x=R.clientX/innerWidth*2-1,te.y=1-R.clientY/innerHeight*2,te.seen=te.steer=!0,re.l=re.r=0},ve=window.PointerEvent?"pointer":"mouse";addEventListener(ve+"move",Y,{passive:!0}),addEventListener(ve+"down",R=>{Y(R),sa(),!(at.S.on||x.paused)&&(R.target.closest&&R.target.closest("button")||xt.press(!0)||le("pointer"))});let ae={t:-1,kind:3,land:9,got:!1},De=.9,Ye=1.55;function le(R){if(!(x.mode==="title"||x.stage!=="go"||x.paused||at.S.on||x.tapBy!==R&&x.time-x.tapped<.3)){if(x.tapped=x.time,x.tapBy=R,xt.feed(ii)){x.grab=.35,x.target=null;return}if(R==="pointer"&&x.mode==="collect"){let j=P();if(j&&!he(j)){ft(j);return}}ae.t<0&&(ae.t=0,ae.got=!1,ae.long=De,ae.kind=(ae.kind+1)%4,_f(),Pe.count("jump"))}}let de=1.5,nt=()=>Ce.some(R=>!R.gone&&R.fly<0&&ie(R)<-5&&ie(R)>-170),He=()=>x.mode!=="title"&&x.stage==="go"&&!x.paused&&!(x.turn>0)&&x.y<.2&&x.run<kn-58&&!xt.cutting&&(x.f<0||x.run>14);function st(){He()&&(x.turn=de,x.from0=x.spin,x.swing=x.o*x.f>0?1:-1,te.steer=!1,te.x=0,Tm(),Pe.count("turn"))}mt("turn").onclick=()=>{st(),mt("turn").blur()};let yt="",Yt=()=>{mt("about").textContent=x.next?`next drive: ${{fog:"fog",rain:"rain",storm:"thunderstorm",ride:"dinosaur ride"}[x.next]}`:yt};mt("corner").onclick=()=>{if(x.mode!=="title"||Ht)return;let R=[null,"fog","rain","storm","ride"];x.next=R[(R.indexOf(x.next||null)+1)%R.length],sa(),Zs(),Yt();let j=x.next==="ride"||$e.ride===0;j!==Te&&(Q(j),x.riding=j)};let tn=()=>{let R=x.mode!=="title"&&z.on;mt("tip").className=R?"on":"",x.tip=R?8:0},Ht=!1,Ct=(R,j)=>{Ht||(Ht=!0,j||(sa(),Zs(),R!=="title"&&kt()),mt("wipe").className="on",setTimeout(()=>{typeof R=="function"?R():k(R),setTimeout(()=>{mt("wipe").className="",Ht=!1},90)},230))},kt=()=>{try{if(!document.fullscreenElement){let R=document.documentElement.requestFullscreen();R&&R.catch(()=>{})}}catch{}};mt("drive").onclick=()=>Ct("drive"),mt("collect").onclick=()=>Ct("collect"),mt("both").onclick=()=>Ct("both"),mt("build").onclick=mt("me").onclick=()=>Ct(()=>at.open(x.mode==="drive"?1:0)),mt("home").onclick=()=>Ct("title"),mt("again").onclick=()=>{xt.choosing?Ct(x.mode):xt.poke()},mt("next").onclick=()=>{if(!xt.choosing||Ht){xt.poke();return}Zs(),xt.dive(),mt("next").blur()},mt("place").onclick=()=>Ct(()=>{$e.place=($e.place+1)%($e.found+1),vr(),k("title")}),mt("pads").onclick=()=>{sa(),Zs(),setTimeout(()=>{location.href=`pads.html?v=${18}`},150)};let Zt={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]},Jt=()=>at.S.on||x.paused||x.mode==="title"||x.stage==="end",hn=()=>{df(!1,0),ul(0),hl(0)},gi=R=>{R===!!x.paused||R&&(Ht||at.S.on||x.mode==="title"||x.stage==="end")||(x.paused=R,document.body.classList.toggle("paused",R),R?(hn(),re.l=re.r=0):(te.seen=!1,document.activeElement&&document.activeElement.blur()),Zs())};mt("onward").onclick=()=>gi(!1),mt("home3").onclick=()=>Ct("title"),mt("halt").onclick=()=>gi(!0),mt("me3").onclick=mt("me").onclick,addEventListener("keydown",R=>{let j=Zt[R.key];if(R.key==="Enter"&&!Jt()&&!(document.activeElement&&document.activeElement.closest("button"))&&!R.repeat){R.preventDefault(),xt.press(!1)||le("key");return}if(j){if(j[1]>0&&!Jt()&&!R.repeat&&!(z.on&&Wt(z.y)>.3)&&st(),R.preventDefault(),Jt()){H="pad",R.repeat||C(...j);return}j[0]&&(j[0]<0?re.l=1:re.r=1,R.repeat||xt.pick(j[0]))}});function C(R,j){let me=document.activeElement,Ue=[...document.querySelectorAll("button")].filter(mn=>mn.offsetWidth&&getComputedStyle(mn).visibility!=="hidden"),Me=mn=>{let sn=mn.getBoundingClientRect();return[sn.left+sn.width/2,sn.top+sn.height/2]};if(!Ue.includes(me)){(at.S.on?mt("shelf").firstChild:x.paused?mt("onward"):x.stage==="end"?mt("next"):R>0?mt("collect"):mt("drive")).focus({focusVisible:!0});return}let[it,bt]=Me(me),_t=null,$t=1e9;for(let mn of Ue){if(mn===me)continue;let[sn,Rn]=Me(mn),Zi=(sn-it)*R+(Rn-bt)*j,us=Wt((sn-it)*j)+Wt((Rn-bt)*R);if(Zi<8||us>Zi*2.2)continue;let Qs=Zi*(us<(R?me.offsetHeight:me.offsetWidth)*.4?.4:1)+us*1.8;Qs<$t&&($t=Qs,_t=mn)}_t&&(_t.focus({focusVisible:!0}),Mr())}let z={x:0,y:0,tilt:0,on:!1,down:!1,side:0,wait:0,back:!1,again:0,pad:null,pull:0},oe=()=>{let R=document.activeElement&&document.activeElement.closest("button");return R&&R.offsetWidth&&getComputedStyle(R).visibility!=="hidden"?R:null},ee=!1,se=()=>{let R=H==="pad"&&Jt();if(R!==ee&&(ee=R,document.documentElement.classList.toggle("steer",R)),R&&!Ht&&!oe()){let j=at.S.on?mt("shelf").firstChild:x.paused?mt("onward"):x.stage==="end"?mt("next"):mt("drive");j&&j.focus({focusVisible:!0})}};function Ge(R){if(se(),(z.wait-=R)>0)return;let j=null,me=0,Ue=0,Me=!1,it=!1;try{for(let sn of navigator.getGamepads?navigator.getGamepads():[])if(sn&&sn.connected&&sn.axes.length>1&&sn.buttons.length){let Rn=js=>!!(sn.buttons[js]&&sn.buttons[js].pressed),Zi=(Rn(15)?1:0)-(Rn(14)?1:0)||sn.axes[0],us=(Rn(13)?1:0)-(Rn(12)?1:0)||sn.axes[1];j=sn;let Qs=x.mode==="both"&&!Jt();Qs&&z.pad===null&&(Wt(Zi)>.5||Wt(us)>.5)&&(z.pad=sn.index),(!Qs||z.pad===null||z.pad===sn.index)&&(Wt(Zi)>Wt(me)&&(me=Zi),Wt(us)>Wt(Ue)&&(Ue=us)),Me=Me||Rn(0)||Rn(1)||Rn(2)||Rn(3),it=it||Rn(8)||Rn(9)||Rn(16)||Rn(17)||Rn(4)&&Rn(5)}}catch{j=null}if(!!j!==z.on&&(z.on=!!j,document.documentElement.classList.toggle("pad",z.on),tn()),!j){z.wait=.5,z.x=z.y=0,z.pad=null;return}z.y=Ue;let bt=H==="pad";(Me||it||Wt(me)>.5||Wt(Ue)>.5)&&(H="pad"),z.x=Wt(me)<.15?0:(me-.15*Math.sign(me))/.85;let _t=Wt(Ue)>Wt(me)&&Wt(Ue)>.6?Math.sign(Ue):0,$t=_t?0:me>.6?1:me<-.6?-1:0,mn=($t||_t)&&($t!==z.side||_t!==z.tilt);if(mn?z.again=.45:($t||_t)&&Jt()&&(z.again-=R)<=0&&(z.again=.17,mn=!0),mn&&(Jt()?bt&&oe()&&C($t,_t):$t&&x.stage!=="go"&&xt.pick($t)),z.side=$t,z.tilt=_t,Ue>.7&&Wt(me)<.5&&!Jt()){let sn=z.pull;z.pull+=R,sn<.22&&z.pull>=.22&&st()}else Ue<.4&&(z.pull=0);if(Me&&!z.down)if(sa(),Jt()){let sn=oe();sn&&ee&&sn.click()}else xt.press(!1)||le("pad");z.down=Me,it&&!z.back&&(at.S.on?mt("done").click():x.stage==="end"?Ct("title"):gi(!x.paused)),z.back=it,se()}addEventListener("keyup",R=>{R.key==="ArrowLeft"&&(re.l=0),R.key==="ArrowRight"&&(re.r=0)}),addEventListener("contextmenu",R=>R.preventDefault());let tt=[720,810,900,1080],We=[24,25,30,48,50,60,72,75,90,100,120,144,165],Ee=+new URLSearchParams(location.search).get("q")||0,Ve=!1,et={size:tt.length-1,good:0,need:4,wait:30,hold:0,slow:0,sum:0,trial:null,n:0,t0:0,last:0,low:0,skip:2,fps:0,hz:60,work:0,gaps:[],fresh(){this.low=0,this.skip=2,this.slow=this.sum=0,this.trial&&(this.size=this.trial.from,this.trial=null,Ft())},to(R){this.size=R,this.slow=this.sum=this.good=0,this.skip=1,Ft()},tick(R,j=0){if(!this.t0){this.t0=this.last=R;return}this.gaps.push(R-this.last),this.last=R,this.work+=j,this.n++;let me=R-this.t0;if(me<1e3)return;this.fps=this.n*1e3/me;let Ue=this.work/this.n,Me=this.gaps.sort((_t,$t)=>_t-$t),it=1e3/Me[Pr(Me.length*.25)],bt=We.find(_t=>Wt(_t-it)<_t*.03);this.hz=bt||Math.round(it),this.n=0,this.t0=R,this.work=0,this.gaps.length=0,this.skip>0?this.skip--:((!this.low||this.fps<this.low)&&(this.low=this.fps),!Ee&&!Ve&&this.judge(this.fps)),mt("stats").textContent=`${Math.round(this.fps)} fps${this.low?` \xB7 lowest ${Math.round(this.low)}`:""} \xB7 ${i.height}p \xB7 screen ${this.hz} \xB7 work ${Ue.toFixed(1)} \xB7 v${18}`},judge(R){this.hold--;let j=this.hz>=48&&this.hz<60?this.hz:60;if(this.trial){let me=this.trial;if(me.sum+=R,++me.n<2)return;this.trial=null,me.sum/2>me.before+2.5?(this.need=Fn(90,this.need*4),this.good=0):(this.hold=this.wait,this.wait=Fn(600,this.wait*4),this.to(me.from))}else R<j*.9?(this.good=0,this.sum+=R,++this.slow>=2&&this.size>0&&this.hold<=0&&(this.trial={from:this.size,before:this.sum/this.slow,n:0,sum:0},this.to(Qn(0,this.size-(this.size===tt.length-1?2:1))))):(this.slow=this.sum=0,R>j*.95&&++this.good>=this.need&&this.size<tt.length-1&&this.to(this.size+1))}};function Ft(){let R=innerWidth/innerHeight,j=Math.round(innerHeight*(devicePixelRatio||1)),me=Ee||Fn(Ve?1440:tt[et.size],j);e.setSize(Math.round(me*R),me,!1),n.aspect=R,n.fov=R<1.4?62:46,n.updateProjectionMatrix()}addEventListener("resize",Ft),Ft(),document.addEventListener("visibilitychange",()=>{xm(document.hidden),et.n=0,et.t0=0,et.work=0,et.gaps.length=0,et.skip=2});let at=Qm({kit:y,near:{get:(R,j,me)=>(O||y).get(R,j,me)},blob:Tt,shadowMap:u,ute:M,paint:m,toys:fe,worn:Fe,onCoins:()=>ue(0),onDone:()=>Ct(()=>{let R=at.S.hatWas,j=$e.looks[0];at.close(),Ve=!1,Kt&&(Kt.dispose(),Kt=null),et.fresh(),Ft(),pe();let me=j.hat+j.dye;((x.mode==="title"||!x.lost)&&(x.hat==="mine"||!x.hat)||me!==R)&&(x.hat=_.mine?"mine":null,x.lost=!1,xt.skipShop()),Le(x.count,!0),Te!==x.riding&&Q(x.riding),x.paused&&(xo(1e-4),hn()),te.seen=!1,re.l=re.r=0,oh=performance.now()})}),Kt=null,fn=new rt(new Bn(2,2),new zn({depthTest:!1,depthWrite:!1,uniforms:{map:{value:null}},vertexShader:"varying vec2 p; void main(){ p = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:"uniform sampler2D map; varying vec2 p; void main(){ gl_FragColor = vec4(texture2D(map, p).rgb, 1.0); }"}));fn.frustumCulled=!1,at.paint=()=>{let R=i.width,j=i.height;Kt?(Kt.width!==R||Kt.height!==j)&&Kt.setSize(R,j):(Kt=new _i(R,j,{samples:4,minFilter:En,magFilter:En}),e.properties.get(Kt).__useRenderToTexture=!1),e.setRenderTarget(Kt),e.render(at.scene,at.camera),e.setRenderTarget(null),fn.material.uniforms.map.value=Kt.texture,e.render(fn,at.camera)};let pn=at.open;at.open=R=>{at.S.hatWas=$e.looks[0].hat+$e.looks[0].dye,hn(),v.clear(),ht.uHeave.value.set(0,0,0,0),ht.uSunDir.value.copy(tl),Te&&Q(!1),ye.visible=!1,pn(R),Ve=!0,et.fresh(),Ft()};let xt=Vm({scene:t,M:g,geo:_,bigShadow:f,greenShadow:p,wildShadow:h,blob:Tt,G:x,ptr:te,camera:n,act:Pe}),lt=new rn,ni=new Ln,on=new Ln,Us=new Si,In=Ci(),go=Ci(),ii=Ci(),Tn=Ci(),nn=Ci(0,-1,0),An=Ci(),Mi=Ci(),yn=Ci(),Xt=Ci(),jn=(R,j,me,Ue,Me,it,bt,_t,$t=0,mn=0,sn=0)=>{R.setMatrixAt(j,lt.compose(In.set(me,Ue,Me),ni.setFromEuler(Us.set($t,mn,sn)),go.set(it,bt,_t)))},cs=R=>(R=vn(R,0,1),R*R*(3-2*R)),sg=R=>{let j=vn((R-.6)/.2,0,1),me=Et(j*Yn);return{along:cs(R/.46),y:R<.3?5.7*Et(R/.3*Yn/2):R<.6?Nn(5.7,2.3,((R-.3)/.3)**2):R<.8?2.3+.1*Et(j*38)*me:Nn(2.3,-5.2,((R-.8)/.2)**2),pitch:R<.14?.5*cs(R/.14):Nn(.5,-Yn/2,cs((R-.14)/.38)),roll:.13*Et(j*32)*me}},Uf=.5;function xo(R){x.time+=R,ht.uTime.value=x.time,Ge(R);let j=x.mode!=="title",me=x.mode==="drive"||x.mode==="both",Ue=xt.leap(),Me=x.mode==="drive"?13:x.mode==="both"?10:x.mode==="collect"?8.5:8;x.slowT=Qn(0,x.slowT-R),x.shock=Qn(0,x.shock-R),x.wet&&(Me=Fn(Me,8.5)),x.slowT>0&&(Me=Fn(Me,x.slowV));let it=Me;j&&(Me=xt.speed(Me));let bt=x.turn>0;bt&&(Me=Fn(Me,4.2)),x.speed+=(Me-x.speed)*Gi(x.slowT>0||Me<it?7:1.7,R),Me===0&&x.speed<.05&&(x.speed=0),Ue>=0&&(x.speed=0);let _t=Ue>=0?sg(Ue):null;_t?x.from||(x.from={o:x.o,run:x.run}):x.from=null,_t&&(x.vo=0,x.o=Nn(x.from.o,0,_t.along));let $t=1.2*Et(x.time*.5),mn=null;me&&(x.mode==="drive"&&(re.l||re.r)&&x.stage==="go"&&(te.x=vn(te.x+(re.r-re.l)*R*1.4,-.75,.75),te.seen=te.steer=!0),z.x?(mn=x.f*Math.sign(z.x)*Math.pow(Wt(z.x),1.4),$t=x.o+mn*3,te.steer=!1):x.mode==="drive"&&te.seen&&te.steer!==!1?$t=x.f*te.x*n.aspect*.4245*10.5/(1-Uf):($t=z.on?x.o:0,z.on&&(mn=0)),$t=vn($t,-xt.edge(-1),xt.edge(1)));let sn=$t;j&&($t=xt.drift($t));let Rn=me&&x.stage==="go"&&$t===sn,Zi=Math.sign(x.vo),us=j&&Rn?v.wet:0,Qs=Zi&&x.o*Zi>xt.edge(Zi)-.6?1:1-.62*us,js;if(Rn&&mn!==null){let Z=vn(mn*6.5,(-xt.edge(-1)-x.o)*3,(xt.edge(1)-x.o)*3);js=(Z-x.vo)*(Wt(Z)<Wt(x.vo)?8:5)*Qs,x.skid=Z-x.vo}else{let Z=Rn?4.4:me&&x.stage==="go"?6.5:2.4,Lt=($t-x.o)*Z/2;js=((Rn?vn(Lt,-7.5,7.5):Lt)-x.vo)*2*Z*Qs,x.skid=vn(Lt,-7.5,7.5)-x.vo}let ha=x.f;bt&&(x.turn=Qn(0,x.turn-R),x.spin=x.from0+x.swing*Yn*cs(1-x.turn/de),ha=Ri(x.spin),x.f=ha<0?-1:1,js=0,x.skid=0,x.vo=-Et(x.spin)*x.speed,$t=x.o,!x.turn&&Wt(x.spin)>4&&(x.look-=x.spin,x.spin=0)),x.look+=(x.spin-x.look)*Gi(bt?3.2:4.5,R),x.back=j&&Ri(x.look)<0,x.f<0&&!bt&&(x.run<14||!Ce.some(Z=>!Z.gone&&ie(Z)>-3&&ie(Z)<170))?(x.done1=(x.done1||0)+R)>.35&&(x.done1=0,st()):x.done1=0,x.drift+=(vn(x.skid*x.f*.055,-.26,.26)*us-x.drift)*Gi(6,R),x.vo=vn(x.vo+js*R,-11,11),x.stage==="go"||Ue>=0?x.o+=x.vo*R:x.vo=0,x.s+=x.speed*ha*R,x.run+=x.speed*ha*R;let Hf=x.s>Gt?1:x.s<0?-1:0;if(Hf){let Z=Hf*Gt;x.s-=Z,j||(x.run-=Z);for(let Lt of Ce)Lt.from&&(Lt.from.z+=Z),Lt.to&&(Lt.to.z+=Z);for(let Lt of[D,T,$])for(let cn of Lt)cn.z+=Z;xt.shift(Z)}(x.y>0||x.vy>0)&&(x.vy-=17*R,x.y+=x.vy*R,x.y<=0&&(x.y=0,x.vy<-2.4?(x.vy*=-.38,x.y=.01,zi(),Wt(x.o)<un&&!x.wet&&Pe.puffs(Xt.set(Ut(x.s)+x.o,0,-x.s+1),5)):x.vy=0));let Vf=wi(x.s),da=Ut(x.s)+x.o,Ir=-x.s,rg=Ml(Vf*Qn(x.speed,1)+(bt?0:x.f*x.vo),Qn(x.speed,1));x.yaw+=(rg-x.yaw)*Gi(16,R),x.steer+=((bt?-.55*x.swing:vn(x.f*($t-x.o)*.16+(wi(x.s+6*x.f)-Vf)*1.2,-.55,.55))-x.steer)*Gi(18,R),x.lean+=((bt?.08*x.swing*Et(Yn*x.turn/de):vn(-js*x.f*.0016,-.09,.09))-x.lean)*Gi(9,R);let Gf=Wt(x.o)<un-.6,ah=Gf?.012:.03,Mn=x.time,bl=_t?_t.y+x.high*_t.along:x.y,lh=_t?Ir-_t.along*(kn-1.5-x.from.run):Ir,ch=_t?Nn(da,Ut(x.s+kn-x.run),_t.along):da;M.visible=Ue<1,x.whirl=Qn(0,x.whirl-R);let fa=(x.spin-x.yaw-x.drift+4*Yn*(x.whirl>0?cs(1-x.whirl/1.5):0))*(_t?1-_t.along:1);M.position.set(ch,bl,lh),_t?M.rotation.set(_t.pitch,fa,_t.roll,"YXZ"):(x.tilt+=((x.y>.02?x.nose:0)-x.tilt)*Gi(11,R),M.rotation.set(vn(x.vy*.02,-.12,.12)+x.tilt,fa,0,"YXZ")),Ae.position.set(ch-Pn[0]*bl*.6,.055,lh-Pn[2]*bl*.6),Ae.rotation.y=ye.rotation.y=fa-(Ri(x.spin)<0?Yn:0),ye.position.copy(Ae.position),Ae.visible=Ue<.36&&!Te,ye.visible=Ue<.36&&Te;let uh=Fn(1,x.speed/6),og=ah*(Et(Mn*21)+Et(Mn*33.7))*uh+.006*Et(Mn*40)+.012;for(let Z of E)Z.shell.rotation.set(ah*.35*Et(Mn*17)*uh,0,-x.lean+ah*.4*Et(Mn*13.3)*uh),Z.shell.position.y=og+.9*Wt(Z.shell.rotation.z)+1.7*Wt(Z.shell.rotation.x);if(E[0].g.position.z=-x.gap,E[1].g.position.z=x.gap*.85,E[0].g.rotation.x=vn(x.gap,-.2,1.3)*.14,E[1].g.rotation.x=-vn(x.gap,-.2,1.3)*.12,M.scale.z=x.gap<0?1+x.gap:1,x.wheel-=x.speed*R/.52,I.forEach((Z,Lt)=>{Z.w.rotation.x=x.wheel,Z.hub.rotation.y=Lt<2?-x.steer:0}),Te){let Z=xt.friend,Lt=null;if(Z){let cn=Ml(-(Z.x-ch),-(Z.z-lh));Lt=vn(Ml(Et(cn-fa),Ri(cn-fa)),-1.25,1.25)}Se.root.rotation.z=-x.lean*1.2,Se.root.position.y=_t?-.9*_t.along:0,Se.step(R,Mn,{speed:x.speed,steer:x.steer,up:bl,shock:x.shock>0,party:x.party>0,look:Lt,dive:_t?_t.along:0,low:!j})&&j&&ym(x.foot=!x.foot),!x.rode&&x.run>240&&j&&(x.rode=!0,$e.ride=hf(),vr())}else fe.step(R,Mn,x.speed,x.steer,vn(-x.face,-1.2,1.2));Nt(R,Mn),x.tip>0&&(x.tip-=R)<=0&&(mt("tip").className="");let _o=x.grab>0&&x.target?x.target:null,Wf=1e9;if(!_o&&j)for(let Z of Ce){let Lt=ie(Z);!Z.gone&&Z.fly<0&&Z.pay<0&&Z.drop>=1&&Lt>-2&&Lt<26&&Lt<Wf&&(Wf=Lt,_o=Z)}x.grab=Qn(0,x.grab-R),x.party=Qn(0,x.party-R),M.updateMatrixWorld();let vo=.35*Et(Mn*.6),wl=0,pa=0,ag=0;if(_o){let Z=Be(_o);Tn.set(Ut(Z)+_o.o,_o.y,-Z),F.worldToLocal(Tn),vo=vn(Ml(Tn.x,-Tn.z+1.5)*1.15,-1.7,1.7),pa=vn(1-(rh(Tn.x,Tn.z)-3)/14,.25,1),wl=vn((Tn.y-1)*.12,0,.5)}x.mode==="title"&&(vo=Et(Mn*.7)*.5),xt.lookAtStall?(vo=1.25,wl=.15,pa=0):(x.stage==="chest"||x.stage==="open"||x.stage==="end")&&(vo=0,pa=0),x.party>0&&(vo=x.party>.5?Yn-.35:0),xe(x.stage==="shop"),x.hat!==K&&(K=x.hat,N.setHat(x.hat?_[x.hat]:null,x.hat==="mine"?(Yi[$e.looks[0].hat]||{}).over:"top",x.hat==="mine"?(Yi[$e.looks[0].hat]||{}).m:x.hat)),N.sway(Mn,x.speed*.5),ce.head.rotation.y=vn(-x.steer*.7,-.4,.4),x.face+=(vo-x.face)*Gi(x.party?7:8,R),q.rotation.y=-x.face,B.rotation.set(-wl*.6,0,.05*Et(Mn*3)),N.legs.rotation.y=-x.face*.75;let Xf=0,Lr=0;ae.t>=0&&(ae.t+=R,Lr=Fn(1,ae.t/ae.long),Xf=(Ye+.9*(ae.long-De))*(1-Math.pow(Wt(2*Lr-1),2+2.4*(ae.long-De))),Lr>=1&&(ae.t=-1,ae.land=0,zi())),ae.land+=R,(x.party>0||x.stage!=="go")&&(ae.land=9);let hh=ae.t>=0&&ae.kind===1?-2*Yn*cs((Lr-.12)/.72):0,lg=ae.t>=0&&ae.kind===2?2*Yn*cs((Lr-.08)/.8):0,qf=ae.t>=0&&ae.kind===3?Et(Lr*Yn):0,dh=ae.t>=0?-.1*Et(Fn(1,Lr*3)*Yn)-.2*qf:ae.land<.6?.2*Sl(-ae.land*7)*Ri(ae.land*22):0;F.rotation.set(hh,lg,.35*qf*Et(Mn*20)),F.scale.set(1+dh*.5,1-dh,1+dh*.5),F.position.z=we[2]-1*Et(hh),F.position.y=we[1]+Xf+1*(1-Ri(hh))+(x.party>0&&ae.t<0?Wt(Et(Mn*9))*.28:0)+(Te?0:Qn(0,A.position.y));let El=x.grab>0;J.forEach((Z,Lt)=>{let cn=Lt?1:-1,Hn=Lt===1;ag=Hn,x.shock>0?Tn.set(cn*(.35+.1*Et(Mn*30)),1,-.1):ae.t>=0?Tn.set(cn*(ae.kind===0?1.1:ae.kind===3?.25:.45),ae.kind===3?.2:1,ae.kind===3?-.9:-.1):x.brace?Tn.set(cn*.16,1,.02):x.five===cn?Tn.set(cn*.95,.85+.12*Et(Mn*9),-.35):x.hold&&Hn?Tn.set(.42+.22*Et(Mn*9),1,-.25):x.party>0?Tn.set(cn*(.55+.25*Et(Mn*16)),1,.1):x.mode==="title"&&Hn?Tn.set(.75+.35*Et(Mn*7),1,-.2):Hn&&(pa>0||El)?Tn.set(.25,Nn(-.1,.75,El?1:pa)+wl,El?-1.1:-.75):Tn.set(cn*.85,-.75+.08*Et(Mn*5),.15),on.setFromUnitVectors(nn,Tn.normalize()),Z.quaternion.slerp(on,Gi(El?26:9,R))}),J[1].updateWorldMatrix(!0,!1),ii.set(0,-.55,0).applyMatrix4(J[1].matrixWorld),V=x.mode==="collect"&&te.seen&&x.stage==="go"?P():null;let fh=x.camYaw-x.look,cg=bt||Wt(x.spin-x.look)>.3,ph=[0,0,0],Wi=0,Yf=0,$f=0;if(Ce.forEach(Z=>{if(Z.gone)return;let Lt=ie(Z);if(Z.fly<0&&Z.pay<0&&Z.drop>=1&&(Lt>95||Lt<(cg?-95:-12)))return;let cn=Be(Z),Hn=Ut(cn)+Z.o,hs=Z.y+.12*Et(Mn*2.6+Z.i),Ji=-cn,ei=1,Mo=.55*Et(Mn*2.1+Z.i*.8);if(Z.pay>=0){Z.wait-=R,Z.wait<0&&(Z.pay+=R/.55);let si=Fn(1,Z.pay);Hn=Nn(Z.from.x,Z.to.x,si),hs=Nn(Z.from.y,Z.to.y,si)+Et(si*Yn)*1.6,Ji=Nn(Z.from.z,Z.to.z,si),ei=Z.pay>0?.75:0,Mo=si*10,Z.pay>=1&&(Z.pay=-1,Z.gone=!0,ei=0)}else if(Z.drop<1){Z.wait-=R,Z.wait<0&&(Z.drop=Fn(1,Z.drop+R/.75));let si=Z.drop;Hn=Nn(Z.from.x,Hn,si),Ji=Nn(Z.from.z,Ji,si),hs=Nn(Z.from.y,Z.y,si)+Et(si*Yn)*3,ei=Z.wait<0?Fn(1,si*8):0,Mo=si*12}else if(Z.fly<0){let si=ae.t>=0&&x.stage==="go";(he(Z)?si&&Wt(Lt)<3.2&&Wt(Z.o-x.o)<4.2:me&&x.stage==="go"&&Wt(Lt-.6)<2.3&&Wt(Z.o-x.o)<2.7)?ft(Z,!0):si&&x.mode==="collect"&&!he(Z)&&!ae.got&&Lt>-3&&Lt<10&&(ae.got=!0,ft(Z)),Z.big+=((Z===V?1.4:x.mode==="collect"?1.12:1)-Z.big)*Gi(14,R),ei=x.mode==="title"?0:Z.big*vn((95-Wt(Lt))/15,0,1)}if(Z.fly>=0){let si=Z.from.distanceTo(ii);Z.dur=Z.dur&&Z.fly>0?Z.dur:vn(si*.018,.2,.5),Z.fly+=R/Z.dur;let ma=Fn(1,Z.fly),Pl=ma*ma*(3-2*ma);Hn=Nn(Z.from.x,ii.x,Pl),hs=Nn(Z.from.y,ii.y+.35,Pl)+Et(ma*Yn)*.8,Ji=Nn(Z.from.z,ii.z,Pl),ei=Nn(Z.big,.55,Pl),Mo=ma*9,x.grab=Qn(x.grab,.1),x.target=Z,Z.fly>=1&&(Z.fly=-1,Z.dur=0,ot(Z,ii),ei=0)}let jf=.22*Et(Z.i*2.3),ep=1+.045*Et(Z.i*3.7);if(ei<.01||Z.gone||Wi>=gt)return;let mg=Wi++,vh=Z.i%3;Z.kind==="loon"?ph[vh]<6&&jn(W[vh],ph[vh]++,Hn,hs,Ji,ei,ei,ei,.05*Et(Mn*1.7+Z.i),Mo*.6-fh,.1*Et(Mn*1.3+Z.i*2)):Z.fly<0&&Wt(Lt)>24?jn(pt,$f++,Hn,hs,Ji,ei,ei*ep,ei,0,-fh+Mo,jf):jn(Ze,Yf++,Hn,hs,Ji,ei,ei*ep,ei,0,-fh+Mo,jf);let tp=hs/Pn[1];jn(Pt,mg,Hn-Pn[0]*tp,0,Ji-Pn[2]*tp,1.5*ei,1,1.15*ei)}),W.forEach((Z,Lt)=>{Z.count=ph[Lt],Z.instanceMatrix.needsUpdate=!0}),Pt.count=Wi,Ze.count=Yf,pt.count=$f,pt.instanceMatrix.needsUpdate=Ze.instanceMatrix.needsUpdate=Pt.instanceMatrix.needsUpdate=!0,x.puffT-=R,x.puffT<=0&&v.wet>.35&&!x.wet&&x.speed>3&&x.y<.1&&Ue<0){x.puffT=.11-.07*Fn(1,Wt(x.drift)*4),x.side=!x.side;let Z=x.side?1:-1;Pe.drops(Xt.set(da+Z*1,.12,Ir+1.7*x.f),1,.9,!0)}if(x.puffT<=0&&Gf&&!x.wet&&x.speed>1&&x.y<.1&&Ue<0){x.puffT=(bt?.14:.34)/x.speed,x.side=!x.side;let Z=D.find(Lt=>Lt.t>=Lt.life);if(Z){let Lt=x.side?1:-1,cn=Ri(x.yaw-x.spin),Hn=Et(x.yaw-x.spin),hs=Lt*.98,Ji=1.75+Sn()*.3;Object.assign(Z,{t:0,life:.75+Sn()*.5,x:da+hs*cn-Ji*Hn,y:.16,z:Ir+Ji*cn+hs*Hn,vx:Lt*(.9+Sn()*1.9)+x.vo*.4,vy:.5+Sn()*1,vz:-x.speed*ha*.8,size:.3+Sn()*.32,r:Sn()*6})}}Wi=0,D.forEach(Z=>{if(Z.t+=R,Z.t>=Z.life)return;let Lt=Wi++,cn=Z.t/Z.life,Hn=Z.size*Fn(1,cn*5)*(.45+cn*1.5)*Fn(1,(1-cn)*2.2);Z.vz*=Sl(-1.5*R),Z.vx*=Sl(-1.2*R),Z.x+=Z.vx*R,Z.y+=Z.vy*R,Z.z+=Z.vz*R,jn(zt,Lt,Z.x,Z.y,Z.z,Hn,Hn*.86,Hn,Z.r+cn*1.5,Z.r,cn)}),zt.count=Wi,zt.instanceMatrix.needsUpdate=!0,Wi=0,T.forEach(Z=>{if(Z.t+=R,Z.t>=Z.life)return;let Lt=Wi++;Z.vy-=9*R,Z.x+=Z.vx*R,Z.y+=Z.vy*R,Z.z+=Z.vz*R;let cn=Z.size*Fn(1,(1-Z.t/Z.life)*3);jn(ut,Lt,Z.x,Z.y,Z.z,cn*1.25,cn*(.75+Lt%3*.15),cn,Z.t*7,Z.t*5,Lt)}),ut.count=Wi,ut.instanceMatrix.needsUpdate=!0,Wi=0,$.forEach(Z=>{if(Z.t+=R,Z.t>=Z.life||Z.y<0){Z.t=9;return}let Lt=Wi++;Z.vy-=12*R,Z.x+=Z.vx*R,Z.y+=Z.vy*R,Z.z+=Z.vz*R;let cn=Z.size*Fn(1,(1-Z.t/Z.life)*3);jn(Je,Lt,Z.x,Z.y,Z.z,cn,cn*1.25,cn,Z.t*4,0,0)}),Je.count=Wi,Je.instanceMatrix.needsUpdate=!0;let mh=xt.step(R,Mn);if(mh&&!x.wet&&j&&qu(),x.wet=mh,mh&&x.speed>1&&(x.sprayT=(x.sprayT||0)-R)<0){x.sprayT=.045,x.side=!x.side;let Z=x.side?1:-1;Pe.drops(Xt.set(da+Z*1.05,.15,Ir+(Sn()-.4)*3),1,1.8)}let ug=(x.place<2?1:j?.55:0)*Ml(x.f*(Ut(x.s+16*x.f)-Ut(x.s)),16);x.camYaw+=(ug-x.camYaw)*Gi(3,R),x.view+=((j?1:0)-x.view)*Gi(2.6,R),Wt(x.view-(j?1:0))<.002&&(x.view=j?1:0);let er=x.view,yo=Te?1:0,hg=Nn(Yn+.86+(x.place===2?0:.1*Et(Mn*.25)),0,er),Zf=Nn(10.4+2.6*yo,9.3+2.4*yo,er)+Et(er*Yn)*2.5,dg=Nn(2.3+.5*yo,4.7+2.1*yo,er),fg=Nn(1,Uf,er),Jf=Ut(x.s)+fg*x.o,gh=x.camYaw-x.look,Kf=gh+hg;n.position.set(Jf-Et(Kf)*Zf,dg+.8*Et(x.look)**2,Ir+Ri(Kf)*Zf);let Qf=Nn(0,7,er);An.set(Jf+Et(gh)*Qf,Nn(.1+1.1*yo,1.15+.3*yo,er),Ir-Ri(gh)*Qf),n.lookAt(An);let xh=j&&xt.camera(Mi,yn);if(x.peek+=((xh?1:0)-x.peek)*Gi(xt.cutting?6:xh?2.6:3.2,R),!xh&&x.peek<.003&&(x.peek=0),x.peek>0){let Z=x.peek*x.peek*(3-2*x.peek);n.position.lerp(Mi,Z),An.lerp(yn,Z)}x.place===2&&(x.quake=Qn(0,x.quake-R*1.6),n.position.y+=Fu(n.position.z)+.1*x.quake*Et(Mn*38),An.y+=Fu(An.z)+.55*er*(1-x.peek)),n.lookAt(An),n.updateMatrixWorld();let Tl=mt("hint"),Al=j&&xt.hint(Xt);Al&&(Xt.y+=Qo(Xt.x,Xt.z,n.position),Xt.project(n),Tl.style.transform=`translate(${((Xt.x+1)/2*innerWidth).toFixed(1)}px, ${((1-Xt.y)/2*innerHeight).toFixed(1)}px)`),Al!==Tl.on&&(Tl.on=Al,Tl.style.display=Al?"block":"none");let pg=x.mode==="collect"||x.mode==="both",Rl=j&&pg&&x.stage==="go"&&x.f>0&&!bt&&ae.t<0&&(xt.hungry||(x.tally.high||0)<5&&Ce.some(Z=>!Z.gone&&he(Z)&&Z.fly<0&&ie(Z)>-1&&ie(Z)<9&&Wt(Z.o-x.o)<4.2)),Cl=mt("tap");Rl&&(Pe.mateHead(Xt),Xt.y+=Qo(Xt.x,Xt.z,n.position),Xt.project(n),Cl.style.transform=`translate(${((Xt.x+1)/2*innerWidth).toFixed(1)}px, ${((1-Xt.y)/2*innerHeight).toFixed(1)}px)`),Rl!==Cl.on&&(Cl.on=Rl,Cl.className=Rl?"on":"");let _h=j&&x.stage==="go"&&x.run<kn-58&&!xt.cutting&&(x.f<0||bt||x.run>14&&nt());_h!==x.able&&(x.able=_h,document.body.classList.toggle("turnable",_h)),c.update(x.s,n.position,Mn,!j,x.back),v.step(R),df(j&&Ue<0&&!Te,vn(Wt(x.vo)/8,0,1))}for(let R of d)R.showAll(!0);Q(!0),Se.colour([24,154,148]),ze.visible=!0,fe.show(Ti.map(R=>R.id)),xo(.016),E.forEach(R=>{R.g.visible=!0}),ye.visible=ze.visible=!0,xt.showAll(!0),v.showAll(!0);for(let R of[Ze,pt,Pt,...W,zt,ut,Je])R.count=1;e.compile(t,n),e.render(t,n),pn(0),at.step(.016),M.visible=!0,e.compile(at.scene,at.camera),at.paint(),at.close(),Kt.dispose(),Kt=null,v.showAll(!1),x.riding=$e.ride===0,Q(x.riding),ze.visible=!1,pe(),ue(0),Le(0,!0),xo(.016);for(let R of d)R.showAll(!1);xt.showAll(!1),qe($e.place),x.camYaw=wi(x.s),xt.fresh(),v.force("sun"),xo(.016),document.body.className="title",mt("loading").remove();let oh=performance.now(),Ff=0;window.ASSETS||fetch(Nf("people.bin")).then(R=>R.ok?R.arrayBuffer():Promise.reject(R.status)).then(R=>{O=cf(Bu(R)),at.redress()}).catch(()=>{});function Of(R){requestAnimationFrame(Of);let j=vn((R-oh)/1e3,.001,.05);oh=R;let me=performance.now();et.tick(R,Ff),at.S.on?(Ge(j),at.step(j),at.paint()):x.paused?(Ge(j),e.render(t,n)):(xo(j),e.render(t,n)),Ff=performance.now()-me}requestAnimationFrame(Of);let Bf=e.getContext(),zf=Bf.getExtension("WEBGL_debug_renderer_info"),kf=/Chrom(?:e|ium)\/(\d+)/.exec(navigator.userAgent);yt=`${kf?"Chromium "+kf[1]:"browser ?"} \xB7 ${zf?Bf.getParameter(zf.UNMASKED_RENDERER_WEBGL):"?"} \xB7 ${innerWidth}\xD7${innerHeight}`,Yt(),window.__game={settle:qe,lands:d,mount:Q,ride:Se,toys:fe,spring:ae,tap:le,turnRound:st,layCoins:Ne,grabCoin:ft,coinS:Be,ahead:ie,full:Re,gift:ze,about:Yt,get riding(){return Te},G:x,coins:Ce,renderer:e,stats:et,ptr:te,camera:n,step:xo,scene:t,level:xt,go:k,act:Pe,choose:Ct,stick:z,builder:at,saved:$e,dress:pe,buddy:N,driver:ce,weather:v},window.ASSETS||fetch("version.json?t="+Date.now(),{cache:"no-store"}).then(R=>R.json()).then(({version:R})=>{R!==18&&new URLSearchParams(location.search).get("v")!==String(R)&&location.replace(`?v=${R}`)}).catch(()=>{})}GM();})();
