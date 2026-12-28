/* Includes three.js, MIT licence, https://threejs.org */
(()=>{var Hy=Object.defineProperty;var Vy=(i,e)=>{for(var t in e)Hy(i,t,{get:e[t],enumerable:!0})};var Fg=0,Dp=1,Og=2;var kc=1,kg=2,Cl=3,Ro=0,qi=1,Er=2,ma=0,Il=1,Np=2,Up=3,Fp=4,ef=5;var ga=100,Bg=101,zg=102,Hg=103,Vg=104,Bc=200,tf=201,nf=202,Wg=203,Op=204,kp=205,Gg=206,qg=207,Xg=208,Yg=209,$g=210,Jg=211,Zg=212,Kg=213,jg=214,bh=0,Sh=1,Mh=2,bl=3,wh=4,Eh=5,Th=6,Ah=7,Bp=0,Qg=1,e1=2,Tr=0,zp=1,Hp=2,Vp=3,Wp=4,Gp=5,qp=6,Xp=7;var Yp=300,io=301,Co=302,zc=303,Hc=304,Mo=1e3,vr=1001,Rh=1002,ai=1003,sf=1004;var $p=1005;var wi=1006,t1=1007;var Ar=1008;var Ns=1009,Jp=1010,Zp=1011,Pl=1012,rf=1013,sr=1014,Us=1015,rr=1016,of=1017,af=1018,xa=1020,Kp=35902,jp=35899,Qp=1021,e0=1022,ps=1023,br=1026,Rr=1027,lf=1028,cf=1029,Io=1030,uf=1031;var hf=1033,Vc=33776,Wc=33777,Gc=33778,qc=33779,ff=35840,df=35841,pf=35842,mf=35843,gf=36196,xf=37492,yf=37496,vf=37488,_f=37489,Xc=37490,bf=37491,Sf=37808,Mf=37809,wf=37810,Ef=37811,Tf=37812,Af=37813,Rf=37814,Cf=37815,If=37816,Pf=37817,Lf=37818,Df=37819,Nf=37820,Uf=37821,Ff=36492,Of=36494,kf=36495,Bf=36283,zf=36284,Yc=36285,Hf=36286;var _c=2300,Ch=2301,yh=2302,Ap=2303,Rp=2400,Cp=2401,Ip=2402;var n1=3200;var t0=0,i1=1,so="",Ls="srgb",ua="srgb-linear",bc="linear",ei="srgb";var vh=7680;var s1=519,r1=512,o1=513,a1=514,n0=515,l1=516,c1=517,i0=518,s0=519,u1=35044,$c=35048;var r0="300 es",Gs=2e3,Sc=2001;function Wy(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var Gy={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Gy.Float16Array=Float16Array);function qy(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Sl(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function h1(){let i=Sl("canvas");return i.style.display="block",i}var cg={},Ml=null;function o0(...i){let e="THREE."+i.shift();Ml?Ml("log",e,...i):console.log(e,...i)}function f1(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function gn(...i){i=f1(i);let e="THREE."+i.shift();if(Ml)Ml("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function dn(...i){i=f1(i);let e="THREE."+i.shift();if(Ml)Ml("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function _r(...i){let e=i.join(" ");e in cg||(cg[e]=!0,gn(...i))}function d1(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var p1={[bh]:bh,[Mh]:Th,[wh]:wh,[bl]:Eh,[Sh]:Sh,[Th]:Mh,[Ah]:Ah,[Eh]:bl},Sr=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Qi=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var sp=Math.PI/180,Ih=180/Math.PI;function Jc(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Qi[i&255]+Qi[i>>8&255]+Qi[i>>16&255]+Qi[i>>24&255]+"-"+Qi[e&255]+Qi[e>>8&255]+"-"+Qi[e>>16&15|64]+Qi[e>>24&255]+"-"+Qi[t&63|128]+Qi[t>>8&255]+"-"+Qi[t>>16&255]+Qi[t>>24&255]+Qi[n&255]+Qi[n>>8&255]+Qi[n>>16&255]+Qi[n>>24&255]).toLowerCase()}function Un(i,e,t){return Math.max(e,Math.min(t,i))}function Xy(i,e){return(i%e+e)%e}function rp(i,e,t){return(1-t)*i+t*e}function Vf(i){return Math.pow(2,Math.floor(Math.log2(i)))}function a0(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Yy(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=a0(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function $y(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=a0(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var f0=class f0{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Un(this.x,e.x,t.x),this.y=Un(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Un(this.x,e,t),this.y=Un(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Un(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Un(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};f0.prototype.isVector2=!0;var wn=f0,ui=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,l){let a=n[s+0],c=n[s+1],m=n[s+2],g=n[s+3],h=r[o+0],x=r[o+1],y=r[o+2],w=r[o+3];if(g!==w||a!==h||c!==x||m!==y){let d=a*h+c*x+m*y+g*w;d<0&&(h=-h,x=-x,y=-y,w=-w,d=-d);let f=1-l;if(d<.9995){let b=Math.acos(d),S=Math.sin(b);f=Math.sin(f*b)/S,l=Math.sin(l*b)/S,a=a*f+h*l,c=c*f+x*l,m=m*f+y*l,g=g*f+w*l}else{a=a*f+h*l,c=c*f+x*l,m=m*f+y*l,g=g*f+w*l;let b=1/Math.sqrt(a*a+c*c+m*m+g*g);a*=b,c*=b,m*=b,g*=b}}e[t]=a,e[t+1]=c,e[t+2]=m,e[t+3]=g}static multiplyQuaternionsFlat(e,t,n,s,r,o){let l=n[s],a=n[s+1],c=n[s+2],m=n[s+3],g=r[o],h=r[o+1],x=r[o+2],y=r[o+3];return e[t]=l*y+m*g+a*x-c*h,e[t+1]=a*y+m*h+c*g-l*x,e[t+2]=c*y+m*x+l*h-a*g,e[t+3]=m*y-l*g-a*h-c*x,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,l=Math.cos,a=Math.sin,c=l(n/2),m=l(s/2),g=l(r/2),h=a(n/2),x=a(s/2),y=a(r/2);switch(o){case"XYZ":this._x=h*m*g+c*x*y,this._y=c*x*g-h*m*y,this._z=c*m*y+h*x*g,this._w=c*m*g-h*x*y;break;case"YXZ":this._x=h*m*g+c*x*y,this._y=c*x*g-h*m*y,this._z=c*m*y-h*x*g,this._w=c*m*g+h*x*y;break;case"ZXY":this._x=h*m*g-c*x*y,this._y=c*x*g+h*m*y,this._z=c*m*y+h*x*g,this._w=c*m*g-h*x*y;break;case"ZYX":this._x=h*m*g-c*x*y,this._y=c*x*g+h*m*y,this._z=c*m*y-h*x*g,this._w=c*m*g+h*x*y;break;case"YZX":this._x=h*m*g+c*x*y,this._y=c*x*g+h*m*y,this._z=c*m*y-h*x*g,this._w=c*m*g-h*x*y;break;case"XZY":this._x=h*m*g-c*x*y,this._y=c*x*g-h*m*y,this._z=c*m*y+h*x*g,this._w=c*m*g+h*x*y;break;default:gn("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],l=t[5],a=t[9],c=t[2],m=t[6],g=t[10],h=n+l+g;if(h>0){let x=.5/Math.sqrt(h+1);this._w=.25/x,this._x=(m-a)*x,this._y=(r-c)*x,this._z=(o-s)*x}else if(n>l&&n>g){let x=2*Math.sqrt(1+n-l-g);this._w=(m-a)/x,this._x=.25*x,this._y=(s+o)/x,this._z=(r+c)/x}else if(l>g){let x=2*Math.sqrt(1+l-n-g);this._w=(r-c)/x,this._x=(s+o)/x,this._y=.25*x,this._z=(a+m)/x}else{let x=2*Math.sqrt(1+g-n-l);this._w=(o-s)/x,this._x=(r+c)/x,this._y=(a+m)/x,this._z=.25*x}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Un(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,l=t._x,a=t._y,c=t._z,m=t._w;return this._x=n*m+o*l+s*c-r*a,this._y=s*m+o*a+r*l-n*c,this._z=r*m+o*c+n*a-s*l,this._w=o*m-n*l-s*a-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,l=this.dot(e);l<0&&(n=-n,s=-s,r=-r,o=-o,l=-l);let a=1-t;if(l<.9995){let c=Math.acos(l),m=Math.sin(c);a=Math.sin(a*c)/m,t=Math.sin(t*c)/m,this._x=this._x*a+n*t,this._y=this._y*a+s*t,this._z=this._z*a+r*t,this._w=this._w*a+o*t,this._onChangeCallback()}else this._x=this._x*a+n*t,this._y=this._y*a+s*t,this._z=this._z*a+r*t,this._w=this._w*a+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},d0=class d0{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ug.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ug.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,l=e.z,a=e.w,c=2*(o*s-l*n),m=2*(l*t-r*s),g=2*(r*n-o*t);return this.x=t+a*c+o*g-l*m,this.y=n+a*m+l*c-r*g,this.z=s+a*g+r*m-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Un(this.x,e.x,t.x),this.y=Un(this.y,e.y,t.y),this.z=Un(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Un(this.x,e,t),this.y=Un(this.y,e,t),this.z=Un(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Un(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,l=t.y,a=t.z;return this.x=s*a-r*l,this.y=r*o-n*a,this.z=n*l-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return op.copy(this).projectOnVector(e),this.sub(op)}reflect(e){return this.sub(op.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Un(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};d0.prototype.isVector3=!0;var ye=d0,op=new ye,ug=new ui,p0=class p0{constructor(e,t,n,s,r,o,l,a,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,l,a,c)}set(e,t,n,s,r,o,l,a,c){let m=this.elements;return m[0]=e,m[1]=s,m[2]=l,m[3]=t,m[4]=r,m[5]=a,m[6]=n,m[7]=o,m[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],l=n[3],a=n[6],c=n[1],m=n[4],g=n[7],h=n[2],x=n[5],y=n[8],w=s[0],d=s[3],f=s[6],b=s[1],S=s[4],v=s[7],A=s[2],_=s[5],u=s[8];return r[0]=o*w+l*b+a*A,r[3]=o*d+l*S+a*_,r[6]=o*f+l*v+a*u,r[1]=c*w+m*b+g*A,r[4]=c*d+m*S+g*_,r[7]=c*f+m*v+g*u,r[2]=h*w+x*b+y*A,r[5]=h*d+x*S+y*_,r[8]=h*f+x*v+y*u,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],l=e[5],a=e[6],c=e[7],m=e[8];return t*o*m-t*l*c-n*r*m+n*l*a+s*r*c-s*o*a}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],l=e[5],a=e[6],c=e[7],m=e[8],g=m*o-l*c,h=l*a-m*r,x=c*r-o*a,y=t*g+n*h+s*x;if(y===0)return this.set(0,0,0,0,0,0,0,0,0);let w=1/y;return e[0]=g*w,e[1]=(s*c-m*n)*w,e[2]=(l*n-s*o)*w,e[3]=h*w,e[4]=(m*t-s*a)*w,e[5]=(s*r-l*t)*w,e[6]=x*w,e[7]=(n*a-c*t)*w,e[8]=(o*t-n*r)*w,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,l){let a=Math.cos(r),c=Math.sin(r);return this.set(n*a,n*c,-n*(a*o+c*l)+o+e,-s*c,s*a,-s*(-c*o+a*l)+l+t,0,0,1),this}scale(e,t){return _r("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ap.makeScale(e,t)),this}rotate(e){return _r("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ap.makeRotation(-e)),this}translate(e,t){return _r("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ap.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};p0.prototype.isMatrix3=!0;var _n=p0,ap=new _n,hg=new _n().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),fg=new _n().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Jy(){let i={enabled:!0,workingColorSpace:ua,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ei&&(s.r=to(s.r),s.g=to(s.g),s.b=to(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ei&&(s.r=_l(s.r),s.g=_l(s.g),s.b=_l(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===so?bc:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ua]:{primaries:e,whitePoint:n,transfer:bc,toXYZ:hg,fromXYZ:fg,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ls},outputColorSpaceConfig:{drawingBufferColorSpace:Ls}},[Ls]:{primaries:e,whitePoint:n,transfer:ei,toXYZ:hg,fromXYZ:fg,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ls}}}),i}var Nn=Jy();function to(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function _l(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var rl,Ph=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{rl===void 0&&(rl=Sl("canvas")),rl.width=e.width,rl.height=e.height;let s=rl.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=rl}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Sl("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=to(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(to(t[n]/255)*255):t[n]=to(t[n]);return{data:t,width:e.width,height:e.height}}else return gn("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Zy=0,wl=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Zy++}),this.uuid=Jc(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,l=s.length;o<l;o++)s[o].isDataTexture?r.push(lp(s[o].image)):r.push(lp(s[o]))}else r=lp(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function lp(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ph.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(gn("Texture: Unable to serialize Texture."),{})}var Ky=0,cp=new ye,fs=class i extends Sr{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=vr,s=vr,r=wi,o=Ar,l=ps,a=Ns,c=i.DEFAULT_ANISOTROPY,m=so){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ky++}),this.uuid=Jc(),this.name="",this.source=new wl(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=l,this.internalFormat=null,this.type=a,this.offset=new wn(0,0),this.repeat=new wn(1,1),this.center=new wn(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new _n,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=m,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(cp).x}get height(){return this.source.getSize(cp).y}get depth(){return this.source.getSize(cp).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){gn(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){gn(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Yp)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Mo:e.x=e.x-Math.floor(e.x);break;case vr:e.x=e.x<0?0:1;break;case Rh:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Mo:e.y=e.y-Math.floor(e.y);break;case vr:e.y=e.y<0?0:1;break;case Rh:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};fs.DEFAULT_IMAGE=null;fs.DEFAULT_MAPPING=Yp;fs.DEFAULT_ANISOTROPY=1;var m0=class m0{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=Un(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,a=e.elements,c=a[0],m=a[4],g=a[8],h=a[1],x=a[5],y=a[9],w=a[2],d=a[6],f=a[10];if(Math.abs(m-h)<.01&&Math.abs(g-w)<.01&&Math.abs(y-d)<.01){if(Math.abs(m+h)<.1&&Math.abs(g+w)<.1&&Math.abs(y+d)<.1&&Math.abs(c+x+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let S=(c+1)/2,v=(x+1)/2,A=(f+1)/2,_=(m+h)/4,u=(g+w)/4,M=(y+d)/4;return S>v&&S>A?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=_/n,r=u/n):v>A?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=_/s,r=M/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=u/r,s=M/r),this.set(n,s,r,t),this}let b=Math.sqrt((d-y)*(d-y)+(g-w)*(g-w)+(h-m)*(h-m));return Math.abs(b)<.001&&(b=1),this.x=(d-y)/b,this.y=(g-w)/b,this.z=(h-m)/b,this.w=Math.acos((c+x+f-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Un(this.x,e.x,t.x),this.y=Un(this.y,e.y,t.y),this.z=Un(this.z,e.z,t.z),this.w=Un(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Un(this.x,e,t),this.y=Un(this.y,e,t),this.z=Un(this.z,e,t),this.w=Un(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Un(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};m0.prototype.isVector4=!0;var ni=m0,Lh=class extends Sr{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:wi,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ni(0,0,e,t),this.scissorTest=!1,this.viewport=new ni(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new fs({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:wi,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let l=this.textures[r],a=l.images?l.images[0]:l.image;a.width=e,a.height=t,a.depth=n,l.isData3DTexture!==!0&&(l.isArrayTexture=a.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new wl(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},ds=class extends Lh{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Mc=class extends fs{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=ai,this.minFilter=ai,this.wrapR=vr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Dh=class extends fs{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=ai,this.minFilter=ai,this.wrapR=vr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Qh=class Qh{constructor(e,t,n,s,r,o,l,a,c,m,g,h,x,y,w,d){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,l,a,c,m,g,h,x,y,w,d)}set(e,t,n,s,r,o,l,a,c,m,g,h,x,y,w,d){let f=this.elements;return f[0]=e,f[4]=t,f[8]=n,f[12]=s,f[1]=r,f[5]=o,f[9]=l,f[13]=a,f[2]=c,f[6]=m,f[10]=g,f[14]=h,f[3]=x,f[7]=y,f[11]=w,f[15]=d,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Qh().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/ol.setFromMatrixColumn(e,0).length(),r=1/ol.setFromMatrixColumn(e,1).length(),o=1/ol.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),l=Math.sin(n),a=Math.cos(s),c=Math.sin(s),m=Math.cos(r),g=Math.sin(r);if(e.order==="XYZ"){let h=o*m,x=o*g,y=l*m,w=l*g;t[0]=a*m,t[4]=-a*g,t[8]=c,t[1]=x+y*c,t[5]=h-w*c,t[9]=-l*a,t[2]=w-h*c,t[6]=y+x*c,t[10]=o*a}else if(e.order==="YXZ"){let h=a*m,x=a*g,y=c*m,w=c*g;t[0]=h+w*l,t[4]=y*l-x,t[8]=o*c,t[1]=o*g,t[5]=o*m,t[9]=-l,t[2]=x*l-y,t[6]=w+h*l,t[10]=o*a}else if(e.order==="ZXY"){let h=a*m,x=a*g,y=c*m,w=c*g;t[0]=h-w*l,t[4]=-o*g,t[8]=y+x*l,t[1]=x+y*l,t[5]=o*m,t[9]=w-h*l,t[2]=-o*c,t[6]=l,t[10]=o*a}else if(e.order==="ZYX"){let h=o*m,x=o*g,y=l*m,w=l*g;t[0]=a*m,t[4]=y*c-x,t[8]=h*c+w,t[1]=a*g,t[5]=w*c+h,t[9]=x*c-y,t[2]=-c,t[6]=l*a,t[10]=o*a}else if(e.order==="YZX"){let h=o*a,x=o*c,y=l*a,w=l*c;t[0]=a*m,t[4]=w-h*g,t[8]=y*g+x,t[1]=g,t[5]=o*m,t[9]=-l*m,t[2]=-c*m,t[6]=x*g+y,t[10]=h-w*g}else if(e.order==="XZY"){let h=o*a,x=o*c,y=l*a,w=l*c;t[0]=a*m,t[4]=-g,t[8]=c*m,t[1]=h*g+w,t[5]=o*m,t[9]=x*g-y,t[2]=y*g-x,t[6]=l*m,t[10]=w*g+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(jy,e,Qy)}lookAt(e,t,n){let s=this.elements;return Is.subVectors(e,t),Is.lengthSq()===0&&(Is.z=1),Is.normalize(),vo.crossVectors(n,Is),vo.lengthSq()===0&&(Math.abs(n.z)===1?Is.x+=1e-4:Is.z+=1e-4,Is.normalize(),vo.crossVectors(n,Is)),vo.normalize(),Xu.crossVectors(Is,vo),s[0]=vo.x,s[4]=Xu.x,s[8]=Is.x,s[1]=vo.y,s[5]=Xu.y,s[9]=Is.y,s[2]=vo.z,s[6]=Xu.z,s[10]=Is.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],l=n[4],a=n[8],c=n[12],m=n[1],g=n[5],h=n[9],x=n[13],y=n[2],w=n[6],d=n[10],f=n[14],b=n[3],S=n[7],v=n[11],A=n[15],_=s[0],u=s[4],M=s[8],R=s[12],P=s[1],B=s[5],X=s[9],N=s[13],G=s[2],F=s[6],k=s[10],T=s[14],V=s[3],O=s[7],D=s[11],$=s[15];return r[0]=o*_+l*P+a*G+c*V,r[4]=o*u+l*B+a*F+c*O,r[8]=o*M+l*X+a*k+c*D,r[12]=o*R+l*N+a*T+c*$,r[1]=m*_+g*P+h*G+x*V,r[5]=m*u+g*B+h*F+x*O,r[9]=m*M+g*X+h*k+x*D,r[13]=m*R+g*N+h*T+x*$,r[2]=y*_+w*P+d*G+f*V,r[6]=y*u+w*B+d*F+f*O,r[10]=y*M+w*X+d*k+f*D,r[14]=y*R+w*N+d*T+f*$,r[3]=b*_+S*P+v*G+A*V,r[7]=b*u+S*B+v*F+A*O,r[11]=b*M+S*X+v*k+A*D,r[15]=b*R+S*N+v*T+A*$,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],l=e[5],a=e[9],c=e[13],m=e[2],g=e[6],h=e[10],x=e[14],y=e[3],w=e[7],d=e[11],f=e[15],b=a*x-c*h,S=l*x-c*g,v=l*h-a*g,A=o*x-c*m,_=o*h-a*m,u=o*g-l*m;return t*(w*b-d*S+f*v)-n*(y*b-d*A+f*_)+s*(y*S-w*A+f*u)-r*(y*v-w*_+d*u)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],l=e[9],a=e[2],c=e[6],m=e[10];return t*(o*m-l*c)-n*(r*m-l*a)+s*(r*c-o*a)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],l=e[5],a=e[6],c=e[7],m=e[8],g=e[9],h=e[10],x=e[11],y=e[12],w=e[13],d=e[14],f=e[15],b=t*l-n*o,S=t*a-s*o,v=t*c-r*o,A=n*a-s*l,_=n*c-r*l,u=s*c-r*a,M=m*w-g*y,R=m*d-h*y,P=m*f-x*y,B=g*d-h*w,X=g*f-x*w,N=h*f-x*d,G=b*N-S*X+v*B+A*P-_*R+u*M;if(G===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let F=1/G;return e[0]=(l*N-a*X+c*B)*F,e[1]=(s*X-n*N-r*B)*F,e[2]=(w*u-d*_+f*A)*F,e[3]=(h*_-g*u-x*A)*F,e[4]=(a*P-o*N-c*R)*F,e[5]=(t*N-s*P+r*R)*F,e[6]=(d*v-y*u-f*S)*F,e[7]=(m*u-h*v+x*S)*F,e[8]=(o*X-l*P+c*M)*F,e[9]=(n*P-t*X-r*M)*F,e[10]=(y*_-w*v+f*b)*F,e[11]=(g*v-m*_-x*b)*F,e[12]=(l*R-o*B-a*M)*F,e[13]=(t*B-n*R+s*M)*F,e[14]=(w*S-y*A-d*b)*F,e[15]=(m*A-g*S+h*b)*F,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,l=e.y,a=e.z,c=r*o,m=r*l;return this.set(c*o+n,c*l-s*a,c*a+s*l,0,c*l+s*a,m*l+n,m*a-s*o,0,c*a-s*l,m*a+s*o,r*a*a+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,l=t._z,a=t._w,c=r+r,m=o+o,g=l+l,h=r*c,x=r*m,y=r*g,w=o*m,d=o*g,f=l*g,b=a*c,S=a*m,v=a*g,A=n.x,_=n.y,u=n.z;return s[0]=(1-(w+f))*A,s[1]=(x+v)*A,s[2]=(y-S)*A,s[3]=0,s[4]=(x-v)*_,s[5]=(1-(h+f))*_,s[6]=(d+b)*_,s[7]=0,s[8]=(y+S)*u,s[9]=(d-b)*u,s[10]=(1-(h+w))*u,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=ol.set(s[0],s[1],s[2]).length(),l=ol.set(s[4],s[5],s[6]).length(),a=ol.set(s[8],s[9],s[10]).length();r<0&&(o=-o),js.copy(this);let c=1/o,m=1/l,g=1/a;return js.elements[0]*=c,js.elements[1]*=c,js.elements[2]*=c,js.elements[4]*=m,js.elements[5]*=m,js.elements[6]*=m,js.elements[8]*=g,js.elements[9]*=g,js.elements[10]*=g,t.setFromRotationMatrix(js),n.x=o,n.y=l,n.z=a,this}makePerspective(e,t,n,s,r,o,l=Gs,a=!1){let c=this.elements,m=2*r/(t-e),g=2*r/(n-s),h=(t+e)/(t-e),x=(n+s)/(n-s),y,w;if(a)y=r/(o-r),w=o*r/(o-r);else if(l===Gs)y=-(o+r)/(o-r),w=-2*o*r/(o-r);else if(l===Sc)y=-o/(o-r),w=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return c[0]=m,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=g,c[9]=x,c[13]=0,c[2]=0,c[6]=0,c[10]=y,c[14]=w,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,l=Gs,a=!1){let c=this.elements,m=2/(t-e),g=2/(n-s),h=-(t+e)/(t-e),x=-(n+s)/(n-s),y,w;if(a)y=1/(o-r),w=o/(o-r);else if(l===Gs)y=-2/(o-r),w=-(o+r)/(o-r);else if(l===Sc)y=-1/(o-r),w=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return c[0]=m,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=g,c[9]=0,c[13]=x,c[2]=0,c[6]=0,c[10]=y,c[14]=w,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};Qh.prototype.isMatrix4=!0;var En=Qh,ol=new ye,js=new En,jy=new ye(0,0,0),Qy=new ye(1,1,1),vo=new ye,Xu=new ye,Is=new ye,dg=new En,pg=new ui,ts=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],l=s[8],a=s[1],c=s[5],m=s[9],g=s[2],h=s[6],x=s[10];switch(t){case"XYZ":this._y=Math.asin(Un(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-m,x),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Un(m,-1,1)),Math.abs(m)<.9999999?(this._y=Math.atan2(l,x),this._z=Math.atan2(a,c)):(this._y=Math.atan2(-g,r),this._z=0);break;case"ZXY":this._x=Math.asin(Un(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-g,x),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(a,r));break;case"ZYX":this._y=Math.asin(-Un(g,-1,1)),Math.abs(g)<.9999999?(this._x=Math.atan2(h,x),this._z=Math.atan2(a,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Un(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-m,c),this._y=Math.atan2(-g,r)):(this._x=0,this._y=Math.atan2(l,x));break;case"XZY":this._z=Math.asin(-Un(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(l,r)):(this._x=Math.atan2(-m,x),this._y=0);break;default:gn("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return dg.makeRotationFromQuaternion(e),this.setFromRotationMatrix(dg,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return pg.setFromEuler(this),this.setFromQuaternion(pg,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ts.DEFAULT_ORDER="XYZ";var wc=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},ev=0,mg=new ye,al=new ui,Zr=new En,Yu=new ye,pc=new ye,tv=new ye,nv=new ui,gg=new ye(1,0,0),xg=new ye(0,1,0),yg=new ye(0,0,1),vg={type:"added"},iv={type:"removed"},ll={type:"childadded",child:null},up={type:"childremoved",child:null},hp=!0,fp=!0,Mr=class i extends Sr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ev++}),this.uuid=Jc(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new ye,t=new ts,n=new ui,s=new ye(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new En},normalMatrix:{value:new _n}}),this.matrix=new En,this.matrixWorld=new En,this.matrixAutoUpdate=hp,this.matrixWorldAutoUpdate=fp,this.matrixWorldNeedsUpdate=!1,this.layers=new wc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return al.setFromAxisAngle(e,t),this.quaternion.multiply(al),this}rotateOnWorldAxis(e,t){return al.setFromAxisAngle(e,t),this.quaternion.premultiply(al),this}rotateX(e){return this.rotateOnAxis(gg,e)}rotateY(e){return this.rotateOnAxis(xg,e)}rotateZ(e){return this.rotateOnAxis(yg,e)}translateOnAxis(e,t){return mg.copy(e).applyQuaternion(this.quaternion),this.position.add(mg.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(gg,e)}translateY(e){return this.translateOnAxis(xg,e)}translateZ(e){return this.translateOnAxis(yg,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Zr.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Yu.copy(e):Yu.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),pc.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Zr.lookAt(pc,Yu,this.up):Zr.lookAt(Yu,pc,this.up),this.quaternion.setFromRotationMatrix(Zr),s&&(Zr.extractRotation(s.matrixWorld),al.setFromRotationMatrix(Zr),this.quaternion.premultiply(al.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(dn("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(vg),ll.child=e,this.dispatchEvent(ll),ll.child=null):dn("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(iv),up.child=e,this.dispatchEvent(up),up.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Zr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Zr.multiply(e.parent.matrixWorld)),e.applyMatrix4(Zr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(vg),ll.child=e,this.dispatchEvent(ll),ll.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(pc,e,tv),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(pc,nv,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,l=r.length;o<l;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(l=>({...l})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(l,a){return l[a.uuid]===void 0&&(l[a.uuid]=a.toJSON(e)),a.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let a=l.shapes;if(Array.isArray(a))for(let c=0,m=a.length;c<m;c++){let g=a[c];r(e.shapes,g)}else r(e.shapes,a)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let a=0,c=this.material.length;a<c;a++)l.push(r(e.materials,this.material[a]));s.material=l}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let l=0;l<this.children.length;l++)s.children.push(this.children[l].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let l=0;l<this.animations.length;l++){let a=this.animations[l];s.animations.push(r(e.animations,a))}}if(t){let l=o(e.geometries),a=o(e.materials),c=o(e.textures),m=o(e.images),g=o(e.shapes),h=o(e.skeletons),x=o(e.animations),y=o(e.nodes);l.length>0&&(n.geometries=l),a.length>0&&(n.materials=a),c.length>0&&(n.textures=c),m.length>0&&(n.images=m),g.length>0&&(n.shapes=g),h.length>0&&(n.skeletons=h),x.length>0&&(n.animations=x),y.length>0&&(n.nodes=y)}return n.object=s,n;function o(l){let a=[];for(let c in l){let m=l[c];delete m.metadata,a.push(m)}return a}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return _r('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),hp}static set DEFAULT_MATRIX_AUTO_UPDATE(e){_r('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),hp=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return _r('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),fp}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){_r('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),fp=e}};Mr.DEFAULT_UP=new ye(0,1,0);var St=class extends Mr{constructor(){super(),this.isGroup=!0,this.type="Group"}},sv={type:"move"},El=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new St,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new St,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new ye,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new ye),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new St,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new ye,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new ye,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,l=this._targetRay,a=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let w of e.hand.values()){let d=t.getJointPose(w,n),f=this._getHandJoint(c,w);d!==null&&(f.matrix.fromArray(d.transform.matrix),f.matrix.decompose(f.position,f.quaternion,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=d.radius),f.visible=d!==null}let m=c.joints["index-finger-tip"],g=c.joints["thumb-tip"],h=m.position.distanceTo(g.position),x=.02,y=.005;c.inputState.pinching&&h>x+y?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=x-y&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else a!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,a.eventsEnabled&&a.dispatchEvent({type:"gripUpdated",data:e,target:this})));l!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(sv)))}return l!==null&&(l.visible=s!==null),a!==null&&(a.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new St;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},m1={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Qs={h:0,s:0,l:0},ra={h:0,s:0,l:0};function dp(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Vn=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ls){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Nn.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=Nn.workingColorSpace){return this.r=e,this.g=t,this.b=n,Nn.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=Nn.workingColorSpace){if(e=Xy(e,1),t=Un(t,0,1),n=Un(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=dp(o,r,e+1/3),this.g=dp(o,r,e),this.b=dp(o,r,e-1/3)}return Nn.colorSpaceToWorking(this,s),this}setStyle(e,t=Ls){function n(r){r!==void 0&&parseFloat(r)<1&&gn("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],l=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:gn("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);gn("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ls){let n=m1[e.toLowerCase()];return n!==void 0?this.setHex(n,t):gn("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=to(e.r),this.g=to(e.g),this.b=to(e.b),this}copyLinearToSRGB(e){return this.r=_l(e.r),this.g=_l(e.g),this.b=_l(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ls){return Nn.workingToColorSpace(es.copy(this),e),Math.round(Un(es.r*255,0,255))*65536+Math.round(Un(es.g*255,0,255))*256+Math.round(Un(es.b*255,0,255))}getHexString(e=Ls){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Nn.workingColorSpace){Nn.workingToColorSpace(es.copy(this),t);let n=es.r,s=es.g,r=es.b,o=Math.max(n,s,r),l=Math.min(n,s,r),a,c,m=(l+o)/2;if(l===o)a=0,c=0;else{let g=o-l;switch(c=m<=.5?g/(o+l):g/(2-o-l),o){case n:a=(s-r)/g+(s<r?6:0);break;case s:a=(r-n)/g+2;break;case r:a=(n-s)/g+4;break}a/=6}return e.h=a,e.s=c,e.l=m,e}getRGB(e,t=Nn.workingColorSpace){return Nn.workingToColorSpace(es.copy(this),t),e.r=es.r,e.g=es.g,e.b=es.b,e}getStyle(e=Ls){Nn.workingToColorSpace(es.copy(this),e);let t=es.r,n=es.g,s=es.b;return e!==Ls?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Qs),this.setHSL(Qs.h+e,Qs.s+t,Qs.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Qs),e.getHSL(ra),Qs.s===0&&(Qs.h=ra.h),ra.s===0&&(ra.h=Qs.h);let n=rp(Qs.h,ra.h,t),s=rp(Qs.s,ra.s,t),r=rp(Qs.l,ra.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},es=new Vn;Vn.NAMES=m1;var ha=class extends Mr{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ts,this.environmentIntensity=1,this.environmentRotation=new ts,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},er=new ye,Kr=new ye,pp=new ye,jr=new ye,cl=new ye,ul=new ye,_g=new ye,mp=new ye,gp=new ye,xp=new ye,yp=new ni,vp=new ni,_p=new ni,Ec=class i{constructor(e=new ye,t=new ye,n=new ye){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),er.subVectors(e,t),s.cross(er);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){er.subVectors(s,t),Kr.subVectors(n,t),pp.subVectors(e,t);let o=er.dot(er),l=er.dot(Kr),a=er.dot(pp),c=Kr.dot(Kr),m=Kr.dot(pp),g=o*c-l*l;if(g===0)return r.set(0,0,0),null;let h=1/g,x=(c*a-l*m)*h,y=(o*m-l*a)*h;return r.set(1-x-y,y,x)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,jr)===null?!1:jr.x>=0&&jr.y>=0&&jr.x+jr.y<=1}static getInterpolation(e,t,n,s,r,o,l,a){return this.getBarycoord(e,t,n,s,jr)===null?(a.x=0,a.y=0,"z"in a&&(a.z=0),"w"in a&&(a.w=0),null):(a.setScalar(0),a.addScaledVector(r,jr.x),a.addScaledVector(o,jr.y),a.addScaledVector(l,jr.z),a)}static getInterpolatedAttribute(e,t,n,s,r,o){return yp.setScalar(0),vp.setScalar(0),_p.setScalar(0),yp.fromBufferAttribute(e,t),vp.fromBufferAttribute(e,n),_p.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(yp,r.x),o.addScaledVector(vp,r.y),o.addScaledVector(_p,r.z),o}static isFrontFacing(e,t,n,s){return er.subVectors(n,t),Kr.subVectors(e,t),er.cross(Kr).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return er.subVectors(this.c,this.b),Kr.subVectors(this.a,this.b),er.cross(Kr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,l;cl.subVectors(s,n),ul.subVectors(r,n),mp.subVectors(e,n);let a=cl.dot(mp),c=ul.dot(mp);if(a<=0&&c<=0)return t.copy(n);gp.subVectors(e,s);let m=cl.dot(gp),g=ul.dot(gp);if(m>=0&&g<=m)return t.copy(s);let h=a*g-m*c;if(h<=0&&a>=0&&m<=0&&a-m>0)return o=a/(a-m),t.copy(n).addScaledVector(cl,o);xp.subVectors(e,r);let x=cl.dot(xp),y=ul.dot(xp);if(y>=0&&x<=y)return t.copy(r);let w=x*c-a*y;if(w<=0&&c>=0&&y<=0)return l=c/(c-y),t.copy(n).addScaledVector(ul,l);let d=m*y-x*g;if(d<=0&&g-m>=0&&x-y>=0)return _g.subVectors(r,s),l=(g-m)/(g-m+(x-y)),t.copy(s).addScaledVector(_g,l);let f=1/(d+w+h);return o=w*f,l=h*f,t.copy(n).addScaledVector(cl,o).addScaledVector(ul,l)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},wr=class{constructor(e=new ye(1/0,1/0,1/0),t=new ye(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(tr.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(tr.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=tr.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,l=r.count;o<l;o++)e.isMesh===!0?e.getVertexPosition(o,tr):tr.fromBufferAttribute(r,o),tr.applyMatrix4(e.matrixWorld),this.expandByPoint(tr);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),$u.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),$u.copy(n.boundingBox)),$u.applyMatrix4(e.matrixWorld),this.union($u)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,tr),tr.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(mc),Ju.subVectors(this.max,mc),hl.subVectors(e.a,mc),fl.subVectors(e.b,mc),dl.subVectors(e.c,mc),!bp(rv,hl,fl,dl,Ju)))return!1;_o.subVectors(fl,hl),bo.subVectors(dl,fl),oa.subVectors(hl,dl);let t=[0,-_o.z,_o.y,0,-bo.z,bo.y,0,-oa.z,oa.y,_o.z,0,-_o.x,bo.z,0,-bo.x,oa.z,0,-oa.x,-_o.y,_o.x,0,-bo.y,bo.x,0,-oa.y,oa.x,0];return bp(t,hl,fl,dl,Ju)?(Zu.crossVectors(_o,bo),t=[Zu.x,Zu.y,Zu.z],bp(t,hl,fl,dl,Ju)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,tr).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(tr).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Qr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Qr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Qr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Qr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Qr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Qr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Qr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Qr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Qr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Qr=[new ye,new ye,new ye,new ye,new ye,new ye,new ye,new ye],tr=new ye,$u=new wr,hl=new ye,fl=new ye,dl=new ye,_o=new ye,bo=new ye,oa=new ye,mc=new ye,Ju=new ye,Zu=new ye,aa=new ye,rv=[1,0,0,0,1,0,0,0,1];function bp(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){aa.fromArray(i,r);let l=s.x*Math.abs(aa.x)+s.y*Math.abs(aa.y)+s.z*Math.abs(aa.z),a=e.dot(aa),c=t.dot(aa),m=n.dot(aa);if(Math.max(-Math.max(a,c,m),Math.min(a,c,m))>l)return!1}return!0}var Ii=new ye,Ku=new wn,ov=0,Jn=class extends Sr{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ov++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=u1,this.updateRanges=[],this.gpuType=Us,this.version=0,this._normalizationScale=e!==void 0?a0(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ku.fromBufferAttribute(this,t),Ku.applyMatrix3(e),this.setXY(t,Ku.x,Ku.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ii.fromBufferAttribute(this,t),Ii.applyMatrix3(e),this.setXYZ(t,Ii.x,Ii.y,Ii.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ii.fromBufferAttribute(this,t),Ii.applyMatrix4(e),this.setXYZ(t,Ii.x,Ii.y,Ii.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ii.fromBufferAttribute(this,t),Ii.applyNormalMatrix(e),this.setXYZ(t,Ii.x,Ii.y,Ii.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ii.fromBufferAttribute(this,t),Ii.transformDirection(e),this.setXYZ(t,Ii.x,Ii.y,Ii.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Yy(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):$y(e,this.array)}};var Tc=class extends Jn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Ac=class extends Jn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Mi=class extends Jn{constructor(e,t,n){super(new Float32Array(e),t,n)}},av=new wr,gc=new ye,Sp=new ye,wo=class{constructor(e=new ye,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):av.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;gc.subVectors(e,this.center);let t=gc.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(gc,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Sp.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(gc.copy(e.center).add(Sp)),this.expandByPoint(gc.copy(e.center).sub(Sp))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},lv=0,Ws=new En,Mp=new Mr,pl=new ye,Ps=new wr,xc=new wr,xr=new ye,ju=new ye,Qu=new ye,vi=class i extends Sr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:lv++}),this.uuid=Jc(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Wy(e)?Ac:Tc)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new _n().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Ws.makeRotationFromQuaternion(e),this.applyMatrix4(Ws),this}rotateX(e){return Ws.makeRotationX(e),this.applyMatrix4(Ws),this}rotateY(e){return Ws.makeRotationY(e),this.applyMatrix4(Ws),this}rotateZ(e){return Ws.makeRotationZ(e),this.applyMatrix4(Ws),this}translate(e,t,n){return Ws.makeTranslation(e,t,n),this.applyMatrix4(Ws),this}scale(e,t,n){return Ws.makeScale(e,t,n),this.applyMatrix4(Ws),this}lookAt(e){return Mp.lookAt(e),Mp.updateMatrix(),this.applyMatrix4(Mp.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(pl).negate(),this.translate(pl.x,pl.y,pl.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Mi(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&gn("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new wr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){dn("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new ye(-1/0,-1/0,-1/0),new ye(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Ps.setFromBufferAttribute(r),this.morphTargetsRelative?(ju.addVectors(this.boundingBox.min,Ps.min),Qu.addVectors(this.boundingBox.max,Ps.max),this.boundingBox.expandByPoint(ju),this.boundingBox.expandByPoint(Qu)):(this.boundingBox.expandByPoint(Ps.min),this.boundingBox.expandByPoint(Ps.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&dn('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new wo);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){dn("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new ye,1/0);return}if(e){let n=this.boundingSphere.center;if(Ps.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let l=t[r];xc.setFromBufferAttribute(l),this.morphTargetsRelative?(ju.addVectors(Ps.min,xc.min),Qu.addVectors(Ps.max,xc.max),Ps.expandByPoint(ju),Ps.expandByPoint(Qu)):(Ps.expandByPoint(xc.min),Ps.expandByPoint(xc.max))}Ps.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)xr.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(xr));if(t)for(let r=0,o=t.length;r<o;r++){let l=t[r],a=this.morphTargetsRelative;for(let c=0,m=l.count;c<m;c++)xr.fromBufferAttribute(l,c),a&&(pl.fromBufferAttribute(e,c),xr.add(pl)),s=Math.max(s,n.distanceToSquared(xr))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&dn('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){dn("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Jn(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let l=[],a=[],c=new Uint8Array(n.count);for(let R=0;R<n.count;R++)l[R]=new ye,a[R]=new ye;let m=new ye,g=new ye,h=new ye,x=new wn,y=new wn,w=new wn,d=new ye,f=new ye;function b(R,P,B){c[R]=c[P]=c[B]=1,m.fromBufferAttribute(n,R),g.fromBufferAttribute(n,P),h.fromBufferAttribute(n,B),x.fromBufferAttribute(r,R),y.fromBufferAttribute(r,P),w.fromBufferAttribute(r,B),g.sub(m),h.sub(m),y.sub(x),w.sub(x);let X=1/(y.x*w.y-w.x*y.y);isFinite(X)&&(d.copy(g).multiplyScalar(w.y).addScaledVector(h,-y.y).multiplyScalar(X),f.copy(h).multiplyScalar(y.x).addScaledVector(g,-w.x).multiplyScalar(X),l[R].add(d),l[P].add(d),l[B].add(d),a[R].add(f),a[P].add(f),a[B].add(f))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let R=0,P=S.length;R<P;++R){let B=S[R],X=B.start,N=B.count;for(let G=X,F=Math.min(e.count,X+N);G<F;G+=3)b(e.getX(G+0),e.getX(G+1),e.getX(G+2))}let v=new ye,A=new ye,_=new ye,u=new ye;function M(R){_.fromBufferAttribute(s,R),u.copy(_);let P=l[R];v.copy(P),v.sub(_.multiplyScalar(_.dot(P))).normalize(),v.lengthSq()===0&&(Math.abs(u.x)<.9?v.set(1,0,0):v.set(0,1,0),v.crossVectors(u,v).normalize()),A.crossVectors(u,P);let X=A.dot(a[R])<0?-1:1;o.setXYZW(R,v.x,v.y,v.z,X)}for(let R=0,P=n.count;R<P;++R)c[R]&&M(R);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Jn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,x=n.count;h<x;h++)n.setXYZ(h,0,0,0);let s=new ye,r=new ye,o=new ye,l=new ye,a=new ye,c=new ye,m=new ye,g=new ye;if(e)for(let h=0,x=e.count;h<x;h+=3){let y=e.getX(h+0),w=e.getX(h+1),d=e.getX(h+2);s.fromBufferAttribute(t,y),r.fromBufferAttribute(t,w),o.fromBufferAttribute(t,d),m.subVectors(o,r),g.subVectors(s,r),m.cross(g),l.fromBufferAttribute(n,y),a.fromBufferAttribute(n,w),c.fromBufferAttribute(n,d),l.add(m),a.add(m),c.add(m),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(w,a.x,a.y,a.z),n.setXYZ(d,c.x,c.y,c.z)}else for(let h=0,x=t.count;h<x;h+=3)s.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),o.fromBufferAttribute(t,h+2),m.subVectors(o,r),g.subVectors(s,r),m.cross(g),n.setXYZ(h+0,m.x,m.y,m.z),n.setXYZ(h+1,m.x,m.y,m.z),n.setXYZ(h+2,m.x,m.y,m.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)xr.fromBufferAttribute(e,t),xr.normalize(),e.setXYZ(t,xr.x,xr.y,xr.z)}toNonIndexed(){function e(l,a){let c=l.array,m=l.itemSize,g=l.normalized,h=new c.constructor(a.length*m),x=0,y=0;for(let w=0,d=a.length;w<d;w++){l.isInterleavedBufferAttribute?x=a[w]*l.data.stride+l.offset:x=a[w]*m;for(let f=0;f<m;f++)h[y++]=c[x++]}return new Jn(h,m,g)}if(this.index===null)return gn("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let l in s){let a=s[l],c=e(a,n);t.setAttribute(l,c)}let r=this.morphAttributes;for(let l in r){let a=[],c=r[l];for(let m=0,g=c.length;m<g;m++){let h=c[m],x=e(h,n);a.push(x)}t.morphAttributes[l]=a}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let l=0,a=o.length;l<a;l++){let c=o[l];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let a=this.parameters;for(let c in a)a[c]!==void 0&&(e[c]=a[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let a in n){let c=n[a];e.data.attributes[a]=c.toJSON(e.data)}let s={},r=!1;for(let a in this.morphAttributes){let c=this.morphAttributes[a],m=[];for(let g=0,h=c.length;g<h;g++){let x=c[g];m.push(x.toJSON(e.data))}m.length>0&&(s[a]=m,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let l=this.boundingSphere;return l!==null&&(e.data.boundingSphere=l.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let m=s[c];this.setAttribute(c,m.clone(t))}let r=e.morphAttributes;for(let c in r){let m=[],g=r[c];for(let h=0,x=g.length;h<x;h++)m.push(g[h].clone(t));this.morphAttributes[c]=m}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,m=o.length;c<m;c++){let g=o[c];this.addGroup(g.start,g.count,g.materialIndex)}let l=e.boundingBox;l!==null&&(this.boundingBox=l.clone());let a=e.boundingSphere;return a!==null&&(this.boundingSphere=a.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var wp=new ye,cv=new ye,uv=new _n,nr=class{constructor(e=new ye(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=wp.subVectors(n,t).cross(cv.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(wp),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||uv.getNormalMatrix(e),s=this.coplanarPoint(wp).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},hv=0,fa=class extends Sr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:hv++}),this.uuid=Jc(),this.name="",this.type="Material",this.blending=Il,this.side=Ro,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Op,this.blendDst=kp,this.blendEquation=ga,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Vn(0,0,0),this.blendAlpha=0,this.depthFunc=bl,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=s1,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=vh,this.stencilZFail=vh,this.stencilZPass=vh,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){gn(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){gn(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let l in r){let a=r[l];delete a.metadata,o.push(a)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Vn().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new nr().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new wn().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new wn().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var eo=new ye,Ep=new ye,eh=new ye,th=new ye,Nh=class{constructor(e=new ye,t=new ye(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,eo)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=eo.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(eo.copy(this.origin).addScaledVector(this.direction,t),eo.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Ep.copy(e).add(t).multiplyScalar(.5),eh.copy(t).sub(e).normalize(),th.copy(this.origin).sub(Ep);let r=e.distanceTo(t)*.5,o=-this.direction.dot(eh),l=th.dot(this.direction),a=-th.dot(eh),c=th.lengthSq(),m=Math.abs(1-o*o),g,h,x,y;if(m>0)if(g=o*a-l,h=o*l-a,y=r*m,g>=0)if(h>=-y)if(h<=y){let w=1/m;g*=w,h*=w,x=g*(g+o*h+2*l)+h*(o*g+h+2*a)+c}else h=r,g=Math.max(0,-(o*h+l)),x=-g*g+h*(h+2*a)+c;else h=-r,g=Math.max(0,-(o*h+l)),x=-g*g+h*(h+2*a)+c;else h<=-y?(g=Math.max(0,-(-o*r+l)),h=g>0?-r:Math.min(Math.max(-r,-a),r),x=-g*g+h*(h+2*a)+c):h<=y?(g=0,h=Math.min(Math.max(-r,-a),r),x=h*(h+2*a)+c):(g=Math.max(0,-(o*r+l)),h=g>0?r:Math.min(Math.max(-r,-a),r),x=-g*g+h*(h+2*a)+c);else h=o>0?-r:r,g=Math.max(0,-(o*h+l)),x=-g*g+h*(h+2*a)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,g),s&&s.copy(Ep).addScaledVector(eh,h),x}intersectSphere(e,t){if(e.radius<0)return null;eo.subVectors(e.center,this.origin);let n=eo.dot(this.direction),s=eo.dot(eo)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),l=n-o,a=n+o;return a<0?null:l<0?this.at(a,t):this.at(l,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,l,a,c=1/this.direction.x,m=1/this.direction.y,g=1/this.direction.z,h=this.origin;return c>=0?(n=(e.min.x-h.x)*c,s=(e.max.x-h.x)*c):(n=(e.max.x-h.x)*c,s=(e.min.x-h.x)*c),m>=0?(r=(e.min.y-h.y)*m,o=(e.max.y-h.y)*m):(r=(e.max.y-h.y)*m,o=(e.min.y-h.y)*m),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),g>=0?(l=(e.min.z-h.z)*g,a=(e.max.z-h.z)*g):(l=(e.max.z-h.z)*g,a=(e.min.z-h.z)*g),n>a||l>s)||((l>n||n!==n)&&(n=l),(a<s||s!==s)&&(s=a),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,eo)!==null}intersectTriangle(e,t,n,s,r){let o=this.origin,l=this.direction,a=l.x,c=l.y,m=l.z,g=e.x-o.x,h=e.y-o.y,x=e.z-o.z,y=t.x-o.x,w=t.y-o.y,d=t.z-o.z,f=n.x-o.x,b=n.y-o.y,S=n.z-o.z,v=Math.abs(a),A=Math.abs(c),_=Math.abs(m),u,M,R,P,B,X,N,G,F,k,T,V;if(v>=A&&v>=_?(R=a,X=g,F=y,V=f,a>=0?(u=c,M=m,P=h,B=x,N=w,G=d,k=b,T=S):(u=m,M=c,P=x,B=h,N=d,G=w,k=S,T=b)):A>=_?(R=c,X=h,F=w,V=b,c>=0?(u=m,M=a,P=x,B=g,N=d,G=y,k=S,T=f):(u=a,M=m,P=g,B=x,N=y,G=d,k=f,T=S)):(R=m,X=x,F=d,V=S,m>=0?(u=a,M=c,P=g,B=h,N=y,G=w,k=f,T=b):(u=c,M=a,P=h,B=g,N=w,G=y,k=b,T=f)),R===0)return null;let O=u/R,D=M/R,$=1/R,ge=P-O*X,j=B-D*X,W=N-O*F,fe=G-D*F,me=k-O*V,Re=T-D*V,U=me*fe-Re*W,re=ge*Re-j*me,le=W*j-fe*ge;if(s){if(U<0||re<0||le<0)return null}else if((U<0||re<0||le<0)&&(U>0||re>0||le>0))return null;let se=U+re+le;if(se===0)return null;let be=$*(U*X+re*F+le*V);return(se>0?be<0:be>0)?null:this.at(be/se,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Uh=class extends fa{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Vn(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ts,this.combine=Bp,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},bg=new En,la=new Nh,nh=new wo,Sg=new ye,ih=new ye,sh=new ye,rh=new ye,Mg=new ye,wg=new ye,Eg=new ye,oh=new wn,ah=new wn,lh=new wn,Tp=new ni,ch=new ni,Tg=new ye,uh=new ye,dt=class extends Mr{constructor(e=new vi,t=new Uh){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],o=s.morphAttributes[e],l=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let a=this.morphTargetInfluences;if(o&&a){ch.setScalar(0);for(let c=0,m=o.length;c<m;c++){let g=a[c];g!==0&&(Tp.fromBufferAttribute(o[c],t),l?ch.addScaledVector(Tp,g):ch.addScaledVector(Tp.sub(n),g))}n.add(ch)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),nh.copy(n.boundingSphere),nh.applyMatrix4(r),la.copy(e.ray).recast(e.near),!(nh.containsPoint(la.origin)===!1&&(la.intersectSphere(nh,Sg)===null||la.origin.distanceToSquared(Sg)>(e.far-e.near)**2))&&(bg.copy(r).invert(),la.copy(e.ray).applyMatrix4(bg),!(n.boundingBox!==null&&la.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,la)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,l=r.index,a=r.attributes.position,c=r.attributes.uv,m=r.attributes.uv1,g=r.attributes.normal,h=r.groups,x=r.drawRange;if(l!==null)if(Array.isArray(o))for(let y=0,w=h.length;y<w;y++){let d=h[y],f=o[d.materialIndex],b=Math.max(d.start,x.start),S=Math.min(l.count,Math.min(d.start+d.count,x.start+x.count));for(let v=b,A=S;v<A;v+=3){let _=l.getX(v),u=l.getX(v+1),M=l.getX(v+2);s=hh(this,f,e,n,c,m,g,_,u,M),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=d.materialIndex,t.push(s))}}else{let y=Math.max(0,x.start),w=Math.min(l.count,x.start+x.count);for(let d=y,f=w;d<f;d+=3){let b=l.getX(d),S=l.getX(d+1),v=l.getX(d+2);s=hh(this,o,e,n,c,m,g,b,S,v),s&&(s.faceIndex=Math.floor(d/3),t.push(s))}}else if(a!==void 0)if(Array.isArray(o))for(let y=0,w=h.length;y<w;y++){let d=h[y],f=o[d.materialIndex],b=Math.max(d.start,x.start),S=Math.min(a.count,Math.min(d.start+d.count,x.start+x.count));for(let v=b,A=S;v<A;v+=3){let _=v,u=v+1,M=v+2;s=hh(this,f,e,n,c,m,g,_,u,M),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=d.materialIndex,t.push(s))}}else{let y=Math.max(0,x.start),w=Math.min(a.count,x.start+x.count);for(let d=y,f=w;d<f;d+=3){let b=d,S=d+1,v=d+2;s=hh(this,o,e,n,c,m,g,b,S,v),s&&(s.faceIndex=Math.floor(d/3),t.push(s))}}}};function fv(i,e,t,n,s,r,o,l){let a;if(e.side===qi?a=n.intersectTriangle(o,r,s,!0,l):a=n.intersectTriangle(s,r,o,e.side===Ro,l),a===null)return null;uh.copy(l),uh.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(uh);return c<t.near||c>t.far?null:{distance:c,point:uh.clone(),object:i}}function hh(i,e,t,n,s,r,o,l,a,c){i.getVertexAttribute("position",l,ih),i.getVertexAttribute("position",a,sh),i.getVertexAttribute("position",c,rh);let m=fv(i,e,t,n,ih,sh,rh,Tg);if(m){let g=new ye;Ec.getBarycoord(Tg,ih,sh,rh,g),s&&(i.getVertexAttribute("uv",l,oh),i.getVertexAttribute("uv",a,ah),i.getVertexAttribute("uv",c,lh),m.uv=new wn().addScaledVector(oh,g.x).addScaledVector(ah,g.y).addScaledVector(lh,g.z)),r&&(i.getVertexAttribute("uv1",l,oh),i.getVertexAttribute("uv1",a,ah),i.getVertexAttribute("uv1",c,lh),m.uv1=new wn().addScaledVector(oh,g.x).addScaledVector(ah,g.y).addScaledVector(lh,g.z)),o&&(i.getVertexAttribute("normal",l,Mg),i.getVertexAttribute("normal",a,wg),i.getVertexAttribute("normal",c,Eg),m.normal=new ye().addScaledVector(Mg,g.x).addScaledVector(wg,g.y).addScaledVector(Eg,g.z),m.normal.dot(n.direction)>0&&m.normal.multiplyScalar(-1));let h={a:l,b:a,c,normal:new ye,materialIndex:0};Ec.getNormal(ih,sh,rh,h.normal),m.face=h,m.barycoord=g}return m}var ir=class extends fs{constructor(e=null,t=1,n=1,s,r,o,l,a,c=ai,m=ai,g,h){super(null,o,l,a,c,m,s,r,g,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var da=class extends Jn{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ml=new En,Ag=new En,fh=[],Rg=new wr,dv=new En,yc=new dt,vc=new wo,Gi=class extends dt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new da(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,dv)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new wr),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ml),Rg.copy(e.boundingBox).applyMatrix4(ml),this.boundingBox.union(Rg)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new wo),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ml),vc.copy(e.boundingSphere).applyMatrix4(ml),this.boundingSphere.union(vc)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let l=0;l<n.length;l++)n[l]=s[o+l]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(yc.geometry=this.geometry,yc.material=this.material,yc.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),vc.copy(this.boundingSphere),vc.applyMatrix4(n),e.ray.intersectsSphere(vc)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ml),Ag.multiplyMatrices(n,ml),yc.matrixWorld=Ag,yc.raycast(e,fh);for(let o=0,l=fh.length;o<l;o++){let a=fh[o];a.instanceId=r,a.object=this,t.push(a)}fh.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new da(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ir(new Float32Array(s*this.count),s,this.count,lf,Us));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let l=this.geometry.morphTargetsRelative?1:1-o,a=s*e;return r[a]=l,r.set(n,a+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},ca=new wo,pv=new wn(.5,.5),dh=new ye,pa=class{constructor(e=new nr,t=new nr,n=new nr,s=new nr,r=new nr,o=new nr){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let l=this.planes;return l[0].copy(e),l[1].copy(t),l[2].copy(n),l[3].copy(s),l[4].copy(r),l[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Gs,n=!1){let s=this.planes,r=e.elements,o=r[0],l=r[1],a=r[2],c=r[3],m=r[4],g=r[5],h=r[6],x=r[7],y=r[8],w=r[9],d=r[10],f=r[11],b=r[12],S=r[13],v=r[14],A=r[15];if(s[0].setComponents(c-o,x-m,f-y,A-b).normalize(),s[1].setComponents(c+o,x+m,f+y,A+b).normalize(),s[2].setComponents(c+l,x+g,f+w,A+S).normalize(),s[3].setComponents(c-l,x-g,f-w,A-S).normalize(),n)s[4].setComponents(a,h,d,v).normalize(),s[5].setComponents(c-a,x-h,f-d,A-v).normalize();else if(s[4].setComponents(c-a,x-h,f-d,A-v).normalize(),t===Gs)s[5].setComponents(c+a,x+h,f+d,A+v).normalize();else if(t===Sc)s[5].setComponents(a,h,d,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ca.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ca.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ca)}intersectsSprite(e){ca.center.set(0,0,0);let t=pv.distanceTo(e.center);return ca.radius=.7071067811865476+t,ca.applyMatrix4(e.matrixWorld),this.intersectsSphere(ca)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(dh.x=s.normal.x>0?e.max.x:e.min.x,dh.y=s.normal.y>0?e.max.y:e.min.y,dh.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(dh)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Cg=new En,Fh=class i{constructor(){this.coordinateSystem=Gs,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Cg.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new pa),n[s].setFromProjectionMatrix(Cg,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new pa),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Rc=class extends fs{constructor(e=[],t=io,n,s,r,o,l,a,c,m){super(e,t,n,s,r,o,l,a,c,m),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};var no=class extends fs{constructor(e,t,n=sr,s,r,o,l=ai,a=ai,c,m=br,g=1){if(m!==br&&m!==Rr)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:g};super(h,s,r,o,l,a,m,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new wl(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Cc=class extends no{constructor(e,t=sr,n=io,s,r,o=ai,l=ai,a,c=br){let m={width:e,height:e,depth:1},g=[m,m,m,m,m,m];super(e,e,t,n,s,r,o,l,a,c),this.image=g,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Ic=class extends fs{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Tl=class i extends vi{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let l=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let a=[],c=[],m=[],g=[],h=0,x=0;y("z","y","x",-1,-1,n,t,e,o,r,0),y("z","y","x",1,-1,n,t,-e,o,r,1),y("x","z","y",1,1,e,n,t,s,o,2),y("x","z","y",1,-1,e,n,-t,s,o,3),y("x","y","z",1,-1,e,t,n,s,r,4),y("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(a),this.setAttribute("position",new Mi(c,3)),this.setAttribute("normal",new Mi(m,3)),this.setAttribute("uv",new Mi(g,2));function y(w,d,f,b,S,v,A,_,u,M,R){let P=v/u,B=A/M,X=v/2,N=A/2,G=_/2,F=u+1,k=M+1,T=0,V=0,O=new ye;for(let D=0;D<k;D++){let $=D*B-N;for(let ge=0;ge<F;ge++){let j=ge*P-X;O[w]=j*b,O[d]=$*S,O[f]=G,c.push(O.x,O.y,O.z),O[w]=0,O[d]=0,O[f]=_>0?1:-1,m.push(O.x,O.y,O.z),g.push(ge/u),g.push(1-D/M),T+=1}}for(let D=0;D<M;D++)for(let $=0;$<u;$++){let ge=h+$+F*D,j=h+$+F*(D+1),W=h+($+1)+F*(D+1),fe=h+($+1)+F*D;a.push(ge,j,fe),a.push(j,W,fe),V+=6}l.addGroup(x,V,R),x+=V,h+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Pc=class i extends vi{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],l=[],a=[],c=new ye,m=new wn;o.push(0,0,0),l.push(0,0,1),a.push(.5,.5);for(let g=0,h=3;g<=t;g++,h+=3){let x=n+g/t*s;c.x=e*Math.cos(x),c.y=e*Math.sin(x),o.push(c.x,c.y,c.z),l.push(0,0,1),m.x=(o[h]/e+1)/2,m.y=(o[h+1]/e+1)/2,a.push(m.x,m.y)}for(let g=1;g<=t;g++)r.push(g,g+1,0);this.setIndex(r),this.setAttribute("position",new Mi(o,3)),this.setAttribute("normal",new Mi(l,3)),this.setAttribute("uv",new Mi(a,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}};var Oh=class i extends vi{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];l(s),c(n),m(),this.setAttribute("position",new Mi(r,3)),this.setAttribute("normal",new Mi(r.slice(),3)),this.setAttribute("uv",new Mi(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function l(b){let S=new ye,v=new ye,A=new ye;for(let _=0;_<t.length;_+=3)x(t[_+0],S),x(t[_+1],v),x(t[_+2],A),a(S,v,A,b)}function a(b,S,v,A){let _=A+1,u=[];for(let M=0;M<=_;M++){u[M]=[];let R=b.clone().lerp(v,M/_),P=S.clone().lerp(v,M/_),B=_-M;for(let X=0;X<=B;X++)X===0&&M===_?u[M][X]=R:u[M][X]=R.clone().lerp(P,X/B)}for(let M=0;M<_;M++)for(let R=0;R<2*(_-M)-1;R++){let P=Math.floor(R/2);R%2===0?(h(u[M][P+1]),h(u[M+1][P]),h(u[M][P])):(h(u[M][P+1]),h(u[M+1][P+1]),h(u[M+1][P]))}}function c(b){let S=new ye;for(let v=0;v<r.length;v+=3)S.x=r[v+0],S.y=r[v+1],S.z=r[v+2],S.normalize().multiplyScalar(b),r[v+0]=S.x,r[v+1]=S.y,r[v+2]=S.z}function m(){let b=new ye;for(let S=0;S<r.length;S+=3){b.x=r[S+0],b.y=r[S+1],b.z=r[S+2];let v=d(b)/2/Math.PI+.5,A=f(b)/Math.PI+.5;o.push(v,1-A)}y(),g()}function g(){for(let b=0;b<o.length;b+=6){let S=o[b+0],v=o[b+2],A=o[b+4],_=Math.max(S,v,A),u=Math.min(S,v,A);_>.9&&u<.1&&(S<.2&&(o[b+0]+=1),v<.2&&(o[b+2]+=1),A<.2&&(o[b+4]+=1))}}function h(b){r.push(b.x,b.y,b.z)}function x(b,S){let v=b*3;S.x=e[v+0],S.y=e[v+1],S.z=e[v+2]}function y(){let b=new ye,S=new ye,v=new ye,A=new ye,_=new wn,u=new wn,M=new wn;for(let R=0,P=0;R<r.length;R+=9,P+=6){b.set(r[R+0],r[R+1],r[R+2]),S.set(r[R+3],r[R+4],r[R+5]),v.set(r[R+6],r[R+7],r[R+8]),_.set(o[P+0],o[P+1]),u.set(o[P+2],o[P+3]),M.set(o[P+4],o[P+5]),A.copy(b).add(S).add(v).divideScalar(3);let B=d(A);w(_,P+0,b,B),w(u,P+2,S,B),w(M,P+4,v,B)}}function w(b,S,v,A){A<0&&b.x===1&&(o[S]=b.x-1),v.x===0&&v.z===0&&(o[S]=A/2/Math.PI+.5)}function d(b){return Math.atan2(b.z,-b.x)}function f(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};var Lc=class i extends Oh{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var di=class i extends vi{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,l=Math.floor(n),a=Math.floor(s),c=l+1,m=a+1,g=e/l,h=t/a,x=[],y=[],w=[],d=[];for(let f=0;f<m;f++){let b=f*h-o;for(let S=0;S<c;S++){let v=S*g-r;y.push(v,-b,0),w.push(0,0,1),d.push(S/l),d.push(1-f/a)}}for(let f=0;f<a;f++)for(let b=0;b<l;b++){let S=b+c*f,v=b+c*(f+1),A=b+1+c*(f+1),_=b+1+c*f;x.push(S,v,_),x.push(v,A,_)}this.setIndex(x),this.setAttribute("position",new Mi(y,3)),this.setAttribute("normal",new Mi(w,3)),this.setAttribute("uv",new Mi(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Dc=class i extends vi{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:l},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let a=Math.min(o+l,Math.PI),c=0,m=[],g=new ye,h=new ye,x=[],y=[],w=[],d=[];for(let f=0;f<=n;f++){let b=[],S=f/n,v=o+S*l,A=e*Math.cos(v),_=Math.sqrt(e*e-A*A),u=0;f===0&&o===0?u=.5/t:f===n&&a===Math.PI&&(u=-.5/t);for(let M=0;M<=t;M++){let R=M/t,P=s+R*r;g.x=-_*Math.cos(P),g.y=A,g.z=_*Math.sin(P),y.push(g.x,g.y,g.z),h.copy(g).normalize(),w.push(h.x,h.y,h.z),d.push(R+u,1-S),b.push(c++)}m.push(b)}for(let f=0;f<n;f++)for(let b=0;b<t;b++){let S=m[f][b+1],v=m[f][b],A=m[f+1][b],_=m[f+1][b+1];(f!==0||o>0)&&x.push(S,v,_),(f!==n-1||a<Math.PI)&&x.push(v,A,_)}this.setIndex(x),this.setAttribute("position",new Mi(y,3)),this.setAttribute("normal",new Mi(w,3)),this.setAttribute("uv",new Mi(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};function ya(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Ig(s))s.isRenderTargetTexture?(gn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Ig(s[0])){let r=[];for(let o=0,l=s.length;o<l;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function ns(i){let e={};for(let t=0;t<i.length;t++){let n=ya(i[t]);for(let s in n)e[s]=n[s]}return e}function Ig(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function mv(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function l0(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Nn.workingColorSpace}var g1={clone:ya,merge:ns},gv=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,xv=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ei=class extends fa{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=gv,this.fragmentShader=xv,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ya(e.uniforms),this.uniformsGroups=mv(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Vn().setHex(s.value);break;case"v2":this.uniforms[n].value=new wn().fromArray(s.value);break;case"v3":this.uniforms[n].value=new ye().fromArray(s.value);break;case"v4":this.uniforms[n].value=new ni().fromArray(s.value);break;case"m3":this.uniforms[n].value=new _n().fromArray(s.value);break;case"m4":this.uniforms[n].value=new En().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},kh=class extends Ei{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Bh=class extends fa{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=n1,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},zh=class extends fa{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function gl(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function ph(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Eo=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let l=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===l)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let l=t[1];e<l&&(n=2,r=l);for(let a=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let l=n+o>>>1;e<t[l]?o=l:n=l+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Hh=class extends Eo{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Rp,endingEnd:Rp}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,l=s[r],a=s[o];if(l===void 0)switch(this.getSettings_().endingStart){case Cp:r=e,l=2*t-n;break;case Ip:r=s.length-2,l=t+s[r]-s[r+1];break;default:r=e,l=n}if(a===void 0)switch(this.getSettings_().endingEnd){case Cp:o=e,a=2*n-t;break;case Ip:o=1,a=n+s[1]-s[0];break;default:o=e-1,a=t}let c=(n-t)*.5,m=this.valueSize;this._weightPrev=c/(t-l),this._weightNext=c/(a-n),this._offsetPrev=r*m,this._offsetNext=o*m}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,a=e*l,c=a-l,m=this._offsetPrev,g=this._offsetNext,h=this._weightPrev,x=this._weightNext,y=(n-t)/(s-t),w=y*y,d=w*y,f=-h*d+2*h*w-h*y,b=(1+h)*d+(-1.5-2*h)*w+(-.5+h)*y+1,S=(-1-x)*d+(1.5+x)*w+.5*y,v=x*d-x*w;for(let A=0;A!==l;++A)r[A]=f*o[m+A]+b*o[c+A]+S*o[a+A]+v*o[g+A];return r}},Vh=class extends Eo{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,a=e*l,c=a-l,m=(n-t)/(s-t),g=1-m;for(let h=0;h!==l;++h)r[h]=o[c+h]*g+o[a+h]*m;return r}},Wh=class extends Eo{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Gh=class extends Eo{interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,a=e*l,c=a-l,m=this.inTangents,g=this.outTangents;if(!m||!g){let y=(n-t)/(s-t),w=1-y;for(let d=0;d!==l;++d)r[d]=o[c+d]*w+o[a+d]*y;return r}let h=l*2,x=e-1;for(let y=0;y!==l;++y){let w=o[c+y],d=o[a+y],f=x*h+y*2,b=g[f],S=g[f+1],v=e*h+y*2,A=m[v],_=m[v+1],u=vv(n,t,b,A,s);r[y]=x1(u,w,S,_,d)}return r}};function x1(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function yv(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function vv(i,e,t,n,s){let r=(i-e)/(s-e);for(let o=0;o<8;o++){let l=x1(r,e,t,n,s)-i;if(Math.abs(l)<1e-10)break;let a=yv(r,e,t,n,s);if(Math.abs(a)<1e-10)break;r=Math.max(0,Math.min(1,r-l/a))}return r}var Ds=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=gl(t,this.TimeBufferType),this.values=gl(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:gl(e.times,Array),values:gl(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),ph(e.settings)&&(n.settings={inTangents:gl(e.settings.inTangents,Array),outTangents:gl(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Wh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Vh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Hh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Gh(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case _c:t=this.InterpolantFactoryMethodDiscrete;break;case Ch:t=this.InterpolantFactoryMethodLinear;break;case yh:t=this.InterpolantFactoryMethodSmooth;break;case Ap:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return gn("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return _c;case this.InterpolantFactoryMethodLinear:return Ch;case this.InterpolantFactoryMethodSmooth:return yh;case this.InterpolantFactoryMethodBezier:return Ap}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;ph(this.settings)&&(Pg(this.settings.inTangents,e),Pg(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;ph(this.settings)&&(Lg(this.settings.inTangents,e),Lg(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let l=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*l,o*l)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(dn("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(dn("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let l=0;l!==r;l++){let a=n[l];if(typeof a=="number"&&isNaN(a)){dn("KeyframeTrack: Time is not a valid number.",this,l,a),e=!1;break}if(o!==null&&o>a){dn("KeyframeTrack: Out of order keys.",this,l,a,o),e=!1;break}o=a}if(s!==void 0&&qy(s))for(let l=0,a=s.length;l!==a;++l){let c=s[l];if(isNaN(c)){dn("KeyframeTrack: Value is not a valid number.",this,l,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===yh,r=e.length-1,o=1;for(let l=1;l<r;++l){let a=!1,c=e[l],m=e[l+1];if(c!==m&&(l!==1||c!==e[0]))if(s)a=!0;else{let g=l*n,h=g-n,x=g+n;for(let y=0;y!==n;++y){let w=t[g+y];if(w!==t[h+y]||w!==t[x+y]){a=!0;break}}}if(a){if(l!==o){e[o]=e[l];let g=l*n,h=o*n;for(let x=0;x!==n;++x)t[h+x]=t[g+x]}++o}}if(r>0){e[o]=e[r];for(let l=r*n,a=o*n,c=0;c!==n;++c)t[a+c]=t[l+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,ph(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Pg(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Lg(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Ds.prototype.ValueTypeName="";Ds.prototype.TimeBufferType=Float32Array;Ds.prototype.ValueBufferType=Float32Array;Ds.prototype.DefaultInterpolation=Ch;var To=class extends Ds{constructor(e,t,n){super(e,t,n)}};To.prototype.ValueTypeName="bool";To.prototype.ValueBufferType=Array;To.prototype.DefaultInterpolation=_c;To.prototype.InterpolantFactoryMethodLinear=void 0;To.prototype.InterpolantFactoryMethodSmooth=void 0;var qh=class extends Ds{constructor(e,t,n,s){super(e,t,n,s)}};qh.prototype.ValueTypeName="color";var Xh=class extends Ds{constructor(e,t,n,s){super(e,t,n,s)}};Xh.prototype.ValueTypeName="number";var Yh=class extends Eo{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,a=(n-t)/(s-t),c=e*l;for(let m=c+l;c!==m;c+=4)ui.slerpFlat(r,0,o,c-l,o,c,a);return r}},Nc=class extends Ds{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Yh(this.times,this.values,this.getValueSize(),e)}};Nc.prototype.ValueTypeName="quaternion";Nc.prototype.InterpolantFactoryMethodSmooth=void 0;var Ao=class extends Ds{constructor(e,t,n){super(e,t,n)}};Ao.prototype.ValueTypeName="string";Ao.prototype.ValueBufferType=Array;Ao.prototype.DefaultInterpolation=_c;Ao.prototype.InterpolantFactoryMethodLinear=void 0;Ao.prototype.InterpolantFactoryMethodSmooth=void 0;var $h=class extends Ds{constructor(e,t,n,s){super(e,t,n,s)}};$h.prototype.ValueTypeName="vector";var _h={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(Dg(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!Dg(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Dg(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Jh=class{constructor(e,t,n){let s=this,r=!1,o=0,l=0,a,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(m){l++,r===!1&&s.onStart!==void 0&&s.onStart(m,o,l),r=!0},this.itemEnd=function(m){o++,s.onProgress!==void 0&&s.onProgress(m,o,l),o===l&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(m){s.onError!==void 0&&s.onError(m)},this.resolveURL=function(m){return m=m.normalize("NFC"),a?a(m):m},this.setURLModifier=function(m){return a=m,this},this.addHandler=function(m,g){return c.push(m,g),this},this.removeHandler=function(m){let g=c.indexOf(m);return g!==-1&&c.splice(g,2),this},this.getHandler=function(m){for(let g=0,h=c.length;g<h;g+=2){let x=c[g],y=c[g+1];if(x.global&&(x.lastIndex=0),x.test(m))return y}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},y1=new Jh,Al=class{constructor(e){this.manager=e!==void 0?e:y1,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Al.DEFAULT_MATERIAL_NAME="__DEFAULT";var xl=new WeakMap,Zh=class extends Al{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=_h.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let g=xl.get(o);g===void 0&&(g=[],xl.set(o,g)),g.push({onLoad:t,onError:s})}return o}let l=Sl("img");function a(){m(),t&&t(this);let g=xl.get(this)||[];for(let h=0;h<g.length;h++){let x=g[h];x.onLoad&&x.onLoad(this)}xl.delete(this),r.manager.itemEnd(e)}function c(g){m(),s&&s(g),_h.remove(`image:${e}`);let h=xl.get(this)||[];for(let x=0;x<h.length;x++){let y=h[x];y.onError&&y.onError(g)}xl.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function m(){l.removeEventListener("load",a,!1),l.removeEventListener("error",c,!1)}return l.addEventListener("load",a,!1),l.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(l.crossOrigin=this.crossOrigin),_h.add(`image:${e}`,l),r.manager.itemStart(e),l.fetchPriority=this.priority,l.src=e,l}};var Uc=class extends Al{constructor(e){super(e)}load(e,t,n,s){let r=new fs,o=new Zh(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(l){r.image=l,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}};var mh=new ye,gh=new ui,yr=new ye,Fc=class extends Mr{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new En,this.projectionMatrix=new En,this.projectionMatrixInverse=new En,this.coordinateSystem=Gs,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(mh,gh,yr),yr.x===1&&yr.y===1&&yr.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(mh,gh,yr.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(mh,gh,yr),yr.x===1&&yr.y===1&&yr.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(mh,gh,yr.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},So=new ye,Ng=new wn,Ug=new wn,Wi=class extends Fc{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ih*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(sp*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ih*2*Math.atan(Math.tan(sp*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){So.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(So.x,So.y).multiplyScalar(-e/So.z),So.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(So.x,So.y).multiplyScalar(-e/So.z)}getViewSize(e,t){return this.getViewBounds(e,Ng,Ug),t.subVectors(Ug,Ng)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(sp*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let a=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/a,t-=o.offsetY*n/c,s*=o.width/a,n*=o.height/c}let l=this.filmOffset;l!==0&&(r+=e*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Kh=class extends Fc{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,l=s+t,a=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,m=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,l-=m*this.view.offsetY,a=l-m*this.view.height}this.projectionMatrix.makeOrthographic(r,o,l,a,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var Oc=class extends vi{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var yl=-90,vl=1,Rl=class extends Mr{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Wi(yl,vl,e,t);s.layers=this.layers,this.add(s);let r=new Wi(yl,vl,e,t);r.layers=this.layers,this.add(r);let o=new Wi(yl,vl,e,t);o.layers=this.layers,this.add(o);let l=new Wi(yl,vl,e,t);l.layers=this.layers,this.add(l);let a=new Wi(yl,vl,e,t);a.layers=this.layers,this.add(a);let c=new Wi(yl,vl,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,l,a]=t;for(let c of t)this.remove(c);if(e===Gs)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),a.up.set(0,1,0),a.lookAt(0,0,-1);else if(e===Sc)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),a.up.set(0,-1,0),a.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,l,a,c,m]=this.children,g=e.getRenderTarget(),h=e.getActiveCubeFace(),x=e.getActiveMipmapLevel(),y=e.xr.enabled;e.xr.enabled=!1;let w=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let d=!1;e.isWebGLRenderer===!0?d=e.state.buffers.depth.getReversed():d=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,3,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,4,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=w,e.setRenderTarget(n,5,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,m),e.setRenderTarget(g,h,x),e.xr.enabled=y,n.texture.needsPMREMUpdate=!0}},jh=class extends Wi{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var c0="\\[\\]\\.:\\/",_v=new RegExp("["+c0+"]","g"),u0="[^"+c0+"]",bv="[^"+c0.replace("\\.","")+"]",Sv=/((?:WC+[\/:])*)/.source.replace("WC",u0),Mv=/(WCOD+)?/.source.replace("WCOD",bv),wv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",u0),Ev=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",u0),Tv=new RegExp("^"+Sv+Mv+wv+Ev+"$"),Av=["material","materials","bones","map"],xh=["__proto__","constructor","prototype"],Pp=class{constructor(e,t,n){let s=n||ci.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},ci=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(_v,"")}static parseTrackName(e){let t=Tv.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Av.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let l=r[o];if(l.name===t||l.uuid===t)return l;let a=n(l.children);if(a)return a}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){gn("PropertyBinding: No target node found for track: "+this.path+".");return}if(xh.includes(n)||xh.includes(t.objectIndex)||xh.includes(s)||xh.includes(r)){dn("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){dn("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){dn("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){dn("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let m=0;m<e.length;m++)if(e[m].name===c){c=m;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){dn("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){dn("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){dn("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){dn("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;dn("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let l=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?l=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let a=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){dn("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){dn("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(o[r]===void 0){dn("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}a=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(a=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(a=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[a],this.setValue=this.SetterByBindingTypeAndVersioning[a][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ci.Composite=Pp;ci.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ci.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ci.prototype.GetterByBindingType=[ci.prototype._getValue_direct,ci.prototype._getValue_array,ci.prototype._getValue_arrayElement,ci.prototype._getValue_toArray];ci.prototype.SetterByBindingTypeAndVersioning=[[ci.prototype._setValue_direct,ci.prototype._setValue_direct_setNeedsUpdate,ci.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ci.prototype._setValue_array,ci.prototype._setValue_array_setNeedsUpdate,ci.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ci.prototype._setValue_arrayElement,ci.prototype._setValue_arrayElement_setNeedsUpdate,ci.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ci.prototype._setValue_fromArray,ci.prototype._setValue_fromArray_setNeedsUpdate,ci.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var N2=new Float32Array(1);var g0=class g0{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};g0.prototype.isMatrix2=!0;var Lp=g0;function h0(i,e,t,n){let s=Rv(n);switch(t){case Qp:return i*e;case lf:return i*e/s.components*s.byteLength;case cf:return i*e/s.components*s.byteLength;case Io:return i*e*2/s.components*s.byteLength;case uf:return i*e*2/s.components*s.byteLength;case e0:return i*e*3/s.components*s.byteLength;case ps:return i*e*4/s.components*s.byteLength;case hf:return i*e*4/s.components*s.byteLength;case Vc:case Wc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Gc:case qc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case df:case mf:return Math.max(i,16)*Math.max(e,8)/4;case ff:case pf:return Math.max(i,8)*Math.max(e,8)/2;case gf:case xf:case vf:case _f:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case yf:case Xc:case bf:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Sf:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Mf:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case wf:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Ef:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Tf:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Af:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Rf:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Cf:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case If:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Pf:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Lf:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Df:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Nf:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Uf:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Ff:case Of:case kf:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Bf:case zf:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Yc:case Hf:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Rv(i){switch(i){case Ns:case Jp:return{byteLength:1,components:1};case Pl:case Zp:case rr:return{byteLength:2,components:1};case of:case af:return{byteLength:2,components:4};case sr:case rf:case Us:return{byteLength:4,components:1};case Kp:case jp:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?gn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function z1(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Iv(i){let e=new WeakMap;function t(a,c){let m=a.array,g=a.usage,h=m.byteLength,x=i.createBuffer();i.bindBuffer(c,x),i.bufferData(c,m,g),a.onUploadCallback();let y;if(m instanceof Float32Array)y=i.FLOAT;else if(typeof Float16Array<"u"&&m instanceof Float16Array)y=i.HALF_FLOAT;else if(m instanceof Uint16Array)y=i.UNSIGNED_SHORT;else if(m instanceof Int16Array)y=i.SHORT;else if(m instanceof Uint32Array)y=i.UNSIGNED_INT;else if(m instanceof Int32Array)y=i.INT;else if(m instanceof Int8Array)y=i.BYTE;else if(m instanceof Uint8Array)y=i.UNSIGNED_BYTE;else if(m instanceof Uint8ClampedArray)y=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+m);return{buffer:x,type:y,bytesPerElement:m.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,c,m){let g=c.array,h=c.updateRanges;if(i.bindBuffer(m,a),h.length===0)i.bufferSubData(m,0,g);else{h.sort(s);let x=0;for(let y=1;y<h.length;y++){let w=h[x],d=h[y];d.start<=w.start+w.count+1?w.count=Math.max(w.count,d.start+d.count-w.start):(++x,h[x]=d)}h.length=x+1;for(let y=0,w=h.length;y<w;y++){let d=h[y];i.bufferSubData(m,d.start*g.BYTES_PER_ELEMENT,g,d.start,d.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a,c){return a.start-c.start}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function o(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(i.deleteBuffer(c.buffer),e.delete(a))}function l(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let g=e.get(a);(!g||g.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let m=e.get(a);if(m===void 0)e.set(a,t(a,c));else if(m.version<a.version){if(m.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(m.buffer,a,c),m.version=a.version}}return{get:r,remove:o,update:l}}var Pv=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Lv=`#ifdef USE_ALPHAHASH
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
#endif`,Dv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Nv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Uv=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Fv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ov=`#ifdef USE_AOMAP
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
#endif`,kv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Bv=`#ifdef USE_BATCHING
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
#endif`,zv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Hv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Vv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Wv=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Gv=`#ifdef USE_IRIDESCENCE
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
#endif`,qv=`#ifdef USE_BUMPMAP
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
#endif`,Xv=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Yv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,$v=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Jv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Zv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Kv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,jv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Qv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,e_=`#define PI 3.141592653589793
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
} // validated`,t_=`vec3 transformedNormal = objectNormal;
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
#endif`,n_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,i_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,s_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,r_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,o_="gl_FragColor = linearToOutputTexel( gl_FragColor );",a_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,l_=`#ifdef USE_ENVMAP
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
#endif`,c_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,u_=`#ifdef USE_ENVMAP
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
#endif`,h_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,f_=`#ifdef USE_ENVMAP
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
#endif`,d_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,p_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,m_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,g_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,x_=`#ifdef USE_GRADIENTMAP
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
}`,y_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,v_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,__=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,b_=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,S_=`#ifdef USE_ANISOTROPY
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
#endif`,M_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,w_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,E_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,T_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,A_=`PhysicalMaterial material;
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
#endif`,R_=`uniform sampler2D dfgLUT;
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
}`,C_=`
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
#endif`,I_=`#if defined( RE_IndirectDiffuse )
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
#endif`,P_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,L_=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,D_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,N_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,U_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,F_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,O_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,k_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,B_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,z_=`#if defined( USE_POINTS_UV )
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
#endif`,H_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,V_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,W_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,G_=`#if defined( USE_MORPHCOLORS )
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
#endif`,q_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,X_=`#ifdef USE_MORPHTARGETS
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
#endif`,Y_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,J_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Z_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,K_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,j_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Q_=`#ifdef USE_NORMALMAP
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
#endif`,eb=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,tb=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,nb=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ib=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,sb=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,rb=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,ob=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ab=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,lb=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,cb=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ub=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,hb=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,fb=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,db=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,pb=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,mb=`float getShadowMask() {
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
}`,gb=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,xb=`#ifdef USE_SKINNING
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
#endif`,yb=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,vb=`#ifdef USE_SKINNING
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
#endif`,_b=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,bb=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Sb=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Mb=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,wb=`#ifdef USE_TRANSMISSION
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
#endif`,Eb=`#ifdef USE_TRANSMISSION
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
#endif`,Tb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ab=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Rb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Cb=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Ib=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Pb=`uniform sampler2D t2D;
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
}`,Lb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Db=`uniform float backgroundBlurriness;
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
}`,Nb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ub=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Fb=`#include <common>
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
}`,Ob=`#if DEPTH_PACKING == 3200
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
}`,kb=`#define DISTANCE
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
}`,Bb=`#define DISTANCE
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
}`,zb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Hb=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Vb=`uniform float scale;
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
}`,Wb=`uniform vec3 diffuse;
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
}`,Gb=`#include <common>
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
}`,qb=`uniform vec3 diffuse;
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
}`,Xb=`#define LAMBERT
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
}`,Yb=`#define LAMBERT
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
}`,$b=`#define MATCAP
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
}`,Jb=`#define MATCAP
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
}`,Zb=`#define NORMAL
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
}`,Kb=`#define NORMAL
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
}`,jb=`#define PHONG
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
}`,Qb=`#define PHONG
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
}`,eS=`#define STANDARD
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
}`,tS=`#define STANDARD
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
}`,nS=`#define TOON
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
}`,iS=`#define TOON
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
}`,sS=`uniform float size;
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
}`,rS=`uniform vec3 diffuse;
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
}`,oS=`#include <common>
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
}`,aS=`uniform vec3 color;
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
}`,lS=`uniform float rotation;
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
}`,cS=`uniform vec3 diffuse;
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
}`,An={alphahash_fragment:Pv,alphahash_pars_fragment:Lv,alphamap_fragment:Dv,alphamap_pars_fragment:Nv,alphatest_fragment:Uv,alphatest_pars_fragment:Fv,aomap_fragment:Ov,aomap_pars_fragment:kv,batching_pars_vertex:Bv,batching_vertex:zv,begin_vertex:Hv,beginnormal_vertex:Vv,bsdfs:Wv,iridescence_fragment:Gv,bumpmap_pars_fragment:qv,clipping_planes_fragment:Xv,clipping_planes_pars_fragment:Yv,clipping_planes_pars_vertex:$v,clipping_planes_vertex:Jv,color_fragment:Zv,color_pars_fragment:Kv,color_pars_vertex:jv,color_vertex:Qv,common:e_,defaultnormal_vertex:t_,displacementmap_pars_vertex:n_,displacementmap_vertex:i_,emissivemap_fragment:s_,emissivemap_pars_fragment:r_,colorspace_fragment:o_,colorspace_pars_fragment:a_,envmap_fragment:l_,envmap_common_pars_fragment:c_,envmap_pars_fragment:u_,envmap_pars_vertex:h_,envmap_physical_pars_fragment:S_,envmap_vertex:f_,fog_vertex:d_,fog_pars_vertex:p_,fog_fragment:m_,fog_pars_fragment:g_,gradientmap_pars_fragment:x_,lightmap_pars_fragment:y_,lights_lambert_fragment:v_,lights_lambert_pars_fragment:__,lights_pars_begin:b_,lights_toon_fragment:M_,lights_toon_pars_fragment:w_,lights_phong_fragment:E_,lights_phong_pars_fragment:T_,lights_physical_fragment:A_,lights_physical_pars_fragment:R_,lights_fragment_begin:C_,lights_fragment_maps:I_,lights_fragment_end:P_,lightprobes_pars_fragment:L_,logdepthbuf_fragment:D_,logdepthbuf_pars_fragment:N_,logdepthbuf_pars_vertex:U_,logdepthbuf_vertex:F_,map_fragment:O_,map_pars_fragment:k_,map_particle_fragment:B_,map_particle_pars_fragment:z_,metalnessmap_fragment:H_,metalnessmap_pars_fragment:V_,morphinstance_vertex:W_,morphcolor_vertex:G_,morphnormal_vertex:q_,morphtarget_pars_vertex:X_,morphtarget_vertex:Y_,normal_fragment_begin:$_,normal_fragment_maps:J_,normal_pars_fragment:Z_,normal_pars_vertex:K_,normal_vertex:j_,normalmap_pars_fragment:Q_,clearcoat_normal_fragment_begin:eb,clearcoat_normal_fragment_maps:tb,clearcoat_pars_fragment:nb,iridescence_pars_fragment:ib,opaque_fragment:sb,packing:rb,premultiplied_alpha_fragment:ob,project_vertex:ab,dithering_fragment:lb,dithering_pars_fragment:cb,roughnessmap_fragment:ub,roughnessmap_pars_fragment:hb,shadowmap_pars_fragment:fb,shadowmap_pars_vertex:db,shadowmap_vertex:pb,shadowmask_pars_fragment:mb,skinbase_vertex:gb,skinning_pars_vertex:xb,skinning_vertex:yb,skinnormal_vertex:vb,specularmap_fragment:_b,specularmap_pars_fragment:bb,tonemapping_fragment:Sb,tonemapping_pars_fragment:Mb,transmission_fragment:wb,transmission_pars_fragment:Eb,uv_pars_fragment:Tb,uv_pars_vertex:Ab,uv_vertex:Rb,worldpos_vertex:Cb,background_vert:Ib,background_frag:Pb,backgroundCube_vert:Lb,backgroundCube_frag:Db,cube_vert:Nb,cube_frag:Ub,depth_vert:Fb,depth_frag:Ob,distance_vert:kb,distance_frag:Bb,equirect_vert:zb,equirect_frag:Hb,linedashed_vert:Vb,linedashed_frag:Wb,meshbasic_vert:Gb,meshbasic_frag:qb,meshlambert_vert:Xb,meshlambert_frag:Yb,meshmatcap_vert:$b,meshmatcap_frag:Jb,meshnormal_vert:Zb,meshnormal_frag:Kb,meshphong_vert:jb,meshphong_frag:Qb,meshphysical_vert:eS,meshphysical_frag:tS,meshtoon_vert:nS,meshtoon_frag:iS,points_vert:sS,points_frag:rS,shadow_vert:oS,shadow_frag:aS,sprite_vert:lS,sprite_frag:cS},jc=class extends ds{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Rc(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Tl(5,5,5),r=new Ei({name:"CubemapFromEquirect",uniforms:ya(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:qi,blending:ma});r.uniforms.tEquirect.value=t;let o=new dt(s,r),l=t.minFilter;return t.minFilter===Ar&&(t.minFilter=wi),new Rl(1,10,this).update(e,o),t.minFilter=l,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},qf=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Rl(1,10,null),this._boxMesh=new dt(new Tl(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===io||e.mapping===Co?(this._cubemapMaterial===null&&(this._cubemapMaterial=_1(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=v1(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=_1(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=v1(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Xf(i,e,t){return new jc(i,{minFilter:Ar,generateMipmaps:e,type:rr,colorSpace:ua,depthBuffer:t})}function Dl(i,e,t){return new Ei({name:i,uniforms:e,vertexShader:An.cube_vert,fragmentShader:t,side:qi,blending:ma,depthTest:!1,depthWrite:!1})}function v1(i){return Dl(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function _1(i){return Dl(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var uS=256,b1=256,hS=512,v0=class{constructor(e){this._cubeMapGenerator=new qf(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(Vf(6/r),16),uS),l=Math.min(2*o,b1),a=2/l,c=2/o,m=Math.max(Math.sqrt(Math.max(r*r-c*c/3-a*a/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=Xf(o,!1,!1),n.texture.minFilter=wi);let g=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=fS());let h=this._blurMaterial.uniforms;return h.envMap.value=g.texture,h.falloff.value=-.5/(m*m),h.level.value=Math.log2(g.width/l),h.sourceSize.value=l,h.radius.value=o>16?Math.ceil(4*m/a):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===io||e.mapping===Co?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Vf(s),b1),hS);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Xf(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function fS(){return Dl("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Dt={common:{diffuse:{value:new Vn(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new _n},alphaMap:{value:null},alphaMapTransform:{value:new _n},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new _n}},envmap:{envMap:{value:null},envMapRotation:{value:new _n},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new _n}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new _n}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new _n},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new _n},normalScale:{value:new wn(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new _n},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new _n}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new _n}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new _n}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Vn(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Vn(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new _n},alphaTest:{value:0},uvTransform:{value:new _n}},sprite:{diffuse:{value:new Vn(16777215)},opacity:{value:1},center:{value:new wn(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new _n},alphaMap:{value:null},alphaMapTransform:{value:new _n},alphaTest:{value:0}}},Ir={basic:{uniforms:ns([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.fog]),vertexShader:An.meshbasic_vert,fragmentShader:An.meshbasic_frag},lambert:{uniforms:ns([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,Dt.lights,{emissive:{value:new Vn(0)},envMapIntensity:{value:1}}]),vertexShader:An.meshlambert_vert,fragmentShader:An.meshlambert_frag},phong:{uniforms:ns([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,Dt.lights,{emissive:{value:new Vn(0)},specular:{value:new Vn(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:An.meshphong_vert,fragmentShader:An.meshphong_frag},standard:{uniforms:ns([Dt.common,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.roughnessmap,Dt.metalnessmap,Dt.fog,Dt.lights,{emissive:{value:new Vn(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:An.meshphysical_vert,fragmentShader:An.meshphysical_frag},toon:{uniforms:ns([Dt.common,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.gradientmap,Dt.fog,Dt.lights,{emissive:{value:new Vn(0)}}]),vertexShader:An.meshtoon_vert,fragmentShader:An.meshtoon_frag},matcap:{uniforms:ns([Dt.common,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,{matcap:{value:null}}]),vertexShader:An.meshmatcap_vert,fragmentShader:An.meshmatcap_frag},points:{uniforms:ns([Dt.points,Dt.fog]),vertexShader:An.points_vert,fragmentShader:An.points_frag},dashed:{uniforms:ns([Dt.common,Dt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:An.linedashed_vert,fragmentShader:An.linedashed_frag},depth:{uniforms:ns([Dt.common,Dt.displacementmap]),vertexShader:An.depth_vert,fragmentShader:An.depth_frag},normal:{uniforms:ns([Dt.common,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,{opacity:{value:1}}]),vertexShader:An.meshnormal_vert,fragmentShader:An.meshnormal_frag},sprite:{uniforms:ns([Dt.sprite,Dt.fog]),vertexShader:An.sprite_vert,fragmentShader:An.sprite_frag},background:{uniforms:{uvTransform:{value:new _n},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:An.background_vert,fragmentShader:An.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new _n}},vertexShader:An.backgroundCube_vert,fragmentShader:An.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:An.cube_vert,fragmentShader:An.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:An.equirect_vert,fragmentShader:An.equirect_frag},distance:{uniforms:ns([Dt.common,Dt.displacementmap,{referencePosition:{value:new ye},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:An.distance_vert,fragmentShader:An.distance_frag},shadow:{uniforms:ns([Dt.lights,Dt.fog,{color:{value:new Vn(0)},opacity:{value:1}}]),vertexShader:An.shadow_vert,fragmentShader:An.shadow_frag}};Ir.physical={uniforms:ns([Ir.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new _n},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new _n},clearcoatNormalScale:{value:new wn(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new _n},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new _n},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new _n},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new _n},sheen:{value:0},sheenColor:{value:new Vn(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new _n},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new _n},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new _n},transmissionSamplerSize:{value:new wn},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new _n},attenuationDistance:{value:0},attenuationColor:{value:new Vn(0)},specularColor:{value:new Vn(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new _n},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new _n},anisotropyVector:{value:new wn},anisotropyMap:{value:null},anisotropyMapTransform:{value:new _n}}]),vertexShader:An.meshphysical_vert,fragmentShader:An.meshphysical_frag};var Wf={r:0,b:0,g:0},dS=new En,H1=new _n;H1.set(-1,0,0,0,1,0,0,0,1);function pS(i,e,t,n,s,r){let o=new Vn(0),l=s===!0?0:1,a,c,m=null,g=0,h=null,x=new WeakMap,y=null;function w(A){let _=A.isScene===!0?A.background:null;if(_&&_.isTexture){let u=_.mapping;(u===io||u===Co||u===zc||u===Hc)&&A.backgroundBlurriness>0&&_.isPMREMTexture===!1?_=d(A):_=e.get(_)}return _}function d(A){let _=A.background,u=x.get(A);u===void 0&&(u={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){u.texture.removeEventListener("dispose",u.onTextureDispose),u.texture=null,u.renderTarget.dispose(),u.renderTarget=null}},x.set(A,u));let M=A.backgroundBlurriness;if(u.texture!==_||u.version!==_.pmremVersion||u.blurriness!==M){let R=_.image;if(!(R&&(_.isCubeTexture===!0?R.length===6&&R.includes(void 0)===!1:R.height>0)))return null;y===null&&(y=new v0(i)),u.renderTarget=y.fromTexture(_,M,u.renderTarget),u.texture!==_&&(u.texture!==null&&u.texture.removeEventListener("dispose",u.onTextureDispose),_.addEventListener("dispose",u.onTextureDispose),u.texture=_),u.version=_.pmremVersion,u.blurriness=M}return u.renderTarget.texture}function f(A){let _=!1,u=w(A);u===null?S(o,l):u&&u.isColor&&(S(u,1),_=!0);let M=i.xr.getEnvironmentBlendMode();M==="additive"?t.buffers.color.setClear(0,0,0,1,r):M==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||_)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function b(A,_){let u=w(_);u&&u.isCubeTexture?(c===void 0&&(c=new dt(new Tl(1,1,1),new Ei({name:"BackgroundCubeMaterial",uniforms:ya(Ir.backgroundCube.uniforms),vertexShader:Ir.backgroundCube.vertexShader,fragmentShader:Ir.backgroundCube.fragmentShader,side:qi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(M,R,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=u,c.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(dS.makeRotationFromEuler(_.backgroundRotation)).transpose(),u.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(H1),c.material.toneMapped=Nn.getTransfer(u.colorSpace)!==ei,(m!==u||g!==u.version||h!==i.toneMapping)&&(c.material.needsUpdate=!0,m=u,g=u.version,h=i.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null)):u&&u.isTexture&&(a===void 0&&(a=new dt(new di(2,2),new Ei({name:"BackgroundMaterial",uniforms:ya(Ir.background.uniforms),vertexShader:Ir.background.vertexShader,fragmentShader:Ir.background.fragmentShader,side:Ro,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),a.geometry.deleteAttribute("normal"),Object.defineProperty(a.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(a)),a.material.uniforms.t2D.value=u,a.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,a.material.toneMapped=Nn.getTransfer(u.colorSpace)!==ei,u.matrixAutoUpdate===!0&&u.updateMatrix(),a.material.uniforms.uvTransform.value.copy(u.matrix),(m!==u||g!==u.version||h!==i.toneMapping)&&(a.material.needsUpdate=!0,m=u,g=u.version,h=i.toneMapping),a.layers.enableAll(),A.unshift(a,a.geometry,a.material,0,0,null))}function S(A,_){A.getRGB(Wf,l0(i)),t.buffers.color.setClear(Wf.r,Wf.g,Wf.b,_,r)}function v(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),a!==void 0&&(a.geometry.dispose(),a.material.dispose(),a=void 0),x=new WeakMap,y!==null&&(y.dispose(),y=null)}return{getClearColor:function(){return o},setClearColor:function(A,_=1){o.set(A),l=_,S(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(A){l=A,S(o,l)},render:f,addToRenderList:b,dispose:v}}function mS(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null),r=s,o=!1;function l(B,X,N,G,F){let k=!1,T=g(B,G,N,X);r!==T&&(r=T,c(r.object)),k=x(B,G,N,F),k&&y(B,G,N,F),F!==null&&e.update(F,i.ELEMENT_ARRAY_BUFFER),(k||o)&&(o=!1,v(B,X,N,G),F!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(F).buffer))}function a(){return i.createVertexArray()}function c(B){return i.bindVertexArray(B)}function m(B){return i.deleteVertexArray(B)}function g(B,X,N,G){let F=G.wireframe===!0,k=n[X.id];k===void 0&&(k={},n[X.id]=k);let T=B.isInstancedMesh===!0?B.id:0,V=k[T];V===void 0&&(V={},k[T]=V);let O=V[N.id];O===void 0&&(O={},V[N.id]=O);let D=O[F];return D===void 0&&(D=h(a()),O[F]=D),D}function h(B){let X=[],N=[],G=[];for(let F=0;F<t;F++)X[F]=0,N[F]=0,G[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:X,enabledAttributes:N,attributeDivisors:G,object:B,attributes:{},index:null}}function x(B,X,N,G){let F=r.attributes,k=X.attributes,T=0,V=N.getAttributes();for(let O in V)if(V[O].location>=0){let $=F[O],ge=k[O];if(ge===void 0&&(O==="instanceMatrix"&&B.instanceMatrix&&(ge=B.instanceMatrix),O==="instanceColor"&&B.instanceColor&&(ge=B.instanceColor)),$===void 0||$.attribute!==ge||ge&&$.data!==ge.data)return!0;T++}return r.attributesNum!==T||r.index!==G}function y(B,X,N,G){let F={},k=X.attributes,T=0,V=N.getAttributes();for(let O in V)if(V[O].location>=0){let $=k[O];$===void 0&&(O==="instanceMatrix"&&B.instanceMatrix&&($=B.instanceMatrix),O==="instanceColor"&&B.instanceColor&&($=B.instanceColor));let ge={};ge.attribute=$,$&&$.data&&(ge.data=$.data),F[O]=ge,T++}r.attributes=F,r.attributesNum=T,r.index=G}function w(){let B=r.newAttributes;for(let X=0,N=B.length;X<N;X++)B[X]=0}function d(B){f(B,0)}function f(B,X){let N=r.newAttributes,G=r.enabledAttributes,F=r.attributeDivisors;N[B]=1,G[B]===0&&(i.enableVertexAttribArray(B),G[B]=1),F[B]!==X&&(i.vertexAttribDivisor(B,X),F[B]=X)}function b(){let B=r.newAttributes,X=r.enabledAttributes;for(let N=0,G=X.length;N<G;N++)X[N]!==B[N]&&(i.disableVertexAttribArray(N),X[N]=0)}function S(B,X,N,G,F,k,T){T===!0?i.vertexAttribIPointer(B,X,N,F,k):i.vertexAttribPointer(B,X,N,G,F,k)}function v(B,X,N,G){w();let F=G.attributes,k=N.getAttributes(),T=X.defaultAttributeValues;for(let V in k){let O=k[V];if(O.location>=0){let D=F[V];if(D===void 0&&(V==="instanceMatrix"&&B.instanceMatrix&&(D=B.instanceMatrix),V==="instanceColor"&&B.instanceColor&&(D=B.instanceColor)),D!==void 0){let $=D.normalized,ge=D.itemSize,j=e.get(D);if(j===void 0)continue;let W=j.buffer,fe=j.type,me=j.bytesPerElement,Re=fe===i.INT||fe===i.UNSIGNED_INT||D.gpuType===rf;if(D.isInterleavedBufferAttribute){let U=D.data,re=U.isInterleavedBuffer===!0?U.stride:U.itemSize,le=D.offset;if(U.isInstancedInterleavedBuffer||U.isInstancedBufferAttribute){for(let se=0;se<O.locationSize;se++)f(O.location+se,U.meshPerAttribute);B.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=U.meshPerAttribute*U.count)}else for(let se=0;se<O.locationSize;se++)d(O.location+se);i.bindBuffer(i.ARRAY_BUFFER,W);for(let se=0;se<O.locationSize;se++)S(O.location+se,ge/O.locationSize,fe,$,re*me,(le+ge/O.locationSize*se)*me,Re)}else{if(D.isInstancedBufferAttribute){for(let U=0;U<O.locationSize;U++)f(O.location+U,D.meshPerAttribute);B.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=D.meshPerAttribute*D.count)}else for(let U=0;U<O.locationSize;U++)d(O.location+U);i.bindBuffer(i.ARRAY_BUFFER,W);for(let U=0;U<O.locationSize;U++)S(O.location+U,ge/O.locationSize,fe,$,ge*me,ge/O.locationSize*U*me,Re)}}else if(T!==void 0){let $=T[V];if($!==void 0)switch($.length){case 2:i.vertexAttrib2fv(O.location,$);break;case 3:i.vertexAttrib3fv(O.location,$);break;case 4:i.vertexAttrib4fv(O.location,$);break;default:i.vertexAttrib1fv(O.location,$)}}}}b()}function A(){R();for(let B in n){let X=n[B];for(let N in X){let G=X[N];for(let F in G){let k=G[F];for(let T in k)m(k[T].object),delete k[T];delete G[F]}}delete n[B]}}function _(B){if(n[B.id]===void 0)return;let X=n[B.id];for(let N in X){let G=X[N];for(let F in G){let k=G[F];for(let T in k)m(k[T].object),delete k[T];delete G[F]}}delete n[B.id]}function u(B){for(let X in n){let N=n[X];for(let G in N){let F=N[G];if(F[B.id]===void 0)continue;let k=F[B.id];for(let T in k)m(k[T].object),delete k[T];delete F[B.id]}}}function M(B){for(let X in n){let N=n[X],G=B.isInstancedMesh===!0?B.id:0,F=N[G];if(F!==void 0){for(let k in F){let T=F[k];for(let V in T)m(T[V].object),delete T[V];delete F[k]}delete N[G],Object.keys(N).length===0&&delete n[X]}}}function R(){P(),o=!0,r!==s&&(r=s,c(r.object))}function P(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:l,reset:R,resetDefaultState:P,dispose:A,releaseStatesOfGeometry:_,releaseStatesOfObject:M,releaseStatesOfProgram:u,initAttributes:w,enableAttribute:d,disableUnusedAttributes:b}}function gS(i,e,t){let n;function s(a){n=a}function r(a,c){i.drawArrays(n,a,c),t.update(c,n,1)}function o(a,c,m){m!==0&&(i.drawArraysInstanced(n,a,c,m),t.update(c,n,m))}function l(a,c,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,a,0,c,0,m);let h=0;for(let x=0;x<m;x++)h+=c[x];t.update(h,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=l}function xS(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let u=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(u.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(u){return!(u!==ps&&n.convert(u)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(u){let M=u===rr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(u!==Ns&&u!==Us&&!M&&n.convert(u)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function a(u){if(u==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";u="mediump"}return u==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",m=a(c);m!==c&&(gn("WebGLRenderer:",c,"not supported, using",m,"instead."),c=m);let g=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&g===!1;t.reversedDepthBuffer===!0&&g===!1&&gn("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&g===!0&&gn("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let x=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),w=i.getParameter(i.MAX_TEXTURE_SIZE),d=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=i.getParameter(i.MAX_SAMPLES),_=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:a,textureFormatReadable:o,textureTypeReadable:l,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:g,maxTextures:x,maxVertexTextures:y,maxTextureSize:w,maxCubemapSize:d,maxAttributes:f,maxVertexUniforms:b,maxVaryings:S,maxFragmentUniforms:v,maxSamples:A,samples:_}}function yS(i){let e=this,t=null,n=0,s=!1,r=!1,o=new nr,l=new _n,a={value:null,needsUpdate:!1};this.uniform=a,this.numPlanes=0,this.numIntersection=0,this.init=function(g,h){let x=g.length!==0||h||n!==0||s;return s=h,n=g.length,x},this.beginShadows=function(){r=!0,m(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(g,h){t=m(g,h,0)},this.setState=function(g,h,x){let y=g.clippingPlanes,w=g.clipIntersection,d=g.clipShadows,f=i.get(g);if(!s||y===null||y.length===0||r&&!d)r?m(null):c();else{let b=r?0:n,S=b*4,v=f.clippingState||null;a.value=v,v=m(y,h,S,x);for(let A=0;A!==S;++A)v[A]=t[A];f.clippingState=v,this.numIntersection=w?this.numPlanes:0,this.numPlanes+=b}};function c(){a.value!==t&&(a.value=t,a.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function m(g,h,x,y){let w=g!==null?g.length:0,d=null;if(w!==0){if(d=a.value,y!==!0||d===null){let f=x+w*4,b=h.matrixWorldInverse;l.getNormalMatrix(b),(d===null||d.length<f)&&(d=new Float32Array(f));for(let S=0,v=x;S!==w;++S,v+=4)o.copy(g[S]).applyMatrix4(b,l),o.normal.toArray(d,v),d[v+3]=o.constant}a.value=d,a.needsUpdate=!0}return e.numPlanes=w,e.numIntersection=0,d}}var S1=256,vS=3,_S=20,V1=256,W1=16,bS=3,SS=new ye,MS=new Vn,Yf=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new qf(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:l=SS}=r,a=this._renderer;this._setSize(o);let c=this._allocateTarget(),m=this._getSourceTarget(!0);t>0&&(m.texture.mipmapsAutoUpdate=!1);let g=a.autoClear,h=a.autoClearColor,x=a.autoClearDepth,y=a.autoClearStencil,w=e.background;a.autoClear=!0,a.autoClearColor=!0,a.autoClearDepth=!0,a.autoClearStencil=!0,w===null&&(e.background=a.getClearColor(MS));let d=new Rl(n,s,m);return d.position.copy(l),d.update(a,e),a.autoClear=g,a.autoClearColor=h,a.autoClearDepth=x,a.autoClearStencil=y,e.background=w,t>0&&(m.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(S1,Vf(e))}_fromTexture(e,t){e.mapping===io||e.mapping===Co?this._setSize(e.image.length===0?S1:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Xf(e,!1,!1),n=Math.log2(e)-vS;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Xf(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=wS(),this._integrationMaterial=ES());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/W1);for(let o=0;o<=n;o++){let l=i.lodToRoughness(o,n);if(o>n-bS)r.roughness.value=l,this._cubeMapGenerator.render(e,o,this._integrationMaterial);else{let a=l>0?Math.log2(t)+.5*Math.log2(6/(V1*Math.pow(l,4)))+.5:0;s.roughness.value=l,s.lodBias.value=a,this._cubeMapGenerator.render(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=TS());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function wS(){return Dl("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${V1}u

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
	`)}function ES(){return Dl("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:W1}},`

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
	`)}function TS(){return Dl("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${_S}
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
	`)}function AS(i){let e=new WeakMap,t=new WeakMap,n=null;function s(h,x=!1){return h==null?null:x?o(h):r(h)}function r(h){if(h&&h.isTexture){let x=h.mapping;if(x===zc||x===Hc)if(e.has(h)){let y=e.get(h).texture;return l(y,h.mapping)}else{let y=h.image;if(y&&y.height>0){let w=new jc(y.height);return w.fromEquirectangularTexture(i,h),e.set(h,w),h.addEventListener("dispose",c),l(w.texture,h.mapping)}else return null}}return h}function o(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let x=h.mapping,y=x===zc||x===Hc,w=x===io||x===Co;if(y||w){let d=t.get(h),f=d!==void 0?d.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==f)return n===null&&(n=new Yf(i)),d=y?n.fromEquirectangular(h,d):n.fromCubemap(h,d),d.texture.pmremVersion=h.pmremVersion,t.set(h,d),d.texture;if(d!==void 0)return d.texture;{let b=h.image;return y&&b&&b.height>0||w&&b&&a(b)?(n===null&&(n=new Yf(i)),d=y?n.fromEquirectangular(h):n.fromCubemap(h),d.texture.pmremVersion=h.pmremVersion,t.set(h,d),h.addEventListener("dispose",m),d.texture):null}}}return h}function l(h,x){return x===zc?h.mapping=io:x===Hc&&(h.mapping=Co),h}function a(h){let x=0,y=6;for(let w=0;w<y;w++)h[w]!==void 0&&x++;return x===y}function c(h){let x=h.target;x.removeEventListener("dispose",c);let y=e.get(x);y!==void 0&&(e.delete(x),y.dispose())}function m(h){let x=h.target;x.removeEventListener("dispose",m);let y=t.get(x);y!==void 0&&(t.delete(x),y.dispose())}function g(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:g}}function RS(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&_r("WebGLRenderer: "+n+" extension not supported."),s}}}function CS(i,e,t,n){let s={},r=new WeakMap,o=new FinalizationRegistry(y=>delete s[y]);function l(y){a(y.target)}function a(y){y.index!==null&&e.remove(y.index);for(let d in y.attributes)e.remove(y.attributes[d]);y.removeEventListener("dispose",l),delete s[y.id],o.unregister(y);let w=r.get(y);w&&(e.remove(w),r.delete(y)),n.releaseStatesOfGeometry(y),y.isInstancedBufferGeometry===!0&&delete y._maxInstanceCount,t.memory.geometries--}function c(y,w){return s[w.id]!==void 0||(w.addEventListener("dispose",l),s[w.id]=new WeakRef(w),o.register(w,w.id,w),t.memory.geometries++),w}function m(y){let w=y.attributes;for(let d in w)e.update(w[d],i.ARRAY_BUFFER)}function g(y){let w=y.index,d=y.attributes.position,f=0;if(d===void 0)return;let b=w!==null?w.count:d.count-1,S=d.count>=65535?Ac:Tc,v=new S(Math.ceil(b/3)*6,1),A=v.array;if(w!==null){let u=w.array;f=w.version;for(let M=0,R=0;M<b;M+=3){let P=u[M+0],B=u[M+1],X=u[M+2];A[R++]=P,A[R++]=B,A[R++]=B,A[R++]=X,A[R++]=X,A[R++]=P}}else{f=d.version;for(let u=0,M=0;u<b;u+=3){let R=u+0,P=u+1,B=u+2;A[M++]=R,A[M++]=P,A[M++]=P,A[M++]=B,A[M++]=B,A[M++]=R}}v.version=f;let _=r.get(y);_&&e.remove(_),r.set(y,v)}function h(y){let w=r.get(y);if(w){let d=y.index;d!==null&&w.version<d.version&&g(y)}else g(y);return r.get(y)}function x(){for(let y in s){let w=s[y].deref();w!==void 0&&a(w)}}return{get:c,update:m,getWireframeAttribute:h,dispose:x}}function IS(i,e,t){let n;function s(g){n=g}let r,o;function l(g){r=g.type,o=g.bytesPerElement}function a(g,h){i.drawElements(n,h,r,g*o),t.update(h,n,1)}function c(g,h,x){x!==0&&(i.drawElementsInstanced(n,h,r,g*o,x),t.update(h,n,x))}function m(g,h,x){if(x===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,g,0,x);let w=0;for(let d=0;d<x;d++)w+=h[d];t.update(w,n,1)}this.setMode=s,this.setIndex=l,this.render=a,this.renderInstances=c,this.renderMultiDraw=m}function PS(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,l){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=l*(r/3);break;case i.LINES:t.lines+=l*(r/2);break;case i.LINE_STRIP:t.lines+=l*(r-1);break;case i.LINE_LOOP:t.lines+=l*r;break;case i.POINTS:t.points+=l*r;break;default:dn("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function LS(i,e,t){let n=new WeakMap,s=new ni;function r(o,l,a){let c=o.morphTargetInfluences,m=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,g=m!==void 0?m.length:0,h=n.get(l);if(h===void 0||h.count!==g){let R=function(){u.dispose(),n.delete(l),l.removeEventListener("dispose",R)};h!==void 0&&h.texture.dispose();let x=l.morphAttributes.position!==void 0,y=l.morphAttributes.normal!==void 0,w=l.morphAttributes.color!==void 0,d=l.morphAttributes.position||[],f=l.morphAttributes.normal||[],b=l.morphAttributes.color||[],S=0;x===!0&&(S=1),y===!0&&(S=2),w===!0&&(S=3);let v=l.attributes.position.count*S,A=1;v>e.maxTextureSize&&(A=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let _=new Float32Array(v*A*4*g),u=new Mc(_,v,A,g);u.type=Us,u.needsUpdate=!0;let M=S*4;for(let P=0;P<g;P++){let B=d[P],X=f[P],N=b[P],G=v*A*4*P;for(let F=0;F<B.count;F++){let k=F*M;x===!0&&(s.fromBufferAttribute(B,F),_[G+k+0]=s.x,_[G+k+1]=s.y,_[G+k+2]=s.z,_[G+k+3]=0),y===!0&&(s.fromBufferAttribute(X,F),_[G+k+4]=s.x,_[G+k+5]=s.y,_[G+k+6]=s.z,_[G+k+7]=0),w===!0&&(s.fromBufferAttribute(N,F),_[G+k+8]=s.x,_[G+k+9]=s.y,_[G+k+10]=s.z,_[G+k+11]=N.itemSize===4?s.w:1)}}h={count:g,texture:u,size:new wn(v,A)},n.set(l,h),l.addEventListener("dispose",R)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)a.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let x=0;for(let w=0;w<c.length;w++)x+=c[w];let y=l.morphTargetsRelative?1:1-x;a.getUniforms().setValue(i,"morphTargetBaseInfluence",y),a.getUniforms().setValue(i,"morphTargetInfluences",c)}a.getUniforms().setValue(i,"morphTargetsTexture",h.texture,t),a.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function DS(i,e,t,n,s){let r=new WeakMap;function o(c){let m=s.render.frame,g=c.geometry,h=e.get(c,g);if(r.get(h)!==m&&(e.update(h),r.set(h,m)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),r.get(c)!==m&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,m))),c.isSkinnedMesh){let x=c.skeleton;r.get(x)!==m&&(x.update(),r.set(x,m))}return h}function l(){r=new WeakMap}function a(c){let m=c.target;m.removeEventListener("dispose",a),n.releaseStatesOfObject(m),t.remove(m.instanceMatrix),m.instanceColor!==null&&t.remove(m.instanceColor)}return{update:o,dispose:l}}var NS={[zp]:"LINEAR_TONE_MAPPING",[Hp]:"REINHARD_TONE_MAPPING",[Vp]:"CINEON_TONE_MAPPING",[Wp]:"ACES_FILMIC_TONE_MAPPING",[qp]:"AGX_TONE_MAPPING",[Xp]:"NEUTRAL_TONE_MAPPING",[Gp]:"CUSTOM_TONE_MAPPING"};function US(i,e,t,n,s,r){let o=new ds(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,a=null,c=null,m=new vi;m.setAttribute("position",new Mi([-1,3,0,-1,-1,0,3,-1,0],3)),m.setAttribute("uv",new Mi([0,2,0,0,2,0],2));let g=new kh({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new dt(m,g),x=new Kh(-1,1,1,-1,0,1),y=null,w=null,d=!1,f,b=null,S=[],v=!1,A=performance.now();this.setSize=function(_,u){o.setSize(_,u),l!==null&&l.setSize(_,u),a!==null&&a.setSize(_,u);for(let M=0;M<S.length;M++){let R=S[M];R.setSize&&R.setSize(_,u)}},this.setEffects=function(_){S=_,v=S.length>0&&S[0].isRenderPass===!0;let u=o.width,M=o.height;S.length>0&&l===null&&(l=new ds(u,M,{type:rr,depthBuffer:!1,stencilBuffer:!1}),a=new ds(u,M,{type:rr,depthBuffer:!1,stencilBuffer:!1}));let R=s===!0&&S.some(P=>P.needsDepthTexture===!0);R!==(o.depthTexture!==null)&&(R===!0&&c===null&&(c=new no(u,M),r===!0&&(c.format=Rr,c.type=xa)),o.dispose(),o.depthTexture=R?c:null,o.resolveDepthBuffer=R,o.storeMultisampledDepthBuffer=R);for(let P=0;P<S.length;P++){let B=S[P];B.setSize&&B.setSize(u,M),R&&B.needsDepthTexture===!0&&B.setDepthTexture&&B.setDepthTexture(c)}},this.begin=function(_,u){if(d||_.toneMapping===Tr&&S.length===0)return!1;if(b=u,u!==null){let M=u.width,R=u.height;(o.width!==M||o.height!==R)&&this.setSize(M,R)}return v===!1&&_.setRenderTarget(o),f=_.toneMapping,_.toneMapping=Tr,!0},this.hasRenderPass=function(){return v},this.end=function(_){_.toneMapping=f,d=!0;let u=performance.now(),M=(u-A)/1e3;A=u;let R=o,P=l;for(let B=0;B<S.length;B++){let X=S[B];X.enabled!==!1&&(X.render(_,P,R,M),X.needsSwap!==!1&&(R=P,P=P===l?a:l))}if(y!==_.outputColorSpace||w!==_.toneMapping){y=_.outputColorSpace,w=_.toneMapping,g.defines={},Nn.getTransfer(y)===ei&&(g.defines.SRGB_TRANSFER="");let B=NS[w];B&&(g.defines[B]=""),g.needsUpdate=!0}g.uniforms.tDiffuse.value=R.texture,_.setRenderTarget(b),_.render(h,x),b=null,d=!1},this.isCompositing=function(){return d},this.dispose=function(){o.dispose(),l!==null&&l.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),m.dispose(),g.dispose()}}var G1=new fs,q1=new no(1,1),X1=new Cc(1),Y1=new Mc,$1=new Dh,J1=new Rc,M1=[],w1=[],E1=new Float32Array(16),T1=new Float32Array(9),A1=new Float32Array(4);function Nl(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=M1[s];if(r===void 0&&(r=new Float32Array(s),M1[s]=r),e!==0){n.toArray(r,0);for(let o=1,l=0;o!==e;++o)l+=t,i[o].toArray(r,l)}return r}function Ni(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Ui(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Jf(i,e){let t=w1[e];t===void 0&&(t=new Int32Array(e),w1[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function FS(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function OS(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ni(t,e))return;i.uniform2fv(this.addr,e),Ui(t,e)}}function kS(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ni(t,e))return;i.uniform3fv(this.addr,e),Ui(t,e)}}function BS(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ni(t,e))return;i.uniform4fv(this.addr,e),Ui(t,e)}}function zS(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ni(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Ui(t,e)}else{if(Ni(t,n))return;A1.set(n),i.uniformMatrix2fv(this.addr,!1,A1),Ui(t,n)}}function HS(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ni(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Ui(t,e)}else{if(Ni(t,n))return;T1.set(n),i.uniformMatrix3fv(this.addr,!1,T1),Ui(t,n)}}function VS(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ni(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Ui(t,e)}else{if(Ni(t,n))return;E1.set(n),i.uniformMatrix4fv(this.addr,!1,E1),Ui(t,n)}}function WS(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function GS(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ni(t,e))return;i.uniform2iv(this.addr,e),Ui(t,e)}}function qS(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ni(t,e))return;i.uniform3iv(this.addr,e),Ui(t,e)}}function XS(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ni(t,e))return;i.uniform4iv(this.addr,e),Ui(t,e)}}function YS(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function $S(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ni(t,e))return;i.uniform2uiv(this.addr,e),Ui(t,e)}}function JS(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ni(t,e))return;i.uniform3uiv(this.addr,e),Ui(t,e)}}function ZS(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ni(t,e))return;i.uniform4uiv(this.addr,e),Ui(t,e)}}function Zf(i){return i.version===0&&(i.compareFunction=s0,i.needsUpdate=!0),i}function KS(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Zf(q1):r=G1,t.setTexture2D(e||r,s)}function jS(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||$1,s)}function QS(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Zf(X1):r=J1,t.setTextureCube(e||r,s)}function eM(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Y1,s)}function tM(i){switch(i){case 5126:return FS;case 35664:return OS;case 35665:return kS;case 35666:return BS;case 35674:return zS;case 35675:return HS;case 35676:return VS;case 5124:case 35670:return WS;case 35667:case 35671:return GS;case 35668:case 35672:return qS;case 35669:case 35673:return XS;case 5125:return YS;case 36294:return $S;case 36295:return JS;case 36296:return ZS;case 35678:case 36198:case 36298:case 36306:case 35682:return KS;case 35679:case 36299:case 36307:return jS;case 35680:case 36300:case 36308:case 36293:return QS;case 36289:case 36303:case 36311:case 36292:return eM}}function nM(i,e){i.uniform1fv(this.addr,e)}function iM(i,e){let t=Nl(e,this.size,2);i.uniform2fv(this.addr,t)}function sM(i,e){let t=Nl(e,this.size,3);i.uniform3fv(this.addr,t)}function rM(i,e){let t=Nl(e,this.size,4);i.uniform4fv(this.addr,t)}function oM(i,e){let t=Nl(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function aM(i,e){let t=Nl(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function lM(i,e){let t=Nl(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function cM(i,e){i.uniform1iv(this.addr,e)}function uM(i,e){i.uniform2iv(this.addr,e)}function hM(i,e){i.uniform3iv(this.addr,e)}function fM(i,e){i.uniform4iv(this.addr,e)}function dM(i,e){i.uniform1uiv(this.addr,e)}function pM(i,e){i.uniform2uiv(this.addr,e)}function mM(i,e){i.uniform3uiv(this.addr,e)}function gM(i,e){i.uniform4uiv(this.addr,e)}function xM(i,e,t){let n=this.cache,s=e.length,r=Jf(t,s);Ni(n,r)||(i.uniform1iv(this.addr,r),Ui(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Zf(q1):o=G1;for(let l=0;l!==s;++l)t.setTexture2D(e[l]||o,r[l])}function yM(i,e,t){let n=this.cache,s=e.length,r=Jf(t,s);Ni(n,r)||(i.uniform1iv(this.addr,r),Ui(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||$1,r[o])}function vM(i,e,t){let n=this.cache,s=e.length,r=Jf(t,s);Ni(n,r)||(i.uniform1iv(this.addr,r),Ui(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Zf(X1):o=J1;for(let l=0;l!==s;++l)t.setTextureCube(e[l]||o,r[l])}function _M(i,e,t){let n=this.cache,s=e.length,r=Jf(t,s);Ni(n,r)||(i.uniform1iv(this.addr,r),Ui(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Y1,r[o])}function bM(i){switch(i){case 5126:return nM;case 35664:return iM;case 35665:return sM;case 35666:return rM;case 35674:return oM;case 35675:return aM;case 35676:return lM;case 5124:case 35670:return cM;case 35667:case 35671:return uM;case 35668:case 35672:return hM;case 35669:case 35673:return fM;case 5125:return dM;case 36294:return pM;case 36295:return mM;case 36296:return gM;case 35678:case 36198:case 36298:case 36306:case 35682:return xM;case 35679:case 36299:case 36307:return yM;case 35680:case 36300:case 36308:case 36293:return vM;case 36289:case 36303:case 36311:case 36292:return _M}}var _0=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=tM(t.type)}},b0=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=bM(t.type)}},S0=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let l=s[r];l.setValue(e,t[l.id],n)}}},x0=/(\w+)(\])?(\[|\.)?/g;function R1(i,e){i.seq.push(e),i.map[e.id]=e}function SM(i,e,t){let n=i.name,s=n.length;for(x0.lastIndex=0;;){let r=x0.exec(n),o=x0.lastIndex,l=r[1],a=r[2]==="]",c=r[3];if(a&&(l=l|0),c===void 0||c==="["&&o+2===s){R1(t,c===void 0?new _0(l,i,e):new b0(l,i,e));break}else{let g=t.map[l];g===void 0&&(g=new S0(l),R1(t,g)),t=g}}}var Ll=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let l=e.getActiveUniform(t,o),a=e.getUniformLocation(t,l.name);SM(l,a,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let l=t[r],a=n[l.id];a.needsUpdate!==!1&&l.setValue(e,a.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function C1(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var MM=37297,wM=0;function EM(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let l=o+1;n.push(`${l===e?">":" "} ${l}: ${t[o]}`)}return n.join(`
`)}var I1=new _n;function TM(i){Nn._getMatrix(I1,Nn.workingColorSpace,i);let e=`mat3( ${I1.elements.map(t=>t.toFixed(4))} )`;switch(Nn.getTransfer(i)){case bc:return[e,"LinearTransferOETF"];case ei:return[e,"sRGBTransferOETF"];default:return gn("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function P1(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let l=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+EM(i.getShaderSource(e),l)}else return r}function AM(i,e){let t=TM(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var RM={[zp]:"Linear",[Hp]:"Reinhard",[Vp]:"Cineon",[Wp]:"ACESFilmic",[qp]:"AgX",[Xp]:"Neutral",[Gp]:"Custom"};function CM(i,e){let t=RM[e];return t===void 0?(gn("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Gf=new ye;function IM(){Nn.getLuminanceCoefficients(Gf);let i=Gf.x.toFixed(4),e=Gf.y.toFixed(4),t=Gf.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function PM(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Kc).join(`
`)}function LM(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function DM(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,l=1;r.type===i.FLOAT_MAT2&&(l=2),r.type===i.FLOAT_MAT3&&(l=3),r.type===i.FLOAT_MAT4&&(l=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:l}}return t}function Kc(i){return i!==""}function L1(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function D1(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var NM=/^[ \t]*#include +<([\w\d./]+)>/gm;function M0(i){return i.replace(NM,UM)}function UM(i,e){let t=An[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return M0(t)}var FM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function N1(i){return i.replace(FM,OM)}function OM(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function U1(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var kM={[kc]:"SHADOWMAP_TYPE_PCF",[Cl]:"SHADOWMAP_TYPE_VSM"};function BM(i){return kM[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var zM={[Co]:"ENVMAP_MODE_REFRACTION"};function HM(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":zM[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var VM={[Bp]:"ENVMAP_BLENDING_MULTIPLY",[Qg]:"ENVMAP_BLENDING_MIX",[e1]:"ENVMAP_BLENDING_ADD"};function WM(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":VM[i.combine]||"ENVMAP_BLENDING_NONE"}function GM(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,l=t.fragmentShader,a=BM(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",m=HM(t),g=WM(t),h=PM(t),x=LM(r),y=s.createProgram(),w,d,f=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(w=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(Kc).join(`
`),w.length>0&&(w+=`
`),d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(Kc).join(`
`),d.length>0&&(d+=`
`)):(w=[U1(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+m:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+a:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Kc).join(`
`),d=[U1(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+m:"",t.envMap?"#define "+g:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+a:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Tr?"#define TONE_MAPPING":"",t.toneMapping!==Tr?An.tonemapping_pars_fragment:"",t.toneMapping!==Tr?CM("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",An.colorspace_pars_fragment,AM("linearToOutputTexel",t.outputColorSpace),IM(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Kc).join(`
`)),o=M0(o),o=L1(o,t),o=D1(o,t),l=M0(l),l=L1(l,t),l=D1(l,t),o=N1(o),l=N1(l),t.isRawShaderMaterial!==!0&&(f=`#version 300 es
`,w=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+w,d=["#define varying in",t.glslVersion===r0?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===r0?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let b=f+w+o,S=f+d+l,v=C1(s,s.VERTEX_SHADER,b),A=C1(s,s.FRAGMENT_SHADER,S);s.attachShader(y,v),s.attachShader(y,A),t.index0AttributeName!==void 0?s.bindAttribLocation(y,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(y,0,"position"),s.linkProgram(y);function _(P){if(i.debug.checkShaderErrors){let B=s.getProgramInfoLog(y)||"",X=s.getShaderInfoLog(v)||"",N=s.getShaderInfoLog(A)||"",G=B.trim(),F=X.trim(),k=N.trim(),T=!0,V=!0;if(s.getProgramParameter(y,s.LINK_STATUS)===!1)if(T=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,y,v,A);else{let O=P1(s,v,"vertex"),D=P1(s,A,"fragment");dn("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(y,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+G+`
`+O+`
`+D)}else G!==""?gn("WebGLProgram: Program Info Log:",G):(F===""||k==="")&&(V=!1);V&&(P.diagnostics={runnable:T,programLog:G,vertexShader:{log:F,prefix:w},fragmentShader:{log:k,prefix:d}})}s.deleteShader(v),s.deleteShader(A),u=new Ll(s,y),M=DM(s,y)}let u;this.getUniforms=function(){return u===void 0&&_(this),u};let M;this.getAttributes=function(){return M===void 0&&_(this),M};let R=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(y,MM)),R},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(y),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=wM++,this.cacheKey=e,this.usedTimes=1,this.program=y,this.vertexShader=v,this.fragmentShader=A,this}var qM=0,w0=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new E0(e),t.set(e,n)),n}},E0=class{constructor(e){this.id=qM++,this.code=e,this.usedTimes=0}};function XM(i){return i===Io||i===Xc||i===Yc}function YM(i,e,t,n,s,r){let o=new wc,l=new w0,a=new Set,c=[],m=new Map,g=n.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(u){return a.add(u),u===0?"uv":`uv${u}`}function y(u,M,R,P,B,X){let N=P.fog,G=B.geometry,F=u.isMeshStandardMaterial||u.isMeshLambertMaterial||u.isMeshPhongMaterial?P.environment:null,k=u.isMeshStandardMaterial||u.isMeshLambertMaterial&&!u.envMap||u.isMeshPhongMaterial&&!u.envMap,T=e.get(u.envMap||F,k),V=h[u.type],O=n.precision;u.precision!==null&&(O=n.getMaxPrecision(u.precision),O!==u.precision&&gn("WebGLProgram.getParameters:",u.precision,"not supported, using",O,"instead."));let D=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,$=D!==void 0?D.length:0,ge=0;G.morphAttributes.position!==void 0&&(ge=1),G.morphAttributes.normal!==void 0&&(ge=2),G.morphAttributes.color!==void 0&&(ge=3);let j,W,fe,me;if(V){let et=Ir[V];j=et.vertexShader,W=et.fragmentShader}else{j=u.vertexShader,W=u.fragmentShader;let et=l.getVertexShaderStage(u),ae=l.getFragmentShaderStage(u);l.update(u,et,ae),fe=et.id,me=ae.id}let Re=i.getRenderTarget(),U=i.state.buffers.depth.getReversed(),re=B.isInstancedMesh===!0,le=B.isBatchedMesh===!0,se=!!u.map,be=!!u.matcap,Te=!!T,Be=Te&&T.isPMREMTexture===!0,p=!!u.aoMap,He=!!u.lightMap,Lt=!!u.bumpMap&&u.wireframe===!1,Ge=!!u.normalMap,Ce=!!u.displacementMap,st=!!u.emissiveMap,je=!!u.metalnessMap,pt=!!u.roughnessMap,Xe=u.anisotropy>0,J=u.clearcoat>0,_e=u.diffuseRoughness>0,Qe=u.dispersion>0,bt=u.retroreflectivity>0,oe=u.iridescence>0,Le=u.sheen>0,he=u.transmission>0,Ie=Xe&&!!u.anisotropyMap,L=J&&!!u.clearcoatMap,C=J&&!!u.clearcoatNormalMap,K=J&&!!u.clearcoatRoughnessMap,pe=_e&&!!u.diffuseRoughnessMap,ve=oe&&!!u.iridescenceMap,Ve=oe&&!!u.iridescenceThicknessMap,Ke=Le&&!!u.sheenColorMap,Se=Le&&!!u.sheenRoughnessMap,we=!!u.specularMap,ot=!!u.specularColorMap,Ct=!!u.specularIntensityMap,z=he&&!!u.transmissionMap,Ne=he&&!!u.thicknessMap,ze=!!u.gradientMap,it=!!u.alphaMap,ft=u.alphaTest>0,lt=!!u.alphaHash,wt=!!u.extensions,Oe=Tr;u.toneMapped&&(Re===null||Re.isXRRenderTarget===!0)&&(Oe=i.toneMapping);let qt=Be?T.isCompressedCubeTexture?T.image[0].mipmaps:T.mipmaps:null,It={shaderID:V,shaderType:u.type,shaderName:u.name,vertexShader:j,fragmentShader:W,defines:u.defines,customVertexShaderID:fe,customFragmentShaderID:me,isRawShaderMaterial:u.isRawShaderMaterial===!0,glslVersion:u.glslVersion,precision:O,batching:le,batchingColor:le&&B._colorsTexture!==null,instancing:re,instancingColor:re&&B.instanceColor!==null,instancingMorph:re&&B.morphTexture!==null,outputColorSpace:Re===null?i.outputColorSpace:Re.isXRRenderTarget===!0?Re.texture.colorSpace:Nn.workingColorSpace,alphaToCoverage:!!u.alphaToCoverage,map:se,matcap:be,envMap:Te,envMapMode:Te&&T.mapping,envMapPMREM:Be,envMapMaxLod:Be?qt.length-1:null,envMapSize:Be?qt[0].width:null,aoMap:p,lightMap:He,bumpMap:Lt,normalMap:Ge,displacementMap:Ce,emissiveMap:st,normalMapObjectSpace:Ge&&u.normalMapType===i1,normalMapTangentSpace:Ge&&u.normalMapType===t0,packedNormalMap:Ge&&u.normalMapType===t0&&XM(u.normalMap.format),metalnessMap:je,roughnessMap:pt,anisotropy:Xe,anisotropyMap:Ie,clearcoat:J,clearcoatMap:L,clearcoatNormalMap:C,clearcoatRoughnessMap:K,diffuseRoughness:_e,diffuseRoughnessMap:pe,dispersion:Qe,retroreflection:bt,iridescence:oe,iridescenceMap:ve,iridescenceThicknessMap:Ve,sheen:Le,sheenColorMap:Ke,sheenRoughnessMap:Se,specularMap:we,specularColorMap:ot,specularIntensityMap:Ct,transmission:he,transmissionMap:z,thicknessMap:Ne,gradientMap:ze,opaque:u.transparent===!1&&u.blending===Il&&u.alphaToCoverage===!1,alphaMap:it,alphaTest:ft,alphaHash:lt,combine:u.combine,mapUv:se&&x(u.map.channel),aoMapUv:p&&x(u.aoMap.channel),lightMapUv:He&&x(u.lightMap.channel),bumpMapUv:Lt&&x(u.bumpMap.channel),normalMapUv:Ge&&x(u.normalMap.channel),displacementMapUv:Ce&&x(u.displacementMap.channel),emissiveMapUv:st&&x(u.emissiveMap.channel),metalnessMapUv:je&&x(u.metalnessMap.channel),roughnessMapUv:pt&&x(u.roughnessMap.channel),anisotropyMapUv:Ie&&x(u.anisotropyMap.channel),clearcoatMapUv:L&&x(u.clearcoatMap.channel),clearcoatNormalMapUv:C&&x(u.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:K&&x(u.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:pe&&x(u.diffuseRoughnessMap.channel),iridescenceMapUv:ve&&x(u.iridescenceMap.channel),iridescenceThicknessMapUv:Ve&&x(u.iridescenceThicknessMap.channel),sheenColorMapUv:Ke&&x(u.sheenColorMap.channel),sheenRoughnessMapUv:Se&&x(u.sheenRoughnessMap.channel),specularMapUv:we&&x(u.specularMap.channel),specularColorMapUv:ot&&x(u.specularColorMap.channel),specularIntensityMapUv:Ct&&x(u.specularIntensityMap.channel),transmissionMapUv:z&&x(u.transmissionMap.channel),thicknessMapUv:Ne&&x(u.thicknessMap.channel),alphaMapUv:it&&x(u.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(Ge||Xe),vertexNormals:!!G.attributes.normal,vertexColors:u.vertexColors,vertexAlphas:u.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!G.attributes.uv&&(se||it),fog:!!N,useFog:u.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:u.wireframe===!1&&(u.flatShading===!0||G.attributes.normal===void 0&&Ge===!1&&(u.isMeshLambertMaterial||u.isMeshPhongMaterial||u.isMeshStandardMaterial||u.isMeshPhysicalMaterial)),sizeAttenuation:u.sizeAttenuation===!0,logarithmicDepthBuffer:g,reversedDepthBuffer:U,skinning:B.isSkinnedMesh===!0,hasPositionAttribute:G.attributes.position!==void 0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:$,morphTextureStride:ge,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbeGrids:X.filter(et=>et.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:u.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:Oe,decodeVideoTexture:se&&u.map.isVideoTexture===!0&&Nn.getTransfer(u.map.colorSpace)===ei,decodeVideoTextureEmissive:st&&u.emissiveMap.isVideoTexture===!0&&Nn.getTransfer(u.emissiveMap.colorSpace)===ei,premultipliedAlpha:u.premultipliedAlpha,doubleSided:u.side===Er,flipSided:u.side===qi,useDepthPacking:u.depthPacking>=0,depthPacking:u.depthPacking||0,index0AttributeName:u.index0AttributeName,extensionClipCullDistance:wt&&u.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(wt&&u.extensions.multiDraw===!0||le)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:u.customProgramCacheKey()};return It.vertexUv1s=a.has(1),It.vertexUv2s=a.has(2),It.vertexUv3s=a.has(3),a.clear(),It}function w(u){let M=[];if(u.shaderID?M.push(u.shaderID):(M.push(u.customVertexShaderID),M.push(u.customFragmentShaderID)),u.defines!==void 0)for(let R in u.defines)M.push(R),M.push(u.defines[R]);return u.isRawShaderMaterial===!1&&(d(M,u),f(M,u)),M.push(u.customProgramCacheKey),M.join()}function d(u,M){u.push(M.precision),u.push(M.outputColorSpace),u.push(M.envMapMode),u.push(M.envMapPMREM),u.push(M.envMapMaxLod),u.push(M.envMapSize),u.push(M.mapUv),u.push(M.alphaMapUv),u.push(M.lightMapUv),u.push(M.aoMapUv),u.push(M.bumpMapUv),u.push(M.normalMapUv),u.push(M.displacementMapUv),u.push(M.emissiveMapUv),u.push(M.metalnessMapUv),u.push(M.roughnessMapUv),u.push(M.anisotropyMapUv),u.push(M.clearcoatMapUv),u.push(M.clearcoatNormalMapUv),u.push(M.clearcoatRoughnessMapUv),u.push(M.diffuseRoughnessMapUv),u.push(M.iridescenceMapUv),u.push(M.iridescenceThicknessMapUv),u.push(M.sheenColorMapUv),u.push(M.sheenRoughnessMapUv),u.push(M.specularMapUv),u.push(M.specularColorMapUv),u.push(M.specularIntensityMapUv),u.push(M.transmissionMapUv),u.push(M.thicknessMapUv),u.push(M.combine),u.push(M.fogExp2),u.push(M.sizeAttenuation),u.push(M.morphTargetsCount),u.push(M.numSunLights),u.push(M.numDirLights),u.push(M.numPointLights),u.push(M.numSpotLights),u.push(M.numSpotLightMaps),u.push(M.numHemiLights),u.push(M.numRectAreaLights),u.push(M.numSunLightShadows),u.push(M.numDirLightShadows),u.push(M.numPointLightShadows),u.push(M.numSpotLightShadows),u.push(M.numSpotLightShadowsWithMaps),u.push(M.numLightProbeGrids),u.push(M.shadowMapType),u.push(M.toneMapping),u.push(M.numClippingPlanes),u.push(M.numClipIntersection),u.push(M.depthPacking)}function f(u,M){o.disableAll(),M.instancing&&o.enable(0),M.instancingColor&&o.enable(1),M.instancingMorph&&o.enable(2),M.matcap&&o.enable(3),M.envMap&&o.enable(4),M.normalMapObjectSpace&&o.enable(5),M.normalMapTangentSpace&&o.enable(6),M.clearcoat&&o.enable(7),M.iridescence&&o.enable(8),M.alphaTest&&o.enable(9),M.vertexColors&&o.enable(10),M.vertexAlphas&&o.enable(11),M.vertexUv1s&&o.enable(12),M.vertexUv2s&&o.enable(13),M.vertexUv3s&&o.enable(14),M.vertexTangents&&o.enable(15),M.anisotropy&&o.enable(16),M.alphaHash&&o.enable(17),M.batching&&o.enable(18),M.dispersion&&o.enable(19),M.retroreflection&&o.enable(24),M.diffuseRoughness&&o.enable(25),M.batchingColor&&o.enable(20),M.gradientMap&&o.enable(21),M.packedNormalMap&&o.enable(22),M.vertexNormals&&o.enable(23),u.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reversedDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),M.numLightProbeGrids>0&&o.enable(22),M.hasPositionAttribute&&o.enable(23),u.push(o.mask)}function b(u){let M=h[u.type],R;if(M){let P=Ir[M];R=g1.clone(P.uniforms)}else R=u.uniforms;return R}function S(u,M){let R=m.get(M);return R!==void 0?++R.usedTimes:(R=new GM(i,M,u,s),c.push(R),m.set(M,R)),R}function v(u){if(--u.usedTimes===0){let M=c.indexOf(u);c[M]=c[c.length-1],c.pop(),m.delete(u.cacheKey),u.destroy()}}function A(u){l.remove(u)}function _(){l.dispose()}return{getParameters:y,getProgramCacheKey:w,getUniforms:b,acquireProgram:S,releaseProgram:v,releaseShaderCache:A,programs:c,dispose:_}}function $M(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let l=i.get(o);return l===void 0&&(l={},i.set(o,l)),l}function n(o){i.delete(o)}function s(o,l,a){i.get(o)[l]=a}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function JM(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function F1(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function O1(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(h){let x=0;return h.isInstancedMesh&&(x+=2),h.isSkinnedMesh&&(x+=1),x}function l(h,x,y,w,d,f){let b=i[e];return b===void 0?(b={id:h.id,object:h,geometry:x,material:y,materialVariant:o(h),groupOrder:w,renderOrder:h.renderOrder,z:d,group:f},i[e]=b):(b.id=h.id,b.object=h,b.geometry=x,b.material=y,b.materialVariant=o(h),b.groupOrder=w,b.renderOrder=h.renderOrder,b.z=d,b.group=f),e++,b}function a(h,x,y,w,d,f,b){b.reversedDepth===!0&&(d=-d);let S=l(h,x,y,w,d,f);y.transmission>0?n.push(S):y.transparent===!0?s.push(S):t.push(S)}function c(h,x,y,w,d,f){let b=l(h,x,y,w,d,f);y.transmission>0?n.unshift(b):y.transparent===!0?s.unshift(b):t.unshift(b)}function m(h,x){t.length>1&&t.sort(h||JM),n.length>1&&n.sort(x||F1),s.length>1&&s.sort(x||F1)}function g(){for(let h=e,x=i.length;h<x;h++){let y=i[h];if(y.id===null)break;y.id=null,y.object=null,y.geometry=null,y.material=null,y.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:g,sort:m}}function ZM(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new O1,i.set(n,[o])):s>=r.length?(o=new O1,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function KM(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new ye,color:new Vn};break;case"SpotLight":t={position:new ye,direction:new ye,color:new Vn,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new ye,color:new Vn,distance:0,decay:0};break;case"HemisphereLight":t={direction:new ye,skyColor:new Vn,groundColor:new Vn};break;case"RectAreaLight":t={color:new Vn,position:new ye,halfWidth:new ye,halfHeight:new ye};break}return i[e.id]=t,t}}}function jM(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new wn};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new wn};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new wn,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var QM=0;function ew(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function tw(i){let e=new KM,t=jM(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new ye,r=new En,o=new En;function l(c){let m=0,g=0,h=0,x=0,y=0,w=0,d=0,f=0,b=0,S=0,v=0,A=0,_=0,u=0,M=0,R=0;c.sort(ew);for(let B=0,X=c.length;B<X;B++){let N=c[B],G=N.color,F=N.intensity,k=N.distance,T=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===Io?T=N.shadow.map.texture:T=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)m+=G.r*F,g+=G.g*F,h+=G.b*F;else if(N.isSunLight){let V=e.get(N);if(V.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let O=N.shadow,D=t.get(N);D.shadowIntensity=O.intensity,D.shadowBias=O.bias,D.shadowNormalBias=O.normalBias,D.shadowRadius=O.radius,D.shadowMapSize.copy(O.mapSize).multiply(O.getFrameExtents()),n.sunShadow[y]=D,n.sunShadowMap[y]=T;let $=O.getViewportCount();for(let ge=0;ge<$;ge++)n.sunShadowMatrix[w+ge]=O.getMatrix(ge),n.sunShadowCascade[w+ge]=O._cascadeData[ge];w+=$,y++}n.sun[x]=V,x++}else if(N.isDirectionalLight){let V=e.get(N);if(V.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let O=N.shadow,D=t.get(N);D.shadowIntensity=O.intensity,D.shadowBias=O.bias,D.shadowNormalBias=O.normalBias,D.shadowRadius=O.radius,D.shadowMapSize=O.mapSize,n.directionalShadow[d]=D,n.directionalShadowMap[d]=T,n.directionalShadowMatrix[d]=N.shadow.matrix,A++}n.directional[d]=V,d++}else if(N.isSpotLight){let V=e.get(N);V.position.setFromMatrixPosition(N.matrixWorld),V.color.copy(G).multiplyScalar(F),V.distance=k,V.coneCos=Math.cos(N.angle),V.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),V.decay=N.decay,n.spot[b]=V;let O=N.shadow;if(N.map&&(n.spotLightMap[M]=N.map,M++,O.updateMatrices(N),N.castShadow&&R++),n.spotLightMatrix[b]=O.matrix,N.castShadow){let D=t.get(N);D.shadowIntensity=O.intensity,D.shadowBias=O.bias,D.shadowNormalBias=O.normalBias,D.shadowRadius=O.radius,D.shadowMapSize=O.mapSize,n.spotShadow[b]=D,n.spotShadowMap[b]=T,u++}b++}else if(N.isRectAreaLight){let V=e.get(N);V.color.copy(G).multiplyScalar(F),V.halfWidth.set(N.width*.5,0,0),V.halfHeight.set(0,N.height*.5,0),n.rectArea[S]=V,S++}else if(N.isPointLight){let V=e.get(N);if(V.color.copy(N.color).multiplyScalar(N.intensity),V.distance=N.distance,V.decay=N.decay,N.castShadow){let O=N.shadow,D=t.get(N);D.shadowIntensity=O.intensity,D.shadowBias=O.bias,D.shadowNormalBias=O.normalBias,D.shadowRadius=O.radius,D.shadowMapSize=O.mapSize,D.shadowCameraNear=O.camera.near,D.shadowCameraFar=O.camera.far,n.pointShadow[f]=D,n.pointShadowMap[f]=T,n.pointShadowMatrix[f]=N.shadow.matrix,_++}n.point[f]=V,f++}else if(N.isHemisphereLight){let V=e.get(N);V.skyColor.copy(N.color).multiplyScalar(F),V.groundColor.copy(N.groundColor).multiplyScalar(F),n.hemi[v]=V,v++}}S>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Dt.LTC_FLOAT_1,n.rectAreaLTC2=Dt.LTC_FLOAT_2):(n.rectAreaLTC1=Dt.LTC_HALF_1,n.rectAreaLTC2=Dt.LTC_HALF_2)),n.ambient[0]=m,n.ambient[1]=g,n.ambient[2]=h;let P=n.hash;(P.sunLength!==x||P.directionalLength!==d||P.pointLength!==f||P.spotLength!==b||P.rectAreaLength!==S||P.hemiLength!==v||P.numSunShadows!==y||P.numDirectionalShadows!==A||P.numPointShadows!==_||P.numSpotShadows!==u||P.numSpotMaps!==M)&&(n.sun.length=x,n.directional.length=d,n.spot.length=b,n.rectArea.length=S,n.point.length=f,n.hemi.length=v,n.sunShadow.length=y,n.sunShadowMap.length=y,n.sunShadowMatrix.length=w,n.sunShadowCascade.length=w,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.directionalShadowMatrix.length=A,n.pointShadow.length=_,n.pointShadowMap.length=_,n.pointShadowMatrix.length=_,n.spotShadow.length=u,n.spotShadowMap.length=u,n.spotLightMatrix.length=u+M-R,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=R,P.sunLength=x,P.directionalLength=d,P.pointLength=f,P.spotLength=b,P.rectAreaLength=S,P.hemiLength=v,P.numSunShadows=y,P.numDirectionalShadows=A,P.numPointShadows=_,P.numSpotShadows=u,P.numSpotMaps=M,n.version=QM++)}function a(c,m){let g=0,h=0,x=0,y=0,w=0,d=0,f=m.matrixWorldInverse;for(let b=0,S=c.length;b<S;b++){let v=c[b];if(v.isSunLight){let A=n.sun[g];A.direction.setFromMatrixPosition(v.matrixWorld),A.direction.transformDirection(f),g++}else if(v.isDirectionalLight){let A=n.directional[h];A.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(f),h++}else if(v.isSpotLight){let A=n.spot[y];A.position.setFromMatrixPosition(v.matrixWorld),A.position.applyMatrix4(f),A.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(f),y++}else if(v.isRectAreaLight){let A=n.rectArea[w];A.position.setFromMatrixPosition(v.matrixWorld),A.position.applyMatrix4(f),o.identity(),r.copy(v.matrixWorld),r.premultiply(f),o.extractRotation(r),A.halfWidth.set(v.width*.5,0,0),A.halfHeight.set(0,v.height*.5,0),A.halfWidth.applyMatrix4(o),A.halfHeight.applyMatrix4(o),w++}else if(v.isPointLight){let A=n.point[x];A.position.setFromMatrixPosition(v.matrixWorld),A.position.applyMatrix4(f),x++}else if(v.isHemisphereLight){let A=n.hemi[d];A.direction.setFromMatrixPosition(v.matrixWorld),A.direction.transformDirection(f),d++}}}return{setup:l,setupView:a,state:n}}function k1(i){let e=new tw(i),t=[],n=[],s=[];function r(g){m.camera=g,t.length=0,n.length=0,s.length=0}function o(g){g.isLightProbeGrid?s.push(g):t.push(g)}function l(g){n.push(g)}function a(){e.setup(t),s.sort((g,h)=>g.priority-h.priority||g.id-h.id)}function c(g){e.setupView(t,g)}let m={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:m,setupLights:a,setupLightsView:c,pushLight:o,pushShadow:l}}function nw(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),l;return o===void 0?(l=new k1(i),e.set(s,[l])):r>=o.length?(l=new k1(i),o.push(l)):l=o[r],l}function n(){e=new WeakMap}return{get:t,dispose:n}}var iw=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,sw=`uniform sampler2D shadow_pass;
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
}`,rw=[new ye(1,0,0),new ye(-1,0,0),new ye(0,1,0),new ye(0,-1,0),new ye(0,0,1),new ye(0,0,-1)],ow=[new ye(0,-1,0),new ye(0,-1,0),new ye(0,0,1),new ye(0,0,-1),new ye(0,-1,0),new ye(0,-1,0)],B1=new En,Zc=new ye,y0=new ye;function aw(i,e,t){let n=new pa,s=new wn,r=new wn,o=new ni,l=new Bh,a=new zh,c={},m=t.maxTextureSize,g={[Ro]:qi,[qi]:Ro,[Er]:Er},h=new Ei({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new wn},radius:{value:4}},vertexShader:iw,fragmentShader:sw}),x=h.clone();x.defines.HORIZONTAL_PASS=1;let y=new vi;y.setAttribute("position",new Jn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let w=new dt(y,h),d=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=kc;let f=this.type;this.render=function(_,u,M){if(d.enabled===!1||d.autoUpdate===!1&&d.needsUpdate===!1||_.length===0)return;this.type===kg&&(gn("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=kc);let R=i.getRenderTarget(),P=i.getActiveCubeFace(),B=i.getActiveMipmapLevel(),X=i.state;X.setBlending(ma),X.buffers.depth.getReversed()===!0?X.buffers.color.setClear(0,0,0,0):X.buffers.color.setClear(1,1,1,1),X.buffers.depth.setTest(!0),X.setScissorTest(!1);let N=f!==this.type;N&&u.traverse(function(G){G.material&&(Array.isArray(G.material)?G.material.forEach(F=>F.needsUpdate=!0):G.material.needsUpdate=!0)});for(let G=0,F=_.length;G<F;G++){let k=_[G],T=k.shadow;if(T===void 0){gn("WebGLShadowMap:",k,"has no shadow.");continue}if(T.autoUpdate===!1&&T.needsUpdate===!1)continue;s.copy(T.mapSize);let V=T.getFrameExtents();s.multiply(V),r.copy(T.mapSize),(s.x>m||s.y>m)&&(s.x>m&&(r.x=Math.floor(m/V.x),s.x=r.x*V.x,T.mapSize.x=r.x),s.y>m&&(r.y=Math.floor(m/V.y),s.y=r.y*V.y,T.mapSize.y=r.y));let O=i.state.buffers.depth.getReversed();if(T.camera._reversedDepth=O,T.map===null||N===!0){if(T.map!==null&&(T.map.depthTexture!==null&&(T.map.depthTexture.dispose(),T.map.depthTexture=null),T.map.dispose()),this.type===Cl){if(k.isPointLight){gn("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}T.map=new ds(s.x,s.y,{format:Io,type:rr,minFilter:wi,magFilter:wi,generateMipmaps:!1}),T.map.texture.name=k.name+".shadowMap",T.map.depthTexture=new no(s.x,s.y,Us),T.map.depthTexture.name=k.name+".shadowMapDepth",T.map.depthTexture.format=br,T.map.depthTexture.compareFunction=null,T.map.depthTexture.minFilter=ai,T.map.depthTexture.magFilter=ai}else k.isPointLight?(T.map=new jc(s.x),T.map.depthTexture=new Cc(s.x,sr)):(T.map=new ds(s.x,s.y),T.map.depthTexture=new no(s.x,s.y,sr)),T.map.depthTexture.name=k.name+".shadowMap",T.map.depthTexture.format=br,this.type===kc?(T.map.depthTexture.compareFunction=O?i0:n0,T.map.depthTexture.minFilter=wi,T.map.depthTexture.magFilter=wi):(T.map.depthTexture.compareFunction=null,T.map.depthTexture.minFilter=ai,T.map.depthTexture.magFilter=ai);T.camera.updateProjectionMatrix()}T.map.isWebGLCubeRenderTarget!==!0&&(T.map.width!==s.x||T.map.height!==s.y)&&T.map.setSize(s.x,s.y);let D=T.map.isWebGLCubeRenderTarget?6:T.getViewportCount();k.isPointLight!==!0&&T.updateMatrices(k,M);let $=(T.camera.layers.mask&4294967294)!==0?T.camera.layers:M.layers;for(let ge=0;ge<D;ge++){let j=T.getCamera(ge);if(k.isPointLight){let W=T.camera,fe=T.matrix,me=k.distance||W.far;me!==W.far&&(W.far=me,W.updateProjectionMatrix()),Zc.setFromMatrixPosition(k.matrixWorld),W.position.copy(Zc),y0.copy(W.position),y0.add(rw[ge]),W.up.copy(ow[ge]),W.lookAt(y0),W.updateMatrixWorld(),fe.makeTranslation(-Zc.x,-Zc.y,-Zc.z),B1.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),T._frustum.setFromProjectionMatrix(B1,W.coordinateSystem,W.reversedDepth)}if(T.map.isWebGLCubeRenderTarget)i.setRenderTarget(T.map,ge),i.clear();else{ge===0&&(i.setRenderTarget(T.map),i.clear());let W=T.getViewport(ge);o.set(r.x*W.x,r.y*W.y,r.x*W.z,r.y*W.w),X.viewport(o)}n=T.getFrustum(ge),v(u,M,j,k,$,this.type)}T.isPointLightShadow!==!0&&this.type===Cl&&b(T,M),T.needsUpdate=!1}f=this.type,d.needsUpdate=!1,i.setRenderTarget(R,P,B)};function b(_,u){let M=e.update(w);h.defines.VSM_SAMPLES!==_.blurSamples&&(h.defines.VSM_SAMPLES=_.blurSamples,x.defines.VSM_SAMPLES=_.blurSamples,h.needsUpdate=!0,x.needsUpdate=!0),_.mapPass===null?_.mapPass=new ds(s.x,s.y,{format:Io,type:rr}):(_.mapPass.width!==_.map.width||_.mapPass.height!==_.map.height)&&_.mapPass.setSize(_.map.width,_.map.height),h.uniforms.shadow_pass.value=_.map.depthTexture,h.uniforms.resolution.value.set(_.map.width,_.map.height),h.uniforms.radius.value=_.radius,i.setRenderTarget(_.mapPass),i.clear(),i.renderBufferDirect(u,null,M,h,w,null),x.uniforms.shadow_pass.value=_.mapPass.texture,x.uniforms.resolution.value.set(_.map.width,_.map.height),x.uniforms.radius.value=_.radius,i.setRenderTarget(_.map),i.clear(),i.renderBufferDirect(u,null,M,x,w,null)}function S(_,u,M,R){let P=null,B=M.isPointLight===!0?_.customDistanceMaterial:_.customDepthMaterial;if(B!==void 0)P=B;else if(P=M.isPointLight===!0?a:l,i.localClippingEnabled&&u.clipShadows===!0&&Array.isArray(u.clippingPlanes)&&u.clippingPlanes.length!==0||u.displacementMap&&u.displacementScale!==0||u.alphaMap&&u.alphaTest>0||u.map&&u.alphaTest>0||u.alphaToCoverage===!0){let X=P.uuid,N=u.uuid,G=c[X];G===void 0&&(G={},c[X]=G);let F=G[N];F===void 0&&(F=P.clone(),G[N]=F,u.addEventListener("dispose",A)),P=F}if(P.visible=u.visible,P.wireframe=u.wireframe,R===Cl?P.side=u.shadowSide!==null?u.shadowSide:u.side:P.side=u.shadowSide!==null?u.shadowSide:g[u.side],P.alphaMap=u.alphaMap,P.alphaTest=u.alphaToCoverage===!0?.5:u.alphaTest,P.map=u.map,P.clipShadows=u.clipShadows,P.clippingPlanes=u.clippingPlanes,P.clipIntersection=u.clipIntersection,P.displacementMap=u.displacementMap,P.displacementScale=u.displacementScale,P.displacementBias=u.displacementBias,P.wireframeLinewidth=u.wireframeLinewidth,P.linewidth=u.linewidth,M.isPointLight===!0&&P.isMeshDistanceMaterial===!0){let X=i.properties.get(P);X.light=M}return P}function v(_,u,M,R,P,B){if(_.visible===!1)return;if(_.layers.test(P)&&(_.isMesh||_.isLine||_.isPoints)&&(_.castShadow||_.receiveShadow&&B===Cl)&&(!_.frustumCulled||_.intersectsFrustum(n))){_.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,_.matrixWorld);let G=e.update(_),F=_.material;if(Array.isArray(F)){let k=G.groups;for(let T=0,V=k.length;T<V;T++){let O=k[T],D=F[O.materialIndex];if(D&&D.visible){let $=S(_,D,R,B);_.onBeforeShadow(i,_,u,M,G,$,O),i.renderBufferDirect(M,null,G,$,_,O),_.onAfterShadow(i,_,u,M,G,$,O)}}}else if(F.visible){let k=S(_,F,R,B);_.onBeforeShadow(i,_,u,M,G,k,null),i.renderBufferDirect(M,null,G,k,_,null),_.onAfterShadow(i,_,u,M,G,k,null)}}let N=_.children;for(let G=0,F=N.length;G<F;G++)v(N[G],u,M,R,P,B)}function A(_){_.target.removeEventListener("dispose",A);for(let M in c){let R=c[M],P=_.target.uuid;P in R&&(R[P].dispose(),delete R[P])}}}function lw(i,e){function t(){let z=!1,Ne=new ni,ze=null,it=new ni(0,0,0,0);return{setMask:function(ft){ze!==ft&&!z&&(i.colorMask(ft,ft,ft,ft),ze=ft)},setLocked:function(ft){z=ft},setClear:function(ft,lt,wt,Oe,qt){qt===!0&&(ft*=Oe,lt*=Oe,wt*=Oe),Ne.set(ft,lt,wt,Oe),it.equals(Ne)===!1&&(i.clearColor(ft,lt,wt,Oe),it.copy(Ne))},reset:function(){z=!1,ze=null,it.set(-1,0,0,0)}}}function n(){let z=!1,Ne=!1,ze=null,it=null,ft=null;return{setReversed:function(lt){if(Ne!==lt){let wt=e.get("EXT_clip_control");lt?wt.clipControlEXT(wt.LOWER_LEFT_EXT,wt.ZERO_TO_ONE_EXT):wt.clipControlEXT(wt.LOWER_LEFT_EXT,wt.NEGATIVE_ONE_TO_ONE_EXT),Ne=lt;let Oe=ft;ft=null,this.setClear(Oe)}},getReversed:function(){return Ne},setTest:function(lt){lt?U(i.DEPTH_TEST):re(i.DEPTH_TEST)},setMask:function(lt){ze!==lt&&!z&&(i.depthMask(lt),ze=lt)},setFunc:function(lt){if(Ne&&(lt=p1[lt]),it!==lt){switch(lt){case bh:i.depthFunc(i.NEVER);break;case Sh:i.depthFunc(i.ALWAYS);break;case Mh:i.depthFunc(i.LESS);break;case bl:i.depthFunc(i.LEQUAL);break;case wh:i.depthFunc(i.EQUAL);break;case Eh:i.depthFunc(i.GEQUAL);break;case Th:i.depthFunc(i.GREATER);break;case Ah:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}it=lt}},setLocked:function(lt){z=lt},setClear:function(lt){ft!==lt&&(ft=lt,Ne&&(lt=1-lt),i.clearDepth(lt))},reset:function(){z=!1,ze=null,it=null,ft=null,Ne=!1}}}function s(){let z=!1,Ne=null,ze=null,it=null,ft=null,lt=null,wt=null,Oe=null,qt=null;return{setTest:function(It){z||(It?U(i.STENCIL_TEST):re(i.STENCIL_TEST))},setMask:function(It){Ne!==It&&!z&&(i.stencilMask(It),Ne=It)},setFunc:function(It,et,ae){(ze!==It||it!==et||ft!==ae)&&(i.stencilFunc(It,et,ae),ze=It,it=et,ft=ae)},setOp:function(It,et,ae){(lt!==It||wt!==et||Oe!==ae)&&(i.stencilOp(It,et,ae),lt=It,wt=et,Oe=ae)},setLocked:function(It){z=It},setClear:function(It){qt!==It&&(i.clearStencil(It),qt=It)},reset:function(){z=!1,Ne=null,ze=null,it=null,ft=null,lt=null,wt=null,Oe=null,qt=null}}}let r=new t,o=new n,l=new s,a={},c=new WeakMap,m={},g={},h={},x=new WeakMap,y=[],w=null,d=!1,f=null,b=null,S=null,v=null,A=null,_=null,u=null,M=new Vn(0,0,0),R=0,P=!1,B=null,X=null,N=null,G=null,F=null,k=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),T=!1,V=0,O=i.getParameter(i.VERSION);O.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(O)[1]),T=V>=1):O.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),T=V>=2);let D=null,$={},ge=i.getParameter(i.SCISSOR_BOX),j=i.getParameter(i.VIEWPORT),W=new ni().fromArray(ge),fe=new ni().fromArray(j);function me(z,Ne,ze,it){let ft=new Uint8Array(4),lt=i.createTexture();i.bindTexture(z,lt),i.texParameteri(z,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(z,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let wt=0;wt<ze;wt++)z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY?i.texImage3D(Ne,0,i.RGBA,1,1,it,0,i.RGBA,i.UNSIGNED_BYTE,ft):i.texImage2D(Ne+wt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ft);return lt}let Re={};Re[i.TEXTURE_2D]=me(i.TEXTURE_2D,i.TEXTURE_2D,1),Re[i.TEXTURE_CUBE_MAP]=me(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Re[i.TEXTURE_2D_ARRAY]=me(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Re[i.TEXTURE_3D]=me(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),l.setClear(0),U(i.DEPTH_TEST),o.setFunc(bl),Ge(!1),Ce(Dp),U(i.CULL_FACE),He(ma);function U(z){m[z]!==!0&&(i.enable(z),m[z]=!0)}function re(z){m[z]!==!1&&(i.disable(z),m[z]=!1)}function le(z,Ne){return z===i.FRAMEBUFFER?h[i.DRAW_FRAMEBUFFER]===Ne&&h[i.READ_FRAMEBUFFER]===Ne?!1:(i.bindFramebuffer(i.FRAMEBUFFER,Ne),h[i.DRAW_FRAMEBUFFER]=Ne,h[i.READ_FRAMEBUFFER]=Ne,!0):h[z]===Ne?!1:(i.bindFramebuffer(z,Ne),h[z]=Ne,!0)}function se(z){return z===i.FRAMEBUFFER&&(z=i.DRAW_FRAMEBUFFER),h[z]||null}function be(z,Ne){let ze=y,it=!1;if(z){ze=x.get(Ne),ze===void 0&&(ze=[],x.set(Ne,ze));let ft=z.textures;if(ze.length!==ft.length||ze[0]!==i.COLOR_ATTACHMENT0){for(let lt=0,wt=ft.length;lt<wt;lt++)ze[lt]=i.COLOR_ATTACHMENT0+lt;ze.length=ft.length,it=!0}}else ze[0]!==i.BACK&&(ze[0]=i.BACK,it=!0);it&&i.drawBuffers(ze)}function Te(z){return w!==z?(i.useProgram(z),w=z,!0):!1}let Be={[ga]:i.FUNC_ADD,[Bg]:i.FUNC_SUBTRACT,[zg]:i.FUNC_REVERSE_SUBTRACT};Be[Hg]=i.MIN,Be[Vg]=i.MAX;let p={[Bc]:i.ZERO,[tf]:i.ONE,[nf]:i.SRC_COLOR,[Op]:i.SRC_ALPHA,[$g]:i.SRC_ALPHA_SATURATE,[Xg]:i.DST_COLOR,[Gg]:i.DST_ALPHA,[Wg]:i.ONE_MINUS_SRC_COLOR,[kp]:i.ONE_MINUS_SRC_ALPHA,[Yg]:i.ONE_MINUS_DST_COLOR,[qg]:i.ONE_MINUS_DST_ALPHA,[Jg]:i.CONSTANT_COLOR,[Zg]:i.ONE_MINUS_CONSTANT_COLOR,[Kg]:i.CONSTANT_ALPHA,[jg]:i.ONE_MINUS_CONSTANT_ALPHA};function He(z,Ne,ze,it,ft,lt,wt,Oe,qt,It){if(z===ma){d===!0&&(re(i.BLEND),d=!1);return}if(d===!1&&(U(i.BLEND),d=!0),z!==ef){if(z!==f||It!==P){if((b!==ga||A!==ga)&&(i.blendEquation(i.FUNC_ADD),b=ga,A=ga),It)switch(z){case Il:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Np:i.blendFunc(i.ONE,i.ONE);break;case Up:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Fp:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:dn("WebGLState: Invalid blending: ",z);break}else switch(z){case Il:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Np:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Up:dn("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Fp:dn("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:dn("WebGLState: Invalid blending: ",z);break}S=null,v=null,_=null,u=null,M.set(0,0,0),R=0,f=z,P=It}return}ft=ft||Ne,lt=lt||ze,wt=wt||it,(Ne!==b||ft!==A)&&(i.blendEquationSeparate(Be[Ne],Be[ft]),b=Ne,A=ft),(ze!==S||it!==v||lt!==_||wt!==u)&&(i.blendFuncSeparate(p[ze],p[it],p[lt],p[wt]),S=ze,v=it,_=lt,u=wt),(Oe.equals(M)===!1||qt!==R)&&(i.blendColor(Oe.r,Oe.g,Oe.b,qt),M.copy(Oe),R=qt),f=z,P=!1}function Lt(z,Ne){z.side===Er?re(i.CULL_FACE):U(i.CULL_FACE);let ze=z.side===qi;Ne&&(ze=!ze),Ge(ze),z.blending===Il&&z.transparent===!1?He(ma):He(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),o.setFunc(z.depthFunc),o.setTest(z.depthTest),o.setMask(z.depthWrite),r.setMask(z.colorWrite);let it=z.stencilWrite;l.setTest(it),it&&(l.setMask(z.stencilWriteMask),l.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),l.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),je(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?U(i.SAMPLE_ALPHA_TO_COVERAGE):re(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ge(z){B!==z&&(z?i.frontFace(i.CW):i.frontFace(i.CCW),B=z)}function Ce(z){z!==Fg?(U(i.CULL_FACE),z!==X&&(z===Dp?i.cullFace(i.BACK):z===Og?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):re(i.CULL_FACE),X=z}function st(z){z!==N&&(T&&i.lineWidth(z),N=z)}function je(z,Ne,ze){z?(U(i.POLYGON_OFFSET_FILL),(G!==Ne||F!==ze)&&(G=Ne,F=ze,o.getReversed()&&(Ne=-Ne,ze=-ze),i.polygonOffset(Ne,ze))):re(i.POLYGON_OFFSET_FILL)}function pt(z){z?U(i.SCISSOR_TEST):re(i.SCISSOR_TEST)}function Xe(z){z===void 0&&(z=i.TEXTURE0+k-1),D!==z&&(i.activeTexture(z),D=z)}function J(z,Ne,ze){ze===void 0&&(D===null?ze=i.TEXTURE0+k-1:ze=D);let it=$[ze];it===void 0&&(it={type:void 0,texture:void 0},$[ze]=it),(it.type!==z||it.texture!==Ne)&&(D!==ze&&(i.activeTexture(ze),D=ze),i.bindTexture(z,Ne||Re[z]),it.type=z,it.texture=Ne)}function _e(){let z=$[D];z!==void 0&&z.type!==void 0&&(i.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function Qe(){try{i.compressedTexImage2D(...arguments)}catch(z){dn("WebGLState:",z)}}function bt(){try{i.compressedTexImage3D(...arguments)}catch(z){dn("WebGLState:",z)}}function oe(){try{i.texSubImage2D(...arguments)}catch(z){dn("WebGLState:",z)}}function Le(){try{i.texSubImage3D(...arguments)}catch(z){dn("WebGLState:",z)}}function he(){try{i.compressedTexSubImage2D(...arguments)}catch(z){dn("WebGLState:",z)}}function Ie(){try{i.compressedTexSubImage3D(...arguments)}catch(z){dn("WebGLState:",z)}}function L(){try{i.texStorage2D(...arguments)}catch(z){dn("WebGLState:",z)}}function C(){try{i.texStorage3D(...arguments)}catch(z){dn("WebGLState:",z)}}function K(){try{i.texImage2D(...arguments)}catch(z){dn("WebGLState:",z)}}function pe(){try{i.texImage3D(...arguments)}catch(z){dn("WebGLState:",z)}}function ve(z){return g[z]!==void 0?g[z]:i.getParameter(z)}function Ve(z,Ne){g[z]!==Ne&&(i.pixelStorei(z,Ne),g[z]=Ne)}function Ke(z){W.equals(z)===!1&&(i.scissor(z.x,z.y,z.z,z.w),W.copy(z))}function Se(z){fe.equals(z)===!1&&(i.viewport(z.x,z.y,z.z,z.w),fe.copy(z))}function we(z,Ne){let ze=c.get(Ne);ze===void 0&&(ze=new WeakMap,c.set(Ne,ze));let it=ze.get(z);it===void 0&&(it=i.getUniformBlockIndex(Ne,z.name),i.uniformBlockBinding(Ne,it,it),ze.set(z,it))}function ot(z,Ne,ze){let ft=c.get(Ne).get(z);a[ft]!==ze&&(i.bindBufferBase(i.UNIFORM_BUFFER,ft,ze),a[ft]=ze)}function Ct(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),m={},g={},D=null,$={},h={},a={},x=new WeakMap,y=[],w=null,d=!1,f=null,b=null,S=null,v=null,A=null,_=null,u=null,M=new Vn(0,0,0),R=0,P=!1,B=null,X=null,N=null,G=null,F=null,W.set(0,0,i.canvas.width,i.canvas.height),fe.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),l.reset()}return{buffers:{color:r,depth:o,stencil:l},enable:U,disable:re,bindFramebuffer:le,getBoundFramebuffer:se,drawBuffers:be,useProgram:Te,setBlending:He,setMaterial:Lt,setFlipSided:Ge,setCullFace:Ce,setLineWidth:st,setPolygonOffset:je,setScissorTest:pt,activeTexture:Xe,bindTexture:J,unbindTexture:_e,compressedTexImage2D:Qe,compressedTexImage3D:bt,texImage2D:K,texImage3D:pe,pixelStorei:Ve,getParameter:ve,updateUBOMapping:we,uniformBlockBinding:ot,texStorage2D:L,texStorage3D:C,texSubImage2D:oe,texSubImage3D:Le,compressedTexSubImage2D:he,compressedTexSubImage3D:Ie,scissor:Ke,viewport:Se,reset:Ct}}function cw(i,e,t,n,s,r,o){let l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,a=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new wn,m=new WeakMap,g=new Set,h,x=new WeakMap,y=new Set,w=new FinalizationRegistry(L=>y.delete(L)),d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(L,C){return d?new OffscreenCanvas(L,C):Sl("canvas")}function b(L,C,K){let pe=1,ve=Ie(L);if((ve.width>K||ve.height>K)&&(pe=K/Math.max(ve.width,ve.height)),pe<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let Ve=Math.floor(pe*ve.width),Ke=Math.floor(pe*ve.height);h===void 0&&(h=f(Ve,Ke));let Se=C?f(Ve,Ke):h;return Se.width=Ve,Se.height=Ke,Se.getContext("2d").drawImage(L,0,0,Ve,Ke),gn("WebGLRenderer: Texture has been resized from ("+ve.width+"x"+ve.height+") to ("+Ve+"x"+Ke+")."),Se}else return"data"in L&&gn("WebGLRenderer: Image in DataTexture is too big ("+ve.width+"x"+ve.height+")."),L;return L}function S(L){return L.type===Us&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:L.generateMipmaps}function v(L){i.generateMipmap(L)}function A(L){return L.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?i.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function _(L,C,K,pe,ve,Ve=!1){if(L!==null){if(i[L]!==void 0)return i[L];gn("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let Ke;pe&&(Ke=e.get("EXT_texture_norm16"),Ke||gn("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Se=C;if(C===i.RED&&(K===i.FLOAT&&(Se=i.R32F),K===i.HALF_FLOAT&&(Se=i.R16F),K===i.UNSIGNED_BYTE&&(Se=i.R8),K===i.UNSIGNED_SHORT&&Ke&&(Se=Ke.R16_EXT),K===i.SHORT&&Ke&&(Se=Ke.R16_SNORM_EXT)),C===i.RED_INTEGER&&(K===i.UNSIGNED_BYTE&&(Se=i.R8UI),K===i.UNSIGNED_SHORT&&(Se=i.R16UI),K===i.UNSIGNED_INT&&(Se=i.R32UI),K===i.BYTE&&(Se=i.R8I),K===i.SHORT&&(Se=i.R16I),K===i.INT&&(Se=i.R32I)),C===i.RG&&(K===i.FLOAT&&(Se=i.RG32F),K===i.HALF_FLOAT&&(Se=i.RG16F),K===i.UNSIGNED_BYTE&&(Se=i.RG8),K===i.UNSIGNED_SHORT&&Ke&&(Se=Ke.RG16_EXT),K===i.SHORT&&Ke&&(Se=Ke.RG16_SNORM_EXT)),C===i.RG_INTEGER&&(K===i.UNSIGNED_BYTE&&(Se=i.RG8UI),K===i.UNSIGNED_SHORT&&(Se=i.RG16UI),K===i.UNSIGNED_INT&&(Se=i.RG32UI),K===i.BYTE&&(Se=i.RG8I),K===i.SHORT&&(Se=i.RG16I),K===i.INT&&(Se=i.RG32I)),C===i.RGB_INTEGER&&(K===i.UNSIGNED_BYTE&&(Se=i.RGB8UI),K===i.UNSIGNED_SHORT&&(Se=i.RGB16UI),K===i.UNSIGNED_INT&&(Se=i.RGB32UI),K===i.BYTE&&(Se=i.RGB8I),K===i.SHORT&&(Se=i.RGB16I),K===i.INT&&(Se=i.RGB32I)),C===i.RGBA_INTEGER&&(K===i.UNSIGNED_BYTE&&(Se=i.RGBA8UI),K===i.UNSIGNED_SHORT&&(Se=i.RGBA16UI),K===i.UNSIGNED_INT&&(Se=i.RGBA32UI),K===i.BYTE&&(Se=i.RGBA8I),K===i.SHORT&&(Se=i.RGBA16I),K===i.INT&&(Se=i.RGBA32I)),C===i.RGB&&(K===i.UNSIGNED_SHORT&&Ke&&(Se=Ke.RGB16_EXT),K===i.SHORT&&Ke&&(Se=Ke.RGB16_SNORM_EXT),K===i.UNSIGNED_INT_5_9_9_9_REV&&(Se=i.RGB9_E5),K===i.UNSIGNED_INT_10F_11F_11F_REV&&(Se=i.R11F_G11F_B10F)),C===i.RGBA){let we=Ve?bc:Nn.getTransfer(ve);K===i.FLOAT&&(Se=i.RGBA32F),K===i.HALF_FLOAT&&(Se=i.RGBA16F),K===i.UNSIGNED_BYTE&&(Se=we===ei?i.SRGB8_ALPHA8:i.RGBA8),K===i.UNSIGNED_SHORT&&Ke&&(Se=Ke.RGBA16_EXT),K===i.SHORT&&Ke&&(Se=Ke.RGBA16_SNORM_EXT),K===i.UNSIGNED_SHORT_4_4_4_4&&(Se=i.RGBA4),K===i.UNSIGNED_SHORT_5_5_5_1&&(Se=i.RGB5_A1)}return(Se===i.R16F||Se===i.R32F||Se===i.RG16F||Se===i.RG32F||Se===i.RGBA16F||Se===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Se}function u(L,C){let K;return L?C===null||C===sr||C===xa?K=i.DEPTH24_STENCIL8:C===Us?K=i.DEPTH32F_STENCIL8:C===Pl&&(K=i.DEPTH24_STENCIL8,gn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===sr||C===xa?K=i.DEPTH_COMPONENT24:C===Us?K=i.DEPTH_COMPONENT32F:C===Pl&&(K=i.DEPTH_COMPONENT16),K}function M(L,C){return S(L)===!0||L.isFramebufferTexture&&L.minFilter!==ai&&L.minFilter!==wi?Math.log2(Math.max(C.width,C.height))+1:L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?C.mipmaps.length:1}function R(L){let C=new WeakRef(L);n.get(L).__ref=C,y.add(C),w.register(L,C,C)}function P(L){let C=n.get(L).__ref;C!==void 0&&(y.delete(C),w.unregister(C))}function B(L){N(L.target)}function X(L){G(L.target)}function N(L){L.removeEventListener("dispose",B),P(L),k(L),L.isVideoTexture&&m.delete(L),L.isHTMLTexture&&g.delete(L)}function G(L){L.removeEventListener("dispose",X),P(L),V(L)}function F(){for(let L of y){let C=L.deref();C!==void 0&&(C.isRenderTarget===!0?G(C):N(C))}y.clear(),g.clear()}function k(L){let C=n.get(L);if(C.__webglInit===void 0)return;let K=L.source,pe=x.get(K);if(pe){let ve=pe[C.__cacheKey];ve.usedTimes--,ve.usedTimes===0&&T(L),Object.keys(pe).length===0&&x.delete(K)}n.remove(L)}function T(L){let C=n.get(L);i.deleteTexture(C.__webglTexture);let K=L.source,pe=x.get(K);delete pe[C.__cacheKey],o.memory.textures--}function V(L){let C=n.get(L);C.__depthDisposeCallback&&C.__depthDisposeCallback();let K=L.depthTexture;if(K&&K.renderTarget===L&&N(K),L.isWebGLCubeRenderTarget)for(let ve=0;ve<6;ve++){if(Array.isArray(C.__webglFramebuffer[ve]))for(let Ve=0;Ve<C.__webglFramebuffer[ve].length;Ve++)i.deleteFramebuffer(C.__webglFramebuffer[ve][Ve]);else i.deleteFramebuffer(C.__webglFramebuffer[ve]);C.__webglDepthbuffer&&i.deleteRenderbuffer(C.__webglDepthbuffer[ve])}else{if(Array.isArray(C.__webglFramebuffer))for(let ve=0;ve<C.__webglFramebuffer.length;ve++)i.deleteFramebuffer(C.__webglFramebuffer[ve]);else i.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&i.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&i.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let ve=0;ve<C.__webglColorRenderbuffer.length;ve++)C.__webglColorRenderbuffer[ve]&&i.deleteRenderbuffer(C.__webglColorRenderbuffer[ve]);C.__webglDepthRenderbuffer&&i.deleteRenderbuffer(C.__webglDepthRenderbuffer)}let pe=L.textures;for(let ve=0,Ve=pe.length;ve<Ve;ve++){let Ke=n.get(pe[ve]);Ke.__webglTexture&&(i.deleteTexture(Ke.__webglTexture),o.memory.textures--),n.remove(pe[ve])}n.remove(L)}let O=0;function D(){O=0}function $(){return O}function ge(L){O=L}function j(){let L=O;return L>=s.maxTextures&&gn("WebGLTextures: Trying to use "+(L+1)+" texture units while this GPU supports only "+s.maxTextures),O+=1,L}function W(L){let C=[];return C.push(L.wrapS),C.push(L.wrapT),C.push(L.wrapR||0),C.push(L.magFilter),C.push(L.minFilter),C.push(L.anisotropy),C.push(L.internalFormat),C.push(L.format),C.push(L.type),C.push(L.generateMipmaps),C.push(L.mipmapsAutoUpdate),C.push(L.premultiplyAlpha),C.push(L.flipY),C.push(L.unpackAlignment),C.push(L.colorSpace),C.join()}function fe(L,C){let K=n.get(L);if(L.isVideoTexture&&Le(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&K.__version!==L.version){let pe=L.image;if(pe===null)gn("WebGLRenderer: Texture marked for update but no image data found.");else if(pe.complete===!1)gn("WebGLRenderer: Texture marked for update but image is incomplete");else{He(K,L,C);return}}else L.isExternalTexture&&(K.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,K.__webglTexture,i.TEXTURE0+C)}function me(L,C){let K=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&K.__version!==L.version){He(K,L,C);return}else L.isExternalTexture&&(K.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,K.__webglTexture,i.TEXTURE0+C)}function Re(L,C){let K=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&K.__version!==L.version){He(K,L,C);return}t.bindTexture(i.TEXTURE_3D,K.__webglTexture,i.TEXTURE0+C)}function U(L,C){let K=n.get(L);if(L.version>0&&K.__version!==L.version){Lt(K,L,C);return}t.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture,i.TEXTURE0+C)}let re={[Mo]:i.REPEAT,[vr]:i.CLAMP_TO_EDGE,[Rh]:i.MIRRORED_REPEAT},le={[ai]:i.NEAREST,[sf]:i.NEAREST_MIPMAP_NEAREST,[$p]:i.NEAREST_MIPMAP_LINEAR,[wi]:i.LINEAR,[t1]:i.LINEAR_MIPMAP_NEAREST,[Ar]:i.LINEAR_MIPMAP_LINEAR},se={[r1]:i.NEVER,[s0]:i.ALWAYS,[o1]:i.LESS,[n0]:i.LEQUAL,[a1]:i.EQUAL,[i0]:i.GEQUAL,[l1]:i.GREATER,[c1]:i.NOTEQUAL};function be(L,C){let K=C.magFilter,pe=C.minFilter;if(C.type===Us&&C.format!==br&&C.format!==Rr&&e.has("OES_texture_float_linear")===!1&&((K!==ai||pe!==ai&&pe!==sf)&&_r("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),K=ai,pe=pe!==ai&&pe!==wi&&C.mipmaps.length>0?sf:ai),i.texParameteri(L,i.TEXTURE_WRAP_S,re[C.wrapS]),i.texParameteri(L,i.TEXTURE_WRAP_T,re[C.wrapT]),(L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY)&&i.texParameteri(L,i.TEXTURE_WRAP_R,re[C.wrapR]),i.texParameteri(L,i.TEXTURE_MAG_FILTER,le[K]),i.texParameteri(L,i.TEXTURE_MIN_FILTER,le[pe]),C.compareFunction&&(i.texParameteri(L,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(L,i.TEXTURE_COMPARE_FUNC,se[C.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===ai||C.minFilter!==$p&&C.minFilter!==Ar||C.type===Us&&e.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||n.get(C).__currentAnisotropy){let ve=e.get("EXT_texture_filter_anisotropic");i.texParameterf(L,ve.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,s.getMaxAnisotropy())),n.get(C).__currentAnisotropy=C.anisotropy}}}function Te(L,C){let K=!1;L.__webglInit===void 0&&(L.__webglInit=!0,C.addEventListener("dispose",B),R(C));let pe=C.source,ve=x.get(pe);ve===void 0&&(ve={},x.set(pe,ve));let Ve=W(C);if(Ve!==L.__cacheKey){ve[Ve]===void 0&&(ve[Ve]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,K=!0),ve[Ve].usedTimes++;let Ke=ve[L.__cacheKey];Ke!==void 0&&(ve[L.__cacheKey].usedTimes--,Ke.usedTimes===0&&T(C)),L.__cacheKey=Ve,L.__webglTexture=ve[Ve].texture}return K}function Be(L,C,K){return Math.floor(Math.floor(L/K)/C)}function p(L,C,K,pe){let Ve=L.updateRanges;if(Ve.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,C.width,C.height,K,pe,C.data);else{Ve.sort((Ct,z)=>Ct.start-z.start);let Ke=0;for(let Ct=1;Ct<Ve.length;Ct++){let z=Ve[Ke],Ne=Ve[Ct],ze=z.start+z.count,it=Be(Ne.start,C.width,4),ft=Be(z.start,C.width,4);Ne.start<=ze+1&&it===ft&&Be(Ne.start+Ne.count-1,C.width,4)===it?z.count=Math.max(z.count,Ne.start+Ne.count-z.start):(++Ke,Ve[Ke]=Ne)}Ve.length=Ke+1;let Se=t.getParameter(i.UNPACK_ROW_LENGTH),we=t.getParameter(i.UNPACK_SKIP_PIXELS),ot=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,C.width);for(let Ct=0,z=Ve.length;Ct<z;Ct++){let Ne=Ve[Ct],ze=Math.floor(Ne.start/4),it=Math.ceil(Ne.count/4),ft=ze%C.width,lt=Math.floor(ze/C.width),wt=it,Oe=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,ft),t.pixelStorei(i.UNPACK_SKIP_ROWS,lt),t.texSubImage2D(i.TEXTURE_2D,0,ft,lt,wt,Oe,K,pe,C.data)}L.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,Se),t.pixelStorei(i.UNPACK_SKIP_PIXELS,we),t.pixelStorei(i.UNPACK_SKIP_ROWS,ot)}}function He(L,C,K){let pe=i.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(pe=i.TEXTURE_2D_ARRAY),C.isData3DTexture&&(pe=i.TEXTURE_3D);let ve=Te(L,C),Ve=C.source;t.bindTexture(pe,L.__webglTexture,i.TEXTURE0+K);let Ke=n.get(Ve);if(Ve.version!==Ke.__version||ve===!0){if(t.activeTexture(i.TEXTURE0+K),(typeof ImageBitmap<"u"&&C.image instanceof ImageBitmap)===!1){let Oe=Nn.getPrimaries(Nn.workingColorSpace),qt=C.colorSpace===so?null:Nn.getPrimaries(C.colorSpace),It=C.colorSpace===so||Oe===qt?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,C.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,It)}t.pixelStorei(i.UNPACK_ALIGNMENT,C.unpackAlignment);let we=b(C.image,!1,s.maxTextureSize);we=he(C,we);let ot=r.convert(C.format,C.colorSpace),Ct=r.convert(C.type),z=_(C.internalFormat,ot,Ct,C.normalized,C.colorSpace,C.isVideoTexture);be(pe,C);let Ne,ze=C.mipmaps,it=C.isVideoTexture!==!0,ft=Ke.__version===void 0||ve===!0,lt=Ve.dataReady,wt=M(C,we);if(C.isDepthTexture)z=u(C.format===Rr,C.type),ft&&(it?t.texStorage2D(i.TEXTURE_2D,1,z,we.width,we.height):t.texImage2D(i.TEXTURE_2D,0,z,we.width,we.height,0,ot,Ct,null));else if(C.isDataTexture)if(ze.length>0){it&&ft&&t.texStorage2D(i.TEXTURE_2D,wt,z,ze[0].width,ze[0].height);for(let Oe=0,qt=ze.length;Oe<qt;Oe++)Ne=ze[Oe],it?lt&&t.texSubImage2D(i.TEXTURE_2D,Oe,0,0,Ne.width,Ne.height,ot,Ct,Ne.data):t.texImage2D(i.TEXTURE_2D,Oe,z,Ne.width,Ne.height,0,ot,Ct,Ne.data);C.generateMipmaps=!1}else it?(ft&&t.texStorage2D(i.TEXTURE_2D,wt,z,we.width,we.height),lt&&p(C,we,ot,Ct)):t.texImage2D(i.TEXTURE_2D,0,z,we.width,we.height,0,ot,Ct,we.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){it&&ft&&t.texStorage3D(i.TEXTURE_2D_ARRAY,wt,z,ze[0].width,ze[0].height,we.depth);for(let Oe=0,qt=ze.length;Oe<qt;Oe++)if(Ne=ze[Oe],C.format!==ps)if(ot!==null)if(it){if(lt)if(C.layerUpdates.size>0){let It=h0(Ne.width,Ne.height,C.format,C.type);for(let et of C.layerUpdates){let ae=Ne.data.subarray(et*It/Ne.data.BYTES_PER_ELEMENT,(et+1)*It/Ne.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Oe,0,0,et,Ne.width,Ne.height,1,ot,ae)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Oe,0,0,0,Ne.width,Ne.height,we.depth,ot,Ne.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Oe,z,Ne.width,Ne.height,we.depth,0,Ne.data,0,0);else gn("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else it?lt&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Oe,0,0,0,Ne.width,Ne.height,we.depth,ot,Ct,Ne.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Oe,z,Ne.width,Ne.height,we.depth,0,ot,Ct,Ne.data);C.layerUpdates.size>0&&C.clearLayerUpdates()}else{it&&ft&&t.texStorage2D(i.TEXTURE_2D,wt,z,ze[0].width,ze[0].height);for(let Oe=0,qt=ze.length;Oe<qt;Oe++)Ne=ze[Oe],C.format!==ps?ot!==null?it?lt&&t.compressedTexSubImage2D(i.TEXTURE_2D,Oe,0,0,Ne.width,Ne.height,ot,Ne.data):t.compressedTexImage2D(i.TEXTURE_2D,Oe,z,Ne.width,Ne.height,0,Ne.data):gn("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):it?lt&&t.texSubImage2D(i.TEXTURE_2D,Oe,0,0,Ne.width,Ne.height,ot,Ct,Ne.data):t.texImage2D(i.TEXTURE_2D,Oe,z,Ne.width,Ne.height,0,ot,Ct,Ne.data)}else if(C.isDataArrayTexture)if(it){if(ft&&t.texStorage3D(i.TEXTURE_2D_ARRAY,wt,z,we.width,we.height,we.depth),lt)if(C.layerUpdates.size>0){let Oe=h0(we.width,we.height,C.format,C.type);for(let qt of C.layerUpdates){let It=we.data.subarray(qt*Oe/we.data.BYTES_PER_ELEMENT,(qt+1)*Oe/we.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,qt,we.width,we.height,1,ot,Ct,It)}C.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,we.width,we.height,we.depth,ot,Ct,we.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,z,we.width,we.height,we.depth,0,ot,Ct,we.data);else if(C.isData3DTexture)it?(ft&&t.texStorage3D(i.TEXTURE_3D,wt,z,we.width,we.height,we.depth),lt&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,we.width,we.height,we.depth,ot,Ct,we.data)):t.texImage3D(i.TEXTURE_3D,0,z,we.width,we.height,we.depth,0,ot,Ct,we.data);else if(C.isFramebufferTexture){if(ft)if(it)t.texStorage2D(i.TEXTURE_2D,wt,z,we.width,we.height);else{let Oe=we.width,qt=we.height;for(let It=0;It<wt;It++)t.texImage2D(i.TEXTURE_2D,It,z,Oe,qt,0,ot,Ct,null),Oe>>=1,qt>>=1}}else if(C.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let Oe=i.canvas;if(Oe.getAttribute("content")!=="drawable"&&Oe.setAttribute("content","drawable"),we.hasAttribute("drawable")||we.setAttribute("drawable",""),we.parentNode!==Oe){Oe.appendChild(we),g.add(C),Oe.onpaint=ae=>{let Ae=ae.changedElements;for(let Me of g)Ae.includes(Me.image)&&(Me.needsUpdate=!0)},Oe.requestPaint();return}let qt;try{qt=Oe.getElementImageDefaultSize(we)}catch(ae){if(ae.name!=="InvalidStateError")throw ae;Oe.requestPaint();return}let It=Math.ceil(qt.width),et=Math.ceil(qt.height);if(It===0||et===0)return;(ft||L.__width!==It||L.__height!==et)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,It,et,0,i.RGBA,i.UNSIGNED_BYTE,null),L.__width=It,L.__height=et),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,we,{width:It,height:et}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ze.length>0){if(it&&ft){let Oe=Ie(ze[0]);t.texStorage2D(i.TEXTURE_2D,wt,z,Oe.width,Oe.height)}for(let Oe=0,qt=ze.length;Oe<qt;Oe++)Ne=ze[Oe],it?lt&&t.texSubImage2D(i.TEXTURE_2D,Oe,0,0,ot,Ct,Ne):t.texImage2D(i.TEXTURE_2D,Oe,z,ot,Ct,Ne);C.generateMipmaps=!1}else if(it){if(ft){let Oe=Ie(we);t.texStorage2D(i.TEXTURE_2D,wt,z,Oe.width,Oe.height)}lt&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ot,Ct,we)}else t.texImage2D(i.TEXTURE_2D,0,z,ot,Ct,we);S(C)&&C.mipmapsAutoUpdate===!0&&v(pe),Ke.__version=Ve.version,C.onUpdate&&C.onUpdate(C)}L.__version=C.version}function Lt(L,C,K){if(C.image.length!==6)return;let pe=Te(L,C),ve=C.source;t.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+K);let Ve=n.get(ve);if(ve.version!==Ve.__version||pe===!0){t.activeTexture(i.TEXTURE0+K);let Ke=Nn.getPrimaries(Nn.workingColorSpace),Se=C.colorSpace===so?null:Nn.getPrimaries(C.colorSpace),we=C.colorSpace===so||Ke===Se?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,C.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,C.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,we);let ot=C.isCompressedTexture||C.image[0].isCompressedTexture,Ct=C.image[0]&&C.image[0].isDataTexture,z=[];for(let et=0;et<6;et++)!ot&&!Ct?z[et]=b(C.image[et],!0,s.maxCubemapSize):z[et]=Ct?C.image[et].image:C.image[et],z[et]=he(C,z[et]);let Ne=z[0],ze=r.convert(C.format,C.colorSpace),it=r.convert(C.type),ft=_(C.internalFormat,ze,it,C.normalized,C.colorSpace),lt=C.isVideoTexture!==!0,wt=Ve.__version===void 0||pe===!0,Oe=ve.dataReady,qt=M(C,Ne);be(i.TEXTURE_CUBE_MAP,C);let It;if(C.isDepthTexture){if(ft=u(C.format===Rr,C.type),wt)if(lt)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,ft,Ne.width,Ne.height);else for(let et=0;et<6;et++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,ft,Ne.width,Ne.height,0,ze,it,null)}else if(ot){lt&&wt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,qt,ft,Ne.width,Ne.height);for(let et=0;et<6;et++){It=z[et].mipmaps;for(let ae=0;ae<It.length;ae++){let Ae=It[ae];C.format!==ps?ze!==null?lt?Oe&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,ae,0,0,Ae.width,Ae.height,ze,Ae.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,ae,ft,Ae.width,Ae.height,0,Ae.data):gn("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):lt?Oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,ae,0,0,Ae.width,Ae.height,ze,it,Ae.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,ae,ft,Ae.width,Ae.height,0,ze,it,Ae.data)}}}else{if(It=C.mipmaps,lt&&wt){It.length>0&&qt++;let et=Ie(z[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,qt,ft,et.width,et.height)}for(let et=0;et<6;et++)if(Ct){lt?Oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,z[et].width,z[et].height,ze,it,z[et].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,ft,z[et].width,z[et].height,0,ze,it,z[et].data);for(let ae=0;ae<It.length;ae++){let Me=It[ae].image[et].image;lt?Oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,ae+1,0,0,Me.width,Me.height,ze,it,Me.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,ae+1,ft,Me.width,Me.height,0,ze,it,Me.data)}}else{lt?Oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,ze,it,z[et]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,ft,ze,it,z[et]);for(let ae=0;ae<It.length;ae++){let Ae=It[ae];lt?Oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,ae+1,0,0,ze,it,Ae.image[et]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,ae+1,ft,ze,it,Ae.image[et])}}}S(C)&&C.mipmapsAutoUpdate===!0&&v(i.TEXTURE_CUBE_MAP),Ve.__version=ve.version,C.onUpdate&&C.onUpdate(C)}L.__version=C.version}function Ge(L,C,K,pe,ve,Ve){let Ke=r.convert(K.format,K.colorSpace),Se=r.convert(K.type),we=_(K.internalFormat,Ke,Se,K.normalized,K.colorSpace),ot=n.get(C),Ct=n.get(K);if(Ct.__renderTarget=C,!ot.__hasExternalTextures){let z=Math.max(1,C.width>>Ve),Ne=Math.max(1,C.height>>Ve);ve===i.TEXTURE_3D||ve===i.TEXTURE_2D_ARRAY?t.texImage3D(ve,Ve,we,z,Ne,C.depth,0,Ke,Se,null):t.texImage2D(ve,Ve,we,z,Ne,0,Ke,Se,null)}t.bindFramebuffer(i.FRAMEBUFFER,L),oe(C)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,pe,ve,Ct.__webglTexture,0,bt(C)):(ve===i.TEXTURE_2D||ve>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ve<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,pe,ve,Ct.__webglTexture,Ve),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ce(L,C,K){if(i.bindRenderbuffer(i.RENDERBUFFER,L),C.depthBuffer){let pe=C.depthTexture,ve=pe&&pe.isDepthTexture?pe.type:null,Ve=u(C.stencilBuffer,ve),Ke=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;oe(C)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,bt(C),Ve,C.width,C.height):K?i.renderbufferStorageMultisample(i.RENDERBUFFER,bt(C),Ve,C.width,C.height):i.renderbufferStorage(i.RENDERBUFFER,Ve,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ke,i.RENDERBUFFER,L)}else{let pe=C.textures;for(let ve=0;ve<pe.length;ve++){let Ve=pe[ve],Ke=r.convert(Ve.format,Ve.colorSpace),Se=r.convert(Ve.type),we=_(Ve.internalFormat,Ke,Se,Ve.normalized,Ve.colorSpace);oe(C)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,bt(C),we,C.width,C.height):K?i.renderbufferStorageMultisample(i.RENDERBUFFER,bt(C),we,C.width,C.height):i.renderbufferStorage(i.RENDERBUFFER,we,C.width,C.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function st(L,C,K){let pe=C.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,L),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ve=n.get(C.depthTexture);ve.__renderTarget=C;let Ve=pe?C.depthTexture.image[0]:C.depthTexture.image;(!ve.__webglTexture||Ve.width!==C.width||Ve.height!==C.height)&&(Ve.width=C.width,Ve.height=C.height,C.depthTexture.needsUpdate=!0),pe?U(C.depthTexture,0):fe(C.depthTexture,0);let Ke=ve.__webglTexture,Se=bt(C),we=pe?i.TEXTURE_CUBE_MAP_POSITIVE_X+K:i.TEXTURE_2D,ot=C.depthTexture.format===Rr?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(C.depthTexture.format===br)oe(C)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ot,we,Ke,0,Se):i.framebufferTexture2D(i.FRAMEBUFFER,ot,we,Ke,0);else if(C.depthTexture.format===Rr)oe(C)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ot,we,Ke,0,Se):i.framebufferTexture2D(i.FRAMEBUFFER,ot,we,Ke,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function je(L){let C=n.get(L),K=L.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==L.depthTexture){let pe=L.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),pe){let ve=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,pe.removeEventListener("dispose",ve)};pe.addEventListener("dispose",ve),C.__depthDisposeCallback=ve}C.__boundDepthTexture=pe}if(L.depthTexture&&!C.__autoAllocateDepthBuffer)if(K)for(let pe=0;pe<6;pe++)st(C.__webglFramebuffer[pe],L,pe);else L.texture.mipmaps.length>0?st(C.__webglFramebuffer[0],L,0):st(C.__webglFramebuffer,L,0);else if(K){C.__webglDepthbuffer=[];for(let pe=0;pe<6;pe++)if(t.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer[pe]),C.__webglDepthbuffer[pe]===void 0)C.__webglDepthbuffer[pe]=i.createRenderbuffer(),Ce(C.__webglDepthbuffer[pe],L,!1);else{let ve=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ve=C.__webglDepthbuffer[pe];i.bindRenderbuffer(i.RENDERBUFFER,Ve),i.framebufferRenderbuffer(i.FRAMEBUFFER,ve,i.RENDERBUFFER,Ve)}}else if(L.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=i.createRenderbuffer(),Ce(C.__webglDepthbuffer,L,!1);else{let ve=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ve=C.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Ve),i.framebufferRenderbuffer(i.FRAMEBUFFER,ve,i.RENDERBUFFER,Ve)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function pt(L,C,K){let pe=n.get(L);C!==void 0&&Ge(pe.__webglFramebuffer,L,L.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),K!==void 0&&je(L)}function Xe(L){let C=L.texture,K=n.get(L),pe=n.get(C);L.addEventListener("dispose",X),R(L);let ve=L.textures,Ve=L.isWebGLCubeRenderTarget===!0,Ke=ve.length>1;if(Ke||(pe.__webglTexture===void 0&&(pe.__webglTexture=i.createTexture()),pe.__version=C.version,o.memory.textures++),Ve){K.__webglFramebuffer=[];for(let Se=0;Se<6;Se++)if(C.mipmaps.length>0){K.__webglFramebuffer[Se]=[];for(let we=0;we<C.mipmaps.length;we++)K.__webglFramebuffer[Se][we]=i.createFramebuffer()}else K.__webglFramebuffer[Se]=i.createFramebuffer()}else{if(C.mipmaps.length>0){K.__webglFramebuffer=[];for(let Se=0;Se<C.mipmaps.length;Se++)K.__webglFramebuffer[Se]=i.createFramebuffer()}else K.__webglFramebuffer=i.createFramebuffer();if(Ke)for(let Se=0,we=ve.length;Se<we;Se++){let ot=n.get(ve[Se]);ot.__webglTexture===void 0&&(ot.__webglTexture=i.createTexture(),o.memory.textures++)}if(L.samples>0&&oe(L)===!1){K.__webglMultisampledFramebuffer=i.createFramebuffer(),K.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,K.__webglMultisampledFramebuffer);for(let Se=0;Se<ve.length;Se++){let we=ve[Se];K.__webglColorRenderbuffer[Se]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,K.__webglColorRenderbuffer[Se]);let ot=r.convert(we.format,we.colorSpace),Ct=r.convert(we.type),z=_(we.internalFormat,ot,Ct,we.normalized,we.colorSpace,L.isXRRenderTarget===!0),Ne=bt(L);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ne,z,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Se,i.RENDERBUFFER,K.__webglColorRenderbuffer[Se])}i.bindRenderbuffer(i.RENDERBUFFER,null),L.depthBuffer&&(K.__webglDepthRenderbuffer=i.createRenderbuffer(),Ce(K.__webglDepthRenderbuffer,L,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Ve){t.bindTexture(i.TEXTURE_CUBE_MAP,pe.__webglTexture),be(i.TEXTURE_CUBE_MAP,C);for(let Se=0;Se<6;Se++)if(C.mipmaps.length>0)for(let we=0;we<C.mipmaps.length;we++)Ge(K.__webglFramebuffer[Se][we],L,C,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,we);else Ge(K.__webglFramebuffer[Se],L,C,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0);S(C)?v(i.TEXTURE_CUBE_MAP):C.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,C.mipmaps.length-1),t.unbindTexture()}else if(Ke){for(let Se=0,we=ve.length;Se<we;Se++){let ot=ve[Se],Ct=n.get(ot),z=i.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(z=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(z,Ct.__webglTexture),be(z,ot),Ge(K.__webglFramebuffer,L,ot,i.COLOR_ATTACHMENT0+Se,z,0),S(ot)&&v(z)}t.unbindTexture()}else{let Se=i.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(Se=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Se,pe.__webglTexture),be(Se,C),C.mipmaps.length>0)for(let we=0;we<C.mipmaps.length;we++)Ge(K.__webglFramebuffer[we],L,C,i.COLOR_ATTACHMENT0,Se,we);else Ge(K.__webglFramebuffer,L,C,i.COLOR_ATTACHMENT0,Se,0);S(C)?v(Se):C.mipmaps.length>0&&i.texParameteri(Se,i.TEXTURE_MAX_LEVEL,C.mipmaps.length-1),t.unbindTexture()}L.depthBuffer&&je(L)}function J(L){let C=L.textures;for(let K=0,pe=C.length;K<pe;K++){let ve=C[K];if(S(ve)&&ve.mipmapsAutoUpdate===!0){let Ve=A(L),Ke=n.get(ve).__webglTexture;t.bindTexture(Ve,Ke),v(Ve),t.unbindTexture()}}}let _e=[];function Qe(L){if(L.samples>0){if(oe(L)===!1){let C=L.textures,K=L.width,pe=L.height,ve=i.COLOR_BUFFER_BIT,Ve=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ke=n.get(L),Se=C.length>1;if(Se)for(let ot=0;ot<C.length;ot++)t.bindFramebuffer(i.FRAMEBUFFER,Ke.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ot,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ke.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ot,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ke.__webglMultisampledFramebuffer),L.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ke.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ke.__webglFramebuffer);for(let ot=0;ot<C.length;ot++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(ve|=i.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(ve|=i.STENCIL_BUFFER_BIT)),Se){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ke.__webglColorRenderbuffer[ot]);let Ct=n.get(C[ot]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ct,0)}i.blitFramebuffer(0,0,K,pe,0,0,K,pe,ve,i.NEAREST),a===!0&&(_e.length=0,_e.push(i.COLOR_ATTACHMENT0+ot),L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&_e.push(Ve),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,_e))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Se)for(let ot=0;ot<C.length;ot++){t.bindFramebuffer(i.FRAMEBUFFER,Ke.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ot,i.RENDERBUFFER,Ke.__webglColorRenderbuffer[ot]);let Ct=n.get(C[ot]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ke.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ot,i.TEXTURE_2D,Ct,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ke.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&a){let C=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[C])}}}function bt(L){return Math.min(s.maxSamples,L.samples)}function oe(L){let C=n.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function Le(L){let C=o.render.frame;m.get(L)!==C&&(m.set(L,C),L.update())}function he(L,C){let K=L.colorSpace,pe=L.format,ve=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||K!==ua&&K!==so&&(Nn.getTransfer(K)===ei?(pe!==ps||ve!==Ns)&&gn("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):dn("WebGLTextures: Unsupported texture color space:",K)),C}function Ie(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=j,this.resetTextureUnits=D,this.getTextureUnits=$,this.setTextureUnits=ge,this.setTexture2D=fe,this.setTexture2DArray=me,this.setTexture3D=Re,this.setTextureCube=U,this.rebindTextures=pt,this.setupRenderTarget=Xe,this.updateRenderTargetMipmap=J,this.updateMultisampleRenderTarget=Qe,this.setupDepthRenderbuffer=je,this.setupFrameBufferTexture=Ge,this.useMultisampledRTT=oe,this.dispose=F}function uw(i,e){function t(n,s=so){let r,o=Nn.getTransfer(s);if(n===Ns)return i.UNSIGNED_BYTE;if(n===of)return i.UNSIGNED_SHORT_4_4_4_4;if(n===af)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Kp)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===jp)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Jp)return i.BYTE;if(n===Zp)return i.SHORT;if(n===Pl)return i.UNSIGNED_SHORT;if(n===rf)return i.INT;if(n===sr)return i.UNSIGNED_INT;if(n===Us)return i.FLOAT;if(n===rr)return i.HALF_FLOAT;if(n===Qp)return i.ALPHA;if(n===e0)return i.RGB;if(n===ps)return i.RGBA;if(n===br)return i.DEPTH_COMPONENT;if(n===Rr)return i.DEPTH_STENCIL;if(n===lf)return i.RED;if(n===cf)return i.RED_INTEGER;if(n===Io)return i.RG;if(n===uf)return i.RG_INTEGER;if(n===hf)return i.RGBA_INTEGER;if(n===Vc||n===Wc||n===Gc||n===qc)if(o===ei)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Vc)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Wc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Gc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===qc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Vc)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Wc)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Gc)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===qc)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ff||n===df||n===pf||n===mf)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ff)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===df)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===pf)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===mf)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===gf||n===xf||n===yf||n===vf||n===_f||n===Xc||n===bf)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===gf||n===xf)return o===ei?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===yf)return o===ei?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===vf)return r.COMPRESSED_R11_EAC;if(n===_f)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Xc)return r.COMPRESSED_RG11_EAC;if(n===bf)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Sf||n===Mf||n===wf||n===Ef||n===Tf||n===Af||n===Rf||n===Cf||n===If||n===Pf||n===Lf||n===Df||n===Nf||n===Uf)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Sf)return o===ei?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Mf)return o===ei?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===wf)return o===ei?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ef)return o===ei?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Tf)return o===ei?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Af)return o===ei?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Rf)return o===ei?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Cf)return o===ei?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===If)return o===ei?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Pf)return o===ei?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Lf)return o===ei?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Df)return o===ei?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Nf)return o===ei?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Uf)return o===ei?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ff||n===Of||n===kf)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Ff)return o===ei?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Of)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===kf)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Bf||n===zf||n===Yc||n===Hf)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Bf)return r.COMPRESSED_RED_RGTC1_EXT;if(n===zf)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Yc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Hf)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===xa?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var hw=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,fw=`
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

}`,T0=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Ic(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Ei({vertexShader:hw,fragmentShader:fw,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new dt(new di(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},A0=class extends Sr{constructor(e,t){super();let n=this,s=null,r=1,o=null,l="local-floor",a=1,c=null,m=null,g=null,h=null,x=null,y=null,w=typeof XRWebGLBinding<"u",d=new T0,f={},b=t.getContextAttributes(),S=null,v=null,A=[],_=[],u=new wn,M=null,R=null,P=new Wi;P.viewport=new ni;let B=new Wi;B.viewport=new ni;let X=[P,B],N=new jh,G=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let fe=A[W];return fe===void 0&&(fe=new El,A[W]=fe),fe.getTargetRaySpace()},this.getControllerGrip=function(W){let fe=A[W];return fe===void 0&&(fe=new El,A[W]=fe),fe.getGripSpace()},this.getHand=function(W){let fe=A[W];return fe===void 0&&(fe=new El,A[W]=fe),fe.getHandSpace()};function k(W){let fe=_.indexOf(W.inputSource);if(fe===-1)return;let me=A[fe];me!==void 0&&(me.update(W.inputSource,W.frame,c||o),me.dispatchEvent({type:W.type,data:W.inputSource}))}function T(){s.removeEventListener("select",k),s.removeEventListener("selectstart",k),s.removeEventListener("selectend",k),s.removeEventListener("squeeze",k),s.removeEventListener("squeezestart",k),s.removeEventListener("squeezeend",k),s.removeEventListener("end",T),s.removeEventListener("inputsourceschange",V);for(let W=0;W<A.length;W++){let fe=_[W];fe!==null&&(_[W]=null,A[W].disconnect(fe))}G=null,F=null,d.reset();for(let W in f)delete f[W];if(e.setRenderTarget(S),x=null,h=null,g=null,s=null,v=null,j.stop(),n.isPresenting=!1,e.setPixelRatio(M),e.setSize(u.width,u.height,!1),R!==null){let W=R.camera;W.fov=R.fov,W.zoom=R.zoom,W.updateProjectionMatrix(),R=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){r=W,n.isPresenting===!0&&gn("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){l=W,n.isPresenting===!0&&gn("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(W){c=W},this.getBaseLayer=function(){return h!==null?h:x},this.getBinding=function(){return g===null&&w&&(g=new XRWebGLBinding(s,t)),g},this.getFrame=function(){return y},this.getSession=function(){return s},this.setSession=async function(W){if(s=W,s!==null){if(S=e.getRenderTarget(),s.addEventListener("select",k),s.addEventListener("selectstart",k),s.addEventListener("selectend",k),s.addEventListener("squeeze",k),s.addEventListener("squeezestart",k),s.addEventListener("squeezeend",k),s.addEventListener("end",T),s.addEventListener("inputsourceschange",V),b.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(u),w&&"createProjectionLayer"in XRWebGLBinding.prototype){let me=null,Re=null,U=null;b.depth&&(U=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,me=b.stencil?Rr:br,Re=b.stencil?xa:sr);let re={colorFormat:t.RGBA8,depthFormat:U,scaleFactor:r};g=this.getBinding(),h=g.createProjectionLayer(re),s.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),v=new ds(h.textureWidth,h.textureHeight,{format:ps,type:Ns,depthTexture:new no(h.textureWidth,h.textureHeight,Re,void 0,void 0,void 0,void 0,void 0,void 0,me),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let me={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};x=new XRWebGLLayer(s,t,me),s.updateRenderState({baseLayer:x}),e.setPixelRatio(1),e.setSize(x.framebufferWidth,x.framebufferHeight,!1),v=new ds(x.framebufferWidth,x.framebufferHeight,{format:ps,type:Ns,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:x.ignoreDepthValues===!1,resolveStencilBuffer:x.ignoreDepthValues===!1,storeMultisampledDepthBuffer:x.ignoreDepthValues===!1,storeMultisampledStencilBuffer:x.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(a),c=null,o=await s.requestReferenceSpace(l),j.setContext(s),j.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return d.getDepthTexture()};function V(W){for(let fe=0;fe<W.removed.length;fe++){let me=W.removed[fe],Re=_.indexOf(me);Re>=0&&(_[Re]=null,A[Re].disconnect(me))}for(let fe=0;fe<W.added.length;fe++){let me=W.added[fe],Re=_.indexOf(me);if(Re===-1){for(let re=0;re<A.length;re++)if(re>=_.length){_.push(me),Re=re;break}else if(_[re]===null){_[re]=me,Re=re;break}if(Re===-1)break}let U=A[Re];U&&U.connect(me)}}function O(W,fe){fe===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(fe.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(s===null)return;let fe=W.near,me=W.far;d.texture!==null&&(d.depthNear>0&&(fe=d.depthNear),d.depthFar>0&&(me=d.depthFar)),N.near=B.near=P.near=fe,N.far=B.far=P.far=me,(G!==N.near||F!==N.far)&&(s.updateRenderState({depthNear:N.near,depthFar:N.far}),G=N.near,F=N.far),N.layers.mask=W.layers.mask|6,P.layers.mask=N.layers.mask&-5,B.layers.mask=N.layers.mask&-3;let Re=W.parent,U=N.cameras;O(N,Re);for(let re=0;re<U.length;re++)O(U[re],Re);N.projectionMatrix.copy(P.projectionMatrix),N.projectionMatrixInverse.copy(P.projectionMatrixInverse),R===null&&W.isPerspectiveCamera&&(R={camera:W,fov:W.fov,zoom:W.zoom}),D(W,N,Re)};function D(W,fe,me){me===null?W.matrix.copy(fe.matrixWorld):(W.matrix.copy(me.matrixWorld),W.matrix.invert(),W.matrix.multiply(fe.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(fe.projectionMatrix),W.projectionMatrixInverse.copy(fe.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=Ih*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(h===null&&x===null))return a},this.setFoveation=function(W){a=W,h!==null&&(h.fixedFoveation=W),x!==null&&x.fixedFoveation!==void 0&&(x.fixedFoveation=W)},this.hasDepthSensing=function(){return d.texture!==null},this.getDepthSensingMesh=function(){return d.getMesh(N)},this.getCameraTexture=function(W){return f[W]};let $=null;function ge(W,fe){if(m=fe.getViewerPose(c||o),y=fe,m!==null){let me=m.views;x!==null&&(e.setRenderTargetFramebuffer(v,x.framebuffer),e.setRenderTarget(v));let Re=!1;me.length!==N.cameras.length&&(N.cameras.length=0,Re=!0);for(let se=0;se<me.length;se++){let be=me[se],Te=null;if(x!==null)Te=x.getViewport(be);else{let p=g.getViewSubImage(h,be);Te=p.viewport,se===0&&(e.setRenderTargetTextures(v,p.colorTexture,p.depthStencilTexture),e.setRenderTarget(v))}let Be=X[se];Be===void 0&&(Be=new Wi,Be.layers.enable(se),Be.viewport=new ni,X[se]=Be),Be.matrix.fromArray(be.transform.matrix),Be.matrix.decompose(Be.position,Be.quaternion,Be.scale),Be.projectionMatrix.fromArray(be.projectionMatrix),Be.projectionMatrixInverse.copy(Be.projectionMatrix).invert(),Be.viewport.set(Te.x,Te.y,Te.width,Te.height),se===0&&(N.matrix.copy(Be.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),Re===!0&&N.cameras.push(Be)}let U=s.enabledFeatures;if(U&&U.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&w){g=n.getBinding();let se=g.getDepthInformation(me[0]);se&&se.isValid&&se.texture&&d.init(se,s.renderState)}if(U&&U.includes("camera-access")&&w){e.state.unbindTexture(),g=n.getBinding();for(let se=0;se<me.length;se++){let be=me[se].camera;if(be){let Te=f[be];Te||(Te=new Ic,f[be]=Te);let Be=g.getCameraImage(be);Te.sourceTexture=Be}}}}for(let me=0;me<A.length;me++){let Re=_[me],U=A[me];Re!==null&&U!==void 0&&U.update(Re,fe,c||o)}$&&$(W,fe),fe.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:fe}),y=null}let j=new z1;j.setAnimationLoop(ge),this.setAnimationLoop=function(W){$=W},this.dispose=function(){}}},dw=new En,Z1=new _n;Z1.set(-1,0,0,0,1,0,0,0,1);function pw(i,e){function t(d,f){d.matrixAutoUpdate===!0&&d.updateMatrix(),f.value.copy(d.matrix)}function n(d,f){f.color.getRGB(d.fogColor.value,l0(i)),f.isFog?(d.fogNear.value=f.near,d.fogFar.value=f.far):f.isFogExp2&&(d.fogDensity.value=f.density)}function s(d,f,b,S,v){f.isNodeMaterial?f.uniformsNeedUpdate=!1:f.isMeshBasicMaterial?r(d,f):f.isMeshLambertMaterial?(r(d,f),f.envMap&&(d.envMapIntensity.value=f.envMapIntensity)):f.isMeshToonMaterial?(r(d,f),g(d,f)):f.isMeshPhongMaterial?(r(d,f),m(d,f),f.envMap&&(d.envMapIntensity.value=f.envMapIntensity)):f.isMeshStandardMaterial?(r(d,f),h(d,f),f.isMeshPhysicalMaterial&&x(d,f,v)):f.isMeshMatcapMaterial?(r(d,f),y(d,f)):f.isMeshDepthMaterial?r(d,f):f.isMeshDistanceMaterial?(r(d,f),w(d,f)):f.isMeshNormalMaterial?r(d,f):f.isLineBasicMaterial?(o(d,f),f.isLineDashedMaterial&&l(d,f)):f.isPointsMaterial?a(d,f,b,S):f.isSpriteMaterial?c(d,f):f.isShadowMaterial?(d.color.value.copy(f.color),d.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(d,f){d.opacity.value=f.opacity,f.color&&d.diffuse.value.copy(f.color),f.emissive&&d.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(d.map.value=f.map,t(f.map,d.mapTransform)),f.alphaMap&&(d.alphaMap.value=f.alphaMap,t(f.alphaMap,d.alphaMapTransform)),f.bumpMap&&(d.bumpMap.value=f.bumpMap,t(f.bumpMap,d.bumpMapTransform),d.bumpScale.value=f.bumpScale,f.side===qi&&(d.bumpScale.value*=-1)),f.normalMap&&(d.normalMap.value=f.normalMap,t(f.normalMap,d.normalMapTransform),d.normalScale.value.copy(f.normalScale),f.side===qi&&d.normalScale.value.negate()),f.displacementMap&&(d.displacementMap.value=f.displacementMap,t(f.displacementMap,d.displacementMapTransform),d.displacementScale.value=f.displacementScale,d.displacementBias.value=f.displacementBias),f.emissiveMap&&(d.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,d.emissiveMapTransform)),f.specularMap&&(d.specularMap.value=f.specularMap,t(f.specularMap,d.specularMapTransform)),f.alphaTest>0&&(d.alphaTest.value=f.alphaTest);let b=e.get(f),S=b.envMap,v=b.envMapRotation;S&&(d.envMap.value=S,d.envMapRotation.value.setFromMatrix4(dw.makeRotationFromEuler(v)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&d.envMapRotation.value.premultiply(Z1),d.reflectivity.value=f.reflectivity,d.ior.value=f.ior,d.refractionRatio.value=f.refractionRatio),f.lightMap&&(d.lightMap.value=f.lightMap,d.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,d.lightMapTransform)),f.aoMap&&(d.aoMap.value=f.aoMap,d.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,d.aoMapTransform))}function o(d,f){d.diffuse.value.copy(f.color),d.opacity.value=f.opacity,f.map&&(d.map.value=f.map,t(f.map,d.mapTransform))}function l(d,f){d.dashSize.value=f.dashSize,d.totalSize.value=f.dashSize+f.gapSize,d.scale.value=f.scale}function a(d,f,b,S){d.diffuse.value.copy(f.color),d.opacity.value=f.opacity,d.size.value=f.size*b,d.scale.value=S*.5,f.map&&(d.map.value=f.map,t(f.map,d.uvTransform)),f.alphaMap&&(d.alphaMap.value=f.alphaMap,t(f.alphaMap,d.alphaMapTransform)),f.alphaTest>0&&(d.alphaTest.value=f.alphaTest)}function c(d,f){d.diffuse.value.copy(f.color),d.opacity.value=f.opacity,d.rotation.value=f.rotation,f.map&&(d.map.value=f.map,t(f.map,d.mapTransform)),f.alphaMap&&(d.alphaMap.value=f.alphaMap,t(f.alphaMap,d.alphaMapTransform)),f.alphaTest>0&&(d.alphaTest.value=f.alphaTest)}function m(d,f){d.specular.value.copy(f.specular),d.shininess.value=Math.max(f.shininess,1e-4)}function g(d,f){f.gradientMap&&(d.gradientMap.value=f.gradientMap)}function h(d,f){d.metalness.value=f.metalness,f.metalnessMap&&(d.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,d.metalnessMapTransform)),d.roughness.value=f.roughness,f.roughnessMap&&(d.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,d.roughnessMapTransform)),f.envMap&&(d.envMapIntensity.value=f.envMapIntensity)}function x(d,f,b){d.ior.value=f.ior,f.diffuseRoughness>0&&(d.diffuseRoughness.value=f.diffuseRoughness,f.diffuseRoughnessMap&&(d.diffuseRoughnessMap.value=f.diffuseRoughnessMap,t(f.diffuseRoughnessMap,d.diffuseRoughnessMapTransform))),f.sheen>0&&(d.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),d.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(d.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,d.sheenColorMapTransform)),f.sheenRoughnessMap&&(d.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,d.sheenRoughnessMapTransform))),f.clearcoat>0&&(d.clearcoat.value=f.clearcoat,d.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(d.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,d.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(d.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,d.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(d.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,d.clearcoatNormalMapTransform),d.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===qi&&d.clearcoatNormalScale.value.negate())),f.dispersion>0&&(d.dispersion.value=f.dispersion),f.retroreflectivity>0&&(d.retroreflectivity.value=f.retroreflectivity),f.iridescence>0&&(d.iridescence.value=f.iridescence,d.iridescenceIOR.value=f.iridescenceIOR,d.iridescenceThicknessMinimum.value=f.iridescenceThicknessMinimum,d.iridescenceThicknessMaximum.value=f.iridescenceThicknessMaximum,f.iridescenceMap&&(d.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,d.iridescenceMapTransform)),f.iridescenceThicknessMap&&(d.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,d.iridescenceThicknessMapTransform))),f.transmission>0&&(d.transmission.value=f.transmission,d.transmissionSamplerMap.value=b.texture,d.transmissionSamplerSize.value.set(b.width,b.height),f.transmissionMap&&(d.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,d.transmissionMapTransform)),d.thickness.value=f.thickness,f.thicknessMap&&(d.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,d.thicknessMapTransform)),d.attenuationDistance.value=f.attenuationDistance,d.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(d.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(d.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,d.anisotropyMapTransform))),d.specularIntensity.value=f.specularIntensity,d.specularColor.value.copy(f.specularColor),f.specularColorMap&&(d.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,d.specularColorMapTransform)),f.specularIntensityMap&&(d.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,d.specularIntensityMapTransform))}function y(d,f){f.matcap&&(d.matcap.value=f.matcap)}function w(d,f){let b=e.get(f).light;d.referencePosition.value.setFromMatrixPosition(b.matrixWorld),d.nearDistance.value=b.shadow.camera.near,d.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function mw(i,e,t,n){let s={},r={};function o(b,S){let v=S.program;n.uniformBlockBinding(b,v,s[b.id])}function l(b,S){let v=s[b.id];v===void 0&&(y(b),v=a(b),s[b.id]=v,b.addEventListener("dispose",d));let A=S.program;n.updateUBOMapping(b,A);let _=e.render.frame;r[b.id]!==_&&(c(b),r[b.id]=_)}function a(b){let S=i.createBuffer(),v=b.__size,A=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,v,A),i.bindBuffer(i.UNIFORM_BUFFER,null),S}function c(b){let S=s[b.id],v=b.uniforms,A=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let _=0,u=v.length;_<u;_++){let M=v[_];if(Array.isArray(M))for(let R=0,P=M.length;R<P;R++)m(M[R],_,R,A);else m(M,_,0,A)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function m(b,S,v,A){if(h(b,S,v,A)===!0){let _=b.__offset,u=b.value;if(Array.isArray(u)){let M=0;for(let R=0;R<u.length;R++){let P=u[R],B=w(P,!0);g(P,b.__data,M),M+=B.storage/Float32Array.BYTES_PER_ELEMENT}}else g(u,b.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,_,b.__data)}}function g(b,S,v){typeof b=="number"||typeof b=="boolean"?S[v]=b:b.isMatrix3?(S[v]=b.elements[0],S[v+1]=b.elements[1],S[v+2]=b.elements[2],S[v+3]=0,S[v+4]=b.elements[3],S[v+5]=b.elements[4],S[v+6]=b.elements[5],S[v+7]=0,S[v+8]=b.elements[6],S[v+9]=b.elements[7],S[v+10]=b.elements[8],S[v+11]=0):ArrayBuffer.isView(b)?S.set(b.subarray(0,S.length-v),v):b.toArray(S,v)}function h(b,S,v,A){let _=b.value,u=S+"_"+v;if(Array.isArray(_)){A[u]===void 0&&(A[u]=[]);let M=A[u],R=!1;for(let P=0;P<_.length;P++)x(_[P],M,P)===!0&&(R=!0);return R}return x(_,A,u)}function x(b,S,v){if(S[v]===void 0)return typeof b=="number"||typeof b=="boolean"?S[v]=b:ArrayBuffer.isView(b)?S[v]=b.slice():S[v]=b.clone(),!0;{let A=S[v];if(typeof b=="number"||typeof b=="boolean"){if(A!==b)return S[v]=b,!0}else{if(ArrayBuffer.isView(b))return!0;if(A.equals(b)===!1)return A.copy(b),!0}}return!1}function y(b){let S=b.uniforms,v=0,A=16;for(let u=0,M=S.length;u<M;u++){let R=Array.isArray(S[u])?S[u]:[S[u]];for(let P=0,B=R.length;P<B;P++){let X=R[P],N=Array.isArray(X.value)?X.value:[X.value],G=Array.isArray(S[u])||Array.isArray(X.value),F=v;for(let T=0,V=N.length;T<V;T++){let O=N[T],D=w(O,G),$=v%A,ge=$%D.boundary,j=$+ge;v+=ge,j!==0&&A-j<D.storage&&(v+=A-j),T===0&&(F=v),v+=D.storage}let k=X.type==="int"?Int32Array:X.type==="uint"?Uint32Array:Float32Array;X.__data=new k((v-F)/Float32Array.BYTES_PER_ELEMENT),X.__offset=F}}let _=v%A;return _>0&&(v+=A-_),b.__size=v,b.__cache={},this}function w(b,S){let v={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(v.boundary=4,v.storage=4):b.isVector2?(v.boundary=8,v.storage=8):b.isVector3||b.isColor?(v.boundary=16,v.storage=12):b.isVector4?(v.boundary=16,v.storage=16):b.isMatrix3?(v.boundary=16,v.storage=48):b.isMatrix4?(v.boundary=16,v.storage=64):b.isTexture?gn("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(b)?(v.boundary=16,v.storage=b.byteLength):gn("WebGLRenderer: Unsupported uniform value type.",b),S===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function d(b){let S=b.target;S.removeEventListener("dispose",d),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function f(){for(let b in s)i.deleteBuffer(s[b]);s={},r={}}return{bind:o,update:l,dispose:f}}var gw=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Cr=null;function xw(){return Cr===null&&(Cr=new ir(gw,16,16,Io,rr),Cr.name="DFG_LUT",Cr.minFilter=wi,Cr.magFilter=wi,Cr.wrapS=vr,Cr.wrapT=vr,Cr.generateMipmaps=!1,Cr.needsUpdate=!0),Cr}var $f=class{constructor(e={}){let{canvas:t=h1(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:l=!1,premultipliedAlpha:a=!0,preserveDrawingBuffer:c=!1,powerPreference:m="default",failIfMajorPerformanceCaveat:g=!1,reversedDepthBuffer:h=!1,outputBufferType:x=Ns}=e;this.isWebGLRenderer=!0;let y;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");y=n.getContextAttributes().alpha}else y=o;let w=x,d=new Set([hf,uf,cf]),f=new Set([Ns,sr,Pl,xa,of,af]),b=new Uint32Array(4),S=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[],intensity:[]},A=null,_=null,u=[],M=[],R=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Tr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,B=!1,X=null,N=null,G=null,F=null;this._outputColorSpace=Ls;let k=0,T=0,V=null,O=-1,D=null,$=new ni,ge=new ni,j=null,W=new Vn(0),fe=0,me=t.width,Re=t.height,U=1,re=null,le=null,se=new ni(0,0,me,Re),be=new ni(0,0,me,Re),Te=!1,Be=new pa,p=new Fh,He=!1,Lt=!1,Ge=new En,Ce=new ye,st=new ni,je={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},pt=!1;function Xe(){return V===null?U:1}let J=n;function _e(I,H){return t.getContext(I,H)}let Qe,bt,oe,Le,he,Ie,L,C,K,pe,ve,Ve,Ke,Se,we,ot,Ct,z,Ne,ze,it,ft,lt;try{let I={alpha:!0,depth:s,stencil:r,antialias:l,premultipliedAlpha:a,preserveDrawingBuffer:c,powerPreference:m,failIfMajorPerformanceCaveat:g};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",qt,!1),t.addEventListener("webglcontextrestored",It,!1),t.addEventListener("webglcontextcreationerror",et,!1),J===null){let H="webgl2";if(J=_e(H,I),J===null)throw _e(H)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}wt()}catch(I){throw t.removeEventListener("webglcontextlost",qt,!1),t.removeEventListener("webglcontextrestored",It,!1),t.removeEventListener("webglcontextcreationerror",et,!1),dn("WebGLRenderer: "+I.message),I}function wt(){Qe=new RS(J),Qe.init(),it=new uw(J,Qe),bt=new xS(J,Qe,e,it),oe=new lw(J,Qe),bt.reversedDepthBuffer&&h&&oe.buffers.depth.setReversed(!0),N=J.createFramebuffer(),G=J.createFramebuffer(),F=J.createFramebuffer(),Le=new PS(J),he=new $M,Ie=new cw(J,Qe,oe,he,bt,it,Le),L=new AS(P),C=new Iv(J),ft=new mS(J,C),K=new CS(J,C,Le,ft),pe=new DS(J,K,C,ft,Le),z=new LS(J,bt,Ie),we=new yS(he),ve=new YM(P,L,Qe,bt,ft,we),Ve=new pw(P,he),Ke=new ZM,Se=new nw(Qe),Ct=new pS(P,L,oe,pe,y,a),ot=new aw(P,pe,bt),lt=new mw(J,Le,bt,oe),Ne=new gS(J,Qe,Le),ze=new IS(J,Qe,Le),Le.programs=ve.programs,P.capabilities=bt,P.extensions=Qe,P.properties=he,P.renderLists=Ke,P.shadowMap=ot,P.state=oe,P.info=Le}w!==Ns&&(R=new US(w,t.width,t.height,l,s,r));let Oe=new A0(P,J);this.xr=Oe,this.getContext=function(){return J},this.getContextAttributes=function(){return J.getContextAttributes()},this.forceContextLoss=function(){let I=Qe.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){let I=Qe.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return U},this.setPixelRatio=function(I){I===void 0||I===U||(U=I,this.setSize(me,Re,!1))},this.getSize=function(I){return I.set(me,Re)},this.setSize=function(I,H,ce=!0){if(Oe.isPresenting){gn("WebGLRenderer: Can't change size while VR device is presenting.");return}me=I,Re=H,t.width=Math.floor(I*U),t.height=Math.floor(H*U),ce===!0&&(t.style.width=I+"px",t.style.height=H+"px"),R!==null&&R.setSize(t.width,t.height),this.setViewport(0,0,I,H)},this.getDrawingBufferSize=function(I){return I.set(me*U,Re*U).floor()},this.setDrawingBufferSize=function(I,H,ce){me=I,Re=H,U=ce,t.width=Math.floor(I*ce),t.height=Math.floor(H*ce),R!==null&&R.setSize(t.width,t.height),this.setViewport(0,0,I,H)},this.setEffects=function(I){if(w===Ns){dn("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(I){for(let H=0;H<I.length;H++)if(I[H].isOutputPass===!0){gn("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(I||[])},this.getCurrentViewport=function(I){return I.copy($)},this.getViewport=function(I){return I.copy(se)},this.setViewport=function(I,H,ce,q){I.isVector4?se.set(I.x,I.y,I.z,I.w):se.set(I,H,ce,q),oe.viewport($.copy(se).multiplyScalar(Xe()).round())},this.getScissor=function(I){return I.copy(be)},this.setScissor=function(I,H,ce,q){I.isVector4?be.set(I.x,I.y,I.z,I.w):be.set(I,H,ce,q),oe.scissor(ge.copy(be).multiplyScalar(Xe()).round())},this.getScissorTest=function(){return Te},this.setScissorTest=function(I){oe.setScissorTest(Te=I)},this.setOpaqueSort=function(I){re=I},this.setTransparentSort=function(I){le=I},this.getClearColor=function(I){return I.copy(Ct.getClearColor())},this.setClearColor=function(){Ct.setClearColor(...arguments)},this.getClearAlpha=function(){return Ct.getClearAlpha()},this.setClearAlpha=function(){Ct.setClearAlpha(...arguments)},this.clear=function(I=!0,H=!0,ce=!0){let q=0;if(I){let de=!1;if(V!==null){let tt=V.texture.format;de=d.has(tt)}if(de){let tt=V.texture.type,Ue=f.has(tt),Je=Ct.getClearColor(),nt=Ct.getClearAlpha(),_t=Je.r,Ot=Je.g,Yt=Je.b;Ue?(b[0]=_t,b[1]=Ot,b[2]=Yt,b[3]=nt,J.clearBufferuiv(J.COLOR,0,b)):(S[0]=_t,S[1]=Ot,S[2]=Yt,S[3]=nt,J.clearBufferiv(J.COLOR,0,S))}else q|=J.COLOR_BUFFER_BIT}H&&(q|=J.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ce&&(q|=J.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),q!==0&&J.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(I){I.setRenderer(this),X=I},this.dispose=function(){t.removeEventListener("webglcontextlost",qt,!1),t.removeEventListener("webglcontextrestored",It,!1),t.removeEventListener("webglcontextcreationerror",et,!1),R!==null&&R.dispose(),Ct.dispose(),Ke.dispose(),Se.dispose(),Ie.dispose(),he.dispose(),L.dispose(),pe.dispose(),K.dispose(),ft.dispose(),lt.dispose(),ve.dispose(),Oe.dispose(),Oe.removeEventListener("sessionstart",Tt),Oe.removeEventListener("sessionend",Ht),Qt.stop()};function qt(I){I.preventDefault(),o0("WebGLRenderer: Context Lost."),B=!0}function It(){o0("WebGLRenderer: Context Restored."),B=!1;let I=Le.autoReset,H=ot.enabled,ce=ot.autoUpdate,q=ot.needsUpdate,de=ot.type;wt(),Le.autoReset=I,ot.enabled=H,ot.autoUpdate=ce,ot.needsUpdate=q,ot.type=de}function et(I){dn("WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function ae(I){let H=I.target;H.removeEventListener("dispose",ae),Ae(H)}function Ae(I){Me(I),he.remove(I)}function Me(I){let H=he.get(I).programs;H!==void 0&&(H.forEach(function(ce){ve.releaseProgram(ce)}),(I.isShaderMaterial||I.isNodeMaterial)&&ve.releaseShaderCache(I))}this.renderBufferDirect=function(I,H,ce,q,de,tt){H===null&&(H=je);let Ue=de.isMesh&&de.matrixWorld.determinantAffine()<0,Je=Ut(I,H,ce,q,de);oe.setMaterial(q,Ue);let nt=ce.index,_t=1;if(q.wireframe===!0){if(nt=K.getWireframeAttribute(ce),nt===void 0)return;_t=2}let Ot=ce.drawRange,Yt=ce.attributes.position,Et=Ot.start*_t,Kt=(Ot.start+Ot.count)*_t;tt!==null&&(Et=Math.max(Et,tt.start*_t),Kt=Math.min(Kt,(tt.start+tt.count)*_t)),nt!==null?(Et=Math.max(Et,0),Kt=Math.min(Kt,nt.count)):Yt!=null&&(Et=Math.max(Et,0),Kt=Math.min(Kt,Yt.count));let cn=Kt-Et;if(cn<0||cn===1/0)return;ft.setup(de,q,Je,ce,nt);let fn,bn=Ne;if(nt!==null&&(fn=C.get(nt),bn=ze,bn.setIndex(fn)),de.isMesh)q.wireframe===!0?(oe.setLineWidth(q.wireframeLinewidth*Xe()),bn.setMode(J.LINES)):bn.setMode(J.TRIANGLES);else if(de.isLine){let Dn=q.linewidth;Dn===void 0&&(Dn=1),oe.setLineWidth(Dn*Xe()),de.isLineSegments?bn.setMode(J.LINES):de.isLineLoop?bn.setMode(J.LINE_LOOP):bn.setMode(J.LINE_STRIP)}else de.isPoints?bn.setMode(J.POINTS):de.isSprite&&bn.setMode(J.TRIANGLES);if(de.isBatchedMesh)if(Qe.get("WEBGL_multi_draw"))bn.renderMultiDraw(de._multiDrawStarts,de._multiDrawCounts,de._multiDrawCount);else{let Dn=de._multiDrawStarts,Ft=de._multiDrawCounts,mi=de._multiDrawCount,Sn=nt?C.get(nt).bytesPerElement:1,jt=he.get(q).currentProgram.getUniforms();for(let en=0;en<mi;en++)jt.setValue(J,"_gl_DrawID",en),bn.render(Dn[en]/Sn,Ft[en])}else if(de.isInstancedMesh)bn.renderInstances(Et,cn,de.count);else if(ce.isInstancedBufferGeometry){let Dn=ce._maxInstanceCount!==void 0?ce._maxInstanceCount:1/0,Ft=Math.min(ce.instanceCount,Dn);bn.renderInstances(Et,cn,Ft)}else bn.render(Et,cn)};function Ze(I,H,ce,q){X!==null&&I.isNodeMaterial&&X.setObject(q,I),He===!0&&we.setState(I,ce,!1),I.transparent===!0&&I.side===Er&&I.forceSinglePass===!1?(I.side=qi,I.needsUpdate=!0,Pe(I,H,q),I.side=Ro,I.needsUpdate=!0,Pe(I,H,q),I.side=Er):Pe(I,H,q)}this.compile=function(I,H,ce=null){ce===null&&(ce=I),X!==null&&X.renderStart(I,H,ce),_=Se.get(ce),_.init(H),M.push(_),ce.traverseVisible(function(de){de.isLight&&de.layers.test(H.layers)&&(_.pushLight(de),de.castShadow&&_.pushShadow(de))}),I!==ce&&I.traverseVisible(function(de){de.isLight&&de.layers.test(H.layers)&&(_.pushLight(de),de.castShadow&&_.pushShadow(de))}),_.setupLights(),X!==null&&X.updateLights(_.state.lightsArray),Lt=this.localClippingEnabled,He=we.init(this.clippingPlanes,Lt),He===!0&&we.setGlobalState(this.clippingPlanes,H),X!==null&&ot.render(_.state.shadowsArray,ce,H);let q=new Set;return I.traverse(function(de){if(!(de.isMesh||de.isPoints||de.isLine||de.isSprite))return;let tt=de.material;if(tt)if(Array.isArray(tt))for(let Ue=0;Ue<tt.length;Ue++){let Je=tt[Ue];Ze(Je,ce,H,de),q.add(Je)}else Ze(tt,ce,H,de),q.add(tt)}),_=M.pop(),X!==null&&X.renderEnd(),q},this.compileAsync=function(I,H,ce=null){let q=this.compile(I,H,ce);return new Promise(de=>{function tt(){if(q.forEach(function(Ue){let nt=he.get(Ue).currentProgram;(nt===void 0||nt.isReady())&&q.delete(Ue)}),q.size===0){de(I);return}setTimeout(tt,10)}Qe.get("KHR_parallel_shader_compile")!==null?tt():setTimeout(tt,10)})};let Ye=null;function gt(I){Ye&&Ye(I)}function Tt(){Qt.stop()}function Ht(){Qt.start()}let Qt=new z1;Qt.setAnimationLoop(gt),typeof self<"u"&&Qt.setContext(self),this.setAnimationLoop=function(I){Ye=I,Oe.setAnimationLoop(I),I===null?Qt.stop():Qt.start()},Oe.addEventListener("sessionstart",Tt),Oe.addEventListener("sessionend",Ht),this.render=function(I,H){if(H!==void 0&&H.isCamera!==!0){dn("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(B===!0)return;X!==null&&X.renderStart(I,H);let ce=Oe.enabled===!0&&Oe.isPresenting===!0,q=R!==null&&(V===null||ce)&&R.begin(P,V);if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),Oe.enabled===!0&&Oe.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(Oe.cameraAutoUpdate===!0&&Oe.updateCamera(H),H=Oe.getCamera()),I.isScene===!0&&I.onBeforeRender(P,I,H,V),_=Se.get(I,M.length),_.init(H),_.state.textureUnits=Ie.getTextureUnits(),M.push(_),Ge.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),H.isArrayCamera?p.setFromArrayCamera(H):Be.setFromProjectionMatrix(Ge,Gs,H.reversedDepth),Lt=this.localClippingEnabled,He=we.init(this.clippingPlanes,Lt),A=Ke.get(I,u.length),A.init(),u.push(A),this.info.render.frame++,Oe.enabled===!0&&Oe.isPresenting===!0){let Ue=P.xr.getDepthSensingMesh();Ue!==null&&Gt(Ue,H,-1/0,P.sortObjects)}Gt(I,H,0,P.sortObjects),A.finish(),X!==null&&X.updateLights(_.state.lightsArray),P.sortObjects===!0&&A.sort(re,le),pt=Oe.enabled===!1||Oe.isPresenting===!1||Oe.hasDepthSensing()===!1,pt&&Ct.addToRenderList(A,I),this.info.autoReset===!0&&this.info.reset(),He===!0&&we.beginShadows();let de=_.state.shadowsArray;if(ot.render(de,I,H),He===!0&&we.endShadows(),(q&&R.hasRenderPass())===!1){let Ue=A.opaque,Je=A.transmissive;if(_.setupLights(),H.isArrayCamera){let nt=H.cameras;if(Je.length>0)for(let _t=0,Ot=nt.length;_t<Ot;_t++){let Yt=nt[_t];Wt(Ue,Je,I,Yt)}pt&&Ct.render(I);for(let _t=0,Ot=nt.length;_t<Ot;_t++){let Yt=nt[_t];Mn(A,I,Yt,Yt.viewport)}}else Je.length>0&&Wt(Ue,Je,I,H),pt&&Ct.render(I),Mn(A,I,H)}V!==null&&T===0&&(Ie.updateMultisampleRenderTarget(V),Ie.updateRenderTargetMipmap(V)),q&&R.end(P),I.isScene===!0&&I.onAfterRender(P,I,H),ft.resetDefaultState(),O=-1,D=null,M.pop(),M.length>0?(_=M[M.length-1],Ie.setTextureUnits(_.state.textureUnits),He===!0&&we.setGlobalState(P.clippingPlanes,_.state.camera)):_=null,u.pop(),u.length>0?A=u[u.length-1]:A=null,X!==null&&X.renderEnd()};function Gt(I,H,ce,q){if(I.visible===!1)return;if(I.layers.test(H.layers)){if(I.isGroup)ce=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(H);else if(I.isLight)_.pushLight(I),I.castShadow&&_.pushShadow(I);else if(I.isSprite){let Ue=H.isArrayCamera?p:Be;if(!I.frustumCulled||I.intersectsFrustum(Ue)){q&&st.setFromMatrixPosition(I.matrixWorld).applyMatrix4(Ge);let Je=pe.update(I),nt=I.material;nt.visible&&A.push(I,Je,nt,ce,st.z,null,H)}}else if(I.isMesh||I.isLine||I.isPoints){let Ue=H.isArrayCamera?p:Be;if(!I.frustumCulled||I.intersectsFrustum(Ue)){let Je=pe.update(I),nt=I.material;if(q&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),st.copy(I.boundingSphere.center)):(Je.boundingSphere===null&&Je.computeBoundingSphere(),st.copy(Je.boundingSphere.center)),st.applyMatrix4(I.matrixWorld).applyMatrix4(Ge)),Array.isArray(nt)){let _t=Je.groups;for(let Ot=0,Yt=_t.length;Ot<Yt;Ot++){let Et=_t[Ot],Kt=nt[Et.materialIndex];Kt&&Kt.visible&&A.push(I,Je,Kt,ce,st.z,Et,H)}}else nt.visible&&A.push(I,Je,nt,ce,st.z,null,H)}}}let tt=I.children;for(let Ue=0,Je=tt.length;Ue<Je;Ue++)Gt(tt[Ue],H,ce,q)}function Mn(I,H,ce,q){let{opaque:de,transmissive:tt,transparent:Ue}=I;_.setupLightsView(ce),He===!0&&we.setGlobalState(P.clippingPlanes,ce),q&&oe.viewport($.copy(q)),de.length>0&&zt(de,H,ce),tt.length>0&&zt(tt,H,ce),Ue.length>0&&zt(Ue,H,ce),oe.buffers.depth.setTest(!0),oe.buffers.depth.setMask(!0),oe.buffers.color.setMask(!0),oe.setPolygonOffset(!1)}function Wt(I,H,ce,q){if((ce.isScene===!0?ce.overrideMaterial:null)!==null)return;if(_.state.transmissionRenderTarget[q.id]===void 0){let Et=Qe.has("EXT_color_buffer_half_float")||Qe.has("EXT_color_buffer_float");_.state.transmissionRenderTarget[q.id]=new ds(1,1,{generateMipmaps:!0,type:Et?rr:Ns,minFilter:Ar,samples:Math.max(4,bt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Nn.workingColorSpace})}let tt=_.state.transmissionRenderTarget[q.id],Ue=q.viewport||$;tt.setSize(Ue.z*P.transmissionResolutionScale,Ue.w*P.transmissionResolutionScale);let Je=P.getRenderTarget(),nt=P.getActiveCubeFace(),_t=P.getActiveMipmapLevel();P.setRenderTarget(tt),P.getClearColor(W),fe=P.getClearAlpha(),fe<1&&P.setClearColor(16777215,.5),P.clear(),pt&&Ct.render(ce);let Ot=P.toneMapping;P.toneMapping=Tr;let Yt=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),_.setupLightsView(q),He===!0&&we.setGlobalState(P.clippingPlanes,q),zt(I,ce,q),Ie.updateMultisampleRenderTarget(tt),Ie.updateRenderTargetMipmap(tt),Qe.has("WEBGL_multisampled_render_to_texture")===!1){let Et=!1;for(let Kt=0,cn=H.length;Kt<cn;Kt++){let fn=H[Kt],{object:bn,geometry:Dn,material:Ft,group:mi}=fn;if(Ft.side===Er&&bn.layers.test(q.layers)){let Sn=Ft.side;Ft.side=qi,Ft.needsUpdate=!0,Q(bn,ce,q,Dn,Ft,mi),Ft.side=Sn,Ft.needsUpdate=!0,Et=!0}}Et===!0&&(Ie.updateMultisampleRenderTarget(tt),Ie.updateRenderTargetMipmap(tt))}P.setRenderTarget(Je,nt,_t),P.setClearColor(W,fe),Yt!==void 0&&(q.viewport=Yt),P.toneMapping=Ot}function zt(I,H,ce){let q=H.isScene===!0?H.overrideMaterial:null;for(let de=0,tt=I.length;de<tt;de++){let Ue=I[de],{object:Je,geometry:nt,group:_t}=Ue,Ot=Ue.material;Ot.allowOverride===!0&&q!==null&&(Ot=q),Je.layers.test(ce.layers)&&Q(Je,H,ce,nt,Ot,_t)}}function Q(I,H,ce,q,de,tt){X!==null&&de.isNodeMaterial&&X.setObject(I,de),I.onBeforeRender(P,H,ce,q,de,tt),I.modelViewMatrix.multiplyMatrices(ce.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),de.onBeforeRender(P,H,ce,q,I,tt),de.transparent===!0&&de.side===Er&&de.forceSinglePass===!1?(de.side=qi,de.needsUpdate=!0,P.renderBufferDirect(ce,H,q,de,I,tt),de.side=Ro,de.needsUpdate=!0,P.renderBufferDirect(ce,H,q,de,I,tt),de.side=Er):P.renderBufferDirect(ce,H,q,de,I,tt),I.onAfterRender(P,H,ce,q,de,tt)}function xe(I){let H=0;for(let ce of I)ce.texture!==null&&H++;return H}function Pe(I,H,ce){H.isScene!==!0&&(H=je);let q=he.get(I),de=_.state.lights,tt=_.state.shadowsArray,Ue=de.state.version,Je=ve.getParameters(I,de.state,tt,H,ce,_.state.lightProbeGridArray),nt=ve.getProgramCacheKey(Je),_t=q.programs;q.environment=I.isMeshStandardMaterial||I.isMeshLambertMaterial||I.isMeshPhongMaterial?H.environment:null,q.fog=H.fog;let Ot=I.isMeshStandardMaterial||I.isMeshLambertMaterial&&!I.envMap||I.isMeshPhongMaterial&&!I.envMap;q.envMap=L.get(I.envMap||q.environment,Ot),q.envMapRotation=q.environment!==null&&I.envMap===null?H.environmentRotation:I.envMapRotation,_t===void 0&&(I.addEventListener("dispose",ae),_t=new Map,q.programs=_t,q.programVariants=new Map);let Yt=_t.get(nt);if(Yt!==void 0){if(q.currentProgram===Yt&&q.lightsStateVersion===Ue)return yt(I,Je),Yt}else Je.uniforms=ve.getUniforms(I),X!==null&&I.isNodeMaterial&&X.build(I,ce,Je),I.onBeforeCompile(Je,P),Yt=ve.acquireProgram(Je,nt),_t.set(nt,Yt),q.uniforms=Je.uniforms;let Et=q.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(Et.clippingPlanes=we.uniform),yt(I,Je),q.needsLights=Fe(I),q.lightsStateVersion=Ue,q.needsLights&&(Et.ambientLightColor.value=de.state.ambient,Et.sunLights.value=de.state.sun,Et.sunLightShadows.value=de.state.sunShadow,Et.directionalLights.value=de.state.directional,Et.directionalLightShadows.value=de.state.directionalShadow,Et.spotLights.value=de.state.spot,Et.spotLightShadows.value=de.state.spotShadow,Et.rectAreaLights.value=de.state.rectArea,Et.ltc_1.value=de.state.rectAreaLTC1,Et.ltc_2.value=de.state.rectAreaLTC2,Et.pointLights.value=de.state.point,Et.pointLightShadows.value=de.state.pointShadow,Et.hemisphereLights.value=de.state.hemi,Et.sunShadowMatrix.value=de.state.sunShadowMatrix,Et.sunShadowCascade.value=de.state.sunShadowCascade,Et.directionalShadowMatrix.value=de.state.directionalShadowMatrix,Et.spotLightMatrix.value=de.state.spotLightMatrix,Et.spotLightMap.value=de.state.spotLightMap,Et.pointShadowMatrix.value=de.state.pointShadowMatrix),q.numLightProbeGrids=xe(_.state.lightProbeGridArray),q.currentProgram=Yt,q.uniformsList=null,Yt}function $e(I,H,ce,q,de){let tt=he.get(I),Ue=tt.currentProgram.id+","+q+","+de,Je=tt.programVariants.get(Ue);return Je===void 0?(Je=Pe(I,H,ce),tt.programVariants.set(Ue,Je)):(tt.currentProgram=Je,tt.uniformsList=null,tt.outputColorSpace=q,tt.toneMapping=de),Je}function at(I){if(I.uniformsList===null){let H=I.currentProgram.getUniforms();I.uniformsList=Ll.seqWithValue(H.seq,I.uniforms)}return I.uniformsList}function yt(I,H){let ce=he.get(I);ce.outputColorSpace=H.outputColorSpace,ce.batching=H.batching,ce.batchingColor=H.batchingColor,ce.instancing=H.instancing,ce.instancingColor=H.instancingColor,ce.instancingMorph=H.instancingMorph,ce.skinning=H.skinning,ce.morphTargets=H.morphTargets,ce.morphNormals=H.morphNormals,ce.morphColors=H.morphColors,ce.morphTargetsCount=H.morphTargetsCount,ce.numClippingPlanes=H.numClippingPlanes,ce.numIntersection=H.numClipIntersection,ce.vertexAlphas=H.vertexAlphas,ce.vertexTangents=H.vertexTangents,ce.toneMapping=H.toneMapping}function Ut(I,H,ce,q,de){H.isScene!==!0&&(H=je),Ie.resetTextureUnits();let tt=H.fog,Ue=q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial?H.environment:null,Je=V===null?P.outputColorSpace:V.isXRRenderTarget===!0?V.texture.colorSpace:Nn.workingColorSpace,nt=q.isMeshStandardMaterial||q.isMeshLambertMaterial&&!q.envMap||q.isMeshPhongMaterial&&!q.envMap,_t=L.get(q.envMap||Ue,nt),Ot=q.vertexColors===!0&&!!ce.attributes.color&&ce.attributes.color.itemSize===4,Yt=!!ce.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Et=!!ce.morphAttributes.position,Kt=!!ce.morphAttributes.normal,cn=!!ce.morphAttributes.color,fn=Tr;q.toneMapped&&(V===null||V.isXRRenderTarget===!0)&&(fn=P.toneMapping);let bn=ce.morphAttributes.position||ce.morphAttributes.normal||ce.morphAttributes.color,Dn=bn!==void 0?bn.length:0,Ft=he.get(q),mi=_.state.lights;if(He===!0&&(Lt===!0||I!==D)){let Ee=I===D&&q.id===O;we.setState(q,I,Ee)}let Sn=!1,jt=!1;q.version===Ft.__version?Ft.needsLights&&Ft.lightsStateVersion!==mi.state.version||de.isBatchedMesh&&Ft.batching===!1||!de.isBatchedMesh&&Ft.batching===!0||de.isBatchedMesh&&Ft.batchingColor===!0&&de._colorsTexture===null||de.isBatchedMesh&&Ft.batchingColor===!1&&de._colorsTexture!==null||de.isInstancedMesh&&Ft.instancing===!1||!de.isInstancedMesh&&Ft.instancing===!0||de.isSkinnedMesh&&Ft.skinning===!1||!de.isSkinnedMesh&&Ft.skinning===!0||de.isInstancedMesh&&Ft.instancingColor===!0&&de.instanceColor===null||de.isInstancedMesh&&Ft.instancingColor===!1&&de.instanceColor!==null||de.isInstancedMesh&&Ft.instancingMorph===!0&&de.morphTexture===null||de.isInstancedMesh&&Ft.instancingMorph===!1&&de.morphTexture!==null||Ft.envMap!==_t||q.fog===!0&&Ft.fog!==tt||Ft.numClippingPlanes!==void 0&&(Ft.numClippingPlanes!==we.numPlanes||Ft.numIntersection!==we.numIntersection)||Ft.vertexAlphas!==Ot||Ft.vertexTangents!==Yt||Ft.morphTargets!==Et||Ft.morphNormals!==Kt||Ft.morphColors!==cn||Ft.morphTargetsCount!==Dn||Ft.numLightProbeGrids!==xe(_.state.lightProbeGridArray)?Sn=!0:(Ft.outputColorSpace!==Je||Ft.toneMapping!==fn)&&(jt=!0):(Sn=!0,Ft.__version=q.version);let en=Ft.currentProgram;(Sn===!0||jt===!0)&&(en=jt===!0?$e(q,H,de,Je,fn):Pe(q,H,de),X&&q.isNodeMaterial&&X.onUpdateProgram(q,en,Ft));let Y=!1,te=!1,ee=!1,ie=en.getUniforms(),ke=Ft.uniforms;if(oe.useProgram(en.program)&&(Y=!0,te=!0,ee=!0),q.id!==O&&(O=q.id,te=!0),Y||D!==I){oe.buffers.depth.getReversed()&&I.reversedDepth!==!0&&(I._reversedDepth=!0,I.updateProjectionMatrix()),ie.setValue(J,"projectionMatrix",I.projectionMatrix),ie.setValue(J,"viewMatrix",I.matrixWorldInverse);let xt=ie.map.cameraPosition;xt!==void 0&&xt.setValue(J,Ce.setFromMatrixPosition(I.matrixWorld)),bt.logarithmicDepthBuffer&&ie.setValue(J,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&ie.setValue(J,"isOrthographic",I.isOrthographicCamera===!0),D!==I&&(D=I,te=!0,ee=!0)}if(Ft.needsLights&&(mi.state.sunShadowMap.length>0&&ie.setValue(J,"sunShadowMap",mi.state.sunShadowMap,Ie),mi.state.directionalShadowMap.length>0&&ie.setValue(J,"directionalShadowMap",mi.state.directionalShadowMap,Ie),mi.state.spotShadowMap.length>0&&ie.setValue(J,"spotShadowMap",mi.state.spotShadowMap,Ie),mi.state.pointShadowMap.length>0&&ie.setValue(J,"pointShadowMap",mi.state.pointShadowMap,Ie)),de.isSkinnedMesh){ie.setOptional(J,de,"bindMatrix"),ie.setOptional(J,de,"bindMatrixInverse");let Ee=de.skeleton;Ee&&(Ee.boneTexture===null&&Ee.computeBoneTexture(),ie.setValue(J,"boneTexture",Ee.boneTexture,Ie))}de.isBatchedMesh&&(ie.setOptional(J,de,"batchingTexture"),ie.setValue(J,"batchingTexture",de._matricesTexture,Ie),ie.setOptional(J,de,"batchingIdTexture"),ie.setValue(J,"batchingIdTexture",de._indirectTexture,Ie),ie.setOptional(J,de,"batchingColorTexture"),de._colorsTexture!==null&&ie.setValue(J,"batchingColorTexture",de._colorsTexture,Ie));let rt=ce.morphAttributes;if((rt.position!==void 0||rt.normal!==void 0||rt.color!==void 0)&&z.update(de,ce,en),(te||Ft.receiveShadow!==de.receiveShadow)&&(Ft.receiveShadow=de.receiveShadow,ie.setValue(J,"receiveShadow",de.receiveShadow)),(q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial)&&q.envMap===null&&H.environment!==null&&(ke.envMapIntensity.value=H.environmentIntensity),ke.dfgLUT!==void 0&&(ke.dfgLUT.value=xw()),te){if(ie.setValue(J,"toneMappingExposure",P.toneMappingExposure),Ft.needsLights&&Xt(ke,ee),tt&&q.fog===!0&&Ve.refreshFogUniforms(ke,tt),Ve.refreshMaterialUniforms(ke,q,U,Re,_.state.transmissionRenderTarget[I.id]),Ft.needsLights&&Ft.numLightProbeGrids>0){let Ee=v,xt=0;for(let Zt of _.state.lightProbeGridArray)Zt.texture!==null&&(Ee.textures[xt]=Zt.texture,Ee.min[xt]=Zt.boundingBox.min,Ee.max[xt]=Zt.boundingBox.max,Ee.resolution[xt]=Zt.resolution,Ee.intensity[xt]=Zt.intensity,xt++);for(let Zt in Ee)Ee[Zt].length=xt;ke.probesSH.value=Ee.textures,ke.probesMin.value=Ee.min,ke.probesMax.value=Ee.max,ke.probesResolution.value=Ee.resolution,ke.probesIntensity.value=Ee.intensity}Ll.upload(J,at(Ft),ke,Ie)}if(q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(Ll.upload(J,at(Ft),ke,Ie),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&ie.setValue(J,"center",de.center),ie.setValue(J,"modelViewMatrix",de.modelViewMatrix),ie.setValue(J,"normalMatrix",de.normalMatrix),ie.setValue(J,"modelMatrix",de.matrixWorld),q.uniformsGroups!==void 0){let Ee=q.uniformsGroups;for(let xt=0,Zt=Ee.length;xt<Zt;xt++){let yn=Ee[xt];lt.update(yn,en),lt.bind(yn,en)}}return en}function Xt(I,H){I.ambientLightColor.needsUpdate=H,I.sunLights.needsUpdate=H,I.sunLightShadows.needsUpdate=H,I.directionalLights.needsUpdate=H,I.directionalLightShadows.needsUpdate=H,I.pointLights.needsUpdate=H,I.pointLightShadows.needsUpdate=H,I.spotLights.needsUpdate=H,I.spotLightShadows.needsUpdate=H,I.rectAreaLights.needsUpdate=H,I.hemisphereLights.needsUpdate=H}function Fe(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return k},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return V},this.setRenderTargetTextures=function(I,H,ce){let q=he.get(I);q.__autoAllocateDepthBuffer=I.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),he.get(I.texture).__webglTexture=H,he.get(I.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:ce,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(I,H){let ce=he.get(I);ce.__webglFramebuffer=H,ce.__useDefaultFramebuffer=H===void 0},this.setRenderTarget=function(I,H=0,ce=0){V=I,k=H,T=ce;let q=null,de=!1,tt=!1;if(I){let Je=he.get(I);if(Je.__useDefaultFramebuffer!==void 0){oe.bindFramebuffer(J.FRAMEBUFFER,Je.__webglFramebuffer),$.copy(I.viewport),ge.copy(I.scissor),j=I.scissorTest,oe.viewport($),oe.scissor(ge),oe.setScissorTest(j),O=-1;return}else if(Je.__webglFramebuffer===void 0)Ie.setupRenderTarget(I);else if(Je.__hasExternalTextures)Ie.rebindTextures(I,he.get(I.texture).__webglTexture,he.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){let Ot=I.depthTexture;if(Je.__boundDepthTexture!==Ot){if(Ot!==null&&he.has(Ot)&&(I.width!==Ot.image.width||I.height!==Ot.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ie.setupDepthRenderbuffer(I)}}let nt=I.texture;(nt.isData3DTexture||nt.isDataArrayTexture||nt.isCompressedArrayTexture)&&(tt=!0);let _t=he.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(_t[H])?q=_t[H][ce]:q=_t[H],de=!0):I.samples>0&&Ie.useMultisampledRTT(I)===!1?q=he.get(I).__webglMultisampledFramebuffer:Array.isArray(_t)?q=_t[ce]:q=_t,$.copy(I.viewport),ge.copy(I.scissor),j=I.scissorTest}else $.copy(se).multiplyScalar(U).round(),ge.copy(be).multiplyScalar(U).round(),j=Te;if(ce!==0&&(q=N),oe.bindFramebuffer(J.FRAMEBUFFER,q)&&oe.drawBuffers(I,q),oe.viewport($),oe.scissor(ge),oe.setScissorTest(j),de){let Je=he.get(I.texture);J.framebufferTexture2D(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_CUBE_MAP_POSITIVE_X+H,Je.__webglTexture,ce)}else if(tt){let Je=H;for(let nt=0;nt<I.textures.length;nt++){let _t=he.get(I.textures[nt]);J.framebufferTextureLayer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+nt,_t.__webglTexture,ce,Je)}}else if(I!==null&&ce!==0){let Je=he.get(I.texture);J.framebufferTexture2D(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,Je.__webglTexture,ce)}O=-1};function qe(I){let H=he.get(I);return(H.__readFormat!==I.format||H.__readType!==I.type)&&(H.__readFormat=I.format,H.__readType=I.type,H.__formatReadable=bt.textureFormatReadable(I.format),H.__typeReadable=bt.textureTypeReadable(I.type)),H}this.readRenderTargetPixels=function(I,H,ce,q,de,tt,Ue,Je=0){if(!(I&&I.isWebGLRenderTarget)){dn("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let nt=he.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Ue!==void 0&&(nt=nt[Ue]),Array.isArray(nt)&&(nt=nt[0]),nt){let _t=oe.getBoundFramebuffer(J.READ_FRAMEBUFFER);oe.bindFramebuffer(J.READ_FRAMEBUFFER,nt);try{let Ot=I.textures[Je],Yt=Ot.format,Et=Ot.type;I.textures.length>1&&J.readBuffer(J.COLOR_ATTACHMENT0+Je);let Kt=qe(Ot);if(Kt.__formatReadable===!1){dn("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Kt.__typeReadable===!1){dn("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=I.width-q&&ce>=0&&ce<=I.height-de&&J.readPixels(H,ce,q,de,it.convert(Yt),it.convert(Et),tt)}finally{oe.bindFramebuffer(J.READ_FRAMEBUFFER,_t)}}},this.readRenderTargetPixelsAsync=async function(I,H,ce,q,de,tt,Ue,Je=0){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let nt=he.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Ue!==void 0&&(nt=nt[Ue]),Array.isArray(nt)&&(nt=nt[0]),nt)if(H>=0&&H<=I.width-q&&ce>=0&&ce<=I.height-de){let _t=oe.getBoundFramebuffer(J.READ_FRAMEBUFFER);oe.bindFramebuffer(J.READ_FRAMEBUFFER,nt);let Ot=I.textures[Je],Yt=Ot.format,Et=Ot.type;I.textures.length>1&&J.readBuffer(J.COLOR_ATTACHMENT0+Je);let Kt=qe(Ot);if(Kt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Kt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let cn=J.createBuffer();J.bindBuffer(J.PIXEL_PACK_BUFFER,cn),J.bufferData(J.PIXEL_PACK_BUFFER,tt.byteLength,J.STREAM_READ),J.readPixels(H,ce,q,de,it.convert(Yt),it.convert(Et),0),J.bindBuffer(J.PIXEL_PACK_BUFFER,null),oe.bindFramebuffer(J.READ_FRAMEBUFFER,_t);let fn=J.fenceSync(J.SYNC_GPU_COMMANDS_COMPLETE,0);return J.flush(),await d1(J,fn,4),J.bindBuffer(J.PIXEL_PACK_BUFFER,cn),J.getBufferSubData(J.PIXEL_PACK_BUFFER,0,tt),J.bindBuffer(J.PIXEL_PACK_BUFFER,null),J.deleteBuffer(cn),J.deleteSync(fn),tt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(I,H=null,ce=0){let q=Math.pow(2,-ce),de=Math.floor(I.image.width*q),tt=Math.floor(I.image.height*q),Ue=H!==null?H.x:0,Je=H!==null?H.y:0;Ie.setTexture2D(I,0),oe.activeTexture(J.TEXTURE0),J.copyTexSubImage2D(J.TEXTURE_2D,ce,0,0,Ue,Je,de,tt),oe.unbindTexture()},this.copyTextureToTexture=function(I,H,ce=null,q=null,de=0,tt=0){let Ue,Je,nt,_t,Ot,Yt,Et,Kt,cn,fn=I.isCompressedTexture?I.mipmaps[tt]:I.image;if(ce!==null)Ue=ce.max.x-ce.min.x,Je=ce.max.y-ce.min.y,nt=ce.isBox3?ce.max.z-ce.min.z:1,_t=ce.min.x,Ot=ce.min.y,Yt=ce.isBox3?ce.min.z:0;else{let ie=Math.pow(2,-de);Ue=Math.floor(I.width*ie),Je=Math.floor(I.height*ie),I.isDataArrayTexture?nt=fn.depth:I.isData3DTexture?nt=Math.floor(fn.depth*ie):nt=1,_t=0,Ot=0,Yt=0}q!==null?(Et=q.x,Kt=q.y,cn=q.z):(Et=0,Kt=0,cn=0);let bn=it.convert(H.format),Dn=it.convert(H.type),Ft;H.isData3DTexture?(Ie.setTexture3D(H,0),Ft=J.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(Ie.setTexture2DArray(H,0),Ft=J.TEXTURE_2D_ARRAY):(Ie.setTexture2D(H,0),Ft=J.TEXTURE_2D),oe.activeTexture(J.TEXTURE0),oe.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,H.flipY),oe.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),oe.pixelStorei(J.UNPACK_ALIGNMENT,H.unpackAlignment);let mi=oe.getParameter(J.UNPACK_ROW_LENGTH),Sn=oe.getParameter(J.UNPACK_IMAGE_HEIGHT),jt=oe.getParameter(J.UNPACK_SKIP_PIXELS),en=oe.getParameter(J.UNPACK_SKIP_ROWS),Y=oe.getParameter(J.UNPACK_SKIP_IMAGES);oe.pixelStorei(J.UNPACK_ROW_LENGTH,fn.width),oe.pixelStorei(J.UNPACK_IMAGE_HEIGHT,fn.height),oe.pixelStorei(J.UNPACK_SKIP_PIXELS,_t),oe.pixelStorei(J.UNPACK_SKIP_ROWS,Ot),oe.pixelStorei(J.UNPACK_SKIP_IMAGES,Yt);let te=I.isDataArrayTexture||I.isData3DTexture,ee=H.isDataArrayTexture||H.isData3DTexture;if(I.isDepthTexture){let ie=he.get(I),ke=he.get(H),rt=he.get(ie.__renderTarget),Ee=he.get(ke.__renderTarget);oe.bindFramebuffer(J.READ_FRAMEBUFFER,rt.__webglFramebuffer),oe.bindFramebuffer(J.DRAW_FRAMEBUFFER,Ee.__webglFramebuffer);for(let xt=0;xt<nt;xt++)te&&(J.framebufferTextureLayer(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,he.get(I).__webglTexture,de,Yt+xt),J.framebufferTextureLayer(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,he.get(H).__webglTexture,tt,cn+xt)),J.blitFramebuffer(_t,Ot,_t+Ue,Ot+Je,Et,Kt,Et+Ue,Kt+Je,J.DEPTH_BUFFER_BIT,J.NEAREST);oe.bindFramebuffer(J.READ_FRAMEBUFFER,null),oe.bindFramebuffer(J.DRAW_FRAMEBUFFER,null)}else if(de!==0||I.isRenderTargetTexture||he.has(I)){let ie=he.get(I),ke=he.get(H);oe.bindFramebuffer(J.READ_FRAMEBUFFER,G),oe.bindFramebuffer(J.DRAW_FRAMEBUFFER,F);for(let rt=0;rt<nt;rt++)te?J.framebufferTextureLayer(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,ie.__webglTexture,de,Yt+rt):J.framebufferTexture2D(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,ie.__webglTexture,de),ee?J.framebufferTextureLayer(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,ke.__webglTexture,tt,cn+rt):J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,ke.__webglTexture,tt),de!==0?J.blitFramebuffer(_t,Ot,_t+Ue,Ot+Je,Et,Kt,Et+Ue,Kt+Je,J.COLOR_BUFFER_BIT,J.NEAREST):ee?J.copyTexSubImage3D(Ft,tt,Et,Kt,cn+rt,_t,Ot,Ue,Je):J.copyTexSubImage2D(Ft,tt,Et,Kt,_t,Ot,Ue,Je);oe.bindFramebuffer(J.READ_FRAMEBUFFER,null),oe.bindFramebuffer(J.DRAW_FRAMEBUFFER,null)}else ee?I.isDataTexture||I.isData3DTexture?J.texSubImage3D(Ft,tt,Et,Kt,cn,Ue,Je,nt,bn,Dn,fn.data):H.isCompressedArrayTexture?J.compressedTexSubImage3D(Ft,tt,Et,Kt,cn,fn.width,fn.height,nt,bn,fn.data):J.texSubImage3D(Ft,tt,Et,Kt,cn,Ue,Je,nt,bn,Dn,fn):I.isDataTexture?J.texSubImage2D(J.TEXTURE_2D,tt,Et,Kt,Ue,Je,bn,Dn,fn.data):I.isCompressedTexture?J.compressedTexSubImage2D(J.TEXTURE_2D,tt,Et,Kt,fn.width,fn.height,bn,fn.data):J.texSubImage2D(J.TEXTURE_2D,tt,Et,Kt,Ue,Je,bn,Dn,fn);oe.pixelStorei(J.UNPACK_ROW_LENGTH,mi),oe.pixelStorei(J.UNPACK_IMAGE_HEIGHT,Sn),oe.pixelStorei(J.UNPACK_SKIP_PIXELS,jt),oe.pixelStorei(J.UNPACK_SKIP_ROWS,en),oe.pixelStorei(J.UNPACK_SKIP_IMAGES,Y),tt===0&&H.generateMipmaps===!0&&H.mipmapsAutoUpdate===!0&&J.generateMipmap(Ft),oe.unbindTexture()},this.initRenderTarget=function(I){he.get(I).__webglFramebuffer===void 0&&Ie.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?Ie.setTextureCube(I,0):I.isData3DTexture?Ie.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?Ie.setTexture2DArray(I,0):Ie.setTexture2D(I,0),oe.unbindTexture()},this.resetState=function(){k=0,T=0,V=null,oe.reset(),ft.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Gs}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Nn._getDrawingBufferColorSpace(e),t.unpackColorSpace=Nn._getUnpackColorSpace()}};var Cn=[.6101936608636911,.7086119932610606,.3543059966305303],Kf=[[-.93,.52,-1.78],[.93,.52,-1.78],[-.93,.52,1.28],[.93,.52,1.28]],Pr=[-.42,1.06,1.3],ro={ute:5.2,gum1:11,gum2:11,gum3:8,spinifex:1.7,rock1:1.9,rock2:1.9,mound:3.4,dune:14},Qc={dinoRight:12,dinoLeft:12,stall:6,chest:4,ride:5.2,robot:7.5,baby:2.6},jf={daisy:12.5,bloom:10.5,tulip:10,wattle:12,brush:12,toadstool:6,tuft:5,clover:3.2,ladybird:2,can:9,snapPot:8.5},eu={fig:14,fanpalm:12,treefern:8.5,bigleaf:5,fern:2.6,hibiscus:4,scute:2.8,walker:9,crocFace:24,thicket:8,banana:6.5},va={sheep:2.4,graze:2.4,doze:2,turbine:20,shed:15,fence:4.6,bale:2.8,pine:12,homestead:10,signpost:9,bigBody:26,swing:20,posy:1.7,spike:1.8,snowman:4.6,welcome:13,gum1:11,gum2:11,gum3:8,rock1:1.9,cow:3.8,cowGraze:3.8},K1=[2.073639537722758,-2.073639537722758],j1={dino:[0,.44,.2],pack:[0,.74,.2],cape:[0,.96,.17],roo:[0,.42,.18],cat:[0,.42,.2],shark:[0,.52,.18]},Lr={teal:"#189a93",alloy:"#c3c3d2",dark:"#2f2a48",tyre:"#37303a",hub:"#e9e4ec",red:"#ea2a20",cream:"#f6ecdd",seat:"#8a5a3c",shirt:"#dd2f26",navy:"#2c2f5c",skin:"#f3b48e",cheek:"#ee8a76",hair:"#5d3520",hat:"#a96a35",band:"#4a2c1c",yellow:"#f4bd1e",gold:"#f7bb1c",goldDeep:"#d98f0c",black:"#1d1820",bark:"#f0dcc0",barkPink:"#d9a583",leaf:"#7f9f4c",leafCool:"#8aa86a",dino:"#6fae45",dinoDark:"#4b8f3a",dinoBelly:"#a9cf6d",shark:"#74808f",wood:"#9a5a2c",woodDark:"#7c4522",pink:"#f27fb2",purple:"#9b6bd3",blue:"#4b9be0",tongue:"#ec7f8c",spin:"#cdb552",spinTip:"#e6d58a",rock:"#efb888",rockRed:"#cf6a43",mound:"#c9592f",hill:"#e0704a",hillFar:"#df7f58",hillPale:"#ec8d5e",sand:"#ff9d5c",sandDeep:"#f58c4e",cloud:"#fbe0cc",orange:"#f58a1f",cape:"#ff9a1c",tray:"#c3c3d1",suitWhite:"#eceef3",steel:"#b4bece",steelDark:"#8490a6",hero:"#7b4fc6",heroTrim:"#ffb21e",roo:"#c4875a",rooLight:"#eccb9c",cowHat:"#d8a05a",felt:"#c39d72",plait:"#5a3a26",vest:"#7a4526",denim:"#4a78b8",fire:"#e2a52a",fireBand:"#f1f4d8",helmet:"#df3324",robe:"#5546b4",cat:"#f486b8",catTrim:"#a472dc",sharkSkin:"#75869a",sharkBelly:"#eaf0f5",spike:"#f7c52c",pirate:"#342c44",stripe:"#d8342c",boot:"#5b3a24",cuff:"#8a5a34",skirt:"#f58cc0",shoe:"#8e63cf",tie:"#ff6fae",sock:"#fbf3e4",leather:"#6b4128",kerchief:"#d93a2c",panel:"#8d98ab",button:"#3d8fe0",wicker:"#d9a04e",wickerDark:"#a96a2e",blanket:"#189a94",rope:"#6b4129",tan:"#c98647",tanLight:"#f0cfa0",nose:"#e58f8a",bandana:"#dd3226",duck:"#ffcb1f",beak:"#f5821e",surf:"#fbeedb",surfPink:"#f27fb3",surfBlue:"#4b9be1",teddy:"#a8713f",teddyLight:"#dfb27c",horn:"#cfa56c",hornTip:"#5b4436",tabby:"#ee9238",tabbyDark:"#b85f1c",rocket:"#e23a2d",flameOut:"#ff8a1c",flameIn:"#ffd23c",frame:"#f27fb4",lens:"#241c2c",gift:"#8f5fd6",ribbon:"#ffc928",jar:"#a9d8e6",jarRim:"#6fb4cc",bread:"#f6dfb2",crust:"#c9843f",snag:"#a4502b",sauce:"#d92b20",fish:"#ff8f3a",fishFin:"#f4682a",stem:"#5a9c3c",stemDark:"#4f8c34",leafy:"#86bf48",petalWhite:"#fbf3e8",petal:"#f37fb4",tulip:"#ea4a5e",wattle:"#ffcd2a",wattleLeaf:"#86a86c",brush:"#df2a3b",brushTip:"#ffb84a",toad:"#e2382d",stalk:"#f3e4cc",blade:"#6fb23f",bladeTip:"#b7dc66",tin:"#c9523a",tinRim:"#9ad4e8",terra:"#c9683c",terraRim:"#dc8150",soil:"#5b3b2b",snap:"#64b53d",snapDark:"#3f8e37",snapPink:"#f0638e",bee:"#ffc41f",beeDark:"#3b2a31",wing:"#e2f1f6",grub:"#9ad14d",grubFoot:"#f5a42d",jungle:"#46a04a",jungleVein:"#8fcf62",picket:"#f8efe1",flutter:"#f58cc2",croc:"#6fa552",crocDark:"#3f7d49",crocPale:"#b9d27e",bark2:"#94604f",bark2Pale:"#bd8465",canopy:"#2f9d62",canopyLight:"#6cc258",palm:"#3fb163",palmDark:"#1f8157",frond:"#7ccb52",frondDark:"#2f9455",vine:"#4c9b45",hib:"#ff7fbe",hibDeep:"#d8488f",moon:"#fbe7ae",moonDent:"#c9a570",moonPink:"#ff9db6",ink:"#3b2a4a",star:"#ffe27a",eyeGold:"#ffc936",iris:"#58c27a",wool:"#fbf4e6",woolDark:"#4a3a44",gust:"#e4eefb",zed:"#f2ecff",fleece:"#fbf3e2",fleeceShade:"#e9dcc4",face:"#e8bd9c",faceLight:"#f4d6bd",hoof:"#6b4a3c",horn2:"#a87a48",skyBoard:"#6fb7e6",grassBoard:"#69ab3c",white2:"#f7f5f0",steel2:"#cfd8e2",tinPale:"#dc6f50",timber:"#b98250",timberDark:"#8c5a35",rail:"#cfa878",railDark:"#a67c50",straw:"#eac25a",strawDark:"#cf9e3c",pine:"#2f7d4d",pinePale:"#4fa35f",down:"#7dbb45",downPale:"#a5d160",downGold:"#dccb5a",downDark:"#5da041",creamWall:"#f4e6c8",tray2:"#f2efe6",posy:"#f48fc0",snow:"#f4f7fc",snowBlue:"#dbe6f5",carrot:"#f2852e",scarf:"#e2453a",cowWhite:"#f8f1e4",cowBlack:"#3b3436",cowBrown:"#a4552f",cowBrown2:"#8a4426",muzzle:"#eda79c",roo2:"#a86d44",rooBelly:"#ecd0ab",rooDark:"#5f4232",joey:"#d69c6c"};var{sin:Qf,cos:Q1,abs:yw,PI:iu}=Math,oo=(i,e,t)=>{let n=t<=i?0:t>=e?1:(t-i)/(e-i);return n*n*(3-2*n)},vw=480,Po=2*iu/vw,ys=[[8,1,.9],[2.6,3,2.2]],ex=34,tu=[180,330],nu=[870,1020],ed=204;var tx=5.6,zn=i=>i<=tu[0]||i>=nu[1]?0:ex*(oo(tu[0],tu[1],i)-oo(nu[0],nu[1],i)),Zn=i=>ys[0][0]*Qf(ys[0][1]*Po*i+ys[0][2])+ys[1][0]*Qf(ys[1][1]*Po*i+ys[1][2]),_a=(i,e)=>Zn(i)+e*zn(i),ht={on:!1,shift:0,m:0,lane:0};function qs(i,e){let t=ht.on&&i>330&&i<870,n=ht.on?zn(i):0,s=yw(e)-n,r=0;if(t&&(r=oo(0,.9,.5+.5*Q1((i-375)/90*2*iu))*tx*(1-oo(-22,-3,e))*(1-oo(34,106,s))+(.5-.5*Q1((i-330)/60*2*iu))*.9*oo(3,22,e)*(1-oo(30,70,s))),s>15&&s<104){let o=e<0?0:2.1;r+=oo(15,58,s)*(1-oo(62,104,s))*(5.2+3.1*Qf(i*Po*3+o)+1.5*Qf(i*Po*7+o*2.3))}return r}var Dr=(i,e)=>{let t=ht.shift-e;return qs(t,i-Zn(t))},is=i=>{let e=i.toFixed(9).replace(/0+$/,"");return e.endsWith(".")?e+"0":e},nx=`
uniform vec2 uHills; /* 0: no hills here. 1: a farm road without the split. 2: with it. And how far run is ahead of the loop */
float hillMid(float s) { return ${is(ys[0][0])} * sin(${is(ys[0][1]*Po)} * s + ${is(ys[0][2])}) + ${is(ys[1][0])} * sin(${is(ys[1][1]*Po)} * s + ${is(ys[1][2])}); }
float hill(vec2 p) {
  float run = uHills.y - p.y, u = p.x - hillMid(run), on = uHills.x > 1.5 ? 1.0 : 0.0, g = on * ${is(ex)} * (smoothstep(${is(tu[0])}, ${is(tu[1])}, run) - smoothstep(${is(nu[0])}, ${is(nu[1])}, run)), inside = on * step(330.0, run) * step(run, 870.0), e = abs(u) - g, side = u < 0.0 ? 0.0 : 2.1;
  float big = smoothstep(0.0, 0.9, 0.5 + 0.5 * cos((run - 375.0) * ${is(2*iu/90)})), low = 0.5 - 0.5 * cos((run - 330.0) * ${is(2*iu/60)});
  return inside * (big * ${is(tx)} * (1.0 - smoothstep(-22.0, -3.0, u)) * (1.0 - smoothstep(34.0, 106.0, e)) + low * 0.9 * smoothstep(3.0, 22.0, u) * (1.0 - smoothstep(30.0, 70.0, e))) + smoothstep(15.0, 58.0, e) * (1.0 - smoothstep(62.0, 104.0, e)) * (5.2 + 3.1 * sin(run * ${is(Po*3)} + side) + 1.5 * sin(run * ${is(Po*7)} + side * 2.3));
}
`;var ao=i=>{let e=[1,3,5].map(t=>parseInt(i.slice(t,t+2),16)/255);return new ye(e[0]*e[0],e[1]*e[1],e[2]*e[2])};var su=new ye(Math.sin(1.08),.1,-Math.cos(1.08)).normalize(),_w="#f2b067",xn=(...i)=>new ye(...i),ss=[{sky:[xn(.957,.694,.396),xn(.892,.7,.462),xn(.725,.69,.625),xn(.44,.655,.735),xn(.285,.615,.755),xn(1,.885,.63)],light:{uSunC:xn(1.12,.9,.66),uSkyC:xn(.4,.42,.56),uGndC:xn(.46,.24,.16),uRimC:xn(1,.55,.22),uFogC:ao(_w)},dust:[.8,.29,.12]},{sky:[xn(.985,.8,.765),xn(.955,.795,.8),xn(.825,.79,.86),xn(.555,.745,.9),xn(.36,.665,.88),xn(1,.945,.84)],light:{uSunC:xn(1.1,.97,.8),uSkyC:xn(.44,.47,.6),uGndC:xn(.3,.34,.17),uRimC:xn(.95,.66,.46),uFogC:ao("#f3cbbd")},dust:[.5,.25,.12]},{sky:[xn(.975,.62,.66),xn(.83,.525,.73),xn(.56,.415,.76),xn(.34,.335,.69),xn(.185,.215,.53),xn(.9,.7,.86)],light:{uSunC:xn(1,.93,.98),uSkyC:xn(.46,.46,.76),uGndC:xn(.27,.27,.34),uRimC:xn(.85,.66,1),uFogC:ao("#c08fc4")},mist:ao("#d3bfdb"),dust:[.42,.21,.17]},{sky:[xn(.975,.93,.815),xn(.9,.915,.87),xn(.745,.865,.92),xn(.455,.725,.925),xn(.255,.59,.88),xn(1,.965,.84)],light:{uSunC:xn(1.13,1.02,.82),uSkyC:xn(.43,.5,.62),uGndC:xn(.31,.36,.18),uRimC:xn(.95,.8,.54),uFogC:ao("#dfe5d6")},dust:[.56,.33,.16],dusk:[.36,.26,.34],snow:[xn(.93,.925,.945),xn(.89,.905,.94),xn(.825,.865,.93),xn(.69,.775,.89),xn(.56,.675,.84),xn(.985,.96,.945)]}],Pt={uL:{value:new ye(...Cn)},uSunDir:{value:su.clone()},uSunC:{value:ss[0].light.uSunC.clone()},uSkyC:{value:ss[0].light.uSkyC.clone()},uGndC:{value:ss[0].light.uGndC.clone()},uRimC:{value:ss[0].light.uRimC.clone()},uFogC:{value:ss[0].light.uFogC.clone()},uTex:{value:null},uDent:{value:null},uBend:{value:0},uHeave:{value:new ni},uHills:{value:new wn},uSnow:{value:0},uSoft:{value:null},uTime:{value:0},uStorm:{value:0},uFlash:{value:0},uShade:{value:1},uDusk:{value:xn(.36,.15,.27)},uMoon:{value:0},uWet:{value:0},uMist:{value:0},uSky:{value:ss[0].sky}};function ix(){let e=new Uint8Array(262144),t=[[8,.55],[21,.3],[47,.15]],n=new Float32Array(4096),s=7;for(let a=0;a<4096;a++)s=s*16807%2147483647,n[a]=s/2147483647;let r=(a,c,m)=>n[a*57+c*911+m*1733+a*c%13*71&4095],o=new Float32Array(256*256*4);for(let[a,c]of t)for(let m=0;m<256;m++){let g=m/256*a,h=Math.floor(g),x=(h+1)%a,y=g-h;y=y*y*(3-2*y);for(let w=0;w<256;w++){let d=w/256*a,f=Math.floor(d),b=(f+1)%a,S=d-f;S=S*S*(3-2*S);for(let v=0;v<4;v++){let A=r(f,h,v+a),_=r(b,h,v+a),u=r(f,x,v+a),M=r(b,x,v+a),R=A+(_-A)*S;o[(m*256+w)*4+v]+=c*(R+(u+(M-u)*S-R)*y)}}}for(let a=0;a<o.length;a++)e[a]=Math.max(0,Math.min(255,o[a]*255));let l=new ir(e,256,256,ps);return l.wrapS=l.wrapT=Mo,l.magFilter=wi,l.minFilter=Ar,l.generateMipmaps=!0,l.anisotropy=2,l.needsUpdate=!0,l}var R0=i=>i<0?0:i>1?1:i*i*(3-2*i);function sx(){let t=new Float32Array(262144),n=new Float32Array(512*512),s=new Uint8Array(512*512*4),r=11,o=()=>(r=r*16807%2147483647)/2147483647,l=(w,d,f)=>{let b=Float32Array.from({length:d*d},o);for(let S=0;S<512;S++){let v=S/512*d,A=v|0,_=(A+1)%d,u=v-A;u=u*u*(3-2*u);for(let M=0;M<512;M++){let R=M/512*d,P=R|0,B=(P+1)%d,X=R-P;X=X*X*(3-2*X);let N=b[A*d+P],G=b[A*d+B],F=b[_*d+P],k=b[_*d+B],T=N+(G-N)*X;w[S*512+M]+=f*(T+(F+(k-F)*X-T)*u-.5)}}};l(n,5,.75),l(n,13,.45),l(t,7,9),l(t,19,2.2);let a=Array.from({length:6},()=>o()*9);for(let w=0;w<120;w++){let d=o()*6.283,f=Math.cos(d),b=Math.sin(d),S=w%9===2,v=S?48+o()*30:24+o()*30,A=S?19+o()*9:v*(.6+o()*.3),_=Math.floor(o()*512),u=Math.floor(o()*512),M=2.3+o()*2.4,R=(o()-.5)*2.6,P=o()*9,B=w%11===3,X=Math.ceil(v*1.35),N=t[u*512+_];for(let G=-X;G<=X;G++)for(let F=-X;F<=X;F++){let k=(F*f+G*b)/v,T=(G*f-F*b)/A,V=1+.1*Math.sin(Math.atan2(T,k)*2+P)+.06*Math.sin(Math.atan2(T,k)*3+P*2),O=Math.sqrt(k*k+T*T)/V;if(O>1.34)continue;let D=(u+G&511)*512+(_+F&511),$=R0((1.12-O)/.62)*.82,ge=Math.exp(-(O-1.06)*(O-1.06)*26);t[D]+=(N-M*(1-O*O*.8)+R*k-t[D])*$+.42*ge,B&&O<.7&&(t[D]+=.17*R0((.7-O)/.4)*Math.sin(G*1.15+5*Math.exp(-F*F/160)+Math.sin(F*.2+a[w%6])*1.4)*R0(.5+.7*Math.sin(F*.31+P)+.6*Math.sin(G*.23+P*2)))}}for(let w=0;w<16;w++){let d=o()*512,f=o()*512,b=o()*6.283,S=(o()-.5)*.12,v=7+o()*16;for(let A=0;A<v;A++){b+=S,d+=Math.cos(b),f+=Math.sin(b);let _=Math.sin((A+.5)/v*Math.PI);for(let u=-4;u<=4;u++)for(let M=-4;M<=4;M++){let R=Math.round(d)+M-d,P=Math.round(f)+u-f,B=R*R+P*P;t[(Math.round(f)+u&511)*512+(Math.round(d)+M&511)]-=.16*_*Math.exp(-B/2.6)}}}l(t,59,.4),l(t,101,.16);let c=w=>w/(1+Math.abs(w)*1.7),m=w=>Math.max(0,Math.min(255,Math.round(w*255)));for(let w=0;w<512;w++)for(let d=0;d<512;d++){let f=w*512+d,b=t[w*512+(d+1&511)]-t[w*512+(d-1&511)],S=t[(w+1&511)*512+d]-t[(w-1&511)*512+d];s[f*4]=m(.5+c(b*.44)),s[f*4+1]=m(.5+c(S*.44)),s[f*4+2]=m(.55+t[f]*.045),s[f*4+3]=m(.5+n[f])}let g=new ir(s,512,512,ps);g.wrapS=g.wrapT=Mo,g.magFilter=wi,g.minFilter=Ar,g.generateMipmaps=!0,g.anisotropy=2,g.needsUpdate=!0;let h=512/4,x=new Uint8Array(h*h*4);for(let w=0;w<h;w++)for(let d=0;d<h;d++)for(let f=0;f<4;f++){let b=0;for(let S=-2;S<6;S++)for(let v=-2;v<6;v++)b+=s[((w*4+S&511)*512+(d*4+v&511))*4+f];x[(w*h+d)*4+f]=Math.round(b/64)}let y=new ir(x,h,h,ps);return y.wrapS=y.wrapT=Mo,y.magFilter=y.minFilter=wi,y.needsUpdate=!0,Pt.uSoft.value=y,g}var rx=25,C0=36e-5,bw=(i,e,t)=>C0*Math.max(0,Math.hypot(i-t.x,e-t.z)-rx)**2,ba=44,ox=`uniform float uMist; float murk(float d) { return uMist * (0.10 + 0.90 * smoothstep(7.0, ${ba}.0, d)); }`,ax=12*Math.PI/480,ru=i=>{let e=Pt.uHeave.value;return e.x*(.5-.5*Math.cos(i*ax+e.y))},I0=(i,e,t)=>ru(e)+(Pt.uHills.value.x?Dr(i,e):0)-Pt.uHeave.value.z*Math.min(50,Math.max(0,Math.abs(i-t.x)-14))**2,Ul=(i,e,t)=>I0(i,e,t)-bw(i,e,t),td=`uniform float uBend; uniform vec4 uHeave; ${nx}
vec3 bend(vec3 w, float hang) {
  vec2 q = w.xz - cameraPosition.xz; float r = length(q), d = max(r - ${rx}.0, 0.0), e = clamp(abs(q.x) - 14.0, 0.0, 50.0);
  #ifndef STIFF
    float up = hang > 0.5 ? 8.4 : clamp(w.y - 1.2, 0.0, 9.0);
    if (uHills.x > 0.5) { if (uHeave.w != 0.0) {
      #ifdef BAKED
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
  w.y += uHeave.x * (0.5 - 0.5 * cos(w.z * ${ax.toFixed(8)} + uHeave.y)) * (1.0 - smoothstep(170.0, 235.0, r)) - uBend * d * d - uHeave.z * e * e; return w;
}
vec3 bend(vec3 w) { return bend(w, 0.0); }
`,Sw=`
attribute vec4 nrm; attribute vec4 col;
uniform vec3 uTint; uniform float uFreq, uHaze, uTime, uStorm;
${ox}
invariant gl_Position; // so pieces drawn in different ways still meet exactly, with no pinholes between them
centroid varying vec3 vN; centroid varying vec3 vC; centroid varying vec3 vS; varying vec3 vV; varying vec2 vUv;
#ifdef ROUND
varying vec3 vO; varying vec3 vM;
#endif
#ifdef NECK
uniform vec3 uP[4];
#endif
${td}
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
}`,Mw=`
uniform sampler2D uTex, uDent; uniform vec3 uL, uSunDir, uSunC, uSkyC, uGndC, uRimC, uFogC; uniform float uLump, uGlow, uTime, uFreq, uWet, uSnow; uniform mat4 modelMatrix;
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
  #ifdef SNOWY // a thick white blanket on whatever faces the sky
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
      if (uKind > 3.5) { float g = max(dot(N, normalize(uL + V)), 0.0); g *= g; g *= g; c = c * 0.92 + vec3(1.0, 0.72, 0.25) * (0.22 * g * lit.y + 0.16 * smoothstep(0.35, 0.95, N.y) + 0.30 * f * f * lit.x); }
    #endif
  #endif
  #ifdef GROUND
    c += (uSkyC + uFogC * 0.5) * (uWet * lit.x * (0.01 + 0.13 * f * f * f * f) * smoothstep(0.35, 0.85, t1.z)); // wet ground catches the sky, mostly on its high spots
  #endif
  c = mix(c, uFogC, lit.z);
  gl_FragColor = vec4(sqrt(max(c, 0.0)), 1.0);
}`;function ut({tint:i=[1,1,1],lump:e=.5,freq:t=.62,glow:n=0,ground:s=!1,water:r=!1,neck:o=null,paint:l=!1,round:a=l,backdrop:c=!1,up:m=!1,haze:g=.3,tracks:h=!1,foam:x=!1,melt:y=!1,baked:w=!1,stiff:d=!1,snowy:f=!1}={}){let b=new Ei({vertexShader:Sw,fragmentShader:Mw,defines:{},uniforms:{...Pt,uTint:{value:new ye(...i)},uLump:{value:e},uFreq:{value:t},uGlow:{value:n},uHaze:{value:g}}});return(s||r)&&(b.defines.GROUND=1),r&&(b.defines.WATER=1),o&&(b.defines.NECK=1,b.uniforms.uP={value:o}),l&&(b.defines.PAINT=1,b.uniforms.uKind={value:0}),a&&(b.defines.ROUND=1),c&&(b.defines.BACKDROP=1),m&&(b.defines.UP=1),h&&(b.defines.TRACKS=1),x&&(b.defines.FOAM=1),w&&(b.defines.BAKED=1),d&&(b.defines.STIFF=1),f&&(b.defines.SNOWY=1),y&&(b.defines.MELT=1,b.uniforms.uMelt={value:1}),b}function Xn(i,e=.62,t=!1){return new Ei({defines:t?{BAKED:1,STIFF:1}:{},blending:ef,blendSrc:Bc,blendDst:nf,blendSrcAlpha:Bc,blendDstAlpha:tf,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3,uniforms:{map:{value:i},k:{value:e},uShade:Pt.uShade,uDusk:Pt.uDusk,uBend:Pt.uBend,uHeave:Pt.uHeave,uHills:Pt.uHills,uMist:Pt.uMist},vertexShader:`varying vec3 vT; ${td} ${ox}
    void main(){ mat4 m = modelMatrix;
      #ifdef USE_INSTANCING
        m = m * instanceMatrix;
      #endif
      vec4 w = m * vec4(position,1.0); float edge = sqrt(max(cameraPosition.y, 1.0) / max(uBend, 1e-5) + 625.0); vT = vec3(uv, 1.0 - smoothstep(0.7, 0.97, length(cameraPosition.xz - w.xz) / edge)); vT.z *= 1.0 - murk(distance(cameraPosition, w.xyz)); w.xyz = bend(w.xyz); if (uHills.x > 0.5) { vec3 c = cameraPosition - w.xyz; float l = length(c); w.xyz += c * min(0.5, (0.25 + 0.035 * l) / l); } /* among hills a shadow can be hidden behind one, so its depth counts, but it's held a little towards you, clear of the grass */ gl_Position = projectionMatrix * viewMatrix * w; }`,fragmentShader:"uniform sampler2D map; uniform float k, uShade; uniform vec3 uDusk; varying vec3 vT; void main(){ gl_FragColor = vec4(mix(vec3(1.0), uDusk, texture2D(map, vT.xy).r * k * uShade * vT.z), 1.0); }"})}function lx(){let i=new dt(new Dc(1,48,20,0,Math.PI*2,0,Math.PI*.6),new Ei({side:qi,depthWrite:!1,uniforms:{uSoft:Pt.uSoft,uSunDir:Pt.uSunDir,uFogC:Pt.uFogC,uStorm:Pt.uStorm,uFlash:Pt.uFlash,uMist:Pt.uMist,uSky:Pt.uSky,uMoon:Pt.uMoon},vertexShader:`varying vec3 vD; varying vec2 vT; void main(){ vD = position; float across = atan(position.x, abs(position.z) + 1e-4); vT = vec2(across * 0.55 + position.y * 0.5, position.y * 1.35 + 0.42); // mirrored behind you, so there's no join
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
      }`}));return i.frustumCulled=!1,i.renderOrder=-10,i}function nd(i){let e=new Uint32Array(i,0,1)[0],t=JSON.parse(new TextDecoder().decode(new Uint8Array(i,4,e))),n=4+e,s={};for(let r in t){let o=t[r],l=new Int16Array(i,n+o.p,o.n*4),a=new Float32Array(o.n*3),c=o.s/32767;for(let m=0;m<o.n;m++)a[m*3]=l[m*4]*c,a[m*3+1]=l[m*4+1]*c,a[m*3+2]=l[m*4+2]*c;s[r]={n:o.n,pos:a,nrm:new Int8Array(i,n+o.r,o.n*4),col:new Uint8Array(i,n+o.c,o.n*4),idx:new Uint16Array(i,n+o.i,o.t)}}return s}function Bt(i){let e=new vi;return e.setAttribute("position",new Jn(i.pos,3)),e.setAttribute("nrm",new Jn(i.nrm,4,!0)),e.setAttribute("col",new Jn(i.col,4,!0)),e.setIndex(new Jn(i.idx,1)),e.computeBoundingSphere(),e}function ii(i){let e=0,t=0;for(let o of i)e+=o.m.n,t+=o.m.idx.length;let n={n:e,pos:new Float32Array(e*3),nrm:new Int8Array(e*4),col:new Uint8Array(e*4),idx:e>65535?new Uint32Array(t):new Uint16Array(t)},s=0,r=0;for(let{m:o,x:l=0,y:a=0,z:c=0,s:m=1,r:g=0,tint:h=1}of i){let x=Math.cos(g)*m,y=Math.sin(g)*m,w=Math.cos(g),d=Math.sin(g);for(let f=0;f<o.n;f++){let b=s+f,S=o.pos[f*3],v=o.pos[f*3+2],A=o.nrm[f*4],_=o.nrm[f*4+2];n.pos[b*3]=S*x+v*y+l,n.pos[b*3+1]=o.pos[f*3+1]*m+a,n.pos[b*3+2]=v*x-S*y+c,n.nrm[b*4]=A*w+_*d,n.nrm[b*4+1]=o.nrm[f*4+1],n.nrm[b*4+2]=_*w-A*d,n.nrm[b*4+3]=o.nrm[f*4+3];for(let u=0;u<3;u++)n.col[b*4+u]=Math.min(255,o.col[f*4+u]*h);n.col[b*4+3]=o.col[f*4+3]}for(let f=0;f<o.idx.length;f++)n.idx[r+f]=o.idx[f]+s;s+=o.n,r+=o.idx.length}return n}var ln=480,Rt=60,Fn=4.7,vs=450,ux=8,Sa=205,No=275,Fs=160,cx=(i,e)=>(i=(i%ln+ln)%ln,Math.abs(i-vs)<17||Math.abs(i-Sa)<17&&Math.abs(e)<24||Math.abs(i-No)<14&&e>2&&e<15||Math.abs(i-Fs)<14&&Math.abs(e)<9),lo=Math.PI*2/ln,hx=[[[15,1,0],[6,3,1]],[[9,2,.6],[4.5,3,2.4]],[[12,2,.5236],[4,5,.5236]],ys],[Lo,Do]=hx[0],or=i=>{[Lo,Do]=hx[i]},pn=i=>Lo[0]*Math.sin(Lo[1]*lo*i+Lo[2])+Do[0]*Math.sin(Do[1]*lo*i+Do[2])+(ht.m?ht.m*zn(i+ht.shift):0),rs=i=>Lo[0]*Lo[1]*lo*Math.cos(Lo[1]*lo*i+Lo[2])+Do[0]*Do[1]*lo*Math.cos(Do[1]*lo*i+Do[2])+(ht.m?ht.m*(zn(i+ht.shift+.5)-zn(i+ht.shift-.5)):0),Fi=i=>()=>(i=i*16807%2147483647,i/2147483647),Fl=(i,e)=>.22*Math.sin(lo*17*i+e)+.14*Math.sin(lo*41*i+e*2.3)+.075*Math.sin(lo*97*i+e*5.1),Ln=i=>[1,3,5].map(e=>parseInt(i.slice(e,e+2),16)),N0=Ln("#ff9d5c"),fx=Ln("#c45f40"),ww=Ln("#ad4f36"),Ew=Ln("#db7a50"),Tw=[N0,fx,ww,Ew],U0=([i,e,t,n])=>[[-Fn-.16,0,.15,i,1],[-Fn-.03,.02,1.1,i,1],[-Fn,.05,1.5,n,1],[-Fn+.14,.13,.55,n,1],[-Fn+.36,.15,-.1,e,1],[-Fn+.68,.07,-.32,e,1],[-Fn+1.15,0,-.04,e,1],[-1.62,.02,.1,e],[-1.42,.02,-.55,e,0,.3],[-1.28,0,-.2,t,0,1],[-.68,0,.2,t,0,1],[-.54,.02,.55,e,0,.3],[-.34,.02,-.1,e],[.34,.02,.1,e],[.54,.02,-.55,e,0,.3],[.68,0,-.2,t,0,1],[1.28,0,.2,t,0,1],[1.42,.02,.55,e,0,.3],[1.62,.02,-.1,e],[Fn-1.15,0,.04,e,2],[Fn-.68,.07,.32,e,2],[Fn-.36,.15,.1,e,2],[Fn-.14,.13,-.55,n,2],[Fn,.05,-1.5,n,2],[Fn+.03,.02,-1.1,i,2],[Fn+.16,0,-.15,i,2]];function ou(i,e,t=Tw,n=!0,s=[75,52,32,14]){let r=t[0],o=[...s.map(x=>[-x,0,0,r]),...U0(t),...s.slice().reverse().map(x=>[x,0,0,r])],l=(e+1)*o.length,a=new Float32Array(l*3),c=new Int8Array(l*4),m=new Uint8Array(l*4),g=[],h=0;for(let x=0;x<=e;x++)for(let y=0;y<o.length;y++,h++){let w=i*Rt+x/e*Rt,[d,f,b,S,v,A=0]=o[y],_=n?Math.min(1,Math.max(0,(Math.abs((w%ln+ln)%ln-vs)-9.6)/3)):1,u=f*_,M=b*_;a.set([pn(w)+d+(v?Fl(w,v):0),u,-x/e*Rt],h*3);let R=Math.hypot(M,1);if(c.set([-M/R*127,127/R,0,127-32*A],h*4),m.set([S[0],S[1],S[2],255],h*4),x<e&&y<o.length-1){let P=h,B=h+o.length;g.push(P,P+1,B,B,P+1,B+1)}}return{n:l,pos:a,nrm:c,col:m,idx:new Uint16Array(g)}}function au(){let n=ln/.25,s=new Uint8Array(93*n),r=(o,l)=>l<-46||l>46?0:s[(o%n+n)%n*93+l+46];return{press(o,l){let a=o.attributes.position.array,c=o.index.array;for(let m=0;m<c.length;m+=3){let g=c[m]*3,h=c[m+1]*3,x=c[m+2]*3,y=a[g+1],w=a[h+1],d=a[x+1];if(Math.max(y,w,d)<.012)continue;let f=a[g],b=a[h],S=a[x],v=-a[g+2],A=-a[h+2],_=-a[x+2],u=(A-_)*(f-S)+(S-b)*(v-_);if(!(Math.abs(u)<1e-9))for(let M=Math.ceil(Math.min(v,A,_)/.25);M<=Math.max(v,A,_)/.25;M++){let R=M*.25,P=pn(l*Rt+R);for(let B=Math.max(-46,Math.ceil((Math.min(f,b,S)-P)/.25));B<=Math.min(46,(Math.max(f,b,S)-P)/.25);B++){let X=P+B*.25,N=((A-_)*(X-S)+(S-b)*(R-_))/u,G=((_-v)*(X-S)+(f-S)*(R-_))/u;if(N<-.001||G<-.001||N+G>1.001)continue;let F=Math.round((N*y+G*w+(1-N-G)*d)*500),k=((M+l*Rt/.25)%n+n)%n*93+B+46;F>s[k]&&(s[k]=Math.min(255,F))}}}},at(o,l){let a=o/.25,c=l/.25,m=Math.floor(a),g=Math.floor(c),h=a-m,x=c-g;return((r(m,g)*(1-x)+r(m,g+1)*x)*(1-h)+(r(m+1,g)*(1-x)+r(m+1,g+1)*x)*h)/500}}}var P0=i=>vs+6*Math.sin(i*.03)*Math.min(1,Math.abs(i)/14),L0=i=>ux+1.4*Math.sin(i*.06+1)*Math.min(1,Math.abs(i)/10);function Aw(i){let e=[230,185,145,115,92,75,60,52,45,39,34,29,25,21,18,15,12.5,10,8,6,Fn+.01,Fn,3,1.5],t=[...e.map(d=>-d),0,...e.slice().reverse()],n=Ln("#c98350"),s=Ln("#9c4a30"),r=Ln("#3f9fd8"),o=Ln("#2f86c6"),l=P0,a=L0,c=[],m=[],g=[],h=[],x=(d,f,b,S,v)=>{let A=Math.abs(f)<Fn+.1&&Math.abs(f)>Fn-.1;c.push(pn(d)+f+(A?Fl(d,f<0?1:2):0),b,-(d-420));let _=Math.hypot(1,S);m.push(0,127/_,S/_*127,127),g.push(...v,255)},y=d=>{let f=c.length/3;d.forEach((b,S)=>t.forEach((v,A)=>{if(b(v),S&&A){let _=f+S*t.length+A,u=_-t.length,M=c[_*3+2]<c[u*3+2];h.push(...M?[u-1,u,_-1,u,_,_-1]:[u-1,_-1,u,u,_-1,_])}}))},w=d=>Math.abs(d)<=Fn;if(i)y([-1,-.6,0,.6,1].map(d=>f=>x(l(f)+d*(a(f)-.1),f,.075,0,Math.abs(d)===1?r:o)));else for(let d of[-1,1])y([[3.6,-.03,0],[2.2,.1,-.1],[1.1,.2,0],[.3,.13,.35],[-.5,-.06,.3]].map(([f,b,S],v)=>A=>x(l(A)+d*(a(A)+f),A,b<0?b:b*(w(A)?.45:1),S*d*(w(A)?.5:1),w(A)?v>2?s:fx:v>2?n:N0)));return{n:c.length/3,pos:new Float32Array(c),nrm:new Int8Array(m),col:new Uint8Array(g),idx:new Uint16Array(h)}}function D0(i,e,t,n,s,r){let o=(t+1)*n,l={n:o,pos:new Float32Array(o*3),nrm:new Int8Array(o*4),col:new Uint8Array(o*4),idx:new Uint16Array(t*(n-1)*6)},a=Ln(s),c=Ln(r),m=(g,h)=>{let x=Math.min(1,Math.max(0,g/t)),y=i(x),w=i(Math.min(1,x+.01)),d=i(Math.max(0,x-.01)),f=w[0]-d[0],b=w[1]-d[1],S=Math.hypot(f,b)||1,v=-.25+h/(n-1)*(Math.PI+.5),A=e(x,v);return[y[0]-b/S*Math.cos(v)*A,Math.sin(v)*A*.82,y[1]+f/S*Math.cos(v)*A]};for(let g=0,h=0,x=0;g<=t;g++)for(let y=0;y<n;y++,h++){let w=m(g,y),d=m(Math.max(0,g-.3),y),f=m(Math.min(t,g+.3),y),b=m(g,y-.3),S=m(g,y+.3),v=f.map((R,P)=>R-d[P]),A=S.map((R,P)=>R-b[P]),_=[v[1]*A[2]-v[2]*A[1],v[2]*A[0]-v[0]*A[2],v[0]*A[1]-v[1]*A[0]],u=Math.hypot(..._)||1;_=_.map(R=>R/u),_[1]<0&&y>0&&y<n-1&&(_=_.map(R=>-R));let M=Math.min(1,Math.max(0,1.15-w[1]/(e(.5,1.5)*.6)));l.pos.set(w,h*3),l.nrm.set([_[0]*127,_[1]*127,_[2]*127,127-M*45],h*4),l.col.set([...a.map((R,P)=>R+(c[P]-R)*M),255-M*105],h*4),g&&y&&(l.idx.set([h-n-1,h-1,h-n,h-n,h-1,h],x),x+=6)}return l}function Rw(){let i=Fi(77),e=[];for(let t=0;t<4;t++)for(let n=-64+i()*5;n<64;n+=6.4+i()*3.6){let s=P0(n)+((t-1.5)/1.9+(i()-.5)*.12)*(L0(n)-.6),r=1.5+i()*1.5,o=i()*9,l=(i()-.5)*.22,a=.2+i()*.1,c=Math.abs(n)<36,m=g=>.3*Math.sin((g*2-1)*2.4+o);for(let g of[0,1]){let h=r*(g?.78:1),x=g?-.3-a*.5:0;e.push({m:D0(y=>[-Math.cos(y*Math.PI)*h+x*.7,m(.5-.5*Math.cos(y*Math.PI))+x],(y,w)=>a*(g?1.05:1)*Math.sqrt(Math.sin(y*Math.PI))*(1-.25*Math.cos(y*Math.PI)**2)*(1+.13*Math.sin(y*9+o)+.08*Math.sin(y*17+w*2+o))+.004,c?11:7,c?6:5,g?"#4fa3d8":"#a3d3ea","#2f7fbd"),x:pn(s)+n,y:.075,z:-(s-420),r:l})}}for(let t of[-1,1])e.push({m:D0(n=>{let s=-66+n*132,r=P0(s)+t*(L0(s)+.04+.07*Math.sin(s*1.7+t));return[pn(r)+s,-(r-420)]},(n,s)=>{let r=-66+n*132;return .25*(1+.16*Math.sin(r*2.1+t)+.12*Math.sin(r*3.3+t*2+s)+.06*Math.sin(r*.7))*Math.min(1,(66.3-Math.abs(r))/6)},180,5,"#9fd0e8","#4a92c4"),y:.045});return ii(e)}function Cw(){let i=[];for(let e of[-1,1])for(let t of[-1,1]){let n=ux+.35,s=15,r=D0(o=>{let l=vs+t*Iw(n,s,o);return[pn(l)+e*(Fn-.3)+Fl(l,e<0?1:2),-(l-420)]},o=>.36*Math.min(1,o*7+.35,(1-o)*2.2+.1)*(1+.07*Math.sin(o*11+e+t)),18,7,"#cd6847","#c86244");for(let o=3;o<r.nrm.length;o+=4)r.nrm[o]=127,r.col[o]=255;i.push({m:r,y:-.13})}return i}var Iw=(i,e,t)=>i+(e-i)*t;function Nr(i,e,t,n=e){let s=Fi(i*7919+13),r=[2,3,5].map(y=>[y,s()*6.283,.13/Math.sqrt(y)*(.6+.8*s())]),o=18,l=[[1,-.02,1.4],[.975,.7,.8],[.9,1,.08]],a=[],c=[],m=[],g=[];l.forEach(([y,w,d],f)=>{for(let b=0;b<=o;b++){let S=b/o*Math.PI*2,v=y*r.reduce((_,[u,M,R])=>_+R*Math.sin(u*S+M),1),A=Math.hypot(1,d);if(a.push(Math.cos(S)*v,w*t,Math.sin(S)*v*.8),c.push(Math.cos(S)*d/A*127,127/A,Math.sin(S)*d/A*127,127),m.push(...f<2?n:e,f?255:190),f&&b<o){let _=f*(o+1)+b,u=_-o-1;g.push(u,_,u+1,u+1,_,_+1)}}});let h=a.length/3,x=(l.length-1)*(o+1);a.push(0,t*.92,0),c.push(0,127,0,127),m.push(...e,255);for(let y=0;y<o;y++)g.push(x+y,h,x+y+1);return{n:h+1,pos:new Float32Array(a),nrm:new Int8Array(c),col:new Uint8Array(m),idx:new Uint16Array(g)}}function F0(i,e,t=ro,n=1){if(n>1)return Pw(i,e,t,n);let s=i.length,r=new Float32Array(s*12),o=new Float32Array(s*8),l=new Uint16Array(s*6);i.forEach(({name:c,x:m,z:g,s:h},x)=>{let y=t[c]*h,w=e.indexOf(c),d=w%4/4,f=1-(w>>2)/4;[[-1,-1],[1,-1],[1,1],[-1,1]].forEach(([b,S],v)=>{r.set([m+b*y,.02,g+S*y],(x*4+v)*3),o.set([d+(b+1)/8,f-(S+1)/8],(x*4+v)*2)}),l.set([0,2,1,0,3,2].map(b=>b+x*4),x*6)});let a=new vi;return a.setAttribute("position",new Jn(r,3)),a.setAttribute("uv",new Jn(o,2)),a.setIndex(new Jn(l,1)),a.computeBoundingSphere(),a}function Pw(i,e,t,n){let s=[],r=[],o=[];for(let{name:a,x:c,z:m,s:g}of i){let h=t[a]*g,x=e.indexOf(a),y=s.length/3,w=h>4?n:1;for(let d=0;d<=w;d++)for(let f=0;f<=w;f++){let b=f/w*2-1,S=d/w*2-1;if(s.push(c+b*h,.02,m+S*h),r.push(x%4/4+(b+1)/8,1-(x>>2)/4-(S+1)/8),f<w&&d<w){let v=y+d*(w+1)+f,A=v+w+1;o.push(v,A,v+1,v+1,A,A+1)}}}let l=new vi;return l.setAttribute("position",new Jn(new Float32Array(s),3)),l.setAttribute("uv",new Jn(new Float32Array(r),2)),l.setIndex(s.length/3>65535?new Jn(new Uint32Array(o),1):new Jn(new Uint16Array(o),1)),l.computeBoundingSphere(),l}function Ma(i,e){let n=[],s=[],r=[],o=[],l=[30,50,70,90,110,130,155,190,240,320];l.forEach((c,m)=>{for(let g=0;g<=40;g++){let h=g/40*Math.PI*2;if(n.push(Math.sin(h)*c,-.3,-Math.cos(h)*c),s.push(0,127,0,127),r.push(...i,255),m<l.length-1&&g<40){let x=m*41+g,y=x+40+1;o.push(x,x+1,y,y,x+1,y+1)}}});let a=new dt(Bt({pos:new Float32Array(n),nrm:new Int8Array(s),col:new Uint8Array(r),idx:new Uint16Array(o)}),e);return a.frustumCulled=!1,a.renderOrder=-8,a}function dx(i,e,t){let n=au(),s={ground:ut({ground:!0,lump:.5}),floor:ut({ground:!0,tracks:!0,lump:.5}),dunes:ut({round:!0,lump:.55,freq:.085}),stuff:ut({lump:.5,freq:.24}),back:ut({backdrop:!0,round:!0,lump:.6,freq:.014,haze:.06}),foam:ut({foam:!0,round:!0,lump:.6,freq:.3}),shade:Xn(t,.6)};s.shade.depthTest=!1,s.dunes.uniforms.uTint=s.floor.uniforms.uTint=s.ground.uniforms.uTint;let r=new St;i.add(r);let o=ut({water:!0,lump:.5}),l=ut({ground:!0,lump:.4}),a=Object.keys(ro),c=[],m=[],g=null,h=Ln("#3f97cc"),x=Ln("#7cc3e6");for(let _=0;_<ln/Rt;_++){let u=Fi(1e3+_*77),M=[],R=[],P=[],B=[],X=[],N=Fi(500+_*131),G=($,ge,j,W,fe,me,Re=.25)=>{for(let U=0;U<12;U++){let re=u()*Rt,le=_*Rt+re,se=ge*(j+(W-j)*Math.pow(u(),1.4)),be=fe+(me-fe)*u(),Te=pn(le)+se,Be=-re,p=($.startsWith("gum")?5.5:1.6)*be;if(!(cx(le,se)||Math.abs(se)-Math.abs(rs(le))*2<j-.5||M.some(He=>Math.hypot(He.x-Te,He.z-Be)<p+He.room))){M.push({n:$,x:Te,z:Be,s:be,r:(u()-.5)*Re*2,tint:.94+u()*.1,room:p*.6}),ro[$]&&R.push({name:$,x:Te,z:Be,s:be});return}}},F=()=>u()<.5?-1:1,k=$=>$[Math.floor(u()*$.length)];for(let $ of[-1,1])if(N()<.75){let ge=N()*Rt,j=_*Rt+ge,W=$*(34+N()*22),fe=.8+N()*.6;if(Math.abs((j%ln+ln)%ln-vs)<32)continue;let me=pn(j)+W;M.push({x:me,z:-ge,room:11*fe}),B.push({x:me,z:-ge,s:fe,r:(N()-.5)*.9}),R.push({name:"dune",x:me,z:-ge,s:fe})}for(let $=0;$<13;$++){let ge=N()*Rt,j=_*Rt+ge,W=1.6+N()*N()*5,fe=N()<.5?-1:1,me=fe*(Fn+3.6+W*1.3+N()*34);if(Math.abs((j%ln+ln)%ln-vs)<14+W*1.3||Math.abs(me)-Math.abs(rs(j))*W<Fn+W*1.3)continue;let Re=[[238,124,68],[255,184,122],[226,112,62],[255,172,104]][Math.floor(N()*4)];P.push({m:Nr(_*20+$,Re,.15/W),x:pn(j)+me,z:-ge,s:W,r:N()*6})}for(let $=0;$<5;$++){let ge=($+.2+N()*.6)*Rt/5,j=_*Rt+ge,W=.7+N()*.9,fe=(N()-.5)*2*($%2?9:3.6);cx(j,fe)||(X.push({m:Nr(_*9+$+700,h,.06/W,x),x:pn(j)+fe,z:-ge,s:W,r:N()*6,y:.012}),m.push({s:j,o:fe,r:W}))}for(let $=0;$<6;$++)G(k(["gum1","gum2","gum3"]),$%2?1:-1,12,52,.85,1.2);for(let $=0;$<13;$++)G("spinifex",F(),11,34,.8,1.45,3);for(let $=0;$<4;$++)G(k(["rock1","rock2"]),$%2?1:-1,12.8,28,.7,1.7);G("mound",F(),13,26,.9,1.3);for(let $=0;$<26;$++){let ge=u()*Rt,j=_*Rt+ge,W=F(),fe=W*(Fn+.5+u()*u()*6.5),me=.12+u()*.24,Re=u()<.5?[205,98,62]:[240,188,138];Math.abs(j-vs)<13||M.push({n:"crumb",c:Re,x:pn(j)+fe,y:me*.25,z:-ge,s:me,r:u()*6,room:0})}let T=new St,V=["","Far"].map($=>{let ge=new St,j=new dt(Bt(ii([{m:ou(_,$?24:60)},...P,..._===Math.floor(vs/Rt)?Cw():[]])),s.floor);if(j.renderOrder=-7,$||n.press(j.geometry,_),ge.add(j,new dt(Bt(ii(M.filter(W=>W.n).map(({n:W,c:fe,...me})=>{let Re=e[W+$];return{...me,m:fe?{...Re,col:Re.col.map((U,re)=>(re&3)===3?U:fe[re&3])}:Re}}))),s.stuff)),B.length){let W=new dt(Bt(ii(B.map(fe=>({...fe,m:e["dune"+$]})))),s.dunes);W.renderOrder=-1,ge.add(W)}return T.add(ge),ge}),O=new dt(F0(R,a),s.shade);if(O.renderOrder=-4,T.add(O),_===Math.floor(vs/Rt)&&(g=new dt(Bt(Rw()),s.foam),g.frustumCulled=!1,T.add(g)),_===Math.floor(vs/Rt))for(let $ of[!1,!0]){let ge=new dt(Bt(Aw($)),$?o:s.ground);ge.renderOrder=$?-5:-6,T.add(ge)}let D=new dt(Bt(ii(X)),l);D.renderOrder=-5,D.visible=!1,T.add(D),r.add(T),c.push({g:T,detail:V,pool:D})}let y=Fi(5),w=[];[[-.75,1,1],[-.2,2,.9],[.3,1,1.25],[.62,2,1.25],[1.25,1,.9],[1.9,2,1.1],[2.5,1,1.05],[3.1,2,1],[3.7,1,1.1],[4.35,2,1.2],[4.95,1,.8]].forEach(([_,u,M])=>w.push({m:e["hill"+u],x:Math.sin(_)*265,z:-Math.cos(_)*265,y:5,s:M,r:-_}));let d=new St;for(let _ of w){let u=new dt(Bt(ii([_])),s.back);u.renderOrder=-9,d.add(u)}let f=[];for(let _=0;_<11;_++){let u=_/11*6.283+y()*.3-.2,M=(_%3?30:48)+y()*20;f.push({m:e[_%2?"cloud1":"cloud2"],x:Math.sin(u)*270,y:M,z:-Math.cos(u)*270,s:1.5+y()*1,r:-u})}let b=new dt(Bt(ii(f)),ut({backdrop:!0,up:!0,round:!0,lump:.7,freq:.05,haze:.05,glow:.1}));b.frustumCulled=!1;let S=Ma(N0,s.ground),v=!1,A=!1;return b.renderOrder=-9,r.add(d,b,S),{root:r,ground:s.ground,clouds:b.material,pools:m,under:n,foggy(_){A=_,d.visible=b.visible=!_},rainy(_){for(let u of c)u.pool.visible=v||_},update(_,u,M,R=!1,P=!1){let B=R?380:130,X=R?-240:-Rt-40,N=R?-360:-Rt-18;for(let F=0;F<c.length;F++){let k=P?_-(F+1)*Rt:F*Rt-_;k-=Math.floor((k+B)/ln)*ln;let T=c[F],V=k>62||k<X;T.g.position.z=P?k+Rt-_:-(_+k),T.g.visible=v||(A?k<ba+8&&k>N:k<300&&k>N),T.detail[0].visible=v||!V,T.detail[1].visible=v||V}let G=g.parent.position.z-u.z;g.visible=v||(R||P?G>-62&&G<220:G>-220&&G<62),d.position.set(u.x*.85,0,u.z),S.position.set(u.x,0,u.z),b.position.copy(d.position),b.rotation.y=M*.002},showAll(_){v=_,_&&(d.visible=b.visible=!0);for(let u of c)u.pool.visible=_;for(let u of c)u.g.traverse(M=>{M.frustumCulled=!_})}}}var{sin:lu,cos:cu,abs:_s,min:xx,max:Lw,floor:id,PI:O0,hypot:px}=Math,Dw=(i,e,t)=>Lw(e,xx(t,i)),yx=Ln("#8cc04c"),Nw=[yx,Ln("#a86d47"),Ln("#93593a"),Ln("#c18a5c")],vx=[[120,178,66],[160,207,92],[110,168,62],[172,214,104]],wa=[{at:120,side:1},{at:475,side:-1},{at:860,side:1}],co=[{at:370,dir:1},{at:590,dir:-1},{at:950,dir:1}],uu=(i,e)=>{let t=_s(((i-e)%ln+ln)%ln);return Math.min(t,ln-t)},mx=(i,e)=>uu(i,Sa)<17&&_s(e)<24||uu(i,No)<14&&e>2&&e<15||uu(i,Fs)<14&&_s(e)<9||co.some(t=>uu(i,t.at)<5&&_s(e)<19)||wa.some(t=>uu(i,t.at)<7&&_s(e)<14),Os=(i,e,t)=>{let n=Ln(Lr[e]),s=Ln(t),r=i.col.slice();for(let o=0;o<r.length;o+=4)_s(r[o]-n[0])+_s(r[o+1]-n[1])+_s(r[o+2]-n[2])<24&&(r[o]=s[0],r[o+1]=s[1],r[o+2]=s[2]);return{...i,col:r}},Uw="#f37fb4",Fw="#a67be2",Ow="#5ea9ee",kw=24,Bw={bloom:["petal",Uw,Fw,Ow,"#ff9d4d"],tulip:["tulip","#ea4a5e","#ffca3c","#f58cc2","#8f6fe0"],toadstool:["toad","#e2382d","#9b62d2","#f08a3c"],daisy:["petalWhite","#fbf3e8","#ffd9ea"]},gx=(i,e)=>({...i,col:i.col.map((t,n)=>(n&3)===3?t:e[n&3])});function k0(i,{k:e,under:t,mats:n,models:s,kinds:r,shadows:o,blue:l,items:a,dark:c,pads:m,humps:g=[],wet:h,ground:x,cut:y}){let w=new St,d=["","Far","Dot"].map(v=>{let A=v&&"Far",_=new St,u=new dt(Bt(ii([{m:x(v?24:60)},...typeof m=="function"?m(v):m])),n.floor);if(u.renderOrder=-7,v||t.press(u.geometry,e),_.add(u),g.length){let M=new dt(Bt(ii(g.map(R=>({...R,m:gx(s["dune"+A],vx[1])})))),n.dunes);M.renderOrder=-1,_.add(M)}return w.add(_),_}),f=[0,1].map(v=>["","Far","Dot"].map(A=>{let _=new dt(Bt(ii(a.filter(u=>u.n&&-u.z>=Rt/2==!!v).map(({n:u,c:M,v:R,away:P,...B})=>({...B,m:M?gx(s[u+(A&&"Far")],M):r[u+(A||(P?"Far":""))][R]})))),n.stuff);return w.add(_),_})),b=new dt(F0(c,Object.keys(o),o,y),n.shade);b.renderOrder=-4,w.add(b);let S=new dt(Bt(ii(h)),l);return S.renderOrder=-5,S.visible=!1,w.add(S),i.add(w),{g:w,detail:d,halves:f,pool:S}}function _x(i,e,t){or(1);let n=au(),s=new St;i.add(s);let r={ground:ut({ground:!0,lump:.5}),floor:ut({ground:!0,tracks:!0,lump:.5}),dunes:ut({round:!0,lump:.55,freq:.085}),stuff:ut({lump:.5,freq:.24}),back:ut({backdrop:!0,lump:.6,freq:.02,haze:.1}),shade:Xn(t,.6),melt:[0,1,2,3].map(()=>ut({lump:.5,freq:.24,melt:!0}))};r.shade.depthTest=!1,r.dunes.uniforms.uTint=r.floor.uniforms.uTint=r.ground.uniforms.uTint;let o=ut({ground:!0,lump:.4}),l=[],a=[],c=Ln("#3f97cc"),m=Ln("#7cc3e6"),g={};for(let v of["daisy","bloom","tulip","wattle","brush","toadstool","tuft","clover","ladybird","can"])for(let A of["","Far","Dot"]){let _=Bw[v];g[v+A]=_?_.slice(1).map(u=>Os(e[v+A],_[0],u)):[e[v+A]]}for(let v=0;v<ln/Rt;v++){let A=Fi(3100+v*91),_=Fi(900+v*137),u=[],M=[],R=[],P=[],B=[],X=()=>A()<.5?-1:1,N=(F,k,T,V,O,D,$,ge)=>{for(let j=0;j<14;j++){let W=A()*Rt,fe=v*Rt+W,me=k*(T+(V-T)*Math.pow(A(),1.35)),Re=O+(D-O)*A(),U=pn(fe)+me,re=-W,le=$*Re;if(!(mx(fe,me)||_s(me)-_s(rs(fe))*2<T-.5||u.some(se=>px(se.x-U,se.z-re)<le+se.room))){u.push({n:F,away:_s(me)>kw,v:id(A()*g[F].length),x:U,z:re,s:Re,r:ge===void 0?A()*6.28:(A()-.5)*ge+(A()<.3?O0:0),tint:.95+A()*.08,room:le*.6}),M.push({name:F,x:U,z:re,s:Re});return}}};if(v===5){let F=v*Rt+26,k=-23,T=pn(F)+k;u.push({n:"can",v:0,x:T,z:-26,s:1.5,r:.5,tint:1,room:8}),M.push({name:"can",x:T,z:-26,s:1.5})}for(let F of[-1,1])if(_()<.8){let k=_()*Rt,T=v*Rt+k,V=F*(36+_()*22),O=.8+_()*.6,D=pn(T)+V;if(u.some($=>px($.x-D,$.z+k)<18))continue;P.push({x:D,z:-k,s:O,r:(_()-.5)*.9,tint:.97+_()*.06}),u.push({x:D,z:-k,room:10*O})}for(let F=0;F<13;F++){let k=_()*Rt,T=v*Rt+k,V=1.6+_()*_()*5,O=(_()<.5?-1:1)*(Fn+3.6+V*1.3+_()*34);_s(O)-_s(rs(T))*V<Fn+V*1.3||R.push({m:Nr(v*20+F+400,vx[id(_()*4)],.15/V),x:pn(T)+O,z:-k,s:V,r:_()*6})}for(let F=0;F<5;F++){let k=(F+.2+_()*.6)*Rt/5,T=v*Rt+k,V=.7+_()*.9,O=(_()-.5)*2*(F%2?9:3.6);mx(T,O)||(B.push({m:Nr(v*9+F+900,c,.06/V,m),x:pn(T)+O,z:-k,s:V,r:_()*6,y:.012}),a.push({s:T,o:O,r:V}))}let G=["daisy","bloom","tulip","bloom","wattle","daisy","brush","tulip"];for(let F=0;F<14;F++)N(G[(F*3+v)%8],F%2?1:-1,F<9?12:24,F<9?24:56,.88,1.2,F<9?2.9:3.6,1);for(let F=0;F<2;F++)N("toadstool",F%2?1:-1,13.5,30,.6,1.25,3);for(let F=0;F<8;F++)N("tuft",X(),12.2,38,.8,1.4,1.5);for(let F=0;F<5;F++)N("clover",X(),11.5,24,.75,1.25,1.4,1.4);v%2&&N("ladybird",X(),12,15.5,1.1,1.5,1.4);for(let F=0;F<16;F++){let k=A()*Rt,T=v*Rt+k,V=X()*(Fn+.5+A()*A()*5.5),O=.14+A()*.26;u.push({n:"crumb",c:[[214,200,184],[186,170,160],[236,222,200]][id(A()*3)],x:pn(T)+V,y:O*.25,z:-k,s:O,r:A()*6,room:0})}l.push(k0(s,{k:v,under:n,mats:r,models:e,kinds:g,shadows:jf,blue:o,items:u,dark:M,pads:R,humps:P,wet:B,ground:F=>ou(v,F,Nw,!1)}))}or(0);let h=Fi(8),x=new St,y=18,w=2*O0,d=(v,A,_)=>{let u=[],M=[],R=[],P=[];for(let N=0;N<=4;N++){let G=v+(A-v)*N/4;[[_-2,.2],[_-1.4,0],[_+1.4,0],[_+2,-.6]].forEach(([F,k],T)=>{if(u.push(lu(G)*268,F,-cu(G)*268),M.push(-lu(G)*120,-k*127,cu(G)*120,90),R.push(248,239,225,T?235:190),N&&T){let V=N*4+T,O=V-4;P.push(O-1,V-1,O,O,V-1,V)}})}return{n:u.length/3,pos:new Float32Array(u),nrm:new Int8Array(M),col:new Uint8Array(R),idx:new Uint16Array(P)}};for(let v=0;v<y;v++){let A=w/y,_=-A/2,u=A/2,M=[{m:d(_,u,13)},{m:d(_,u,27)}];for(let P=0;P<6;P++){let B=_+(P+.5)/6*(u-_);M.push({m:e.picket,x:lu(B)*266,z:-cu(B)*266,y:-4+h()*1.2,s:1.95+h()*.1,r:-B+(h()-.5)*.06})}for(let P=0;P<2;P++){let B=_+(P+.5)/2*(u-_),X=238+P%2*11,N=1.85+h()*.45;M.push({m:e.hedge,x:lu(B)*X,z:-cu(B)*X,y:1+h()*2,s:N,r:-B+(h()<.5?O0:0)+(h()-.5)*.12,tint:.92+h()*.1})}let R=new dt(Bt(ii(M)),r.back);R.renderOrder=-9,R.rotation.y=-(v+.5)*A,x.add(R)}let f=[];for(let v=0;v<11;v++){let A=v/11*6.283+h()*.3,_=(v%3?36:54)+h()*20;f.push({m:e[v%2?"cloud1":"cloud2"],x:lu(A)*275,y:_,z:-cu(A)*275,s:1.5+h()*1,r:-A})}let b=new dt(Bt(ii(f)),ut({backdrop:!0,up:!0,round:!0,lump:.7,freq:.05,haze:.05,glow:.12}));b.frustumCulled=!1,b.renderOrder=-8.9;let S=Ma(yx,r.ground);return s.add(x,b,S),hu({root:s,under:n,mats:r,chunks:l,pools:a,back:x,clouds:b,plain:S})}function hu({root:i,under:e,mats:t,chunks:n,pools:s,back:r,clouds:o,plain:l,at:a=null,aside:c=null,sky:m=null,lod:[g,h,x,y,w]=[54,150,330,-240,-370]}){let d=!1,f=!1,b=.35,S=[null,null];return{root:i,ground:t.ground,clouds:o.material,pools:s,under:e,foggy(v){f=v,r.visible=o.visible=!v,m&&v&&(m.visible=!1)},rainy(v){for(let A of n)A.pool.visible=d||v;m&&(m.visible=d||!v)},update(v,A,_,u=!1,M=!1){let R=u?380:130,P=u?y:-Rt-40,B=u?w:-Rt-18;for(let X=0;X<n.length;X++){let N=n[X],G=M?v-(X+1)*Rt:X*Rt-v;G-=id((G+R)/ln)*ln,a&&(G=a(N,v,M,G));let F=G>140||G<P-60?2:G>50||G<P?1:0;N.g.position.z=M?G+Rt-v:-(v+G),N.g.visible=d||(f?G<ba+8&&G>B:G<x&&G>B),N.detail.forEach((k,T)=>{k.visible=d||T===F}),N.halves.forEach((k,T)=>{let V=G+(M?1-(T&1):T&1)*Rt/2,O=c?c(N,T):0,D=V>h-O||V<P-60?2:V>g-O||V<P?1:0,$=V>B+Rt/2;if(D!==k.use){let j=xx(D,k.use);k.melt=null,V>0&&_s(D-k.use)===1&&(S[j]&&(S[j].melt=null),S[j]=k,k.melt={p:j,t:_}),k.use=D}let ge=k.melt?(_-k.melt.t)/b:1;if((d||!(ge>=0&&ge<1))&&(k.melt=null),k.forEach((j,W)=>{j.visible=d||W===D&&$,d||(j.material=t.stuff)}),k.melt){let j=k.melt.p,W=Dw(D===j?ge:1-ge,.01,.99);[0,1].forEach(fe=>{let me=k[j+fe];me.visible=$,me.material=t.melt[j*2+fe],me.material.uniforms.uMelt.value=fe?-W:W})}})}r.position.set(A.x*.85,0,A.z),l.position.x=A.x,l.position.z=A.z,o.position.copy(r.position),o.rotation.y=_*.002,m&&m.position.copy(r.position)},showAll(v){d=v,v&&n[0].halves[0].forEach((A,_)=>{A.material=t.melt[_]}),v&&(r.visible=o.visible=!0),m&&v&&(m.visible=!0);for(let A of n)A.pool.visible=v;for(let A of[...n.map(_=>_.g),r])A.traverse(_=>{_.frustumCulled=!v})}}}var{sin:os,cos:Uo,abs:Ea,max:zw,floor:sd,PI:z0,hypot:bx}=Math,Hw=Ln("#4d8a5c"),Vw=[Hw,Ln("#b0705f"),Ln("#965a50"),Ln("#c98b74")],Ww=["#6cab61","#7cb863","#5c9d5d","#8ac26b","#66a874"].map(Ln),Gw=[75,62,52,44,37,31,25,20,15,10.5],Ta=[{at:120,dir:1},{at:370,dir:-1},{at:590,dir:1},{at:880,dir:-1}],fu=[{at:205},{at:685}],Aa=[{at:450,side:1},{at:812,side:-1},{at:985,side:1}],H0=13.8,V0=[35,70,104,228,318,408,432],rd=(i,e)=>{let t=Ea(((i-e)%ln+ln)%ln);return Math.min(t,ln-t)},qw=Fs+H0+3,B0=(i,e)=>rd(i,No)<14&&e>2&&e<15||rd(i,qw)<25&&Ea(e)<14||Ta.some(t=>rd(i,t.at)<6&&Ea(e)<20)||Aa.some(t=>rd(i,t.at)<7&&e*t.side>0&&Ea(e)<26),Xw={hibiscus:["hib","#ff7fbe","#a77bf2","#62aef8","#ff7fbe"]};function Yw(i,e,t,n){let s=Fi(i*6151+7),r=[2,3].map(y=>[y,s()*6.283,.05]),o=t>9?[[1,-.02,1.5],[.93,.8,.7]]:[[1,.1,.9]],l=[],a=[],c=[],m=[],g=e.map(y=>y*.86);o.forEach(([y,w,d],f)=>{for(let b=0;b<=t;b++){let S=b/t*z0*2,v=y*(1+.05*Uo(6*S)+r.reduce((_,[u,M,R])=>_+R*os(u*S+M),0)),A=bx(1,d);if(l.push(Uo(S)*v,w*n,os(S)*v*.87),a.push(Uo(S)*d/A*127,127/A,os(S)*d/A*127,127),c.push(...f||t<10?e:g,f||t<10?255:170),f&&b<t){let _=f*(t+1)+b,u=_-t-1;m.push(u,_,u+1,u+1,_,_+1)}}});let h=l.length/3,x=(o.length-1)*(t+1);l.push(0,n*1.25,0),a.push(0,127,0,127),c.push(...e,255);for(let y=0;y<t;y++)m.push(x+y,h,x+y+1);return{n:h+1,pos:new Float32Array(l),nrm:new Int8Array(a),col:new Uint8Array(c),idx:new Uint16Array(m)}}function Sx(i,e,t){or(2);let n=au(),s=new St;i.add(s);let r={ground:ut({ground:!0,lump:.5}),floor:ut({ground:!0,tracks:!0,lump:.5}),dunes:ut({round:!0,lump:.55,freq:.085}),stuff:ut({lump:.5,freq:.24}),back:ut({backdrop:!0,round:!0,lump:.6,freq:.02,haze:.26}),shade:Xn(t,.6),melt:[0,1,2,3].map(()=>ut({lump:.5,freq:.24,melt:!0}))};r.shade.depthTest=!1,r.floor.uniforms.uTint=r.ground.uniforms.uTint;let o=ut({ground:!0,lump:.4}),l=[],a=[],c=Ln("#3f7fcc"),m=Ln("#86a8ea"),g={};for(let S of["fig","fanpalm","treefern","bigleaf","fern","hibiscus","scute","thicket","garland","banana"])for(let v of["","Far","Dot"]){let A=Xw[S];g[S+v]=A?A.slice(1).map(_=>Os(e[S+v],A[0],_)):[e[S+v]]}for(let S of["","Far","Dot"])g["garland"+S]=g["garland"+S].map(v=>{let A=v.nrm.slice();for(let _=3;_<A.length;_+=4)A[_]=-zw(1,A[_]);return{...v,nrm:A}});for(let S=0;S<ln/Rt;S++){let v=Fi(5200+S*97),A=Fi(1700+S*149),_=[],u=[],M=[],R=()=>v()<.5?-1:1,P=(F,k,T,V,O,D,$,ge)=>{for(let j=0;j<14;j++){let W=v()*Rt,fe=S*Rt+W,me=k*(T+(V-T)*Math.pow(v(),1.3)),Re=O+(D-O)*v(),U=pn(fe)+me,re=-W,le=$*Re;if(!(B0(fe,me)||Ea(me)-Ea(rs(fe))*2<T-.5||_.some(se=>bx(se.x-U,se.z-re)<le+se.room))){_.push({n:F,away:Ea(me)>24,v:sd(v()*g[F].length),x:U,z:re,s:Re,r:ge===void 0?v()*6.28:(v()-.5)*ge,tint:.95+v()*.08,room:le*.6}),u.push({name:F,x:U,z:re,s:Re});return}}};for(let F of[-1,1])for(let k=0;k<12;k++){let T=(k+.5+(F>0?.25:-.1))*5,V=S*Rt+T,O=F*(11.6+.25*os(k*2.1+S)),D=.98+.26*os(k*1.9+S*2+F);B0(V,O)||(_.push({n:"scute",v:0,x:pn(V)+O,z:-T,s:D,r:-Math.atan(rs(V))+.1*os(k*3.3),tint:.96+.06*os(k*2.7),room:.7}),u.push({name:"scute",x:pn(V)+O,z:-T,s:D}))}let B=F=>{let k=[],T=F==="Dot"?3:F?4:5,V=F==="Dot"?5:F?6:12;for(let O=0;O<18;O++)for(let D of[-1,1])for(let $=0;$<T;$++){let ge=Fi(S*5e3+O*40+$*2+(D>0?1:0)+3),j=(O+.25+$%2*.5)*Rt/18,W=S*Rt+j,fe=1.72+.2*ge(),me=D*(7.5+$*3.15+.2*ge());k.push({m:Yw(O*31+$*7+S,Ww[sd(ge()*5)],V,.17/fe),x:pn(W)+me,z:-j,s:fe,r:(ge()-.5)*.3})}return k};for(let F=0;F<5;F++){let k=(F+.2+A()*.6)*Rt/5,T=S*Rt+k,V=.7+A()*.9,O=(A()-.5)*2*3.6;B0(T,O)||(M.push({m:Nr(S*9+F+1100,c,.06/V,m),x:pn(T)+O,z:-k,s:V,r:A()*6,y:.012}),a.push({s:T,o:O,r:V}))}let X=(F,k,T,V,O,D=0,$=!0)=>{let ge=pn(k)+T,j=-(k-S*Rt);_.push({n:F,away:!1,v:0,x:ge,z:j,s:V,r:O-Math.atan(rs(k)),tint:.95+v()*.08,room:D}),$&&u.push({name:F,x:ge,z:j,s:V})},N=V0.filter(F=>sd(F/Rt)===S);for(let F of N){X("garland",F,0,1,0,0,!1);for(let k of[-1,1])X("fig",F,k*(15.4+.4*os(F)),1.12+.08*os(F*k),k+F,2.6)}for(let F of[-1,1])for(let k=0;k<7;k++){let T=S*Rt+(k+.5)*Rt/7;X("thicket",T,F*(21.8+.9*os(k*2.4+S+F)),1.04+.16*os(k*1.7+S*3+F),-F*z0/2+.12*os(k*3.1),0)}let G=["fig","fanpalm","treefern","banana","fanpalm","treefern","banana"];for(let F=0;F<12-N.length*2;F++)P(G[(F*2+S)%7],F%2?1:-1,13.9,18.2,.95,1.25,2.3,1.2);for(let F=0;F<4;F++)P(["fig","fanpalm","fig"][F%3],F%2?1:-1,25,33,1.1,1.4,2.6,1.2);for(let F=0;F<6;F++)P("bigleaf",F%2?1:-1,13.2,18.6,.9,1.35,1.5,1);for(let F=0;F<4;F++)P("hibiscus",F%2?1:-1,13.2,17,.8,1.15,1.5,.9);for(let F=0;F<8;F++)P("fern",R(),13,18.5,.8,1.35,1.1);for(let F=0;F<14;F++){let k=v()*Rt,T=S*Rt+k,V=R()*(Fn+.4+v()*v()*4.5),O=.14+v()*.22;_.push({n:"crumb",c:[[214,176,200],[170,140,180],[232,205,214]][sd(v()*3)],x:pn(T)+V,y:O*.25,z:-k,s:O,r:v()*6,room:0})}l.push(k0(s,{k:S,under:n,mats:r,models:e,kinds:g,shadows:eu,blue:o,items:_,dark:u,pads:B,wet:M,cut:4,ground:F=>ou(S,F,Vw,!1,Gw)}))}or(0);let h=Fi(15),x=new St;for(let S=0;S<12;S++){let v=S/12*2*z0+h()*.2-.3,A=.85+h()*.4,_=new dt(Bt(e["ridge"+(1+S%2)]),r.back);_.position.set(os(v)*262,-3,-Uo(v)*262),_.rotation.y=-v,_.scale.setScalar(A),_.renderOrder=-9,x.add(_)}let y=[],w=[];for(let S=0;S<9;S++){let v=S/9*6.283+h()*.3,A=(S%3?34:56)+h()*18;y.push({m:e[S%2?"cloud1":"cloud2"],x:os(v)*285,y:A,z:-Uo(v)*285,s:1.2+h()*.8,r:-v,tint:1})}for(let S of y)S.m={...S.m,col:S.m.col.map((v,A)=>v*[.93,.7,.9,1][A&3])};for(let S=0;S<64;S++){let v=S*2.39996,A=.055+.62*Math.pow(h(),1.5),_=330;w.push({m:e.star,x:os(v)*Uo(A)*_,y:os(A)*_,z:-Uo(v)*Uo(A)*_,s:1.5+h()*1.7,r:-v})}let d=new dt(Bt(ii(y)),ut({backdrop:!0,up:!0,round:!0,lump:.7,freq:.05,haze:.05,glow:.1}));d.frustumCulled=!1,d.renderOrder=-8.9;let f=new dt(Bt(ii(w)),ut({backdrop:!0,up:!0,round:!0,lump:.4,freq:.3,haze:0,glow:.42}));f.frustumCulled=!1,f.renderOrder=-9.6;let b=Ma(Ln("#3f7d63"),r.ground);return b.position.y=-2.4,s.add(x,d,f,b),hu({root:s,under:n,mats:r,chunks:l,pools:a,back:x,clouds:d,plain:b,sky:f,lod:[32,98,262,-70,-262]})}var{sin:Ur,cos:Ol,abs:Oi,min:ld,max:ud,floor:Xs,ceil:wx,PI:$w,hypot:q0}=Math,uo=2*$w,du=(i,e,t)=>i+(e-i)*t,ar=44,Yi=122,Ca=232,Ti={at:570,lane:1},kl=[{at:412,lane:1},{at:846,lane:1}],Fo=[{at:465,lane:-1},{at:825,lane:-1}],$0=[{at:555,lane:-1},{at:655,lane:1}],Bl=[{at:76},{at:735,lane:-1},{at:748,lane:1}],Ex=[{at:172},{at:512,lane:-1},{at:690,lane:-1},{at:482,lane:1},{at:800,lane:1},{at:1042}],ho=300,zl=698,Oo={from:886,to:1030,off:7.6},Tx=[375,645],hd=Ln("#83b84a"),Jw=[hd,Ln("#b3835a"),Ln("#9a6c48"),Ln("#c99c6e")],X0=["#83b84a","#9cc957","#74a944","#adcf62","#8fbf4e"].map(Ln),Mx=[112,96,80,66,54,44,35,27,20,14,8.5],pu=Fn+.16,od=7,Ra=U0(Jw),Y0=i=>{if(i<=Ra[0][0]||i>=Ra[Ra.length-1][0])return[0,0,hd,0];let e=1;for(;Ra[e][0]<i;)e++;let t=Ra[e-1],n=Ra[e],s=(i-t[0])/(n[0]-t[0]);return[du(t[1],n[1],s),du(t[2],n[2],s),t[3].map((r,o)=>du(r,n[3][o],s)),du(t[5]||0,n[5]||0,s)]},Zw=(i,e)=>{let t=.5+.3*Ur(i*uo/480*9+e*.055)+.26*Ur(i*uo/480*23-e*.09+1)+.14*Ur(e*.21+i*uo/480*5),n=ud(0,ld(3.999,t*4)),s=Xs(n);return X0[s].map((r,o)=>du(r,X0[s+1][o],n-s))};function Kw(i,e){let n=[],s=[],r=[],o=[],l=[];for(let m of e?[-1,1]:[0]){let g=[...m<=0?Mx.map(w=>({out:-w})):[],...m>0?Array.from({length:od},(w,d)=>({f:1-d/od})):[],...Ra.map(w=>({p:w})),...m<0?Array.from({length:od},(w,d)=>({f:(d+1)/od})):[],...m>=0?Mx.slice().reverse().map(w=>({out:w})):[]],h=g.length,x=n.length/3;for(let w=0;w<=40;w++){let d=i+w/40*Rt,f=e?zn(d):0,b=Zn(d),S=Zn(d+.5);for(let v of g){let A,_=0,u=0,M=null,R=0;if(v.out)A=m*f+v.out;else if(v.p){let[k,,,,T]=v.p,V=k+(T?Fl(d,T):0);A=m*f+V,[,_,u,M,,R=0]=v.p,m&&A*m<0&&(A=0,[_,u,M,R]=Y0(-m*f))}else{let k=ld(pu+v.f*ud(0,f-pu),f);A=m*(f-k),f<=pu&&([_,u,M,R]=Y0(-m*f))}let P=qs(d,A),B=b+A,X=(qs(d,A+.5)-P)*2,N=(qs(d+.5,B-S)-P)*2,G=u+X,F=q0(G,1,N);(!M||M===hd)&&(M=Zw(d,A)),n.push(B,P+_,-(d-i)),s.push(-G/F*127,127/F,N/F*127,127-32*R),r.push(M[0],M[1],M[2],255)}}let y=(w,d)=>{for(let f=40-d;f>=0;f-=d)for(let b=0;b<h-1;b++){let S=x+f*h+b,v=S+d*h;w.push(S,S+1,v,v,S+1,v+1)}};y(o,1),y(l,2)}let a=Bt({pos:new Float32Array(n),nrm:new Int8Array(s),col:new Uint8Array(r),idx:new Uint16Array(o)}),c=new vi;for(let m of["position","nrm","col"])c.setAttribute(m,a.attributes[m]);return c.setIndex(new Jn(new Uint16Array(l),1)),c.boundingSphere=a.boundingSphere,[a,c]}var W0=({m:i,x:e,z:t,s:n=1,r:s=0,tint:r},o)=>{let l=Ol(s)*n,a=Ur(s)*n,c=new Float32Array(i.n*3),m=i.nrm.slice(),g=Ol(s),h=Ur(s);for(let x=0;x<i.n;x++){let y=i.pos[x*3],w=i.pos[x*3+2],d=y*l+w*a+e,f=w*l-y*a+t,b=o-f;c[x*3]=d,c[x*3+1]=i.pos[x*3+1]*n+qs(b,d-Zn(b)),c[x*3+2]=f;let S=i.nrm[x*4],v=i.nrm[x*4+2];m[x*4]=S*g+v*h,m[x*4+2]=v*g-S*h}return{m:{...i,pos:c,nrm:m},tint:r}},Ax=Object.keys(va),jw=wx(Ax.length/4);function Qw(i,e){let t=[],n=[],s=[];for(let{name:o,x:l,z:a,s:c}of i){let m=va[o]*c,g=Ax.indexOf(o),h=ud(1,wx(m*2/3.6)),x=t.length/3;for(let y=0;y<=h;y++)for(let w=0;w<=h;w++){let d=w/h*2-1,f=y/h*2-1,b=l+d*m,S=a+f*m,v=e-S;if(t.push(b,.04+qs(v,b-Zn(v)),S),n.push((g%4+(d+1)/2)/4,1-(Xs(g/4)+(f+1)/2)/jw),w<h&&y<h){let A=x+y*(h+1)+w,_=A+h+1;s.push(A,_,A+1,A+1,_,_+1)}}}let r=new vi;return r.setAttribute("position",new Jn(new Float32Array(t),3)),r.setAttribute("uv",new Jn(new Float32Array(n),2)),r.setIndex(new Jn(t.length/3>65535?new Uint32Array(s):new Uint16Array(s),1)),r.computeBoundingSphere(),r}var ad=(i,e,t)=>t-(i.lane||0)*zn(e),cd=(i,e)=>Oi(i-ar)<5&&Oi(e)<10.5||Bl.some(t=>{let n=ad(t,i,e);return Oi(i-t.at)<14&&n>2&&n<15.5})||Oi(i-Yi)<13&&Oi(e)<13||Oi(i-Ca)<7&&Oi(e)<9||kl.some(t=>Oi(i-t.at)<21&&Oi(ad(t,i,e))<15)||Oi(i-Ti.at)<15&&Oi(ad(Ti,i,e))<18||Fo.some(t=>{let n=ad(t,i,e);return Oi(i-t.at)<20&&n>-14&&n<7.5})||Oi(i-(ln*2+Fs))<15&&Oi(e)<11,G0={posy:["posy","#ff7fb8","#ffd23f","#fff4ea","#a987ee","#ff8f5a","#6fb2f5"],spike:["posy","#8a6fe8","#e85fa6","#5a9df0","#f7f0ff"]};function Rx(i,e,t){or(3);let n=new St;i.add(n);let s={baked:!0,snowy:!0},r={...s,stiff:!0},o={lump:.5,freq:.24,...s},l={ground:ut({ground:!0,lump:.5,...r}),floor:ut({ground:!0,tracks:!0,lump:.5,...r}),stuff:ut(o),stiff:ut({...o,stiff:!0}),back:ut({backdrop:!0,round:!0,lump:.6,freq:.03,haze:.14,...r}),shade:Xn(t,.6,!0),melt:[0,1,2,3].map(()=>ut({...o,melt:!0}))};l.floor.uniforms.uTint=l.ground.uniforms.uTint;let a=ut({ground:!0,lump:.4,...r}),c=[],m=[],g=Ln("#3f97cc"),h=Ln("#7cc3e6"),x={},y=[],w=(O,D)=>e[O+D]||e[O+"Far"]||e[O];for(let O of["posy","spike","sheep","graze","doze","cow","cowGraze","fence","bale","pine","homestead","turbine","gum1","gum2","gum3","rock1","snowman"])for(let D of["","Far","Dot",...G0[O]?["Low"]:[]]){let $=G0[O],ge=w(O,D);x[O+D]=$?$.slice(1).map(j=>Os(ge,$[0],j)):[ge]}let d=["turbine","homestead","rock1","bale","fence"],f=[...Array.from({length:ln/Rt},(O,D)=>({k:D,base:D*Rt,split:!1})),...Array.from({length:14},(O,D)=>({k:D%8,base:180+D*Rt,split:!0}))];for(let{k:O,base:D,split:$}of f){ht.on=$;let ge=D+($?7e3:0),j=Fi(5100+ge*13),W=Fi(2300+ge*7),fe=[],me=[],Re=[],U=[],re=[],le=$?[-1,1]:[0],se=(oe,Le)=>{let he=$?zn(oe):0;return ld(Oi(Le+he),Oi(Le-he))},be=(oe,Le)=>cd(oe,Le)||!$&&cd(oe+ln*2,Le),Te=(oe,Le,he,Ie,L,C=0,K=0,pe={})=>{let ve=Zn(Le)+he,Ve=-(Le-D);return fe.push({n:oe,v:K,x:ve,z:Ve,s:Ie,r:L,tint:.95+j()*.08,room:C,away:se(Le,he)>21,...pe}),va[oe]&&me.push({name:oe,x:ve,z:Ve,s:Ie}),fe[fe.length-1]},Be=(oe,Le,he)=>{for(let Ie=0;Ie<12;Ie++){let L=D+j()*Rt,C=le[Xs(j()*le.length)],K=$?zn(L):0,pe=oe+(Le-oe)*Math.pow(j(),1.25),ve=C?j()<.42?-C:C:j()<.5?-1:1,Ve=C*K+ve*pe;if(se(L,Ve)<oe-.1||be(L,Ve))continue;let Ke=Zn(L)+Ve,Se=-(L-D);if(!fe.some(we=>q0(we.x-Ke,we.z-Se)<he+we.room))return{run:L,u:Ve,e:se(L,Ve)}}return null};for(let oe of le)for(let Le of[-1,1])for(let he=0;he<10;he++){let Ie=D+(he+.5)*6,L=K=>Zn(K)+oe*($?zn(K):0)+Le*12.3,C=L(Ie)-Zn(Ie);se(Ie,C)<12||be(Ie,C)||fe.push({n:"fence",v:0,x:L(Ie),z:-(Ie-D),s:1,r:Math.atan2(1,(L(Ie+3)-L(Ie-3))/6),tint:.94+j()*.1,room:1.4,away:!1,drape:!0})}let p=$?[...D>=300&&D<840?[[-1,27+6*j(),1.15]]:[],[O%2?1:-1,56+6*j(),1.5]]:[[O%2?1:-1,55+7*j(),1.5],...O%3===1?[[O%2?-1:1,60,1.35]]:[]];for(let[oe,Le,he]of p){let Ie=D+12+j()*36,L=oe*(($?zn(Ie):0)+Le);if(be(Ie,L))continue;let C=-oe*.25+(j()-.5)*.5,K=Te("turbine",Ie,L,he,C,5*he);K.away=Le>40,y.push({c:c.length,x:K.x,y:qs(Ie,L)+15*he,z:K.z,s:he,yaw:C,turn:j()*uo,pace:.8+j()*.4})}if(D===600&&$){Te("homestead",622,2,1.5,.4,13);for(let[oe,Le]of[[606,-6],[602,4],[640,9],[643,-2]])Te("pine",oe,Le,1+.2*j(),j()*6,2.4)}!$&&O===5&&Te("homestead",D+30,-33,1.4,.5,13);for(let oe=0;oe<5;oe++){let Le=Be(16,52,3.4);Le&&Te("gum"+(1+Xs(j()*3)),Le.run,Le.u,.95+j()*.45,(j()-.5)*1.2,2.4)}if(W()<.7){let oe=Be(24,46,5);if(oe)for(let Le=-2;Le<=2;Le++){let he=oe.run+Le*4.4,Ie=oe.u+Le*1.1;he>D&&he<D+Rt&&se(he,Ie)>17&&!be(he,Ie)&&Te("pine",he,Ie,.85+j()*.3,j()*6,1.8)}}for(let oe=0;oe<4;oe++){let Le=Be(15.5,40,3.2);if(!Le)continue;let he=3+Xs(j()*4);for(let Ie=0;Ie<he;Ie++){let L=Ie*2.4+oe,C=1.5+.9*Ie**.7,K=Le.run+C*Ol(L),pe=Le.u+C*Ur(L);K<D+.5||K>D+Rt-.5||se(K,pe)<14||be(K,pe)||Te(["graze","sheep","graze","doze"][Xs(j()*4)],K,pe,.95+j()*.25,j()*uo,.6)}}if($?O%2===0||O===5:O%3!==2){let oe=Be(18,34,5);if(oe)for(let Le=0,he=2+Xs(W()*3);Le<he;Le++){let Ie=Le*2.1+W(),L=Le?3.4+W():0,C=oe.run+L*Ol(Ie),K=oe.u+L*Ur(Ie);C<D+2||C>D+Rt-2||se(C,K)<15.5||be(C,K)||Te(Le%2?"cowGraze":"cow",C,K,1+W()*.15,W()*uo,1.8,0,{away:!0})}}if(W()<.6){let oe=Be(15.5,30,3);if(oe)for(let Le=0;Le<3;Le++)Te("bale",oe.run+Le*2.3,oe.u+.5*Ur(Le*2),1,.3+Le*.2,1.1)}let He=(oe,Le,he,Ie,L,C,K,pe)=>{for(let ve=0;ve<L;ve++){let Ve=he+(j()+j()-1)*K,Ke=Ie+(j()+j()-1)*C,Se=se(Ve,Ke);Ve<D+.3||Ve>D+Rt-.3||Se<9.7||Oi(Se-12.3)<.75||be(Ve,Ke)||Te(oe,Ve,Ke,.62+j()*.5,j()*uo,pe,Le,{away:Se>15})}};for(let oe of le)for(let Le of[-1,1])for(let he=0;he<($?3:4);he++){let Ie=D+(he+.2+.6*j())*Rt/($?3:4),L=j()<.62?"posy":"spike";He(L,Xs(j()*x[L].length),Ie,oe*($?zn(Ie):0)+Le*10.6,5,1,5.5,0)}for(let oe=0;oe<($?9:7);oe++){let Le=Be(16,46,1.4),he=j()<.7?"posy":"spike";Le&&He(he,Xs(j()*x[he].length),Le.run,Le.u,8,3.6,3.6,0)}for(let oe=0;oe<2;oe++){let Le=Be(14.5,34,2);Le&&Te("rock1",Le.run,Le.u,1+j(),j()*6,1)}for(let oe of le)for(let Le=0;Le<12;Le++){let he=D+j()*Rt,Ie=oe*($?zn(he):0)+(j()<.5?-1:1)*(Fn+.5+j()*j()*4),L=.13+j()*.2;se(he,Ie)<Fn+.4||fe.push({n:"crumb",c:[[222,204,176],[178,158,134],[240,228,206]][Xs(j()*3)],x:Zn(he)+Ie,y:L*.25,z:-(he-D),s:L,r:j()*6,room:0})}if($?O%3===1:O%4===1){let oe=Be(10.2,11,1.2)||Be(14,17,1.2);if(oe){let Le=Zn(oe.run)+oe.u,he=$?Math.sign(oe.u)||1:0,Ie=oe.u-he*($?zn(oe.run):0);re.push({m:e.snowman,x:Le,y:qs(oe.run,oe.u),z:-(oe.run-D),s:1.05,r:-Math.sign(Ie)*.5}),fe.push({x:Le,z:-(oe.run-D),room:2})}}for(let oe=0;oe<16;oe++){let Le=D+W()*Rt,he=1.8+W()*W()*5,Ie=le[Xs(W()*le.length)],L=Ie*($?zn(Le):0)+(W()<.5?-1:1)*(11+he+W()*38);se(Le,L)<10+he||Le-D<he||D+Rt-Le<he||U.push(W0({m:Nr(ge+oe+40,X0[Xs(W()*5)],.14/he),x:Zn(Le)+L,z:-(Le-D),s:he,r:W()*6},D))}for(let oe of le)for(let Le=0;Le<4;Le++){let he=D+(Le+.2+W()*.6)*Rt/4,Ie=.7+W()*.8,L=(W()-.5)*6.8,C=oe*($?zn(he):0)+L;be(he,C)||$&&zn(he)<9||Re.push(W0({m:Nr(ge+Le+900+oe*9,g,.06/Ie,h),x:Zn(he)+C,z:-(he-D),s:Ie,r:W()*6},D))}let Lt=new St,Ge=Kw(D,$).map(oe=>{let Le=new dt(oe,l.floor);return Le.renderOrder=-7,Le}),Ce=U.length?Bt(ii(U)):null,st=({x:oe,z:Le,y:he=0})=>he+qs(D-Le,oe-Zn(D-Le))-.03,je=({n:oe,c:Le,v:he,away:Ie,room:L,drape:C,...K},pe)=>{let ve=Le?{...w(oe,pe&&"Far"),col:w(oe,pe&&"Far").col.map((Ve,Ke)=>(Ke&3)===3?Ve:Le[Ke&3])}:x[oe+(pe||(Ie?G0[oe]?"Low":"Far":""))][he];return C?W0({...K,m:ve},D):{...K,m:ve,y:st(K)}},pt=["","Far","Dot"].map((oe,Le)=>{let he=new St,Ie=fe.filter(L=>d.includes(L.n)).map(L=>je(L,oe));if(he.add(Le?new dt(Ge[1].geometry,l.floor):Ge[0]),he.children[0].renderOrder=-7,Ce){let L=new dt(Ce,l.floor);L.renderOrder=-6.8,he.add(L)}return Ie.length&&he.add(new dt(Bt(ii(Ie)),l.stiff)),Lt.add(he),he}),Xe=oe=>oe.x<Zn(D-oe.z),J=($?[0,1,2,3]:[0,1]).map(oe=>{let Le=fe.filter(he=>he.n&&!d.includes(he.n)&&-he.z>=Rt/2==!!(oe&1)&&(!$||Xe(he)===oe<2));return["","Far","Dot"].map(he=>{let Ie=new dt(Bt(ii(Le.map(L=>je(L,he)))),l.stuff);return Lt.add(Ie),Ie})}),_e=new dt(Qw(me,D),l.shade);_e.renderOrder=-4,Lt.add(_e);let Qe=new dt(Bt(ii(Re)),a);Qe.renderOrder=-5,Qe.visible=!1,Lt.add(Qe);let bt=re.length?new dt(Bt(ii(re)),l.stiff):null;bt&&(bt.visible=!1,Lt.add(bt)),n.add(Lt),c.push({g:Lt,detail:pt,halves:J,pool:Qe,snow:bt,run:$?D:void 0,base:D})}or(0),ht.on=!1;let b=[["rotor",6],["rotorFar",26]].map(([O,D])=>{let $=new Gi(Bt(e[O]),ut({lump:.5,freq:.24,baked:!0,stiff:!0}),D);return $.frustumCulled=!1,n.add($),$}),S=new En,v=new En,A=new En,_=new ye,u=Fi(27),M=new St;for(let O=0;O<11;O++){let D=O/11*uo+u()*.2-.2,$=1.55+u()*.5,ge=new dt(Bt(e[O%2?"down1":"down2"]),l.back);ge.position.set(Ur(D)*268,-6,-Ol(D)*268),ge.rotation.y=-D,ge.scale.setScalar($),ge.renderOrder=-9,M.add(ge)}let R=[];for(let O=0;O<12;O++){let D=O/12*uo+u()*.3,$=(O%3?40:62)+u()*22;R.push({m:e[O%2?"cloud1":"cloud2"],x:Ur(D)*285,y:$,z:-Ol(D)*285,s:1.4+u()*1.1,r:-D})}let P=new dt(Bt(ii(R)),ut({backdrop:!0,up:!0,round:!0,lump:.7,freq:.05,haze:.05,glow:.16,stiff:!0}));P.frustumCulled=!1,P.renderOrder=-8.9;let B=Ma(hd,l.ground);n.add(M,P,B);let G=hu({root:n,under:{at(O,D){let $=0,ge=0,j=O;if(ht.on){j=O+ht.shift,ge=zn(j);let fe=ht.m*ge+D;$=fe<0?-1:1,D=fe-$*ge,ge<pu&&D*$<-ge&&(D=-$*ge)}let W=Oi(D);return W>pu+.5?0:Y0(W>3.4?D-Fl(j,D<0?1:2):D)[0]}},mats:l,chunks:c,pools:m,back:M,clouds:P,plain:B,at:(O,D,$,ge)=>{if(!ht.on)return O.run===void 0?ge:999;let j=D+ht.shift,W=fe=>$?j-fe-Rt:fe-j;if(O.run!==void 0)return W(O.run);for(let fe of[-1,0,2,3]){let me=O.base+fe*ln;if(me>=180&&me<1020)continue;let Re=W(me);if(Re>-150&&Re<345)return Re}return 999},aside:(O,D)=>O.run===void 0||D<2==ht.m<0?0:1.4*zn(O.run+(D&1?45:15)),lod:[30,96,318,-70,-330]}),F=0,k=.7,T=!1,V=!1;return{...G,windy(O){k=.7+2.1*O},snowy(O){T=O;for(let D of c)D.snow&&(D.snow.visible=V||O)},update(O,D,$,ge,j){G.update(O,D,$,ge,j);let W=[0,0],fe=ld(.1,ud(0,$-F));F=$;for(let me of c)if(me.g.visible){let Re=Oi(me.g.position.z-Rt/2+O);for(let U of me.detail)U.children[0].renderOrder=-7-Re*4e-4,U.children[1]&&U.children[1].renderOrder<-6&&(U.children[1].renderOrder=-6.8-Re*4e-4)}for(let me of y){me.turn-=fe*k*me.pace;let Re=c[me.c];if(!Re.g.visible)continue;let U=me.z+Re.g.position.z,re=q0(me.x-D.x,U-D.z)>62?1:0,le=b[re];W[re]>=(re?26:6)||(S.makeTranslation(me.x,me.y,U).multiply(v.makeRotationY(me.yaw)).multiply(A.makeRotationZ(me.turn)).scale(_.setScalar(me.s)),S.multiply(A.makeTranslation(0,0,2.6)),le.setMatrixAt(W[re]++,S))}b.forEach((me,Re)=>{me.count=V?1:W[Re],me.instanceMatrix.needsUpdate=!0})},showAll(O){V=O,G.showAll(O);for(let D of b)D.count=1,D.visible=!0;for(let D of c)D.snow&&(D.snow.visible=O||T)}}}var Gl=["#f3b48e","#fbd3b6","#dc9c70","#bb7a4b","#8d5836","#633f29"],Ia=["#5d3520","#2b2226","#ecbd55","#cf6a2f","#9a6533","#e9e2d8","#f27fb2","#5a8fe0","#8d5fd0"],La=[null,"#ea3a2c","#f58a1f","#f7c325","#5fb04a","#1fa39b","#3f86dd","#8a5fd0","#f27fb2","#3a3446","#f4eee4"],bs={none:{},bush:{m:"hatBush",over:"top",dye:{hat:1,band:.45}},felt:{m:"hatFelt",over:"top",dye:{felt:1,plait:.45}},cap:{m:"hatCap",over:"top"},pink:{m:"hatPink",over:"top",dye:{pink:1}},dino:{m:"hatDino",over:"all",dye:{dino:1,dinoDark:.7}},astro:{m:"hatAstro",over:"all",dye:{suitWhite:1}},pirate:{m:"hatPirate",over:"top",dye:{pirate:1}},hero:{m:"hatHero",dye:{heroTrim:1}},cow:{m:"hatCow",over:"top",dye:{cowHat:1}},roo:{m:"hatRoo",over:"all",dye:{roo:1,rooLight:1.5}},fire:{m:"hatFire",over:"top",dye:{helmet:1}},cat:{m:"hatCat",over:"all",dye:{cat:1}},shark:{m:"hatShark",over:"all",dye:{sharkSkin:1}},knight:{m:"hatKnight",over:"all",dye:{stripe:1}},wizard:{m:"hatWizard",over:"top",dye:{robe:1}}},ql=Object.values(bs).filter(i=>i.m).map(i=>i.m),Cx=i=>Object.values(bs).find(e=>e.m===i)||{},Hl={short:"hairShort",long:"hairLong",curly:"hairCurly",pigs:"hairPigs",spiky:"hairSpiky",bun:"hairBun",pony:"hairPony",bob:"hairBob",mohawk:"hairMohawk",bald:null},Pa={tee:{m:"body",arm:["shirt"],dye:{shirt:1}},stripes:{m:"bodyStripes",arm:["shirt"],dye:{shirt:1}},overalls:{m:"bodyOveralls",arm:["shirt"],dye:{shirt:1}},dino:{m:"bodyDino",back:"dino",arm:["dino","dino"],dye:{dino:1,dinoBelly:1.5}},astro:{m:"bodyAstro",back:"pack",arm:["suitWhite","button"],dye:{suitWhite:1}},pirate:{m:"bodyPirate",arm:["stripe"],dye:{stripe:1}},hero:{m:"bodyHero",back:"cape",arm:["hero","heroTrim"],dye:{hero:1}},cow:{m:"bodyCow",arm:["denim"],dye:{denim:1}},roo:{m:"bodyRoo",back:"roo",arm:["roo","roo"],dye:{roo:1,rooLight:1.5}},fire:{m:"bodyFire",arm:["fire","leather"],dye:{fire:1}},cat:{m:"bodyCat",back:"cat",arm:["cat","cat"],dye:{cat:1}},shark:{m:"bodyShark",back:"shark",arm:["sharkSkin","sharkSkin"],dye:{sharkSkin:1}},knight:{m:"bodyKnight",arm:["steel","steelDark"],dye:{button:1}},wizard:{m:"bodyWizard",arm:["robe"],dye:{robe:1}}},Vl={pants:{m:"legs"},shorts:{m:"legsShorts",bare:!0},skirt:{m:"legsSkirt",bare:!0,dye:{skirt:1}},dino:{m:"legsPaws",dye:{dino:1}},astro:{m:"legsBoots",paint:{navy:"suitWhite",boot:"panel",cuff:"button"},dye:{navy:1}},pirate:{m:"legsBoots",paint:{navy:"pirate",boot:"boot",cuff:"leather"}},hero:{m:"legsBoots",paint:{navy:"hero",boot:"heroTrim",cuff:"heroTrim"},dye:{navy:1}},cow:{m:"legsBoots",paint:{navy:"denim"},dye:{}},roo:{m:"legsPaws",paint:{dino:"roo"},dye:{dino:1}},fire:{m:"legsBoots",paint:{navy:"fire",boot:"pirate",cuff:"fireBand"},dye:{navy:1}},cat:{m:"legsPaws",paint:{dino:"cat"},dye:{dino:1}},shark:{m:"legsPaws",paint:{dino:"sharkSkin"},dye:{dino:1}},knight:{m:"legsBoots",paint:{navy:"steel",boot:"steelDark",cuff:"steel"}},wizard:{m:"legsRobe",dye:{robe:1}}},Xl=[{id:"plain",wear:{hat:"bush",top:"tee",legs:"pants"}},{id:"dino"},{id:"astro"},{id:"pirate"},{id:"hero"},{id:"cow"},{id:"fire"},{id:"roo"},{id:"cat"},{id:"shark",price:30},{id:"knight",price:40},{id:"wizard",price:50}].map(i=>({...i,wear:i.wear||{hat:i.id,top:i.id,legs:i.id}})),Z0=[{hat:"bush",hair:"short",top:"tee",legs:"pants",skin:0,tint:0,dye:0},{hat:"bush",hair:"short",top:"tee",legs:"pants",skin:0,tint:0,dye:3}],Fr=i=>[1,3,5].map(e=>parseInt(i.slice(e,e+2),16)),J0=i=>i[0]<<16|i[1]<<8|i[2],e2=(i,e)=>Fr(i).map(t=>Math.round(e>1?t+(255-t)*(e-1):t*e));function K0(i){for(let h in i)if(h.startsWith("hat")){let x=i[h];if(!x.lit){x.lit=!0;for(let y=3;y<x.col.length;y+=4)x.col[y]=Math.max(x.col[y],118),x.nrm[y]=Math.sign(x.nrm[y]||1)*Math.max(Math.abs(x.nrm[y]),34)}}let e={},t=new Map,n=h=>e[h]||(e[h]=Bt(i[h])),s={},r=56,o=.76,l=h=>Math.floor((h/o+1)*r/2),a=h=>{if(s[h])return s[h];let{pos:x,idx:y}=i[h],w=s[h]=new Float32Array(r*r).fill(9);for(let d=0;d<y.length;d+=3){let[f,b,S]=[y[d]*3,y[d+1]*3,y[d+2]*3],v=(_,u)=>Math.hypot(x[_]-x[u],x[_+2]-x[u+2]),A=Math.min(24,Math.ceil(Math.max(v(f,b),v(b,S),v(S,f))/(o/r)));for(let _=0;_<=A;_++)for(let u=0;u<=A-_;u++){let M=_/A,R=u/A,P=1-M-R,B=l(x[f]*P+x[b]*M+x[S]*R),X=l(x[f+2]*P+x[b+2]*M+x[S+2]*R);B>=0&&X>=0&&B<r&&X<r&&(w[X*r+B]=Math.min(w[X*r+B],x[f+1]*P+x[b+1]*M+x[S+1]*R))}}return w},c={hatCap:[.455,.47,.34],hatPirate:[.44,.44,.28]},m=(h,x)=>{let y=`${h}<${x}`;if(e[y])return e[y];let w=i[h.slice(0,-3)],d=w.pos.slice(),[f,b,S]=c[x],v=h==="hairBunHat"?1:h==="hairMohawkHat"?.56:b;for(let A=0;A<d.length;A+=3){let _=d[A+1],u=Math.hypot(d[A],d[A+2]);if(!(_<=f))if(u<v){let M=Math.min(1,S/u);d[A]*=M,d[A+2]*=M,d[A+1]=Math.min(_,f+.05)}else d[A+1]=f+.09*Math.tanh((_-f)/.09)}return e[y]=Bt({...w,pos:d})},g=(h,x)=>{if(c[x])return m(h,x);let y=`${h}<${x}`;if(e[y])return e[y];let w=a(x),d=i[h].pos.slice();for(let f=0;f<d.length;f+=3){let b=l(d[f]*1.015),S=l(d[f+2]*1.015);if(b<0||S<0||b>=r||S>=r)continue;let v=9;for(let A=-1;A<2;A++)for(let _=-1;_<2;_++)b+A>=0&&S+_>=0&&b+A<r&&S+_<r&&(v=Math.min(v,w[(S+_)*r+b+A]));d[f+1]=Math.min(d[f+1],v-.012)}return e[y]=Bt({...i[h],pos:d})};return{get(h,x,y){let w=x?Object.keys(x):[];if(!w.length)return n(h);let d=h+JSON.stringify(x)+(y||""),f=t.get(d);if(f)return f;let b=y?g(h,y):n(h),S=new Map(w.map(A=>[J0(Fr(Lr[A])),x[A]])),v=new Uint8Array(i[c[y]?h.slice(0,-3):h].col);for(let A=0;A<v.length;A+=4){let _=S.get(v[A]<<16|v[A+1]<<8|v[A+2]);_&&(v[A]=_[0],v[A+1]=_[1],v[A+2]=_[2])}return f=new vi,f.setAttribute("position",b.attributes.position),f.setAttribute("nrm",b.attributes.nrm),f.setAttribute("col",new Jn(v,4,!0)),f.setIndex(b.index),f.boundingSphere=b.boundingSphere,t.set(d,f),f}}}var fd=(i,e)=>{let t={};for(let n in i.paint||{})t[n]=Fr(Lr[i.paint[n]]);if(e)for(let n in i.dye||{})t[n]=e2(e,i.dye[n]);return t},dd=(i,e)=>{let t=bs[e.hat];return t&&t.m?i.get(t.m,fd(t,La[e.dye])):null};function mu(i,e,{seated:t=!1}={}){let n=new St,s=new St,r=new St,o=new St,l=d=>{let f=new dt(i.get("face"),e);return f.frustumCulled=!1,d.add(f),f},a=l(n);n.add(s);let c=l(s);s.add(r,o),r.position.y=.98;let m=l(r),g=l(r),h=l(r),x=l(o),y=[-1,1].map(d=>{let f=l(s);return f.position.set(d*.27,.9,0),f});a.visible=!t,g.scale.set(1.015,1,1.015);let w={root:n,chest:s,head:r,legs:a,arms:y,back:o,hat:h,look:null,kind:null,wear(d,f){w.look=d;let b=Pa[d.top]||Pa.tee,S=Vl[d.legs]||Vl.pants,v=La[d.dye],A=fd(b,v),_=Fr(Gl[d.skin]);c.geometry=i.get(b.m,A),a.geometry=i.get(S.m,S.bare?{...fd(S,v),skin:_}:fd(S,v));let[u,M]=b.arm,R=P=>A[P]||Fr(Lr[P]);y.forEach(P=>{P.geometry=i.get("arm",{shirt:R(u),skin:M?R(M):_})}),m.geometry=i.get("face",{skin:_,cheek:_.map((P,B)=>Math.round(P*[.98,.76,.83][B]))}),w.kind=b.back||null,x.visible=!!b.back&&!t,x.visible&&(x.geometry=i.get("back"+b.back[0].toUpperCase()+b.back.slice(1),b.back==="cape"?{}:A),o.position.set(...j1[b.back])),w.setHat(f?null:dd(i,d),(bs[d.hat]||{}).over,(bs[d.hat]||{}).m)},air(d,f){if(!h.visible)return;let b=d>.02;if(h.position.y=.66*d+(b?.025*Math.sin(f*3)*d:0),h.rotation.set(.1*d,0,.1*d*Math.sin(f*2.1)),b===w.up)return;w.up=b;let S=Hl[w.look.hair],v=b?null:(bs[w.look.hat]||{}).over;g.visible=!!S&&v!=="all",g.visible&&(g.geometry=i.get(v==="top"?S+"Hat":S,{hair:Fr(Ia[w.look.tint])},v==="top"&&bs[w.look.hat].m))},setHat(d,f,b){w.up=!1,h.visible=!!d,d&&(h.geometry=d);let S=Hl[w.look.hair],v=d?f:null;if(g.visible=!!S&&v!=="all",g.visible&&(g.geometry=i.get(v==="top"?S+"Hat":S,{hair:Fr(Ia[w.look.tint])},v==="top"&&b)),t&&d&&w.open)h.scale.y=1,h.position.y=0;else if(t&&d){let A=d.boundingBox||(d.computeBoundingBox(),d.boundingBox),_=A.max.y>.76?.31/(A.max.y-.45):1;h.scale.y=_,h.position.y=.45*(1-_)}},sway(d,f){x.visible&&(w.kind==="cape"?o.rotation.set(-.02-f*.022-.05*Math.sin(d*9),0,.03*Math.sin(d*5)):w.kind!=="pack"?o.rotation.set(.05*Math.sin(d*7),.28*Math.sin(d*5),0):o.rotation.set(0,0,0))}};return w}var Ss=["surf","dog","flag","cat","pinwheel","balloons","duck","flowers","horns","rockets","teddy","sunnies"].map(i=>({id:i})),Da=100,gu=20,lr=[{id:"teal",c:"#189a93"},{id:"red",c:"#e23a2c"},{id:"yellow",c:"#f6b91d"},{id:"green",c:"#5aa83f"},{id:"blue",c:"#3a7fd8"},{id:"purple",c:"#8a5fd0"},{id:"pink",c:"#f07db0"},{id:"white",c:"#efe8dc"},{id:"flames",c:"#33293f",kind:2},{id:"spots",c:"#7cb944",kind:3},{id:"rainbow",c:"#ffffff",kind:1,price:30},{id:"gold",c:"#f7b91a",kind:4,price:60}];function Wl(i,e,t,n,s=i.get(t)){let r=J0(Fr(Lr[n])),o=e[t].col,l=[],a=[],c=s.index.array;for(let m=0;m<c.length;m+=3){let g=c[m]*4;(J0([o[g],o[g+1],o[g+2]])===r?l:a).push(c[m],c[m+1],c[m+2])}return[l,a].map(m=>{let g=new vi;for(let h of["position","nrm","col"])g.setAttribute(h,s.attributes[h]);return g.setIndex(m),g})}function Ix(i,e){let[t,n]=Wl(i,e,"uteFront","teal"),[s,r]=Wl(i,e,"uteBack","tray");return{panels:t,front:n,tray:s,back:r}}function Px(){let i=["teal","tray"].map(t=>{let n=ut({lump:.45,freq:.36,paint:!0});return n.userData.own=Fr(Lr[t]).map(s=>s/255),n}),e=t=>{let n=lr.find(r=>r.id===t)||lr[0],s=Fr(n.c).map(r=>r/255);i.forEach((r,o)=>{let l=o===1&&!n.kind,a=l?r.userData.own:s;r.uniforms.uTint.value.set(...a.map((c,m)=>(c/r.userData.own[m])**2)),r.uniforms.uKind.value=l?0:n.kind||0})};return e("teal"),{mats:i,set:e}}var Lx="outback-treasure-hunt",Dx=()=>4+Math.floor(Math.random()*3),j0=()=>11+Math.floor(Math.random()*2),Q0=()=>21+Math.floor(Math.random()*14),mt={coins:0,owned:[],looks:Z0.map(i=>({...i})),ute:"teal",dry:4,mist:j0(),snow:3,ride:Q0(),won:[],toys:[],bare:1,found:0,place:0,robot:0},Or=(i,e)=>Number.isInteger(i)&&i>=0&&i<e?i:0,t2=(i,e)=>{i=i&&typeof i=="object"?i:{};let t=(n,s)=>Object.prototype.hasOwnProperty.call(s,i[n])?i[n]:e[n];return{hat:t("hat",bs),hair:t("hair",Hl),top:t("top",Pa),legs:t("legs",Vl),skin:Or(i.skin,Gl.length),tint:Or(i.tint,Ia.length),dye:i.dye===void 0?e.dye:Or(i.dye,La.length)}};try{let i=JSON.parse(localStorage.getItem(Lx));if(i&&typeof i=="object"){mt.coins=Number.isInteger(i.coins)&&i.coins>=0?Math.min(i.coins,Da):0;let e=[...Xl,...lr].filter(n=>n.price).map(n=>n.id);mt.owned=Array.isArray(i.owned)?e.filter(n=>i.owned.includes(n)):[],mt.found=Or(i.found,4),mt.place=Or(i.place,mt.found+1),mt.robot=Or(i.robot,3),i.dry!==void 0&&(mt.dry=Or(i.dry,6)),Number.isInteger(i.mist)&&(mt.mist=Or(i.mist,13)),Number.isInteger(i.snow)&&(mt.snow=Or(i.snow,7)),Number.isInteger(i.ride)&&(mt.ride=Or(i.ride,36));let t=n=>Array.isArray(n)?Ss.map(s=>s.id).filter(s=>n.includes(s)):[];mt.won=t(i.won),mt.toys=i.bare===1?t(i.toys).filter(n=>mt.won.includes(n)):[],mt.looks=Z0.map((n,s)=>t2(Array.isArray(i.looks)?i.looks[s]:null,n)),lr.some(n=>n.id===i.ute&&(!n.price||mt.owned.includes(n.id)))&&(mt.ute=i.ute)}}catch{}var pd=0,Na=()=>{clearTimeout(pd),pd=0;try{localStorage.setItem(Lx,JSON.stringify(mt))}catch{}},kr=()=>{pd||(pd=setTimeout(Na,1500))};addEventListener("pagehide",Na);document.addEventListener("visibilitychange",()=>{document.hidden&&Na()});var mo={};Vy(mo,{ah:()=>cm,baa:()=>ks,beep:()=>pm,boing:()=>as,buzz:()=>Kl,chomp:()=>vd,choo:()=>um,chug:()=>am,clap:()=>bu,click:()=>cr,cow:()=>Mu,crack:()=>r2,creak:()=>ka,ding:()=>$l,drop:()=>om,drum:()=>sm,giggle:()=>$s,gulp:()=>Bo,gust:()=>Ad,hooray:()=>Br,hop:()=>Ha,horn:()=>Su,moo:()=>yd,motor:()=>gd,munch:()=>_d,nibble:()=>s2,oops:()=>zr,pat:()=>o2,patter:()=>a2,pay:()=>xu,pop:()=>jl,present:()=>yu,rain:()=>Jl,ratchet:()=>dm,saw:()=>bd,scatter:()=>nm,shears:()=>xm,skate:()=>gm,skid:()=>lm,sleep:()=>em,snore:()=>Md,sparkle:()=>Ba,splash:()=>Zl,squeak:()=>i2,squelch:()=>Oa,step:()=>im,stomp:()=>mm,stretch:()=>hm,swipe:()=>po,swoosh:()=>wd,thud:()=>Bi,thunder:()=>tm,toot:()=>Sd,toss:()=>vu,unfold:()=>Td,wake:()=>fo,whee:()=>za,whistle:()=>fm,wind:()=>Ql,wink:()=>Ed,yum:()=>_u,zoom:()=>rm});var Vt,Ys,Yl;function fo(){if(Vt){Vt.state==="suspended"&&Vt.resume();return}let i=window.AudioContext||window.webkitAudioContext;if(!i)return;Vt=new i,Ys=Vt.createGain(),Ys.gain.value=.5,Ys.connect(Vt.destination);let e=Vt.createOscillator(),t=Vt.createOscillator(),n=Vt.createBiquadFilter(),s=Vt.createGain(),r=Vt.createOscillator(),o=Vt.createGain();e.type="sawtooth",e.frequency.value=52,t.type="triangle",t.frequency.value=104,n.type="lowpass",n.frequency.value=260,s.gain.value=0,r.frequency.value=13,o.gain.value=.02,r.connect(o),o.connect(s.gain),e.connect(n),t.connect(n),n.connect(s),s.connect(Ys),e.start(),t.start(),r.start(),Yl={o1:e,o2:t,g:s,putt:r,pg:o}}function gd(i,e){if(!Vt)return;let t=Vt.currentTime;Yl.g.gain.setTargetAtTime(i?.075:0,t,.2),Yl.pg.gain.setTargetAtTime(i?.025:0,t,.2),Yl.o1.frequency.setTargetAtTime(50+e*16,t,.12),Yl.o2.frequency.setTargetAtTime(100+e*32,t,.12),Yl.putt.frequency.setTargetAtTime(12+e*5,t,.12)}function Nt(i,e,t,n,s="sine",r=1){if(!Vt)return;let o=Vt.currentTime+e,l=Vt.createOscillator(),a=Vt.createGain();l.type=s,l.frequency.setValueAtTime(i,o),r!==1&&l.frequency.exponentialRampToValueAtTime(i*r,o+t),a.gain.setValueAtTime(1e-4,o),a.gain.exponentialRampToValueAtTime(n,o+.008),a.gain.exponentialRampToValueAtTime(1e-4,o+t),l.connect(a),a.connect(Ys),l.start(o),l.stop(o+t+.02)}var n2=[523,587,659,784,880,1047,1175,1319,1568,1760],$l=i=>{let e=n2[i%10];Nt(e,0,.12,.3,"triangle"),Nt(e*1.5,.07,.35,.28,"triangle"),Nt(e*3,.07,.25,.06)},po=()=>Nt(260,0,.12,.16,"sine",2.2),Bi=()=>Nt(150,0,.12,.2,"sine",.6),cr=()=>{Nt(420,0,.09,.3,"triangle",1.5),Nt(840,.06,.16,.2,"triangle")},Br=()=>[523,659,784,1047,784,1047,1319].forEach((i,e)=>{Nt(i,.18+e*.1,e===6?.6:.16,.24,"triangle"),Nt(i/2,.18+e*.1,.16,.12,"square")}),em=i=>{Vt&&(i?Vt.suspend():Vt.resume())},md,Ua,xd=()=>{if(!md){md=Vt.createBuffer(1,Vt.sampleRate,Vt.sampleRate);let e=md.getChannelData(0);for(let t=0;t<e.length;t++)e[t]=Math.random()*2-1}let i=Vt.createBufferSource();return i.buffer=md,i.loop=!0,i};function Jl(i){if(!Vt||!Ua&&i<.01)return;if(!Ua){let n=xd(),s=Vt.createBiquadFilter(),r=Vt.createBiquadFilter(),o=Vt.createGain();r.type="highpass",r.frequency.value=260,s.type="lowpass",s.frequency.value=1500,s.Q.value=.2,o.gain.value=0,n.connect(r),r.connect(s),s.connect(o),o.connect(Ys),n.start(),Ua={g:o,v:0}}if(Math.abs(i-Ua.v)<.02&&(i>0||Ua.v===0))return;Ua.v=i;let e=Ua.g.gain,t=Vt.currentTime;e.cancelScheduledValues(t),e.setTargetAtTime(i*.055,t,.4),i>0&&e.setTargetAtTime(i*.016,t+4,2.5)}function tm(i=1){if(!Vt)return;let e=Vt.currentTime,t=xd(),n=Vt.createBiquadFilter(),s=Vt.createGain();t.playbackRate.value=.5,n.type="lowpass",n.frequency.setValueAtTime(260,e),n.frequency.exponentialRampToValueAtTime(90,e+3),s.gain.setValueAtTime(1e-4,e),[[.18,.75],[.42,.4],[.75,.62],[1.15,.3],[1.5,.42],[2.2,.14],[3.3,1e-4]].forEach(([r,o])=>s.gain.exponentialRampToValueAtTime(Math.max(1e-4,o*i),e+r)),t.connect(n),n.connect(s),s.connect(Ys),t.start(e,Math.random()*.5),t.stop(e+3.4)}function Yn(i,e,t,n,s,r=1){if(!Vt)return;let o=Vt.currentTime+i,l=xd(),a=Vt.createBiquadFilter(),c=Vt.createGain();a.type="bandpass",a.Q.value=r,a.frequency.setValueAtTime(n,o),a.frequency.exponentialRampToValueAtTime(s,o+e),c.gain.setValueAtTime(1e-4,o),c.gain.exponentialRampToValueAtTime(t,o+.015),c.gain.exponentialRampToValueAtTime(1e-4,o+e),l.connect(a),a.connect(c),c.connect(Ys),l.start(o,Math.random()*.5),l.stop(o+e+.02)}var Zl=()=>{Yn(0,.7,.5,1800,500,.7),Yn(.08,.5,.25,3500,1200,.8)},yd=()=>{Nt(150,0,.55,.3,"sawtooth",.7),Nt(226,.02,.5,.14,"triangle",.7)},vd=()=>{Yn(0,.12,.7,900,300,2),Nt(120,0,.14,.4,"triangle",.5),Yn(.14,.08,.4,700,300,2)},_d=()=>{for(let i=0;i<4;i++)Yn(.45+i*.32,.12,.35,650,350,2)},bd=()=>{for(let i=0;i<6;i++)Yn(i*.07,.07,.35,i%2?2600:1700,i%2?1800:2600,5)},Oa=()=>{Yn(0,.25,.4,400,1500,3),Nt(180,.02,.2,.35,"sine",2.6),Nt(520,.2,.12,.25,"triangle",1.5)},zr=()=>{Nt(440,0,.16,.22,"triangle",.8),Nt(330,.15,.3,.22,"triangle",.7)},nm=i=>{for(let e=0;e<i;e++)Nt(1500+e*379%900,.06+e*.07,.14,.12,"triangle")},xu=i=>{for(let e=0;e<i;e++)Nt(1100-e*60,e*.11,.12,.2,"triangle");Nt(1320,i*.11+.05,.4,.25,"triangle"),Nt(1980,i*.11+.05,.35,.12)},ka=()=>{Nt(190,0,.6,.12,"sawtooth",1.7),Yn(0,.5,.12,500,900,6)},Ba=()=>[1047,1319,1568,2093,2637,3136].forEach((i,e)=>Nt(i,.35+e*.07,.5,.13)),za=()=>{Nt(300,0,1.1,.25,"triangle",4),Nt(303,0,1.1,.15,"sine",4)},im=i=>{Nt(i?74:86,0,.13,.42,"sine",.55),Yn(0,.06,.1,420,200,1)},sm=()=>{for(let i=0;i<11;i++)Nt(170+i*9,i*.085,.07,.1+i*.018,"triangle",.7)},yu=()=>{Yn(0,.18,.5,700,2600,1.5),[784,988,1175,1568,1976,2349].forEach((i,e)=>Nt(i,.04+e*.055,.5,.15,"triangle"))},ko;function Kl(i){if(!(!Vt||!ko&&i<.02)){if(!ko){let e=Vt.createOscillator(),t=Vt.createOscillator(),n=Vt.createGain(),s=Vt.createBiquadFilter(),r=Vt.createGain();e.type="sawtooth",e.frequency.value=128,t.frequency.value=7,n.gain.value=9,t.connect(n),n.connect(e.frequency),s.type="lowpass",s.frequency.value=620,r.gain.value=0,e.connect(s),s.connect(r),r.connect(Ys),e.start(),t.start(),ko={o:e,g:r,v:0}}Math.abs(i-ko.v)<.015&&(i>0||ko.v===0)||(ko.v=i,ko.g.gain.setTargetAtTime(i*.075,Vt.currentTime,.08),ko.o.frequency.setTargetAtTime(118+i*52,Vt.currentTime,.1))}}var rm=()=>{Nt(190,0,.5,.16,"sawtooth",1.9),Nt(196,.02,.5,.12,"triangle",1.9)},$s=()=>[620,740,660,800,700,900].forEach((i,e)=>Nt(i,.18+e*.075,.09,.14,"triangle",1.25)),Bo=()=>{Nt(120,0,.4,.26,"sawtooth",1.8),Nt(300,.3,.22,.2,"triangle",.6),Nt(180,.46,.25,.22,"triangle",1.7)},om=()=>Nt(900,0,.75,.2,"triangle",.3),am=i=>{Nt(i%2?74:66,0,.09,.2,"square",.7),Yn(0,.05,.1,500,260,1.5)},Sd=()=>{Nt(440,0,.12,.2,"square"),Nt(554,0,.12,.14,"square"),Nt(440,.18,.28,.2,"square"),Nt(554,.18,.28,.14,"square")},Ha=()=>Nt(330,0,.22,.24,"triangle",2.1),jl=()=>{Yn(0,.07,.6,1600,500,1),Nt(700,0,.09,.3,"triangle",.4)},vu=()=>{Nt(380,0,.35,.2,"sine",1.9),Yn(0,.2,.12,900,2200,1)},_u=()=>{_d(),Nt(294,.5,.28,.22,"triangle",1.25),Nt(392,.85,.5,.24,"triangle",.85)},lm=()=>{Yn(0,.9,.35,1500,420,1.6),Nt(250,0,.6,.12,"sawtooth",.6)},as=()=>{Nt(210,0,.32,.3,"triangle",2.4),Nt(330,.16,.22,.2,"sine",1.7)},Md=(i,e)=>{if(i){Yn(0,2.5,.2*e,130,240,2.5);for(let t=0;t<12;t++)Nt(50+t*1.2,.15+t*.17,.15,.15*e,"sawtooth",.85)}else Yn(0,1.7,.14*e,640,230,1.2),Nt(420,.1,1.2,.025*e,"sine",.6)},cm=i=>{Yn(0,.5+.1*i,.1+.07*i,380+90*i,800+260*i,2.2),Nt(130+26*i,0,.45+.1*i,.07+.035*i,"sawtooth",1.45)},um=()=>{Yn(0,.1,.45,2600,3800,1.5),Yn(.1,1.5,.75,1500,210,.7),Nt(210,.1,.55,.3,"sawtooth",.4),Nt(105,.12,.7,.3,"triangle",.45)},wd=i=>Yn(0,.45,.34*i,300,1500,1.1),bu=()=>{Yn(0,.07,.7,1500,900,.9),Nt(520,.05,.12,.2,"triangle",1.6)},hm=()=>{Nt(150,0,.7,.13,"sawtooth",1.9),Nt(230,.55,.3,.16,"triangle",1.5)},Ed=()=>{Nt(880,0,.12,.2,"triangle",1.3),Nt(1320,.11,.4,.22,"triangle")};function ks(i=1,e=1,t=0){if(!Vt)return;let n=Vt.currentTime+t,s=.5+.35/i*.5,r=Vt.createOscillator(),o=Vt.createBiquadFilter(),l=Vt.createGain(),a=Vt.createOscillator(),c=Vt.createGain(),m=Vt.createGain();r.type="sawtooth",r.frequency.setValueAtTime(330*i,n),r.frequency.linearRampToValueAtTime(385*i,n+.09),r.frequency.linearRampToValueAtTime(290*i,n+s),o.type="bandpass",o.Q.value=1.1,o.frequency.value=950*Math.sqrt(i),a.frequency.value=8.5*Math.sqrt(i),c.gain.value=.42,m.gain.value=.58,a.connect(c),c.connect(m.gain),l.gain.setValueAtTime(1e-4,n),l.gain.exponentialRampToValueAtTime(.42*e,n+.05),l.gain.setValueAtTime(.42*e,n+s*.6),l.gain.exponentialRampToValueAtTime(1e-4,n+s),r.connect(o),o.connect(m),m.connect(l),l.connect(Ys),r.start(n),a.start(n),r.stop(n+s+.03),a.stop(n+s+.03)}var fm=()=>{Nt(1500,0,.16,.2,"sine",1.5),Nt(2250,.17,.12,.16,"sine",.72),Nt(1500,.32,.34,.22,"sine",1.75)},dm=(i=0)=>{Yn(0,.05,.5,2600,1300,3),Nt(300+i*34,0,.09,.26,"triangle",.8),Nt(620+i*60,.05,.08,.12,"square",.9)},Td=i=>{(i?[196,247,294,370,440,587]:[587,440,370,294,247,196]).forEach((t,n)=>{Nt(t,n*.13,.15,.16,"square",i?1.25:.8),Nt(t/2,n*.13,.16,.24,"triangle",i?1.3:.75),Yn(n*.13,.08,.35,i?500+n*260:1800-n*220,i?1400+n*300:700,2)})},pm=()=>[[880,0],[1175,.13],[988,.26],[1568,.42]].forEach(([i,e],t)=>Nt(i,e,t===3?.3:.1,.13,"square",t===3?1.2:1)),mm=()=>{Nt(92,0,.32,.6,"sine",.45),Yn(0,.16,.4,420,120,1)},gm=i=>Yn(0,.34,.13,i?900:1050,i?1700:1500,1.2),Su=()=>{for(let i of[0,.24])Nt(392,i,.17,.14,"square"),Nt(494,i,.17,.12,"square")},xm=()=>{for(let i=0;i<9;i++)Yn(i*.1,.05,.2,3200,5200,4),Yn(i*.1+.05,.04,.16,5200,3e3,4)},Ad=(i,e)=>{Yn(0,e,.34*i,260,900,1.4),Yn(e*.3,e,.26*i,700,240,1.2)},Fa;function Ql(i){if(!(!Vt||!Fa&&i<.01)){if(!Fa){let e=xd(),t=Vt.createBiquadFilter(),n=Vt.createGain(),s=Vt.createOscillator(),r=Vt.createGain();t.type="bandpass",t.frequency.value=420,t.Q.value=.9,s.frequency.value=.23,r.gain.value=170,s.connect(r),r.connect(t.frequency),n.gain.value=0,e.connect(t),t.connect(n),n.connect(Ys),e.start(),s.start(),Fa={g:n,v:0}}Math.abs(i-Fa.v)<.03&&(i>0||Fa.v===0)||(Fa.v=i,Fa.g.gain.setTargetAtTime(i*.1,Vt.currentTime,.4))}}function Mu(i=1,e=1){if(!Vt)return;let t=Vt.currentTime,n=1.25,s=Vt.createOscillator(),r=Vt.createBiquadFilter(),o=Vt.createGain();s.type="sawtooth",s.frequency.setValueAtTime(128*i,t),s.frequency.linearRampToValueAtTime(172*i,t+.35),s.frequency.linearRampToValueAtTime(140*i,t+n),r.type="lowpass",r.Q.value=3,r.frequency.setValueAtTime(260,t),r.frequency.linearRampToValueAtTime(760,t+.4),r.frequency.linearRampToValueAtTime(420,t+n),o.gain.setValueAtTime(1e-4,t),o.gain.exponentialRampToValueAtTime(.22*e,t+.14),o.gain.setValueAtTime(.22*e,t+n*.6),o.gain.exponentialRampToValueAtTime(1e-4,t+n),s.connect(r),r.connect(o),o.connect(Ys),s.start(t),s.stop(t+n+.05)}var i2=(i=0)=>{let e=[620,760,560,880][i%4];Nt(e,0,.11,.17,"triangle",1.7),Nt(e*1.55,.09,.16,.15,"triangle",i%4===2?1.35:.72),Nt(e*.5,0,.13,.08,"sawtooth",1.5)},s2=()=>{Nt(300,0,.09,.2,"sine",1.9),Nt(190,.08,.1,.2,"sine",.6)},r2=()=>{Yn(0,.05,.6,2600,1500,3),Yn(.07,.05,.5,3e3,1700,3),Yn(.13,.16,.6,2200,700,1.4)},o2=()=>{Nt(210,0,.09,.2,"sine",.6)},a2=i=>{Nt(i?250:285,0,.045,.05,"sine",.6)};var{min:l2,max:Bs,abs:Hr,sin:Kn,cos:ym,exp:_m,floor:Nx,atan2:c2,PI:ls}=Math,Vr=(i,e,t)=>i<e?e:i>t?t:i,ec=(i,e,t)=>i+(e-i)*t,vm=(i,e)=>1-_m(-i*e),zo=i=>(i=Vr(i,0,1),i*i*(3-2*i)),Va=(i=0,e=0,t=0)=>new ye(i,e,t);function Ux({scene:i,M:e,blob:t,G:n,act:s,X:r,Z:o,seen:l,camera:a,next:c,onward:m,met:g}){let h=new St;i.add(h);let x=ut({lump:.55,freq:.45,round:!0}),y=ut({lump:.4,freq:.6,round:!0}),w=(Ge,Ce,st)=>{let je=new dt(Ge,Ce);return je.frustumCulled=!1,st.add(je),je},d=new di(1,1);d.rotateX(-ls/2);let f=Ge=>{let Ce=w(d,Xn(t,Ge),h);return Ce.renderOrder=-3,Ce.position.y=.07,Ce},b=1.3,S=4.5,v=new St;v.rotation.order="YXZ",v.scale.setScalar(b),h.add(v),w(Bt(e.beeBody),x,v);let A=Bt(e.beeWing),_=[0,1].map(Ge=>{let Ce=w(A,y,v);return Ce.position.set(Ge?-.42:.42,.74,0),Ce}),u=f(.95),M=Va(),R=Va(),P=Va(),B=Va(),X=Va(),N=null;function G(Ge,Ce){let st=n.mode==="title",je=st?wa[0]:c(wa,30);if(v.visible=u.visible=!!je&&(st||Hr(je.at-n.run)<l()),!v.visible)return N=null,0;(!N||N.b!==je)&&(N={b:je,lock:null,how:null,t:0,said:!1},M.set(r(je.at)+je.side*7,5,o(je.at+1))),P.copy(M);let pt=je.side,Xe=je.at-n.run,J=(Xe-S)/Bs(n.speed,4),_e=3.5,Qe=ls,bt=0,oe=0;if(st)B.set(.64+.03*Kn(Ce*.7),.36+.05*Kn(Ce*1.9),.5).unproject(a).sub(a.position).normalize().multiplyScalar(17).add(a.position),B.distanceTo(M)>8&&M.copy(B),_e=7,Qe=c2(M.x-a.position.x,M.z-a.position.z)+.35*Kn(Ce*.8),bt=.14*Kn(Ce*2.6);else if(N.how){let pe=N.t+=Ge;if(N.how==="fed"&&pe<2.6){let ve=pe-N.wait,Ve=Bs(n.run+9,je.at-14);B.set(r(Ve)+pt*3.2+(ve>0?1.7*Kn(ve*5.2):0),4.4+(ve>0?1.4*(1-ym(ve*5.2)):0),o(Ve)),_e=ve>0?9:6,bt=ve>0?.4*Kn(ve*11):0}else if(N.how==="hit"&&pe<1.9){let ve=zo(pe/.7),Ve=n.run+S+.2+8.3*ve;B.set(r(Ve)+ec(N.lock,n.o*.4+3.4*Kn(pe*4.4),ve),2+2.8*zo(pe/.45)+.6*ve*Kn(pe*8),o(Ve+1.5*ve*ym(pe*4.4))),_e=60,bt=.55*Kn(pe*4.4+1.5)}else if(N.how==="miss"&&pe<.8){let ve=N.lock-n.o;B.set(r(je.at)+N.lock+(ve<0?-1:1)*Bs(0,2.75-Hr(ve)),1.15,o(je.at)),_e=14,Qe=ls+pe*9,bt=.4*Kn(pe*20)}else B.set(r(Bs(je.at,n.run+16))+pt*26,15,o(Bs(je.at,n.run+16))),_e=1.7,Qe=pt>0?-ls/2:ls/2}else if(n.tall||!m()||g.has(je)){N.lock=null,N.said=!1;let pe=zo((26-Xe)/14);B.set(r(je.at)+pt*ec(6.6,4.6,pe)+.6*Kn(Ce*3),5+.5*pe+.4*Kn(Ce*2.3),o(je.at+1)),bt=.3*pe*Kn(Ce*7)}else if(J>2.5)B.set(r(je.at)+pt*(6.4+.9*Kn(Ce*.9)),5+.45*Kn(Ce*2),o(je.at+1));else if(J>.95){N.said||(N.said=!0,rm());let pe=zo((2.5-J)/.9);B.set(r(je.at)+ec(pt*6.4,n.o*.7+pt*1.6,pe),5.2+1.7*pe+.25*Kn(Ce*9),o(je.at+1)),_e=5,bt=.28*pe*Kn(Ce*13),oe=-.25*pe}else{N.lock===null&&(N.lock=Vr(n.o+n.vo*.12,-6.5,6.5),X.copy(M),X.z-=o(je.at));let pe=Vr((.95-J)/.95,0,1),ve=pe*pe*(2.2-1.2*pe);if(B.set(ec(X.x,r(je.at)+N.lock,zo(pe*1.15)),ec(X.y,2,ve),o(je.at)+ec(X.z,0,pe)),_e=60,oe=-.75*Kn(l2(1,pe*1.2)*ls),Xe<S+.1){let Ve=Hr(n.o-N.lock)<2.3?"hit":"miss";g.add(je),N.how=Ve,N.t=0,Ve==="hit"?(s.spill(),s.hop(3),n.shock=.9,s.slow(8,.4),s.count("bee")):(s.puffs(B.set(r(je.at)+N.lock,.3,o(je.at)),7),Bi(),s.count("beemiss")),B.copy(M)}}M.lerp(B,vm(_e,Ge));let Le=Vr((M.x-P.x)/Bs(Ge,.001)*.05,-.6,.6);v.position.copy(M);let he=(Qe-v.rotation.y)%(2*ls);he>ls&&(he-=2*ls),he<-ls&&(he+=2*ls);let Ie=vm(8,Ge);v.rotation.y+=he*Ie,v.rotation.z+=(bt+Le-v.rotation.z)*Ie,v.rotation.x+=(oe-v.rotation.x)*Ie;let L=.3+.62*Kn(Ce*47);_[0].rotation.z=L,_[1].rotation.z=ls-L;let C=M.y/Cn[1],K=Vr(4.4-M.y*.3,1.6,3.8);return u.position.x=M.x-Cn[0]*C*.5,u.position.z=M.z-Cn[2]*C*.5,u.scale.set(K,1,K),st?0:Vr(1.15-Hr(Xe)/34,0,1)*(N.lock!==null&&!N.how?1.4:1)}let F=8,k=1.16,T=1.12,V=new St;h.add(V);let O=["#f58cc2","#a67be2","#5ea9ee"].map(Ge=>Bt(Os(e.grubSeg,"grub",Ge))),D=w(Bt(Os(e.grubHead,"grub","#f58cc2")),y,V),$=(Ge,Ce,st)=>{let je=new Gi(Ge,Ce,st);return je.frustumCulled=!1,V.add(je),je};D.rotation.order="YXZ";let ge=O.map(Ge=>$(Ge,y,3)),j=$(d,Xn(t,.8),F+1),W=Array.from({length:F+1},(Ge,Ce)=>({row:Ce?ge[Ce%3]:null,at:Nx((Ce-1)/3),sq:0,v:0,x:0,y:0})),fe=new En,me=new ui,Re=Va(),U=Va(0,1,0);j.renderOrder=-3,ge.forEach((Ge,Ce)=>{Ge.count=W.filter(st=>st.row===Ge).length});let re=null,le=.7;function se(Ge,Ce){let st=n.mode==="title",je=st?null:c(co,24);if(V.visible=!!je&&Hr(je.at-n.run)<l(),!V.visible){re=null;return}if(!re||re.g!==je){re={g:je,o:-8.5,over:null,t:0,shy:0,f:n.f};for(let K of W)K.sq=K.v=0}let pt=je.dir,Xe=(n.run-je.at)*n.f,J=-Xe/Bs(n.speed,4);re.f!==n.f&&!(n.turn>0)&&(re.f=n.f,Hr(Xe)>5&&(re.over=null,re.t=0));let _e=co.indexOf(je),Qe=0;n.f<0?Qe=Xe>8||re.o>le+.4?1.6:0:Xe<-9?Qe=Vr((le-re.o)/Bs(J-.7,.15),0,2.4):Xe>8&&(Qe=1.6),re.o+=Qe*Ge,re.over===null&&Xe>-4.6&&(re.over=!n.tall&&pt*n.o<re.o+2&&pt*n.o>re.o-11,re.over||s.count("dodge")),re.over&&re.t===0?Xe<-2.2?(n.y=Bs(n.y,.75*zo((Xe+4.6)/2.4)),n.vy=0,n.nose=.42):(re.t=.001,n.y=Bs(n.y,.75),n.vy=6.6,n.nose=0,s.party(1.1),as(),$s(),s.count("bounce")):re.t>0&&(re.t+=Ge);let bt=re.over===!1&&Xe>-8&&Xe<5?Bs(0,re.o+2.1-pt*n.o):0;re.shy+=(bt-re.shy)*vm(14,Ge);let oe=Ce*5.2,Le=Vr(Qe,0,1),he=re.t>0?_m(-re.t*1.6):0,Ie=o(je.at),L=r(je.at);W.forEach((K,pe)=>{let ve=re.o-re.shy*_m(-pe*.5)-(pe?1.36+(pe-1)*k:0)-.1*Kn(oe-pe*.8)*Le,Ve=L+pt*ve,Ke=re.over&&Xe>-3.4&&Xe<2.8&&Hr(pt*ve-n.o)<1.7?.42*zo((Xe+3.4)/1.6):0;K.v+=((Ke-K.sq)*260-K.v*11)*Ge,K.sq+=K.v*Ge;let Se=Vr(K.sq,-.25,.5),we=Ie+.45*Kn(pe*.75+.6)*(pe?1:0),ot=.16*Bs(0,Kn(oe-pe*.8))*Le+he*.3*Hr(Kn(re.t*13-pe*.7));K.x=Ve,K.y=ot,Re.set(T*(1+Se*.55),T*(1-Se),T*(1+Se*.55)),K.row?K.row.setMatrixAt(K.at,fe.compose(R.set(Ve,ot,we),me.setFromAxisAngle(U,-pt*ls/2),Re)):(D.position.set(Ve,ot,we),D.scale.copy(Re)),j.setMatrixAt(pe,fe.compose(R.set(Ve-.35,.07,we-.2),me.identity(),Re.set(pe?2.5:2.9,1,pe?2.4:2.8)))});for(let K of[...ge,j])K.instanceMatrix.needsUpdate=!0;let C=zo((Xe+24)/12)*(Xe<6?1:0);D.rotation.y=-pt*ls/2*(1-C)+-pt*ls*.92*C,D.rotation.x=.1*Kn(Ce*2.3)*Le,D.rotation.z=he*.25*Kn(re.t*12),!(!n.tall||Xe<-3||Xe>3||re.t)&&(re.t=.001,$s())}let be=58,Te=["#f58cc2","#5ea9ee","#ffb04a"].map(Ge=>Bt(Os(e.flutter,"flutter",Ge))),Be=Bt(e.flutterBody),p=[0,1,2].map(Ge=>{let Ce=new St,st=[0,1].map(()=>w(Te[Ge%3],y,Ce));return w(Be,y,Ce),Ce.rotation.order="YXZ",h.add(Ce),st[0].position.x=.05,st[1].position.x=-.05,{g:Ce,w:st,shade:f(.6)}}),He=(Ge,Ce)=>{let st=Kn(Ge*91.7+Ce*47.3)*9301.7;return st-Nx(st)};function Lt(Ge,Ce){let st=n.mode==="title"||n.back?130:8,je=Math.ceil((n.s-st)/be),pt=Pt.uWet.value>0;p.forEach((Xe,J)=>{let _e=je+((J-je)%3+3)%3,Qe=(_e%11+11)%11,bt=_e*be;if(Xe.g.visible=Xe.shade.visible=!pt&&Hr(bt-n.s)<l(),!Xe.g.visible)return;let oe=Ce*.7+Qe*2,Le=_e%2?1:-1,he=pn(bt)+Le*(8.6+1.2*He(Qe,1))+1.7*Kn(oe),Ie=3.4+1.6*He(Qe,2)+.7*Kn(oe*2.1)+.12*Kn(Ce*15+J),L=-bt+1.7*ym(oe*.8),C=.95*Hr(Kn(Ce*8.5+J*1.3))+.12;Xe.g.position.set(he,Ie,L),Xe.g.rotation.set(.5,oe*.6+Qe,.2*Kn(oe)),Xe.g.scale.setScalar(1.15),Xe.w[0].rotation.z=C,Xe.w[1].rotation.z=ls-C,Xe.shade.position.set(he-Cn[0]*Ie*.6,.07,L-Cn[2]*Ie*.6),Xe.shade.scale.set(1.5,1,1.5)})}return{root:h,step(Ge,Ce){let st=G(Ge,Ce);se(Ge,Ce),Lt(Ge,Ce),Kl(st)},fresh(){N=re=null,Kl(0)},hungry(Ge){let Ce=N&&!N.how&&!g.has(N.b)&&v.visible?N.b:null,st=Ce?(Ce.at-n.run-S)/Bs(n.speed,4):9;return st<Ge&&st>.12?Ce:null},feed(Ge){N.how="fed",N.t=0,N.wait=Ge},mouth(Ge){return Ge.set(M.x,M.y-.5,M.z)},shift(Ge){M.z+=Ge},drift(Ge){return co.forEach((Ce,st)=>{let je=Ce.at-n.run;je<34&&je>-5&&(Ge=n.plan.grub===st?Vr(Ge,-1,0)*Ce.dir:Ce.dir*5.6)}),wa.forEach(Ce=>{let st=Ce.at-n.run;st<24&&st>-3&&(Ge=0)}),Ge},showAll(Ge){for(let Ce of h.children)Ce.visible=Ge},test:{get fly(){return N},get walk(){return re},bee:v,parts:W,p:M}}}var{min:Wa,max:ms,abs:Ms,sin:Wn,cos:Wr,exp:Sm,floor:bm,atan2:Fx,PI:Ho,random:Pi,hypot:Ox}=Math,Rd=ln*2+Fs,Gr=(i,e,t)=>i<e?e:i>t?t:i,Vo=(i,e,t)=>i+(e-i)*t,ur=(i,e)=>1-Sm(-i*e),hr=i=>(i=Gr(i,0,1),i*i*(3-2*i)),Wo=(i=0,e=0,t=0)=>new ye(i,e,t),Mm=2.1;function kx({scene:i,M:e,blob:t,sheet:n,geo:s,G:r,act:o,X:l,Z:a,seen:c,camera:m,next:g,onward:h,met:x}){let y=new St;i.add(y);let w=ut({lump:.42,freq:.55,round:!0}),d=ut({lump:.5,freq:.13,round:!0}),f=(ae,Ae,Me)=>{let Ze=new dt(typeof ae=="string"?Bt(e[ae]):ae,Ae);return Ze.frustumCulled=!1,Me.add(Ze),Ze},b=new di(1,1);b.rotateX(-Ho/2);let S=(ae,Ae,Me,Ze=y)=>{let Ye=new Gi(ae,Ae,Me);return Ye.frustumCulled=!1,Ze.add(Ye),Ye},v=ae=>{let Ae=eu[ae],Me=12,Ze=new di(Ae*2,Ae*2,Me,Me),Ye=Object.keys(eu).indexOf(ae),gt=Ze.attributes.uv;Ze.rotateX(-Ho/2);for(let Ht=0;Ht<gt.count;Ht++)gt.setXY(Ht,(Ye%4+gt.getX(Ht))/4,(3-bm(Ye/4)+gt.getY(Ht))/4);let Tt=f(Ze,Xn(n,.6),y);return Tt.position.y=.06,Tt.renderOrder=-4,Tt},A=new En,_=new ui,u=new ts,M=Wo(),R=Wo(),P=Wo(),B=()=>r.mode==="collect",X=(ae,Ae)=>{let Me=Wn(ae*91.7+Ae*47.3)*9301.7;return Me-bm(Me)},N=(ae,Ae,Me,Ze,Ye,gt,Tt=0,Ht=0,Qt=0)=>ae.setMatrixAt(Ae,A.compose(R.set(Me,Ze,Ye),_.setFromEuler(u.set(Tt,Ht,Qt)),M.set(gt,gt,gt))),G=44,F=["#46a04a","#7dc84c"].map(ae=>S(Bt(Os(e.jungleLeaf,"jungle",ae)),w,G/2)),k=Array.from({length:G},()=>({t:9,life:1}));function T(ae,Ae,Me,Ze,Ye,gt,Tt=0){for(let Ht of k){if(!ae)break;if(Ht.t<Ht.life)continue;ae--;let Qt=Pi()*6.283;Object.assign(Ht,{t:0,life:1.1+Pi()*.8,x:Ae+(Pi()-.5)*Ye,y:Me+(Pi()-.5)*Ye*.6,z:Ze+(Pi()-.5)*2,vx:Wr(Qt)*gt,vy:gt*(.3+Pi()*.7),vz:Wn(Qt)*gt+Tt,r:Pi()*6,w:(Pi()-.5)*12,k:.32+Pi()*.3,fall:Tt?1.5:7})}}function V(ae){let Ae=[0,0];k.forEach((Me,Ze)=>{if(Me.t+=ae,Me.t>=Me.life)return;Me.vy-=Me.fall*ae,Me.vx*=Sm(-.8*ae),Me.x+=Me.vx*ae,Me.y=ms(.1,Me.y+Me.vy*ae),Me.z+=Me.vz*ae,Me.r+=Me.w*ae;let Ye=Ze%2;N(F[Ye],Ae[Ye]++,Me.x,Me.y,Me.z,Me.k*Wa(1,Me.t*8,(Me.life-Me.t)*4),Me.r,Me.r*.7,Me.r*.4)}),F.forEach((Me,Ze)=>{Me.count=Ae[Ze],Me.visible=Ae[Ze]>0,Me.instanceMatrix.needsUpdate=!0})}let O={p:0,swell:0,wind:0},D=null;function $(ae){let Ae=O.p%1;O.p+=ae/6.8;let Me=O.p%1,Ze=Me<.42?hr(Me/.42):1-hr((Me-.5)/.42),Ye=Rd-r.run,gt=r.mode==="title"?.35:hr((170-Ye)/95),Tt=r.mode==="title"?.35:.35+.65*hr((190-Ye)/150);!(D&&D.big>0)&&oe.wake<.2&&(Me<Ae&&Md(!0,Tt),Ae<.5&&Me>=.5&&Md(!1,Tt));let Ht=D?D.big:0;O.swell+=(Ht-O.swell)*ur(Ht>O.swell?3:9,ae),O.wind+=((D?D.wind:0)-O.wind)*ur(D&&D.wind>0?14:3,ae),Pt.uHeave.value.set((.75+1.75*Ze)*(1-.8*gt)+1.5*O.swell,0,.0028,O.wind*(1+.13*Wn(Pt.uTime.value*11)))}let ge=1.12,j=-1.7,W=(ae,Ae)=>{let Me=new St,Ze=new St;y.add(Me),Me.scale.setScalar(ae),Me.add(Ze),f(Bt(Ae?Ae(e.walker):e.walker),w,Ze);let Ye=new St;Ye.position.set(0,2.9,.93),Ze.add(Ye);let gt=f("walkerEyes",w,Ye),Tt=f("walkerLids",w,Ye),Ht=[-.5,.5].map(Gt=>{let Mn=f("walkerLeg",w,Me);return Mn.position.x=Gt,Mn}),Qt=[-1,1].map(Gt=>{let Mn=f(Bt(Ae?Ae(e.walkerArm):e.walkerArm),w,Ze);return Mn.position.set(Gt*.82,2.95,.15),Mn.rotation.y=Gt<0?Ho:0,Mn});return{g:Me,body:Ze,eyes:gt,lids:Tt,legs:Ht,arms:Qt,size:ae,shade:v("walker"),up:0,vu:0,eye:0,raise:[0,0]}},fe=ae=>{let Ae=ae.col.slice();for(let Me=0;Me<Ae.length;Me+=4){let[Ze,Ye,gt]=[Ae[Me],Ae[Me+1],Ae[Me+2]];if(Ye>Ze*1.15&&Ye>110){let Tt=Gr((Ze-40)/75,0,1);Ae[Me]=Vo(214,255,Tt),Ae[Me+1]=Vo(96,146,Tt),Ae[Me+2]=Vo(190,214,Tt)}}return{...ae,col:Ae}},me=W(ge,null),Re=W(.52,fe),U=null,re=new St,le=ut({lump:.5,freq:.62,glow:.1});y.add(re),[[0,.52,0],[-.52,.12,.16],[.52,.12,.1]].forEach(([ae,Ae,Me],Ze)=>{let Ye=f(s.coin,le,re);Ye.position.set(ae,Ae,Me),Ye.rotation.z=[0,.35,-.35][Ze]});let se=0;function be(ae,Ae,Me,Ze,Ye,gt,Tt,Ht,Qt,Gt,Mn){ae.vu+=(((Ht?1:0)-ae.up)*150-ae.vu*11)*Qt,ae.up+=ae.vu*Qt,ae.eye+=((Ht?1:0)-ae.eye)*ur(11,Qt);let Wt=Gr(ae.vu*.035,-.12,.12),zt=Wn(Gt*.9+ae.size*9)>.988;ae.g.position.set(Ae,Ze,Me),ae.g.rotation.y=Ye,ae.body.position.y=ae.up+.1*Ms(Wn(Tt))*gt,ae.body.rotation.z=.09*Wn(Tt)*gt+.02*Wn(Gt*1.1),ae.body.scale.set(1-Wt*.5,1+Wt,1-Wt*.5),ae.eyes.visible=ae.eye>.15&&!zt,ae.eyes.scale.set(1,ms(.12,ae.eye),1),ae.lids.visible=!ae.eyes.visible,ae.legs.forEach((Q,xe)=>{let Pe=Tt+xe*Ho;Q.position.y=ae.up+ms(0,Wr(Pe))*.22*gt,Q.rotation.x=Wn(Pe)*.55*gt,Q.visible=ae.up>.05}),ae.arms.forEach((Q,xe)=>{let Pe=Mn&&Mn[0]===(xe?1:-1)?Mn[1]:0;ae.raise[xe]+=(Pe-ae.raise[xe])*ur(12,Qt),Q.rotation.z=-1.25+.25*Wn(Tt+xe*Ho)*gt+ae.raise[xe]}),ae.shade.position.set(Ae,.06,Me),ae.shade.scale.setScalar(ae.size*(1-Wa(.5,Ze*.08)))}function Te(ae,Ae){let Me=r.mode==="title"?null:g(Ta,26),Ze=!!Me&&Ms(Me.at-r.run)<c();for(let qe of[me,Re])qe.g.visible=qe.shade.visible=Ze;if(!Ze){U=null,se=0,re.visible=!1;return}if(!U||U.g!==Me){U={g:Me,o:-11,y:0,vy:0,how:null,five:!1,said:!1,stride:0,f:r.f,calm:0,aside:0};for(let qe of[me,Re])qe.up=qe.vu=qe.eye=0}let Ye=Me.dir,gt=(r.run-Me.at)*r.f,Tt=-gt/ms(r.speed,4),Ht=gt>-54||U.said;Ht&&!U.said&&(U.said=!0,hm()),U.f!==r.f&&!(r.turn>0)&&(U.f=r.f,Ms(gt)>7&&(U.how=null,U.five=!1));let Qt=0;U.how==="bump"?Qt=Gr((U.aside-U.o)*9,-15,15):me.up>.8&&(Qt=r.f<0||gt>6?U.o<12.5?2.4:0:gt<-6.5?Gr((j-U.o)/ms(Tt-.6,.15),0,3.6):0),U.o+=Qt*ae,U.stride+=(2+Wa(9,Ms(Qt))*2.2)*ae*(Ms(Qt)>.05?1:0);let Gt=Ye*r.o,Mn=Gt>U.o+2.3||Gt<U.o-5.6,Wt=h()&&!r.tall&&(!x.has(Me)||U.five);U.calm=ms(0,(U.calm||0)-ae),!U.how&&gt>-5&&(U.how="pass",Mn&&Wt&&!U.five&&o.count("dodge")),!B()&&U.how==="pass"&&Mn&&Wt&&!U.five&&gt<-1&&(U.five=!0,x.add(Me)),Ht&&[[0,0,r.tall?2.7:2.15],[-3.5,1.1,r.tall?2.3:1.7]].forEach(([qe,I,H])=>{let ce=Gt-(U.o+qe),q=-3.6-I*r.f-(r.tall?.6:0),de=ce<0?-1:1;if(!(Ms(ce)>=H||U.y>2||gt<q||gt>2.4)){if(gt>-1.6){r.o+=Ye*de*(H-Ms(ce))*ur(16,ae),r.vo*Ye*de<0&&(r.vo=0);return}U.calm>0||(U.calm=.7,U.how="bump",U.five=!1,U.aside=r.f<0?ms(U.o,Gt+8):Wa(U.o-2,Gt-4.6),U.vy=7.5,me.vu-=7,Re.vu-=7,o.bump(),T(16,l(Me.at)+Ye*U.o,4.6,a(Me.at)+1.5*r.f,4,4),x.has(Me)||o.spill(),x.add(Me),$s(),o.count("bump"))}}),(U.vy||U.y>0)&&(U.vy-=25*ae,U.y+=U.vy*ae,U.y<=0&&(U.y=U.vy=0,me.vu-=5,Re.vu-=5,Bi())),U.five&&!U.done&&gt>-.8&&(U.done=!0,o.hand(P),T(9,P.x,P.y,P.z,.8,3.4),bu(),o.treat(re.position,3),o.party(1.1),o.count("five"),me.vu+=6,Re.vu+=7);let zt=Gr(Ms(Qt),0,1),Q=hr((gt+26)/16)*(gt<5?1:0),xe=Ye*Vo(.95,.12,Q)*(zt||Q?1:.3),Pe=Ht&&me.up>.6&&gt<1.6&&!r.tall&&h()&&U.how!=="bump",$e=Pe?[Ye,U.five&&gt>-3.4?.36:1.15+.12*Wn(Ae*8)]:gt>0&&gt<14?[Ye,1.7+.35*Wn(Ae*9)]:null,at=l(Me.at)+Ye*U.o,yt=a(Me.at);be(me,at,yt,U.y,xe,zt,U.stride,Ht,ae,Ae,$e);let Ut=Pe&&!U.done&&(U.five||!x.has(Me));if(se+=((Ut?1:0)-se)*ur(Ut?9:30,ae),re.visible=se>.03,re.visible){let qe=me.arms[Ye>0?1:0];qe.updateWorldMatrix(!0,!1),qe.localToWorld(re.position.set(2,1.25,0)),re.position.y+=.35,re.position.z+=.65,re.rotation.set(0,.5*Wn(Ae*2.2),.05*Wn(Ae*3)),re.scale.setScalar(1.5*se)}let Xt=U.o-3.5,Fe=U.o>-10.9?zt:0;be(Re,l(Me.at)+Ye*Xt,yt+1.1,U.y*.8+.22*Ms(Wn(U.stride*1.9))*Fe,xe,Fe,U.stride*1.9,Ht&&gt>-48,ae,Ae+1,gt>-20&&gt<14?[Ye,1.6+.4*Wn(Ae*11)]:null)}let Be=[Wo(),Wo(),Wo(),Wo()],p=new St;y.add(p),f("crocTail",ut({lump:.5,freq:.3,round:!0,neck:Be}),p);let He=9,Lt=S(b,Xn(t,.62),He);Lt.renderOrder=-3;let Ge=17.5,Ce=null,st=Wo();function je(ae,Ae){let Me=r.mode==="title"?null:g(Aa,26),Ze=!!Me&&Ms(Me.at-r.run)<c();if(p.visible=Lt.visible=Ze,!Ze){Ce=null;return}(!Ce||Ce.q!==Me)&&(Ce={q:Me,how:null,phi:1.1,h:1.2,jump:!1,n:0});let Ye=Me.side,gt=(r.run-Me.at)*r.f,Tt=-gt/ms(r.speed,4),Ht=h()&&!Ce.how&&!x.has(Me),Qt=.55,Gt=17.8;Ce.jump&&Ht&&o.hang(Tt);let Mn=(Ce.how?-1:1)*(1.1+.1*Wn(Ae*1.3)),Wt=1.1+.45*Wn(Ae*1.9),zt=4,Q=3.2,xe=Ye*r.o>-1.7;if(Ht&&Tt<3.6&&Tt>Qt){let yt=(3.6-Tt)*2.75;Mn=1-.42*(.5-.5*Wr(yt)),Wt=5+.5*Wn(yt),Q=6.4,zt=7;let Ut=bm(yt/Ho);Ut>Ce.n&&(Ce.n=Ut,Ut%2&&wd(.5))}else if((Ht||Ce.how)&&Tt<=Qt&&Tt>-Qt){Ce.sung||(Ce.sung=!0,wd(1));let yt=(Qt-Tt)/(2*Qt);Mn=Vo(1,-1,hr(yt)),Wt=Vo(4.4,r.tall?.9:B()&&(xe||Ce.jump)?2.75:1.35,hr(yt*2.6)),Q=4.6,zt=40}Ht&&r.tall&&Tt<.36&&(Ce.leap||(Ce.leap=!0,o.hop(6.6))),Ht&&Tt<.03&&(x.add(Me),r.tall?Ce.how="over":Ce.jump?(Ce.how="over",o.mateHead(P),o.treat(P.setY(P.y-1),3),o.party(1.2),o.count("over")):xe?(Ce.how="swish",r.whirl=1.5,o.spill(),o.hop(4.6),o.slow(5,1),r.shock=1.3,as(),za(),o.count("swish")):(Ce.how="miss",o.count("missed")));let Pe=ur(zt,ae);Ce.phi+=(Mn-Ce.phi)*Pe,Ce.h+=(Wt-Ce.h)*Pe,Ce.arch=(Ce.arch??Q)+(Q-(Ce.arch??Q))*ur(zt,ae);let $e=Ce.phi,at=.1*Wn(Ae*2.1);p.position.set(l(Me.at)+Ye*Ge,0,a(Me.at)),p.rotation.y=Ye*Ho/2,Be[0].set(0,-.2,0),Be[1].set(Ye*Wn($e*.35)*Gt*.3,Ce.arch,-Wr($e*.35)*Gt*.3),Be[2].set(Ye*Wn($e*.75+at)*Gt*.72,Ce.arch*.75+Ce.h*.4,-Wr($e*.75+at)*Gt*.72),Be[3].set(Ye*Wn($e)*Gt,Ce.h,-Wr($e)*Gt);for(let yt=0;yt<He;yt++){let Ut=(yt+.5)/He,Xt=1-Ut;st.set(0,0,0).addScaledVector(Be[0],Xt*Xt*Xt).addScaledVector(Be[1],3*Xt*Xt*Ut).addScaledVector(Be[2],3*Xt*Ut*Ut).addScaledVector(Be[3],Ut*Ut*Ut);let Fe=p.position.x+Ye*st.z,qe=p.position.z-Ye*st.x,I=st.y/Cn[1],H=Vo(4.2,2,Ut)*(1+st.y*.05);Lt.setMatrixAt(yt,A.compose(R.set(Fe-Cn[0]*I*.6,.075,qe-Cn[2]*I*.6),_.identity(),M.set(H,1,H)))}Lt.instanceMatrix.needsUpdate=!0}let pt=new St;y.add(pt);let Xe=[[-1.1,.9,1],[1.2,.5,.85],[.1,-.6,1.1],[.2,1.9,.7]].map(([ae,Ae,Me])=>{let Ze=f("curl",ut({lump:.4,freq:.6,round:!0,glow:.16}),pt);return Ze.position.set(ae,Ae,0),Ze.scale.setScalar(Me),Ze}),J=f(b,Xn(t,.7),y);J.renderOrder=-3,J.position.y=.07;let _e=f(s.hatBush,w,y),Qe={t:9};function bt(ae,Ae){let Me=r.mode==="title"?null:g(fu,24);if(_e.visible=Qe.t<2,_e.visible){let Gt=Qe.t+=ae,Mn=Wa(1,Gt/1.7);_e.position.set(Qe.x+Qe.s*4.5*Mn,Qe.y+5.5*Gt-2.2*Gt*Gt,Qe.z+(4+9*Gt)*Gt),_e.rotation.set(Gt*5,Gt*7,Gt*3),_e.scale.setScalar(Wa(1,(2-Gt)*4))}if(!Me||Ms(Me.at-r.run)>110){D=null,pt.visible=J.visible=!1;return}(!D||D.q!==Me)&&(D={q:Me,n:0,big:0,wind:0,how:null,held:!1,lock:null,t:0});let Ze=D,Ye=(Me.at-r.run)/ms(r.speed,4);if(h()&&!Ze.how&&!x.has(Me)){for(let[Gt,Mn,Wt]of[[1,5,.35],[2,3.9,.65],[3,2.8,1]])Ye<Mn&&Ze.n<Gt&&(Ze.n=Gt,Ze.big=Wt,Ze.wind=-.35*Gt,cm(Gt));Ye<1.55&&Ze.n===3&&(Ze.n=4,Ze.big=0,Ze.wind=1.5,Ze.t=0,r.quake=1,um(),Se.wake=3,Ze.lock=Gr(r.o+r.vo*.15,-6,6)),Ze.n<4&&Ze.n>1&&Pi()<ae*9*Ze.n&&T(1,l(r.run+8)+(Pi()-.5)*22,2+Pi()*4,a(r.run+4+Pi()*16),1,.6,-13),Ze.n===4&&Ye<.02&&(Ze.how=r.tall?"pass":Ms(r.o-Ze.lock)>2.7?"miss":Ze.held?"held":"blown",x.add(Me),Ze.how==="held"?(o.mateHead(P),o.treat(P.setY(P.y+.8),3),o.party(1.2),$s(),o.count("held")):Ze.how==="blown"?(o.mateHead(P),r.shock=1.4,o.slow(5,.9),T(8,P.x,P.y,P.z,2,3),zr(),r.hat?(_e.geometry=s[r.hat],Object.assign(Qe,{t:0,x:P.x,y:P.y,z:P.z,s:r.o>0?-1:1}),r.hat=null,r.lost=!0,o.count("hat")):o.count("blown")):o.count("miss"))}else!Ze.how&&Ze.n<4&&(Ze.n=0,Ze.big=Ze.wind=0);if(Ze.n===4&&(Ze.t+=ae,Ze.wind=1.5*Sm(-ms(0,Ze.t-.9)*2.4),Ze.t<1.5)){for(let Gt=0;Gt<2;Gt++)if(Pi()<.55){let Mn=34+Pi()*14;T(1,l(r.run+Mn)+(Pi()-.5)*26,1+Pi()*5,a(r.run+Mn),1,1.2,30+Pi()*10)}}let Tt=Ze.n===4?Ze.how?Ze.t0=(Ze.t0??0)-ae*34:Ye*(ms(r.speed,4)+24):99;if(pt.visible=J.visible=Ze.n===4&&Tt>-22&&Tt<60&&Ze.lock!==null,!pt.visible)return;let Ht=r.run+Tt,Qt=Wa(1,Ze.t*5);pt.position.set(l(Ht)+Ze.lock,1.75+.15*Wn(Ae*17),a(Ht)),pt.scale.setScalar(1.25*Qt),Xe.forEach((Gt,Mn)=>{Gt.rotation.z=-Ae*(9+Mn*2)+Mn}),J.position.x=pt.position.x,J.position.z=pt.position.z,J.scale.set(5*Qt,1,3.4*Qt),Pi()<ae*26&&T(1,pt.position.x,1.6,pt.position.z,3,2,20)}let oe={wake:0,look:[0,0],lids:[.42,.42]},Le=new St;y.add(Le);let he=f("crocFace",d,Le),Ie=f("crocFaceFar",d,Le),L=v("crocFace"),C=.46,K=ut({lump:.18,freq:.3,round:!0,glow:.06}),pe=[-5.1,5.1].map(ae=>{let Ae=new St;Ae.position.set(ae,6.7,-4.6),Le.add(Ae);let Me=f("crocEye",K,Ae),Ze=f("crocLid",d,Ae);return Me.rotation.order="YXZ",{g:Ae,ball:Me,lid:Ze,open:0,v:0}}),ve=S(Bt(e.zed),ut({lump:.4,freq:.6,round:!0,glow:.22}),3);function Ve(ae,Ae){let Me=Rd-r.run,Ze=r.mode!=="title"&&Me<c();if(Le.visible=L.visible=ve.visible=Ze,!Ze){oe.wake=0;return}let Ye=l(Rd),gt=a(Rd)-H0,Tt=r.chestT||0,Ht=r.stage;he.visible=Me<90,Ie.visible=!he.visible,Le.position.set(Ye,0,gt),L.position.set(Ye,.06,gt),Le.scale.set(1,1+.018*Wn(O.p*2*Ho-.6),1);let Qt=0,Gt=0;if(Ht==="go")Qt=Me<46&&Me>27?.34:0;else if(Ht==="chest")Qt=Tt>2&&Tt%4>2.9?.3:0;else if(Ht==="open")Qt=Tt<.8?0:1,Tt>2.05&&Tt<2.4&&(Qt=0),Tt>.8&&Tt<.8+ae*1.5&&ka(),Tt>2.05&&Tt<2.05+ae*1.5&&Ed();else if(Ht==="end"){let Wt=(Tt+.6)%5;Qt=Wt>4.4&&Wt<4.7?0:.85,Wt>4.4&&Wt-ae<=4.4&&Ed()}else Ht==="leap"&&(Qt=Tt<2.7?1:0,Gt=Tt<2.6?1:0);let Mn=Ht==="open"?Tt>.7:Ht==="end"||Ht==="leap"&&Tt<2.7;oe.wake+=((Mn?1:0)-oe.wake)*ur(5,ae),Ht==="open"&&Tt>.6&&!oe.told&&(oe.told=!0,Se.wake=6),Ht==="go"&&(oe.told=!1),P.set(l(r.run)+r.o,1.6,a(r.run)),pe.forEach((Wt,zt)=>{let Q=zt?Qt:Gt;Wt.v+=((Q-Wt.open)*190-Wt.v*22)*ae,Wt.open+=Wt.v*ae,Wt.lid.rotation.x=Vo(C,-.72,Gr(Wt.open,0,1.1));let xe=P.x-(Ye+Wt.g.position.x),Pe=P.y-6.7,$e=P.z-(gt-4.6),at=Gr(Fx(xe,$e),-.45,.45),yt=Gr(-Fx(Pe,Ox(xe,$e)),-.2,.26),Ut=ur(6,ae);Wt.ball.rotation.y+=(at-Wt.ball.rotation.y)*Ut,Wt.ball.rotation.x+=(yt-Wt.ball.rotation.x)*Ut});for(let Wt=0;Wt<3;Wt++){let zt=(Ae/5.4+Wt/3)%1,Q=hr(zt*5)*hr((1-zt)*4)*(1-oe.wake)*(.8+1.7*zt);N(ve,Wt,Ye+8.6+3.2*zt+.7*Wn(zt*9+Wt),9.4+9*zt,gt-3+2*zt,Q,0,.25*Wn(Ae+Wt),.22*Wn(Ae*1.4+Wt*2))}ve.instanceMatrix.needsUpdate=!0}let Ke=ut({backdrop:!0,up:!0,round:!0,lump:.07,freq:.3,haze:0,glow:.13}),Se={wake:0,next:9,flick:0},we=new St;y.add(we);let ot=["moonCat","moonShut","moonOpen","moonTail"].map(ae=>{let Ae=f(ae,Ke,we);return Ae.renderOrder=-9.5,Ae}),[,Ct,z,Ne]=ot;Ne.position.set(2.7,-4,-.6);let ze=[.05,.088,4.9],it=[-1.925,.034,3.3];we.rotation.order="YXZ";function ft(ae,Ae){we.visible=Pt.uStorm.value<.3&&!Pt.uMist.value,Pt.uMoon.value=we.visible?1:0;let[Me,Ze,Ye]=r.mode==="title"?it:ze;P.set(Wn(Me)*Wr(Ze),Wn(Ze),-Wr(Me)*Wr(Ze)),Pt.uSunDir.value.copy(P),we.position.copy(m.position).addScaledVector(P,300),we.rotation.set(Ze,-Me,0),we.scale.setScalar(Ye),Se.wake=ms(0,Se.wake-ae),(Se.next-=ae)<0&&(Se.next=13+Pi()*10,Se.wake=ms(Se.wake,1.8));let gt=Se.wake>0;Se.flick+=((gt?1:0)-Se.flick)*ur(4,ae),z.visible=gt,Ct.visible=!gt,Ne.rotation.z=.16*Se.flick*Wn(Ae*2.6)}let lt=24,wt=3.4,Oe=S(Bt(e.crumbFar),ut({lump:.4,freq:.6,round:!0,glow:.62,tint:[1,.8,.3]}),lt);function qt(ae){if(Oe.visible=Pt.uWet.value===0,!Oe.visible)return;let Ae=Math.ceil((r.s-(r.mode==="title"||r.back?72:8))/wt);for(let Me=0;Me<lt;Me++){let Ze=Ae+((Me-Ae)%lt+lt)%lt,Ye=(Ze%141+141)%141,gt=Ze*wt,Tt=ae*(.5+.3*X(Ye,3))+Ye,Ht=pn(gt)+(Ye%2?1:-1)*(6.4+5*X(Ye,1))+1.3*Wn(Tt),Qt=hr((Ms(gt-r.s)<72?72-Ms(gt-r.s):0)/14)*hr((Ox(Ht-m.position.x,-gt-m.position.z)-4)/4);N(Oe,Me,Ht,1.2+2.6*X(Ye,2)+.6*Wn(Tt*1.7),-gt+1.2*Wr(Tt*.9),(.2+.09*Wn(ae*2.2+Ye*2))*Qt)}Oe.instanceMatrix.needsUpdate=!0}function It(){if(!h()||r.stage!=="go"||!B()||r.tall)return null;let ae=ms(r.speed,4);if(Ce&&!Ce.how&&!Ce.jump&&!x.has(Ce.q)&&p.visible){let Ae=(Ce.q.at-r.run)/ae;if(Ae<1.7&&Ae>.08&&Ce.q.side*r.o>-2.4)return{kind:"jump",tb:Ae}}if(D&&!D.how&&!D.held&&!x.has(D.q)&&D.n>2)return{kind:"hold"};if(U&&!U.how&&!U.five&&!x.has(U.g)){let Ae=r.run-U.g.at,Me=-Ae/ae;if(Me<2.2&&Me>.1&&U.g.dir*r.o>U.o+2.3)return{kind:"five"}}return null}function et(){let ae=It();return ae?(o.count("fed"),ae.kind==="jump"?(Ce.jump=!0,o.leap(ms(0,ae.tb-.45)),"jump"):ae.kind==="hold"?(D.held=!0,Bo(),"hold"):(U.five=!0,x.add(U.g),vu(),"five")):!1}return{root:y,step(ae,Ae){$(ae),Te(ae,Ae),je(ae,Ae),bt(ae,Ae),Ve(ae,Ae),ft(ae,Ae),qt(Ae),V(ae)},fresh(){U=Ce=D=null,Qe.t=9,_e.visible=!1;for(let ae of k)ae.t=9;for(let ae of pe)ae.open=ae.v=0;oe.wake=0,Se.wake=0,O.swell=O.wind=0,y.visible=r.place===2,r.place!==2&&(Pt.uHeave.value.set(0,0,0,0),Pt.uSunDir.value.copy(su),Pt.uMoon.value=0)},shift(ae){for(let Ae of k)Ae.z+=ae;Qe.z+=ae},meal:It,press:et,get five(){let ae=It();return ae&&ae.kind==="five"||U&&U.five&&r.run-U.g.at<.8?-U.g.dir:0},get holding(){return!!D&&D.held&&!D.how},drift(ae){return Ta.forEach(Ae=>{let Me=Ae.at-r.run;Me<36&&Me>-5&&(ae=Ae.dir*1.5)}),Aa.forEach(Ae=>{let Me=Ae.at-r.run;Me<32&&Me>-4&&(ae=Ae.side*1.2)}),fu.forEach(Ae=>{let Me=Ae.at-r.run;Me<30&&Me>-4&&(ae=0)}),ae},coinAt(ae){let Ae=Ta.find(Ze=>ae>Ze.at-28&&ae<Ze.at+10);if(Ae)return Ae.dir*3.6;let Me=Aa.find(Ze=>ae>Ze.at-28&&ae<Ze.at+9);return Me?-Me.side*3.6:0},showAll(ae){for(let Ae of y.children)Ae.visible=ae;ae&&(y.visible=z.visible=Ct.visible=!0)},test:{get walk(){return U},get lash(){return Ce},get blow(){return D},face:oe,moon:Se,mum:me,kid:Re,tail:p,head:Le,eyes:pe,cat:we,lungs:O,leaves:k,puff:pt,hat:_e}}}var{min:ws,max:Js,abs:hn,sin:sn,cos:ki,exp:$o,floor:wm,atan2:Go,PI:hi,random:si,hypot:Em}=Math,qo=2*hi,u2=ln*2+Fs,fr=(i,e,t)=>i<e?e:i>t?t:i,Tm=(i,e,t)=>i+(e-i)*t,Xo=(i,e)=>1-$o(-i*e),Yo=i=>(i=fr(i,0,1),i*i*(3-2*i)),wu=(i=0,e=0,t=0)=>new ye(i,e,t),Bx=1.12;function zx({scene:i,M:e,blob:t,sheet:n,geo:s,G:r,act:o,X:l,Z:a,seen:c,camera:m,onward:g,met:h}){let x=new St;i.add(x),x.visible=!1;let y=ut({lump:.42,freq:.55,round:!0}),w=ut({lump:.45,freq:.3,round:!0,snowy:!0,stiff:!0}),d=ut({lump:.5,freq:.13,round:!0,snowy:!0,stiff:!0}),f=ut({lump:.5,freq:.24,round:!0,snowy:!0,stiff:!0,baked:!0}),b=ut({lump:.5,freq:.62,glow:.1,baked:!0,stiff:!0}),S=(Y,te,ee=x)=>{let ie=new dt(typeof Y=="string"?Bt(e[Y]):Y,te);return ie.frustumCulled=!1,ee.add(ie),ie},v=(Y=x)=>{let te=new St;return Y.add(te),te},A=new di(1,1);A.rotateX(-hi/2);let _=(Y,te,ee)=>{let ie=new Gi(typeof Y=="string"?Bt(e[Y]):Y,te,ee);return ie.frustumCulled=!1,ie.instanceMatrix.setUsage($c),x.add(ie),ie},u=Object.keys(va),M=Math.max(4,Math.ceil(u.length/4)),R=(Y,te=1)=>{let ee=va[Y]*te,ie=12,ke=new di(ee*2,ee*2,ie,ie),rt=u.indexOf(Y),Ee=ke.attributes.uv;ke.rotateX(-hi/2);for(let Zt=0;Zt<Ee.count;Zt++)Ee.setXY(Zt,(rt%4+Ee.getX(Zt))/4,(M-1-wm(rt/4)+Ee.getY(Zt))/M);let xt=S(ke,Xn(n,.6));return xt.position.y=.06,xt.renderOrder=-4,xt},P=new En,B=new ui,X=new ts(0,0,0,"YXZ"),N=wu(),G=wu(),F=wu(),k=()=>r.mode==="collect",T=(Y,te)=>{let ee=sn(Y*91.7+te*47.3)*9301.7;return ee-wm(ee)},V=(Y,te,ee,ie,ke,rt,Ee=rt,xt=rt,Zt=0,yn=0,vn=0)=>Y.setMatrixAt(te,P.compose(G.set(ee,ie,ke),B.setFromEuler(X.set(Zt,yn,vn)),N.set(rt,Ee,xt))),O=Y=>Y.lane&&ht.on?_a(Y.at,Y.lane):l(Y.at),D=Y=>!Y.lane||Y.lane===ht.lane,$=()=>r.mode!=="title",ge=(Y,te)=>{let ee=Y.filter(D);return r.back?ee.findLast(ie=>ie.at<r.run+te):ee.find(ie=>r.run<ie.at+te)},j=Y=>Y.reduce((te,ee)=>!te||hn(ee.at-r.run)<hn(te.at-r.run)?ee:te,null),W=()=>Js(r.speed,4),fe=Y=>$()&&hn(Y-r.run)<c(),me=60,Re=_("woolTuft",y,me),U=Array.from({length:me},()=>({t:9,life:1}));function re(Y,te,ee,ie,ke,rt,Ee=0){for(let xt of U){if(!Y)break;if(xt.t<xt.life)continue;Y--;let Zt=si()*qo;Object.assign(xt,{t:0,life:1.3+si()*1,x:te+(si()-.5)*ke,y:ee+(si()-.5)*ke*.5,z:ie+(si()-.5)*ke,vx:ki(Zt)*rt,vy:rt*(.3+si()*.7),vz:sn(Zt)*rt+Ee,r:si()*6,w:(si()-.5)*7,k:.5+si()*.55})}}function le(Y){let te=0;for(let ee of U)ee.t+=Y,!(ee.t>=ee.life)&&(ee.vy-=5*Y,ee.vx*=$o(-.9*Y),ee.x+=ee.vx*Y,ee.y=Js(.15,ee.y+ee.vy*Y),ee.z+=ee.vz*Y,ee.r+=ee.w*Y,V(Re,te++,ee.x,ee.y,ee.z,ee.k*ws(1,ee.t*8,(ee.life-ee.t)*4,Js(0,Em(ee.x-m.position.x,ee.z-m.position.z)-1.5)/4),void 0,void 0,ee.r,ee.r*.7,ee.r*.4));Re.count=te,Re.visible=te>0,Re.instanceMatrix.needsUpdate=!0}let se=[["sheepFine",10],["sheep",22],["sheepFar",26],["sheepDot",26]].map(([Y,te])=>_(Y,y,te)),be=_(A,Xn(t,.62),60),Te=[0,0,0,0],Be=0;be.renderOrder=-3;let p=(Y,te,ee,ie,{pitch:ke=0,k:rt=1,squash:Ee=0,fine:xt=!1,top:Zt=0}={})=>{let yn=Em(Y-m.position.x,ee-m.position.z),vn=xt?0:yn<36?1:yn<105?2:3,Hn=se[vn];if(Te[vn]<Hn.instanceMatrix.count&&V(Hn,Te[vn]++,Y,te,ee,rt*(1+Ee*.5),rt*(1-Ee),rt*(1+Ee*.5),ke,ie),Zt||Be>=60||yn>170)return;let Gn=Js(0,te)/Cn[1]*.7,oi=(2.5+te*.12)*rt;V(be,Be++,Y-Cn[0]*Gn,.05,ee-Cn[2]*Gn,oi,1,oi)},He=19,Lt={said:0,next:0,moo:8};function Ge(Y,te){Lt.next-=Y,Lt.moo-=Y,Lt.moo<0&&$()&&(Lt.moo=14+si()*14,Mu(.9+si()*.25,.35+si()*.3));let ee=$()?r.run:r.s,ie=$()&&!r.back?24:150,ke=Math.ceil((ee-(r.back?280:ie))/He),rt=wm((ee+(r.back?24:$()?285:60))/He);for(let Ee=ke;Ee<=rt&&Ee<ke+24;Ee++){let xt=Ee*He+6*T(Ee,1),Zt=ht.on?zn(xt):0,yn=Zt?Ee%2?1:-1:0,vn=yn&&Zt<26?yn:T(Ee,2)<.5?-1:1,Hn=yn*Zt+vn*(10.3+.7*T(Ee,3));if(T(Ee,5)<.22||cd(xt,Hn)||$()&&xt>u2-20)continue;let Gn=Zn(xt)+Hn,oi=$()?a(xt):-xt,on=xt-ee,In=hn(on)<24&&(!yn||yn===ht.lane||!ht.lane),Rn=In?Yo((24-hn(on))/8):0,mn=te*8.5+Ee*2,gi=hn(sn(mn))*Rn*.95,Jr=Go(-(l(r.run)+r.o-Gn),-(-r.s-oi)),yo=T(Ee,4)*qo;p(Gn,gi,oi,yo+Go(sn(Jr-yo),ki(Jr-yo))*Rn,{k:1.08,pitch:.16*ki(mn)*Rn,squash:.1*Rn*(hn(sn(mn))<.25?1:-.4)}),In&&Lt.said!==Ee&&Lt.next<0&&on<16&&$()&&(Lt.said=Ee,Lt.next=6+si()*6,ks(.9+.35*T(Ee,6),.5))}}let Ce=S("welcome",w),st=R("welcome"),je=S("signpost",w),pt=R("signpost",1.25);je.scale.setScalar(1.25);function Xe(Y){if(Ce.visible=st.visible=fe(ar),Ce.visible){let te=Zn(ar),ee=a(ar),ie=Yo((26-hn(ar-r.run))/10);Ce.position.set(te,0,ee),st.position.set(te,.06,ee),[[-4.6,.5],[5.2,-.4]].forEach(([ke,rt],Ee)=>{let xt=Y*8+Ee*1.7;p(te+ke,11.46+hn(sn(xt))*.6*ie,ee,hi+rt,{k:.95,pitch:.12*ki(xt)*ie,top:1})})}je.visible=pt.visible=fe(Ca),je.visible&&(je.position.set(Zn(Ca),0,a(Ca)),pt.position.set(Zn(Ca),.06,a(Ca)))}let J=["shed","shedFar","shedDot"].map(Y=>{let te=S(Y,w);return te.scale.setScalar(Bx),te}),_e=R("shed",Bx),Qe={cut:!1,done:!1};function bt(Y){let te=Yi-r.run,ee=fe(Yi),ie=hn(te)<62?0:hn(te)<150?1:2;J.forEach((ke,rt)=>{ke.visible=ee&&rt===ie,ke.position.set(Zn(Yi),0,a(Yi))}),_e.visible=ee,_e.position.set(Zn(Yi),.06,a(Yi)),!(!ee||!g())&&(!Qe.cut&&te<11&&te>0&&(Qe.cut=!0,xm()),Qe.cut&&!Qe.done&&te>-8&&si()<Y*26&&re(1,l(r.run)+r.o+(si()-.5)*3,1.2+si()*2.4,a(r.run+2),1,2.4),!Qe.done&&te<.5&&te>-20&&(Qe.done=!0,r.tall||(o.wool(!0),o.party(1.5),o.count("woolly")),re(24,l(r.run)+r.o,2,a(r.run),2.6,4.4,-r.speed*.6),ks(.75,1)))}let oe=8,Le=1.15,he=null,Ie=0;function L(Y,te){let ee=$()?ge(kl,26)||j(kl):null;if(!ee||!ht.on||hn(ee.at-r.run)>c()){he=null;return}(!he||he.q!==ee)&&(he={q:ee,how:null,wait:0,said:!1,crew:Array.from({length:oe},(Ee,xt)=>({i:xt,run:ee.at-11+xt*3.1,o:-10.6-2.4*T(xt,1),y:0,t:-1,done:!1,yaw:0,paid:!1}))});let ie=D(ee)&&ht.lane&&g()&&!h.has(ee),ke=ee.at-r.run;ie&&ke<74&&!he.said&&(he.said=!0,ks(.8,.9),ks(1.1,.7,.25)),ie&&!he.how&&(!k()&&ke<30?C():r.speed<1.2&&ke<22&&(he.wait+=Y,he.wait>3.2&&(he.how="shoo",h.add(ee),Su(),o.count("shoo")))),he.how==="leap"&&ke<-16&&h.add(ee);let rt=r.tall?7.6:5;for(let Ee of he.crew){let xt=O(ee)-Zn(ee.at),Zt=()=>Zn(Ee.run)+ee.lane*zn(Ee.run)+Ee.o,yn=a(Ee.run),vn=Ee.o,Hn=5.2,Gn=0,oi=0,on=hi/2*.2*(Ee.i%3-1),In=0;if(Ee.t>=0){Ee.t+=Y/Le;let Rn=ws(1,Ee.t);Ee.o=Tm(Ee.from,Ee.to,Rn),Ee.y=rt*4*Rn*(1-Rn),Gn=.75*(.5-Rn),on=-hi/2,oi=-.1,!Ee.paid&&Rn>.5&&(Ee.paid=!0,Ee.i%2&&o.treat(F.set(Zt(),Ee.y,yn),1)),Rn>=1&&(Ee.t=-1,Ee.y=0,Ee.done=!0,Ee.land=0,Bi())}else{he.how==="leap"&&!Ee.done?(vn=-6.3,Hn=13,ie&&Ee.run-r.run<W()*Le*.5+3.6&&Ee.run>r.run-3&&(Ee.t=0,Ee.from=Ee.o,Ee.to=2*r.o-Ee.o,Ha(),ks(.9+Ee.i*.07,.6),o.count("leaps"))):he.how==="shoo"?(vn=9.2+2*T(Ee.i,2),Hn=6):Ee.done?(vn=Js(Ee.o,8.4+2*T(Ee.i,2)),Hn=3):ie&&ke<66&&(vn=(Ee.i%3-1)*2.7+.8*T(Ee.i,3));let Rn=fr((vn-Ee.o)*6,-Hn,Hn);Ee.o+=Rn*Y,In=ws(1,hn(Rn)/2),In>.2?on=Rn>0?-hi/2:hi/2:Ee.done?on=-hi/2+1.2*T(Ee.i,4):on=hi+.5*sn(Ee.i*2),Ee.y=hn(sn(te*11+Ee.i))*.42*In,Gn=.1*sn(te*11+Ee.i)*In,Ee.land=(Ee.land??9)+Y,Ee.land<.5&&(oi=.22*$o(-Ee.land*8)*ki(Ee.land*24))}Ee.yaw+=Go(sn(on-Ee.yaw),ki(on-Ee.yaw))*Xo(12,Y),p(Zt(),Ee.y,yn,Ee.yaw,{pitch:Gn,squash:oi,fine:Ee.t>=0||hn(Ee.run-r.run)<9&&he.how==="leap",k:1.12})}}let C=()=>{he.how="leap",fm(),o.party(.9),o.count("whistle")},K=[0,1].map(()=>{let Y=v(),te=v(Y),ee=S("rooLegs",y,te),ie=S("rooTail",y,te);S("rooBody",y,te),ee.position.set(0,1.1,.18),ie.position.set(0,.95,.62),Y.rotation.order="YXZ";let ke=S(A,Xn(t,.66));return ke.renderOrder=-3,{g:Y,body:te,legs:ee,tail:ie,sh:ke,q:null}}),pe=.56,ve=[],Ve=()=>{ve=Ex.filter(()=>si()<.38).map(Y=>({...Y,side:si()<.5?-1:1,early:1.75+si()*.75,stops:si()<.4}))};function Ke(Y,te){let ee=$()?ve.filter(ie=>ht.on&&hn(ie.at-r.run)<c()&&(ie.at>r.run-40||r.back)).sort((ie,ke)=>hn(ie.at-r.run)-hn(ke.at-r.run)).slice(0,2):[];for(let ie of K)if(!ee.includes(ie.q)){let ke=ee.find(rt=>!K.some(Ee=>Ee.q===rt));ie.q=null,ke&&Object.assign(ie,{q:ke,o:ke.side*11.4,y:0,k:0,how:null,wait:0,yaw:-ke.side*.6,hop:0,land:9,calm:0})}for(let ie of K){if(ie.g.visible=ie.sh.visible=!!ie.q,!ie.q)continue;let ke=ie.q,rt=ke.at-r.run,Ee=rt/W(),xt=D(ke)&&g()&&!h.has(ke)&&(ke.lane?!!ht.lane:!0),Zt=0,yn=.95,vn=-ke.side*.6+.3*sn(te*.7);xt&&!ie.how&&Ee<ke.early&&rt>3&&(ie.how="go",as()),xt&&ie.how==="go"&&ke.stops&&!ie.stopped&&hn(ie.o)<1.4&&ie.hop===0&&rt>2&&(ie.stopped=!0,ie.how="stare"),ie.how==="stare"&&(ie.wait+=Y,(ie.wait>1.5||rt<-4)&&(ie.how="go")),ie.how&&(ie.calm-=Y,rt<-10&&h.add(ke)),ie.how==="go"?Zt=6.4:ie.how==="away"?(Zt=8.6,yn=1.7):ie.how==="over"&&(Zt=9.5,yn=4.2);let Hn=ie.dir||-ke.side,Gn=ie.o*Hn>13.5;if(Zt&&!Gn){let yo=ie.how==="over"?.95:ie.how==="away"?.72:pe;ie.hop+=Y/yo,ie.o+=Hn*Zt*Y,ie.y=yn*4*ie.hop*(1-ie.hop),vn=Hn>0?-hi/2:hi/2,ie.hop>=1&&(ie.hop=0,ie.y=0,ie.land=0,hn(rt)<40&&Ha(),ie.how!=="go"&&(ie.how="away"))}else ie.hop>0?(ie.hop=ws(1,ie.hop+Y/pe),ie.y=yn*4*ie.hop*(1-ie.hop),ie.hop>=1&&(ie.hop=0,ie.land=0)):(ie.y=0,ie.how==="stare"?vn=hi:Gn&&(vn=Hn>0?-2.4:2.4));let oi=ie.o-r.o;xt&&ie.how&&ie.how!=="away"&&ie.how!=="over"&&!r.tall&&ie.y<2&&rt>.5&&rt<4.4&&hn(oi)<1.95?(h.add(ke),ie.how="over",ie.hop=.02,ie.dir=oi<0?-1:1,o.bump(),o.spill(),$s(.4),o.count("roo")):xt&&ie.how&&rt<.4&&(h.add(ke),o.count("rooPast")),ie.land+=Y,ie.yaw+=Go(sn(vn-ie.yaw),ki(vn-ie.yaw))*Xo(10,Y);let on=ie.hop,In=on>0?sn(on*hi):0,Rn=.16*$o(-ie.land*7)*ki(ie.land*22),mn=O(ke)+ie.o,gi=a(ke.at);ie.g.position.set(mn,ie.y,gi),ie.g.rotation.y=ie.yaw,ie.g.scale.set(1+Rn*.5,1-Rn,1+Rn*.5),ie.body.rotation.x=-.42*In+.03*sn(te*1.7),ie.legs.rotation.x=on>0?(on<.6?-1*sn(on/.6*hi*.5):Tm(-1,.45,(on-.6)/.4))+.42*In:0,ie.tail.rotation.x=on>0?-.45*In+.42*In:0;let Jr=ie.y/Cn[1]*.7;ie.sh.position.set(mn-Cn[0]*Jr,.06,gi-Cn[2]*Jr),ie.sh.scale.set(2.9+ie.y*.2,1,2.9+ie.y*.2)}}let Se=()=>ht.lane||1,we=[],ot=["bale","baleFar"].map(Y=>{let te=Bt(e[Y]);return te.computeBoundingBox(),we.push(te.boundingBox.max.y),_(te,w,3)}),Ct=[0,1,2].map(Y=>({k:Y*.37,n:Y,land:9})),z=!1;function Ne(Y,te){let ee=fe(ho)&&ht.on,ie=ho-r.run,ke=hn(ie)>60?1:0;ot.forEach((rt,Ee)=>{rt.visible=ee&&Ee===ke}),ee&&(Ct.forEach((rt,Ee)=>{let xt=ho+(Ee-1)*3.9,Zt=Se()*(zn(xt)+8.5),yn=Zn(xt)+Zt,vn=a(xt),Hn=2.6+.7*T(rt.n,2);rt.k+=Y/(.92+.1*Hn),rt.land+=Y,rt.k>=1&&(rt.k-=1,rt.n++,rt.land=0,hn(ie)<26&&!Ee&&as());let Gn=$o(-rt.land*7),oi=we[0]*(1-.26*Gn*ki(rt.land*16))-.06+Hn*4*rt.k*(1-rt.k),on=rt.n%2?qo*Yo((rt.k-.12)/.76):0,In=Se()*.9+.7*sn(rt.n*2.1+Ee),Rn=.95;V(ot[ke],Ee,yn,0,vn,1.05*(1+.1*Gn),1-.26*Gn*ki(rt.land*16),1.05*(1+.1*Gn),0,.5+Ee*.4);let mn=on+.1*sn(rt.k*qo),gi=Rn*sn(mn);p(yn-gi*sn(In),oi+Rn-Rn*ki(mn),vn-gi*ki(In),In,{pitch:mn,squash:rt.land<.4?.22*Gn*ki(rt.land*22):0,k:1}),V(be,Be++,yn,.05,vn,3.1,1,3.1)}),ot[ke].instanceMatrix.needsUpdate=!0,!z&&g()&&ie<3&&(z=!0,o.treat(F.set(O({at:ho,lane:ht.lane})+Se()*8,4.5,a(ho)),2),o.party(1.1),ks(1.15,.8),$s(.3),o.count("bales")))}let ze=v(),it=["cow","cowFar","cowDot"].map(Y=>S(Y,y,ze)),ft=[[0,.1,0],[.12,1.3,2.4],[-.1,.8,4.4]].flatMap(([Y,te,ee],ie)=>["balloons","bunchFar"].map(ke=>{let rt=S(ke,y,ze);return rt.position.set(Y,2.2,te-.5),rt.scale.setScalar(1.75),rt.rotation.y=ee,rt.i=ie,rt.far=ke==="bunchFar",rt})),lt=0;ze.rotation.order="YXZ";function wt(Y){let te=zl-r.run;if(!(ze.visible=fe(zl)&&ht.on&&!!ht.lane))return;let ie=Zn(zl)+ht.lane*zn(zl)-7.4-fr(te,-40,110)*.1+.9*sn(Y*.37),ke=5.6+.6*sn(Y*.8),rt=a(zl),Ee=hn(te)<26?0:hn(te)<80?1:2;it.forEach((xt,Zt)=>{xt.visible=Zt===Ee}),ze.position.set(ie,ke,rt),ze.rotation.set(.1*sn(Y*.9),-1.15+.25*sn(Y*.31),.13*sn(Y*.7));for(let xt of ft)xt.visible=xt.far===hn(te)>34,xt.rotation.z=.06*sn(Y*1.3+xt.i*2)-.08*sn(Y*.7);V(be,Be++,ie-Cn[0]*4,.05,rt-Cn[2]*4,4.6,1,4.6),g()&&te<48&&lt<1&&(lt=1,Mu(.85,.8)),g()&&te<5&&lt<2&&(lt=2,Mu(1.2,.9),o.treat(F.set(ie,ke+.6,rt),3),o.party(1.1),o.count("daisy"))}let Oe=v(),qt=["","Far"],It=qt.map(Y=>S("tractor"+Y,y,Oe)),et=v(Oe),ae=qt.map(Y=>S("cart"+Y,y,et)),Ae=v(Oe),Me=qt.map(Y=>S("farmer"+Y,y,Ae)),Ze=1.28;Oe.rotation.order="YXZ",et.position.set(0,0,Ze);for(let Y of ae)Y.position.z=-Ze;Ae.position.set(0,.98,.62);let Ye=[[-.8,.8,.52,1.54],[.8,.8,.52,1.54],[-.66,.42,-1.32,.8],[.66,.42,-1.32,.8]].map(([Y,te,ee,ie])=>{let ke=S("wheel",y,Oe);return ke.position.set(Y,te,ee),ke.scale.setScalar(ie),ke.k=ie,ke}).concat([-.9,.9].map(Y=>{let te=S("wheel",y,et);return te.position.set(Y,.46,2.45-Ze),te.scale.setScalar(.88),te.k=.88,te})),gt={run:Oo.from,v:0,next:0,left:7,rear:9,beat:0,roll:0,met:!1,bye:!1};function Tt(Y,te){let ee=gt,ie=ee.run-r.run;if(!(Oe.visible=fe(ee.run)&&ht.on&&!!ht.lane))return;let rt=g()&&r.stage==="go"&&ie<34&&ie>-6&&ee.run<Oo.to-.3,Ee=rt?fr(r.speed+(9.5-ie)*.9,ie>14?3.5:0,19):0;Ee=ws(Ee,(Oo.to-ee.run)*1.3),ee.v+=(Ee-ee.v)*Xo(Ee>ee.v?2.2:4,Y),ee.run+=Js(0,ee.v)*Y,ee.rear+=Y;let xt=on=>Zn(on)+ht.lane*(zn(on)+Oo.off+.35*sn(on*.16)),Zt=xt(ee.run),yn=Go(-(xt(ee.run+1.5)-xt(ee.run-1.5)),3),vn=ws(1,ee.v/9),Hn=ee.rear<1.3?.42*sn(ws(1,ee.rear/1.3)*hi):0,Gn=hn(ie)<34?0:1,oi=hn(sn(te*13))*.05*vn+(ee.v<1&&hn(ie)<30?.12*hn(sn(te*6)):0);Oe.position.set(Zt,.8*(1-ki(Hn))+.03*vn*sn(te*29)-.02,a(ee.run)),Oe.rotation.set(Hn,yn,.03*vn*sn(te*11)),et.rotation.x=-Hn+.02*vn*sn(te*9),et.rotation.y=.5*(Go(-(xt(ee.run-1.4)-xt(ee.run-4.4)),3)-yn),Ae.position.y=.98+oi,Ae.rotation.y=ee.v<1&&hn(ie)<30?.3*sn(te*1.4):0;for(let on of[It,ae,Me])on.forEach((In,Rn)=>{In.visible=Rn===Gn});ee.roll-=ee.v*Y;for(let on of Ye)on.visible=!Gn,on.rotation.x=ee.roll/(.52*on.k);for(let[on,In]of[[0,4],[2.5,3.2]])V(be,Be++,Zt-Cn[0]*.6+sn(yn)*on,.05,a(ee.run)-Cn[2]*.6+ki(yn)*on,In,1,In*1.1);ee.v>1&&hn(ie)<45&&(ee.beat+=Y*(5+ee.v*.35),ee.beat>=1&&(ee.beat-=1,ee.n=(ee.n||0)+1,am(ee.n),ee.n%4===0&&o.puffs(F.set(Zt,0,a(ee.run)+1),1))),rt&&(!ee.met&&ie<20&&(ee.met=!0,Sd(),ks(1.1,.7,.5),o.count("tractor")),ee.met&&!k()&&ee.rear>9&&ee.run>(Oo.from+Oo.to)/2&&!ee.tooted&&Ht(),(ee.next-=Y)<0&&ie<15&&ee.left>0&&ee.v>3&&(ee.left--,ee.next=.95,o.treat(F.set(Zt+sn(yn)*2.4,1.7,a(ee.run)+2.4),1),jl(),o.count("spill2")))}let Ht=()=>{gt.tooted=!0,gt.rear=0,Sd(),ks(1.3,.8,.4),o.party(1.2),o.treat(F.set(l(gt.run),2.6,a(gt.run)),2),o.count("wheelie")},Qt=()=>K.find(Y=>Y.q&&D(Y.q)&&g()&&!h.has(Y.q)&&(Y.how==="go"||Y.how==="stare")&&Y.q.at-r.run>3&&(Y.q.at-r.run)/W()<1.9&&hn(Y.o)<6),Gt=v(),Mn=["bigBody","bigBodyFar"].map(Y=>S(Y,d,Gt)),Wt=v(Gt),zt=[S("bigHead",d,Wt),S("bigEyes",y,Wt),S("bigLids",d,Wt),S("bigHeadFar",d,Wt)],Q=S("bigTail",d,Gt),xe=R("bigBody");Wt.position.set(-10.8,14.6,1.6),Q.position.set(9,14,0),Wt.rotation.order="YXZ";let Pe={shake:9,said:!1,tickle:!1};function $e(Y,te){let ee=Ti.at-r.run,ie=ht.on&&fe(Ti.at);if(Gt.visible=xe.visible=ie,!ie)return;let ke=O(Ti),rt=a(Ti.at),Ee=D(Ti)&&ht.lane&&g()&&!h.has(Ti),xt=Yo((26-hn(ee))/14)*(ht.lane===1?1:0);Pe.shake+=Y;let Zt=$o(-Pe.shake*1.4)*sn(Pe.shake*17);Gt.position.set(ke,0,rt),Gt.rotation.z=.022*Zt,Gt.scale.set(1,1+.008*sn(te*1.2)+.02*Zt,1),xe.position.set(ke,.06,rt),Mn.forEach((Rn,mn)=>{Rn.visible=hn(ee)>95==!!mn}),zt[0].visible=hn(ee)<=95,zt[3].visible=!zt[0].visible,Ee&&ee<62&&!Pe.said&&(Pe.said=!0,ks(.42,1)),o.mateHead(F);let yn=F.x-(ke-10.8),vn=F.y-14.6,Hn=F.z-(rt+1.6),Gn=fr(Go(yn,hn(Hn)+6),-.85,1),oi=fr(-Go(vn,Em(yn,Hn)),-.2,.62),on=Xo(3.5,Y);Wt.rotation.y+=((ee>-4?Gn:.2)-Wt.rotation.y)*on,Wt.rotation.x+=((ee>-4?oi*Tm(.5,1,xt):0)-Wt.rotation.x)*on,Wt.rotation.z=.05*sn(te*1.1)+.05*Zt;let In=sn(te*.8)>.985||Pe.shake<.9;if(zt[1].visible=!In,zt[2].visible=In,Q.rotation.z=(.1+.32*$o(-Pe.shake*.6))*sn(te*(Pe.shake<4?11:3)),Ee&&ee<.4){h.add(Ti);let Rn=Pe.tickle||!k();Pe.shake=Rn?0:2,Rn?(o.treat(F.set(l(r.run)+r.o,6.6,a(r.run)-1),4),o.party(1.6),$s(),ks(.5,1,.35),re(14,l(r.run)+r.o,6.6,a(r.run+1),4,1.6,-r.speed*.7),o.count("tickle")):(ks(.42,.8),o.count("under"))}}let at=14.6,yt=15,Ut=8.75,Xt=.42,Fe=6.4,qe=S("swing",f),I=S("bigRotor",f),H=S("dish",f),ce=R("swing"),q=S(A,Xn(t,.7));I.rotation.order="YXZ",q.renderOrder=-3;let de=[55,115,180,245,305],tt=_(s.coin,b,de.length),Ue={q:null,a:0,t:-1,got:0};function Je(Y,te){let ee=$()?ge(Fo,60)||j(Fo):null,ie=!!ee&&ht.on&&hn(ee.at-r.run)<c();for(let In of[qe,I,H,ce,q,tt])In.visible=ie;if(!ie){Ue.q=null,r.fly=null;return}Ue.q!==ee&&(Ue={q:ee,a:ht.lane?0:1,t:-1,got:0});let ke=O(ee),rt=a(ee.at),Ee=qs(ee.at,ee.lane*zn(ee.at)),xt=ee.at-r.run,Zt=nt(ee),yn=null;if(Ue.t>=0){let In=Ue.a;Ue.t+=Y;let Rn=ws(1,Ue.t/Fe);for(Ue.a=qo*(Rn-.85*sn(qo*Rn)/qo),In<.35&&Ue.a>=.35&&za(),In<hi&&Ue.a>=hi&&(Ba(),o.party(1.6));Ue.got<de.length&&Ue.a>de[Ue.got]*hi/180;){let mn=de[Ue.got++]*hi/180;o.treat(F.set(ke,Ee+yt-(at-4.6)*ki(mn),rt-(at-4.6)*sn(mn)),1)}Rn>=1&&(Ue.t=-1,Ue.a=0,Ue.done=!0,h.add(ee),Bi(),o.count("ride"))}else Zt?(Ue.a+=(.035*sn(te*1.4)*Yo((hn(xt)-9)/6)-Ue.a)*Xo(2.5,Y),xt<.14&&xt>-2&&hn(Ue.a)<.05&&(Ue.t=0,ka(),o.party(1.2))):ht.lane!==ee.lane?Ue.a=(Ue.a+Y*.45)%qo:(xt<-5.5||xt>9||!Ue.done)&&(Ue.a+=(hi-Ue.a)*Xo(1.8,Y));let vn=Ue.a,Hn=ke,Gn=Ee+yt-at*ki(vn),oi=rt-at*sn(vn);qe.position.set(ke-Ut,Ee,rt),qe.rotation.y=hi/2,I.position.set(ke-Ut+6,Ee+yt,rt),I.rotation.set(0,hi/2,hi+vn),H.position.set(Hn,Gn,oi),H.rotation.set(.04*sn(te*2.3),vn,.05*sn(te*1.7)*(Ue.t>=0?1:.3)),ce.position.set(ke-Ut,.06,rt);let on=Gn-Ee-.4;q.position.set(Hn-Cn[0]*on*.35,.07,oi-Cn[2]*on*.35),q.scale.set(7.2+on*.05,1,7.2+on*.05),tt.visible=!h.has(ee)&&ht.lane===ee.lane&&!r.tall,de.forEach((In,Rn)=>{let mn=In*hi/180,gi=Rn<Ue.got;V(tt,Rn,ke,Ee+yt-(at-4.6)*ki(mn),rt-(at-4.6)*sn(mn),gi?0:1.1,void 0,void 0,0,te*2+Rn)}),tt.instanceMatrix.needsUpdate=!0,D(ee)&&ht.lane&&(Ue.t>=0||Ue.done||Zt)&&hn(xt)<6&&(yn={y:Ue.t>=0?at*(1-ki(vn))+Xt:Xt*Yo((4.9-hn(xt))/1.3),z:Ue.t>=0?-at*sn(vn):0,on:Ue.t>=0}),r.fly=yn}let nt=Y=>D(Y)&&!!ht.lane&&g()&&!r.tall&&!h.has(Y)&&r.stage==="go",_t=v(),Ot=[[-1.1,.9,1],[1.2,.5,.85],[.1,-.6,1.1],[.2,1.9,.7]].map(([Y,te,ee])=>{let ie=S("curl",ut({lump:.4,freq:.6,round:!0,glow:.16,stiff:!0}),_t);return ie.position.set(Y,te,0),ie.scale.setScalar(ee),ie}),Yt=S(A,Xn(t,.7));Yt.renderOrder=-3,Yt.position.y=.07;let Et=S(s.hatBush,y),Kt={t:9},cn=null,fn=0;function bn(Y,te){if(Et.visible=Kt.t<2,Et.visible){let Ee=Kt.t+=Y,xt=ws(1,Ee/1.7);Et.position.set(Kt.x+Kt.s*4.5*xt,Kt.y+5.5*Ee-2.2*Ee*Ee,Kt.z+(4+9*Ee)*Ee),Et.rotation.set(Ee*5,Ee*7,Ee*3),Et.scale.setScalar(ws(1,(2-Ee)*4))}let ee=o.sky().wind||0,ie=$()&&ht.on&&ht.lane?ge($0,24):null,ke=ie&&hn(ie.at-r.run)<100?cn&&cn.q===ie?cn:cn={q:ie,big:0,n:0,how:null,held:!1,lock:null,t:0}:cn=null,rt=ee*(.42+.2*sn(te*1.3)+.12*sn(te*3.1))-.05*sn(te*.9);if(_t.visible=Yt.visible=!1,ke){let Ee=(ie.at-r.run)/W();if(g()&&!ke.how&&!h.has(ie)){if(Ee<3.6&&ke.n<1&&(ke.n=1,ke.big=.55,Ad(.5,2.6)),Ee<1.6&&ke.n===1&&(ke.n=2,ke.big=1.7,ke.t=0,ke.lock=fr(r.o+r.vo*.15,-6,6),Ad(1,2)),ke.n===2&&Ee<.02){h.add(ie),o.mateHead(F);let Zt=hn(r.o-ke.lock)<2.9;o.woolly()&&(o.wool(!1),re(46,l(r.run)+r.o,2,a(r.run),3.2,4.6,9),jl(),o.count("fleeced")),ke.how=r.tall?"pass":ke.held?"held":Zt?"blown":"miss",ke.how==="held"?(o.treat(F.setY(F.y+.8),3),o.party(1.2),$s(),o.count("held")):ke.how==="blown"?(r.shock=1.3,o.slow(5.5,.9),zr(),r.hat&&(Et.geometry=s[r.hat],Object.assign(Kt,{t:0,x:F.x,y:F.y,z:F.z,s:r.o>0?-1:1}),r.hat=null,r.lost=!0,o.count("hat"))):o.count("miss")}}else ke.how||(ke.n=0,ke.big=0);if(ke.n===2){ke.t+=Y,ke.big=1.7*$o(-Js(0,ke.t-1.7)*2.2),ke.t<2.2&&si()<Y*14&&re(1,l(r.run+20+si()*20)+(si()-.5)*22,1+si()*4,a(r.run+24+si()*14),1,1.2,26+si()*10);let Zt=ke.how?ke.d0=(ke.d0??0)-Y*34:Ee*(W()+22);_t.visible=Yt.visible=Zt>-22&&Zt<60;let yn=r.run+Zt,vn=ws(1,ke.t*5);_t.position.set(l(yn)+ke.lock,1.75+.15*sn(te*17),a(yn)),_t.scale.setScalar(1.3*vn),Ot.forEach((Hn,Gn)=>{Hn.rotation.z=-te*(9+Gn*2)+Gn}),Yt.position.x=_t.position.x,Yt.position.z=_t.position.z,Yt.scale.set(5*vn,1,3.4*vn),si()<Y*20&&re(1,_t.position.x,1.6,_t.position.z,3,2,18)}rt=Js(rt,ke.big*(1+.12*sn(te*11)))}fn+=(rt-fn)*Xo(rt>fn?5:2.2,Y),Pt.uHeave.value.set(0,0,0,fn),o.mills(fr(Js(ee*.7,fn*.8),0,1.4)),Ql($()?fr(ee*.6+(ke?ke.big*.35:0),0,1):0)}let Dn=null;function Ft(){let Y=Tx.find(te=>r.run>te+2&&r.run<te+7);Y&&Y!==Dn&&ht.lane===-1&&g()&&r.stage==="go"&&r.speed>6&&r.y<.05&&(Dn=Y,o.hop(4.4),as(),o.party(.7),o.count("hop"))}function mi(){if(!g()||r.stage!=="go"||!k())return null;if(he&&!he.how&&D(he.q)&&ht.lane&&!h.has(he.q)){let Y=he.q.at-r.run;if(Y<44&&Y>8)return{kind:"whistle"}}if(gt.met&&!gt.tooted&&gt.v>3&&hn(gt.run-r.run)<16)return{kind:"toot"};if(Qt())return{kind:"horn"};if(!Pe.tickle&&D(Ti)&&ht.lane&&!h.has(Ti)){let Y=(Ti.at-r.run)/W();if(Y<1.9&&Y>.1)return{kind:"tickle",tb:Y}}return cn&&!cn.how&&!cn.held&&cn.n>0&&!r.tall&&!h.has(cn.q)?{kind:"hold"}:null}function Sn(){let Y=mi();if(!Y)return!1;if(o.count("fed"),Y.kind==="whistle")C();else if(Y.kind==="toot")Su(),Ht();else if(Y.kind==="horn"){let te=Qt();h.add(te.q),te.how="over",te.hop=Js(te.hop,.02),te.dir=te.o-r.o<0?-1:1,Su(),o.party(1),o.treat(F.set(O(te.q)+te.o,2.4,a(te.q.at)),2),o.count("toot")}else Y.kind==="tickle"?(Pe.tickle=!0,o.leap(Js(.1,Y.tb))):(cn.held=!0,Bo());return Y.kind}let jt=()=>Ue.t>=0,en={on:!1,p:wu(),l:wu()};return{root:x,meal:mi,press:Sn,step(Y,te){Te.fill(0),Be=0,Xe(te),bt(Y),L(Y,te),Ke(Y,te),Ne(Y,te),wt(te),Tt(Y,te),$e(Y,te),Je(Y,te),bn(Y,te),Ft(),Ge(Y,te),le(Y),se.forEach((ee,ie)=>{ee.count=Te[ie],ee.visible=Te[ie]>0,ee.instanceMatrix.needsUpdate=!0}),be.count=Be,be.visible=Be>0,be.instanceMatrix.needsUpdate=!0},fresh(){x.visible=r.place===3,he=cn=Dn=null,Ve();for(let Y of K)Y.q=null;z=!1,lt=0,gt={run:Oo.from,v:0,next:0,left:7,rear:9.5,beat:0,roll:0,met:!1},Pe={shake:9,said:!1,tickle:!1},Ue={q:null,a:0,t:-1,got:0},Qe={cut:!1,done:!1},Kt.t=9,Et.visible=!1,fn=0,r.fly=null,o.wool(!1);for(let Y of U)Y.t=9;r.place===3?Pt.uHeave.value.set(0,0,0,0):Ql(0)},shift(Y){for(let te of U)te.z+=Y;Kt.z+=Y},five:0,get holding(){return!!cn&&cn.held&&!cn.how},get tied(){return jt()||!!Ue.q&&nt(Ue.q)&&hn(Ue.q.at-r.run)<9},speed(Y){if(jt())return 0;let te=ee=>{let ie=ee-r.run;ie>-2&&(Y=ws(Y,Js(ie*1.5,ie<.12?0:.8)))};if(Ue.q&&nt(Ue.q)&&te(hn(Ue.a)<.12||Ue.q.at-r.run<6?Ue.q.at:Ue.q.at-9),he&&D(he.q)&&ht.lane&&g()){let ee=he.q.at-r.run;!he.how&&!h.has(he.q)&&ee<60?te(he.q.at-17):he.how==="leap"&&ee<20&&ee>-14?Y=ws(Y,7.2):he.how==="shoo"&&ee>4&&he.crew.some(ie=>ie.o<5)&&(Y=ws(Y,1.5))}return Y},edge(Y,te,ee){if(ee(ar,2,5.4),ee(Yi,8,3.3),te===ht.lane&&(ee(ho,7,5.4),ee(gt.run,4,5)),ht.lane===1&&ee(Ti.at,8,3.8),ht.lane===-1)for(let ie of Fo)te<0&&ee(ie.at,5,4.4);return Y},inner(Y,te){let ee=zn(te);return ht.lane&&Y===-ht.lane&&ee>.8?fr(ee-7,1.4,8.8):8.8},drift(Y){return Ue.q&&nt(Ue.q)&&Ue.q.at-r.run<24?0:r.run>Yi-20&&r.run<Yi+10?fr(Y,-2.6,2.6):Y},wander(Y){return Y*.8},gaze(Y){let te=he&&he.how==="leap"&&he.q.at+12>r.run||$()&&ht.lane===1&&!r.back&&r.run>Ti.at-75&&r.run<Ti.at-6;return Ie+=((te?1:0)-Ie)*Xo(2,Y),Ie},low(){return Yo((r.run-Yi+12)/8)*Yo((Yi+24-r.run)/8)},busy(Y,te){return hn(Y-Yi)<16||[Ti,...kl,...$0].some(ee=>ee.lane===te&&Y>ee.at-46&&Y<ee.at+18)||ve.some(ee=>(ee.lane||0)===te&&Y>ee.at-24&&Y<ee.at+8)},tight(Y,te){return hn(Y-Yi)<11||hn(Y-ar)<3||[Ti,...Fo].some(ee=>ee.lane===te&&hn(Y-ee.at)<11)||kl.some(ee=>ee.lane===te&&Y>ee.at-18&&Y<ee.at+17)},camera(Y,te){if(!jt()&&!(en.on&&Ue.done&&Ue.q.at-r.run>-3))return en.on=!1,!1;en.on=!0;let ee=r.fly||{y:0,z:0},ie=O(Ue.q),ke=a(Ue.q.at);return Y.set(ie+18.5,5.4+.62*ee.y,ke+15.5+.35*ee.z),te.set(ie-1.5,2.6+.8*ee.y,ke-1+.7*ee.z),!0},showAll(Y){for(let te of x.children)te.visible=Y;if(Y){x.visible=!0;for(let te of[...se,be,Re,tt])te.count=1}},test:{roos:K,get leaps(){return ve},set leaps(Y){ve=Y},get mob(){return he},get huge(){return Pe},get wheel(){return Ue},get blow(){return cn},get shorn(){return Qe},get air(){return fn}}}}var ri=ln*2+Fs,qa=[{at:Sa,side:-1},{at:Sa+ln,side:1}],Zo=[{at:vs,sharks:1},{at:vs+ln,sharks:2}],Pd=[{at:No},{at:No+ln}],nc=i=>i.place===3?Bl.filter(e=>!e.lane||e.lane===ht.lane):Pd,Xa=i=>i.place?[]:Zo,Hx=ri-8.5,Cd=1.7,Vx=1,h2=8.5,Eu=2.5,Wx=5,{min:qr,max:Ai,abs:_i,sin:tn,cos:Ga,exp:Xx,atan2:f2,asin:d2,floor:Id,PI:Li,random:Es,sign:p2}=Math,zi=(i,e,t)=>i<e?e:i>t?t:i,Jo=(i,e,t)=>i+(e-i)*t,Xr=(i,e)=>1-Xx(-i*e),Ts=i=>(i=zi(i,0,1),i*i*(3-2*i)),bi=(i=0,e=0,t=0)=>new ye(i,e,t),Gx=[[qa[0],{...qa[0],at:Sa-ln}],[Zo[0],{...Zo[0],at:vs-ln}]],qx=(i,e,t)=>i<e&&i>-t,tc=()=>Pt.uMist.value?ba+12:290;function Yx({scene:i,M:e,geo:t,bigShadow:n,greenShadow:s,wildShadow:r,farmShadow:o,blob:l,G:a,ptr:c,camera:m,act:g}){let h=(Q,xe,Pe)=>{let $e=new dt(t[Q]||(t[Q]=Bt(e[Q])),xe);return $e.frustumCulled=!1,Pe.add($e),$e},x=(Q,xe=1,Pe=Qc,$e=n,at=2)=>{let yt=Pe[Q]*xe,Ut=new di(yt*2,yt*2,6,6),Xt=Object.keys(Pe).indexOf(Q),Fe=Ut.attributes.uv;Ut.rotateX(-Li/2);for(let I=0;I<Fe.count;I++)Fe.setXY(I,(Xt%4+Fe.getX(I))/4,(at-1-Id(Xt/4)+Fe.getY(I))/at);let qe=new dt(Ut,Xn($e,.66));return qe.position.y=.06,qe.renderOrder=-4,qe.frustumCulled=!1,i.add(qe),qe},y=(Q,xe)=>a.back?Q.findLast(Pe=>Pe.at<a.run+xe):Q.find(Pe=>a.run<Pe.at+xe),w=Q=>_i(Q.at-a.run)<tc(),d=()=>a.f>0&&!(a.turn>0),f=new Set,b=Q=>pn(a.s+Q-a.run),S=Q=>-(a.s+Q-a.run),v=Q=>Q.lane&&ht.on?_a(Q.at,Q.lane):b(Q.at),A=()=>a.place===3?Ae:ae,_=ut({lump:.5,freq:.2,round:!0}),u=ut({lump:.4,freq:.6,round:!0}),M=(Q,xe,Pe,$e,at,yt,Ut)=>{let Xt=new St,Fe=new St,qe=[bi(),bi(),bi(),bi()];i.add(Xt),h(Q,_,Xt),h(xe,ut({lump:.5,freq:.2,round:!0,neck:qe}),Xt),Fe.rotation.order="YXZ",Fe.scale.setScalar(yt),Xt.add(Fe),h(Pe,u,Fe);let I=h($e,u,Fe),H=h("hatBush",u,Fe);return I.position.set(...at),H.visible=!1,{root:Xt,head:Fe,jaw:I,snack:H,bend:qe,shades:Ut}},R=x("snapPot",1,jf,s,4),P=[M("dinoBody","dinoNeck","dinoHead","dinoJaw",[0,-.08,0],1,[x("dinoLeft"),x("dinoRight")]),M("snapPot","snapStalk","snapHead","snapJaw",[0,-.04,-.1],1.18,[R,R])],B=new di(1,1);B.rotateX(-Li/2);let X=new dt(B,Xn(l,.85));X.renderOrder=-3,X.frustumCulled=!1,i.add(X);let N=bi(),G=bi(),F=bi(),k=bi(),T=bi(),V=null;function O(Q,xe){if(a.place>1){for(let jt of P){jt.root.visible=!1;for(let en of jt.shades)en.visible=!1}X.visible=!1,V=null;return}let Pe=a.place===1,$e=P[a.place],at=$e.root,yt=$e.head,{jaw:Ut,snack:Xt,bend:Fe}=$e,qe=P[1-a.place];qe.root.visible=!1;for(let jt of qe.shades)jt.visible=!1;let I=a.mode==="title",H=I?Gx[0].find(jt=>qx(jt.at-a.run,80,tc())):y(qa,34);at.visible=!!H&&w(H);let ce=!I&&!a.tall&&d()&&!(H&&f.has(H));if($e.shades.forEach((jt,en)=>{jt.visible=at.visible&&(Pe||(H.side<0?en===0:en===1))}),X.visible=at.visible,!at.visible){V=null;return}let q=H.side,de=b(H.at)+q*10.6,tt=S(H.at+2.6),Ue=b(H.at);(!V||V.d!==H)&&(V={d:H,t:99,how:null,lock:null},N.set(Ue+q*6.5,7.2,S(H.at-1)),Xt.visible=!1),at.position.set(de,Pe?0:.06*tn(xe*1.7),tt),at.rotation.y=K1[q>0?0:1],$e.shades.forEach(jt=>{jt.position.x=de,jt.position.z=tt});let Je=(H.at+1.3-a.run)/Ai(a.speed,4);g.mateHead(T);let nt=3,_t=Pe?.16+.14*Ai(0,tn(xe*2.2)):.08+.05*tn(xe*2),Ot=Pe?.1*tn(xe*1.6):0;if(G.set(Ue+q*(6.2+.7*tn(xe*.9)),7.1+.35*tn(xe*1.3),S(H.at-1)),F.copy(T),!I&&a.bot.up&&Je<.45&&Je>-.5&&!V.high&&(V.high=!0,g.five(q),g.treat(N,3),g.party(1.2),g.count("high5")),!I&&a.tall){let jt=Ts((26-(H.at-a.run))/14)*Ts((a.run-H.at+24)/6+1);Je<2.6&&!V.said&&(V.said=!0,(Pe?Bo:yd)()),F.set(b(a.run+3)+a.o,4,S(a.run+3)),G.lerp(k.set(Ue+q*Ai(4.4,q*a.o+2.6),4.9+.25*tn(xe*5),S(H.at-1)),jt),nt=4.5,_t+=.3*jt*_i(tn(xe*6)),Ot=.12*jt*tn(xe*7)}else if(!ce&&!V.how)V.lock=null,V.said=!1,!I&&_i(H.at-a.run)<30&&(_t+=.12*Ai(0,tn(xe*5)),Ot+=.1*tn(xe*3));else if(!V.how){let jt=en=>q*zi(q*en,0,4.5);if(Je<2.7&&Je>.72)V.said||(V.said=!0,(Pe?Bo:yd)()),G.set(Ue+jt(a.o)+q*.5,5.3+.2*tn(xe*6),S(H.at-.6)),nt=4.5,_t=.35+.15*tn(xe*7);else if(Je<=.72){V.lock===null&&(V.lock=jt(a.o+a.vo*.12),V.rear=0),V.rear+=Q,_t=.85;let en=_i(a.o-V.lock),Y=Pe&&a.hat?en<2.9?"hat":"miss":en<1.3?"hit":en<2.9&&a.hat?"hat":"miss";Je>.42?(G.set(Ue+V.lock+q*.8,6.4,S(H.at-.2)),nt=9):(nt=13,Je>.14||Y==="miss"?G.set(Ue+V.lock,Y==="miss"?1.9:4.6,S(H.at)-.5):(G.copy(T),G.x+=q*.5,G.y+=Y==="hat"?1.75:2,G.z-=.7),F.set(G.x,G.y-3,G.z+1.2)),Y==="hat"&&Je<.26&&N.lerp(k.copy(T).add(D[a.place]),Ts(1-Je/.26)),Je<.09&&Y==="hat"&&(_t=.1),Je<=0&&$(H,Y)}}if(V.how){V.t+=Q;let jt=V.t;if(V.how==="hat"&&jt<2.3){G.set(Ue+q*Jo(1.5,3.2,Ts(jt)),Jo(4.2,5.4,Ts(jt*1.4)),S(qr(H.at+5.5,a.run+1.5+jt*1.6))),nt=6,F.copy(m.position),_t=jt<.35?.1:.25+.25*tn(jt*20),Ot=.12*tn(jt*10);let en=jt<1.6?1-Id(Ai(0,jt-.4)/.32)*.16:Ai(0,1-(jt-1.6)*5);Xt.visible=en>.02,Xt.scale.setScalar(Ai(en,.01));let Y=-1.15+.2*tn(jt*20),te=.8*en;Xt.position.set(0,-.2-te*Ga(Y),-1.75-.35*en-te*tn(Y)),Xt.rotation.set(Y,0,0)}else if(V.how==="fed"&&jt<3.6){let en=jt-V.wait;G.set(Ue+q*4.2,5.1+(en>0?.25*tn(en*9):0),S(H.at+.4)),nt=7,F.copy(en<0&&Ye?Ye.p:T),_t=en<0?.95:en<.18?.06:en<2?.22+.24*tn(en*20):.16,Ot=en>2?.22*tn(en*10):.06*tn(en*10),en>=0&&!V.ate&&(V.ate=!0,g.treat(N,3),g.party(1.2));let Y=en<0?0:1-Id(Ai(0,en-.25)/.36)*.24;Xt.visible=Y>.05,Xt.scale.setScalar(Ai(Y,.01)*1.05),Xt.position.set(0,-.14,-1.42),Xt.rotation.set(.1,0,.1*tn(en*20))}else V.how==="miss"&&jt<1.2?(G.set(Ue+V.lock+q*.4*Ts(jt*2),jt<.45?1.8:3.4,S(H.at)-.5),nt=8,F.set(G.x,jt<.45?-1.5:1.5,G.z+2),Ot=jt>.45?.5*tn(jt*24):0,_t=.05+(jt>.45?.2:0)):V.how==="hit"&&jt<1.2?(G.set(Ue+q*3,5.6,S(H.at+2)),nt=7,_t=.2+.2*_i(tn(jt*14))):Xt.visible=!1}N.lerp(G,Xr(nt,Q)),N.y=Ai(N.y,.7),at.updateMatrixWorld(),k.copy(N),at.worldToLocal(k),yt.position.copy(k);let Yt=k.x,Et=k.y,Kt=k.z;k.copy(F),at.worldToLocal(k),k.x-=Yt,k.y-=Et,k.z-=Kt,k.normalize();let cn=zi(f2(-k.x,-k.z),-1.5,1.5)*.8,fn=zi(d2(zi(k.y,-1,1)),-1.2,.4),bn=Xr(10,Q);yt.rotation.y+=(cn+Ot-yt.rotation.y)*bn,yt.rotation.x+=(fn-yt.rotation.x)*bn,yt.rotation.z=Ot*.6,Ut.rotation.x+=(-_t-Ut.rotation.x)*Xr(22,Q),Fe[0].set(0,Pe?2.7:3.55,Pe?0:.1),Fe[3].set(Yt,Et,Kt);let Dn=yt.rotation.y,Ft=yt.rotation.x;Fe[2].set(Yt+tn(Dn)*2.2*Ga(Ft),Et+Ai(.5,-tn(Ft)*2.4+.5),Kt+Ga(Dn)*2.2*Ga(Ft)),Pe?Fe[1].set(Yt*.05+.35*tn(xe*1.3),7.2,Kt*.05):Fe[1].set(Yt*.12,Ai(6.6,Jo(6.6,Et+.6,.35)),-2.9);let mi=N.y/Cn[1]*.6,Sn=zi(3.8-N.y*.2,1.8,3.6);X.position.set(N.x-Cn[0]*mi,.07,N.z-Cn[2]*mi),X.scale.set(Sn,1,Sn)}let D=[bi(0,1.75,-.7),bi(0,1.75,-.7)];function $(Q,xe){f.add(Q),V.how=xe,V.t=0,vd(),xe==="hat"?(P[a.place].snack.geometry=t[a.hat],a.hat=null,a.lost=!0,a.shock=2,g.slow(2.6,1.9),_d(),g.count("hat")):xe==="hit"?(g.hop(5),a.shock=1.2,g.slow(6,.7),g.spill(),g.count("hit")):(g.puffs(k.set(b(Q.at)+V.lock,.3,S(Q.at)),9),Bi(),g.count("miss"))}let ge=-3.4,j=ut({lump:.6,freq:.5,round:!0}),W=ut({lump:.5,freq:.35,round:!0}),fe=[0,1].map(()=>{let Q=new St;h("shark",W,Q),i.add(Q);let xe=h("foam",j,i);return Q.rotation.order="YXZ",{g:Q,f:xe,o:4,dir:1,y:ge,vy:0,v:0,turn:-Li/2,pitch:0,froth:0,duck:null,duckT:0}}),me=2.25,Re=1.75,U=.02,re=-.16,le=null,se=new Set;function be(Q,xe){if(a.place){for(let Fe of fe)Fe.g.visible&&(Fe.g.visible=Fe.f.visible=!1,Fe.y=ge,Fe.vy=Fe.froth=Fe.pitch=0,Fe.duck=null);return!1}let Pe=a.mode==="title",$e=Pe?Gx[1].find(Fe=>qx(Fe.at-a.run,100,170)):y(Zo,26),at=Zo.indexOf($e),yt=$e&&_i($e.at-a.run)<100,Ut=$e&&f.has($e)?$e.side||1:0,Xt=!1;if(fe.forEach((Fe,qe)=>{if(Fe.g.visible=!!yt&&qe<$e.sharks,Fe.f.visible=Fe.g.visible,!Fe.g.visible){Fe.y=ge,Fe.vy=Fe.froth=Fe.pitch=0,Fe.duck=null;return}let I=$e.sharks>1?qe?1.7:-5.6:-5.2,H=$e.sharks>1?qe?5.6:-1.7:5.2,ce=($e.at-a.run)*a.f,q=le&&le.k===Fe,de=Jo(I,H,.5+.5*tn(xe*.8+qe*2.2)),tt=3.4;ce<-3&&(de=zi(de,I,H)),Ut?(de=Ut*($e.sharks>1&&Ut>0==(qe===0)?5.2:7.9),tt=7.5):!Pe&&ce<40&&ce>-1&&(a.mode==="collect"?de=a.plan.cut===at&&qe===0?zi(a.o,I,H):$e.sharks>1?qe?H:I:a.dodge>0?I+1:H-1:(de=zi(a.o,I,H),tt=$e.sharks>1?2:2.4));let Ue=zi((de-Fe.o)*3,-tt,tt);Fe.v+=(Ue-Fe.v)*Xr(5,Q),q||(Fe.o+=Fe.v*Q),_i(Fe.v)>.7&&(Fe.dir=p2(Fe.v)),!Pe&&!Fe.duck&&!(Ut&&_i(Fe.o-a.o)>2.7)&&ce>-2&&(ce<9||(ce-2.6)/Ai(a.speed,4)<1.15)?(Fe.duck=$e,Fe.duckT=0):Fe.duck&&(Fe.duck!==$e||ce<-12||Ut&&_i(Fe.o-a.o)>3.2)&&(Fe.duck=null);let Je=$e.at,nt=0,_t=Fe.y;if(q){let fn=le.t;nt=Ts((fn-.12)/.6)*(1-Ts((fn-1.6)/.55)),Fe.y=Jo(ge,re+.05*tn(fn*21),nt),Fe.vy=0,Je=a.run+U,Fe.dir=1,Fe.turn=-Li/2,Fe.v=0,Fe.o=a.o-.2+.45*nt*tn(fn*10.5)}else{let fn=Fe.duckT;Fe.duck&&(Fe.duckT+=Q);let bn=Fe.duck?fn<.18?-.6:ge:Ut?-1+.8*_i(tn(xe*5+qe*1.4)):-1.45+.65*tn(xe*3.2+qe*2.6);Fe.vy+=((bn-Fe.y)*42-13*Fe.vy)*Q,Fe.y+=Fe.vy*Q}let Ot=-2.75,Yt=b(Je)+Fe.o;(_t-Ot)*(Fe.y-Ot)<0&&g.drops(k.set(Yt,.2,S(Je)),9,2.4),Fe.pitch+=(zi((Fe.y-_t)/Ai(Q,.001)*.1,-.55,.4)+nt*(.07+.045*tn(le?le.t*10.5+1.2:0))-Fe.pitch)*Xr(9,Q);let Et=Fe.dir>0?-Li/2:Li/2;Fe.turn+=zi((Et-Fe.turn)*6,-4.5,4.5)*Q,Fe.g.position.set(Yt,Fe.y,S(Je)),Fe.g.rotation.set(Fe.pitch,Fe.turn+(q?0:.12*tn(xe*7+qe)),q?0:.08*tn(xe*3.1));let Kt=q?nt>.1?1:0:Fe.duck?Fe.duckT<.3?1.15:ce>4.5?.55:0:1;Fe.froth+=(Kt-Fe.froth)*Xr(q?7:9,Q);let cn=Fe.froth;if(Fe.f.visible=cn>.02,Fe.f.position.set(Yt,.06,S(Je)),Fe.f.rotation.y=Fe.turn,Fe.f.scale.set(cn*(1+.08*tn(xe*9)),cn*(1+.25*tn(xe*7+qe)),cn*(1+.05*tn(xe*8+1))),Fe.drip=(Fe.drip||0)-Q,Fe.drip<0&&Fe.y>-2.2&&(Fe.drip=.07,g.drops(k.set(Yt+(Es()-.5)*1.4,.15,S(Je)+(Es()-.5)*.5),1,1.6,!0)),!Pe&&!le&&!se.has(at)&&d()&&a.run>=$e.at-.25&&qe===$e.sharks-1){se.add(at);let fn=!Ut&&a.run<$e.at+3&&fe.slice(0,$e.sharks).find(bn=>_i(bn.o-a.o)<1.65);fn&&!a.tall?(le={k:fn,t:0},bd(),g.slow(1.3,2.4),a.shock=2.6,g.count("cut")):g.count("swim")}}),$e&&_i($e.at-a.run)<10&&(Xt=!0),le){let Fe=le.t;le.t+=Q;let qe=le.t;for(let I of[.65,1.1,1.55])Fe<I&&qe>=I&&bd();Fe<.7&&qe>=.7&&g.spill(),Fe<me&&qe>=me&&Oa(),a.gap=qe<me?Re*Ts((qe-.02)/.3)+.03*tn(qe*40):Re*(1-Ts((qe-me)/.16))-.14*tn(zi((qe-me-.16)/.3,0,1)*Li),Fe<me+.16&&qe>=me+.16&&(g.hop(3.6),g.drops(k.set(b(a.run)+a.o,.3,S(a.run)),14,4)),qe>me+.6&&(le=null,a.gap=0)}return Xt}let Te=new St;i.add(Te),h("stall",ut({lump:.45,freq:.4,round:!0}),Te).scale.setScalar(Vx);let Be=x("stall",Vx),p=1.382,He=-.16,Lt=new WeakMap,Ge=["hatBush","hatCow"],Ce=(Q,xe)=>{if(Lt.has(Q))return Lt.get(Q);let Pe=Q.attributes.position,$e=Ga(He),at=tn(He),yt=9,Ut=-9,Xt=0;for(let qe of new Set(Q.index.array)){let I=Pe.getX(qe),H=Pe.getY(qe),ce=Pe.getZ(qe);if(Ut=Ai(Ut,H),Xt=Ai(Xt,_i(I),_i(ce)),!(xe&&Math.hypot(I,ce)<.62))for(let q of[Li-.2,Li,Li+.2])yt=qr(yt,H*$e-(ce*Ga(q)-I*tn(q))*at)}let Fe={low:yt,wide:Xt,mid:(yt+Ut)/2,up:zi(.98-(Ut-yt),.05,.3)};return Lt.set(Q,Fe),Fe},st=new WeakMap,je=Q=>{let xe=t[Q];if(Q!=="hatPirate")return xe;if(st.has(xe))return st.get(xe);let Pe=xe.attributes.position,$e=xe.attributes.col,at=xe.index.array,yt=Fe=>Pe.getY(Fe)<.53&&$e.getX(Fe)<.32&&$e.getY(Fe)<.32,Ut=[];for(let Fe=0;Fe<at.length;Fe+=3)yt(at[Fe])&&yt(at[Fe+1])&&yt(at[Fe+2])||Ut.push(at[Fe],at[Fe+1],at[Fe+2]);let Xt=xe.clone();return Xt.setIndex(Ut),st.set(xe,Xt),Xt},pt=ql.slice(0,3).map((Q,xe)=>{let Pe=h(Q,u,Te);Pe.renderOrder=2;let $e=new dt(B,Xn(l,.62));return $e.renderOrder=1,$e.frustumCulled=!1,Te.add($e),{n:Q,m:Pe,dark:$e,up:0,x:(xe-1)*1.42}}),Xe=null,J=null,_e=()=>{let Q=pt.map(Pe=>Pe.n),xe=ql.filter(Pe=>!Q.includes(Pe)&&Pe!==a.hat);pt.forEach(Pe=>{Pe.n=xe.splice(Id(Es()*xe.length),1)[0]})},Qe=h("hatBush",u,i);Qe.visible=!1;function bt(Q,xe){let Pe=y(nc(a),30);if(Pe!==J&&(J=Pe,Pe&&_e()),Te.visible=Be.visible=a.mode!=="title"&&!!Pe&&w(Pe),!Te.visible)return;Te.position.set(v(Pe)+h2,0,S(Pe.at)),Be.position.x=Te.position.x,Be.position.z=Te.position.z,a.stage==="go"&&a.lost&&!Xe&&d()&&Pe.at+1-a.run<.4&&Pe.at+1-a.run>-3&&(Xe={q:Pe,t:0,pick:1,done:-1},a.stage="shop",document.body.classList.add("shop"),g.price(qr(Wx,mt.coins)));let $e=Xe&&Xe.done<0;if(Xe&&(Xe.t+=Q),$e&&c.seen){let at=oe();at>=0&&(Xe.pick=at)}if(pt.forEach((at,yt)=>{let Ut=$e&&Xe.pick===yt;at.up+=((Ut?1:0)-at.up)*Xr(12,Q);let Xt=Ce(at.m.geometry=je(at.n),Ge.includes(at.n));at.low=p-Xt.low,at.mid=Xt.mid;let Fe=Xt.wide*2.5*(1-.35*at.up);at.dark.position.set(at.x+.05,p+.01,.1),at.dark.scale.set(Fe,1,Fe*.9),at.dark.visible=at.m.visible=!(Xe&&Xe.done>=0&&Xe.pick===yt),at.m.position.set(at.x,at.low+at.up*Xt.up*(1+.45*_i(tn(xe*5))),.12+at.up*.4),at.m.rotation.set(He,Li+Jo(.2*tn(xe+yt),.55*tn(xe*3),at.up),0)}),Xe&&Xe.done>=0){let at=Xe.done;Xe.done+=Q;let yt=zi((Xe.done-.35)/.7,0,1);g.mateHead(T,!0);let Ut=pt[Xe.pick];yt<1?(Qe.visible=!0,k.set(Te.position.x+Ut.x,1.3,Te.position.z+.12).lerp(T,Ts(yt)),k.y+=tn(yt*Li)*2.6,Qe.position.copy(k),Qe.rotation.set(0,Li+Ts(yt)*Li*5,0)):(Qe.visible=!1,a.hat||(a.hat=Ut.n,a.lost=!1,g.party(1.4),$l(6))),Xe.done>1.9&&(Xe=null,a.stage="go",document.body.classList.remove("shop"))}}let oe=()=>{let Q=-1,xe=.34;return pt.forEach((Pe,$e)=>{Pe.m.getWorldPosition(k),k.y+=(Pe.mid||.6)+Ul(k.x,k.z,m.position),k.project(m);let at=Math.hypot((k.x-c.x)*m.aspect,k.y-c.y);at<xe&&(xe=at,Q=$e)}),Q},Le=new St,he=new St;i.add(Le),Le.scale.setScalar(Cd),Le.add(he),he.position.set(0,1.4,-1);let Ie=h("chestBase",ut({lump:.45,freq:.5,round:!0}),Le);Ie.geometry.computeBoundingBox();let L=Ie.geometry.boundingBox.max.x*Cd,C=Ie.geometry.boundingBox.max.z*Cd;h("chestLid",ut({lump:.45,freq:.5,round:!0}),he);let K=x("chest",Cd),pe=["#46a04a","#7dbb3c","#2f8a6b"],ve=[["flowerPink","flowerPurple","flowerBlue"].map(Q=>Bt(e[Q])),pe.map(Q=>Bt(Os(e.jungleLeaf,"jungle",Q))),[0,1,2].map(()=>Bt(e.lamb)),[0,1,2].map(()=>Bt(e.cog))],Ve=9,Ke=9,Se=ve[0].map(Q=>{let xe=new Gi(Q,ut({lump:.4,freq:.8,glow:.05}),Ke);return xe.frustumCulled=!1,i.add(xe),xe}),we=[],ot=(Q,xe)=>{if(a.place!==2)return 0;let Pe=Ai(_i(Q)/5.4,xe/2.9);return Mm*(1-Ts((Pe-.82)/.26))},Ct=9,z={t:0,lid:0,vl:0,hopT:9},Ne=new En,ze=new ui,it=new ts,ft=bi();function lt(Q,xe){for(let Pe=0;Pe<Q;Pe++)we.push({yaw:Li+(Es()-.5)*2.4,x:(Es()-.5)*2.6,y:2.4+a.high,z:(Es()-.5)*1.2,vx:(Es()-.5)*8,vy:xe+Es()*4.5,vz:(Es()-.35)*6,r:Es()*6,w:(Es()-.5)*9,k:(.55+Es()*.45)*(a.place===2?1.5:1),t:0});for(;we.length>Ke*3;)we.shift()}function wt(Q,xe){let Pe=a.mode!=="title"&&ri-a.run<tc();if(Le.visible=K.visible=Pe,Se.forEach(qe=>{qe.visible=Pe&&we.length>0}),!Pe)return;a.stage==="gone"&&g.travel();let $e=b(ri),at=S(ri);z.t+=Q,z.hopT+=Q,Ct+=Q,a.chestT=z.t;let yt=a.place===2;a.stage==="go"&&a.run>=Hx-.4&&(a.stage="chest",z.t=0,document.body.classList.add("chest"),Ba());let Ut=0,Xt=0,Fe=0;if(a.stage==="chest"){let qe=z.t%1.5;Xt=qe<.5?.45*tn(qe/.5*Li):0,Fe=qe<.5?.05*tn(qe*38):0,Ut=qe<.5?.12*tn(qe/.5*Li):0}if(a.stage==="open"&&(Ut=1.95,z.t>(yt?3.3:z.show||1.5)&&(a.stage="end",z.t=0,document.body.classList.remove("chest"),document.body.classList.add("end"),g.ended())),a.stage==="end"&&(Ut=1.95),a.stage==="leap"&&(Ut=z.t>Eu+.05?0:1.95,z.t>Eu*.6&&!z.stuck&&(z.stuck=!0,Oa(),g.party(.9)),z.t>Eu+.05&&!z.shut&&(z.shut=!0,z.hopT=0,Bi(),Ba(),lt(yt?3:12,5)),z.t>Eu+1.4)){a.stage="gone";return}z.hopT<.45&&(Xt=.7*tn(z.hopT/.45*Li),Fe=.07*tn(z.hopT*40)),z.vl+=((Ut-z.lid)*160-z.vl*13)*Q,z.lid=Ai(0,z.lid+z.vl*Q),he.rotation.x=-z.lid,Le.position.set($e,Xt+a.high,at),Le.rotation.z=Fe,K.position.set($e,.06+a.high,at),K.scale.setScalar(yt?.62:1),we.forEach(qe=>{qe.t+=Q;let I=ot(qe.x,qe.z)+(yt?0:.16);yt&&qe.y<=I+.01&&qe.vy<=0&&Es()<Q*.55&&(qe.vy=3.4,qe.turn=(Es()-.5)*2),qe.turn&&(qe.yaw+=qe.turn*Q*2,qe.y<=I&&(qe.turn=0)),(qe.y>I||qe.vy>0)&&(qe.vy-=12*Q,qe.x+=qe.vx*Q,qe.y+=qe.vy*Q,qe.z+=qe.vz*Q,qe.r+=qe.w*Q,qe.y<I&&(qe.y=I,qe.vy=qe.vy<-3?-qe.vy*.35:0,qe.vx*=.5,qe.vz*=.5,qe.vy||(qe.vx=qe.vz=0)))}),we.forEach((qe,I)=>{if(qe.vy>0)return;let H=.8*qe.k,ce=Xr(7,Q);for(let tt=0;tt<I;tt++){let Ue=we[tt];if(Ue.vy>0)continue;let Je=qe.x-Ue.x,nt=qe.z-Ue.z,_t=H+.8*Ue.k,Ot=Math.hypot(Je,nt)||.01;if(Ot>=_t)continue;let Yt=(_t-Ot)/Ot*.5*ce;Je=(Je||.01)*Yt,nt*=Yt,qe.x+=Je,qe.z+=nt,Ue.x-=Je,Ue.z-=nt}let q=L+H-_i(qe.x),de=C+H-_i(qe.z);if(q>0&&de>0&&(q<de?qe.x+=(qe.x<0?-q:q)*ce*1.6:qe.z+=(qe.z<0?-de:de)*ce*1.6),yt&&a.stage!=="leap"){let tt=qe.x-a.o,Ue=qe.z-(ri-a.run),Je=1.3+H-_i(tt),nt=3+H-_i(Ue);Je>0&&nt>0&&(qe.x+=(tt<0?-Je:Je)*ce*1.6)}}),Se.forEach((qe,I)=>{for(let H=0;H<Ke;H++){let ce=we[H*3+I];if(!ce)Ne.makeScale(0,0,0);else{let q=yt?ce.landed=ce.landed||ce.y<ot(ce.x,ce.z)+.02:ce.y<=.17?1:0;ce.flat=(ce.flat||0)+(q-(ce.flat||0))*Xr(8,Q),Ne.compose(k.set($e+ce.x,ce.y,at+ce.z),yt?ze.setFromEuler(it.set(tn(ce.r)*.9*(1-ce.flat),ce.yaw,Ga(ce.r)*.9*(1-ce.flat))):ze.setFromEuler(it.set(-1.35*ce.flat,0,ce.r)),ft.setScalar(ce.k*qr(1,ce.t*6)))}qe.setMatrixAt(H,Ne)}qe.instanceMatrix.needsUpdate=!0})}let Oe=[[bi(4.4,8.4,24),bi(0,3.5,-4)],[bi(7.4,7,8.5),bi(3.9,5.7,-18)],[bi(7.6,8.4,30),bi(-.6,4.3,-2)]],qt={on:!1,p:bi(),l:bi()},It=0,et=Ux({scene:i,M:e,blob:l,G:a,act:g,X:b,Z:S,seen:tc,camera:m,next:y,onward:d,met:f}),ae=kx({scene:i,M:e,blob:l,sheet:r,geo:t,G:a,act:g,X:b,Z:S,seen:tc,camera:m,next:y,onward:d,met:f}),Ae=zx({scene:i,M:e,blob:l,sheet:o,geo:t,G:a,act:g,X:b,Z:S,seen:tc,camera:m,onward:d,met:f}),Me={snag:h("snag",u,i),fish:h("fish",u,i),flower:h("flowerPink",u,i)},Ze=3.2;for(let Q in Me)Me[Q].visible=!1;let Ye=null,gt=0,Tt=null,Ht=bi(),Qt=bi(),Gt=()=>{if(a.place>1||!d()||a.stage!=="go"||a.mode!=="collect"||a.tall||le||Ye)return null;let Q=Ai(a.speed,4),xe=V&&!V.how&&!f.has(V.d)&&P[a.place].root.visible?V.d:null,Pe=xe?(xe.at+1.3-a.run)/Q:9;if(Pe<Ze&&Pe>.1)return{food:"snag",long:qr(.55,Ai(.12,Pe*.7)),who:xe};if(a.place){let yt=et.hungry(Ze);return yt?{food:"flower",long:.5,who:yt}:null}let $e=Zo.find(yt=>a.run<yt.at),at=$e?($e.at-a.run)/Q:9;return $e&&!f.has($e)&&at<Ze+.4&&at>.35?{food:"fish",long:.75,who:$e}:null};function Mn(){if(a.place>1)return A().press();let Q=Gt();return Q?(g.hand(Ht),Ye={...Q,t:0,from:Ht.clone(),p:Ht.clone(),done:!1},f.add(Q.who),vu(),g.count("fed"),Q.food==="snag"?(V.how="fed",V.t=0,V.ate=!1,V.wait=Q.long,P[a.place].snack.geometry=t.snag):Q.food==="flower"?et.feed(Q.long):Q.who.side=a.o>0?-1:1,!0):!1}function Wt(Q,xe){let Pe=Gt();gt+=((Pe?1:0)-gt)*Xr(14,Q),a.hold=!!Pe,a.five=a.place>1?A().five:0,a.brace=a.place>1&&A().holding,Pe&&(Tt=Pe.food);for(let Ut in Me)Me[Ut].visible=!1;if(g.hand(Ht),Tt&&gt>.03&&!Ye){let Ut=Me[Tt];Ut.visible=!0,Ut.scale.setScalar(.72*gt),Ut.position.set(Ht.x,Ht.y+(Tt==="flower"?.5:Tt==="fish"?.42:.22)*gt+.06*tn(xe*9),Ht.z),Ut.rotation.set(Tt==="fish"?1.2:0,Tt==="fish"?0:.3,(Tt==="fish"?.35:.16)*tn(xe*(Tt==="fish"?24:9)))}if(!Ye)return;let $e=Me[Ye.food],at=P[a.place].head;Ye.t+=Q;let yt=qr(1,Ye.t/Ye.long);Ye.food==="snag"?(G.set(0,-.14,-1.42),at.updateWorldMatrix(!0,!1),at.localToWorld(G)):Ye.food==="flower"?et.mouth(G):G.set(b(Ye.who.at)+Ye.who.side*7,.1,S(Ye.who.at)),Ye.done||(Qt.copy(Ye.p),Ye.p.lerpVectors(Ye.from,G,yt),Ye.p.y+=tn(yt*Li)*(Ye.food==="fish"?3:1.5),$e.visible=!0,$e.scale.setScalar(Jo(.72,1.05,yt)),$e.position.copy(Ye.p),$e.rotation.set(Ye.t*9,Ye.food==="fish"?Li/2*-Ye.who.side:0,0)),yt>=1&&!Ye.done&&(Ye.done=!0,Ye.food==="snag"?(vd(),_u()):Ye.food==="fish"?(Zl(),_u(),g.drops(G,16,4),g.treat(k.copy(G).setY(1),3),g.party(1.2)):(_u(),g.treat(G,3),g.party(1.2))),Ye.done&&Ye.food==="flower"&&et.root.visible&&Ye.t<5?($e.visible=!0,$e.scale.setScalar(1),$e.position.copy(G),$e.position.y-=.35,$e.rotation.set(.5,0,.3*tn(xe*6))):Ye.done&&(Ye=null)}function zt(Q){if(a.stage==="shop"&&Xe&&Xe.done<0&&Xe.t>.5){if(Q){let Pe=oe();if(Pe<0)return!0;Xe.pick=Pe}let xe=qr(Wx,mt.coins);return Xe.done=0,Qe.geometry=t[pt[Xe.pick].n],g.pay(xe,k.set(Te.position.x,2.4,Te.position.z)),xu(xe),g.price(0),!0}return a.stage==="chest"&&z.t>.4?(a.stage="open",z.t=0,z.vl=6,ka(),Ba(),a.place===3?z.show=g.reveal():Br(),lt(a.place===2?Ve:Ke*3,6),g.burst(k.set(b(ri),2.6+a.high,S(ri)),26,6),a.place!==3&&g.party(2),!0):(a.stage==="open"&&(Ct=0),a.stage!=="go")}return{press:zt,skipShop(){Xe&&Xe.done<0&&(Xe=null,a.stage="go",document.body.classList.remove("shop"),g.price(0))},pick(Q){Xe&&Xe.done<0&&(c.seen=!1,Xe.pick=zi(Xe.pick+Q,0,2),po())},fresh(){Se.forEach((Q,xe)=>{Q.geometry=ve[a.place][xe]}),a.high=a.place===2?Mm:0,et.root.visible=a.place===1,et.fresh(),ae.fresh(),Ae.fresh(),f.clear(),Ye=null,gt=0,Tt=null,a.hold=!1;for(let Q in Me)Me[Q].visible=!1;V=null,le=null,se.clear(),Xe=J=null,Qe.visible=P[0].snack.visible=P[1].snack.visible=!1,we.length=0,z={t:0,lid:0,vl:0,hopT:9};for(let Q of fe)Q.o=4,Q.y=ge,Q.v=Q.vy=Q.froth=Q.pitch=0,Q.duck=null;a.gap=0},speed(Q){if(a.stage!=="go")return 0;if(a.f<0)return Q;let xe=Pe=>{let $e=Pe-a.run;$e>-3&&(Q=qr(Q,Ai($e*1.5,.8)))};if(a.place===3&&(Q=Ae.speed(Q)),a.lost)for(let Pe of nc(a))a.run<Pe.at+1.5&&xe(Pe.at+1.2);return a.run>ri-60&&xe(Hx+.2),Q},edge(Q,xe=a.run){let Pe=8.8,$e=(at,yt,Ut)=>{let Xt=_i(at-xe)-yt;Xt<28&&(Pe=qr(Pe,Jo(Ut,8.8,Ts(zi(Xt/28,0,1)))))};for(let at of nc(a))Q>0&&$e(at.at,5,5);if(a.place===3)return Ae.edge(Pe,Q,$e),qr(Pe,Ae.inner(Q,xe));if(a.place<2)for(let at of qa)at.side===Q&&$e(at.at,9,7.2);for(let at of Xa(a))$e(at.at,9,7.2);return Pe},drift(Q){if(a.f<0)return Q;if(a.run>ri-45)return 0;if(a.lost){for(let xe of nc(a))if(_i(xe.at-6-a.run)<16)return 3.3}return a.place===3?Ae.drift(a.mode==="collect"?Ae.wander(Q):Q):a.mode!=="collect"?Q:a.place>1?ae.drift(Q):(qa.forEach(xe=>{xe.at-a.run<36&&a.run<xe.at+3&&(Q=-xe.side*2)}),a.place?et.drift(Q):(Zo.forEach((xe,Pe)=>{let $e=xe.at-a.run;$e<40&&$e>-4&&($e>38&&(a.dodge=fe[0].o>0?-1:1),Q=a.plan.cut===Pe?fe[0].o:xe.sharks>1?0:3.3*a.dodge)}),Q))},get lookAtStall(){return!!Xe},get friend(){return a.f>0&&a.place<2&&P[a.place].root.visible&&N.z<S(a.run-6)?N:null},get cutting(){return!!le},get tied(){return a.place===3&&Ae.tied},coinAt(Q){if(a.place===3)return 0;if(a.place>1)return ae.coinAt(Q);let xe=qa.find($e=>Q>$e.at-30&&Q<$e.at+10);if(xe)return-xe.side*3.3;if(!a.place)return 0;let Pe=co.find($e=>Q>$e.at-26&&Q<$e.at+9);return Pe?Pe.dir*4.4:0},get hungry(){return!!(a.place>1?A().meal():Gt())},feed:Mn,shift(Q){N.z+=Q,et.shift(Q),ae.shift(Q),Ae.shift(Q),Ye&&(Ye.from.z+=Q,Ye.p.z+=Q)},busy(Q,xe){return a.place===3?Ae.busy(Q,xe):(a.place>1?[...Ta,...Aa,...fu]:[...qa,...a.place?wa:Zo]).some(Pe=>Q>Pe.at-42&&Q<Pe.at+14)},step(Q,xe){It=Q,Wt(Q,xe),O(Q,xe),a.place===1&&et.step(Q,xe),a.place===2&&ae.step(Q,xe),a.place===3&&Ae.step(Q,xe);let Pe=be(Q,xe);return bt(Q,xe),wt(Q,xe),Pe},leap(){return a.stage==="leap"?zi(z.t/Eu,0,1):a.stage==="gone"?1:-1},get choosing(){return a.stage==="end"&&z.t>.4&&Ct>.7},poke(){Ct=0},dive(){this.choosing&&(a.stage="leap",z.t=0,g.fold(),document.body.classList.remove("end"),document.body.classList.add("chest"),za())},camera(Q,xe){if(Xe)return Q.set(v(Xe.q)+5.9,3.1,S(Xe.q.at)+7.6),xe.set(v(Xe.q)+6.5,1.95,S(Xe.q.at)),!0;if(le&&le.t<me+.15)return Q.set(b(a.run)+a.o+8.2,4.2,S(a.run)+6.2),xe.set(b(a.run)+a.o-.3,1.2,S(a.run)+.2),!0;if(a.place===3&&Ae.camera(Q,xe))return!0;if(a.stage!=="go"&&a.stage!=="shop"&&a.place===2){let Pe=b(ri),$e=S(ri),at=a.stage==="end"?Oe[2]:a.stage==="open"&&z.t>.75&&z.t<2.85?Oe[1]:Oe[0],yt=qt.on?1-Xx(-3.4*It):1;return qt.on=!0,qt.p.lerp(at[0],yt),qt.l.lerp(at[1],yt),Q.set(Pe,0,$e).add(qt.p),xe.set(Pe,0,$e).add(qt.l),!0}if(qt.on=!1,a.stage!=="go"&&a.stage!=="shop"){let Pe=b(ri),$e=S(ri);return a.stage==="end"?(Q.set(Pe+11.6,6,$e+20.6),xe.set(Pe-1.3,1.5,$e+3.4)):(Q.set(Pe+9.6,5,$e+16.2),xe.set(Pe-1.2,2.3,$e+3)),!0}return!1},hint(Q){return a.stage==="chest"&&z.t>1?(Q.set(b(ri)+.4,1.2+a.high,S(ri)+1.6),!0):Xe&&Xe.done<0&&Xe.t>2.5&&!c.seen?(pt[Xe.pick].m.getWorldPosition(Q),Q.y+=.4,!0):!1},showAll(Q){et.showAll(Q),ae.showAll(Q),Ae.showAll(Q),Q&&(et.root.visible=!0);for(let xe of[X,...P.flatMap(Pe=>[Pe.root,Pe.snack,...Pe.shades]),...fe.flatMap(Pe=>[Pe.g,Pe.f]),Te,Be,Qe,...Object.values(Me),Le,K,...Se])xe.visible=Q;Q&&we.push({x:0,y:1,z:0,vx:0,vy:0,vz:0,r:0,w:0,k:1,t:1})},gaze:Q=>a.place===3?Ae.gaze(Q):0,tight:(Q,xe)=>a.place===3&&Ae.tight(Q,xe),low:()=>a.place===3&&a.mode!=="title"?Ae.low():0,test:{sharks:fe,critters:et,wild:ae,flock:Ae,met:f,FOOD:Me,hp:N,SIP:D,BEASTS:P,get toss(){return Ye},get bite(){return V},get shop(){return Xe},get chest(){return z},petals:we,hats:pt}}}var{sin:$i,cos:m2,max:Ya,min:$x,abs:Am,exp:Jx,PI:Tu}=Math,Pm=(i,e,t)=>i<e?e:i>t?t:i,pi=(i,e,t)=>i+(e-i)*t,Ld=(i,e)=>1-Jx(-i*e),g2=i=>(i=Pm(i,0,1),i*i*(3-2*i)),Rm=i=>(i=Pm(i,0,1)-1,1+2.4*i*i*i+1.4*i*i),ic=.53,Dd=3.4,Cm=.72,Ko=-.3,Im=.88,Nd=[0,1.36,2.66],Ud=.78;function Zx(i,e,t,n,s){let r=new St,o=new St,l=[...Pr];r.visible=!1,r.add(o);let a=(u,M,R)=>{let P=new dt(u,M);return P.frustumCulled=!1,R.add(P),P},c=u=>{let M=new St;return u.add(M),M},m={},g=(u,M,R,P=n)=>{let[B,X]=m[u]||(m[u]=Wl(i,e,u,M));return a(B,t.mats[M==="teal"?0:1],R),a(X,P,R),R},h=g("botCab","teal",c(o)),x=g("botNose","teal",c(o)),y=a(i.get("botHips"),n,o),w=g("botHead","teal",c(o),s);w.rotation.order="YXZ";let d=[-1,1].map(u=>{let M=g("botArm","teal",c(o),s),R=c(M);a(m.botFore?m.botFore[0]:(m.botFore=Wl(i,e,"botFore","tray"))[0],t.mats[1],R);let P=m.botCuff||(m.botCuff=Wl(i,e,"botFore","teal",m.botFore[1]));return a(P[0],t.mats[0],R),a(P[1],s,R),R.position.y=-1.02,{g:M,fore:R,s:u,x:0,z:.2,b:.5}}),f=[-1,1].map((u,M)=>{let R=c(r),P=g(M?"botLegR":"botLegL","tray",c(R)),B=g("botBoot","teal",c(R)),X=[M,M+2].map(N=>({m:a(i.get("wheel"),s,R),from:Kf[N],z:N<2?-.6:.6}));return{g:R,tray:P,boot:B,wheels:X,s:u,x:0,z:0}}),b=a(i.get("key"),s,o),S=0,v=0,A=0,_=0;return{root:r,torso:o,head:w,seat:l,key:b,land(u){v=$x(1,u)},step(u,M,{k:R,speed:P,steer:B=0,lean:X=0,up:N=0,party:G=!1,five:F=0,face:k=0,look:T=0,spin:V=0,roll:O=0,still:D=!1}){let $=(He,Lt)=>g2((R-He)/(Lt-He)),ge=Rm($(.08,.66)),j=$(.1,.6),W=$(.3,.66),fe=Rm((R-.48)/.34),me=Rm((R-.7)/.3),Re=$x(1,P/9)*$(.8,1),U=Math.floor(S*2);S+=u*(P>.5?.55+.35*Re:0);let re=$i(S*2*Tu)*Re,le=N>.5&&R>.8?1:0;v*=Jx(-5*u),_+=(le-_)*Ld(12,u);let se=v*m2(v*9)*.16;r.scale.set(pi(1,Im,ge)*(1+se*.4),pi(1,Im,ge)*(1-se),pi(1,Im,ge)*(1+se*.4)),A+=(k-A)*Ld(5,u),r.rotation.set(0,A,0),r.position.x=.24*re*$(.8,1);let be=D?.05*Am($i(M*5.2))+(G?.22*Am($i(M*7)):0):.1*Am(re),Te=pi(ic,Dd,ge);o.position.set(0,Te+(be-.16*$(0,.1)*(1-$(.1,.3)))*(R<1?R:1),Ko),o.rotation.set((.1*Re-.16*_)*$(.7,1),-.16*re,(-X*1.4-.1*re+(D?(G?.1:.03)*$i(M*(G?7:2.1)):0))*$(.6,1),"YXZ"),h.position.set(0,-ic,-Ko),x.position.set(0,-ic,-Ko+.95*$(.34,.74)),y.scale.setScalar(Ya(.01,W)),w.position.set(0,pi(.9,1.77,me),-.34),w.scale.setScalar(Ya(.01,me)),w.rotation.set(-.1*Re+.05*$i(M*2.3)+.12*_,Pm(T-B*1.2,-1,1),.07*$i(M*1.7)+.1*re),d.forEach(He=>{let Lt=He.s*re,Ge=.75*Lt,Ce=.3+.12*Re,st=.75+.35*Lt;_>.5?(Ge=-.2,Ce=2.35+.18*$i(M*17+He.s),st=.25):F===He.s?(Ge=.55,Ce=1.75+.1*$i(M*9),st=.35):G?(Ge=.2,Ce=He.s>0?2.45+.35*$i(M*9):1.5+.35*$i(M*7),st=He.s>0?.35+.3*$i(M*9):.9):D&&(Ge=.08*$i(M*2.1),Ce=.28+.05*$i(M*2.1+He.s),st=.45);let je=Ld(11,u);He.x+=(Ge-He.x)*je,He.z+=(Ce-He.z)*je,He.b+=(st-He.b)*je,He.g.position.set(He.s*pi(.5,1.42,fe),pi(.9,1.47,fe),pi(0,-.25,fe)),He.g.scale.setScalar(Ya(.01,fe)),He.g.rotation.set(He.x,0,He.s*He.z*$(.5,.95)),He.fore.rotation.set(He.b,0,0)}),f.forEach(He=>{let Lt=Ya(0,-He.s*re),Ge=Ya(0,He.s*re),Ce=_*He.s,st=-.42*Lt+.16*Ge,je=.26*Lt;_>.01&&(st=pi(st,.75*Ce,_),je=pi(je,.1,_)),D&&G&&(st=0,je=.1*Ya(0,He.s*$i(M*7)));let pt=Ld(le?10:16,u),Xe=$(.7,1);He.x+=(st-He.x)*pt,He.z+=(je-He.z)*pt,He.g.position.set(He.s*Cm,Te,Ko),He.g.rotation.set(He.x*Xe,-He.s*.3*Lt*Xe,He.s*He.z*Xe),He.tray.position.set(-He.s*pi(Cm,.6,j),pi(-ic,.1,j),pi(-Ko,-1.05,j)),He.tray.rotation.x=Tu/2*j,He.tray.scale.z=pi(1,.77,j),He.boot.position.set(0,-Dd,-.05),He.boot.scale.setScalar(Ya(.01,W)),W<1&&(He.boot.position.y=pi(-Te+.5,-Dd,W)),He.wheels.forEach(J=>{let _e=$(.12,.6);J.m.position.set(pi(J.from[0]-He.s*Cm,0,_e),pi(J.from[1]-Te,.52-Dd,_e)+.5*$i(_e*Tu),pi(J.from[2]-Ko,J.z-.05,_e)),J.m.rotation.x=O})});let Be=$(.2,.62);b.position.set(0,pi(Nd[1]-ic,.7,Be)+.6*$i(Be*Tu),pi(Nd[2]-Ko,.52,Be)),b.rotation.z=V,b.scale.setScalar(pi(Ud,1.15,Be));let p=$(.18,.78);return l[0]=pi(Pr[0],-1.42,p),l[1]=pi(Pr[1]-ic,1.84,p)+1.3*$i(p*Tu),l[2]=pi(Pr[2]-Ko,-.25,p),Re>.2&&!le&&Math.floor(S*2)!==U}}}var{sin:cs,cos:Kx,max:jx,min:x2,abs:Qx,exp:y2,PI:sc}=Math,Au=(i=0,e=0,t=0)=>new ye(i,e,t),Ru=(i,e)=>1-y2(-i*e),Cu=(i,e,t)=>i+(e-i)*t,ey=.55,Lm={mate:[0,2.76,.86],driver:[0,2.66,-.22]},v2=[[-1,-.9],[1,-.9],[-1,2],[1,2]],_2=[0,.5,.55,.05];function ty(i){let e=new St,t=new St,n=new St,s=new St,r=[Au(),Au(),Au(),Au()],o=ut({lump:.5,freq:.2,round:!0}),l=ut({lump:.4,freq:.6,round:!0}),a=(f,b,S)=>{let v=new dt(i.get(f),b);return v.frustumCulled=!1,S.add(v),v};e.add(t,s),t.scale.setScalar(ey),t.add(n),a("rideBody",o,n),a("dinoNeck",ut({lump:.5,freq:.2,round:!0,neck:r}),n);let c=new St;c.rotation.order="YXZ",n.add(c),a("dinoHead",l,c);let m=a("dinoJaw",l,c);m.position.y=-.08;let g=v2.map(([f,b])=>{let S=new St;return S.position.set(f,3,b),a("rideLeg",o,S),t.add(S),S}),h=a("saddle",ut({lump:.4,freq:.5,round:!0}),s),x=Au(0,8.3,-4.9),y=0,w=0,d=0;return e.visible=!1,{root:e,deck:s,head:c,colour(f){h.geometry=i.get("saddle",{blanket:f})},step(f,b,{speed:S,steer:v,up:A,shock:_,party:u,look:M,dive:R=0,low:P=!1}){let B=x2(1,S/9),X=S>.4?.9+B*1.75:0,N=Math.floor(y*2);y+=X*f;let G=.12+.46*B,F=A>.4;g.forEach(($,ge)=>{let j=(y+_2[ge])*2*sc,W=F?ge<2?Cu(.75,1.5,R):-.75:X?cs(j)*G:0;$.rotation.x+=(W-$.rotation.x)*Ru(F?9:30,f),$.position.y=3+(F||!X?0:jx(0,Kx(j))*.42*B)});let k=X?Qx(cs(y*2*sc+.6)):0,T=k*.34*B+.05*cs(b*2.1);n.position.y=T,n.rotation.set(X?.035*B*cs(y*4*sc):0,0,.03*B*cs(y*2*sc)),s.position.y=T*ey,s.rotation.set(n.rotation.x*.8,0,n.rotation.z*.8);let V=.55*cs(b*.7)*jx(0,cs(b*.23)),O=M!==null?M:-v*1.5+V;d+=(O-d)*Ru(4,f),x.x+=(-cs(d)*2.6-x.x)*Ru(5,f),x.y+=((_?9:(P?6.6:8.3)+.35*cs(y*4*sc)*B+.15*cs(b*1.4))-x.y)*Ru(8,f),x.z=Cu(P?-5.3:-4.9,-4.2,Qx(cs(d))),R&&(x.x*=1-R,x.y=Cu(x.y,3.7,R),x.z=Cu(x.z,-7.2,R),d*=1-R),c.position.copy(x);let D=_?.35:-.12+.1*cs(y*4*sc+1)*B;return c.rotation.set(D,d*.9,.06*cs(b*1.9)),w+=((_||u?.55+.2*cs(b*14):.1+.05*cs(b*2.4))-w)*Ru(14,f),m.rotation.x=-w,r[0].set(0,3.55,.1),r[3].copy(x),r[2].set(x.x+cs(d)*1.9,x.y+.7*(1-R),x.z+Kx(d)*2.2),r[1].set(x.x*.12,Cu(P?5.9:6.6,3.7,R),-2.7),X&&!F&&Math.floor(y*2)!==N}}}var{sin:jn,cos:Qo,max:Hi,min:go,abs:Di,exp:iy,sign:rc,hypot:Dm,atan2:oc,random:Nm,floor:ny,PI:Zs}=Math,Iu=(i=0,e=0,t=0)=>new ye(i,e,t),Ji=(i,e,t)=>i<e?e:i>t?t:i,As=(i,e)=>1-iy(-i*e),Od=(i,e,t)=>i+(e-i)*t,$a=i=>(i=Ji(i,0,1),i*i*(3-2*i)),jo={hip:[.27,.6,.04],arm:[.36,1.02,-.2],tail:[0,.72,.3],neck:[0,1.22,-.06],jaw:[0,.2,-.14]},Fd=1.12;function b2(i){let e=ut({lump:.4,freq:.6,round:!0}),t=new St,n=new St,s=(_,u)=>{let M=new St;return M.position.set(..._),u.add(M),M},r=(_,u,M)=>{let R=new dt(i.get(_),e);return R.frustumCulled=!1,M&&(R.scale.x=-1),u.add(R),R};t.scale.setScalar(Fd),t.add(n),r("babyBody",n);let o=s(jo.tail,n),l=s(jo.neck,n),a=s(jo.jaw,l);r("babyTail",o),r("babyHead",l),r("babyJaw",a);let c=r("babyLids",l);o.rotation.order=l.rotation.order="YXZ";let m=r("eggTop",l);m.scale.setScalar(.66),m.position.set(.04,.34,.1),m.rotation.set(-.12,.4,-.1);let g=(_,[u,M,R],P)=>[-1,1].map(B=>{let X=s([B*u,M,R],P);return r(_,X,B<0),X}),h=g("babyLeg",jo.hip,t),x=g("babyArm",jo.arm,n),y=0,w=0,d=0,f=2,b=0,S=0,v=0,A=Iu();return{root:t,head:l,cap:m,mouth:A,skin:e,land(_=1){d=_},step(_,u,{speed:M,up:R,rise:P=0,trick:B=0,kind:X=0,swim:N=0,want:G=0,look:F=[0,0],glad:k=!1,steer:T=0}){let V=go(1,M/7),O=R>.12&&!N,D=N?2:M>.4?1.7+V*2:0,$=ny(y*2);y+=D*_;let ge=y*2*Zs,j=1-V;d*=iy(-6*_);let W=d*Qo(d*9)*.22+(O?-Ji(P*.02,-.1,.12):0)-.02*jn(u*2.6)*j,fe=O||N?0:Di(jn(ge))*.13*V+(k?Di(jn(u*8))*.2:0);t.scale.set(Fd*(1+W*.55),Fd*(1-W),Fd*(1+W*.55)),n.position.y=fe;let me=O?-.1:-.2*V;return n.rotation.set(Od(me,.5,N),0,.07*jn(ge)*V-T*.16+(k?.1*jn(u*8):0)),h.forEach((Re,U)=>{let re=ge+U*Zs,le=N?jn(re)*.7+.5:O?U?.7:-.5:D?jn(re)*.95*V:0;Re.rotation.x+=(le-Re.rotation.x)*As(O?12:40,_),Re.position.y=jo.hip[1]+(O||N||!D?fe*.8:Hi(0,Qo(re))*.2*V),Re.position.z=jo.hip[2]+(O?0:.03)}),x.forEach((Re,U)=>{let re=U?1:-1,le=k?2.5+.35*jn(u*13+U):O?1.9:0,se=le||(N?1+.7*jn(ge+U*Zs):.35+.45*jn(ge+U*Zs)*V+.08*jn(u*2.2+U));Re.rotation.x+=(se-Re.rotation.x)*As(16,_),Re.rotation.z+=((le?re*.55:re*.22)-Re.rotation.z)*As(12,_)}),v+=(k?9:2.6+5*V)*_,o.rotation.set(-.1+(O?-.35:0)+.1*jn(ge*2)*V,(.22+.16*V+(k?.3:0))*jn(v)+T*.35,0),b+=(Ji(F[0],-1.1,1.1)-b)*As(7,_),S+=(Ji(F[1],-.5,.6)-S)*As(7,_),l.position.y=jo.neck[1]+fe*.12,l.rotation.set(-n.rotation.x*.85+S+.06*jn(ge*2+.8)*V+(k?.16:0),b-T*.2,.09*jn(u*1.7)*j-n.rotation.z*.7),w+=(Hi(G,k?.55:.07+.05*jn(u*2.4))-w)*As(22,_),a.rotation.x=-w,(f-=_)<0&&(f=1.6+Nm()*3.2),c.visible=f<.12,n.updateWorldMatrix(!0,!0),A.set(0,.22,-.62).applyMatrix4(l.matrixWorld),!O&&!N&&!!D&&ny(y*2)!==$}}}function sy(i,{G:e,ute:t,scene:n,shade:s,camera:r,coins:o,coinX:l,coinS:a,ours:c,ahead:m,roadX:g,roadSlope:h,gap:x,fork:y,act:w,sound:d,level:f,rivers:b,FOLLOW:S,END:v}){let A=b2(i),{root:_}=A,u=(U,re=n)=>{let le=new dt(i.get(U),A.skin);return le.frustumCulled=!1,le.visible=!1,re.add(le),le},M=new St,R=new St;n.add(M),M.add(R),R.add(_),M.visible=!1;let P=u("eggWhole"),B=[u("eggTop"),u("eggBottom")].map(U=>({m:U,t:9,v:Iu(),r:Iu()})),X=Iu(),N=Iu(),G=12,F=1.5,k=12,T={on:!1,player:!1,idle:99,x:0,y:0,press:0,run:6,o:-3,vs:0,vo:0,h:0,vh:0,yaw:0,kind:0,air:0,long:.85,twist:0,eat:0,hatch:-1,capT:0,swim:0,wet:!1,happy:0,side:-1,target:null,leapt:null,squeak:0,ride:0,mouth:A.mouth,root:M,tot:A,egg:P,fresh(U,re){Object.assign(T,{on:U,idle:T.player?0:99,vs:0,vo:0,h:re?13:0,vh:re?-1:0,yaw:0,twist:0,eat:0,swim:0,wet:!1,happy:re?1.6:0,side:-1,run:e.run+5.5,o:e.mode==="title"?0:-3.2,target:null,leapt:null,ride:0,hatch:U&&!re&&e.mode!=="title"?0:-1,press:0,air:re?.01:0,long:1.2,kind:0}),A.cap.visible=T.hatch>=0,T.capT=0;for(let le of B)le.t=9;P.visible=!1,M.visible=U&&T.hatch<0,s.visible=!1},join(){T.on||e.stage!=="go"||(T.fresh(!0,!1),T.side=e.o>0?-1:1,T.run=e.run+7*e.f,T.o=Ji(e.o+T.side*3.4,-6,6),T.hatch=-.55,d.whee())},takes(U,re,le,se){if(!T.on||T.hatch>=0||T.leapt||e.stage!=="go")return!1;let be=re-M.position.x,Te=le-(e.s+T.run-e.run);return U.kind==="loon"?Di(be)<1.9&&Di(Te)<1.9&&T.h>.35&&U.low:U.kind!=="high"&&Di(be)<1.5&&Di(Te)<1.5&&T.h<se+.6},ate(){T.eat=.22,T.happy=Hi(T.happy,0),d.nibble()},hop(U=1){if(T.on){if(T.hatch>=0){T.hatch=Hi(T.hatch,.9);return}T.squeak<=0&&(d.squeak(T.kind),T.squeak=.16),T.h<.05||T.swim>.5?(T.vh=7.4*U,T.h=Hi(T.h,.01),T.air=.001,T.long=2*T.vh/17,T.kind=(T.kind+1)%4,T.swim>.5&&w.drops(X.copy(M.position).setY(.2),9,2.6),T.capT>1.5&&A.cap.visible&&W()):T.twist<=0&&(T.twist=.5),T.eat=Hi(T.eat,.2)}},step(U,re){if(!T.on)return;let le=e.mode!=="title",se=e.back?-1:1,be=(T.run-e.run)*e.f,Te=T.o-e.o;for(T.squeak-=U,T.idle+=U,(Di(T.x)>.25||Di(T.y)>.25||T.press)&&(T.idle=0);T.press>0;)T.press--,T.hop();for(let pe of B)fe(pe,U);if((T.hatch>=0||T.hatch<-.01&&T.hatch>-.9)&&(me(U,re,be),T.hatch>=0||P.visible))return;let Be=T.player&&T.idle<k,p=e.stage==="chest"||e.stage==="open"||e.stage==="end",He=f().cutting,Lt=e.stage==="shop",Ge=0,Ce=0,st=e.stage!=="go"||He;if(Be&&le&&!p&&!He?(Ge=T.x*se,Ce=-T.y*se*e.f):le&&!st&&([Ge,Ce]=V(be)),!le){O(U,re,0,e.speed);return}if(T.leapt||e.stage==="leap"||e.stage==="gone"){Re(U,re);return}if(p||He||Lt){let pe=p?j:Lt?[9.5,5.4]:[8.4,-2.6],ve=pe[1]+(Be&&p?T.x*.8:0),Ve=ve-T.o,Ke=pe[0]-be,Se=Dm(Ve,Ke),we=go(7,Se*4);T.vs+=((Se>.05?Ke/Se*we*e.f:0)-T.vs)*As(10,U),T.vo+=((Se>.05?Ve/Se*we:0)-T.vo)*As(10,U),T.run+=T.vs*U,T.o+=T.vo*U,O(U,re,T.vo,T.vs);return}let je=e.f*e.speed*(e.turn>0?Qo(e.spin)*e.f:1),pt=go(G,(v-3.4-e.run)*e.f>0&&e.f>0?Hi(F,v-3.6-e.run):G),Xe=e.tall,J=Xe?13:7.6,_e=je+Ce*7*e.f,Qe=Ge*8.4,bt=be,oe=Ji(bt,F,pt)-bt;oe&&(_e=je+e.f*Ji(oe*5,-14,16)+(rc(oe)===rc(Ce)?Ce*3*e.f:0));let Le=Hi(3.4,r.aspect*.4245*(Hi(bt,0)+8.6)-1.5),he=S*e.o,Ie=Hi(-go(7,f().edge(-1,T.run)+.4),e.peek>.3?-9:he-Le),L=go(go(7,f().edge(1,T.run)+.4),e.peek>.3?9:he+Le),C=Xe?2.5:2.1,K=bt<J&&bt>-4;if(K&&Di(Te)<C){let pe=Di(Ge)>.3?rc(Ge):Te?rc(Te):T.side;(pe>0?L-e.o<C+.1:e.o-Ie<C+.1)&&(pe=-pe),pe*Te<0&&bt<4.2?(_e=je+e.f*9,Qe=-pe*Hi(0,1.9-Di(Te))*6):Qe=pe*Hi(Di(Qe),6.5+(e.vo*pe>0?Di(e.vo):0))}T.o<Ie?Qe=Hi(Qe,go(9,(Ie-T.o)*5)):T.o>L?Qe=go(Qe,Hi(-9,(L-T.o)*5)):Qe=Ji(Qe,(Ie-T.o)*6,(L-T.o)*6),K&&Di(Te)<C&&(T.o<=Ie+.2||T.o>=L-.2)&&(_e=je+e.f*9),T.vs+=(_e-T.vs)*As(9,U),T.vo+=(Qe-T.vo)*As(11,U),T.run+=T.vs*U,T.o+=T.vo*U,Di(Te)>1&&(T.side=rc(Te));{let pe=(T.run-e.run)*e.f,ve=T.o-e.o;if(pe>-3.2&&pe<3.4&&Di(ve)<1.65)if(T.o>L-.3&&ve>0||T.o<Ie+.3&&ve<0)T.run+=e.f*(3.4-pe)*As(12,U);else{let Ve=rc(ve||T.side)*1.65-ve;T.o+=Di(Ve)<.5?Ve:Ve*As(16,U)}}O(U,re,T.vo,T.vs)},showAll(U){M.visible=P.visible=s.visible=A.cap.visible=U;for(let re of B)re.m.visible=U}},V=U=>{let re=null,le=1e9;for(let Te of o){if(Te.gone||Te.fly>=0||Te.pay>=0||Te.drop<1||!c(Te)||Te.kind==="high"||Te.kind==="loon"&&!Te.low)continue;let Be=m(Te)-U;if(Be<-.5||Be>26)continue;let p=Be+(Te.baby?0:9)+Di(Te.o-T.o)*.7;p<le&&(le=p,re=Te)}re&&re.kind==="loon"&&m(re)-U<2.6&&T.h<.05&&Di(re.o-T.o)<1.6?T.hop():T.h<.05&&e.time>(T.again||0)&&(T.again&&T.hop(.85),T.again=e.time+5+Nm()*6);let se=re?re.o:e.o+T.side*3.4,be=5.2+1.6*jn(e.time*.6);return[Ji((se-T.o)*.7,-.85,.85),Ji((be-U)*.4,-.8,.8)*1]};function O(U,re,le,se){let be=e.s+T.run-e.run,Te=e.mode!=="title",Be=Te&&b(e).some(Ie=>Di(T.run-Ie.at)<4.6),p=e.stage!=="go"&&Te;Te||(T.run=e.run+ge[0],T.o=ge[1]),Be!==T.wet&&(T.wet=Be,d.splash(),w.drops(X.copy(M.position).setY(.2),12,3));let He=Be&&T.h<.3?1:0;if(T.swim+=(He-T.swim)*As(10,U),Be&&(T.drip=(T.drip||0)-U)<0&&(T.drip=.06,w.drops(X.set(M.position.x+(Nm()-.5)*.9,.12,M.position.z+.4),1,1.4,!0)),(T.h>0||T.vh>0)&&(T.vh-=17*U,T.h+=T.vh*U,T.air+=U,T.h<=0)){let Ie=-T.vh;T.h=T.vh=0,T.air=0,A.land(go(1,Ie/7)),Be?(w.drops(X.copy(M.position).setY(.2),10,2.8),d.splash()):(d.pat(),w.puffs(X.copy(M.position),3))}let Lt=g(be)+T.o,Ge=h(be),Ce=Dm(se,le),st=Te&&(e.party>0||T.happy>0||T.ride>.9)&&T.h<.05;T.happy-=U,T.eat-=U,T.twist=Hi(0,T.twist-U),A.cap.visible&&(T.capT+=U);let je=Te?Ce>1.2?oc(-(Ge*se+le),se):p||e.speed<.5?oc(-(r.position.x-Lt),-(r.position.z+be)):T.yaw:.12*jn(re*.8);T.yaw+=oc(jn(je-T.yaw),Qo(je-T.yaw))*As(Ce>1.2?12:6,U);let pt=T.air>0?Ji(T.air/T.long,0,1):0,Xe=T.kind===1&&pt?-2*Zs*$a((pt-.1)/.8):0,J=(T.kind===2&&pt?2*Zs*$a((pt-.05)/.85):0)+(T.twist>0?2*Zs*$a(1-T.twist/.5):0);M.position.set(Lt,T.h-.72*T.swim+.07*T.swim*jn(re*5),-be),M.rotation.set(0,T.yaw+J,0),R.position.y=.95*(1-Qo(Xe)),R.position.z=-.95*jn(Xe),R.rotation.x=Xe,M.visible=!0;let _e=e.fly&&e.fly.on?1:0;if(T.ride+=Ji(_e-T.ride,-U/.5,U/.35),T.ride>0){N.set(0,1.42,-1.75).applyMatrix4(t.matrixWorld);let Ie=$a(T.ride);M.position.lerp(N,Ie),M.position.y+=1.6*jn(Ie*Zs),T.h=0}let Qe=null,bt=9;if(Te&&!p)for(let Ie of o){if(Ie.gone||Ie.fly>=0||!c(Ie)||Ie.kind==="high")continue;let L=Dm(a(Ie)-be,Ie.o-T.o);L<bt&&(a(Ie)-be)*e.f>-.5&&(bt=L,Qe=Ie)}let oe=.5*jn(re*.9)*Hi(0,jn(re*.31)),Le=0;if(Qe){N.set(l(Qe)-Lt,0,be-a(Qe));let Ie=oc(-N.x,-N.z)-T.yaw;oe=oc(jn(Ie),Qo(Ie)),Le=Qe.kind==="loon"?.35:0}Te||(oe=-.75+.2*jn(re*.7),Le=.05),A.step(U,re,{speed:Ce,up:T.h,rise:T.vh,swim:T.swim,want:T.eat>0?.62:Qe&&bt<4?.5:0,look:[oe,Le],glad:st,steer:Ji(le/9,-1,1)*e.f})&&Te&&d.patter(T.foot=!T.foot);let he=Hi(0,T.h);s.visible=T.swim<.4&&T.ride<.3,s.position.set(Lt+D*he,.056,-be+$*he),s.rotation.y=T.yaw,s.scale.setScalar(Ji(1-he*.1,.6,1))}let D=0,$=0;T.light=U=>{D=-U[0]*.6,$=-U[2]*.6};let ge=[5.3,-.5],j=[4.6,3.9];function W(){A.cap.visible=!1;let U=B[0];A.cap.getWorldPosition(U.m.position),Object.assign(U,{t:0,k:.74}),U.v.set(T.side*2.4,5.5,-e.speed*e.f*.9),U.r.set(5,2,-4),U.m.rotation.set(0,0,0),U.m.visible=!0}function fe(U,re){if(U.t>2.4){U.m.visible=!1;return}U.t+=re,U.v.y-=15*re,U.m.position.addScaledVector(U.v,re),U.m.position.y<.1&&U.v.y<0&&(U.m.position.y=.1,U.v.set(U.v.x*.6,-U.v.y*.4,U.v.z*.55),U.r.multiplyScalar(.5)),U.m.rotation.x+=U.r.x*re,U.m.rotation.y+=U.r.y*re,U.m.rotation.z+=U.r.z*re,U.m.scale.setScalar(U.k*Ji((2.4-U.t)*2.5,.001,1))}function me(U,re,le){let se=T.hatch;T.hatch+=U;let be=T.hatch,Te=1.12,Be=e.speed*e.f;T.run+=(Be+Ji(5.5-le,-3,3)*e.f)*U;let p=e.s+T.run-e.run,He=g(p)+T.o,Lt=be<0?40*be*be:0,Ge=be>0&&be<.3?.7*jn(be/.3*Zs):0;se<0&&be>=0&&(d.thud(),w.puffs(X.set(He,0,-p),5)),T.roll=(T.roll||0)-Be*U/.9;let Ce=be>.35?.22*jn(be*38):0;P.visible=!0,P.scale.setScalar(Te),P.rotation.set(0,h(p)*-1,Ce);let st=.8*Te;if(P.rotation.x=be<1?T.roll%(2*Zs):0,P.position.set(He,Lt+Ge+st-st*Qo(P.rotation.x),-p-st*jn(P.rotation.x)),M.visible=!1,s.visible=be>-.1,s.position.set(He,.056,-p),s.scale.setScalar(.72),s.rotation.y=0,be>1.25){P.visible=!1,T.hatch=-1,T.idle=T.player?0:99,T.vs=Be,T.happy=1.2,T.vh=7.4,T.h=.1,T.air=.001,T.long=.87,T.kind=0,T.yaw=h(p)*-1;let je=B[1];je.m.position.set(He,.2,-p),Object.assign(je,{t:0,k:Te}),je.v.set(-T.side*1.6,3.2,-Be*.7),je.r.set(-3,1,3),je.m.rotation.set(0,0,0),je.m.visible=!0,A.cap.visible=!0,T.capT=0,d.crack(),d.squeak(0),w.burst(X.set(He,1.2,-p),12,5),w.count("hatch")}}function Re(U,re){T.leapt||(T.leapt={t:0,o:T.o,run:T.run});let le=T.leapt,se=le.t;le.t+=U;let be=Ji((le.t-.05)/.85,0,1);if(se||d.squeak(2),be>=1){M.visible=s.visible=!1;return}let Te=Od(le.run,v-.1,$a(be)),Be=Od(le.o,0,$a(be));T.run=Te,T.o=Be;let p=e.s+Te-e.run;T.h=0;let He=be<.55?(e.high+4.6)*jn(be/.55*Zs/2):Od(e.high+4.6,e.high+.4,((be-.55)/.45)**2);M.position.set(g(p)+Be,He,-p),M.rotation.set(0,oc(-(0-le.o),Hi(.5,v-le.run)),0),R.rotation.x=-2*Zs*$a((be-.15)/.7),R.position.set(0,.95*(1-Qo(R.rotation.x)),-.95*jn(R.rotation.x)),s.visible=!1,A.step(U,re,{speed:0,up:2,rise:2,want:.6})}return T}var{sin:Yr,exp:S2,max:M2,min:w2,PI:E2}=Math;function ry(i,e,t){let n=ut({lump:.4,freq:.7,round:!0}),s={},r=(f,b,S=[0,0,0])=>{let v=new dt(i.get(f),n);return v.position.set(...S),v.frustumCulled=!1,b.add(v),v},o=(f,b,S=[0,0,0])=>{let v=new St;return v.position.set(...S),v.visible=!1,b.add(v),s[f]={g:v,at:S,t:9},v};r("toySurf",o("surf",e)),r("toyDuck",o("duck",e)),r("toyTeddy",o("teddy",e)),r("toyHorns",o("horns",e)),r("toyPuss",o("cat",e)),r("toySunnies",o("sunnies",e)),r("toyGarland",o("flowers",t));let l=o("dog",t,[.5,1.07,1.72]),a=r("pup",l),c=r("pupHead",l,[0,.78,-.06]),m=r("pupTail",l,[0,.2,.33]);l.rotation.y=-.25;let g=o("flag",t,[-1,2.44,.14]);r("toyFlag",g);let h=o("balloons",t,[-1.08,1.5,2.5]);r("balloons",h);let x=o("pinwheel",t,[.96,2.44,.14]);r("pinStick",x);let y=r("pinWheel",x,[0,.9,.07]),w=o("rockets",t);r("toyRockets",w);let d=[-1.36,1.36].map(f=>r("flame",w,[f,1.18,2.1]));return{show(f){for(let{id:b}of Ss)s[b].g.visible=f.includes(b)},pop(f){let b=s[f];b.g.visible=!0,b.t=0},step(f,b,S,v,A){let _=w2(1,S/9),u=.2+.8*_;for(let{id:M}of Ss){let R=s[M];if(R.t>1.2)continue;R.t+=f;let P=R.t>1.2?1:M2(.01,1-S2(-R.t*6)*Math.cos(R.t*15)*1);R.g.scale.setScalar(P),R.g.position.set(R.at[0],R.at[1]+(R.at[1]?0:(1-P)*1.5),R.at[2])}l.visible&&(c.rotation.set(.1*Yr(b*2.3),A*.8,.1*Yr(b*1.3)),m.rotation.z=.7*Yr(b*13),a.rotation.z=-v*.25,l.position.y=s.dog.at[1]+.03*Math.abs(Yr(b*9))*_),g.visible&&g.rotation.set(.1*u+.05*Yr(b*7),.35*Yr(b*6)*u,.07*Yr(b*5)-v*.4),h.visible&&h.rotation.set(.32*u+.08*Yr(b*2.7),0,.12*Yr(b*2.1)-v*.6+.12),x.visible&&(y.rotation.z-=f*(1.2+S*1.1)),w.visible&&d.forEach((M,R)=>{M.scale.set(1,1,.45+.75*_+.18*Yr(b*31+R*2)),M.rotation.z=Math.floor(b*12+R)*1.3%(E2*2)})}}}var T2=[.88,.604,.852,.8,.904,.768,.855,.788,.809,.843],Ja=(i,e)=>{let t=String(e);i.dataset.n!==t&&(i.dataset.n=t,i.setAttribute("aria-label",t),i.setAttribute("role","img"),i.replaceChildren(...[...t].map(n=>{let s=document.createElement("i"),r=T2[n];return s.className="digit",s.style.backgroundPosition=`${n*100/9}% 0`,s.style.margin=`-.1em ${((r-1.2)/2).toFixed(3)}em`,s})))};var Zi=i=>document.getElementById(i),{sin:Ki,cos:kd,PI:Za,min:Bd,max:oy,exp:ly,abs:ay}=Math,Um=(i,e)=>1-ly(-i*e),zd=["hat","hair","top","legs"],A2={hat:bs,hair:Hl,top:Pa,legs:Vl};function cy({kit:i,near:e,blob:t,shadowMap:n,ute:s,paint:r,toys:o,onDone:l,onCoins:a,worn:c}){let m=new ha,g=new Wi(17,16/9,1,200),h=Zi("builder"),x=new dt(new di(2,2),new Ei({depthWrite:!1,depthTest:!1,uniforms:{a:{value:1.78},uDent:Pt.uDent},vertexShader:"varying vec2 p; void main(){ p = position.xy; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:`uniform float a; uniform sampler2D uDent; varying vec2 p; void main(){ vec2 q = vec2(p.x * a, p.y); vec4 t = texture2D(uDent, q * 0.42 + 0.2), s = texture2D(uDent, q * vec2(0.10, 0.25) + 0.6); // rolled flat and patted down by hand, paler where the light falls
      float d = length((p - vec2(-0.49, 0.05)) * vec2(a, 1.15)) + (s.a - 0.5) * 0.5; vec3 c = mix(vec3(0.99, 0.87, 0.62), vec3(0.94, 0.65, 0.40), smoothstep(0.1, 1.5, d)); c = mix(c, vec3(0.86, 0.50, 0.33), smoothstep(-0.55, -1.25, p.y + (s.z - 0.55) * 0.3) * 0.8);
      gl_FragColor = vec4(c * (1.0 + dot(vec2(0.5) - t.xy, vec2(-0.6, 0.8)) * 0.62 + (t.z - 0.55) * 0.20), 1.0); }`}));x.renderOrder=-10,x.frustumCulled=!1,m.add(x);let y=ut({lump:.4,freq:.7,round:!0}),w=mu(e,y),d=new dt(i.get("stand"),ut({lump:.4,freq:.4,round:!0}));m.add(w.root,d);let f=new di(1,1);f.rotateX(-Za/2);let b=new dt(f,Xn(t,.8));b.position.y=.012,b.renderOrder=-4,d.renderOrder=-8,m.add(b);let S=new Pc(3.7,40);S.rotateX(-Za/2);{let le=S.attributes.position,se=ro.ute;for(let be=0;be<le.count;be++)S.attributes.uv.setXY(be,(le.getX(be)/se+1)/8,1-(le.getZ(be)/se+1)/8)}let v=new dt(S,Xn(n,.8));v.renderOrder=-4,m.add(v);let A=new ye(0,-1,0),_=new ye,u=new ui,M=new ye,R={on:!1,who:0,t:0,air:0,up:0,pop:9,party:0,home:null,look:null,before:null,ute:"teal",turn:0,box:!1,back:!1},P=(le,se)=>{let be=document.createElement("div");be.innerHTML=le;let Te=be.firstElementChild;return se.appendChild(Te),Te},B=zd.flatMap((le,se)=>[-1,1].map(be=>{let Te=P(`<button class="arr r${se} ${be<0?"l":""}" aria-label="${be<0?"previous":"next"} ${le}"><img src="${h.dataset.arrow}" alt=""></button>`,h);return Te.onclick=()=>fe(le,be),Te}));zd.forEach((le,se)=>{let be=P(`<img class="what r${se}" src="${h.dataset[le]}" alt="">`,h);be.onclick=()=>fe(le,1)});let X=Array.from({length:12},(le,se)=>{let be=P('<button class="tile"><i></i><span></span></button>',Zi("shelf"));return be.onclick=()=>Re(se),be}),G=["skin","tint","dye"].map(le=>{let se=Zi("pot-"+le);return se.onclick=()=>U(le),se}).map(le=>{let se=le.querySelector("canvas"),be=se.getContext("2d"),Te=new Image,Be="#fff",p=()=>{if(!Te.naturalWidth)return;let[He,Lt]=[se.width,se.height];be.globalCompositeOperation="source-over",be.clearRect(0,0,He,Lt),be.drawImage(Te,0,0,He,Lt),be.globalCompositeOperation="multiply",be.fillStyle=Be,be.fillRect(0,0,He,Lt),be.globalCompositeOperation="destination-in",be.drawImage(Te,0,0,He,Lt)};return Te.onload=p,Te.src=se.dataset.pot,He=>{He!==Be&&(Be=He,p())}}),F=[0,1,2].map(le=>{let se=Zi("who"+le);return se.onclick=()=>{R.who!==le&&(D(),ge(le),cr())},se});Zi("done").onclick=()=>{D(),$(),l()},Zi("buy").onclick=re,Zi("tabpaint").onclick=()=>k(!1),Zi("tabtoys").onclick=()=>k(!0);let k=le=>{R.box!==le&&(D(),R.box=le,R.back=!1,cr(),j())},T=le=>!le.price||mt.owned.includes(le.id),V=le=>Xl.find(se=>se.id===le&&!T(se)),O=()=>R.who===2?lr.find(le=>le.id===R.ute&&!T(le)):R.look&&["hat","top","legs"].map(le=>V(R.look[le])).find(Boolean);function D(){if(R.who===2)O()&&(R.ute=mt.ute),mt.ute=R.ute,r.set(R.ute);else if(R.look){for(let le of["hat","top","legs"])V(R.look[le])&&(R.look[le]=R.before[le]);mt.looks[R.who]=R.look}}let $=()=>Na();function ge(le){R.who=le,R.ute=mt.ute,R.back=!1,le<2?(R.look={...mt.looks[le]},R.before={...R.look},w.wear(R.look)):R.look=null,w.root.visible=le<2,s.visible=le===2,R.pop=0,h.classList.toggle("car",le===2),F.forEach((se,be)=>se.classList.toggle("on",be===le)),j()}function j(){let le=R.who===2?lr:Xl,se=O(),be=R.who===2&&R.box;if(Zi("tabpaint").classList.toggle("on",!R.box),Zi("tabtoys").classList.toggle("on",R.box),X.forEach((Te,Be)=>{if(Te.classList.toggle("toy",be),Te.classList.toggle("shut",be&&!mt.won.includes(Ss[Be].id)),be){let{id:Ge}=Ss[Be],Ce=mt.won.includes(Ge),st=Ce?Be:12;Te.firstChild.style.backgroundPosition=`${st%7*100/6}% ${Math.floor(st/7)*100}%, center`,Te.classList.toggle("on",Ce&&c().includes(Ge)),Te.lastChild.textContent="",delete Te.lastChild.dataset.n,Te.setAttribute("aria-label",Ce?Ge:"a present still to win");return}let p=le[Be],He=Be+(R.who===2?12:0),Lt=R.who===2?R.ute===p.id:zd.every(Ge=>Ge==="hair"||R.look[Ge]===p.wear[Ge]);Te.firstChild.style.backgroundPosition=`${He%6*20}% ${Math.floor(He/6)*100/3}%`,Te.classList.toggle("on",Lt),T(p)?(Te.lastChild.textContent="",delete Te.lastChild.dataset.n):Ja(Te.lastChild,p.price),Te.setAttribute("aria-label",p.id)}),R.look){let Te=Pa[R.look.top],Be=Lr[Object.keys(Te.dye)[0]];[Gl[R.look.skin],Ia[R.look.tint],La[R.look.dye]||Be].forEach((p,He)=>G[He](p))}Zi("buy").style.display=se?"":"none",se&&(Ja(Zi("cost2"),se.price),Zi("buy").classList.toggle("poor",mt.coins<se.price)),Ja(Zi("jar"),mt.coins),Zi("heap2").style.transform=`translateY(${(100-96*Bd(1,mt.coins/Da)**.9).toFixed(1)}%)`}let W=()=>{R.look?w.wear(R.look):r.set(R.ute),R.pop=0,j()};function fe(le,se){{let be=Object.keys(A2[le]).filter(Be=>!V(Be)),Te=be.indexOf(R.look[le]);R.look[le]=be[(Te+se+be.length)%be.length]}R.air=le==="hair"?4:0,po(),W()}let me=["dog","flag","balloons","pinwheel","rockets","flowers"];function Re(le){if(R.who===2&&R.box){let{id:se}=Ss[le];if(!mt.won.includes(se)){Bi();let Te=X[le];Te.classList.remove("no"),Te.offsetWidth,Te.classList.add("no");return}let be=c().indexOf(se);for(let Te of new Set([mt.toys,c()])){let Be=Te.indexOf(se);be<0&&Be<0?Te.push(se):be>=0&&Be>=0&&Te.splice(Be,1)}o.show(c()),R.back=me.includes(se),be<0?(o.pop(se),as()):po(),Na(),R.pop=0,j();return}if(R.who===2){let se=lr[le];if(R.ute===se.id&&!T(se))return re();R.ute=se.id}else{let se=Xl[le];if(!T(se)&&zd.every(be=>be==="hair"||R.look[be]===se.wear[be]))return re();Object.assign(R.look,se.wear,{dye:le?0:R.look.dye})}R.air=0,Oa(),W()}function U(le){let se={skin:Gl,tint:Ia,dye:La}[le].length;R.air=le==="tint"?4:0,le==="tint"&&R.look.hair==="bald"?R.look.hair="short":R.look[le]=(R.look[le]+1)%se,Oa(),W()}function re(){let le=O();if(!le)return;let se=be=>{be.classList.remove("no"),be.offsetWidth,be.classList.add("no")};if(mt.coins<le.price){zr(),se(Zi("buy")),se(Zi("jar").parentNode);return}mt.coins-=le.price,mt.owned.push(le.id),a(),xu(Bd(8,le.price)),Br(),R.party=2.2,R.pop=0,D(),Na(),j()}return{S:R,scene:m,camera:g,redress(){R.look&&w.wear(R.look)},open(le=0){R.on=!0,R.t=0,R.air=R.up=0,R.home=s.parent,m.add(s),s.position.set(0,0,0),s.rotation.set(0,0,0),s.scale.set(1,1,1);for(let se of s.children)se.position.z=0,se.rotation.x=0;document.body.classList.add("build"),ge(le)},close(){R.on=!1,R.home.add(s),s.visible=!0,document.body.classList.remove("build")},step(le){R.t+=le,R.pop+=le,R.party=oy(0,R.party-le);let se=R.t,be=R.who===2,Te=innerHeight,Be=Bd(Te/100,innerWidth/178),p=be?8.4:3.3,He=be?28.7:11.3;Pt.uTime.value=se;let Lt=R.pop<.55?Ki(R.pop/.55*Za):0,Ge=R.pop<.9?.1*Ki(R.pop*16)*ly(-R.pop*4):0;if(be)s.position.y=.22*Lt+(R.party>0?.2*ay(Ki(se*9)):0),s.scale.set(1-Ge*.3,1+Ge*.7,1-Ge*.3),R.turn+=((R.back?1.75:0)-R.turn)*Um(3.5,le),o.step(le,se,3,0,.6*Ki(se*.8));else{let oe=Bd(1,R.pop/.75),Le=(1-(1-oe)*(1-oe))*Za*2,he=R.party>0;w.root.rotation.y=Za+.35+.42*Ki(se*.6)+(R.pop<.75?Le:0),w.root.position.y=.24*Lt+(he?.18*ay(Ki(se*9)):0),w.root.scale.set(1-Ge*.5,1+Ge,1-Ge*.5),w.head.rotation.set(0,.1*Ki(se*.9),.05*Ki(se*1.7)),w.legs.rotation.y=0,w.sway(se,3+4*Lt),R.air=oy(0,R.air-le),R.up+=((R.air>0?1:0)-R.up)*Um(R.air>0?9:12,le),!R.air&&R.up<.02&&(R.up=0),w.air(R.up,se),w.arms.forEach((Ie,L)=>{let C=L?1:-1;he||R.pop<.5?_.set(C*(.6+.2*Ki(se*16)),1,.1):L&&se%9<1.6?_.set(.7+.3*Ki(se*9),1,-.15):_.set(C*.62,-.8+.05*Ki(se*2.2),-.05),u.setFromUnitVectors(A,_.normalize()),Ie.quaternion.slerp(u,Um(12,le))})}let Ce=be?3.75:.86;d.scale.set(Ce,be?1.6:1,Ce),b.scale.set(1.35,1,1.35),b.position.y=.014,b.visible=!be,v.visible=be,v.position.set(-Cn[0]*s.position.y*.6,.03,-Cn[2]*s.position.y*.6);let st=be?Za+.8+R.turn+(.55-.1*R.turn)*Ki(se*.45):.35,je=43.5/100*p,pt=be?.3:.12,Xe=kd(st),J=be?Ki(st):-Ki(st),_e=be?-Ki(st):Ki(st),Qe=kd(st),bt=be?1.75:1.3;g.aspect=innerWidth/Te,g.fov=2*Math.atan(p/2*(Te/(100*Be))/He)*180/Za,g.near=He*.7,g.far=He*1.5,g.updateProjectionMatrix(),x.material.uniforms.a.value=g.aspect,M.set(Xe*je,bt,J*je),g.position.set(M.x+_e*He*kd(pt),bt+Ki(pt)*He,M.z+Qe*He*kd(pt)),g.lookAt(M)}}}var{min:VR,max:R2,sin:Pu,cos:uy,random:xo}=Math,C2=i=>i<0?0:i>1?1:i,Hd=i=>(i=C2(i),i*i*(3-2*i)),us=(...i)=>new ye(...i),hy={uSunC:us(.56,.52,.54),uSkyC:us(.46,.48,.58),uGndC:us(.36,.25,.22),uRimC:us(.34,.33,.42),uFogC:ao("#ad948f")},Fm={uSunC:us(.5,.46,.45),uSkyC:us(.6,.59,.62),uGndC:us(.46,.39,.36),uRimC:us(.4,.38,.4),uFogC:ao("#dccdbb")},I2={uSunC:us(.88,.88,.92),uSkyC:us(.56,.62,.76),uGndC:us(.46,.5,.6),uRimC:us(.7,.76,.95),uFogC:ao("#e3e8ef")},fy=ss[0].light,P2=Fm.uFogC,dy=40;function ac(i,e,t,n="vec3(0.055, 0.21, 0.44)",s="vec3(0.13, 0.36, 0.58)"){let r=Bt(i),o=new Oc;o.index=r.index,o.setAttribute("position",r.attributes.position),o.setAttribute("nrm",r.attributes.nrm),o.instanceCount=e;let l=new Float32Array(e*4),a=11;for(let m=0;m<l.length;m++)a=a*16807%2147483647,l[m]=m%4===3?((m-3)/4+.5)/e:a/2147483647;o.setAttribute("seed",new da(l,4));let c=new dt(o,new Ei({uniforms:{uTime:Pt.uTime,uL:Pt.uL,uSunC:Pt.uSunC,uSkyC:Pt.uSkyC,uGndC:Pt.uGndC,uFogC:Pt.uFogC,uDent:Pt.uDent,uBend:Pt.uBend,uHeave:Pt.uHeave,uHills:Pt.uHills,uRain:{value:0}},vertexShader:`attribute vec4 seed, nrm; uniform float uTime, uRain; varying vec3 vN, vC; varying vec2 vT; varying float vF; ${td}
      vec2 around(vec2 p){ return vec2(mod(p.x - cameraPosition.x, 40.0) - 20.0 + cameraPosition.x, mod(p.y - cameraPosition.z, ${dy}.0) - 35.0 + cameraPosition.z); }
      mat2 turn(float a){ float c = cos(a), s = sin(a); return mat2(c, s, -s, c); }
      void main(){ vec3 w, N = nrm.xyz; ${t} vN = N; vT = (position.xy + position.zz * vec2(0.55, 0.45)) * 0.17 + seed.xz * 7.0; float shade = fract(seed.y * 23.0); vC = mix(${n}, ${s}, shade); vF = smoothstep(60.0, 260.0, distance(w, cameraPosition)) * 0.44; w = bend(w); gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.0); }`,fragmentShader:`uniform sampler2D uDent; uniform vec3 uL, uSunC, uSkyC, uGndC, uFogC; varying vec3 vN, vC; varying vec2 vT; varying float vF;
      void main(){ vec4 t = texture2D(uDent, vT); vec3 N = normalize(normalize(vN) + vec3(0.5 - t.x, 0.5 - t.y, t.x - 0.5) * 1.5); vec3 sun = clamp(dot(N, uL) * vec3(0.74, 0.80, 0.83) + vec3(0.26, 0.20, 0.17), 0.0, 1.0);
      vec3 c = vC * (0.80 + 0.4 * t.z) * (uSunC * sun * 1.25 + mix(uGndC, uSkyC, N.y * 0.5 + 0.5) + 0.07); gl_FragColor = vec4(sqrt(mix(c, uFogC, vF)), 1.0); }`}));return c.frustumCulled=!1,c.visible=!1,c}function py({scene:i,M:e,world:t,camera:n}){let s=(j,W,fe,me)=>`float big = fract(seed.x * 53.0); vec2 q = ${j===40?"around(seed.xz * 40.0)":`vec2(mod(seed.x * ${j}.0 - cameraPosition.x, ${j}.0) - ${j/2}.0 + cameraPosition.x, mod(seed.z * 120.0 - cameraPosition.z, 120.0) - 122.0 + cameraPosition.z)`}; float y = mod(seed.y * ${W}.0 - uTime * (14.0 + 5.0 * big), ${W}.0);
    float k = smoothstep(${fe}, distance(q, cameraPosition.xz)) * step(seed.w, uRain) * (0.75 + 0.5 * big) * ${me}; vec3 p = position * vec3(0.15, 0.22 + 0.12 * fract(seed.z * 17.0), 0.15);
    mat2 spin = turn(seed.y * 40.0), tip = turn(-0.16 + (fract(seed.y * 37.0) - 0.5) * 1.1); p.xz = spin * p.xz; N.xz = spin * N.xz; p.xy = tip * p.xy; N.xy = tip * N.xy; w = vec3(q.x + y * 0.16, y, q.y) + p * k;`,r=ac(e.crumb,190,s(40,16,"2.5, 6.0","1.0")),o=ac(e.crumbFar,460,s(120,30,"28.0, 40.0","2.2")),l=ac(e.splat,90,`float t = uTime * 1.15 + seed.x * 7.0, id = floor(t), f = floor(fract(t) * 11.0) / 11.0; vec2 h = fract(sin(vec2(dot(vec2(id, seed.x), vec2(12.7, 311.7)), dot(vec2(id, seed.z), vec2(26.9, 183.3)))) * 4375.85), q = around(h * vec2(40.0, ${dy}.0));
    float on = step(seed.w, uRain) * smoothstep(3.0, 6.0, distance(q, cameraPosition.xz)), out1 = f < 0.05 ? 0.45 : f < 0.14 ? 0.85 : 1.0, k = on * out1 * (1.0 - smoothstep(0.40, 0.88, f)) * (0.20 + 0.13 * fract(seed.y * 91.0)); float tall = f < 0.05 ? 2.6 : f < 0.14 ? 1.3 : 0.8;
    mat2 spin = turn(h.x * 40.0); vec3 p = position; p.xz = spin * p.xz; N.xz = spin * N.xz; w = vec3(q.x, 0.02, q.y) + vec3(p.x, p.y * tall, p.z) * k;`),a=(j,W,fe)=>`float big = fract(seed.x * 53.0); vec2 q = ${j===40?"around(seed.xz * 40.0)":`vec2(mod(seed.x * ${j}.0 - cameraPosition.x, ${j}.0) - ${j/2}.0 + cameraPosition.x, mod(seed.z * 120.0 - cameraPosition.z, 120.0) - 122.0 + cameraPosition.z)`}; float high = ${j===40?"15.0":"30.0"}, y = mod(seed.y * high - uTime * (1.7 + 1.1 * big), high), a = uTime * (0.7 + 0.5 * big) + seed.y * 40.0;
    float k = smoothstep(${W}, distance(q, cameraPosition.xz)) * (0.7 + 0.6 * big) * ${fe}; vec3 p = position * vec3(0.17, 0.15, 0.17); mat2 spin = turn(a * 0.8), tip = turn(seed.x * 30.0 + a * 0.5); p.xz = spin * p.xz; N.xz = spin * N.xz; p.xy = tip * p.xy; N.xy = tip * N.xy; w = vec3(q.x + 0.7 * sin(a), y, q.y + 0.6 * cos(a * 0.8)) + p * k;`,c=new Lc(.5).attributes.position,m={n:c.count,pos:c.array,nrm:Int8Array.from({length:c.count*4},(j,W)=>W%4===3?127:c.array[(W>>2)*3+W%4]*254),col:new Uint8Array(c.count*4).fill(255),idx:Uint16Array.from({length:c.count},(j,W)=>W)},g=["vec3(0.74, 0.80, 0.92)","vec3(0.94, 0.96, 1.0)"],h=[ac(e.crumbFar,240,a(40,"2.0, 5.0","1.0"),...g),ac(m,420,a(120,"28.0, 40.0","1.2"),...g)],x=ac(e.jungleLeaf,34,"vec2 q = around(vec2(seed.x * 40.0 + uTime * (4.5 + 3.0 * seed.y), seed.z * 40.0 + uTime * 2.2)); float a = uTime * (2.4 + 2.0 * seed.y) + seed.x * 40.0, y = 0.5 + 3.6 * seed.y + 0.7 * sin(a * 0.6); vec3 p = position * (0.17 + 0.10 * fract(seed.x * 31.0)) * smoothstep(3.0, 7.0, distance(q, cameraPosition.xz)); mat2 spin = turn(a), tip = turn(a * 0.7 + seed.z * 9.0); p.xz = spin * p.xz; N.xz = spin * N.xz; p.xy = tip * p.xy; N.xy = tip * N.xy; w = vec3(q.x, y, q.y) + p;","vec3(0.90, 0.28, 0.46)","vec3(1.0, 0.80, 0.36)"),y=new St,w=ut({backdrop:!0,up:!0,round:!0,lump:.7,freq:.05,haze:.12,tint:[.33,.345,.43],glow:.03}),d=[],f=7,b=()=>(f=f*16807%2147483647)/2147483647;for(let[j,W,fe,me]of[[215,33,1.75,.15],[170,32.5,1.6,.17],[128,31,1.35,.2]])for(let Re=-1.75+b()*.1;Re<1.75;Re+=me*(.85+.3*b())){let U=j+b()*14,re=W+(b()-.5)*5;d.push({m:e[b()<.5?"cloud1Far":"cloud2Far"],x:Pu(Re)*U,y:re,z:-uy(Re)*U,s:fe*(.85+.4*b()),r:-Re+(b()-.5)*.5,tint:.8+b()*.2})}let S=new dt(Bt(ii(d)),w);S.frustumCulled=!1;let v={uDown:{value:0}},A=["bolt1","bolt2"].map(j=>new dt(Bt(e[j]),new Ei({uniforms:v,vertexShader:"attribute vec4 nrm; varying vec3 vN; varying float vH; void main(){ vH = position.y; vN = normalize(mat3(modelViewMatrix) * nrm.xyz); vec4 p = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * p; }",fragmentShader:"uniform float uDown; varying vec3 vN; varying float vH; void main(){ if (vH < 1.0 - uDown) discard; vec3 N = normalize(vN); float l = clamp(dot(N, vec3(-0.55, 0.45, 0.70)) * 0.75 + 0.25, 0.0, 1.0); gl_FragColor = vec4(mix(vec3(0.93, 0.58, 0.16), vec3(1.0, 0.93, 0.56), l), 1.0); }"}))),_=[r,o,l],u=new St;u.add(...A),u.visible=!1,y.add(S,u),y.visible=!1,i.add(..._,...h,x,y);for(let j of[...h,x])j.renderOrder=8;for(let j of A)j.frustumCulled=!1;A.forEach(j=>{j.renderOrder=-8.4}),S.renderOrder=-8.3,l.renderOrder=-2,r.renderOrder=o.renderOrder=8;let M=12,R=6,P=ut({up:!0,round:!0,lump:.6,freq:.1,tint:[.98,.95,.94],glow:.16}),B=new Gi(Bt(e.cloud1Far),P,M);B.frustumCulled=!1,B.visible=!1,i.add(B);let X=new En,N=us(),G=us(),F=new ui,k=us(0,1,0),T=(j,W)=>{let fe=Pu(j*127.1+W*311.7)*43758.5;return fe-Math.floor(fe)},V=j=>{let W=Math.floor(-n.position.z/R)-1;for(let fe=0;fe<M;fe++){let me=W+fe,Re=(me%80+80)%80,U=me%2?1:-1,re=me*R,le=U*(11+9*T(Re,1))+1.8*Pu(j*.16+Re),se=.22+.13*T(Re,2);B.setMatrixAt(fe,X.compose(N.set(pn(re)+le,se*3.1+.2*Pu(j*.3+Re*2)+I0(pn(re)+le,-re,n.position),-re),F.setFromAxisAngle(k,T(Re,3)*6.28),G.set(se*1.15,se*1.45,se*1.5)))}B.instanceMatrix.needsUpdate=!0},O=us(),D={kind:"sun",cloud:0,wet:0,mist:0,snow:0,wind:0,place:0,next:0,flash:9,boom:0},$=(j,W,fe,me=0)=>{for(let re in hy)Pt[re].value.lerpVectors(fy[re],hy[re],j),me&&Pt[re].value.lerp(Fm[re],me),D.snow&&Pt[re].value.lerp(I2[re],D.snow);Pt.uMist.value=me,Pt.uSkyC.value.addScalar(W*.3),Pt.uSunC.value.addScalar(W*.16),Pt.uStorm.value=j,Pt.uFlash.value=W,Pt.uShade.value=(1-.55*j)*(1-.45*me),Pt.uWet.value=fe,w.uniforms.uGlow.value=.03+.22*W;let Re=1-.3*fe;t.ground.uniforms.uTint.value.set(Re,Re*.99,1-.24*fe);let U=1-.5*j;t.clouds.uniforms.uTint.value.set(U,U,U*1.04)},ge=j=>{D.kind=j,D.mist=j==="fog"?1:0,D.wet=j==="rain"||j==="storm"?1:0,D.cloud=D.wet?j==="storm"?1:.78:0,D.snow=j==="snow"?1:0,D.wind=j==="wind"?1:0,Pt.uSnow.value=D.snow,Pt.uSky.value=D.snow&&ss[D.place].snow||ss[D.place].sky,t.snowy(D.snow>0),D.next=3,D.flash=9,D.boom=0,t.rainy(D.wet>0),t.foggy(D.mist>0)};return{S:D,plan(j,W){if(!j)return ge("sun");let fe=re=>mt[re]>0?(mt[re]--,!1):!W,me=fe("dry"),Re=fe("mist");D.place===3&&fe("snow")?(mt.snow=Dx(),ge("snow")):Re?(mt.mist=j0(),ge("fog")):me?(mt.dry=xo()<.5?4:5,ge(xo()<.55?"rain":"storm")):D.place===3&&!W&&xo()<.22?ge("wind"):ge("sun"),kr()},go(j){D.place=j,fy=ss[j].light,Fm.uFogC=ss[j].mist||P2,Pt.uSky.value=ss[j].sky},force:ge,clear(){let j=D.snow;D.snow=0,$(0,0,0),D.snow=j,Jl(0)},step(j){if(D.flash+=j,D.kind==="storm"&&(D.next-=j)<=0){D.next=8+xo()*7,D.flash=0,D.boom=.9+xo()*.9,n.getWorldDirection(O);let U=Math.atan2(O.x,-O.z)+(xo()-.5)*.75,re=36,le=176,se=re*(1.15+xo()*.3),be=xo()<.5;u.position.set(Pu(U)*le,-.075*le,-uy(U)*le),u.rotation.y=-U,u.scale.set(xo()<.5?-se:se,re+.075*le-1,se),A.forEach((Te,Be)=>{Te.visible=Be===0===be})}D.boom>0&&(D.boom-=j)<=0&&tm(.9);let W=D.flash,fe=W<.12?Hd(W/.12):Math.exp(-(W-.12)*4.2);v.uDown.value=Hd(W/.13)*(W<.5?1.1:R2(0,1.1*(1-Hd((W-.5)/.3)))),$(Hd(D.cloud),W<2?fe:0,D.wet,D.mist),B.visible=D.mist>0,D.mist&&V(Pt.uTime.value);let me=D.wet>0,Re=D.kind==="storm"?1:me?.7:0;for(let U of _)U.visible=me,U.material.uniforms.uRain.value=Re;Jl(Re);for(let U of h)U.visible=D.snow>0;x.visible=D.wind>0,y.visible=me,me&&y.position.set(n.position.x,0,n.position.z),u.visible=W<1.6},get wet(){return D.wet},get slip(){return D.wet||D.snow*.6},showAll(j){for(let W of[..._,...h,x,B,y,u,...A])W.visible=j}}}var my=[.36,.15,.27],Jt=i=>document.getElementById(i),Om=i=>window.ASSETS&&window.ASSETS[i]||`${i}?v=${26}`,{min:li,max:$n,abs:rn,sin:$t,cos:ji,exp:ja,atan2:Ka,floor:$r,PI:fi,hypot:lc,random:ti}=Math,Bn=(i,e,t)=>i<e?e:i>t?t:i,On=(i,e,t)=>i+(e-i)*t,gs=(i,e)=>1-ja(-i*e),Rs=(i=0,e=0,t=0)=>new ye(i,e,t);window.addEventListener("error",i=>{Jt("stats").textContent=`problem: ${i.message} \xB7 v${26}`});window.addEventListener("unhandledrejection",i=>{Jt("stats").textContent=`problem: ${i.reason&&i.reason.message||i.reason} \xB7 v${26}`});async function L2(){let i=Jt("view"),e;try{e=new $f({canvas:i,antialias:!0,powerPreference:"high-performance",stencil:!1})}catch{Jt("loading").classList.add("no"),Jt("stats").textContent=`no 3D \xB7 v${26} \xB7 ${navigator.userAgent}`;return}e.outputColorSpace=ua,e.setPixelRatio(1),e.setClearColor(15771752,1);let t=new ha,n=new Wi(46,16/9,.5,700);Pt.uTex.value=ix(),Pt.uDent.value=sx(),Pt.uBend.value=C0;let s=E=>new Promise((Z,ue)=>new Uc().load(Om(E),Z,void 0,()=>ue(new Error(E)))),r=async E=>{if(window.ASSETS)return nd(Uint8Array.from(atob(window.ASSETS[E].split(",")[1]),ue=>ue.charCodeAt(0)).buffer);let Z=await fetch(Om(E));if(!Z.ok)throw new Error(`${E} ${Z.status}`);return nd(await Z.arrayBuffer())},[o,l,a,c,m,g,h,x,y]=await Promise.all([r("models.bin"),r("garden.bin"),r("jungle.bin"),r("farm.bin"),s("shadows.png"),s("shadows2.png"),s("shadows3.png"),s("shadows4.png"),s("shadows5.png")]),w={...o,...l,...a,...c},d={};for(let E of["coin","coinFar","puff","loon"])d[E]=Bt(w[E]);let f=K0(w);for(let E of ql)d[E]=f.get(E);let b=[dx(t,w,m),_x(t,w,h),Sx(t,w,x),Rx(t,w,y)],S=b[0];t.add(lx());let v=py({scene:t,M:w,camera:n,world:{get ground(){return S.ground},get clouds(){return S.clouds},rainy:E=>S.rainy(E),foggy:E=>S.foggy(E),snowy:E=>{S.snowy&&S.snowy(E)}}}),A=ut({lump:.45,freq:.36,round:!0}),_=ut({lump:.4,freq:.7,round:!0}),u=new St;u.name="ute",t.add(u);let M=Ix(f,w),R=Px();R.set(mt.ute);let P=[["panels","front"],["tray","back"]].map((E,Z)=>{let ue=new St,De=new St;return De.add(new dt(M[E[0]],R.mats[Z]),new dt(M[E[1]],A)),ue.add(De),u.add(ue),{g:ue,shell:De}}),B=P[1].shell,X=Kf.map(([E,Z,ue],De)=>{let We=new St,ct=new dt(f.get("wheel"),_);return We.position.set(E,Z,ue),We.add(ct),P[De<2?0:1].g.add(We),{hub:We,w:ct,x:E,y:Z,z:ue,up:0}}),N={y:0,pitch:0,roll:0},G=(E,Z,ue)=>{let De=0;for(let We of[-.24,0,.24,ue])for(let ct of[-.11,.11])De=$n(De,S.under.at(We-Z,E+ct-pn(We-Z))-(rn(We)===.24?.05:0));return De},F=(E,Z,ue,De,We)=>{let ct=ji(ue),Mt=$t(ue),vt=p.speed*.045*(ji(p.spin)<0?-1:1);for(let xi of X){let dr=De*G(E+xi.x*ct+xi.z*Mt,Z-xi.x*Mt+xi.z*ct,vt);xi.up+=(dr-xi.up)*gs(dr>xi.up?30:12,We)}let[At,kt,Pn,Ri]=X.map(xi=>xi.up),an=(kt-At+Ri-Pn)/4/.93,Qn=(Pn+Ri-At-kt)/2/3.06,Cs=(At+kt+Pn+Ri)/4+.25*Qn;N.y=Cs,N.roll=.6*an,N.pitch=-.6*Qn;for(let xi of X)xi.hub.position.y=xi.y+Bn(xi.up-Cs-.6*(an*xi.x+Qn*xi.z),-.14,.14)},k=null,T=!1,V={get:(E,Z)=>(T&&k?k:f).get(E,Z)},O=mu(V,_),{root:D,chest:$,head:ge,arms:j}=O;D.position.set(...Pr),B.add(D);let W=[.74,.7,.72],fe=ut({lump:.4,freq:.7,round:!0,tint:W}),me=mu(f,fe,{seated:!0}),Re=ry(f,P[0].shell,B),U=ty(f);u.add(U.root);let re,le=Pr,se=!1,be=()=>p.mode==="title"?mt.toys:p.toys,Te=()=>{},Be=E=>{Te(),se=E,P.forEach(Z=>{Z.g.visible=!E}),U.root.visible=E,le=E?Lm.mate:Pr,(E?U.deck:B).add(D),(E?U.deck:P[0].shell).add(me.root),D.position.set(...le),me.root.position.set(...E?Lm.driver:[.44,.85,-.5]),me.root.scale.setScalar(E?1:.82),fe.uniforms.uTint.value.set(...E?[1,1,1]:W),me.open=E,me.look&&me.wear(me.look)},p={stage:"go",run:20,hat:null,lost:!1,y:0,vy:0,gap:0,shock:0,slowT:0,slowV:0,peek:0,dodge:1,wet:!1,plan:{hat:0,cut:1},tally:{},toys:[],mode:"title",s:20,o:0,vo:0,skid:0,drift:0,place:0,nose:0,tilt:0,speed:8,wheel:0,steer:0,yaw:0,lean:0,count:0,grab:0,party:0,view:0,time:0,camYaw:rs(20),puffT:0,face:.5,fly:null,f:1,turn:0,spin:0,look:0,from0:0,swing:1,tapped:-9,whirl:0,quake:0,high:0,brace:!1,five:0,bump:0,asked:0,roam:0};Be(!1);let He=E=>{if(E=E&&!!k,E!==T){T=E;for(let Z of ql)d[Z]=V.get(Z);d.mine=dd(V,mt.looks[0]),O.wear(mt.looks[0]),re=void 0}},Lt=()=>{d.mine=dd(V,mt.looks[0]),O.wear(mt.looks[0]),me.wear(mt.looks[1]),me.arms.forEach((Z,ue)=>{let De=ue?1:-1;Z.quaternion.setFromUnitVectors(Rs(0,-1,0),Rs(-De*.06,-.16,-1).normalize())}),R.set(mt.ute),Re.show(be());let E=lr.find(Z=>Z.id===mt.ute);U.colour([1,3,5].map(Z=>parseInt((E.id==="rainbow"?"#f07db0":E.c).slice(Z,Z+2),16))),re=void 0};Lt();let Ge=(()=>{let E=new di(ro.ute*2,ro.ute*2,5,5);E.rotateX(-fi/2);let Z=E.attributes.uv;for(let De=0;De<Z.count;De++)Z.setXY(De,Z.getX(De)/4,.75+Z.getY(De)/4);let ue=new dt(E,Xn(m,.66));return ue.position.y=.055,ue.renderOrder=-3,ue.material.depthTest=!1,ue.frustumCulled=!1,t.add(ue),ue})(),[Ce,st,je]=["ride","robot","baby"].map(E=>{let Z=Qc[E],ue=new di(Z*2,Z*2,5,5),De=Object.keys(Qc).indexOf(E),We=ue.attributes.uv;ue.rotateX(-fi/2);for(let Mt=0;Mt<We.count;Mt++)We.setXY(Mt,(De%4+We.getX(Mt))/4,(1-$r(De/4)+We.getY(Mt))/2);let ct=new dt(ue,Xn(g,.66));return ct.position.y=.055,ct.renderOrder=-3,ct.material.depthTest=!1,ct.frustumCulled=!1,ct.visible=!1,t.add(ct),ct}),pt=new dt(Bt(w.woolly),_);pt.visible=!1,pt.t=9,P[0].shell.add(pt);let Xe=new dt(f.get("gift"),_);Xe.visible=!1,u.add(Xe);let J=Zx(f,w,R,A,_),_e={k:0,to:0,left:0,wind:1,rate:1,show:-1,clicks:0,spin:0,dash:0,quake:0,five:0,fiveT:0,face:0,wiggle:0,up:!1};u.add(J.root),p.bot=_e,Object.defineProperty(p,"tall",{get:()=>se||_e.k>.5});let Qe=new dt(f.get("key"),_);Qe.position.set(...Nd),Qe.scale.setScalar(Ud),Qe.visible=!1,B.add(Qe);let bt=new dt(Qe.geometry,_);bt.visible=!1,bt.frustumCulled=!1,t.add(bt);let oe=E=>{if(E!==_e.up&&(_e.up=E,J.root.visible=E,P.forEach(Z=>{Z.g.visible=!E}),(E?J.torso:B).add(D),(E?J.torso:P[0].shell).add(me.root),le=E?J.seat:Pr,D.position.set(...le),me.root.position.set(.44,E?.32:.85,E?-.2:-.5),!E)){Re.show(be());for(let Z of be())Re.pop(Z)}};Te=()=>{_e.k=_e.to=_e.dash=_e.face=0,_e.show=-1,bt.visible=!1,oe(!1)};for(let E of[u])E.traverse(Z=>{Z.frustumCulled=!1});let Le=14,he=48,Ie=56,L=40,C=56,K=(E,Z,ue)=>{let De=new Gi(E,Z,ue);return De.frustumCulled=!1,De.instanceMatrix.setUsage($c),t.add(De),De},pe=K(d.coin,ut({lump:.5,freq:.62,glow:.07}),he),ve=K(d.coinFar,pe.material,he),Ve=ut({lump:.4,freq:.4,round:!0}),Ke=[null,[150,104,214],[84,156,226]].map(E=>K(E?f.get("loon",{pink:E}):d.loon,Ve,6)),Se=K(d.puff,ut({tint:[.8,.29,.12],lump:.6,freq:.32,glow:.12}),Ie),we=K(Bt(w.crumb),ut({tint:[.93,.5,.012],lump:.8,freq:.3,glow:.12}),L),ot=(()=>{let Z=new Uint8Array(4096);for(let De=0;De<1024;De++){let We=lc(De%32-15.5,$r(De/32)-15.5)/15.5;Z[De*4]=255*Bn(1-We,0,1)**1.3*1,Z[De*4+3]=255}let ue=new ir(Z,32,32);return ue.magFilter=ue.minFilter=wi,ue.needsUpdate=!0,ue})(),Ct=new di(1,1);Ct.rotateX(-fi/2);let z=K(Ct,Xn(ot,.7),he);z.position.y=.07,z.renderOrder=-3,z.material.depthTest=!1;let Ne=K(Bt(w.crumb),ut({tint:[.1,.31,.54],lump:.8,freq:.3,glow:.12}),C),ze=[],it=[],ft=[],lt=[];for(let E=0;E<C;E++)lt.push({t:9,life:1});for(let E=0;E<Ie;E++)it.push({t:9,life:1});for(let E=0;E<L;E++)ft.push({t:9,life:1});p.hat=d.mine?"mine":null;let wt={x:0,y:0,seen:!1},Oe={l:0,r:0},qt=E=>Object.assign(E,{fly:-1,big:1,drop:1,pay:-1,dur:0,wait:0,by:0,gone:!!E.extra}),It=E=>p.s+E.run-p.run,et=E=>(E.lane?_a(E.run,E.lane):pn(It(E)))+E.o,ae=E=>!E.lane||!ht.lane||E.lane===ht.lane,Ae=E=>(E.run-p.run)*p.f,Me=E=>!E.low&&(E.kind==="high"||E.kind==="loon");function Ze(){ze.length=0;for(let ct=0;ct<Le;ct++)ze.push(qt({extra:!0,i:ct,run:0,o:0,y:1.35}));if(p.mode==="title")return;let E=0,Z=le[1]+3.5,ue=(ct,Mt,vt,At)=>ze.push(qt({i:ze.length,run:ct,o:Mt,y:vt,kind:At,lane:E})),De=(ct,Mt=ct)=>!un.tight(ct,E)&&!un.tight(Mt,E)&&!Xa(p).some(vt=>ct<vt.at+13&&Mt>vt.at-13)&&!(p.place===3?Bl.filter(vt=>!vt.lane||vt.lane===E):Pd).some(vt=>ct<vt.at+8&&Mt>vt.at-8),We=(ct,Mt)=>un.coinAt(ct)||3.4*$t(Mt*.95)+.9*$t(Mt*2.3);for(let[ct,Mt,vt]of p.place===3?[[0,34,208],[-1,214,1004],[1,214,1004],[0,1012,ri-26]]:[[0,34,ri-26]]){E=ct;for(let At=Mt,kt=0,Pn=0;At<vt;kt++){if(!De(At)){At+=3,kt--;continue}if(p.mode!=="collect"){ue(At,We(At,kt),1.35,"road"),At+=17;continue}let Ri="ccaccl"[Pn%6],an=!un.busy(At,E)&&De(At,At+6);Pn++,Ri==="a"&&an?([-.2,.15,-.2].forEach((Qn,Cs)=>ue(At+Cs*2.7,.25*(Cs-1),Z+Qn,"high")),At+=5.4+14):Ri==="l"&&an?(ue(At,.3*$t(kt),Z+1.15,"loon"),At+=15):(ue(At,(kt%2?1:-1)*(3.3+2.9*rn($t(kt*1.7))),1.9+1.7*rn($t(kt*2.9+1)),"side"),At+=13)}}xe.on&&Ye(0)}function Ye(E){for(let[Z,ue,De]of p.place===3?[[0,30,200],[-1,262,940],[1,262,940],[0,1036,ri-30]]:[[0,30,ri-30]])for(let We=ue,ct=0;We<De;We+=15,ct++){if(We<E||un.tight(We,Z)||un.coinAt(We)||Xa(p).some(kt=>rn(We-kt.at)<13)||(p.place===3?Bl.filter(kt=>!kt.lane||kt.lane===Z):Pd).some(kt=>rn(We-kt.at)<10)||p.place===3&&(rn(We-ho)<14||rn(We-ar)<8))continue;let Mt=ct%2?1:-1,vt=4.5+1.3*rn($t(ct*1.9)),At=(kt,Pn,Ri,an)=>ze.push(qt({i:ze.length,run:kt,o:Pn,y:Ri,kind:an,lane:Z,baby:!0,low:an==="loon"}));ct%3===1?At(We,Mt*vt,3,"loon"):ct%3===2?(At(We,Mt*(vt-.4),1.15,"road"),At(We+2.4,Mt*vt,1.15,"road")):At(We,Mt*vt,1.15,"road")}}let gt=ti()<.5?1:-1;function Tt(E){let Z=p.place===3;if(ht.on=Z&&p.mode!=="title",ht.shift=p.run-p.s,Pt.uHills.value.set(Z?ht.on?2:1:0,ht.shift),!ht.on){ht.m=ht.lane=0;return}let ue=zn(p.run),De=ht.m*ue+p.o,We=p.mode!=="collect";if(p.run<ed-14)ht.lane=0;else if(p.run>=ed&&p.run<1020&&(!ht.lane||We&&p.run<ed+10&&De*ht.lane<-.5)){let Mt=ht.lane;ht.lane=We&&rn(De)>.6?Math.sign(De):Mt||p.plan.lane,Mt||(gt=-ht.lane)}let ct=ht.m+Bn(ht.lane-ht.m,-E/.6,E/.6);p.o-=(ct-ht.m)*ue,xe.o-=(ct-ht.m)*zn(xe.run),ht.m=ct}function Ht(E){p.place=E,or(E),S=b[E],b.forEach(ue=>{ue.root.visible=ue===S}),v.go(E),Pt.uDusk.value.set(...ss[E].dusk||my),Se.material.uniforms.uTint.value.set(...ss[E].dust);for(let ue of[Ge,Ce,st,je,z])ue.material.depthTest=E===3;let Z=document.documentElement.classList;b.forEach((ue,De)=>Z.toggle("in"+De,De===E))}function Qt(E,Z=!1){let{hat:ue,lost:De}=p,We=Z&&p.place<b.length-1;Z&&(mt.place=We?p.place+1:0,mt.found=$n(mt.found,mt.place),kr()),Ht(mt.place),p.paused=!1,p.mode=E,p.stage="go",document.body.className=E;let ct=E!=="title",Mt=We?se:p.next==="ride"||mt.ride===0;We||(p.rode=p.next==="ride",ct&&!Mt&&mt.ride--),Mt!==se&&Be(Mt),p.riding=Mt,Te(),_e.wind=1,_e.dash=_e.quake=_e.think=0,p.gift&&(p.gift=null,Xe.visible=!1),Jt("prize").className="",Jt("counter").classList.remove("full"),fn(),We||(p.toys=[...mt.toys]),Re.show(be()),Object.assign(p,{s:ct?0:20,run:ct?0:20,o:0,vo:0,skid:0,drift:0,yaw:0,y:0,vy:0,gap:0,shock:0,slowT:0,peek:0,party:0,grab:0,nose:0,tilt:0,f:1,turn:0,spin:0,look:0,tapped:-9,whirl:0,quake:0,bump:0,asked:0,roam:0,brace:!1,chestT:0,target:null,hat:d.mine?"mine":null,lost:!1,view:ct?1:0,speed:ct?2:8,tally:{},plan:{hat:ti()<.6?0:1,cut:ti()<.4?0:1,bee:$r(ti()*3),grub:$r(ti()*3),lane:gt},fly:null}),We&&Object.assign(p,{hat:ue,lost:De}),Z&&(Object.assign(p,{y:10.5,vy:-1,party:1.6}),om()),ht.m=ht.lane=0,Tt(0),p.camYaw=rs(p.s),ct&&p.next&&!Mt?v.force(p.next):v.plan(ct,Mt),v.S.snow&&Se.material.uniforms.uTint.value.set(.86,.9,.98),ct&&(p.next=null,cn());for(let vt of[it,ft,lt])for(let At of vt)At.t=9;un&&un.fresh(),zt.price(0),q.t=-1,q.long=de,ct||(xe.player=!1,Ee=!1),xe.fresh(E==="both"||(ct?Ee:te.on),Z),Wt(We?p.count:0,!0),Ze(),on.fresh(),wt.x=0,wt.seen=!1,qe=null,u.visible=!0}let Gt=(E,Z,ue)=>{E.style.transform=`translateY(${(100-96*li(1,Z/ue)**.9).toFixed(1)}%)`},Mn=E=>{mt.coins=Bn(mt.coins+E,0,Da),kr(),Gt(Jt("heap2"),mt.coins,Da)},Wt=(E,Z)=>{p.count=E,p.gift&&p.gift.t<1.3&&(E=gu),Ja(Jt("count"),E),Gt(Jt("heap"),E,gu);let ue=Jt("counter");ue.classList.remove("bump"),ue.offsetWidth,E&&!Z&&ue.classList.add("bump")},zt={travel(){Dn(()=>Qt(p.mode,!0),!0)},mateHead(E,Z){ge.updateWorldMatrix(!0,!1),E.set(0,Z?0:.3,0).applyMatrix4(ge.matrixWorld)},leap(E){q.t=0,q.got=!0,q.kind=0,q.long=Bn(E+de/2,de,1.9),Ha(),zt.count("jump")},hang(E){q.t>=0&&(q.long=$n(q.long,q.t+E+de/2))},bump(){p.bump=14,p.speed=0,p.vy=3.4,p.y=$n(p.y,.01),p.nose=.1,p.shock=.9,as()},slow(E,Z){p.slowV=E,p.slowT=Z},hop(E){p.vy=E,p.y=$n(p.y,.01)},party(E){p.party=E},count(E){p.tally[E]=(p.tally[E]||0)+1},price(E){Jt("price").style.display=E?"":"none",Ja(Jt("cost"),E)},spill(){let E=li(5,p.count);if(!E){zr();return}let Z=0;zt.mateHead(ea);for(let ue of Pe(E))Object.assign(qt(ue),{gone:!1,run:p.run+14+Z*5,o:Bn(p.o*.5+(Z%2?1:-1)*(.6+ti()*2.4),-4,4),y:1.35,drop:0,wait:Z*.05,from:ea.clone()}),Z++;Wt(p.count-Z),Mn(-Z),zr(),nm(Z)},pay(E,Z){let ue=0;zt.mateHead(ea);for(let De of Pe(E))Object.assign(qt(De),{gone:!1,pay:0,wait:ue*.11,from:ea.clone(),to:Z.clone()}),ue++;Wt($n(0,p.count-E)),Mn(-E)},treat(E,Z,ue=0){let De=0;for(let We of Pe(Z))Object.assign(qt(We),{by:ue,gone:!1,run:p.run,fly:0,dur:.45+De*.16,from:Rs(E.x+(De-(Z-1)/2)*.5,E.y+.3*(De%2),E.z)}),De++},puffs(E,Z){for(let ue of it){if(!Z)break;if(ue.t<ue.life)continue;Z--;let De=ti()*6.283;Object.assign(ue,{t:0,life:.7+ti()*.4,x:E.x+ji(De)*.4,y:.25,z:E.z+$t(De)*.4,vx:ji(De)*3,vy:.8+ti(),vz:$t(De)*3,size:.45+ti()*.4,r:ti()*6})}},drops(E,Z,ue,De){for(let We of lt){if(!Z)break;if(We.t<We.life)continue;Z--;let ct=ti()*6.283,Mt=.4+ti()*.6;Object.assign(We,{t:0,life:De?.45:.8,x:E.x,y:E.y,z:E.z,vx:ji(ct)*ue*Mt,vz:$t(ct)*ue*Mt,vy:(De?1.6:3)+ti()*ue,size:(De?.1:.16)+ti()*.14})}},wool(E){E?(pt.t=0,pt.visible=!se):pt.visible=!1},woolly:()=>pt.visible,sky:()=>v.S,mills:E=>{S.windy&&S.windy(E)},reveal(){return _e.show=0,mt.robot||(mt.robot=1,kr()),se?4.4:Ty},fold(){_e.show=-1,_e.face=0,uc=0,p.party=0,bt.visible=!1,_e.up&&Uu(.45)},five(E){_e.five=E,_e.fiveT=1.1,bu()},burst:(...E)=>Xt(...E),hand:E=>E.copy(Lu),ended(){let E=Jt("won");E.innerHTML="",p.toys.forEach(Z=>{let ue=Ss.findIndex(We=>We.id===Z),De=document.createElement("i");De.style.backgroundPosition=`${ue%7*100/6}% ${$r(ue/7)*100}%`,E.appendChild(De)}),Jt("end").classList.toggle("loot",p.toys.length>0)}},Q=.5,xe=sy(f,{G:p,ute:u,scene:t,shade:je,camera:n,coins:ze,coinX:et,coinS:It,ours:ae,ahead:Ae,roadX:pn,roadSlope:rs,gap:zn,fork:ht,act:zt,sound:mo,level:()=>un,rivers:Xa,FOLLOW:Q,END:ri});xe.light(Cn);let Pe=E=>{let Z=ze.filter(ue=>ue.extra&&ue.fly<0&&ue.pay<0&&ue.drop>=1);return[...Z.filter(ue=>ue.gone),...Z.filter(ue=>!ue.gone&&Ae(ue)<-14)].slice(0,E)};function $e(E,Z,ue=0){if(E.gone||E.fly>=0||E.drop<1)return;let De=It(E);if(Me(E)&&zt.count("high"),E.kind==="loon"){E.gone=!0,Tn.set(et(E),E.y,-De),Xt(Tn,16,5),jl(),zt.treat(Tn.setY(E.y-(ue?.4:1.2)),2,ue),zt.count("pop"),ue&&(xe.happy=.8);return}if(E.fly=0,E.dur=0,E.from=Rs(et(E),E.y,-De),E.by=ue,ue){zt.count("baby");return}p.grab=.45,p.target=E,Z||po()}function at(){let E=Ss.map(ct=>ct.id),Z=E.filter(ct=>!p.toys.includes(ct)),ue=Z.filter(ct=>!mt.won.includes(ct)),De=ue.length&&ti()<.6?ue:Z.length?Z:E,We=De[$r(ti()*De.length)];mt.won.includes(We)||mt.won.push(We),p.toys.includes(We)||p.toys.push(We),p.gift={id:We,t:0},Wt($n(0,p.count-gu),!0),kr(),sm(),Jt("counter").classList.add("full")}function yt(E,Z){let ue=p.gift;if(!ue)return;let De=ue.t;ue.t+=E;let We=ue.t,ct=se?5.6:3.7,Mt=vt=>De<vt&&We>=vt;if(Mt(1.3)&&(Jt("counter").classList.remove("full"),Wt(p.count,!0),zt.party(3.2)),Xe.visible=We>1&&We<2.5,Xe.visible){let vt=li(1,(We-1)/.45),At=$n(0,We-1.45),kt=.22*ja(-At*6)*ji(At*24)*(We>1.45?1:0),Pn=We>2.25?1+(We-2.25)*1.6:1;Xe.position.set(0,On(ct+7,ct,vt*vt),.6),Xe.scale.set(Pn*(1+kt*.6),Pn*(1-kt),Pn*(1+kt*.6)),Xe.rotation.set(0,.5,We>1.6?.13*$t((We-1.6)*34)*li(1,(We-1.6)*2):0)}if(Mt(1.45)&&Bi(),Mt(2.5)){Xe.getWorldPosition(ea),zt.burst(ea.clone(),40,8),yu(),Br(),Re.show(be()),Re.pop(ue.id);let vt=Ss.findIndex(At=>At.id===ue.id);Jt("prize").firstElementChild.style.backgroundPosition=`${vt%7*100/6}% ${$r(vt/7)*100}%`,Jt("prize").className="on"}Mt(2.7)&&as(),We>5.4&&(Jt("prize").className="",p.gift=null)}function Ut(E,Z){Wt(p.count+1),Mn(1),$l(p.count-1),E.gone=!0,Xt(Z,7,3),p.count>=gu&&!p.gift?at():p.count%10===0&&(p.party=2.2,Br(),Xt(Z,26,6))}function Xt(E,Z,ue){for(let De of ft){if(!Z)break;if(De.t<De.life)continue;Z--;let We=ti()*6.283,ct=ti();De.t=0,De.life=.6+ti()*.5,De.x=E.x,De.y=E.y,De.z=E.z,De.vx=ji(We)*ue*ct,De.vz=$t(We)*ue*ct-p.speed*p.f*.8,De.vy=2+ti()*ue,De.size=.12+ti()*.14}}let Fe=()=>{let E=null,Z=1,ue=Rs(),De=n.aspect;for(let We of ze){if(We.gone||We.fly>=0||We.drop<1||!ae(We))continue;let ct=Ae(We),Mt=It(We),vt=et(We);if(ct>(v.S.mist?40:62)||ct<-9||(ue.set(vt,We.y+Ul(vt,-Mt,n.position),-Mt).project(n),ue.z>1||rn(ue.x)>1.1))continue;let At=lc(n.position.x-vt,n.position.z+Mt),kt=.6/(At*.4245),Pn=lc((ue.x-wt.x)*De,ue.y-wt.y)/$n(.17,kt*1.7);Pn<Z&&(Z=Pn,E=We)}return E},qe=null,I="remote",H=E=>{yn()||(I="remote",wt.x=E.clientX/innerWidth*2-1,wt.y=1-E.clientY/innerHeight*2,wt.seen=wt.steer=!0,Oe.l=Oe.r=0)},ce=window.PointerEvent?"pointer":"mouse";addEventListener(ce+"move",H,{passive:!0}),addEventListener(ce+"down",E=>{H(E),fo(),!(mn.S.on||p.paused||yn())&&(E.target.closest&&E.target.closest("button")||un.press(!0)||Ue("pointer"))});let q={t:-1,kind:3,land:9,got:!1},de=.9,tt=1.55;function Ue(E){if(!(p.mode==="title"||p.stage!=="go"||p.paused||mn.S.on||p.tapBy!==E&&p.time-p.tapped<.3)&&(p.tapped=p.time,p.tapBy=E,!(mt.robot&&!se&&(p.mode!=="collect"||E==="driver")&&(Hm()||E==="driver")))){if(p.mode==="both"&&!xe.player&&xe.press++,un.feed(Lu)){p.grab=.35,p.target=null;return}if(E==="pointer"&&p.mode==="collect"){let Z=Fe();if(Z&&!Me(Z)){$e(Z);return}}q.t<0&&(q.t=0,q.got=!1,q.long=de,q.kind=(q.kind+1)%4,Ha(),zt.count("jump"))}}let Je=1.5,nt=()=>ze.some(E=>!E.gone&&ae(E)&&E.fly<0&&Ae(E)<-5&&Ae(E)>-170),_t=()=>p.mode!=="title"&&p.stage==="go"&&!p.paused&&!(p.turn>0)&&p.y<.2&&p.run<ri-58&&!un.cutting&&!un.tied&&(p.f<0||p.run>14),Ot=()=>{p.turn>0||(p.asked=1.6,Yt())},Yt=()=>{if(_t()){let E=p.f>0;p.asked=0,Et(),p.roam=E&&!nt()?7:0}};function Et(){_t()&&(p.turn=Je,p.from0=p.spin,p.swing=p.o*p.f>0?1:-1,wt.steer=!1,wt.x=0,lm(),zt.count("turn"))}Jt("bot").onclick=()=>{Ue("driver"),Jt("bot").blur()},Jt("turn").onclick=()=>{Ot(),Jt("turn").blur()};let Kt="",cn=()=>{Jt("about").textContent=p.next?`next drive: ${{fog:"fog",rain:"rain",storm:"thunderstorm",ride:"dinosaur ride",wind:"windy",snow:"snow"}[p.next]}`:Kt};Jt("corner").onclick=()=>{if(p.mode!=="title"||bn)return;let E=[null,"fog","rain","storm","ride",...p.place===3?["wind","snow"]:[]];p.next=E[(E.indexOf(p.next||null)+1)%E.length],fo(),cr(),cn();let Z=p.next==="ride"||mt.ride===0;Z!==se&&(Be(Z),p.riding=Z)};let fn=()=>{let E=p.mode!=="title"&&te.on;Jt("tip").className=E?"on":"",p.tip=E?8:0},bn=!1,Dn=(E,Z)=>{bn||(bn=!0,Z||(fo(),cr(),E!=="title"&&Ft()),Jt("wipe").className="on",setTimeout(()=>{typeof E=="function"?E():Qt(E),setTimeout(()=>{Jt("wipe").className="",bn=!1},90)},230))},Ft=()=>{try{if(!document.fullscreenElement){let E=document.documentElement.requestFullscreen();E&&E.catch(()=>{})}}catch{}};Jt("drive").onclick=()=>Dn("drive"),Jt("collect").onclick=()=>Dn("collect"),Jt("both").onclick=()=>Dn("both"),Jt("build").onclick=Jt("me").onclick=()=>Dn(()=>mn.open(p.mode==="drive"?1:0)),Jt("home").onclick=()=>Dn("title"),Jt("again").onclick=()=>{un.choosing?Dn(p.mode):un.poke()},Jt("next").onclick=()=>{if(!un.choosing||bn){un.poke();return}cr(),un.dive(),Jt("next").blur()},b.forEach((E,Z)=>{Jt("to"+Z).onclick=()=>{Z===p.place?(fo(),as(),p.party=1.2):Dn(()=>{mt.place=Z,mt.found=$n(mt.found,Z),kr(),Qt("title")})}}),Jt("pads").onclick=()=>{fo(),cr(),setTimeout(()=>{location.href=`pads.html?v=${26}`},150)};let mi={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]},Sn=()=>mn.S.on||p.paused||p.mode==="title"||p.stage==="end",jt=()=>{gd(!1,0),Jl(0),Kl(0),Ql(0)},en=E=>{E===!!p.paused||E&&(bn||mn.S.on||p.mode==="title"||p.stage==="end")||(p.paused=E,document.body.classList.toggle("paused",E),E?(jt(),Oe.l=Oe.r=0):(wt.seen=!1,document.activeElement&&document.activeElement.blur()),cr())};Jt("onward").onclick=()=>en(!1),Jt("home3").onclick=()=>Dn("title"),Jt("halt").onclick=()=>en(!0),Jt("me3").onclick=Jt("me").onclick,addEventListener("keydown",E=>{if(yn()){E.preventDefault();return}let Z=mi[E.key];if(E.key==="Enter"&&!Sn()&&!(document.activeElement&&document.activeElement.closest("button"))&&!E.repeat){E.preventDefault(),un.press(!1)||Ue("key");return}if(Z){if(Z[1]>0&&!Sn()&&!E.repeat&&!(te.on&&rn(te.y)>.3)&&Ot(),E.preventDefault(),Sn()){I="pad",E.repeat||Y(...Z);return}Z[0]&&(Z[0]<0?Oe.l=1:Oe.r=1,E.repeat||un.pick(Z[0]))}});function Y(E,Z){let ue=document.activeElement,De=[...document.querySelectorAll("button")].filter(kt=>kt.offsetWidth&&getComputedStyle(kt).visibility!=="hidden"),We=kt=>{let Pn=kt.getBoundingClientRect();return[Pn.left+Pn.width/2,Pn.top+Pn.height/2]};if(!De.includes(ue)){(mn.S.on?Jt("shelf").firstChild:p.paused?Jt("onward"):p.stage==="end"?Jt("next"):E>0?Jt("collect"):Jt("drive")).focus({focusVisible:!0});return}let[ct,Mt]=We(ue),vt=null,At=1e9;for(let kt of De){if(kt===ue)continue;let[Pn,Ri]=We(kt),an=(Pn-ct)*E+(Ri-Mt)*Z,Qn=rn((Pn-ct)*Z)+rn((Ri-Mt)*E);if(an<8||Qn>an*2.2)continue;let Cs=an*(Qn<(E?ue.offsetHeight:ue.offsetWidth)*.4?.4:1)+Qn*1.8;Cs<At&&(At=Cs,vt=kt)}vt&&(vt.focus({focusVisible:!0}),po())}let te={x:0,y:0,tilt:0,on:!1,down:!1,side:0,wait:0,back:!1,again:0,lead:null,gone:0,two:!1,at:-1e9,pull:0},ee=()=>{let E=document.activeElement&&document.activeElement.closest("button");return E&&E.offsetWidth&&getComputedStyle(E).visibility!=="hidden"?E:null},ie=!1,ke=()=>{let E=I==="pad"&&Sn();if(E!==ie&&(ie=E,document.documentElement.classList.toggle("steer",E)),E&&!bn&&!ee()){let Z=mn.S.on?Jt("shelf").firstChild:p.paused?Jt("onward"):p.stage==="end"?Jt("next"):Jt("drive");Z&&Z.focus({focusVisible:!0})}};function rt(E){if(ke(),(te.wait-=E)>0)return;let Z=[],ue=p.mode!=="title"&&!mn.S.on,De=0,We=0,ct=!1,Mt=!1;try{for(let an of navigator.getGamepads?navigator.getGamepads():[])if(an&&an.connected&&an.axes.length>1&&an.buttons.length){let Qn=dr=>!!(an.buttons[dr]&&an.buttons[dr].pressed),Cs=(Qn(15)?1:0)-(Qn(14)?1:0)||an.axes[0],xi=(Qn(13)?1:0)-(Qn(12)?1:0)||an.axes[1];Z.push({q:an,i:an.index,x:Cs,y:xi,push:Qn(0)||Qn(1)||Qn(2)||Qn(3),back:Qn(8)||Qn(9)||Qn(16)||Qn(17)||Qn(4)&&Qn(5)})}}catch{Z.length=0}!!Z.length!==te.on&&(te.on=!!Z.length,document.documentElement.classList.toggle("pad",te.on),fn(),p.mode==="title"&&xe.fresh(te.on)),Z.length>1!==te.two&&(te.two=Z.length>1,document.documentElement.classList.toggle("duo",te.two)),te.lead!==null&&!Z.some(an=>an.i===te.lead)?(te.gone+=E)>15&&(te.lead=xe.pad=null,xe.player=!1):te.gone=0;for(let an of Z){let Qn=an.push||rn(an.x)>.5||rn(an.y)>.5;Qn&&(te.at=performance.now()),(ue?te.lead===null&&Qn&&an.i!==xe.pad:an.push)&&(te.lead=an.i)}let vt=null;for(let an of Z){if(ue&&te.lead!==null&&an.i!==te.lead&&(Z.length>1||an.i===xe.pad)){vt=vt||an;continue}rn(an.x)>rn(De)&&(De=an.x),rn(an.y)>rn(We)&&(We=an.y),ct=ct||an.push,Mt=Mt||an.back}if(Zt(vt),!Z.length){te.wait=.5,te.x=te.y=0;return}te.y=We;let At=I==="pad";(ct||Mt||rn(De)>.5||rn(We)>.5)&&(I="pad"),te.x=rn(De)<.15?0:(De-.15*Math.sign(De))/.85;let kt=rn(We)>rn(De)&&rn(We)>.6?Math.sign(We):0,Pn=kt?0:De>.6?1:De<-.6?-1:0,Ri=(Pn||kt)&&(Pn!==te.side||kt!==te.tilt);if(Ri?te.again=.45:(Pn||kt)&&Sn()&&(te.again-=E)<=0&&(te.again=.17,Ri=!0),Ri&&(Sn()?At&&ee()&&Y(Pn,kt):Pn&&p.stage!=="go"&&un.pick(Pn)),te.side=Pn,te.tilt=kt,We>.5&&We>rn(De)*.85&&!Sn()){let an=te.pull;te.pull+=E,an<.13&&te.pull>=.13&&Ot()}else We<.35&&(te.pull=0);if(ct&&!te.down)if(fo(),Sn()){let an=ee();an&&ie&&an.click()}else un.press(!1)||Ue("pad");te.down=ct,Mt&&!te.back&&(mn.S.on?Jt("done").click():p.stage==="end"?Dn("title"):en(!p.paused)),te.back=Mt,ke()}let Ee=!1,xt=0;function Zt(E){if(!E){xe.x=xe.y=0,xt=0;return}let[Z,ue]=[0,1].map(Mt=>{let vt=Mt?E.y:E.x,At=E.q.axes[Mt+2]||0,kt=rn(At)>rn(vt)?At:vt;return rn(kt)<.18?0:Bn(kt*1.15,-1,1)}),De=0,We=0;if(E.q.buttons.forEach((Mt,vt)=>{vt>11&&vt<16||Mt&&(Mt.pressed||Mt.value>.4)&&(De|=1<<vt,xt&1<<vt||(We=1))}),xt=De,p.paused||bn){xe.x=xe.y=0;return}if(xe.x=Z,xe.y=ue,!We&&rn(Z)<.5&&rn(ue)<.5)return;fo(),xe.pad=E.i;let ct=xe.on;!ct&&p.stage!=="go"||(xe.player=!0,ct?xe.press=li(2,xe.press+We):(Ee=!0,Ye(p.run+45),xe.join()))}let yn=()=>te.two&&p.mode!=="title"&&!mn.S.on&&performance.now()-te.at<1500;Jt("swap").onclick=()=>{let E=[...navigator.getGamepads()].filter(Z=>Z&&Z.connected&&Z.index!==te.lead);E.length&&(xe.pad=te.lead,te.lead=E[0].index,xe.on&&(xe.player=!0)),en(!1)},addEventListener("keyup",E=>{E.key==="ArrowLeft"&&(Oe.l=0),E.key==="ArrowRight"&&(Oe.r=0)}),addEventListener("contextmenu",E=>E.preventDefault());let vn=[720,810,900,1080],Hn=[24,25,30,48,50,60,72,75,90,100,120,144,165],Gn=+new URLSearchParams(location.search).get("q")||0,oi=!1,on={size:vn.length-1,good:0,need:4,wait:30,hold:0,slow:0,sum:0,trial:null,n:0,t0:0,last:0,low:0,skip:2,fps:0,hz:60,work:0,gaps:[],fresh(){this.low=0,this.skip=2,this.slow=this.sum=0,this.trial&&(this.size=this.trial.from,this.trial=null,In())},to(E){this.size=E,this.slow=this.sum=this.good=0,this.skip=1,In()},tick(E,Z=0){if(!this.t0){this.t0=this.last=E;return}this.gaps.push(E-this.last),this.last=E,this.work+=Z,this.n++;let ue=E-this.t0;if(ue<1e3)return;this.fps=this.n*1e3/ue;let De=this.work/this.n,We=this.gaps.sort((vt,At)=>vt-At),ct=1e3/We[$r(We.length*.25)],Mt=Hn.find(vt=>rn(vt-ct)<vt*.03);this.hz=Mt||Math.round(ct),this.n=0,this.t0=E,this.work=0,this.gaps.length=0,this.skip>0?this.skip--:((!this.low||this.fps<this.low)&&(this.low=this.fps),!Gn&&!oi&&this.judge(this.fps)),Jt("stats").textContent=`${Math.round(this.fps)} fps${this.low?` \xB7 lowest ${Math.round(this.low)}`:""} \xB7 ${i.height}p \xB7 screen ${this.hz} \xB7 work ${De.toFixed(1)} \xB7 v${26}`},judge(E){this.hold--;let Z=this.hz>=48&&this.hz<60?this.hz:60;if(this.trial){let ue=this.trial;if(ue.sum+=E,++ue.n<2)return;this.trial=null,ue.sum/2>ue.before+2.5?(this.need=li(90,this.need*4),this.good=0):(this.hold=this.wait,this.wait=li(600,this.wait*4),this.to(ue.from))}else E<Z*.9?(this.good=0,this.sum+=E,++this.slow>=2&&this.size>0&&this.hold<=0&&(this.trial={from:this.size,before:this.sum/this.slow,n:0,sum:0},this.to($n(0,this.size-(this.size===vn.length-1?2:1))))):(this.slow=this.sum=0,E>Z*.95&&++this.good>=this.need&&this.size<vn.length-1&&this.to(this.size+1))}};function In(){let E=innerWidth/innerHeight,Z=Math.round(innerHeight*(devicePixelRatio||1)),ue=Gn||li(oi?1440:vn[on.size],Z);e.setSize(Math.round(ue*E),ue,!1),n.aspect=E,n.fov=E<1.4?62:46,n.updateProjectionMatrix()}addEventListener("resize",In),In(),document.addEventListener("visibilitychange",()=>{em(document.hidden),on.n=0,on.t0=0,on.work=0,on.gaps.length=0,on.skip=2});let mn=cy({kit:f,near:{get:(E,Z,ue)=>(k||f).get(E,Z,ue)},blob:ot,shadowMap:m,ute:u,paint:R,toys:Re,worn:be,onCoins:()=>Mn(0),onDone:()=>Dn(()=>{let E=mn.S.hatWas,Z=mt.looks[0];mn.close(),oi=!1,gi&&(gi.dispose(),gi=null),on.fresh(),In(),Lt();let ue=Z.hat+Z.dye;((p.mode==="title"||!p.lost)&&(p.hat==="mine"||!p.hat)||ue!==E)&&(p.hat=d.mine?"mine":null,p.lost=!1,un.skipShop()),Wt(p.count,!0),se!==p.riding&&Be(p.riding),p.paused&&(el(1e-4),jt()),wt.seen=!1,Oe.l=Oe.r=0,qd=performance.now()})}),gi=null,Jr=new dt(new di(2,2),new Ei({depthTest:!1,depthWrite:!1,uniforms:{map:{value:null}},vertexShader:"varying vec2 p; void main(){ p = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:"uniform sampler2D map; varying vec2 p; void main(){ gl_FragColor = vec4(texture2D(map, p).rgb, 1.0); }"}));Jr.frustumCulled=!1,mn.paint=()=>{let E=i.width,Z=i.height;gi?(gi.width!==E||gi.height!==Z)&&gi.setSize(E,Z):(gi=new ds(E,Z,{samples:4,minFilter:ai,magFilter:ai}),e.properties.get(gi).__useRenderToTexture=!1),e.setRenderTarget(gi),e.render(mn.scene,mn.camera),e.setRenderTarget(null),Jr.material.uniforms.map.value=gi.texture,e.render(Jr,mn.camera)};let yo=mn.open;mn.open=E=>{mn.S.hatWas=mt.looks[0].hat+mt.looks[0].dye,jt(),v.clear(),Pt.uHeave.value.set(0,0,0,0),Pt.uHills.value.set(0,0),Pt.uDusk.value.set(...my),Pt.uSunDir.value.copy(su),Te(),se&&Be(!1),Ce.visible=st.visible=!1,yo(E),oi=!0,on.fresh(),In()};let un=Yx({scene:t,M:w,geo:d,bigShadow:g,greenShadow:h,wildShadow:x,farmShadow:y,blob:ot,G:p,ptr:wt,camera:n,act:zt}),gy=new En,xy=new ui,km=new ui,yy=new ts,ea=Rs(),vy=Rs(),Lu=Rs(),Vi=Rs(),_y=Rs(0,-1,0),xs=Rs(),Bm=Rs(),zm=Rs(),Tn=Rs(),ta=(E,Z,ue,De,We,ct,Mt,vt,At=0,kt=0,Pn=0)=>{E.setMatrixAt(Z,gy.compose(ea.set(ue,De,We),xy.setFromEuler(yy.set(At,kt,Pn)),vy.set(ct,Mt,vt)))},hs=E=>(E=Bn(E,0,1),E*E*(3-2*E)),by=E=>{let Z=Bn((E-.6)/.2,0,1),ue=$t(Z*fi);return{along:hs(E/.46),y:E<.3?5.7*$t(E/.3*fi/2):E<.6?On(5.7,2.3,((E-.3)/.3)**2):E<.8?2.3+.1*$t(Z*38)*ue:On(2.3,-5.2,((E-.8)/.2)**2),pitch:E<.14?.5*hs(E/.14):On(.5,-fi/2,hs((E-.14)/.38)),roll:.13*$t(Z*32)*ue}},Du=E=>{let Z=(ue,De,We)=>E>ue-De&&E<ue+We;return E>ri-62||p.place===3&&(Z(ar,24,4)||Z(Yi,28,14)||Fo.some(ue=>ue.lane===ht.lane&&Z(ue.at,38,10)))||p.lost&&nc(p).some(ue=>Z(ue.at,34,6))},cc=()=>!!mt.robot&&!se&&!_e.up&&_e.wind>=1&&p.mode!=="title"&&p.stage==="go"&&!(p.turn>0)&&!un.cutting&&!un.tied&&!p.fly&&p.y<.3&&p.run>6&&[0,15,30,45].every(E=>!Du(p.run+E*p.f));function Nu(E=1.25){oe(!0),Object.assign(_e,{to:1,k:0,rate:E,wind:0,left:p.mode==="collect"?8:14,clicks:0}),p.stage==="go"&&(p.vy=2.8,p.y=$n(p.y,.01)),Td(!0),zt.count("robot"),pt.visible&&(zt.wool(!1),zt.puffs(u.position,12)),u.getWorldPosition(Tn),zt.burst(Tn.setY(Tn.y+1.4).clone(),22,6)}let Uu=(E=.95)=>{_e.to&&(_e.to=0,_e.rate=E,Td(!1))},Sy=()=>p.place===2?V0.some(E=>{let Z=rn(E-p.s)%ln;return li(Z,ln-Z)<17}):p.place===3&&ht.lane===1&&rn(Ti.at-p.run)<24,Vd=E=>{p.y>.02||(p.vy=Sy()?li(E,4.6):E,p.y=.01,as(),zt.count("bound"))};function My(){J.land(1),_e.quake=1,mm(),zt.puffs(Tn.set(pn(p.s)+p.o,0,-p.s-.5),12);for(let E of ze)!E.gone&&E.fly<0&&E.pay<0&&E.drop>=1&&ae(E)&&!Me(E)&&Ae(E)>-7&&Ae(E)<13&&$e(E,!0)}function Hm(){return _e.up?(_e.to&&_e.k>.85&&!(p.turn>0)&&Vd(9.4),!0):cc()?(Nu(),mt.robot<2&&(mt.robot=2,kr()),!0):(_e.wiggle=.5,!1)}function wy(E){if(_e.show>=0)Ay(E);else if(_e.up){let Z=Xa(p).find(ue=>(ue.at-p.run)*p.f>-12&&(ue.at-p.run)*p.f<44);if(_e.to&&_e.k>=1&&(_e.left-=E,_e.left<=0&&p.y<=0&&!Z&&!(p.turn>0)&&Uu()),_e.to&&(Du(p.run)||p.stage!=="go")&&Uu(.8),_e.to&&_e.k>.9&&p.y<=0&&!(p.turn>0)){let ue=Z?(Z.at-p.run)*p.f:99;if(ue<12.5&&ue>-9.5){let De=(ue+12.5)/15.5;ue<9&&(Zl(),zt.puffs(Tn.set(pn(p.s)+p.o,0,-p.s),6)),Vd($n(5,8.5*De)),_e.dash=De,p.speed=$n(p.speed,15.5),zt.count("river")}else p.place===1&&co.some(De=>(De.at-p.run)*p.f<6.5&&(De.at-p.run)*p.f>2)&&Vd(9.4)}}else if(mt.robot&&p.mode!=="title"&&!se&&p.stage==="go"){if(_e.wind<1&&p.speed>1){let Z=$r(_e.wind*12);_e.wind=li(1,_e.wind+E/(p.mode==="collect"?20:9)),$r(_e.wind*12)>Z&&(_e.turnTo=(_e.turnTo||0)-fi/3),_e.wind>=1&&($l(7),Qe.getWorldPosition(Tn),zt.burst(Tn.clone(),8,3))}if(p.mode==="collect"&&(_e.think=(_e.think||0)-E)<=0){_e.think=.4;let Z=Xa(p)[1],ue=Z?Z.at-p.run:0;p.f>0&&cc()&&(ue>44&&ue<58||!(ue>-10&&ue<260)&&[0,12,24,36,48,60,72].every(De=>!Du(p.run+De)&&!un.busy(p.run+De,ht.lane)))&&Nu()}}_e.up&&(_e.k=Bn(_e.k+(_e.to?E:-E)/_e.rate,0,1),!_e.to&&_e.k<=0&&oe(!1)),_e.fiveT=$n(0,_e.fiveT-E),_e.wiggle=$n(0,_e.wiggle-E),Qe.visible=!!mt.robot&&!bt.visible&&!_e.up,_e.spin+=((_e.turnTo||0)-_e.spin)*gs(14,E),_e.up&&_e.to&&_e.show<0&&(_e.turnTo=(_e.turnTo||0)+E*2.4),Qe.rotation.z=_e.spin+.4*_e.wiggle*$t(p.time*40)}function Ey(E,Z,ue,De){if(!_e.up)return;let We=un.friend,ct=0;We&&(ct=Bn(Ka(-(We.x-u.position.x),-(We.z-u.position.z)),-1,1)),J.step(E,Z,{k:_e.k,speed:De>=0?0:p.speed,steer:p.steer,lean:p.lean,up:ue,party:p.party>0&&(p.stage!=="go"||p.speed<1),five:_e.fiveT>0?_e.five:0,face:_e.face,look:ct,spin:_e.spin,roll:p.wheel,still:p.speed<.6})&&(_e.foot=!_e.foot,gm(_e.foot))}let na=2.5,Wd=4.3,Gd=6.3,Ty=9.2;function Ay(E){let Z=_e.show;_e.show+=E;let ue=_e.show,De=At=>Z<At&&ue>=At,We=ri-p.run,ct=pn(p.s+We),Mt=-(p.s+We),vt=Dr(ct,Mt);if(se){bt.visible=ue>.4&&ue<3.4;let At=hs((ue-.4)/.9),kt=hs((ue-1.7)/1);zt.mateHead(Tn),bt.position.set(On(ct,Tn.x,kt),On(vt+On(1.6,5.8,At),Tn.y+2.4,kt),On(Mt,Tn.z,kt)),bt.rotation.set(0,ue*5,0),bt.scale.setScalar(1.5*At),De(.45)&&yu(),De(3.4)&&(zt.burst(bt.position.clone(),40,8),Br(),zt.party(3),_e.show=-1);return}if(bt.visible=ue>.4&&ue<na,bt.visible){let At=hs((ue-.4)/.8),kt=hs((ue-1.3)/(na-1.3)),Pn=kt*kt;Qe.getWorldPosition(Tn),bt.position.set(On(ct,Tn.x,kt)+2.6*$t(kt*fi),On(vt+On(1.6,5.4,At),Tn.y,Pn)+1.8*$t(kt*fi),On(Mt,Tn.z+1.4*$t(kt*fi),kt)),bt.rotation.set(0,(1-kt)*ue*6,0),bt.scale.setScalar(On(2.1*At+.01,Ud,Pn))}De(.45)&&yu(),De(na)&&(Bi(),cr(),_e.turnTo=_e.spin=0,p.vy=1.6,p.y=$n(p.y,.01),Qe.getWorldPosition(Tn),zt.burst(Tn.clone(),14,4));for(let At=0;At<6;At++)De(na+.25+At*.27)&&(dm(At),_e.turnTo-=fi*.72,_e.quake=.3+At*.08);if(ue>na&&ue<Wd&&!_e.up?uc=.05*((ue-na)/(Wd-na)):uc=0,De(Wd)&&(Nu(1.9),_e.turnTo=0),De(Gd-.4)){let At=n.position.x-u.position.x,kt=n.position.z-u.position.z;_e.face=Ka(-At,-kt)+p.yaw}De(Gd)&&(pm(),_e.quake=.5),De(Gd+.55)&&(zt.party(1e3),Br(),u.getWorldPosition(Tn),zt.burst(Tn.setY(Tn.y+5).clone(),40,8))}let uc=0;function el(E){p.time+=E,Pt.uTime.value=p.time,rt(E),wy(E);let Z=p.mode!=="title",ue=p.mode==="drive"||p.mode==="both",De=un.leap(),We=p.mode==="drive"?13:p.mode==="both"?10:p.mode==="collect"?8.5:8;p.slowT=$n(0,p.slowT-E),p.shock=$n(0,p.shock-E),p.wet&&!_e.up&&(We=li(We,8.5)),p.slowT>0&&(We=li(We,p.slowV));let ct=We;Z&&(We=un.speed(We)),_e.dash>0&&(_e.dash-=E,We=$n(We,15.5));let Mt=p.turn>0;Mt&&(We=li(We,4.2)),p.speed+=(We-p.speed)*gs(p.slowT>0||We<ct?7:1.7,E),We===0&&p.speed<.05&&(p.speed=0),p.bump>0&&(p.speed=0,p.bump=p.bump<.6?0:p.bump*ja(-4.6*E),p.bump||(p.nose=0)),De>=0&&(p.speed=0);let vt=De>=0?by(De):null;vt?p.from||(p.from={o:p.o,run:p.run}):p.from=null,vt&&(p.vo=0,p.o=On(p.from.o,0,vt.along));let At=1.2*$t(p.time*.5),kt=null;ue&&((Oe.l||Oe.r)&&p.stage==="go"&&(wt.x=Bn(wt.x+(Oe.r-Oe.l)*E*1.4,-.75,.75),wt.seen=wt.steer=!0),te.x?(kt=p.f*Math.sign(te.x)*Math.pow(rn(te.x),1.4),At=p.o+kt*3,wt.steer=!1):wt.seen&&wt.steer!==!1?At=p.f*wt.x*n.aspect*.4245*10.5/(1-Q):(At=te.on?p.o:0,te.on&&(kt=0)),At=Bn(At,-un.edge(-1),un.edge(1)));let Pn=At;Z&&(At=un.drift(At));let Ri=ue&&p.stage==="go"&&At===Pn,an=Math.sign(p.vo),Qn=Z&&Ri?v.slip:0,Cs=an&&p.o*an>un.edge(an)-.6?1:1-.62*Qn,xi;if(Ri&&kt!==null){let ne=Bn(kt*6.5,(-un.edge(-1)-p.o)*3,(un.edge(1)-p.o)*3);xi=(ne-p.vo)*(rn(ne)<rn(p.vo)?8:5)*Cs,p.skid=ne-p.vo}else{let ne=Ri?4.4:ue&&p.stage==="go"?6.5:2.4,nn=(At-p.o)*ne/2;xi=((Ri?Bn(nn,-7.5,7.5):nn)-p.vo)*2*ne*Cs,p.skid=Bn(nn,-7.5,7.5)-p.vo}let dr=p.f;Mt&&(p.turn=$n(0,p.turn-E),p.spin=p.from0+p.swing*fi*hs(1-p.turn/Je),dr=ji(p.spin),p.f=dr<0?-1:1,xi=0,p.skid=0,p.vo=-$t(p.spin)*p.speed,At=p.o,!p.turn&&rn(p.spin)>4&&(p.look-=p.spin,p.spin=0)),p.asked>0&&(p.asked-=E,Yt()),p.look+=(p.spin-p.look)*gs(Mt?3.2:4.5,E),p.back=Z&&ji(p.look)<0,p.f<0&&!Mt&&(p.run<14||!ze.some(ne=>!ne.gone&&ae(ne)&&Ae(ne)>-3&&Ae(ne)<170)&&!((p.roam-=E)>0))?(p.done1=(p.done1||0)+E)>.35&&(p.done1=0,Et()):p.done1=0,p.drift+=(Bn(p.skid*p.f*.055,-.26,.26)*Qn-p.drift)*gs(6,E),p.vo=Bn(p.vo+xi*E,-11,11),p.stage==="go"||De>=0?p.o+=p.vo*E:p.vo=0;{let ne=(p.speed*dr-p.bump*p.f)*E;p.s+=ne,p.run+=ne}let Ym=p.s>ln?1:p.s<0?-1:0;if(Ym){let ne=Ym*ln;p.s-=ne,Z||(p.run-=ne);for(let nn of ze)nn.from&&(nn.from.z+=ne),nn.to&&(nn.to.z+=ne);for(let nn of[it,ft,lt])for(let kn of nn)kn.z+=ne;un.shift(ne)}Tt(E),(p.y>0||p.vy>0)&&(p.vy-=17*E,p.y+=p.vy*E,p.y<=0&&(p.y=0,_e.up&&p.vy<-5?(p.vy=0,My()):p.vy<-2.4?(p.vy*=-.38,p.y=.01,Bi(),rn(p.o)<Fn&&!p.wet&&zt.puffs(Tn.set(pn(p.s)+p.o,0,-p.s+1),5)):p.vy=0));let $m=rs(p.s),pr=pn(p.s)+p.o,mr=-p.s,Cy=Ka($m*$n(p.speed,1)+(Mt?0:p.f*p.vo),$n(p.speed,1));p.yaw+=(Cy-p.yaw)*gs(16,E),p.steer+=((Mt?-.55*p.swing:Bn(p.f*(At-p.o)*.16+(rs(p.s+6*p.f)-$m)*1.2,-.55,.55))-p.steer)*gs(18,E),p.lean+=((Mt?.08*p.swing*$t(fi*p.turn/Je):Bn(-xi*p.f*.0016,-.09,.09))-p.lean)*gs(9,E);let Jm=rn(p.o)<Fn-.6,Xd=Jm?.012:.03,qn=p.time,gr=vt?null:p.fly,hc=vt?vt.y+p.high*vt.along:p.y+(gr?gr.y+(gr.z?Dr(pr,mr)-Dr(pr,mr+gr.z):0):0),Fu=vt?mr-vt.along*(ri-1.5-p.from.run):mr+(gr?gr.z:0),Ou=vt?On(pr,pn(p.s+ri-p.run),vt.along):pr;u.visible=De<1,p.whirl=$n(0,p.whirl-E);let tl=(p.spin-p.yaw-p.drift+4*fi*(p.whirl>0?hs(1-p.whirl/1.5):0))*(vt?1-vt.along:1);F(Ou,Fu,tl,vt?1-vt.along:gr&&gr.on?0:1,E),u.position.set(Ou,hc+N.y,Fu),vt?u.rotation.set(vt.pitch,tl,vt.roll,"YXZ"):(p.tilt+=((p.y>.02?p.nose:0)-p.tilt)*gs(11,E),u.rotation.set(Bn(p.vy*.02,-.12,.12)+p.tilt+(p.tall?0:N.pitch),tl,p.tall?0:N.roll,"YXZ")),Ge.position.set(Ou-Cn[0]*hc*.6,.055,Fu-Cn[2]*hc*.6),Ge.rotation.y=Ce.rotation.y=tl-(ji(p.spin)<0?fi:0),Ce.position.copy(Ge.position),st.position.copy(Ge.position),st.rotation.y=Ce.rotation.y+_e.face,st.visible=De<.36&&_e.k>.4,st.scale.setScalar(Bn(_e.k*1.4-.4,.1,1)),Ge.visible=De<.36&&!se&&_e.k<=.4&&!(gr&&gr.on),Ce.visible=De<.36&&se,pt.t<1.5&&(pt.t+=E,pt.scale.setScalar($n(.4,1-ja(-pt.t*5)*ji(pt.t*16)*.5)));let Yd=li(1,p.speed/6),Iy=Xd*($t(qn*21)+$t(qn*33.7))*Yd+.006*$t(qn*40)+.012;for(let ne of P)ne.shell.rotation.set(Xd*.35*$t(qn*17)*Yd,0,-p.lean+Xd*.4*$t(qn*13.3)*Yd),ne.shell.position.y=Iy+.9*rn(ne.shell.rotation.z)+1.7*rn(ne.shell.rotation.x);if(uc)for(let ne of P)ne.shell.rotation.z+=uc*$t(qn*47);if(P[0].g.position.z=-p.gap,P[1].g.position.z=p.gap*.85,P[0].g.rotation.x=Bn(p.gap,-.2,1.3)*.14,P[1].g.rotation.x=-Bn(p.gap,-.2,1.3)*.12,u.scale.z=p.gap<0?1+p.gap:1,p.wheel-=p.speed*E/.52,X.forEach((ne,nn)=>{ne.w.rotation.x=p.wheel,ne.hub.rotation.y=nn<2?-p.steer:0}),se){let ne=un.friend,nn=null;if(ne){let kn=Ka(-(ne.x-Ou),-(ne.z-Fu));nn=Bn(Ka($t(kn-tl),ji(kn-tl)),-1.25,1.25)}U.root.rotation.z=-p.lean*1.2,U.root.position.y=vt?-.9*vt.along:0,U.step(E,qn,{speed:p.speed,steer:p.steer,up:hc,shock:p.shock>0,party:p.party>0,look:nn,dive:vt?vt.along:0,low:!Z})&&Z&&im(p.foot=!p.foot),!p.rode&&p.run>240&&Z&&(p.rode=!0,mt.ride=Q0(),kr())}else _e.up||Re.step(E,qn,p.speed,p.steer,Bn(-p.face,-1.2,1.2));Ey(E,qn,vt?0:hc,De),yt(E,qn),p.tip>0&&(p.tip-=E)<=0&&(Jt("tip").className="");let nl=p.grab>0&&p.target?p.target:null,Zm=1e9;if(!nl&&Z)for(let ne of ze){let nn=Ae(ne);!ne.gone&&!ne.low&&ae(ne)&&ne.fly<0&&ne.pay<0&&ne.drop>=1&&nn>-2&&nn<26&&nn<Zm&&(Zm=nn,nl=ne)}p.grab=$n(0,p.grab-E),p.party=$n(0,p.party-E),u.updateMatrixWorld();let il=.35*$t(qn*.6),ku=0,fc=0,Py=0;if(nl){let ne=It(nl);Vi.set(et(nl),nl.y,-ne),D.worldToLocal(Vi),il=Bn(Ka(Vi.x,-Vi.z+1.5)*1.15,-1.7,1.7),fc=Bn(1-(lc(Vi.x,Vi.z)-3)/14,.25,1),ku=Bn((Vi.y-1)*.12,0,.5)}p.mode==="title"&&(il=$t(qn*.7)*.5),un.lookAtStall?(il=1.25,ku=.15,fc=0):(p.stage==="chest"||p.stage==="open"||p.stage==="end")&&(il=0,fc=0),p.party>0&&(il=p.party>.5?fi-.35:0),He(p.stage==="shop"),p.hat!==re&&(re=p.hat,O.setHat(p.hat?d[p.hat]:null,p.hat==="mine"?(bs[mt.looks[0].hat]||{}).over:Cx(p.hat).over,p.hat==="mine"?(bs[mt.looks[0].hat]||{}).m:p.hat)),O.sway(qn,p.speed*.5),me.head.rotation.y=Bn(-p.steer*.7,-.4,.4),p.face+=(il-p.face)*gs(p.party?7:8,E),$.rotation.y=-p.face,ge.rotation.set(-ku*.6,0,.05*$t(qn*3)),O.legs.rotation.y=-p.face*.75;let Km=0,ia=0;q.t>=0&&(q.t+=E,ia=li(1,q.t/q.long),Km=(tt+.9*(q.long-de))*(1-Math.pow(rn(2*ia-1),2+2.4*(q.long-de))),ia>=1&&(q.t=-1,q.land=0,Bi())),q.land+=E,(p.party>0||p.stage!=="go")&&(q.land=9);let $d=q.t>=0&&q.kind===1?-2*fi*hs((ia-.12)/.72):0,Ly=q.t>=0&&q.kind===2?2*fi*hs((ia-.08)/.8):0,jm=q.t>=0&&q.kind===3?$t(ia*fi):0,Jd=q.t>=0?-.1*$t(li(1,ia*3)*fi)-.2*jm:q.land<.6?.2*ja(-q.land*7)*ji(q.land*22):0;D.rotation.set($d,Ly,.35*jm*$t(qn*20)),D.scale.set(1+Jd*.5,1-Jd,1+Jd*.5),D.position.x=le[0],D.position.z=le[2]-1*$t($d),D.position.y=le[1]+Km+1*(1-ji($d))+(p.party>0&&q.t<0?rn($t(qn*9))*.28:0)+(se||_e.up?0:$n(0,B.position.y));let Bu=p.grab>0;j.forEach((ne,nn)=>{let kn=nn?1:-1,yi=nn===1;Py=yi,p.shock>0?Vi.set(kn*(.35+.1*$t(qn*30)),1,-.1):q.t>=0?Vi.set(kn*(q.kind===0?1.1:q.kind===3?.25:.45),q.kind===3?.2:1,q.kind===3?-.9:-.1):p.brace?Vi.set(kn*.16,1,.02):p.five===kn?Vi.set(kn*.95,.85+.12*$t(qn*9),-.35):p.hold&&yi?Vi.set(.42+.22*$t(qn*9),1,-.25):p.party>0?Vi.set(kn*(.55+.25*$t(qn*16)),1,.1):p.mode==="title"&&yi?Vi.set(.75+.35*$t(qn*7),1,-.2):yi&&(fc>0||Bu)?Vi.set(.25,On(-.1,.75,Bu?1:fc)+ku,Bu?-1.1:-.75):Vi.set(kn*.85,-.75+.08*$t(qn*5),.15),km.setFromUnitVectors(_y,Vi.normalize()),ne.quaternion.slerp(km,gs(Bu?26:9,E))}),j[1].updateWorldMatrix(!0,!1),Lu.set(0,-.55,0).applyMatrix4(j[1].matrixWorld),qe=p.mode==="collect"&&wt.seen&&p.stage==="go"?Fe():null;let Zd=p.camYaw-p.look,Dy=Mt||rn(p.spin-p.look)>.3,Kd=[0,0,0],zs=0,Qm=0,eg=0;if(ze.forEach(ne=>{if(ne.gone)return;let nn=Ae(ne);if(ne.fly<0&&ne.pay<0&&ne.drop>=1&&(nn>95||nn<(Dy?-95:-12)))return;let kn=It(ne),yi=et(ne),Hs=ne.y+(Me(ne)?3.4*hs(_e.k):0)+.12*$t(qn*2.6+ne.i),Vs=-kn,Ci=1,sl=.55*$t(qn*2.1+ne.i*.8);if(ne.pay>=0){ne.wait-=E,ne.wait<0&&(ne.pay+=E/.55);let Si=li(1,ne.pay);yi=On(ne.from.x,ne.to.x,Si),Hs=On(ne.from.y,ne.to.y,Si)+$t(Si*fi)*1.6,Vs=On(ne.from.z,ne.to.z,Si),Ci=ne.pay>0?.75:0,sl=Si*10,ne.pay>=1&&(ne.pay=-1,ne.gone=!0,Ci=0)}else if(ne.drop<1){ne.wait-=E,ne.wait<0&&(ne.drop=li(1,ne.drop+E/.75));let Si=ne.drop;yi=On(ne.from.x,yi,Si),Vs=On(ne.from.z,Vs,Si),Hs=On(ne.from.y,ne.y,Si)+$t(Si*fi)*3,Ci=ne.wait<0?li(1,Si*8):0,sl=Si*12}else if(ne.fly<0){let Si=q.t>=0&&p.stage==="go",Gu=rn(yi-pr);xe.takes(ne,yi,kn,Hs)?$e(ne,!0,1):ne.low||((Me(ne)?Si&&rn(nn)<3.2&&Gu<4.2:ue&&p.stage==="go"&&rn(nn-.6)<2.3&&Gu<2.7+1.3*_e.k)?$e(ne,!0):Si&&p.mode==="collect"&&!Me(ne)&&ae(ne)&&!q.got&&nn>-3&&nn<10&&(q.got=!0,$e(ne))),ne.big+=((ne===qe?1.4:p.mode==="collect"?1.12:1)-ne.big)*gs(14,E),Ci=p.mode==="title"?0:ne.big*Bn((95-rn(nn))/15,0,1)}if(ne.fly>=0){let Si=ne.by?xe.mouth:Lu,Gu=ne.from.distanceTo(Si);ne.dur=ne.dur&&ne.fly>0?ne.dur:ne.by&&!ne.dur?.13:Bn(Gu*.018,.2,.5),ne.fly+=E/ne.dur;let dc=li(1,ne.fly),qu=dc*dc*(3-2*dc);yi=On(ne.from.x,Si.x,qu),Hs=On(ne.from.y,Si.y+(ne.by?0:.35),qu)+$t(dc*fi)*(ne.by?.3:.8),Vs=On(ne.from.z,Si.z,qu),Ci=On(ne.big,.55,qu),sl=dc*9,ne.by||(p.grab=$n(p.grab,.1),p.target=ne),ne.fly>=1&&(ne.fly=-1,ne.dur=0,ne.by&&xe.ate(),Ut(ne,Si),Ci=0)}nn<0&&Ci>0&&(Ci*=Bn((lc(n.position.x-yi,n.position.y-Hs,n.position.z-Vs)-1.6)/3,0,1));let og=.22*$t(ne.i*2.3),ag=1+.045*$t(ne.i*3.7);if(Ci<.01||ne.gone||zs>=he)return;let zy=zs++,ip=ne.i%3;ne.kind==="loon"?Kd[ip]<6&&ta(Ke[ip],Kd[ip]++,yi,Hs,Vs,Ci,Ci,Ci,.05*$t(qn*1.7+ne.i),sl*.6-Zd,.1*$t(qn*1.3+ne.i*2)):ne.fly<0&&rn(nn)>24?ta(ve,eg++,yi,Hs,Vs,Ci,Ci*ag,Ci,0,-Zd+sl,og):ta(pe,Qm++,yi,Hs,Vs,Ci,Ci*ag,Ci,0,-Zd+sl,og);let lg=Hs/Cn[1];ta(z,zy,yi-Cn[0]*lg,0,Vs-Cn[2]*lg,1.5*Ci,1,1.15*Ci)}),Ke.forEach((ne,nn)=>{ne.count=Kd[nn],ne.instanceMatrix.needsUpdate=!0}),z.count=zs,pe.count=Qm,ve.count=eg,ve.instanceMatrix.needsUpdate=pe.instanceMatrix.needsUpdate=z.instanceMatrix.needsUpdate=!0,xe.step(E,qn),p.puffT-=E,p.puffT<=0&&v.wet>.35&&!p.wet&&p.speed>3&&p.y<.1&&De<0){p.puffT=.11-.07*li(1,rn(p.drift)*4),p.side=!p.side;let ne=p.side?1:-1;zt.drops(Tn.set(pr+ne*1,.12,mr+1.7*p.f),1,.9,!0)}if(p.puffT<=0&&Jm&&!p.wet&&p.speed>1&&p.y<.1&&De<0){p.puffT=(Mt?.14:.34)/p.speed,p.side=!p.side;let ne=it.find(nn=>nn.t>=nn.life);if(ne){let nn=p.side?1:-1,kn=ji(p.yaw-p.spin),yi=$t(p.yaw-p.spin),Hs=nn*.98,Vs=1.75+ti()*.3;Object.assign(ne,{t:0,life:.75+ti()*.5,x:pr+Hs*kn-Vs*yi,y:.16,z:mr+Vs*kn+Hs*yi,vx:nn*(.9+ti()*1.9)+p.vo*.4,vy:.5+ti()*1,vz:-p.speed*dr*.8,size:.3+ti()*.32,r:ti()*6})}}zs=0,it.forEach(ne=>{if(ne.t+=E,ne.t>=ne.life)return;let nn=zs++,kn=ne.t/ne.life,yi=ne.size*li(1,kn*5)*(.45+kn*1.5)*li(1,(1-kn)*2.2);ne.vz*=ja(-1.5*E),ne.vx*=ja(-1.2*E),ne.x+=ne.vx*E,ne.y+=ne.vy*E,ne.z+=ne.vz*E,ta(Se,nn,ne.x,ne.y,ne.z,yi,yi*.86,yi,ne.r+kn*1.5,ne.r,kn)}),Se.count=zs,Se.instanceMatrix.needsUpdate=!0,zs=0,ft.forEach(ne=>{if(ne.t+=E,ne.t>=ne.life)return;let nn=zs++;ne.vy-=9*E,ne.x+=ne.vx*E,ne.y+=ne.vy*E,ne.z+=ne.vz*E;let kn=ne.size*li(1,(1-ne.t/ne.life)*3);ta(we,nn,ne.x,ne.y,ne.z,kn*1.25,kn*(.75+nn%3*.15),kn,ne.t*7,ne.t*5,nn)}),we.count=zs,we.instanceMatrix.needsUpdate=!0,zs=0,lt.forEach(ne=>{if(ne.t+=E,ne.t>=ne.life||ne.y<0){ne.t=9;return}let nn=zs++;ne.vy-=12*E,ne.x+=ne.vx*E,ne.y+=ne.vy*E,ne.z+=ne.vz*E;let kn=ne.size*li(1,(1-ne.t/ne.life)*3);ta(Ne,nn,ne.x,ne.y,ne.z,kn,kn*1.25,kn,ne.t*4,0,0)}),Ne.count=zs,Ne.instanceMatrix.needsUpdate=!0;let jd=un.step(E,qn);if(jd&&!p.wet&&Z&&Zl(),p.wet=jd&&!(_e.up&&p.y>.6),jd&&p.speed>1&&(p.sprayT=(p.sprayT||0)-E)<0){p.sprayT=.045,p.side=!p.side;let ne=p.side?1:-1;zt.drops(Tn.set(pr+ne*1.05,.15,mr+(ti()-.4)*3),1,1.8)}let Ny=(p.place!==2?1:Z?.55:0)*Ka(p.f*(pn(p.s+16*p.f)-pn(p.s)),16);p.camYaw+=(Ny-p.camYaw)*gs(3,E),p.view+=((Z?1:0)-p.view)*gs(2.6,E),rn(p.view-(Z?1:0))<.002&&(p.view=Z?1:0);let Ks=p.view,sa=se?1:1.25*hs(_e.k),Uy=On(fi+.86+(p.place===2?0:.1*$t(qn*.25)),0,Ks),tg=On(10.4+2.6*sa,9.3+2.4*sa,Ks)+$t(Ks*fi)*2.5,Fy=On(2.3+.5*sa,4.7+2.1*sa,Ks),Oy=On(1,Q,Ks),ng=(p.run-Ti.at)*p.f,ky=Z&&p.place===3&&ht.lane===1?hs((ng+14)/10)*hs((32-ng)/9):0,ig=pn(p.s)+Oy*p.o,Qd=p.camYaw-p.look,sg=Qd+Uy;n.position.set(ig-$t(sg)*tg,Fy+.8*$t(p.look)**2-un.low()*(se?2:.7)-ky*2.1*sa,mr+ji(sg)*tg);let rg=On(0,7,Ks);xs.set(ig+$t(Qd)*rg,On(.1+1.1*sa,1.15+.3*sa,Ks),mr-ji(Qd)*rg),n.lookAt(xs);let ep=Z&&un.camera(Bm,zm);if(p.peek+=((ep?1:0)-p.peek)*gs(un.cutting?6:ep?2.6:3.2,E),!ep&&p.peek<.003&&(p.peek=0),p.peek>0){let ne=p.peek*p.peek*(3-2*p.peek);n.position.lerp(Bm,ne),xs.lerp(zm,ne)}if(p.place===2&&(p.quake=$n(0,p.quake-E*1.6),n.position.y+=ru(n.position.z)+.1*p.quake*$t(qn*38),xs.y+=ru(xs.z)+.55*Ks*(1-p.peek)),p.place===3){let ne=Dr(pr,mr),nn=Dr(n.position.x,n.position.z);n.position.y+=On($n(On(ne,nn,.45),nn-1.4),ne,p.peek),xs.y+=On(On(ne,Dr(xs.x,xs.z),.5),ne,p.peek)+1.1*un.gaze(E)*(1-p.peek)}if(_e.up&&p.y>0&&!vt&&(n.position.y+=.5*p.y*(1-p.peek),xs.y+=.62*p.y*(1-p.peek)),_e.quake>0&&(_e.quake=$n(0,_e.quake-E*2.6),n.position.y+=.16*_e.quake*$t(qn*40)),Ks<1){let ne=xs.x-n.position.x,nn=xs.z-n.position.z,kn=lc(ne,nn);xs.x+=nn/kn*1.15*(1-Ks),xs.z-=ne/kn*1.15*(1-Ks)}n.lookAt(xs),n.updateMatrixWorld();let zu=Jt("hint"),Hu=Z&&un.hint(Tn);Hu&&(Tn.y+=Ul(Tn.x,Tn.z,n.position),Tn.project(n),zu.style.transform=`translate(${((Tn.x+1)/2*innerWidth).toFixed(1)}px, ${((1-Tn.y)/2*innerHeight).toFixed(1)}px)`),Hu!==zu.on&&(zu.on=Hu,zu.style.display=Hu?"block":"none");let By=p.mode==="collect",Vu=ue&&mt.robot===1&&cc()||Z&&By&&p.stage==="go"&&p.f>0&&!Mt&&q.t<0&&(un.hungry||(p.tally.high||0)<5&&ze.some(ne=>!ne.gone&&Me(ne)&&ne.fly<0&&Ae(ne)>-1&&Ae(ne)<9&&ae(ne)&&rn(et(ne)-pr)<4.2)),Wu=Jt("tap");Vu&&(zt.mateHead(Tn),Tn.y+=Ul(Tn.x,Tn.z,n.position),Tn.project(n),Wu.style.transform=`translate(${((Tn.x+1)/2*innerWidth).toFixed(1)}px, ${((1-Tn.y)/2*innerHeight).toFixed(1)}px)`),Vu!==Wu.on&&(Wu.on=Vu,Wu.className=Vu?"on":"");let tp=ue&&cc();tp!==_e.shown&&(_e.shown=tp,document.body.classList.toggle("botready",tp));let np=Z&&p.stage==="go"&&p.run<ri-58&&!un.cutting&&!un.tied&&(p.f<0||Mt||p.run>14&&nt());np!==p.able&&(p.able=np,document.body.classList.toggle("turnable",np)),S.update(p.s,n.position,qn,!Z,p.back),v.step(E),gd(Z&&De<0&&!se&&!_e.up,Bn(rn(p.vo)/8,0,1))}let Ry=function(){this.array=null};for(let E of b)E.root.traverse(Z=>{if(Z.geometry&&Z.geometry.boundingSphere)for(let ue of[...Object.values(Z.geometry.attributes),Z.geometry.index])ue&&ue.onUpload(Ry)});i.addEventListener("webglcontextlost",()=>location.reload());for(let E of b)E.showAll(!0);Be(!0),U.colour([24,154,148]),Xe.visible=!0,Re.show(Ss.map(E=>E.id)),el(.016),P.forEach(E=>{E.g.visible=!0}),Ce.visible=st.visible=J.root.visible=bt.visible=Qe.visible=Xe.visible=pt.visible=!0,xe.showAll(!0),un.showAll(!0),v.showAll(!0);for(let E of[pe,ve,z,...Ke,Se,we,Ne])E.count=1;e.compile(t,n),e.render(t,n),yo(0),mn.step(.016),u.visible=!0,e.compile(mn.scene,mn.camera),mn.paint(),mn.close(),gi.dispose(),gi=null,v.showAll(!1),st.visible=J.root.visible=bt.visible=Qe.visible=!1,xe.showAll(!1),p.riding=mt.ride===0,Be(p.riding),Xe.visible=pt.visible=!1,Lt(),Mn(0),Wt(0,!0),el(.016);for(let E of b)E.showAll(!1);un.showAll(!1),Ht(mt.place),p.camYaw=rs(p.s),un.fresh(),v.force("sun"),el(.016),document.body.className="title",Jt("loading").remove();let qd=performance.now(),Vm=0;window.ASSETS||fetch(Om("people.bin")).then(E=>E.ok?E.arrayBuffer():Promise.reject(E.status)).then(E=>{k=K0(nd(E)),mn.redress()}).catch(()=>{});function Wm(E){requestAnimationFrame(Wm);let Z=Bn((E-qd)/1e3,.001,.05);qd=E;let ue=performance.now();on.tick(E,Vm),mn.S.on?(rt(Z),mn.step(Z),mn.paint()):p.paused?(rt(Z),e.render(t,n)):(el(Z),e.render(t,n)),Vm=performance.now()-ue}requestAnimationFrame(Wm);let Gm=e.getContext(),qm=Gm.getExtension("WEBGL_debug_renderer_info"),Xm=/Chrom(?:e|ium)\/(\d+)/.exec(navigator.userAgent);Kt=`${Xm?"Chromium "+Xm[1]:"browser ?"} \xB7 ${qm?Gm.getParameter(qm.UNMASKED_RENDERER_WEBGL):"?"} \xB7 ${innerWidth}\xD7${innerHeight}`,cn(),window.__game={bot:J,B:_e,canStand:cc,noRoom:Du,standUp:Nu,foldUp:Uu,robotPress:Hm,tailKey:Qe,flyKey:bt,fork:ht,gap:zn,mid:Zn,laneX:_a,hillAt:Dr,split:Tt,wool:pt,coinX:et,layCoins:Ze,heave:ru,ute:u,roadX:pn,settle:Ht,lands:b,mount:Be,ride:U,pal:xe,treats:Ye,toys:Re,spring:q,tap:Ue,turnRound:Et,grabCoin:$e,coinS:It,ahead:Ae,full:at,gift:Xe,about:cn,get riding(){return se},G:p,coins:ze,renderer:e,stats:on,ptr:wt,camera:n,step:el,scene:t,level:un,go:Qt,act:zt,choose:Dn,stick:te,builder:mn,saved:mt,dress:Lt,buddy:O,driver:me,weather:v},window.ASSETS||fetch("version.json?t="+Date.now(),{cache:"no-store"}).then(E=>E.json()).then(({version:E})=>{E!==26&&new URLSearchParams(location.search).get("v")!==String(E)&&location.replace(`?v=${E}`)}).catch(()=>{})}L2();})();
