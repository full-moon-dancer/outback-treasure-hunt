/* Includes three.js, MIT licence, https://threejs.org */
(()=>{var yd=0,xu=1,Md=2;var So=1,Sd=2,Cr=3,ms=0,xn=1,Ti=2,ks=0,Ir=1,_u=2,vu=3,yu=4,pl=5;var Hs=100,bd=101,wd=102,Ed=103,Td=104,bo=200,ml=201,gl=202,Ad=203,Mu=204,Su=205,Rd=206,Cd=207,Id=208,Pd=209,Ld=210,Dd=211,Nd=212,Ud=213,Fd=214,Fa=0,Oa=1,Ba=2,Mr=3,za=4,ka=5,Ha=6,Va=7,bu=0,Od=1,Bd=2,Ai=0,wu=1,Eu=2,Tu=3,Au=4,Ru=5,Cu=6,Iu=7;var Pu=300,$i=301,gs=302,wo=303,Eo=304,us=1e3,yi=1001,Ga=1002,Vt=1003,xl=1004;var Lu=1005;var en=1006,zd=1007;var Ri=1008;var Gn=1009,Du=1010,Nu=1011,Pr=1012,_l=1013,ui=1014,Wn=1015,hi=1016,vl=1017,yl=1018,Vs=1020,Uu=35902,Fu=35899,Ou=1021,Bu=1022,Pn=1023,Si=1026,Ci=1027,Ml=1028,Sl=1029,xs=1030,bl=1031;var wl=1033,To=33776,Ao=33777,Ro=33778,Co=33779,El=35840,Tl=35841,Al=35842,Rl=35843,Cl=36196,Il=37492,Pl=37496,Ll=37488,Dl=37489,Io=37490,Nl=37491,Ul=37808,Fl=37809,Ol=37810,Bl=37811,zl=37812,kl=37813,Hl=37814,Vl=37815,Gl=37816,Wl=37817,Xl=37818,ql=37819,Yl=37820,Zl=37821,$l=36492,Jl=36494,Kl=36495,Ql=36283,jl=36284,Po=36285,ec=36286;var so=2300,Wa=2301,Da=2302,hu=2303,du=2400,fu=2401,pu=2402;var kd=3200;var zu=0,Hd=1,Ji="",Hn="srgb",Us="srgb-linear",ro="linear",Dt="srgb";var Na=7680;var Vd=519,Gd=512,Wd=513,Xd=514,ku=515,qd=516,Yd=517,Hu=518,Vu=519,Zd=35044,Gu=35048;var Wu="300 es",Zn=2e3,oo=2001;function Op(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var Bp={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Bp.Float16Array=Float16Array);function zp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Sr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function $d(){let i=Sr("canvas");return i.style.display="block",i}var Yh={},br=null;function Xu(...i){let e="THREE."+i.shift();br?br("log",e,...i):console.log(e,...i)}function Jd(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function it(...i){i=Jd(i);let e="THREE."+i.shift();if(br)br("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function tt(...i){i=Jd(i);let e="THREE."+i.shift();if(br)br("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Mi(...i){let e=i.join(" ");e in Yh||(Yh[e]=!0,it(...i))}function Kd(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Qd={[Fa]:Fa,[Ba]:Ha,[za]:za,[Mr]:ka,[Oa]:Oa,[Ha]:Ba,[Va]:Va,[ka]:Mr},bi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Sn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Vc=Math.PI/180,Xa=180/Math.PI;function Lo(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Sn[i&255]+Sn[i>>8&255]+Sn[i>>16&255]+Sn[i>>24&255]+"-"+Sn[e&255]+Sn[e>>8&255]+"-"+Sn[e>>16&15|64]+Sn[e>>24&255]+"-"+Sn[t&63|128]+Sn[t>>8&255]+"-"+Sn[t>>16&255]+Sn[t>>24&255]+Sn[n&255]+Sn[n>>8&255]+Sn[n>>16&255]+Sn[n>>24&255]).toLowerCase()}function Et(i,e,t){return Math.max(e,Math.min(t,i))}function kp(i,e){return(i%e+e)%e}function Gc(i,e,t){return(1-t)*i+t*e}function tc(i){return Math.pow(2,Math.floor(Math.log2(i)))}function qu(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Hp(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=qu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Vp(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=qu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Ku=class Ku{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Et(this.x,e.x,t.x),this.y=Et(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Et(this.x,e,t),this.y=Et(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Et(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Et(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Ku.prototype.isVector2=!0;var Tt=Ku,an=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],f=n[s+2],p=n[s+3],u=r[o+0],x=r[o+1],g=r[o+2],M=r[o+3];if(p!==M||l!==u||c!==x||f!==g){let d=l*u+c*x+f*g+p*M;d<0&&(u=-u,x=-x,g=-g,M=-M,d=-d);let h=1-a;if(d<.9995){let y=Math.acos(d),R=Math.sin(y);h=Math.sin(h*y)/R,a=Math.sin(a*y)/R,l=l*h+u*a,c=c*h+x*a,f=f*h+g*a,p=p*h+M*a}else{l=l*h+u*a,c=c*h+x*a,f=f*h+g*a,p=p*h+M*a;let y=1/Math.sqrt(l*l+c*c+f*f+p*p);l*=y,c*=y,f*=y,p*=y}}e[t]=l,e[t+1]=c,e[t+2]=f,e[t+3]=p}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],f=n[s+3],p=r[o],u=r[o+1],x=r[o+2],g=r[o+3];return e[t]=a*g+f*p+l*x-c*u,e[t+1]=l*g+f*u+c*p-a*x,e[t+2]=c*g+f*x+a*u-l*p,e[t+3]=f*g-a*p-l*u-c*x,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),f=a(s/2),p=a(r/2),u=l(n/2),x=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=u*f*p+c*x*g,this._y=c*x*p-u*f*g,this._z=c*f*g+u*x*p,this._w=c*f*p-u*x*g;break;case"YXZ":this._x=u*f*p+c*x*g,this._y=c*x*p-u*f*g,this._z=c*f*g-u*x*p,this._w=c*f*p+u*x*g;break;case"ZXY":this._x=u*f*p-c*x*g,this._y=c*x*p+u*f*g,this._z=c*f*g+u*x*p,this._w=c*f*p-u*x*g;break;case"ZYX":this._x=u*f*p-c*x*g,this._y=c*x*p+u*f*g,this._z=c*f*g-u*x*p,this._w=c*f*p+u*x*g;break;case"YZX":this._x=u*f*p+c*x*g,this._y=c*x*p+u*f*g,this._z=c*f*g-u*x*p,this._w=c*f*p-u*x*g;break;case"XZY":this._x=u*f*p-c*x*g,this._y=c*x*p-u*f*g,this._z=c*f*g+u*x*p,this._w=c*f*p+u*x*g;break;default:it("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],f=t[6],p=t[10],u=n+a+p;if(u>0){let x=.5/Math.sqrt(u+1);this._w=.25/x,this._x=(f-l)*x,this._y=(r-c)*x,this._z=(o-s)*x}else if(n>a&&n>p){let x=2*Math.sqrt(1+n-a-p);this._w=(f-l)/x,this._x=.25*x,this._y=(s+o)/x,this._z=(r+c)/x}else if(a>p){let x=2*Math.sqrt(1+a-n-p);this._w=(r-c)/x,this._x=(s+o)/x,this._y=.25*x,this._z=(l+f)/x}else{let x=2*Math.sqrt(1+p-n-a);this._w=(o-s)/x,this._x=(r+c)/x,this._y=(l+f)/x,this._z=.25*x}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Et(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,f=t._w;return this._x=n*f+o*a+s*c-r*l,this._y=s*f+o*l+r*a-n*c,this._z=r*f+o*c+n*l-s*a,this._w=o*f-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),f=Math.sin(c);l=Math.sin(l*c)/f,t=Math.sin(t*c)/f,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Qu=class Qu{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Zh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Zh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),f=2*(a*t-r*s),p=2*(r*n-o*t);return this.x=t+l*c+o*p-a*f,this.y=n+l*f+a*c-r*p,this.z=s+l*p+r*f-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Et(this.x,e.x,t.x),this.y=Et(this.y,e.y,t.y),this.z=Et(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Et(this.x,e,t),this.y=Et(this.y,e,t),this.z=Et(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Et(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Wc.copy(this).projectOnVector(e),this.sub(Wc)}reflect(e){return this.sub(Wc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Et(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Qu.prototype.isVector3=!0;var Y=Qu,Wc=new Y,Zh=new an,ju=class ju{constructor(e,t,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let f=this.elements;return f[0]=e,f[1]=s,f[2]=a,f[3]=t,f[4]=r,f[5]=l,f[6]=n,f[7]=o,f[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],f=n[4],p=n[7],u=n[2],x=n[5],g=n[8],M=s[0],d=s[3],h=s[6],y=s[1],R=s[4],A=s[7],C=s[2],w=s[5],m=s[8];return r[0]=o*M+a*y+l*C,r[3]=o*d+a*R+l*w,r[6]=o*h+a*A+l*m,r[1]=c*M+f*y+p*C,r[4]=c*d+f*R+p*w,r[7]=c*h+f*A+p*m,r[2]=u*M+x*y+g*C,r[5]=u*d+x*R+g*w,r[8]=u*h+x*A+g*m,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],f=e[8];return t*o*f-t*a*c-n*r*f+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],f=e[8],p=f*o-a*c,u=a*l-f*r,x=c*r-o*l,g=t*p+n*u+s*x;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let M=1/g;return e[0]=p*M,e[1]=(s*c-f*n)*M,e[2]=(a*n-s*o)*M,e[3]=u*M,e[4]=(f*t-s*l)*M,e[5]=(s*r-a*t)*M,e[6]=x*M,e[7]=(n*l-c*t)*M,e[8]=(o*t-n*r)*M,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return Mi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Xc.makeScale(e,t)),this}rotate(e){return Mi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Xc.makeRotation(-e)),this}translate(e,t){return Mi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Xc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};ju.prototype.isMatrix3=!0;var rt=ju,Xc=new rt,$h=new rt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Jh=new rt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Gp(){let i={enabled:!0,workingColorSpace:Us,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Dt&&(s.r=qi(s.r),s.g=qi(s.g),s.b=qi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Dt&&(s.r=yr(s.r),s.g=yr(s.g),s.b=yr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ji?ro:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Us]:{primaries:e,whitePoint:n,transfer:ro,toXYZ:$h,fromXYZ:Jh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Hn},outputColorSpaceConfig:{drawingBufferColorSpace:Hn}},[Hn]:{primaries:e,whitePoint:n,transfer:Dt,toXYZ:$h,fromXYZ:Jh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Hn}}}),i}var wt=Gp();function qi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function yr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var rr,qa=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{rr===void 0&&(rr=Sr("canvas")),rr.width=e.width,rr.height=e.height;let s=rr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=rr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Sr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=qi(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(qi(t[n]/255)*255):t[n]=qi(t[n]);return{data:t,width:e.width,height:e.height}}else return it("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Wp=0,wr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Wp++}),this.uuid=Lo(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(qc(s[o].image)):r.push(qc(s[o]))}else r=qc(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function qc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?qa.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(it("Texture: Unable to serialize Texture."),{})}var Xp=0,Yc=new Y,Cn=class i extends bi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=yi,s=yi,r=en,o=Ri,a=Pn,l=Gn,c=i.DEFAULT_ANISOTROPY,f=Ji){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Xp++}),this.uuid=Lo(),this.name="",this.source=new wr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Tt(0,0),this.repeat=new Tt(1,1),this.center=new Tt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new rt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Yc).x}get height(){return this.source.getSize(Yc).y}get depth(){return this.source.getSize(Yc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){it(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){it(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Pu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case us:e.x=e.x-Math.floor(e.x);break;case yi:e.x=e.x<0?0:1;break;case Ga:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case us:e.y=e.y-Math.floor(e.y);break;case yi:e.y=e.y<0?0:1;break;case Ga:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Cn.DEFAULT_IMAGE=null;Cn.DEFAULT_MAPPING=Pu;Cn.DEFAULT_ANISOTROPY=1;var eh=class eh{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=Et(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],f=l[4],p=l[8],u=l[1],x=l[5],g=l[9],M=l[2],d=l[6],h=l[10];if(Math.abs(f-u)<.01&&Math.abs(p-M)<.01&&Math.abs(g-d)<.01){if(Math.abs(f+u)<.1&&Math.abs(p+M)<.1&&Math.abs(g+d)<.1&&Math.abs(c+x+h-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let R=(c+1)/2,A=(x+1)/2,C=(h+1)/2,w=(f+u)/4,m=(p+M)/4,v=(g+d)/4;return R>A&&R>C?R<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(R),s=w/n,r=m/n):A>C?A<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(A),n=w/s,r=v/s):C<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),n=m/r,s=v/r),this.set(n,s,r,t),this}let y=Math.sqrt((d-g)*(d-g)+(p-M)*(p-M)+(u-f)*(u-f));return Math.abs(y)<.001&&(y=1),this.x=(d-g)/y,this.y=(p-M)/y,this.z=(u-f)/y,this.w=Math.acos((c+x+h-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Et(this.x,e.x,t.x),this.y=Et(this.y,e.y,t.y),this.z=Et(this.z,e.z,t.z),this.w=Et(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Et(this.x,e,t),this.y=Et(this.y,e,t),this.z=Et(this.z,e,t),this.w=Et(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Et(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};eh.prototype.isVector4=!0;var Yt=eh,Ya=class extends bi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:en,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Yt(0,0,e,t),this.scissorTest=!1,this.viewport=new Yt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Cn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:en,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=e,l.height=t,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new wr(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},In=class extends Ya{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ao=class extends Cn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Vt,this.minFilter=Vt,this.wrapR=yi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Za=class extends Cn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Vt,this.minFilter=Vt,this.wrapR=yi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var fl=class fl{constructor(e,t,n,s,r,o,a,l,c,f,p,u,x,g,M,d){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,f,p,u,x,g,M,d)}set(e,t,n,s,r,o,a,l,c,f,p,u,x,g,M,d){let h=this.elements;return h[0]=e,h[4]=t,h[8]=n,h[12]=s,h[1]=r,h[5]=o,h[9]=a,h[13]=l,h[2]=c,h[6]=f,h[10]=p,h[14]=u,h[3]=x,h[7]=g,h[11]=M,h[15]=d,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new fl().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/or.setFromMatrixColumn(e,0).length(),r=1/or.setFromMatrixColumn(e,1).length(),o=1/or.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),f=Math.cos(r),p=Math.sin(r);if(e.order==="XYZ"){let u=o*f,x=o*p,g=a*f,M=a*p;t[0]=l*f,t[4]=-l*p,t[8]=c,t[1]=x+g*c,t[5]=u-M*c,t[9]=-a*l,t[2]=M-u*c,t[6]=g+x*c,t[10]=o*l}else if(e.order==="YXZ"){let u=l*f,x=l*p,g=c*f,M=c*p;t[0]=u+M*a,t[4]=g*a-x,t[8]=o*c,t[1]=o*p,t[5]=o*f,t[9]=-a,t[2]=x*a-g,t[6]=M+u*a,t[10]=o*l}else if(e.order==="ZXY"){let u=l*f,x=l*p,g=c*f,M=c*p;t[0]=u-M*a,t[4]=-o*p,t[8]=g+x*a,t[1]=x+g*a,t[5]=o*f,t[9]=M-u*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let u=o*f,x=o*p,g=a*f,M=a*p;t[0]=l*f,t[4]=g*c-x,t[8]=u*c+M,t[1]=l*p,t[5]=M*c+u,t[9]=x*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let u=o*l,x=o*c,g=a*l,M=a*c;t[0]=l*f,t[4]=M-u*p,t[8]=g*p+x,t[1]=p,t[5]=o*f,t[9]=-a*f,t[2]=-c*f,t[6]=x*p+g,t[10]=u-M*p}else if(e.order==="XZY"){let u=o*l,x=o*c,g=a*l,M=a*c;t[0]=l*f,t[4]=-p,t[8]=c*f,t[1]=u*p+M,t[5]=o*f,t[9]=x*p-g,t[2]=g*p-x,t[6]=a*f,t[10]=M*p+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(qp,e,Yp)}lookAt(e,t,n){let s=this.elements;return zn.subVectors(e,t),zn.lengthSq()===0&&(zn.z=1),zn.normalize(),os.crossVectors(n,zn),os.lengthSq()===0&&(Math.abs(n.z)===1?zn.x+=1e-4:zn.z+=1e-4,zn.normalize(),os.crossVectors(n,zn)),os.normalize(),aa.crossVectors(zn,os),s[0]=os.x,s[4]=aa.x,s[8]=zn.x,s[1]=os.y,s[5]=aa.y,s[9]=zn.y,s[2]=os.z,s[6]=aa.z,s[10]=zn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],f=n[1],p=n[5],u=n[9],x=n[13],g=n[2],M=n[6],d=n[10],h=n[14],y=n[3],R=n[7],A=n[11],C=n[15],w=s[0],m=s[4],v=s[8],L=s[12],I=s[1],D=s[5],N=s[9],F=s[13],z=s[2],W=s[6],ne=s[10],O=s[14],q=s[3],G=s[7],J=s[11],pe=s[15];return r[0]=o*w+a*I+l*z+c*q,r[4]=o*m+a*D+l*W+c*G,r[8]=o*v+a*N+l*ne+c*J,r[12]=o*L+a*F+l*O+c*pe,r[1]=f*w+p*I+u*z+x*q,r[5]=f*m+p*D+u*W+x*G,r[9]=f*v+p*N+u*ne+x*J,r[13]=f*L+p*F+u*O+x*pe,r[2]=g*w+M*I+d*z+h*q,r[6]=g*m+M*D+d*W+h*G,r[10]=g*v+M*N+d*ne+h*J,r[14]=g*L+M*F+d*O+h*pe,r[3]=y*w+R*I+A*z+C*q,r[7]=y*m+R*D+A*W+C*G,r[11]=y*v+R*N+A*ne+C*J,r[15]=y*L+R*F+A*O+C*pe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],f=e[2],p=e[6],u=e[10],x=e[14],g=e[3],M=e[7],d=e[11],h=e[15],y=l*x-c*u,R=a*x-c*p,A=a*u-l*p,C=o*x-c*f,w=o*u-l*f,m=o*p-a*f;return t*(M*y-d*R+h*A)-n*(g*y-d*C+h*w)+s*(g*R-M*C+h*m)-r*(g*A-M*w+d*m)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],f=e[10];return t*(o*f-a*c)-n*(r*f-a*l)+s*(r*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],f=e[8],p=e[9],u=e[10],x=e[11],g=e[12],M=e[13],d=e[14],h=e[15],y=t*a-n*o,R=t*l-s*o,A=t*c-r*o,C=n*l-s*a,w=n*c-r*a,m=s*c-r*l,v=f*M-p*g,L=f*d-u*g,I=f*h-x*g,D=p*d-u*M,N=p*h-x*M,F=u*h-x*d,z=y*F-R*N+A*D+C*I-w*L+m*v;if(z===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let W=1/z;return e[0]=(a*F-l*N+c*D)*W,e[1]=(s*N-n*F-r*D)*W,e[2]=(M*m-d*w+h*C)*W,e[3]=(u*w-p*m-x*C)*W,e[4]=(l*I-o*F-c*L)*W,e[5]=(t*F-s*I+r*L)*W,e[6]=(d*A-g*m-h*R)*W,e[7]=(f*m-u*A+x*R)*W,e[8]=(o*N-a*I+c*v)*W,e[9]=(n*I-t*N-r*v)*W,e[10]=(g*w-M*A+h*y)*W,e[11]=(p*A-f*w-x*y)*W,e[12]=(a*L-o*D-l*v)*W,e[13]=(t*D-n*L+s*v)*W,e[14]=(M*R-g*C-d*y)*W,e[15]=(f*C-p*R+u*y)*W,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,f=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,f*a+n,f*l-s*o,0,c*l-s*a,f*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,f=o+o,p=a+a,u=r*c,x=r*f,g=r*p,M=o*f,d=o*p,h=a*p,y=l*c,R=l*f,A=l*p,C=n.x,w=n.y,m=n.z;return s[0]=(1-(M+h))*C,s[1]=(x+A)*C,s[2]=(g-R)*C,s[3]=0,s[4]=(x-A)*w,s[5]=(1-(u+h))*w,s[6]=(d+y)*w,s[7]=0,s[8]=(g+R)*m,s[9]=(d-y)*m,s[10]=(1-(u+M))*m,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=or.set(s[0],s[1],s[2]).length(),a=or.set(s[4],s[5],s[6]).length(),l=or.set(s[8],s[9],s[10]).length();r<0&&(o=-o),si.copy(this);let c=1/o,f=1/a,p=1/l;return si.elements[0]*=c,si.elements[1]*=c,si.elements[2]*=c,si.elements[4]*=f,si.elements[5]*=f,si.elements[6]*=f,si.elements[8]*=p,si.elements[9]*=p,si.elements[10]*=p,t.setFromRotationMatrix(si),n.x=o,n.y=a,n.z=l,this}makePerspective(e,t,n,s,r,o,a=Zn,l=!1){let c=this.elements,f=2*r/(t-e),p=2*r/(n-s),u=(t+e)/(t-e),x=(n+s)/(n-s),g,M;if(l)g=r/(o-r),M=o*r/(o-r);else if(a===Zn)g=-(o+r)/(o-r),M=-2*o*r/(o-r);else if(a===oo)g=-o/(o-r),M=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=f,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=p,c[9]=x,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=M,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=Zn,l=!1){let c=this.elements,f=2/(t-e),p=2/(n-s),u=-(t+e)/(t-e),x=-(n+s)/(n-s),g,M;if(l)g=1/(o-r),M=o/(o-r);else if(a===Zn)g=-2/(o-r),M=-(o+r)/(o-r);else if(a===oo)g=-1/(o-r),M=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=f,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=p,c[9]=0,c[13]=x,c[2]=0,c[6]=0,c[10]=g,c[14]=M,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};fl.prototype.isMatrix4=!0;var It=fl,or=new Y,si=new It,qp=new Y(0,0,0),Yp=new Y(1,1,1),os=new Y,aa=new Y,zn=new Y,Kh=new It,Qh=new an,$n=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],f=s[9],p=s[2],u=s[6],x=s[10];switch(t){case"XYZ":this._y=Math.asin(Et(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-f,x),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Et(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(a,x),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-p,r),this._z=0);break;case"ZXY":this._x=Math.asin(Et(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-p,x),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Et(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(u,x),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Et(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,c),this._y=Math.atan2(-p,r)):(this._x=0,this._y=Math.atan2(a,x));break;case"XZY":this._z=Math.asin(-Et(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-f,x),this._y=0);break;default:it("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Kh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Kh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Qh.setFromEuler(this),this.setFromQuaternion(Qh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};$n.DEFAULT_ORDER="XYZ";var lo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Zp=0,jh=new Y,ar=new an,Hi=new It,la=new Y,Qr=new Y,$p=new Y,Jp=new an,ed=new Y(1,0,0),td=new Y(0,1,0),nd=new Y(0,0,1),id={type:"added"},Kp={type:"removed"},lr={type:"childadded",child:null},Zc={type:"childremoved",child:null},$c=!0,Jc=!0,wi=class i extends bi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Zp++}),this.uuid=Lo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new Y,t=new $n,n=new an,s=new Y(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new It},normalMatrix:{value:new rt}}),this.matrix=new It,this.matrixWorld=new It,this.matrixAutoUpdate=$c,this.matrixWorldAutoUpdate=Jc,this.matrixWorldNeedsUpdate=!1,this.layers=new lo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ar.setFromAxisAngle(e,t),this.quaternion.multiply(ar),this}rotateOnWorldAxis(e,t){return ar.setFromAxisAngle(e,t),this.quaternion.premultiply(ar),this}rotateX(e){return this.rotateOnAxis(ed,e)}rotateY(e){return this.rotateOnAxis(td,e)}rotateZ(e){return this.rotateOnAxis(nd,e)}translateOnAxis(e,t){return jh.copy(e).applyQuaternion(this.quaternion),this.position.add(jh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ed,e)}translateY(e){return this.translateOnAxis(td,e)}translateZ(e){return this.translateOnAxis(nd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Hi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?la.copy(e):la.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Qr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Hi.lookAt(Qr,la,this.up):Hi.lookAt(la,Qr,this.up),this.quaternion.setFromRotationMatrix(Hi),s&&(Hi.extractRotation(s.matrixWorld),ar.setFromRotationMatrix(Hi),this.quaternion.premultiply(ar.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(tt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(id),lr.child=e,this.dispatchEvent(lr),lr.child=null):tt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Kp),Zc.child=e,this.dispatchEvent(Zc),Zc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Hi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Hi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Hi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(id),lr.child=e,this.dispatchEvent(lr),lr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qr,e,$p),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qr,Jp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,f=l.length;c<f;c++){let p=l[c];r(e.shapes,p)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),f=o(e.images),p=o(e.shapes),u=o(e.skeletons),x=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),f.length>0&&(n.images=f),p.length>0&&(n.shapes=p),u.length>0&&(n.skeletons=u),x.length>0&&(n.animations=x),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let l=[];for(let c in a){let f=a[c];delete f.metadata,l.push(f)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Mi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),$c}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Mi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),$c=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Mi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Jc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Mi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Jc=e}};wi.DEFAULT_UP=new Y(0,1,0);var gt=class extends wi{constructor(){super(),this.isGroup=!0,this.type="Group"}},Qp={type:"move"},Er=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new gt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new gt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Y,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Y),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new gt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Y,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Y,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let M of e.hand.values()){let d=t.getJointPose(M,n),h=this._getHandJoint(c,M);d!==null&&(h.matrix.fromArray(d.transform.matrix),h.matrix.decompose(h.position,h.quaternion,h.scale),h.matrixWorldNeedsUpdate=!0,h.jointRadius=d.radius),h.visible=d!==null}let f=c.joints["index-finger-tip"],p=c.joints["thumb-tip"],u=f.position.distanceTo(p.position),x=.02,g=.005;c.inputState.pinching&&u>x+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=x-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Qp)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new gt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},jd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ri={h:0,s:0,l:0},Is={h:0,s:0,l:0};function Kc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Rt=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Hn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,wt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=wt.workingColorSpace){return this.r=e,this.g=t,this.b=n,wt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=wt.workingColorSpace){if(e=kp(e,1),t=Et(t,0,1),n=Et(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Kc(o,r,e+1/3),this.g=Kc(o,r,e),this.b=Kc(o,r,e-1/3)}return wt.colorSpaceToWorking(this,s),this}setStyle(e,t=Hn){function n(r){r!==void 0&&parseFloat(r)<1&&it("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:it("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);it("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Hn){let n=jd[e.toLowerCase()];return n!==void 0?this.setHex(n,t):it("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=qi(e.r),this.g=qi(e.g),this.b=qi(e.b),this}copyLinearToSRGB(e){return this.r=yr(e.r),this.g=yr(e.g),this.b=yr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Hn){return wt.workingToColorSpace(bn.copy(this),e),Math.round(Et(bn.r*255,0,255))*65536+Math.round(Et(bn.g*255,0,255))*256+Math.round(Et(bn.b*255,0,255))}getHexString(e=Hn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=wt.workingColorSpace){wt.workingToColorSpace(bn.copy(this),t);let n=bn.r,s=bn.g,r=bn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,f=(a+o)/2;if(a===o)l=0,c=0;else{let p=o-a;switch(c=f<=.5?p/(o+a):p/(2-o-a),o){case n:l=(s-r)/p+(s<r?6:0);break;case s:l=(r-n)/p+2;break;case r:l=(n-s)/p+4;break}l/=6}return e.h=l,e.s=c,e.l=f,e}getRGB(e,t=wt.workingColorSpace){return wt.workingToColorSpace(bn.copy(this),t),e.r=bn.r,e.g=bn.g,e.b=bn.b,e}getStyle(e=Hn){wt.workingToColorSpace(bn.copy(this),e);let t=bn.r,n=bn.g,s=bn.b;return e!==Hn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(ri),this.setHSL(ri.h+e,ri.s+t,ri.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ri),e.getHSL(Is),ri.s===0&&(ri.h=Is.h),Is.s===0&&(Is.h=ri.h);let n=Gc(ri.h,Is.h,t),s=Gc(ri.s,Is.s,t),r=Gc(ri.l,Is.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},bn=new Rt;Rt.NAMES=jd;var Fs=class extends wi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new $n,this.environmentIntensity=1,this.environmentRotation=new $n,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},oi=new Y,Vi=new Y,Qc=new Y,Gi=new Y,cr=new Y,ur=new Y,sd=new Y,jc=new Y,eu=new Y,tu=new Y,nu=new Yt,iu=new Yt,su=new Yt,co=class i{constructor(e=new Y,t=new Y,n=new Y){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),oi.subVectors(e,t),s.cross(oi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){oi.subVectors(s,t),Vi.subVectors(n,t),Qc.subVectors(e,t);let o=oi.dot(oi),a=oi.dot(Vi),l=oi.dot(Qc),c=Vi.dot(Vi),f=Vi.dot(Qc),p=o*c-a*a;if(p===0)return r.set(0,0,0),null;let u=1/p,x=(c*l-a*f)*u,g=(o*f-a*l)*u;return r.set(1-x-g,g,x)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Gi)===null?!1:Gi.x>=0&&Gi.y>=0&&Gi.x+Gi.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,Gi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Gi.x),l.addScaledVector(o,Gi.y),l.addScaledVector(a,Gi.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return nu.setScalar(0),iu.setScalar(0),su.setScalar(0),nu.fromBufferAttribute(e,t),iu.fromBufferAttribute(e,n),su.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(nu,r.x),o.addScaledVector(iu,r.y),o.addScaledVector(su,r.z),o}static isFrontFacing(e,t,n,s){return oi.subVectors(n,t),Vi.subVectors(e,t),oi.cross(Vi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return oi.subVectors(this.c,this.b),Vi.subVectors(this.a,this.b),oi.cross(Vi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;cr.subVectors(s,n),ur.subVectors(r,n),jc.subVectors(e,n);let l=cr.dot(jc),c=ur.dot(jc);if(l<=0&&c<=0)return t.copy(n);eu.subVectors(e,s);let f=cr.dot(eu),p=ur.dot(eu);if(f>=0&&p<=f)return t.copy(s);let u=l*p-f*c;if(u<=0&&l>=0&&f<=0&&l-f>0)return o=l/(l-f),t.copy(n).addScaledVector(cr,o);tu.subVectors(e,r);let x=cr.dot(tu),g=ur.dot(tu);if(g>=0&&x<=g)return t.copy(r);let M=x*c-l*g;if(M<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(n).addScaledVector(ur,a);let d=f*g-x*p;if(d<=0&&p-f>=0&&x-g>=0)return sd.subVectors(r,s),a=(p-f)/(p-f+(x-g)),t.copy(s).addScaledVector(sd,a);let h=1/(d+M+u);return o=M*h,a=u*h,t.copy(n).addScaledVector(cr,o).addScaledVector(ur,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Ei=class{constructor(e=new Y(1/0,1/0,1/0),t=new Y(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ai.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ai.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ai.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,ai):ai.fromBufferAttribute(r,o),ai.applyMatrix4(e.matrixWorld),this.expandByPoint(ai);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ca.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ca.copy(n.boundingBox)),ca.applyMatrix4(e.matrixWorld),this.union(ca)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,ai),ai.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(jr),ua.subVectors(this.max,jr),hr.subVectors(e.a,jr),dr.subVectors(e.b,jr),fr.subVectors(e.c,jr),!ru(jp,hr,dr,fr,ua)))return!1;as.subVectors(dr,hr),ls.subVectors(fr,dr),Ps.subVectors(hr,fr);let t=[0,-as.z,as.y,0,-ls.z,ls.y,0,-Ps.z,Ps.y,as.z,0,-as.x,ls.z,0,-ls.x,Ps.z,0,-Ps.x,-as.y,as.x,0,-ls.y,ls.x,0,-Ps.y,Ps.x,0];return ru(t,hr,dr,fr,ua)?(ha.crossVectors(as,ls),t=[ha.x,ha.y,ha.z],ru(t,hr,dr,fr,ua)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ai).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ai).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Wi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Wi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Wi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Wi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Wi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Wi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Wi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Wi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Wi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Wi=[new Y,new Y,new Y,new Y,new Y,new Y,new Y,new Y],ai=new Y,ca=new Ei,hr=new Y,dr=new Y,fr=new Y,as=new Y,ls=new Y,Ps=new Y,jr=new Y,ua=new Y,ha=new Y,Ls=new Y,jp=[1,0,0,0,1,0,0,0,1];function ru(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Ls.fromArray(i,r);let a=s.x*Math.abs(Ls.x)+s.y*Math.abs(Ls.y)+s.z*Math.abs(Ls.z),l=e.dot(Ls),c=t.dot(Ls),f=n.dot(Ls);if(Math.max(-Math.max(l,c,f),Math.min(l,c,f))>a)return!1}return!0}var sn=new Y,da=new Tt,em=0,jt=class extends bi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:em++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Zd,this.updateRanges=[],this.gpuType=Wn,this.version=0,this._normalizationScale=e!==void 0?qu(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)da.fromBufferAttribute(this,t),da.applyMatrix3(e),this.setXY(t,da.x,da.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)sn.fromBufferAttribute(this,t),sn.applyMatrix3(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)sn.fromBufferAttribute(this,t),sn.applyMatrix4(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)sn.fromBufferAttribute(this,t),sn.applyNormalMatrix(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)sn.fromBufferAttribute(this,t),sn.transformDirection(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Hp(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Vp(e,this.array)}};var uo=class extends jt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var ho=class extends jt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var pn=class extends jt{constructor(e,t,n){super(new Float32Array(e),t,n)}},tm=new Ei,eo=new Y,ou=new Y,hs=class{constructor(e=new Y,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):tm.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;eo.subVectors(e,this.center);let t=eo.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(eo,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ou.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(eo.copy(e.center).add(ou)),this.expandByPoint(eo.copy(e.center).sub(ou))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},nm=0,Yn=new It,au=new wi,pr=new Y,kn=new Ei,to=new Ei,_i=new Y,fa=new Y,pa=new Y,mn=class i extends bi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:nm++}),this.uuid=Lo(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Op(e)?ho:uo)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new rt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Yn.makeRotationFromQuaternion(e),this.applyMatrix4(Yn),this}rotateX(e){return Yn.makeRotationX(e),this.applyMatrix4(Yn),this}rotateY(e){return Yn.makeRotationY(e),this.applyMatrix4(Yn),this}rotateZ(e){return Yn.makeRotationZ(e),this.applyMatrix4(Yn),this}translate(e,t,n){return Yn.makeTranslation(e,t,n),this.applyMatrix4(Yn),this}scale(e,t,n){return Yn.makeScale(e,t,n),this.applyMatrix4(Yn),this}lookAt(e){return au.lookAt(e),au.updateMatrix(),this.applyMatrix4(au.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(pr).negate(),this.translate(pr.x,pr.y,pr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new pn(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&it("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ei);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){tt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Y(-1/0,-1/0,-1/0),new Y(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];kn.setFromBufferAttribute(r),this.morphTargetsRelative?(fa.addVectors(this.boundingBox.min,kn.min),pa.addVectors(this.boundingBox.max,kn.max),this.boundingBox.expandByPoint(fa),this.boundingBox.expandByPoint(pa)):(this.boundingBox.expandByPoint(kn.min),this.boundingBox.expandByPoint(kn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&tt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new hs);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){tt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Y,1/0);return}if(e){let n=this.boundingSphere.center;if(kn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];to.setFromBufferAttribute(a),this.morphTargetsRelative?(fa.addVectors(kn.min,to.min),pa.addVectors(kn.max,to.max),kn.expandByPoint(fa),kn.expandByPoint(pa)):(kn.expandByPoint(to.min),kn.expandByPoint(to.max))}kn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)_i.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(_i));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,f=a.count;c<f;c++)_i.fromBufferAttribute(a,c),l&&(pr.fromBufferAttribute(e,c),_i.add(pr)),s=Math.max(s,n.distanceToSquared(_i))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&tt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){tt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new jt(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let L=0;L<n.count;L++)a[L]=new Y,l[L]=new Y;let f=new Y,p=new Y,u=new Y,x=new Tt,g=new Tt,M=new Tt,d=new Y,h=new Y;function y(L,I,D){c[L]=c[I]=c[D]=1,f.fromBufferAttribute(n,L),p.fromBufferAttribute(n,I),u.fromBufferAttribute(n,D),x.fromBufferAttribute(r,L),g.fromBufferAttribute(r,I),M.fromBufferAttribute(r,D),p.sub(f),u.sub(f),g.sub(x),M.sub(x);let N=1/(g.x*M.y-M.x*g.y);isFinite(N)&&(d.copy(p).multiplyScalar(M.y).addScaledVector(u,-g.y).multiplyScalar(N),h.copy(u).multiplyScalar(g.x).addScaledVector(p,-M.x).multiplyScalar(N),a[L].add(d),a[I].add(d),a[D].add(d),l[L].add(h),l[I].add(h),l[D].add(h))}let R=this.groups;R.length===0&&(R=[{start:0,count:e.count}]);for(let L=0,I=R.length;L<I;++L){let D=R[L],N=D.start,F=D.count;for(let z=N,W=Math.min(e.count,N+F);z<W;z+=3)y(e.getX(z+0),e.getX(z+1),e.getX(z+2))}let A=new Y,C=new Y,w=new Y,m=new Y;function v(L){w.fromBufferAttribute(s,L),m.copy(w);let I=a[L];A.copy(I),A.sub(w.multiplyScalar(w.dot(I))).normalize(),A.lengthSq()===0&&(Math.abs(m.x)<.9?A.set(1,0,0):A.set(0,1,0),A.crossVectors(m,A).normalize()),C.crossVectors(m,I);let N=C.dot(l[L])<0?-1:1;o.setXYZW(L,A.x,A.y,A.z,N)}for(let L=0,I=n.count;L<I;++L)c[L]&&v(L);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new jt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,x=n.count;u<x;u++)n.setXYZ(u,0,0,0);let s=new Y,r=new Y,o=new Y,a=new Y,l=new Y,c=new Y,f=new Y,p=new Y;if(e)for(let u=0,x=e.count;u<x;u+=3){let g=e.getX(u+0),M=e.getX(u+1),d=e.getX(u+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,M),o.fromBufferAttribute(t,d),f.subVectors(o,r),p.subVectors(s,r),f.cross(p),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,M),c.fromBufferAttribute(n,d),a.add(f),l.add(f),c.add(f),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(M,l.x,l.y,l.z),n.setXYZ(d,c.x,c.y,c.z)}else for(let u=0,x=t.count;u<x;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),o.fromBufferAttribute(t,u+2),f.subVectors(o,r),p.subVectors(s,r),f.cross(p),n.setXYZ(u+0,f.x,f.y,f.z),n.setXYZ(u+1,f.x,f.y,f.z),n.setXYZ(u+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)_i.fromBufferAttribute(e,t),_i.normalize(),e.setXYZ(t,_i.x,_i.y,_i.z)}toNonIndexed(){function e(a,l){let c=a.array,f=a.itemSize,p=a.normalized,u=new c.constructor(l.length*f),x=0,g=0;for(let M=0,d=l.length;M<d;M++){a.isInterleavedBufferAttribute?x=l[M]*a.data.stride+a.offset:x=l[M]*f;for(let h=0;h<f;h++)u[g++]=c[x++]}return new jt(u,f,p)}if(this.index===null)return it("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let f=0,p=c.length;f<p;f++){let u=c[f],x=e(u,n);l.push(x)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],f=[];for(let p=0,u=c.length;p<u;p++){let x=c[p];f.push(x.toJSON(e.data))}f.length>0&&(s[l]=f,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let f=s[c];this.setAttribute(c,f.clone(t))}let r=e.morphAttributes;for(let c in r){let f=[],p=r[c];for(let u=0,x=p.length;u<x;u++)f.push(p[u].clone(t));this.morphAttributes[c]=f}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,f=o.length;c<f;c++){let p=o[c];this.addGroup(p.start,p.count,p.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var lu=new Y,im=new Y,sm=new rt,li=class{constructor(e=new Y(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=lu.subVectors(n,t).cross(im.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(lu),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||sm.getNormalMatrix(e),s=this.coplanarPoint(lu).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},rm=0,Os=class extends bi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:rm++}),this.uuid=Lo(),this.name="",this.type="Material",this.blending=Ir,this.side=ms,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Mu,this.blendDst=Su,this.blendEquation=Hs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Rt(0,0,0),this.blendAlpha=0,this.depthFunc=Mr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Vd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Na,this.stencilZFail=Na,this.stencilZPass=Na,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){it(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){it(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Rt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new li().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Tt().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Tt().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Xi=new Y,cu=new Y,ma=new Y,ga=new Y,$a=class{constructor(e=new Y,t=new Y(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Xi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Xi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Xi.copy(this.origin).addScaledVector(this.direction,t),Xi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){cu.copy(e).add(t).multiplyScalar(.5),ma.copy(t).sub(e).normalize(),ga.copy(this.origin).sub(cu);let r=e.distanceTo(t)*.5,o=-this.direction.dot(ma),a=ga.dot(this.direction),l=-ga.dot(ma),c=ga.lengthSq(),f=Math.abs(1-o*o),p,u,x,g;if(f>0)if(p=o*l-a,u=o*a-l,g=r*f,p>=0)if(u>=-g)if(u<=g){let M=1/f;p*=M,u*=M,x=p*(p+o*u+2*a)+u*(o*p+u+2*l)+c}else u=r,p=Math.max(0,-(o*u+a)),x=-p*p+u*(u+2*l)+c;else u=-r,p=Math.max(0,-(o*u+a)),x=-p*p+u*(u+2*l)+c;else u<=-g?(p=Math.max(0,-(-o*r+a)),u=p>0?-r:Math.min(Math.max(-r,-l),r),x=-p*p+u*(u+2*l)+c):u<=g?(p=0,u=Math.min(Math.max(-r,-l),r),x=u*(u+2*l)+c):(p=Math.max(0,-(o*r+a)),u=p>0?r:Math.min(Math.max(-r,-l),r),x=-p*p+u*(u+2*l)+c);else u=o>0?-r:r,p=Math.max(0,-(o*u+a)),x=-p*p+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,p),s&&s.copy(cu).addScaledVector(ma,u),x}intersectSphere(e,t){if(e.radius<0)return null;Xi.subVectors(e.center,this.origin);let n=Xi.dot(this.direction),s=Xi.dot(Xi)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,f=1/this.direction.y,p=1/this.direction.z,u=this.origin;return c>=0?(n=(e.min.x-u.x)*c,s=(e.max.x-u.x)*c):(n=(e.max.x-u.x)*c,s=(e.min.x-u.x)*c),f>=0?(r=(e.min.y-u.y)*f,o=(e.max.y-u.y)*f):(r=(e.max.y-u.y)*f,o=(e.min.y-u.y)*f),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),p>=0?(a=(e.min.z-u.z)*p,l=(e.max.z-u.z)*p):(a=(e.max.z-u.z)*p,l=(e.min.z-u.z)*p),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Xi)!==null}intersectTriangle(e,t,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,f=a.z,p=e.x-o.x,u=e.y-o.y,x=e.z-o.z,g=t.x-o.x,M=t.y-o.y,d=t.z-o.z,h=n.x-o.x,y=n.y-o.y,R=n.z-o.z,A=Math.abs(l),C=Math.abs(c),w=Math.abs(f),m,v,L,I,D,N,F,z,W,ne,O,q;if(A>=C&&A>=w?(L=l,N=p,W=g,q=h,l>=0?(m=c,v=f,I=u,D=x,F=M,z=d,ne=y,O=R):(m=f,v=c,I=x,D=u,F=d,z=M,ne=R,O=y)):C>=w?(L=c,N=u,W=M,q=y,c>=0?(m=f,v=l,I=x,D=p,F=d,z=g,ne=R,O=h):(m=l,v=f,I=p,D=x,F=g,z=d,ne=h,O=R)):(L=f,N=x,W=d,q=R,f>=0?(m=l,v=c,I=p,D=u,F=g,z=M,ne=h,O=y):(m=c,v=l,I=u,D=p,F=M,z=g,ne=y,O=h)),L===0)return null;let G=m/L,J=v/L,pe=1/L,ye=I-G*N,De=D-J*N,re=F-G*W,Se=z-J*W,ae=ne-G*q,Ae=O-J*q,xe=ae*Se-Ae*re,V=ye*Ae-De*ae,de=re*De-Se*ye;if(s){if(xe<0||V<0||de<0)return null}else if((xe<0||V<0||de<0)&&(xe>0||V>0||de>0))return null;let le=xe+V+de;if(le===0)return null;let Ie=pe*(xe*N+V*W+de*q);return(le>0?Ie<0:Ie>0)?null:this.at(Ie/le,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ja=class extends Os{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Rt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $n,this.combine=bu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},rd=new It,Ds=new $a,xa=new hs,od=new Y,_a=new Y,va=new Y,ya=new Y,ad=new Y,ld=new Y,cd=new Y,Ma=new Tt,Sa=new Tt,ba=new Tt,uu=new Yt,wa=new Yt,ud=new Y,Ea=new Y,$e=class extends wi{constructor(e=new mn,t=new Ja){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],o=s.morphAttributes[e],a=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(o&&l){wa.setScalar(0);for(let c=0,f=o.length;c<f;c++){let p=l[c];p!==0&&(uu.fromBufferAttribute(o[c],t),a?wa.addScaledVector(uu,p):wa.addScaledVector(uu.sub(n),p))}n.add(wa)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),xa.copy(n.boundingSphere),xa.applyMatrix4(r),Ds.copy(e.ray).recast(e.near),!(xa.containsPoint(Ds.origin)===!1&&(Ds.intersectSphere(xa,od)===null||Ds.origin.distanceToSquared(od)>(e.far-e.near)**2))&&(rd.copy(r).invert(),Ds.copy(e.ray).applyMatrix4(rd),!(n.boundingBox!==null&&Ds.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ds)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,f=r.attributes.uv1,p=r.attributes.normal,u=r.groups,x=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,M=u.length;g<M;g++){let d=u[g],h=o[d.materialIndex],y=Math.max(d.start,x.start),R=Math.min(a.count,Math.min(d.start+d.count,x.start+x.count));for(let A=y,C=R;A<C;A+=3){let w=a.getX(A),m=a.getX(A+1),v=a.getX(A+2);s=Ta(this,h,e,n,c,f,p,w,m,v),s&&(s.faceIndex=Math.floor(A/3),s.face.materialIndex=d.materialIndex,t.push(s))}}else{let g=Math.max(0,x.start),M=Math.min(a.count,x.start+x.count);for(let d=g,h=M;d<h;d+=3){let y=a.getX(d),R=a.getX(d+1),A=a.getX(d+2);s=Ta(this,o,e,n,c,f,p,y,R,A),s&&(s.faceIndex=Math.floor(d/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,M=u.length;g<M;g++){let d=u[g],h=o[d.materialIndex],y=Math.max(d.start,x.start),R=Math.min(l.count,Math.min(d.start+d.count,x.start+x.count));for(let A=y,C=R;A<C;A+=3){let w=A,m=A+1,v=A+2;s=Ta(this,h,e,n,c,f,p,w,m,v),s&&(s.faceIndex=Math.floor(A/3),s.face.materialIndex=d.materialIndex,t.push(s))}}else{let g=Math.max(0,x.start),M=Math.min(l.count,x.start+x.count);for(let d=g,h=M;d<h;d+=3){let y=d,R=d+1,A=d+2;s=Ta(this,o,e,n,c,f,p,y,R,A),s&&(s.faceIndex=Math.floor(d/3),t.push(s))}}}};function om(i,e,t,n,s,r,o,a){let l;if(e.side===xn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===ms,a),l===null)return null;Ea.copy(a),Ea.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Ea);return c<t.near||c>t.far?null:{distance:c,point:Ea.clone(),object:i}}function Ta(i,e,t,n,s,r,o,a,l,c){i.getVertexAttribute("position",a,_a),i.getVertexAttribute("position",l,va),i.getVertexAttribute("position",c,ya);let f=om(i,e,t,n,_a,va,ya,ud);if(f){let p=new Y;co.getBarycoord(ud,_a,va,ya,p),s&&(i.getVertexAttribute("uv",a,Ma),i.getVertexAttribute("uv",l,Sa),i.getVertexAttribute("uv",c,ba),f.uv=new Tt().addScaledVector(Ma,p.x).addScaledVector(Sa,p.y).addScaledVector(ba,p.z)),r&&(i.getVertexAttribute("uv1",a,Ma),i.getVertexAttribute("uv1",l,Sa),i.getVertexAttribute("uv1",c,ba),f.uv1=new Tt().addScaledVector(Ma,p.x).addScaledVector(Sa,p.y).addScaledVector(ba,p.z)),o&&(i.getVertexAttribute("normal",a,ad),i.getVertexAttribute("normal",l,ld),i.getVertexAttribute("normal",c,cd),f.normal=new Y().addScaledVector(ad,p.x).addScaledVector(ld,p.y).addScaledVector(cd,p.z),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new Y,materialIndex:0};co.getNormal(_a,va,ya,u.normal),f.face=u,f.barycoord=p}return f}var ci=class extends Cn{constructor(e=null,t=1,n=1,s,r,o,a,l,c=Vt,f=Vt,p,u){super(null,o,a,l,c,f,s,r,p,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Bs=class extends jt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},mr=new It,hd=new It,Aa=[],dd=new Ei,am=new It,no=new $e,io=new hs,Yi=class extends $e{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Bs(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,am)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ei),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,mr),dd.copy(e.boundingBox).applyMatrix4(mr),this.boundingBox.union(dd)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new hs),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,mr),io.copy(e.boundingSphere).applyMatrix4(mr),this.boundingSphere.union(io)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(no.geometry=this.geometry,no.material=this.material,no.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),io.copy(this.boundingSphere),io.applyMatrix4(n),e.ray.intersectsSphere(io)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,mr),hd.multiplyMatrices(n,mr),no.matrixWorld=hd,no.raycast(e,Aa);for(let o=0,a=Aa.length;o<a;o++){let l=Aa[o];l.instanceId=r,l.object=this,t.push(l)}Aa.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Bs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ci(new Float32Array(s*this.count),s,this.count,Ml,Wn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Ns=new hs,lm=new Tt(.5,.5),Ra=new Y,zs=class{constructor(e=new li,t=new li,n=new li,s=new li,r=new li,o=new li){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Zn,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],f=r[4],p=r[5],u=r[6],x=r[7],g=r[8],M=r[9],d=r[10],h=r[11],y=r[12],R=r[13],A=r[14],C=r[15];if(s[0].setComponents(c-o,x-f,h-g,C-y).normalize(),s[1].setComponents(c+o,x+f,h+g,C+y).normalize(),s[2].setComponents(c+a,x+p,h+M,C+R).normalize(),s[3].setComponents(c-a,x-p,h-M,C-R).normalize(),n)s[4].setComponents(l,u,d,A).normalize(),s[5].setComponents(c-l,x-u,h-d,C-A).normalize();else if(s[4].setComponents(c-l,x-u,h-d,C-A).normalize(),t===Zn)s[5].setComponents(c+l,x+u,h+d,C+A).normalize();else if(t===oo)s[5].setComponents(l,u,d,A).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ns.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ns.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ns)}intersectsSprite(e){Ns.center.set(0,0,0);let t=lm.distanceTo(e.center);return Ns.radius=.7071067811865476+t,Ns.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ns)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Ra.x=s.normal.x>0?e.max.x:e.min.x,Ra.y=s.normal.y>0?e.max.y:e.min.y,Ra.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ra)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},fd=new It,Ka=class i{constructor(){this.coordinateSystem=Zn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];fd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new zs),n[s].setFromProjectionMatrix(fd,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new zs),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var fo=class extends Cn{constructor(e=[],t=$i,n,s,r,o,a,l,c,f){super(e,t,n,s,r,o,a,l,c,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};var Zi=class extends Cn{constructor(e,t,n=ui,s,r,o,a=Vt,l=Vt,c,f=Si,p=1){if(f!==Si&&f!==Ci)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:p};super(u,s,r,o,a,l,f,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new wr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},po=class extends Zi{constructor(e,t=ui,n=$i,s,r,o=Vt,a=Vt,l,c=Si){let f={width:e,height:e,depth:1},p=[f,f,f,f,f,f];super(e,e,t,n,s,r,o,a,l,c),this.image=p,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},mo=class extends Cn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Tr=class i extends mn{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],f=[],p=[],u=0,x=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,s,o,2),g("x","z","y",1,-1,e,n,-t,s,o,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new pn(c,3)),this.setAttribute("normal",new pn(f,3)),this.setAttribute("uv",new pn(p,2));function g(M,d,h,y,R,A,C,w,m,v,L){let I=A/m,D=C/v,N=A/2,F=C/2,z=w/2,W=m+1,ne=v+1,O=0,q=0,G=new Y;for(let J=0;J<ne;J++){let pe=J*D-F;for(let ye=0;ye<W;ye++){let De=ye*I-N;G[M]=De*y,G[d]=pe*R,G[h]=z,c.push(G.x,G.y,G.z),G[M]=0,G[d]=0,G[h]=w>0?1:-1,f.push(G.x,G.y,G.z),p.push(ye/m),p.push(1-J/v),O+=1}}for(let J=0;J<v;J++)for(let pe=0;pe<m;pe++){let ye=u+pe+W*J,De=u+pe+W*(J+1),re=u+(pe+1)+W*(J+1),Se=u+(pe+1)+W*J;l.push(ye,De,Se),l.push(De,re,Se),q+=6}a.addGroup(x,q,L),x+=q,u+=O}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var go=class i extends mn{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new Y,f=new Tt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let p=0,u=3;p<=t;p++,u+=3){let x=n+p/t*s;c.x=e*Math.cos(x),c.y=e*Math.sin(x),o.push(c.x,c.y,c.z),a.push(0,0,1),f.x=(o[u]/e+1)/2,f.y=(o[u+1]/e+1)/2,l.push(f.x,f.y)}for(let p=1;p<=t;p++)r.push(p,p+1,0);this.setIndex(r),this.setAttribute("position",new pn(o,3)),this.setAttribute("normal",new pn(a,3)),this.setAttribute("uv",new pn(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}};var wn=class i extends mn{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,f=l+1,p=e/a,u=t/l,x=[],g=[],M=[],d=[];for(let h=0;h<f;h++){let y=h*u-o;for(let R=0;R<c;R++){let A=R*p-r;g.push(A,-y,0),M.push(0,0,1),d.push(R/a),d.push(1-h/l)}}for(let h=0;h<l;h++)for(let y=0;y<a;y++){let R=y+c*h,A=y+c*(h+1),C=y+1+c*(h+1),w=y+1+c*h;x.push(R,A,w),x.push(A,C,w)}this.setIndex(x),this.setAttribute("position",new pn(g,3)),this.setAttribute("normal",new pn(M,3)),this.setAttribute("uv",new pn(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var xo=class i extends mn{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,f=[],p=new Y,u=new Y,x=[],g=[],M=[],d=[];for(let h=0;h<=n;h++){let y=[],R=h/n,A=o+R*a,C=e*Math.cos(A),w=Math.sqrt(e*e-C*C),m=0;h===0&&o===0?m=.5/t:h===n&&l===Math.PI&&(m=-.5/t);for(let v=0;v<=t;v++){let L=v/t,I=s+L*r;p.x=-w*Math.cos(I),p.y=C,p.z=w*Math.sin(I),g.push(p.x,p.y,p.z),u.copy(p).normalize(),M.push(u.x,u.y,u.z),d.push(L+m,1-R),y.push(c++)}f.push(y)}for(let h=0;h<n;h++)for(let y=0;y<t;y++){let R=f[h][y+1],A=f[h][y],C=f[h+1][y],w=f[h+1][y+1];(h!==0||o>0)&&x.push(R,A,w),(h!==n-1||l<Math.PI)&&x.push(A,C,w)}this.setIndex(x),this.setAttribute("position",new pn(g,3)),this.setAttribute("normal",new pn(M,3)),this.setAttribute("uv",new pn(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};function Gs(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(pd(s))s.isRenderTargetTexture?(it("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(pd(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function En(i){let e={};for(let t=0;t<i.length;t++){let n=Gs(i[t]);for(let s in n)e[s]=n[s]}return e}function pd(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function cm(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Yu(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:wt.workingColorSpace}var ef={clone:Gs,merge:En},um=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,hm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,tn=class extends Os{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=um,this.fragmentShader=hm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Gs(e.uniforms),this.uniformsGroups=cm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Rt().setHex(s.value);break;case"v2":this.uniforms[n].value=new Tt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new Y().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Yt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new rt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new It().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Qa=class extends tn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var ja=class extends Os{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=kd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},el=class extends Os{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function gr(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Ca(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var ds=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},tl=class extends ds{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:du,endingEnd:du}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case fu:r=e,a=2*t-n;break;case pu:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case fu:o=e,l=2*n-t;break;case pu:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,f=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*f,this._offsetNext=o*f}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,f=this._offsetPrev,p=this._offsetNext,u=this._weightPrev,x=this._weightNext,g=(n-t)/(s-t),M=g*g,d=M*g,h=-u*d+2*u*M-u*g,y=(1+u)*d+(-1.5-2*u)*M+(-.5+u)*g+1,R=(-1-x)*d+(1.5+x)*M+.5*g,A=x*d-x*M;for(let C=0;C!==a;++C)r[C]=h*o[f+C]+y*o[c+C]+R*o[l+C]+A*o[p+C];return r}},nl=class extends ds{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,f=(n-t)/(s-t),p=1-f;for(let u=0;u!==a;++u)r[u]=o[c+u]*p+o[l+u]*f;return r}},il=class extends ds{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},sl=class extends ds{interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,f=this.inTangents,p=this.outTangents;if(!f||!p){let g=(n-t)/(s-t),M=1-g;for(let d=0;d!==a;++d)r[d]=o[c+d]*M+o[l+d]*g;return r}let u=a*2,x=e-1;for(let g=0;g!==a;++g){let M=o[c+g],d=o[l+g],h=x*u+g*2,y=p[h],R=p[h+1],A=e*u+g*2,C=f[A],w=f[A+1],m=fm(n,t,y,C,s);r[g]=tf(m,M,R,w,d)}return r}};function tf(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function dm(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function fm(i,e,t,n,s){let r=(i-e)/(s-e);for(let o=0;o<8;o++){let a=tf(r,e,t,n,s)-i;if(Math.abs(a)<1e-10)break;let l=dm(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Vn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=gr(t,this.TimeBufferType),this.values=gr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:gr(e.times,Array),values:gr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Ca(e.settings)&&(n.settings={inTangents:gr(e.settings.inTangents,Array),outTangents:gr(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new il(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new nl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new tl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new sl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case so:t=this.InterpolantFactoryMethodDiscrete;break;case Wa:t=this.InterpolantFactoryMethodLinear;break;case Da:t=this.InterpolantFactoryMethodSmooth;break;case hu:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return it("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return so;case this.InterpolantFactoryMethodLinear:return Wa;case this.InterpolantFactoryMethodSmooth:return Da;case this.InterpolantFactoryMethodBezier:return hu}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Ca(this.settings)&&(md(this.settings.inTangents,e),md(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Ca(this.settings)&&(gd(this.settings.inTangents,e),gd(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(tt("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(tt("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){tt("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){tt("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&zp(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){tt("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Da,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],f=e[a+1];if(c!==f&&(a!==1||c!==e[0]))if(s)l=!0;else{let p=a*n,u=p-n,x=p+n;for(let g=0;g!==n;++g){let M=t[p+g];if(M!==t[u+g]||M!==t[x+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let p=a*n,u=o*n;for(let x=0;x!==n;++x)t[u+x]=t[p+x]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Ca(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function md(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function gd(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Vn.prototype.ValueTypeName="";Vn.prototype.TimeBufferType=Float32Array;Vn.prototype.ValueBufferType=Float32Array;Vn.prototype.DefaultInterpolation=Wa;var fs=class extends Vn{constructor(e,t,n){super(e,t,n)}};fs.prototype.ValueTypeName="bool";fs.prototype.ValueBufferType=Array;fs.prototype.DefaultInterpolation=so;fs.prototype.InterpolantFactoryMethodLinear=void 0;fs.prototype.InterpolantFactoryMethodSmooth=void 0;var rl=class extends Vn{constructor(e,t,n,s){super(e,t,n,s)}};rl.prototype.ValueTypeName="color";var ol=class extends Vn{constructor(e,t,n,s){super(e,t,n,s)}};ol.prototype.ValueTypeName="number";var al=class extends ds{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let f=c+a;c!==f;c+=4)an.slerpFlat(r,0,o,c-a,o,c,l);return r}},_o=class extends Vn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new al(this.times,this.values,this.getValueSize(),e)}};_o.prototype.ValueTypeName="quaternion";_o.prototype.InterpolantFactoryMethodSmooth=void 0;var ps=class extends Vn{constructor(e,t,n){super(e,t,n)}};ps.prototype.ValueTypeName="string";ps.prototype.ValueBufferType=Array;ps.prototype.DefaultInterpolation=so;ps.prototype.InterpolantFactoryMethodLinear=void 0;ps.prototype.InterpolantFactoryMethodSmooth=void 0;var ll=class extends Vn{constructor(e,t,n,s){super(e,t,n,s)}};ll.prototype.ValueTypeName="vector";var Ua={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(xd(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!xd(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function xd(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var cl=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(f){a++,r===!1&&s.onStart!==void 0&&s.onStart(f,o,a),r=!0},this.itemEnd=function(f){o++,s.onProgress!==void 0&&s.onProgress(f,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(f){s.onError!==void 0&&s.onError(f)},this.resolveURL=function(f){return f=f.normalize("NFC"),l?l(f):f},this.setURLModifier=function(f){return l=f,this},this.addHandler=function(f,p){return c.push(f,p),this},this.removeHandler=function(f){let p=c.indexOf(f);return p!==-1&&c.splice(p,2),this},this.getHandler=function(f){for(let p=0,u=c.length;p<u;p+=2){let x=c[p],g=c[p+1];if(x.global&&(x.lastIndex=0),x.test(f))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},nf=new cl,Ar=class{constructor(e){this.manager=e!==void 0?e:nf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Ar.DEFAULT_MATERIAL_NAME="__DEFAULT";var xr=new WeakMap,ul=class extends Ar{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Ua.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let p=xr.get(o);p===void 0&&(p=[],xr.set(o,p)),p.push({onLoad:t,onError:s})}return o}let a=Sr("img");function l(){f(),t&&t(this);let p=xr.get(this)||[];for(let u=0;u<p.length;u++){let x=p[u];x.onLoad&&x.onLoad(this)}xr.delete(this),r.manager.itemEnd(e)}function c(p){f(),s&&s(p),Ua.remove(`image:${e}`);let u=xr.get(this)||[];for(let x=0;x<u.length;x++){let g=u[x];g.onError&&g.onError(p)}xr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function f(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Ua.add(`image:${e}`,a),r.manager.itemStart(e),a.fetchPriority=this.priority,a.src=e,a}};var vo=class extends Ar{constructor(e){super(e)}load(e,t,n,s){let r=new Cn,o=new ul(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}};var Ia=new Y,Pa=new an,vi=new Y,yo=class extends wi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new It,this.projectionMatrix=new It,this.projectionMatrixInverse=new It,this.coordinateSystem=Zn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Ia,Pa,vi),vi.x===1&&vi.y===1&&vi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ia,Pa,vi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Ia,Pa,vi),vi.x===1&&vi.y===1&&vi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ia,Pa,vi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},cs=new Y,_d=new Tt,vd=new Tt,gn=class extends yo{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Xa*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Vc*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Xa*2*Math.atan(Math.tan(Vc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){cs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(cs.x,cs.y).multiplyScalar(-e/cs.z),cs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(cs.x,cs.y).multiplyScalar(-e/cs.z)}getViewSize(e,t){return this.getViewBounds(e,_d,vd),t.subVectors(vd,_d)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Vc*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var hl=class extends yo{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=f*this.view.offsetY,l=a-f*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var Mo=class extends mn{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var _r=-90,vr=1,Rr=class extends wi{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new gn(_r,vr,e,t);s.layers=this.layers,this.add(s);let r=new gn(_r,vr,e,t);r.layers=this.layers,this.add(r);let o=new gn(_r,vr,e,t);o.layers=this.layers,this.add(o);let a=new gn(_r,vr,e,t);a.layers=this.layers,this.add(a);let l=new gn(_r,vr,e,t);l.layers=this.layers,this.add(l);let c=new gn(_r,vr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===Zn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===oo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,f]=this.children,p=e.getRenderTarget(),u=e.getActiveCubeFace(),x=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let M=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let d=!1;e.isWebGLRenderer===!0?d=e.state.buffers.depth.getReversed():d=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=M,e.setRenderTarget(n,5,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,f),e.setRenderTarget(p,u,x),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},dl=class extends gn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Zu="\\[\\]\\.:\\/",pm=new RegExp("["+Zu+"]","g"),$u="[^"+Zu+"]",mm="[^"+Zu.replace("\\.","")+"]",gm=/((?:WC+[\/:])*)/.source.replace("WC",$u),xm=/(WCOD+)?/.source.replace("WCOD",mm),_m=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",$u),vm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",$u),ym=new RegExp("^"+gm+xm+_m+vm+"$"),Mm=["material","materials","bones","map"],La=["__proto__","constructor","prototype"],mu=class{constructor(e,t,n){let s=n||qt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},qt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(pm,"")}static parseTrackName(e){let t=ym.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Mm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){it("PropertyBinding: No target node found for track: "+this.path+".");return}if(La.includes(n)||La.includes(t.objectIndex)||La.includes(s)||La.includes(r)){tt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){tt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){tt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){tt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let f=0;f<e.length;f++)if(e[f].name===c){c=f;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){tt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){tt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){tt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){tt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;tt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){tt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){tt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(o[r]===void 0){tt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};qt.Composite=mu;qt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};qt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};qt.prototype.GetterByBindingType=[qt.prototype._getValue_direct,qt.prototype._getValue_array,qt.prototype._getValue_arrayElement,qt.prototype._getValue_toArray];qt.prototype.SetterByBindingTypeAndVersioning=[[qt.prototype._setValue_direct,qt.prototype._setValue_direct_setNeedsUpdate,qt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[qt.prototype._setValue_array,qt.prototype._setValue_array_setNeedsUpdate,qt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[qt.prototype._setValue_arrayElement,qt.prototype._setValue_arrayElement_setNeedsUpdate,qt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[qt.prototype._setValue_fromArray,qt.prototype._setValue_fromArray_setNeedsUpdate,qt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Xv=new Float32Array(1);var th=class th{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};th.prototype.isMatrix2=!0;var gu=th;function Ju(i,e,t,n){let s=Sm(n);switch(t){case Ou:return i*e;case Ml:return i*e/s.components*s.byteLength;case Sl:return i*e/s.components*s.byteLength;case xs:return i*e*2/s.components*s.byteLength;case bl:return i*e*2/s.components*s.byteLength;case Bu:return i*e*3/s.components*s.byteLength;case Pn:return i*e*4/s.components*s.byteLength;case wl:return i*e*4/s.components*s.byteLength;case To:case Ao:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ro:case Co:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Tl:case Rl:return Math.max(i,16)*Math.max(e,8)/4;case El:case Al:return Math.max(i,8)*Math.max(e,8)/2;case Cl:case Il:case Ll:case Dl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Pl:case Io:case Nl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ul:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Fl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Ol:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Bl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case zl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case kl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Hl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Vl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Gl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Wl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Xl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case ql:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Yl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Zl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case $l:case Jl:case Kl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Ql:case jl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Po:case ec:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Sm(i){switch(i){case Gn:case Du:return{byteLength:1,components:1};case Pr:case Nu:case hi:return{byteLength:2,components:1};case vl:case yl:return{byteLength:2,components:4};case ui:case _l:case Wn:return{byteLength:4,components:1};case Uu:case Fu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?it("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Ef(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function wm(i){let e=new WeakMap;function t(l,c){let f=l.array,p=l.usage,u=f.byteLength,x=i.createBuffer();i.bindBuffer(c,x),i.bufferData(c,f,p),l.onUploadCallback();let g;if(f instanceof Float32Array)g=i.FLOAT;else if(typeof Float16Array<"u"&&f instanceof Float16Array)g=i.HALF_FLOAT;else if(f instanceof Uint16Array)g=i.UNSIGNED_SHORT;else if(f instanceof Int16Array)g=i.SHORT;else if(f instanceof Uint32Array)g=i.UNSIGNED_INT;else if(f instanceof Int32Array)g=i.INT;else if(f instanceof Int8Array)g=i.BYTE;else if(f instanceof Uint8Array)g=i.UNSIGNED_BYTE;else if(f instanceof Uint8ClampedArray)g=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:x,type:g,bytesPerElement:f.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,c,f){let p=c.array,u=c.updateRanges;if(i.bindBuffer(f,l),u.length===0)i.bufferSubData(f,0,p);else{u.sort(s);let x=0;for(let g=1;g<u.length;g++){let M=u[x],d=u[g];d.start<=M.start+M.count+1?M.count=Math.max(M.count,d.start+d.count-M.start):(++x,u[x]=d)}u.length=x+1;for(let g=0,M=u.length;g<M;g++){let d=u[g];i.bufferSubData(f,d.start*p.BYTES_PER_ELEMENT,p,d.start,d.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let p=e.get(l);(!p||p.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let f=e.get(l);if(f===void 0)e.set(l,t(l,c));else if(f.version<l.version){if(f.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(f.buffer,l,c),f.version=l.version}}return{get:r,remove:o,update:a}}var Em=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Tm=`#ifdef USE_ALPHAHASH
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
#endif`,Am=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Rm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Cm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Im=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Pm=`#ifdef USE_AOMAP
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
#endif`,Lm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Dm=`#ifdef USE_BATCHING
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
#endif`,Nm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Um=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Fm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Om=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Bm=`#ifdef USE_IRIDESCENCE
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
#endif`,zm=`#ifdef USE_BUMPMAP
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
#endif`,km=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Hm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Vm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Gm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Wm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Xm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,qm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Ym=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Zm=`#define PI 3.141592653589793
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
} // validated`,$m=`vec3 transformedNormal = objectNormal;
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
#endif`,Jm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Km=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Qm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,jm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,e0="gl_FragColor = linearToOutputTexel( gl_FragColor );",t0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,n0=`#ifdef USE_ENVMAP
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
#endif`,i0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,s0=`#ifdef USE_ENVMAP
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
#endif`,r0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,o0=`#ifdef USE_ENVMAP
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
#endif`,a0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,l0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,c0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,u0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,h0=`#ifdef USE_GRADIENTMAP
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
}`,d0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,f0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,p0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,m0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,g0=`#ifdef USE_ANISOTROPY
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
#endif`,x0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,_0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,v0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,y0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,M0=`PhysicalMaterial material;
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
#endif`,S0=`uniform sampler2D dfgLUT;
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
}`,b0=`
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
#endif`,w0=`#if defined( RE_IndirectDiffuse )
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
#endif`,E0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,T0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,A0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,R0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,C0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,I0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,P0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,L0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,D0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,N0=`#if defined( USE_POINTS_UV )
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
#endif`,U0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,F0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,O0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,B0=`#if defined( USE_MORPHCOLORS )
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
#endif`,z0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,k0=`#ifdef USE_MORPHTARGETS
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
#endif`,H0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,V0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,G0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,W0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,X0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,q0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Y0=`#ifdef USE_NORMALMAP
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
#endif`,Z0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,$0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,J0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,K0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Q0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,j0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,eg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,tg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ng=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ig=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,sg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,rg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,og=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ag=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,lg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,cg=`float getShadowMask() {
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
}`,ug=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,hg=`#ifdef USE_SKINNING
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
#endif`,dg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,fg=`#ifdef USE_SKINNING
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
#endif`,pg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,mg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,gg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,xg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,_g=`#ifdef USE_TRANSMISSION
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
#endif`,vg=`#ifdef USE_TRANSMISSION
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
#endif`,yg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Mg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Sg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,bg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,wg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Eg=`uniform sampler2D t2D;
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
}`,Tg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ag=`uniform float backgroundBlurriness;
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
}`,Rg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Cg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ig=`#include <common>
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
}`,Pg=`#if DEPTH_PACKING == 3200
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
}`,Lg=`#define DISTANCE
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
}`,Dg=`#define DISTANCE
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
}`,Ng=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ug=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Fg=`uniform float scale;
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
}`,Og=`uniform vec3 diffuse;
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
}`,Bg=`#include <common>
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
}`,zg=`uniform vec3 diffuse;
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
}`,kg=`#define LAMBERT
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
}`,Hg=`#define LAMBERT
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
}`,Vg=`#define MATCAP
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
}`,Gg=`#define MATCAP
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
}`,Wg=`#define NORMAL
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
}`,Xg=`#define NORMAL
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
}`,qg=`#define PHONG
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
}`,Yg=`#define PHONG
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
}`,Zg=`#define STANDARD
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
}`,$g=`#define STANDARD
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
}`,Jg=`#define TOON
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
}`,Kg=`#define TOON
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
}`,Qg=`uniform float size;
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
}`,jg=`uniform vec3 diffuse;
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
}`,ex=`#include <common>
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
}`,tx=`uniform vec3 color;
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
}`,nx=`uniform float rotation;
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
}`,ix=`uniform vec3 diffuse;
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
}`,xt={alphahash_fragment:Em,alphahash_pars_fragment:Tm,alphamap_fragment:Am,alphamap_pars_fragment:Rm,alphatest_fragment:Cm,alphatest_pars_fragment:Im,aomap_fragment:Pm,aomap_pars_fragment:Lm,batching_pars_vertex:Dm,batching_vertex:Nm,begin_vertex:Um,beginnormal_vertex:Fm,bsdfs:Om,iridescence_fragment:Bm,bumpmap_pars_fragment:zm,clipping_planes_fragment:km,clipping_planes_pars_fragment:Hm,clipping_planes_pars_vertex:Vm,clipping_planes_vertex:Gm,color_fragment:Wm,color_pars_fragment:Xm,color_pars_vertex:qm,color_vertex:Ym,common:Zm,defaultnormal_vertex:$m,displacementmap_pars_vertex:Jm,displacementmap_vertex:Km,emissivemap_fragment:Qm,emissivemap_pars_fragment:jm,colorspace_fragment:e0,colorspace_pars_fragment:t0,envmap_fragment:n0,envmap_common_pars_fragment:i0,envmap_pars_fragment:s0,envmap_pars_vertex:r0,envmap_physical_pars_fragment:g0,envmap_vertex:o0,fog_vertex:a0,fog_pars_vertex:l0,fog_fragment:c0,fog_pars_fragment:u0,gradientmap_pars_fragment:h0,lightmap_pars_fragment:d0,lights_lambert_fragment:f0,lights_lambert_pars_fragment:p0,lights_pars_begin:m0,lights_toon_fragment:x0,lights_toon_pars_fragment:_0,lights_phong_fragment:v0,lights_phong_pars_fragment:y0,lights_physical_fragment:M0,lights_physical_pars_fragment:S0,lights_fragment_begin:b0,lights_fragment_maps:w0,lights_fragment_end:E0,lightprobes_pars_fragment:T0,logdepthbuf_fragment:A0,logdepthbuf_pars_fragment:R0,logdepthbuf_pars_vertex:C0,logdepthbuf_vertex:I0,map_fragment:P0,map_pars_fragment:L0,map_particle_fragment:D0,map_particle_pars_fragment:N0,metalnessmap_fragment:U0,metalnessmap_pars_fragment:F0,morphinstance_vertex:O0,morphcolor_vertex:B0,morphnormal_vertex:z0,morphtarget_pars_vertex:k0,morphtarget_vertex:H0,normal_fragment_begin:V0,normal_fragment_maps:G0,normal_pars_fragment:W0,normal_pars_vertex:X0,normal_vertex:q0,normalmap_pars_fragment:Y0,clearcoat_normal_fragment_begin:Z0,clearcoat_normal_fragment_maps:$0,clearcoat_pars_fragment:J0,iridescence_pars_fragment:K0,opaque_fragment:Q0,packing:j0,premultiplied_alpha_fragment:eg,project_vertex:tg,dithering_fragment:ng,dithering_pars_fragment:ig,roughnessmap_fragment:sg,roughnessmap_pars_fragment:rg,shadowmap_pars_fragment:og,shadowmap_pars_vertex:ag,shadowmap_vertex:lg,shadowmask_pars_fragment:cg,skinbase_vertex:ug,skinning_pars_vertex:hg,skinning_vertex:dg,skinnormal_vertex:fg,specularmap_fragment:pg,specularmap_pars_fragment:mg,tonemapping_fragment:gg,tonemapping_pars_fragment:xg,transmission_fragment:_g,transmission_pars_fragment:vg,uv_pars_fragment:yg,uv_pars_vertex:Mg,uv_vertex:Sg,worldpos_vertex:bg,background_vert:wg,background_frag:Eg,backgroundCube_vert:Tg,backgroundCube_frag:Ag,cube_vert:Rg,cube_frag:Cg,depth_vert:Ig,depth_frag:Pg,distance_vert:Lg,distance_frag:Dg,equirect_vert:Ng,equirect_frag:Ug,linedashed_vert:Fg,linedashed_frag:Og,meshbasic_vert:Bg,meshbasic_frag:zg,meshlambert_vert:kg,meshlambert_frag:Hg,meshmatcap_vert:Vg,meshmatcap_frag:Gg,meshnormal_vert:Wg,meshnormal_frag:Xg,meshphong_vert:qg,meshphong_frag:Yg,meshphysical_vert:Zg,meshphysical_frag:$g,meshtoon_vert:Jg,meshtoon_frag:Kg,points_vert:Qg,points_frag:jg,shadow_vert:ex,shadow_frag:tx,sprite_vert:nx,sprite_frag:ix},Uo=class extends In{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new fo(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Tr(5,5,5),r=new tn({name:"CubemapFromEquirect",uniforms:Gs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:xn,blending:ks});r.uniforms.tEquirect.value=t;let o=new $e(s,r),a=t.minFilter;return t.minFilter===Ri&&(t.minFilter=en),new Rr(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},sc=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Rr(1,10,null),this._boxMesh=new $e(new Tr(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===$i||e.mapping===gs?(this._cubemapMaterial===null&&(this._cubemapMaterial=rf(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=sf(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=rf(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=sf(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function rc(i,e,t){return new Uo(i,{minFilter:Ri,generateMipmaps:e,type:hi,colorSpace:Us,depthBuffer:t})}function Dr(i,e,t){return new tn({name:i,uniforms:e,vertexShader:xt.cube_vert,fragmentShader:t,side:xn,blending:ks,depthTest:!1,depthWrite:!1})}function sf(i){return Dr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function rf(i){return Dr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var sx=256,of=256,rx=512,sh=class{constructor(e){this._cubeMapGenerator=new sc(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(tc(6/r),16),sx),a=Math.min(2*o,of),l=2/a,c=2/o,f=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=rc(o,!1,!1),n.texture.minFilter=en);let p=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=ox());let u=this._blurMaterial.uniforms;return u.envMap.value=p.texture,u.falloff.value=-.5/(f*f),u.level.value=Math.log2(p.width/a),u.sourceSize.value=a,u.radius.value=o>16?Math.ceil(4*f/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===$i||e.mapping===gs?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(tc(s),of),rx);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=rc(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function ox(){return Dr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Ue={common:{diffuse:{value:new Rt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new rt},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new rt}},envmap:{envMap:{value:null},envMapRotation:{value:new rt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new rt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new rt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new rt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new rt},normalScale:{value:new Tt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new rt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new rt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new rt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new rt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Rt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Rt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0},uvTransform:{value:new rt}},sprite:{diffuse:{value:new Rt(16777215)},opacity:{value:1},center:{value:new Tt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new rt},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0}}},Pi={basic:{uniforms:En([Ue.common,Ue.specularmap,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.fog]),vertexShader:xt.meshbasic_vert,fragmentShader:xt.meshbasic_frag},lambert:{uniforms:En([Ue.common,Ue.specularmap,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.fog,Ue.lights,{emissive:{value:new Rt(0)},envMapIntensity:{value:1}}]),vertexShader:xt.meshlambert_vert,fragmentShader:xt.meshlambert_frag},phong:{uniforms:En([Ue.common,Ue.specularmap,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.fog,Ue.lights,{emissive:{value:new Rt(0)},specular:{value:new Rt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:xt.meshphong_vert,fragmentShader:xt.meshphong_frag},standard:{uniforms:En([Ue.common,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.roughnessmap,Ue.metalnessmap,Ue.fog,Ue.lights,{emissive:{value:new Rt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:xt.meshphysical_vert,fragmentShader:xt.meshphysical_frag},toon:{uniforms:En([Ue.common,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.gradientmap,Ue.fog,Ue.lights,{emissive:{value:new Rt(0)}}]),vertexShader:xt.meshtoon_vert,fragmentShader:xt.meshtoon_frag},matcap:{uniforms:En([Ue.common,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.fog,{matcap:{value:null}}]),vertexShader:xt.meshmatcap_vert,fragmentShader:xt.meshmatcap_frag},points:{uniforms:En([Ue.points,Ue.fog]),vertexShader:xt.points_vert,fragmentShader:xt.points_frag},dashed:{uniforms:En([Ue.common,Ue.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:xt.linedashed_vert,fragmentShader:xt.linedashed_frag},depth:{uniforms:En([Ue.common,Ue.displacementmap]),vertexShader:xt.depth_vert,fragmentShader:xt.depth_frag},normal:{uniforms:En([Ue.common,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,{opacity:{value:1}}]),vertexShader:xt.meshnormal_vert,fragmentShader:xt.meshnormal_frag},sprite:{uniforms:En([Ue.sprite,Ue.fog]),vertexShader:xt.sprite_vert,fragmentShader:xt.sprite_frag},background:{uniforms:{uvTransform:{value:new rt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:xt.background_vert,fragmentShader:xt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new rt}},vertexShader:xt.backgroundCube_vert,fragmentShader:xt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:xt.cube_vert,fragmentShader:xt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:xt.equirect_vert,fragmentShader:xt.equirect_frag},distance:{uniforms:En([Ue.common,Ue.displacementmap,{referencePosition:{value:new Y},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:xt.distance_vert,fragmentShader:xt.distance_frag},shadow:{uniforms:En([Ue.lights,Ue.fog,{color:{value:new Rt(0)},opacity:{value:1}}]),vertexShader:xt.shadow_vert,fragmentShader:xt.shadow_frag}};Pi.physical={uniforms:En([Pi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new rt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new rt},clearcoatNormalScale:{value:new Tt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new rt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new rt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new rt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new rt},sheen:{value:0},sheenColor:{value:new Rt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new rt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new rt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new rt},transmissionSamplerSize:{value:new Tt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new rt},attenuationDistance:{value:0},attenuationColor:{value:new Rt(0)},specularColor:{value:new Rt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new rt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new rt},anisotropyVector:{value:new Tt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new rt}}]),vertexShader:xt.meshphysical_vert,fragmentShader:xt.meshphysical_frag};var nc={r:0,b:0,g:0},ax=new It,Tf=new rt;Tf.set(-1,0,0,0,1,0,0,0,1);function lx(i,e,t,n,s,r){let o=new Rt(0),a=s===!0?0:1,l,c,f=null,p=0,u=null,x=new WeakMap,g=null;function M(C){let w=C.isScene===!0?C.background:null;if(w&&w.isTexture){let m=w.mapping;(m===$i||m===gs||m===wo||m===Eo)&&C.backgroundBlurriness>0&&w.isPMREMTexture===!1?w=d(C):w=e.get(w)}return w}function d(C){let w=C.background,m=x.get(C);m===void 0&&(m={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){m.texture.removeEventListener("dispose",m.onTextureDispose),m.texture=null,m.renderTarget.dispose(),m.renderTarget=null}},x.set(C,m));let v=C.backgroundBlurriness;if(m.texture!==w||m.version!==w.pmremVersion||m.blurriness!==v){let L=w.image;if(!(L&&(w.isCubeTexture===!0?L.length===6&&L.includes(void 0)===!1:L.height>0)))return null;g===null&&(g=new sh(i)),m.renderTarget=g.fromTexture(w,v,m.renderTarget),m.texture!==w&&(m.texture!==null&&m.texture.removeEventListener("dispose",m.onTextureDispose),w.addEventListener("dispose",m.onTextureDispose),m.texture=w),m.version=w.pmremVersion,m.blurriness=v}return m.renderTarget.texture}function h(C){let w=!1,m=M(C);m===null?R(o,a):m&&m.isColor&&(R(m,1),w=!0);let v=i.xr.getEnvironmentBlendMode();v==="additive"?t.buffers.color.setClear(0,0,0,1,r):v==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||w)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(C,w){let m=M(w);m&&m.isCubeTexture?(c===void 0&&(c=new $e(new Tr(1,1,1),new tn({name:"BackgroundCubeMaterial",uniforms:Gs(Pi.backgroundCube.uniforms),vertexShader:Pi.backgroundCube.vertexShader,fragmentShader:Pi.backgroundCube.fragmentShader,side:xn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(v,L,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=m,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(ax.makeRotationFromEuler(w.backgroundRotation)).transpose(),m.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Tf),c.material.toneMapped=wt.getTransfer(m.colorSpace)!==Dt,(f!==m||p!==m.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,f=m,p=m.version,u=i.toneMapping),c.layers.enableAll(),C.unshift(c,c.geometry,c.material,0,0,null)):m&&m.isTexture&&(l===void 0&&(l=new $e(new wn(2,2),new tn({name:"BackgroundMaterial",uniforms:Gs(Pi.background.uniforms),vertexShader:Pi.background.vertexShader,fragmentShader:Pi.background.fragmentShader,side:ms,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=m,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=wt.getTransfer(m.colorSpace)!==Dt,m.matrixAutoUpdate===!0&&m.updateMatrix(),l.material.uniforms.uvTransform.value.copy(m.matrix),(f!==m||p!==m.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,f=m,p=m.version,u=i.toneMapping),l.layers.enableAll(),C.unshift(l,l.geometry,l.material,0,0,null))}function R(C,w){C.getRGB(nc,Yu(i)),t.buffers.color.setClear(nc.r,nc.g,nc.b,w,r)}function A(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),x=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return o},setClearColor:function(C,w=1){o.set(C),a=w,R(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(C){a=C,R(o,a)},render:h,addToRenderList:y,dispose:A}}function cx(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,o=!1;function a(D,N,F,z,W){let ne=!1,O=p(D,z,F,N);r!==O&&(r=O,c(r.object)),ne=x(D,z,F,W),ne&&g(D,z,F,W),W!==null&&e.update(W,i.ELEMENT_ARRAY_BUFFER),(ne||o)&&(o=!1,A(D,N,F,z),W!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(W).buffer))}function l(){return i.createVertexArray()}function c(D){return i.bindVertexArray(D)}function f(D){return i.deleteVertexArray(D)}function p(D,N,F,z){let W=z.wireframe===!0,ne=n[N.id];ne===void 0&&(ne={},n[N.id]=ne);let O=D.isInstancedMesh===!0?D.id:0,q=ne[O];q===void 0&&(q={},ne[O]=q);let G=q[F.id];G===void 0&&(G={},q[F.id]=G);let J=G[W];return J===void 0&&(J=u(l()),G[W]=J),J}function u(D){let N=[],F=[],z=[];for(let W=0;W<t;W++)N[W]=0,F[W]=0,z[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:F,attributeDivisors:z,object:D,attributes:{},index:null}}function x(D,N,F,z){let W=r.attributes,ne=N.attributes,O=0,q=F.getAttributes();for(let G in q)if(q[G].location>=0){let pe=W[G],ye=ne[G];if(ye===void 0&&(G==="instanceMatrix"&&D.instanceMatrix&&(ye=D.instanceMatrix),G==="instanceColor"&&D.instanceColor&&(ye=D.instanceColor)),pe===void 0||pe.attribute!==ye||ye&&pe.data!==ye.data)return!0;O++}return r.attributesNum!==O||r.index!==z}function g(D,N,F,z){let W={},ne=N.attributes,O=0,q=F.getAttributes();for(let G in q)if(q[G].location>=0){let pe=ne[G];pe===void 0&&(G==="instanceMatrix"&&D.instanceMatrix&&(pe=D.instanceMatrix),G==="instanceColor"&&D.instanceColor&&(pe=D.instanceColor));let ye={};ye.attribute=pe,pe&&pe.data&&(ye.data=pe.data),W[G]=ye,O++}r.attributes=W,r.attributesNum=O,r.index=z}function M(){let D=r.newAttributes;for(let N=0,F=D.length;N<F;N++)D[N]=0}function d(D){h(D,0)}function h(D,N){let F=r.newAttributes,z=r.enabledAttributes,W=r.attributeDivisors;F[D]=1,z[D]===0&&(i.enableVertexAttribArray(D),z[D]=1),W[D]!==N&&(i.vertexAttribDivisor(D,N),W[D]=N)}function y(){let D=r.newAttributes,N=r.enabledAttributes;for(let F=0,z=N.length;F<z;F++)N[F]!==D[F]&&(i.disableVertexAttribArray(F),N[F]=0)}function R(D,N,F,z,W,ne,O){O===!0?i.vertexAttribIPointer(D,N,F,W,ne):i.vertexAttribPointer(D,N,F,z,W,ne)}function A(D,N,F,z){M();let W=z.attributes,ne=F.getAttributes(),O=N.defaultAttributeValues;for(let q in ne){let G=ne[q];if(G.location>=0){let J=W[q];if(J===void 0&&(q==="instanceMatrix"&&D.instanceMatrix&&(J=D.instanceMatrix),q==="instanceColor"&&D.instanceColor&&(J=D.instanceColor)),J!==void 0){let pe=J.normalized,ye=J.itemSize,De=e.get(J);if(De===void 0)continue;let re=De.buffer,Se=De.type,ae=De.bytesPerElement,Ae=Se===i.INT||Se===i.UNSIGNED_INT||J.gpuType===_l;if(J.isInterleavedBufferAttribute){let xe=J.data,V=xe.isInterleavedBuffer===!0?xe.stride:xe.itemSize,de=J.offset;if(xe.isInstancedInterleavedBuffer||xe.isInstancedBufferAttribute){for(let le=0;le<G.locationSize;le++)h(G.location+le,xe.meshPerAttribute);D.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=xe.meshPerAttribute*xe.count)}else for(let le=0;le<G.locationSize;le++)d(G.location+le);i.bindBuffer(i.ARRAY_BUFFER,re);for(let le=0;le<G.locationSize;le++)R(G.location+le,ye/G.locationSize,Se,pe,V*ae,(de+ye/G.locationSize*le)*ae,Ae)}else{if(J.isInstancedBufferAttribute){for(let xe=0;xe<G.locationSize;xe++)h(G.location+xe,J.meshPerAttribute);D.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let xe=0;xe<G.locationSize;xe++)d(G.location+xe);i.bindBuffer(i.ARRAY_BUFFER,re);for(let xe=0;xe<G.locationSize;xe++)R(G.location+xe,ye/G.locationSize,Se,pe,ye*ae,ye/G.locationSize*xe*ae,Ae)}}else if(O!==void 0){let pe=O[q];if(pe!==void 0)switch(pe.length){case 2:i.vertexAttrib2fv(G.location,pe);break;case 3:i.vertexAttrib3fv(G.location,pe);break;case 4:i.vertexAttrib4fv(G.location,pe);break;default:i.vertexAttrib1fv(G.location,pe)}}}}y()}function C(){L();for(let D in n){let N=n[D];for(let F in N){let z=N[F];for(let W in z){let ne=z[W];for(let O in ne)f(ne[O].object),delete ne[O];delete z[W]}}delete n[D]}}function w(D){if(n[D.id]===void 0)return;let N=n[D.id];for(let F in N){let z=N[F];for(let W in z){let ne=z[W];for(let O in ne)f(ne[O].object),delete ne[O];delete z[W]}}delete n[D.id]}function m(D){for(let N in n){let F=n[N];for(let z in F){let W=F[z];if(W[D.id]===void 0)continue;let ne=W[D.id];for(let O in ne)f(ne[O].object),delete ne[O];delete W[D.id]}}}function v(D){for(let N in n){let F=n[N],z=D.isInstancedMesh===!0?D.id:0,W=F[z];if(W!==void 0){for(let ne in W){let O=W[ne];for(let q in O)f(O[q].object),delete O[q];delete W[ne]}delete F[z],Object.keys(F).length===0&&delete n[N]}}}function L(){I(),o=!0,r!==s&&(r=s,c(r.object))}function I(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:L,resetDefaultState:I,dispose:C,releaseStatesOfGeometry:w,releaseStatesOfObject:v,releaseStatesOfProgram:m,initAttributes:M,enableAttribute:d,disableUnusedAttributes:y}}function ux(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function o(l,c,f){f!==0&&(i.drawArraysInstanced(n,l,c,f),t.update(c,n,f))}function a(l,c,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,f);let u=0;for(let x=0;x<f;x++)u+=c[x];t.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function hx(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let m=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(m.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(m){return!(m!==Pn&&n.convert(m)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(m){let v=m===hi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(m!==Gn&&m!==Wn&&!v&&n.convert(m)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(m){if(m==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";m="mediump"}return m==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",f=l(c);f!==c&&(it("WebGLRenderer:",c,"not supported, using",f,"instead."),c=f);let p=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&p===!1;t.reversedDepthBuffer===!0&&p===!1&&it("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&p===!0&&it("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let x=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=i.getParameter(i.MAX_TEXTURE_SIZE),d=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),h=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),R=i.getParameter(i.MAX_VARYING_VECTORS),A=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),C=i.getParameter(i.MAX_SAMPLES),w=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:p,maxTextures:x,maxVertexTextures:g,maxTextureSize:M,maxCubemapSize:d,maxAttributes:h,maxVertexUniforms:y,maxVaryings:R,maxFragmentUniforms:A,maxSamples:C,samples:w}}function dx(i){let e=this,t=null,n=0,s=!1,r=!1,o=new li,a=new rt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(p,u){let x=p.length!==0||u||n!==0||s;return s=u,n=p.length,x},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(p,u){t=f(p,u,0)},this.setState=function(p,u,x){let g=p.clippingPlanes,M=p.clipIntersection,d=p.clipShadows,h=i.get(p);if(!s||g===null||g.length===0||r&&!d)r?f(null):c();else{let y=r?0:n,R=y*4,A=h.clippingState||null;l.value=A,A=f(g,u,R,x);for(let C=0;C!==R;++C)A[C]=t[C];h.clippingState=A,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function f(p,u,x,g){let M=p!==null?p.length:0,d=null;if(M!==0){if(d=l.value,g!==!0||d===null){let h=x+M*4,y=u.matrixWorldInverse;a.getNormalMatrix(y),(d===null||d.length<h)&&(d=new Float32Array(h));for(let R=0,A=x;R!==M;++R,A+=4)o.copy(p[R]).applyMatrix4(y,a),o.normal.toArray(d,A),d[A+3]=o.constant}l.value=d,l.needsUpdate=!0}return e.numPlanes=M,e.numIntersection=0,d}}var af=256,fx=3,px=20,Af=256,Rf=16,mx=3,gx=new Y,xx=new Rt,oc=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new sc(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=gx}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),f=this._getSourceTarget(!0);t>0&&(f.texture.mipmapsAutoUpdate=!1);let p=l.autoClear,u=l.autoClearColor,x=l.autoClearDepth,g=l.autoClearStencil,M=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,M===null&&(e.background=l.getClearColor(xx));let d=new Rr(n,s,f);return d.position.copy(a),d.update(l,e),l.autoClear=p,l.autoClearColor=u,l.autoClearDepth=x,l.autoClearStencil=g,e.background=M,t>0&&(f.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(af,tc(e))}_fromTexture(e,t){e.mapping===$i||e.mapping===gs?this._setSize(e.image.length===0?af:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=rc(e,!1,!1),n=Math.log2(e)-fx;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=rc(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=_x(),this._integrationMaterial=vx());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Rf);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-mx)r.roughness.value=a,this._cubeMapGenerator.render(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(Af*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=yx());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function _x(){return Dr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Af}u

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
	`)}function vx(){return Dr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Rf}},`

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
	`)}function yx(){return Dr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${px}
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
	`)}function Mx(i){let e=new WeakMap,t=new WeakMap,n=null;function s(u,x=!1){return u==null?null:x?o(u):r(u)}function r(u){if(u&&u.isTexture){let x=u.mapping;if(x===wo||x===Eo)if(e.has(u)){let g=e.get(u).texture;return a(g,u.mapping)}else{let g=u.image;if(g&&g.height>0){let M=new Uo(g.height);return M.fromEquirectangularTexture(i,u),e.set(u,M),u.addEventListener("dispose",c),a(M.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let x=u.mapping,g=x===wo||x===Eo,M=x===$i||x===gs;if(g||M){let d=t.get(u),h=d!==void 0?d.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==h)return n===null&&(n=new oc(i)),d=g?n.fromEquirectangular(u,d):n.fromCubemap(u,d),d.texture.pmremVersion=u.pmremVersion,t.set(u,d),d.texture;if(d!==void 0)return d.texture;{let y=u.image;return g&&y&&y.height>0||M&&y&&l(y)?(n===null&&(n=new oc(i)),d=g?n.fromEquirectangular(u):n.fromCubemap(u),d.texture.pmremVersion=u.pmremVersion,t.set(u,d),u.addEventListener("dispose",f),d.texture):null}}}return u}function a(u,x){return x===wo?u.mapping=$i:x===Eo&&(u.mapping=gs),u}function l(u){let x=0,g=6;for(let M=0;M<g;M++)u[M]!==void 0&&x++;return x===g}function c(u){let x=u.target;x.removeEventListener("dispose",c);let g=e.get(x);g!==void 0&&(e.delete(x),g.dispose())}function f(u){let x=u.target;x.removeEventListener("dispose",f);let g=t.get(x);g!==void 0&&(t.delete(x),g.dispose())}function p(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:p}}function Sx(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Mi("WebGLRenderer: "+n+" extension not supported."),s}}}function bx(i,e,t,n){let s={},r=new WeakMap,o=new FinalizationRegistry(g=>delete s[g]);function a(g){l(g.target)}function l(g){g.index!==null&&e.remove(g.index);for(let d in g.attributes)e.remove(g.attributes[d]);g.removeEventListener("dispose",a),delete s[g.id],o.unregister(g);let M=r.get(g);M&&(e.remove(M),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function c(g,M){return s[M.id]!==void 0||(M.addEventListener("dispose",a),s[M.id]=new WeakRef(M),o.register(M,M.id,M),t.memory.geometries++),M}function f(g){let M=g.attributes;for(let d in M)e.update(M[d],i.ARRAY_BUFFER)}function p(g){let M=g.index,d=g.attributes.position,h=0;if(d===void 0)return;let y=M!==null?M.count:d.count-1,R=d.count>=65535?ho:uo,A=new R(Math.ceil(y/3)*6,1),C=A.array;if(M!==null){let m=M.array;h=M.version;for(let v=0,L=0;v<y;v+=3){let I=m[v+0],D=m[v+1],N=m[v+2];C[L++]=I,C[L++]=D,C[L++]=D,C[L++]=N,C[L++]=N,C[L++]=I}}else{h=d.version;for(let m=0,v=0;m<y;m+=3){let L=m+0,I=m+1,D=m+2;C[v++]=L,C[v++]=I,C[v++]=I,C[v++]=D,C[v++]=D,C[v++]=L}}A.version=h;let w=r.get(g);w&&e.remove(w),r.set(g,A)}function u(g){let M=r.get(g);if(M){let d=g.index;d!==null&&M.version<d.version&&p(g)}else p(g);return r.get(g)}function x(){for(let g in s){let M=s[g].deref();M!==void 0&&l(M)}}return{get:c,update:f,getWireframeAttribute:u,dispose:x}}function wx(i,e,t){let n;function s(p){n=p}let r,o;function a(p){r=p.type,o=p.bytesPerElement}function l(p,u){i.drawElements(n,u,r,p*o),t.update(u,n,1)}function c(p,u,x){x!==0&&(i.drawElementsInstanced(n,u,r,p*o,x),t.update(u,n,x))}function f(p,u,x){if(x===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,p,0,x);let M=0;for(let d=0;d<x;d++)M+=u[d];t.update(M,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=f}function Ex(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:tt("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Tx(i,e,t){let n=new WeakMap,s=new Yt;function r(o,a,l){let c=o.morphTargetInfluences,f=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,p=f!==void 0?f.length:0,u=n.get(a);if(u===void 0||u.count!==p){let L=function(){m.dispose(),n.delete(a),a.removeEventListener("dispose",L)};u!==void 0&&u.texture.dispose();let x=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,M=a.morphAttributes.color!==void 0,d=a.morphAttributes.position||[],h=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],R=0;x===!0&&(R=1),g===!0&&(R=2),M===!0&&(R=3);let A=a.attributes.position.count*R,C=1;A>e.maxTextureSize&&(C=Math.ceil(A/e.maxTextureSize),A=e.maxTextureSize);let w=new Float32Array(A*C*4*p),m=new ao(w,A,C,p);m.type=Wn,m.needsUpdate=!0;let v=R*4;for(let I=0;I<p;I++){let D=d[I],N=h[I],F=y[I],z=A*C*4*I;for(let W=0;W<D.count;W++){let ne=W*v;x===!0&&(s.fromBufferAttribute(D,W),w[z+ne+0]=s.x,w[z+ne+1]=s.y,w[z+ne+2]=s.z,w[z+ne+3]=0),g===!0&&(s.fromBufferAttribute(N,W),w[z+ne+4]=s.x,w[z+ne+5]=s.y,w[z+ne+6]=s.z,w[z+ne+7]=0),M===!0&&(s.fromBufferAttribute(F,W),w[z+ne+8]=s.x,w[z+ne+9]=s.y,w[z+ne+10]=s.z,w[z+ne+11]=F.itemSize===4?s.w:1)}}u={count:p,texture:m,size:new Tt(A,C)},n.set(a,u),a.addEventListener("dispose",L)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let x=0;for(let M=0;M<c.length;M++)x+=c[M];let g=a.morphTargetsRelative?1:1-x;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function Ax(i,e,t,n,s){let r=new WeakMap;function o(c){let f=s.render.frame,p=c.geometry,u=e.get(c,p);if(r.get(u)!==f&&(e.update(u),r.set(u,f)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==f&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,f))),c.isSkinnedMesh){let x=c.skeleton;r.get(x)!==f&&(x.update(),r.set(x,f))}return u}function a(){r=new WeakMap}function l(c){let f=c.target;f.removeEventListener("dispose",l),n.releaseStatesOfObject(f),t.remove(f.instanceMatrix),f.instanceColor!==null&&t.remove(f.instanceColor)}return{update:o,dispose:a}}var Rx={[wu]:"LINEAR_TONE_MAPPING",[Eu]:"REINHARD_TONE_MAPPING",[Tu]:"CINEON_TONE_MAPPING",[Au]:"ACES_FILMIC_TONE_MAPPING",[Cu]:"AGX_TONE_MAPPING",[Iu]:"NEUTRAL_TONE_MAPPING",[Ru]:"CUSTOM_TONE_MAPPING"};function Cx(i,e,t,n,s,r){let o=new In(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,f=new mn;f.setAttribute("position",new pn([-1,3,0,-1,-1,0,3,-1,0],3)),f.setAttribute("uv",new pn([0,2,0,0,2,0],2));let p=new Qa({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new $e(f,p),x=new hl(-1,1,1,-1,0,1),g=null,M=null,d=!1,h,y=null,R=[],A=!1,C=performance.now();this.setSize=function(w,m){o.setSize(w,m),a!==null&&a.setSize(w,m),l!==null&&l.setSize(w,m);for(let v=0;v<R.length;v++){let L=R[v];L.setSize&&L.setSize(w,m)}},this.setEffects=function(w){R=w,A=R.length>0&&R[0].isRenderPass===!0;let m=o.width,v=o.height;R.length>0&&a===null&&(a=new In(m,v,{type:hi,depthBuffer:!1,stencilBuffer:!1}),l=new In(m,v,{type:hi,depthBuffer:!1,stencilBuffer:!1}));let L=s===!0&&R.some(I=>I.needsDepthTexture===!0);L!==(o.depthTexture!==null)&&(L===!0&&c===null&&(c=new Zi(m,v),r===!0&&(c.format=Ci,c.type=Vs)),o.dispose(),o.depthTexture=L?c:null,o.resolveDepthBuffer=L,o.storeMultisampledDepthBuffer=L);for(let I=0;I<R.length;I++){let D=R[I];D.setSize&&D.setSize(m,v),L&&D.needsDepthTexture===!0&&D.setDepthTexture&&D.setDepthTexture(c)}},this.begin=function(w,m){if(d||w.toneMapping===Ai&&R.length===0)return!1;if(y=m,m!==null){let v=m.width,L=m.height;(o.width!==v||o.height!==L)&&this.setSize(v,L)}return A===!1&&w.setRenderTarget(o),h=w.toneMapping,w.toneMapping=Ai,!0},this.hasRenderPass=function(){return A},this.end=function(w){w.toneMapping=h,d=!0;let m=performance.now(),v=(m-C)/1e3;C=m;let L=o,I=a;for(let D=0;D<R.length;D++){let N=R[D];N.enabled!==!1&&(N.render(w,I,L,v),N.needsSwap!==!1&&(L=I,I=I===a?l:a))}if(g!==w.outputColorSpace||M!==w.toneMapping){g=w.outputColorSpace,M=w.toneMapping,p.defines={},wt.getTransfer(g)===Dt&&(p.defines.SRGB_TRANSFER="");let D=Rx[M];D&&(p.defines[D]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=L.texture,w.setRenderTarget(y),w.render(u,x),y=null,d=!1},this.isCompositing=function(){return d},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),f.dispose(),p.dispose()}}var Cf=new Cn,If=new Zi(1,1),Pf=new po(1),Lf=new ao,Df=new Za,Nf=new fo,lf=[],cf=[],uf=new Float32Array(16),hf=new Float32Array(9),df=new Float32Array(4);function Nr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=lf[s];if(r===void 0&&(r=new Float32Array(s),lf[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function ln(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function cn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function lc(i,e){let t=cf[e];t===void 0&&(t=new Int32Array(e),cf[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Ix(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Px(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ln(t,e))return;i.uniform2fv(this.addr,e),cn(t,e)}}function Lx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(ln(t,e))return;i.uniform3fv(this.addr,e),cn(t,e)}}function Dx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ln(t,e))return;i.uniform4fv(this.addr,e),cn(t,e)}}function Nx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(ln(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),cn(t,e)}else{if(ln(t,n))return;df.set(n),i.uniformMatrix2fv(this.addr,!1,df),cn(t,n)}}function Ux(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(ln(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),cn(t,e)}else{if(ln(t,n))return;hf.set(n),i.uniformMatrix3fv(this.addr,!1,hf),cn(t,n)}}function Fx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(ln(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),cn(t,e)}else{if(ln(t,n))return;uf.set(n),i.uniformMatrix4fv(this.addr,!1,uf),cn(t,n)}}function Ox(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Bx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ln(t,e))return;i.uniform2iv(this.addr,e),cn(t,e)}}function zx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(ln(t,e))return;i.uniform3iv(this.addr,e),cn(t,e)}}function kx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ln(t,e))return;i.uniform4iv(this.addr,e),cn(t,e)}}function Hx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Vx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ln(t,e))return;i.uniform2uiv(this.addr,e),cn(t,e)}}function Gx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(ln(t,e))return;i.uniform3uiv(this.addr,e),cn(t,e)}}function Wx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ln(t,e))return;i.uniform4uiv(this.addr,e),cn(t,e)}}function cc(i){return i.version===0&&(i.compareFunction=Vu,i.needsUpdate=!0),i}function Xx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=cc(If):r=Cf,t.setTexture2D(e||r,s)}function qx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Df,s)}function Yx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=cc(Pf):r=Nf,t.setTextureCube(e||r,s)}function Zx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Lf,s)}function $x(i){switch(i){case 5126:return Ix;case 35664:return Px;case 35665:return Lx;case 35666:return Dx;case 35674:return Nx;case 35675:return Ux;case 35676:return Fx;case 5124:case 35670:return Ox;case 35667:case 35671:return Bx;case 35668:case 35672:return zx;case 35669:case 35673:return kx;case 5125:return Hx;case 36294:return Vx;case 36295:return Gx;case 36296:return Wx;case 35678:case 36198:case 36298:case 36306:case 35682:return Xx;case 35679:case 36299:case 36307:return qx;case 35680:case 36300:case 36308:case 36293:return Yx;case 36289:case 36303:case 36311:case 36292:return Zx}}function Jx(i,e){i.uniform1fv(this.addr,e)}function Kx(i,e){let t=Nr(e,this.size,2);i.uniform2fv(this.addr,t)}function Qx(i,e){let t=Nr(e,this.size,3);i.uniform3fv(this.addr,t)}function jx(i,e){let t=Nr(e,this.size,4);i.uniform4fv(this.addr,t)}function e_(i,e){let t=Nr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function t_(i,e){let t=Nr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function n_(i,e){let t=Nr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function i_(i,e){i.uniform1iv(this.addr,e)}function s_(i,e){i.uniform2iv(this.addr,e)}function r_(i,e){i.uniform3iv(this.addr,e)}function o_(i,e){i.uniform4iv(this.addr,e)}function a_(i,e){i.uniform1uiv(this.addr,e)}function l_(i,e){i.uniform2uiv(this.addr,e)}function c_(i,e){i.uniform3uiv(this.addr,e)}function u_(i,e){i.uniform4uiv(this.addr,e)}function h_(i,e,t){let n=this.cache,s=e.length,r=lc(t,s);ln(n,r)||(i.uniform1iv(this.addr,r),cn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=cc(If):o=Cf;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function d_(i,e,t){let n=this.cache,s=e.length,r=lc(t,s);ln(n,r)||(i.uniform1iv(this.addr,r),cn(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Df,r[o])}function f_(i,e,t){let n=this.cache,s=e.length,r=lc(t,s);ln(n,r)||(i.uniform1iv(this.addr,r),cn(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=cc(Pf):o=Nf;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function p_(i,e,t){let n=this.cache,s=e.length,r=lc(t,s);ln(n,r)||(i.uniform1iv(this.addr,r),cn(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Lf,r[o])}function m_(i){switch(i){case 5126:return Jx;case 35664:return Kx;case 35665:return Qx;case 35666:return jx;case 35674:return e_;case 35675:return t_;case 35676:return n_;case 5124:case 35670:return i_;case 35667:case 35671:return s_;case 35668:case 35672:return r_;case 35669:case 35673:return o_;case 5125:return a_;case 36294:return l_;case 36295:return c_;case 36296:return u_;case 35678:case 36198:case 36298:case 36306:case 35682:return h_;case 35679:case 36299:case 36307:return d_;case 35680:case 36300:case 36308:case 36293:return f_;case 36289:case 36303:case 36311:case 36292:return p_}}var rh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=$x(t.type)}},oh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=m_(t.type)}},ah=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},nh=/(\w+)(\])?(\[|\.)?/g;function ff(i,e){i.seq.push(e),i.map[e.id]=e}function g_(i,e,t){let n=i.name,s=n.length;for(nh.lastIndex=0;;){let r=nh.exec(n),o=nh.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){ff(t,c===void 0?new rh(a,i,e):new oh(a,i,e));break}else{let p=t.map[a];p===void 0&&(p=new ah(a),ff(t,p)),t=p}}}var Lr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);g_(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function pf(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var x_=37297,__=0;function v_(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var mf=new rt;function y_(i){wt._getMatrix(mf,wt.workingColorSpace,i);let e=`mat3( ${mf.elements.map(t=>t.toFixed(4))} )`;switch(wt.getTransfer(i)){case ro:return[e,"LinearTransferOETF"];case Dt:return[e,"sRGBTransferOETF"];default:return it("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function gf(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+v_(i.getShaderSource(e),a)}else return r}function M_(i,e){let t=y_(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var S_={[wu]:"Linear",[Eu]:"Reinhard",[Tu]:"Cineon",[Au]:"ACESFilmic",[Cu]:"AgX",[Iu]:"Neutral",[Ru]:"Custom"};function b_(i,e){let t=S_[e];return t===void 0?(it("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var ic=new Y;function w_(){wt.getLuminanceCoefficients(ic);let i=ic.x.toFixed(4),e=ic.y.toFixed(4),t=ic.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function E_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(No).join(`
`)}function T_(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function A_(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function No(i){return i!==""}function xf(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function _f(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var R_=/^[ \t]*#include +<([\w\d./]+)>/gm;function lh(i){return i.replace(R_,C_)}function C_(i,e){let t=xt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return lh(t)}var I_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function vf(i){return i.replace(I_,P_)}function P_(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function yf(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var L_={[So]:"SHADOWMAP_TYPE_PCF",[Cr]:"SHADOWMAP_TYPE_VSM"};function D_(i){return L_[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var N_={[gs]:"ENVMAP_MODE_REFRACTION"};function U_(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":N_[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var F_={[bu]:"ENVMAP_BLENDING_MULTIPLY",[Od]:"ENVMAP_BLENDING_MIX",[Bd]:"ENVMAP_BLENDING_ADD"};function O_(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":F_[i.combine]||"ENVMAP_BLENDING_NONE"}function B_(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=D_(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",f=U_(t),p=O_(t),u=E_(t),x=T_(r),g=s.createProgram(),M,d,h=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(M=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(No).join(`
`),M.length>0&&(M+=`
`),d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(No).join(`
`),d.length>0&&(d+=`
`)):(M=[yf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(No).join(`
`),d=[yf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+f:"",t.envMap?"#define "+p:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ai?"#define TONE_MAPPING":"",t.toneMapping!==Ai?xt.tonemapping_pars_fragment:"",t.toneMapping!==Ai?b_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",xt.colorspace_pars_fragment,M_("linearToOutputTexel",t.outputColorSpace),w_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(No).join(`
`)),o=lh(o),o=xf(o,t),o=_f(o,t),a=lh(a),a=xf(a,t),a=_f(a,t),o=vf(o),a=vf(a),t.isRawShaderMaterial!==!0&&(h=`#version 300 es
`,M=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,d=["#define varying in",t.glslVersion===Wu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Wu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let y=h+M+o,R=h+d+a,A=pf(s,s.VERTEX_SHADER,y),C=pf(s,s.FRAGMENT_SHADER,R);s.attachShader(g,A),s.attachShader(g,C),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function w(I){if(i.debug.checkShaderErrors){let D=s.getProgramInfoLog(g)||"",N=s.getShaderInfoLog(A)||"",F=s.getShaderInfoLog(C)||"",z=D.trim(),W=N.trim(),ne=F.trim(),O=!0,q=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(O=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,A,C);else{let G=gf(s,A,"vertex"),J=gf(s,C,"fragment");tt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+z+`
`+G+`
`+J)}else z!==""?it("WebGLProgram: Program Info Log:",z):(W===""||ne==="")&&(q=!1);q&&(I.diagnostics={runnable:O,programLog:z,vertexShader:{log:W,prefix:M},fragmentShader:{log:ne,prefix:d}})}s.deleteShader(A),s.deleteShader(C),m=new Lr(s,g),v=A_(s,g)}let m;this.getUniforms=function(){return m===void 0&&w(this),m};let v;this.getAttributes=function(){return v===void 0&&w(this),v};let L=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=s.getProgramParameter(g,x_)),L},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=__++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=A,this.fragmentShader=C,this}var z_=0,ch=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new uh(e),t.set(e,n)),n}},uh=class{constructor(e){this.id=z_++,this.code=e,this.usedTimes=0}};function k_(i){return i===xs||i===Io||i===Po}function H_(i,e,t,n,s,r){let o=new lo,a=new ch,l=new Set,c=[],f=new Map,p=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(m){return l.add(m),m===0?"uv":`uv${m}`}function g(m,v,L,I,D,N){let F=I.fog,z=D.geometry,W=m.isMeshStandardMaterial||m.isMeshLambertMaterial||m.isMeshPhongMaterial?I.environment:null,ne=m.isMeshStandardMaterial||m.isMeshLambertMaterial&&!m.envMap||m.isMeshPhongMaterial&&!m.envMap,O=e.get(m.envMap||W,ne),q=u[m.type],G=n.precision;m.precision!==null&&(G=n.getMaxPrecision(m.precision),G!==m.precision&&it("WebGLProgram.getParameters:",m.precision,"not supported, using",G,"instead."));let J=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,pe=J!==void 0?J.length:0,ye=0;z.morphAttributes.position!==void 0&&(ye=1),z.morphAttributes.normal!==void 0&&(ye=2),z.morphAttributes.color!==void 0&&(ye=3);let De,re,Se,ae;if(q){let be=Pi[q];De=be.vertexShader,re=be.fragmentShader}else{De=m.vertexShader,re=m.fragmentShader;let be=a.getVertexShaderStage(m),Ge=a.getFragmentShaderStage(m);a.update(m,be,Ge),Se=be.id,ae=Ge.id}let Ae=i.getRenderTarget(),xe=i.state.buffers.depth.getReversed(),V=D.isInstancedMesh===!0,de=D.isBatchedMesh===!0,le=!!m.map,Ie=!!m.matcap,We=!!O,ze=We&&O.isPMREMTexture===!0,Je=!!m.aoMap,lt=!!m.lightMap,bt=!!m.bumpMap&&m.wireframe===!1,ct=!!m.normalMap,yt=!!m.displacementMap,Ct=!!m.emissiveMap,ut=!!m.metalnessMap,Ye=!!m.roughnessMap,$t=m.anisotropy>0,k=m.clearcoat>0,b=m.diffuseRoughness>0,Ke=m.dispersion>0,ot=m.retroreflectivity>0,Te=m.iridescence>0,zt=m.sheen>0,j=m.transmission>0,he=$t&&!!m.anisotropyMap,E=k&&!!m.clearcoatMap,_=k&&!!m.clearcoatNormalMap,U=k&&!!m.clearcoatRoughnessMap,ce=b&&!!m.diffuseRoughnessMap,se=Te&&!!m.iridescenceMap,X=Te&&!!m.iridescenceThicknessMap,Q=zt&&!!m.sheenColorMap,te=zt&&!!m.sheenRoughnessMap,ie=!!m.specularMap,fe=!!m.specularColorMap,Re=!!m.specularIntensityMap,P=j&&!!m.transmissionMap,oe=j&&!!m.thicknessMap,me=!!m.gradientMap,ve=!!m.alphaMap,we=m.alphaTest>0,Ee=!!m.alphaHash,Be=!!m.extensions,ge=Ai;m.toneMapped&&(Ae===null||Ae.isXRRenderTarget===!0)&&(ge=i.toneMapping);let nt=ze?O.isCompressedCubeTexture?O.image[0].mipmaps:O.mipmaps:null,Me={shaderID:q,shaderType:m.type,shaderName:m.name,vertexShader:De,fragmentShader:re,defines:m.defines,customVertexShaderID:Se,customFragmentShaderID:ae,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:G,batching:de,batchingColor:de&&D._colorsTexture!==null,instancing:V,instancingColor:V&&D.instanceColor!==null,instancingMorph:V&&D.morphTexture!==null,outputColorSpace:Ae===null?i.outputColorSpace:Ae.isXRRenderTarget===!0?Ae.texture.colorSpace:wt.workingColorSpace,alphaToCoverage:!!m.alphaToCoverage,map:le,matcap:Ie,envMap:We,envMapMode:We&&O.mapping,envMapPMREM:ze,envMapMaxLod:ze?nt.length-1:null,envMapSize:ze?nt[0].width:null,aoMap:Je,lightMap:lt,bumpMap:bt,normalMap:ct,displacementMap:yt,emissiveMap:Ct,normalMapObjectSpace:ct&&m.normalMapType===Hd,normalMapTangentSpace:ct&&m.normalMapType===zu,packedNormalMap:ct&&m.normalMapType===zu&&k_(m.normalMap.format),metalnessMap:ut,roughnessMap:Ye,anisotropy:$t,anisotropyMap:he,clearcoat:k,clearcoatMap:E,clearcoatNormalMap:_,clearcoatRoughnessMap:U,diffuseRoughness:b,diffuseRoughnessMap:ce,dispersion:Ke,retroreflection:ot,iridescence:Te,iridescenceMap:se,iridescenceThicknessMap:X,sheen:zt,sheenColorMap:Q,sheenRoughnessMap:te,specularMap:ie,specularColorMap:fe,specularIntensityMap:Re,transmission:j,transmissionMap:P,thicknessMap:oe,gradientMap:me,opaque:m.transparent===!1&&m.blending===Ir&&m.alphaToCoverage===!1,alphaMap:ve,alphaTest:we,alphaHash:Ee,combine:m.combine,mapUv:le&&x(m.map.channel),aoMapUv:Je&&x(m.aoMap.channel),lightMapUv:lt&&x(m.lightMap.channel),bumpMapUv:bt&&x(m.bumpMap.channel),normalMapUv:ct&&x(m.normalMap.channel),displacementMapUv:yt&&x(m.displacementMap.channel),emissiveMapUv:Ct&&x(m.emissiveMap.channel),metalnessMapUv:ut&&x(m.metalnessMap.channel),roughnessMapUv:Ye&&x(m.roughnessMap.channel),anisotropyMapUv:he&&x(m.anisotropyMap.channel),clearcoatMapUv:E&&x(m.clearcoatMap.channel),clearcoatNormalMapUv:_&&x(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:U&&x(m.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ce&&x(m.diffuseRoughnessMap.channel),iridescenceMapUv:se&&x(m.iridescenceMap.channel),iridescenceThicknessMapUv:X&&x(m.iridescenceThicknessMap.channel),sheenColorMapUv:Q&&x(m.sheenColorMap.channel),sheenRoughnessMapUv:te&&x(m.sheenRoughnessMap.channel),specularMapUv:ie&&x(m.specularMap.channel),specularColorMapUv:fe&&x(m.specularColorMap.channel),specularIntensityMapUv:Re&&x(m.specularIntensityMap.channel),transmissionMapUv:P&&x(m.transmissionMap.channel),thicknessMapUv:oe&&x(m.thicknessMap.channel),alphaMapUv:ve&&x(m.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(ct||$t),vertexNormals:!!z.attributes.normal,vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!z.attributes.uv&&(le||ve),fog:!!F,useFog:m.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:m.wireframe===!1&&(m.flatShading===!0||z.attributes.normal===void 0&&ct===!1&&(m.isMeshLambertMaterial||m.isMeshPhongMaterial||m.isMeshStandardMaterial||m.isMeshPhysicalMaterial)),sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:xe,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:z.attributes.position!==void 0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:pe,morphTextureStride:ye,numSunLights:v.sun.length,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numSunLightShadows:v.sunShadowMap.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbeGrids:N.filter(be=>be.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:m.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:ge,decodeVideoTexture:le&&m.map.isVideoTexture===!0&&wt.getTransfer(m.map.colorSpace)===Dt,decodeVideoTextureEmissive:Ct&&m.emissiveMap.isVideoTexture===!0&&wt.getTransfer(m.emissiveMap.colorSpace)===Dt,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===Ti,flipSided:m.side===xn,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:Be&&m.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Be&&m.extensions.multiDraw===!0||de)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return Me.vertexUv1s=l.has(1),Me.vertexUv2s=l.has(2),Me.vertexUv3s=l.has(3),l.clear(),Me}function M(m){let v=[];if(m.shaderID?v.push(m.shaderID):(v.push(m.customVertexShaderID),v.push(m.customFragmentShaderID)),m.defines!==void 0)for(let L in m.defines)v.push(L),v.push(m.defines[L]);return m.isRawShaderMaterial===!1&&(d(v,m),h(v,m)),v.push(m.customProgramCacheKey),v.join()}function d(m,v){m.push(v.precision),m.push(v.outputColorSpace),m.push(v.envMapMode),m.push(v.envMapPMREM),m.push(v.envMapMaxLod),m.push(v.envMapSize),m.push(v.mapUv),m.push(v.alphaMapUv),m.push(v.lightMapUv),m.push(v.aoMapUv),m.push(v.bumpMapUv),m.push(v.normalMapUv),m.push(v.displacementMapUv),m.push(v.emissiveMapUv),m.push(v.metalnessMapUv),m.push(v.roughnessMapUv),m.push(v.anisotropyMapUv),m.push(v.clearcoatMapUv),m.push(v.clearcoatNormalMapUv),m.push(v.clearcoatRoughnessMapUv),m.push(v.diffuseRoughnessMapUv),m.push(v.iridescenceMapUv),m.push(v.iridescenceThicknessMapUv),m.push(v.sheenColorMapUv),m.push(v.sheenRoughnessMapUv),m.push(v.specularMapUv),m.push(v.specularColorMapUv),m.push(v.specularIntensityMapUv),m.push(v.transmissionMapUv),m.push(v.thicknessMapUv),m.push(v.combine),m.push(v.fogExp2),m.push(v.sizeAttenuation),m.push(v.morphTargetsCount),m.push(v.numSunLights),m.push(v.numDirLights),m.push(v.numPointLights),m.push(v.numSpotLights),m.push(v.numSpotLightMaps),m.push(v.numHemiLights),m.push(v.numRectAreaLights),m.push(v.numSunLightShadows),m.push(v.numDirLightShadows),m.push(v.numPointLightShadows),m.push(v.numSpotLightShadows),m.push(v.numSpotLightShadowsWithMaps),m.push(v.numLightProbeGrids),m.push(v.shadowMapType),m.push(v.toneMapping),m.push(v.numClippingPlanes),m.push(v.numClipIntersection),m.push(v.depthPacking)}function h(m,v){o.disableAll(),v.instancing&&o.enable(0),v.instancingColor&&o.enable(1),v.instancingMorph&&o.enable(2),v.matcap&&o.enable(3),v.envMap&&o.enable(4),v.normalMapObjectSpace&&o.enable(5),v.normalMapTangentSpace&&o.enable(6),v.clearcoat&&o.enable(7),v.iridescence&&o.enable(8),v.alphaTest&&o.enable(9),v.vertexColors&&o.enable(10),v.vertexAlphas&&o.enable(11),v.vertexUv1s&&o.enable(12),v.vertexUv2s&&o.enable(13),v.vertexUv3s&&o.enable(14),v.vertexTangents&&o.enable(15),v.anisotropy&&o.enable(16),v.alphaHash&&o.enable(17),v.batching&&o.enable(18),v.dispersion&&o.enable(19),v.retroreflection&&o.enable(24),v.diffuseRoughness&&o.enable(25),v.batchingColor&&o.enable(20),v.gradientMap&&o.enable(21),v.packedNormalMap&&o.enable(22),v.vertexNormals&&o.enable(23),m.push(o.mask),o.disableAll(),v.fog&&o.enable(0),v.useFog&&o.enable(1),v.flatShading&&o.enable(2),v.logarithmicDepthBuffer&&o.enable(3),v.reversedDepthBuffer&&o.enable(4),v.skinning&&o.enable(5),v.morphTargets&&o.enable(6),v.morphNormals&&o.enable(7),v.morphColors&&o.enable(8),v.premultipliedAlpha&&o.enable(9),v.shadowMapEnabled&&o.enable(10),v.doubleSided&&o.enable(11),v.flipSided&&o.enable(12),v.useDepthPacking&&o.enable(13),v.dithering&&o.enable(14),v.transmission&&o.enable(15),v.sheen&&o.enable(16),v.opaque&&o.enable(17),v.pointsUvs&&o.enable(18),v.decodeVideoTexture&&o.enable(19),v.decodeVideoTextureEmissive&&o.enable(20),v.alphaToCoverage&&o.enable(21),v.numLightProbeGrids>0&&o.enable(22),v.hasPositionAttribute&&o.enable(23),m.push(o.mask)}function y(m){let v=u[m.type],L;if(v){let I=Pi[v];L=ef.clone(I.uniforms)}else L=m.uniforms;return L}function R(m,v){let L=f.get(v);return L!==void 0?++L.usedTimes:(L=new B_(i,v,m,s),c.push(L),f.set(v,L)),L}function A(m){if(--m.usedTimes===0){let v=c.indexOf(m);c[v]=c[c.length-1],c.pop(),f.delete(m.cacheKey),m.destroy()}}function C(m){a.remove(m)}function w(){a.dispose()}return{getParameters:g,getProgramCacheKey:M,getUniforms:y,acquireProgram:R,releaseProgram:A,releaseShaderCache:C,programs:c,dispose:w}}function V_(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function G_(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Mf(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Sf(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(u){let x=0;return u.isInstancedMesh&&(x+=2),u.isSkinnedMesh&&(x+=1),x}function a(u,x,g,M,d,h){let y=i[e];return y===void 0?(y={id:u.id,object:u,geometry:x,material:g,materialVariant:o(u),groupOrder:M,renderOrder:u.renderOrder,z:d,group:h},i[e]=y):(y.id=u.id,y.object=u,y.geometry=x,y.material=g,y.materialVariant=o(u),y.groupOrder=M,y.renderOrder=u.renderOrder,y.z=d,y.group=h),e++,y}function l(u,x,g,M,d,h,y){y.reversedDepth===!0&&(d=-d);let R=a(u,x,g,M,d,h);g.transmission>0?n.push(R):g.transparent===!0?s.push(R):t.push(R)}function c(u,x,g,M,d,h){let y=a(u,x,g,M,d,h);g.transmission>0?n.unshift(y):g.transparent===!0?s.unshift(y):t.unshift(y)}function f(u,x){t.length>1&&t.sort(u||G_),n.length>1&&n.sort(x||Mf),s.length>1&&s.sort(x||Mf)}function p(){for(let u=e,x=i.length;u<x;u++){let g=i[u];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:p,sort:f}}function W_(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new Sf,i.set(n,[o])):s>=r.length?(o=new Sf,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function X_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new Y,color:new Rt};break;case"SpotLight":t={position:new Y,direction:new Y,color:new Rt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new Y,color:new Rt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new Y,skyColor:new Rt,groundColor:new Rt};break;case"RectAreaLight":t={color:new Rt,position:new Y,halfWidth:new Y,halfHeight:new Y};break}return i[e.id]=t,t}}}function q_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Tt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Tt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Tt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Y_=0;function Z_(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function $_(i){let e=new X_,t=q_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new Y,r=new It,o=new It;function a(c){let f=0,p=0,u=0,x=0,g=0,M=0,d=0,h=0,y=0,R=0,A=0,C=0,w=0,m=0,v=0,L=0;c.sort(Z_);for(let D=0,N=c.length;D<N;D++){let F=c[D],z=F.color,W=F.intensity,ne=F.distance,O=null;if(F.shadow&&F.shadow.map&&(F.shadow.map.texture.format===xs?O=F.shadow.map.texture:O=F.shadow.map.depthTexture||F.shadow.map.texture),F.isAmbientLight)f+=z.r*W,p+=z.g*W,u+=z.b*W;else if(F.isSunLight){let q=e.get(F);if(q.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){let G=F.shadow,J=t.get(F);J.shadowIntensity=G.intensity,J.shadowBias=G.bias,J.shadowNormalBias=G.normalBias,J.shadowRadius=G.radius,J.shadowMapSize.copy(G.mapSize).multiply(G.getFrameExtents()),n.sunShadow[g]=J,n.sunShadowMap[g]=O;let pe=G.getViewportCount();for(let ye=0;ye<pe;ye++)n.sunShadowMatrix[M+ye]=G.getMatrix(ye),n.sunShadowCascade[M+ye]=G._cascadeData[ye];M+=pe,g++}n.sun[x]=q,x++}else if(F.isDirectionalLight){let q=e.get(F);if(q.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){let G=F.shadow,J=t.get(F);J.shadowIntensity=G.intensity,J.shadowBias=G.bias,J.shadowNormalBias=G.normalBias,J.shadowRadius=G.radius,J.shadowMapSize=G.mapSize,n.directionalShadow[d]=J,n.directionalShadowMap[d]=O,n.directionalShadowMatrix[d]=F.shadow.matrix,C++}n.directional[d]=q,d++}else if(F.isSpotLight){let q=e.get(F);q.position.setFromMatrixPosition(F.matrixWorld),q.color.copy(z).multiplyScalar(W),q.distance=ne,q.coneCos=Math.cos(F.angle),q.penumbraCos=Math.cos(F.angle*(1-F.penumbra)),q.decay=F.decay,n.spot[y]=q;let G=F.shadow;if(F.map&&(n.spotLightMap[v]=F.map,v++,G.updateMatrices(F),F.castShadow&&L++),n.spotLightMatrix[y]=G.matrix,F.castShadow){let J=t.get(F);J.shadowIntensity=G.intensity,J.shadowBias=G.bias,J.shadowNormalBias=G.normalBias,J.shadowRadius=G.radius,J.shadowMapSize=G.mapSize,n.spotShadow[y]=J,n.spotShadowMap[y]=O,m++}y++}else if(F.isRectAreaLight){let q=e.get(F);q.color.copy(z).multiplyScalar(W),q.halfWidth.set(F.width*.5,0,0),q.halfHeight.set(0,F.height*.5,0),n.rectArea[R]=q,R++}else if(F.isPointLight){let q=e.get(F);if(q.color.copy(F.color).multiplyScalar(F.intensity),q.distance=F.distance,q.decay=F.decay,F.castShadow){let G=F.shadow,J=t.get(F);J.shadowIntensity=G.intensity,J.shadowBias=G.bias,J.shadowNormalBias=G.normalBias,J.shadowRadius=G.radius,J.shadowMapSize=G.mapSize,J.shadowCameraNear=G.camera.near,J.shadowCameraFar=G.camera.far,n.pointShadow[h]=J,n.pointShadowMap[h]=O,n.pointShadowMatrix[h]=F.shadow.matrix,w++}n.point[h]=q,h++}else if(F.isHemisphereLight){let q=e.get(F);q.skyColor.copy(F.color).multiplyScalar(W),q.groundColor.copy(F.groundColor).multiplyScalar(W),n.hemi[A]=q,A++}}R>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ue.LTC_FLOAT_1,n.rectAreaLTC2=Ue.LTC_FLOAT_2):(n.rectAreaLTC1=Ue.LTC_HALF_1,n.rectAreaLTC2=Ue.LTC_HALF_2)),n.ambient[0]=f,n.ambient[1]=p,n.ambient[2]=u;let I=n.hash;(I.sunLength!==x||I.directionalLength!==d||I.pointLength!==h||I.spotLength!==y||I.rectAreaLength!==R||I.hemiLength!==A||I.numSunShadows!==g||I.numDirectionalShadows!==C||I.numPointShadows!==w||I.numSpotShadows!==m||I.numSpotMaps!==v)&&(n.sun.length=x,n.directional.length=d,n.spot.length=y,n.rectArea.length=R,n.point.length=h,n.hemi.length=A,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=M,n.sunShadowCascade.length=M,n.directionalShadow.length=C,n.directionalShadowMap.length=C,n.directionalShadowMatrix.length=C,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=m,n.spotShadowMap.length=m,n.spotLightMatrix.length=m+v-L,n.spotLightMap.length=v,n.numSpotLightShadowsWithMaps=L,I.sunLength=x,I.directionalLength=d,I.pointLength=h,I.spotLength=y,I.rectAreaLength=R,I.hemiLength=A,I.numSunShadows=g,I.numDirectionalShadows=C,I.numPointShadows=w,I.numSpotShadows=m,I.numSpotMaps=v,n.version=Y_++)}function l(c,f){let p=0,u=0,x=0,g=0,M=0,d=0,h=f.matrixWorldInverse;for(let y=0,R=c.length;y<R;y++){let A=c[y];if(A.isSunLight){let C=n.sun[p];C.direction.setFromMatrixPosition(A.matrixWorld),C.direction.transformDirection(h),p++}else if(A.isDirectionalLight){let C=n.directional[u];C.direction.setFromMatrixPosition(A.matrixWorld),s.setFromMatrixPosition(A.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(h),u++}else if(A.isSpotLight){let C=n.spot[g];C.position.setFromMatrixPosition(A.matrixWorld),C.position.applyMatrix4(h),C.direction.setFromMatrixPosition(A.matrixWorld),s.setFromMatrixPosition(A.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(h),g++}else if(A.isRectAreaLight){let C=n.rectArea[M];C.position.setFromMatrixPosition(A.matrixWorld),C.position.applyMatrix4(h),o.identity(),r.copy(A.matrixWorld),r.premultiply(h),o.extractRotation(r),C.halfWidth.set(A.width*.5,0,0),C.halfHeight.set(0,A.height*.5,0),C.halfWidth.applyMatrix4(o),C.halfHeight.applyMatrix4(o),M++}else if(A.isPointLight){let C=n.point[x];C.position.setFromMatrixPosition(A.matrixWorld),C.position.applyMatrix4(h),x++}else if(A.isHemisphereLight){let C=n.hemi[d];C.direction.setFromMatrixPosition(A.matrixWorld),C.direction.transformDirection(h),d++}}}return{setup:a,setupView:l,state:n}}function bf(i){let e=new $_(i),t=[],n=[],s=[];function r(p){f.camera=p,t.length=0,n.length=0,s.length=0}function o(p){p.isLightProbeGrid?s.push(p):t.push(p)}function a(p){n.push(p)}function l(){e.setup(t),s.sort((p,u)=>p.priority-u.priority||p.id-u.id)}function c(p){e.setupView(t,p)}let f={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:f,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function J_(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new bf(i),e.set(s,[a])):r>=o.length?(a=new bf(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var K_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Q_=`uniform sampler2D shadow_pass;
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
}`,j_=[new Y(1,0,0),new Y(-1,0,0),new Y(0,1,0),new Y(0,-1,0),new Y(0,0,1),new Y(0,0,-1)],ev=[new Y(0,-1,0),new Y(0,-1,0),new Y(0,0,1),new Y(0,0,-1),new Y(0,-1,0),new Y(0,-1,0)],wf=new It,Do=new Y,ih=new Y;function tv(i,e,t){let n=new zs,s=new Tt,r=new Tt,o=new Yt,a=new ja,l=new el,c={},f=t.maxTextureSize,p={[ms]:xn,[xn]:ms,[Ti]:Ti},u=new tn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Tt},radius:{value:4}},vertexShader:K_,fragmentShader:Q_}),x=u.clone();x.defines.HORIZONTAL_PASS=1;let g=new mn;g.setAttribute("position",new jt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let M=new $e(g,u),d=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=So;let h=this.type;this.render=function(w,m,v){if(d.enabled===!1||d.autoUpdate===!1&&d.needsUpdate===!1||w.length===0)return;this.type===Sd&&(it("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=So);let L=i.getRenderTarget(),I=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),N=i.state;N.setBlending(ks),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let F=h!==this.type;F&&m.traverse(function(z){z.material&&(Array.isArray(z.material)?z.material.forEach(W=>W.needsUpdate=!0):z.material.needsUpdate=!0)});for(let z=0,W=w.length;z<W;z++){let ne=w[z],O=ne.shadow;if(O===void 0){it("WebGLShadowMap:",ne,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;s.copy(O.mapSize);let q=O.getFrameExtents();s.multiply(q),r.copy(O.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(r.x=Math.floor(f/q.x),s.x=r.x*q.x,O.mapSize.x=r.x),s.y>f&&(r.y=Math.floor(f/q.y),s.y=r.y*q.y,O.mapSize.y=r.y));let G=i.state.buffers.depth.getReversed();if(O.camera._reversedDepth=G,O.map===null||F===!0){if(O.map!==null&&(O.map.depthTexture!==null&&(O.map.depthTexture.dispose(),O.map.depthTexture=null),O.map.dispose()),this.type===Cr){if(ne.isPointLight){it("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}O.map=new In(s.x,s.y,{format:xs,type:hi,minFilter:en,magFilter:en,generateMipmaps:!1}),O.map.texture.name=ne.name+".shadowMap",O.map.depthTexture=new Zi(s.x,s.y,Wn),O.map.depthTexture.name=ne.name+".shadowMapDepth",O.map.depthTexture.format=Si,O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=Vt,O.map.depthTexture.magFilter=Vt}else ne.isPointLight?(O.map=new Uo(s.x),O.map.depthTexture=new po(s.x,ui)):(O.map=new In(s.x,s.y),O.map.depthTexture=new Zi(s.x,s.y,ui)),O.map.depthTexture.name=ne.name+".shadowMap",O.map.depthTexture.format=Si,this.type===So?(O.map.depthTexture.compareFunction=G?Hu:ku,O.map.depthTexture.minFilter=en,O.map.depthTexture.magFilter=en):(O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=Vt,O.map.depthTexture.magFilter=Vt);O.camera.updateProjectionMatrix()}O.map.isWebGLCubeRenderTarget!==!0&&(O.map.width!==s.x||O.map.height!==s.y)&&O.map.setSize(s.x,s.y);let J=O.map.isWebGLCubeRenderTarget?6:O.getViewportCount();ne.isPointLight!==!0&&O.updateMatrices(ne,v);let pe=(O.camera.layers.mask&4294967294)!==0?O.camera.layers:v.layers;for(let ye=0;ye<J;ye++){let De=O.getCamera(ye);if(ne.isPointLight){let re=O.camera,Se=O.matrix,ae=ne.distance||re.far;ae!==re.far&&(re.far=ae,re.updateProjectionMatrix()),Do.setFromMatrixPosition(ne.matrixWorld),re.position.copy(Do),ih.copy(re.position),ih.add(j_[ye]),re.up.copy(ev[ye]),re.lookAt(ih),re.updateMatrixWorld(),Se.makeTranslation(-Do.x,-Do.y,-Do.z),wf.multiplyMatrices(re.projectionMatrix,re.matrixWorldInverse),O._frustum.setFromProjectionMatrix(wf,re.coordinateSystem,re.reversedDepth)}if(O.map.isWebGLCubeRenderTarget)i.setRenderTarget(O.map,ye),i.clear();else{ye===0&&(i.setRenderTarget(O.map),i.clear());let re=O.getViewport(ye);o.set(r.x*re.x,r.y*re.y,r.x*re.z,r.y*re.w),N.viewport(o)}n=O.getFrustum(ye),A(m,v,De,ne,pe,this.type)}O.isPointLightShadow!==!0&&this.type===Cr&&y(O,v),O.needsUpdate=!1}h=this.type,d.needsUpdate=!1,i.setRenderTarget(L,I,D)};function y(w,m){let v=e.update(M);u.defines.VSM_SAMPLES!==w.blurSamples&&(u.defines.VSM_SAMPLES=w.blurSamples,x.defines.VSM_SAMPLES=w.blurSamples,u.needsUpdate=!0,x.needsUpdate=!0),w.mapPass===null?w.mapPass=new In(s.x,s.y,{format:xs,type:hi}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),u.uniforms.shadow_pass.value=w.map.depthTexture,u.uniforms.resolution.value.set(w.map.width,w.map.height),u.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(m,null,v,u,M,null),x.uniforms.shadow_pass.value=w.mapPass.texture,x.uniforms.resolution.value.set(w.map.width,w.map.height),x.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(m,null,v,x,M,null)}function R(w,m,v,L){let I=null,D=v.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(D!==void 0)I=D;else if(I=v.isPointLight===!0?l:a,i.localClippingEnabled&&m.clipShadows===!0&&Array.isArray(m.clippingPlanes)&&m.clippingPlanes.length!==0||m.displacementMap&&m.displacementScale!==0||m.alphaMap&&m.alphaTest>0||m.map&&m.alphaTest>0||m.alphaToCoverage===!0){let N=I.uuid,F=m.uuid,z=c[N];z===void 0&&(z={},c[N]=z);let W=z[F];W===void 0&&(W=I.clone(),z[F]=W,m.addEventListener("dispose",C)),I=W}if(I.visible=m.visible,I.wireframe=m.wireframe,L===Cr?I.side=m.shadowSide!==null?m.shadowSide:m.side:I.side=m.shadowSide!==null?m.shadowSide:p[m.side],I.alphaMap=m.alphaMap,I.alphaTest=m.alphaToCoverage===!0?.5:m.alphaTest,I.map=m.map,I.clipShadows=m.clipShadows,I.clippingPlanes=m.clippingPlanes,I.clipIntersection=m.clipIntersection,I.displacementMap=m.displacementMap,I.displacementScale=m.displacementScale,I.displacementBias=m.displacementBias,I.wireframeLinewidth=m.wireframeLinewidth,I.linewidth=m.linewidth,v.isPointLight===!0&&I.isMeshDistanceMaterial===!0){let N=i.properties.get(I);N.light=v}return I}function A(w,m,v,L,I,D){if(w.visible===!1)return;if(w.layers.test(I)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&D===Cr)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(v.matrixWorldInverse,w.matrixWorld);let z=e.update(w),W=w.material;if(Array.isArray(W)){let ne=z.groups;for(let O=0,q=ne.length;O<q;O++){let G=ne[O],J=W[G.materialIndex];if(J&&J.visible){let pe=R(w,J,L,D);w.onBeforeShadow(i,w,m,v,z,pe,G),i.renderBufferDirect(v,null,z,pe,w,G),w.onAfterShadow(i,w,m,v,z,pe,G)}}}else if(W.visible){let ne=R(w,W,L,D);w.onBeforeShadow(i,w,m,v,z,ne,null),i.renderBufferDirect(v,null,z,ne,w,null),w.onAfterShadow(i,w,m,v,z,ne,null)}}let F=w.children;for(let z=0,W=F.length;z<W;z++)A(F[z],m,v,L,I,D)}function C(w){w.target.removeEventListener("dispose",C);for(let v in c){let L=c[v],I=w.target.uuid;I in L&&(L[I].dispose(),delete L[I])}}}function nv(i,e){function t(){let P=!1,oe=new Yt,me=null,ve=new Yt(0,0,0,0);return{setMask:function(we){me!==we&&!P&&(i.colorMask(we,we,we,we),me=we)},setLocked:function(we){P=we},setClear:function(we,Ee,Be,ge,nt){nt===!0&&(we*=ge,Ee*=ge,Be*=ge),oe.set(we,Ee,Be,ge),ve.equals(oe)===!1&&(i.clearColor(we,Ee,Be,ge),ve.copy(oe))},reset:function(){P=!1,me=null,ve.set(-1,0,0,0)}}}function n(){let P=!1,oe=!1,me=null,ve=null,we=null;return{setReversed:function(Ee){if(oe!==Ee){let Be=e.get("EXT_clip_control");Ee?Be.clipControlEXT(Be.LOWER_LEFT_EXT,Be.ZERO_TO_ONE_EXT):Be.clipControlEXT(Be.LOWER_LEFT_EXT,Be.NEGATIVE_ONE_TO_ONE_EXT),oe=Ee;let ge=we;we=null,this.setClear(ge)}},getReversed:function(){return oe},setTest:function(Ee){Ee?xe(i.DEPTH_TEST):V(i.DEPTH_TEST)},setMask:function(Ee){me!==Ee&&!P&&(i.depthMask(Ee),me=Ee)},setFunc:function(Ee){if(oe&&(Ee=Qd[Ee]),ve!==Ee){switch(Ee){case Fa:i.depthFunc(i.NEVER);break;case Oa:i.depthFunc(i.ALWAYS);break;case Ba:i.depthFunc(i.LESS);break;case Mr:i.depthFunc(i.LEQUAL);break;case za:i.depthFunc(i.EQUAL);break;case ka:i.depthFunc(i.GEQUAL);break;case Ha:i.depthFunc(i.GREATER);break;case Va:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ve=Ee}},setLocked:function(Ee){P=Ee},setClear:function(Ee){we!==Ee&&(we=Ee,oe&&(Ee=1-Ee),i.clearDepth(Ee))},reset:function(){P=!1,me=null,ve=null,we=null,oe=!1}}}function s(){let P=!1,oe=null,me=null,ve=null,we=null,Ee=null,Be=null,ge=null,nt=null;return{setTest:function(Me){P||(Me?xe(i.STENCIL_TEST):V(i.STENCIL_TEST))},setMask:function(Me){oe!==Me&&!P&&(i.stencilMask(Me),oe=Me)},setFunc:function(Me,be,Ge){(me!==Me||ve!==be||we!==Ge)&&(i.stencilFunc(Me,be,Ge),me=Me,ve=be,we=Ge)},setOp:function(Me,be,Ge){(Ee!==Me||Be!==be||ge!==Ge)&&(i.stencilOp(Me,be,Ge),Ee=Me,Be=be,ge=Ge)},setLocked:function(Me){P=Me},setClear:function(Me){nt!==Me&&(i.clearStencil(Me),nt=Me)},reset:function(){P=!1,oe=null,me=null,ve=null,we=null,Ee=null,Be=null,ge=null,nt=null}}}let r=new t,o=new n,a=new s,l={},c=new WeakMap,f={},p={},u={},x=new WeakMap,g=[],M=null,d=!1,h=null,y=null,R=null,A=null,C=null,w=null,m=null,v=new Rt(0,0,0),L=0,I=!1,D=null,N=null,F=null,z=null,W=null,ne=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,q=0,G=i.getParameter(i.VERSION);G.indexOf("WebGL")!==-1?(q=parseFloat(/^WebGL (\d)/.exec(G)[1]),O=q>=1):G.indexOf("OpenGL ES")!==-1&&(q=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),O=q>=2);let J=null,pe={},ye=i.getParameter(i.SCISSOR_BOX),De=i.getParameter(i.VIEWPORT),re=new Yt().fromArray(ye),Se=new Yt().fromArray(De);function ae(P,oe,me,ve){let we=new Uint8Array(4),Ee=i.createTexture();i.bindTexture(P,Ee),i.texParameteri(P,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(P,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Be=0;Be<me;Be++)P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY?i.texImage3D(oe,0,i.RGBA,1,1,ve,0,i.RGBA,i.UNSIGNED_BYTE,we):i.texImage2D(oe+Be,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,we);return Ee}let Ae={};Ae[i.TEXTURE_2D]=ae(i.TEXTURE_2D,i.TEXTURE_2D,1),Ae[i.TEXTURE_CUBE_MAP]=ae(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ae[i.TEXTURE_2D_ARRAY]=ae(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ae[i.TEXTURE_3D]=ae(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),xe(i.DEPTH_TEST),o.setFunc(Mr),ct(!1),yt(xu),xe(i.CULL_FACE),lt(ks);function xe(P){f[P]!==!0&&(i.enable(P),f[P]=!0)}function V(P){f[P]!==!1&&(i.disable(P),f[P]=!1)}function de(P,oe){return P===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===oe&&u[i.READ_FRAMEBUFFER]===oe?!1:(i.bindFramebuffer(i.FRAMEBUFFER,oe),u[i.DRAW_FRAMEBUFFER]=oe,u[i.READ_FRAMEBUFFER]=oe,!0):u[P]===oe?!1:(i.bindFramebuffer(P,oe),u[P]=oe,!0)}function le(P){return P===i.FRAMEBUFFER&&(P=i.DRAW_FRAMEBUFFER),u[P]||null}function Ie(P,oe){let me=g,ve=!1;if(P){me=x.get(oe),me===void 0&&(me=[],x.set(oe,me));let we=P.textures;if(me.length!==we.length||me[0]!==i.COLOR_ATTACHMENT0){for(let Ee=0,Be=we.length;Ee<Be;Ee++)me[Ee]=i.COLOR_ATTACHMENT0+Ee;me.length=we.length,ve=!0}}else me[0]!==i.BACK&&(me[0]=i.BACK,ve=!0);ve&&i.drawBuffers(me)}function We(P){return M!==P?(i.useProgram(P),M=P,!0):!1}let ze={[Hs]:i.FUNC_ADD,[bd]:i.FUNC_SUBTRACT,[wd]:i.FUNC_REVERSE_SUBTRACT};ze[Ed]=i.MIN,ze[Td]=i.MAX;let Je={[bo]:i.ZERO,[ml]:i.ONE,[gl]:i.SRC_COLOR,[Mu]:i.SRC_ALPHA,[Ld]:i.SRC_ALPHA_SATURATE,[Id]:i.DST_COLOR,[Rd]:i.DST_ALPHA,[Ad]:i.ONE_MINUS_SRC_COLOR,[Su]:i.ONE_MINUS_SRC_ALPHA,[Pd]:i.ONE_MINUS_DST_COLOR,[Cd]:i.ONE_MINUS_DST_ALPHA,[Dd]:i.CONSTANT_COLOR,[Nd]:i.ONE_MINUS_CONSTANT_COLOR,[Ud]:i.CONSTANT_ALPHA,[Fd]:i.ONE_MINUS_CONSTANT_ALPHA};function lt(P,oe,me,ve,we,Ee,Be,ge,nt,Me){if(P===ks){d===!0&&(V(i.BLEND),d=!1);return}if(d===!1&&(xe(i.BLEND),d=!0),P!==pl){if(P!==h||Me!==I){if((y!==Hs||C!==Hs)&&(i.blendEquation(i.FUNC_ADD),y=Hs,C=Hs),Me)switch(P){case Ir:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case _u:i.blendFunc(i.ONE,i.ONE);break;case vu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case yu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:tt("WebGLState: Invalid blending: ",P);break}else switch(P){case Ir:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case _u:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case vu:tt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case yu:tt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:tt("WebGLState: Invalid blending: ",P);break}R=null,A=null,w=null,m=null,v.set(0,0,0),L=0,h=P,I=Me}return}we=we||oe,Ee=Ee||me,Be=Be||ve,(oe!==y||we!==C)&&(i.blendEquationSeparate(ze[oe],ze[we]),y=oe,C=we),(me!==R||ve!==A||Ee!==w||Be!==m)&&(i.blendFuncSeparate(Je[me],Je[ve],Je[Ee],Je[Be]),R=me,A=ve,w=Ee,m=Be),(ge.equals(v)===!1||nt!==L)&&(i.blendColor(ge.r,ge.g,ge.b,nt),v.copy(ge),L=nt),h=P,I=!1}function bt(P,oe){P.side===Ti?V(i.CULL_FACE):xe(i.CULL_FACE);let me=P.side===xn;oe&&(me=!me),ct(me),P.blending===Ir&&P.transparent===!1?lt(ks):lt(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),o.setFunc(P.depthFunc),o.setTest(P.depthTest),o.setMask(P.depthWrite),r.setMask(P.colorWrite);let ve=P.stencilWrite;a.setTest(ve),ve&&(a.setMask(P.stencilWriteMask),a.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),a.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),ut(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?xe(i.SAMPLE_ALPHA_TO_COVERAGE):V(i.SAMPLE_ALPHA_TO_COVERAGE)}function ct(P){D!==P&&(P?i.frontFace(i.CW):i.frontFace(i.CCW),D=P)}function yt(P){P!==yd?(xe(i.CULL_FACE),P!==N&&(P===xu?i.cullFace(i.BACK):P===Md?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):V(i.CULL_FACE),N=P}function Ct(P){P!==F&&(O&&i.lineWidth(P),F=P)}function ut(P,oe,me){P?(xe(i.POLYGON_OFFSET_FILL),(z!==oe||W!==me)&&(z=oe,W=me,o.getReversed()&&(oe=-oe,me=-me),i.polygonOffset(oe,me))):V(i.POLYGON_OFFSET_FILL)}function Ye(P){P?xe(i.SCISSOR_TEST):V(i.SCISSOR_TEST)}function $t(P){P===void 0&&(P=i.TEXTURE0+ne-1),J!==P&&(i.activeTexture(P),J=P)}function k(P,oe,me){me===void 0&&(J===null?me=i.TEXTURE0+ne-1:me=J);let ve=pe[me];ve===void 0&&(ve={type:void 0,texture:void 0},pe[me]=ve),(ve.type!==P||ve.texture!==oe)&&(J!==me&&(i.activeTexture(me),J=me),i.bindTexture(P,oe||Ae[P]),ve.type=P,ve.texture=oe)}function b(){let P=pe[J];P!==void 0&&P.type!==void 0&&(i.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function Ke(){try{i.compressedTexImage2D(...arguments)}catch(P){tt("WebGLState:",P)}}function ot(){try{i.compressedTexImage3D(...arguments)}catch(P){tt("WebGLState:",P)}}function Te(){try{i.texSubImage2D(...arguments)}catch(P){tt("WebGLState:",P)}}function zt(){try{i.texSubImage3D(...arguments)}catch(P){tt("WebGLState:",P)}}function j(){try{i.compressedTexSubImage2D(...arguments)}catch(P){tt("WebGLState:",P)}}function he(){try{i.compressedTexSubImage3D(...arguments)}catch(P){tt("WebGLState:",P)}}function E(){try{i.texStorage2D(...arguments)}catch(P){tt("WebGLState:",P)}}function _(){try{i.texStorage3D(...arguments)}catch(P){tt("WebGLState:",P)}}function U(){try{i.texImage2D(...arguments)}catch(P){tt("WebGLState:",P)}}function ce(){try{i.texImage3D(...arguments)}catch(P){tt("WebGLState:",P)}}function se(P){return p[P]!==void 0?p[P]:i.getParameter(P)}function X(P,oe){p[P]!==oe&&(i.pixelStorei(P,oe),p[P]=oe)}function Q(P){re.equals(P)===!1&&(i.scissor(P.x,P.y,P.z,P.w),re.copy(P))}function te(P){Se.equals(P)===!1&&(i.viewport(P.x,P.y,P.z,P.w),Se.copy(P))}function ie(P,oe){let me=c.get(oe);me===void 0&&(me=new WeakMap,c.set(oe,me));let ve=me.get(P);ve===void 0&&(ve=i.getUniformBlockIndex(oe,P.name),i.uniformBlockBinding(oe,ve,ve),me.set(P,ve))}function fe(P,oe,me){let we=c.get(oe).get(P);l[we]!==me&&(i.bindBufferBase(i.UNIFORM_BUFFER,we,me),l[we]=me)}function Re(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),f={},p={},J=null,pe={},u={},l={},x=new WeakMap,g=[],M=null,d=!1,h=null,y=null,R=null,A=null,C=null,w=null,m=null,v=new Rt(0,0,0),L=0,I=!1,D=null,N=null,F=null,z=null,W=null,re.set(0,0,i.canvas.width,i.canvas.height),Se.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:xe,disable:V,bindFramebuffer:de,getBoundFramebuffer:le,drawBuffers:Ie,useProgram:We,setBlending:lt,setMaterial:bt,setFlipSided:ct,setCullFace:yt,setLineWidth:Ct,setPolygonOffset:ut,setScissorTest:Ye,activeTexture:$t,bindTexture:k,unbindTexture:b,compressedTexImage2D:Ke,compressedTexImage3D:ot,texImage2D:U,texImage3D:ce,pixelStorei:X,getParameter:se,updateUBOMapping:ie,uniformBlockBinding:fe,texStorage2D:E,texStorage3D:_,texSubImage2D:Te,texSubImage3D:zt,compressedTexSubImage2D:j,compressedTexSubImage3D:he,scissor:Q,viewport:te,reset:Re}}function iv(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Tt,f=new WeakMap,p=new Set,u,x=new WeakMap,g=new Set,M=new FinalizationRegistry(E=>g.delete(E)),d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function h(E,_){return d?new OffscreenCanvas(E,_):Sr("canvas")}function y(E,_,U){let ce=1,se=he(E);if((se.width>U||se.height>U)&&(ce=U/Math.max(se.width,se.height)),ce<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let X=Math.floor(ce*se.width),Q=Math.floor(ce*se.height);u===void 0&&(u=h(X,Q));let te=_?h(X,Q):u;return te.width=X,te.height=Q,te.getContext("2d").drawImage(E,0,0,X,Q),it("WebGLRenderer: Texture has been resized from ("+se.width+"x"+se.height+") to ("+X+"x"+Q+")."),te}else return"data"in E&&it("WebGLRenderer: Image in DataTexture is too big ("+se.width+"x"+se.height+")."),E;return E}function R(E){return E.type===Wn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:E.generateMipmaps}function A(E){i.generateMipmap(E)}function C(E){return E.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?i.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(E,_,U,ce,se,X=!1){if(E!==null){if(i[E]!==void 0)return i[E];it("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let Q;ce&&(Q=e.get("EXT_texture_norm16"),Q||it("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let te=_;if(_===i.RED&&(U===i.FLOAT&&(te=i.R32F),U===i.HALF_FLOAT&&(te=i.R16F),U===i.UNSIGNED_BYTE&&(te=i.R8),U===i.UNSIGNED_SHORT&&Q&&(te=Q.R16_EXT),U===i.SHORT&&Q&&(te=Q.R16_SNORM_EXT)),_===i.RED_INTEGER&&(U===i.UNSIGNED_BYTE&&(te=i.R8UI),U===i.UNSIGNED_SHORT&&(te=i.R16UI),U===i.UNSIGNED_INT&&(te=i.R32UI),U===i.BYTE&&(te=i.R8I),U===i.SHORT&&(te=i.R16I),U===i.INT&&(te=i.R32I)),_===i.RG&&(U===i.FLOAT&&(te=i.RG32F),U===i.HALF_FLOAT&&(te=i.RG16F),U===i.UNSIGNED_BYTE&&(te=i.RG8),U===i.UNSIGNED_SHORT&&Q&&(te=Q.RG16_EXT),U===i.SHORT&&Q&&(te=Q.RG16_SNORM_EXT)),_===i.RG_INTEGER&&(U===i.UNSIGNED_BYTE&&(te=i.RG8UI),U===i.UNSIGNED_SHORT&&(te=i.RG16UI),U===i.UNSIGNED_INT&&(te=i.RG32UI),U===i.BYTE&&(te=i.RG8I),U===i.SHORT&&(te=i.RG16I),U===i.INT&&(te=i.RG32I)),_===i.RGB_INTEGER&&(U===i.UNSIGNED_BYTE&&(te=i.RGB8UI),U===i.UNSIGNED_SHORT&&(te=i.RGB16UI),U===i.UNSIGNED_INT&&(te=i.RGB32UI),U===i.BYTE&&(te=i.RGB8I),U===i.SHORT&&(te=i.RGB16I),U===i.INT&&(te=i.RGB32I)),_===i.RGBA_INTEGER&&(U===i.UNSIGNED_BYTE&&(te=i.RGBA8UI),U===i.UNSIGNED_SHORT&&(te=i.RGBA16UI),U===i.UNSIGNED_INT&&(te=i.RGBA32UI),U===i.BYTE&&(te=i.RGBA8I),U===i.SHORT&&(te=i.RGBA16I),U===i.INT&&(te=i.RGBA32I)),_===i.RGB&&(U===i.UNSIGNED_SHORT&&Q&&(te=Q.RGB16_EXT),U===i.SHORT&&Q&&(te=Q.RGB16_SNORM_EXT),U===i.UNSIGNED_INT_5_9_9_9_REV&&(te=i.RGB9_E5),U===i.UNSIGNED_INT_10F_11F_11F_REV&&(te=i.R11F_G11F_B10F)),_===i.RGBA){let ie=X?ro:wt.getTransfer(se);U===i.FLOAT&&(te=i.RGBA32F),U===i.HALF_FLOAT&&(te=i.RGBA16F),U===i.UNSIGNED_BYTE&&(te=ie===Dt?i.SRGB8_ALPHA8:i.RGBA8),U===i.UNSIGNED_SHORT&&Q&&(te=Q.RGBA16_EXT),U===i.SHORT&&Q&&(te=Q.RGBA16_SNORM_EXT),U===i.UNSIGNED_SHORT_4_4_4_4&&(te=i.RGBA4),U===i.UNSIGNED_SHORT_5_5_5_1&&(te=i.RGB5_A1)}return(te===i.R16F||te===i.R32F||te===i.RG16F||te===i.RG32F||te===i.RGBA16F||te===i.RGBA32F)&&e.get("EXT_color_buffer_float"),te}function m(E,_){let U;return E?_===null||_===ui||_===Vs?U=i.DEPTH24_STENCIL8:_===Wn?U=i.DEPTH32F_STENCIL8:_===Pr&&(U=i.DEPTH24_STENCIL8,it("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===ui||_===Vs?U=i.DEPTH_COMPONENT24:_===Wn?U=i.DEPTH_COMPONENT32F:_===Pr&&(U=i.DEPTH_COMPONENT16),U}function v(E,_){return R(E)===!0||E.isFramebufferTexture&&E.minFilter!==Vt&&E.minFilter!==en?Math.log2(Math.max(_.width,_.height))+1:E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?_.mipmaps.length:1}function L(E){let _=new WeakRef(E);n.get(E).__ref=_,g.add(_),M.register(E,_,_)}function I(E){let _=n.get(E).__ref;_!==void 0&&(g.delete(_),M.unregister(_))}function D(E){F(E.target)}function N(E){z(E.target)}function F(E){E.removeEventListener("dispose",D),I(E),ne(E),E.isVideoTexture&&f.delete(E),E.isHTMLTexture&&p.delete(E)}function z(E){E.removeEventListener("dispose",N),I(E),q(E)}function W(){for(let E of g){let _=E.deref();_!==void 0&&(_.isRenderTarget===!0?z(_):F(_))}g.clear(),p.clear()}function ne(E){let _=n.get(E);if(_.__webglInit===void 0)return;let U=E.source,ce=x.get(U);if(ce){let se=ce[_.__cacheKey];se.usedTimes--,se.usedTimes===0&&O(E),Object.keys(ce).length===0&&x.delete(U)}n.remove(E)}function O(E){let _=n.get(E);i.deleteTexture(_.__webglTexture);let U=E.source,ce=x.get(U);delete ce[_.__cacheKey],o.memory.textures--}function q(E){let _=n.get(E);_.__depthDisposeCallback&&_.__depthDisposeCallback();let U=E.depthTexture;if(U&&U.renderTarget===E&&F(U),E.isWebGLCubeRenderTarget)for(let se=0;se<6;se++){if(Array.isArray(_.__webglFramebuffer[se]))for(let X=0;X<_.__webglFramebuffer[se].length;X++)i.deleteFramebuffer(_.__webglFramebuffer[se][X]);else i.deleteFramebuffer(_.__webglFramebuffer[se]);_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer[se])}else{if(Array.isArray(_.__webglFramebuffer))for(let se=0;se<_.__webglFramebuffer.length;se++)i.deleteFramebuffer(_.__webglFramebuffer[se]);else i.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&i.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let se=0;se<_.__webglColorRenderbuffer.length;se++)_.__webglColorRenderbuffer[se]&&i.deleteRenderbuffer(_.__webglColorRenderbuffer[se]);_.__webglDepthRenderbuffer&&i.deleteRenderbuffer(_.__webglDepthRenderbuffer)}let ce=E.textures;for(let se=0,X=ce.length;se<X;se++){let Q=n.get(ce[se]);Q.__webglTexture&&(i.deleteTexture(Q.__webglTexture),o.memory.textures--),n.remove(ce[se])}n.remove(E)}let G=0;function J(){G=0}function pe(){return G}function ye(E){G=E}function De(){let E=G;return E>=s.maxTextures&&it("WebGLTextures: Trying to use "+(E+1)+" texture units while this GPU supports only "+s.maxTextures),G+=1,E}function re(E){let _=[];return _.push(E.wrapS),_.push(E.wrapT),_.push(E.wrapR||0),_.push(E.magFilter),_.push(E.minFilter),_.push(E.anisotropy),_.push(E.internalFormat),_.push(E.format),_.push(E.type),_.push(E.generateMipmaps),_.push(E.mipmapsAutoUpdate),_.push(E.premultiplyAlpha),_.push(E.flipY),_.push(E.unpackAlignment),_.push(E.colorSpace),_.join()}function Se(E,_){let U=n.get(E);if(E.isVideoTexture&&zt(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&U.__version!==E.version){let ce=E.image;if(ce===null)it("WebGLRenderer: Texture marked for update but no image data found.");else if(ce.complete===!1)it("WebGLRenderer: Texture marked for update but image is incomplete");else{lt(U,E,_);return}}else E.isExternalTexture&&(U.__webglTexture=E.sourceTexture?E.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,U.__webglTexture,i.TEXTURE0+_)}function ae(E,_){let U=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&U.__version!==E.version){lt(U,E,_);return}else E.isExternalTexture&&(U.__webglTexture=E.sourceTexture?E.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,U.__webglTexture,i.TEXTURE0+_)}function Ae(E,_){let U=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&U.__version!==E.version){lt(U,E,_);return}t.bindTexture(i.TEXTURE_3D,U.__webglTexture,i.TEXTURE0+_)}function xe(E,_){let U=n.get(E);if(E.version>0&&U.__version!==E.version){bt(U,E,_);return}t.bindTexture(i.TEXTURE_CUBE_MAP,U.__webglTexture,i.TEXTURE0+_)}let V={[us]:i.REPEAT,[yi]:i.CLAMP_TO_EDGE,[Ga]:i.MIRRORED_REPEAT},de={[Vt]:i.NEAREST,[xl]:i.NEAREST_MIPMAP_NEAREST,[Lu]:i.NEAREST_MIPMAP_LINEAR,[en]:i.LINEAR,[zd]:i.LINEAR_MIPMAP_NEAREST,[Ri]:i.LINEAR_MIPMAP_LINEAR},le={[Gd]:i.NEVER,[Vu]:i.ALWAYS,[Wd]:i.LESS,[ku]:i.LEQUAL,[Xd]:i.EQUAL,[Hu]:i.GEQUAL,[qd]:i.GREATER,[Yd]:i.NOTEQUAL};function Ie(E,_){let U=_.magFilter,ce=_.minFilter;if(_.type===Wn&&_.format!==Si&&_.format!==Ci&&e.has("OES_texture_float_linear")===!1&&((U!==Vt||ce!==Vt&&ce!==xl)&&Mi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),U=Vt,ce=ce!==Vt&&ce!==en&&_.mipmaps.length>0?xl:Vt),i.texParameteri(E,i.TEXTURE_WRAP_S,V[_.wrapS]),i.texParameteri(E,i.TEXTURE_WRAP_T,V[_.wrapT]),(E===i.TEXTURE_3D||E===i.TEXTURE_2D_ARRAY)&&i.texParameteri(E,i.TEXTURE_WRAP_R,V[_.wrapR]),i.texParameteri(E,i.TEXTURE_MAG_FILTER,de[U]),i.texParameteri(E,i.TEXTURE_MIN_FILTER,de[ce]),_.compareFunction&&(i.texParameteri(E,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(E,i.TEXTURE_COMPARE_FUNC,le[_.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===Vt||_.minFilter!==Lu&&_.minFilter!==Ri||_.type===Wn&&e.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||n.get(_).__currentAnisotropy){let se=e.get("EXT_texture_filter_anisotropic");i.texParameterf(E,se.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,s.getMaxAnisotropy())),n.get(_).__currentAnisotropy=_.anisotropy}}}function We(E,_){let U=!1;E.__webglInit===void 0&&(E.__webglInit=!0,_.addEventListener("dispose",D),L(_));let ce=_.source,se=x.get(ce);se===void 0&&(se={},x.set(ce,se));let X=re(_);if(X!==E.__cacheKey){se[X]===void 0&&(se[X]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,U=!0),se[X].usedTimes++;let Q=se[E.__cacheKey];Q!==void 0&&(se[E.__cacheKey].usedTimes--,Q.usedTimes===0&&O(_)),E.__cacheKey=X,E.__webglTexture=se[X].texture}return U}function ze(E,_,U){return Math.floor(Math.floor(E/U)/_)}function Je(E,_,U,ce){let X=E.updateRanges;if(X.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,_.width,_.height,U,ce,_.data);else{X.sort((Re,P)=>Re.start-P.start);let Q=0;for(let Re=1;Re<X.length;Re++){let P=X[Q],oe=X[Re],me=P.start+P.count,ve=ze(oe.start,_.width,4),we=ze(P.start,_.width,4);oe.start<=me+1&&ve===we&&ze(oe.start+oe.count-1,_.width,4)===ve?P.count=Math.max(P.count,oe.start+oe.count-P.start):(++Q,X[Q]=oe)}X.length=Q+1;let te=t.getParameter(i.UNPACK_ROW_LENGTH),ie=t.getParameter(i.UNPACK_SKIP_PIXELS),fe=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,_.width);for(let Re=0,P=X.length;Re<P;Re++){let oe=X[Re],me=Math.floor(oe.start/4),ve=Math.ceil(oe.count/4),we=me%_.width,Ee=Math.floor(me/_.width),Be=ve,ge=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,we),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ee),t.texSubImage2D(i.TEXTURE_2D,0,we,Ee,Be,ge,U,ce,_.data)}E.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,te),t.pixelStorei(i.UNPACK_SKIP_PIXELS,ie),t.pixelStorei(i.UNPACK_SKIP_ROWS,fe)}}function lt(E,_,U){let ce=i.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(ce=i.TEXTURE_2D_ARRAY),_.isData3DTexture&&(ce=i.TEXTURE_3D);let se=We(E,_),X=_.source;t.bindTexture(ce,E.__webglTexture,i.TEXTURE0+U);let Q=n.get(X);if(X.version!==Q.__version||se===!0){if(t.activeTexture(i.TEXTURE0+U),(typeof ImageBitmap<"u"&&_.image instanceof ImageBitmap)===!1){let ge=wt.getPrimaries(wt.workingColorSpace),nt=_.colorSpace===Ji?null:wt.getPrimaries(_.colorSpace),Me=_.colorSpace===Ji||ge===nt?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Me)}t.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment);let ie=y(_.image,!1,s.maxTextureSize);ie=j(_,ie);let fe=r.convert(_.format,_.colorSpace),Re=r.convert(_.type),P=w(_.internalFormat,fe,Re,_.normalized,_.colorSpace,_.isVideoTexture);Ie(ce,_);let oe,me=_.mipmaps,ve=_.isVideoTexture!==!0,we=Q.__version===void 0||se===!0,Ee=X.dataReady,Be=v(_,ie);if(_.isDepthTexture)P=m(_.format===Ci,_.type),we&&(ve?t.texStorage2D(i.TEXTURE_2D,1,P,ie.width,ie.height):t.texImage2D(i.TEXTURE_2D,0,P,ie.width,ie.height,0,fe,Re,null));else if(_.isDataTexture)if(me.length>0){ve&&we&&t.texStorage2D(i.TEXTURE_2D,Be,P,me[0].width,me[0].height);for(let ge=0,nt=me.length;ge<nt;ge++)oe=me[ge],ve?Ee&&t.texSubImage2D(i.TEXTURE_2D,ge,0,0,oe.width,oe.height,fe,Re,oe.data):t.texImage2D(i.TEXTURE_2D,ge,P,oe.width,oe.height,0,fe,Re,oe.data);_.generateMipmaps=!1}else ve?(we&&t.texStorage2D(i.TEXTURE_2D,Be,P,ie.width,ie.height),Ee&&Je(_,ie,fe,Re)):t.texImage2D(i.TEXTURE_2D,0,P,ie.width,ie.height,0,fe,Re,ie.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){ve&&we&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Be,P,me[0].width,me[0].height,ie.depth);for(let ge=0,nt=me.length;ge<nt;ge++)if(oe=me[ge],_.format!==Pn)if(fe!==null)if(ve){if(Ee)if(_.layerUpdates.size>0){let Me=Ju(oe.width,oe.height,_.format,_.type);for(let be of _.layerUpdates){let Ge=oe.data.subarray(be*Me/oe.data.BYTES_PER_ELEMENT,(be+1)*Me/oe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ge,0,0,be,oe.width,oe.height,1,fe,Ge)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ge,0,0,0,oe.width,oe.height,ie.depth,fe,oe.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ge,P,oe.width,oe.height,ie.depth,0,oe.data,0,0);else it("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ve?Ee&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ge,0,0,0,oe.width,oe.height,ie.depth,fe,Re,oe.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ge,P,oe.width,oe.height,ie.depth,0,fe,Re,oe.data);_.layerUpdates.size>0&&_.clearLayerUpdates()}else{ve&&we&&t.texStorage2D(i.TEXTURE_2D,Be,P,me[0].width,me[0].height);for(let ge=0,nt=me.length;ge<nt;ge++)oe=me[ge],_.format!==Pn?fe!==null?ve?Ee&&t.compressedTexSubImage2D(i.TEXTURE_2D,ge,0,0,oe.width,oe.height,fe,oe.data):t.compressedTexImage2D(i.TEXTURE_2D,ge,P,oe.width,oe.height,0,oe.data):it("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ve?Ee&&t.texSubImage2D(i.TEXTURE_2D,ge,0,0,oe.width,oe.height,fe,Re,oe.data):t.texImage2D(i.TEXTURE_2D,ge,P,oe.width,oe.height,0,fe,Re,oe.data)}else if(_.isDataArrayTexture)if(ve){if(we&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Be,P,ie.width,ie.height,ie.depth),Ee)if(_.layerUpdates.size>0){let ge=Ju(ie.width,ie.height,_.format,_.type);for(let nt of _.layerUpdates){let Me=ie.data.subarray(nt*ge/ie.data.BYTES_PER_ELEMENT,(nt+1)*ge/ie.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,nt,ie.width,ie.height,1,fe,Re,Me)}_.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ie.width,ie.height,ie.depth,fe,Re,ie.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,P,ie.width,ie.height,ie.depth,0,fe,Re,ie.data);else if(_.isData3DTexture)ve?(we&&t.texStorage3D(i.TEXTURE_3D,Be,P,ie.width,ie.height,ie.depth),Ee&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ie.width,ie.height,ie.depth,fe,Re,ie.data)):t.texImage3D(i.TEXTURE_3D,0,P,ie.width,ie.height,ie.depth,0,fe,Re,ie.data);else if(_.isFramebufferTexture){if(we)if(ve)t.texStorage2D(i.TEXTURE_2D,Be,P,ie.width,ie.height);else{let ge=ie.width,nt=ie.height;for(let Me=0;Me<Be;Me++)t.texImage2D(i.TEXTURE_2D,Me,P,ge,nt,0,fe,Re,null),ge>>=1,nt>>=1}}else if(_.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let ge=i.canvas;if(ge.getAttribute("content")!=="drawable"&&ge.setAttribute("content","drawable"),ie.hasAttribute("drawable")||ie.setAttribute("drawable",""),ie.parentNode!==ge){ge.appendChild(ie),p.add(_),ge.onpaint=Ge=>{let Ze=Ge.changedElements;for(let Rn of p)Ze.includes(Rn.image)&&(Rn.needsUpdate=!0)},ge.requestPaint();return}let nt;try{nt=ge.getElementImageDefaultSize(ie)}catch(Ge){if(Ge.name!=="InvalidStateError")throw Ge;ge.requestPaint();return}let Me=Math.ceil(nt.width),be=Math.ceil(nt.height);if(Me===0||be===0)return;(we||E.__width!==Me||E.__height!==be)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Me,be,0,i.RGBA,i.UNSIGNED_BYTE,null),E.__width=Me,E.__height=be),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,ie,{width:Me,height:be}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(me.length>0){if(ve&&we){let ge=he(me[0]);t.texStorage2D(i.TEXTURE_2D,Be,P,ge.width,ge.height)}for(let ge=0,nt=me.length;ge<nt;ge++)oe=me[ge],ve?Ee&&t.texSubImage2D(i.TEXTURE_2D,ge,0,0,fe,Re,oe):t.texImage2D(i.TEXTURE_2D,ge,P,fe,Re,oe);_.generateMipmaps=!1}else if(ve){if(we){let ge=he(ie);t.texStorage2D(i.TEXTURE_2D,Be,P,ge.width,ge.height)}Ee&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,fe,Re,ie)}else t.texImage2D(i.TEXTURE_2D,0,P,fe,Re,ie);R(_)&&_.mipmapsAutoUpdate===!0&&A(ce),Q.__version=X.version,_.onUpdate&&_.onUpdate(_)}E.__version=_.version}function bt(E,_,U){if(_.image.length!==6)return;let ce=We(E,_),se=_.source;t.bindTexture(i.TEXTURE_CUBE_MAP,E.__webglTexture,i.TEXTURE0+U);let X=n.get(se);if(se.version!==X.__version||ce===!0){t.activeTexture(i.TEXTURE0+U);let Q=wt.getPrimaries(wt.workingColorSpace),te=_.colorSpace===Ji?null:wt.getPrimaries(_.colorSpace),ie=_.colorSpace===Ji||Q===te?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ie);let fe=_.isCompressedTexture||_.image[0].isCompressedTexture,Re=_.image[0]&&_.image[0].isDataTexture,P=[];for(let be=0;be<6;be++)!fe&&!Re?P[be]=y(_.image[be],!0,s.maxCubemapSize):P[be]=Re?_.image[be].image:_.image[be],P[be]=j(_,P[be]);let oe=P[0],me=r.convert(_.format,_.colorSpace),ve=r.convert(_.type),we=w(_.internalFormat,me,ve,_.normalized,_.colorSpace),Ee=_.isVideoTexture!==!0,Be=X.__version===void 0||ce===!0,ge=se.dataReady,nt=v(_,oe);Ie(i.TEXTURE_CUBE_MAP,_);let Me;if(_.isDepthTexture){if(we=m(_.format===Ci,_.type),Be)if(Ee)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,we,oe.width,oe.height);else for(let be=0;be<6;be++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,we,oe.width,oe.height,0,me,ve,null)}else if(fe){Ee&&Be&&t.texStorage2D(i.TEXTURE_CUBE_MAP,nt,we,oe.width,oe.height);for(let be=0;be<6;be++){Me=P[be].mipmaps;for(let Ge=0;Ge<Me.length;Ge++){let Ze=Me[Ge];_.format!==Pn?me!==null?Ee?ge&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,Ge,0,0,Ze.width,Ze.height,me,Ze.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,Ge,we,Ze.width,Ze.height,0,Ze.data):it("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ee?ge&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,Ge,0,0,Ze.width,Ze.height,me,ve,Ze.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,Ge,we,Ze.width,Ze.height,0,me,ve,Ze.data)}}}else{if(Me=_.mipmaps,Ee&&Be){Me.length>0&&nt++;let be=he(P[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,nt,we,be.width,be.height)}for(let be=0;be<6;be++)if(Re){Ee?ge&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,0,0,P[be].width,P[be].height,me,ve,P[be].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,we,P[be].width,P[be].height,0,me,ve,P[be].data);for(let Ge=0;Ge<Me.length;Ge++){let Rn=Me[Ge].image[be].image;Ee?ge&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,Ge+1,0,0,Rn.width,Rn.height,me,ve,Rn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,Ge+1,we,Rn.width,Rn.height,0,me,ve,Rn.data)}}else{Ee?ge&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,0,0,me,ve,P[be]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,we,me,ve,P[be]);for(let Ge=0;Ge<Me.length;Ge++){let Ze=Me[Ge];Ee?ge&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,Ge+1,0,0,me,ve,Ze.image[be]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,Ge+1,we,me,ve,Ze.image[be])}}}R(_)&&_.mipmapsAutoUpdate===!0&&A(i.TEXTURE_CUBE_MAP),X.__version=se.version,_.onUpdate&&_.onUpdate(_)}E.__version=_.version}function ct(E,_,U,ce,se,X){let Q=r.convert(U.format,U.colorSpace),te=r.convert(U.type),ie=w(U.internalFormat,Q,te,U.normalized,U.colorSpace),fe=n.get(_),Re=n.get(U);if(Re.__renderTarget=_,!fe.__hasExternalTextures){let P=Math.max(1,_.width>>X),oe=Math.max(1,_.height>>X);se===i.TEXTURE_3D||se===i.TEXTURE_2D_ARRAY?t.texImage3D(se,X,ie,P,oe,_.depth,0,Q,te,null):t.texImage2D(se,X,ie,P,oe,0,Q,te,null)}t.bindFramebuffer(i.FRAMEBUFFER,E),Te(_)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ce,se,Re.__webglTexture,0,ot(_)):(se===i.TEXTURE_2D||se>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&se<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ce,se,Re.__webglTexture,X),t.bindFramebuffer(i.FRAMEBUFFER,null)}function yt(E,_,U){if(i.bindRenderbuffer(i.RENDERBUFFER,E),_.depthBuffer){let ce=_.depthTexture,se=ce&&ce.isDepthTexture?ce.type:null,X=m(_.stencilBuffer,se),Q=_.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Te(_)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ot(_),X,_.width,_.height):U?i.renderbufferStorageMultisample(i.RENDERBUFFER,ot(_),X,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,X,_.width,_.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,E)}else{let ce=_.textures;for(let se=0;se<ce.length;se++){let X=ce[se],Q=r.convert(X.format,X.colorSpace),te=r.convert(X.type),ie=w(X.internalFormat,Q,te,X.normalized,X.colorSpace);Te(_)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ot(_),ie,_.width,_.height):U?i.renderbufferStorageMultisample(i.RENDERBUFFER,ot(_),ie,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,ie,_.width,_.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ct(E,_,U){let ce=_.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,E),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let se=n.get(_.depthTexture);se.__renderTarget=_;let X=ce?_.depthTexture.image[0]:_.depthTexture.image;(!se.__webglTexture||X.width!==_.width||X.height!==_.height)&&(X.width=_.width,X.height=_.height,_.depthTexture.needsUpdate=!0),ce?xe(_.depthTexture,0):Se(_.depthTexture,0);let Q=se.__webglTexture,te=ot(_),ie=ce?i.TEXTURE_CUBE_MAP_POSITIVE_X+U:i.TEXTURE_2D,fe=_.depthTexture.format===Ci?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(_.depthTexture.format===Si)Te(_)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,fe,ie,Q,0,te):i.framebufferTexture2D(i.FRAMEBUFFER,fe,ie,Q,0);else if(_.depthTexture.format===Ci)Te(_)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,fe,ie,Q,0,te):i.framebufferTexture2D(i.FRAMEBUFFER,fe,ie,Q,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ut(E){let _=n.get(E),U=E.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==E.depthTexture){let ce=E.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),ce){let se=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,ce.removeEventListener("dispose",se)};ce.addEventListener("dispose",se),_.__depthDisposeCallback=se}_.__boundDepthTexture=ce}if(E.depthTexture&&!_.__autoAllocateDepthBuffer)if(U)for(let ce=0;ce<6;ce++)Ct(_.__webglFramebuffer[ce],E,ce);else E.texture.mipmaps.length>0?Ct(_.__webglFramebuffer[0],E,0):Ct(_.__webglFramebuffer,E,0);else if(U){_.__webglDepthbuffer=[];for(let ce=0;ce<6;ce++)if(t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[ce]),_.__webglDepthbuffer[ce]===void 0)_.__webglDepthbuffer[ce]=i.createRenderbuffer(),yt(_.__webglDepthbuffer[ce],E,!1);else{let se=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,X=_.__webglDepthbuffer[ce];i.bindRenderbuffer(i.RENDERBUFFER,X),i.framebufferRenderbuffer(i.FRAMEBUFFER,se,i.RENDERBUFFER,X)}}else if(E.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=i.createRenderbuffer(),yt(_.__webglDepthbuffer,E,!1);else{let se=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,X=_.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,X),i.framebufferRenderbuffer(i.FRAMEBUFFER,se,i.RENDERBUFFER,X)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ye(E,_,U){let ce=n.get(E);_!==void 0&&ct(ce.__webglFramebuffer,E,E.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),U!==void 0&&ut(E)}function $t(E){let _=E.texture,U=n.get(E),ce=n.get(_);E.addEventListener("dispose",N),L(E);let se=E.textures,X=E.isWebGLCubeRenderTarget===!0,Q=se.length>1;if(Q||(ce.__webglTexture===void 0&&(ce.__webglTexture=i.createTexture()),ce.__version=_.version,o.memory.textures++),X){U.__webglFramebuffer=[];for(let te=0;te<6;te++)if(_.mipmaps.length>0){U.__webglFramebuffer[te]=[];for(let ie=0;ie<_.mipmaps.length;ie++)U.__webglFramebuffer[te][ie]=i.createFramebuffer()}else U.__webglFramebuffer[te]=i.createFramebuffer()}else{if(_.mipmaps.length>0){U.__webglFramebuffer=[];for(let te=0;te<_.mipmaps.length;te++)U.__webglFramebuffer[te]=i.createFramebuffer()}else U.__webglFramebuffer=i.createFramebuffer();if(Q)for(let te=0,ie=se.length;te<ie;te++){let fe=n.get(se[te]);fe.__webglTexture===void 0&&(fe.__webglTexture=i.createTexture(),o.memory.textures++)}if(E.samples>0&&Te(E)===!1){U.__webglMultisampledFramebuffer=i.createFramebuffer(),U.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,U.__webglMultisampledFramebuffer);for(let te=0;te<se.length;te++){let ie=se[te];U.__webglColorRenderbuffer[te]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,U.__webglColorRenderbuffer[te]);let fe=r.convert(ie.format,ie.colorSpace),Re=r.convert(ie.type),P=w(ie.internalFormat,fe,Re,ie.normalized,ie.colorSpace,E.isXRRenderTarget===!0),oe=ot(E);i.renderbufferStorageMultisample(i.RENDERBUFFER,oe,P,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+te,i.RENDERBUFFER,U.__webglColorRenderbuffer[te])}i.bindRenderbuffer(i.RENDERBUFFER,null),E.depthBuffer&&(U.__webglDepthRenderbuffer=i.createRenderbuffer(),yt(U.__webglDepthRenderbuffer,E,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(X){t.bindTexture(i.TEXTURE_CUBE_MAP,ce.__webglTexture),Ie(i.TEXTURE_CUBE_MAP,_);for(let te=0;te<6;te++)if(_.mipmaps.length>0)for(let ie=0;ie<_.mipmaps.length;ie++)ct(U.__webglFramebuffer[te][ie],E,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+te,ie);else ct(U.__webglFramebuffer[te],E,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+te,0);R(_)?A(i.TEXTURE_CUBE_MAP):_.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,_.mipmaps.length-1),t.unbindTexture()}else if(Q){for(let te=0,ie=se.length;te<ie;te++){let fe=se[te],Re=n.get(fe),P=i.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(P=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(P,Re.__webglTexture),Ie(P,fe),ct(U.__webglFramebuffer,E,fe,i.COLOR_ATTACHMENT0+te,P,0),R(fe)&&A(P)}t.unbindTexture()}else{let te=i.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(te=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(te,ce.__webglTexture),Ie(te,_),_.mipmaps.length>0)for(let ie=0;ie<_.mipmaps.length;ie++)ct(U.__webglFramebuffer[ie],E,_,i.COLOR_ATTACHMENT0,te,ie);else ct(U.__webglFramebuffer,E,_,i.COLOR_ATTACHMENT0,te,0);R(_)?A(te):_.mipmaps.length>0&&i.texParameteri(te,i.TEXTURE_MAX_LEVEL,_.mipmaps.length-1),t.unbindTexture()}E.depthBuffer&&ut(E)}function k(E){let _=E.textures;for(let U=0,ce=_.length;U<ce;U++){let se=_[U];if(R(se)&&se.mipmapsAutoUpdate===!0){let X=C(E),Q=n.get(se).__webglTexture;t.bindTexture(X,Q),A(X),t.unbindTexture()}}}let b=[];function Ke(E){if(E.samples>0){if(Te(E)===!1){let _=E.textures,U=E.width,ce=E.height,se=i.COLOR_BUFFER_BIT,X=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Q=n.get(E),te=_.length>1;if(te)for(let fe=0;fe<_.length;fe++)t.bindFramebuffer(i.FRAMEBUFFER,Q.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+fe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Q.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+fe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Q.__webglMultisampledFramebuffer),E.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Q.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Q.__webglFramebuffer);for(let fe=0;fe<_.length;fe++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(se|=i.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(se|=i.STENCIL_BUFFER_BIT)),te){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Q.__webglColorRenderbuffer[fe]);let Re=n.get(_[fe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Re,0)}i.blitFramebuffer(0,0,U,ce,0,0,U,ce,se,i.NEAREST),l===!0&&(b.length=0,b.push(i.COLOR_ATTACHMENT0+fe),E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&b.push(X),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,b))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),te)for(let fe=0;fe<_.length;fe++){t.bindFramebuffer(i.FRAMEBUFFER,Q.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+fe,i.RENDERBUFFER,Q.__webglColorRenderbuffer[fe]);let Re=n.get(_[fe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Q.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+fe,i.TEXTURE_2D,Re,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Q.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&l){let _=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[_])}}}function ot(E){return Math.min(s.maxSamples,E.samples)}function Te(E){let _=n.get(E);return E.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function zt(E){let _=o.render.frame;f.get(E)!==_&&(f.set(E,_),E.update())}function j(E,_){let U=E.colorSpace,ce=E.format,se=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||U!==Us&&U!==Ji&&(wt.getTransfer(U)===Dt?(ce!==Pn||se!==Gn)&&it("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):tt("WebGLTextures: Unsupported texture color space:",U)),_}function he(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(c.width=E.displayWidth,c.height=E.displayHeight):(c.width=E.width,c.height=E.height),c}this.allocateTextureUnit=De,this.resetTextureUnits=J,this.getTextureUnits=pe,this.setTextureUnits=ye,this.setTexture2D=Se,this.setTexture2DArray=ae,this.setTexture3D=Ae,this.setTextureCube=xe,this.rebindTextures=Ye,this.setupRenderTarget=$t,this.updateRenderTargetMipmap=k,this.updateMultisampleRenderTarget=Ke,this.setupDepthRenderbuffer=ut,this.setupFrameBufferTexture=ct,this.useMultisampledRTT=Te,this.dispose=W}function sv(i,e){function t(n,s=Ji){let r,o=wt.getTransfer(s);if(n===Gn)return i.UNSIGNED_BYTE;if(n===vl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===yl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Uu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Fu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Du)return i.BYTE;if(n===Nu)return i.SHORT;if(n===Pr)return i.UNSIGNED_SHORT;if(n===_l)return i.INT;if(n===ui)return i.UNSIGNED_INT;if(n===Wn)return i.FLOAT;if(n===hi)return i.HALF_FLOAT;if(n===Ou)return i.ALPHA;if(n===Bu)return i.RGB;if(n===Pn)return i.RGBA;if(n===Si)return i.DEPTH_COMPONENT;if(n===Ci)return i.DEPTH_STENCIL;if(n===Ml)return i.RED;if(n===Sl)return i.RED_INTEGER;if(n===xs)return i.RG;if(n===bl)return i.RG_INTEGER;if(n===wl)return i.RGBA_INTEGER;if(n===To||n===Ao||n===Ro||n===Co)if(o===Dt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===To)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ao)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ro)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Co)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===To)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ao)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ro)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Co)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===El||n===Tl||n===Al||n===Rl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===El)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Tl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Al)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Rl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Cl||n===Il||n===Pl||n===Ll||n===Dl||n===Io||n===Nl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Cl||n===Il)return o===Dt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Pl)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Ll)return r.COMPRESSED_R11_EAC;if(n===Dl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Io)return r.COMPRESSED_RG11_EAC;if(n===Nl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Ul||n===Fl||n===Ol||n===Bl||n===zl||n===kl||n===Hl||n===Vl||n===Gl||n===Wl||n===Xl||n===ql||n===Yl||n===Zl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ul)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Fl)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ol)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Bl)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===zl)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===kl)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Hl)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Vl)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Gl)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Wl)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Xl)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ql)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Yl)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Zl)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===$l||n===Jl||n===Kl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===$l)return o===Dt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Jl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Kl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ql||n===jl||n===Po||n===ec)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ql)return r.COMPRESSED_RED_RGTC1_EXT;if(n===jl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Po)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ec)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Vs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var rv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ov=`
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

}`,hh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new mo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new tn({vertexShader:rv,fragmentShader:ov,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new $e(new wn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},dh=class extends bi{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,f=null,p=null,u=null,x=null,g=null,M=typeof XRWebGLBinding<"u",d=new hh,h={},y=t.getContextAttributes(),R=null,A=null,C=[],w=[],m=new Tt,v=null,L=null,I=new gn;I.viewport=new Yt;let D=new gn;D.viewport=new Yt;let N=[I,D],F=new dl,z=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(re){let Se=C[re];return Se===void 0&&(Se=new Er,C[re]=Se),Se.getTargetRaySpace()},this.getControllerGrip=function(re){let Se=C[re];return Se===void 0&&(Se=new Er,C[re]=Se),Se.getGripSpace()},this.getHand=function(re){let Se=C[re];return Se===void 0&&(Se=new Er,C[re]=Se),Se.getHandSpace()};function ne(re){let Se=w.indexOf(re.inputSource);if(Se===-1)return;let ae=C[Se];ae!==void 0&&(ae.update(re.inputSource,re.frame,c||o),ae.dispatchEvent({type:re.type,data:re.inputSource}))}function O(){s.removeEventListener("select",ne),s.removeEventListener("selectstart",ne),s.removeEventListener("selectend",ne),s.removeEventListener("squeeze",ne),s.removeEventListener("squeezestart",ne),s.removeEventListener("squeezeend",ne),s.removeEventListener("end",O),s.removeEventListener("inputsourceschange",q);for(let re=0;re<C.length;re++){let Se=w[re];Se!==null&&(w[re]=null,C[re].disconnect(Se))}z=null,W=null,d.reset();for(let re in h)delete h[re];if(e.setRenderTarget(R),x=null,u=null,p=null,s=null,A=null,De.stop(),n.isPresenting=!1,e.setPixelRatio(v),e.setSize(m.width,m.height,!1),L!==null){let re=L.camera;re.fov=L.fov,re.zoom=L.zoom,re.updateProjectionMatrix(),L=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(re){r=re,n.isPresenting===!0&&it("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(re){a=re,n.isPresenting===!0&&it("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(re){c=re},this.getBaseLayer=function(){return u!==null?u:x},this.getBinding=function(){return p===null&&M&&(p=new XRWebGLBinding(s,t)),p},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(re){if(s=re,s!==null){if(R=e.getRenderTarget(),s.addEventListener("select",ne),s.addEventListener("selectstart",ne),s.addEventListener("selectend",ne),s.addEventListener("squeeze",ne),s.addEventListener("squeezestart",ne),s.addEventListener("squeezeend",ne),s.addEventListener("end",O),s.addEventListener("inputsourceschange",q),y.xrCompatible!==!0&&await t.makeXRCompatible(),v=e.getPixelRatio(),e.getSize(m),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let ae=null,Ae=null,xe=null;y.depth&&(xe=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ae=y.stencil?Ci:Si,Ae=y.stencil?Vs:ui);let V={colorFormat:t.RGBA8,depthFormat:xe,scaleFactor:r};p=this.getBinding(),u=p.createProjectionLayer(V),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),A=new In(u.textureWidth,u.textureHeight,{format:Pn,type:Gn,depthTexture:new Zi(u.textureWidth,u.textureHeight,Ae,void 0,void 0,void 0,void 0,void 0,void 0,ae),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let ae={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};x=new XRWebGLLayer(s,t,ae),s.updateRenderState({baseLayer:x}),e.setPixelRatio(1),e.setSize(x.framebufferWidth,x.framebufferHeight,!1),A=new In(x.framebufferWidth,x.framebufferHeight,{format:Pn,type:Gn,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:x.ignoreDepthValues===!1,resolveStencilBuffer:x.ignoreDepthValues===!1,storeMultisampledDepthBuffer:x.ignoreDepthValues===!1,storeMultisampledStencilBuffer:x.ignoreDepthValues===!1})}A.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),De.setContext(s),De.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return d.getDepthTexture()};function q(re){for(let Se=0;Se<re.removed.length;Se++){let ae=re.removed[Se],Ae=w.indexOf(ae);Ae>=0&&(w[Ae]=null,C[Ae].disconnect(ae))}for(let Se=0;Se<re.added.length;Se++){let ae=re.added[Se],Ae=w.indexOf(ae);if(Ae===-1){for(let V=0;V<C.length;V++)if(V>=w.length){w.push(ae),Ae=V;break}else if(w[V]===null){w[V]=ae,Ae=V;break}if(Ae===-1)break}let xe=C[Ae];xe&&xe.connect(ae)}}function G(re,Se){Se===null?re.matrixWorld.copy(re.matrix):re.matrixWorld.multiplyMatrices(Se.matrixWorld,re.matrix),re.matrixWorldInverse.copy(re.matrixWorld).invert()}this.updateCamera=function(re){if(s===null)return;let Se=re.near,ae=re.far;d.texture!==null&&(d.depthNear>0&&(Se=d.depthNear),d.depthFar>0&&(ae=d.depthFar)),F.near=D.near=I.near=Se,F.far=D.far=I.far=ae,(z!==F.near||W!==F.far)&&(s.updateRenderState({depthNear:F.near,depthFar:F.far}),z=F.near,W=F.far),F.layers.mask=re.layers.mask|6,I.layers.mask=F.layers.mask&-5,D.layers.mask=F.layers.mask&-3;let Ae=re.parent,xe=F.cameras;G(F,Ae);for(let V=0;V<xe.length;V++)G(xe[V],Ae);F.projectionMatrix.copy(I.projectionMatrix),F.projectionMatrixInverse.copy(I.projectionMatrixInverse),L===null&&re.isPerspectiveCamera&&(L={camera:re,fov:re.fov,zoom:re.zoom}),J(re,F,Ae)};function J(re,Se,ae){ae===null?re.matrix.copy(Se.matrixWorld):(re.matrix.copy(ae.matrixWorld),re.matrix.invert(),re.matrix.multiply(Se.matrixWorld)),re.matrix.decompose(re.position,re.quaternion,re.scale),re.updateMatrixWorld(!0),re.projectionMatrix.copy(Se.projectionMatrix),re.projectionMatrixInverse.copy(Se.projectionMatrixInverse),re.isPerspectiveCamera&&(re.fov=Xa*2*Math.atan(1/re.projectionMatrix.elements[5]),re.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(u===null&&x===null))return l},this.setFoveation=function(re){l=re,u!==null&&(u.fixedFoveation=re),x!==null&&x.fixedFoveation!==void 0&&(x.fixedFoveation=re)},this.hasDepthSensing=function(){return d.texture!==null},this.getDepthSensingMesh=function(){return d.getMesh(F)},this.getCameraTexture=function(re){return h[re]};let pe=null;function ye(re,Se){if(f=Se.getViewerPose(c||o),g=Se,f!==null){let ae=f.views;x!==null&&(e.setRenderTargetFramebuffer(A,x.framebuffer),e.setRenderTarget(A));let Ae=!1;ae.length!==F.cameras.length&&(F.cameras.length=0,Ae=!0);for(let le=0;le<ae.length;le++){let Ie=ae[le],We=null;if(x!==null)We=x.getViewport(Ie);else{let Je=p.getViewSubImage(u,Ie);We=Je.viewport,le===0&&(e.setRenderTargetTextures(A,Je.colorTexture,Je.depthStencilTexture),e.setRenderTarget(A))}let ze=N[le];ze===void 0&&(ze=new gn,ze.layers.enable(le),ze.viewport=new Yt,N[le]=ze),ze.matrix.fromArray(Ie.transform.matrix),ze.matrix.decompose(ze.position,ze.quaternion,ze.scale),ze.projectionMatrix.fromArray(Ie.projectionMatrix),ze.projectionMatrixInverse.copy(ze.projectionMatrix).invert(),ze.viewport.set(We.x,We.y,We.width,We.height),le===0&&(F.matrix.copy(ze.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),Ae===!0&&F.cameras.push(ze)}let xe=s.enabledFeatures;if(xe&&xe.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&M){p=n.getBinding();let le=p.getDepthInformation(ae[0]);le&&le.isValid&&le.texture&&d.init(le,s.renderState)}if(xe&&xe.includes("camera-access")&&M){e.state.unbindTexture(),p=n.getBinding();for(let le=0;le<ae.length;le++){let Ie=ae[le].camera;if(Ie){let We=h[Ie];We||(We=new mo,h[Ie]=We);let ze=p.getCameraImage(Ie);We.sourceTexture=ze}}}}for(let ae=0;ae<C.length;ae++){let Ae=w[ae],xe=C[ae];Ae!==null&&xe!==void 0&&xe.update(Ae,Se,c||o)}pe&&pe(re,Se),Se.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Se}),g=null}let De=new Ef;De.setAnimationLoop(ye),this.setAnimationLoop=function(re){pe=re},this.dispose=function(){}}},av=new It,Uf=new rt;Uf.set(-1,0,0,0,1,0,0,0,1);function lv(i,e){function t(d,h){d.matrixAutoUpdate===!0&&d.updateMatrix(),h.value.copy(d.matrix)}function n(d,h){h.color.getRGB(d.fogColor.value,Yu(i)),h.isFog?(d.fogNear.value=h.near,d.fogFar.value=h.far):h.isFogExp2&&(d.fogDensity.value=h.density)}function s(d,h,y,R,A){h.isNodeMaterial?h.uniformsNeedUpdate=!1:h.isMeshBasicMaterial?r(d,h):h.isMeshLambertMaterial?(r(d,h),h.envMap&&(d.envMapIntensity.value=h.envMapIntensity)):h.isMeshToonMaterial?(r(d,h),p(d,h)):h.isMeshPhongMaterial?(r(d,h),f(d,h),h.envMap&&(d.envMapIntensity.value=h.envMapIntensity)):h.isMeshStandardMaterial?(r(d,h),u(d,h),h.isMeshPhysicalMaterial&&x(d,h,A)):h.isMeshMatcapMaterial?(r(d,h),g(d,h)):h.isMeshDepthMaterial?r(d,h):h.isMeshDistanceMaterial?(r(d,h),M(d,h)):h.isMeshNormalMaterial?r(d,h):h.isLineBasicMaterial?(o(d,h),h.isLineDashedMaterial&&a(d,h)):h.isPointsMaterial?l(d,h,y,R):h.isSpriteMaterial?c(d,h):h.isShadowMaterial?(d.color.value.copy(h.color),d.opacity.value=h.opacity):h.isShaderMaterial&&(h.uniformsNeedUpdate=!1)}function r(d,h){d.opacity.value=h.opacity,h.color&&d.diffuse.value.copy(h.color),h.emissive&&d.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity),h.map&&(d.map.value=h.map,t(h.map,d.mapTransform)),h.alphaMap&&(d.alphaMap.value=h.alphaMap,t(h.alphaMap,d.alphaMapTransform)),h.bumpMap&&(d.bumpMap.value=h.bumpMap,t(h.bumpMap,d.bumpMapTransform),d.bumpScale.value=h.bumpScale,h.side===xn&&(d.bumpScale.value*=-1)),h.normalMap&&(d.normalMap.value=h.normalMap,t(h.normalMap,d.normalMapTransform),d.normalScale.value.copy(h.normalScale),h.side===xn&&d.normalScale.value.negate()),h.displacementMap&&(d.displacementMap.value=h.displacementMap,t(h.displacementMap,d.displacementMapTransform),d.displacementScale.value=h.displacementScale,d.displacementBias.value=h.displacementBias),h.emissiveMap&&(d.emissiveMap.value=h.emissiveMap,t(h.emissiveMap,d.emissiveMapTransform)),h.specularMap&&(d.specularMap.value=h.specularMap,t(h.specularMap,d.specularMapTransform)),h.alphaTest>0&&(d.alphaTest.value=h.alphaTest);let y=e.get(h),R=y.envMap,A=y.envMapRotation;R&&(d.envMap.value=R,d.envMapRotation.value.setFromMatrix4(av.makeRotationFromEuler(A)).transpose(),R.isCubeTexture&&R.isRenderTargetTexture===!1&&d.envMapRotation.value.premultiply(Uf),d.reflectivity.value=h.reflectivity,d.ior.value=h.ior,d.refractionRatio.value=h.refractionRatio),h.lightMap&&(d.lightMap.value=h.lightMap,d.lightMapIntensity.value=h.lightMapIntensity,t(h.lightMap,d.lightMapTransform)),h.aoMap&&(d.aoMap.value=h.aoMap,d.aoMapIntensity.value=h.aoMapIntensity,t(h.aoMap,d.aoMapTransform))}function o(d,h){d.diffuse.value.copy(h.color),d.opacity.value=h.opacity,h.map&&(d.map.value=h.map,t(h.map,d.mapTransform))}function a(d,h){d.dashSize.value=h.dashSize,d.totalSize.value=h.dashSize+h.gapSize,d.scale.value=h.scale}function l(d,h,y,R){d.diffuse.value.copy(h.color),d.opacity.value=h.opacity,d.size.value=h.size*y,d.scale.value=R*.5,h.map&&(d.map.value=h.map,t(h.map,d.uvTransform)),h.alphaMap&&(d.alphaMap.value=h.alphaMap,t(h.alphaMap,d.alphaMapTransform)),h.alphaTest>0&&(d.alphaTest.value=h.alphaTest)}function c(d,h){d.diffuse.value.copy(h.color),d.opacity.value=h.opacity,d.rotation.value=h.rotation,h.map&&(d.map.value=h.map,t(h.map,d.mapTransform)),h.alphaMap&&(d.alphaMap.value=h.alphaMap,t(h.alphaMap,d.alphaMapTransform)),h.alphaTest>0&&(d.alphaTest.value=h.alphaTest)}function f(d,h){d.specular.value.copy(h.specular),d.shininess.value=Math.max(h.shininess,1e-4)}function p(d,h){h.gradientMap&&(d.gradientMap.value=h.gradientMap)}function u(d,h){d.metalness.value=h.metalness,h.metalnessMap&&(d.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,d.metalnessMapTransform)),d.roughness.value=h.roughness,h.roughnessMap&&(d.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,d.roughnessMapTransform)),h.envMap&&(d.envMapIntensity.value=h.envMapIntensity)}function x(d,h,y){d.ior.value=h.ior,h.diffuseRoughness>0&&(d.diffuseRoughness.value=h.diffuseRoughness,h.diffuseRoughnessMap&&(d.diffuseRoughnessMap.value=h.diffuseRoughnessMap,t(h.diffuseRoughnessMap,d.diffuseRoughnessMapTransform))),h.sheen>0&&(d.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),d.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(d.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,d.sheenColorMapTransform)),h.sheenRoughnessMap&&(d.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,d.sheenRoughnessMapTransform))),h.clearcoat>0&&(d.clearcoat.value=h.clearcoat,d.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(d.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,d.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(d.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,d.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(d.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,d.clearcoatNormalMapTransform),d.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===xn&&d.clearcoatNormalScale.value.negate())),h.dispersion>0&&(d.dispersion.value=h.dispersion),h.retroreflectivity>0&&(d.retroreflectivity.value=h.retroreflectivity),h.iridescence>0&&(d.iridescence.value=h.iridescence,d.iridescenceIOR.value=h.iridescenceIOR,d.iridescenceThicknessMinimum.value=h.iridescenceThicknessMinimum,d.iridescenceThicknessMaximum.value=h.iridescenceThicknessMaximum,h.iridescenceMap&&(d.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,d.iridescenceMapTransform)),h.iridescenceThicknessMap&&(d.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,d.iridescenceThicknessMapTransform))),h.transmission>0&&(d.transmission.value=h.transmission,d.transmissionSamplerMap.value=y.texture,d.transmissionSamplerSize.value.set(y.width,y.height),h.transmissionMap&&(d.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,d.transmissionMapTransform)),d.thickness.value=h.thickness,h.thicknessMap&&(d.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,d.thicknessMapTransform)),d.attenuationDistance.value=h.attenuationDistance,d.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(d.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(d.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,d.anisotropyMapTransform))),d.specularIntensity.value=h.specularIntensity,d.specularColor.value.copy(h.specularColor),h.specularColorMap&&(d.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,d.specularColorMapTransform)),h.specularIntensityMap&&(d.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,d.specularIntensityMapTransform))}function g(d,h){h.matcap&&(d.matcap.value=h.matcap)}function M(d,h){let y=e.get(h).light;d.referencePosition.value.setFromMatrixPosition(y.matrixWorld),d.nearDistance.value=y.shadow.camera.near,d.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function cv(i,e,t,n){let s={},r={};function o(y,R){let A=R.program;n.uniformBlockBinding(y,A,s[y.id])}function a(y,R){let A=s[y.id];A===void 0&&(g(y),A=l(y),s[y.id]=A,y.addEventListener("dispose",d));let C=R.program;n.updateUBOMapping(y,C);let w=e.render.frame;r[y.id]!==w&&(c(y),r[y.id]=w)}function l(y){let R=i.createBuffer(),A=y.__size,C=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,R),i.bufferData(i.UNIFORM_BUFFER,A,C),i.bindBuffer(i.UNIFORM_BUFFER,null),R}function c(y){let R=s[y.id],A=y.uniforms,C=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,R);for(let w=0,m=A.length;w<m;w++){let v=A[w];if(Array.isArray(v))for(let L=0,I=v.length;L<I;L++)f(v[L],w,L,C);else f(v,w,0,C)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(y,R,A,C){if(u(y,R,A,C)===!0){let w=y.__offset,m=y.value;if(Array.isArray(m)){let v=0;for(let L=0;L<m.length;L++){let I=m[L],D=M(I,!0);p(I,y.__data,v),v+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else p(m,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,w,y.__data)}}function p(y,R,A){typeof y=="number"||typeof y=="boolean"?R[A]=y:y.isMatrix3?(R[A]=y.elements[0],R[A+1]=y.elements[1],R[A+2]=y.elements[2],R[A+3]=0,R[A+4]=y.elements[3],R[A+5]=y.elements[4],R[A+6]=y.elements[5],R[A+7]=0,R[A+8]=y.elements[6],R[A+9]=y.elements[7],R[A+10]=y.elements[8],R[A+11]=0):ArrayBuffer.isView(y)?R.set(y.subarray(0,R.length-A),A):y.toArray(R,A)}function u(y,R,A,C){let w=y.value,m=R+"_"+A;if(Array.isArray(w)){C[m]===void 0&&(C[m]=[]);let v=C[m],L=!1;for(let I=0;I<w.length;I++)x(w[I],v,I)===!0&&(L=!0);return L}return x(w,C,m)}function x(y,R,A){if(R[A]===void 0)return typeof y=="number"||typeof y=="boolean"?R[A]=y:ArrayBuffer.isView(y)?R[A]=y.slice():R[A]=y.clone(),!0;{let C=R[A];if(typeof y=="number"||typeof y=="boolean"){if(C!==y)return R[A]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(C.equals(y)===!1)return C.copy(y),!0}}return!1}function g(y){let R=y.uniforms,A=0,C=16;for(let m=0,v=R.length;m<v;m++){let L=Array.isArray(R[m])?R[m]:[R[m]];for(let I=0,D=L.length;I<D;I++){let N=L[I],F=Array.isArray(N.value)?N.value:[N.value],z=Array.isArray(R[m])||Array.isArray(N.value),W=A;for(let O=0,q=F.length;O<q;O++){let G=F[O],J=M(G,z),pe=A%C,ye=pe%J.boundary,De=pe+ye;A+=ye,De!==0&&C-De<J.storage&&(A+=C-De),O===0&&(W=A),A+=J.storage}let ne=N.type==="int"?Int32Array:N.type==="uint"?Uint32Array:Float32Array;N.__data=new ne((A-W)/Float32Array.BYTES_PER_ELEMENT),N.__offset=W}}let w=A%C;return w>0&&(A+=C-w),y.__size=A,y.__cache={},this}function M(y,R){let A={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(A.boundary=4,A.storage=4):y.isVector2?(A.boundary=8,A.storage=8):y.isVector3||y.isColor?(A.boundary=16,A.storage=12):y.isVector4?(A.boundary=16,A.storage=16):y.isMatrix3?(A.boundary=16,A.storage=48):y.isMatrix4?(A.boundary=16,A.storage=64):y.isTexture?it("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(A.boundary=16,A.storage=y.byteLength):it("WebGLRenderer: Unsupported uniform value type.",y),R===!0&&(A.boundary=16,A.storage=Math.ceil(A.storage/16)*16),A}function d(y){let R=y.target;R.removeEventListener("dispose",d),i.deleteBuffer(s[R.id]),delete s[R.id],delete r[R.id]}function h(){for(let y in s)i.deleteBuffer(s[y]);s={},r={}}return{bind:o,update:a,dispose:h}}var uv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ii=null;function hv(){return Ii===null&&(Ii=new ci(uv,16,16,xs,hi),Ii.name="DFG_LUT",Ii.minFilter=en,Ii.magFilter=en,Ii.wrapS=yi,Ii.wrapT=yi,Ii.generateMipmaps=!1,Ii.needsUpdate=!0),Ii}var ac=class{constructor(e={}){let{canvas:t=$d(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:u=!1,outputBufferType:x=Gn}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=o;let M=x,d=new Set([wl,bl,Sl]),h=new Set([Gn,ui,Pr,Vs,vl,yl]),y=new Uint32Array(4),R=new Int32Array(4),A={textures:[],min:[],max:[],resolution:[],intensity:[]},C=null,w=null,m=[],v=[],L=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ai,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let I=this,D=!1,N=null,F=null,z=null,W=null;this._outputColorSpace=Hn;let ne=0,O=0,q=null,G=-1,J=null,pe=new Yt,ye=new Yt,De=null,re=new Rt(0),Se=0,ae=t.width,Ae=t.height,xe=1,V=null,de=null,le=new Yt(0,0,ae,Ae),Ie=new Yt(0,0,ae,Ae),We=!1,ze=new zs,Je=new Ka,lt=!1,bt=!1,ct=new It,yt=new Y,Ct=new Yt,ut={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ye=!1;function $t(){return q===null?xe:1}let k=n;function b(S,B){return t.getContext(S,B)}let Ke,ot,Te,zt,j,he,E,_,U,ce,se,X,Q,te,ie,fe,Re,P,oe,me,ve,we,Ee;try{let S={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:f,failIfMajorPerformanceCaveat:p};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",nt,!1),t.addEventListener("webglcontextrestored",Me,!1),t.addEventListener("webglcontextcreationerror",be,!1),k===null){let B="webgl2";if(k=b(B,S),k===null)throw b(B)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Be()}catch(S){throw t.removeEventListener("webglcontextlost",nt,!1),t.removeEventListener("webglcontextrestored",Me,!1),t.removeEventListener("webglcontextcreationerror",be,!1),tt("WebGLRenderer: "+S.message),S}function Be(){Ke=new Sx(k),Ke.init(),ve=new sv(k,Ke),ot=new hx(k,Ke,e,ve),Te=new nv(k,Ke),ot.reversedDepthBuffer&&u&&Te.buffers.depth.setReversed(!0),F=k.createFramebuffer(),z=k.createFramebuffer(),W=k.createFramebuffer(),zt=new Ex(k),j=new V_,he=new iv(k,Ke,Te,j,ot,ve,zt),E=new Mx(I),_=new wm(k),we=new cx(k,_),U=new bx(k,_,zt,we),ce=new Ax(k,U,_,we,zt),P=new Tx(k,ot,he),ie=new dx(j),se=new H_(I,E,Ke,ot,we,ie),X=new lv(I,j),Q=new W_,te=new J_(Ke),Re=new lx(I,E,Te,ce,g,l),fe=new tv(I,ce,ot),Ee=new cv(k,zt,ot,Te),oe=new ux(k,Ke,zt),me=new wx(k,Ke,zt),zt.programs=se.programs,I.capabilities=ot,I.extensions=Ke,I.properties=j,I.renderLists=Q,I.shadowMap=fe,I.state=Te,I.info=zt}M!==Gn&&(L=new Cx(M,t.width,t.height,a,s,r));let ge=new dh(I,k);this.xr=ge,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let S=Ke.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=Ke.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return xe},this.setPixelRatio=function(S){S===void 0||S===xe||(xe=S,this.setSize(ae,Ae,!1))},this.getSize=function(S){return S.set(ae,Ae)},this.setSize=function(S,B,ee=!0){if(ge.isPresenting){it("WebGLRenderer: Can't change size while VR device is presenting.");return}ae=S,Ae=B,t.width=Math.floor(S*xe),t.height=Math.floor(B*xe),ee===!0&&(t.style.width=S+"px",t.style.height=B+"px"),L!==null&&L.setSize(t.width,t.height),this.setViewport(0,0,S,B)},this.getDrawingBufferSize=function(S){return S.set(ae*xe,Ae*xe).floor()},this.setDrawingBufferSize=function(S,B,ee){ae=S,Ae=B,xe=ee,t.width=Math.floor(S*ee),t.height=Math.floor(B*ee),L!==null&&L.setSize(t.width,t.height),this.setViewport(0,0,S,B)},this.setEffects=function(S){if(M===Gn){tt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(S){for(let B=0;B<S.length;B++)if(S[B].isOutputPass===!0){it("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(S||[])},this.getCurrentViewport=function(S){return S.copy(pe)},this.getViewport=function(S){return S.copy(le)},this.setViewport=function(S,B,ee,Z){S.isVector4?le.set(S.x,S.y,S.z,S.w):le.set(S,B,ee,Z),Te.viewport(pe.copy(le).multiplyScalar($t()).round())},this.getScissor=function(S){return S.copy(Ie)},this.setScissor=function(S,B,ee,Z){S.isVector4?Ie.set(S.x,S.y,S.z,S.w):Ie.set(S,B,ee,Z),Te.scissor(ye.copy(Ie).multiplyScalar($t()).round())},this.getScissorTest=function(){return We},this.setScissorTest=function(S){Te.setScissorTest(We=S)},this.setOpaqueSort=function(S){V=S},this.setTransparentSort=function(S){de=S},this.getClearColor=function(S){return S.copy(Re.getClearColor())},this.setClearColor=function(){Re.setClearColor(...arguments)},this.getClearAlpha=function(){return Re.getClearAlpha()},this.setClearAlpha=function(){Re.setClearAlpha(...arguments)},this.clear=function(S=!0,B=!0,ee=!0){let Z=0;if(S){let $=!1;if(q!==null){let Le=q.texture.format;$=d.has(Le)}if($){let Le=q.texture.type,ke=h.has(Le),Ce=Re.getClearColor(),Ne=Re.getClearAlpha(),Xe=Ce.r,Qe=Ce.g,_t=Ce.b;ke?(y[0]=Xe,y[1]=Qe,y[2]=_t,y[3]=Ne,k.clearBufferuiv(k.COLOR,0,y)):(R[0]=Xe,R[1]=Qe,R[2]=_t,R[3]=Ne,k.clearBufferiv(k.COLOR,0,R))}else Z|=k.COLOR_BUFFER_BIT}B&&(Z|=k.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ee&&(Z|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Z!==0&&k.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(S){S.setRenderer(this),N=S},this.dispose=function(){t.removeEventListener("webglcontextlost",nt,!1),t.removeEventListener("webglcontextrestored",Me,!1),t.removeEventListener("webglcontextcreationerror",be,!1),L!==null&&L.dispose(),Re.dispose(),Q.dispose(),te.dispose(),he.dispose(),j.dispose(),E.dispose(),ce.dispose(),U.dispose(),we.dispose(),Ee.dispose(),se.dispose(),ge.dispose(),ge.removeEventListener("sessionstart",Ts),ge.removeEventListener("sessionend",Jo),mi.stop()};function nt(S){S.preventDefault(),Xu("WebGLRenderer: Context Lost."),D=!0}function Me(){Xu("WebGLRenderer: Context Restored."),D=!1;let S=zt.autoReset,B=fe.enabled,ee=fe.autoUpdate,Z=fe.needsUpdate,$=fe.type;Be(),zt.autoReset=S,fe.enabled=B,fe.autoUpdate=ee,fe.needsUpdate=Z,fe.type=$}function be(S){tt("WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function Ge(S){let B=S.target;B.removeEventListener("dispose",Ge),Ze(B)}function Ze(S){Rn(S),j.remove(S)}function Rn(S){let B=j.get(S).programs;B!==void 0&&(B.forEach(function(ee){se.releaseProgram(ee)}),(S.isShaderMaterial||S.isNodeMaterial)&&se.releaseShaderCache(S))}this.renderBufferDirect=function(S,B,ee,Z,$,Le){B===null&&(B=ut);let ke=$.isMesh&&$.matrixWorld.determinantAffine()<0,Ce=Nc(S,B,ee,Z,$);Te.setMaterial(Z,ke);let Ne=ee.index,Xe=1;if(Z.wireframe===!0){if(Ne=U.getWireframeAttribute(ee),Ne===void 0)return;Xe=2}let Qe=ee.drawRange,_t=ee.attributes.position,He=Qe.start*Xe,dt=(Qe.start+Qe.count)*Xe;Le!==null&&(He=Math.max(He,Le.start*Xe),dt=Math.min(dt,(Le.start+Le.count)*Xe)),Ne!==null?(He=Math.max(He,0),dt=Math.min(dt,Ne.count)):_t!=null&&(He=Math.max(He,0),dt=Math.min(dt,_t.count));let Xt=dt-He;if(Xt<0||Xt===1/0)return;we.setup($,Z,Ce,ee,Ne);let Ut,Lt=oe;if(Ne!==null&&(Ut=_.get(Ne),Lt=me,Lt.setIndex(Ut)),$.isMesh)Z.wireframe===!0?(Te.setLineWidth(Z.wireframeLinewidth*$t()),Lt.setMode(k.LINES)):Lt.setMode(k.TRIANGLES);else if($.isLine){let on=Z.linewidth;on===void 0&&(on=1),Te.setLineWidth(on*$t()),$.isLineSegments?Lt.setMode(k.LINES):$.isLineLoop?Lt.setMode(k.LINE_LOOP):Lt.setMode(k.LINE_STRIP)}else $.isPoints?Lt.setMode(k.POINTS):$.isSprite&&Lt.setMode(k.TRIANGLES);if($.isBatchedMesh)if(Ke.get("WEBGL_multi_draw"))Lt.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else{let on=$._multiDrawStarts,Ve=$._multiDrawCounts,T=$._multiDrawCount,H=Ne?_.get(Ne).bytesPerElement:1,ue=j.get(Z).currentProgram.getUniforms();for(let _e=0;_e<T;_e++)ue.setValue(k,"_gl_DrawID",_e),Lt.render(on[_e]/H,Ve[_e])}else if($.isInstancedMesh)Lt.renderInstances(He,Xt,$.count);else if(ee.isInstancedBufferGeometry){let on=ee._maxInstanceCount!==void 0?ee._maxInstanceCount:1/0,Ve=Math.min(ee.instanceCount,on);Lt.renderInstances(He,Xt,Ve)}else Lt.render(He,Xt)};function tr(S,B,ee,Z){N!==null&&S.isNodeMaterial&&N.setObject(Z,S),lt===!0&&ie.setState(S,ee,!1),S.transparent===!0&&S.side===Ti&&S.forceSinglePass===!1?(S.side=xn,S.needsUpdate=!0,ki(S,B,Z),S.side=ms,S.needsUpdate=!0,ki(S,B,Z),S.side=Ti):ki(S,B,Z)}this.compile=function(S,B,ee=null){ee===null&&(ee=S),N!==null&&N.renderStart(S,B,ee),w=te.get(ee),w.init(B),v.push(w),ee.traverseVisible(function($){$.isLight&&$.layers.test(B.layers)&&(w.pushLight($),$.castShadow&&w.pushShadow($))}),S!==ee&&S.traverseVisible(function($){$.isLight&&$.layers.test(B.layers)&&(w.pushLight($),$.castShadow&&w.pushShadow($))}),w.setupLights(),N!==null&&N.updateLights(w.state.lightsArray),bt=this.localClippingEnabled,lt=ie.init(this.clippingPlanes,bt),lt===!0&&ie.setGlobalState(this.clippingPlanes,B),N!==null&&fe.render(w.state.shadowsArray,ee,B);let Z=new Set;return S.traverse(function($){if(!($.isMesh||$.isPoints||$.isLine||$.isSprite))return;let Le=$.material;if(Le)if(Array.isArray(Le))for(let ke=0;ke<Le.length;ke++){let Ce=Le[ke];tr(Ce,ee,B,$),Z.add(Ce)}else tr(Le,ee,B,$),Z.add(Le)}),w=v.pop(),N!==null&&N.renderEnd(),Z},this.compileAsync=function(S,B,ee=null){let Z=this.compile(S,B,ee);return new Promise($=>{function Le(){if(Z.forEach(function(ke){let Ne=j.get(ke).currentProgram;(Ne===void 0||Ne.isReady())&&Z.delete(ke)}),Z.size===0){$(S);return}setTimeout(Le,10)}Ke.get("KHR_parallel_shader_compile")!==null?Le():setTimeout(Le,10)})};let nr=null;function Yr(S){nr&&nr(S)}function Ts(){mi.stop()}function Jo(){mi.start()}let mi=new Ef;mi.setAnimationLoop(Yr),typeof self<"u"&&mi.setContext(self),this.setAnimationLoop=function(S){nr=S,ge.setAnimationLoop(S),S===null?mi.stop():mi.start()},ge.addEventListener("sessionstart",Ts),ge.addEventListener("sessionend",Jo),this.render=function(S,B){if(B!==void 0&&B.isCamera!==!0){tt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;N!==null&&N.renderStart(S,B);let ee=ge.enabled===!0&&ge.isPresenting===!0,Z=L!==null&&(q===null||ee)&&L.begin(I,q);if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),ge.enabled===!0&&ge.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(ge.cameraAutoUpdate===!0&&ge.updateCamera(B),B=ge.getCamera()),S.isScene===!0&&S.onBeforeRender(I,S,B,q),w=te.get(S,v.length),w.init(B),w.state.textureUnits=he.getTextureUnits(),v.push(w),ct.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),B.isArrayCamera?Je.setFromArrayCamera(B):ze.setFromProjectionMatrix(ct,Zn,B.reversedDepth),bt=this.localClippingEnabled,lt=ie.init(this.clippingPlanes,bt),C=Q.get(S,m.length),C.init(),m.push(C),this.info.render.frame++,ge.enabled===!0&&ge.isPresenting===!0){let ke=I.xr.getDepthSensingMesh();ke!==null&&ss(ke,B,-1/0,I.sortObjects)}ss(S,B,0,I.sortObjects),C.finish(),N!==null&&N.updateLights(w.state.lightsArray),I.sortObjects===!0&&C.sort(V,de),Ye=ge.enabled===!1||ge.isPresenting===!1||ge.hasDepthSensing()===!1,Ye&&Re.addToRenderList(C,S),this.info.autoReset===!0&&this.info.reset(),lt===!0&&ie.beginShadows();let $=w.state.shadowsArray;if(fe.render($,S,B),lt===!0&&ie.endShadows(),(Z&&L.hasRenderPass())===!1){let ke=C.opaque,Ce=C.transmissive;if(w.setupLights(),B.isArrayCamera){let Ne=B.cameras;if(Ce.length>0)for(let Xe=0,Qe=Ne.length;Xe<Qe;Xe++){let _t=Ne[Xe];zi(ke,Ce,S,_t)}Ye&&Re.render(S);for(let Xe=0,Qe=Ne.length;Xe<Qe;Xe++){let _t=Ne[Xe];Un(C,S,_t,_t.viewport)}}else Ce.length>0&&zi(ke,Ce,S,B),Ye&&Re.render(S),Un(C,S,B)}q!==null&&O===0&&(he.updateMultisampleRenderTarget(q),he.updateRenderTargetMipmap(q)),Z&&L.end(I),S.isScene===!0&&S.onAfterRender(I,S,B),we.resetDefaultState(),G=-1,J=null,v.pop(),v.length>0?(w=v[v.length-1],he.setTextureUnits(w.state.textureUnits),lt===!0&&ie.setGlobalState(I.clippingPlanes,w.state.camera)):w=null,m.pop(),m.length>0?C=m[m.length-1]:C=null,N!==null&&N.renderEnd()};function ss(S,B,ee,Z){if(S.visible===!1)return;if(S.layers.test(B.layers)){if(S.isGroup)ee=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(B);else if(S.isLight)w.pushLight(S),S.castShadow&&w.pushShadow(S);else if(S.isSprite){let ke=B.isArrayCamera?Je:ze;if(!S.frustumCulled||S.intersectsFrustum(ke)){Z&&Ct.setFromMatrixPosition(S.matrixWorld).applyMatrix4(ct);let Ce=ce.update(S),Ne=S.material;Ne.visible&&C.push(S,Ce,Ne,ee,Ct.z,null,B)}}else if(S.isMesh||S.isLine||S.isPoints){let ke=B.isArrayCamera?Je:ze;if(!S.frustumCulled||S.intersectsFrustum(ke)){let Ce=ce.update(S),Ne=S.material;if(Z&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),Ct.copy(S.boundingSphere.center)):(Ce.boundingSphere===null&&Ce.computeBoundingSphere(),Ct.copy(Ce.boundingSphere.center)),Ct.applyMatrix4(S.matrixWorld).applyMatrix4(ct)),Array.isArray(Ne)){let Xe=Ce.groups;for(let Qe=0,_t=Xe.length;Qe<_t;Qe++){let He=Xe[Qe],dt=Ne[He.materialIndex];dt&&dt.visible&&C.push(S,Ce,dt,ee,Ct.z,He,B)}}else Ne.visible&&C.push(S,Ce,Ne,ee,Ct.z,null,B)}}}let Le=S.children;for(let ke=0,Ce=Le.length;ke<Ce;ke++)ss(Le[ke],B,ee,Z)}function Un(S,B,ee,Z){let{opaque:$,transmissive:Le,transparent:ke}=S;w.setupLightsView(ee),lt===!0&&ie.setGlobalState(I.clippingPlanes,ee),Z&&Te.viewport(pe.copy(Z)),$.length>0&&Zr($,B,ee),Le.length>0&&Zr(Le,B,ee),ke.length>0&&Zr(ke,B,ee),Te.buffers.depth.setTest(!0),Te.buffers.depth.setMask(!0),Te.buffers.color.setMask(!0),Te.setPolygonOffset(!1)}function zi(S,B,ee,Z){if((ee.isScene===!0?ee.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[Z.id]===void 0){let He=Ke.has("EXT_color_buffer_half_float")||Ke.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[Z.id]=new In(1,1,{generateMipmaps:!0,type:He?hi:Gn,minFilter:Ri,samples:Math.max(4,ot.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:wt.workingColorSpace})}let Le=w.state.transmissionRenderTarget[Z.id],ke=Z.viewport||pe;Le.setSize(ke.z*I.transmissionResolutionScale,ke.w*I.transmissionResolutionScale);let Ce=I.getRenderTarget(),Ne=I.getActiveCubeFace(),Xe=I.getActiveMipmapLevel();I.setRenderTarget(Le),I.getClearColor(re),Se=I.getClearAlpha(),Se<1&&I.setClearColor(16777215,.5),I.clear(),Ye&&Re.render(ee);let Qe=I.toneMapping;I.toneMapping=Ai;let _t=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),w.setupLightsView(Z),lt===!0&&ie.setGlobalState(I.clippingPlanes,Z),Zr(S,ee,Z),he.updateMultisampleRenderTarget(Le),he.updateRenderTargetMipmap(Le),Ke.has("WEBGL_multisampled_render_to_texture")===!1){let He=!1;for(let dt=0,Xt=B.length;dt<Xt;dt++){let Ut=B[dt],{object:Lt,geometry:on,material:Ve,group:T}=Ut;if(Ve.side===Ti&&Lt.layers.test(Z.layers)){let H=Ve.side;Ve.side=xn,Ve.needsUpdate=!0,Nt(Lt,ee,Z,on,Ve,T),Ve.side=H,Ve.needsUpdate=!0,He=!0}}He===!0&&(he.updateMultisampleRenderTarget(Le),he.updateRenderTargetMipmap(Le))}I.setRenderTarget(Ce,Ne,Xe),I.setClearColor(re,Se),_t!==void 0&&(Z.viewport=_t),I.toneMapping=Qe}function Zr(S,B,ee){let Z=B.isScene===!0?B.overrideMaterial:null;for(let $=0,Le=S.length;$<Le;$++){let ke=S[$],{object:Ce,geometry:Ne,group:Xe}=ke,Qe=ke.material;Qe.allowOverride===!0&&Z!==null&&(Qe=Z),Ce.layers.test(ee.layers)&&Nt(Ce,B,ee,Ne,Qe,Xe)}}function Nt(S,B,ee,Z,$,Le){N!==null&&$.isNodeMaterial&&N.setObject(S,$),S.onBeforeRender(I,B,ee,Z,$,Le),S.modelViewMatrix.multiplyMatrices(ee.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),$.onBeforeRender(I,B,ee,Z,S,Le),$.transparent===!0&&$.side===Ti&&$.forceSinglePass===!1?($.side=xn,$.needsUpdate=!0,I.renderBufferDirect(ee,B,Z,$,S,Le),$.side=ms,$.needsUpdate=!0,I.renderBufferDirect(ee,B,Z,$,S,Le),$.side=Ti):I.renderBufferDirect(ee,B,Z,$,S,Le),S.onAfterRender(I,B,ee,Z,$,Le)}function Mn(S){let B=0;for(let ee of S)ee.texture!==null&&B++;return B}function ki(S,B,ee){B.isScene!==!0&&(B=ut);let Z=j.get(S),$=w.state.lights,Le=w.state.shadowsArray,ke=$.state.version,Ce=se.getParameters(S,$.state,Le,B,ee,w.state.lightProbeGridArray),Ne=se.getProgramCacheKey(Ce),Xe=Z.programs;Z.environment=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?B.environment:null,Z.fog=B.fog;let Qe=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap;Z.envMap=E.get(S.envMap||Z.environment,Qe),Z.envMapRotation=Z.environment!==null&&S.envMap===null?B.environmentRotation:S.envMapRotation,Xe===void 0&&(S.addEventListener("dispose",Ge),Xe=new Map,Z.programs=Xe,Z.programVariants=new Map);let _t=Xe.get(Ne);if(_t!==void 0){if(Z.currentProgram===_t&&Z.lightsStateVersion===ke)return Qo(S,Ce),_t}else Ce.uniforms=se.getUniforms(S),N!==null&&S.isNodeMaterial&&N.build(S,ee,Ce),S.onBeforeCompile(Ce,I),_t=se.acquireProgram(Ce,Ne),Xe.set(Ne,_t),Z.uniforms=Ce.uniforms;let He=Z.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(He.clippingPlanes=ie.uniform),Qo(S,Ce),Z.needsLights=Uc(S),Z.lightsStateVersion=ke,Z.needsLights&&(He.ambientLightColor.value=$.state.ambient,He.sunLights.value=$.state.sun,He.sunLightShadows.value=$.state.sunShadow,He.directionalLights.value=$.state.directional,He.directionalLightShadows.value=$.state.directionalShadow,He.spotLights.value=$.state.spot,He.spotLightShadows.value=$.state.spotShadow,He.rectAreaLights.value=$.state.rectArea,He.ltc_1.value=$.state.rectAreaLTC1,He.ltc_2.value=$.state.rectAreaLTC2,He.pointLights.value=$.state.point,He.pointLightShadows.value=$.state.pointShadow,He.hemisphereLights.value=$.state.hemi,He.sunShadowMatrix.value=$.state.sunShadowMatrix,He.sunShadowCascade.value=$.state.sunShadowCascade,He.directionalShadowMatrix.value=$.state.directionalShadowMatrix,He.spotLightMatrix.value=$.state.spotLightMatrix,He.spotLightMap.value=$.state.spotLightMap,He.pointShadowMatrix.value=$.state.pointShadowMatrix),Z.numLightProbeGrids=Mn(w.state.lightProbeGridArray),Z.currentProgram=_t,Z.uniformsList=null,_t}function Ko(S,B,ee,Z,$){let Le=j.get(S),ke=Le.currentProgram.id+","+Z+","+$,Ce=Le.programVariants.get(ke);return Ce===void 0?(Ce=ki(S,B,ee),Le.programVariants.set(ke,Ce)):(Le.currentProgram=Ce,Le.uniformsList=null,Le.outputColorSpace=Z,Le.toneMapping=$),Ce}function kt(S){if(S.uniformsList===null){let B=S.currentProgram.getUniforms();S.uniformsList=Lr.seqWithValue(B.seq,S.uniforms)}return S.uniformsList}function Qo(S,B){let ee=j.get(S);ee.outputColorSpace=B.outputColorSpace,ee.batching=B.batching,ee.batchingColor=B.batchingColor,ee.instancing=B.instancing,ee.instancingColor=B.instancingColor,ee.instancingMorph=B.instancingMorph,ee.skinning=B.skinning,ee.morphTargets=B.morphTargets,ee.morphNormals=B.morphNormals,ee.morphColors=B.morphColors,ee.morphTargetsCount=B.morphTargetsCount,ee.numClippingPlanes=B.numClippingPlanes,ee.numIntersection=B.numClipIntersection,ee.vertexAlphas=B.vertexAlphas,ee.vertexTangents=B.vertexTangents,ee.toneMapping=B.toneMapping}function Nc(S,B,ee,Z,$){B.isScene!==!0&&(B=ut),he.resetTextureUnits();let Le=B.fog,ke=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial?B.environment:null,Ce=q===null?I.outputColorSpace:q.isXRRenderTarget===!0?q.texture.colorSpace:wt.workingColorSpace,Ne=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial&&!Z.envMap||Z.isMeshPhongMaterial&&!Z.envMap,Xe=E.get(Z.envMap||ke,Ne),Qe=Z.vertexColors===!0&&!!ee.attributes.color&&ee.attributes.color.itemSize===4,_t=!!ee.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),He=!!ee.morphAttributes.position,dt=!!ee.morphAttributes.normal,Xt=!!ee.morphAttributes.color,Ut=Ai;Z.toneMapped&&(q===null||q.isXRRenderTarget===!0)&&(Ut=I.toneMapping);let Lt=ee.morphAttributes.position||ee.morphAttributes.normal||ee.morphAttributes.color,on=Lt!==void 0?Lt.length:0,Ve=j.get(Z),T=w.state.lights;if(lt===!0&&(bt===!0||S!==J)){let qe=S===J&&Z.id===G;ie.setState(Z,S,qe)}let H=!1,ue=!1;Z.version===Ve.__version?Ve.needsLights&&Ve.lightsStateVersion!==T.state.version||$.isBatchedMesh&&Ve.batching===!1||!$.isBatchedMesh&&Ve.batching===!0||$.isBatchedMesh&&Ve.batchingColor===!0&&$._colorsTexture===null||$.isBatchedMesh&&Ve.batchingColor===!1&&$._colorsTexture!==null||$.isInstancedMesh&&Ve.instancing===!1||!$.isInstancedMesh&&Ve.instancing===!0||$.isSkinnedMesh&&Ve.skinning===!1||!$.isSkinnedMesh&&Ve.skinning===!0||$.isInstancedMesh&&Ve.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&Ve.instancingColor===!1&&$.instanceColor!==null||$.isInstancedMesh&&Ve.instancingMorph===!0&&$.morphTexture===null||$.isInstancedMesh&&Ve.instancingMorph===!1&&$.morphTexture!==null||Ve.envMap!==Xe||Z.fog===!0&&Ve.fog!==Le||Ve.numClippingPlanes!==void 0&&(Ve.numClippingPlanes!==ie.numPlanes||Ve.numIntersection!==ie.numIntersection)||Ve.vertexAlphas!==Qe||Ve.vertexTangents!==_t||Ve.morphTargets!==He||Ve.morphNormals!==dt||Ve.morphColors!==Xt||Ve.morphTargetsCount!==on||Ve.numLightProbeGrids!==Mn(w.state.lightProbeGridArray)?H=!0:(Ve.outputColorSpace!==Ce||Ve.toneMapping!==Ut)&&(ue=!0):(H=!0,Ve.__version=Z.version);let _e=Ve.currentProgram;(H===!0||ue===!0)&&(_e=ue===!0?Ko(Z,B,$,Ce,Ut):ki(Z,B,$),N&&Z.isNodeMaterial&&N.onUpdateProgram(Z,_e,Ve));let Pe=!1,je=!1,at=!1,Fe=_e.getUniforms(),st=Ve.uniforms;if(Te.useProgram(_e.program)&&(Pe=!0,je=!0,at=!0),Z.id!==G&&(G=Z.id,je=!0),Pe||J!==S){Te.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),Fe.setValue(k,"projectionMatrix",S.projectionMatrix),Fe.setValue(k,"viewMatrix",S.matrixWorldInverse);let ft=Fe.map.cameraPosition;ft!==void 0&&ft.setValue(k,yt.setFromMatrixPosition(S.matrixWorld)),ot.logarithmicDepthBuffer&&Fe.setValue(k,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&Fe.setValue(k,"isOrthographic",S.isOrthographicCamera===!0),J!==S&&(J=S,je=!0,at=!0)}if(Ve.needsLights&&(T.state.sunShadowMap.length>0&&Fe.setValue(k,"sunShadowMap",T.state.sunShadowMap,he),T.state.directionalShadowMap.length>0&&Fe.setValue(k,"directionalShadowMap",T.state.directionalShadowMap,he),T.state.spotShadowMap.length>0&&Fe.setValue(k,"spotShadowMap",T.state.spotShadowMap,he),T.state.pointShadowMap.length>0&&Fe.setValue(k,"pointShadowMap",T.state.pointShadowMap,he)),$.isSkinnedMesh){Fe.setOptional(k,$,"bindMatrix"),Fe.setOptional(k,$,"bindMatrixInverse");let qe=$.skeleton;qe&&(qe.boneTexture===null&&qe.computeBoneTexture(),Fe.setValue(k,"boneTexture",qe.boneTexture,he))}$.isBatchedMesh&&(Fe.setOptional(k,$,"batchingTexture"),Fe.setValue(k,"batchingTexture",$._matricesTexture,he),Fe.setOptional(k,$,"batchingIdTexture"),Fe.setValue(k,"batchingIdTexture",$._indirectTexture,he),Fe.setOptional(k,$,"batchingColorTexture"),$._colorsTexture!==null&&Fe.setValue(k,"batchingColorTexture",$._colorsTexture,he));let At=ee.morphAttributes;if((At.position!==void 0||At.normal!==void 0||At.color!==void 0)&&P.update($,ee,_e),(je||Ve.receiveShadow!==$.receiveShadow)&&(Ve.receiveShadow=$.receiveShadow,Fe.setValue(k,"receiveShadow",$.receiveShadow)),(Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial)&&Z.envMap===null&&B.environment!==null&&(st.envMapIntensity.value=B.environmentIntensity),st.dfgLUT!==void 0&&(st.dfgLUT.value=hv()),je){if(Fe.setValue(k,"toneMappingExposure",I.toneMappingExposure),Ve.needsLights&&jo(st,at),Le&&Z.fog===!0&&X.refreshFogUniforms(st,Le),X.refreshMaterialUniforms(st,Z,xe,Ae,w.state.transmissionRenderTarget[S.id]),Ve.needsLights&&Ve.numLightProbeGrids>0){let qe=A,ft=0;for(let nn of w.state.lightProbeGridArray)nn.texture!==null&&(qe.textures[ft]=nn.texture,qe.min[ft]=nn.boundingBox.min,qe.max[ft]=nn.boundingBox.max,qe.resolution[ft]=nn.resolution,qe.intensity[ft]=nn.intensity,ft++);for(let nn in qe)qe[nn].length=ft;st.probesSH.value=qe.textures,st.probesMin.value=qe.min,st.probesMax.value=qe.max,st.probesResolution.value=qe.resolution,st.probesIntensity.value=qe.intensity}Lr.upload(k,kt(Ve),st,he)}if(Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(Lr.upload(k,kt(Ve),st,he),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&Fe.setValue(k,"center",$.center),Fe.setValue(k,"modelViewMatrix",$.modelViewMatrix),Fe.setValue(k,"normalMatrix",$.normalMatrix),Fe.setValue(k,"modelMatrix",$.matrixWorld),Z.uniformsGroups!==void 0){let qe=Z.uniformsGroups;for(let ft=0,nn=qe.length;ft<nn;ft++){let ni=qe[ft];Ee.update(ni,_e),Ee.bind(ni,_e)}}return _e}function jo(S,B){S.ambientLightColor.needsUpdate=B,S.sunLights.needsUpdate=B,S.sunLightShadows.needsUpdate=B,S.directionalLights.needsUpdate=B,S.directionalLightShadows.needsUpdate=B,S.pointLights.needsUpdate=B,S.pointLightShadows.needsUpdate=B,S.spotLights.needsUpdate=B,S.spotLightShadows.needsUpdate=B,S.rectAreaLights.needsUpdate=B,S.hemisphereLights.needsUpdate=B}function Uc(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return ne},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return q},this.setRenderTargetTextures=function(S,B,ee){let Z=j.get(S);Z.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,Z.__autoAllocateDepthBuffer===!1&&(Z.__useRenderToTexture=!1),j.get(S.texture).__webglTexture=B,j.get(S.depthTexture).__webglTexture=Z.__autoAllocateDepthBuffer?void 0:ee,Z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,B){let ee=j.get(S);ee.__webglFramebuffer=B,ee.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(S,B=0,ee=0){q=S,ne=B,O=ee;let Z=null,$=!1,Le=!1;if(S){let Ce=j.get(S);if(Ce.__useDefaultFramebuffer!==void 0){Te.bindFramebuffer(k.FRAMEBUFFER,Ce.__webglFramebuffer),pe.copy(S.viewport),ye.copy(S.scissor),De=S.scissorTest,Te.viewport(pe),Te.scissor(ye),Te.setScissorTest(De),G=-1;return}else if(Ce.__webglFramebuffer===void 0)he.setupRenderTarget(S);else if(Ce.__hasExternalTextures)he.rebindTextures(S,j.get(S.texture).__webglTexture,j.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let Qe=S.depthTexture;if(Ce.__boundDepthTexture!==Qe){if(Qe!==null&&j.has(Qe)&&(S.width!==Qe.image.width||S.height!==Qe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");he.setupDepthRenderbuffer(S)}}let Ne=S.texture;(Ne.isData3DTexture||Ne.isDataArrayTexture||Ne.isCompressedArrayTexture)&&(Le=!0);let Xe=j.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Xe[B])?Z=Xe[B][ee]:Z=Xe[B],$=!0):S.samples>0&&he.useMultisampledRTT(S)===!1?Z=j.get(S).__webglMultisampledFramebuffer:Array.isArray(Xe)?Z=Xe[ee]:Z=Xe,pe.copy(S.viewport),ye.copy(S.scissor),De=S.scissorTest}else pe.copy(le).multiplyScalar(xe).round(),ye.copy(Ie).multiplyScalar(xe).round(),De=We;if(ee!==0&&(Z=F),Te.bindFramebuffer(k.FRAMEBUFFER,Z)&&Te.drawBuffers(S,Z),Te.viewport(pe),Te.scissor(ye),Te.setScissorTest(De),$){let Ce=j.get(S.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+B,Ce.__webglTexture,ee)}else if(Le){let Ce=B;for(let Ne=0;Ne<S.textures.length;Ne++){let Xe=j.get(S.textures[Ne]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+Ne,Xe.__webglTexture,ee,Ce)}}else if(S!==null&&ee!==0){let Ce=j.get(S.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Ce.__webglTexture,ee)}G=-1};function gi(S){let B=j.get(S);return(B.__readFormat!==S.format||B.__readType!==S.type)&&(B.__readFormat=S.format,B.__readType=S.type,B.__formatReadable=ot.textureFormatReadable(S.format),B.__typeReadable=ot.textureTypeReadable(S.type)),B}this.readRenderTargetPixels=function(S,B,ee,Z,$,Le,ke,Ce=0){if(!(S&&S.isWebGLRenderTarget)){tt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ne=j.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&ke!==void 0&&(Ne=Ne[ke]),Array.isArray(Ne)&&(Ne=Ne[0]),Ne){let Xe=Te.getBoundFramebuffer(k.READ_FRAMEBUFFER);Te.bindFramebuffer(k.READ_FRAMEBUFFER,Ne);try{let Qe=S.textures[Ce],_t=Qe.format,He=Qe.type;S.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+Ce);let dt=gi(Qe);if(dt.__formatReadable===!1){tt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(dt.__typeReadable===!1){tt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=S.width-Z&&ee>=0&&ee<=S.height-$&&k.readPixels(B,ee,Z,$,ve.convert(_t),ve.convert(He),Le)}finally{Te.bindFramebuffer(k.READ_FRAMEBUFFER,Xe)}}},this.readRenderTargetPixelsAsync=async function(S,B,ee,Z,$,Le,ke,Ce=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ne=j.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&ke!==void 0&&(Ne=Ne[ke]),Array.isArray(Ne)&&(Ne=Ne[0]),Ne)if(B>=0&&B<=S.width-Z&&ee>=0&&ee<=S.height-$){let Xe=Te.getBoundFramebuffer(k.READ_FRAMEBUFFER);Te.bindFramebuffer(k.READ_FRAMEBUFFER,Ne);let Qe=S.textures[Ce],_t=Qe.format,He=Qe.type;S.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+Ce);let dt=gi(Qe);if(dt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(dt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Xt=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,Xt),k.bufferData(k.PIXEL_PACK_BUFFER,Le.byteLength,k.STREAM_READ),k.readPixels(B,ee,Z,$,ve.convert(_t),ve.convert(He),0),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),Te.bindFramebuffer(k.READ_FRAMEBUFFER,Xe);let Ut=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await Kd(k,Ut,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,Xt),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,Le),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),k.deleteBuffer(Xt),k.deleteSync(Ut),Le}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,B=null,ee=0){let Z=Math.pow(2,-ee),$=Math.floor(S.image.width*Z),Le=Math.floor(S.image.height*Z),ke=B!==null?B.x:0,Ce=B!==null?B.y:0;he.setTexture2D(S,0),Te.activeTexture(k.TEXTURE0),k.copyTexSubImage2D(k.TEXTURE_2D,ee,0,0,ke,Ce,$,Le),Te.unbindTexture()},this.copyTextureToTexture=function(S,B,ee=null,Z=null,$=0,Le=0){let ke,Ce,Ne,Xe,Qe,_t,He,dt,Xt,Ut=S.isCompressedTexture?S.mipmaps[Le]:S.image;if(ee!==null)ke=ee.max.x-ee.min.x,Ce=ee.max.y-ee.min.y,Ne=ee.isBox3?ee.max.z-ee.min.z:1,Xe=ee.min.x,Qe=ee.min.y,_t=ee.isBox3?ee.min.z:0;else{let Fe=Math.pow(2,-$);ke=Math.floor(S.width*Fe),Ce=Math.floor(S.height*Fe),S.isDataArrayTexture?Ne=Ut.depth:S.isData3DTexture?Ne=Math.floor(Ut.depth*Fe):Ne=1,Xe=0,Qe=0,_t=0}Z!==null?(He=Z.x,dt=Z.y,Xt=Z.z):(He=0,dt=0,Xt=0);let Lt=ve.convert(B.format),on=ve.convert(B.type),Ve;B.isData3DTexture?(he.setTexture3D(B,0),Ve=k.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(he.setTexture2DArray(B,0),Ve=k.TEXTURE_2D_ARRAY):(he.setTexture2D(B,0),Ve=k.TEXTURE_2D),Te.activeTexture(k.TEXTURE0),Te.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,B.flipY),Te.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),Te.pixelStorei(k.UNPACK_ALIGNMENT,B.unpackAlignment);let T=Te.getParameter(k.UNPACK_ROW_LENGTH),H=Te.getParameter(k.UNPACK_IMAGE_HEIGHT),ue=Te.getParameter(k.UNPACK_SKIP_PIXELS),_e=Te.getParameter(k.UNPACK_SKIP_ROWS),Pe=Te.getParameter(k.UNPACK_SKIP_IMAGES);Te.pixelStorei(k.UNPACK_ROW_LENGTH,Ut.width),Te.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Ut.height),Te.pixelStorei(k.UNPACK_SKIP_PIXELS,Xe),Te.pixelStorei(k.UNPACK_SKIP_ROWS,Qe),Te.pixelStorei(k.UNPACK_SKIP_IMAGES,_t);let je=S.isDataArrayTexture||S.isData3DTexture,at=B.isDataArrayTexture||B.isData3DTexture;if(S.isDepthTexture){let Fe=j.get(S),st=j.get(B),At=j.get(Fe.__renderTarget),qe=j.get(st.__renderTarget);Te.bindFramebuffer(k.READ_FRAMEBUFFER,At.__webglFramebuffer),Te.bindFramebuffer(k.DRAW_FRAMEBUFFER,qe.__webglFramebuffer);for(let ft=0;ft<Ne;ft++)je&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,j.get(S).__webglTexture,$,_t+ft),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,j.get(B).__webglTexture,Le,Xt+ft)),k.blitFramebuffer(Xe,Qe,Xe+ke,Qe+Ce,He,dt,He+ke,dt+Ce,k.DEPTH_BUFFER_BIT,k.NEAREST);Te.bindFramebuffer(k.READ_FRAMEBUFFER,null),Te.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if($!==0||S.isRenderTargetTexture||j.has(S)){let Fe=j.get(S),st=j.get(B);Te.bindFramebuffer(k.READ_FRAMEBUFFER,z),Te.bindFramebuffer(k.DRAW_FRAMEBUFFER,W);for(let At=0;At<Ne;At++)je?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Fe.__webglTexture,$,_t+At):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Fe.__webglTexture,$),at?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,st.__webglTexture,Le,Xt+At):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,st.__webglTexture,Le),$!==0?k.blitFramebuffer(Xe,Qe,Xe+ke,Qe+Ce,He,dt,He+ke,dt+Ce,k.COLOR_BUFFER_BIT,k.NEAREST):at?k.copyTexSubImage3D(Ve,Le,He,dt,Xt+At,Xe,Qe,ke,Ce):k.copyTexSubImage2D(Ve,Le,He,dt,Xe,Qe,ke,Ce);Te.bindFramebuffer(k.READ_FRAMEBUFFER,null),Te.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else at?S.isDataTexture||S.isData3DTexture?k.texSubImage3D(Ve,Le,He,dt,Xt,ke,Ce,Ne,Lt,on,Ut.data):B.isCompressedArrayTexture?k.compressedTexSubImage3D(Ve,Le,He,dt,Xt,Ut.width,Ut.height,Ne,Lt,Ut.data):k.texSubImage3D(Ve,Le,He,dt,Xt,ke,Ce,Ne,Lt,on,Ut):S.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,Le,He,dt,ke,Ce,Lt,on,Ut.data):S.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,Le,He,dt,Ut.width,Ut.height,Lt,Ut.data):k.texSubImage2D(k.TEXTURE_2D,Le,He,dt,ke,Ce,Lt,on,Ut);Te.pixelStorei(k.UNPACK_ROW_LENGTH,T),Te.pixelStorei(k.UNPACK_IMAGE_HEIGHT,H),Te.pixelStorei(k.UNPACK_SKIP_PIXELS,ue),Te.pixelStorei(k.UNPACK_SKIP_ROWS,_e),Te.pixelStorei(k.UNPACK_SKIP_IMAGES,Pe),Le===0&&B.generateMipmaps===!0&&B.mipmapsAutoUpdate===!0&&k.generateMipmap(Ve),Te.unbindTexture()},this.initRenderTarget=function(S){j.get(S).__webglFramebuffer===void 0&&he.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?he.setTextureCube(S,0):S.isData3DTexture?he.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?he.setTexture2DArray(S,0):he.setTexture2D(S,0),Te.unbindTexture()},this.resetState=function(){ne=0,O=0,q=null,Te.reset(),we.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Zn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=wt._getDrawingBufferColorSpace(e),t.unpackColorSpace=wt._getUnpackColorSpace()}};var Ln=[.6101936608636911,.7086119932610606,.3543059966305303],Ff=[[-.93,.52,-1.78],[.93,.52,-1.78],[-.93,.52,1.28],[.93,.52,1.28]],uc=[-.42,1.06,1.3],Qi={ute:5.2,gum1:11,gum2:11,gum3:8,spinifex:1.7,rock1:1.9,rock2:1.9,mound:3.4,dune:14},Ur={dinoRight:12,dinoLeft:12,stall:6,chest:4,ride:5.2},Of=[2.073639537722758,-2.073639537722758],Bf={dino:[0,.44,.2],pack:[0,.74,.2],cape:[0,.96,.17],roo:[0,.42,.18],cat:[0,.42,.2],shark:[0,.52,.18]},_s={teal:"#189a93",alloy:"#c3c3d2",dark:"#2f2a48",tyre:"#37303a",hub:"#e9e4ec",red:"#ea2a20",cream:"#f6ecdd",seat:"#8a5a3c",shirt:"#dd2f26",navy:"#2c2f5c",skin:"#f3b48e",cheek:"#ee8a76",hair:"#5d3520",hat:"#a96a35",band:"#4a2c1c",yellow:"#f4bd1e",gold:"#f7bb1c",goldDeep:"#d98f0c",black:"#1d1820",bark:"#f0dcc0",barkPink:"#d9a583",leaf:"#7f9f4c",leafCool:"#8aa86a",dino:"#6fae45",dinoDark:"#4b8f3a",dinoBelly:"#a9cf6d",shark:"#74808f",wood:"#9a5a2c",woodDark:"#7c4522",pink:"#f27fb2",purple:"#9b6bd3",blue:"#4b9be0",tongue:"#ec7f8c",spin:"#cdb552",spinTip:"#e6d58a",rock:"#efb888",rockRed:"#cf6a43",mound:"#c9592f",hill:"#e0704a",hillFar:"#df7f58",hillPale:"#ec8d5e",sand:"#ff9d5c",sandDeep:"#f58c4e",cloud:"#fbe0cc",orange:"#f58a1f",cape:"#ff9a1c",tray:"#c3c3d1",suitWhite:"#eceef3",steel:"#b4bece",steelDark:"#8490a6",hero:"#7b4fc6",heroTrim:"#ffb21e",roo:"#b87a45",rooLight:"#eccb9c",cowHat:"#d8a05a",felt:"#c39d72",plait:"#5a3a26",vest:"#7a4526",denim:"#4a78b8",fire:"#e2a52a",fireBand:"#f1f4d8",helmet:"#df3324",robe:"#5546b4",cat:"#f486b8",catTrim:"#a472dc",sharkSkin:"#75869a",sharkBelly:"#eaf0f5",spike:"#f7c52c",pirate:"#342c44",stripe:"#d8342c",boot:"#5b3a24",cuff:"#8a5a34",skirt:"#f58cc0",shoe:"#8e63cf",tie:"#ff6fae",sock:"#fbf3e4",leather:"#6b4128",kerchief:"#d93a2c",panel:"#8d98ab",button:"#3d8fe0",wicker:"#d9a04e",wickerDark:"#a96a2e",blanket:"#189a94",rope:"#6b4129",tan:"#c98647",tanLight:"#f0cfa0",nose:"#2a2026",bandana:"#dd3226",duck:"#ffcb1f",beak:"#f5821e",surf:"#fbeedb",surfPink:"#f27fb3",surfBlue:"#4b9be1",teddy:"#a8713f",teddyLight:"#dfb27c",horn:"#f3e3c4",hornTip:"#5b4436",tabby:"#ee9238",tabbyDark:"#b85f1c",rocket:"#e23a2d",flameOut:"#ff8a1c",flameIn:"#ffd23c",frame:"#f27fb4",lens:"#241c2c",gift:"#8f5fd6",ribbon:"#ffc928",jar:"#a9d8e6",jarRim:"#6fb4cc"};var Fo=i=>{let e=[1,3,5].map(t=>parseInt(i.slice(t,t+2),16)/255);return new Y(e[0]*e[0],e[1]*e[1],e[2]*e[2])};var dv=new Y(Math.sin(1.08),.1,-Math.cos(1.08)).normalize(),ph="#f2b067",pt={uL:{value:new Y(...Ln)},uSunDir:{value:dv},uSunC:{value:new Y(1.12,.9,.66)},uSkyC:{value:new Y(.4,.42,.56)},uGndC:{value:new Y(.46,.24,.16)},uRimC:{value:new Y(1,.55,.22)},uFogC:{value:Fo(ph)},uTex:{value:null},uDent:{value:null},uBend:{value:0},uSoft:{value:null},uTime:{value:0},uStorm:{value:0},uFlash:{value:0},uShade:{value:1},uWet:{value:0},uMist:{value:0}};function zf(){let e=new Uint8Array(262144),t=[[8,.55],[21,.3],[47,.15]],n=new Float32Array(4096),s=7;for(let l=0;l<4096;l++)s=s*16807%2147483647,n[l]=s/2147483647;let r=(l,c,f)=>n[l*57+c*911+f*1733+l*c%13*71&4095],o=new Float32Array(256*256*4);for(let[l,c]of t)for(let f=0;f<256;f++){let p=f/256*l,u=Math.floor(p),x=(u+1)%l,g=p-u;g=g*g*(3-2*g);for(let M=0;M<256;M++){let d=M/256*l,h=Math.floor(d),y=(h+1)%l,R=d-h;R=R*R*(3-2*R);for(let A=0;A<4;A++){let C=r(h,u,A+l),w=r(y,u,A+l),m=r(h,x,A+l),v=r(y,x,A+l),L=C+(w-C)*R;o[(f*256+M)*4+A]+=c*(L+(m+(v-m)*R-L)*g)}}}for(let l=0;l<o.length;l++)e[l]=Math.max(0,Math.min(255,o[l]*255));let a=new ci(e,256,256,Pn);return a.wrapS=a.wrapT=us,a.magFilter=en,a.minFilter=Ri,a.generateMipmaps=!0,a.anisotropy=2,a.needsUpdate=!0,a}var fh=i=>i<0?0:i>1?1:i*i*(3-2*i);function kf(){let t=new Float32Array(262144),n=new Float32Array(512*512),s=new Uint8Array(512*512*4),r=11,o=()=>(r=r*16807%2147483647)/2147483647,a=(M,d,h)=>{let y=Float32Array.from({length:d*d},o);for(let R=0;R<512;R++){let A=R/512*d,C=A|0,w=(C+1)%d,m=A-C;m=m*m*(3-2*m);for(let v=0;v<512;v++){let L=v/512*d,I=L|0,D=(I+1)%d,N=L-I;N=N*N*(3-2*N);let F=y[C*d+I],z=y[C*d+D],W=y[w*d+I],ne=y[w*d+D],O=F+(z-F)*N;M[R*512+v]+=h*(O+(W+(ne-W)*N-O)*m-.5)}}};a(n,5,.75),a(n,13,.45),a(t,7,9),a(t,19,2.2);let l=Array.from({length:6},()=>o()*9);for(let M=0;M<120;M++){let d=o()*6.283,h=Math.cos(d),y=Math.sin(d),R=M%9===2,A=R?48+o()*30:24+o()*30,C=R?19+o()*9:A*(.6+o()*.3),w=Math.floor(o()*512),m=Math.floor(o()*512),v=2.3+o()*2.4,L=(o()-.5)*2.6,I=o()*9,D=M%11===3,N=Math.ceil(A*1.35),F=t[m*512+w];for(let z=-N;z<=N;z++)for(let W=-N;W<=N;W++){let ne=(W*h+z*y)/A,O=(z*h-W*y)/C,q=1+.1*Math.sin(Math.atan2(O,ne)*2+I)+.06*Math.sin(Math.atan2(O,ne)*3+I*2),G=Math.sqrt(ne*ne+O*O)/q;if(G>1.34)continue;let J=(m+z&511)*512+(w+W&511),pe=fh((1.12-G)/.62)*.82,ye=Math.exp(-(G-1.06)*(G-1.06)*26);t[J]+=(F-v*(1-G*G*.8)+L*ne-t[J])*pe+.42*ye,D&&G<.7&&(t[J]+=.17*fh((.7-G)/.4)*Math.sin(z*1.15+5*Math.exp(-W*W/160)+Math.sin(W*.2+l[M%6])*1.4)*fh(.5+.7*Math.sin(W*.31+I)+.6*Math.sin(z*.23+I*2)))}}for(let M=0;M<16;M++){let d=o()*512,h=o()*512,y=o()*6.283,R=(o()-.5)*.12,A=7+o()*16;for(let C=0;C<A;C++){y+=R,d+=Math.cos(y),h+=Math.sin(y);let w=Math.sin((C+.5)/A*Math.PI);for(let m=-4;m<=4;m++)for(let v=-4;v<=4;v++){let L=Math.round(d)+v-d,I=Math.round(h)+m-h,D=L*L+I*I;t[(Math.round(h)+m&511)*512+(Math.round(d)+v&511)]-=.16*w*Math.exp(-D/2.6)}}}a(t,59,.4),a(t,101,.16);let c=M=>M/(1+Math.abs(M)*1.7),f=M=>Math.max(0,Math.min(255,Math.round(M*255)));for(let M=0;M<512;M++)for(let d=0;d<512;d++){let h=M*512+d,y=t[M*512+(d+1&511)]-t[M*512+(d-1&511)],R=t[(M+1&511)*512+d]-t[(M-1&511)*512+d];s[h*4]=f(.5+c(y*.44)),s[h*4+1]=f(.5+c(R*.44)),s[h*4+2]=f(.55+t[h]*.045),s[h*4+3]=f(.5+n[h])}let p=new ci(s,512,512,Pn);p.wrapS=p.wrapT=us,p.magFilter=en,p.minFilter=Ri,p.generateMipmaps=!0,p.anisotropy=2,p.needsUpdate=!0;let u=512/4,x=new Uint8Array(u*u*4);for(let M=0;M<u;M++)for(let d=0;d<u;d++)for(let h=0;h<4;h++){let y=0;for(let R=-2;R<6;R++)for(let A=-2;A<6;A++)y+=s[((M*4+R&511)*512+(d*4+A&511))*4+h];x[(M*u+d)*4+h]=Math.round(y/64)}let g=new ci(x,u,u,Pn);return g.wrapS=g.wrapT=us,g.magFilter=g.minFilter=en,g.needsUpdate=!0,pt.uSoft.value=g,p}var Hf=25,mh=36e-5,Vf=(i,e,t)=>mh*Math.max(0,Math.hypot(i-t.x,e-t.z)-Hf)**2,Oo=44,Gf=`uniform float uMist; float murk(float d) { return uMist * (0.10 + 0.90 * smoothstep(7.0, ${Oo}.0, d)); }`,hc=`uniform float uBend; vec3 bend(vec3 w) { float d = max(distance(w.xz, cameraPosition.xz) - ${Hf}.0, 0.0); w.y -= uBend * d * d; return w; }`,fv=`
attribute vec4 nrm; attribute vec4 col;
uniform vec3 uTint; uniform float uFreq, uHaze, uTime, uStorm;
${Gf}
invariant gl_Position; // so pieces drawn in different ways still meet exactly, with no pinholes between them
centroid varying vec3 vN; centroid varying vec3 vC; centroid varying vec3 vS; varying vec3 vV; varying vec2 vUv;
#ifdef ROUND
varying vec3 vO; varying vec3 vM;
#endif
#ifdef NECK
uniform vec3 uP[4];
#endif
${hc}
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
  #endif
  #ifdef ROUND
    vO = position; vM = nrm.xyz;
  #endif
  gl_Position = projectionMatrix * viewMatrix * w;
}`,pv=`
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
void main() {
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
}`;function ht({tint:i=[1,1,1],lump:e=.5,freq:t=.62,glow:n=0,ground:s=!1,water:r=!1,neck:o=null,paint:a=!1,round:l=a,backdrop:c=!1,up:f=!1,haze:p=.3,tracks:u=!1,foam:x=!1}={}){let g=new tn({vertexShader:fv,fragmentShader:pv,defines:{},uniforms:{...pt,uTint:{value:new Y(...i)},uLump:{value:e},uFreq:{value:t},uGlow:{value:n},uHaze:{value:p}}});return(s||r)&&(g.defines.GROUND=1),r&&(g.defines.WATER=1),o&&(g.defines.NECK=1,g.uniforms.uP={value:o}),a&&(g.defines.PAINT=1,g.uniforms.uKind={value:0}),l&&(g.defines.ROUND=1),c&&(g.defines.BACKDROP=1),f&&(g.defines.UP=1),u&&(g.defines.TRACKS=1),x&&(g.defines.FOAM=1),g}function Jn(i,e=.62){return new tn({blending:pl,blendSrc:bo,blendDst:gl,blendSrcAlpha:bo,blendDstAlpha:ml,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3,uniforms:{map:{value:i},k:{value:e},uShade:pt.uShade,uBend:pt.uBend,uMist:pt.uMist},vertexShader:`varying vec3 vT; ${hc} ${Gf} void main(){ mat4 m = modelMatrix;
      #ifdef USE_INSTANCING
        m = m * instanceMatrix;
      #endif
      vec4 w = m * vec4(position,1.0); float edge = sqrt(max(cameraPosition.y, 1.0) / max(uBend, 1e-5) + 625.0); vT = vec3(uv, 1.0 - smoothstep(0.7, 0.97, length(cameraPosition.xz - w.xz) / edge)); vT.z *= 1.0 - murk(distance(cameraPosition, w.xyz)); w.xyz = bend(w.xyz); gl_Position = projectionMatrix * viewMatrix * w; }`,fragmentShader:"uniform sampler2D map; uniform float k, uShade; varying vec3 vT; void main(){ gl_FragColor = vec4(mix(vec3(1.0), vec3(0.36, 0.15, 0.27), texture2D(map, vT.xy).r * k * uShade * vT.z), 1.0); }"})}function Wf(){let i=new $e(new xo(1,48,18,0,Math.PI*2,0,Math.PI*.53),new tn({side:xn,depthWrite:!1,uniforms:{uSoft:pt.uSoft,uSunDir:pt.uSunDir,uFogC:pt.uFogC,uStorm:pt.uStorm,uFlash:pt.uFlash,uMist:pt.uMist},vertexShader:`varying vec3 vD; varying vec2 vT; void main(){ vD = position; float across = atan(position.x, abs(position.z) + 1e-4); vT = vec2(across * 0.55 + position.y * 0.5, position.y * 1.35 + 0.42); // mirrored behind you, so there's no join
      vec4 p = projectionMatrix * mat4(mat3(viewMatrix)) * vec4(position, 1.0); gl_Position = p.xyww; }`,fragmentShader:`varying vec3 vD; varying vec2 vT; uniform vec3 uSunDir, uFogC; uniform float uStorm, uFlash, uMist; uniform sampler2D uSoft;
      void main(){
        vec3 d = vD; vec4 t = texture2D(uSoft, vT);
        float y = max(d.y + (t.a - 0.5) * 0.026 + (t.z - 0.55) * 0.012, 0.0);
        vec3 c = mix(vec3(0.957,0.694,0.396), vec3(0.892,0.700,0.462), smoothstep(0.0, 0.07, y));
        c = mix(c, vec3(0.725,0.690,0.625), smoothstep(0.05, 0.14, y));
        c = mix(c, vec3(0.440,0.655,0.735), smoothstep(0.115, 0.215, y));
        c = mix(c, vec3(0.285,0.615,0.755), smoothstep(0.20, 0.40, y));
        float s = 0.5 + 0.5 * dot(d, uSunDir); s *= s; s *= s * s; c = mix(c, vec3(1.0, 0.885, 0.63), s * (1.0 - 0.62 * smoothstep(0.02, 0.55, y))); // no sun, just a warm glow painted on the side the light comes from
        c = mix(c, mix(sqrt(uFogC), vec3(0.36, 0.39, 0.49), smoothstep(0.0, 0.30, y)), uStorm * 0.94) + uFlash * vec3(0.20, 0.19, 0.24); // clouds over; lightning glows softly
        c = mix(c, sqrt(uFogC) * (1.0 + smoothstep(0.03, 0.30, y) * (0.09 * s - 0.09 + (t.a - 0.5) * 0.20)), uMist); float still = 1.0 - uMist * (1.0 - smoothstep(0.10, 0.35, y)); // no brush marks low down in fog, where the land melts into it
        c *= 1.0 + (dot(vec2(0.5) - t.xy, vec2(-0.5, 0.86)) * 0.11 + (t.z - 0.55) * 0.05) * still;
        gl_FragColor = vec4(c, 1.0);
      }`}));return i.frustumCulled=!1,i.renderOrder=-10,i}function gh(i){let e=new Uint32Array(i,0,1)[0],t=JSON.parse(new TextDecoder().decode(new Uint8Array(i,4,e))),n=4+e,s={};for(let r in t){let o=t[r],a=new Int16Array(i,n+o.p,o.n*4),l=new Float32Array(o.n*3),c=o.s/32767;for(let f=0;f<o.n;f++)l[f*3]=a[f*4]*c,l[f*3+1]=a[f*4+1]*c,l[f*3+2]=a[f*4+2]*c;s[r]={n:o.n,pos:l,nrm:new Int8Array(i,n+o.r,o.n*4),col:new Uint8Array(i,n+o.c,o.n*4),idx:new Uint16Array(i,n+o.i,o.t)}}return s}function Jt(i){let e=new mn;return e.setAttribute("position",new jt(i.pos,3)),e.setAttribute("nrm",new jt(i.nrm,4,!0)),e.setAttribute("col",new jt(i.col,4,!0)),e.setIndex(new jt(i.idx,1)),e.computeBoundingSphere(),e}function Li(i){let e=0,t=0;for(let o of i)e+=o.m.n,t+=o.m.idx.length;let n={n:e,pos:new Float32Array(e*3),nrm:new Int8Array(e*4),col:new Uint8Array(e*4),idx:e>65535?new Uint32Array(t):new Uint16Array(t)},s=0,r=0;for(let{m:o,x:a=0,y:l=0,z:c=0,s:f=1,r:p=0,tint:u=1}of i){let x=Math.cos(p)*f,g=Math.sin(p)*f,M=Math.cos(p),d=Math.sin(p);for(let h=0;h<o.n;h++){let y=s+h,R=o.pos[h*3],A=o.pos[h*3+2],C=o.nrm[h*4],w=o.nrm[h*4+2];n.pos[y*3]=R*x+A*g+a,n.pos[y*3+1]=o.pos[h*3+1]*f+l,n.pos[y*3+2]=A*x-R*g+c,n.nrm[y*4]=C*M+w*d,n.nrm[y*4+1]=o.nrm[h*4+1],n.nrm[y*4+2]=w*M-C*d,n.nrm[y*4+3]=o.nrm[h*4+3];for(let m=0;m<3;m++)n.col[y*4+m]=Math.min(255,o.col[h*4+m]*u);n.col[y*4+3]=o.col[h*4+3]}for(let h=0;h<o.idx.length;h++)n.idx[r+h]=o.idx[h]+s;s+=o.n,r+=o.idx.length}return n}var Pt=480,rn=60,Gt=4.7,On=450,Yf=8,zo=205,pc=275,yh=160,Xf=(i,e)=>(i=(i%Pt+Pt)%Pt,Math.abs(i-On)<17||Math.abs(i-zo)<17&&Math.abs(e)<24||Math.abs(i-pc)<14&&e>2&&e<15||Math.abs(i-yh)<14&&Math.abs(e)<9),ji=Math.PI*2/Pt,Ht=i=>15*Math.sin(ji*i)+6*Math.sin(3*ji*i+1),Ws=i=>15*ji*Math.cos(ji*i)+18*ji*Math.cos(3*ji*i+1),Bo=i=>()=>(i=i*16807%2147483647,i/2147483647),Mh=(i,e)=>.22*Math.sin(ji*17*i+e)+.14*Math.sin(ji*41*i+e*2.3)+.075*Math.sin(ji*97*i+e*5.1),Kn=i=>[1,3,5].map(e=>parseInt(i.slice(e,e+2),16)),Fn=Kn("#ff9d5c"),Dn=Kn("#c45f40"),dc=Kn("#ad4f36"),fc=Kn("#db7a50");function mv(i,e){let t=[[-75,0,0,Fn],[-52,0,0,Fn],[-32,0,0,Fn],[-14,0,0,Fn],[-Gt-.16,0,.15,Fn,1],[-Gt-.03,.02,1.1,Fn,1],[-Gt,.05,1.5,fc,1],[-Gt+.14,.13,.55,fc,1],[-Gt+.36,.15,-.1,Dn,1],[-Gt+.68,.07,-.32,Dn,1],[-Gt+1.15,0,-.04,Dn,1],[-1.62,.02,.1,Dn],[-1.42,.02,-.55,Dn,0,.3],[-1.28,0,-.2,dc,0,1],[-.68,0,.2,dc,0,1],[-.54,.02,.55,Dn,0,.3],[-.34,.02,-.1,Dn],[.34,.02,.1,Dn],[.54,.02,-.55,Dn,0,.3],[.68,0,-.2,dc,0,1],[1.28,0,.2,dc,0,1],[1.42,.02,.55,Dn,0,.3],[1.62,.02,-.1,Dn],[Gt-1.15,0,.04,Dn,2],[Gt-.68,.07,.32,Dn,2],[Gt-.36,.15,.1,Dn,2],[Gt-.14,.13,-.55,fc,2],[Gt,.05,-1.5,fc,2],[Gt+.03,.02,-1.1,Fn,2],[Gt+.16,0,-.15,Fn,2],[14,0,0,Fn],[32,0,0,Fn],[52,0,0,Fn],[75,0,0,Fn]],n=(e+1)*t.length,s=new Float32Array(n*3),r=new Int8Array(n*4),o=new Uint8Array(n*4),a=[],l=0;for(let c=0;c<=e;c++)for(let f=0;f<t.length;f++,l++){let p=i*rn+c/e*rn,[u,x,g,M,d,h=0]=t[f],y=Math.min(1,Math.max(0,(Math.abs((p%Pt+Pt)%Pt-On)-9.6)/3)),R=x*y,A=g*y;s.set([Ht(p)+u+(d?Mh(p,d):0),R,-c/e*rn],l*3);let C=Math.hypot(A,1);if(r.set([-A/C*127,127/C,0,127-32*h],l*4),o.set([M[0],M[1],M[2],255],l*4),c<e&&f<t.length-1){let w=l,m=l+t.length;a.push(w,w+1,m,m,w+1,m+1)}}return{n,pos:s,nrm:r,col:o,idx:new Uint16Array(a)}}var xh=i=>On+6*Math.sin(i*.03)*Math.min(1,Math.abs(i)/14),_h=i=>Yf+1.4*Math.sin(i*.06+1)*Math.min(1,Math.abs(i)/10);function gv(i){let e=[230,185,145,115,92,75,60,52,45,39,34,29,25,21,18,15,12.5,10,8,6,Gt+.01,Gt,3,1.5],t=[...e.map(d=>-d),0,...e.slice().reverse()],n=Kn("#c98350"),s=Kn("#9c4a30"),r=Kn("#3f9fd8"),o=Kn("#2f86c6"),a=xh,l=_h,c=[],f=[],p=[],u=[],x=(d,h,y,R,A)=>{let C=Math.abs(h)<Gt+.1&&Math.abs(h)>Gt-.1;c.push(Ht(d)+h+(C?Mh(d,h<0?1:2):0),y,-(d-420));let w=Math.hypot(1,R);f.push(0,127/w,R/w*127,127),p.push(...A,255)},g=d=>{let h=c.length/3;d.forEach((y,R)=>t.forEach((A,C)=>{if(y(A),R&&C){let w=h+R*t.length+C,m=w-t.length,v=c[w*3+2]<c[m*3+2];u.push(...v?[m-1,m,w-1,m,w,w-1]:[m-1,w-1,m,m,w-1,w])}}))},M=d=>Math.abs(d)<=Gt;if(i)g([-1,-.6,0,.6,1].map(d=>h=>x(a(h)+d*(l(h)-.1),h,.075,0,Math.abs(d)===1?r:o)));else for(let d of[-1,1])g([[3.6,-.03,0],[2.2,.1,-.1],[1.1,.2,0],[.3,.13,.35],[-.5,-.06,.3]].map(([h,y,R],A)=>C=>x(a(C)+d*(l(C)+h),C,y<0?y:y*(M(C)?.45:1),R*d*(M(C)?.5:1),M(C)?A>2?s:Dn:A>2?n:Fn)));return{n:c.length/3,pos:new Float32Array(c),nrm:new Int8Array(f),col:new Uint8Array(p),idx:new Uint16Array(u)}}function vh(i,e,t,n,s,r){let o=(t+1)*n,a={n:o,pos:new Float32Array(o*3),nrm:new Int8Array(o*4),col:new Uint8Array(o*4),idx:new Uint16Array(t*(n-1)*6)},l=Kn(s),c=Kn(r),f=(p,u)=>{let x=Math.min(1,Math.max(0,p/t)),g=i(x),M=i(Math.min(1,x+.01)),d=i(Math.max(0,x-.01)),h=M[0]-d[0],y=M[1]-d[1],R=Math.hypot(h,y)||1,A=-.25+u/(n-1)*(Math.PI+.5),C=e(x,A);return[g[0]-y/R*Math.cos(A)*C,Math.sin(A)*C*.82,g[1]+h/R*Math.cos(A)*C]};for(let p=0,u=0,x=0;p<=t;p++)for(let g=0;g<n;g++,u++){let M=f(p,g),d=f(Math.max(0,p-.3),g),h=f(Math.min(t,p+.3),g),y=f(p,g-.3),R=f(p,g+.3),A=h.map((L,I)=>L-d[I]),C=R.map((L,I)=>L-y[I]),w=[A[1]*C[2]-A[2]*C[1],A[2]*C[0]-A[0]*C[2],A[0]*C[1]-A[1]*C[0]],m=Math.hypot(...w)||1;w=w.map(L=>L/m),w[1]<0&&g>0&&g<n-1&&(w=w.map(L=>-L));let v=Math.min(1,Math.max(0,1.15-M[1]/(e(.5,1.5)*.6)));a.pos.set(M,u*3),a.nrm.set([w[0]*127,w[1]*127,w[2]*127,127-v*45],u*4),a.col.set([...l.map((L,I)=>L+(c[I]-L)*v),255-v*105],u*4),p&&g&&(a.idx.set([u-n-1,u-1,u-n,u-n,u-1,u],x),x+=6)}return a}function xv(){let i=Bo(77),e=[];for(let t=0;t<4;t++)for(let n=-64+i()*5;n<64;n+=6.4+i()*3.6){let s=xh(n)+((t-1.5)/1.9+(i()-.5)*.12)*(_h(n)-.6),r=1.5+i()*1.5,o=i()*9,a=(i()-.5)*.22,l=.2+i()*.1,c=Math.abs(n)<36,f=p=>.3*Math.sin((p*2-1)*2.4+o);for(let p of[0,1]){let u=r*(p?.78:1),x=p?-.3-l*.5:0;e.push({m:vh(g=>[-Math.cos(g*Math.PI)*u+x*.7,f(.5-.5*Math.cos(g*Math.PI))+x],(g,M)=>l*(p?1.05:1)*Math.sqrt(Math.sin(g*Math.PI))*(1-.25*Math.cos(g*Math.PI)**2)*(1+.13*Math.sin(g*9+o)+.08*Math.sin(g*17+M*2+o))+.004,c?11:7,c?6:5,p?"#4fa3d8":"#a3d3ea","#2f7fbd"),x:Ht(s)+n,y:.075,z:-(s-420),r:a})}}for(let t of[-1,1])e.push({m:vh(n=>{let s=-66+n*132,r=xh(s)+t*(_h(s)+.04+.07*Math.sin(s*1.7+t));return[Ht(r)+s,-(r-420)]},(n,s)=>{let r=-66+n*132;return .25*(1+.16*Math.sin(r*2.1+t)+.12*Math.sin(r*3.3+t*2+s)+.06*Math.sin(r*.7))*Math.min(1,(66.3-Math.abs(r))/6)},180,5,"#9fd0e8","#4a92c4"),y:.045});return Li(e)}function _v(){let i=[];for(let e of[-1,1])for(let t of[-1,1]){let n=Yf+.35,s=15,r=vh(o=>{let a=On+t*vv(n,s,o);return[Ht(a)+e*(Gt-.3)+Mh(a,e<0?1:2),-(a-420)]},o=>.36*Math.min(1,o*7+.35,(1-o)*2.2+.1)*(1+.07*Math.sin(o*11+e+t)),18,7,"#cd6847","#c86244");for(let o=3;o<r.nrm.length;o+=4)r.nrm[o]=127,r.col[o]=255;i.push({m:r,y:-.13})}return i}var vv=(i,e,t)=>i+(e-i)*t;function qf(i,e,t,n=e){let s=Bo(i*7919+13),r=[2,3,5].map(g=>[g,s()*6.283,.13/Math.sqrt(g)*(.6+.8*s())]),o=18,a=[[1,-.02,1.4],[.975,.7,.8],[.9,1,.08]],l=[],c=[],f=[],p=[];a.forEach(([g,M,d],h)=>{for(let y=0;y<=o;y++){let R=y/o*Math.PI*2,A=g*r.reduce((w,[m,v,L])=>w+L*Math.sin(m*R+v),1),C=Math.hypot(1,d);if(l.push(Math.cos(R)*A,M*t,Math.sin(R)*A*.8),c.push(Math.cos(R)*d/C*127,127/C,Math.sin(R)*d/C*127,127),f.push(...h<2?n:e,h?255:190),h&&y<o){let w=h*(o+1)+y,m=w-o-1;p.push(m,w,m+1,m+1,w,w+1)}}});let u=l.length/3,x=(a.length-1)*(o+1);l.push(0,t*.92,0),c.push(0,127,0,127),f.push(...e,255);for(let g=0;g<o;g++)p.push(x+g,u,x+g+1);return{n:u+1,pos:new Float32Array(l),nrm:new Int8Array(c),col:new Uint8Array(f),idx:new Uint16Array(p)}}function yv(i,e){let t=i.length,n=new Float32Array(t*12),s=new Float32Array(t*8),r=new Uint16Array(t*6);i.forEach(({name:a,x:l,z:c,s:f},p)=>{let u=Qi[a]*f,x=e.indexOf(a),g=x%4/4,M=1-(x>>2)/4;[[-1,-1],[1,-1],[1,1],[-1,1]].forEach(([d,h],y)=>{n.set([l+d*u,.02,c+h*u],(p*4+y)*3),s.set([g+(d+1)/8,M-(h+1)/8],(p*4+y)*2)}),r.set([0,2,1,0,3,2].map(d=>d+p*4),p*6)});let o=new mn;return o.setAttribute("position",new jt(n,3)),o.setAttribute("uv",new jt(s,2)),o.setIndex(new jt(r,1)),o.computeBoundingSphere(),o}function Zf(i,e,t){let n={ground:ht({ground:!0,lump:.5}),floor:ht({ground:!0,tracks:!0,lump:.5}),dunes:ht({round:!0,lump:.55,freq:.085}),stuff:ht({lump:.5,freq:.24}),back:ht({backdrop:!0,round:!0,lump:.6,freq:.014,haze:.06}),foam:ht({foam:!0,round:!0,lump:.6,freq:.3}),shade:Jn(t,.6)};n.shade.depthTest=!1,n.dunes.uniforms.uTint=n.floor.uniforms.uTint=n.ground.uniforms.uTint;let s=ht({water:!0,lump:.5}),r=ht({ground:!0,lump:.4}),o=Object.keys(Qi),a=[],l=[],c=null,f=Kn("#3f97cc"),p=Kn("#7cc3e6");for(let D=0;D<Pt/rn;D++){let N=Bo(1e3+D*77),F=[],z=[],W=[],ne=[],O=[],q=Bo(500+D*131),G=(ae,Ae,xe,V,de,le,Ie=.25)=>{for(let We=0;We<12;We++){let ze=N()*rn,Je=D*rn+ze,lt=Ae*(xe+(V-xe)*Math.pow(N(),1.4)),bt=de+(le-de)*N(),ct=Ht(Je)+lt,yt=-ze,Ct=(ae.startsWith("gum")?5.5:1.6)*bt;if(!(Xf(Je,lt)||Math.abs(lt)-Math.abs(Ws(Je))*2<xe-.5||F.some(ut=>Math.hypot(ut.x-ct,ut.z-yt)<Ct+ut.room))){F.push({n:ae,x:ct,z:yt,s:bt,r:(N()-.5)*Ie*2,tint:.94+N()*.1,room:Ct*.6}),Qi[ae]&&z.push({name:ae,x:ct,z:yt,s:bt});return}}},J=()=>N()<.5?-1:1,pe=ae=>ae[Math.floor(N()*ae.length)];for(let ae of[-1,1])if(q()<.75){let Ae=q()*rn,xe=D*rn+Ae,V=ae*(34+q()*22),de=.8+q()*.6;if(Math.abs((xe%Pt+Pt)%Pt-On)<32)continue;let le=Ht(xe)+V;F.push({x:le,z:-Ae,room:11*de}),ne.push({x:le,z:-Ae,s:de,r:(q()-.5)*.9}),z.push({name:"dune",x:le,z:-Ae,s:de})}for(let ae=0;ae<13;ae++){let Ae=q()*rn,xe=D*rn+Ae,V=1.6+q()*q()*5,de=q()<.5?-1:1,le=de*(Gt+3.6+V*1.3+q()*34);if(Math.abs((xe%Pt+Pt)%Pt-On)<14+V*1.3||Math.abs(le)-Math.abs(Ws(xe))*V<Gt+V*1.3)continue;let Ie=[[238,124,68],[255,184,122],[226,112,62],[255,172,104]][Math.floor(q()*4)];W.push({m:qf(D*20+ae,Ie,.15/V),x:Ht(xe)+le,z:-Ae,s:V,r:q()*6})}for(let ae=0;ae<5;ae++){let Ae=(ae+.2+q()*.6)*rn/5,xe=D*rn+Ae,V=.7+q()*.9,de=(q()-.5)*2*(ae%2?9:3.6);Xf(xe,de)||(O.push({m:qf(D*9+ae+700,f,.06/V,p),x:Ht(xe)+de,z:-Ae,s:V,r:q()*6,y:.012}),l.push({s:xe,o:de,r:V}))}for(let ae=0;ae<6;ae++)G(pe(["gum1","gum2","gum3"]),ae%2?1:-1,12,52,.85,1.2);for(let ae=0;ae<13;ae++)G("spinifex",J(),11,34,.8,1.45,3);for(let ae=0;ae<4;ae++)G(pe(["rock1","rock2"]),ae%2?1:-1,12.8,28,.7,1.7);G("mound",J(),13,26,.9,1.3);for(let ae=0;ae<26;ae++){let Ae=N()*rn,xe=D*rn+Ae,V=J(),de=V*(Gt+.5+N()*N()*6.5),le=.12+N()*.24,Ie=N()<.5?[205,98,62]:[240,188,138];Math.abs(xe-On)<13||F.push({n:"crumb",c:Ie,x:Ht(xe)+de,y:le*.25,z:-Ae,s:le,r:N()*6,room:0})}let ye=new gt,De=["","Far"].map(ae=>{let Ae=new gt,xe=new $e(Jt(Li([{m:mv(D,ae?24:60)},...W,...D===Math.floor(On/rn)?_v():[]])),n.floor);if(xe.renderOrder=-7,Ae.add(xe,new $e(Jt(Li(F.filter(V=>V.n).map(({n:V,c:de,...le})=>{let Ie=e[V+ae];return{...le,m:de?{...Ie,col:Ie.col.map((We,ze)=>(ze&3)===3?We:de[ze&3])}:Ie}}))),n.stuff)),ne.length){let V=new $e(Jt(Li(ne.map(de=>({...de,m:e["dune"+ae]})))),n.dunes);V.renderOrder=-1,Ae.add(V)}return ye.add(Ae),Ae}),re=new $e(yv(z,o),n.shade);if(re.renderOrder=-4,ye.add(re),D===Math.floor(On/rn)&&(c=new $e(Jt(xv()),n.foam),c.frustumCulled=!1,ye.add(c)),D===Math.floor(On/rn))for(let ae of[!1,!0]){let Ae=new $e(Jt(gv(ae)),ae?s:n.ground);Ae.renderOrder=ae?-5:-6,ye.add(Ae)}let Se=new $e(Jt(Li(O)),r);Se.renderOrder=-5,Se.visible=!1,ye.add(Se),i.add(ye),a.push({g:ye,detail:De,pool:Se})}let u=Bo(5),x=[];[[-.75,1,1],[-.2,2,.9],[.3,1,1.25],[.62,2,1.25],[1.25,1,.9],[1.9,2,1.1],[2.5,1,1.05],[3.1,2,1],[3.7,1,1.1],[4.35,2,1.2],[4.95,1,.8]].forEach(([D,N,F])=>x.push({m:e["hill"+N],x:Math.sin(D)*265,z:-Math.cos(D)*265,y:5,s:F,r:-D}));let g=new gt;for(let D of x){let N=new $e(Jt(Li([D])),n.back);N.renderOrder=-9,g.add(N)}let M=[];for(let D=0;D<11;D++){let N=D/11*6.283+u()*.3-.2,F=(D%3?30:48)+u()*20;M.push({m:e[D%2?"cloud1":"cloud2"],x:Math.sin(N)*270,y:F,z:-Math.cos(N)*270,s:1.5+u()*1,r:-N})}let d=new $e(Jt(Li(M)),ht({backdrop:!0,up:!0,round:!0,lump:.7,freq:.05,haze:.05,glow:.1}));d.frustumCulled=!1;let h=40,y=[],R=[],A=[],C=[],w=[30,50,70,90,110,130,155,190,240,320];w.forEach((D,N)=>{for(let F=0;F<=h;F++){let z=F/h*Math.PI*2;if(y.push(Math.sin(z)*D,-.3,-Math.cos(z)*D),R.push(0,127,0,127),A.push(...Fn,255),N<w.length-1&&F<h){let W=N*(h+1)+F,ne=W+h+1;C.push(W,W+1,ne,ne,W+1,ne+1)}}});let m=new $e(Jt({pos:new Float32Array(y),nrm:new Int8Array(R),col:new Uint8Array(A),idx:new Uint16Array(C)}),n.ground);m.frustumCulled=!1,m.renderOrder=-8;let v=Wf(),L=!1,I=!1;return d.renderOrder=-9,i.add(g,d,m,v),{ground:n.ground,clouds:d.material,pools:l,foggy(D){I=D,g.visible=d.visible=!D},rainy(D){for(let N of a)N.pool.visible=L||D},update(D,N,F,z=!1){let W=z?380:130,ne=z?-240:-rn-40;for(let q=0;q<a.length;q++){let G=q*rn-D;G-=Math.floor((G+W)/Pt)*Pt;let J=a[q],pe=G>62||G<ne;J.g.position.z=-(D+G),J.g.visible=L||(I?G<Oo+8&&G>-rn-30:G<300&&G>-360),J.detail[0].visible=L||!pe,J.detail[1].visible=L||pe}let O=c.parent.position.z-N.z;c.visible=L||(z?O>-62&&O<220:O>-220&&O<62),g.position.set(N.x*.85,0,N.z),m.position.set(N.x,0,N.z),d.position.copy(g.position),d.rotation.y=F*.002},showAll(D){L=D,D&&(g.visible=d.visible=!0);for(let N of a)N.pool.visible=D;for(let N of a)N.g.traverse(F=>{F.frustumCulled=!D})}}}var Mt,vs,Fr;function Or(){if(Mt){Mt.state==="suspended"&&Mt.resume();return}let i=window.AudioContext||window.webkitAudioContext;if(!i)return;Mt=new i,vs=Mt.createGain(),vs.gain.value=.5,vs.connect(Mt.destination);let e=Mt.createOscillator(),t=Mt.createOscillator(),n=Mt.createBiquadFilter(),s=Mt.createGain(),r=Mt.createOscillator(),o=Mt.createGain();e.type="sawtooth",e.frequency.value=52,t.type="triangle",t.frequency.value=104,n.type="lowpass",n.frequency.value=260,s.gain.value=0,r.frequency.value=13,o.gain.value=.02,r.connect(o),o.connect(s.gain),e.connect(n),t.connect(n),n.connect(s),s.connect(vs),e.start(),t.start(),r.start(),Fr={o1:e,o2:t,g:s,putt:r,pg:o}}function ko(i,e){if(!Mt)return;let t=Mt.currentTime;Fr.g.gain.setTargetAtTime(i?.075:0,t,.2),Fr.pg.gain.setTargetAtTime(i?.025:0,t,.2),Fr.o1.frequency.setTargetAtTime(50+e*16,t,.12),Fr.o2.frequency.setTargetAtTime(100+e*32,t,.12),Fr.putt.frequency.setTargetAtTime(12+e*5,t,.12)}function Ot(i,e,t,n,s="sine",r=1){if(!Mt)return;let o=Mt.currentTime+e,a=Mt.createOscillator(),l=Mt.createGain();a.type=s,a.frequency.setValueAtTime(i,o),r!==1&&a.frequency.exponentialRampToValueAtTime(i*r,o+t),l.gain.setValueAtTime(1e-4,o),l.gain.exponentialRampToValueAtTime(n,o+.008),l.gain.exponentialRampToValueAtTime(1e-4,o+t),a.connect(l),l.connect(vs),a.start(o),a.stop(o+t+.02)}var Mv=[523,587,659,784,880,1047,1175,1319,1568,1760],gc=i=>{let e=Mv[i%10];Ot(e,0,.12,.3,"triangle"),Ot(e*1.5,.07,.35,.28,"triangle"),Ot(e*3,.07,.25,.06)},ys=()=>Ot(260,0,.12,.16,"sine",2.2),es=()=>Ot(150,0,.12,.2,"sine",.6),Ms=()=>{Ot(420,0,.09,.3,"triangle",1.5),Ot(840,.06,.16,.2,"triangle")},Ss=()=>[523,659,784,1047,784,1047,1319].forEach((i,e)=>{Ot(i,.18+e*.1,e===6?.6:.16,.24,"triangle"),Ot(i/2,.18+e*.1,.16,.12,"square")}),$f=i=>{Mt&&(i?Mt.suspend():Mt.resume())},mc,Xs,Sh=()=>{if(!mc){mc=Mt.createBuffer(1,Mt.sampleRate,Mt.sampleRate);let e=mc.getChannelData(0);for(let t=0;t<e.length;t++)e[t]=Math.random()*2-1}let i=Mt.createBufferSource();return i.buffer=mc,i.loop=!0,i};function Br(i){if(!(!Mt||!Xs&&i<.01)){if(!Xs){let e=Sh(),t=Mt.createBiquadFilter(),n=Mt.createBiquadFilter(),s=Mt.createGain();n.type="highpass",n.frequency.value=700,t.type="lowpass",t.frequency.value=4200,s.gain.value=0,e.connect(n),n.connect(t),t.connect(s),s.connect(vs),e.start(),Xs={g:s,v:0}}Math.abs(i-Xs.v)<.02&&(i>0||Xs.v===0)||(Xs.v=i,Xs.g.gain.setTargetAtTime(i*.13,Mt.currentTime,.25))}}function Jf(i=1){if(!Mt)return;let e=Mt.currentTime,t=Sh(),n=Mt.createBiquadFilter(),s=Mt.createGain();t.playbackRate.value=.5,n.type="lowpass",n.frequency.setValueAtTime(260,e),n.frequency.exponentialRampToValueAtTime(90,e+3),s.gain.setValueAtTime(1e-4,e),[[.18,.75],[.42,.4],[.75,.62],[1.15,.3],[1.5,.42],[2.2,.14],[3.3,1e-4]].forEach(([r,o])=>s.gain.exponentialRampToValueAtTime(Math.max(1e-4,o*i),e+r)),t.connect(n),n.connect(s),s.connect(vs),t.start(e,Math.random()*.5),t.stop(e+3.4)}function Di(i,e,t,n,s,r=1){if(!Mt)return;let o=Mt.currentTime+i,a=Sh(),l=Mt.createBiquadFilter(),c=Mt.createGain();l.type="bandpass",l.Q.value=r,l.frequency.setValueAtTime(n,o),l.frequency.exponentialRampToValueAtTime(s,o+e),c.gain.setValueAtTime(1e-4,o),c.gain.exponentialRampToValueAtTime(t,o+.015),c.gain.exponentialRampToValueAtTime(1e-4,o+e),a.connect(l),l.connect(c),c.connect(vs),a.start(o,Math.random()*.5),a.stop(o+e+.02)}var Kf=()=>{Di(0,.7,.5,1800,500,.7),Di(.08,.5,.25,3500,1200,.8)},bh=()=>{Ot(150,0,.55,.3,"sawtooth",.7),Ot(226,.02,.5,.14,"triangle",.7)},Qf=()=>{Di(0,.12,.7,900,300,2),Ot(120,0,.14,.4,"triangle",.5),Di(.14,.08,.4,700,300,2)},jf=()=>{for(let i=0;i<4;i++)Di(.45+i*.32,.12,.35,650,350,2)},wh=()=>{for(let i=0;i<6;i++)Di(i*.07,.07,.35,i%2?2600:1700,i%2?1800:2600,5)},zr=()=>{Di(0,.25,.4,400,1500,3),Ot(180,.02,.2,.35,"sine",2.6),Ot(520,.2,.12,.25,"triangle",1.5)},Ho=()=>{Ot(440,0,.16,.22,"triangle",.8),Ot(330,.15,.3,.22,"triangle",.7)},ep=i=>{for(let e=0;e<i;e++)Ot(1500+e*379%900,.06+e*.07,.14,.12,"triangle")},xc=i=>{for(let e=0;e<i;e++)Ot(1100-e*60,e*.11,.12,.2,"triangle");Ot(1320,i*.11+.05,.4,.25,"triangle"),Ot(1980,i*.11+.05,.35,.12)},tp=()=>{Ot(190,0,.6,.12,"sawtooth",1.7),Di(0,.5,.12,500,900,6)},_c=()=>[1047,1319,1568,2093,2637,3136].forEach((i,e)=>Ot(i,.35+e*.07,.5,.13)),np=()=>{Ot(300,0,1.1,.25,"triangle",4),Ot(303,0,1.1,.15,"sine",4)},ip=i=>{Ot(i?74:86,0,.13,.42,"sine",.55),Di(0,.06,.1,420,200,1)},sp=()=>{for(let i=0;i<11;i++)Ot(170+i*9,i*.085,.07,.1+i*.018,"triangle",.7)},rp=()=>{Di(0,.18,.5,700,2600,1.5),[784,988,1175,1568,1976,2349].forEach((i,e)=>Ot(i,.04+e*.055,.5,.15,"triangle"))},vc=()=>{Ot(210,0,.32,.3,"triangle",2.4),Ot(330,.16,.22,.2,"sine",1.7)};var Tn=Pt*2+yh,Ys=[{at:zo,side:-1},{at:zo+Pt,side:1}],bs=[{at:On,sharks:1},{at:On+Pt,sharks:2}],Hr=[{at:pc},{at:pc+Pt}],Sv=["hatBush","hatCap","hatPink"],op=Tn-8.5,Mc=1.7,ap=1,bv=8.5,Vo=2.5,lp=5,{min:kr,max:Qn,abs:di,sin:St,cos:Sc,exp:wv,atan2:Ev,asin:Tv,floor:cp,PI:Bn,random:Ni,sign:Av}=Math,_n=(i,e,t)=>i<e?e:i>t?t:i,qs=(i,e,t)=>i+(e-i)*t,ts=(i,e)=>1-wv(-i*e),jn=i=>(i=_n(i,0,1),i*i*(3-2*i)),Ui=(i=0,e=0,t=0)=>new Y(i,e,t),up=[[Ys[0],{...Ys[0],at:zo-Pt}],[bs[0],{...bs[0],at:On-Pt}]],hp=(i,e,t)=>i<e&&i>-t,bc=()=>pt.uMist.value?Oo+12:290;function dp({scene:i,M:e,geo:t,bigShadow:n,blob:s,G:r,ptr:o,camera:a,act:l}){let c=(j,he,E)=>{let _=new $e(t[j]||(t[j]=Jt(e[j])),he);return _.frustumCulled=!1,E.add(_),_},f=(j,he=1)=>{let E=Ur[j]*he,_=new wn(E*2,E*2),U=Object.keys(Ur).indexOf(j),ce=_.attributes.uv;_.rotateX(-Bn/2);for(let X=0;X<4;X++)ce.setXY(X,(U%4+ce.getX(X))/4,(1-cp(U/4)+ce.getY(X))/2);let se=new $e(_,Jn(n,.66));return se.position.y=.06,se.renderOrder=-4,se.frustumCulled=!1,i.add(se),se},p=j=>Ht(r.s+j-r.run),u=j=>-(r.s+j-r.run),x=ht({lump:.5,freq:.2,round:!0}),g=ht({lump:.4,freq:.6,round:!0}),M=[Ui(),Ui(),Ui(),Ui()],d=new gt;i.add(d),c("dinoBody",x,d),c("dinoNeck",ht({lump:.5,freq:.2,round:!0,neck:M}),d);let h=new gt;h.rotation.order="YXZ",d.add(h),c("dinoHead",g,h);let y=c("dinoJaw",g,h);y.position.set(0,-.08,0);let R=c("hatBush",g,h);R.visible=!1;let A=[f("dinoLeft"),f("dinoRight")],C=new wn(1,1);C.rotateX(-Bn/2);let w=new $e(C,Jn(s,.85));w.renderOrder=-3,w.frustumCulled=!1,i.add(w);let m=Ui(),v=Ui(),L=Ui(),I=Ui(),D=Ui(),N=null;function F(j,he){let E=r.mode==="title",_=E?up[0].find(Me=>hp(Me.at-r.run,80,bc())):Ys.find(Me=>r.run<Me.at+34);if(d.visible=!!_&&_.at-r.run<bc(),A.forEach((Me,be)=>{Me.visible=d.visible&&(_.side<0?be===0:be===1)}),w.visible=d.visible,!d.visible){N=null;return}let U=_.side,ce=p(_.at)+U*10.6,se=u(_.at+2.6),X=p(_.at);(!N||N.d!==_)&&(N={d:_,t:99,how:null,lock:null},m.set(X+U*6.5,7.2,u(_.at-1)),R.visible=!1),d.position.set(ce,.06*St(he*1.7),se),d.rotation.y=Of[U>0?0:1],A.forEach(Me=>{Me.position.x=ce,Me.position.z=se});let Q=(_.at+1.3-r.run)/Qn(r.speed,4);l.mateHead(D);let te=3,ie=.08+.05*St(he*2),fe=0;if(v.set(X+U*(6.2+.7*St(he*.9)),7.1+.35*St(he*1.3),u(_.at-1)),L.copy(D),!E&&r.riding){let Me=jn((26-(_.at-r.run))/14)*jn((r.run-_.at+24)/6+1);Q<2.6&&!N.said&&(N.said=!0,bh()),L.set(p(r.run+3)+r.o,4,u(r.run+3)),v.lerp(I.set(X+U*Qn(4.4,U*r.o+2.6),4.9+.25*St(he*5),u(_.at-1)),Me),te=4.5,ie+=.3*Me*di(St(he*6)),fe=.12*Me*St(he*7)}else if(!E&&!N.how){let Me=be=>U*_n(U*be,0,4.5);if(Q<2.7&&Q>.72)N.said||(N.said=!0,bh()),v.set(X+Me(r.o)+U*.5,5.3+.2*St(he*6),u(_.at-.6)),te=4.5,ie=.35+.15*St(he*7);else if(Q<=.72){N.lock===null&&(N.lock=Me(r.o+r.vo*.12),N.rear=0),N.rear+=j,ie=.85;let be=di(r.o-N.lock),Ge=be<1.3?"hit":be<2.9?"hat":"miss";Q>.42?(v.set(X+N.lock+U*.8,6.4,u(_.at-.2)),te=9):(te=13,Q>.14||Ge==="miss"?v.set(X+N.lock,Ge==="miss"?1.9:4.6,u(_.at)-.5):(v.copy(D),v.x+=U*.5,v.y+=Ge==="hat"?1.75:2,v.z-=.7),L.set(v.x,v.y-3,v.z+1.2)),Q<=0&&z(_,Ge==="hat"&&!r.hat?"miss":Ge)}}if(N.how){N.t+=j;let Me=N.t;if(N.how==="hat"&&Me<2.3){v.set(X+U*qs(1.5,3.2,jn(Me)),qs(4.2,5.4,jn(Me*1.4)),u(kr(_.at+5.5,r.run+1.5+Me*1.6))),te=6,L.copy(a.position),ie=Me<.35?.1:.25+.25*St(Me*20),fe=.12*St(Me*10);let be=Me<1.6?1-cp(Qn(0,Me-.4)/.32)*.16:Qn(0,1-(Me-1.6)*5);R.visible=be>.02,R.scale.setScalar(Qn(be,.01));let Ge=-1.15+.2*St(Me*20),Ze=.8*be;R.position.set(0,-.2-Ze*Sc(Ge),-1.75-.35*be-Ze*St(Ge)),R.rotation.set(Ge,0,0)}else N.how==="miss"&&Me<1.2?(v.set(X+N.lock+U*.4*jn(Me*2),Me<.45?1.8:3.4,u(_.at)-.5),te=8,L.set(v.x,Me<.45?-1.5:1.5,v.z+2),fe=Me>.45?.5*St(Me*24):0,ie=.05+(Me>.45?.2:0)):N.how==="hit"&&Me<1.2?(v.set(X+U*3,5.6,u(_.at+2)),te=7,ie=.2+.2*di(St(Me*14))):R.visible=!1}m.lerp(v,ts(te,j)),m.y=Qn(m.y,.7),d.updateMatrixWorld(),I.copy(m),d.worldToLocal(I),h.position.copy(I);let Re=I.x,P=I.y,oe=I.z;I.copy(L),d.worldToLocal(I),I.x-=Re,I.y-=P,I.z-=oe,I.normalize();let me=_n(Ev(-I.x,-I.z),-1.5,1.5)*.8,ve=_n(Tv(_n(I.y,-1,1)),-1.2,.4),we=ts(10,j);h.rotation.y+=(me+fe-h.rotation.y)*we,h.rotation.x+=(ve-h.rotation.x)*we,h.rotation.z=fe*.6,y.rotation.x+=(-ie-y.rotation.x)*ts(22,j),M[0].set(0,3.55,.1),M[3].set(Re,P,oe);let Ee=h.rotation.y,Be=h.rotation.x;M[2].set(Re+St(Ee)*2.2*Sc(Be),P+Qn(.5,-St(Be)*2.4+.5),oe+Sc(Ee)*2.2*Sc(Be)),M[1].set(Re*.12,Qn(6.6,qs(6.6,P+.6,.35)),-2.9);let ge=m.y/Ln[1]*.6,nt=_n(3.8-m.y*.2,1.8,3.6);w.position.set(m.x-Ln[0]*ge,.07,m.z-Ln[2]*ge),w.scale.set(nt,1,nt)}function z(j,he){N.how=he,N.t=0,Qf(),he==="hat"?(R.geometry=t[r.hat],r.hat=null,r.lost=!0,r.shock=2,l.slow(2.6,1.9),jf(),l.count("hat")):he==="hit"?(l.hop(5),r.shock=1.2,l.slow(6,.7),l.spill(),l.count("hit")):(l.puffs(I.set(p(j.at)+N.lock,.3,u(j.at)),9),es(),l.count("miss"))}let W=-3.4,ne=ht({lump:.6,freq:.5,round:!0}),O=ht({lump:.5,freq:.35,round:!0}),q=[0,1].map(()=>{let j=new gt;c("shark",O,j),i.add(j);let he=c("foam",ne,i);return j.rotation.order="YXZ",{g:j,f:he,o:4,dir:1,y:W,vy:0,v:0,turn:-Bn/2,pitch:0,froth:0,duck:null,duckT:0}}),G=2.25,J=1.75,pe=.02,ye=-.16,De=null,re=new Set;function Se(j,he){let E=r.mode==="title",_=E?up[1].find(X=>hp(X.at-r.run,100,170)):bs.find(X=>r.run<X.at+26),U=bs.indexOf(_),ce=_&&_.at-r.run<100,se=!1;if(q.forEach((X,Q)=>{if(X.g.visible=!!ce&&Q<_.sharks,X.f.visible=X.g.visible,!X.g.visible){X.y=W,X.vy=X.froth=X.pitch=0,X.duck=null;return}let te=_.sharks>1?Q?1.7:-5.6:-5.2,ie=_.sharks>1?Q?5.6:-1.7:5.2,fe=_.at-r.run,Re=De&&De.k===X,P=qs(te,ie,.5+.5*St(he*.8+Q*2.2)),oe=3.4;fe<-3&&(P=_n(P,te,ie)),!E&&fe<40&&fe>-1&&(r.mode==="collect"?P=r.plan.cut===U&&Q===0?_n(r.o,te,ie):_.sharks>1?Q?ie:te:r.dodge>0?te+1:ie-1:(P=_n(r.o,te,ie),oe=_.sharks>1?2:2.4));let me=_n((P-X.o)*3,-oe,oe);X.v+=(me-X.v)*ts(5,j),Re||(X.o+=X.v*j),di(X.v)>.7&&(X.dir=Av(X.v)),!E&&!X.duck&&fe>-2&&(fe<9||(fe-2.6)/Qn(r.speed,4)<1.15)?(X.duck=_,X.duckT=0):X.duck&&(X.duck!==_||fe<-12)&&(X.duck=null);let ve=_.at,we=0,Ee=X.y;if(Re){let Ge=De.t;we=jn((Ge-.12)/.6)*(1-jn((Ge-1.6)/.55)),X.y=qs(W,ye+.05*St(Ge*21),we),X.vy=0,ve=r.run+pe,X.dir=1,X.turn=-Bn/2,X.v=0,X.o=r.o-.2+.45*we*St(Ge*10.5)}else{let Ge=X.duckT;X.duck&&(X.duckT+=j);let Ze=X.duck?Ge<.18?-.6:W:-1.45+.65*St(he*3.2+Q*2.6);X.vy+=((Ze-X.y)*42-13*X.vy)*j,X.y+=X.vy*j}let Be=-2.75,ge=p(ve)+X.o;(Ee-Be)*(X.y-Be)<0&&l.drops(I.set(ge,.2,u(ve)),9,2.4),X.pitch+=(_n((X.y-Ee)/Qn(j,.001)*.1,-.55,.4)+we*(.07+.045*St(De?De.t*10.5+1.2:0))-X.pitch)*ts(9,j);let nt=X.dir>0?-Bn/2:Bn/2;X.turn+=_n((nt-X.turn)*6,-4.5,4.5)*j,X.g.position.set(ge,X.y,u(ve)),X.g.rotation.set(X.pitch,X.turn+(Re?0:.12*St(he*7+Q)),Re?0:.08*St(he*3.1));let Me=Re?we>.1?1:0:X.duck?X.duckT<.3?1.15:fe>4.5?.55:0:1;X.froth+=(Me-X.froth)*ts(Re?7:9,j);let be=X.froth;if(X.f.visible=be>.02,X.f.position.set(ge,.06,u(ve)),X.f.rotation.y=X.turn,X.f.scale.set(be*(1+.08*St(he*9)),be*(1+.25*St(he*7+Q)),be*(1+.05*St(he*8+1))),X.drip=(X.drip||0)-j,X.drip<0&&X.y>-2.2&&(X.drip=.07,l.drops(I.set(ge+(Ni()-.5)*1.4,.15,u(ve)+(Ni()-.5)*.5),1,1.6,!0)),!E&&!De&&!re.has(U)&&r.run>=_.at-.25&&Q===_.sharks-1){re.add(U);let Ge=q.slice(0,_.sharks).find(Ze=>di(Ze.o-r.o)<1.65);Ge&&!r.riding?(De={k:Ge,t:0},wh(),l.slow(1.3,2.4),r.shock=2.6,l.count("cut")):l.count("swim")}}),_&&di(_.at-r.run)<10&&(se=!0),De){let X=De.t;De.t+=j;let Q=De.t;for(let te of[.65,1.1,1.55])X<te&&Q>=te&&wh();X<.7&&Q>=.7&&l.spill(),X<G&&Q>=G&&zr(),r.gap=Q<G?J*jn((Q-.02)/.3)+.03*St(Q*40):J*(1-jn((Q-G)/.16))-.14*St(_n((Q-G-.16)/.3,0,1)*Bn),X<G+.16&&Q>=G+.16&&(l.hop(3.6),l.drops(I.set(p(r.run)+r.o,.3,u(r.run)),14,4)),Q>G+.6&&(De=null,r.gap=0)}return se}let ae=new gt;i.add(ae),c("stall",ht({lump:.45,freq:.4,round:!0}),ae).scale.setScalar(ap);let Ae=f("stall",ap),xe=Sv.map((j,he)=>{let E=c(j,g,ae);return{n:j,m:E,up:0,x:(he-1)*1.42}}),V=null,de=c("hatBush",g,i);de.visible=!1;function le(j,he){let E=Hr.find(U=>r.run<U.at+30);if(ae.visible=Ae.visible=r.mode!=="title"&&!!E&&E.at-r.run<bc(),!ae.visible)return;ae.position.set(p(E.at)+bv,0,u(E.at)),Ae.position.x=ae.position.x,Ae.position.z=ae.position.z,r.stage==="go"&&r.lost&&!V&&E.at+1-r.run<.4&&E.at+1-r.run>-3&&(V={q:E,t:0,pick:1,done:-1},r.stage="shop",document.body.classList.add("shop"),l.price(kr(lp,r.count)));let _=V&&V.done<0;if(V&&(V.t+=j),_&&o.seen){let U=Ie();U>=0&&(V.pick=U)}if(xe.forEach((U,ce)=>{let se=_&&V.pick===ce;U.up+=((se?1:0)-U.up)*ts(12,j),U.m.geometry=t[U.n],U.m.visible=!(V&&V.done>=0&&V.pick===ce),U.m.position.set(U.x,.91+U.up*(.3+.14*di(St(he*5))),.12),U.m.rotation.set(-.16,Bn+qs(.2*St(he+ce),.55*St(he*3),U.up),0)}),V&&V.done>=0){let U=V.done;V.done+=j;let ce=_n((V.done-.35)/.7,0,1);l.mateHead(D,!0);let se=xe[V.pick];ce<1?(de.visible=!0,I.set(ae.position.x+se.x,1.3,ae.position.z+.12).lerp(D,jn(ce)),I.y+=St(ce*Bn)*2.6,de.position.copy(I),de.rotation.set(0,Bn+jn(ce)*Bn*5,0)):(de.visible=!1,r.hat||(r.hat=se.n,r.lost=!1,l.party(1.4),gc(6))),V.done>1.9&&(V=null,r.stage="go",document.body.classList.remove("shop"))}}let Ie=()=>{let j=-1,he=.34;return xe.forEach((E,_)=>{E.m.getWorldPosition(I),I.y+=.62,I.project(a);let U=Math.hypot((I.x-o.x)*a.aspect,I.y-o.y);U<he&&(he=U,j=_)}),j},We=new gt,ze=new gt;i.add(We),We.scale.setScalar(Mc),We.add(ze),ze.position.set(0,1.4,-1);let Je=c("chestBase",ht({lump:.45,freq:.5,round:!0}),We);Je.geometry.computeBoundingBox();let lt=Je.geometry.boundingBox.max.x*Mc,bt=Je.geometry.boundingBox.max.z*Mc;c("chestLid",ht({lump:.45,freq:.5,round:!0}),ze);let ct=f("chest",Mc),yt=9,Ct=["flowerPink","flowerPurple","flowerBlue"].map(j=>{t[j]=Jt(e[j]);let he=new Yi(t[j],ht({lump:.4,freq:.8,glow:.05}),yt);return he.frustumCulled=!1,i.add(he),he}),ut=[],Ye={t:0,lid:0,vl:0,hopT:9},$t=new It,k=new an,b=new $n,Ke=Ui();function ot(j,he){for(let E=0;E<j;E++)ut.push({x:(Ni()-.5)*2.6,y:2.4,z:(Ni()-.5)*1.2,vx:(Ni()-.5)*8,vy:he+Ni()*4.5,vz:(Ni()-.35)*6,r:Ni()*6,w:(Ni()-.5)*9,k:.55+Ni()*.45,t:0});for(;ut.length>yt*3;)ut.shift()}function Te(j,he){let E=r.mode!=="title"&&Tn-r.run<bc();if(We.visible=ct.visible=E,Ct.forEach(Q=>{Q.visible=E&&ut.length>0}),!E)return;let _=p(Tn),U=u(Tn);Ye.t+=j,Ye.hopT+=j,r.stage==="go"&&r.run>=op-.4&&(r.stage="chest",Ye.t=0,document.body.classList.add("chest"),_c());let ce=0,se=0,X=0;if(r.stage==="chest"){let Q=Ye.t%1.5;se=Q<.5?.45*St(Q/.5*Bn):0,X=Q<.5?.05*St(Q*38):0,ce=Q<.5?.12*St(Q/.5*Bn):0}r.stage==="open"&&(ce=1.95,Ye.t>1.7&&(r.stage="leap",Ye.t=0,np())),r.stage==="leap"&&(ce=Ye.t>Vo+.05?0:1.95,Ye.t>Vo*.6&&!Ye.stuck&&(Ye.stuck=!0,zr(),l.party(.9)),Ye.t>Vo+.05&&!Ye.shut&&(Ye.shut=!0,Ye.hopT=0,es(),_c(),ot(12,5)),Ye.t>Vo+1.4&&(r.stage="end",document.body.classList.remove("chest"),document.body.classList.add("end"),Ss())),Ye.hopT<.45&&(se=.7*St(Ye.hopT/.45*Bn),X=.07*St(Ye.hopT*40)),Ye.vl+=((ce-Ye.lid)*160-Ye.vl*13)*j,Ye.lid=Qn(0,Ye.lid+Ye.vl*j),ze.rotation.x=-Ye.lid,We.position.set(_,se,U),We.rotation.z=X,ct.position.x=_,ct.position.z=U,ut.forEach(Q=>{Q.t+=j;let te=.16;(Q.y>te||Q.vy>0)&&(Q.vy-=12*j,Q.x+=Q.vx*j,Q.y+=Q.vy*j,Q.z+=Q.vz*j,Q.r+=Q.w*j,Q.y<te&&(Q.y=te,Q.vy=Q.vy<-3?-Q.vy*.35:0,Q.vx*=.5,Q.vz*=.5,Q.vy||(Q.vx=Q.vz=0)))}),ut.forEach((Q,te)=>{if(Q.vy>0)return;let ie=.8*Q.k,fe=ts(7,j);for(let oe=0;oe<te;oe++){let me=ut[oe];if(me.vy>0)continue;let ve=Q.x-me.x,we=Q.z-me.z,Ee=ie+.8*me.k,Be=Math.hypot(ve,we)||.01;if(Be>=Ee)continue;let ge=(Ee-Be)/Be*.5*fe;ve=(ve||.01)*ge,we*=ge,Q.x+=ve,Q.z+=we,me.x-=ve,me.z-=we}let Re=lt+ie-di(Q.x),P=bt+ie-di(Q.z);Re>0&&P>0&&(Re<P?Q.x+=(Q.x<0?-Re:Re)*fe*1.6:Q.z+=(Q.z<0?-P:P)*fe*1.6)}),Ct.forEach((Q,te)=>{for(let ie=0;ie<yt;ie++){let fe=ut[ie*3+te];if(!fe)$t.makeScale(0,0,0);else{let Re=fe.y<=.17?1:0;fe.flat=(fe.flat||0)+(Re-(fe.flat||0))*ts(8,j),$t.compose(I.set(_+fe.x,fe.y,U+fe.z),k.setFromEuler(b.set(-1.35*fe.flat,0,fe.r)),Ke.setScalar(fe.k*kr(1,fe.t*6)))}Q.setMatrixAt(ie,$t)}Q.instanceMatrix.needsUpdate=!0})}function zt(j){if(r.stage==="shop"&&V&&V.done<0&&V.t>.5){if(j){let E=Ie();if(E<0)return!0;V.pick=E}let he=kr(lp,r.count);return V.done=0,de.geometry=t[xe[V.pick].n],l.pay(he,I.set(ae.position.x,2.4,ae.position.z)),xc(he),l.price(0),!0}return r.stage==="chest"&&Ye.t>.4?(r.stage="open",Ye.t=0,Ye.vl=6,tp(),_c(),Ss(),ot(yt*3,6),l.burst(I.set(p(Tn),2.6,u(Tn)),26,6),l.party(2),!0):r.stage!=="go"}return{press:zt,skipShop(){V&&V.done<0&&(V=null,r.stage="go",document.body.classList.remove("shop"),l.price(0))},pick(j){V&&V.done<0&&(o.seen=!1,V.pick=_n(V.pick+j,0,2),ys())},fresh(){N=null,De=null,re.clear(),V=null,de.visible=R.visible=!1,ut.length=0,Ye={t:0,lid:0,vl:0,hopT:9};for(let j of q)j.o=4,j.y=W,j.v=j.vy=j.froth=j.pitch=0,j.duck=null;r.gap=0},speed(j){if(r.stage!=="go")return 0;let he=E=>{let _=E-r.run;_>-3&&(j=kr(j,Qn(_*1.5,.8)))};if(r.lost)for(let E of Hr)r.run<E.at+1.5&&he(E.at+1.2);return r.run>Tn-60&&he(op+.2),j},edge(j){let he=8.8,E=(_,U,ce)=>{let se=di(_-r.run)-U;se<28&&(he=kr(he,qs(ce,8.8,jn(_n(se/28,0,1)))))};for(let _ of Hr)j>0&&E(_.at,5,5);for(let _ of Ys)_.side===j&&E(_.at,9,7.2);for(let _ of bs)E(_.at,9,7.2);return he},drift(j){if(r.run>Tn-45)return 0;if(r.lost){for(let he of Hr)if(di(he.at-6-r.run)<16)return 3.3}return r.mode!=="collect"||(Ys.forEach((he,E)=>{he.at-r.run<36&&r.run<he.at+3&&(j=-he.side*(r.plan.hat===E?2:3.5))}),bs.forEach((he,E)=>{let _=he.at-r.run;_<40&&_>-4&&(_>38&&(r.dodge=q[0].o>0?-1:1),j=r.plan.cut===E?q[0].o:he.sharks>1?0:3.3*r.dodge)})),j},get lookAtStall(){return!!V},get friend(){return d.visible&&m.z<u(r.run-6)?m:null},get cutting(){return!!De},step(j,he){F(j,he);let E=Se(j,he);return le(j,he),Te(j,he),E},leap(){return r.stage==="leap"?_n(Ye.t/Vo,0,1):r.stage==="end"?1:-1},camera(j,he){if(V)return j.set(p(V.q.at)+5.9,3.1,u(V.q.at)+7.6),he.set(p(V.q.at)+6.5,1.95,u(V.q.at)),!0;if(De&&De.t<G+.15)return j.set(p(r.run)+r.o+8.2,4.2,u(r.run)+6.2),he.set(p(r.run)+r.o-.3,1.2,u(r.run)+.2),!0;if(r.stage!=="go"&&r.stage!=="shop"){let E=p(Tn),_=u(Tn);return j.set(E+9.6,5,_+16.2),he.set(E-1.2,r.stage==="end"?4.2:2.3,_+3),!0}return!1},hint(j){return r.stage==="chest"&&Ye.t>1?(j.set(p(Tn)+.4,1.2,u(Tn)+1.6),!0):V&&V.done<0&&V.t>2.5&&!o.seen?(xe[V.pick].m.getWorldPosition(j),j.y+=.4,!0):!1},showAll(j){for(let he of[d,w,...A,...q.flatMap(E=>[E.g,E.f]),ae,Ae,de,R,We,ct,...Ct])he.visible=j;j&&ut.push({x:0,y:1,z:0,vx:0,vy:0,vz:0,r:0,w:0,k:1,t:1})},test:{sharks:q,get bite(){return N},get shop(){return V},get chest(){return Ye},petals:ut,hats:xe}}}var Wr=["#f3b48e","#fbd3b6","#dc9c70","#bb7a4b","#8d5836","#633f29"],Zs=["#5d3520","#2b2226","#ecbd55","#cf6a2f","#9a6533","#e9e2d8","#f27fb2","#5a8fe0","#8d5fd0"],Js=[null,"#ea3a2c","#f58a1f","#f7c325","#5fb04a","#1fa39b","#3f86dd","#8a5fd0","#f27fb2","#3a3446","#f4eee4"],ns={none:{},bush:{m:"hatBush",over:"top",dye:{hat:1,band:.45}},felt:{m:"hatFelt",over:"top",dye:{felt:1,plait:.45}},cap:{m:"hatCap",over:"top"},pink:{m:"hatPink",over:"top",dye:{pink:1}},dino:{m:"hatDino",over:"all",dye:{dino:1,dinoDark:.7}},astro:{m:"hatAstro",over:"all",dye:{suitWhite:1}},pirate:{m:"hatPirate",over:"top",dye:{pirate:1}},hero:{m:"hatHero",dye:{heroTrim:1}},cow:{m:"hatCow",over:"top",dye:{cowHat:1}},roo:{m:"hatRoo",over:"all",dye:{roo:1,rooLight:1.5}},fire:{m:"hatFire",over:"top",dye:{helmet:1}},cat:{m:"hatCat",over:"all",dye:{cat:1}},shark:{m:"hatShark",over:"all",dye:{sharkSkin:1}},knight:{m:"hatKnight",over:"all",dye:{stripe:1}},wizard:{m:"hatWizard",over:"top",dye:{robe:1}}},Vr={short:"hairShort",long:"hairLong",curly:"hairCurly",pigs:"hairPigs",spiky:"hairSpiky",bun:"hairBun",pony:"hairPony",bob:"hairBob",mohawk:"hairMohawk",bald:null},$s={tee:{m:"body",arm:["shirt"],dye:{shirt:1}},stripes:{m:"bodyStripes",arm:["shirt"],dye:{shirt:1}},overalls:{m:"bodyOveralls",arm:["shirt"],dye:{shirt:1}},dino:{m:"bodyDino",back:"dino",arm:["dino","dino"],dye:{dino:1,dinoBelly:1.5}},astro:{m:"bodyAstro",back:"pack",arm:["suitWhite","button"],dye:{suitWhite:1}},pirate:{m:"bodyPirate",arm:["stripe"],dye:{stripe:1}},hero:{m:"bodyHero",back:"cape",arm:["hero","heroTrim"],dye:{hero:1}},cow:{m:"bodyCow",arm:["denim"],dye:{denim:1}},roo:{m:"bodyRoo",back:"roo",arm:["roo","roo"],dye:{roo:1,rooLight:1.5}},fire:{m:"bodyFire",arm:["fire","leather"],dye:{fire:1}},cat:{m:"bodyCat",back:"cat",arm:["cat","cat"],dye:{cat:1}},shark:{m:"bodyShark",back:"shark",arm:["sharkSkin","sharkSkin"],dye:{sharkSkin:1}},knight:{m:"bodyKnight",arm:["steel","steelDark"],dye:{button:1}},wizard:{m:"bodyWizard",arm:["robe"],dye:{robe:1}}},Gr={pants:{m:"legs"},shorts:{m:"legsShorts",bare:!0},skirt:{m:"legsSkirt",bare:!0,dye:{skirt:1}},dino:{m:"legsPaws",dye:{dino:1}},astro:{m:"legsBoots",paint:{navy:"suitWhite",boot:"panel",cuff:"button"},dye:{navy:1}},pirate:{m:"legsBoots",paint:{navy:"pirate",boot:"boot",cuff:"leather"}},hero:{m:"legsBoots",paint:{navy:"hero",boot:"heroTrim",cuff:"heroTrim"},dye:{navy:1}},cow:{m:"legsBoots",paint:{navy:"denim"},dye:{}},roo:{m:"legsPaws",paint:{dino:"roo"},dye:{dino:1}},fire:{m:"legsBoots",paint:{navy:"fire",boot:"pirate",cuff:"fireBand"},dye:{navy:1}},cat:{m:"legsPaws",paint:{dino:"cat"},dye:{dino:1}},shark:{m:"legsPaws",paint:{dino:"sharkSkin"},dye:{dino:1}},knight:{m:"legsBoots",paint:{navy:"steel",boot:"steelDark",cuff:"steel"}},wizard:{m:"legsRobe",dye:{robe:1}}},Xr=[{id:"plain",wear:{hat:"bush",top:"tee",legs:"pants"}},{id:"dino"},{id:"astro"},{id:"pirate"},{id:"hero"},{id:"cow"},{id:"fire"},{id:"roo"},{id:"cat"},{id:"shark",price:30},{id:"knight",price:40},{id:"wizard",price:50}].map(i=>({...i,wear:i.wear||{hat:i.id,top:i.id,legs:i.id}})),Th=[{hat:"bush",hair:"short",top:"tee",legs:"pants",skin:0,tint:0,dye:0},{hat:"bush",hair:"short",top:"tee",legs:"pants",skin:0,tint:0,dye:3}],Fi=i=>[1,3,5].map(e=>parseInt(i.slice(e,e+2),16)),Eh=i=>i[0]<<16|i[1]<<8|i[2],Rv=(i,e)=>Fi(i).map(t=>Math.round(e>1?t+(255-t)*(e-1):t*e));function Ah(i){let e={},t=new Map,n=s=>e[s]||(e[s]=Jt(i[s]));return{get(s,r){let o=r?Object.keys(r):[];if(!o.length)return n(s);let a=s+JSON.stringify(r),l=t.get(a);if(l)return l;let c=n(s),f=new Map(o.map(u=>[Eh(Fi(_s[u])),r[u]])),p=new Uint8Array(i[s].col);for(let u=0;u<p.length;u+=4){let x=f.get(p[u]<<16|p[u+1]<<8|p[u+2]);x&&(p[u]=x[0],p[u+1]=x[1],p[u+2]=x[2])}return l=new mn,l.setAttribute("position",c.attributes.position),l.setAttribute("nrm",c.attributes.nrm),l.setAttribute("col",new jt(p,4,!0)),l.setIndex(c.index),l.boundingSphere=c.boundingSphere,t.set(a,l),l}}}var wc=(i,e)=>{let t={};for(let n in i.paint||{})t[n]=Fi(_s[i.paint[n]]);if(e)for(let n in i.dye||{})t[n]=Rv(e,i.dye[n]);return t},Ec=(i,e)=>{let t=ns[e.hat];return t&&t.m?i.get(t.m,wc(t,Js[e.dye])):null};function Go(i,e,{seated:t=!1}={}){let n=new gt,s=new gt,r=new gt,o=new gt,a=d=>{let h=new $e(i.get("face"),e);return h.frustumCulled=!1,d.add(h),h},l=a(n);n.add(s);let c=a(s);s.add(r,o),r.position.y=.98;let f=a(r),p=a(r),u=a(r),x=a(o),g=[-1,1].map(d=>{let h=a(s);return h.position.set(d*.27,.9,0),h});l.visible=!t,p.scale.set(1.015,1,1.015);let M={root:n,chest:s,head:r,legs:l,arms:g,back:o,hat:u,look:null,kind:null,wear(d,h){M.look=d;let y=$s[d.top]||$s.tee,R=Gr[d.legs]||Gr.pants,A=Js[d.dye],C=wc(y,A),w=Fi(Wr[d.skin]);c.geometry=i.get(y.m,C),l.geometry=i.get(R.m,R.bare?{...wc(R,A),skin:w}:wc(R,A));let[m,v]=y.arm,L=I=>C[I]||Fi(_s[I]);g.forEach(I=>{I.geometry=i.get("arm",{shirt:L(m),skin:v?L(v):w})}),f.geometry=i.get("face",{skin:w,cheek:w.map((I,D)=>Math.round(I*[.98,.76,.83][D]))}),M.kind=y.back||null,x.visible=!!y.back&&!t,x.visible&&(x.geometry=i.get("back"+y.back[0].toUpperCase()+y.back.slice(1),y.back==="cape"?{}:C),o.position.set(...Bf[y.back])),M.setHat(h?null:Ec(i,d),(ns[d.hat]||{}).over)},air(d,h){if(!u.visible)return;let y=d>.02;if(u.position.y=.66*d+(y?.025*Math.sin(h*3)*d:0),u.rotation.set(.1*d,0,.1*d*Math.sin(h*2.1)),y===M.up)return;M.up=y;let R=Vr[M.look.hair],A=y?null:(ns[M.look.hat]||{}).over;p.visible=!!R&&A!=="all",p.visible&&(p.geometry=i.get(A==="top"?R+"Hat":R,{hair:Fi(Zs[M.look.tint])}))},setHat(d,h){M.up=!1,u.visible=!!d,d&&(u.geometry=d);let y=Vr[M.look.hair],R=d?h:null;if(p.visible=!!y&&R!=="all",p.visible&&(p.geometry=i.get(R==="top"?y+"Hat":y,{hair:Fi(Zs[M.look.tint])})),t&&d&&M.open)u.scale.y=1,u.position.y=0;else if(t&&d){let A=d.boundingBox||(d.computeBoundingBox(),d.boundingBox),C=A.max.y>.76?.31/(A.max.y-.45):1;u.scale.y=C,u.position.y=.45*(1-C)}},sway(d,h){x.visible&&(M.kind==="cape"?o.rotation.set(-.02-h*.022-.05*Math.sin(d*9),0,.03*Math.sin(d*5)):M.kind!=="pack"?o.rotation.set(.05*Math.sin(d*7),.28*Math.sin(d*5),0):o.rotation.set(0,0,0))}};return M}var Nn=["surf","dog","flag","cat","pinwheel","balloons","duck","flowers","horns","rockets","teddy","sunnies"].map(i=>({id:i})),Oi=100,fi=[{id:"teal",c:"#189a93"},{id:"red",c:"#e23a2c"},{id:"yellow",c:"#f6b91d"},{id:"green",c:"#5aa83f"},{id:"blue",c:"#3a7fd8"},{id:"purple",c:"#8a5fd0"},{id:"pink",c:"#f07db0"},{id:"white",c:"#efe8dc"},{id:"flames",c:"#33293f",kind:2},{id:"spots",c:"#7cb944",kind:3},{id:"rainbow",c:"#ffffff",kind:1,price:30},{id:"gold",c:"#f7b91a",kind:4,price:60}];function fp(i,e){let t=(a,l)=>{let c=i.get(a),f=Eh(Fi(_s[l])),p=e[a].col,u=[],x=[],g=c.index.array;for(let M=0;M<g.length;M+=3){let d=g[M]*4;(Eh([p[d],p[d+1],p[d+2]])===f?u:x).push(g[M],g[M+1],g[M+2])}return[u,x].map(M=>{let d=new mn;for(let h of["position","nrm","col"])d.setAttribute(h,c.attributes[h]);return d.setIndex(M),d})},[n,s]=t("uteFront","teal"),[r,o]=t("uteBack","tray");return{panels:n,front:s,tray:r,back:o}}function pp(){let i=["teal","tray"].map(t=>{let n=ht({lump:.45,freq:.36,paint:!0});return n.userData.own=Fi(_s[t]).map(s=>s/255),n}),e=t=>{let n=fi.find(r=>r.id===t)||fi[0],s=Fi(n.c).map(r=>r/255);i.forEach((r,o)=>{let a=o===1&&!n.kind,l=a?r.userData.own:s;r.uniforms.uTint.value.set(...l.map((c,f)=>(c/r.userData.own[f])**2)),r.uniforms.uKind.value=a?0:n.kind||0})};return e("teal"),{mats:i,set:e}}var{sin:An,cos:mp,max:gp,min:Cv,abs:xp,exp:Iv,PI:qr}=Math,Wo=(i=0,e=0,t=0)=>new Y(i,e,t),Xo=(i,e)=>1-Iv(-i*e),qo=(i,e,t)=>i+(e-i)*t,_p=.55,Rh={mate:[0,2.76,.86],driver:[0,2.66,-.22]},Pv=[[-1,-.9],[1,-.9],[-1,2],[1,2]],Lv=[0,.5,.55,.05];function vp(i){let e=new gt,t=new gt,n=new gt,s=new gt,r=[Wo(),Wo(),Wo(),Wo()],o=ht({lump:.5,freq:.2,round:!0}),a=ht({lump:.4,freq:.6,round:!0}),l=(h,y,R)=>{let A=new $e(i.get(h),y);return A.frustumCulled=!1,R.add(A),A};e.add(t,s),t.scale.setScalar(_p),t.add(n),l("rideBody",o,n),l("dinoNeck",ht({lump:.5,freq:.2,round:!0,neck:r}),n);let c=new gt;c.rotation.order="YXZ",n.add(c),l("dinoHead",a,c);let f=l("dinoJaw",a,c);f.position.y=-.08;let p=Pv.map(([h,y])=>{let R=new gt;return R.position.set(h,3,y),l("rideLeg",o,R),t.add(R),R}),u=l("saddle",ht({lump:.4,freq:.5,round:!0}),s),x=Wo(0,8.3,-4.9),g=0,M=0,d=0;return e.visible=!1,{root:e,deck:s,head:c,colour(h){u.geometry=i.get("saddle",{blanket:h})},step(h,y,{speed:R,steer:A,up:C,shock:w,party:m,look:v,dive:L=0,low:I=!1}){let D=Cv(1,R/9),N=R>.4?.9+D*1.75:0,F=Math.floor(g*2);g+=N*h;let z=.12+.46*D,W=C>.4;p.forEach((pe,ye)=>{let De=(g+Lv[ye])*2*qr,re=W?ye<2?qo(.75,1.5,L):-.75:N?An(De)*z:0;pe.rotation.x+=(re-pe.rotation.x)*Xo(W?9:30,h),pe.position.y=3+(W||!N?0:gp(0,mp(De))*.42*D)});let ne=N?xp(An(g*2*qr+.6)):0,O=ne*.34*D+.05*An(y*2.1);n.position.y=O,n.rotation.set(N?.035*D*An(g*4*qr):0,0,.03*D*An(g*2*qr)),s.position.y=O*_p,s.rotation.set(n.rotation.x*.8,0,n.rotation.z*.8);let q=.55*An(y*.7)*gp(0,An(y*.23)),G=v!==null?v:-A*1.5+q;d+=(G-d)*Xo(4,h),x.x+=(-An(d)*2.6-x.x)*Xo(5,h),x.y+=((w?9:(I?6.6:8.3)+.35*An(g*4*qr)*D+.15*An(y*1.4))-x.y)*Xo(8,h),x.z=qo(I?-5.3:-4.9,-4.2,xp(An(d))),L&&(x.x*=1-L,x.y=qo(x.y,3.7,L),x.z=qo(x.z,-7.2,L),d*=1-L),c.position.copy(x);let J=w?.35:-.12+.1*An(g*4*qr+1)*D;return c.rotation.set(J,d*.9,.06*An(y*1.9)),M+=((w||m?.55+.2*An(y*14):.1+.05*An(y*2.4))-M)*Xo(14,h),f.rotation.x=-M,r[0].set(0,3.55,.1),r[3].copy(x),r[2].set(x.x+An(d)*1.9,x.y+.7*(1-L),x.z+mp(d)*2.2),r[1].set(x.x*.12,qo(I?5.9:6.6,3.7,L),-2.7),N&&!W&&Math.floor(g*2)!==F}}}var{sin:Bi,exp:Dv,max:Nv,min:Uv,PI:Fv}=Math;function yp(i,e,t){let n=ht({lump:.4,freq:.7,round:!0}),s={},r=(h,y,R=[0,0,0])=>{let A=new $e(i.get(h),n);return A.position.set(...R),A.frustumCulled=!1,y.add(A),A},o=(h,y,R=[0,0,0])=>{let A=new gt;return A.position.set(...R),A.visible=!1,y.add(A),s[h]={g:A,at:R,t:9},A};r("toySurf",o("surf",e)),r("toyDuck",o("duck",e)),r("toyTeddy",o("teddy",e)),r("toyHorns",o("horns",e)),r("toyPuss",o("cat",e)),r("toySunnies",o("sunnies",e)),r("toyGarland",o("flowers",t));let a=o("dog",t,[.5,1.07,1.72]),l=r("pup",a),c=r("pupHead",a,[0,.78,-.06]),f=r("pupTail",a,[0,.2,.33]);a.rotation.y=-.25;let p=o("flag",t,[-1,2.44,.14]);r("toyFlag",p);let u=o("balloons",t,[-1.08,1.5,2.5]);r("balloons",u);let x=o("pinwheel",t,[.96,2.44,.14]);r("pinStick",x);let g=r("pinWheel",x,[0,.9,.07]),M=o("rockets",t);r("toyRockets",M);let d=[-1.36,1.36].map(h=>r("flame",M,[h,1.18,2.1]));return{show(h){for(let{id:y}of Nn)s[y].g.visible=h.includes(y)},pop(h){let y=s[h];y.g.visible=!0,y.t=0},step(h,y,R,A,C){let w=Uv(1,R/9),m=.2+.8*w;for(let{id:v}of Nn){let L=s[v];if(L.t>1.2)continue;L.t+=h;let I=L.t>1.2?1:Nv(.01,1-Dv(-L.t*6)*Math.cos(L.t*15)*1);L.g.scale.setScalar(I),L.g.position.set(L.at[0],L.at[1]+(L.at[1]?0:(1-I)*1.5),L.at[2])}a.visible&&(c.rotation.set(.1*Bi(y*2.3),C*.8,.1*Bi(y*1.3)),f.rotation.z=.7*Bi(y*13),l.rotation.z=-A*.25,a.position.y=s.dog.at[1]+.03*Math.abs(Bi(y*9))*w),p.visible&&p.rotation.set(.1*m+.05*Bi(y*7),.35*Bi(y*6)*m,.07*Bi(y*5)-A*.4),u.visible&&u.rotation.set(.32*m+.08*Bi(y*2.7),0,.12*Bi(y*2.1)-A*.6+.12),x.visible&&(g.rotation.z-=h*(1.2+R*1.1)),M.visible&&d.forEach((v,L)=>{v.scale.set(1,1,.45+.75*w+.18*Bi(y*31+L*2)),v.rotation.z=Math.floor(y*12+L)*1.3%(Fv*2)})}}}var Mp="outback-treasure-hunt",Ch=()=>11+Math.floor(Math.random()*2),Ih=()=>21+Math.floor(Math.random()*14),Oe={coins:0,owned:[],looks:Th.map(i=>({...i})),ute:"teal",dry:4,mist:Ch(),ride:Ih(),won:[],toys:[],due:0},Ks=(i,e)=>Number.isInteger(i)&&i>=0&&i<e?i:0,Ov=(i,e)=>{i=i&&typeof i=="object"?i:{};let t=(n,s)=>Object.prototype.hasOwnProperty.call(s,i[n])?i[n]:e[n];return{hat:t("hat",ns),hair:t("hair",Vr),top:t("top",$s),legs:t("legs",Gr),skin:Ks(i.skin,Wr.length),tint:Ks(i.tint,Zs.length),dye:i.dye===void 0?e.dye:Ks(i.dye,Js.length)}};try{let i=JSON.parse(localStorage.getItem(Mp));if(i&&typeof i=="object"){let e=Number.isInteger(i.coins)&&i.coins>=0?i.coins:0;Oe.coins=e%Oi,Oe.due=Math.min(3,Ks(i.due,4)+Math.floor(e/Oi));let t=[...Xr,...fi].filter(s=>s.price).map(s=>s.id);Oe.owned=Array.isArray(i.owned)?t.filter(s=>i.owned.includes(s)):[],i.dry!==void 0&&(Oe.dry=Ks(i.dry,6)),Number.isInteger(i.mist)&&(Oe.mist=Ks(i.mist,13)),Number.isInteger(i.ride)&&(Oe.ride=Ks(i.ride,36));let n=s=>Array.isArray(s)?Nn.map(r=>r.id).filter(r=>s.includes(r)):[];Oe.won=n(i.won),Oe.toys=n(i.toys).filter(s=>Oe.won.includes(s)),Oe.looks=Th.map((s,r)=>Ov(Array.isArray(i.looks)?i.looks[r]:null,s)),fi.some(s=>s.id===i.ute&&(!s.price||Oe.owned.includes(s.id)))&&(Oe.ute=i.ute)}}catch{}var Tc=0,is=()=>{clearTimeout(Tc),Tc=0;try{localStorage.setItem(Mp,JSON.stringify(Oe))}catch{}},Yo=()=>{Tc||(Tc=setTimeout(is,1500))};addEventListener("pagehide",is);document.addEventListener("visibilitychange",()=>{document.hidden&&is()});var Bv=[.88,.604,.852,.8,.904,.768,.855,.788,.809,.843],Qs=(i,e)=>{let t=String(e);i.dataset.n!==t&&(i.dataset.n=t,i.setAttribute("aria-label",t),i.setAttribute("role","img"),i.replaceChildren(...[...t].map(n=>{let s=document.createElement("i"),r=Bv[n];return s.className="digit",s.style.backgroundPosition=`${n*100/9}% 0`,s.style.margin=`-.1em ${((r-1.2)/2).toFixed(3)}em`,s})))};var vn=i=>document.getElementById(i),{sin:yn,cos:Ac,PI:js,min:Rc,max:Sp,exp:wp,abs:bp}=Math,Ph=(i,e)=>1-wp(-i*e),Cc=["hat","hair","top","legs"],zv={hat:ns,hair:Vr,top:$s,legs:Gr};function Ep({kit:i,near:e,blob:t,shadowMap:n,ute:s,paint:r,toys:o,onDone:a,onCoins:l}){let c=new Fs,f=new gn(17,16/9,1,200),p=vn("builder"),u=new $e(new wn(2,2),new tn({depthWrite:!1,depthTest:!1,uniforms:{a:{value:1.78},uDent:pt.uDent},vertexShader:"varying vec2 p; void main(){ p = position.xy; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:`uniform float a; uniform sampler2D uDent; varying vec2 p; void main(){ vec2 q = vec2(p.x * a, p.y); vec4 t = texture2D(uDent, q * 0.42 + 0.2), s = texture2D(uDent, q * vec2(0.10, 0.25) + 0.6); // rolled flat and patted down by hand, paler where the light falls
      float d = length((p - vec2(-0.49, 0.05)) * vec2(a, 1.15)) + (s.a - 0.5) * 0.5; vec3 c = mix(vec3(0.99, 0.87, 0.62), vec3(0.94, 0.65, 0.40), smoothstep(0.1, 1.5, d)); c = mix(c, vec3(0.86, 0.50, 0.33), smoothstep(-0.55, -1.25, p.y + (s.z - 0.55) * 0.3) * 0.8);
      gl_FragColor = vec4(c * (1.0 + dot(vec2(0.5) - t.xy, vec2(-0.6, 0.8)) * 0.62 + (t.z - 0.55) * 0.20), 1.0); }`}));u.renderOrder=-10,u.frustumCulled=!1,c.add(u);let x=ht({lump:.4,freq:.7,round:!0}),g=Go(e,x),M=new $e(i.get("stand"),ht({lump:.4,freq:.4,round:!0}));c.add(g.root,M);let d=new wn(1,1);d.rotateX(-js/2);let h=new $e(d,Jn(t,.8));h.position.y=.012,h.renderOrder=-4,M.renderOrder=-8,c.add(h);let y=new go(3.7,40);y.rotateX(-js/2);{let V=y.attributes.position,de=Qi.ute;for(let le=0;le<V.count;le++)y.attributes.uv.setXY(le,(V.getX(le)/de+1)/8,1-(V.getZ(le)/de+1)/8)}let R=new $e(y,Jn(n,.8));R.renderOrder=-4,c.add(R);let A=new Y(0,-1,0),C=new Y,w=new an,m=new Y,v={on:!1,who:0,t:0,air:0,up:0,pop:9,party:0,home:null,look:null,before:null,ute:"teal",turn:0,box:!1,back:!1},L=(V,de)=>{let le=document.createElement("div");le.innerHTML=V;let Ie=le.firstElementChild;return de.appendChild(Ie),Ie},I=Cc.flatMap((V,de)=>[-1,1].map(le=>{let Ie=L(`<button class="arr r${de} ${le<0?"l":""}" aria-label="${le<0?"previous":"next"} ${V}"><img src="${p.dataset.arrow}" alt=""></button>`,p);return Ie.onclick=()=>re(V,le),Ie}));Cc.forEach((V,de)=>{let le=L(`<img class="what r${de}" src="${p.dataset[V]}" alt="">`,p);le.onclick=()=>re(V,1)});let D=Array.from({length:12},(V,de)=>{let le=L('<button class="tile"><i></i><span></span></button>',vn("shelf"));return le.onclick=()=>ae(de),le}),F=["skin","tint","dye"].map(V=>{let de=vn("pot-"+V);return de.onclick=()=>Ae(V),de}).map(V=>{let de=V.querySelector("canvas"),le=de.getContext("2d"),Ie=new Image,We="#fff",ze=()=>{if(!Ie.naturalWidth)return;let[Je,lt]=[de.width,de.height];le.globalCompositeOperation="source-over",le.clearRect(0,0,Je,lt),le.drawImage(Ie,0,0,Je,lt),le.globalCompositeOperation="multiply",le.fillStyle=We,le.fillRect(0,0,Je,lt),le.globalCompositeOperation="destination-in",le.drawImage(Ie,0,0,Je,lt)};return Ie.onload=ze,Ie.src=de.dataset.pot,Je=>{Je!==We&&(We=Je,ze())}}),z=[0,1,2].map(V=>{let de=vn("who"+V);return de.onclick=()=>{v.who!==V&&(G(),pe(V),Ms())},de});vn("done").onclick=()=>{G(),J(),a()},vn("buy").onclick=xe,vn("tabpaint").onclick=()=>W(!1),vn("tabtoys").onclick=()=>W(!0);let W=V=>{v.box!==V&&(G(),v.box=V,v.back=!1,Ms(),ye())},ne=V=>!V.price||Oe.owned.includes(V.id),O=V=>Xr.find(de=>de.id===V&&!ne(de)),q=()=>v.who===2?fi.find(V=>V.id===v.ute&&!ne(V)):v.look&&["hat","top","legs"].map(V=>O(v.look[V])).find(Boolean);function G(){if(v.who===2)q()&&(v.ute=Oe.ute),Oe.ute=v.ute,r.set(v.ute);else if(v.look){for(let V of["hat","top","legs"])O(v.look[V])&&(v.look[V]=v.before[V]);Oe.looks[v.who]=v.look}}let J=()=>is();function pe(V){v.who=V,v.ute=Oe.ute,v.back=!1,V<2?(v.look={...Oe.looks[V]},v.before={...v.look},g.wear(v.look)):v.look=null,g.root.visible=V<2,s.visible=V===2,v.pop=0,p.classList.toggle("car",V===2),z.forEach((de,le)=>de.classList.toggle("on",le===V)),ye()}function ye(){let V=v.who===2?fi:Xr,de=q(),le=v.who===2&&v.box;if(vn("tabpaint").classList.toggle("on",!v.box),vn("tabtoys").classList.toggle("on",v.box),D.forEach((Ie,We)=>{if(Ie.classList.toggle("toy",le),Ie.classList.toggle("shut",le&&!Oe.won.includes(Nn[We].id)),le){let{id:bt}=Nn[We],ct=Oe.won.includes(bt),yt=ct?We:12;Ie.firstChild.style.backgroundPosition=`${yt%7*100/6}% ${Math.floor(yt/7)*100}%, center`,Ie.classList.toggle("on",ct&&Oe.toys.includes(bt)),Ie.lastChild.textContent="",delete Ie.lastChild.dataset.n,Ie.setAttribute("aria-label",ct?bt:"a present still to win");return}let ze=V[We],Je=We+(v.who===2?12:0),lt=v.who===2?v.ute===ze.id:Cc.every(bt=>bt==="hair"||v.look[bt]===ze.wear[bt]);Ie.firstChild.style.backgroundPosition=`${Je%6*20}% ${Math.floor(Je/6)*100/3}%`,Ie.classList.toggle("on",lt),ne(ze)?(Ie.lastChild.textContent="",delete Ie.lastChild.dataset.n):Qs(Ie.lastChild,ze.price),Ie.setAttribute("aria-label",ze.id)}),v.look){let Ie=$s[v.look.top],We=_s[Object.keys(Ie.dye)[0]];[Wr[v.look.skin],Zs[v.look.tint],Js[v.look.dye]||We].forEach((ze,Je)=>F[Je](ze))}vn("buy").style.display=de?"":"none",de&&(Qs(vn("cost2"),de.price),vn("buy").classList.toggle("poor",Oe.coins<de.price)),Qs(vn("jar"),Oe.coins),vn("heap2").style.transform=`translateY(${(100-96*Rc(1,Oe.coins/Oi)**.9).toFixed(1)}%)`}let De=()=>{v.look?g.wear(v.look):r.set(v.ute),v.pop=0,ye()};function re(V,de){{let le=Object.keys(zv[V]).filter(We=>!O(We)),Ie=le.indexOf(v.look[V]);v.look[V]=le[(Ie+de+le.length)%le.length]}v.air=V==="hair"?4:0,ys(),De()}let Se=["dog","flag","balloons","pinwheel","rockets","flowers"];function ae(V){if(v.who===2&&v.box){let{id:de}=Nn[V];if(!Oe.won.includes(de)){es();let Ie=D[V];Ie.classList.remove("no"),Ie.offsetWidth,Ie.classList.add("no");return}let le=Oe.toys.indexOf(de);le<0?Oe.toys.push(de):Oe.toys.splice(le,1),o.show(Oe.toys),v.back=Se.includes(de),le<0?(o.pop(de),vc()):ys(),is(),v.pop=0,ye();return}if(v.who===2){let de=fi[V];if(v.ute===de.id&&!ne(de))return xe();v.ute=de.id}else{let de=Xr[V];if(!ne(de)&&Cc.every(le=>le==="hair"||v.look[le]===de.wear[le]))return xe();Object.assign(v.look,de.wear,{dye:V?0:v.look.dye})}v.air=0,zr(),De()}function Ae(V){let de={skin:Wr,tint:Zs,dye:Js}[V].length;v.air=V==="tint"?4:0,V==="tint"&&v.look.hair==="bald"?v.look.hair="short":v.look[V]=(v.look[V]+1)%de,zr(),De()}function xe(){let V=q();if(!V)return;let de=le=>{le.classList.remove("no"),le.offsetWidth,le.classList.add("no")};if(Oe.coins<V.price){Ho(),de(vn("buy")),de(vn("jar").parentNode);return}Oe.coins-=V.price,Oe.owned.push(V.id),l(),xc(Rc(8,V.price)),Ss(),v.party=2.2,v.pop=0,G(),is(),ye()}return{S:v,scene:c,camera:f,redress(){v.look&&g.wear(v.look)},open(V=0){v.on=!0,v.t=0,v.air=v.up=0,v.home=s.parent,c.add(s),s.position.set(0,0,0),s.rotation.set(0,0,0),s.scale.set(1,1,1);for(let de of s.children)de.position.z=0,de.rotation.x=0;document.body.classList.add("build"),pe(V)},close(){v.on=!1,v.home.add(s),s.visible=!0,document.body.classList.remove("build")},step(V){v.t+=V,v.pop+=V,v.party=Sp(0,v.party-V);let de=v.t,le=v.who===2,Ie=innerHeight,We=Rc(Ie/100,innerWidth/178),ze=le?8.4:3.3,Je=le?28.7:11.3;pt.uTime.value=de;let lt=v.pop<.55?yn(v.pop/.55*js):0,bt=v.pop<.9?.1*yn(v.pop*16)*wp(-v.pop*4):0;if(le)s.position.y=.22*lt+(v.party>0?.2*bp(yn(de*9)):0),s.scale.set(1-bt*.3,1+bt*.7,1-bt*.3),v.turn+=((v.back?1.75:0)-v.turn)*Ph(3.5,V),o.step(V,de,3,0,.6*yn(de*.8));else{let ot=Rc(1,v.pop/.75),Te=(1-(1-ot)*(1-ot))*js*2,zt=v.party>0;g.root.rotation.y=js+.35+.42*yn(de*.6)+(v.pop<.75?Te:0),g.root.position.y=.24*lt+(zt?.18*bp(yn(de*9)):0),g.root.scale.set(1-bt*.5,1+bt,1-bt*.5),g.head.rotation.set(0,.1*yn(de*.9),.05*yn(de*1.7)),g.legs.rotation.y=0,g.sway(de,3+4*lt),v.air=Sp(0,v.air-V),v.up+=((v.air>0?1:0)-v.up)*Ph(v.air>0?9:12,V),!v.air&&v.up<.02&&(v.up=0),g.air(v.up,de),g.arms.forEach((j,he)=>{let E=he?1:-1;zt||v.pop<.5?C.set(E*(.6+.2*yn(de*16)),1,.1):he&&de%9<1.6?C.set(.7+.3*yn(de*9),1,-.15):C.set(E*.62,-.8+.05*yn(de*2.2),-.05),w.setFromUnitVectors(A,C.normalize()),j.quaternion.slerp(w,Ph(12,V))})}let ct=le?3.75:.86;M.scale.set(ct,le?1.6:1,ct),h.scale.set(1.35,1,1.35),h.position.y=.014,h.visible=!le,R.visible=le,R.position.set(-Ln[0]*s.position.y*.6,.03,-Ln[2]*s.position.y*.6);let yt=le?js+.8+v.turn+(.55-.1*v.turn)*yn(de*.45):.35,Ct=43.5/100*ze,ut=le?.3:.12,Ye=Ac(yt),$t=le?yn(yt):-yn(yt),k=le?-yn(yt):yn(yt),b=Ac(yt),Ke=le?1.75:1.3;f.aspect=innerWidth/Ie,f.fov=2*Math.atan(ze/2*(Ie/(100*We))/Je)*180/js,f.near=Je*.7,f.far=Je*1.5,f.updateProjectionMatrix(),u.material.uniforms.a.value=f.aspect,m.set(Ye*Ct,Ke,$t*Ct),f.position.set(m.x+k*Je*Ac(ut),Ke+yn(ut)*Je,m.z+b*Je*Ac(ut)),f.lookAt(m)}}}var{min:rb,max:kv,sin:Zo,cos:Tp,random:ws}=Math,Hv=i=>i<0?0:i>1?1:i,Ic=i=>(i=Hv(i),i*i*(3-2*i)),ei=(...i)=>new Y(...i),Dh={uSunC:ei(.56,.52,.54),uSkyC:ei(.46,.48,.58),uGndC:ei(.36,.25,.22),uRimC:ei(.34,.33,.42),uFogC:Fo("#ad948f")},Vv={uSunC:ei(.5,.46,.45),uSkyC:ei(.6,.59,.62),uGndC:ei(.46,.39,.36),uRimC:ei(.4,.38,.4),uFogC:Fo("#dccdbb")},Gv=Object.fromEntries(Object.keys(Dh).map(i=>[i,i==="uFogC"?Fo(ph):pt[i].value.clone()])),Ap=40;function Lh(i,e,t){let n=Jt(i),s=new Mo;s.index=n.index,s.setAttribute("position",n.attributes.position),s.setAttribute("nrm",n.attributes.nrm),s.instanceCount=e;let r=new Float32Array(e*4),o=11;for(let l=0;l<r.length;l++)o=o*16807%2147483647,r[l]=l%4===3?((l-3)/4+.5)/e:o/2147483647;s.setAttribute("seed",new Bs(r,4));let a=new $e(s,new tn({uniforms:{uTime:pt.uTime,uL:pt.uL,uSunC:pt.uSunC,uSkyC:pt.uSkyC,uGndC:pt.uGndC,uFogC:pt.uFogC,uDent:pt.uDent,uBend:pt.uBend,uRain:{value:0}},vertexShader:`attribute vec4 seed, nrm; uniform float uTime, uRain; varying vec3 vN, vC; varying vec2 vT; varying float vF; ${hc}
      vec2 around(vec2 p){ return vec2(mod(p.x - cameraPosition.x, 40.0) - 20.0 + cameraPosition.x, mod(p.y - cameraPosition.z, ${Ap}.0) - 35.0 + cameraPosition.z); }
      mat2 turn(float a){ float c = cos(a), s = sin(a); return mat2(c, s, -s, c); }
      void main(){ vec3 w, N = nrm.xyz; ${t} vN = N; vT = (position.xy + position.zz * vec2(0.55, 0.45)) * 0.17 + seed.xz * 7.0; float shade = fract(seed.y * 23.0); vC = mix(vec3(0.055, 0.21, 0.44), vec3(0.13, 0.36, 0.58), shade); vF = smoothstep(60.0, 260.0, distance(w, cameraPosition)) * 0.44; w = bend(w); gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.0); }`,fragmentShader:`uniform sampler2D uDent; uniform vec3 uL, uSunC, uSkyC, uGndC, uFogC; varying vec3 vN, vC; varying vec2 vT; varying float vF;
      void main(){ vec4 t = texture2D(uDent, vT); vec3 N = normalize(normalize(vN) + vec3(0.5 - t.x, 0.5 - t.y, t.x - 0.5) * 1.5); vec3 sun = clamp(dot(N, uL) * vec3(0.74, 0.80, 0.83) + vec3(0.26, 0.20, 0.17), 0.0, 1.0);
      vec3 c = vC * (0.80 + 0.4 * t.z) * (uSunC * sun * 1.25 + mix(uGndC, uSkyC, N.y * 0.5 + 0.5) + 0.07); gl_FragColor = vec4(sqrt(mix(c, uFogC, vF)), 1.0); }`}));return a.frustumCulled=!1,a.visible=!1,a}function Rp({scene:i,M:e,world:t,camera:n}){let s=(O,q,G,J)=>`float big = fract(seed.x * 53.0); vec2 q = ${O===40?"around(seed.xz * 40.0)":`vec2(mod(seed.x * ${O}.0 - cameraPosition.x, ${O}.0) - ${O/2}.0 + cameraPosition.x, mod(seed.z * 120.0 - cameraPosition.z, 120.0) - 122.0 + cameraPosition.z)`}; float y = mod(seed.y * ${q}.0 - uTime * (14.0 + 5.0 * big), ${q}.0);
    float k = smoothstep(${G}, distance(q, cameraPosition.xz)) * step(seed.w, uRain) * (0.75 + 0.5 * big) * ${J}; vec3 p = position * vec3(0.15, 0.22 + 0.12 * fract(seed.z * 17.0), 0.15);
    mat2 spin = turn(seed.y * 40.0), tip = turn(-0.16 + (fract(seed.y * 37.0) - 0.5) * 1.1); p.xz = spin * p.xz; N.xz = spin * N.xz; p.xy = tip * p.xy; N.xy = tip * N.xy; w = vec3(q.x + y * 0.16, y, q.y) + p * k;`,r=Lh(e.crumb,190,s(40,16,"2.5, 6.0","1.0")),o=Lh(e.crumbFar,460,s(120,30,"28.0, 40.0","2.2")),a=Lh(e.splat,90,`float t = uTime * 1.15 + seed.x * 7.0, id = floor(t), f = floor(fract(t) * 11.0) / 11.0; vec2 h = fract(sin(vec2(dot(vec2(id, seed.x), vec2(12.7, 311.7)), dot(vec2(id, seed.z), vec2(26.9, 183.3)))) * 4375.85), q = around(h * vec2(40.0, ${Ap}.0));
    float on = step(seed.w, uRain) * smoothstep(3.0, 6.0, distance(q, cameraPosition.xz)), out1 = f < 0.05 ? 0.45 : f < 0.14 ? 0.85 : 1.0, k = on * out1 * (1.0 - smoothstep(0.40, 0.88, f)) * (0.20 + 0.13 * fract(seed.y * 91.0)); float tall = f < 0.05 ? 2.6 : f < 0.14 ? 1.3 : 0.8;
    mat2 spin = turn(h.x * 40.0); vec3 p = position; p.xz = spin * p.xz; N.xz = spin * N.xz; w = vec3(q.x, 0.02, q.y) + vec3(p.x, p.y * tall, p.z) * k;`),l=new gt,c=ht({backdrop:!0,up:!0,round:!0,lump:.7,freq:.05,haze:.12,tint:[.33,.345,.43],glow:.03}),f=[],p=7,u=()=>(p=p*16807%2147483647)/2147483647;for(let[O,q,G,J]of[[215,33,1.75,.15],[170,32.5,1.6,.17],[128,31,1.35,.2]])for(let pe=-1.75+u()*.1;pe<1.75;pe+=J*(.85+.3*u())){let ye=O+u()*14,De=q+(u()-.5)*5;f.push({m:e[u()<.5?"cloud1Far":"cloud2Far"],x:Zo(pe)*ye,y:De,z:-Tp(pe)*ye,s:G*(.85+.4*u()),r:-pe+(u()-.5)*.5,tint:.8+u()*.2})}let x=new $e(Jt(Li(f)),c);x.frustumCulled=!1;let g={uDown:{value:0}},M=["bolt1","bolt2"].map(O=>new $e(Jt(e[O]),new tn({uniforms:g,vertexShader:"attribute vec4 nrm; varying vec3 vN; varying float vH; void main(){ vH = position.y; vN = normalize(mat3(modelViewMatrix) * nrm.xyz); vec4 p = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * p; }",fragmentShader:"uniform float uDown; varying vec3 vN; varying float vH; void main(){ if (vH < 1.0 - uDown) discard; vec3 N = normalize(vN); float l = clamp(dot(N, vec3(-0.55, 0.45, 0.70)) * 0.75 + 0.25, 0.0, 1.0); gl_FragColor = vec4(mix(vec3(0.93, 0.58, 0.16), vec3(1.0, 0.93, 0.56), l), 1.0); }"}))),d=[r,o,a],h=new gt;h.add(...M),h.visible=!1,l.add(x,h),l.visible=!1,i.add(...d,l);for(let O of M)O.frustumCulled=!1;M.forEach(O=>{O.renderOrder=-8.4}),x.renderOrder=-8.3,a.renderOrder=-2,r.renderOrder=o.renderOrder=8;let y=12,R=6,A=ht({up:!0,round:!0,lump:.6,freq:.1,tint:[.98,.95,.94],glow:.16}),C=new Yi(Jt(e.cloud1Far),A,y);C.frustumCulled=!1,C.visible=!1,i.add(C);let w=new It,m=ei(),v=ei(),L=new an,I=ei(0,1,0),D=(O,q)=>{let G=Zo(O*127.1+q*311.7)*43758.5;return G-Math.floor(G)},N=O=>{let q=Math.floor(-n.position.z/R)-1;for(let G=0;G<y;G++){let J=q+G,pe=(J%80+80)%80,ye=J%2?1:-1,De=J*R,re=ye*(11+9*D(pe,1))+1.8*Zo(O*.16+pe),Se=.22+.13*D(pe,2);C.setMatrixAt(G,w.compose(m.set(Ht(De)+re,Se*3.1+.2*Zo(O*.3+pe*2),-De),L.setFromAxisAngle(I,D(pe,3)*6.28),v.set(Se*1.15,Se*1.45,Se*1.5)))}C.instanceMatrix.needsUpdate=!0},F=ei(),z={kind:"sun",cloud:0,wet:0,mist:0,next:0,flash:9,boom:0},W=(O,q,G,J=0)=>{for(let De in Dh)pt[De].value.lerpVectors(Gv[De],Dh[De],O),J&&pt[De].value.lerp(Vv[De],J);pt.uMist.value=J,pt.uSkyC.value.addScalar(q*.3),pt.uSunC.value.addScalar(q*.16),pt.uStorm.value=O,pt.uFlash.value=q,pt.uShade.value=(1-.55*O)*(1-.45*J),pt.uWet.value=G,c.uniforms.uGlow.value=.03+.22*q;let pe=1-.3*G;t.ground.uniforms.uTint.value.set(pe,pe*.99,1-.24*G);let ye=1-.5*O;t.clouds.uniforms.uTint.value.set(ye,ye,ye*1.04)},ne=O=>{z.kind=O,z.mist=O==="fog"?1:0,z.wet=O==="rain"||O==="storm"?1:0,z.cloud=z.wet?O==="storm"?1:.78:0,z.next=3,z.flash=9,z.boom=0,t.rainy(z.wet>0),t.foggy(z.mist>0)};return{S:z,plan(O,q){if(!O)return ne("sun");let G=ye=>Oe[ye]>0?(Oe[ye]--,!1):!q,J=G("dry");G("mist")?(Oe.mist=Ch(),ne("fog")):J?(Oe.dry=ws()<.5?4:5,ne(ws()<.55?"rain":"storm")):ne("sun"),Yo()},force:ne,clear(){W(0,0,0),Br(0)},step(O){if(z.flash+=O,z.kind==="storm"&&(z.next-=O)<=0){z.next=8+ws()*7,z.flash=0,z.boom=.9+ws()*.9,n.getWorldDirection(F);let ye=Math.atan2(F.x,-F.z)+(ws()-.5)*.75,De=36,re=176,Se=De*(1.15+ws()*.3),ae=ws()<.5;h.position.set(Zo(ye)*re,-.075*re,-Tp(ye)*re),h.rotation.y=-ye,h.scale.set(ws()<.5?-Se:Se,De+.075*re-1,Se),M.forEach((Ae,xe)=>{Ae.visible=xe===0===ae})}z.boom>0&&(z.boom-=O)<=0&&Jf(.9);let q=z.flash,G=q<.12?Ic(q/.12):Math.exp(-(q-.12)*4.2);g.uDown.value=Ic(q/.13)*(q<.5?1.1:kv(0,1.1*(1-Ic((q-.5)/.3)))),W(Ic(z.cloud),q<2?G:0,z.wet,z.mist),C.visible=z.mist>0,z.mist&&N(pt.uTime.value);let J=z.wet>0,pe=z.kind==="storm"?1:J?.7:0;for(let ye of d)ye.visible=J,ye.material.uniforms.uRain.value=pe;Br(pe),l.visible=J,J&&l.position.set(n.position.x,0,n.position.z),h.visible=q<1.6},get wet(){return z.wet},get rain(){return r},showAll(O){for(let q of[...d,C,l,h,...M])q.visible=O}}}var et=i=>document.getElementById(i),Nh=i=>window.ASSETS&&window.ASSETS[i]||`${i}?v=${14}`,{min:un,max:Xn,abs:Bt,sin:vt,cos:Es,exp:Dc,atan2:Pc,floor:$o,PI:ti,hypot:Lc,random:Zt}=Math,Wt=(i,e,t)=>i<e?e:i>t?t:i,Kt=(i,e,t)=>i+(e-i)*t,pi=(i,e)=>1-Dc(-i*e),qn=(i=0,e=0,t=0)=>new Y(i,e,t);window.addEventListener("error",i=>{et("stats").textContent=`problem: ${i.message} \xB7 v${14}`});window.addEventListener("unhandledrejection",i=>{et("stats").textContent=`problem: ${i.reason&&i.reason.message||i.reason} \xB7 v${14}`});async function Wv(){let i=et("view"),e;try{e=new ac({canvas:i,antialias:!0,powerPreference:"high-performance",stencil:!1})}catch{et("loading").classList.add("no"),et("stats").textContent=`no 3D \xB7 v${14} \xB7 ${navigator.userAgent}`;return}e.outputColorSpace=Us,e.setPixelRatio(1),e.setClearColor(15771752,1);let t=new Fs,n=new gn(46,16/9,.5,700);pt.uTex.value=zf(),pt.uDent.value=kf(),pt.uBend.value=mh;let s=T=>new Promise((H,ue)=>new vo().load(Nh(T),H,void 0,()=>ue(new Error(T)))),[r,o,a]=await Promise.all([window.ASSETS?Uint8Array.from(atob(window.ASSETS["models.bin"].split(",")[1]),T=>T.charCodeAt(0)).buffer:fetch(Nh("models.bin")).then(T=>{if(!T.ok)throw new Error("models "+T.status);return T.arrayBuffer()}),s("shadows.png"),s("shadows2.png")]),l=gh(r),c={};for(let T of["coin","coinFar","puff"])c[T]=Jt(l[T]);let f=Ah(l);for(let T of["hatBush","hatCap","hatPink"])c[T]=f.get(T);let p=Zf(t,l,o),u=Rp({scene:t,M:l,world:p,camera:n}),x=ht({lump:.45,freq:.36,round:!0}),g=ht({lump:.4,freq:.7,round:!0}),M=new gt;M.name="ute",t.add(M);let d=fp(f,l),h=pp();h.set(Oe.ute);let y=[["panels","front"],["tray","back"]].map((T,H)=>{let ue=new gt,_e=new gt;return _e.add(new $e(d[T[0]],h.mats[H]),new $e(d[T[1]],x)),ue.add(_e),M.add(ue),{g:ue,shell:_e}}),R=y[1].shell,A=Ff.map(([T,H,ue],_e)=>{let Pe=new gt,je=new $e(f.get("wheel"),g);return Pe.position.set(T,H,ue),Pe.add(je),y[_e<2?0:1].g.add(Pe),{hub:Pe,w:je}}),C=null,w=!1,m={get:(T,H)=>(w&&C?C:f).get(T,H)},v=Go(m,g),{root:L,chest:I,head:D,arms:N}=v;L.position.set(...uc),R.add(L);let F=[.74,.7,.72],z=ht({lump:.4,freq:.7,round:!0,tint:F}),W=Go(f,z,{seated:!0}),ne=yp(f,y[0].shell,R),O=vp(f);M.add(O.root),ne.show(Oe.toys);let q,G=uc,J=!1,pe=T=>{J=T,y.forEach(H=>{H.g.visible=!T}),O.root.visible=T,G=T?Rh.mate:uc,(T?O.deck:R).add(L),(T?O.deck:y[0].shell).add(W.root),L.position.set(...G),W.root.position.set(...T?Rh.driver:[.44,.85,-.5]),W.root.scale.setScalar(T?1:.82),z.uniforms.uTint.value.set(...T?[1,1,1]:F),W.open=T,W.look&&W.wear(W.look)};pe(!1);let ye=T=>{if(T=T&&!!C,T!==w){w=T;for(let H of["hatBush","hatCap","hatPink"])c[H]=m.get(H);c.mine=Ec(m,Oe.looks[0]),v.wear(Oe.looks[0]),q=void 0}},De=()=>{c.mine=Ec(m,Oe.looks[0]),v.wear(Oe.looks[0]),W.wear(Oe.looks[1]),W.arms.forEach((H,ue)=>{let _e=ue?1:-1;H.quaternion.setFromUnitVectors(qn(0,-1,0),qn(-_e*.06,-.16,-1).normalize())}),h.set(Oe.ute),ne.show(Oe.toys);let T=fi.find(H=>H.id===Oe.ute);O.colour([1,3,5].map(H=>parseInt((T.id==="rainbow"?"#f07db0":T.c).slice(H,H+2),16))),q=void 0};De();let re=(()=>{let T=new wn(Qi.ute*2,Qi.ute*2);T.rotateX(-ti/2);let H=T.attributes.uv;for(let _e=0;_e<4;_e++)H.setXY(_e,H.getX(_e)/4,.75+H.getY(_e)/4);let ue=new $e(T,Jn(o,.66));return ue.position.y=.055,ue.renderOrder=-3,ue.material.depthTest=!1,ue.frustumCulled=!1,t.add(ue),ue})(),Se=(()=>{let T=Ur.ride,H=new wn(T*2,T*2),ue=Object.keys(Ur).indexOf("ride"),_e=H.attributes.uv;H.rotateX(-ti/2);for(let je=0;je<4;je++)_e.setXY(je,(ue%4+_e.getX(je))/4,(1-$o(ue/4)+_e.getY(je))/2);let Pe=new $e(H,Jn(a,.66));return Pe.position.y=.055,Pe.renderOrder=-3,Pe.material.depthTest=!1,Pe.frustumCulled=!1,Pe.visible=!1,t.add(Pe),Pe})(),ae=new $e(f.get("gift"),g);ae.visible=!1,M.add(ae);for(let T of[M])T.traverse(H=>{H.frustumCulled=!1});let Ae=10,xe=12,V=56,de=40,le=56,Ie=(T,H,ue)=>{let _e=new Yi(T,H,ue);return _e.frustumCulled=!1,_e.instanceMatrix.setUsage(Gu),t.add(_e),_e},We=Ie(c.coin,ht({lump:.5,freq:.62,glow:.07}),Ae+xe),ze=Ie(c.coinFar,We.material,Ae+xe),Je=Ie(c.puff,ht({tint:[.8,.29,.12],lump:.6,freq:.32,glow:.12}),V),lt=Ie(Jt(l.crumb),ht({tint:[.93,.5,.012],lump:.8,freq:.3,glow:.12}),de),bt=(()=>{let H=new Uint8Array(4096);for(let _e=0;_e<1024;_e++){let Pe=Lc(_e%32-15.5,$o(_e/32)-15.5)/15.5;H[_e*4]=255*Wt(1-Pe,0,1)**1.3*1,H[_e*4+3]=255}let ue=new ci(H,32,32);return ue.magFilter=ue.minFilter=en,ue.needsUpdate=!0,ue})(),ct=new wn(1,1);ct.rotateX(-ti/2);let yt=Ie(ct,Jn(bt,.7),Ae+xe);yt.position.y=.07,yt.renderOrder=-3,yt.material.depthTest=!1;let Ct=Ie(Jt(l.crumb),ht({tint:[.1,.31,.54],lump:.8,freq:.3,glow:.12}),le),ut=[],Ye=[],$t=[],k=[];for(let T=0;T<le;T++)k.push({t:9,life:1});for(let T=0;T<V;T++)Ye.push({t:9,life:1});for(let T=0;T<de;T++)$t.push({t:9,life:1});let b={stage:"go",run:20,hat:c.mine?"mine":null,lost:!1,y:0,vy:0,gap:0,shock:0,slowT:0,slowV:0,peek:0,dodge:1,wet:!1,plan:{hat:0,cut:1},tally:{},mode:"title",s:20,o:0,vo:0,skid:0,drift:0,speed:8,wheel:0,steer:0,yaw:0,lean:0,count:0,nextCoin:0,nextS:0,grab:0,party:0,view:0,time:0,camYaw:Ws(20),puffT:0,face:.5},Ke={x:0,y:0,seen:!1},ot={l:0,r:0},Te=1e6;function zt(T){if(T.fly=-1,T.big=1,T.drop=1,T.pay=-1,T.extra){T.s=Te;return}let H=b.nextCoin++,ue=b.mode==="drive"||b.mode==="both"&&H%2===0;T.i=H;let _e;if(b.mode!=="title")for(;;){if(_e=b.run+b.nextS-b.s,_e>Tn-26){T.s=Te;return}if(!(bs.find(je=>Bt(_e-je.at)<13)||Hr.find(je=>Bt(_e-je.at)<8)))break;b.nextS+=3}if(T.s=b.nextS,ue){T.o=3.4*vt(H*.95)+.9*vt(H*2.3),T.y=1.35,b.nextS+=b.mode==="both"?12:17;let Pe=Ys.find(je=>_e>je.at-30&&_e<je.at+10);Pe&&(T.o=-Pe.side*3.3)}else{let Pe=H%2?1:-1;T.o=Pe*(3.3+2.9*Bt(vt(H*1.7)))*(b.mode==="both"&&H%4===1?-1:1),T.y=1.9+1.7*Bt(vt(H*2.9+1)),b.nextS+=12}}function j(T){b.nextS=b.s+T,b.nextCoin=0,ut.length=0;for(let H=0;H<Ae+xe;H++){let ue={extra:H>=Ae,i:H,o:0,y:1.35};zt(ue),ut.push(ue)}}j(40);function he(T){b.paused=!1,b.mode=T,b.stage="go",document.body.className=T;let H=T!=="title",ue=b.next==="ride"||Oe.ride===0;b.rode=b.next==="ride",H&&!ue&&Oe.ride--,ue!==J&&pe(ue),b.riding=ue,b.gift&&(b.gift=null,ae.visible=!1),b.giftWait=2.5,et("prize").className="",we(),Object.assign(b,{s:H?0:20,run:H?0:20,o:0,vo:0,skid:0,drift:0,yaw:0,y:0,vy:0,gap:0,shock:0,slowT:0,peek:0,party:0,grab:0,hat:c.mine?"mine":null,lost:!1,view:H?1:0,speed:H?2:8,tally:{},plan:{hat:Zt()<.6?0:1,cut:Zt()<.4?0:1}}),b.camYaw=Ws(b.s),H&&b.next&&!ue?u.force(b.next):u.plan(H,ue),H&&(b.next=null,ve());for(let _e of[Ye,$t,k])for(let Pe of _e)Pe.t=9;kt&&kt.fresh(),U.price(0),_(Oe.coins,!0),j(34),Un.fresh(),Ke.x=0,Ke.seen=!1,fe=null,M.visible=!0}let E=(T,H)=>{T.style.transform=`translateY(${(100-96*un(1,H/Oi)**.9).toFixed(1)}%)`},_=(T,H)=>{b.count=Oe.coins=T,H||Yo(),b.gift&&b.gift.t<1.3&&(T=Oi),Qs(et("count"),T),E(et("heap"),T),E(et("heap2"),Oe.coins);let ue=et("counter");ue.classList.remove("bump"),ue.offsetWidth,T&&!H&&ue.classList.add("bump")},U={mateHead(T,H){D.updateWorldMatrix(!0,!1),T.set(0,H?0:.3,0).applyMatrix4(D.matrixWorld)},slow(T,H){b.slowV=T,b.slowT=H},hop(T){b.vy=T,b.y=Xn(b.y,.01)},party(T){b.party=T},count(T){b.tally[T]=(b.tally[T]||0)+1},price(T){et("price").style.display=T?"":"none",Qs(et("cost"),T)},spill(){let T=un(5,b.count);if(!T){Ho();return}let H=0;U.mateHead(gi);for(let ue of ut){if(H>=T)break;!ue.extra||ue.s!==Te||ue.pay>=0||(Object.assign(ue,{s:b.s+14+H*5,o:Wt(b.o*.5+(H%2?1:-1)*(.6+Zt()*2.4),-4,4),y:1.35,drop:0,wait:H*.05,from:gi.clone()}),H++)}_(b.count-H),Ho(),ep(H)},pay(T,H){let ue=0;U.mateHead(gi);for(let _e of ut){if(ue>=T)break;!_e.extra||_e.s!==Te||_e.pay>=0||(Object.assign(_e,{pay:0,wait:ue*.11,from:gi.clone(),to:H.clone()}),ue++)}_(b.count-T)},puffs(T,H){for(let ue of Ye){if(!H)break;if(ue.t<ue.life)continue;H--;let _e=Zt()*6.283;Object.assign(ue,{t:0,life:.7+Zt()*.4,x:T.x+Es(_e)*.4,y:.25,z:T.z+vt(_e)*.4,vx:Es(_e)*3,vy:.8+Zt(),vz:vt(_e)*3,size:.45+Zt()*.4,r:Zt()*6})}},drops(T,H,ue,_e){for(let Pe of k){if(!H)break;if(Pe.t<Pe.life)continue;H--;let je=Zt()*6.283,at=.4+Zt()*.6;Object.assign(Pe,{t:0,life:_e?.45:.8,x:T.x,y:T.y,z:T.z,vx:Es(je)*ue*at,vz:vt(je)*ue*at,vy:(_e?1.6:3)+Zt()*ue,size:(_e?.1:.16)+Zt()*.14})}},burst:(...T)=>te(...T)};function ce(T,H){T.fly>=0||T.drop<1||(T.fly=0,T.from=qn(Ht(T.s)+T.o,T.y,-T.s),b.grab=.45,b.target=T,H||ys())}function se(){let T=Nn.map(ue=>ue.id).filter(ue=>!Oe.won.includes(ue)),H=T.length?T[0]:Nn[$o(Zt()*Nn.length)].id;T.length&&Oe.won.push(H),Oe.toys.includes(H)||Oe.toys.push(H),b.gift={id:H,t:0},_(Xn(0,b.count-Oi),!0),is(),sp(),et("counter").classList.add("full")}function X(T,H){!b.gift&&b.stage==="go"&&b.mode!=="title"&&Oe.due>0&&(b.giftWait-=T)<0&&(Oe.due--,b.giftWait=7,se());let ue=b.gift;if(!ue)return;let _e=ue.t;ue.t+=T;let Pe=ue.t,je=J?5.6:3.7,at=Fe=>_e<Fe&&Pe>=Fe;if(at(1.3)&&(et("counter").classList.remove("full"),_(b.count,!0),U.party(3.2)),ae.visible=Pe>1&&Pe<2.5,ae.visible){let Fe=un(1,(Pe-1)/.45),st=Xn(0,Pe-1.45),At=.22*Dc(-st*6)*Es(st*24)*(Pe>1.45?1:0),qe=Pe>2.25?1+(Pe-2.25)*1.6:1;ae.position.set(0,Kt(je+7,je,Fe*Fe),.6),ae.scale.set(qe*(1+At*.6),qe*(1-At),qe*(1+At*.6)),ae.rotation.set(0,.5,Pe>1.6?.13*vt((Pe-1.6)*34)*un(1,(Pe-1.6)*2):0)}if(at(1.45)&&es(),at(2.5)){ae.getWorldPosition(gi),U.burst(gi.clone(),40,8),rp(),Ss(),ne.show(Oe.toys),ne.pop(ue.id);let Fe=Nn.findIndex(st=>st.id===ue.id);et("prize").firstElementChild.style.backgroundPosition=`${Fe%7*100/6}% ${$o(Fe/7)*100}%`,et("prize").className="on"}at(2.7)&&vc(),Pe>5.4&&(et("prize").className="",b.gift=null)}function Q(T,H){_(b.count+1),gc(b.count-1),te(H,7,3),b.count>=Oi&&!b.gift?se():b.count%10===0&&(b.party=2.2,Ss(),te(H,26,6)),zt(T)}function te(T,H,ue){for(let _e of $t){if(!H)break;if(_e.t<_e.life)continue;H--;let Pe=Zt()*6.283,je=Zt();_e.t=0,_e.life=.6+Zt()*.5,_e.x=T.x,_e.y=T.y,_e.z=T.z,_e.vx=Es(Pe)*ue*je,_e.vz=vt(Pe)*ue*je-b.speed*.8,_e.vy=2+Zt()*ue,_e.size=.12+Zt()*.14}}let ie=()=>{let T=null,H=1,ue=qn(),_e=n.aspect;for(let Pe of ut){if(Pe.fly>=0||Pe.drop<1||Pe.s-b.s>(u.S.mist?40:62)||(ue.set(Ht(Pe.s)+Pe.o,Pe.y-Vf(Ht(Pe.s)+Pe.o,-Pe.s,n.position),-Pe.s).project(n),ue.z>1||Bt(ue.x)>1.1))continue;let at=Lc(n.position.x-Ht(Pe.s)-Pe.o,n.position.z+Pe.s),Fe=.6/(at*.4245),st=Lc((ue.x-Ke.x)*_e,ue.y-Ke.y)/Xn(.17,Fe*1.7);st<H&&(H=st,T=Pe)}return T},fe=null,Re="remote",P=T=>{Re="remote",Ke.x=T.clientX/innerWidth*2-1,Ke.y=1-T.clientY/innerHeight*2,Ke.seen=Ke.steer=!0,ot.l=ot.r=0},oe=window.PointerEvent?"pointer":"mouse";addEventListener(oe+"move",P,{passive:!0}),addEventListener(oe+"down",T=>{if(P(T),Or(),Nt.S.on||b.paused||T.target.closest&&T.target.closest("button")||kt.press(!0)||b.mode!=="collect"&&b.mode!=="both")return;let H=ie();H?ce(H):(es(),b.grab=.25,b.target=null)});let me="",ve=()=>{et("about").textContent=b.next?`next drive: ${{fog:"fog",rain:"rain",storm:"thunderstorm",ride:"dinosaur ride"}[b.next]}`:me};et("corner").onclick=()=>{if(b.mode!=="title"||Ee)return;let T=[null,"fog","rain","storm","ride"];b.next=T[(T.indexOf(b.next||null)+1)%T.length],Or(),Ms(),ve();let H=b.next==="ride"||Oe.ride===0;H!==J&&(pe(H),b.riding=H)};let we=()=>{let T=b.mode!=="title"&&Ze.on;et("tip").className=T?"on":"",b.tip=T?8:0},Ee=!1,Be=T=>{Ee||(Ee=!0,Or(),Ms(),T!=="title"&&ge(),et("wipe").className="on",setTimeout(()=>{typeof T=="function"?T():he(T),setTimeout(()=>{et("wipe").className="",Ee=!1},90)},230))},ge=()=>{try{if(!document.fullscreenElement){let T=document.documentElement.requestFullscreen();T&&T.catch(()=>{})}}catch{}};et("drive").onclick=()=>Be("drive"),et("collect").onclick=()=>Be("collect"),et("both").onclick=()=>Be("both"),et("build").onclick=et("me").onclick=()=>Be(()=>Nt.open(b.mode==="drive"?1:0)),et("home").onclick=et("home2").onclick=()=>Be("title"),et("again").onclick=()=>Be(b.mode),et("pads").onclick=()=>{Or(),Ms(),setTimeout(()=>{location.href=`pads.html?v=${14}`},150)};let nt={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]},Me=()=>Nt.S.on||b.paused||b.mode==="title"||b.stage==="end",be=T=>{T===!!b.paused||T&&(Ee||Nt.S.on||b.mode==="title"||b.stage==="end")||(b.paused=T,document.body.classList.toggle("paused",T),T?(ko(!1,0),Br(0),ot.l=ot.r=0):(Ke.seen=!1,document.activeElement&&document.activeElement.blur()),Ms())};et("onward").onclick=()=>be(!1),et("home3").onclick=()=>Be("title"),et("halt").onclick=()=>be(!0),et("me3").onclick=et("me").onclick,addEventListener("keydown",T=>{let H=nt[T.key];if(T.key==="Enter"&&!Me()&&!(document.activeElement&&document.activeElement.closest("button"))&&!T.repeat){T.preventDefault(),kt.press(!1);return}if(H){if(T.preventDefault(),Me()){Re="pad",T.repeat||Ge(...H);return}H[0]&&(H[0]<0?ot.l=1:ot.r=1,T.repeat||kt.pick(H[0]))}});function Ge(T,H){let ue=document.activeElement,_e=[...document.querySelectorAll("button")].filter(At=>At.offsetWidth&&getComputedStyle(At).visibility!=="hidden"),Pe=At=>{let qe=At.getBoundingClientRect();return[qe.left+qe.width/2,qe.top+qe.height/2]};if(!_e.includes(ue)){(Nt.S.on?et("shelf").firstChild:b.paused?et("onward"):b.stage==="end"?et("again"):T>0?et("collect"):et("drive")).focus({focusVisible:!0});return}let[je,at]=Pe(ue),Fe=null,st=1e9;for(let At of _e){if(At===ue)continue;let[qe,ft]=Pe(At),nn=(qe-je)*T+(ft-at)*H,ni=Bt((qe-je)*H)+Bt((ft-at)*T);if(nn<8||ni>nn*2.2)continue;let xi=nn+ni*1.8;xi<st&&(st=xi,Fe=At)}Fe&&(Fe.focus({focusVisible:!0}),ys())}let Ze={x:0,tilt:0,on:!1,down:!1,side:0,wait:0,back:!1,again:0},Rn=()=>{let T=document.activeElement&&document.activeElement.closest("button");return T&&T.offsetWidth&&getComputedStyle(T).visibility!=="hidden"?T:null},tr=!1,nr=()=>{let T=Re==="pad"&&Me();if(T!==tr&&(tr=T,document.documentElement.classList.toggle("steer",T)),T&&!Ee&&!Rn()){let H=Nt.S.on?et("shelf").firstChild:b.paused?et("onward"):b.stage==="end"?et("again"):et("drive");H&&H.focus({focusVisible:!0})}};function Yr(T){if(nr(),(Ze.wait-=T)>0)return;let H=null,ue=0,_e=0,Pe=!1,je=!1;try{for(let qe of navigator.getGamepads?navigator.getGamepads():[])if(qe&&qe.connected&&qe.axes.length>1&&qe.buttons.length){let ft=xi=>!!(qe.buttons[xi]&&qe.buttons[xi].pressed),nn=(ft(15)?1:0)-(ft(14)?1:0)||qe.axes[0],ni=(ft(13)?1:0)-(ft(12)?1:0)||qe.axes[1];H=qe,Bt(nn)>Bt(ue)&&(ue=nn),Bt(ni)>Bt(_e)&&(_e=ni),Pe=Pe||ft(0)||ft(1)||ft(2)||ft(3),je=je||ft(8)||ft(9)||ft(16)||ft(17)||ft(4)&&ft(5)}}catch{H=null}if(!!H!==Ze.on&&(Ze.on=!!H,document.documentElement.classList.toggle("pad",Ze.on),we()),!H){Ze.wait=.5,Ze.x=0;return}let at=Re==="pad";(Pe||je||Bt(ue)>.5||Bt(_e)>.5)&&(Re="pad"),Ze.x=Bt(ue)<.15?0:(ue-.15*Math.sign(ue))/.85;let Fe=Bt(_e)>Bt(ue)&&Bt(_e)>.6?Math.sign(_e):0,st=Fe?0:ue>.6?1:ue<-.6?-1:0,At=(st||Fe)&&(st!==Ze.side||Fe!==Ze.tilt);if(At?Ze.again=.45:(st||Fe)&&Me()&&(Ze.again-=T)<=0&&(Ze.again=.17,At=!0),At&&(Me()?at&&Rn()&&Ge(st,Fe):st&&b.stage!=="go"&&kt.pick(st)),Ze.side=st,Ze.tilt=Fe,Pe&&!Ze.down)if(Or(),Me()){let qe=Rn();qe&&tr&&qe.click()}else kt.press(!1);Ze.down=Pe,je&&!Ze.back&&(Nt.S.on?et("done").click():b.stage==="end"?Be("title"):be(!b.paused)),Ze.back=je,nr()}addEventListener("keyup",T=>{T.key==="ArrowLeft"&&(ot.l=0),T.key==="ArrowRight"&&(ot.r=0)}),addEventListener("contextmenu",T=>T.preventDefault());let Ts=[720,810,900,1080],Jo=[24,25,30,48,50,60,72,75,90,100,120,144,165],mi=+new URLSearchParams(location.search).get("q")||0,ss=!1,Un={size:Ts.length-1,good:0,need:4,wait:30,hold:0,slow:0,sum:0,trial:null,n:0,t0:0,last:0,low:0,skip:2,fps:0,hz:60,work:0,gaps:[],fresh(){this.low=0,this.skip=2,this.slow=this.sum=0,this.trial&&(this.size=this.trial.from,this.trial=null,zi())},to(T){this.size=T,this.slow=this.sum=this.good=0,this.skip=1,zi()},tick(T,H=0){if(!this.t0){this.t0=this.last=T;return}this.gaps.push(T-this.last),this.last=T,this.work+=H,this.n++;let ue=T-this.t0;if(ue<1e3)return;this.fps=this.n*1e3/ue;let _e=this.work/this.n,Pe=this.gaps.sort((Fe,st)=>Fe-st),je=1e3/Pe[$o(Pe.length*.25)],at=Jo.find(Fe=>Bt(Fe-je)<Fe*.03);this.hz=at||Math.round(je),this.n=0,this.t0=T,this.work=0,this.gaps.length=0,this.skip>0?this.skip--:((!this.low||this.fps<this.low)&&(this.low=this.fps),!mi&&!ss&&this.judge(this.fps)),et("stats").textContent=`${Math.round(this.fps)} fps${this.low?` \xB7 lowest ${Math.round(this.low)}`:""} \xB7 ${i.height}p \xB7 screen ${this.hz} \xB7 work ${_e.toFixed(1)} \xB7 v${14}`},judge(T){this.hold--;let H=this.hz>=48&&this.hz<60?this.hz:60;if(this.trial){let ue=this.trial;if(ue.sum+=T,++ue.n<2)return;this.trial=null,ue.sum/2>ue.before+2.5?(this.need=un(90,this.need*4),this.good=0):(this.hold=this.wait,this.wait=un(600,this.wait*4),this.to(ue.from))}else T<H*.9?(this.good=0,this.sum+=T,++this.slow>=2&&this.size>0&&this.hold<=0&&(this.trial={from:this.size,before:this.sum/this.slow,n:0,sum:0},this.to(Xn(0,this.size-(this.size===Ts.length-1?2:1))))):(this.slow=this.sum=0,T>H*.95&&++this.good>=this.need&&this.size<Ts.length-1&&this.to(this.size+1))}};function zi(){let T=innerWidth/innerHeight,H=Math.round(innerHeight*(devicePixelRatio||1)),ue=mi||un(ss?1440:Ts[Un.size],H);e.setSize(Math.round(ue*T),ue,!1),n.aspect=T,n.fov=T<1.4?62:46,n.updateProjectionMatrix()}addEventListener("resize",zi),zi(),document.addEventListener("visibilitychange",()=>{$f(document.hidden),Un.n=0,Un.t0=0,Un.work=0,Un.gaps.length=0,Un.skip=2});let Nt=Ep({kit:f,near:{get:(T,H)=>(C||f).get(T,H)},blob:bt,shadowMap:o,ute:M,paint:h,toys:ne,onCoins:()=>_(Oe.coins,!0),onDone:()=>Be(()=>{let T=Nt.S.hatWas,H=Oe.looks[0];Nt.close(),ss=!1,Mn&&(Mn.dispose(),Mn=null),Un.fresh(),zi(),De();let ue=H.hat+H.dye;((b.mode==="title"||!b.lost)&&(b.hat==="mine"||!b.hat)||ue!==T)&&(b.hat=c.mine?"mine":null,b.lost=!1,kt.skipShop()),_(Oe.coins,!0),J!==b.riding&&pe(b.riding),b.paused&&(He(1e-4),ko(!1,0),Br(0)),Ke.seen=!1,ot.l=ot.r=0,dt=performance.now()})}),Mn=null,ki=new $e(new wn(2,2),new tn({depthTest:!1,depthWrite:!1,uniforms:{map:{value:null}},vertexShader:"varying vec2 p; void main(){ p = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:"uniform sampler2D map; varying vec2 p; void main(){ gl_FragColor = vec4(texture2D(map, p).rgb, 1.0); }"}));ki.frustumCulled=!1,Nt.paint=()=>{let T=i.width,H=i.height;Mn?(Mn.width!==T||Mn.height!==H)&&Mn.setSize(T,H):(Mn=new In(T,H,{samples:4,minFilter:Vt,magFilter:Vt}),e.properties.get(Mn).__useRenderToTexture=!1),e.setRenderTarget(Mn),e.render(Nt.scene,Nt.camera),e.setRenderTarget(null),ki.material.uniforms.map.value=Mn.texture,e.render(ki,Nt.camera)};let Ko=Nt.open;Nt.open=T=>{Nt.S.hatWas=Oe.looks[0].hat+Oe.looks[0].dye,ko(!1,0),u.clear(),J&&pe(!1),Se.visible=!1,Ko(T),ss=!0,Un.fresh(),zi()};let kt=dp({scene:t,M:l,geo:c,bigShadow:a,blob:bt,G:b,ptr:Ke,camera:n,act:U}),Qo=new It,Nc=new an,jo=new an,Uc=new $n,gi=qn(),S=qn(),B=qn(),ee=qn(),Z=qn(0,-1,0),$=qn(),Le=qn(),ke=qn(),Ce=qn(),Ne=(T,H,ue,_e,Pe,je,at,Fe,st=0,At=0,qe=0)=>{T.setMatrixAt(H,Qo.compose(gi.set(ue,_e,Pe),Nc.setFromEuler(Uc.set(st,At,qe)),S.set(je,at,Fe)))},Xe=T=>(T=Wt(T,0,1),T*T*(3-2*T)),Qe=T=>{let H=Wt((T-.6)/.2,0,1),ue=vt(H*ti);return{along:Xe(T/.46),y:T<.3?5.7*vt(T/.3*ti/2):T<.6?Kt(5.7,2.3,((T-.3)/.3)**2):T<.8?2.3+.1*vt(H*38)*ue:Kt(2.3,-5.2,((T-.8)/.2)**2),pitch:T<.14?.5*Xe(T/.14):Kt(.5,-ti/2,Xe((T-.14)/.38)),roll:.13*vt(H*32)*ue}},_t=.5;function He(T){b.time+=T,pt.uTime.value=b.time,Yr(T);let H=b.mode!=="title",ue=b.mode==="drive"||b.mode==="both",_e=kt.leap(),Pe=b.mode==="drive"?13:b.mode==="both"?10:b.mode==="collect"?8.5:8;b.slowT=Xn(0,b.slowT-T),b.shock=Xn(0,b.shock-T),b.wet&&(Pe=un(Pe,8.5)),b.slowT>0&&(Pe=un(Pe,b.slowV));let je=Pe;H&&(Pe=kt.speed(Pe)),b.speed+=(Pe-b.speed)*pi(b.slowT>0||Pe<je?7:1.7,T),Pe===0&&b.speed<.05&&(b.speed=0),_e>=0&&(b.speed=0);let at=_e>=0?Qe(_e):null;at?b.from||(b.from={o:b.o,run:b.run}):b.from=null,at&&(b.vo=0,b.o=Kt(b.from.o,0,at.along));let Fe=1.2*vt(b.time*.5),st=null;ue&&(b.mode==="drive"&&(ot.l||ot.r)&&b.stage==="go"&&(Ke.x=Wt(Ke.x+(ot.r-ot.l)*T*1.4,-.75,.75),Ke.seen=!0),Ze.x?(st=Math.sign(Ze.x)*Math.pow(Bt(Ze.x),1.4),Fe=b.o+st*3,Ke.steer=!1):b.mode==="drive"&&Ke.seen&&Ke.steer!==!1?Fe=Ke.x*n.aspect*.4245*10.5/(1-_t):(Fe=Ze.on?b.o:0,Ze.on&&(st=0)),Fe=Wt(Fe,-kt.edge(-1),kt.edge(1)));let At=Fe;H&&(Fe=kt.drift(Fe));let qe=ue&&b.stage==="go"&&Fe===At,ft=Math.sign(b.vo),nn=H&&qe?u.wet:0,ni=ft&&b.o*ft>kt.edge(ft)-.6?1:1-.62*nn,xi;if(qe&&st!==null){let K=Wt(st*6.5,(-kt.edge(-1)-b.o)*3,(kt.edge(1)-b.o)*3);xi=(K-b.vo)*(Bt(K)<Bt(b.vo)?8:5)*ni,b.skid=K-b.vo}else{let K=qe?4.4:ue&&b.stage==="go"?6.5:2.4,mt=(Fe-b.o)*K/2;xi=((qe?Wt(mt,-7.5,7.5):mt)-b.vo)*2*K*ni,b.skid=Wt(mt,-7.5,7.5)-b.vo}if(b.drift+=(Wt(b.skid*.055,-.26,.26)*nn-b.drift)*pi(6,T),b.vo=Wt(b.vo+xi*T,-11,11),b.stage==="go"||_e>=0?b.o+=b.vo*T:b.vo=0,b.s+=b.speed*T,b.run+=b.speed*T,b.s>Pt){b.s-=Pt,H||(b.run-=Pt),b.nextS-=Pt;for(let K of ut)K.s!==Te&&(K.s-=Pt),K.from&&(K.from.z+=Pt);for(let K of[Ye,$t,k])for(let mt of K)mt.z+=Pt}(b.y>0||b.vy>0)&&(b.vy-=17*T,b.y+=b.vy*T,b.y<=0&&(b.y=0,b.vy<-2.4?(b.vy*=-.38,b.y=.01,es(),Bt(b.o)<Gt&&!b.wet&&U.puffs(Ce.set(Ht(b.s)+b.o,0,-b.s+1),5)):b.vy=0));let Uh=Ws(b.s),$r=Ht(b.s)+b.o,As=-b.s,Cp=Pc(Uh*Xn(b.speed,1)+b.vo,Xn(b.speed,1));b.yaw+=(Cp-b.yaw)*pi(16,T),b.steer+=(Wt((Fe-b.o)*.16+(Ws(b.s+6)-Uh)*1.2,-.55,.55)-b.steer)*pi(18,T),b.lean+=(Wt(-xi*.0016,-.09,.09)-b.lean)*pi(9,T);let Fh=Bt(b.o)<Gt-.6,Fc=Fh?.012:.03,Qt=b.time,ea=at?at.y:b.y,Oc=at?As-at.along*(Tn-1.5-b.from.run):As,Bc=at?Kt($r,Ht(b.s+Tn-b.run),at.along):$r;M.visible=_e<1;let ta=(-b.yaw-b.drift)*(at?1-at.along:1);M.position.set(Bc,ea,Oc),at?M.rotation.set(at.pitch,ta,at.roll,"YXZ"):M.rotation.set(Wt(b.vy*.02,-.12,.12),ta,0,"YXZ"),re.position.set(Bc-Ln[0]*ea*.6,.055,Oc-Ln[2]*ea*.6),re.rotation.y=Se.rotation.y=ta,Se.position.copy(re.position),re.visible=_e<.36&&!J,Se.visible=_e<.36&&J;let zc=un(1,b.speed/6),Ip=Fc*(vt(Qt*21)+vt(Qt*33.7))*zc+.006*vt(Qt*40)+.012;for(let K of y)K.shell.position.y=Ip,K.shell.rotation.set(Fc*.35*vt(Qt*17)*zc,0,-b.lean+Fc*.4*vt(Qt*13.3)*zc);if(y[0].g.position.z=-b.gap,y[1].g.position.z=b.gap*.85,y[0].g.rotation.x=Wt(b.gap,-.2,1.3)*.14,y[1].g.rotation.x=-Wt(b.gap,-.2,1.3)*.12,M.scale.z=b.gap<0?1+b.gap:1,b.wheel-=b.speed*T/.52,A.forEach((K,mt)=>{K.w.rotation.x=b.wheel,K.hub.rotation.y=mt<2?-b.steer:0}),J){let K=kt.friend,mt=null;if(K){let Ft=Pc(-(K.x-Bc),-(K.z-Oc));mt=Wt(Ft-ta,-1.25,1.25)}O.root.rotation.z=-b.lean*1.2,O.root.position.y=at?-.9*at.along:0,O.step(T,Qt,{speed:b.speed,steer:b.steer,up:ea,shock:b.shock>0,party:b.party>0,look:mt,dive:at?at.along:0,low:!H})&&H&&ip(b.foot=!b.foot),!b.rode&&b.run>240&&H&&(b.rode=!0,Oe.ride=Ih(),Yo())}else ne.step(T,Qt,b.speed,b.steer,Wt(-b.face,-1.2,1.2));X(T,Qt),b.tip>0&&(b.tip-=T)<=0&&(et("tip").className="");let Rs=b.grab>0&&b.target?b.target:null,Oh=1e9;if(!Rs)for(let K of ut){let mt=K.s-b.s;K.fly<0&&K.drop>=1&&mt>-2&&mt<26&&mt<Oh&&(Oh=mt,Rs=K)}b.grab=Xn(0,b.grab-T),b.party=Xn(0,b.party-T),M.updateMatrixWorld();let ir=.35*vt(Qt*.6),na=0,Jr=0,Pp=0;Rs&&(ee.set(Ht(Rs.s)+Rs.o,Rs.y,-Rs.s),L.worldToLocal(ee),ir=Wt(Pc(ee.x,-ee.z+1.5)*1.15,-1.7,1.7),Jr=Wt(1-(Lc(ee.x,ee.z)-3)/14,.25,1),na=Wt((ee.y-1)*.12,0,.5)),b.mode==="title"&&(ir=vt(Qt*.7)*.5),kt.lookAtStall?(ir=1.25,na=.15,Jr=0):(b.stage==="chest"||b.stage==="open")&&(ir=0,Jr=0),b.party>0&&(ir=b.party>.5?ti-.35:0),ye(b.stage==="shop"),b.hat!==q&&(q=b.hat,v.setHat(b.hat?c[b.hat]:null,b.hat==="mine"?(ns[Oe.looks[0].hat]||{}).over:"top")),v.sway(Qt,b.speed*.5),W.head.rotation.y=Wt(-b.steer*.7,-.4,.4),b.face+=(ir-b.face)*pi(b.party?7:8,T),I.rotation.y=-b.face,D.rotation.set(-na*.6,0,.05*vt(Qt*3)),v.legs.rotation.y=-b.face*.75,L.position.y=G[1]+(b.party>0?Bt(vt(Qt*9))*.28:0)+(J?0:Xn(0,R.position.y));let ia=b.grab>0;N.forEach((K,mt)=>{let Ft=mt?1:-1,hn=mt===1;Pp=hn,b.shock>0?ee.set(Ft*(.35+.1*vt(Qt*30)),1,-.1):b.party>0?ee.set(Ft*(.55+.25*vt(Qt*16)),1,.1):b.mode==="title"&&hn?ee.set(.75+.35*vt(Qt*7),1,-.2):hn&&(Jr>0||ia)?ee.set(.25,Kt(-.1,.75,ia?1:Jr)+na,ia?-1.1:-.75):ee.set(Ft*.85,-.75+.08*vt(Qt*5),.15),jo.setFromUnitVectors(Z,ee.normalize()),K.quaternion.slerp(jo,pi(ia?26:9,T))}),N[1].updateWorldMatrix(!0,!1),B.set(0,-.55,0).applyMatrix4(N[1].matrixWorld),fe=(b.mode==="collect"||b.mode==="both")&&Ke.seen&&b.stage==="go"?ie():null;let ii=0,Bh=0,zh=0;if(ut.forEach(K=>{let mt=Ht(K.s)+K.o,Ft=K.y+.12*vt(Qt*2.6+K.i),hn=-K.s,dn=1,rs=.55*vt(Qt*2.1+K.i*.8);if(K.pay>=0){K.wait-=T,K.wait<0&&(K.pay+=T/.55);let fn=un(1,K.pay);mt=Kt(K.from.x,K.to.x,fn),Ft=Kt(K.from.y,K.to.y,fn)+vt(fn*ti)*1.6,hn=Kt(K.from.z,K.to.z,fn),dn=K.pay>0?.75:0,rs=fn*10,K.pay>=1&&(K.pay=-1,dn=0)}else if(K.drop<1){K.wait-=T,K.wait<0&&(K.drop=un(1,K.drop+T/.75));let fn=K.drop;mt=Kt(K.from.x,mt,fn),hn=Kt(K.from.z,hn,fn),Ft=Kt(K.from.y,K.y,fn)+vt(fn*ti)*3,dn=K.wait<0?un(1,fn*8):0,rs=fn*12}else if(K.fly<0){let fn=K.s-b.s-.6;ue&&b.stage==="go"&&Bt(fn)<2.3&&Bt(K.o-b.o)<2.7?ce(K,!0):fn<-10&&zt(K),K.big+=((K===fe?1.4:b.mode==="collect"?1.12:1)-K.big)*pi(14,T),dn=b.mode==="title"?0:K.big*Wt((95-fn)/15,0,1)}if(K.fly>=0){let fn=K.from.distanceTo(B);K.dur=K.dur&&K.fly>0?K.dur:Wt(fn*.018,.2,.5),K.fly+=T/K.dur;let Kr=un(1,K.fly),oa=Kr*Kr*(3-2*Kr);mt=Kt(K.from.x,B.x,oa),Ft=Kt(K.from.y,B.y+.35,oa)+vt(Kr*ti)*.8,hn=Kt(K.from.z,B.z,oa),dn=Kt(K.big,.55,oa),rs=Kr*9,b.grab=Xn(b.grab,.1),b.target=K,K.fly>=1&&(K.fly=-1,K.dur=0,Q(K,B),dn=0)}let Wh=.22*vt(K.i*2.3),Xh=1+.045*vt(K.i*3.7);if(dn<.01)return;let Fp=ii++;K.fly<0&&K.s-b.s>24?Ne(ze,zh++,mt,Ft,hn,dn,dn*Xh,dn,0,-b.camYaw+rs,Wh):Ne(We,Bh++,mt,Ft,hn,dn,dn*Xh,dn,0,-b.camYaw+rs,Wh);let qh=Ft/Ln[1];Ne(yt,Fp,mt-Ln[0]*qh,0,hn-Ln[2]*qh,1.5*dn,1,1.15*dn)}),yt.count=ii,We.count=Bh,ze.count=zh,ze.instanceMatrix.needsUpdate=We.instanceMatrix.needsUpdate=yt.instanceMatrix.needsUpdate=!0,b.puffT-=T,b.puffT<=0&&u.wet>.35&&!b.wet&&b.speed>3&&b.y<.1&&_e<0){b.puffT=.11-.07*un(1,Bt(b.drift)*4),b.side=!b.side;let K=b.side?1:-1;U.drops(Ce.set($r+K*1,.12,As+1.7),1,.9,!0)}if(b.puffT<=0&&Fh&&!b.wet&&b.speed>1&&b.y<.1&&_e<0){b.puffT=.34/b.speed,b.side=!b.side;let K=Ye.find(mt=>mt.t>=mt.life);if(K){let mt=b.side?1:-1,Ft=Es(b.yaw),hn=vt(b.yaw),dn=mt*.98,rs=1.75+Zt()*.3;Object.assign(K,{t:0,life:.75+Zt()*.5,x:$r+dn*Ft-rs*hn,y:.16,z:As+rs*Ft+dn*hn,vx:mt*(.9+Zt()*1.9)+b.vo*.4,vy:.5+Zt()*1,vz:-b.speed*.8,size:.3+Zt()*.32,r:Zt()*6})}}ii=0,Ye.forEach(K=>{if(K.t+=T,K.t>=K.life)return;let mt=ii++,Ft=K.t/K.life,hn=K.size*un(1,Ft*5)*(.45+Ft*1.5)*un(1,(1-Ft)*2.2);K.vz*=Dc(-1.5*T),K.vx*=Dc(-1.2*T),K.x+=K.vx*T,K.y+=K.vy*T,K.z+=K.vz*T,Ne(Je,mt,K.x,K.y,K.z,hn,hn*.86,hn,K.r+Ft*1.5,K.r,Ft)}),Je.count=ii,Je.instanceMatrix.needsUpdate=!0,ii=0,$t.forEach(K=>{if(K.t+=T,K.t>=K.life)return;let mt=ii++;K.vy-=9*T,K.x+=K.vx*T,K.y+=K.vy*T,K.z+=K.vz*T;let Ft=K.size*un(1,(1-K.t/K.life)*3);Ne(lt,mt,K.x,K.y,K.z,Ft*1.25,Ft*(.75+mt%3*.15),Ft,K.t*7,K.t*5,mt)}),lt.count=ii,lt.instanceMatrix.needsUpdate=!0,ii=0,k.forEach(K=>{if(K.t+=T,K.t>=K.life||K.y<0){K.t=9;return}let mt=ii++;K.vy-=12*T,K.x+=K.vx*T,K.y+=K.vy*T,K.z+=K.vz*T;let Ft=K.size*un(1,(1-K.t/K.life)*3);Ne(Ct,mt,K.x,K.y,K.z,Ft,Ft*1.25,Ft,K.t*4,0,0)}),Ct.count=ii,Ct.instanceMatrix.needsUpdate=!0;let kc=kt.step(T,Qt);if(kc&&!b.wet&&H&&Kf(),b.wet=kc,kc&&b.speed>1&&(b.sprayT=(b.sprayT||0)-T)<0){b.sprayT=.045,b.side=!b.side;let K=b.side?1:-1;U.drops(Ce.set($r+K*1.05,.15,As+(Zt()-.4)*3),1,1.8)}let Lp=Pc(Ht(b.s+16)-Ht(b.s),16);b.camYaw+=(Lp-b.camYaw)*pi(3,T),b.view+=((H?1:0)-b.view)*pi(2.6,T),Bt(b.view-(H?1:0))<.002&&(b.view=H?1:0);let Cs=b.view,sr=J?1:0,Dp=Kt(ti+.86+.1*vt(Qt*.25),0,Cs),kh=Kt(10.4+2.6*sr,9.3+2.4*sr,Cs)+vt(Cs*ti)*2.5,Np=Kt(2.3+.5*sr,4.7+2.1*sr,Cs),Up=Kt(1,_t,Cs),Hh=Ht(b.s)+Up*b.o,Vh=b.camYaw+Dp;n.position.set(Hh-vt(Vh)*kh,Np,As+Es(Vh)*kh);let Gh=Kt(0,7,Cs);$.set(Hh+vt(b.camYaw)*Gh,Kt(.1+1.1*sr,1.15+.3*sr,Cs),As-Es(b.camYaw)*Gh),n.lookAt($);let Hc=H&&kt.camera(Le,ke);if(b.peek+=((Hc?1:0)-b.peek)*pi(kt.cutting?6:Hc?2.6:3.2,T),!Hc&&b.peek<.003&&(b.peek=0),b.peek>0){let K=b.peek*b.peek*(3-2*b.peek);n.position.lerp(Le,K),$.lerp(ke,K)}n.lookAt($),n.updateMatrixWorld();let sa=et("hint"),ra=H&&kt.hint(Ce);ra&&(Ce.project(n),sa.style.transform=`translate(${((Ce.x+1)/2*innerWidth).toFixed(1)}px, ${((1-Ce.y)/2*innerHeight).toFixed(1)}px)`),ra!==sa.on&&(sa.on=ra,sa.style.display=ra?"block":"none"),p.update(b.s,n.position,Qt,!H),u.step(T),ko(H&&_e<0&&!J,Wt(Bt(b.vo)/8,0,1))}p.showAll(!0),pe(!0),O.colour([24,154,148]),ae.visible=!0,ne.show(Nn.map(T=>T.id)),He(.016),y.forEach(T=>{T.g.visible=!0}),Se.visible=ae.visible=!0,kt.showAll(!0),u.showAll(!0);for(let T of[We,ze,yt,Je,lt,Ct])T.count=1;e.compile(t,n),e.render(t,n),Ko(0),Nt.step(.016),M.visible=!0,e.compile(Nt.scene,Nt.camera),Nt.paint(),Nt.close(),Mn.dispose(),Mn=null,u.showAll(!1),b.riding=Oe.ride===0,pe(b.riding),ae.visible=!1,De(),_(Oe.coins,!0),He(.016),p.showAll(!1),kt.fresh(),document.body.className="title",et("loading").remove();let dt=performance.now(),Xt=0;window.ASSETS||fetch(Nh("people.bin")).then(T=>T.ok?T.arrayBuffer():Promise.reject(T.status)).then(T=>{C=Ah(gh(T)),Nt.redress()}).catch(()=>{});function Ut(T){requestAnimationFrame(Ut);let H=Wt((T-dt)/1e3,.001,.05);dt=T;let ue=performance.now();Un.tick(T,Xt),Nt.S.on?(Yr(H),Nt.step(H),Nt.paint()):b.paused?(Yr(H),e.render(t,n)):(He(H),e.render(t,n)),Xt=performance.now()-ue}requestAnimationFrame(Ut);let Lt=e.getContext(),on=Lt.getExtension("WEBGL_debug_renderer_info"),Ve=/Chrom(?:e|ium)\/(\d+)/.exec(navigator.userAgent);me=`${Ve?"Chromium "+Ve[1]:"browser ?"} \xB7 ${on?Lt.getParameter(on.UNMASKED_RENDERER_WEBGL):"?"} \xB7 ${innerWidth}\xD7${innerHeight}`,ve(),window.__game={mount:pe,ride:O,toys:ne,full:se,gift:ae,about:ve,get riding(){return J},G:b,coins:ut,renderer:e,stats:Un,ptr:Ke,camera:n,step:He,scene:t,level:kt,go:he,act:U,choose:Be,stick:Ze,builder:Nt,saved:Oe,dress:De,buddy:v,driver:W,weather:u},window.ASSETS||fetch("version.json?t="+Date.now(),{cache:"no-store"}).then(T=>T.json()).then(({version:T})=>{T!==14&&new URLSearchParams(location.search).get("v")!==String(T)&&location.replace(`?v=${T}`)}).catch(()=>{})}Wv();})();
