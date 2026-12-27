/* Includes three.js, MIT licence, https://threejs.org */
(()=>{var ef=0,Xu=1,nf=2;var Ko=1,sf=2,to=3,Us=0,An=1,Hi=2,ar=0,eo=1,qu=2,Yu=3,Zu=4,Yl=5;var lr=100,rf=101,of=102,af=103,lf=104,Qo=200,Zl=201,$l=202,cf=203,$u=204,Ju=205,uf=206,hf=207,df=208,ff=209,pf=210,mf=211,gf=212,xf=213,_f=214,ml=0,gl=1,xl=2,qr=3,_l=4,vl=5,yl=6,Ml=7,Ku=0,vf=1,yf=2,Vi=0,Qu=1,ju=2,th=3,eh=4,nh=5,ih=6,sh=7;var rh=300,ds=301,Fs=302,jo=303,ta=304,Ps=1e3,Ui=1001,Sl=1002,Ze=1003,Jl=1004;var oh=1005;var rn=1006,Mf=1007;var Gi=1008;var Kn=1009,ah=1010,lh=1011,no=1012,Kl=1013,Si=1014,Qn=1015,bi=1016,Ql=1017,jl=1018,cr=1020,ch=35902,uh=35899,hh=1021,dh=1022,Vn=1023,Oi=1026,Wi=1027,tc=1028,ec=1029,Os=1030,nc=1031;var ic=1033,ea=33776,na=33777,ia=33778,sa=33779,sc=35840,rc=35841,oc=35842,ac=35843,lc=36196,cc=37492,uc=37496,hc=37488,dc=37489,ra=37490,fc=37491,pc=37808,mc=37809,gc=37810,xc=37811,_c=37812,vc=37813,yc=37814,Mc=37815,Sc=37816,bc=37817,wc=37818,Ec=37819,Tc=37820,Ac=37821,Rc=36492,Cc=36494,Pc=36495,Ic=36283,Lc=36284,oa=36285,Dc=36286;var No=2300,bl=2301,dl=2302,zu=2303,ku=2400,Hu=2401,Vu=2402;var Sf=3200;var fh=0,bf=1,fs="",$n="srgb",nr="srgb-linear",Uo="linear",ze="srgb";var fl=7680;var wf=519,Ef=512,Tf=513,Af=514,ph=515,Rf=516,Cf=517,mh=518,gh=519,Pf=35044,xh=35048;var _h="300 es",ri=2e3,Fo=2001;function Dm(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var Nm={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Nm.Float16Array=Float16Array);function Um(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Yr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function If(){let i=Yr("canvas");return i.style.display="block",i}var Rd={},Zr=null;function vh(...i){let t="THREE."+i.shift();Zr?Zr("log",t,...i):console.log(t,...i)}function Lf(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function ce(...i){i=Lf(i);let t="THREE."+i.shift();if(Zr)Zr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function ae(...i){i=Lf(i);let t="THREE."+i.shift();if(Zr)Zr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Fi(...i){let t=i.join(" ");t in Rd||(Rd[t]=!0,ce(...i))}function Df(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Nf={[ml]:ml,[xl]:yl,[_l]:_l,[qr]:vl,[gl]:gl,[yl]:xl,[Ml]:Ml,[vl]:qr},Bi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Dn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var gu=Math.PI/180,wl=180/Math.PI;function aa(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Dn[i&255]+Dn[i>>8&255]+Dn[i>>16&255]+Dn[i>>24&255]+"-"+Dn[t&255]+Dn[t>>8&255]+"-"+Dn[t>>16&15|64]+Dn[t>>24&255]+"-"+Dn[e&63|128]+Dn[e>>8&255]+"-"+Dn[e>>16&255]+Dn[e>>24&255]+Dn[n&255]+Dn[n>>8&255]+Dn[n>>16&255]+Dn[n>>24&255]).toLowerCase()}function Re(i,t,e){return Math.max(t,Math.min(e,i))}function Fm(i,t){return(i%t+t)%t}function xu(i,t,e){return(1-e)*i+e*t}function Nc(i){return Math.pow(2,Math.floor(Math.log2(i)))}function yh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Om(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=yh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Bm(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=yh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Eh=class Eh{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Re(this.x,t.x,e.x),this.y=Re(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Re(this.x,t,e),this.y=Re(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Re(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Re(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Eh.prototype.isVector2=!0;var Ce=Eh,on=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],p=n[s+2],m=n[s+3],h=r[o+0],g=r[o+1],_=r[o+2],M=r[o+3];if(m!==M||l!==h||c!==g||p!==_){let f=l*h+c*g+p*_+m*M;f<0&&(h=-h,g=-g,_=-_,M=-M,f=-f);let u=1-a;if(f<.9995){let b=Math.acos(f),P=Math.sin(b);u=Math.sin(u*b)/P,a=Math.sin(a*b)/P,l=l*u+h*a,c=c*u+g*a,p=p*u+_*a,m=m*u+M*a}else{l=l*u+h*a,c=c*u+g*a,p=p*u+_*a,m=m*u+M*a;let b=1/Math.sqrt(l*l+c*c+p*p+m*m);l*=b,c*=b,p*=b,m*=b}}t[e]=l,t[e+1]=c,t[e+2]=p,t[e+3]=m}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],p=n[s+3],m=r[o],h=r[o+1],g=r[o+2],_=r[o+3];return t[e]=a*_+p*m+l*g-c*h,t[e+1]=l*_+p*h+c*m-a*g,t[e+2]=c*_+p*g+a*h-l*m,t[e+3]=p*_-a*m-l*h-c*g,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),p=a(s/2),m=a(r/2),h=l(n/2),g=l(s/2),_=l(r/2);switch(o){case"XYZ":this._x=h*p*m+c*g*_,this._y=c*g*m-h*p*_,this._z=c*p*_+h*g*m,this._w=c*p*m-h*g*_;break;case"YXZ":this._x=h*p*m+c*g*_,this._y=c*g*m-h*p*_,this._z=c*p*_-h*g*m,this._w=c*p*m+h*g*_;break;case"ZXY":this._x=h*p*m-c*g*_,this._y=c*g*m+h*p*_,this._z=c*p*_+h*g*m,this._w=c*p*m-h*g*_;break;case"ZYX":this._x=h*p*m-c*g*_,this._y=c*g*m+h*p*_,this._z=c*p*_-h*g*m,this._w=c*p*m+h*g*_;break;case"YZX":this._x=h*p*m+c*g*_,this._y=c*g*m+h*p*_,this._z=c*p*_-h*g*m,this._w=c*p*m-h*g*_;break;case"XZY":this._x=h*p*m-c*g*_,this._y=c*g*m-h*p*_,this._z=c*p*_+h*g*m,this._w=c*p*m+h*g*_;break;default:ce("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],p=e[6],m=e[10],h=n+a+m;if(h>0){let g=.5/Math.sqrt(h+1);this._w=.25/g,this._x=(p-l)*g,this._y=(r-c)*g,this._z=(o-s)*g}else if(n>a&&n>m){let g=2*Math.sqrt(1+n-a-m);this._w=(p-l)/g,this._x=.25*g,this._y=(s+o)/g,this._z=(r+c)/g}else if(a>m){let g=2*Math.sqrt(1+a-n-m);this._w=(r-c)/g,this._x=(s+o)/g,this._y=.25*g,this._z=(l+p)/g}else{let g=2*Math.sqrt(1+m-n-a);this._w=(o-s)/g,this._x=(r+c)/g,this._y=(l+p)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Re(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,p=e._w;return this._x=n*p+o*a+s*c-r*l,this._y=s*p+o*l+r*a-n*c,this._z=r*p+o*c+n*l-s*a,this._w=o*p-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),p=Math.sin(c);l=Math.sin(l*c)/p,e=Math.sin(e*c)/p,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Th=class Th{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Cd.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Cd.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),p=2*(a*e-r*s),m=2*(r*n-o*e);return this.x=e+l*c+o*m-a*p,this.y=n+l*p+a*c-r*m,this.z=s+l*m+r*p-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Re(this.x,t.x,e.x),this.y=Re(this.y,t.y,e.y),this.z=Re(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Re(this.x,t,e),this.y=Re(this.y,t,e),this.z=Re(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Re(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return _u.copy(this).projectOnVector(t),this.sub(_u)}reflect(t){return this.sub(_u.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Re(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Th.prototype.isVector3=!0;var j=Th,_u=new j,Cd=new on,Ah=class Ah{constructor(t,e,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let p=this.elements;return p[0]=t,p[1]=s,p[2]=a,p[3]=e,p[4]=r,p[5]=l,p[6]=n,p[7]=o,p[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],p=n[4],m=n[7],h=n[2],g=n[5],_=n[8],M=s[0],f=s[3],u=s[6],b=s[1],P=s[4],R=s[7],T=s[2],S=s[5],d=s[8];return r[0]=o*M+a*b+l*T,r[3]=o*f+a*P+l*S,r[6]=o*u+a*R+l*d,r[1]=c*M+p*b+m*T,r[4]=c*f+p*P+m*S,r[7]=c*u+p*R+m*d,r[2]=h*M+g*b+_*T,r[5]=h*f+g*P+_*S,r[8]=h*u+g*R+_*d,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],p=t[8];return e*o*p-e*a*c-n*r*p+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],p=t[8],m=p*o-a*c,h=a*l-p*r,g=c*r-o*l,_=e*m+n*h+s*g;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let M=1/_;return t[0]=m*M,t[1]=(s*c-p*n)*M,t[2]=(a*n-s*o)*M,t[3]=h*M,t[4]=(p*e-s*l)*M,t[5]=(s*r-a*e)*M,t[6]=g*M,t[7]=(n*l-c*e)*M,t[8]=(o*e-n*r)*M,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return Fi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(vu.makeScale(t,e)),this}rotate(t){return Fi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(vu.makeRotation(-t)),this}translate(t,e){return Fi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(vu.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Ah.prototype.isMatrix3=!0;var he=Ah,vu=new he,Pd=new he().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Id=new he().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function zm(){let i={enabled:!0,workingColorSpace:nr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ze&&(s.r=us(s.r),s.g=us(s.g),s.b=us(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ze&&(s.r=Xr(s.r),s.g=Xr(s.g),s.b=Xr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===fs?Uo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[nr]:{primaries:t,whitePoint:n,transfer:Uo,toXYZ:Pd,fromXYZ:Id,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:$n},outputColorSpaceConfig:{drawingBufferColorSpace:$n}},[$n]:{primaries:t,whitePoint:n,transfer:ze,toXYZ:Pd,fromXYZ:Id,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:$n}}}),i}var Ae=zm();function us(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Xr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Pr,El=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Pr===void 0&&(Pr=Yr("canvas")),Pr.width=t.width,Pr.height=t.height;let s=Pr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Pr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Yr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=us(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(us(e[n]/255)*255):e[n]=us(e[n]);return{data:e,width:t.width,height:t.height}}else return ce("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},km=0,$r=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:km++}),this.uuid=aa(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(yu(s[o].image)):r.push(yu(s[o]))}else r=yu(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function yu(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?El.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(ce("Texture: Unable to serialize Texture."),{})}var Hm=0,Mu=new j,kn=class i extends Bi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Ui,s=Ui,r=rn,o=Gi,a=Vn,l=Kn,c=i.DEFAULT_ANISOTROPY,p=fs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Hm++}),this.uuid=aa(),this.name="",this.source=new $r(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Ce(0,0),this.repeat=new Ce(1,1),this.center=new Ce(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new he,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=p,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Mu).x}get height(){return this.source.getSize(Mu).y}get depth(){return this.source.getSize(Mu).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){ce(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ce(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==rh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ps:t.x=t.x-Math.floor(t.x);break;case Ui:t.x=t.x<0?0:1;break;case Sl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ps:t.y=t.y-Math.floor(t.y);break;case Ui:t.y=t.y<0?0:1;break;case Sl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};kn.DEFAULT_IMAGE=null;kn.DEFAULT_MAPPING=rh;kn.DEFAULT_ANISOTROPY=1;var Rh=class Rh{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Re(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],p=l[4],m=l[8],h=l[1],g=l[5],_=l[9],M=l[2],f=l[6],u=l[10];if(Math.abs(p-h)<.01&&Math.abs(m-M)<.01&&Math.abs(_-f)<.01){if(Math.abs(p+h)<.1&&Math.abs(m+M)<.1&&Math.abs(_+f)<.1&&Math.abs(c+g+u-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let P=(c+1)/2,R=(g+1)/2,T=(u+1)/2,S=(p+h)/4,d=(m+M)/4,x=(_+f)/4;return P>R&&P>T?P<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(P),s=S/n,r=d/n):R>T?R<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(R),n=S/s,r=x/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=d/r,s=x/r),this.set(n,s,r,e),this}let b=Math.sqrt((f-_)*(f-_)+(m-M)*(m-M)+(h-p)*(h-p));return Math.abs(b)<.001&&(b=1),this.x=(f-_)/b,this.y=(m-M)/b,this.z=(h-p)/b,this.w=Math.acos((c+g+u-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Re(this.x,t.x,e.x),this.y=Re(this.y,t.y,e.y),this.z=Re(this.z,t.z,e.z),this.w=Re(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Re(this.x,t,e),this.y=Re(this.y,t,e),this.z=Re(this.z,t,e),this.w=Re(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Re(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Rh.prototype.isVector4=!0;var Ke=Rh,Tl=class extends Bi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:rn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ke(0,0,t,e),this.scissorTest=!1,this.viewport=new Ke(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new kn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:rn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=t,l.height=e,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new $r(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Hn=class extends Tl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Oo=class extends kn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ze,this.minFilter=Ze,this.wrapR=Ui,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Al=class extends kn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ze,this.minFilter=Ze,this.wrapR=Ui,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var ql=class ql{constructor(t,e,n,s,r,o,a,l,c,p,m,h,g,_,M,f){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,p,m,h,g,_,M,f)}set(t,e,n,s,r,o,a,l,c,p,m,h,g,_,M,f){let u=this.elements;return u[0]=t,u[4]=e,u[8]=n,u[12]=s,u[1]=r,u[5]=o,u[9]=a,u[13]=l,u[2]=c,u[6]=p,u[10]=m,u[14]=h,u[3]=g,u[7]=_,u[11]=M,u[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ql().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Ir.setFromMatrixColumn(t,0).length(),r=1/Ir.setFromMatrixColumn(t,1).length(),o=1/Ir.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),p=Math.cos(r),m=Math.sin(r);if(t.order==="XYZ"){let h=o*p,g=o*m,_=a*p,M=a*m;e[0]=l*p,e[4]=-l*m,e[8]=c,e[1]=g+_*c,e[5]=h-M*c,e[9]=-a*l,e[2]=M-h*c,e[6]=_+g*c,e[10]=o*l}else if(t.order==="YXZ"){let h=l*p,g=l*m,_=c*p,M=c*m;e[0]=h+M*a,e[4]=_*a-g,e[8]=o*c,e[1]=o*m,e[5]=o*p,e[9]=-a,e[2]=g*a-_,e[6]=M+h*a,e[10]=o*l}else if(t.order==="ZXY"){let h=l*p,g=l*m,_=c*p,M=c*m;e[0]=h-M*a,e[4]=-o*m,e[8]=_+g*a,e[1]=g+_*a,e[5]=o*p,e[9]=M-h*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let h=o*p,g=o*m,_=a*p,M=a*m;e[0]=l*p,e[4]=_*c-g,e[8]=h*c+M,e[1]=l*m,e[5]=M*c+h,e[9]=g*c-_,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let h=o*l,g=o*c,_=a*l,M=a*c;e[0]=l*p,e[4]=M-h*m,e[8]=_*m+g,e[1]=m,e[5]=o*p,e[9]=-a*p,e[2]=-c*p,e[6]=g*m+_,e[10]=h-M*m}else if(t.order==="XZY"){let h=o*l,g=o*c,_=a*l,M=a*c;e[0]=l*p,e[4]=-m,e[8]=c*p,e[1]=h*m+M,e[5]=o*p,e[9]=g*m-_,e[2]=_*m-g,e[6]=a*p,e[10]=M*m+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Vm,t,Gm)}lookAt(t,e,n){let s=this.elements;return Yn.subVectors(t,e),Yn.lengthSq()===0&&(Yn.z=1),Yn.normalize(),Ts.crossVectors(n,Yn),Ts.lengthSq()===0&&(Math.abs(n.z)===1?Yn.x+=1e-4:Yn.z+=1e-4,Yn.normalize(),Ts.crossVectors(n,Yn)),Ts.normalize(),ka.crossVectors(Yn,Ts),s[0]=Ts.x,s[4]=ka.x,s[8]=Yn.x,s[1]=Ts.y,s[5]=ka.y,s[9]=Yn.y,s[2]=Ts.z,s[6]=ka.z,s[10]=Yn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],p=n[1],m=n[5],h=n[9],g=n[13],_=n[2],M=n[6],f=n[10],u=n[14],b=n[3],P=n[7],R=n[11],T=n[15],S=s[0],d=s[4],x=s[8],I=s[12],C=s[1],B=s[5],z=s[9],D=s[13],F=s[2],Y=s[6],$=s[10],U=s[14],J=s[3],Z=s[7],W=s[11],K=s[15];return r[0]=o*S+a*C+l*F+c*J,r[4]=o*d+a*B+l*Y+c*Z,r[8]=o*x+a*z+l*$+c*W,r[12]=o*I+a*D+l*U+c*K,r[1]=p*S+m*C+h*F+g*J,r[5]=p*d+m*B+h*Y+g*Z,r[9]=p*x+m*z+h*$+g*W,r[13]=p*I+m*D+h*U+g*K,r[2]=_*S+M*C+f*F+u*J,r[6]=_*d+M*B+f*Y+u*Z,r[10]=_*x+M*z+f*$+u*W,r[14]=_*I+M*D+f*U+u*K,r[3]=b*S+P*C+R*F+T*J,r[7]=b*d+P*B+R*Y+T*Z,r[11]=b*x+P*z+R*$+T*W,r[15]=b*I+P*D+R*U+T*K,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],p=t[2],m=t[6],h=t[10],g=t[14],_=t[3],M=t[7],f=t[11],u=t[15],b=l*g-c*h,P=a*g-c*m,R=a*h-l*m,T=o*g-c*p,S=o*h-l*p,d=o*m-a*p;return e*(M*b-f*P+u*R)-n*(_*b-f*T+u*S)+s*(_*P-M*T+u*d)-r*(_*R-M*S+f*d)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],p=t[10];return e*(o*p-a*c)-n*(r*p-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],p=t[8],m=t[9],h=t[10],g=t[11],_=t[12],M=t[13],f=t[14],u=t[15],b=e*a-n*o,P=e*l-s*o,R=e*c-r*o,T=n*l-s*a,S=n*c-r*a,d=s*c-r*l,x=p*M-m*_,I=p*f-h*_,C=p*u-g*_,B=m*f-h*M,z=m*u-g*M,D=h*u-g*f,F=b*D-P*z+R*B+T*C-S*I+d*x;if(F===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let Y=1/F;return t[0]=(a*D-l*z+c*B)*Y,t[1]=(s*z-n*D-r*B)*Y,t[2]=(M*d-f*S+u*T)*Y,t[3]=(h*S-m*d-g*T)*Y,t[4]=(l*C-o*D-c*I)*Y,t[5]=(e*D-s*C+r*I)*Y,t[6]=(f*R-_*d-u*P)*Y,t[7]=(p*d-h*R+g*P)*Y,t[8]=(o*z-a*C+c*x)*Y,t[9]=(n*C-e*z-r*x)*Y,t[10]=(_*S-M*R+u*b)*Y,t[11]=(m*R-p*S-g*b)*Y,t[12]=(a*I-o*B-l*x)*Y,t[13]=(e*B-n*I+s*x)*Y,t[14]=(M*P-_*T-f*b)*Y,t[15]=(p*T-m*P+h*b)*Y,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,p=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,p*a+n,p*l-s*o,0,c*l-s*a,p*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,p=o+o,m=a+a,h=r*c,g=r*p,_=r*m,M=o*p,f=o*m,u=a*m,b=l*c,P=l*p,R=l*m,T=n.x,S=n.y,d=n.z;return s[0]=(1-(M+u))*T,s[1]=(g+R)*T,s[2]=(_-P)*T,s[3]=0,s[4]=(g-R)*S,s[5]=(1-(h+u))*S,s[6]=(f+b)*S,s[7]=0,s[8]=(_+P)*d,s[9]=(f-b)*d,s[10]=(1-(h+M))*d,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=Ir.set(s[0],s[1],s[2]).length(),a=Ir.set(s[4],s[5],s[6]).length(),l=Ir.set(s[8],s[9],s[10]).length();r<0&&(o=-o),mi.copy(this);let c=1/o,p=1/a,m=1/l;return mi.elements[0]*=c,mi.elements[1]*=c,mi.elements[2]*=c,mi.elements[4]*=p,mi.elements[5]*=p,mi.elements[6]*=p,mi.elements[8]*=m,mi.elements[9]*=m,mi.elements[10]*=m,e.setFromRotationMatrix(mi),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,s,r,o,a=ri,l=!1){let c=this.elements,p=2*r/(e-t),m=2*r/(n-s),h=(e+t)/(e-t),g=(n+s)/(n-s),_,M;if(l)_=r/(o-r),M=o*r/(o-r);else if(a===ri)_=-(o+r)/(o-r),M=-2*o*r/(o-r);else if(a===Fo)_=-o/(o-r),M=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=p,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=m,c[9]=g,c[13]=0,c[2]=0,c[6]=0,c[10]=_,c[14]=M,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=ri,l=!1){let c=this.elements,p=2/(e-t),m=2/(n-s),h=-(e+t)/(e-t),g=-(n+s)/(n-s),_,M;if(l)_=1/(o-r),M=o/(o-r);else if(a===ri)_=-2/(o-r),M=-(o+r)/(o-r);else if(a===Fo)_=-1/(o-r),M=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=p,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=m,c[9]=0,c[13]=g,c[2]=0,c[6]=0,c[10]=_,c[14]=M,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};ql.prototype.isMatrix4=!0;var Ne=ql,Ir=new j,mi=new Ne,Vm=new j(0,0,0),Gm=new j(1,1,1),Ts=new j,ka=new j,Yn=new j,Ld=new Ne,Dd=new on,oi=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],p=s[9],m=s[2],h=s[6],g=s[10];switch(e){case"XYZ":this._y=Math.asin(Re(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-p,g),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Re(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(a,g),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-m,r),this._z=0);break;case"ZXY":this._x=Math.asin(Re(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-m,g),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Re(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(h,g),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Re(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-p,c),this._y=Math.atan2(-m,r)):(this._x=0,this._y=Math.atan2(a,g));break;case"XZY":this._z=Math.asin(-Re(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-p,g),this._y=0);break;default:ce("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Ld.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ld,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Dd.setFromEuler(this),this.setFromQuaternion(Dd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};oi.DEFAULT_ORDER="XYZ";var Bo=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Wm=0,Nd=new j,Lr=new on,rs=new Ne,Ha=new j,Ro=new j,Xm=new j,qm=new on,Ud=new j(1,0,0),Fd=new j(0,1,0),Od=new j(0,0,1),Bd={type:"added"},Ym={type:"removed"},Dr={type:"childadded",child:null},Su={type:"childremoved",child:null},bu=!0,wu=!0,zi=class i extends Bi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Wm++}),this.uuid=aa(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new j,e=new oi,n=new on,s=new j(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ne},normalMatrix:{value:new he}}),this.matrix=new Ne,this.matrixWorld=new Ne,this.matrixAutoUpdate=bu,this.matrixWorldAutoUpdate=wu,this.matrixWorldNeedsUpdate=!1,this.layers=new Bo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Lr.setFromAxisAngle(t,e),this.quaternion.multiply(Lr),this}rotateOnWorldAxis(t,e){return Lr.setFromAxisAngle(t,e),this.quaternion.premultiply(Lr),this}rotateX(t){return this.rotateOnAxis(Ud,t)}rotateY(t){return this.rotateOnAxis(Fd,t)}rotateZ(t){return this.rotateOnAxis(Od,t)}translateOnAxis(t,e){return Nd.copy(t).applyQuaternion(this.quaternion),this.position.add(Nd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Ud,t)}translateY(t){return this.translateOnAxis(Fd,t)}translateZ(t){return this.translateOnAxis(Od,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(rs.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ha.copy(t):Ha.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ro.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?rs.lookAt(Ro,Ha,this.up):rs.lookAt(Ha,Ro,this.up),this.quaternion.setFromRotationMatrix(rs),s&&(rs.extractRotation(s.matrixWorld),Lr.setFromRotationMatrix(rs),this.quaternion.premultiply(Lr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ae("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Bd),Dr.child=t,this.dispatchEvent(Dr),Dr.child=null):ae("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Ym),Su.child=t,this.dispatchEvent(Su),Su.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),rs.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),rs.multiply(t.parent.matrixWorld)),t.applyMatrix4(rs),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Bd),Dr.child=t,this.dispatchEvent(Dr),Dr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ro,t,Xm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ro,qm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,p=l.length;c<p;c++){let m=l[c];r(t.shapes,m)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),p=o(t.images),m=o(t.shapes),h=o(t.skeletons),g=o(t.animations),_=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),p.length>0&&(n.images=p),m.length>0&&(n.shapes=m),h.length>0&&(n.skeletons=h),g.length>0&&(n.animations=g),_.length>0&&(n.nodes=_)}return n.object=s,n;function o(a){let l=[];for(let c in a){let p=a[c];delete p.metadata,l.push(p)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Fi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),bu}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Fi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),bu=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Fi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),wu}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Fi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),wu=t}};zi.DEFAULT_UP=new j(0,1,0);var se=class extends zi{constructor(){super(),this.isGroup=!0,this.type="Group"}},Zm={type:"move"},Jr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new se,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new se,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new j,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new j),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new se,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new j,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new j,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let M of t.hand.values()){let f=e.getJointPose(M,n),u=this._getHandJoint(c,M);f!==null&&(u.matrix.fromArray(f.transform.matrix),u.matrix.decompose(u.position,u.quaternion,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=f.radius),u.visible=f!==null}let p=c.joints["index-finger-tip"],m=c.joints["thumb-tip"],h=p.position.distanceTo(m.position),g=.02,_=.005;c.inputState.pinching&&h>g+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&h<=g-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Zm)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new se;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Uf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},gi={h:0,s:0,l:0},Ks={h:0,s:0,l:0};function Eu(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Ue=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=$n){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ae.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Ae.workingColorSpace){return this.r=t,this.g=e,this.b=n,Ae.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Ae.workingColorSpace){if(t=Fm(t,1),e=Re(e,0,1),n=Re(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Eu(o,r,t+1/3),this.g=Eu(o,r,t),this.b=Eu(o,r,t-1/3)}return Ae.colorSpaceToWorking(this,s),this}setStyle(t,e=$n){function n(r){r!==void 0&&parseFloat(r)<1&&ce("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:ce("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);ce("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=$n){let n=Uf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):ce("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=us(t.r),this.g=us(t.g),this.b=us(t.b),this}copyLinearToSRGB(t){return this.r=Xr(t.r),this.g=Xr(t.g),this.b=Xr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=$n){return Ae.workingToColorSpace(Nn.copy(this),t),Math.round(Re(Nn.r*255,0,255))*65536+Math.round(Re(Nn.g*255,0,255))*256+Math.round(Re(Nn.b*255,0,255))}getHexString(t=$n){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ae.workingColorSpace){Ae.workingToColorSpace(Nn.copy(this),e);let n=Nn.r,s=Nn.g,r=Nn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,p=(a+o)/2;if(a===o)l=0,c=0;else{let m=o-a;switch(c=p<=.5?m/(o+a):m/(2-o-a),o){case n:l=(s-r)/m+(s<r?6:0);break;case s:l=(r-n)/m+2;break;case r:l=(n-s)/m+4;break}l/=6}return t.h=l,t.s=c,t.l=p,t}getRGB(t,e=Ae.workingColorSpace){return Ae.workingToColorSpace(Nn.copy(this),e),t.r=Nn.r,t.g=Nn.g,t.b=Nn.b,t}getStyle(t=$n){Ae.workingToColorSpace(Nn.copy(this),t);let e=Nn.r,n=Nn.g,s=Nn.b;return t!==$n?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(gi),this.setHSL(gi.h+t,gi.s+e,gi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(gi),t.getHSL(Ks),gi.s===0&&(gi.h=Ks.h),Ks.s===0&&(Ks.h=gi.h);let n=xu(gi.h,Ks.h,e),s=xu(gi.s,Ks.s,e),r=xu(gi.l,Ks.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Nn=new Ue;Ue.NAMES=Uf;var ir=class extends zi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new oi,this.environmentIntensity=1,this.environmentRotation=new oi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},xi=new j,os=new j,Tu=new j,as=new j,Nr=new j,Ur=new j,zd=new j,Au=new j,Ru=new j,Cu=new j,Pu=new Ke,Iu=new Ke,Lu=new Ke,zo=class i{constructor(t=new j,e=new j,n=new j){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),xi.subVectors(t,e),s.cross(xi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){xi.subVectors(s,e),os.subVectors(n,e),Tu.subVectors(t,e);let o=xi.dot(xi),a=xi.dot(os),l=xi.dot(Tu),c=os.dot(os),p=os.dot(Tu),m=o*c-a*a;if(m===0)return r.set(0,0,0),null;let h=1/m,g=(c*l-a*p)*h,_=(o*p-a*l)*h;return r.set(1-g-_,_,g)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,as)===null?!1:as.x>=0&&as.y>=0&&as.x+as.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,as)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,as.x),l.addScaledVector(o,as.y),l.addScaledVector(a,as.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return Pu.setScalar(0),Iu.setScalar(0),Lu.setScalar(0),Pu.fromBufferAttribute(t,e),Iu.fromBufferAttribute(t,n),Lu.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Pu,r.x),o.addScaledVector(Iu,r.y),o.addScaledVector(Lu,r.z),o}static isFrontFacing(t,e,n,s){return xi.subVectors(n,e),os.subVectors(t,e),xi.cross(os).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return xi.subVectors(this.c,this.b),os.subVectors(this.a,this.b),xi.cross(os).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Nr.subVectors(s,n),Ur.subVectors(r,n),Au.subVectors(t,n);let l=Nr.dot(Au),c=Ur.dot(Au);if(l<=0&&c<=0)return e.copy(n);Ru.subVectors(t,s);let p=Nr.dot(Ru),m=Ur.dot(Ru);if(p>=0&&m<=p)return e.copy(s);let h=l*m-p*c;if(h<=0&&l>=0&&p<=0&&l-p>0)return o=l/(l-p),e.copy(n).addScaledVector(Nr,o);Cu.subVectors(t,r);let g=Nr.dot(Cu),_=Ur.dot(Cu);if(_>=0&&g<=_)return e.copy(r);let M=g*c-l*_;if(M<=0&&c>=0&&_<=0)return a=c/(c-_),e.copy(n).addScaledVector(Ur,a);let f=p*_-g*m;if(f<=0&&m-p>=0&&g-_>=0)return zd.subVectors(r,s),a=(m-p)/(m-p+(g-_)),e.copy(s).addScaledVector(zd,a);let u=1/(f+M+h);return o=M*u,a=h*u,e.copy(n).addScaledVector(Nr,o).addScaledVector(Ur,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ki=class{constructor(t=new j(1/0,1/0,1/0),e=new j(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(_i.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(_i.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=_i.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,_i):_i.fromBufferAttribute(r,o),_i.applyMatrix4(t.matrixWorld),this.expandByPoint(_i);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Va.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Va.copy(n.boundingBox)),Va.applyMatrix4(t.matrixWorld),this.union(Va)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,_i),_i.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Co),Ga.subVectors(this.max,Co),Fr.subVectors(t.a,Co),Or.subVectors(t.b,Co),Br.subVectors(t.c,Co),!Du($m,Fr,Or,Br,Ga)))return!1;As.subVectors(Or,Fr),Rs.subVectors(Br,Or),Qs.subVectors(Fr,Br);let e=[0,-As.z,As.y,0,-Rs.z,Rs.y,0,-Qs.z,Qs.y,As.z,0,-As.x,Rs.z,0,-Rs.x,Qs.z,0,-Qs.x,-As.y,As.x,0,-Rs.y,Rs.x,0,-Qs.y,Qs.x,0];return Du(e,Fr,Or,Br,Ga)?(Wa.crossVectors(As,Rs),e=[Wa.x,Wa.y,Wa.z],Du(e,Fr,Or,Br,Ga)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,_i).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(_i).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ls[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ls[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ls[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ls[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ls[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ls[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ls[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ls[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ls),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ls=[new j,new j,new j,new j,new j,new j,new j,new j],_i=new j,Va=new ki,Fr=new j,Or=new j,Br=new j,As=new j,Rs=new j,Qs=new j,Co=new j,Ga=new j,Wa=new j,js=new j,$m=[1,0,0,0,1,0,0,0,1];function Du(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){js.fromArray(i,r);let a=s.x*Math.abs(js.x)+s.y*Math.abs(js.y)+s.z*Math.abs(js.z),l=t.dot(js),c=e.dot(js),p=n.dot(js);if(Math.max(-Math.max(l,c,p),Math.min(l,c,p))>a)return!1}return!0}var hn=new j,Xa=new Ce,Jm=0,en=class extends Bi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Jm++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Pf,this.updateRanges=[],this.gpuType=Qn,this.version=0,this._normalizationScale=t!==void 0?yh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Xa.fromBufferAttribute(this,e),Xa.applyMatrix3(t),this.setXY(e,Xa.x,Xa.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)hn.fromBufferAttribute(this,e),hn.applyMatrix3(t),this.setXYZ(e,hn.x,hn.y,hn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)hn.fromBufferAttribute(this,e),hn.applyMatrix4(t),this.setXYZ(e,hn.x,hn.y,hn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)hn.fromBufferAttribute(this,e),hn.applyNormalMatrix(t),this.setXYZ(e,hn.x,hn.y,hn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)hn.fromBufferAttribute(this,e),hn.transformDirection(t),this.setXYZ(e,hn.x,hn.y,hn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Om(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Bm(t,this.array)}};var ko=class extends en{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Ho=class extends en{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Sn=class extends en{constructor(t,e,n){super(new Float32Array(t),e,n)}},Km=new ki,Po=new j,Nu=new j,Is=class{constructor(t=new j,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Km.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Po.subVectors(t,this.center);let e=Po.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Po,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Nu.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Po.copy(t.center).add(Nu)),this.expandByPoint(Po.copy(t.center).sub(Nu))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Qm=0,si=new Ne,Uu=new zi,zr=new j,Zn=new ki,Io=new ki,Di=new j,qa=new j,Ya=new j,bn=class i extends Bi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Qm++}),this.uuid=aa(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Dm(t)?Ho:ko)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new he().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return si.makeRotationFromQuaternion(t),this.applyMatrix4(si),this}rotateX(t){return si.makeRotationX(t),this.applyMatrix4(si),this}rotateY(t){return si.makeRotationY(t),this.applyMatrix4(si),this}rotateZ(t){return si.makeRotationZ(t),this.applyMatrix4(si),this}translate(t,e,n){return si.makeTranslation(t,e,n),this.applyMatrix4(si),this}scale(t,e,n){return si.makeScale(t,e,n),this.applyMatrix4(si),this}lookAt(t){return Uu.lookAt(t),Uu.updateMatrix(),this.applyMatrix4(Uu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(zr).negate(),this.translate(zr.x,zr.y,zr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Sn(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&ce("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ki);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ae("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new j(-1/0,-1/0,-1/0),new j(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Zn.setFromBufferAttribute(r),this.morphTargetsRelative?(qa.addVectors(this.boundingBox.min,Zn.min),Ya.addVectors(this.boundingBox.max,Zn.max),this.boundingBox.expandByPoint(qa),this.boundingBox.expandByPoint(Ya)):(this.boundingBox.expandByPoint(Zn.min),this.boundingBox.expandByPoint(Zn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ae('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Is);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ae("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new j,1/0);return}if(t){let n=this.boundingSphere.center;if(Zn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Io.setFromBufferAttribute(a),this.morphTargetsRelative?(qa.addVectors(Zn.min,Io.min),Ya.addVectors(Zn.max,Io.max),Zn.expandByPoint(qa),Zn.expandByPoint(Ya)):(Zn.expandByPoint(Io.min),Zn.expandByPoint(Io.max))}Zn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Di.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Di));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,p=a.count;c<p;c++)Di.fromBufferAttribute(a,c),l&&(zr.fromBufferAttribute(t,c),Di.add(zr)),s=Math.max(s,n.distanceToSquared(Di))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ae('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ae("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new en(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let I=0;I<n.count;I++)a[I]=new j,l[I]=new j;let p=new j,m=new j,h=new j,g=new Ce,_=new Ce,M=new Ce,f=new j,u=new j;function b(I,C,B){c[I]=c[C]=c[B]=1,p.fromBufferAttribute(n,I),m.fromBufferAttribute(n,C),h.fromBufferAttribute(n,B),g.fromBufferAttribute(r,I),_.fromBufferAttribute(r,C),M.fromBufferAttribute(r,B),m.sub(p),h.sub(p),_.sub(g),M.sub(g);let z=1/(_.x*M.y-M.x*_.y);isFinite(z)&&(f.copy(m).multiplyScalar(M.y).addScaledVector(h,-_.y).multiplyScalar(z),u.copy(h).multiplyScalar(_.x).addScaledVector(m,-M.x).multiplyScalar(z),a[I].add(f),a[C].add(f),a[B].add(f),l[I].add(u),l[C].add(u),l[B].add(u))}let P=this.groups;P.length===0&&(P=[{start:0,count:t.count}]);for(let I=0,C=P.length;I<C;++I){let B=P[I],z=B.start,D=B.count;for(let F=z,Y=Math.min(t.count,z+D);F<Y;F+=3)b(t.getX(F+0),t.getX(F+1),t.getX(F+2))}let R=new j,T=new j,S=new j,d=new j;function x(I){S.fromBufferAttribute(s,I),d.copy(S);let C=a[I];R.copy(C),R.sub(S.multiplyScalar(S.dot(C))).normalize(),R.lengthSq()===0&&(Math.abs(d.x)<.9?R.set(1,0,0):R.set(0,1,0),R.crossVectors(d,R).normalize()),T.crossVectors(d,C);let z=T.dot(l[I])<0?-1:1;o.setXYZW(I,R.x,R.y,R.z,z)}for(let I=0,C=n.count;I<C;++I)c[I]&&x(I);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new en(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let h=0,g=n.count;h<g;h++)n.setXYZ(h,0,0,0);let s=new j,r=new j,o=new j,a=new j,l=new j,c=new j,p=new j,m=new j;if(t)for(let h=0,g=t.count;h<g;h+=3){let _=t.getX(h+0),M=t.getX(h+1),f=t.getX(h+2);s.fromBufferAttribute(e,_),r.fromBufferAttribute(e,M),o.fromBufferAttribute(e,f),p.subVectors(o,r),m.subVectors(s,r),p.cross(m),a.fromBufferAttribute(n,_),l.fromBufferAttribute(n,M),c.fromBufferAttribute(n,f),a.add(p),l.add(p),c.add(p),n.setXYZ(_,a.x,a.y,a.z),n.setXYZ(M,l.x,l.y,l.z),n.setXYZ(f,c.x,c.y,c.z)}else for(let h=0,g=e.count;h<g;h+=3)s.fromBufferAttribute(e,h+0),r.fromBufferAttribute(e,h+1),o.fromBufferAttribute(e,h+2),p.subVectors(o,r),m.subVectors(s,r),p.cross(m),n.setXYZ(h+0,p.x,p.y,p.z),n.setXYZ(h+1,p.x,p.y,p.z),n.setXYZ(h+2,p.x,p.y,p.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Di.fromBufferAttribute(t,e),Di.normalize(),t.setXYZ(e,Di.x,Di.y,Di.z)}toNonIndexed(){function t(a,l){let c=a.array,p=a.itemSize,m=a.normalized,h=new c.constructor(l.length*p),g=0,_=0;for(let M=0,f=l.length;M<f;M++){a.isInterleavedBufferAttribute?g=l[M]*a.data.stride+a.offset:g=l[M]*p;for(let u=0;u<p;u++)h[_++]=c[g++]}return new en(h,p,m)}if(this.index===null)return ce("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let p=0,m=c.length;p<m;p++){let h=c[p],g=t(h,n);l.push(g)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],p=[];for(let m=0,h=c.length;m<h;m++){let g=c[m];p.push(g.toJSON(t.data))}p.length>0&&(s[l]=p,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let p=s[c];this.setAttribute(c,p.clone(e))}let r=t.morphAttributes;for(let c in r){let p=[],m=r[c];for(let h=0,g=m.length;h<g;h++)p.push(m[h].clone(e));this.morphAttributes[c]=p}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,p=o.length;c<p;c++){let m=o[c];this.addGroup(m.start,m.count,m.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Fu=new j,jm=new j,t0=new he,vi=class{constructor(t=new j(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Fu.subVectors(n,e).cross(jm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Fu),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||t0.getNormalMatrix(t),s=this.coplanarPoint(Fu).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},e0=0,sr=class extends Bi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:e0++}),this.uuid=aa(),this.name="",this.type="Material",this.blending=eo,this.side=Us,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=$u,this.blendDst=Ju,this.blendEquation=lr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ue(0,0,0),this.blendAlpha=0,this.depthFunc=qr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=wf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=fl,this.stencilZFail=fl,this.stencilZPass=fl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){ce(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ce(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Ue().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new vi().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ce().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ce().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var cs=new j,Ou=new j,Za=new j,$a=new j,Rl=class{constructor(t=new j,e=new j(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,cs)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=cs.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(cs.copy(this.origin).addScaledVector(this.direction,e),cs.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Ou.copy(t).add(e).multiplyScalar(.5),Za.copy(e).sub(t).normalize(),$a.copy(this.origin).sub(Ou);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Za),a=$a.dot(this.direction),l=-$a.dot(Za),c=$a.lengthSq(),p=Math.abs(1-o*o),m,h,g,_;if(p>0)if(m=o*l-a,h=o*a-l,_=r*p,m>=0)if(h>=-_)if(h<=_){let M=1/p;m*=M,h*=M,g=m*(m+o*h+2*a)+h*(o*m+h+2*l)+c}else h=r,m=Math.max(0,-(o*h+a)),g=-m*m+h*(h+2*l)+c;else h=-r,m=Math.max(0,-(o*h+a)),g=-m*m+h*(h+2*l)+c;else h<=-_?(m=Math.max(0,-(-o*r+a)),h=m>0?-r:Math.min(Math.max(-r,-l),r),g=-m*m+h*(h+2*l)+c):h<=_?(m=0,h=Math.min(Math.max(-r,-l),r),g=h*(h+2*l)+c):(m=Math.max(0,-(o*r+a)),h=m>0?r:Math.min(Math.max(-r,-l),r),g=-m*m+h*(h+2*l)+c);else h=o>0?-r:r,m=Math.max(0,-(o*h+a)),g=-m*m+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,m),s&&s.copy(Ou).addScaledVector(Za,h),g}intersectSphere(t,e){if(t.radius<0)return null;cs.subVectors(t.center,this.origin);let n=cs.dot(this.direction),s=cs.dot(cs)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,p=1/this.direction.y,m=1/this.direction.z,h=this.origin;return c>=0?(n=(t.min.x-h.x)*c,s=(t.max.x-h.x)*c):(n=(t.max.x-h.x)*c,s=(t.min.x-h.x)*c),p>=0?(r=(t.min.y-h.y)*p,o=(t.max.y-h.y)*p):(r=(t.max.y-h.y)*p,o=(t.min.y-h.y)*p),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),m>=0?(a=(t.min.z-h.z)*m,l=(t.max.z-h.z)*m):(a=(t.max.z-h.z)*m,l=(t.min.z-h.z)*m),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,cs)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,p=a.z,m=t.x-o.x,h=t.y-o.y,g=t.z-o.z,_=e.x-o.x,M=e.y-o.y,f=e.z-o.z,u=n.x-o.x,b=n.y-o.y,P=n.z-o.z,R=Math.abs(l),T=Math.abs(c),S=Math.abs(p),d,x,I,C,B,z,D,F,Y,$,U,J;if(R>=T&&R>=S?(I=l,z=m,Y=_,J=u,l>=0?(d=c,x=p,C=h,B=g,D=M,F=f,$=b,U=P):(d=p,x=c,C=g,B=h,D=f,F=M,$=P,U=b)):T>=S?(I=c,z=h,Y=M,J=b,c>=0?(d=p,x=l,C=g,B=m,D=f,F=_,$=P,U=u):(d=l,x=p,C=m,B=g,D=_,F=f,$=u,U=P)):(I=p,z=g,Y=f,J=P,p>=0?(d=l,x=c,C=m,B=h,D=_,F=M,$=u,U=b):(d=c,x=l,C=h,B=m,D=M,F=_,$=b,U=u)),I===0)return null;let Z=d/I,W=x/I,K=1/I,ot=C-Z*z,dt=B-W*z,k=D-Z*Y,ht=F-W*Y,ct=$-Z*J,pt=U-W*J,St=ct*ht-pt*k,at=ot*pt-dt*ct,mt=k*dt-ht*ot;if(s){if(St<0||at<0||mt<0)return null}else if((St<0||at<0||mt<0)&&(St>0||at>0||mt>0))return null;let ft=St+at+mt;if(ft===0)return null;let Ut=K*(St*z+at*Y+mt*J);return(ft>0?Ut<0:Ut>0)?null:this.at(Ut/ft,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Cl=class extends sr{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ue(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new oi,this.combine=Ku,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},kd=new Ne,tr=new Rl,Ja=new Is,Hd=new j,Ka=new j,Qa=new j,ja=new j,Vd=new j,Gd=new j,Wd=new j,tl=new Ce,el=new Ce,nl=new Ce,Bu=new Ke,il=new Ke,Xd=new j,sl=new j,Jt=class extends zi{constructor(t=new bn,e=new Cl){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],o=s.morphAttributes[t],a=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(o&&l){il.setScalar(0);for(let c=0,p=o.length;c<p;c++){let m=l[c];m!==0&&(Bu.fromBufferAttribute(o[c],e),a?il.addScaledVector(Bu,m):il.addScaledVector(Bu.sub(n),m))}n.add(il)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ja.copy(n.boundingSphere),Ja.applyMatrix4(r),tr.copy(t.ray).recast(t.near),!(Ja.containsPoint(tr.origin)===!1&&(tr.intersectSphere(Ja,Hd)===null||tr.origin.distanceToSquared(Hd)>(t.far-t.near)**2))&&(kd.copy(r).invert(),tr.copy(t.ray).applyMatrix4(kd),!(n.boundingBox!==null&&tr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,tr)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,p=r.attributes.uv1,m=r.attributes.normal,h=r.groups,g=r.drawRange;if(a!==null)if(Array.isArray(o))for(let _=0,M=h.length;_<M;_++){let f=h[_],u=o[f.materialIndex],b=Math.max(f.start,g.start),P=Math.min(a.count,Math.min(f.start+f.count,g.start+g.count));for(let R=b,T=P;R<T;R+=3){let S=a.getX(R),d=a.getX(R+1),x=a.getX(R+2);s=rl(this,u,t,n,c,p,m,S,d,x),s&&(s.faceIndex=Math.floor(R/3),s.face.materialIndex=f.materialIndex,e.push(s))}}else{let _=Math.max(0,g.start),M=Math.min(a.count,g.start+g.count);for(let f=_,u=M;f<u;f+=3){let b=a.getX(f),P=a.getX(f+1),R=a.getX(f+2);s=rl(this,o,t,n,c,p,m,b,P,R),s&&(s.faceIndex=Math.floor(f/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let _=0,M=h.length;_<M;_++){let f=h[_],u=o[f.materialIndex],b=Math.max(f.start,g.start),P=Math.min(l.count,Math.min(f.start+f.count,g.start+g.count));for(let R=b,T=P;R<T;R+=3){let S=R,d=R+1,x=R+2;s=rl(this,u,t,n,c,p,m,S,d,x),s&&(s.faceIndex=Math.floor(R/3),s.face.materialIndex=f.materialIndex,e.push(s))}}else{let _=Math.max(0,g.start),M=Math.min(l.count,g.start+g.count);for(let f=_,u=M;f<u;f+=3){let b=f,P=f+1,R=f+2;s=rl(this,o,t,n,c,p,m,b,P,R),s&&(s.faceIndex=Math.floor(f/3),e.push(s))}}}};function n0(i,t,e,n,s,r,o,a){let l;if(t.side===An?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===Us,a),l===null)return null;sl.copy(a),sl.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(sl);return c<e.near||c>e.far?null:{distance:c,point:sl.clone(),object:i}}function rl(i,t,e,n,s,r,o,a,l,c){i.getVertexAttribute("position",a,Ka),i.getVertexAttribute("position",l,Qa),i.getVertexAttribute("position",c,ja);let p=n0(i,t,e,n,Ka,Qa,ja,Xd);if(p){let m=new j;zo.getBarycoord(Xd,Ka,Qa,ja,m),s&&(i.getVertexAttribute("uv",a,tl),i.getVertexAttribute("uv",l,el),i.getVertexAttribute("uv",c,nl),p.uv=new Ce().addScaledVector(tl,m.x).addScaledVector(el,m.y).addScaledVector(nl,m.z)),r&&(i.getVertexAttribute("uv1",a,tl),i.getVertexAttribute("uv1",l,el),i.getVertexAttribute("uv1",c,nl),p.uv1=new Ce().addScaledVector(tl,m.x).addScaledVector(el,m.y).addScaledVector(nl,m.z)),o&&(i.getVertexAttribute("normal",a,Vd),i.getVertexAttribute("normal",l,Gd),i.getVertexAttribute("normal",c,Wd),p.normal=new j().addScaledVector(Vd,m.x).addScaledVector(Gd,m.y).addScaledVector(Wd,m.z),p.normal.dot(n.direction)>0&&p.normal.multiplyScalar(-1));let h={a,b:l,c,normal:new j,materialIndex:0};zo.getNormal(Ka,Qa,ja,h.normal),p.face=h,p.barycoord=m}return p}var yi=class extends kn{constructor(t=null,e=1,n=1,s,r,o,a,l,c=Ze,p=Ze,m,h){super(null,o,a,l,c,p,s,r,m,h),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var rr=class extends en{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},kr=new Ne,qd=new Ne,ol=[],Yd=new ki,i0=new Ne,Lo=new Jt,Do=new Is,Mi=class extends Jt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new rr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,i0)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ki),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,kr),Yd.copy(t.boundingBox).applyMatrix4(kr),this.boundingBox.union(Yd)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Is),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,kr),Do.copy(t.boundingSphere).applyMatrix4(kr),this.boundingSphere.union(Do)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Lo.geometry=this.geometry,Lo.material=this.material,Lo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Do.copy(this.boundingSphere),Do.applyMatrix4(n),t.ray.intersectsSphere(Do)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,kr),qd.multiplyMatrices(n,kr),Lo.matrixWorld=qd,Lo.raycast(t,ol);for(let o=0,a=ol.length;o<a;o++){let l=ol[o];l.instanceId=r,l.object=this,e.push(l)}ol.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new rr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new yi(new Float32Array(s*this.count),s,this.count,tc,Qn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},er=new Is,s0=new Ce(.5,.5),al=new j,or=class{constructor(t=new vi,e=new vi,n=new vi,s=new vi,r=new vi,o=new vi){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ri,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],p=r[4],m=r[5],h=r[6],g=r[7],_=r[8],M=r[9],f=r[10],u=r[11],b=r[12],P=r[13],R=r[14],T=r[15];if(s[0].setComponents(c-o,g-p,u-_,T-b).normalize(),s[1].setComponents(c+o,g+p,u+_,T+b).normalize(),s[2].setComponents(c+a,g+m,u+M,T+P).normalize(),s[3].setComponents(c-a,g-m,u-M,T-P).normalize(),n)s[4].setComponents(l,h,f,R).normalize(),s[5].setComponents(c-l,g-h,u-f,T-R).normalize();else if(s[4].setComponents(c-l,g-h,u-f,T-R).normalize(),e===ri)s[5].setComponents(c+l,g+h,u+f,T+R).normalize();else if(e===Fo)s[5].setComponents(l,h,f,R).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),er.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),er.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(er)}intersectsSprite(t){er.center.set(0,0,0);let e=s0.distanceTo(t.center);return er.radius=.7071067811865476+e,er.applyMatrix4(t.matrixWorld),this.intersectsSphere(er)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(al.x=s.normal.x>0?t.max.x:t.min.x,al.y=s.normal.y>0?t.max.y:t.min.y,al.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(al)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Zd=new Ne,Pl=class i{constructor(){this.coordinateSystem=ri,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Zd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new or),n[s].setFromProjectionMatrix(Zd,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new or),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Vo=class extends kn{constructor(t=[],e=ds,n,s,r,o,a,l,c,p){super(t,e,n,s,r,o,a,l,c,p),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}};var hs=class extends kn{constructor(t,e,n=Si,s,r,o,a=Ze,l=Ze,c,p=Oi,m=1){if(p!==Oi&&p!==Wi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:t,height:e,depth:m};super(h,s,r,o,a,l,p,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new $r(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Go=class extends hs{constructor(t,e=Si,n=ds,s,r,o=Ze,a=Ze,l,c=Oi){let p={width:t,height:t,depth:1},m=[p,p,p,p,p,p];super(t,t,e,n,s,r,o,a,l,c),this.image=m,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Wo=class extends kn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Kr=class i extends bn{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],p=[],m=[],h=0,g=0;_("z","y","x",-1,-1,n,e,t,o,r,0),_("z","y","x",1,-1,n,e,-t,o,r,1),_("x","z","y",1,1,t,n,e,s,o,2),_("x","z","y",1,-1,t,n,-e,s,o,3),_("x","y","z",1,-1,t,e,n,s,r,4),_("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Sn(c,3)),this.setAttribute("normal",new Sn(p,3)),this.setAttribute("uv",new Sn(m,2));function _(M,f,u,b,P,R,T,S,d,x,I){let C=R/d,B=T/x,z=R/2,D=T/2,F=S/2,Y=d+1,$=x+1,U=0,J=0,Z=new j;for(let W=0;W<$;W++){let K=W*B-D;for(let ot=0;ot<Y;ot++){let dt=ot*C-z;Z[M]=dt*b,Z[f]=K*P,Z[u]=F,c.push(Z.x,Z.y,Z.z),Z[M]=0,Z[f]=0,Z[u]=S>0?1:-1,p.push(Z.x,Z.y,Z.z),m.push(ot/d),m.push(1-W/x),U+=1}}for(let W=0;W<x;W++)for(let K=0;K<d;K++){let ot=h+K+Y*W,dt=h+K+Y*(W+1),k=h+(K+1)+Y*(W+1),ht=h+(K+1)+Y*W;l.push(ot,dt,ht),l.push(dt,k,ht),J+=6}a.addGroup(g,J,I),g+=J,h+=U}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Xo=class i extends bn{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new j,p=new Ce;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let m=0,h=3;m<=e;m++,h+=3){let g=n+m/e*s;c.x=t*Math.cos(g),c.y=t*Math.sin(g),o.push(c.x,c.y,c.z),a.push(0,0,1),p.x=(o[h]/t+1)/2,p.y=(o[h+1]/t+1)/2,l.push(p.x,p.y)}for(let m=1;m<=e;m++)r.push(m,m+1,0);this.setIndex(r),this.setAttribute("position",new Sn(o,3)),this.setAttribute("normal",new Sn(a,3)),this.setAttribute("uv",new Sn(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}};var wn=class i extends bn{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,p=l+1,m=t/a,h=e/l,g=[],_=[],M=[],f=[];for(let u=0;u<p;u++){let b=u*h-o;for(let P=0;P<c;P++){let R=P*m-r;_.push(R,-b,0),M.push(0,0,1),f.push(P/a),f.push(1-u/l)}}for(let u=0;u<l;u++)for(let b=0;b<a;b++){let P=b+c*u,R=b+c*(u+1),T=b+1+c*(u+1),S=b+1+c*u;g.push(P,R,S),g.push(R,T,S)}this.setIndex(g),this.setAttribute("position",new Sn(_,3)),this.setAttribute("normal",new Sn(M,3)),this.setAttribute("uv",new Sn(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var qo=class i extends bn{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,p=[],m=new j,h=new j,g=[],_=[],M=[],f=[];for(let u=0;u<=n;u++){let b=[],P=u/n,R=o+P*a,T=t*Math.cos(R),S=Math.sqrt(t*t-T*T),d=0;u===0&&o===0?d=.5/e:u===n&&l===Math.PI&&(d=-.5/e);for(let x=0;x<=e;x++){let I=x/e,C=s+I*r;m.x=-S*Math.cos(C),m.y=T,m.z=S*Math.sin(C),_.push(m.x,m.y,m.z),h.copy(m).normalize(),M.push(h.x,h.y,h.z),f.push(I+d,1-P),b.push(c++)}p.push(b)}for(let u=0;u<n;u++)for(let b=0;b<e;b++){let P=p[u][b+1],R=p[u][b],T=p[u+1][b],S=p[u+1][b+1];(u!==0||o>0)&&g.push(P,R,S),(u!==n-1||l<Math.PI)&&g.push(R,T,S)}this.setIndex(g),this.setAttribute("position",new Sn(_,3)),this.setAttribute("normal",new Sn(M,3)),this.setAttribute("uv",new Sn(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function ur(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if($d(s))s.isRenderTargetTexture?(ce("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if($d(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Un(i){let t={};for(let e=0;e<i.length;e++){let n=ur(i[e]);for(let s in n)t[s]=n[s]}return t}function $d(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function r0(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Mh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ae.workingColorSpace}var Ff={clone:ur,merge:Un},o0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,a0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,an=class extends sr{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=o0,this.fragmentShader=a0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ur(t.uniforms),this.uniformsGroups=r0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Ue().setHex(s.value);break;case"v2":this.uniforms[n].value=new Ce().fromArray(s.value);break;case"v3":this.uniforms[n].value=new j().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Ke().fromArray(s.value);break;case"m3":this.uniforms[n].value=new he().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Ne().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Il=class extends an{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Ll=class extends sr{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Sf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Dl=class extends sr{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Hr(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function ll(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Ls=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Nl=class extends Ls{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ku,endingEnd:ku}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Hu:r=t,a=2*e-n;break;case Vu:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Hu:o=t,l=2*n-e;break;case Vu:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,p=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*p,this._offsetNext=o*p}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,p=this._offsetPrev,m=this._offsetNext,h=this._weightPrev,g=this._weightNext,_=(n-e)/(s-e),M=_*_,f=M*_,u=-h*f+2*h*M-h*_,b=(1+h)*f+(-1.5-2*h)*M+(-.5+h)*_+1,P=(-1-g)*f+(1.5+g)*M+.5*_,R=g*f-g*M;for(let T=0;T!==a;++T)r[T]=u*o[p+T]+b*o[c+T]+P*o[l+T]+R*o[m+T];return r}},Ul=class extends Ls{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,p=(n-e)/(s-e),m=1-p;for(let h=0;h!==a;++h)r[h]=o[c+h]*m+o[l+h]*p;return r}},Fl=class extends Ls{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Ol=class extends Ls{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,p=this.inTangents,m=this.outTangents;if(!p||!m){let _=(n-e)/(s-e),M=1-_;for(let f=0;f!==a;++f)r[f]=o[c+f]*M+o[l+f]*_;return r}let h=a*2,g=t-1;for(let _=0;_!==a;++_){let M=o[c+_],f=o[l+_],u=g*h+_*2,b=m[u],P=m[u+1],R=t*h+_*2,T=p[R],S=p[R+1],d=c0(n,e,b,T,s);r[_]=Of(d,M,P,S,f)}return r}};function Of(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function l0(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function c0(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=Of(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let l=l0(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Jn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Hr(e,this.TimeBufferType),this.values=Hr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Hr(t.times,Array),values:Hr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),ll(t.settings)&&(n.settings={inTangents:Hr(t.settings.inTangents,Array),outTangents:Hr(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Fl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ul(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Nl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Ol(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case No:e=this.InterpolantFactoryMethodDiscrete;break;case bl:e=this.InterpolantFactoryMethodLinear;break;case dl:e=this.InterpolantFactoryMethodSmooth;break;case zu:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ce("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return No;case this.InterpolantFactoryMethodLinear:return bl;case this.InterpolantFactoryMethodSmooth:return dl;case this.InterpolantFactoryMethodBezier:return zu}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;ll(this.settings)&&(Jd(this.settings.inTangents,t),Jd(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;ll(this.settings)&&(Kd(this.settings.inTangents,t),Kd(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(ae("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(ae("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){ae("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){ae("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&Um(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){ae("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===dl,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],p=t[a+1];if(c!==p&&(a!==1||c!==t[0]))if(s)l=!0;else{let m=a*n,h=m-n,g=m+n;for(let _=0;_!==n;++_){let M=e[m+_];if(M!==e[h+_]||M!==e[g+_]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let m=a*n,h=o*n;for(let g=0;g!==n;++g)e[h+g]=e[m+g]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,ll(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Jd(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Kd(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Jn.prototype.ValueTypeName="";Jn.prototype.TimeBufferType=Float32Array;Jn.prototype.ValueBufferType=Float32Array;Jn.prototype.DefaultInterpolation=bl;var Ds=class extends Jn{constructor(t,e,n){super(t,e,n)}};Ds.prototype.ValueTypeName="bool";Ds.prototype.ValueBufferType=Array;Ds.prototype.DefaultInterpolation=No;Ds.prototype.InterpolantFactoryMethodLinear=void 0;Ds.prototype.InterpolantFactoryMethodSmooth=void 0;var Bl=class extends Jn{constructor(t,e,n,s){super(t,e,n,s)}};Bl.prototype.ValueTypeName="color";var zl=class extends Jn{constructor(t,e,n,s){super(t,e,n,s)}};zl.prototype.ValueTypeName="number";var kl=class extends Ls{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let p=c+a;c!==p;c+=4)on.slerpFlat(r,0,o,c-a,o,c,l);return r}},Yo=class extends Jn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new kl(this.times,this.values,this.getValueSize(),t)}};Yo.prototype.ValueTypeName="quaternion";Yo.prototype.InterpolantFactoryMethodSmooth=void 0;var Ns=class extends Jn{constructor(t,e,n){super(t,e,n)}};Ns.prototype.ValueTypeName="string";Ns.prototype.ValueBufferType=Array;Ns.prototype.DefaultInterpolation=No;Ns.prototype.InterpolantFactoryMethodLinear=void 0;Ns.prototype.InterpolantFactoryMethodSmooth=void 0;var Hl=class extends Jn{constructor(t,e,n,s){super(t,e,n,s)}};Hl.prototype.ValueTypeName="vector";var pl={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(Qd(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!Qd(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Qd(i){try{let t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var Vl=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(p){a++,r===!1&&s.onStart!==void 0&&s.onStart(p,o,a),r=!0},this.itemEnd=function(p){o++,s.onProgress!==void 0&&s.onProgress(p,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(p){s.onError!==void 0&&s.onError(p)},this.resolveURL=function(p){return p=p.normalize("NFC"),l?l(p):p},this.setURLModifier=function(p){return l=p,this},this.addHandler=function(p,m){return c.push(p,m),this},this.removeHandler=function(p){let m=c.indexOf(p);return m!==-1&&c.splice(m,2),this},this.getHandler=function(p){for(let m=0,h=c.length;m<h;m+=2){let g=c[m],_=c[m+1];if(g.global&&(g.lastIndex=0),g.test(p))return _}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Bf=new Vl,Qr=class{constructor(t){this.manager=t!==void 0?t:Bf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Qr.DEFAULT_MATERIAL_NAME="__DEFAULT";var Vr=new WeakMap,Gl=class extends Qr{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=pl.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0);else{let m=Vr.get(o);m===void 0&&(m=[],Vr.set(o,m)),m.push({onLoad:e,onError:s})}return o}let a=Yr("img");function l(){p(),e&&e(this);let m=Vr.get(this)||[];for(let h=0;h<m.length;h++){let g=m[h];g.onLoad&&g.onLoad(this)}Vr.delete(this),r.manager.itemEnd(t)}function c(m){p(),s&&s(m),pl.remove(`image:${t}`);let h=Vr.get(this)||[];for(let g=0;g<h.length;g++){let _=h[g];_.onError&&_.onError(m)}Vr.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function p(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),pl.add(`image:${t}`,a),r.manager.itemStart(t),a.fetchPriority=this.priority,a.src=t,a}};var Zo=class extends Qr{constructor(t){super(t)}load(t,e,n,s){let r=new kn,o=new Gl(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}};var cl=new j,ul=new on,Ni=new j,$o=class extends zi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ne,this.projectionMatrix=new Ne,this.projectionMatrixInverse=new Ne,this.coordinateSystem=ri,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(cl,ul,Ni),Ni.x===1&&Ni.y===1&&Ni.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(cl,ul,Ni.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(cl,ul,Ni),Ni.x===1&&Ni.y===1&&Ni.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(cl,ul,Ni.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Cs=new j,jd=new Ce,tf=new Ce,Tn=class extends $o{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=wl*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(gu*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return wl*2*Math.atan(Math.tan(gu*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Cs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Cs.x,Cs.y).multiplyScalar(-t/Cs.z),Cs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Cs.x,Cs.y).multiplyScalar(-t/Cs.z)}getViewSize(t,e){return this.getViewBounds(t,jd,tf),e.subVectors(tf,jd)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(gu*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Wl=class extends $o{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,p=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=p*this.view.offsetY,l=a-p*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var Jo=class extends bn{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Gr=-90,Wr=1,jr=class extends zi{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Tn(Gr,Wr,t,e);s.layers=this.layers,this.add(s);let r=new Tn(Gr,Wr,t,e);r.layers=this.layers,this.add(r);let o=new Tn(Gr,Wr,t,e);o.layers=this.layers,this.add(o);let a=new Tn(Gr,Wr,t,e);a.layers=this.layers,this.add(a);let l=new Tn(Gr,Wr,t,e);l.layers=this.layers,this.add(l);let c=new Tn(Gr,Wr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===ri)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Fo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,p]=this.children,m=t.getRenderTarget(),h=t.getActiveCubeFace(),g=t.getActiveMipmapLevel(),_=t.xr.enabled;t.xr.enabled=!1;let M=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let f=!1;t.isWebGLRenderer===!0?f=t.state.buffers.depth.getReversed():f=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=M,t.setRenderTarget(n,5,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,p),t.setRenderTarget(m,h,g),t.xr.enabled=_,n.texture.needsPMREMUpdate=!0}},Xl=class extends Tn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Sh="\\[\\]\\.:\\/",u0=new RegExp("["+Sh+"]","g"),bh="[^"+Sh+"]",h0="[^"+Sh.replace("\\.","")+"]",d0=/((?:WC+[\/:])*)/.source.replace("WC",bh),f0=/(WCOD+)?/.source.replace("WCOD",h0),p0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",bh),m0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",bh),g0=new RegExp("^"+d0+f0+p0+m0+"$"),x0=["material","materials","bones","map"],hl=["__proto__","constructor","prototype"],Gu=class{constructor(t,e,n){let s=n||Je.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Je=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(u0,"")}static parseTrackName(t){let e=g0.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);x0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){ce("PropertyBinding: No target node found for track: "+this.path+".");return}if(hl.includes(n)||hl.includes(e.objectIndex)||hl.includes(s)||hl.includes(r)){ae("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){ae("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){ae("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){ae("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let p=0;p<t.length;p++)if(t[p].name===c){c=p;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){ae("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){ae("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){ae("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){ae("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;ae("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){ae("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){ae("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){ae("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Je.Composite=Gu;Je.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Je.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Je.prototype.GetterByBindingType=[Je.prototype._getValue_direct,Je.prototype._getValue_array,Je.prototype._getValue_arrayElement,Je.prototype._getValue_toArray];Je.prototype.SetterByBindingTypeAndVersioning=[[Je.prototype._setValue_direct,Je.prototype._setValue_direct_setNeedsUpdate,Je.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Je.prototype._setValue_array,Je.prototype._setValue_array_setNeedsUpdate,Je.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Je.prototype._setValue_arrayElement,Je.prototype._setValue_arrayElement_setNeedsUpdate,Je.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Je.prototype._setValue_fromArray,Je.prototype._setValue_fromArray_setNeedsUpdate,Je.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Ky=new Float32Array(1);var Ch=class Ch{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};Ch.prototype.isMatrix2=!0;var Wu=Ch;function wh(i,t,e,n){let s=_0(n);switch(e){case hh:return i*t;case tc:return i*t/s.components*s.byteLength;case ec:return i*t/s.components*s.byteLength;case Os:return i*t*2/s.components*s.byteLength;case nc:return i*t*2/s.components*s.byteLength;case dh:return i*t*3/s.components*s.byteLength;case Vn:return i*t*4/s.components*s.byteLength;case ic:return i*t*4/s.components*s.byteLength;case ea:case na:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ia:case sa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case rc:case ac:return Math.max(i,16)*Math.max(t,8)/4;case sc:case oc:return Math.max(i,8)*Math.max(t,8)/2;case lc:case cc:case hc:case dc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case uc:case ra:case fc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case pc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case mc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case gc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case xc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case _c:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case vc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case yc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Mc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Sc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case bc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case wc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Ec:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Tc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Ac:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Rc:case Cc:case Pc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Ic:case Lc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case oa:case Dc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function _0(i){switch(i){case Kn:case ah:return{byteLength:1,components:1};case no:case lh:case bi:return{byteLength:2,components:1};case Ql:case jl:return{byteLength:2,components:4};case Si:case Kl:case Qn:return{byteLength:4,components:1};case ch:case uh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?ce("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function op(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function y0(i){let t=new WeakMap;function e(l,c){let p=l.array,m=l.usage,h=p.byteLength,g=i.createBuffer();i.bindBuffer(c,g),i.bufferData(c,p,m),l.onUploadCallback();let _;if(p instanceof Float32Array)_=i.FLOAT;else if(typeof Float16Array<"u"&&p instanceof Float16Array)_=i.HALF_FLOAT;else if(p instanceof Uint16Array)_=i.UNSIGNED_SHORT;else if(p instanceof Int16Array)_=i.SHORT;else if(p instanceof Uint32Array)_=i.UNSIGNED_INT;else if(p instanceof Int32Array)_=i.INT;else if(p instanceof Int8Array)_=i.BYTE;else if(p instanceof Uint8Array)_=i.UNSIGNED_BYTE;else if(p instanceof Uint8ClampedArray)_=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+p);return{buffer:g,type:_,bytesPerElement:p.BYTES_PER_ELEMENT,version:l.version,size:h}}function n(l,c,p){let m=c.array,h=c.updateRanges;if(i.bindBuffer(p,l),h.length===0)i.bufferSubData(p,0,m);else{h.sort(s);let g=0;for(let _=1;_<h.length;_++){let M=h[g],f=h[_];f.start<=M.start+M.count+1?M.count=Math.max(M.count,f.start+f.count-M.start):(++g,h[g]=f)}h.length=g+1;for(let _=0,M=h.length;_<M;_++){let f=h[_];i.bufferSubData(p,f.start*m.BYTES_PER_ELEMENT,m,f.start,f.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let m=t.get(l);(!m||m.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let p=t.get(l);if(p===void 0)t.set(l,e(l,c));else if(p.version<l.version){if(p.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(p.buffer,l,c),p.version=l.version}}return{get:r,remove:o,update:a}}var M0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,S0=`#ifdef USE_ALPHAHASH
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
#endif`,b0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,w0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,E0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,T0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,A0=`#ifdef USE_AOMAP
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
#endif`,R0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,C0=`#ifdef USE_BATCHING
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
#endif`,P0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,I0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,L0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,D0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,N0=`#ifdef USE_IRIDESCENCE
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
#endif`,U0=`#ifdef USE_BUMPMAP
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
#endif`,F0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,O0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,B0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,z0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,k0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,H0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,V0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,G0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,W0=`#define PI 3.141592653589793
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
} // validated`,X0=`vec3 transformedNormal = objectNormal;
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
#endif`,q0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Y0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Z0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,$0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,J0="gl_FragColor = linearToOutputTexel( gl_FragColor );",K0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Q0=`#ifdef USE_ENVMAP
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
#endif`,j0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,tg=`#ifdef USE_ENVMAP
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
#endif`,eg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ng=`#ifdef USE_ENVMAP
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
#endif`,ig=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,sg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,rg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,og=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ag=`#ifdef USE_GRADIENTMAP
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
}`,lg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,cg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ug=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,hg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,dg=`#ifdef USE_ANISOTROPY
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
#endif`,fg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,pg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,mg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,gg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,xg=`PhysicalMaterial material;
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
#endif`,_g=`uniform sampler2D dfgLUT;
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
}`,vg=`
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
#endif`,yg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Mg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Sg=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,bg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,wg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Eg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Tg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ag=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Rg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Cg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Pg=`#if defined( USE_POINTS_UV )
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
#endif`,Ig=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Lg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Dg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ng=`#if defined( USE_MORPHCOLORS )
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
#endif`,Ug=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Fg=`#ifdef USE_MORPHTARGETS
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
#endif`,Og=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Bg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,zg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,kg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Hg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Vg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Gg=`#ifdef USE_NORMALMAP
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
#endif`,Wg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Xg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,qg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Yg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Zg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,$g=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Jg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Kg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Qg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,jg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,tx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ex=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,nx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ix=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,sx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,rx=`float getShadowMask() {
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
}`,ox=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ax=`#ifdef USE_SKINNING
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
#endif`,lx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,cx=`#ifdef USE_SKINNING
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
#endif`,ux=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,hx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,dx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,fx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,px=`#ifdef USE_TRANSMISSION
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
#endif`,mx=`#ifdef USE_TRANSMISSION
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
#endif`,gx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_x=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,yx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Mx=`uniform sampler2D t2D;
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
}`,Sx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,bx=`uniform float backgroundBlurriness;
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
}`,wx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ex=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Tx=`#include <common>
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
}`,Ax=`#if DEPTH_PACKING == 3200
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
}`,Rx=`#define DISTANCE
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
}`,Cx=`#define DISTANCE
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
}`,Px=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ix=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Lx=`uniform float scale;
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
}`,Dx=`uniform vec3 diffuse;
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
}`,Nx=`#include <common>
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
}`,Ux=`uniform vec3 diffuse;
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
}`,Fx=`#define LAMBERT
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
}`,Ox=`#define LAMBERT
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
}`,Bx=`#define MATCAP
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
}`,zx=`#define MATCAP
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
}`,kx=`#define NORMAL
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
}`,Hx=`#define NORMAL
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
}`,Vx=`#define PHONG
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
}`,Gx=`#define PHONG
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
}`,Wx=`#define STANDARD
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
}`,Xx=`#define STANDARD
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
}`,qx=`#define TOON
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
}`,Yx=`#define TOON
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
}`,Zx=`uniform float size;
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
}`,$x=`uniform vec3 diffuse;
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
}`,Jx=`#include <common>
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
}`,Kx=`uniform vec3 color;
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
}`,Qx=`uniform float rotation;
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
}`,jx=`uniform vec3 diffuse;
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
}`,ye={alphahash_fragment:M0,alphahash_pars_fragment:S0,alphamap_fragment:b0,alphamap_pars_fragment:w0,alphatest_fragment:E0,alphatest_pars_fragment:T0,aomap_fragment:A0,aomap_pars_fragment:R0,batching_pars_vertex:C0,batching_vertex:P0,begin_vertex:I0,beginnormal_vertex:L0,bsdfs:D0,iridescence_fragment:N0,bumpmap_pars_fragment:U0,clipping_planes_fragment:F0,clipping_planes_pars_fragment:O0,clipping_planes_pars_vertex:B0,clipping_planes_vertex:z0,color_fragment:k0,color_pars_fragment:H0,color_pars_vertex:V0,color_vertex:G0,common:W0,defaultnormal_vertex:X0,displacementmap_pars_vertex:q0,displacementmap_vertex:Y0,emissivemap_fragment:Z0,emissivemap_pars_fragment:$0,colorspace_fragment:J0,colorspace_pars_fragment:K0,envmap_fragment:Q0,envmap_common_pars_fragment:j0,envmap_pars_fragment:tg,envmap_pars_vertex:eg,envmap_physical_pars_fragment:dg,envmap_vertex:ng,fog_vertex:ig,fog_pars_vertex:sg,fog_fragment:rg,fog_pars_fragment:og,gradientmap_pars_fragment:ag,lightmap_pars_fragment:lg,lights_lambert_fragment:cg,lights_lambert_pars_fragment:ug,lights_pars_begin:hg,lights_toon_fragment:fg,lights_toon_pars_fragment:pg,lights_phong_fragment:mg,lights_phong_pars_fragment:gg,lights_physical_fragment:xg,lights_physical_pars_fragment:_g,lights_fragment_begin:vg,lights_fragment_maps:yg,lights_fragment_end:Mg,lightprobes_pars_fragment:Sg,logdepthbuf_fragment:bg,logdepthbuf_pars_fragment:wg,logdepthbuf_pars_vertex:Eg,logdepthbuf_vertex:Tg,map_fragment:Ag,map_pars_fragment:Rg,map_particle_fragment:Cg,map_particle_pars_fragment:Pg,metalnessmap_fragment:Ig,metalnessmap_pars_fragment:Lg,morphinstance_vertex:Dg,morphcolor_vertex:Ng,morphnormal_vertex:Ug,morphtarget_pars_vertex:Fg,morphtarget_vertex:Og,normal_fragment_begin:Bg,normal_fragment_maps:zg,normal_pars_fragment:kg,normal_pars_vertex:Hg,normal_vertex:Vg,normalmap_pars_fragment:Gg,clearcoat_normal_fragment_begin:Wg,clearcoat_normal_fragment_maps:Xg,clearcoat_pars_fragment:qg,iridescence_pars_fragment:Yg,opaque_fragment:Zg,packing:$g,premultiplied_alpha_fragment:Jg,project_vertex:Kg,dithering_fragment:Qg,dithering_pars_fragment:jg,roughnessmap_fragment:tx,roughnessmap_pars_fragment:ex,shadowmap_pars_fragment:nx,shadowmap_pars_vertex:ix,shadowmap_vertex:sx,shadowmask_pars_fragment:rx,skinbase_vertex:ox,skinning_pars_vertex:ax,skinning_vertex:lx,skinnormal_vertex:cx,specularmap_fragment:ux,specularmap_pars_fragment:hx,tonemapping_fragment:dx,tonemapping_pars_fragment:fx,transmission_fragment:px,transmission_pars_fragment:mx,uv_pars_fragment:gx,uv_pars_vertex:xx,uv_vertex:_x,worldpos_vertex:vx,background_vert:yx,background_frag:Mx,backgroundCube_vert:Sx,backgroundCube_frag:bx,cube_vert:wx,cube_frag:Ex,depth_vert:Tx,depth_frag:Ax,distance_vert:Rx,distance_frag:Cx,equirect_vert:Px,equirect_frag:Ix,linedashed_vert:Lx,linedashed_frag:Dx,meshbasic_vert:Nx,meshbasic_frag:Ux,meshlambert_vert:Fx,meshlambert_frag:Ox,meshmatcap_vert:Bx,meshmatcap_frag:zx,meshnormal_vert:kx,meshnormal_frag:Hx,meshphong_vert:Vx,meshphong_frag:Gx,meshphysical_vert:Wx,meshphysical_frag:Xx,meshtoon_vert:qx,meshtoon_frag:Yx,points_vert:Zx,points_frag:$x,shadow_vert:Jx,shadow_frag:Kx,sprite_vert:Qx,sprite_frag:jx},ua=class extends Hn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Vo(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Kr(5,5,5),r=new an({name:"CubemapFromEquirect",uniforms:ur(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:An,blending:ar});r.uniforms.tEquirect.value=e;let o=new Jt(s,r),a=e.minFilter;return e.minFilter===Gi&&(e.minFilter=rn),new jr(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},Oc=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new jr(1,10,null),this._boxMesh=new Jt(new Kr(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===ds||t.mapping===Fs?(this._cubemapMaterial===null&&(this._cubemapMaterial=kf(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=zf(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=kf(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=zf(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Bc(i,t,e){return new ua(i,{minFilter:Gi,generateMipmaps:t,type:bi,colorSpace:nr,depthBuffer:e})}function so(i,t,e){return new an({name:i,uniforms:t,vertexShader:ye.cube_vert,fragmentShader:e,side:An,blending:ar,depthTest:!1,depthWrite:!1})}function zf(i){return so(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function kf(i){return so(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var t_=256,Hf=256,e_=512,Lh=class{constructor(t){this._cubeMapGenerator=new Oc(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(Nc(6/r),16),t_),a=Math.min(2*o,Hf),l=2/a,c=2/o,p=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=Bc(o,!1,!1),n.texture.minFilter=rn);let m=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=n_());let h=this._blurMaterial.uniforms;return h.envMap.value=m.texture,h.falloff.value=-.5/(p*p),h.level.value=Math.log2(m.width/a),h.sourceSize.value=a,h.radius.value=o>16?Math.ceil(4*p/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===ds||t.mapping===Fs?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Nc(s),Hf),e_);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Bc(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function n_(){return so("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Bt={common:{diffuse:{value:new Ue(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new he},alphaMap:{value:null},alphaMapTransform:{value:new he},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new he}},envmap:{envMap:{value:null},envMapRotation:{value:new he},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new he}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new he}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new he},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new he},normalScale:{value:new Ce(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new he},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new he}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new he}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new he}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ue(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ue(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new he},alphaTest:{value:0},uvTransform:{value:new he}},sprite:{diffuse:{value:new Ue(16777215)},opacity:{value:1},center:{value:new Ce(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new he},alphaMap:{value:null},alphaMapTransform:{value:new he},alphaTest:{value:0}}},qi={basic:{uniforms:Un([Bt.common,Bt.specularmap,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.fog]),vertexShader:ye.meshbasic_vert,fragmentShader:ye.meshbasic_frag},lambert:{uniforms:Un([Bt.common,Bt.specularmap,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.fog,Bt.lights,{emissive:{value:new Ue(0)},envMapIntensity:{value:1}}]),vertexShader:ye.meshlambert_vert,fragmentShader:ye.meshlambert_frag},phong:{uniforms:Un([Bt.common,Bt.specularmap,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.fog,Bt.lights,{emissive:{value:new Ue(0)},specular:{value:new Ue(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ye.meshphong_vert,fragmentShader:ye.meshphong_frag},standard:{uniforms:Un([Bt.common,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.roughnessmap,Bt.metalnessmap,Bt.fog,Bt.lights,{emissive:{value:new Ue(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ye.meshphysical_vert,fragmentShader:ye.meshphysical_frag},toon:{uniforms:Un([Bt.common,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.gradientmap,Bt.fog,Bt.lights,{emissive:{value:new Ue(0)}}]),vertexShader:ye.meshtoon_vert,fragmentShader:ye.meshtoon_frag},matcap:{uniforms:Un([Bt.common,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.fog,{matcap:{value:null}}]),vertexShader:ye.meshmatcap_vert,fragmentShader:ye.meshmatcap_frag},points:{uniforms:Un([Bt.points,Bt.fog]),vertexShader:ye.points_vert,fragmentShader:ye.points_frag},dashed:{uniforms:Un([Bt.common,Bt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ye.linedashed_vert,fragmentShader:ye.linedashed_frag},depth:{uniforms:Un([Bt.common,Bt.displacementmap]),vertexShader:ye.depth_vert,fragmentShader:ye.depth_frag},normal:{uniforms:Un([Bt.common,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,{opacity:{value:1}}]),vertexShader:ye.meshnormal_vert,fragmentShader:ye.meshnormal_frag},sprite:{uniforms:Un([Bt.sprite,Bt.fog]),vertexShader:ye.sprite_vert,fragmentShader:ye.sprite_frag},background:{uniforms:{uvTransform:{value:new he},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ye.background_vert,fragmentShader:ye.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new he}},vertexShader:ye.backgroundCube_vert,fragmentShader:ye.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ye.cube_vert,fragmentShader:ye.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ye.equirect_vert,fragmentShader:ye.equirect_frag},distance:{uniforms:Un([Bt.common,Bt.displacementmap,{referencePosition:{value:new j},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ye.distance_vert,fragmentShader:ye.distance_frag},shadow:{uniforms:Un([Bt.lights,Bt.fog,{color:{value:new Ue(0)},opacity:{value:1}}]),vertexShader:ye.shadow_vert,fragmentShader:ye.shadow_frag}};qi.physical={uniforms:Un([qi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new he},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new he},clearcoatNormalScale:{value:new Ce(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new he},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new he},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new he},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new he},sheen:{value:0},sheenColor:{value:new Ue(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new he},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new he},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new he},transmissionSamplerSize:{value:new Ce},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new he},attenuationDistance:{value:0},attenuationColor:{value:new Ue(0)},specularColor:{value:new Ue(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new he},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new he},anisotropyVector:{value:new Ce},anisotropyMap:{value:null},anisotropyMapTransform:{value:new he}}]),vertexShader:ye.meshphysical_vert,fragmentShader:ye.meshphysical_frag};var Uc={r:0,b:0,g:0},i_=new Ne,ap=new he;ap.set(-1,0,0,0,1,0,0,0,1);function s_(i,t,e,n,s,r){let o=new Ue(0),a=s===!0?0:1,l,c,p=null,m=0,h=null,g=new WeakMap,_=null;function M(T){let S=T.isScene===!0?T.background:null;if(S&&S.isTexture){let d=S.mapping;(d===ds||d===Fs||d===jo||d===ta)&&T.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=f(T):S=t.get(S)}return S}function f(T){let S=T.background,d=g.get(T);d===void 0&&(d={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){d.texture.removeEventListener("dispose",d.onTextureDispose),d.texture=null,d.renderTarget.dispose(),d.renderTarget=null}},g.set(T,d));let x=T.backgroundBlurriness;if(d.texture!==S||d.version!==S.pmremVersion||d.blurriness!==x){let I=S.image;if(!(I&&(S.isCubeTexture===!0?I.length===6&&I.includes(void 0)===!1:I.height>0)))return null;_===null&&(_=new Lh(i)),d.renderTarget=_.fromTexture(S,x,d.renderTarget),d.texture!==S&&(d.texture!==null&&d.texture.removeEventListener("dispose",d.onTextureDispose),S.addEventListener("dispose",d.onTextureDispose),d.texture=S),d.version=S.pmremVersion,d.blurriness=x}return d.renderTarget.texture}function u(T){let S=!1,d=M(T);d===null?P(o,a):d&&d.isColor&&(P(d,1),S=!0);let x=i.xr.getEnvironmentBlendMode();x==="additive"?e.buffers.color.setClear(0,0,0,1,r):x==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||S)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function b(T,S){let d=M(S);d&&d.isCubeTexture?(c===void 0&&(c=new Jt(new Kr(1,1,1),new an({name:"BackgroundCubeMaterial",uniforms:ur(qi.backgroundCube.uniforms),vertexShader:qi.backgroundCube.vertexShader,fragmentShader:qi.backgroundCube.fragmentShader,side:An,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(x,I,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=d,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(i_.makeRotationFromEuler(S.backgroundRotation)).transpose(),d.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(ap),c.material.toneMapped=Ae.getTransfer(d.colorSpace)!==ze,(p!==d||m!==d.version||h!==i.toneMapping)&&(c.material.needsUpdate=!0,p=d,m=d.version,h=i.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null)):d&&d.isTexture&&(l===void 0&&(l=new Jt(new wn(2,2),new an({name:"BackgroundMaterial",uniforms:ur(qi.background.uniforms),vertexShader:qi.background.vertexShader,fragmentShader:qi.background.fragmentShader,side:Us,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=d,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=Ae.getTransfer(d.colorSpace)!==ze,d.matrixAutoUpdate===!0&&d.updateMatrix(),l.material.uniforms.uvTransform.value.copy(d.matrix),(p!==d||m!==d.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,p=d,m=d.version,h=i.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null))}function P(T,S){T.getRGB(Uc,Mh(i)),e.buffers.color.setClear(Uc.r,Uc.g,Uc.b,S,r)}function R(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),g=new WeakMap,_!==null&&(_.dispose(),_=null)}return{getClearColor:function(){return o},setClearColor:function(T,S=1){o.set(T),a=S,P(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(T){a=T,P(o,a)},render:u,addToRenderList:b,dispose:R}}function r_(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null),r=s,o=!1;function a(B,z,D,F,Y){let $=!1,U=m(B,F,D,z);r!==U&&(r=U,c(r.object)),$=g(B,F,D,Y),$&&_(B,F,D,Y),Y!==null&&t.update(Y,i.ELEMENT_ARRAY_BUFFER),($||o)&&(o=!1,R(B,z,D,F),Y!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(Y).buffer))}function l(){return i.createVertexArray()}function c(B){return i.bindVertexArray(B)}function p(B){return i.deleteVertexArray(B)}function m(B,z,D,F){let Y=F.wireframe===!0,$=n[z.id];$===void 0&&($={},n[z.id]=$);let U=B.isInstancedMesh===!0?B.id:0,J=$[U];J===void 0&&(J={},$[U]=J);let Z=J[D.id];Z===void 0&&(Z={},J[D.id]=Z);let W=Z[Y];return W===void 0&&(W=h(l()),Z[Y]=W),W}function h(B){let z=[],D=[],F=[];for(let Y=0;Y<e;Y++)z[Y]=0,D[Y]=0,F[Y]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:z,enabledAttributes:D,attributeDivisors:F,object:B,attributes:{},index:null}}function g(B,z,D,F){let Y=r.attributes,$=z.attributes,U=0,J=D.getAttributes();for(let Z in J)if(J[Z].location>=0){let K=Y[Z],ot=$[Z];if(ot===void 0&&(Z==="instanceMatrix"&&B.instanceMatrix&&(ot=B.instanceMatrix),Z==="instanceColor"&&B.instanceColor&&(ot=B.instanceColor)),K===void 0||K.attribute!==ot||ot&&K.data!==ot.data)return!0;U++}return r.attributesNum!==U||r.index!==F}function _(B,z,D,F){let Y={},$=z.attributes,U=0,J=D.getAttributes();for(let Z in J)if(J[Z].location>=0){let K=$[Z];K===void 0&&(Z==="instanceMatrix"&&B.instanceMatrix&&(K=B.instanceMatrix),Z==="instanceColor"&&B.instanceColor&&(K=B.instanceColor));let ot={};ot.attribute=K,K&&K.data&&(ot.data=K.data),Y[Z]=ot,U++}r.attributes=Y,r.attributesNum=U,r.index=F}function M(){let B=r.newAttributes;for(let z=0,D=B.length;z<D;z++)B[z]=0}function f(B){u(B,0)}function u(B,z){let D=r.newAttributes,F=r.enabledAttributes,Y=r.attributeDivisors;D[B]=1,F[B]===0&&(i.enableVertexAttribArray(B),F[B]=1),Y[B]!==z&&(i.vertexAttribDivisor(B,z),Y[B]=z)}function b(){let B=r.newAttributes,z=r.enabledAttributes;for(let D=0,F=z.length;D<F;D++)z[D]!==B[D]&&(i.disableVertexAttribArray(D),z[D]=0)}function P(B,z,D,F,Y,$,U){U===!0?i.vertexAttribIPointer(B,z,D,Y,$):i.vertexAttribPointer(B,z,D,F,Y,$)}function R(B,z,D,F){M();let Y=F.attributes,$=D.getAttributes(),U=z.defaultAttributeValues;for(let J in $){let Z=$[J];if(Z.location>=0){let W=Y[J];if(W===void 0&&(J==="instanceMatrix"&&B.instanceMatrix&&(W=B.instanceMatrix),J==="instanceColor"&&B.instanceColor&&(W=B.instanceColor)),W!==void 0){let K=W.normalized,ot=W.itemSize,dt=t.get(W);if(dt===void 0)continue;let k=dt.buffer,ht=dt.type,ct=dt.bytesPerElement,pt=ht===i.INT||ht===i.UNSIGNED_INT||W.gpuType===Kl;if(W.isInterleavedBufferAttribute){let St=W.data,at=St.isInterleavedBuffer===!0?St.stride:St.itemSize,mt=W.offset;if(St.isInstancedInterleavedBuffer||St.isInstancedBufferAttribute){for(let ft=0;ft<Z.locationSize;ft++)u(Z.location+ft,St.meshPerAttribute);B.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=St.meshPerAttribute*St.count)}else for(let ft=0;ft<Z.locationSize;ft++)f(Z.location+ft);i.bindBuffer(i.ARRAY_BUFFER,k);for(let ft=0;ft<Z.locationSize;ft++)P(Z.location+ft,ot/Z.locationSize,ht,K,at*ct,(mt+ot/Z.locationSize*ft)*ct,pt)}else{if(W.isInstancedBufferAttribute){for(let St=0;St<Z.locationSize;St++)u(Z.location+St,W.meshPerAttribute);B.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let St=0;St<Z.locationSize;St++)f(Z.location+St);i.bindBuffer(i.ARRAY_BUFFER,k);for(let St=0;St<Z.locationSize;St++)P(Z.location+St,ot/Z.locationSize,ht,K,ot*ct,ot/Z.locationSize*St*ct,pt)}}else if(U!==void 0){let K=U[J];if(K!==void 0)switch(K.length){case 2:i.vertexAttrib2fv(Z.location,K);break;case 3:i.vertexAttrib3fv(Z.location,K);break;case 4:i.vertexAttrib4fv(Z.location,K);break;default:i.vertexAttrib1fv(Z.location,K)}}}}b()}function T(){I();for(let B in n){let z=n[B];for(let D in z){let F=z[D];for(let Y in F){let $=F[Y];for(let U in $)p($[U].object),delete $[U];delete F[Y]}}delete n[B]}}function S(B){if(n[B.id]===void 0)return;let z=n[B.id];for(let D in z){let F=z[D];for(let Y in F){let $=F[Y];for(let U in $)p($[U].object),delete $[U];delete F[Y]}}delete n[B.id]}function d(B){for(let z in n){let D=n[z];for(let F in D){let Y=D[F];if(Y[B.id]===void 0)continue;let $=Y[B.id];for(let U in $)p($[U].object),delete $[U];delete Y[B.id]}}}function x(B){for(let z in n){let D=n[z],F=B.isInstancedMesh===!0?B.id:0,Y=D[F];if(Y!==void 0){for(let $ in Y){let U=Y[$];for(let J in U)p(U[J].object),delete U[J];delete Y[$]}delete D[F],Object.keys(D).length===0&&delete n[z]}}}function I(){C(),o=!0,r!==s&&(r=s,c(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:I,resetDefaultState:C,dispose:T,releaseStatesOfGeometry:S,releaseStatesOfObject:x,releaseStatesOfProgram:d,initAttributes:M,enableAttribute:f,disableUnusedAttributes:b}}function o_(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,p){p!==0&&(i.drawArraysInstanced(n,l,c,p),e.update(c,n,p))}function a(l,c,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,p);let h=0;for(let g=0;g<p;g++)h+=c[g];e.update(h,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function a_(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let d=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(d.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(d){return!(d!==Vn&&n.convert(d)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(d){let x=d===bi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(d!==Kn&&d!==Qn&&!x&&n.convert(d)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(d){if(d==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";d="mediump"}return d==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",p=l(c);p!==c&&(ce("WebGLRenderer:",c,"not supported, using",p,"instead."),c=p);let m=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),h=e.logarithmicDepthBuffer===!0&&m===!1;e.reversedDepthBuffer===!0&&m===!1&&ce("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&m===!0&&ce("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let g=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=i.getParameter(i.MAX_TEXTURE_SIZE),f=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),u=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),P=i.getParameter(i.MAX_VARYING_VECTORS),R=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:m,maxTextures:g,maxVertexTextures:_,maxTextureSize:M,maxCubemapSize:f,maxAttributes:u,maxVertexUniforms:b,maxVaryings:P,maxFragmentUniforms:R,maxSamples:T,samples:S}}function l_(i){let t=this,e=null,n=0,s=!1,r=!1,o=new vi,a=new he,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(m,h){let g=m.length!==0||h||n!==0||s;return s=h,n=m.length,g},this.beginShadows=function(){r=!0,p(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(m,h){e=p(m,h,0)},this.setState=function(m,h,g){let _=m.clippingPlanes,M=m.clipIntersection,f=m.clipShadows,u=i.get(m);if(!s||_===null||_.length===0||r&&!f)r?p(null):c();else{let b=r?0:n,P=b*4,R=u.clippingState||null;l.value=R,R=p(_,h,P,g);for(let T=0;T!==P;++T)R[T]=e[T];u.clippingState=R,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function p(m,h,g,_){let M=m!==null?m.length:0,f=null;if(M!==0){if(f=l.value,_!==!0||f===null){let u=g+M*4,b=h.matrixWorldInverse;a.getNormalMatrix(b),(f===null||f.length<u)&&(f=new Float32Array(u));for(let P=0,R=g;P!==M;++P,R+=4)o.copy(m[P]).applyMatrix4(b,a),o.normal.toArray(f,R),f[R+3]=o.constant}l.value=f,l.needsUpdate=!0}return t.numPlanes=M,t.numIntersection=0,f}}var Vf=256,c_=3,u_=20,lp=256,cp=16,h_=3,d_=new j,f_=new Ue,zc=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Oc(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=d_}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),p=this._getSourceTarget(!0);e>0&&(p.texture.mipmapsAutoUpdate=!1);let m=l.autoClear,h=l.autoClearColor,g=l.autoClearDepth,_=l.autoClearStencil,M=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,M===null&&(t.background=l.getClearColor(f_));let f=new jr(n,s,p);return f.position.copy(a),f.update(l,t),l.autoClear=m,l.autoClearColor=h,l.autoClearDepth=g,l.autoClearStencil=_,t.background=M,e>0&&(p.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Vf,Nc(t))}_fromTexture(t,e){t.mapping===ds||t.mapping===Fs?this._setSize(t.image.length===0?Vf:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Bc(t,!1,!1),n=Math.log2(t)-c_;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Bc(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=p_(),this._integrationMaterial=m_());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/cp);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-h_)r.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(lp*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=g_());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function p_(){return so("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${lp}u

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
	`)}function m_(){return so("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:cp}},`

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
	`)}function g_(){return so("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${u_}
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
	`)}function x_(i){let t=new WeakMap,e=new WeakMap,n=null;function s(h,g=!1){return h==null?null:g?o(h):r(h)}function r(h){if(h&&h.isTexture){let g=h.mapping;if(g===jo||g===ta)if(t.has(h)){let _=t.get(h).texture;return a(_,h.mapping)}else{let _=h.image;if(_&&_.height>0){let M=new ua(_.height);return M.fromEquirectangularTexture(i,h),t.set(h,M),h.addEventListener("dispose",c),a(M.texture,h.mapping)}else return null}}return h}function o(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let g=h.mapping,_=g===jo||g===ta,M=g===ds||g===Fs;if(_||M){let f=e.get(h),u=f!==void 0?f.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==u)return n===null&&(n=new zc(i)),f=_?n.fromEquirectangular(h,f):n.fromCubemap(h,f),f.texture.pmremVersion=h.pmremVersion,e.set(h,f),f.texture;if(f!==void 0)return f.texture;{let b=h.image;return _&&b&&b.height>0||M&&b&&l(b)?(n===null&&(n=new zc(i)),f=_?n.fromEquirectangular(h):n.fromCubemap(h),f.texture.pmremVersion=h.pmremVersion,e.set(h,f),h.addEventListener("dispose",p),f.texture):null}}}return h}function a(h,g){return g===jo?h.mapping=ds:g===ta&&(h.mapping=Fs),h}function l(h){let g=0,_=6;for(let M=0;M<_;M++)h[M]!==void 0&&g++;return g===_}function c(h){let g=h.target;g.removeEventListener("dispose",c);let _=t.get(g);_!==void 0&&(t.delete(g),_.dispose())}function p(h){let g=h.target;g.removeEventListener("dispose",p);let _=e.get(g);_!==void 0&&(e.delete(g),_.dispose())}function m(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:m}}function __(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Fi("WebGLRenderer: "+n+" extension not supported."),s}}}function v_(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(_=>delete s[_]);function a(_){l(_.target)}function l(_){_.index!==null&&t.remove(_.index);for(let f in _.attributes)t.remove(_.attributes[f]);_.removeEventListener("dispose",a),delete s[_.id],o.unregister(_);let M=r.get(_);M&&(t.remove(M),r.delete(_)),n.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,e.memory.geometries--}function c(_,M){return s[M.id]!==void 0||(M.addEventListener("dispose",a),s[M.id]=new WeakRef(M),o.register(M,M.id,M),e.memory.geometries++),M}function p(_){let M=_.attributes;for(let f in M)t.update(M[f],i.ARRAY_BUFFER)}function m(_){let M=_.index,f=_.attributes.position,u=0;if(f===void 0)return;let b=M!==null?M.count:f.count-1,P=f.count>=65535?Ho:ko,R=new P(Math.ceil(b/3)*6,1),T=R.array;if(M!==null){let d=M.array;u=M.version;for(let x=0,I=0;x<b;x+=3){let C=d[x+0],B=d[x+1],z=d[x+2];T[I++]=C,T[I++]=B,T[I++]=B,T[I++]=z,T[I++]=z,T[I++]=C}}else{u=f.version;for(let d=0,x=0;d<b;d+=3){let I=d+0,C=d+1,B=d+2;T[x++]=I,T[x++]=C,T[x++]=C,T[x++]=B,T[x++]=B,T[x++]=I}}R.version=u;let S=r.get(_);S&&t.remove(S),r.set(_,R)}function h(_){let M=r.get(_);if(M){let f=_.index;f!==null&&M.version<f.version&&m(_)}else m(_);return r.get(_)}function g(){for(let _ in s){let M=s[_].deref();M!==void 0&&l(M)}}return{get:c,update:p,getWireframeAttribute:h,dispose:g}}function y_(i,t,e){let n;function s(m){n=m}let r,o;function a(m){r=m.type,o=m.bytesPerElement}function l(m,h){i.drawElements(n,h,r,m*o),e.update(h,n,1)}function c(m,h,g){g!==0&&(i.drawElementsInstanced(n,h,r,m*o,g),e.update(h,n,g))}function p(m,h,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,m,0,g);let M=0;for(let f=0;f<g;f++)M+=h[f];e.update(M,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=p}function M_(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:ae("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function S_(i,t,e){let n=new WeakMap,s=new Ke;function r(o,a,l){let c=o.morphTargetInfluences,p=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,m=p!==void 0?p.length:0,h=n.get(a);if(h===void 0||h.count!==m){let I=function(){d.dispose(),n.delete(a),a.removeEventListener("dispose",I)};h!==void 0&&h.texture.dispose();let g=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,M=a.morphAttributes.color!==void 0,f=a.morphAttributes.position||[],u=a.morphAttributes.normal||[],b=a.morphAttributes.color||[],P=0;g===!0&&(P=1),_===!0&&(P=2),M===!0&&(P=3);let R=a.attributes.position.count*P,T=1;R>t.maxTextureSize&&(T=Math.ceil(R/t.maxTextureSize),R=t.maxTextureSize);let S=new Float32Array(R*T*4*m),d=new Oo(S,R,T,m);d.type=Qn,d.needsUpdate=!0;let x=P*4;for(let C=0;C<m;C++){let B=f[C],z=u[C],D=b[C],F=R*T*4*C;for(let Y=0;Y<B.count;Y++){let $=Y*x;g===!0&&(s.fromBufferAttribute(B,Y),S[F+$+0]=s.x,S[F+$+1]=s.y,S[F+$+2]=s.z,S[F+$+3]=0),_===!0&&(s.fromBufferAttribute(z,Y),S[F+$+4]=s.x,S[F+$+5]=s.y,S[F+$+6]=s.z,S[F+$+7]=0),M===!0&&(s.fromBufferAttribute(D,Y),S[F+$+8]=s.x,S[F+$+9]=s.y,S[F+$+10]=s.z,S[F+$+11]=D.itemSize===4?s.w:1)}}h={count:m,texture:d,size:new Ce(R,T)},n.set(a,h),a.addEventListener("dispose",I)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let g=0;for(let M=0;M<c.length;M++)g+=c[M];let _=a.morphTargetsRelative?1:1-g;l.getUniforms().setValue(i,"morphTargetBaseInfluence",_),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",h.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function b_(i,t,e,n,s){let r=new WeakMap;function o(c){let p=s.render.frame,m=c.geometry,h=t.get(c,m);if(r.get(h)!==p&&(t.update(h),r.set(h,p)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==p&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,p))),c.isSkinnedMesh){let g=c.skeleton;r.get(g)!==p&&(g.update(),r.set(g,p))}return h}function a(){r=new WeakMap}function l(c){let p=c.target;p.removeEventListener("dispose",l),n.releaseStatesOfObject(p),e.remove(p.instanceMatrix),p.instanceColor!==null&&e.remove(p.instanceColor)}return{update:o,dispose:a}}var w_={[Qu]:"LINEAR_TONE_MAPPING",[ju]:"REINHARD_TONE_MAPPING",[th]:"CINEON_TONE_MAPPING",[eh]:"ACES_FILMIC_TONE_MAPPING",[ih]:"AGX_TONE_MAPPING",[sh]:"NEUTRAL_TONE_MAPPING",[nh]:"CUSTOM_TONE_MAPPING"};function E_(i,t,e,n,s,r){let o=new Hn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,p=new bn;p.setAttribute("position",new Sn([-1,3,0,-1,-1,0,3,-1,0],3)),p.setAttribute("uv",new Sn([0,2,0,0,2,0],2));let m=new Il({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new Jt(p,m),g=new Wl(-1,1,1,-1,0,1),_=null,M=null,f=!1,u,b=null,P=[],R=!1,T=performance.now();this.setSize=function(S,d){o.setSize(S,d),a!==null&&a.setSize(S,d),l!==null&&l.setSize(S,d);for(let x=0;x<P.length;x++){let I=P[x];I.setSize&&I.setSize(S,d)}},this.setEffects=function(S){P=S,R=P.length>0&&P[0].isRenderPass===!0;let d=o.width,x=o.height;P.length>0&&a===null&&(a=new Hn(d,x,{type:bi,depthBuffer:!1,stencilBuffer:!1}),l=new Hn(d,x,{type:bi,depthBuffer:!1,stencilBuffer:!1}));let I=s===!0&&P.some(C=>C.needsDepthTexture===!0);I!==(o.depthTexture!==null)&&(I===!0&&c===null&&(c=new hs(d,x),r===!0&&(c.format=Wi,c.type=cr)),o.dispose(),o.depthTexture=I?c:null,o.resolveDepthBuffer=I,o.storeMultisampledDepthBuffer=I);for(let C=0;C<P.length;C++){let B=P[C];B.setSize&&B.setSize(d,x),I&&B.needsDepthTexture===!0&&B.setDepthTexture&&B.setDepthTexture(c)}},this.begin=function(S,d){if(f||S.toneMapping===Vi&&P.length===0)return!1;if(b=d,d!==null){let x=d.width,I=d.height;(o.width!==x||o.height!==I)&&this.setSize(x,I)}return R===!1&&S.setRenderTarget(o),u=S.toneMapping,S.toneMapping=Vi,!0},this.hasRenderPass=function(){return R},this.end=function(S){S.toneMapping=u,f=!0;let d=performance.now(),x=(d-T)/1e3;T=d;let I=o,C=a;for(let B=0;B<P.length;B++){let z=P[B];z.enabled!==!1&&(z.render(S,C,I,x),z.needsSwap!==!1&&(I=C,C=C===a?l:a))}if(_!==S.outputColorSpace||M!==S.toneMapping){_=S.outputColorSpace,M=S.toneMapping,m.defines={},Ae.getTransfer(_)===ze&&(m.defines.SRGB_TRANSFER="");let B=w_[M];B&&(m.defines[B]=""),m.needsUpdate=!0}m.uniforms.tDiffuse.value=I.texture,S.setRenderTarget(b),S.render(h,g),b=null,f=!1},this.isCompositing=function(){return f},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),p.dispose(),m.dispose()}}var up=new kn,hp=new hs(1,1),dp=new Go(1),fp=new Oo,pp=new Al,mp=new Vo,Gf=[],Wf=[],Xf=new Float32Array(16),qf=new Float32Array(9),Yf=new Float32Array(4);function ro(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Gf[s];if(r===void 0&&(r=new Float32Array(s),Gf[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function xn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function _n(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Hc(i,t){let e=Wf[t];e===void 0&&(e=new Int32Array(t),Wf[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function T_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function A_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(xn(e,t))return;i.uniform2fv(this.addr,t),_n(e,t)}}function R_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(xn(e,t))return;i.uniform3fv(this.addr,t),_n(e,t)}}function C_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(xn(e,t))return;i.uniform4fv(this.addr,t),_n(e,t)}}function P_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(xn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),_n(e,t)}else{if(xn(e,n))return;Yf.set(n),i.uniformMatrix2fv(this.addr,!1,Yf),_n(e,n)}}function I_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(xn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),_n(e,t)}else{if(xn(e,n))return;qf.set(n),i.uniformMatrix3fv(this.addr,!1,qf),_n(e,n)}}function L_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(xn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),_n(e,t)}else{if(xn(e,n))return;Xf.set(n),i.uniformMatrix4fv(this.addr,!1,Xf),_n(e,n)}}function D_(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function N_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(xn(e,t))return;i.uniform2iv(this.addr,t),_n(e,t)}}function U_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(xn(e,t))return;i.uniform3iv(this.addr,t),_n(e,t)}}function F_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(xn(e,t))return;i.uniform4iv(this.addr,t),_n(e,t)}}function O_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function B_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(xn(e,t))return;i.uniform2uiv(this.addr,t),_n(e,t)}}function z_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(xn(e,t))return;i.uniform3uiv(this.addr,t),_n(e,t)}}function k_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(xn(e,t))return;i.uniform4uiv(this.addr,t),_n(e,t)}}function Vc(i){return i.version===0&&(i.compareFunction=gh,i.needsUpdate=!0),i}function H_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Vc(hp):r=up,e.setTexture2D(t||r,s)}function V_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||pp,s)}function G_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Vc(dp):r=mp,e.setTextureCube(t||r,s)}function W_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||fp,s)}function X_(i){switch(i){case 5126:return T_;case 35664:return A_;case 35665:return R_;case 35666:return C_;case 35674:return P_;case 35675:return I_;case 35676:return L_;case 5124:case 35670:return D_;case 35667:case 35671:return N_;case 35668:case 35672:return U_;case 35669:case 35673:return F_;case 5125:return O_;case 36294:return B_;case 36295:return z_;case 36296:return k_;case 35678:case 36198:case 36298:case 36306:case 35682:return H_;case 35679:case 36299:case 36307:return V_;case 35680:case 36300:case 36308:case 36293:return G_;case 36289:case 36303:case 36311:case 36292:return W_}}function q_(i,t){i.uniform1fv(this.addr,t)}function Y_(i,t){let e=ro(t,this.size,2);i.uniform2fv(this.addr,e)}function Z_(i,t){let e=ro(t,this.size,3);i.uniform3fv(this.addr,e)}function $_(i,t){let e=ro(t,this.size,4);i.uniform4fv(this.addr,e)}function J_(i,t){let e=ro(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function K_(i,t){let e=ro(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Q_(i,t){let e=ro(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function j_(i,t){i.uniform1iv(this.addr,t)}function tv(i,t){i.uniform2iv(this.addr,t)}function ev(i,t){i.uniform3iv(this.addr,t)}function nv(i,t){i.uniform4iv(this.addr,t)}function iv(i,t){i.uniform1uiv(this.addr,t)}function sv(i,t){i.uniform2uiv(this.addr,t)}function rv(i,t){i.uniform3uiv(this.addr,t)}function ov(i,t){i.uniform4uiv(this.addr,t)}function av(i,t,e){let n=this.cache,s=t.length,r=Hc(e,s);xn(n,r)||(i.uniform1iv(this.addr,r),_n(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Vc(hp):o=up;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function lv(i,t,e){let n=this.cache,s=t.length,r=Hc(e,s);xn(n,r)||(i.uniform1iv(this.addr,r),_n(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||pp,r[o])}function cv(i,t,e){let n=this.cache,s=t.length,r=Hc(e,s);xn(n,r)||(i.uniform1iv(this.addr,r),_n(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Vc(dp):o=mp;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function uv(i,t,e){let n=this.cache,s=t.length,r=Hc(e,s);xn(n,r)||(i.uniform1iv(this.addr,r),_n(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||fp,r[o])}function hv(i){switch(i){case 5126:return q_;case 35664:return Y_;case 35665:return Z_;case 35666:return $_;case 35674:return J_;case 35675:return K_;case 35676:return Q_;case 5124:case 35670:return j_;case 35667:case 35671:return tv;case 35668:case 35672:return ev;case 35669:case 35673:return nv;case 5125:return iv;case 36294:return sv;case 36295:return rv;case 36296:return ov;case 35678:case 36198:case 36298:case 36306:case 35682:return av;case 35679:case 36299:case 36307:return lv;case 35680:case 36300:case 36308:case 36293:return cv;case 36289:case 36303:case 36311:case 36292:return uv}}var Dh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=X_(e.type)}},Nh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=hv(e.type)}},Uh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Ph=/(\w+)(\])?(\[|\.)?/g;function Zf(i,t){i.seq.push(t),i.map[t.id]=t}function dv(i,t,e){let n=i.name,s=n.length;for(Ph.lastIndex=0;;){let r=Ph.exec(n),o=Ph.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Zf(e,c===void 0?new Dh(a,i,t):new Nh(a,i,t));break}else{let m=e.map[a];m===void 0&&(m=new Uh(a),Zf(e,m)),e=m}}}var io=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);dv(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function $f(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var fv=37297,pv=0;function mv(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Jf=new he;function gv(i){Ae._getMatrix(Jf,Ae.workingColorSpace,i);let t=`mat3( ${Jf.elements.map(e=>e.toFixed(4))} )`;switch(Ae.getTransfer(i)){case Uo:return[t,"LinearTransferOETF"];case ze:return[t,"sRGBTransferOETF"];default:return ce("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Kf(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+mv(i.getShaderSource(t),a)}else return r}function xv(i,t){let e=gv(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var _v={[Qu]:"Linear",[ju]:"Reinhard",[th]:"Cineon",[eh]:"ACESFilmic",[ih]:"AgX",[sh]:"Neutral",[nh]:"Custom"};function vv(i,t){let e=_v[t];return e===void 0?(ce("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Fc=new j;function yv(){Ae.getLuminanceCoefficients(Fc);let i=Fc.x.toFixed(4),t=Fc.y.toFixed(4),e=Fc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Mv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ca).join(`
`)}function Sv(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function bv(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function ca(i){return i!==""}function Qf(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function jf(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var wv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Fh(i){return i.replace(wv,Ev)}function Ev(i,t){let e=ye[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Fh(e)}var Tv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function tp(i){return i.replace(Tv,Av)}function Av(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function ep(i){let t=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var Rv={[Ko]:"SHADOWMAP_TYPE_PCF",[to]:"SHADOWMAP_TYPE_VSM"};function Cv(i){return Rv[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Pv={[Fs]:"ENVMAP_MODE_REFRACTION"};function Iv(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Pv[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Lv={[Ku]:"ENVMAP_BLENDING_MULTIPLY",[vf]:"ENVMAP_BLENDING_MIX",[yf]:"ENVMAP_BLENDING_ADD"};function Dv(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Lv[i.combine]||"ENVMAP_BLENDING_NONE"}function Nv(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=Cv(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",p=Iv(e),m=Dv(e),h=Mv(e),g=Sv(r),_=s.createProgram(),M,f,u=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(M=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(ca).join(`
`),M.length>0&&(M+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(ca).join(`
`),f.length>0&&(f+=`
`)):(M=[ep(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+p:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ca).join(`
`),f=[ep(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+p:"",e.envMap?"#define "+m:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Vi?"#define TONE_MAPPING":"",e.toneMapping!==Vi?ye.tonemapping_pars_fragment:"",e.toneMapping!==Vi?vv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ye.colorspace_pars_fragment,xv("linearToOutputTexel",e.outputColorSpace),yv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ca).join(`
`)),o=Fh(o),o=Qf(o,e),o=jf(o,e),a=Fh(a),a=Qf(a,e),a=jf(a,e),o=tp(o),a=tp(a),e.isRawShaderMaterial!==!0&&(u=`#version 300 es
`,M=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,f=["#define varying in",e.glslVersion===_h?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===_h?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let b=u+M+o,P=u+f+a,R=$f(s,s.VERTEX_SHADER,b),T=$f(s,s.FRAGMENT_SHADER,P);s.attachShader(_,R),s.attachShader(_,T),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function S(C){if(i.debug.checkShaderErrors){let B=s.getProgramInfoLog(_)||"",z=s.getShaderInfoLog(R)||"",D=s.getShaderInfoLog(T)||"",F=B.trim(),Y=z.trim(),$=D.trim(),U=!0,J=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(U=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,R,T);else{let Z=Kf(s,R,"vertex"),W=Kf(s,T,"fragment");ae("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+F+`
`+Z+`
`+W)}else F!==""?ce("WebGLProgram: Program Info Log:",F):(Y===""||$==="")&&(J=!1);J&&(C.diagnostics={runnable:U,programLog:F,vertexShader:{log:Y,prefix:M},fragmentShader:{log:$,prefix:f}})}s.deleteShader(R),s.deleteShader(T),d=new io(s,_),x=bv(s,_)}let d;this.getUniforms=function(){return d===void 0&&S(this),d};let x;this.getAttributes=function(){return x===void 0&&S(this),x};let I=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(_,fv)),I},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=pv++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=R,this.fragmentShader=T,this}var Uv=0,Oh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Bh(t),e.set(t,n)),n}},Bh=class{constructor(t){this.id=Uv++,this.code=t,this.usedTimes=0}};function Fv(i){return i===Os||i===ra||i===oa}function Ov(i,t,e,n,s,r){let o=new Bo,a=new Oh,l=new Set,c=[],p=new Map,m=n.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(d){return l.add(d),d===0?"uv":`uv${d}`}function _(d,x,I,C,B,z){let D=C.fog,F=B.geometry,Y=d.isMeshStandardMaterial||d.isMeshLambertMaterial||d.isMeshPhongMaterial?C.environment:null,$=d.isMeshStandardMaterial||d.isMeshLambertMaterial&&!d.envMap||d.isMeshPhongMaterial&&!d.envMap,U=t.get(d.envMap||Y,$),J=h[d.type],Z=n.precision;d.precision!==null&&(Z=n.getMaxPrecision(d.precision),Z!==d.precision&&ce("WebGLProgram.getParameters:",d.precision,"not supported, using",Z,"instead."));let W=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,K=W!==void 0?W.length:0,ot=0;F.morphAttributes.position!==void 0&&(ot=1),F.morphAttributes.normal!==void 0&&(ot=2),F.morphAttributes.color!==void 0&&(ot=3);let dt,k,ht,ct;if(J){let It=qi[J];dt=It.vertexShader,k=It.fragmentShader}else{dt=d.vertexShader,k=d.fragmentShader;let It=a.getVertexShaderStage(d),Qt=a.getFragmentShaderStage(d);a.update(d,It,Qt),ht=It.id,ct=Qt.id}let pt=i.getRenderTarget(),St=i.state.buffers.depth.getReversed(),at=B.isInstancedMesh===!0,mt=B.isBatchedMesh===!0,ft=!!d.map,Ut=!!d.matcap,jt=!!U,Xt=jt&&U.isPMREMTexture===!0,Ct=!!d.aoMap,wt=!!d.lightMap,Vt=!!d.bumpMap&&d.wireframe===!1,Pt=!!d.normalMap,ne=!!d.displacementMap,$t=!!d.emissiveMap,pe=!!d.metalnessMap,Yt=!!d.roughnessMap,xe=d.anisotropy>0,H=d.clearcoat>0,Me=d.diffuseRoughness>0,me=d.dispersion>0,le=d.retroreflectivity>0,At=d.iridescence>0,w=d.sheen>0,Ot=d.transmission>0,X=xe&&!!d.anisotropyMap,y=H&&!!d.clearcoatMap,v=H&&!!d.clearcoatNormalMap,N=H&&!!d.clearcoatRoughnessMap,st=Me&&!!d.diffuseRoughnessMap,et=At&&!!d.iridescenceMap,yt=At&&!!d.iridescenceThicknessMap,q=w&&!!d.sheenColorMap,O=w&&!!d.sheenRoughnessMap,it=!!d.specularMap,_t=!!d.specularColorMap,gt=!!d.specularIntensityMap,L=Ot&&!!d.transmissionMap,rt=Ot&&!!d.thicknessMap,vt=!!d.gradientMap,bt=!!d.alphaMap,Et=d.alphaTest>0,Rt=!!d.alphaHash,Wt=!!d.extensions,xt=Vi;d.toneMapped&&(pt===null||pt.isXRRenderTarget===!0)&&(xt=i.toneMapping);let Kt=Xt?U.isCompressedCubeTexture?U.image[0].mipmaps:U.mipmaps:null,kt={shaderID:J,shaderType:d.type,shaderName:d.name,vertexShader:dt,fragmentShader:k,defines:d.defines,customVertexShaderID:ht,customFragmentShaderID:ct,isRawShaderMaterial:d.isRawShaderMaterial===!0,glslVersion:d.glslVersion,precision:Z,batching:mt,batchingColor:mt&&B._colorsTexture!==null,instancing:at,instancingColor:at&&B.instanceColor!==null,instancingMorph:at&&B.morphTexture!==null,outputColorSpace:pt===null?i.outputColorSpace:pt.isXRRenderTarget===!0?pt.texture.colorSpace:Ae.workingColorSpace,alphaToCoverage:!!d.alphaToCoverage,map:ft,matcap:Ut,envMap:jt,envMapMode:jt&&U.mapping,envMapPMREM:Xt,envMapMaxLod:Xt?Kt.length-1:null,envMapSize:Xt?Kt[0].width:null,aoMap:Ct,lightMap:wt,bumpMap:Vt,normalMap:Pt,displacementMap:ne,emissiveMap:$t,normalMapObjectSpace:Pt&&d.normalMapType===bf,normalMapTangentSpace:Pt&&d.normalMapType===fh,packedNormalMap:Pt&&d.normalMapType===fh&&Fv(d.normalMap.format),metalnessMap:pe,roughnessMap:Yt,anisotropy:xe,anisotropyMap:X,clearcoat:H,clearcoatMap:y,clearcoatNormalMap:v,clearcoatRoughnessMap:N,diffuseRoughness:Me,diffuseRoughnessMap:st,dispersion:me,retroreflection:le,iridescence:At,iridescenceMap:et,iridescenceThicknessMap:yt,sheen:w,sheenColorMap:q,sheenRoughnessMap:O,specularMap:it,specularColorMap:_t,specularIntensityMap:gt,transmission:Ot,transmissionMap:L,thicknessMap:rt,gradientMap:vt,opaque:d.transparent===!1&&d.blending===eo&&d.alphaToCoverage===!1,alphaMap:bt,alphaTest:Et,alphaHash:Rt,combine:d.combine,mapUv:ft&&g(d.map.channel),aoMapUv:Ct&&g(d.aoMap.channel),lightMapUv:wt&&g(d.lightMap.channel),bumpMapUv:Vt&&g(d.bumpMap.channel),normalMapUv:Pt&&g(d.normalMap.channel),displacementMapUv:ne&&g(d.displacementMap.channel),emissiveMapUv:$t&&g(d.emissiveMap.channel),metalnessMapUv:pe&&g(d.metalnessMap.channel),roughnessMapUv:Yt&&g(d.roughnessMap.channel),anisotropyMapUv:X&&g(d.anisotropyMap.channel),clearcoatMapUv:y&&g(d.clearcoatMap.channel),clearcoatNormalMapUv:v&&g(d.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:N&&g(d.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:st&&g(d.diffuseRoughnessMap.channel),iridescenceMapUv:et&&g(d.iridescenceMap.channel),iridescenceThicknessMapUv:yt&&g(d.iridescenceThicknessMap.channel),sheenColorMapUv:q&&g(d.sheenColorMap.channel),sheenRoughnessMapUv:O&&g(d.sheenRoughnessMap.channel),specularMapUv:it&&g(d.specularMap.channel),specularColorMapUv:_t&&g(d.specularColorMap.channel),specularIntensityMapUv:gt&&g(d.specularIntensityMap.channel),transmissionMapUv:L&&g(d.transmissionMap.channel),thicknessMapUv:rt&&g(d.thicknessMap.channel),alphaMapUv:bt&&g(d.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(Pt||xe),vertexNormals:!!F.attributes.normal,vertexColors:d.vertexColors,vertexAlphas:d.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!F.attributes.uv&&(ft||bt),fog:!!D,useFog:d.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:d.wireframe===!1&&(d.flatShading===!0||F.attributes.normal===void 0&&Pt===!1&&(d.isMeshLambertMaterial||d.isMeshPhongMaterial||d.isMeshStandardMaterial||d.isMeshPhysicalMaterial)),sizeAttenuation:d.sizeAttenuation===!0,logarithmicDepthBuffer:m,reversedDepthBuffer:St,skinning:B.isSkinnedMesh===!0,hasPositionAttribute:F.attributes.position!==void 0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:K,morphTextureStride:ot,numSunLights:x.sun.length,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numSunLightShadows:x.sunShadowMap.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbeGrids:z.filter(It=>It.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:d.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:xt,decodeVideoTexture:ft&&d.map.isVideoTexture===!0&&Ae.getTransfer(d.map.colorSpace)===ze,decodeVideoTextureEmissive:$t&&d.emissiveMap.isVideoTexture===!0&&Ae.getTransfer(d.emissiveMap.colorSpace)===ze,premultipliedAlpha:d.premultipliedAlpha,doubleSided:d.side===Hi,flipSided:d.side===An,useDepthPacking:d.depthPacking>=0,depthPacking:d.depthPacking||0,index0AttributeName:d.index0AttributeName,extensionClipCullDistance:Wt&&d.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Wt&&d.extensions.multiDraw===!0||mt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:d.customProgramCacheKey()};return kt.vertexUv1s=l.has(1),kt.vertexUv2s=l.has(2),kt.vertexUv3s=l.has(3),l.clear(),kt}function M(d){let x=[];if(d.shaderID?x.push(d.shaderID):(x.push(d.customVertexShaderID),x.push(d.customFragmentShaderID)),d.defines!==void 0)for(let I in d.defines)x.push(I),x.push(d.defines[I]);return d.isRawShaderMaterial===!1&&(f(x,d),u(x,d)),x.push(d.customProgramCacheKey),x.join()}function f(d,x){d.push(x.precision),d.push(x.outputColorSpace),d.push(x.envMapMode),d.push(x.envMapPMREM),d.push(x.envMapMaxLod),d.push(x.envMapSize),d.push(x.mapUv),d.push(x.alphaMapUv),d.push(x.lightMapUv),d.push(x.aoMapUv),d.push(x.bumpMapUv),d.push(x.normalMapUv),d.push(x.displacementMapUv),d.push(x.emissiveMapUv),d.push(x.metalnessMapUv),d.push(x.roughnessMapUv),d.push(x.anisotropyMapUv),d.push(x.clearcoatMapUv),d.push(x.clearcoatNormalMapUv),d.push(x.clearcoatRoughnessMapUv),d.push(x.diffuseRoughnessMapUv),d.push(x.iridescenceMapUv),d.push(x.iridescenceThicknessMapUv),d.push(x.sheenColorMapUv),d.push(x.sheenRoughnessMapUv),d.push(x.specularMapUv),d.push(x.specularColorMapUv),d.push(x.specularIntensityMapUv),d.push(x.transmissionMapUv),d.push(x.thicknessMapUv),d.push(x.combine),d.push(x.fogExp2),d.push(x.sizeAttenuation),d.push(x.morphTargetsCount),d.push(x.numSunLights),d.push(x.numDirLights),d.push(x.numPointLights),d.push(x.numSpotLights),d.push(x.numSpotLightMaps),d.push(x.numHemiLights),d.push(x.numRectAreaLights),d.push(x.numSunLightShadows),d.push(x.numDirLightShadows),d.push(x.numPointLightShadows),d.push(x.numSpotLightShadows),d.push(x.numSpotLightShadowsWithMaps),d.push(x.numLightProbeGrids),d.push(x.shadowMapType),d.push(x.toneMapping),d.push(x.numClippingPlanes),d.push(x.numClipIntersection),d.push(x.depthPacking)}function u(d,x){o.disableAll(),x.instancing&&o.enable(0),x.instancingColor&&o.enable(1),x.instancingMorph&&o.enable(2),x.matcap&&o.enable(3),x.envMap&&o.enable(4),x.normalMapObjectSpace&&o.enable(5),x.normalMapTangentSpace&&o.enable(6),x.clearcoat&&o.enable(7),x.iridescence&&o.enable(8),x.alphaTest&&o.enable(9),x.vertexColors&&o.enable(10),x.vertexAlphas&&o.enable(11),x.vertexUv1s&&o.enable(12),x.vertexUv2s&&o.enable(13),x.vertexUv3s&&o.enable(14),x.vertexTangents&&o.enable(15),x.anisotropy&&o.enable(16),x.alphaHash&&o.enable(17),x.batching&&o.enable(18),x.dispersion&&o.enable(19),x.retroreflection&&o.enable(24),x.diffuseRoughness&&o.enable(25),x.batchingColor&&o.enable(20),x.gradientMap&&o.enable(21),x.packedNormalMap&&o.enable(22),x.vertexNormals&&o.enable(23),d.push(o.mask),o.disableAll(),x.fog&&o.enable(0),x.useFog&&o.enable(1),x.flatShading&&o.enable(2),x.logarithmicDepthBuffer&&o.enable(3),x.reversedDepthBuffer&&o.enable(4),x.skinning&&o.enable(5),x.morphTargets&&o.enable(6),x.morphNormals&&o.enable(7),x.morphColors&&o.enable(8),x.premultipliedAlpha&&o.enable(9),x.shadowMapEnabled&&o.enable(10),x.doubleSided&&o.enable(11),x.flipSided&&o.enable(12),x.useDepthPacking&&o.enable(13),x.dithering&&o.enable(14),x.transmission&&o.enable(15),x.sheen&&o.enable(16),x.opaque&&o.enable(17),x.pointsUvs&&o.enable(18),x.decodeVideoTexture&&o.enable(19),x.decodeVideoTextureEmissive&&o.enable(20),x.alphaToCoverage&&o.enable(21),x.numLightProbeGrids>0&&o.enable(22),x.hasPositionAttribute&&o.enable(23),d.push(o.mask)}function b(d){let x=h[d.type],I;if(x){let C=qi[x];I=Ff.clone(C.uniforms)}else I=d.uniforms;return I}function P(d,x){let I=p.get(x);return I!==void 0?++I.usedTimes:(I=new Nv(i,x,d,s),c.push(I),p.set(x,I)),I}function R(d){if(--d.usedTimes===0){let x=c.indexOf(d);c[x]=c[c.length-1],c.pop(),p.delete(d.cacheKey),d.destroy()}}function T(d){a.remove(d)}function S(){a.dispose()}return{getParameters:_,getProgramCacheKey:M,getUniforms:b,acquireProgram:P,releaseProgram:R,releaseShaderCache:T,programs:c,dispose:S}}function Bv(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function zv(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function np(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function ip(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(h){let g=0;return h.isInstancedMesh&&(g+=2),h.isSkinnedMesh&&(g+=1),g}function a(h,g,_,M,f,u){let b=i[t];return b===void 0?(b={id:h.id,object:h,geometry:g,material:_,materialVariant:o(h),groupOrder:M,renderOrder:h.renderOrder,z:f,group:u},i[t]=b):(b.id=h.id,b.object=h,b.geometry=g,b.material=_,b.materialVariant=o(h),b.groupOrder=M,b.renderOrder=h.renderOrder,b.z=f,b.group=u),t++,b}function l(h,g,_,M,f,u,b){b.reversedDepth===!0&&(f=-f);let P=a(h,g,_,M,f,u);_.transmission>0?n.push(P):_.transparent===!0?s.push(P):e.push(P)}function c(h,g,_,M,f,u){let b=a(h,g,_,M,f,u);_.transmission>0?n.unshift(b):_.transparent===!0?s.unshift(b):e.unshift(b)}function p(h,g){e.length>1&&e.sort(h||zv),n.length>1&&n.sort(g||np),s.length>1&&s.sort(g||np)}function m(){for(let h=t,g=i.length;h<g;h++){let _=i[h];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:m,sort:p}}function kv(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new ip,i.set(n,[o])):s>=r.length?(o=new ip,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Hv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new j,color:new Ue};break;case"SpotLight":e={position:new j,direction:new j,color:new Ue,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new j,color:new Ue,distance:0,decay:0};break;case"HemisphereLight":e={direction:new j,skyColor:new Ue,groundColor:new Ue};break;case"RectAreaLight":e={color:new Ue,position:new j,halfWidth:new j,halfHeight:new j};break}return i[t.id]=e,e}}}function Vv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ce};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ce};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ce,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Gv=0;function Wv(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Xv(i){let t=new Hv,e=Vv(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new j,r=new Ne,o=new Ne;function a(c){let p=0,m=0,h=0,g=0,_=0,M=0,f=0,u=0,b=0,P=0,R=0,T=0,S=0,d=0,x=0,I=0;c.sort(Wv);for(let B=0,z=c.length;B<z;B++){let D=c[B],F=D.color,Y=D.intensity,$=D.distance,U=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===Os?U=D.shadow.map.texture:U=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)p+=F.r*Y,m+=F.g*Y,h+=F.b*Y;else if(D.isSunLight){let J=t.get(D);if(J.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let Z=D.shadow,W=e.get(D);W.shadowIntensity=Z.intensity,W.shadowBias=Z.bias,W.shadowNormalBias=Z.normalBias,W.shadowRadius=Z.radius,W.shadowMapSize.copy(Z.mapSize).multiply(Z.getFrameExtents()),n.sunShadow[_]=W,n.sunShadowMap[_]=U;let K=Z.getViewportCount();for(let ot=0;ot<K;ot++)n.sunShadowMatrix[M+ot]=Z.getMatrix(ot),n.sunShadowCascade[M+ot]=Z._cascadeData[ot];M+=K,_++}n.sun[g]=J,g++}else if(D.isDirectionalLight){let J=t.get(D);if(J.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let Z=D.shadow,W=e.get(D);W.shadowIntensity=Z.intensity,W.shadowBias=Z.bias,W.shadowNormalBias=Z.normalBias,W.shadowRadius=Z.radius,W.shadowMapSize=Z.mapSize,n.directionalShadow[f]=W,n.directionalShadowMap[f]=U,n.directionalShadowMatrix[f]=D.shadow.matrix,T++}n.directional[f]=J,f++}else if(D.isSpotLight){let J=t.get(D);J.position.setFromMatrixPosition(D.matrixWorld),J.color.copy(F).multiplyScalar(Y),J.distance=$,J.coneCos=Math.cos(D.angle),J.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),J.decay=D.decay,n.spot[b]=J;let Z=D.shadow;if(D.map&&(n.spotLightMap[x]=D.map,x++,Z.updateMatrices(D),D.castShadow&&I++),n.spotLightMatrix[b]=Z.matrix,D.castShadow){let W=e.get(D);W.shadowIntensity=Z.intensity,W.shadowBias=Z.bias,W.shadowNormalBias=Z.normalBias,W.shadowRadius=Z.radius,W.shadowMapSize=Z.mapSize,n.spotShadow[b]=W,n.spotShadowMap[b]=U,d++}b++}else if(D.isRectAreaLight){let J=t.get(D);J.color.copy(F).multiplyScalar(Y),J.halfWidth.set(D.width*.5,0,0),J.halfHeight.set(0,D.height*.5,0),n.rectArea[P]=J,P++}else if(D.isPointLight){let J=t.get(D);if(J.color.copy(D.color).multiplyScalar(D.intensity),J.distance=D.distance,J.decay=D.decay,D.castShadow){let Z=D.shadow,W=e.get(D);W.shadowIntensity=Z.intensity,W.shadowBias=Z.bias,W.shadowNormalBias=Z.normalBias,W.shadowRadius=Z.radius,W.shadowMapSize=Z.mapSize,W.shadowCameraNear=Z.camera.near,W.shadowCameraFar=Z.camera.far,n.pointShadow[u]=W,n.pointShadowMap[u]=U,n.pointShadowMatrix[u]=D.shadow.matrix,S++}n.point[u]=J,u++}else if(D.isHemisphereLight){let J=t.get(D);J.skyColor.copy(D.color).multiplyScalar(Y),J.groundColor.copy(D.groundColor).multiplyScalar(Y),n.hemi[R]=J,R++}}P>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Bt.LTC_FLOAT_1,n.rectAreaLTC2=Bt.LTC_FLOAT_2):(n.rectAreaLTC1=Bt.LTC_HALF_1,n.rectAreaLTC2=Bt.LTC_HALF_2)),n.ambient[0]=p,n.ambient[1]=m,n.ambient[2]=h;let C=n.hash;(C.sunLength!==g||C.directionalLength!==f||C.pointLength!==u||C.spotLength!==b||C.rectAreaLength!==P||C.hemiLength!==R||C.numSunShadows!==_||C.numDirectionalShadows!==T||C.numPointShadows!==S||C.numSpotShadows!==d||C.numSpotMaps!==x)&&(n.sun.length=g,n.directional.length=f,n.spot.length=b,n.rectArea.length=P,n.point.length=u,n.hemi.length=R,n.sunShadow.length=_,n.sunShadowMap.length=_,n.sunShadowMatrix.length=M,n.sunShadowCascade.length=M,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=d,n.spotShadowMap.length=d,n.spotLightMatrix.length=d+x-I,n.spotLightMap.length=x,n.numSpotLightShadowsWithMaps=I,C.sunLength=g,C.directionalLength=f,C.pointLength=u,C.spotLength=b,C.rectAreaLength=P,C.hemiLength=R,C.numSunShadows=_,C.numDirectionalShadows=T,C.numPointShadows=S,C.numSpotShadows=d,C.numSpotMaps=x,n.version=Gv++)}function l(c,p){let m=0,h=0,g=0,_=0,M=0,f=0,u=p.matrixWorldInverse;for(let b=0,P=c.length;b<P;b++){let R=c[b];if(R.isSunLight){let T=n.sun[m];T.direction.setFromMatrixPosition(R.matrixWorld),T.direction.transformDirection(u),m++}else if(R.isDirectionalLight){let T=n.directional[h];T.direction.setFromMatrixPosition(R.matrixWorld),s.setFromMatrixPosition(R.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(u),h++}else if(R.isSpotLight){let T=n.spot[_];T.position.setFromMatrixPosition(R.matrixWorld),T.position.applyMatrix4(u),T.direction.setFromMatrixPosition(R.matrixWorld),s.setFromMatrixPosition(R.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(u),_++}else if(R.isRectAreaLight){let T=n.rectArea[M];T.position.setFromMatrixPosition(R.matrixWorld),T.position.applyMatrix4(u),o.identity(),r.copy(R.matrixWorld),r.premultiply(u),o.extractRotation(r),T.halfWidth.set(R.width*.5,0,0),T.halfHeight.set(0,R.height*.5,0),T.halfWidth.applyMatrix4(o),T.halfHeight.applyMatrix4(o),M++}else if(R.isPointLight){let T=n.point[g];T.position.setFromMatrixPosition(R.matrixWorld),T.position.applyMatrix4(u),g++}else if(R.isHemisphereLight){let T=n.hemi[f];T.direction.setFromMatrixPosition(R.matrixWorld),T.direction.transformDirection(u),f++}}}return{setup:a,setupView:l,state:n}}function sp(i){let t=new Xv(i),e=[],n=[],s=[];function r(m){p.camera=m,e.length=0,n.length=0,s.length=0}function o(m){m.isLightProbeGrid?s.push(m):e.push(m)}function a(m){n.push(m)}function l(){t.setup(e),s.sort((m,h)=>m.priority-h.priority||m.id-h.id)}function c(m){t.setupView(e,m)}let p={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:p,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function qv(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new sp(i),t.set(s,[a])):r>=o.length?(a=new sp(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var Yv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Zv=`uniform sampler2D shadow_pass;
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
}`,$v=[new j(1,0,0),new j(-1,0,0),new j(0,1,0),new j(0,-1,0),new j(0,0,1),new j(0,0,-1)],Jv=[new j(0,-1,0),new j(0,-1,0),new j(0,0,1),new j(0,0,-1),new j(0,-1,0),new j(0,-1,0)],rp=new Ne,la=new j,Ih=new j;function Kv(i,t,e){let n=new or,s=new Ce,r=new Ce,o=new Ke,a=new Ll,l=new Dl,c={},p=e.maxTextureSize,m={[Us]:An,[An]:Us,[Hi]:Hi},h=new an({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ce},radius:{value:4}},vertexShader:Yv,fragmentShader:Zv}),g=h.clone();g.defines.HORIZONTAL_PASS=1;let _=new bn;_.setAttribute("position",new en(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let M=new Jt(_,h),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ko;let u=this.type;this.render=function(S,d,x){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||S.length===0)return;this.type===sf&&(ce("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ko);let I=i.getRenderTarget(),C=i.getActiveCubeFace(),B=i.getActiveMipmapLevel(),z=i.state;z.setBlending(ar),z.buffers.depth.getReversed()===!0?z.buffers.color.setClear(0,0,0,0):z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);let D=u!==this.type;D&&d.traverse(function(F){F.material&&(Array.isArray(F.material)?F.material.forEach(Y=>Y.needsUpdate=!0):F.material.needsUpdate=!0)});for(let F=0,Y=S.length;F<Y;F++){let $=S[F],U=$.shadow;if(U===void 0){ce("WebGLShadowMap:",$,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;s.copy(U.mapSize);let J=U.getFrameExtents();s.multiply(J),r.copy(U.mapSize),(s.x>p||s.y>p)&&(s.x>p&&(r.x=Math.floor(p/J.x),s.x=r.x*J.x,U.mapSize.x=r.x),s.y>p&&(r.y=Math.floor(p/J.y),s.y=r.y*J.y,U.mapSize.y=r.y));let Z=i.state.buffers.depth.getReversed();if(U.camera._reversedDepth=Z,U.map===null||D===!0){if(U.map!==null&&(U.map.depthTexture!==null&&(U.map.depthTexture.dispose(),U.map.depthTexture=null),U.map.dispose()),this.type===to){if($.isPointLight){ce("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}U.map=new Hn(s.x,s.y,{format:Os,type:bi,minFilter:rn,magFilter:rn,generateMipmaps:!1}),U.map.texture.name=$.name+".shadowMap",U.map.depthTexture=new hs(s.x,s.y,Qn),U.map.depthTexture.name=$.name+".shadowMapDepth",U.map.depthTexture.format=Oi,U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=Ze,U.map.depthTexture.magFilter=Ze}else $.isPointLight?(U.map=new ua(s.x),U.map.depthTexture=new Go(s.x,Si)):(U.map=new Hn(s.x,s.y),U.map.depthTexture=new hs(s.x,s.y,Si)),U.map.depthTexture.name=$.name+".shadowMap",U.map.depthTexture.format=Oi,this.type===Ko?(U.map.depthTexture.compareFunction=Z?mh:ph,U.map.depthTexture.minFilter=rn,U.map.depthTexture.magFilter=rn):(U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=Ze,U.map.depthTexture.magFilter=Ze);U.camera.updateProjectionMatrix()}U.map.isWebGLCubeRenderTarget!==!0&&(U.map.width!==s.x||U.map.height!==s.y)&&U.map.setSize(s.x,s.y);let W=U.map.isWebGLCubeRenderTarget?6:U.getViewportCount();$.isPointLight!==!0&&U.updateMatrices($,x);let K=(U.camera.layers.mask&4294967294)!==0?U.camera.layers:x.layers;for(let ot=0;ot<W;ot++){let dt=U.getCamera(ot);if($.isPointLight){let k=U.camera,ht=U.matrix,ct=$.distance||k.far;ct!==k.far&&(k.far=ct,k.updateProjectionMatrix()),la.setFromMatrixPosition($.matrixWorld),k.position.copy(la),Ih.copy(k.position),Ih.add($v[ot]),k.up.copy(Jv[ot]),k.lookAt(Ih),k.updateMatrixWorld(),ht.makeTranslation(-la.x,-la.y,-la.z),rp.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),U._frustum.setFromProjectionMatrix(rp,k.coordinateSystem,k.reversedDepth)}if(U.map.isWebGLCubeRenderTarget)i.setRenderTarget(U.map,ot),i.clear();else{ot===0&&(i.setRenderTarget(U.map),i.clear());let k=U.getViewport(ot);o.set(r.x*k.x,r.y*k.y,r.x*k.z,r.y*k.w),z.viewport(o)}n=U.getFrustum(ot),R(d,x,dt,$,K,this.type)}U.isPointLightShadow!==!0&&this.type===to&&b(U,x),U.needsUpdate=!1}u=this.type,f.needsUpdate=!1,i.setRenderTarget(I,C,B)};function b(S,d){let x=t.update(M);h.defines.VSM_SAMPLES!==S.blurSamples&&(h.defines.VSM_SAMPLES=S.blurSamples,g.defines.VSM_SAMPLES=S.blurSamples,h.needsUpdate=!0,g.needsUpdate=!0),S.mapPass===null?S.mapPass=new Hn(s.x,s.y,{format:Os,type:bi}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),h.uniforms.shadow_pass.value=S.map.depthTexture,h.uniforms.resolution.value.set(S.map.width,S.map.height),h.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(d,null,x,h,M,null),g.uniforms.shadow_pass.value=S.mapPass.texture,g.uniforms.resolution.value.set(S.map.width,S.map.height),g.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(d,null,x,g,M,null)}function P(S,d,x,I){let C=null,B=x.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(B!==void 0)C=B;else if(C=x.isPointLight===!0?l:a,i.localClippingEnabled&&d.clipShadows===!0&&Array.isArray(d.clippingPlanes)&&d.clippingPlanes.length!==0||d.displacementMap&&d.displacementScale!==0||d.alphaMap&&d.alphaTest>0||d.map&&d.alphaTest>0||d.alphaToCoverage===!0){let z=C.uuid,D=d.uuid,F=c[z];F===void 0&&(F={},c[z]=F);let Y=F[D];Y===void 0&&(Y=C.clone(),F[D]=Y,d.addEventListener("dispose",T)),C=Y}if(C.visible=d.visible,C.wireframe=d.wireframe,I===to?C.side=d.shadowSide!==null?d.shadowSide:d.side:C.side=d.shadowSide!==null?d.shadowSide:m[d.side],C.alphaMap=d.alphaMap,C.alphaTest=d.alphaToCoverage===!0?.5:d.alphaTest,C.map=d.map,C.clipShadows=d.clipShadows,C.clippingPlanes=d.clippingPlanes,C.clipIntersection=d.clipIntersection,C.displacementMap=d.displacementMap,C.displacementScale=d.displacementScale,C.displacementBias=d.displacementBias,C.wireframeLinewidth=d.wireframeLinewidth,C.linewidth=d.linewidth,x.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let z=i.properties.get(C);z.light=x}return C}function R(S,d,x,I,C,B){if(S.visible===!1)return;if(S.layers.test(C)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&B===to)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(x.matrixWorldInverse,S.matrixWorld);let F=t.update(S),Y=S.material;if(Array.isArray(Y)){let $=F.groups;for(let U=0,J=$.length;U<J;U++){let Z=$[U],W=Y[Z.materialIndex];if(W&&W.visible){let K=P(S,W,I,B);S.onBeforeShadow(i,S,d,x,F,K,Z),i.renderBufferDirect(x,null,F,K,S,Z),S.onAfterShadow(i,S,d,x,F,K,Z)}}}else if(Y.visible){let $=P(S,Y,I,B);S.onBeforeShadow(i,S,d,x,F,$,null),i.renderBufferDirect(x,null,F,$,S,null),S.onAfterShadow(i,S,d,x,F,$,null)}}let D=S.children;for(let F=0,Y=D.length;F<Y;F++)R(D[F],d,x,I,C,B)}function T(S){S.target.removeEventListener("dispose",T);for(let x in c){let I=c[x],C=S.target.uuid;C in I&&(I[C].dispose(),delete I[C])}}}function Qv(i,t){function e(){let L=!1,rt=new Ke,vt=null,bt=new Ke(0,0,0,0);return{setMask:function(Et){vt!==Et&&!L&&(i.colorMask(Et,Et,Et,Et),vt=Et)},setLocked:function(Et){L=Et},setClear:function(Et,Rt,Wt,xt,Kt){Kt===!0&&(Et*=xt,Rt*=xt,Wt*=xt),rt.set(Et,Rt,Wt,xt),bt.equals(rt)===!1&&(i.clearColor(Et,Rt,Wt,xt),bt.copy(rt))},reset:function(){L=!1,vt=null,bt.set(-1,0,0,0)}}}function n(){let L=!1,rt=!1,vt=null,bt=null,Et=null;return{setReversed:function(Rt){if(rt!==Rt){let Wt=t.get("EXT_clip_control");Rt?Wt.clipControlEXT(Wt.LOWER_LEFT_EXT,Wt.ZERO_TO_ONE_EXT):Wt.clipControlEXT(Wt.LOWER_LEFT_EXT,Wt.NEGATIVE_ONE_TO_ONE_EXT),rt=Rt;let xt=Et;Et=null,this.setClear(xt)}},getReversed:function(){return rt},setTest:function(Rt){Rt?St(i.DEPTH_TEST):at(i.DEPTH_TEST)},setMask:function(Rt){vt!==Rt&&!L&&(i.depthMask(Rt),vt=Rt)},setFunc:function(Rt){if(rt&&(Rt=Nf[Rt]),bt!==Rt){switch(Rt){case ml:i.depthFunc(i.NEVER);break;case gl:i.depthFunc(i.ALWAYS);break;case xl:i.depthFunc(i.LESS);break;case qr:i.depthFunc(i.LEQUAL);break;case _l:i.depthFunc(i.EQUAL);break;case vl:i.depthFunc(i.GEQUAL);break;case yl:i.depthFunc(i.GREATER);break;case Ml:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}bt=Rt}},setLocked:function(Rt){L=Rt},setClear:function(Rt){Et!==Rt&&(Et=Rt,rt&&(Rt=1-Rt),i.clearDepth(Rt))},reset:function(){L=!1,vt=null,bt=null,Et=null,rt=!1}}}function s(){let L=!1,rt=null,vt=null,bt=null,Et=null,Rt=null,Wt=null,xt=null,Kt=null;return{setTest:function(kt){L||(kt?St(i.STENCIL_TEST):at(i.STENCIL_TEST))},setMask:function(kt){rt!==kt&&!L&&(i.stencilMask(kt),rt=kt)},setFunc:function(kt,It,Qt){(vt!==kt||bt!==It||Et!==Qt)&&(i.stencilFunc(kt,It,Qt),vt=kt,bt=It,Et=Qt)},setOp:function(kt,It,Qt){(Rt!==kt||Wt!==It||xt!==Qt)&&(i.stencilOp(kt,It,Qt),Rt=kt,Wt=It,xt=Qt)},setLocked:function(kt){L=kt},setClear:function(kt){Kt!==kt&&(i.clearStencil(kt),Kt=kt)},reset:function(){L=!1,rt=null,vt=null,bt=null,Et=null,Rt=null,Wt=null,xt=null,Kt=null}}}let r=new e,o=new n,a=new s,l={},c=new WeakMap,p={},m={},h={},g=new WeakMap,_=[],M=null,f=!1,u=null,b=null,P=null,R=null,T=null,S=null,d=null,x=new Ue(0,0,0),I=0,C=!1,B=null,z=null,D=null,F=null,Y=null,$=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),U=!1,J=0,Z=i.getParameter(i.VERSION);Z.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(Z)[1]),U=J>=1):Z.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(Z)[1]),U=J>=2);let W=null,K={},ot=i.getParameter(i.SCISSOR_BOX),dt=i.getParameter(i.VIEWPORT),k=new Ke().fromArray(ot),ht=new Ke().fromArray(dt);function ct(L,rt,vt,bt){let Et=new Uint8Array(4),Rt=i.createTexture();i.bindTexture(L,Rt),i.texParameteri(L,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(L,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Wt=0;Wt<vt;Wt++)L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY?i.texImage3D(rt,0,i.RGBA,1,1,bt,0,i.RGBA,i.UNSIGNED_BYTE,Et):i.texImage2D(rt+Wt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Et);return Rt}let pt={};pt[i.TEXTURE_2D]=ct(i.TEXTURE_2D,i.TEXTURE_2D,1),pt[i.TEXTURE_CUBE_MAP]=ct(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),pt[i.TEXTURE_2D_ARRAY]=ct(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),pt[i.TEXTURE_3D]=ct(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),St(i.DEPTH_TEST),o.setFunc(qr),Pt(!1),ne(Xu),St(i.CULL_FACE),wt(ar);function St(L){p[L]!==!0&&(i.enable(L),p[L]=!0)}function at(L){p[L]!==!1&&(i.disable(L),p[L]=!1)}function mt(L,rt){return L===i.FRAMEBUFFER?h[i.DRAW_FRAMEBUFFER]===rt&&h[i.READ_FRAMEBUFFER]===rt?!1:(i.bindFramebuffer(i.FRAMEBUFFER,rt),h[i.DRAW_FRAMEBUFFER]=rt,h[i.READ_FRAMEBUFFER]=rt,!0):h[L]===rt?!1:(i.bindFramebuffer(L,rt),h[L]=rt,!0)}function ft(L){return L===i.FRAMEBUFFER&&(L=i.DRAW_FRAMEBUFFER),h[L]||null}function Ut(L,rt){let vt=_,bt=!1;if(L){vt=g.get(rt),vt===void 0&&(vt=[],g.set(rt,vt));let Et=L.textures;if(vt.length!==Et.length||vt[0]!==i.COLOR_ATTACHMENT0){for(let Rt=0,Wt=Et.length;Rt<Wt;Rt++)vt[Rt]=i.COLOR_ATTACHMENT0+Rt;vt.length=Et.length,bt=!0}}else vt[0]!==i.BACK&&(vt[0]=i.BACK,bt=!0);bt&&i.drawBuffers(vt)}function jt(L){return M!==L?(i.useProgram(L),M=L,!0):!1}let Xt={[lr]:i.FUNC_ADD,[rf]:i.FUNC_SUBTRACT,[of]:i.FUNC_REVERSE_SUBTRACT};Xt[af]=i.MIN,Xt[lf]=i.MAX;let Ct={[Qo]:i.ZERO,[Zl]:i.ONE,[$l]:i.SRC_COLOR,[$u]:i.SRC_ALPHA,[pf]:i.SRC_ALPHA_SATURATE,[df]:i.DST_COLOR,[uf]:i.DST_ALPHA,[cf]:i.ONE_MINUS_SRC_COLOR,[Ju]:i.ONE_MINUS_SRC_ALPHA,[ff]:i.ONE_MINUS_DST_COLOR,[hf]:i.ONE_MINUS_DST_ALPHA,[mf]:i.CONSTANT_COLOR,[gf]:i.ONE_MINUS_CONSTANT_COLOR,[xf]:i.CONSTANT_ALPHA,[_f]:i.ONE_MINUS_CONSTANT_ALPHA};function wt(L,rt,vt,bt,Et,Rt,Wt,xt,Kt,kt){if(L===ar){f===!0&&(at(i.BLEND),f=!1);return}if(f===!1&&(St(i.BLEND),f=!0),L!==Yl){if(L!==u||kt!==C){if((b!==lr||T!==lr)&&(i.blendEquation(i.FUNC_ADD),b=lr,T=lr),kt)switch(L){case eo:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case qu:i.blendFunc(i.ONE,i.ONE);break;case Yu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Zu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ae("WebGLState: Invalid blending: ",L);break}else switch(L){case eo:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case qu:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Yu:ae("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Zu:ae("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ae("WebGLState: Invalid blending: ",L);break}P=null,R=null,S=null,d=null,x.set(0,0,0),I=0,u=L,C=kt}return}Et=Et||rt,Rt=Rt||vt,Wt=Wt||bt,(rt!==b||Et!==T)&&(i.blendEquationSeparate(Xt[rt],Xt[Et]),b=rt,T=Et),(vt!==P||bt!==R||Rt!==S||Wt!==d)&&(i.blendFuncSeparate(Ct[vt],Ct[bt],Ct[Rt],Ct[Wt]),P=vt,R=bt,S=Rt,d=Wt),(xt.equals(x)===!1||Kt!==I)&&(i.blendColor(xt.r,xt.g,xt.b,Kt),x.copy(xt),I=Kt),u=L,C=!1}function Vt(L,rt){L.side===Hi?at(i.CULL_FACE):St(i.CULL_FACE);let vt=L.side===An;rt&&(vt=!vt),Pt(vt),L.blending===eo&&L.transparent===!1?wt(ar):wt(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),o.setFunc(L.depthFunc),o.setTest(L.depthTest),o.setMask(L.depthWrite),r.setMask(L.colorWrite);let bt=L.stencilWrite;a.setTest(bt),bt&&(a.setMask(L.stencilWriteMask),a.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),a.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),pe(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?St(i.SAMPLE_ALPHA_TO_COVERAGE):at(i.SAMPLE_ALPHA_TO_COVERAGE)}function Pt(L){B!==L&&(L?i.frontFace(i.CW):i.frontFace(i.CCW),B=L)}function ne(L){L!==ef?(St(i.CULL_FACE),L!==z&&(L===Xu?i.cullFace(i.BACK):L===nf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):at(i.CULL_FACE),z=L}function $t(L){L!==D&&(U&&i.lineWidth(L),D=L)}function pe(L,rt,vt){L?(St(i.POLYGON_OFFSET_FILL),(F!==rt||Y!==vt)&&(F=rt,Y=vt,o.getReversed()&&(rt=-rt,vt=-vt),i.polygonOffset(rt,vt))):at(i.POLYGON_OFFSET_FILL)}function Yt(L){L?St(i.SCISSOR_TEST):at(i.SCISSOR_TEST)}function xe(L){L===void 0&&(L=i.TEXTURE0+$-1),W!==L&&(i.activeTexture(L),W=L)}function H(L,rt,vt){vt===void 0&&(W===null?vt=i.TEXTURE0+$-1:vt=W);let bt=K[vt];bt===void 0&&(bt={type:void 0,texture:void 0},K[vt]=bt),(bt.type!==L||bt.texture!==rt)&&(W!==vt&&(i.activeTexture(vt),W=vt),i.bindTexture(L,rt||pt[L]),bt.type=L,bt.texture=rt)}function Me(){let L=K[W];L!==void 0&&L.type!==void 0&&(i.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function me(){try{i.compressedTexImage2D(...arguments)}catch(L){ae("WebGLState:",L)}}function le(){try{i.compressedTexImage3D(...arguments)}catch(L){ae("WebGLState:",L)}}function At(){try{i.texSubImage2D(...arguments)}catch(L){ae("WebGLState:",L)}}function w(){try{i.texSubImage3D(...arguments)}catch(L){ae("WebGLState:",L)}}function Ot(){try{i.compressedTexSubImage2D(...arguments)}catch(L){ae("WebGLState:",L)}}function X(){try{i.compressedTexSubImage3D(...arguments)}catch(L){ae("WebGLState:",L)}}function y(){try{i.texStorage2D(...arguments)}catch(L){ae("WebGLState:",L)}}function v(){try{i.texStorage3D(...arguments)}catch(L){ae("WebGLState:",L)}}function N(){try{i.texImage2D(...arguments)}catch(L){ae("WebGLState:",L)}}function st(){try{i.texImage3D(...arguments)}catch(L){ae("WebGLState:",L)}}function et(L){return m[L]!==void 0?m[L]:i.getParameter(L)}function yt(L,rt){m[L]!==rt&&(i.pixelStorei(L,rt),m[L]=rt)}function q(L){k.equals(L)===!1&&(i.scissor(L.x,L.y,L.z,L.w),k.copy(L))}function O(L){ht.equals(L)===!1&&(i.viewport(L.x,L.y,L.z,L.w),ht.copy(L))}function it(L,rt){let vt=c.get(rt);vt===void 0&&(vt=new WeakMap,c.set(rt,vt));let bt=vt.get(L);bt===void 0&&(bt=i.getUniformBlockIndex(rt,L.name),i.uniformBlockBinding(rt,bt,bt),vt.set(L,bt))}function _t(L,rt,vt){let Et=c.get(rt).get(L);l[Et]!==vt&&(i.bindBufferBase(i.UNIFORM_BUFFER,Et,vt),l[Et]=vt)}function gt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),p={},m={},W=null,K={},h={},l={},g=new WeakMap,_=[],M=null,f=!1,u=null,b=null,P=null,R=null,T=null,S=null,d=null,x=new Ue(0,0,0),I=0,C=!1,B=null,z=null,D=null,F=null,Y=null,k.set(0,0,i.canvas.width,i.canvas.height),ht.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:St,disable:at,bindFramebuffer:mt,getBoundFramebuffer:ft,drawBuffers:Ut,useProgram:jt,setBlending:wt,setMaterial:Vt,setFlipSided:Pt,setCullFace:ne,setLineWidth:$t,setPolygonOffset:pe,setScissorTest:Yt,activeTexture:xe,bindTexture:H,unbindTexture:Me,compressedTexImage2D:me,compressedTexImage3D:le,texImage2D:N,texImage3D:st,pixelStorei:yt,getParameter:et,updateUBOMapping:it,uniformBlockBinding:_t,texStorage2D:y,texStorage3D:v,texSubImage2D:At,texSubImage3D:w,compressedTexSubImage2D:Ot,compressedTexSubImage3D:X,scissor:q,viewport:O,reset:gt}}function jv(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ce,p=new WeakMap,m=new Set,h,g=new WeakMap,_=new Set,M=new FinalizationRegistry(y=>_.delete(y)),f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function u(y,v){return f?new OffscreenCanvas(y,v):Yr("canvas")}function b(y,v,N){let st=1,et=X(y);if((et.width>N||et.height>N)&&(st=N/Math.max(et.width,et.height)),st<1)if(typeof HTMLImageElement<"u"&&y instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&y instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&y instanceof ImageBitmap||typeof VideoFrame<"u"&&y instanceof VideoFrame){let yt=Math.floor(st*et.width),q=Math.floor(st*et.height);h===void 0&&(h=u(yt,q));let O=v?u(yt,q):h;return O.width=yt,O.height=q,O.getContext("2d").drawImage(y,0,0,yt,q),ce("WebGLRenderer: Texture has been resized from ("+et.width+"x"+et.height+") to ("+yt+"x"+q+")."),O}else return"data"in y&&ce("WebGLRenderer: Image in DataTexture is too big ("+et.width+"x"+et.height+")."),y;return y}function P(y){return y.type===Qn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:y.generateMipmaps}function R(y){i.generateMipmap(y)}function T(y){return y.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:y.isWebGL3DRenderTarget?i.TEXTURE_3D:y.isWebGLArrayRenderTarget||y.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(y,v,N,st,et,yt=!1){if(y!==null){if(i[y]!==void 0)return i[y];ce("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+y+"'")}let q;st&&(q=t.get("EXT_texture_norm16"),q||ce("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let O=v;if(v===i.RED&&(N===i.FLOAT&&(O=i.R32F),N===i.HALF_FLOAT&&(O=i.R16F),N===i.UNSIGNED_BYTE&&(O=i.R8),N===i.UNSIGNED_SHORT&&q&&(O=q.R16_EXT),N===i.SHORT&&q&&(O=q.R16_SNORM_EXT)),v===i.RED_INTEGER&&(N===i.UNSIGNED_BYTE&&(O=i.R8UI),N===i.UNSIGNED_SHORT&&(O=i.R16UI),N===i.UNSIGNED_INT&&(O=i.R32UI),N===i.BYTE&&(O=i.R8I),N===i.SHORT&&(O=i.R16I),N===i.INT&&(O=i.R32I)),v===i.RG&&(N===i.FLOAT&&(O=i.RG32F),N===i.HALF_FLOAT&&(O=i.RG16F),N===i.UNSIGNED_BYTE&&(O=i.RG8),N===i.UNSIGNED_SHORT&&q&&(O=q.RG16_EXT),N===i.SHORT&&q&&(O=q.RG16_SNORM_EXT)),v===i.RG_INTEGER&&(N===i.UNSIGNED_BYTE&&(O=i.RG8UI),N===i.UNSIGNED_SHORT&&(O=i.RG16UI),N===i.UNSIGNED_INT&&(O=i.RG32UI),N===i.BYTE&&(O=i.RG8I),N===i.SHORT&&(O=i.RG16I),N===i.INT&&(O=i.RG32I)),v===i.RGB_INTEGER&&(N===i.UNSIGNED_BYTE&&(O=i.RGB8UI),N===i.UNSIGNED_SHORT&&(O=i.RGB16UI),N===i.UNSIGNED_INT&&(O=i.RGB32UI),N===i.BYTE&&(O=i.RGB8I),N===i.SHORT&&(O=i.RGB16I),N===i.INT&&(O=i.RGB32I)),v===i.RGBA_INTEGER&&(N===i.UNSIGNED_BYTE&&(O=i.RGBA8UI),N===i.UNSIGNED_SHORT&&(O=i.RGBA16UI),N===i.UNSIGNED_INT&&(O=i.RGBA32UI),N===i.BYTE&&(O=i.RGBA8I),N===i.SHORT&&(O=i.RGBA16I),N===i.INT&&(O=i.RGBA32I)),v===i.RGB&&(N===i.UNSIGNED_SHORT&&q&&(O=q.RGB16_EXT),N===i.SHORT&&q&&(O=q.RGB16_SNORM_EXT),N===i.UNSIGNED_INT_5_9_9_9_REV&&(O=i.RGB9_E5),N===i.UNSIGNED_INT_10F_11F_11F_REV&&(O=i.R11F_G11F_B10F)),v===i.RGBA){let it=yt?Uo:Ae.getTransfer(et);N===i.FLOAT&&(O=i.RGBA32F),N===i.HALF_FLOAT&&(O=i.RGBA16F),N===i.UNSIGNED_BYTE&&(O=it===ze?i.SRGB8_ALPHA8:i.RGBA8),N===i.UNSIGNED_SHORT&&q&&(O=q.RGBA16_EXT),N===i.SHORT&&q&&(O=q.RGBA16_SNORM_EXT),N===i.UNSIGNED_SHORT_4_4_4_4&&(O=i.RGBA4),N===i.UNSIGNED_SHORT_5_5_5_1&&(O=i.RGB5_A1)}return(O===i.R16F||O===i.R32F||O===i.RG16F||O===i.RG32F||O===i.RGBA16F||O===i.RGBA32F)&&t.get("EXT_color_buffer_float"),O}function d(y,v){let N;return y?v===null||v===Si||v===cr?N=i.DEPTH24_STENCIL8:v===Qn?N=i.DEPTH32F_STENCIL8:v===no&&(N=i.DEPTH24_STENCIL8,ce("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===Si||v===cr?N=i.DEPTH_COMPONENT24:v===Qn?N=i.DEPTH_COMPONENT32F:v===no&&(N=i.DEPTH_COMPONENT16),N}function x(y,v){return P(y)===!0||y.isFramebufferTexture&&y.minFilter!==Ze&&y.minFilter!==rn?Math.log2(Math.max(v.width,v.height))+1:y.mipmaps.length>0?y.mipmaps.length:y.isCompressedTexture&&Array.isArray(y.image)?v.mipmaps.length:1}function I(y){let v=new WeakRef(y);n.get(y).__ref=v,_.add(v),M.register(y,v,v)}function C(y){let v=n.get(y).__ref;v!==void 0&&(_.delete(v),M.unregister(v))}function B(y){D(y.target)}function z(y){F(y.target)}function D(y){y.removeEventListener("dispose",B),C(y),$(y),y.isVideoTexture&&p.delete(y),y.isHTMLTexture&&m.delete(y)}function F(y){y.removeEventListener("dispose",z),C(y),J(y)}function Y(){for(let y of _){let v=y.deref();v!==void 0&&(v.isRenderTarget===!0?F(v):D(v))}_.clear(),m.clear()}function $(y){let v=n.get(y);if(v.__webglInit===void 0)return;let N=y.source,st=g.get(N);if(st){let et=st[v.__cacheKey];et.usedTimes--,et.usedTimes===0&&U(y),Object.keys(st).length===0&&g.delete(N)}n.remove(y)}function U(y){let v=n.get(y);i.deleteTexture(v.__webglTexture);let N=y.source,st=g.get(N);delete st[v.__cacheKey],o.memory.textures--}function J(y){let v=n.get(y);v.__depthDisposeCallback&&v.__depthDisposeCallback();let N=y.depthTexture;if(N&&N.renderTarget===y&&D(N),y.isWebGLCubeRenderTarget)for(let et=0;et<6;et++){if(Array.isArray(v.__webglFramebuffer[et]))for(let yt=0;yt<v.__webglFramebuffer[et].length;yt++)i.deleteFramebuffer(v.__webglFramebuffer[et][yt]);else i.deleteFramebuffer(v.__webglFramebuffer[et]);v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer[et])}else{if(Array.isArray(v.__webglFramebuffer))for(let et=0;et<v.__webglFramebuffer.length;et++)i.deleteFramebuffer(v.__webglFramebuffer[et]);else i.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&i.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let et=0;et<v.__webglColorRenderbuffer.length;et++)v.__webglColorRenderbuffer[et]&&i.deleteRenderbuffer(v.__webglColorRenderbuffer[et]);v.__webglDepthRenderbuffer&&i.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let st=y.textures;for(let et=0,yt=st.length;et<yt;et++){let q=n.get(st[et]);q.__webglTexture&&(i.deleteTexture(q.__webglTexture),o.memory.textures--),n.remove(st[et])}n.remove(y)}let Z=0;function W(){Z=0}function K(){return Z}function ot(y){Z=y}function dt(){let y=Z;return y>=s.maxTextures&&ce("WebGLTextures: Trying to use "+(y+1)+" texture units while this GPU supports only "+s.maxTextures),Z+=1,y}function k(y){let v=[];return v.push(y.wrapS),v.push(y.wrapT),v.push(y.wrapR||0),v.push(y.magFilter),v.push(y.minFilter),v.push(y.anisotropy),v.push(y.internalFormat),v.push(y.format),v.push(y.type),v.push(y.generateMipmaps),v.push(y.mipmapsAutoUpdate),v.push(y.premultiplyAlpha),v.push(y.flipY),v.push(y.unpackAlignment),v.push(y.colorSpace),v.join()}function ht(y,v){let N=n.get(y);if(y.isVideoTexture&&w(y),y.isRenderTargetTexture===!1&&y.isExternalTexture!==!0&&y.version>0&&N.__version!==y.version){let st=y.image;if(st===null)ce("WebGLRenderer: Texture marked for update but no image data found.");else if(st.complete===!1)ce("WebGLRenderer: Texture marked for update but image is incomplete");else{wt(N,y,v);return}}else y.isExternalTexture&&(N.__webglTexture=y.sourceTexture?y.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,N.__webglTexture,i.TEXTURE0+v)}function ct(y,v){let N=n.get(y);if(y.isRenderTargetTexture===!1&&y.version>0&&N.__version!==y.version){wt(N,y,v);return}else y.isExternalTexture&&(N.__webglTexture=y.sourceTexture?y.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,N.__webglTexture,i.TEXTURE0+v)}function pt(y,v){let N=n.get(y);if(y.isRenderTargetTexture===!1&&y.version>0&&N.__version!==y.version){wt(N,y,v);return}e.bindTexture(i.TEXTURE_3D,N.__webglTexture,i.TEXTURE0+v)}function St(y,v){let N=n.get(y);if(y.version>0&&N.__version!==y.version){Vt(N,y,v);return}e.bindTexture(i.TEXTURE_CUBE_MAP,N.__webglTexture,i.TEXTURE0+v)}let at={[Ps]:i.REPEAT,[Ui]:i.CLAMP_TO_EDGE,[Sl]:i.MIRRORED_REPEAT},mt={[Ze]:i.NEAREST,[Jl]:i.NEAREST_MIPMAP_NEAREST,[oh]:i.NEAREST_MIPMAP_LINEAR,[rn]:i.LINEAR,[Mf]:i.LINEAR_MIPMAP_NEAREST,[Gi]:i.LINEAR_MIPMAP_LINEAR},ft={[Ef]:i.NEVER,[gh]:i.ALWAYS,[Tf]:i.LESS,[ph]:i.LEQUAL,[Af]:i.EQUAL,[mh]:i.GEQUAL,[Rf]:i.GREATER,[Cf]:i.NOTEQUAL};function Ut(y,v){let N=v.magFilter,st=v.minFilter;if(v.type===Qn&&v.format!==Oi&&v.format!==Wi&&t.has("OES_texture_float_linear")===!1&&((N!==Ze||st!==Ze&&st!==Jl)&&Fi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),N=Ze,st=st!==Ze&&st!==rn&&v.mipmaps.length>0?Jl:Ze),i.texParameteri(y,i.TEXTURE_WRAP_S,at[v.wrapS]),i.texParameteri(y,i.TEXTURE_WRAP_T,at[v.wrapT]),(y===i.TEXTURE_3D||y===i.TEXTURE_2D_ARRAY)&&i.texParameteri(y,i.TEXTURE_WRAP_R,at[v.wrapR]),i.texParameteri(y,i.TEXTURE_MAG_FILTER,mt[N]),i.texParameteri(y,i.TEXTURE_MIN_FILTER,mt[st]),v.compareFunction&&(i.texParameteri(y,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(y,i.TEXTURE_COMPARE_FUNC,ft[v.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===Ze||v.minFilter!==oh&&v.minFilter!==Gi||v.type===Qn&&t.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){let et=t.get("EXT_texture_filter_anisotropic");i.texParameterf(y,et.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function jt(y,v){let N=!1;y.__webglInit===void 0&&(y.__webglInit=!0,v.addEventListener("dispose",B),I(v));let st=v.source,et=g.get(st);et===void 0&&(et={},g.set(st,et));let yt=k(v);if(yt!==y.__cacheKey){et[yt]===void 0&&(et[yt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,N=!0),et[yt].usedTimes++;let q=et[y.__cacheKey];q!==void 0&&(et[y.__cacheKey].usedTimes--,q.usedTimes===0&&U(v)),y.__cacheKey=yt,y.__webglTexture=et[yt].texture}return N}function Xt(y,v,N){return Math.floor(Math.floor(y/N)/v)}function Ct(y,v,N,st){let yt=y.updateRanges;if(yt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,v.width,v.height,N,st,v.data);else{yt.sort((gt,L)=>gt.start-L.start);let q=0;for(let gt=1;gt<yt.length;gt++){let L=yt[q],rt=yt[gt],vt=L.start+L.count,bt=Xt(rt.start,v.width,4),Et=Xt(L.start,v.width,4);rt.start<=vt+1&&bt===Et&&Xt(rt.start+rt.count-1,v.width,4)===bt?L.count=Math.max(L.count,rt.start+rt.count-L.start):(++q,yt[q]=rt)}yt.length=q+1;let O=e.getParameter(i.UNPACK_ROW_LENGTH),it=e.getParameter(i.UNPACK_SKIP_PIXELS),_t=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,v.width);for(let gt=0,L=yt.length;gt<L;gt++){let rt=yt[gt],vt=Math.floor(rt.start/4),bt=Math.ceil(rt.count/4),Et=vt%v.width,Rt=Math.floor(vt/v.width),Wt=bt,xt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Et),e.pixelStorei(i.UNPACK_SKIP_ROWS,Rt),e.texSubImage2D(i.TEXTURE_2D,0,Et,Rt,Wt,xt,N,st,v.data)}y.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,O),e.pixelStorei(i.UNPACK_SKIP_PIXELS,it),e.pixelStorei(i.UNPACK_SKIP_ROWS,_t)}}function wt(y,v,N){let st=i.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(st=i.TEXTURE_2D_ARRAY),v.isData3DTexture&&(st=i.TEXTURE_3D);let et=jt(y,v),yt=v.source;e.bindTexture(st,y.__webglTexture,i.TEXTURE0+N);let q=n.get(yt);if(yt.version!==q.__version||et===!0){if(e.activeTexture(i.TEXTURE0+N),(typeof ImageBitmap<"u"&&v.image instanceof ImageBitmap)===!1){let xt=Ae.getPrimaries(Ae.workingColorSpace),Kt=v.colorSpace===fs?null:Ae.getPrimaries(v.colorSpace),kt=v.colorSpace===fs||xt===Kt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,kt)}e.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment);let it=b(v.image,!1,s.maxTextureSize);it=Ot(v,it);let _t=r.convert(v.format,v.colorSpace),gt=r.convert(v.type),L=S(v.internalFormat,_t,gt,v.normalized,v.colorSpace,v.isVideoTexture);Ut(st,v);let rt,vt=v.mipmaps,bt=v.isVideoTexture!==!0,Et=q.__version===void 0||et===!0,Rt=yt.dataReady,Wt=x(v,it);if(v.isDepthTexture)L=d(v.format===Wi,v.type),Et&&(bt?e.texStorage2D(i.TEXTURE_2D,1,L,it.width,it.height):e.texImage2D(i.TEXTURE_2D,0,L,it.width,it.height,0,_t,gt,null));else if(v.isDataTexture)if(vt.length>0){bt&&Et&&e.texStorage2D(i.TEXTURE_2D,Wt,L,vt[0].width,vt[0].height);for(let xt=0,Kt=vt.length;xt<Kt;xt++)rt=vt[xt],bt?Rt&&e.texSubImage2D(i.TEXTURE_2D,xt,0,0,rt.width,rt.height,_t,gt,rt.data):e.texImage2D(i.TEXTURE_2D,xt,L,rt.width,rt.height,0,_t,gt,rt.data);v.generateMipmaps=!1}else bt?(Et&&e.texStorage2D(i.TEXTURE_2D,Wt,L,it.width,it.height),Rt&&Ct(v,it,_t,gt)):e.texImage2D(i.TEXTURE_2D,0,L,it.width,it.height,0,_t,gt,it.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){bt&&Et&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Wt,L,vt[0].width,vt[0].height,it.depth);for(let xt=0,Kt=vt.length;xt<Kt;xt++)if(rt=vt[xt],v.format!==Vn)if(_t!==null)if(bt){if(Rt)if(v.layerUpdates.size>0){let kt=wh(rt.width,rt.height,v.format,v.type);for(let It of v.layerUpdates){let Qt=rt.data.subarray(It*kt/rt.data.BYTES_PER_ELEMENT,(It+1)*kt/rt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,xt,0,0,It,rt.width,rt.height,1,_t,Qt)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,xt,0,0,0,rt.width,rt.height,it.depth,_t,rt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,xt,L,rt.width,rt.height,it.depth,0,rt.data,0,0);else ce("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else bt?Rt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,xt,0,0,0,rt.width,rt.height,it.depth,_t,gt,rt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,xt,L,rt.width,rt.height,it.depth,0,_t,gt,rt.data);v.layerUpdates.size>0&&v.clearLayerUpdates()}else{bt&&Et&&e.texStorage2D(i.TEXTURE_2D,Wt,L,vt[0].width,vt[0].height);for(let xt=0,Kt=vt.length;xt<Kt;xt++)rt=vt[xt],v.format!==Vn?_t!==null?bt?Rt&&e.compressedTexSubImage2D(i.TEXTURE_2D,xt,0,0,rt.width,rt.height,_t,rt.data):e.compressedTexImage2D(i.TEXTURE_2D,xt,L,rt.width,rt.height,0,rt.data):ce("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):bt?Rt&&e.texSubImage2D(i.TEXTURE_2D,xt,0,0,rt.width,rt.height,_t,gt,rt.data):e.texImage2D(i.TEXTURE_2D,xt,L,rt.width,rt.height,0,_t,gt,rt.data)}else if(v.isDataArrayTexture)if(bt){if(Et&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Wt,L,it.width,it.height,it.depth),Rt)if(v.layerUpdates.size>0){let xt=wh(it.width,it.height,v.format,v.type);for(let Kt of v.layerUpdates){let kt=it.data.subarray(Kt*xt/it.data.BYTES_PER_ELEMENT,(Kt+1)*xt/it.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Kt,it.width,it.height,1,_t,gt,kt)}v.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,it.width,it.height,it.depth,_t,gt,it.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,L,it.width,it.height,it.depth,0,_t,gt,it.data);else if(v.isData3DTexture)bt?(Et&&e.texStorage3D(i.TEXTURE_3D,Wt,L,it.width,it.height,it.depth),Rt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,it.width,it.height,it.depth,_t,gt,it.data)):e.texImage3D(i.TEXTURE_3D,0,L,it.width,it.height,it.depth,0,_t,gt,it.data);else if(v.isFramebufferTexture){if(Et)if(bt)e.texStorage2D(i.TEXTURE_2D,Wt,L,it.width,it.height);else{let xt=it.width,Kt=it.height;for(let kt=0;kt<Wt;kt++)e.texImage2D(i.TEXTURE_2D,kt,L,xt,Kt,0,_t,gt,null),xt>>=1,Kt>>=1}}else if(v.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let xt=i.canvas;if(xt.getAttribute("content")!=="drawable"&&xt.setAttribute("content","drawable"),it.hasAttribute("drawable")||it.setAttribute("drawable",""),it.parentNode!==xt){xt.appendChild(it),m.add(v),xt.onpaint=Qt=>{let Le=Qt.changedElements;for(let un of m)Le.includes(un.image)&&(un.needsUpdate=!0)},xt.requestPaint();return}let Kt;try{Kt=xt.getElementImageDefaultSize(it)}catch(Qt){if(Qt.name!=="InvalidStateError")throw Qt;xt.requestPaint();return}let kt=Math.ceil(Kt.width),It=Math.ceil(Kt.height);if(kt===0||It===0)return;(Et||y.__width!==kt||y.__height!==It)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,kt,It,0,i.RGBA,i.UNSIGNED_BYTE,null),y.__width=kt,y.__height=It),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,it,{width:kt,height:It}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(vt.length>0){if(bt&&Et){let xt=X(vt[0]);e.texStorage2D(i.TEXTURE_2D,Wt,L,xt.width,xt.height)}for(let xt=0,Kt=vt.length;xt<Kt;xt++)rt=vt[xt],bt?Rt&&e.texSubImage2D(i.TEXTURE_2D,xt,0,0,_t,gt,rt):e.texImage2D(i.TEXTURE_2D,xt,L,_t,gt,rt);v.generateMipmaps=!1}else if(bt){if(Et){let xt=X(it);e.texStorage2D(i.TEXTURE_2D,Wt,L,xt.width,xt.height)}Rt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,_t,gt,it)}else e.texImage2D(i.TEXTURE_2D,0,L,_t,gt,it);P(v)&&v.mipmapsAutoUpdate===!0&&R(st),q.__version=yt.version,v.onUpdate&&v.onUpdate(v)}y.__version=v.version}function Vt(y,v,N){if(v.image.length!==6)return;let st=jt(y,v),et=v.source;e.bindTexture(i.TEXTURE_CUBE_MAP,y.__webglTexture,i.TEXTURE0+N);let yt=n.get(et);if(et.version!==yt.__version||st===!0){e.activeTexture(i.TEXTURE0+N);let q=Ae.getPrimaries(Ae.workingColorSpace),O=v.colorSpace===fs?null:Ae.getPrimaries(v.colorSpace),it=v.colorSpace===fs||q===O?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,it);let _t=v.isCompressedTexture||v.image[0].isCompressedTexture,gt=v.image[0]&&v.image[0].isDataTexture,L=[];for(let It=0;It<6;It++)!_t&&!gt?L[It]=b(v.image[It],!0,s.maxCubemapSize):L[It]=gt?v.image[It].image:v.image[It],L[It]=Ot(v,L[It]);let rt=L[0],vt=r.convert(v.format,v.colorSpace),bt=r.convert(v.type),Et=S(v.internalFormat,vt,bt,v.normalized,v.colorSpace),Rt=v.isVideoTexture!==!0,Wt=yt.__version===void 0||st===!0,xt=et.dataReady,Kt=x(v,rt);Ut(i.TEXTURE_CUBE_MAP,v);let kt;if(v.isDepthTexture){if(Et=d(v.format===Wi,v.type),Wt)if(Rt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Et,rt.width,rt.height);else for(let It=0;It<6;It++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,0,Et,rt.width,rt.height,0,vt,bt,null)}else if(_t){Rt&&Wt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Kt,Et,rt.width,rt.height);for(let It=0;It<6;It++){kt=L[It].mipmaps;for(let Qt=0;Qt<kt.length;Qt++){let Le=kt[Qt];v.format!==Vn?vt!==null?Rt?xt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,Qt,0,0,Le.width,Le.height,vt,Le.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,Qt,Et,Le.width,Le.height,0,Le.data):ce("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Rt?xt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,Qt,0,0,Le.width,Le.height,vt,bt,Le.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,Qt,Et,Le.width,Le.height,0,vt,bt,Le.data)}}}else{if(kt=v.mipmaps,Rt&&Wt){kt.length>0&&Kt++;let It=X(L[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Kt,Et,It.width,It.height)}for(let It=0;It<6;It++)if(gt){Rt?xt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,0,0,0,L[It].width,L[It].height,vt,bt,L[It].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,0,Et,L[It].width,L[It].height,0,vt,bt,L[It].data);for(let Qt=0;Qt<kt.length;Qt++){let un=kt[Qt].image[It].image;Rt?xt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,Qt+1,0,0,un.width,un.height,vt,bt,un.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,Qt+1,Et,un.width,un.height,0,vt,bt,un.data)}}else{Rt?xt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,0,0,0,vt,bt,L[It]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,0,Et,vt,bt,L[It]);for(let Qt=0;Qt<kt.length;Qt++){let Le=kt[Qt];Rt?xt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,Qt+1,0,0,vt,bt,Le.image[It]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,Qt+1,Et,vt,bt,Le.image[It])}}}P(v)&&v.mipmapsAutoUpdate===!0&&R(i.TEXTURE_CUBE_MAP),yt.__version=et.version,v.onUpdate&&v.onUpdate(v)}y.__version=v.version}function Pt(y,v,N,st,et,yt){let q=r.convert(N.format,N.colorSpace),O=r.convert(N.type),it=S(N.internalFormat,q,O,N.normalized,N.colorSpace),_t=n.get(v),gt=n.get(N);if(gt.__renderTarget=v,!_t.__hasExternalTextures){let L=Math.max(1,v.width>>yt),rt=Math.max(1,v.height>>yt);et===i.TEXTURE_3D||et===i.TEXTURE_2D_ARRAY?e.texImage3D(et,yt,it,L,rt,v.depth,0,q,O,null):e.texImage2D(et,yt,it,L,rt,0,q,O,null)}e.bindFramebuffer(i.FRAMEBUFFER,y),At(v)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,st,et,gt.__webglTexture,0,le(v)):(et===i.TEXTURE_2D||et>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&et<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,st,et,gt.__webglTexture,yt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function ne(y,v,N){if(i.bindRenderbuffer(i.RENDERBUFFER,y),v.depthBuffer){let st=v.depthTexture,et=st&&st.isDepthTexture?st.type:null,yt=d(v.stencilBuffer,et),q=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;At(v)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,le(v),yt,v.width,v.height):N?i.renderbufferStorageMultisample(i.RENDERBUFFER,le(v),yt,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,yt,v.width,v.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,q,i.RENDERBUFFER,y)}else{let st=v.textures;for(let et=0;et<st.length;et++){let yt=st[et],q=r.convert(yt.format,yt.colorSpace),O=r.convert(yt.type),it=S(yt.internalFormat,q,O,yt.normalized,yt.colorSpace);At(v)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,le(v),it,v.width,v.height):N?i.renderbufferStorageMultisample(i.RENDERBUFFER,le(v),it,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,it,v.width,v.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function $t(y,v,N){let st=v.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,y),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let et=n.get(v.depthTexture);et.__renderTarget=v;let yt=st?v.depthTexture.image[0]:v.depthTexture.image;(!et.__webglTexture||yt.width!==v.width||yt.height!==v.height)&&(yt.width=v.width,yt.height=v.height,v.depthTexture.needsUpdate=!0),st?St(v.depthTexture,0):ht(v.depthTexture,0);let q=et.__webglTexture,O=le(v),it=st?i.TEXTURE_CUBE_MAP_POSITIVE_X+N:i.TEXTURE_2D,_t=v.depthTexture.format===Wi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(v.depthTexture.format===Oi)At(v)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,_t,it,q,0,O):i.framebufferTexture2D(i.FRAMEBUFFER,_t,it,q,0);else if(v.depthTexture.format===Wi)At(v)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,_t,it,q,0,O):i.framebufferTexture2D(i.FRAMEBUFFER,_t,it,q,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function pe(y){let v=n.get(y),N=y.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==y.depthTexture){let st=y.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),st){let et=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,st.removeEventListener("dispose",et)};st.addEventListener("dispose",et),v.__depthDisposeCallback=et}v.__boundDepthTexture=st}if(y.depthTexture&&!v.__autoAllocateDepthBuffer)if(N)for(let st=0;st<6;st++)$t(v.__webglFramebuffer[st],y,st);else y.texture.mipmaps.length>0?$t(v.__webglFramebuffer[0],y,0):$t(v.__webglFramebuffer,y,0);else if(N){v.__webglDepthbuffer=[];for(let st=0;st<6;st++)if(e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[st]),v.__webglDepthbuffer[st]===void 0)v.__webglDepthbuffer[st]=i.createRenderbuffer(),ne(v.__webglDepthbuffer[st],y,!1);else{let et=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,yt=v.__webglDepthbuffer[st];i.bindRenderbuffer(i.RENDERBUFFER,yt),i.framebufferRenderbuffer(i.FRAMEBUFFER,et,i.RENDERBUFFER,yt)}}else if(y.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=i.createRenderbuffer(),ne(v.__webglDepthbuffer,y,!1);else{let et=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,yt=v.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,yt),i.framebufferRenderbuffer(i.FRAMEBUFFER,et,i.RENDERBUFFER,yt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Yt(y,v,N){let st=n.get(y);v!==void 0&&Pt(st.__webglFramebuffer,y,y.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),N!==void 0&&pe(y)}function xe(y){let v=y.texture,N=n.get(y),st=n.get(v);y.addEventListener("dispose",z),I(y);let et=y.textures,yt=y.isWebGLCubeRenderTarget===!0,q=et.length>1;if(q||(st.__webglTexture===void 0&&(st.__webglTexture=i.createTexture()),st.__version=v.version,o.memory.textures++),yt){N.__webglFramebuffer=[];for(let O=0;O<6;O++)if(v.mipmaps.length>0){N.__webglFramebuffer[O]=[];for(let it=0;it<v.mipmaps.length;it++)N.__webglFramebuffer[O][it]=i.createFramebuffer()}else N.__webglFramebuffer[O]=i.createFramebuffer()}else{if(v.mipmaps.length>0){N.__webglFramebuffer=[];for(let O=0;O<v.mipmaps.length;O++)N.__webglFramebuffer[O]=i.createFramebuffer()}else N.__webglFramebuffer=i.createFramebuffer();if(q)for(let O=0,it=et.length;O<it;O++){let _t=n.get(et[O]);_t.__webglTexture===void 0&&(_t.__webglTexture=i.createTexture(),o.memory.textures++)}if(y.samples>0&&At(y)===!1){N.__webglMultisampledFramebuffer=i.createFramebuffer(),N.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,N.__webglMultisampledFramebuffer);for(let O=0;O<et.length;O++){let it=et[O];N.__webglColorRenderbuffer[O]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,N.__webglColorRenderbuffer[O]);let _t=r.convert(it.format,it.colorSpace),gt=r.convert(it.type),L=S(it.internalFormat,_t,gt,it.normalized,it.colorSpace,y.isXRRenderTarget===!0),rt=le(y);i.renderbufferStorageMultisample(i.RENDERBUFFER,rt,L,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+O,i.RENDERBUFFER,N.__webglColorRenderbuffer[O])}i.bindRenderbuffer(i.RENDERBUFFER,null),y.depthBuffer&&(N.__webglDepthRenderbuffer=i.createRenderbuffer(),ne(N.__webglDepthRenderbuffer,y,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(yt){e.bindTexture(i.TEXTURE_CUBE_MAP,st.__webglTexture),Ut(i.TEXTURE_CUBE_MAP,v);for(let O=0;O<6;O++)if(v.mipmaps.length>0)for(let it=0;it<v.mipmaps.length;it++)Pt(N.__webglFramebuffer[O][it],y,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+O,it);else Pt(N.__webglFramebuffer[O],y,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+O,0);P(v)?R(i.TEXTURE_CUBE_MAP):v.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),e.unbindTexture()}else if(q){for(let O=0,it=et.length;O<it;O++){let _t=et[O],gt=n.get(_t),L=i.TEXTURE_2D;(y.isWebGL3DRenderTarget||y.isWebGLArrayRenderTarget)&&(L=y.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(L,gt.__webglTexture),Ut(L,_t),Pt(N.__webglFramebuffer,y,_t,i.COLOR_ATTACHMENT0+O,L,0),P(_t)&&R(L)}e.unbindTexture()}else{let O=i.TEXTURE_2D;if((y.isWebGL3DRenderTarget||y.isWebGLArrayRenderTarget)&&(O=y.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(O,st.__webglTexture),Ut(O,v),v.mipmaps.length>0)for(let it=0;it<v.mipmaps.length;it++)Pt(N.__webglFramebuffer[it],y,v,i.COLOR_ATTACHMENT0,O,it);else Pt(N.__webglFramebuffer,y,v,i.COLOR_ATTACHMENT0,O,0);P(v)?R(O):v.mipmaps.length>0&&i.texParameteri(O,i.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),e.unbindTexture()}y.depthBuffer&&pe(y)}function H(y){let v=y.textures;for(let N=0,st=v.length;N<st;N++){let et=v[N];if(P(et)&&et.mipmapsAutoUpdate===!0){let yt=T(y),q=n.get(et).__webglTexture;e.bindTexture(yt,q),R(yt),e.unbindTexture()}}}let Me=[];function me(y){if(y.samples>0){if(At(y)===!1){let v=y.textures,N=y.width,st=y.height,et=i.COLOR_BUFFER_BIT,yt=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,q=n.get(y),O=v.length>1;if(O)for(let _t=0;_t<v.length;_t++)e.bindFramebuffer(i.FRAMEBUFFER,q.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+_t,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,q.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+_t,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,q.__webglMultisampledFramebuffer),y.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,q.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,q.__webglFramebuffer);for(let _t=0;_t<v.length;_t++){if(y.resolveDepthBuffer&&(y.depthBuffer&&(et|=i.DEPTH_BUFFER_BIT),y.stencilBuffer&&y.resolveStencilBuffer&&(et|=i.STENCIL_BUFFER_BIT)),O){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,q.__webglColorRenderbuffer[_t]);let gt=n.get(v[_t]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,gt,0)}i.blitFramebuffer(0,0,N,st,0,0,N,st,et,i.NEAREST),l===!0&&(Me.length=0,Me.push(i.COLOR_ATTACHMENT0+_t),y.depthBuffer&&y.storeMultisampledDepthBuffer===!1&&Me.push(yt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Me))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),O)for(let _t=0;_t<v.length;_t++){e.bindFramebuffer(i.FRAMEBUFFER,q.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+_t,i.RENDERBUFFER,q.__webglColorRenderbuffer[_t]);let gt=n.get(v[_t]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,q.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+_t,i.TEXTURE_2D,gt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,q.__webglMultisampledFramebuffer)}else if(y.depthBuffer&&y.storeMultisampledDepthBuffer===!1&&l){let v=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[v])}}}function le(y){return Math.min(s.maxSamples,y.samples)}function At(y){let v=n.get(y);return y.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function w(y){let v=o.render.frame;p.get(y)!==v&&(p.set(y,v),y.update())}function Ot(y,v){let N=y.colorSpace,st=y.format,et=y.type;return y.isCompressedTexture===!0||y.isVideoTexture===!0||N!==nr&&N!==fs&&(Ae.getTransfer(N)===ze?(st!==Vn||et!==Kn)&&ce("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ae("WebGLTextures: Unsupported texture color space:",N)),v}function X(y){return typeof HTMLImageElement<"u"&&y instanceof HTMLImageElement?(c.width=y.naturalWidth||y.width,c.height=y.naturalHeight||y.height):typeof VideoFrame<"u"&&y instanceof VideoFrame?(c.width=y.displayWidth,c.height=y.displayHeight):(c.width=y.width,c.height=y.height),c}this.allocateTextureUnit=dt,this.resetTextureUnits=W,this.getTextureUnits=K,this.setTextureUnits=ot,this.setTexture2D=ht,this.setTexture2DArray=ct,this.setTexture3D=pt,this.setTextureCube=St,this.rebindTextures=Yt,this.setupRenderTarget=xe,this.updateRenderTargetMipmap=H,this.updateMultisampleRenderTarget=me,this.setupDepthRenderbuffer=pe,this.setupFrameBufferTexture=Pt,this.useMultisampledRTT=At,this.dispose=Y}function ty(i,t){function e(n,s=fs){let r,o=Ae.getTransfer(s);if(n===Kn)return i.UNSIGNED_BYTE;if(n===Ql)return i.UNSIGNED_SHORT_4_4_4_4;if(n===jl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===ch)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===uh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===ah)return i.BYTE;if(n===lh)return i.SHORT;if(n===no)return i.UNSIGNED_SHORT;if(n===Kl)return i.INT;if(n===Si)return i.UNSIGNED_INT;if(n===Qn)return i.FLOAT;if(n===bi)return i.HALF_FLOAT;if(n===hh)return i.ALPHA;if(n===dh)return i.RGB;if(n===Vn)return i.RGBA;if(n===Oi)return i.DEPTH_COMPONENT;if(n===Wi)return i.DEPTH_STENCIL;if(n===tc)return i.RED;if(n===ec)return i.RED_INTEGER;if(n===Os)return i.RG;if(n===nc)return i.RG_INTEGER;if(n===ic)return i.RGBA_INTEGER;if(n===ea||n===na||n===ia||n===sa)if(o===ze)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ea)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===na)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ia)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===sa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ea)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===na)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ia)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===sa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===sc||n===rc||n===oc||n===ac)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===sc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===rc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===oc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ac)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===lc||n===cc||n===uc||n===hc||n===dc||n===ra||n===fc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===lc||n===cc)return o===ze?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===uc)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===hc)return r.COMPRESSED_R11_EAC;if(n===dc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===ra)return r.COMPRESSED_RG11_EAC;if(n===fc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===pc||n===mc||n===gc||n===xc||n===_c||n===vc||n===yc||n===Mc||n===Sc||n===bc||n===wc||n===Ec||n===Tc||n===Ac)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===pc)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===mc)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===gc)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===xc)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===_c)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===vc)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===yc)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Mc)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Sc)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===bc)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===wc)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ec)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Tc)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ac)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Rc||n===Cc||n===Pc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Rc)return o===ze?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Cc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Pc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ic||n===Lc||n===oa||n===Dc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ic)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Lc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===oa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Dc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===cr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var ey=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ny=`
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

}`,zh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Wo(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new an({vertexShader:ey,fragmentShader:ny,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Jt(new wn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},kh=class extends Bi{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,p=null,m=null,h=null,g=null,_=null,M=typeof XRWebGLBinding<"u",f=new zh,u={},b=e.getContextAttributes(),P=null,R=null,T=[],S=[],d=new Ce,x=null,I=null,C=new Tn;C.viewport=new Ke;let B=new Tn;B.viewport=new Ke;let z=[C,B],D=new Xl,F=null,Y=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(k){let ht=T[k];return ht===void 0&&(ht=new Jr,T[k]=ht),ht.getTargetRaySpace()},this.getControllerGrip=function(k){let ht=T[k];return ht===void 0&&(ht=new Jr,T[k]=ht),ht.getGripSpace()},this.getHand=function(k){let ht=T[k];return ht===void 0&&(ht=new Jr,T[k]=ht),ht.getHandSpace()};function $(k){let ht=S.indexOf(k.inputSource);if(ht===-1)return;let ct=T[ht];ct!==void 0&&(ct.update(k.inputSource,k.frame,c||o),ct.dispatchEvent({type:k.type,data:k.inputSource}))}function U(){s.removeEventListener("select",$),s.removeEventListener("selectstart",$),s.removeEventListener("selectend",$),s.removeEventListener("squeeze",$),s.removeEventListener("squeezestart",$),s.removeEventListener("squeezeend",$),s.removeEventListener("end",U),s.removeEventListener("inputsourceschange",J);for(let k=0;k<T.length;k++){let ht=S[k];ht!==null&&(S[k]=null,T[k].disconnect(ht))}F=null,Y=null,f.reset();for(let k in u)delete u[k];if(t.setRenderTarget(P),g=null,h=null,m=null,s=null,R=null,dt.stop(),n.isPresenting=!1,t.setPixelRatio(x),t.setSize(d.width,d.height,!1),I!==null){let k=I.camera;k.fov=I.fov,k.zoom=I.zoom,k.updateProjectionMatrix(),I=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(k){r=k,n.isPresenting===!0&&ce("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(k){a=k,n.isPresenting===!0&&ce("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(k){c=k},this.getBaseLayer=function(){return h!==null?h:g},this.getBinding=function(){return m===null&&M&&(m=new XRWebGLBinding(s,e)),m},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(k){if(s=k,s!==null){if(P=t.getRenderTarget(),s.addEventListener("select",$),s.addEventListener("selectstart",$),s.addEventListener("selectend",$),s.addEventListener("squeeze",$),s.addEventListener("squeezestart",$),s.addEventListener("squeezeend",$),s.addEventListener("end",U),s.addEventListener("inputsourceschange",J),b.xrCompatible!==!0&&await e.makeXRCompatible(),x=t.getPixelRatio(),t.getSize(d),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let ct=null,pt=null,St=null;b.depth&&(St=b.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ct=b.stencil?Wi:Oi,pt=b.stencil?cr:Si);let at={colorFormat:e.RGBA8,depthFormat:St,scaleFactor:r};m=this.getBinding(),h=m.createProjectionLayer(at),s.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),R=new Hn(h.textureWidth,h.textureHeight,{format:Vn,type:Kn,depthTexture:new hs(h.textureWidth,h.textureHeight,pt,void 0,void 0,void 0,void 0,void 0,void 0,ct),stencilBuffer:b.stencil,colorSpace:t.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let ct={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};g=new XRWebGLLayer(s,e,ct),s.updateRenderState({baseLayer:g}),t.setPixelRatio(1),t.setSize(g.framebufferWidth,g.framebufferHeight,!1),R=new Hn(g.framebufferWidth,g.framebufferHeight,{format:Vn,type:Kn,colorSpace:t.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1,storeMultisampledDepthBuffer:g.ignoreDepthValues===!1,storeMultisampledStencilBuffer:g.ignoreDepthValues===!1})}R.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),dt.setContext(s),dt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return f.getDepthTexture()};function J(k){for(let ht=0;ht<k.removed.length;ht++){let ct=k.removed[ht],pt=S.indexOf(ct);pt>=0&&(S[pt]=null,T[pt].disconnect(ct))}for(let ht=0;ht<k.added.length;ht++){let ct=k.added[ht],pt=S.indexOf(ct);if(pt===-1){for(let at=0;at<T.length;at++)if(at>=S.length){S.push(ct),pt=at;break}else if(S[at]===null){S[at]=ct,pt=at;break}if(pt===-1)break}let St=T[pt];St&&St.connect(ct)}}function Z(k,ht){ht===null?k.matrixWorld.copy(k.matrix):k.matrixWorld.multiplyMatrices(ht.matrixWorld,k.matrix),k.matrixWorldInverse.copy(k.matrixWorld).invert()}this.updateCamera=function(k){if(s===null)return;let ht=k.near,ct=k.far;f.texture!==null&&(f.depthNear>0&&(ht=f.depthNear),f.depthFar>0&&(ct=f.depthFar)),D.near=B.near=C.near=ht,D.far=B.far=C.far=ct,(F!==D.near||Y!==D.far)&&(s.updateRenderState({depthNear:D.near,depthFar:D.far}),F=D.near,Y=D.far),D.layers.mask=k.layers.mask|6,C.layers.mask=D.layers.mask&-5,B.layers.mask=D.layers.mask&-3;let pt=k.parent,St=D.cameras;Z(D,pt);for(let at=0;at<St.length;at++)Z(St[at],pt);D.projectionMatrix.copy(C.projectionMatrix),D.projectionMatrixInverse.copy(C.projectionMatrixInverse),I===null&&k.isPerspectiveCamera&&(I={camera:k,fov:k.fov,zoom:k.zoom}),W(k,D,pt)};function W(k,ht,ct){ct===null?k.matrix.copy(ht.matrixWorld):(k.matrix.copy(ct.matrixWorld),k.matrix.invert(),k.matrix.multiply(ht.matrixWorld)),k.matrix.decompose(k.position,k.quaternion,k.scale),k.updateMatrixWorld(!0),k.projectionMatrix.copy(ht.projectionMatrix),k.projectionMatrixInverse.copy(ht.projectionMatrixInverse),k.isPerspectiveCamera&&(k.fov=wl*2*Math.atan(1/k.projectionMatrix.elements[5]),k.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(h===null&&g===null))return l},this.setFoveation=function(k){l=k,h!==null&&(h.fixedFoveation=k),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=k)},this.hasDepthSensing=function(){return f.texture!==null},this.getDepthSensingMesh=function(){return f.getMesh(D)},this.getCameraTexture=function(k){return u[k]};let K=null;function ot(k,ht){if(p=ht.getViewerPose(c||o),_=ht,p!==null){let ct=p.views;g!==null&&(t.setRenderTargetFramebuffer(R,g.framebuffer),t.setRenderTarget(R));let pt=!1;ct.length!==D.cameras.length&&(D.cameras.length=0,pt=!0);for(let ft=0;ft<ct.length;ft++){let Ut=ct[ft],jt=null;if(g!==null)jt=g.getViewport(Ut);else{let Ct=m.getViewSubImage(h,Ut);jt=Ct.viewport,ft===0&&(t.setRenderTargetTextures(R,Ct.colorTexture,Ct.depthStencilTexture),t.setRenderTarget(R))}let Xt=z[ft];Xt===void 0&&(Xt=new Tn,Xt.layers.enable(ft),Xt.viewport=new Ke,z[ft]=Xt),Xt.matrix.fromArray(Ut.transform.matrix),Xt.matrix.decompose(Xt.position,Xt.quaternion,Xt.scale),Xt.projectionMatrix.fromArray(Ut.projectionMatrix),Xt.projectionMatrixInverse.copy(Xt.projectionMatrix).invert(),Xt.viewport.set(jt.x,jt.y,jt.width,jt.height),ft===0&&(D.matrix.copy(Xt.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),pt===!0&&D.cameras.push(Xt)}let St=s.enabledFeatures;if(St&&St.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&M){m=n.getBinding();let ft=m.getDepthInformation(ct[0]);ft&&ft.isValid&&ft.texture&&f.init(ft,s.renderState)}if(St&&St.includes("camera-access")&&M){t.state.unbindTexture(),m=n.getBinding();for(let ft=0;ft<ct.length;ft++){let Ut=ct[ft].camera;if(Ut){let jt=u[Ut];jt||(jt=new Wo,u[Ut]=jt);let Xt=m.getCameraImage(Ut);jt.sourceTexture=Xt}}}}for(let ct=0;ct<T.length;ct++){let pt=S[ct],St=T[ct];pt!==null&&St!==void 0&&St.update(pt,ht,c||o)}K&&K(k,ht),ht.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ht}),_=null}let dt=new op;dt.setAnimationLoop(ot),this.setAnimationLoop=function(k){K=k},this.dispose=function(){}}},iy=new Ne,gp=new he;gp.set(-1,0,0,0,1,0,0,0,1);function sy(i,t){function e(f,u){f.matrixAutoUpdate===!0&&f.updateMatrix(),u.value.copy(f.matrix)}function n(f,u){u.color.getRGB(f.fogColor.value,Mh(i)),u.isFog?(f.fogNear.value=u.near,f.fogFar.value=u.far):u.isFogExp2&&(f.fogDensity.value=u.density)}function s(f,u,b,P,R){u.isNodeMaterial?u.uniformsNeedUpdate=!1:u.isMeshBasicMaterial?r(f,u):u.isMeshLambertMaterial?(r(f,u),u.envMap&&(f.envMapIntensity.value=u.envMapIntensity)):u.isMeshToonMaterial?(r(f,u),m(f,u)):u.isMeshPhongMaterial?(r(f,u),p(f,u),u.envMap&&(f.envMapIntensity.value=u.envMapIntensity)):u.isMeshStandardMaterial?(r(f,u),h(f,u),u.isMeshPhysicalMaterial&&g(f,u,R)):u.isMeshMatcapMaterial?(r(f,u),_(f,u)):u.isMeshDepthMaterial?r(f,u):u.isMeshDistanceMaterial?(r(f,u),M(f,u)):u.isMeshNormalMaterial?r(f,u):u.isLineBasicMaterial?(o(f,u),u.isLineDashedMaterial&&a(f,u)):u.isPointsMaterial?l(f,u,b,P):u.isSpriteMaterial?c(f,u):u.isShadowMaterial?(f.color.value.copy(u.color),f.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function r(f,u){f.opacity.value=u.opacity,u.color&&f.diffuse.value.copy(u.color),u.emissive&&f.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(f.map.value=u.map,e(u.map,f.mapTransform)),u.alphaMap&&(f.alphaMap.value=u.alphaMap,e(u.alphaMap,f.alphaMapTransform)),u.bumpMap&&(f.bumpMap.value=u.bumpMap,e(u.bumpMap,f.bumpMapTransform),f.bumpScale.value=u.bumpScale,u.side===An&&(f.bumpScale.value*=-1)),u.normalMap&&(f.normalMap.value=u.normalMap,e(u.normalMap,f.normalMapTransform),f.normalScale.value.copy(u.normalScale),u.side===An&&f.normalScale.value.negate()),u.displacementMap&&(f.displacementMap.value=u.displacementMap,e(u.displacementMap,f.displacementMapTransform),f.displacementScale.value=u.displacementScale,f.displacementBias.value=u.displacementBias),u.emissiveMap&&(f.emissiveMap.value=u.emissiveMap,e(u.emissiveMap,f.emissiveMapTransform)),u.specularMap&&(f.specularMap.value=u.specularMap,e(u.specularMap,f.specularMapTransform)),u.alphaTest>0&&(f.alphaTest.value=u.alphaTest);let b=t.get(u),P=b.envMap,R=b.envMapRotation;P&&(f.envMap.value=P,f.envMapRotation.value.setFromMatrix4(iy.makeRotationFromEuler(R)).transpose(),P.isCubeTexture&&P.isRenderTargetTexture===!1&&f.envMapRotation.value.premultiply(gp),f.reflectivity.value=u.reflectivity,f.ior.value=u.ior,f.refractionRatio.value=u.refractionRatio),u.lightMap&&(f.lightMap.value=u.lightMap,f.lightMapIntensity.value=u.lightMapIntensity,e(u.lightMap,f.lightMapTransform)),u.aoMap&&(f.aoMap.value=u.aoMap,f.aoMapIntensity.value=u.aoMapIntensity,e(u.aoMap,f.aoMapTransform))}function o(f,u){f.diffuse.value.copy(u.color),f.opacity.value=u.opacity,u.map&&(f.map.value=u.map,e(u.map,f.mapTransform))}function a(f,u){f.dashSize.value=u.dashSize,f.totalSize.value=u.dashSize+u.gapSize,f.scale.value=u.scale}function l(f,u,b,P){f.diffuse.value.copy(u.color),f.opacity.value=u.opacity,f.size.value=u.size*b,f.scale.value=P*.5,u.map&&(f.map.value=u.map,e(u.map,f.uvTransform)),u.alphaMap&&(f.alphaMap.value=u.alphaMap,e(u.alphaMap,f.alphaMapTransform)),u.alphaTest>0&&(f.alphaTest.value=u.alphaTest)}function c(f,u){f.diffuse.value.copy(u.color),f.opacity.value=u.opacity,f.rotation.value=u.rotation,u.map&&(f.map.value=u.map,e(u.map,f.mapTransform)),u.alphaMap&&(f.alphaMap.value=u.alphaMap,e(u.alphaMap,f.alphaMapTransform)),u.alphaTest>0&&(f.alphaTest.value=u.alphaTest)}function p(f,u){f.specular.value.copy(u.specular),f.shininess.value=Math.max(u.shininess,1e-4)}function m(f,u){u.gradientMap&&(f.gradientMap.value=u.gradientMap)}function h(f,u){f.metalness.value=u.metalness,u.metalnessMap&&(f.metalnessMap.value=u.metalnessMap,e(u.metalnessMap,f.metalnessMapTransform)),f.roughness.value=u.roughness,u.roughnessMap&&(f.roughnessMap.value=u.roughnessMap,e(u.roughnessMap,f.roughnessMapTransform)),u.envMap&&(f.envMapIntensity.value=u.envMapIntensity)}function g(f,u,b){f.ior.value=u.ior,u.diffuseRoughness>0&&(f.diffuseRoughness.value=u.diffuseRoughness,u.diffuseRoughnessMap&&(f.diffuseRoughnessMap.value=u.diffuseRoughnessMap,e(u.diffuseRoughnessMap,f.diffuseRoughnessMapTransform))),u.sheen>0&&(f.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),f.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(f.sheenColorMap.value=u.sheenColorMap,e(u.sheenColorMap,f.sheenColorMapTransform)),u.sheenRoughnessMap&&(f.sheenRoughnessMap.value=u.sheenRoughnessMap,e(u.sheenRoughnessMap,f.sheenRoughnessMapTransform))),u.clearcoat>0&&(f.clearcoat.value=u.clearcoat,f.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(f.clearcoatMap.value=u.clearcoatMap,e(u.clearcoatMap,f.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,e(u.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(f.clearcoatNormalMap.value=u.clearcoatNormalMap,e(u.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===An&&f.clearcoatNormalScale.value.negate())),u.dispersion>0&&(f.dispersion.value=u.dispersion),u.retroreflectivity>0&&(f.retroreflectivity.value=u.retroreflectivity),u.iridescence>0&&(f.iridescence.value=u.iridescence,f.iridescenceIOR.value=u.iridescenceIOR,f.iridescenceThicknessMinimum.value=u.iridescenceThicknessMinimum,f.iridescenceThicknessMaximum.value=u.iridescenceThicknessMaximum,u.iridescenceMap&&(f.iridescenceMap.value=u.iridescenceMap,e(u.iridescenceMap,f.iridescenceMapTransform)),u.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=u.iridescenceThicknessMap,e(u.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),u.transmission>0&&(f.transmission.value=u.transmission,f.transmissionSamplerMap.value=b.texture,f.transmissionSamplerSize.value.set(b.width,b.height),u.transmissionMap&&(f.transmissionMap.value=u.transmissionMap,e(u.transmissionMap,f.transmissionMapTransform)),f.thickness.value=u.thickness,u.thicknessMap&&(f.thicknessMap.value=u.thicknessMap,e(u.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=u.attenuationDistance,f.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(f.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(f.anisotropyMap.value=u.anisotropyMap,e(u.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=u.specularIntensity,f.specularColor.value.copy(u.specularColor),u.specularColorMap&&(f.specularColorMap.value=u.specularColorMap,e(u.specularColorMap,f.specularColorMapTransform)),u.specularIntensityMap&&(f.specularIntensityMap.value=u.specularIntensityMap,e(u.specularIntensityMap,f.specularIntensityMapTransform))}function _(f,u){u.matcap&&(f.matcap.value=u.matcap)}function M(f,u){let b=t.get(u).light;f.referencePosition.value.setFromMatrixPosition(b.matrixWorld),f.nearDistance.value=b.shadow.camera.near,f.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function ry(i,t,e,n){let s={},r={};function o(b,P){let R=P.program;n.uniformBlockBinding(b,R,s[b.id])}function a(b,P){let R=s[b.id];R===void 0&&(_(b),R=l(b),s[b.id]=R,b.addEventListener("dispose",f));let T=P.program;n.updateUBOMapping(b,T);let S=t.render.frame;r[b.id]!==S&&(c(b),r[b.id]=S)}function l(b){let P=i.createBuffer(),R=b.__size,T=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,P),i.bufferData(i.UNIFORM_BUFFER,R,T),i.bindBuffer(i.UNIFORM_BUFFER,null),P}function c(b){let P=s[b.id],R=b.uniforms,T=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,P);for(let S=0,d=R.length;S<d;S++){let x=R[S];if(Array.isArray(x))for(let I=0,C=x.length;I<C;I++)p(x[I],S,I,T);else p(x,S,0,T)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(b,P,R,T){if(h(b,P,R,T)===!0){let S=b.__offset,d=b.value;if(Array.isArray(d)){let x=0;for(let I=0;I<d.length;I++){let C=d[I],B=M(C,!0);m(C,b.__data,x),x+=B.storage/Float32Array.BYTES_PER_ELEMENT}}else m(d,b.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,S,b.__data)}}function m(b,P,R){typeof b=="number"||typeof b=="boolean"?P[R]=b:b.isMatrix3?(P[R]=b.elements[0],P[R+1]=b.elements[1],P[R+2]=b.elements[2],P[R+3]=0,P[R+4]=b.elements[3],P[R+5]=b.elements[4],P[R+6]=b.elements[5],P[R+7]=0,P[R+8]=b.elements[6],P[R+9]=b.elements[7],P[R+10]=b.elements[8],P[R+11]=0):ArrayBuffer.isView(b)?P.set(b.subarray(0,P.length-R),R):b.toArray(P,R)}function h(b,P,R,T){let S=b.value,d=P+"_"+R;if(Array.isArray(S)){T[d]===void 0&&(T[d]=[]);let x=T[d],I=!1;for(let C=0;C<S.length;C++)g(S[C],x,C)===!0&&(I=!0);return I}return g(S,T,d)}function g(b,P,R){if(P[R]===void 0)return typeof b=="number"||typeof b=="boolean"?P[R]=b:ArrayBuffer.isView(b)?P[R]=b.slice():P[R]=b.clone(),!0;{let T=P[R];if(typeof b=="number"||typeof b=="boolean"){if(T!==b)return P[R]=b,!0}else{if(ArrayBuffer.isView(b))return!0;if(T.equals(b)===!1)return T.copy(b),!0}}return!1}function _(b){let P=b.uniforms,R=0,T=16;for(let d=0,x=P.length;d<x;d++){let I=Array.isArray(P[d])?P[d]:[P[d]];for(let C=0,B=I.length;C<B;C++){let z=I[C],D=Array.isArray(z.value)?z.value:[z.value],F=Array.isArray(P[d])||Array.isArray(z.value),Y=R;for(let U=0,J=D.length;U<J;U++){let Z=D[U],W=M(Z,F),K=R%T,ot=K%W.boundary,dt=K+ot;R+=ot,dt!==0&&T-dt<W.storage&&(R+=T-dt),U===0&&(Y=R),R+=W.storage}let $=z.type==="int"?Int32Array:z.type==="uint"?Uint32Array:Float32Array;z.__data=new $((R-Y)/Float32Array.BYTES_PER_ELEMENT),z.__offset=Y}}let S=R%T;return S>0&&(R+=T-S),b.__size=R,b.__cache={},this}function M(b,P){let R={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(R.boundary=4,R.storage=4):b.isVector2?(R.boundary=8,R.storage=8):b.isVector3||b.isColor?(R.boundary=16,R.storage=12):b.isVector4?(R.boundary=16,R.storage=16):b.isMatrix3?(R.boundary=16,R.storage=48):b.isMatrix4?(R.boundary=16,R.storage=64):b.isTexture?ce("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(b)?(R.boundary=16,R.storage=b.byteLength):ce("WebGLRenderer: Unsupported uniform value type.",b),P===!0&&(R.boundary=16,R.storage=Math.ceil(R.storage/16)*16),R}function f(b){let P=b.target;P.removeEventListener("dispose",f),i.deleteBuffer(s[P.id]),delete s[P.id],delete r[P.id]}function u(){for(let b in s)i.deleteBuffer(s[b]);s={},r={}}return{bind:o,update:a,dispose:u}}var oy=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Xi=null;function ay(){return Xi===null&&(Xi=new yi(oy,16,16,Os,bi),Xi.name="DFG_LUT",Xi.minFilter=rn,Xi.magFilter=rn,Xi.wrapS=Ui,Xi.wrapT=Ui,Xi.generateMipmaps=!1,Xi.needsUpdate=!0),Xi}var kc=class{constructor(t={}){let{canvas:e=If(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:p="default",failIfMajorPerformanceCaveat:m=!1,reversedDepthBuffer:h=!1,outputBufferType:g=Kn}=t;this.isWebGLRenderer=!0;let _;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=n.getContextAttributes().alpha}else _=o;let M=g,f=new Set([ic,nc,ec]),u=new Set([Kn,Si,no,cr,Ql,jl]),b=new Uint32Array(4),P=new Int32Array(4),R={textures:[],min:[],max:[],resolution:[],intensity:[]},T=null,S=null,d=[],x=[],I=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Vi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,B=!1,z=null,D=null,F=null,Y=null;this._outputColorSpace=$n;let $=0,U=0,J=null,Z=-1,W=null,K=new Ke,ot=new Ke,dt=null,k=new Ue(0),ht=0,ct=e.width,pt=e.height,St=1,at=null,mt=null,ft=new Ke(0,0,ct,pt),Ut=new Ke(0,0,ct,pt),jt=!1,Xt=new or,Ct=new Pl,wt=!1,Vt=!1,Pt=new Ne,ne=new j,$t=new Ke,pe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Yt=!1;function xe(){return J===null?St:1}let H=n;function Me(E,V){return e.getContext(E,V)}let me,le,At,w,Ot,X,y,v,N,st,et,yt,q,O,it,_t,gt,L,rt,vt,bt,Et,Rt;try{let E={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:p,failIfMajorPerformanceCaveat:m};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Kt,!1),e.addEventListener("webglcontextrestored",kt,!1),e.addEventListener("webglcontextcreationerror",It,!1),H===null){let V="webgl2";if(H=Me(V,E),H===null)throw Me(V)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Wt()}catch(E){throw e.removeEventListener("webglcontextlost",Kt,!1),e.removeEventListener("webglcontextrestored",kt,!1),e.removeEventListener("webglcontextcreationerror",It,!1),ae("WebGLRenderer: "+E.message),E}function Wt(){me=new __(H),me.init(),bt=new ty(H,me),le=new a_(H,me,t,bt),At=new Qv(H,me),le.reversedDepthBuffer&&h&&At.buffers.depth.setReversed(!0),D=H.createFramebuffer(),F=H.createFramebuffer(),Y=H.createFramebuffer(),w=new M_(H),Ot=new Bv,X=new jv(H,me,At,Ot,le,bt,w),y=new x_(C),v=new y0(H),Et=new r_(H,v),N=new v_(H,v,w,Et),st=new b_(H,N,v,Et,w),L=new S_(H,le,X),it=new l_(Ot),et=new Ov(C,y,me,le,Et,it),yt=new sy(C,Ot),q=new kv,O=new qv(me),gt=new s_(C,y,At,st,_,l),_t=new Kv(C,st,le),Rt=new ry(H,w,le,At),rt=new o_(H,me,w),vt=new y_(H,me,w),w.programs=et.programs,C.capabilities=le,C.extensions=me,C.properties=Ot,C.renderLists=q,C.shadowMap=_t,C.state=At,C.info=w}M!==Kn&&(I=new E_(M,e.width,e.height,a,s,r));let xt=new kh(C,H);this.xr=xt,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){let E=me.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=me.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return St},this.setPixelRatio=function(E){E===void 0||E===St||(St=E,this.setSize(ct,pt,!1))},this.getSize=function(E){return E.set(ct,pt)},this.setSize=function(E,V,lt=!0){if(xt.isPresenting){ce("WebGLRenderer: Can't change size while VR device is presenting.");return}ct=E,pt=V,e.width=Math.floor(E*St),e.height=Math.floor(V*St),lt===!0&&(e.style.width=E+"px",e.style.height=V+"px"),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,E,V)},this.getDrawingBufferSize=function(E){return E.set(ct*St,pt*St).floor()},this.setDrawingBufferSize=function(E,V,lt){ct=E,pt=V,St=lt,e.width=Math.floor(E*lt),e.height=Math.floor(V*lt),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,E,V)},this.setEffects=function(E){if(M===Kn){ae("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let V=0;V<E.length;V++)if(E[V].isOutputPass===!0){ce("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(K)},this.getViewport=function(E){return E.copy(ft)},this.setViewport=function(E,V,lt,Q){E.isVector4?ft.set(E.x,E.y,E.z,E.w):ft.set(E,V,lt,Q),At.viewport(K.copy(ft).multiplyScalar(xe()).round())},this.getScissor=function(E){return E.copy(Ut)},this.setScissor=function(E,V,lt,Q){E.isVector4?Ut.set(E.x,E.y,E.z,E.w):Ut.set(E,V,lt,Q),At.scissor(ot.copy(Ut).multiplyScalar(xe()).round())},this.getScissorTest=function(){return jt},this.setScissorTest=function(E){At.setScissorTest(jt=E)},this.setOpaqueSort=function(E){at=E},this.setTransparentSort=function(E){mt=E},this.getClearColor=function(E){return E.copy(gt.getClearColor())},this.setClearColor=function(){gt.setClearColor(...arguments)},this.getClearAlpha=function(){return gt.getClearAlpha()},this.setClearAlpha=function(){gt.setClearAlpha(...arguments)},this.clear=function(E=!0,V=!0,lt=!0){let Q=0;if(E){let nt=!1;if(J!==null){let Lt=J.texture.format;nt=f.has(Lt)}if(nt){let Lt=J.texture.type,qt=u.has(Lt),Dt=gt.getClearColor(),Nt=gt.getClearAlpha(),te=Dt.r,ie=Dt.g,Se=Dt.b;qt?(b[0]=te,b[1]=ie,b[2]=Se,b[3]=Nt,H.clearBufferuiv(H.COLOR,0,b)):(P[0]=te,P[1]=ie,P[2]=Se,P[3]=Nt,H.clearBufferiv(H.COLOR,0,P))}else Q|=H.COLOR_BUFFER_BIT}V&&(Q|=H.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),lt&&(Q|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Q!==0&&H.clear(Q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),z=E},this.dispose=function(){e.removeEventListener("webglcontextlost",Kt,!1),e.removeEventListener("webglcontextrestored",kt,!1),e.removeEventListener("webglcontextcreationerror",It,!1),I!==null&&I.dispose(),gt.dispose(),q.dispose(),O.dispose(),X.dispose(),Ot.dispose(),y.dispose(),st.dispose(),N.dispose(),Et.dispose(),Rt.dispose(),et.dispose(),xt.dispose(),xt.removeEventListener("sessionstart",bs),xt.removeEventListener("sessionend",Gt),Qe.stop()};function Kt(E){E.preventDefault(),vh("WebGLRenderer: Context Lost."),B=!0}function kt(){vh("WebGLRenderer: Context Restored."),B=!1;let E=w.autoReset,V=_t.enabled,lt=_t.autoUpdate,Q=_t.needsUpdate,nt=_t.type;Wt(),w.autoReset=E,_t.enabled=V,_t.autoUpdate=lt,_t.needsUpdate=Q,_t.type=nt}function It(E){ae("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Qt(E){let V=E.target;V.removeEventListener("dispose",Qt),Le(V)}function Le(E){un(E),Ot.remove(E)}function un(E){let V=Ot.get(E).programs;V!==void 0&&(V.forEach(function(lt){et.releaseProgram(lt)}),(E.isShaderMaterial||E.isNodeMaterial)&&et.releaseShaderCache(E))}this.renderBufferDirect=function(E,V,lt,Q,nt,Lt){V===null&&(V=pe);let qt=nt.isMesh&&nt.matrixWorld.determinantAffine()<0,Dt=Xe(E,V,lt,Q,nt);At.setMaterial(Q,qt);let Nt=lt.index,te=1;if(Q.wireframe===!0){if(Nt=N.getWireframeAttribute(lt),Nt===void 0)return;te=2}let ie=lt.drawRange,Se=lt.attributes.position,Zt=ie.start*te,ue=(ie.start+ie.count)*te;Lt!==null&&(Zt=Math.max(Zt,Lt.start*te),ue=Math.min(ue,(Lt.start+Lt.count)*te)),Nt!==null?(Zt=Math.max(Zt,0),ue=Math.min(ue,Nt.count)):Se!=null&&(Zt=Math.max(Zt,0),ue=Math.min(ue,Se.count));let He=ue-Zt;if(He<0||He===1/0)return;Et.setup(nt,Q,Dt,lt,Nt);let Be,Ve=rt;if(Nt!==null&&(Be=v.get(Nt),Ve=vt,Ve.setIndex(Be)),nt.isMesh)Q.wireframe===!0?(At.setLineWidth(Q.wireframeLinewidth*xe()),Ve.setMode(H.LINES)):Ve.setMode(H.TRIANGLES);else if(nt.isLine){let pn=Q.linewidth;pn===void 0&&(pn=1),At.setLineWidth(pn*xe()),nt.isLineSegments?Ve.setMode(H.LINES):nt.isLineLoop?Ve.setMode(H.LINE_LOOP):Ve.setMode(H.LINE_STRIP)}else nt.isPoints?Ve.setMode(H.POINTS):nt.isSprite&&Ve.setMode(H.TRIANGLES);if(nt.isBatchedMesh)if(me.get("WEBGL_multi_draw"))Ve.renderMultiDraw(nt._multiDrawStarts,nt._multiDrawCounts,nt._multiDrawCount);else{let pn=nt._multiDrawStarts,zt=nt._multiDrawCounts,mn=nt._multiDrawCount,De=Nt?v.get(Nt).bytesPerElement:1,Ii=Ot.get(Q).currentProgram.getUniforms();for(let gn=0;gn<mn;gn++)Ii.setValue(H,"_gl_DrawID",gn),Ve.render(pn[gn]/De,zt[gn])}else if(nt.isInstancedMesh)Ve.renderInstances(Zt,He,nt.count);else if(lt.isInstancedBufferGeometry){let pn=lt._maxInstanceCount!==void 0?lt._maxInstanceCount:1/0,zt=Math.min(lt.instanceCount,pn);Ve.renderInstances(Zt,He,zt)}else Ve.render(Zt,He)};function ii(E,V,lt,Q){z!==null&&E.isNodeMaterial&&z.setObject(Q,E),wt===!0&&it.setState(E,lt,!1),E.transparent===!0&&E.side===Hi&&E.forceSinglePass===!1?(E.side=An,E.needsUpdate=!0,Pi(E,V,Q),E.side=Us,E.needsUpdate=!0,Pi(E,V,Q),E.side=Hi):Pi(E,V,Q)}this.compile=function(E,V,lt=null){lt===null&&(lt=E),z!==null&&z.renderStart(E,V,lt),S=O.get(lt),S.init(V),x.push(S),lt.traverseVisible(function(nt){nt.isLight&&nt.layers.test(V.layers)&&(S.pushLight(nt),nt.castShadow&&S.pushShadow(nt))}),E!==lt&&E.traverseVisible(function(nt){nt.isLight&&nt.layers.test(V.layers)&&(S.pushLight(nt),nt.castShadow&&S.pushShadow(nt))}),S.setupLights(),z!==null&&z.updateLights(S.state.lightsArray),Vt=this.localClippingEnabled,wt=it.init(this.clippingPlanes,Vt),wt===!0&&it.setGlobalState(this.clippingPlanes,V),z!==null&&_t.render(S.state.shadowsArray,lt,V);let Q=new Set;return E.traverse(function(nt){if(!(nt.isMesh||nt.isPoints||nt.isLine||nt.isSprite))return;let Lt=nt.material;if(Lt)if(Array.isArray(Lt))for(let qt=0;qt<Lt.length;qt++){let Dt=Lt[qt];ii(Dt,lt,V,nt),Q.add(Dt)}else ii(Lt,lt,V,nt),Q.add(Lt)}),S=x.pop(),z!==null&&z.renderEnd(),Q},this.compileAsync=function(E,V,lt=null){let Q=this.compile(E,V,lt);return new Promise(nt=>{function Lt(){if(Q.forEach(function(qt){let Nt=Ot.get(qt).currentProgram;(Nt===void 0||Nt.isReady())&&Q.delete(qt)}),Q.size===0){nt(E);return}setTimeout(Lt,10)}me.get("KHR_parallel_shader_compile")!==null?Lt():setTimeout(Lt,10)})};let di=null;function Ss(E){di&&di(E)}function bs(){Qe.stop()}function Gt(){Qe.start()}let Qe=new op;Qe.setAnimationLoop(Ss),typeof self<"u"&&Qe.setContext(self),this.setAnimationLoop=function(E){di=E,xt.setAnimationLoop(E),E===null?Qe.stop():Qe.start()},xt.addEventListener("sessionstart",bs),xt.addEventListener("sessionend",Gt),this.render=function(E,V){if(V!==void 0&&V.isCamera!==!0){ae("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(B===!0)return;z!==null&&z.renderStart(E,V);let lt=xt.enabled===!0&&xt.isPresenting===!0,Q=I!==null&&(J===null||lt)&&I.begin(C,J);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),xt.enabled===!0&&xt.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(xt.cameraAutoUpdate===!0&&xt.updateCamera(V),V=xt.getCamera()),E.isScene===!0&&E.onBeforeRender(C,E,V,J),S=O.get(E,x.length),S.init(V),S.state.textureUnits=X.getTextureUnits(),x.push(S),Pt.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),V.isArrayCamera?Ct.setFromArrayCamera(V):Xt.setFromProjectionMatrix(Pt,ri,V.reversedDepth),Vt=this.localClippingEnabled,wt=it.init(this.clippingPlanes,Vt),T=q.get(E,d.length),T.init(),d.push(T),this.info.render.frame++,xt.enabled===!0&&xt.isPresenting===!0){let qt=C.xr.getDepthSensingMesh();qt!==null&&En(qt,V,-1/0,C.sortObjects)}En(E,V,0,C.sortObjects),T.finish(),z!==null&&z.updateLights(S.state.lightsArray),C.sortObjects===!0&&T.sort(at,mt),Yt=xt.enabled===!1||xt.isPresenting===!1||xt.hasDepthSensing()===!1,Yt&&gt.addToRenderList(T,E),this.info.autoReset===!0&&this.info.reset(),wt===!0&&it.beginShadows();let nt=S.state.shadowsArray;if(_t.render(nt,E,V),wt===!0&&it.endShadows(),(Q&&I.hasRenderPass())===!1){let qt=T.opaque,Dt=T.transmissive;if(S.setupLights(),V.isArrayCamera){let Nt=V.cameras;if(Dt.length>0)for(let te=0,ie=Nt.length;te<ie;te++){let Se=Nt[te];Ar(qt,Dt,E,Se)}Yt&&gt.render(E);for(let te=0,ie=Nt.length;te<ie;te++){let Se=Nt[te];ws(T,E,Se,Se.viewport)}}else Dt.length>0&&Ar(qt,Dt,E,V),Yt&&gt.render(E),ws(T,E,V)}J!==null&&U===0&&(X.updateMultisampleRenderTarget(J),X.updateRenderTargetMipmap(J)),Q&&I.end(C),E.isScene===!0&&E.onAfterRender(C,E,V),Et.resetDefaultState(),Z=-1,W=null,x.pop(),x.length>0?(S=x[x.length-1],X.setTextureUnits(S.state.textureUnits),wt===!0&&it.setGlobalState(C.clippingPlanes,S.state.camera)):S=null,d.pop(),d.length>0?T=d[d.length-1]:T=null,z!==null&&z.renderEnd()};function En(E,V,lt,Q){if(E.visible===!1)return;if(E.layers.test(V.layers)){if(E.isGroup)lt=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(V);else if(E.isLight)S.pushLight(E),E.castShadow&&S.pushShadow(E);else if(E.isSprite){let qt=V.isArrayCamera?Ct:Xt;if(!E.frustumCulled||E.intersectsFrustum(qt)){Q&&$t.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Pt);let Dt=st.update(E),Nt=E.material;Nt.visible&&T.push(E,Dt,Nt,lt,$t.z,null,V)}}else if(E.isMesh||E.isLine||E.isPoints){let qt=V.isArrayCamera?Ct:Xt;if(!E.frustumCulled||E.intersectsFrustum(qt)){let Dt=st.update(E),Nt=E.material;if(Q&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),$t.copy(E.boundingSphere.center)):(Dt.boundingSphere===null&&Dt.computeBoundingSphere(),$t.copy(Dt.boundingSphere.center)),$t.applyMatrix4(E.matrixWorld).applyMatrix4(Pt)),Array.isArray(Nt)){let te=Dt.groups;for(let ie=0,Se=te.length;ie<Se;ie++){let Zt=te[ie],ue=Nt[Zt.materialIndex];ue&&ue.visible&&T.push(E,Dt,ue,lt,$t.z,Zt,V)}}else Nt.visible&&T.push(E,Dt,Nt,lt,$t.z,null,V)}}}let Lt=E.children;for(let qt=0,Dt=Lt.length;qt<Dt;qt++)En(Lt[qt],V,lt,Q)}function ws(E,V,lt,Q){let{opaque:nt,transmissive:Lt,transparent:qt}=E;S.setupLightsView(lt),wt===!0&&it.setGlobalState(C.clippingPlanes,lt),Q&&At.viewport(K.copy(Q)),nt.length>0&&es(nt,V,lt),Lt.length>0&&es(Lt,V,lt),qt.length>0&&es(qt,V,lt),At.buffers.depth.setTest(!0),At.buffers.depth.setMask(!0),At.buffers.color.setMask(!0),At.setPolygonOffset(!1)}function Ar(E,V,lt,Q){if((lt.isScene===!0?lt.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[Q.id]===void 0){let Zt=me.has("EXT_color_buffer_half_float")||me.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[Q.id]=new Hn(1,1,{generateMipmaps:!0,type:Zt?bi:Kn,minFilter:Gi,samples:Math.max(4,le.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ae.workingColorSpace})}let Lt=S.state.transmissionRenderTarget[Q.id],qt=Q.viewport||K;Lt.setSize(qt.z*C.transmissionResolutionScale,qt.w*C.transmissionResolutionScale);let Dt=C.getRenderTarget(),Nt=C.getActiveCubeFace(),te=C.getActiveMipmapLevel();C.setRenderTarget(Lt),C.getClearColor(k),ht=C.getClearAlpha(),ht<1&&C.setClearColor(16777215,.5),C.clear(),Yt&&gt.render(lt);let ie=C.toneMapping;C.toneMapping=Vi;let Se=Q.viewport;if(Q.viewport!==void 0&&(Q.viewport=void 0),S.setupLightsView(Q),wt===!0&&it.setGlobalState(C.clippingPlanes,Q),es(E,lt,Q),X.updateMultisampleRenderTarget(Lt),X.updateRenderTargetMipmap(Lt),me.has("WEBGL_multisampled_render_to_texture")===!1){let Zt=!1;for(let ue=0,He=V.length;ue<He;ue++){let Be=V[ue],{object:Ve,geometry:pn,material:zt,group:mn}=Be;if(zt.side===Hi&&Ve.layers.test(Q.layers)){let De=zt.side;zt.side=An,zt.needsUpdate=!0,La(Ve,lt,Q,pn,zt,mn),zt.side=De,zt.needsUpdate=!0,Zt=!0}}Zt===!0&&(X.updateMultisampleRenderTarget(Lt),X.updateRenderTargetMipmap(Lt))}C.setRenderTarget(Dt,Nt,te),C.setClearColor(k,ht),Se!==void 0&&(Q.viewport=Se),C.toneMapping=ie}function es(E,V,lt){let Q=V.isScene===!0?V.overrideMaterial:null;for(let nt=0,Lt=E.length;nt<Lt;nt++){let qt=E[nt],{object:Dt,geometry:Nt,group:te}=qt,ie=qt.material;ie.allowOverride===!0&&Q!==null&&(ie=Q),Dt.layers.test(lt.layers)&&La(Dt,V,lt,Nt,ie,te)}}function La(E,V,lt,Q,nt,Lt){z!==null&&nt.isNodeMaterial&&z.setObject(E,nt),E.onBeforeRender(C,V,lt,Q,nt,Lt),E.modelViewMatrix.multiplyMatrices(lt.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),nt.onBeforeRender(C,V,lt,Q,E,Lt),nt.transparent===!0&&nt.side===Hi&&nt.forceSinglePass===!1?(nt.side=An,nt.needsUpdate=!0,C.renderBufferDirect(lt,V,Q,nt,E,Lt),nt.side=Us,nt.needsUpdate=!0,C.renderBufferDirect(lt,V,Q,nt,E,Lt),nt.side=Hi):C.renderBufferDirect(lt,V,Q,nt,E,Lt),E.onAfterRender(C,V,lt,Q,nt,Lt)}function So(E){let V=0;for(let lt of E)lt.texture!==null&&V++;return V}function Pi(E,V,lt){V.isScene!==!0&&(V=pe);let Q=Ot.get(E),nt=S.state.lights,Lt=S.state.shadowsArray,qt=nt.state.version,Dt=et.getParameters(E,nt.state,Lt,V,lt,S.state.lightProbeGridArray),Nt=et.getProgramCacheKey(Dt),te=Q.programs;Q.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?V.environment:null,Q.fog=V.fog;let ie=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;Q.envMap=y.get(E.envMap||Q.environment,ie),Q.envMapRotation=Q.environment!==null&&E.envMap===null?V.environmentRotation:E.envMapRotation,te===void 0&&(E.addEventListener("dispose",Qt),te=new Map,Q.programs=te,Q.programVariants=new Map);let Se=te.get(Nt);if(Se!==void 0){if(Q.currentProgram===Se&&Q.lightsStateVersion===qt)return cu(E,Dt),Se}else Dt.uniforms=et.getUniforms(E),z!==null&&E.isNodeMaterial&&z.build(E,lt,Dt),E.onBeforeCompile(Dt,C),Se=et.acquireProgram(Dt,Nt),te.set(Nt,Se),Q.uniforms=Dt.uniforms;let Zt=Q.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Zt.clippingPlanes=it.uniform),cu(E,Dt),Q.needsLights=bo(E),Q.lightsStateVersion=qt,Q.needsLights&&(Zt.ambientLightColor.value=nt.state.ambient,Zt.sunLights.value=nt.state.sun,Zt.sunLightShadows.value=nt.state.sunShadow,Zt.directionalLights.value=nt.state.directional,Zt.directionalLightShadows.value=nt.state.directionalShadow,Zt.spotLights.value=nt.state.spot,Zt.spotLightShadows.value=nt.state.spotShadow,Zt.rectAreaLights.value=nt.state.rectArea,Zt.ltc_1.value=nt.state.rectAreaLTC1,Zt.ltc_2.value=nt.state.rectAreaLTC2,Zt.pointLights.value=nt.state.point,Zt.pointLightShadows.value=nt.state.pointShadow,Zt.hemisphereLights.value=nt.state.hemi,Zt.sunShadowMatrix.value=nt.state.sunShadowMatrix,Zt.sunShadowCascade.value=nt.state.sunShadowCascade,Zt.directionalShadowMatrix.value=nt.state.directionalShadowMatrix,Zt.spotLightMatrix.value=nt.state.spotLightMatrix,Zt.spotLightMap.value=nt.state.spotLightMap,Zt.pointShadowMatrix.value=nt.state.pointShadowMatrix),Q.numLightProbeGrids=So(S.state.lightProbeGridArray),Q.currentProgram=Se,Q.uniformsList=null,Se}function qn(E,V,lt,Q,nt){let Lt=Ot.get(E),qt=Lt.currentProgram.id+","+Q+","+nt,Dt=Lt.programVariants.get(qt);return Dt===void 0?(Dt=Pi(E,V,lt),Lt.programVariants.set(qt,Dt)):(Lt.currentProgram=Dt,Lt.uniformsList=null,Lt.outputColorSpace=Q,Lt.toneMapping=nt),Dt}function ns(E){if(E.uniformsList===null){let V=E.currentProgram.getUniforms();E.uniformsList=io.seqWithValue(V.seq,E.uniforms)}return E.uniformsList}function cu(E,V){let lt=Ot.get(E);lt.outputColorSpace=V.outputColorSpace,lt.batching=V.batching,lt.batchingColor=V.batchingColor,lt.instancing=V.instancing,lt.instancingColor=V.instancingColor,lt.instancingMorph=V.instancingMorph,lt.skinning=V.skinning,lt.morphTargets=V.morphTargets,lt.morphNormals=V.morphNormals,lt.morphColors=V.morphColors,lt.morphTargetsCount=V.morphTargetsCount,lt.numClippingPlanes=V.numClippingPlanes,lt.numIntersection=V.numClipIntersection,lt.vertexAlphas=V.vertexAlphas,lt.vertexTangents=V.vertexTangents,lt.toneMapping=V.toneMapping}function Xe(E,V,lt,Q,nt){V.isScene!==!0&&(V=pe),X.resetTextureUnits();let Lt=V.fog,qt=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial?V.environment:null,Dt=J===null?C.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:Ae.workingColorSpace,Nt=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial&&!Q.envMap||Q.isMeshPhongMaterial&&!Q.envMap,te=y.get(Q.envMap||qt,Nt),ie=Q.vertexColors===!0&&!!lt.attributes.color&&lt.attributes.color.itemSize===4,Se=!!lt.attributes.tangent&&(!!Q.normalMap||Q.anisotropy>0),Zt=!!lt.morphAttributes.position,ue=!!lt.morphAttributes.normal,He=!!lt.morphAttributes.color,Be=Vi;Q.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(Be=C.toneMapping);let Ve=lt.morphAttributes.position||lt.morphAttributes.normal||lt.morphAttributes.color,pn=Ve!==void 0?Ve.length:0,zt=Ot.get(Q),mn=S.state.lights;if(wt===!0&&(Vt===!0||E!==W)){let Mt=E===W&&Q.id===Z;it.setState(Q,E,Mt)}let De=!1,Ii=!1;Q.version===zt.__version?zt.needsLights&&zt.lightsStateVersion!==mn.state.version||nt.isBatchedMesh&&zt.batching===!1||!nt.isBatchedMesh&&zt.batching===!0||nt.isBatchedMesh&&zt.batchingColor===!0&&nt._colorsTexture===null||nt.isBatchedMesh&&zt.batchingColor===!1&&nt._colorsTexture!==null||nt.isInstancedMesh&&zt.instancing===!1||!nt.isInstancedMesh&&zt.instancing===!0||nt.isSkinnedMesh&&zt.skinning===!1||!nt.isSkinnedMesh&&zt.skinning===!0||nt.isInstancedMesh&&zt.instancingColor===!0&&nt.instanceColor===null||nt.isInstancedMesh&&zt.instancingColor===!1&&nt.instanceColor!==null||nt.isInstancedMesh&&zt.instancingMorph===!0&&nt.morphTexture===null||nt.isInstancedMesh&&zt.instancingMorph===!1&&nt.morphTexture!==null||zt.envMap!==te||Q.fog===!0&&zt.fog!==Lt||zt.numClippingPlanes!==void 0&&(zt.numClippingPlanes!==it.numPlanes||zt.numIntersection!==it.numIntersection)||zt.vertexAlphas!==ie||zt.vertexTangents!==Se||zt.morphTargets!==Zt||zt.morphNormals!==ue||zt.morphColors!==He||zt.morphTargetsCount!==pn||zt.numLightProbeGrids!==So(S.state.lightProbeGridArray)?De=!0:(zt.outputColorSpace!==Dt||zt.toneMapping!==Be)&&(Ii=!0):(De=!0,zt.__version=Q.version);let gn=zt.currentProgram;(De===!0||Ii===!0)&&(gn=Ii===!0?qn(Q,V,nt,Dt,Be):Pi(Q,V,nt),z&&Q.isNodeMaterial&&z.onUpdateProgram(Q,gn,zt));let Ys=!1,fi=!1,A=!1,G=gn.getUniforms(),ut=zt.uniforms;if(At.useProgram(gn.program)&&(Ys=!0,fi=!0,A=!0),Q.id!==Z&&(Z=Q.id,fi=!0),Ys||W!==E){At.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),G.setValue(H,"projectionMatrix",E.projectionMatrix),G.setValue(H,"viewMatrix",E.matrixWorldInverse);let Ht=G.map.cameraPosition;Ht!==void 0&&Ht.setValue(H,ne.setFromMatrixPosition(E.matrixWorld)),le.logarithmicDepthBuffer&&G.setValue(H,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(Q.isMeshPhongMaterial||Q.isMeshToonMaterial||Q.isMeshLambertMaterial||Q.isMeshBasicMaterial||Q.isMeshStandardMaterial||Q.isShaderMaterial)&&G.setValue(H,"isOrthographic",E.isOrthographicCamera===!0),W!==E&&(W=E,fi=!0,A=!0)}if(zt.needsLights&&(mn.state.sunShadowMap.length>0&&G.setValue(H,"sunShadowMap",mn.state.sunShadowMap,X),mn.state.directionalShadowMap.length>0&&G.setValue(H,"directionalShadowMap",mn.state.directionalShadowMap,X),mn.state.spotShadowMap.length>0&&G.setValue(H,"spotShadowMap",mn.state.spotShadowMap,X),mn.state.pointShadowMap.length>0&&G.setValue(H,"pointShadowMap",mn.state.pointShadowMap,X)),nt.isSkinnedMesh){G.setOptional(H,nt,"bindMatrix"),G.setOptional(H,nt,"bindMatrixInverse");let Mt=nt.skeleton;Mt&&(Mt.boneTexture===null&&Mt.computeBoneTexture(),G.setValue(H,"boneTexture",Mt.boneTexture,X))}nt.isBatchedMesh&&(G.setOptional(H,nt,"batchingTexture"),G.setValue(H,"batchingTexture",nt._matricesTexture,X),G.setOptional(H,nt,"batchingIdTexture"),G.setValue(H,"batchingIdTexture",nt._indirectTexture,X),G.setOptional(H,nt,"batchingColorTexture"),nt._colorsTexture!==null&&G.setValue(H,"batchingColorTexture",nt._colorsTexture,X));let Tt=lt.morphAttributes;if((Tt.position!==void 0||Tt.normal!==void 0||Tt.color!==void 0)&&L.update(nt,lt,gn),(fi||zt.receiveShadow!==nt.receiveShadow)&&(zt.receiveShadow=nt.receiveShadow,G.setValue(H,"receiveShadow",nt.receiveShadow)),(Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial)&&Q.envMap===null&&V.environment!==null&&(ut.envMapIntensity.value=V.environmentIntensity),ut.dfgLUT!==void 0&&(ut.dfgLUT.value=ay()),fi){if(G.setValue(H,"toneMappingExposure",C.toneMappingExposure),zt.needsLights&&zn(ut,A),Lt&&Q.fog===!0&&yt.refreshFogUniforms(ut,Lt),yt.refreshMaterialUniforms(ut,Q,St,pt,S.state.transmissionRenderTarget[E.id]),zt.needsLights&&zt.numLightProbeGrids>0){let Mt=R,Ht=0;for(let oe of S.state.lightProbeGridArray)oe.texture!==null&&(Mt.textures[Ht]=oe.texture,Mt.min[Ht]=oe.boundingBox.min,Mt.max[Ht]=oe.boundingBox.max,Mt.resolution[Ht]=oe.resolution,Mt.intensity[Ht]=oe.intensity,Ht++);for(let oe in Mt)Mt[oe].length=Ht;ut.probesSH.value=Mt.textures,ut.probesMin.value=Mt.min,ut.probesMax.value=Mt.max,ut.probesResolution.value=Mt.resolution,ut.probesIntensity.value=Mt.intensity}io.upload(H,ns(zt),ut,X)}if(Q.isShaderMaterial&&Q.uniformsNeedUpdate===!0&&(io.upload(H,ns(zt),ut,X),Q.uniformsNeedUpdate=!1),Q.isSpriteMaterial&&G.setValue(H,"center",nt.center),G.setValue(H,"modelViewMatrix",nt.modelViewMatrix),G.setValue(H,"normalMatrix",nt.normalMatrix),G.setValue(H,"modelMatrix",nt.matrixWorld),Q.uniformsGroups!==void 0){let Mt=Q.uniformsGroups;for(let Ht=0,oe=Mt.length;Ht<oe;Ht++){let fe=Mt[Ht];Rt.update(fe,gn),Rt.bind(fe,gn)}}return gn}function zn(E,V){E.ambientLightColor.needsUpdate=V,E.sunLights.needsUpdate=V,E.sunLightShadows.needsUpdate=V,E.directionalLights.needsUpdate=V,E.directionalLightShadows.needsUpdate=V,E.pointLights.needsUpdate=V,E.pointLightShadows.needsUpdate=V,E.spotLights.needsUpdate=V,E.spotLightShadows.needsUpdate=V,E.rectAreaLights.needsUpdate=V,E.hemisphereLights.needsUpdate=V}function bo(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return $},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return J},this.setRenderTargetTextures=function(E,V,lt){let Q=Ot.get(E);Q.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,Q.__autoAllocateDepthBuffer===!1&&(Q.__useRenderToTexture=!1),Ot.get(E.texture).__webglTexture=V,Ot.get(E.depthTexture).__webglTexture=Q.__autoAllocateDepthBuffer?void 0:lt,Q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,V){let lt=Ot.get(E);lt.__webglFramebuffer=V,lt.__useDefaultFramebuffer=V===void 0},this.setRenderTarget=function(E,V=0,lt=0){J=E,$=V,U=lt;let Q=null,nt=!1,Lt=!1;if(E){let Dt=Ot.get(E);if(Dt.__useDefaultFramebuffer!==void 0){At.bindFramebuffer(H.FRAMEBUFFER,Dt.__webglFramebuffer),K.copy(E.viewport),ot.copy(E.scissor),dt=E.scissorTest,At.viewport(K),At.scissor(ot),At.setScissorTest(dt),Z=-1;return}else if(Dt.__webglFramebuffer===void 0)X.setupRenderTarget(E);else if(Dt.__hasExternalTextures)X.rebindTextures(E,Ot.get(E.texture).__webglTexture,Ot.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let ie=E.depthTexture;if(Dt.__boundDepthTexture!==ie){if(ie!==null&&Ot.has(ie)&&(E.width!==ie.image.width||E.height!==ie.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");X.setupDepthRenderbuffer(E)}}let Nt=E.texture;(Nt.isData3DTexture||Nt.isDataArrayTexture||Nt.isCompressedArrayTexture)&&(Lt=!0);let te=Ot.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(te[V])?Q=te[V][lt]:Q=te[V],nt=!0):E.samples>0&&X.useMultisampledRTT(E)===!1?Q=Ot.get(E).__webglMultisampledFramebuffer:Array.isArray(te)?Q=te[lt]:Q=te,K.copy(E.viewport),ot.copy(E.scissor),dt=E.scissorTest}else K.copy(ft).multiplyScalar(St).round(),ot.copy(Ut).multiplyScalar(St).round(),dt=jt;if(lt!==0&&(Q=D),At.bindFramebuffer(H.FRAMEBUFFER,Q)&&At.drawBuffers(E,Q),At.viewport(K),At.scissor(ot),At.setScissorTest(dt),nt){let Dt=Ot.get(E.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+V,Dt.__webglTexture,lt)}else if(Lt){let Dt=V;for(let Nt=0;Nt<E.textures.length;Nt++){let te=Ot.get(E.textures[Nt]);H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0+Nt,te.__webglTexture,lt,Dt)}}else if(E!==null&&lt!==0){let Dt=Ot.get(E.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Dt.__webglTexture,lt)}Z=-1};function wo(E){let V=Ot.get(E);return(V.__readFormat!==E.format||V.__readType!==E.type)&&(V.__readFormat=E.format,V.__readType=E.type,V.__formatReadable=le.textureFormatReadable(E.format),V.__typeReadable=le.textureTypeReadable(E.type)),V}this.readRenderTargetPixels=function(E,V,lt,Q,nt,Lt,qt,Dt=0){if(!(E&&E.isWebGLRenderTarget)){ae("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Nt=Ot.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&qt!==void 0&&(Nt=Nt[qt]),Array.isArray(Nt)&&(Nt=Nt[0]),Nt){let te=At.getBoundFramebuffer(H.READ_FRAMEBUFFER);At.bindFramebuffer(H.READ_FRAMEBUFFER,Nt);try{let ie=E.textures[Dt],Se=ie.format,Zt=ie.type;E.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+Dt);let ue=wo(ie);if(ue.__formatReadable===!1){ae("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ue.__typeReadable===!1){ae("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=E.width-Q&&lt>=0&&lt<=E.height-nt&&H.readPixels(V,lt,Q,nt,bt.convert(Se),bt.convert(Zt),Lt)}finally{At.bindFramebuffer(H.READ_FRAMEBUFFER,te)}}},this.readRenderTargetPixelsAsync=async function(E,V,lt,Q,nt,Lt,qt,Dt=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Nt=Ot.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&qt!==void 0&&(Nt=Nt[qt]),Array.isArray(Nt)&&(Nt=Nt[0]),Nt)if(V>=0&&V<=E.width-Q&&lt>=0&&lt<=E.height-nt){let te=At.getBoundFramebuffer(H.READ_FRAMEBUFFER);At.bindFramebuffer(H.READ_FRAMEBUFFER,Nt);let ie=E.textures[Dt],Se=ie.format,Zt=ie.type;E.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+Dt);let ue=wo(ie);if(ue.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ue.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let He=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,He),H.bufferData(H.PIXEL_PACK_BUFFER,Lt.byteLength,H.STREAM_READ),H.readPixels(V,lt,Q,nt,bt.convert(Se),bt.convert(Zt),0),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),At.bindFramebuffer(H.READ_FRAMEBUFFER,te);let Be=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await Df(H,Be,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,He),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,Lt),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),H.deleteBuffer(He),H.deleteSync(Be),Lt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,V=null,lt=0){let Q=Math.pow(2,-lt),nt=Math.floor(E.image.width*Q),Lt=Math.floor(E.image.height*Q),qt=V!==null?V.x:0,Dt=V!==null?V.y:0;X.setTexture2D(E,0),At.activeTexture(H.TEXTURE0),H.copyTexSubImage2D(H.TEXTURE_2D,lt,0,0,qt,Dt,nt,Lt),At.unbindTexture()},this.copyTextureToTexture=function(E,V,lt=null,Q=null,nt=0,Lt=0){let qt,Dt,Nt,te,ie,Se,Zt,ue,He,Be=E.isCompressedTexture?E.mipmaps[Lt]:E.image;if(lt!==null)qt=lt.max.x-lt.min.x,Dt=lt.max.y-lt.min.y,Nt=lt.isBox3?lt.max.z-lt.min.z:1,te=lt.min.x,ie=lt.min.y,Se=lt.isBox3?lt.min.z:0;else{let G=Math.pow(2,-nt);qt=Math.floor(E.width*G),Dt=Math.floor(E.height*G),E.isDataArrayTexture?Nt=Be.depth:E.isData3DTexture?Nt=Math.floor(Be.depth*G):Nt=1,te=0,ie=0,Se=0}Q!==null?(Zt=Q.x,ue=Q.y,He=Q.z):(Zt=0,ue=0,He=0);let Ve=bt.convert(V.format),pn=bt.convert(V.type),zt;V.isData3DTexture?(X.setTexture3D(V,0),zt=H.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(X.setTexture2DArray(V,0),zt=H.TEXTURE_2D_ARRAY):(X.setTexture2D(V,0),zt=H.TEXTURE_2D),At.activeTexture(H.TEXTURE0),At.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,V.flipY),At.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),At.pixelStorei(H.UNPACK_ALIGNMENT,V.unpackAlignment);let mn=At.getParameter(H.UNPACK_ROW_LENGTH),De=At.getParameter(H.UNPACK_IMAGE_HEIGHT),Ii=At.getParameter(H.UNPACK_SKIP_PIXELS),gn=At.getParameter(H.UNPACK_SKIP_ROWS),Ys=At.getParameter(H.UNPACK_SKIP_IMAGES);At.pixelStorei(H.UNPACK_ROW_LENGTH,Be.width),At.pixelStorei(H.UNPACK_IMAGE_HEIGHT,Be.height),At.pixelStorei(H.UNPACK_SKIP_PIXELS,te),At.pixelStorei(H.UNPACK_SKIP_ROWS,ie),At.pixelStorei(H.UNPACK_SKIP_IMAGES,Se);let fi=E.isDataArrayTexture||E.isData3DTexture,A=V.isDataArrayTexture||V.isData3DTexture;if(E.isDepthTexture){let G=Ot.get(E),ut=Ot.get(V),Tt=Ot.get(G.__renderTarget),Mt=Ot.get(ut.__renderTarget);At.bindFramebuffer(H.READ_FRAMEBUFFER,Tt.__webglFramebuffer),At.bindFramebuffer(H.DRAW_FRAMEBUFFER,Mt.__webglFramebuffer);for(let Ht=0;Ht<Nt;Ht++)fi&&(H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Ot.get(E).__webglTexture,nt,Se+Ht),H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Ot.get(V).__webglTexture,Lt,He+Ht)),H.blitFramebuffer(te,ie,te+qt,ie+Dt,Zt,ue,Zt+qt,ue+Dt,H.DEPTH_BUFFER_BIT,H.NEAREST);At.bindFramebuffer(H.READ_FRAMEBUFFER,null),At.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else if(nt!==0||E.isRenderTargetTexture||Ot.has(E)){let G=Ot.get(E),ut=Ot.get(V);At.bindFramebuffer(H.READ_FRAMEBUFFER,F),At.bindFramebuffer(H.DRAW_FRAMEBUFFER,Y);for(let Tt=0;Tt<Nt;Tt++)fi?H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,G.__webglTexture,nt,Se+Tt):H.framebufferTexture2D(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,G.__webglTexture,nt),A?H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,ut.__webglTexture,Lt,He+Tt):H.framebufferTexture2D(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,ut.__webglTexture,Lt),nt!==0?H.blitFramebuffer(te,ie,te+qt,ie+Dt,Zt,ue,Zt+qt,ue+Dt,H.COLOR_BUFFER_BIT,H.NEAREST):A?H.copyTexSubImage3D(zt,Lt,Zt,ue,He+Tt,te,ie,qt,Dt):H.copyTexSubImage2D(zt,Lt,Zt,ue,te,ie,qt,Dt);At.bindFramebuffer(H.READ_FRAMEBUFFER,null),At.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else A?E.isDataTexture||E.isData3DTexture?H.texSubImage3D(zt,Lt,Zt,ue,He,qt,Dt,Nt,Ve,pn,Be.data):V.isCompressedArrayTexture?H.compressedTexSubImage3D(zt,Lt,Zt,ue,He,Be.width,Be.height,Nt,Ve,Be.data):H.texSubImage3D(zt,Lt,Zt,ue,He,qt,Dt,Nt,Ve,pn,Be):E.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,Lt,Zt,ue,qt,Dt,Ve,pn,Be.data):E.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,Lt,Zt,ue,Be.width,Be.height,Ve,Be.data):H.texSubImage2D(H.TEXTURE_2D,Lt,Zt,ue,qt,Dt,Ve,pn,Be);At.pixelStorei(H.UNPACK_ROW_LENGTH,mn),At.pixelStorei(H.UNPACK_IMAGE_HEIGHT,De),At.pixelStorei(H.UNPACK_SKIP_PIXELS,Ii),At.pixelStorei(H.UNPACK_SKIP_ROWS,gn),At.pixelStorei(H.UNPACK_SKIP_IMAGES,Ys),Lt===0&&V.generateMipmaps===!0&&V.mipmapsAutoUpdate===!0&&H.generateMipmap(zt),At.unbindTexture()},this.initRenderTarget=function(E){Ot.get(E).__webglFramebuffer===void 0&&X.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?X.setTextureCube(E,0):E.isData3DTexture?X.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?X.setTexture2DArray(E,0):X.setTexture2D(E,0),At.unbindTexture()},this.resetState=function(){$=0,U=0,J=null,At.reset(),Et.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ri}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Ae._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ae._getUnpackColorSpace()}};var ln=[.6101936608636911,.7086119932610606,.3543059966305303],xp=[[-.93,.52,-1.78],[.93,.52,-1.78],[-.93,.52,1.28],[.93,.52,1.28]],Gc=[-.42,1.06,1.3],ps={ute:5.2,gum1:11,gum2:11,gum3:8,spinifex:1.7,rock1:1.9,rock2:1.9,mound:3.4,dune:14},ha={dinoRight:12,dinoLeft:12,stall:6,chest:4,ride:5.2},da={daisy:12.5,bloom:10.5,tulip:10,wattle:12,brush:12,toadstool:6,tuft:5,clover:2.2,ladybird:1.8,can:9,snapPot:7},_p=[2.073639537722758,-2.073639537722758],vp={dino:[0,.44,.2],pack:[0,.74,.2],cape:[0,.96,.17],roo:[0,.42,.18],cat:[0,.42,.2],shark:[0,.52,.18]},Yi={teal:"#189a93",alloy:"#c3c3d2",dark:"#2f2a48",tyre:"#37303a",hub:"#e9e4ec",red:"#ea2a20",cream:"#f6ecdd",seat:"#8a5a3c",shirt:"#dd2f26",navy:"#2c2f5c",skin:"#f3b48e",cheek:"#ee8a76",hair:"#5d3520",hat:"#a96a35",band:"#4a2c1c",yellow:"#f4bd1e",gold:"#f7bb1c",goldDeep:"#d98f0c",black:"#1d1820",bark:"#f0dcc0",barkPink:"#d9a583",leaf:"#7f9f4c",leafCool:"#8aa86a",dino:"#6fae45",dinoDark:"#4b8f3a",dinoBelly:"#a9cf6d",shark:"#74808f",wood:"#9a5a2c",woodDark:"#7c4522",pink:"#f27fb2",purple:"#9b6bd3",blue:"#4b9be0",tongue:"#ec7f8c",spin:"#cdb552",spinTip:"#e6d58a",rock:"#efb888",rockRed:"#cf6a43",mound:"#c9592f",hill:"#e0704a",hillFar:"#df7f58",hillPale:"#ec8d5e",sand:"#ff9d5c",sandDeep:"#f58c4e",cloud:"#fbe0cc",orange:"#f58a1f",cape:"#ff9a1c",tray:"#c3c3d1",suitWhite:"#eceef3",steel:"#b4bece",steelDark:"#8490a6",hero:"#7b4fc6",heroTrim:"#ffb21e",roo:"#b87a45",rooLight:"#eccb9c",cowHat:"#d8a05a",felt:"#c39d72",plait:"#5a3a26",vest:"#7a4526",denim:"#4a78b8",fire:"#e2a52a",fireBand:"#f1f4d8",helmet:"#df3324",robe:"#5546b4",cat:"#f486b8",catTrim:"#a472dc",sharkSkin:"#75869a",sharkBelly:"#eaf0f5",spike:"#f7c52c",pirate:"#342c44",stripe:"#d8342c",boot:"#5b3a24",cuff:"#8a5a34",skirt:"#f58cc0",shoe:"#8e63cf",tie:"#ff6fae",sock:"#fbf3e4",leather:"#6b4128",kerchief:"#d93a2c",panel:"#8d98ab",button:"#3d8fe0",wicker:"#d9a04e",wickerDark:"#a96a2e",blanket:"#189a94",rope:"#6b4129",tan:"#c98647",tanLight:"#f0cfa0",nose:"#2a2026",bandana:"#dd3226",duck:"#ffcb1f",beak:"#f5821e",surf:"#fbeedb",surfPink:"#f27fb3",surfBlue:"#4b9be1",teddy:"#a8713f",teddyLight:"#dfb27c",horn:"#f3e3c4",hornTip:"#5b4436",tabby:"#ee9238",tabbyDark:"#b85f1c",rocket:"#e23a2d",flameOut:"#ff8a1c",flameIn:"#ffd23c",frame:"#f27fb4",lens:"#241c2c",gift:"#8f5fd6",ribbon:"#ffc928",jar:"#a9d8e6",jarRim:"#6fb4cc",stem:"#74ab3c",stemDark:"#4f8c34",leafy:"#86bf48",petalWhite:"#fbf3e8",petal:"#f37fb4",tulip:"#ea4a5e",wattle:"#ffcd2a",wattleLeaf:"#86a86c",brush:"#df2a3b",brushTip:"#ffb84a",toad:"#e2382d",stalk:"#f3e4cc",blade:"#6fb23f",bladeTip:"#b7dc66",tin:"#4aa3cc",tinRim:"#9ad4e8",terra:"#c9683c",terraRim:"#dc8150",soil:"#5b3b2b",snap:"#64b53d",snapDark:"#3f8e37",snapPink:"#f0638e",bee:"#ffc41f",beeDark:"#3b2a31",wing:"#e2f1f6",grub:"#9ad14d",grubFoot:"#f5a42d",jungle:"#46a04a",jungleVein:"#8fcf62",picket:"#f8efe1",flutter:"#f58cc2"};var fa=i=>{let t=[1,3,5].map(e=>parseInt(i.slice(e,e+2),16)/255);return new j(t[0]*t[0],t[1]*t[1],t[2]*t[2])};var ly=new j(Math.sin(1.08),.1,-Math.cos(1.08)).normalize(),cy="#f2b067",dn=(...i)=>new j(...i),ai=[{sky:[dn(.957,.694,.396),dn(.892,.7,.462),dn(.725,.69,.625),dn(.44,.655,.735),dn(.285,.615,.755),dn(1,.885,.63)],light:{uSunC:dn(1.12,.9,.66),uSkyC:dn(.4,.42,.56),uGndC:dn(.46,.24,.16),uRimC:dn(1,.55,.22),uFogC:fa(cy)},dust:[.8,.29,.12]},{sky:[dn(.985,.8,.765),dn(.955,.795,.8),dn(.825,.79,.86),dn(.555,.745,.9),dn(.36,.665,.88),dn(1,.945,.84)],light:{uSunC:dn(1.1,.97,.8),uSkyC:dn(.44,.47,.6),uGndC:dn(.3,.34,.17),uRimC:dn(.95,.66,.46),uFogC:fa("#f3cbbd")},dust:[.5,.25,.12]}],ge={uL:{value:new j(...ln)},uSunDir:{value:ly},uSunC:{value:ai[0].light.uSunC.clone()},uSkyC:{value:ai[0].light.uSkyC.clone()},uGndC:{value:ai[0].light.uGndC.clone()},uRimC:{value:ai[0].light.uRimC.clone()},uFogC:{value:ai[0].light.uFogC.clone()},uTex:{value:null},uDent:{value:null},uBend:{value:0},uSoft:{value:null},uTime:{value:0},uStorm:{value:0},uFlash:{value:0},uShade:{value:1},uWet:{value:0},uMist:{value:0},uSky:{value:ai[0].sky}};function yp(){let t=new Uint8Array(262144),e=[[8,.55],[21,.3],[47,.15]],n=new Float32Array(4096),s=7;for(let l=0;l<4096;l++)s=s*16807%2147483647,n[l]=s/2147483647;let r=(l,c,p)=>n[l*57+c*911+p*1733+l*c%13*71&4095],o=new Float32Array(256*256*4);for(let[l,c]of e)for(let p=0;p<256;p++){let m=p/256*l,h=Math.floor(m),g=(h+1)%l,_=m-h;_=_*_*(3-2*_);for(let M=0;M<256;M++){let f=M/256*l,u=Math.floor(f),b=(u+1)%l,P=f-u;P=P*P*(3-2*P);for(let R=0;R<4;R++){let T=r(u,h,R+l),S=r(b,h,R+l),d=r(u,g,R+l),x=r(b,g,R+l),I=T+(S-T)*P;o[(p*256+M)*4+R]+=c*(I+(d+(x-d)*P-I)*_)}}}for(let l=0;l<o.length;l++)t[l]=Math.max(0,Math.min(255,o[l]*255));let a=new yi(t,256,256,Vn);return a.wrapS=a.wrapT=Ps,a.magFilter=rn,a.minFilter=Gi,a.generateMipmaps=!0,a.anisotropy=2,a.needsUpdate=!0,a}var Hh=i=>i<0?0:i>1?1:i*i*(3-2*i);function Mp(){let e=new Float32Array(262144),n=new Float32Array(512*512),s=new Uint8Array(512*512*4),r=11,o=()=>(r=r*16807%2147483647)/2147483647,a=(M,f,u)=>{let b=Float32Array.from({length:f*f},o);for(let P=0;P<512;P++){let R=P/512*f,T=R|0,S=(T+1)%f,d=R-T;d=d*d*(3-2*d);for(let x=0;x<512;x++){let I=x/512*f,C=I|0,B=(C+1)%f,z=I-C;z=z*z*(3-2*z);let D=b[T*f+C],F=b[T*f+B],Y=b[S*f+C],$=b[S*f+B],U=D+(F-D)*z;M[P*512+x]+=u*(U+(Y+($-Y)*z-U)*d-.5)}}};a(n,5,.75),a(n,13,.45),a(e,7,9),a(e,19,2.2);let l=Array.from({length:6},()=>o()*9);for(let M=0;M<120;M++){let f=o()*6.283,u=Math.cos(f),b=Math.sin(f),P=M%9===2,R=P?48+o()*30:24+o()*30,T=P?19+o()*9:R*(.6+o()*.3),S=Math.floor(o()*512),d=Math.floor(o()*512),x=2.3+o()*2.4,I=(o()-.5)*2.6,C=o()*9,B=M%11===3,z=Math.ceil(R*1.35),D=e[d*512+S];for(let F=-z;F<=z;F++)for(let Y=-z;Y<=z;Y++){let $=(Y*u+F*b)/R,U=(F*u-Y*b)/T,J=1+.1*Math.sin(Math.atan2(U,$)*2+C)+.06*Math.sin(Math.atan2(U,$)*3+C*2),Z=Math.sqrt($*$+U*U)/J;if(Z>1.34)continue;let W=(d+F&511)*512+(S+Y&511),K=Hh((1.12-Z)/.62)*.82,ot=Math.exp(-(Z-1.06)*(Z-1.06)*26);e[W]+=(D-x*(1-Z*Z*.8)+I*$-e[W])*K+.42*ot,B&&Z<.7&&(e[W]+=.17*Hh((.7-Z)/.4)*Math.sin(F*1.15+5*Math.exp(-Y*Y/160)+Math.sin(Y*.2+l[M%6])*1.4)*Hh(.5+.7*Math.sin(Y*.31+C)+.6*Math.sin(F*.23+C*2)))}}for(let M=0;M<16;M++){let f=o()*512,u=o()*512,b=o()*6.283,P=(o()-.5)*.12,R=7+o()*16;for(let T=0;T<R;T++){b+=P,f+=Math.cos(b),u+=Math.sin(b);let S=Math.sin((T+.5)/R*Math.PI);for(let d=-4;d<=4;d++)for(let x=-4;x<=4;x++){let I=Math.round(f)+x-f,C=Math.round(u)+d-u,B=I*I+C*C;e[(Math.round(u)+d&511)*512+(Math.round(f)+x&511)]-=.16*S*Math.exp(-B/2.6)}}}a(e,59,.4),a(e,101,.16);let c=M=>M/(1+Math.abs(M)*1.7),p=M=>Math.max(0,Math.min(255,Math.round(M*255)));for(let M=0;M<512;M++)for(let f=0;f<512;f++){let u=M*512+f,b=e[M*512+(f+1&511)]-e[M*512+(f-1&511)],P=e[(M+1&511)*512+f]-e[(M-1&511)*512+f];s[u*4]=p(.5+c(b*.44)),s[u*4+1]=p(.5+c(P*.44)),s[u*4+2]=p(.55+e[u]*.045),s[u*4+3]=p(.5+n[u])}let m=new yi(s,512,512,Vn);m.wrapS=m.wrapT=Ps,m.magFilter=rn,m.minFilter=Gi,m.generateMipmaps=!0,m.anisotropy=2,m.needsUpdate=!0;let h=512/4,g=new Uint8Array(h*h*4);for(let M=0;M<h;M++)for(let f=0;f<h;f++)for(let u=0;u<4;u++){let b=0;for(let P=-2;P<6;P++)for(let R=-2;R<6;R++)b+=s[((M*4+P&511)*512+(f*4+R&511))*4+u];g[(M*h+f)*4+u]=Math.round(b/64)}let _=new yi(g,h,h,Vn);return _.wrapS=_.wrapT=Ps,_.magFilter=_.minFilter=rn,_.needsUpdate=!0,ge.uSoft.value=_,m}var Sp=25,Vh=36e-5,bp=(i,t,e)=>Vh*Math.max(0,Math.hypot(i-e.x,t-e.z)-Sp)**2,hr=44,wp=`uniform float uMist; float murk(float d) { return uMist * (0.10 + 0.90 * smoothstep(7.0, ${hr}.0, d)); }`,Wc=`uniform float uBend; vec3 bend(vec3 w) { float d = max(distance(w.xz, cameraPosition.xz) - ${Sp}.0, 0.0); w.y -= uBend * d * d; return w; }`,uy=`
attribute vec4 nrm; attribute vec4 col;
uniform vec3 uTint; uniform float uFreq, uHaze, uTime, uStorm;
${wp}
invariant gl_Position; // so pieces drawn in different ways still meet exactly, with no pinholes between them
centroid varying vec3 vN; centroid varying vec3 vC; centroid varying vec3 vS; varying vec3 vV; varying vec2 vUv;
#ifdef ROUND
varying vec3 vO; varying vec3 vM;
#endif
#ifdef NECK
uniform vec3 uP[4];
#endif
${Wc}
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
}`,hy=`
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
}`;function ee({tint:i=[1,1,1],lump:t=.5,freq:e=.62,glow:n=0,ground:s=!1,water:r=!1,neck:o=null,paint:a=!1,round:l=a,backdrop:c=!1,up:p=!1,haze:m=.3,tracks:h=!1,foam:g=!1,melt:_=!1}={}){let M=new an({vertexShader:uy,fragmentShader:hy,defines:{},uniforms:{...ge,uTint:{value:new j(...i)},uLump:{value:t},uFreq:{value:e},uGlow:{value:n},uHaze:{value:m}}});return(s||r)&&(M.defines.GROUND=1),r&&(M.defines.WATER=1),o&&(M.defines.NECK=1,M.uniforms.uP={value:o}),a&&(M.defines.PAINT=1,M.uniforms.uKind={value:0}),l&&(M.defines.ROUND=1),c&&(M.defines.BACKDROP=1),p&&(M.defines.UP=1),h&&(M.defines.TRACKS=1),g&&(M.defines.FOAM=1),_&&(M.defines.MELT=1,M.uniforms.uMelt={value:1}),M}function Rn(i,t=.62){return new an({blending:Yl,blendSrc:Qo,blendDst:$l,blendSrcAlpha:Qo,blendDstAlpha:Zl,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3,uniforms:{map:{value:i},k:{value:t},uShade:ge.uShade,uBend:ge.uBend,uMist:ge.uMist},vertexShader:`varying vec3 vT; ${Wc} ${wp} void main(){ mat4 m = modelMatrix;
      #ifdef USE_INSTANCING
        m = m * instanceMatrix;
      #endif
      vec4 w = m * vec4(position,1.0); float edge = sqrt(max(cameraPosition.y, 1.0) / max(uBend, 1e-5) + 625.0); vT = vec3(uv, 1.0 - smoothstep(0.7, 0.97, length(cameraPosition.xz - w.xz) / edge)); vT.z *= 1.0 - murk(distance(cameraPosition, w.xyz)); w.xyz = bend(w.xyz); gl_Position = projectionMatrix * viewMatrix * w; }`,fragmentShader:"uniform sampler2D map; uniform float k, uShade; varying vec3 vT; void main(){ gl_FragColor = vec4(mix(vec3(1.0), vec3(0.36, 0.15, 0.27), texture2D(map, vT.xy).r * k * uShade * vT.z), 1.0); }"})}function Ep(){let i=new Jt(new qo(1,48,18,0,Math.PI*2,0,Math.PI*.53),new an({side:An,depthWrite:!1,uniforms:{uSoft:ge.uSoft,uSunDir:ge.uSunDir,uFogC:ge.uFogC,uStorm:ge.uStorm,uFlash:ge.uFlash,uMist:ge.uMist,uSky:ge.uSky},vertexShader:`varying vec3 vD; varying vec2 vT; void main(){ vD = position; float across = atan(position.x, abs(position.z) + 1e-4); vT = vec2(across * 0.55 + position.y * 0.5, position.y * 1.35 + 0.42); // mirrored behind you, so there's no join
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
      }`}));return i.frustumCulled=!1,i.renderOrder=-10,i}function Xc(i){let t=new Uint32Array(i,0,1)[0],e=JSON.parse(new TextDecoder().decode(new Uint8Array(i,4,t))),n=4+t,s={};for(let r in e){let o=e[r],a=new Int16Array(i,n+o.p,o.n*4),l=new Float32Array(o.n*3),c=o.s/32767;for(let p=0;p<o.n;p++)l[p*3]=a[p*4]*c,l[p*3+1]=a[p*4+1]*c,l[p*3+2]=a[p*4+2]*c;s[r]={n:o.n,pos:l,nrm:new Int8Array(i,n+o.r,o.n*4),col:new Uint8Array(i,n+o.c,o.n*4),idx:new Uint16Array(i,n+o.i,o.t)}}return s}function be(i){let t=new bn;return t.setAttribute("position",new en(i.pos,3)),t.setAttribute("nrm",new en(i.nrm,4,!0)),t.setAttribute("col",new en(i.col,4,!0)),t.setIndex(new en(i.idx,1)),t.computeBoundingSphere(),t}function Cn(i){let t=0,e=0;for(let o of i)t+=o.m.n,e+=o.m.idx.length;let n={n:t,pos:new Float32Array(t*3),nrm:new Int8Array(t*4),col:new Uint8Array(t*4),idx:t>65535?new Uint32Array(e):new Uint16Array(e)},s=0,r=0;for(let{m:o,x:a=0,y:l=0,z:c=0,s:p=1,r:m=0,tint:h=1}of i){let g=Math.cos(m)*p,_=Math.sin(m)*p,M=Math.cos(m),f=Math.sin(m);for(let u=0;u<o.n;u++){let b=s+u,P=o.pos[u*3],R=o.pos[u*3+2],T=o.nrm[u*4],S=o.nrm[u*4+2];n.pos[b*3]=P*g+R*_+a,n.pos[b*3+1]=o.pos[u*3+1]*p+l,n.pos[b*3+2]=R*g-P*_+c,n.nrm[b*4]=T*M+S*f,n.nrm[b*4+1]=o.nrm[u*4+1],n.nrm[b*4+2]=S*M-T*f,n.nrm[b*4+3]=o.nrm[u*4+3];for(let d=0;d<3;d++)n.col[b*4+d]=Math.min(255,o.col[u*4+d]*h);n.col[b*4+3]=o.col[u*4+3]}for(let u=0;u<o.idx.length;u++)n.idx[r+u]=o.idx[u]+s;s+=o.n,r+=o.idx.length}return n}var Ee=480,we=60,ke=4.7,Wn=450,Ap=8,dr=205,oo=275,ma=160,Tp=(i,t)=>(i=(i%Ee+Ee)%Ee,Math.abs(i-Wn)<17||Math.abs(i-dr)<17&&Math.abs(t)<24||Math.abs(i-oo)<14&&t>2&&t<15||Math.abs(i-ma)<14&&Math.abs(t)<9),ms=Math.PI*2/Ee,Rp=[[[15,1,0],[6,3,1]],[[9,2,.6],[4.5,3,2.4]]],[Bs,zs]=Rp[0],ga=i=>{[Bs,zs]=Rp[i]},Pe=i=>Bs[0]*Math.sin(Bs[1]*ms*i+Bs[2])+zs[0]*Math.sin(zs[1]*ms*i+zs[2]),Ei=i=>Bs[0]*Bs[1]*ms*Math.cos(Bs[1]*ms*i+Bs[2])+zs[0]*zs[1]*ms*Math.cos(zs[1]*ms*i+zs[2]),gs=i=>()=>(i=i*16807%2147483647,i/2147483647),qh=(i,t)=>.22*Math.sin(ms*17*i+t)+.14*Math.sin(ms*41*i+t*2.3)+.075*Math.sin(ms*97*i+t*5.1),cn=i=>[1,3,5].map(t=>parseInt(i.slice(t,t+2),16)),Yh=cn("#ff9d5c"),Cp=cn("#c45f40"),dy=cn("#ad4f36"),fy=cn("#db7a50"),py=[Yh,Cp,dy,fy];function Zh(i,t,[e,n,s,r]=py,o=!0){let a=[[-75,0,0,e],[-52,0,0,e],[-32,0,0,e],[-14,0,0,e],[-ke-.16,0,.15,e,1],[-ke-.03,.02,1.1,e,1],[-ke,.05,1.5,r,1],[-ke+.14,.13,.55,r,1],[-ke+.36,.15,-.1,n,1],[-ke+.68,.07,-.32,n,1],[-ke+1.15,0,-.04,n,1],[-1.62,.02,.1,n],[-1.42,.02,-.55,n,0,.3],[-1.28,0,-.2,s,0,1],[-.68,0,.2,s,0,1],[-.54,.02,.55,n,0,.3],[-.34,.02,-.1,n],[.34,.02,.1,n],[.54,.02,-.55,n,0,.3],[.68,0,-.2,s,0,1],[1.28,0,.2,s,0,1],[1.42,.02,.55,n,0,.3],[1.62,.02,-.1,n],[ke-1.15,0,.04,n,2],[ke-.68,.07,.32,n,2],[ke-.36,.15,.1,n,2],[ke-.14,.13,-.55,r,2],[ke,.05,-1.5,r,2],[ke+.03,.02,-1.1,e,2],[ke+.16,0,-.15,e,2],[14,0,0,e],[32,0,0,e],[52,0,0,e],[75,0,0,e]],l=(t+1)*a.length,c=new Float32Array(l*3),p=new Int8Array(l*4),m=new Uint8Array(l*4),h=[],g=0;for(let _=0;_<=t;_++)for(let M=0;M<a.length;M++,g++){let f=i*we+_/t*we,[u,b,P,R,T,S=0]=a[M],d=o?Math.min(1,Math.max(0,(Math.abs((f%Ee+Ee)%Ee-Wn)-9.6)/3)):1,x=b*d,I=P*d;c.set([Pe(f)+u+(T?qh(f,T):0),x,-_/t*we],g*3);let C=Math.hypot(I,1);if(p.set([-I/C*127,127/C,0,127-32*S],g*4),m.set([R[0],R[1],R[2],255],g*4),_<t&&M<a.length-1){let B=g,z=g+a.length;h.push(B,B+1,z,z,B+1,z+1)}}return{n:l,pos:c,nrm:p,col:m,idx:new Uint16Array(h)}}var Gh=i=>Wn+6*Math.sin(i*.03)*Math.min(1,Math.abs(i)/14),Wh=i=>Ap+1.4*Math.sin(i*.06+1)*Math.min(1,Math.abs(i)/10);function my(i){let t=[230,185,145,115,92,75,60,52,45,39,34,29,25,21,18,15,12.5,10,8,6,ke+.01,ke,3,1.5],e=[...t.map(f=>-f),0,...t.slice().reverse()],n=cn("#c98350"),s=cn("#9c4a30"),r=cn("#3f9fd8"),o=cn("#2f86c6"),a=Gh,l=Wh,c=[],p=[],m=[],h=[],g=(f,u,b,P,R)=>{let T=Math.abs(u)<ke+.1&&Math.abs(u)>ke-.1;c.push(Pe(f)+u+(T?qh(f,u<0?1:2):0),b,-(f-420));let S=Math.hypot(1,P);p.push(0,127/S,P/S*127,127),m.push(...R,255)},_=f=>{let u=c.length/3;f.forEach((b,P)=>e.forEach((R,T)=>{if(b(R),P&&T){let S=u+P*e.length+T,d=S-e.length,x=c[S*3+2]<c[d*3+2];h.push(...x?[d-1,d,S-1,d,S,S-1]:[d-1,S-1,d,d,S-1,S])}}))},M=f=>Math.abs(f)<=ke;if(i)_([-1,-.6,0,.6,1].map(f=>u=>g(a(u)+f*(l(u)-.1),u,.075,0,Math.abs(f)===1?r:o)));else for(let f of[-1,1])_([[3.6,-.03,0],[2.2,.1,-.1],[1.1,.2,0],[.3,.13,.35],[-.5,-.06,.3]].map(([u,b,P],R)=>T=>g(a(T)+f*(l(T)+u),T,b<0?b:b*(M(T)?.45:1),P*f*(M(T)?.5:1),M(T)?R>2?s:Cp:R>2?n:Yh)));return{n:c.length/3,pos:new Float32Array(c),nrm:new Int8Array(p),col:new Uint8Array(m),idx:new Uint16Array(h)}}function Xh(i,t,e,n,s,r){let o=(e+1)*n,a={n:o,pos:new Float32Array(o*3),nrm:new Int8Array(o*4),col:new Uint8Array(o*4),idx:new Uint16Array(e*(n-1)*6)},l=cn(s),c=cn(r),p=(m,h)=>{let g=Math.min(1,Math.max(0,m/e)),_=i(g),M=i(Math.min(1,g+.01)),f=i(Math.max(0,g-.01)),u=M[0]-f[0],b=M[1]-f[1],P=Math.hypot(u,b)||1,R=-.25+h/(n-1)*(Math.PI+.5),T=t(g,R);return[_[0]-b/P*Math.cos(R)*T,Math.sin(R)*T*.82,_[1]+u/P*Math.cos(R)*T]};for(let m=0,h=0,g=0;m<=e;m++)for(let _=0;_<n;_++,h++){let M=p(m,_),f=p(Math.max(0,m-.3),_),u=p(Math.min(e,m+.3),_),b=p(m,_-.3),P=p(m,_+.3),R=u.map((I,C)=>I-f[C]),T=P.map((I,C)=>I-b[C]),S=[R[1]*T[2]-R[2]*T[1],R[2]*T[0]-R[0]*T[2],R[0]*T[1]-R[1]*T[0]],d=Math.hypot(...S)||1;S=S.map(I=>I/d),S[1]<0&&_>0&&_<n-1&&(S=S.map(I=>-I));let x=Math.min(1,Math.max(0,1.15-M[1]/(t(.5,1.5)*.6)));a.pos.set(M,h*3),a.nrm.set([S[0]*127,S[1]*127,S[2]*127,127-x*45],h*4),a.col.set([...l.map((I,C)=>I+(c[C]-I)*x),255-x*105],h*4),m&&_&&(a.idx.set([h-n-1,h-1,h-n,h-n,h-1,h],g),g+=6)}return a}function gy(){let i=gs(77),t=[];for(let e=0;e<4;e++)for(let n=-64+i()*5;n<64;n+=6.4+i()*3.6){let s=Gh(n)+((e-1.5)/1.9+(i()-.5)*.12)*(Wh(n)-.6),r=1.5+i()*1.5,o=i()*9,a=(i()-.5)*.22,l=.2+i()*.1,c=Math.abs(n)<36,p=m=>.3*Math.sin((m*2-1)*2.4+o);for(let m of[0,1]){let h=r*(m?.78:1),g=m?-.3-l*.5:0;t.push({m:Xh(_=>[-Math.cos(_*Math.PI)*h+g*.7,p(.5-.5*Math.cos(_*Math.PI))+g],(_,M)=>l*(m?1.05:1)*Math.sqrt(Math.sin(_*Math.PI))*(1-.25*Math.cos(_*Math.PI)**2)*(1+.13*Math.sin(_*9+o)+.08*Math.sin(_*17+M*2+o))+.004,c?11:7,c?6:5,m?"#4fa3d8":"#a3d3ea","#2f7fbd"),x:Pe(s)+n,y:.075,z:-(s-420),r:a})}}for(let e of[-1,1])t.push({m:Xh(n=>{let s=-66+n*132,r=Gh(s)+e*(Wh(s)+.04+.07*Math.sin(s*1.7+e));return[Pe(r)+s,-(r-420)]},(n,s)=>{let r=-66+n*132;return .25*(1+.16*Math.sin(r*2.1+e)+.12*Math.sin(r*3.3+e*2+s)+.06*Math.sin(r*.7))*Math.min(1,(66.3-Math.abs(r))/6)},180,5,"#9fd0e8","#4a92c4"),y:.045});return Cn(t)}function xy(){let i=[];for(let t of[-1,1])for(let e of[-1,1]){let n=Ap+.35,s=15,r=Xh(o=>{let a=Wn+e*_y(n,s,o);return[Pe(a)+t*(ke-.3)+qh(a,t<0?1:2),-(a-420)]},o=>.36*Math.min(1,o*7+.35,(1-o)*2.2+.1)*(1+.07*Math.sin(o*11+t+e)),18,7,"#cd6847","#c86244");for(let o=3;o<r.nrm.length;o+=4)r.nrm[o]=127,r.col[o]=255;i.push({m:r,y:-.13})}return i}var _y=(i,t,e)=>i+(t-i)*e;function pa(i,t,e,n=t){let s=gs(i*7919+13),r=[2,3,5].map(_=>[_,s()*6.283,.13/Math.sqrt(_)*(.6+.8*s())]),o=18,a=[[1,-.02,1.4],[.975,.7,.8],[.9,1,.08]],l=[],c=[],p=[],m=[];a.forEach(([_,M,f],u)=>{for(let b=0;b<=o;b++){let P=b/o*Math.PI*2,R=_*r.reduce((S,[d,x,I])=>S+I*Math.sin(d*P+x),1),T=Math.hypot(1,f);if(l.push(Math.cos(P)*R,M*e,Math.sin(P)*R*.8),c.push(Math.cos(P)*f/T*127,127/T,Math.sin(P)*f/T*127,127),p.push(...u<2?n:t,u?255:190),u&&b<o){let S=u*(o+1)+b,d=S-o-1;m.push(d,S,d+1,d+1,S,S+1)}}});let h=l.length/3,g=(a.length-1)*(o+1);l.push(0,e*.92,0),c.push(0,127,0,127),p.push(...t,255);for(let _=0;_<o;_++)m.push(g+_,h,g+_+1);return{n:h+1,pos:new Float32Array(l),nrm:new Int8Array(c),col:new Uint8Array(p),idx:new Uint16Array(m)}}function $h(i,t,e=ps){let n=i.length,s=new Float32Array(n*12),r=new Float32Array(n*8),o=new Uint16Array(n*6);i.forEach(({name:l,x:c,z:p,s:m},h)=>{let g=e[l]*m,_=t.indexOf(l),M=_%4/4,f=1-(_>>2)/4;[[-1,-1],[1,-1],[1,1],[-1,1]].forEach(([u,b],P)=>{s.set([c+u*g,.02,p+b*g],(h*4+P)*3),r.set([M+(u+1)/8,f-(b+1)/8],(h*4+P)*2)}),o.set([0,2,1,0,3,2].map(u=>u+h*4),h*6)});let a=new bn;return a.setAttribute("position",new en(s,3)),a.setAttribute("uv",new en(r,2)),a.setIndex(new en(o,1)),a.computeBoundingSphere(),a}function Jh(i,t){let n=[],s=[],r=[],o=[],a=[30,50,70,90,110,130,155,190,240,320];a.forEach((c,p)=>{for(let m=0;m<=40;m++){let h=m/40*Math.PI*2;if(n.push(Math.sin(h)*c,-.3,-Math.cos(h)*c),s.push(0,127,0,127),r.push(...i,255),p<a.length-1&&m<40){let g=p*41+m,_=g+40+1;o.push(g,g+1,_,_,g+1,_+1)}}});let l=new Jt(be({pos:new Float32Array(n),nrm:new Int8Array(s),col:new Uint8Array(r),idx:new Uint16Array(o)}),t);return l.frustumCulled=!1,l.renderOrder=-8,l}function Pp(i,t,e){let n={ground:ee({ground:!0,lump:.5}),floor:ee({ground:!0,tracks:!0,lump:.5}),dunes:ee({round:!0,lump:.55,freq:.085}),stuff:ee({lump:.5,freq:.24}),back:ee({backdrop:!0,round:!0,lump:.6,freq:.014,haze:.06}),foam:ee({foam:!0,round:!0,lump:.6,freq:.3}),shade:Rn(e,.6)};n.shade.depthTest=!1,n.dunes.uniforms.uTint=n.floor.uniforms.uTint=n.ground.uniforms.uTint;let s=new se;i.add(s);let r=ee({water:!0,lump:.5}),o=ee({ground:!0,lump:.4}),a=Object.keys(ps),l=[],c=[],p=null,m=cn("#3f97cc"),h=cn("#7cc3e6");for(let T=0;T<Ee/we;T++){let S=gs(1e3+T*77),d=[],x=[],I=[],C=[],B=[],z=gs(500+T*131),D=(W,K,ot,dt,k,ht,ct=.25)=>{for(let pt=0;pt<12;pt++){let St=S()*we,at=T*we+St,mt=K*(ot+(dt-ot)*Math.pow(S(),1.4)),ft=k+(ht-k)*S(),Ut=Pe(at)+mt,jt=-St,Xt=(W.startsWith("gum")?5.5:1.6)*ft;if(!(Tp(at,mt)||Math.abs(mt)-Math.abs(Ei(at))*2<ot-.5||d.some(Ct=>Math.hypot(Ct.x-Ut,Ct.z-jt)<Xt+Ct.room))){d.push({n:W,x:Ut,z:jt,s:ft,r:(S()-.5)*ct*2,tint:.94+S()*.1,room:Xt*.6}),ps[W]&&x.push({name:W,x:Ut,z:jt,s:ft});return}}},F=()=>S()<.5?-1:1,Y=W=>W[Math.floor(S()*W.length)];for(let W of[-1,1])if(z()<.75){let K=z()*we,ot=T*we+K,dt=W*(34+z()*22),k=.8+z()*.6;if(Math.abs((ot%Ee+Ee)%Ee-Wn)<32)continue;let ht=Pe(ot)+dt;d.push({x:ht,z:-K,room:11*k}),C.push({x:ht,z:-K,s:k,r:(z()-.5)*.9}),x.push({name:"dune",x:ht,z:-K,s:k})}for(let W=0;W<13;W++){let K=z()*we,ot=T*we+K,dt=1.6+z()*z()*5,k=z()<.5?-1:1,ht=k*(ke+3.6+dt*1.3+z()*34);if(Math.abs((ot%Ee+Ee)%Ee-Wn)<14+dt*1.3||Math.abs(ht)-Math.abs(Ei(ot))*dt<ke+dt*1.3)continue;let ct=[[238,124,68],[255,184,122],[226,112,62],[255,172,104]][Math.floor(z()*4)];I.push({m:pa(T*20+W,ct,.15/dt),x:Pe(ot)+ht,z:-K,s:dt,r:z()*6})}for(let W=0;W<5;W++){let K=(W+.2+z()*.6)*we/5,ot=T*we+K,dt=.7+z()*.9,k=(z()-.5)*2*(W%2?9:3.6);Tp(ot,k)||(B.push({m:pa(T*9+W+700,m,.06/dt,h),x:Pe(ot)+k,z:-K,s:dt,r:z()*6,y:.012}),c.push({s:ot,o:k,r:dt}))}for(let W=0;W<6;W++)D(Y(["gum1","gum2","gum3"]),W%2?1:-1,12,52,.85,1.2);for(let W=0;W<13;W++)D("spinifex",F(),11,34,.8,1.45,3);for(let W=0;W<4;W++)D(Y(["rock1","rock2"]),W%2?1:-1,12.8,28,.7,1.7);D("mound",F(),13,26,.9,1.3);for(let W=0;W<26;W++){let K=S()*we,ot=T*we+K,dt=F(),k=dt*(ke+.5+S()*S()*6.5),ht=.12+S()*.24,ct=S()<.5?[205,98,62]:[240,188,138];Math.abs(ot-Wn)<13||d.push({n:"crumb",c:ct,x:Pe(ot)+k,y:ht*.25,z:-K,s:ht,r:S()*6,room:0})}let $=new se,U=["","Far"].map(W=>{let K=new se,ot=new Jt(be(Cn([{m:Zh(T,W?24:60)},...I,...T===Math.floor(Wn/we)?xy():[]])),n.floor);if(ot.renderOrder=-7,K.add(ot,new Jt(be(Cn(d.filter(dt=>dt.n).map(({n:dt,c:k,...ht})=>{let ct=t[dt+W];return{...ht,m:k?{...ct,col:ct.col.map((pt,St)=>(St&3)===3?pt:k[St&3])}:ct}}))),n.stuff)),C.length){let dt=new Jt(be(Cn(C.map(k=>({...k,m:t["dune"+W]})))),n.dunes);dt.renderOrder=-1,K.add(dt)}return $.add(K),K}),J=new Jt($h(x,a),n.shade);if(J.renderOrder=-4,$.add(J),T===Math.floor(Wn/we)&&(p=new Jt(be(gy()),n.foam),p.frustumCulled=!1,$.add(p)),T===Math.floor(Wn/we))for(let W of[!1,!0]){let K=new Jt(be(my(W)),W?r:n.ground);K.renderOrder=W?-5:-6,$.add(K)}let Z=new Jt(be(Cn(B)),o);Z.renderOrder=-5,Z.visible=!1,$.add(Z),s.add($),l.push({g:$,detail:U,pool:Z})}let g=gs(5),_=[];[[-.75,1,1],[-.2,2,.9],[.3,1,1.25],[.62,2,1.25],[1.25,1,.9],[1.9,2,1.1],[2.5,1,1.05],[3.1,2,1],[3.7,1,1.1],[4.35,2,1.2],[4.95,1,.8]].forEach(([T,S,d])=>_.push({m:t["hill"+S],x:Math.sin(T)*265,z:-Math.cos(T)*265,y:5,s:d,r:-T}));let M=new se;for(let T of _){let S=new Jt(be(Cn([T])),n.back);S.renderOrder=-9,M.add(S)}let f=[];for(let T=0;T<11;T++){let S=T/11*6.283+g()*.3-.2,d=(T%3?30:48)+g()*20;f.push({m:t[T%2?"cloud1":"cloud2"],x:Math.sin(S)*270,y:d,z:-Math.cos(S)*270,s:1.5+g()*1,r:-S})}let u=new Jt(be(Cn(f)),ee({backdrop:!0,up:!0,round:!0,lump:.7,freq:.05,haze:.05,glow:.1}));u.frustumCulled=!1;let b=Jh(Yh,n.ground),P=!1,R=!1;return u.renderOrder=-9,s.add(M,u,b),{root:s,ground:n.ground,clouds:u.material,pools:c,foggy(T){R=T,M.visible=u.visible=!T},rainy(T){for(let S of l)S.pool.visible=P||T},update(T,S,d,x=!1){let I=x?380:130,C=x?-240:-we-40,B=x?-360:-we-18;for(let D=0;D<l.length;D++){let F=D*we-T;F-=Math.floor((F+I)/Ee)*Ee;let Y=l[D],$=F>62||F<C;Y.g.position.z=-(T+F),Y.g.visible=P||(R?F<hr+8&&F>B:F<300&&F>B),Y.detail[0].visible=P||!$,Y.detail[1].visible=P||$}let z=p.parent.position.z-S.z;p.visible=P||(x?z>-62&&z<220:z>-220&&z<62),M.position.set(S.x*.85,0,S.z),b.position.set(S.x,0,S.z),u.position.copy(M.position),u.rotation.y=d*.002},showAll(T){P=T,T&&(M.visible=u.visible=!0);for(let S of l)S.pool.visible=T;for(let S of l)S.g.traverse(d=>{d.frustumCulled=!T})}}}var{sin:xa,cos:_a,abs:jn,max:Gb,floor:qc,PI:Kh,hypot:Ip}=Math,Fp=cn("#8cc04c"),vy=[Fp,cn("#a86d47"),cn("#93593a"),cn("#c18a5c")],Lp=[[120,178,66],[160,207,92],[110,168,62],[172,214,104]],ya=[{at:120,side:1},{at:475,side:-1},{at:860,side:1}],fr=[{at:370,dir:1},{at:590,dir:-1},{at:950,dir:1}],va=(i,t)=>{let e=jn(((i-t)%Ee+Ee)%Ee);return Math.min(e,Ee-e)},Dp=(i,t)=>va(i,dr)<17&&jn(t)<24||va(i,oo)<14&&t>2&&t<15||va(i,ma)<14&&jn(t)<9||fr.some(e=>va(i,e.at)<5&&jn(t)<19)||ya.some(e=>va(i,e.at)<7&&jn(t)<14),pr=(i,t,e)=>{let n=cn(Yi[t]),s=cn(e),r=i.col.slice();for(let o=0;o<r.length;o+=4)jn(r[o]-n[0])+jn(r[o+1]-n[1])+jn(r[o+2]-n[2])<24&&(r[o]=s[0],r[o+1]=s[1],r[o+2]=s[2]);return{...i,col:r}},yy="#f37fb4",My="#a67be2",Sy="#5ea9ee",by=24,Np=64,Up=150,wy={bloom:["petal",yy,My,Sy,"#ff9d4d"],tulip:["tulip","#ea4a5e","#ffca3c","#f58cc2","#8f6fe0"],toadstool:["toad","#e2382d","#9b62d2","#f08a3c"],daisy:["petalWhite","#fbf3e8","#ffd9ea"]};function Op(i,t,e){ga(1);let n=new se;i.add(n);let s={ground:ee({ground:!0,lump:.5}),floor:ee({ground:!0,tracks:!0,lump:.5}),dunes:ee({round:!0,lump:.55,freq:.085}),stuff:ee({lump:.5,freq:.24}),back:ee({backdrop:!0,lump:.6,freq:.02,haze:.1}),shade:Rn(e,.6),melt:[0,1,2,3].map(()=>ee({lump:.5,freq:.24,melt:!0}))};s.shade.depthTest=!1,s.dunes.uniforms.uTint=s.floor.uniforms.uTint=s.ground.uniforms.uTint;let r=ee({ground:!0,lump:.4}),o=Object.keys(da),a=[],l=[],c=cn("#3f97cc"),p=cn("#7cc3e6"),m={};for(let d of["daisy","bloom","tulip","wattle","brush","toadstool","tuft","clover","ladybird","can"])for(let x of["","Far","Dot"]){let I=wy[d];m[d+x]=I?I.slice(1).map(C=>pr(t[d+x],I[0],C)):[t[d+x]]}let h=(d,x)=>({...d,col:d.col.map((I,C)=>(C&3)===3?I:x[C&3])});for(let d=0;d<Ee/we;d++){let x=gs(3100+d*91),I=gs(900+d*137),C=[],B=[],z=[],D=[],F=[],Y=()=>x()<.5?-1:1,$=(dt,k,ht,ct,pt,St,at,mt)=>{for(let ft=0;ft<14;ft++){let Ut=x()*we,jt=d*we+Ut,Xt=k*(ht+(ct-ht)*Math.pow(x(),1.35)),Ct=pt+(St-pt)*x(),wt=Pe(jt)+Xt,Vt=-Ut,Pt=at*Ct;if(!(Dp(jt,Xt)||jn(Xt)-jn(Ei(jt))*2<ht-.5||C.some(ne=>Ip(ne.x-wt,ne.z-Vt)<Pt+ne.room))){C.push({n:dt,away:jn(Xt)>by,v:qc(x()*m[dt].length),x:wt,z:Vt,s:Ct,r:mt===void 0?x()*6.28:(x()-.5)*mt+(x()<.3?Kh:0),tint:.95+x()*.08,room:Pt*.6}),B.push({name:dt,x:wt,z:Vt,s:Ct});return}}};if(d===5){let dt=d*we+26,k=-23,ht=Pe(dt)+k;C.push({n:"can",v:0,x:ht,z:-26,s:1.5,r:.5,tint:1,room:8}),B.push({name:"can",x:ht,z:-26,s:1.5})}for(let dt of[-1,1])if(I()<.8){let k=I()*we,ht=d*we+k,ct=dt*(36+I()*22),pt=.8+I()*.6,St=Pe(ht)+ct;if(C.some(at=>Ip(at.x-St,at.z+k)<18))continue;D.push({x:St,z:-k,s:pt,r:(I()-.5)*.9,tint:.97+I()*.06}),C.push({x:St,z:-k,room:10*pt})}for(let dt=0;dt<13;dt++){let k=I()*we,ht=d*we+k,ct=1.6+I()*I()*5,pt=(I()<.5?-1:1)*(ke+3.6+ct*1.3+I()*34);jn(pt)-jn(Ei(ht))*ct<ke+ct*1.3||z.push({m:pa(d*20+dt+400,Lp[qc(I()*4)],.15/ct),x:Pe(ht)+pt,z:-k,s:ct,r:I()*6})}for(let dt=0;dt<5;dt++){let k=(dt+.2+I()*.6)*we/5,ht=d*we+k,ct=.7+I()*.9,pt=(I()-.5)*2*(dt%2?9:3.6);Dp(ht,pt)||(F.push({m:pa(d*9+dt+900,c,.06/ct,p),x:Pe(ht)+pt,z:-k,s:ct,r:I()*6,y:.012}),l.push({s:ht,o:pt,r:ct}))}let U=["daisy","bloom","tulip","bloom","wattle","daisy","brush","tulip"];for(let dt=0;dt<14;dt++)$(U[(dt*3+d)%8],dt%2?1:-1,dt<9?12:24,dt<9?24:56,.88,1.2,dt<9?2.9:3.6,1);for(let dt=0;dt<2;dt++)$("toadstool",dt%2?1:-1,13.5,30,.6,1.25,3);for(let dt=0;dt<8;dt++)$("tuft",Y(),12.2,38,.8,1.4,1.5);for(let dt=0;dt<5;dt++)$("clover",Y(),11.5,24,.75,1.25,1.4,1.4);d%2&&$("ladybird",Y(),12,15.5,1.1,1.5,1.4);for(let dt=0;dt<16;dt++){let k=x()*we,ht=d*we+k,ct=Y()*(ke+.5+x()*x()*5.5),pt=.14+x()*.26;C.push({n:"crumb",c:[[214,200,184],[186,170,160],[236,222,200]][qc(x()*3)],x:Pe(ht)+ct,y:pt*.25,z:-k,s:pt,r:x()*6,room:0})}let J=new se,Z=["","Far","Dot"].map(dt=>{let k=dt&&"Far",ht=new se,ct=new Jt(be(Cn([{m:Zh(d,dt?24:60,vy,!1)},...z])),s.floor);if(ct.renderOrder=-7,ht.add(ct),D.length){let pt=new Jt(be(Cn(D.map(St=>({...St,m:h(t["dune"+k],Lp[1])})))),s.dunes);pt.renderOrder=-1,ht.add(pt)}return J.add(ht),ht}),W=[0,1].map(dt=>["","Far","Dot"].map(k=>{let ht=new Jt(be(Cn(C.filter(ct=>ct.n&&-ct.z>=we/2==!!dt).map(({n:ct,c:pt,v:St,away:at,...mt})=>({...mt,m:pt?h(t[ct+(k&&"Far")],pt):m[ct+(k||(at?"Far":""))][St]})))),s.stuff);return J.add(ht),ht})),K=new Jt($h(B,o,da),s.shade);K.renderOrder=-4,J.add(K);let ot=new Jt(be(Cn(F)),r);ot.renderOrder=-5,ot.visible=!1,J.add(ot),n.add(J),a.push({g:J,detail:Z,halves:W,pool:ot})}ga(0);let g=gs(8),_=new se,M=18,f=2*Kh,u=(d,x,I)=>{let C=[],B=[],z=[],D=[];for(let $=0;$<=4;$++){let U=d+(x-d)*$/4;[[I-2,.2],[I-1.4,0],[I+1.4,0],[I+2,-.6]].forEach(([J,Z],W)=>{if(C.push(xa(U)*268,J,-_a(U)*268),B.push(-xa(U)*120,-Z*127,_a(U)*120,90),z.push(248,239,225,W?235:190),$&&W){let K=$*4+W,ot=K-4;D.push(ot-1,K-1,ot,ot,K-1,K)}})}return{n:C.length/3,pos:new Float32Array(C),nrm:new Int8Array(B),col:new Uint8Array(z),idx:new Uint16Array(D)}};for(let d=0;d<M;d++){let x=f/M,I=-x/2,C=x/2,B=[{m:u(I,C,13)},{m:u(I,C,27)}];for(let D=0;D<6;D++){let F=I+(D+.5)/6*(C-I);B.push({m:t.picket,x:xa(F)*266,z:-_a(F)*266,y:-4+g()*1.2,s:1.95+g()*.1,r:-F+(g()-.5)*.06})}for(let D=0;D<2;D++){let F=I+(D+.5)/2*(C-I),Y=238+D%2*11,$=1.85+g()*.45;B.push({m:t.hedge,x:xa(F)*Y,z:-_a(F)*Y,y:1+g()*2,s:$,r:-F+(g()<.5?Kh:0)+(g()-.5)*.12,tint:.92+g()*.1})}let z=new Jt(be(Cn(B)),s.back);z.renderOrder=-9,z.rotation.y=-(d+.5)*x,_.add(z)}let b=[];for(let d=0;d<11;d++){let x=d/11*6.283+g()*.3,I=(d%3?36:54)+g()*20;b.push({m:t[d%2?"cloud1":"cloud2"],x:xa(x)*275,y:I,z:-_a(x)*275,s:1.5+g()*1,r:-x})}let P=new Jt(be(Cn(b)),ee({backdrop:!0,up:!0,round:!0,lump:.7,freq:.05,haze:.05,glow:.12}));P.frustumCulled=!1,P.renderOrder=-8.9;let R=Jh(Fp,s.ground);n.add(_,P,R);let T=!1,S=!1;return{root:n,ground:s.ground,clouds:P.material,pools:l,foggy(d){S=d,_.visible=P.visible=!d},rainy(d){for(let x of a)x.pool.visible=T||d},update(d,x,I,C=!1){let B=C?380:130,z=C?-240:-we-40,D=C?-370:-we-18;for(let F=0;F<a.length;F++){let Y=F*we-d;Y-=qc((Y+B)/Ee)*Ee;let $=a[F],U=Y>140||Y<z-60?2:Y>50||Y<z?1:0;$.g.position.z=-(d+Y),$.g.visible=T||(S?Y<hr+8&&Y>D:Y<330&&Y>D),$.detail.forEach((J,Z)=>{J.visible=T||Z===U}),$.halves.forEach((J,Z)=>{let W=Y+Z*we/2,K=W>Up||W<z-60?2:W>Np||W<z?1:0;J.forEach((ot,dt)=>{ot.visible=T||dt===K&&W>D+we/2,T||(ot.material=s.stuff)});for(let[ot,dt]of[[0,Np],[1,Up]]){let k=(dt+5-W)/10;T||k<=0||k>=1||(J[ot].visible=J[ot+1].visible=!0,J[ot].material=s.melt[ot*2],J[ot+1].material=s.melt[ot*2+1],s.melt[ot*2].uniforms.uMelt.value=k,s.melt[ot*2+1].uniforms.uMelt.value=-k)}})}_.position.set(x.x*.85,0,x.z),R.position.set(x.x,0,x.z),P.position.copy(_.position),P.rotation.y=I*.002},showAll(d){T=d,d&&a[0].halves[0].forEach((x,I)=>{x.material=s.melt[I]}),d&&(_.visible=P.visible=!0);for(let x of a)x.pool.visible=d;for(let x of[...a.map(I=>I.g),_])x.traverse(I=>{I.frustumCulled=!d})}}}var de,xs,ao;function lo(){if(de){de.state==="suspended"&&de.resume();return}let i=window.AudioContext||window.webkitAudioContext;if(!i)return;de=new i,xs=de.createGain(),xs.gain.value=.5,xs.connect(de.destination);let t=de.createOscillator(),e=de.createOscillator(),n=de.createBiquadFilter(),s=de.createGain(),r=de.createOscillator(),o=de.createGain();t.type="sawtooth",t.frequency.value=52,e.type="triangle",e.frequency.value=104,n.type="lowpass",n.frequency.value=260,s.gain.value=0,r.frequency.value=13,o.gain.value=.02,r.connect(o),o.connect(s.gain),t.connect(n),e.connect(n),n.connect(s),s.connect(xs),t.start(),e.start(),r.start(),ao={o1:t,o2:e,g:s,putt:r,pg:o}}function Qh(i,t){if(!de)return;let e=de.currentTime;ao.g.gain.setTargetAtTime(i?.075:0,e,.2),ao.pg.gain.setTargetAtTime(i?.025:0,e,.2),ao.o1.frequency.setTargetAtTime(50+t*16,e,.12),ao.o2.frequency.setTargetAtTime(100+t*32,e,.12),ao.putt.frequency.setTargetAtTime(12+t*5,e,.12)}function Ie(i,t,e,n,s="sine",r=1){if(!de)return;let o=de.currentTime+t,a=de.createOscillator(),l=de.createGain();a.type=s,a.frequency.setValueAtTime(i,o),r!==1&&a.frequency.exponentialRampToValueAtTime(i*r,o+e),l.gain.setValueAtTime(1e-4,o),l.gain.exponentialRampToValueAtTime(n,o+.008),l.gain.exponentialRampToValueAtTime(1e-4,o+e),a.connect(l),l.connect(xs),a.start(o),a.stop(o+e+.02)}var Ey=[523,587,659,784,880,1047,1175,1319,1568,1760],Zc=i=>{let t=Ey[i%10];Ie(t,0,.12,.3,"triangle"),Ie(t*1.5,.07,.35,.28,"triangle"),Ie(t*3,.07,.25,.06)},Hs=()=>Ie(260,0,.12,.16,"sine",2.2),Ti=()=>Ie(150,0,.12,.2,"sine",.6),Vs=()=>{Ie(420,0,.09,.3,"triangle",1.5),Ie(840,.06,.16,.2,"triangle")},Gs=()=>[523,659,784,1047,784,1047,1319].forEach((i,t)=>{Ie(i,.18+t*.1,t===6?.6:.16,.24,"triangle"),Ie(i/2,.18+t*.1,.16,.12,"square")}),Bp=i=>{de&&(i?de.suspend():de.resume())},Yc,mr,jh=()=>{if(!Yc){Yc=de.createBuffer(1,de.sampleRate,de.sampleRate);let t=Yc.getChannelData(0);for(let e=0;e<t.length;e++)t[e]=Math.random()*2-1}let i=de.createBufferSource();return i.buffer=Yc,i.loop=!0,i};function Ma(i){if(!(!de||!mr&&i<.01)){if(!mr){let t=jh(),e=de.createBiquadFilter(),n=de.createBiquadFilter(),s=de.createGain();n.type="highpass",n.frequency.value=700,e.type="lowpass",e.frequency.value=4200,s.gain.value=0,t.connect(n),n.connect(e),e.connect(s),s.connect(xs),t.start(),mr={g:s,v:0}}Math.abs(i-mr.v)<.02&&(i>0||mr.v===0)||(mr.v=i,mr.g.gain.setTargetAtTime(i*.13,de.currentTime,.25))}}function zp(i=1){if(!de)return;let t=de.currentTime,e=jh(),n=de.createBiquadFilter(),s=de.createGain();e.playbackRate.value=.5,n.type="lowpass",n.frequency.setValueAtTime(260,t),n.frequency.exponentialRampToValueAtTime(90,t+3),s.gain.setValueAtTime(1e-4,t),[[.18,.75],[.42,.4],[.75,.62],[1.15,.3],[1.5,.42],[2.2,.14],[3.3,1e-4]].forEach(([r,o])=>s.gain.exponentialRampToValueAtTime(Math.max(1e-4,o*i),t+r)),e.connect(n),n.connect(s),s.connect(xs),e.start(t,Math.random()*.5),e.stop(t+3.4)}function Zi(i,t,e,n,s,r=1){if(!de)return;let o=de.currentTime+i,a=jh(),l=de.createBiquadFilter(),c=de.createGain();l.type="bandpass",l.Q.value=r,l.frequency.setValueAtTime(n,o),l.frequency.exponentialRampToValueAtTime(s,o+t),c.gain.setValueAtTime(1e-4,o),c.gain.exponentialRampToValueAtTime(e,o+.015),c.gain.exponentialRampToValueAtTime(1e-4,o+t),a.connect(l),l.connect(c),c.connect(xs),a.start(o,Math.random()*.5),a.stop(o+t+.02)}var kp=()=>{Zi(0,.7,.5,1800,500,.7),Zi(.08,.5,.25,3500,1200,.8)},td=()=>{Ie(150,0,.55,.3,"sawtooth",.7),Ie(226,.02,.5,.14,"triangle",.7)},Hp=()=>{Zi(0,.12,.7,900,300,2),Ie(120,0,.14,.4,"triangle",.5),Zi(.14,.08,.4,700,300,2)},Vp=()=>{for(let i=0;i<4;i++)Zi(.45+i*.32,.12,.35,650,350,2)},ed=()=>{for(let i=0;i<6;i++)Zi(i*.07,.07,.35,i%2?2600:1700,i%2?1800:2600,5)},co=()=>{Zi(0,.25,.4,400,1500,3),Ie(180,.02,.2,.35,"sine",2.6),Ie(520,.2,.12,.25,"triangle",1.5)},Sa=()=>{Ie(440,0,.16,.22,"triangle",.8),Ie(330,.15,.3,.22,"triangle",.7)},Gp=i=>{for(let t=0;t<i;t++)Ie(1500+t*379%900,.06+t*.07,.14,.12,"triangle")},$c=i=>{for(let t=0;t<i;t++)Ie(1100-t*60,t*.11,.12,.2,"triangle");Ie(1320,i*.11+.05,.4,.25,"triangle"),Ie(1980,i*.11+.05,.35,.12)},Wp=()=>{Ie(190,0,.6,.12,"sawtooth",1.7),Zi(0,.5,.12,500,900,6)},Jc=()=>[1047,1319,1568,2093,2637,3136].forEach((i,t)=>Ie(i,.35+t*.07,.5,.13)),Xp=()=>{Ie(300,0,1.1,.25,"triangle",4),Ie(303,0,1.1,.15,"sine",4)},qp=i=>{Ie(i?74:86,0,.13,.42,"sine",.55),Zi(0,.06,.1,420,200,1)},Yp=()=>{for(let i=0;i<11;i++)Ie(170+i*9,i*.085,.07,.1+i*.018,"triangle",.7)},Zp=()=>{Zi(0,.18,.5,700,2600,1.5),[784,988,1175,1568,1976,2349].forEach((i,t)=>Ie(i,.04+t*.055,.5,.15,"triangle"))},ks;function ba(i){if(!(!de||!ks&&i<.02)){if(!ks){let t=de.createOscillator(),e=de.createOscillator(),n=de.createGain(),s=de.createBiquadFilter(),r=de.createGain();t.type="sawtooth",t.frequency.value=128,e.frequency.value=7,n.gain.value=9,e.connect(n),n.connect(t.frequency),s.type="lowpass",s.frequency.value=620,r.gain.value=0,t.connect(s),s.connect(r),r.connect(xs),t.start(),e.start(),ks={o:t,g:r,v:0}}Math.abs(i-ks.v)<.015&&(i>0||ks.v===0)||(ks.v=i,ks.g.gain.setTargetAtTime(i*.075,de.currentTime,.08),ks.o.frequency.setTargetAtTime(118+i*52,de.currentTime,.1))}}var $p=()=>{Ie(190,0,.5,.16,"sawtooth",1.9),Ie(196,.02,.5,.12,"triangle",1.9)},nd=()=>[620,740,660,800,700,900].forEach((i,t)=>Ie(i,.18+t*.075,.09,.14,"triangle",1.25)),id=()=>{Ie(120,0,.4,.26,"sawtooth",1.8),Ie(300,.3,.22,.2,"triangle",.6),Ie(180,.46,.25,.22,"triangle",1.7)},Jp=()=>Ie(900,0,.75,.2,"triangle",.3),uo=()=>{Ie(210,0,.32,.3,"triangle",2.4),Ie(330,.16,.22,.2,"sine",1.7)};var{min:Ty,max:Ai,abs:ho,sin:We,cos:Kp,exp:rd,floor:Qp,atan2:Ay,PI:Fn}=Math,$i=(i,t,e)=>i<t?t:i>e?e:i,fo=(i,t,e)=>i+(t-i)*e,sd=(i,t)=>1-rd(-i*t),Ws=i=>(i=$i(i,0,1),i*i*(3-2*i)),gr=(i=0,t=0,e=0)=>new j(i,t,e);function jp({scene:i,M:t,blob:e,G:n,act:s,X:r,Z:o,seen:a,camera:l}){let c=new se;i.add(c);let p=ee({lump:.55,freq:.45,round:!0}),m=ee({lump:.4,freq:.6,round:!0}),h=(Ct,wt,Vt)=>{let Pt=new Jt(Ct,wt);return Pt.frustumCulled=!1,Vt.add(Pt),Pt},g=new wn(1,1);g.rotateX(-Fn/2);let _=Ct=>{let wt=h(g,Rn(e,Ct),c);return wt.renderOrder=-3,wt.position.y=.07,wt},M=1.3,f=4.5,u=new se;u.rotation.order="YXZ",u.scale.setScalar(M),c.add(u),h(be(t.beeBody),p,u);let b=be(t.beeWing),P=[0,1].map(Ct=>{let wt=h(b,m,u);return wt.position.set(Ct?-.42:.42,.74,0),wt}),R=_(.95),T=gr(),S=gr(),d=gr(),x=gr(),I=gr(),C=null;function B(Ct,wt){let Vt=n.mode==="title",Pt=Vt?ya[0]:ya.find(y=>n.run<y.at+30);if(u.visible=R.visible=!!Pt&&(Vt||Pt.at-n.run<a()),!u.visible)return C=null,0;(!C||C.b!==Pt)&&(C={b:Pt,lock:null,how:null,t:0,said:!1},T.set(r(Pt.at)+Pt.side*7,5,o(Pt.at+1))),d.copy(T);let ne=Pt.side,$t=Pt.at-n.run,pe=($t-f)/Ai(n.speed,4),Yt=3.5,xe=Fn,H=0,Me=0;if(Vt)x.set(.64+.03*We(wt*.7),.36+.05*We(wt*1.9),.5).unproject(l).sub(l.position).normalize().multiplyScalar(17).add(l.position),x.distanceTo(T)>8&&T.copy(x),Yt=7,xe=Ay(T.x-l.position.x,T.z-l.position.z)+.35*We(wt*.8),H=.14*We(wt*2.6);else if(C.how){let y=C.t+=Ct;if(C.how==="hit"&&y<1.9){let v=Ws(y/.7),N=n.run+f+.2+8.3*v;x.set(r(N)+fo(C.lock,n.o*.4+3.4*We(y*4.4),v),2+2.8*Ws(y/.45)+.6*v*We(y*8),o(N+1.5*v*Kp(y*4.4))),Yt=60,H=.55*We(y*4.4+1.5)}else if(C.how==="miss"&&y<.8){let v=C.lock-n.o;x.set(r(Pt.at)+C.lock+(v<0?-1:1)*Ai(0,2.75-ho(v)),1.15,o(Pt.at)),Yt=14,xe=Fn+y*9,H=.4*We(y*20)}else x.set(r(Ai(Pt.at,n.run+16))+ne*26,15,o(Ai(Pt.at,n.run+16))),Yt=1.7,xe=ne>0?-Fn/2:Fn/2}else if(n.riding){let y=Ws((26-$t)/14);x.set(r(Pt.at)+ne*fo(6.6,4.6,y)+.6*We(wt*3),5+.5*y+.4*We(wt*2.3),o(Pt.at+1)),H=.3*y*We(wt*7)}else if(pe>2.5)x.set(r(Pt.at)+ne*(6.4+.9*We(wt*.9)),5+.45*We(wt*2),o(Pt.at+1));else if(pe>.95){C.said||(C.said=!0,$p());let y=Ws((2.5-pe)/.9);x.set(r(Pt.at)+fo(ne*6.4,n.o*.7+ne*1.6,y),5.2+1.7*y+.25*We(wt*9),o(Pt.at+1)),Yt=5,H=.28*y*We(wt*13),Me=-.25*y}else{C.lock===null&&(C.lock=$i(n.o+n.vo*.12,-6.5,6.5),I.copy(T),I.z-=o(Pt.at));let y=$i((.95-pe)/.95,0,1),v=y*y*(2.2-1.2*y);if(x.set(fo(I.x,r(Pt.at)+C.lock,Ws(y*1.15)),fo(I.y,2,v),o(Pt.at)+fo(I.z,0,y)),Yt=60,Me=-.75*We(Ty(1,y*1.2)*Fn),$t<f+.1){let N=ho(n.o-C.lock)<2.3?"hit":"miss";C.how=N,C.t=0,N==="hit"?(s.spill(),s.hop(3),n.shock=.9,s.slow(8,.4),s.count("bee")):(s.puffs(x.set(r(Pt.at)+C.lock,.3,o(Pt.at)),7),Ti(),s.count("beemiss")),x.copy(T)}}T.lerp(x,sd(Yt,Ct));let me=$i((T.x-d.x)/Ai(Ct,.001)*.05,-.6,.6);u.position.copy(T);let le=(xe-u.rotation.y)%(2*Fn);le>Fn&&(le-=2*Fn),le<-Fn&&(le+=2*Fn);let At=sd(8,Ct);u.rotation.y+=le*At,u.rotation.z+=(H+me-u.rotation.z)*At,u.rotation.x+=(Me-u.rotation.x)*At;let w=.3+.62*We(wt*47);P[0].rotation.z=w,P[1].rotation.z=Fn-w;let Ot=T.y/ln[1],X=$i(4.4-T.y*.3,1.6,3.8);return R.position.x=T.x-ln[0]*Ot*.5,R.position.z=T.z-ln[2]*Ot*.5,R.scale.set(X,1,X),Vt?0:$i(1.15-ho($t)/34,0,1)*(C.lock!==null&&!C.how?1.4:1)}let z=8,D=1.16,F=1.12,Y=new se;c.add(Y);let $=["#f58cc2","#a67be2","#5ea9ee"].map(Ct=>be(pr(t.grubSeg,"grub",Ct))),U=h(be(pr(t.grubHead,"grub","#f58cc2")),m,Y),J=(Ct,wt,Vt)=>{let Pt=new Mi(Ct,wt,Vt);return Pt.frustumCulled=!1,Y.add(Pt),Pt};U.rotation.order="YXZ";let Z=$.map(Ct=>J(Ct,m,3)),W=J(g,Rn(e,.8),z+1),K=Array.from({length:z+1},(Ct,wt)=>({row:wt?Z[wt%3]:null,at:Qp((wt-1)/3),sq:0,v:0,x:0,y:0})),ot=new Ne,dt=new on,k=gr(),ht=gr(0,1,0);W.renderOrder=-3,Z.forEach((Ct,wt)=>{Ct.count=K.filter(Vt=>Vt.row===Ct).length});let ct=null,pt=.7;function St(Ct,wt){let Vt=n.mode==="title",Pt=Vt?null:fr.find(X=>n.run<X.at+24);if(Y.visible=!!Pt&&Pt.at-n.run<a(),!Y.visible){ct=null;return}if(!ct||ct.g!==Pt){ct={g:Pt,o:-8.5,over:null,t:0,shy:0};for(let X of K)X.sq=X.v=0}let ne=Pt.dir,$t=n.run-Pt.at,pe=-$t/Ai(n.speed,4),Yt=fr.indexOf(Pt),xe=0;$t<-9?xe=$i((pt-ct.o)/Ai(pe-.7,.15),0,2.4):$t>8&&(xe=1.6),ct.o+=xe*Ct,ct.over===null&&$t>-4.6&&(ct.over=!n.riding&&ne*n.o<ct.o+2,ct.over||s.count("dodge")),ct.over&&ct.t===0?$t<-2.2?(n.y=Ai(n.y,.75*Ws(($t+4.6)/2.4)),n.vy=0,n.nose=.42):(ct.t=.001,n.y=Ai(n.y,.75),n.vy=6.6,n.nose=0,s.party(1.1),uo(),nd(),s.count("bounce")):ct.t>0&&(ct.t+=Ct);let H=ct.over===!1&&$t>-8&&$t<5?Ai(0,ct.o+2.1-ne*n.o):0;ct.shy+=(H-ct.shy)*sd(14,Ct);let Me=wt*5.2,me=$i(xe,0,1),le=ct.t>0?rd(-ct.t*1.6):0,At=o(Pt.at),w=r(Pt.at);K.forEach((X,y)=>{let v=ct.o-ct.shy*rd(-y*.5)-(y?1.36+(y-1)*D:0)-.1*We(Me-y*.8)*me,N=w+ne*v,st=ct.over&&$t>-3.4&&$t<2.8&&ho(ne*v-n.o)<1.7?.42*Ws(($t+3.4)/1.6):0;X.v+=((st-X.sq)*260-X.v*11)*Ct,X.sq+=X.v*Ct;let et=$i(X.sq,-.25,.5),yt=At+.45*We(y*.75+.6)*(y?1:0),q=.16*Ai(0,We(Me-y*.8))*me+le*.3*ho(We(ct.t*13-y*.7));X.x=N,X.y=q,k.set(F*(1+et*.55),F*(1-et),F*(1+et*.55)),X.row?X.row.setMatrixAt(X.at,ot.compose(S.set(N,q,yt),dt.setFromAxisAngle(ht,-ne*Fn/2),k)):(U.position.set(N,q,yt),U.scale.copy(k)),W.setMatrixAt(y,ot.compose(S.set(N-.35,.07,yt-.2),dt.identity(),k.set(y?2.5:2.9,1,y?2.4:2.8)))});for(let X of[...Z,W])X.instanceMatrix.needsUpdate=!0;let Ot=Ws(($t+24)/12)*($t<6?1:0);U.rotation.y=-ne*Fn/2*(1-Ot)+-ne*Fn*.92*Ot,U.rotation.x=.1*We(wt*2.3)*me,U.rotation.z=le*.25*We(ct.t*12),!(!n.riding||$t<-3||$t>3||ct.t)&&(ct.t=.001,nd())}let at=58,mt=["#f58cc2","#5ea9ee","#ffb04a"].map(Ct=>be(pr(t.flutter,"flutter",Ct))),ft=be(t.flutterBody),Ut=[0,1,2].map(Ct=>{let wt=new se,Vt=[0,1].map(()=>h(mt[Ct%3],m,wt));return h(ft,m,wt),wt.rotation.order="YXZ",c.add(wt),Vt[0].position.x=.05,Vt[1].position.x=-.05,{g:wt,w:Vt,shade:_(.6)}}),jt=(Ct,wt)=>{let Vt=We(Ct*91.7+wt*47.3)*9301.7;return Vt-Qp(Vt)};function Xt(Ct,wt){let Vt=n.mode==="title"?130:8,Pt=Math.ceil((n.s-Vt)/at),ne=ge.uWet.value>0;Ut.forEach(($t,pe)=>{let Yt=Pt+((pe-Pt)%3+3)%3,xe=(Yt%11+11)%11,H=Yt*at;if($t.g.visible=$t.shade.visible=!ne&&H-n.s<a(),!$t.g.visible)return;let Me=wt*.7+xe*2,me=Yt%2?1:-1,le=Pe(H)+me*(8.6+1.2*jt(xe,1))+1.7*We(Me),At=3.4+1.6*jt(xe,2)+.7*We(Me*2.1)+.12*We(wt*15+pe),w=-H+1.7*Kp(Me*.8),Ot=.95*ho(We(wt*8.5+pe*1.3))+.12;$t.g.position.set(le,At,w),$t.g.rotation.set(.5,Me*.6+xe,.2*We(Me)),$t.g.scale.setScalar(1.15),$t.w[0].rotation.z=Ot,$t.w[1].rotation.z=Fn-Ot,$t.shade.position.set(le-ln[0]*At*.6,.07,w-ln[2]*At*.6),$t.shade.scale.set(1.5,1,1.5)})}return{root:c,step(Ct,wt){let Vt=B(Ct,wt);St(Ct,wt),Xt(Ct,wt),ba(Vt)},fresh(){C=ct=null,ba(0)},drift(Ct){return fr.forEach((wt,Vt)=>{let Pt=wt.at-n.run;Pt<34&&Pt>-5&&(Ct=n.plan.grub===Vt?$i(Ct,-1,0)*wt.dir:wt.dir*5.6)}),ya.forEach((wt,Vt)=>{let Pt=wt.at-n.run;Pt<24&&Pt>-3&&(Ct=n.plan.bee===Vt?0:C&&C.lock!==null?C.lock>0?-3.8:3.8:wt.side*1.2)}),Ct},showAll(Ct){for(let wt of c.children)wt.visible=Ct},test:{get fly(){return C},get walk(){return ct},bee:u,parts:K,p:T}}}var On=Ee*2+ma,_r=[{at:dr,side:-1},{at:dr+Ee,side:1}],go=[{at:Wn,sharks:1},{at:Wn+Ee,sharks:2}],mo=[{at:oo},{at:oo+Ee}],Ry=["hatBush","hatCap","hatPink"],Cy=2,od=i=>i.place?[]:go,tm=On-8.5,Kc=1.7,em=1,Py=8.5,Ea=2.5,nm=5,{min:po,max:ti,abs:Ri,sin:_e,cos:Qc,exp:Iy,atan2:Ly,asin:Dy,floor:im,PI:Xn,random:Ji,sign:Ny}=Math,Pn=(i,t,e)=>i<t?t:i>e?e:i,xr=(i,t,e)=>i+(t-i)*e,_s=(i,t)=>1-Iy(-i*t),li=i=>(i=Pn(i,0,1),i*i*(3-2*i)),Ki=(i=0,t=0,e=0)=>new j(i,t,e),sm=[[_r[0],{..._r[0],at:dr-Ee}],[go[0],{...go[0],at:Wn-Ee}]],rm=(i,t,e)=>i<t&&i>-e,Ta=()=>ge.uMist.value?hr+12:290;function om({scene:i,M:t,geo:e,bigShadow:n,greenShadow:s,blob:r,G:o,ptr:a,camera:l,act:c}){let p=(X,y,v)=>{let N=new Jt(e[X]||(e[X]=be(t[X])),y);return N.frustumCulled=!1,v.add(N),N},m=(X,y=1,v=ha,N=n,st=2)=>{let et=v[X]*y,yt=new wn(et*2,et*2),q=Object.keys(v).indexOf(X),O=yt.attributes.uv;yt.rotateX(-Xn/2);for(let _t=0;_t<4;_t++)O.setXY(_t,(q%4+O.getX(_t))/4,(st-1-im(q/4)+O.getY(_t))/st);let it=new Jt(yt,Rn(N,.66));return it.position.y=.06,it.renderOrder=-4,it.frustumCulled=!1,i.add(it),it},h=X=>Pe(o.s+X-o.run),g=X=>-(o.s+X-o.run),_=ee({lump:.5,freq:.2,round:!0}),M=ee({lump:.4,freq:.6,round:!0}),f=(X,y,v,N,st,et,yt)=>{let q=new se,O=new se,it=[Ki(),Ki(),Ki(),Ki()];i.add(q),p(X,_,q),p(y,ee({lump:.5,freq:.2,round:!0,neck:it}),q),O.rotation.order="YXZ",O.scale.setScalar(et),q.add(O),p(v,M,O);let _t=p(N,M,O),gt=p("hatBush",M,O);return _t.position.set(...st),gt.visible=!1,{root:q,head:O,jaw:_t,snack:gt,bend:it,shades:yt}},u=m("snapPot",1,da,s,4),b=[f("dinoBody","dinoNeck","dinoHead","dinoJaw",[0,-.08,0],1,[m("dinoLeft"),m("dinoRight")]),f("snapPot","snapStalk","snapHead","snapJaw",[0,-.04,-.1],1.18,[u,u])],P=new wn(1,1);P.rotateX(-Xn/2);let R=new Jt(P,Rn(r,.85));R.renderOrder=-3,R.frustumCulled=!1,i.add(R);let T=Ki(),S=Ki(),d=Ki(),x=Ki(),I=Ki(),C=null;function B(X,y){let v=o.place===1,N=b[o.place],st=N.root,et=N.head,{jaw:yt,snack:q,bend:O}=N,it=b[1-o.place];it.root.visible=!1;for(let Gt of it.shades)Gt.visible=!1;let _t=o.mode==="title",gt=_t?sm[0].find(Gt=>rm(Gt.at-o.run,80,Ta())):_r.find(Gt=>o.run<Gt.at+34);if(st.visible=!!gt&&gt.at-o.run<Ta(),N.shades.forEach((Gt,Qe)=>{Gt.visible=st.visible&&(v||(gt.side<0?Qe===0:Qe===1))}),R.visible=st.visible,!st.visible){C=null;return}let L=gt.side,rt=h(gt.at)+L*10.6,vt=g(gt.at+2.6),bt=h(gt.at);(!C||C.d!==gt)&&(C={d:gt,t:99,how:null,lock:null},T.set(bt+L*6.5,7.2,g(gt.at-1)),q.visible=!1),st.position.set(rt,v?0:.06*_e(y*1.7),vt),st.rotation.y=_p[L>0?0:1],N.shades.forEach(Gt=>{Gt.position.x=rt,Gt.position.z=vt});let Et=(gt.at+1.3-o.run)/ti(o.speed,4);c.mateHead(I);let Rt=3,Wt=v?.16+.14*ti(0,_e(y*2.2)):.08+.05*_e(y*2),xt=v?.1*_e(y*1.6):0;if(S.set(bt+L*(6.2+.7*_e(y*.9)),7.1+.35*_e(y*1.3),g(gt.at-1)),d.copy(I),!_t&&o.riding){let Gt=li((26-(gt.at-o.run))/14)*li((o.run-gt.at+24)/6+1);Et<2.6&&!C.said&&(C.said=!0,(v?id:td)()),d.set(h(o.run+3)+o.o,4,g(o.run+3)),S.lerp(x.set(bt+L*ti(4.4,L*o.o+2.6),4.9+.25*_e(y*5),g(gt.at-1)),Gt),Rt=4.5,Wt+=.3*Gt*Ri(_e(y*6)),xt=.12*Gt*_e(y*7)}else if(!_t&&!C.how){let Gt=Qe=>L*Pn(L*Qe,0,4.5);if(Et<2.7&&Et>.72)C.said||(C.said=!0,(v?id:td)()),S.set(bt+Gt(o.o)+L*.5,5.3+.2*_e(y*6),g(gt.at-.6)),Rt=4.5,Wt=.35+.15*_e(y*7);else if(Et<=.72){C.lock===null&&(C.lock=Gt(o.o+o.vo*.12),C.rear=0),C.rear+=X,Wt=.85;let Qe=Ri(o.o-C.lock),En=Qe<1.3?"hit":Qe<2.9?"hat":"miss";Et>.42?(S.set(bt+C.lock+L*.8,6.4,g(gt.at-.2)),Rt=9):(Rt=13,Et>.14||En==="miss"?S.set(bt+C.lock,En==="miss"?1.9:4.6,g(gt.at)-.5):(S.copy(I),S.x+=L*.5,S.y+=En==="hat"?1.75:2,S.z-=.7),d.set(S.x,S.y-3,S.z+1.2)),Et<=0&&z(gt,En==="hat"&&!o.hat?"miss":En)}}if(C.how){C.t+=X;let Gt=C.t;if(C.how==="hat"&&Gt<2.3){S.set(bt+L*xr(1.5,3.2,li(Gt)),xr(4.2,5.4,li(Gt*1.4)),g(po(gt.at+5.5,o.run+1.5+Gt*1.6))),Rt=6,d.copy(l.position),Wt=Gt<.35?.1:.25+.25*_e(Gt*20),xt=.12*_e(Gt*10);let Qe=Gt<1.6?1-im(ti(0,Gt-.4)/.32)*.16:ti(0,1-(Gt-1.6)*5);q.visible=Qe>.02,q.scale.setScalar(ti(Qe,.01));let En=-1.15+.2*_e(Gt*20),ws=.8*Qe;q.position.set(0,-.2-ws*Qc(En),-1.75-.35*Qe-ws*_e(En)),q.rotation.set(En,0,0)}else C.how==="miss"&&Gt<1.2?(S.set(bt+C.lock+L*.4*li(Gt*2),Gt<.45?1.8:3.4,g(gt.at)-.5),Rt=8,d.set(S.x,Gt<.45?-1.5:1.5,S.z+2),xt=Gt>.45?.5*_e(Gt*24):0,Wt=.05+(Gt>.45?.2:0)):C.how==="hit"&&Gt<1.2?(S.set(bt+L*3,5.6,g(gt.at+2)),Rt=7,Wt=.2+.2*Ri(_e(Gt*14))):q.visible=!1}T.lerp(S,_s(Rt,X)),T.y=ti(T.y,.7),st.updateMatrixWorld(),x.copy(T),st.worldToLocal(x),et.position.copy(x);let Kt=x.x,kt=x.y,It=x.z;x.copy(d),st.worldToLocal(x),x.x-=Kt,x.y-=kt,x.z-=It,x.normalize();let Qt=Pn(Ly(-x.x,-x.z),-1.5,1.5)*.8,Le=Pn(Dy(Pn(x.y,-1,1)),-1.2,.4),un=_s(10,X);et.rotation.y+=(Qt+xt-et.rotation.y)*un,et.rotation.x+=(Le-et.rotation.x)*un,et.rotation.z=xt*.6,yt.rotation.x+=(-Wt-yt.rotation.x)*_s(22,X),O[0].set(0,v?2.7:3.55,v?0:.1),O[3].set(Kt,kt,It);let ii=et.rotation.y,di=et.rotation.x;O[2].set(Kt+_e(ii)*2.2*Qc(di),kt+ti(.5,-_e(di)*2.4+.5),It+Qc(ii)*2.2*Qc(di)),v?O[1].set(Kt*.05+.35*_e(y*1.3),7.2,It*.05):O[1].set(Kt*.12,ti(6.6,xr(6.6,kt+.6,.35)),-2.9);let Ss=T.y/ln[1]*.6,bs=Pn(3.8-T.y*.2,1.8,3.6);R.position.set(T.x-ln[0]*Ss,.07,T.z-ln[2]*Ss),R.scale.set(bs,1,bs)}function z(X,y){C.how=y,C.t=0,Hp(),y==="hat"?(b[o.place].snack.geometry=e[o.hat],o.hat=null,o.lost=!0,o.shock=2,c.slow(2.6,1.9),Vp(),c.count("hat")):y==="hit"?(c.hop(5),o.shock=1.2,c.slow(6,.7),c.spill(),c.count("hit")):(c.puffs(x.set(h(X.at)+C.lock,.3,g(X.at)),9),Ti(),c.count("miss"))}let D=-3.4,F=ee({lump:.6,freq:.5,round:!0}),Y=ee({lump:.5,freq:.35,round:!0}),$=[0,1].map(()=>{let X=new se;p("shark",Y,X),i.add(X);let y=p("foam",F,i);return X.rotation.order="YXZ",{g:X,f:y,o:4,dir:1,y:D,vy:0,v:0,turn:-Xn/2,pitch:0,froth:0,duck:null,duckT:0}}),U=2.25,J=1.75,Z=.02,W=-.16,K=null,ot=new Set;function dt(X,y){if(o.place){for(let q of $)q.g.visible&&(q.g.visible=q.f.visible=!1,q.y=D,q.vy=q.froth=q.pitch=0,q.duck=null);return!1}let v=o.mode==="title",N=v?sm[1].find(q=>rm(q.at-o.run,100,170)):go.find(q=>o.run<q.at+26),st=go.indexOf(N),et=N&&N.at-o.run<100,yt=!1;if($.forEach((q,O)=>{if(q.g.visible=!!et&&O<N.sharks,q.f.visible=q.g.visible,!q.g.visible){q.y=D,q.vy=q.froth=q.pitch=0,q.duck=null;return}let it=N.sharks>1?O?1.7:-5.6:-5.2,_t=N.sharks>1?O?5.6:-1.7:5.2,gt=N.at-o.run,L=K&&K.k===q,rt=xr(it,_t,.5+.5*_e(y*.8+O*2.2)),vt=3.4;gt<-3&&(rt=Pn(rt,it,_t)),!v&&gt<40&&gt>-1&&(o.mode==="collect"?rt=o.plan.cut===st&&O===0?Pn(o.o,it,_t):N.sharks>1?O?_t:it:o.dodge>0?it+1:_t-1:(rt=Pn(o.o,it,_t),vt=N.sharks>1?2:2.4));let bt=Pn((rt-q.o)*3,-vt,vt);q.v+=(bt-q.v)*_s(5,X),L||(q.o+=q.v*X),Ri(q.v)>.7&&(q.dir=Ny(q.v)),!v&&!q.duck&&gt>-2&&(gt<9||(gt-2.6)/ti(o.speed,4)<1.15)?(q.duck=N,q.duckT=0):q.duck&&(q.duck!==N||gt<-12)&&(q.duck=null);let Et=N.at,Rt=0,Wt=q.y;if(L){let Le=K.t;Rt=li((Le-.12)/.6)*(1-li((Le-1.6)/.55)),q.y=xr(D,W+.05*_e(Le*21),Rt),q.vy=0,Et=o.run+Z,q.dir=1,q.turn=-Xn/2,q.v=0,q.o=o.o-.2+.45*Rt*_e(Le*10.5)}else{let Le=q.duckT;q.duck&&(q.duckT+=X);let un=q.duck?Le<.18?-.6:D:-1.45+.65*_e(y*3.2+O*2.6);q.vy+=((un-q.y)*42-13*q.vy)*X,q.y+=q.vy*X}let xt=-2.75,Kt=h(Et)+q.o;(Wt-xt)*(q.y-xt)<0&&c.drops(x.set(Kt,.2,g(Et)),9,2.4),q.pitch+=(Pn((q.y-Wt)/ti(X,.001)*.1,-.55,.4)+Rt*(.07+.045*_e(K?K.t*10.5+1.2:0))-q.pitch)*_s(9,X);let kt=q.dir>0?-Xn/2:Xn/2;q.turn+=Pn((kt-q.turn)*6,-4.5,4.5)*X,q.g.position.set(Kt,q.y,g(Et)),q.g.rotation.set(q.pitch,q.turn+(L?0:.12*_e(y*7+O)),L?0:.08*_e(y*3.1));let It=L?Rt>.1?1:0:q.duck?q.duckT<.3?1.15:gt>4.5?.55:0:1;q.froth+=(It-q.froth)*_s(L?7:9,X);let Qt=q.froth;if(q.f.visible=Qt>.02,q.f.position.set(Kt,.06,g(Et)),q.f.rotation.y=q.turn,q.f.scale.set(Qt*(1+.08*_e(y*9)),Qt*(1+.25*_e(y*7+O)),Qt*(1+.05*_e(y*8+1))),q.drip=(q.drip||0)-X,q.drip<0&&q.y>-2.2&&(q.drip=.07,c.drops(x.set(Kt+(Ji()-.5)*1.4,.15,g(Et)+(Ji()-.5)*.5),1,1.6,!0)),!v&&!K&&!ot.has(st)&&o.run>=N.at-.25&&O===N.sharks-1){ot.add(st);let Le=$.slice(0,N.sharks).find(un=>Ri(un.o-o.o)<1.65);Le&&!o.riding?(K={k:Le,t:0},ed(),c.slow(1.3,2.4),o.shock=2.6,c.count("cut")):c.count("swim")}}),N&&Ri(N.at-o.run)<10&&(yt=!0),K){let q=K.t;K.t+=X;let O=K.t;for(let it of[.65,1.1,1.55])q<it&&O>=it&&ed();q<.7&&O>=.7&&c.spill(),q<U&&O>=U&&co(),o.gap=O<U?J*li((O-.02)/.3)+.03*_e(O*40):J*(1-li((O-U)/.16))-.14*_e(Pn((O-U-.16)/.3,0,1)*Xn),q<U+.16&&O>=U+.16&&(c.hop(3.6),c.drops(x.set(h(o.run)+o.o,.3,g(o.run)),14,4)),O>U+.6&&(K=null,o.gap=0)}return yt}let k=new se;i.add(k),p("stall",ee({lump:.45,freq:.4,round:!0}),k).scale.setScalar(em);let ht=m("stall",em),ct=Ry.map((X,y)=>{let v=p(X,M,k);return{n:X,m:v,up:0,x:(y-1)*1.42}}),pt=null,St=p("hatBush",M,i);St.visible=!1;function at(X,y){let v=mo.find(st=>o.run<st.at+30);if(k.visible=ht.visible=o.mode!=="title"&&!!v&&v.at-o.run<Ta(),!k.visible)return;k.position.set(h(v.at)+Py,0,g(v.at)),ht.position.x=k.position.x,ht.position.z=k.position.z,o.stage==="go"&&o.lost&&!pt&&v.at+1-o.run<.4&&v.at+1-o.run>-3&&(pt={q:v,t:0,pick:1,done:-1},o.stage="shop",document.body.classList.add("shop"),c.price(po(nm,o.count)));let N=pt&&pt.done<0;if(pt&&(pt.t+=X),N&&a.seen){let st=mt();st>=0&&(pt.pick=st)}if(ct.forEach((st,et)=>{let yt=N&&pt.pick===et;st.up+=((yt?1:0)-st.up)*_s(12,X),st.m.geometry=e[st.n],st.m.visible=!(pt&&pt.done>=0&&pt.pick===et),st.m.position.set(st.x,.91+st.up*(.3+.14*Ri(_e(y*5))),.12),st.m.rotation.set(-.16,Xn+xr(.2*_e(y+et),.55*_e(y*3),st.up),0)}),pt&&pt.done>=0){let st=pt.done;pt.done+=X;let et=Pn((pt.done-.35)/.7,0,1);c.mateHead(I,!0);let yt=ct[pt.pick];et<1?(St.visible=!0,x.set(k.position.x+yt.x,1.3,k.position.z+.12).lerp(I,li(et)),x.y+=_e(et*Xn)*2.6,St.position.copy(x),St.rotation.set(0,Xn+li(et)*Xn*5,0)):(St.visible=!1,o.hat||(o.hat=yt.n,o.lost=!1,c.party(1.4),Zc(6))),pt.done>1.9&&(pt=null,o.stage="go",document.body.classList.remove("shop"))}}let mt=()=>{let X=-1,y=.34;return ct.forEach((v,N)=>{v.m.getWorldPosition(x),x.y+=.62,x.project(l);let st=Math.hypot((x.x-a.x)*l.aspect,x.y-a.y);st<y&&(y=st,X=N)}),X},ft=new se,Ut=new se;i.add(ft),ft.scale.setScalar(Kc),ft.add(Ut),Ut.position.set(0,1.4,-1);let jt=p("chestBase",ee({lump:.45,freq:.5,round:!0}),ft);jt.geometry.computeBoundingBox();let Xt=jt.geometry.boundingBox.max.x*Kc,Ct=jt.geometry.boundingBox.max.z*Kc;p("chestLid",ee({lump:.45,freq:.5,round:!0}),Ut);let wt=m("chest",Kc),Vt=["#46a04a","#7dbb3c","#2f8a6b"],Pt=[["flowerPink","flowerPurple","flowerBlue"].map(X=>be(t[X])),Vt.map(X=>be(pr(t.jungleLeaf,"jungle",X)))],ne=9,$t=Pt[0].map(X=>{let y=new Mi(X,ee({lump:.4,freq:.8,glow:.05}),ne);return y.frustumCulled=!1,i.add(y),y}),pe=[],Yt={t:0,lid:0,vl:0,hopT:9},xe=new Ne,H=new on,Me=new oi,me=Ki();function le(X,y){for(let v=0;v<X;v++)pe.push({x:(Ji()-.5)*2.6,y:2.4,z:(Ji()-.5)*1.2,vx:(Ji()-.5)*8,vy:y+Ji()*4.5,vz:(Ji()-.35)*6,r:Ji()*6,w:(Ji()-.5)*9,k:.55+Ji()*.45,t:0});for(;pe.length>ne*3;)pe.shift()}function At(X,y){let v=o.mode!=="title"&&On-o.run<Ta();if(ft.visible=wt.visible=v,$t.forEach(O=>{O.visible=v&&pe.length>0}),!v)return;o.stage==="gone"&&c.travel();let N=h(On),st=g(On);Yt.t+=X,Yt.hopT+=X,o.stage==="go"&&o.run>=tm-.4&&(o.stage="chest",Yt.t=0,document.body.classList.add("chest"),Jc());let et=0,yt=0,q=0;if(o.stage==="chest"){let O=Yt.t%1.5;yt=O<.5?.45*_e(O/.5*Xn):0,q=O<.5?.05*_e(O*38):0,et=O<.5?.12*_e(O/.5*Xn):0}if(o.stage==="open"&&(et=1.95,Yt.t>1.7&&(o.stage="leap",Yt.t=0,Xp())),o.stage==="leap"&&(et=Yt.t>Ea+.05?0:1.95,Yt.t>Ea*.6&&!Yt.stuck&&(Yt.stuck=!0,co(),c.party(.9)),Yt.t>Ea+.05&&!Yt.shut&&(Yt.shut=!0,Yt.hopT=0,Ti(),Jc(),le(12,5)),Yt.t>Ea+1.4)){if(o.place<Cy-1){o.stage="gone";return}o.stage="end",document.body.classList.remove("chest"),document.body.classList.add("end"),Gs()}Yt.hopT<.45&&(yt=.7*_e(Yt.hopT/.45*Xn),q=.07*_e(Yt.hopT*40)),Yt.vl+=((et-Yt.lid)*160-Yt.vl*13)*X,Yt.lid=ti(0,Yt.lid+Yt.vl*X),Ut.rotation.x=-Yt.lid,ft.position.set(N,yt,st),ft.rotation.z=q,wt.position.x=N,wt.position.z=st,pe.forEach(O=>{O.t+=X;let it=.16;(O.y>it||O.vy>0)&&(O.vy-=12*X,O.x+=O.vx*X,O.y+=O.vy*X,O.z+=O.vz*X,O.r+=O.w*X,O.y<it&&(O.y=it,O.vy=O.vy<-3?-O.vy*.35:0,O.vx*=.5,O.vz*=.5,O.vy||(O.vx=O.vz=0)))}),pe.forEach((O,it)=>{if(O.vy>0)return;let _t=.8*O.k,gt=_s(7,X);for(let vt=0;vt<it;vt++){let bt=pe[vt];if(bt.vy>0)continue;let Et=O.x-bt.x,Rt=O.z-bt.z,Wt=_t+.8*bt.k,xt=Math.hypot(Et,Rt)||.01;if(xt>=Wt)continue;let Kt=(Wt-xt)/xt*.5*gt;Et=(Et||.01)*Kt,Rt*=Kt,O.x+=Et,O.z+=Rt,bt.x-=Et,bt.z-=Rt}let L=Xt+_t-Ri(O.x),rt=Ct+_t-Ri(O.z);L>0&&rt>0&&(L<rt?O.x+=(O.x<0?-L:L)*gt*1.6:O.z+=(O.z<0?-rt:rt)*gt*1.6)}),$t.forEach((O,it)=>{for(let _t=0;_t<ne;_t++){let gt=pe[_t*3+it];if(!gt)xe.makeScale(0,0,0);else{let L=gt.y<=.17?1:0;gt.flat=(gt.flat||0)+(L-(gt.flat||0))*_s(8,X),xe.compose(x.set(N+gt.x,gt.y,st+gt.z),H.setFromEuler(Me.set(-1.35*gt.flat,0,gt.r)),me.setScalar(gt.k*po(1,gt.t*6)))}O.setMatrixAt(_t,xe)}O.instanceMatrix.needsUpdate=!0})}let w=jp({scene:i,M:t,blob:r,G:o,act:c,X:h,Z:g,seen:Ta,camera:l});function Ot(X){if(o.stage==="shop"&&pt&&pt.done<0&&pt.t>.5){if(X){let v=mt();if(v<0)return!0;pt.pick=v}let y=po(nm,o.count);return pt.done=0,St.geometry=e[ct[pt.pick].n],c.pay(y,x.set(k.position.x,2.4,k.position.z)),$c(y),c.price(0),!0}return o.stage==="chest"&&Yt.t>.4?(o.stage="open",Yt.t=0,Yt.vl=6,Wp(),Jc(),Gs(),le(ne*3,6),c.burst(x.set(h(On),2.6,g(On)),26,6),c.party(2),!0):o.stage!=="go"}return{press:Ot,skipShop(){pt&&pt.done<0&&(pt=null,o.stage="go",document.body.classList.remove("shop"),c.price(0))},pick(X){pt&&pt.done<0&&(a.seen=!1,pt.pick=Pn(pt.pick+X,0,2),Hs())},fresh(){$t.forEach((X,y)=>{X.geometry=Pt[o.place][y]}),w.root.visible=o.place===1,w.fresh(),C=null,K=null,ot.clear(),pt=null,St.visible=b[0].snack.visible=b[1].snack.visible=!1,pe.length=0,Yt={t:0,lid:0,vl:0,hopT:9};for(let X of $)X.o=4,X.y=D,X.v=X.vy=X.froth=X.pitch=0,X.duck=null;o.gap=0},speed(X){if(o.stage!=="go")return 0;let y=v=>{let N=v-o.run;N>-3&&(X=po(X,ti(N*1.5,.8)))};if(o.lost)for(let v of mo)o.run<v.at+1.5&&y(v.at+1.2);return o.run>On-60&&y(tm+.2),X},edge(X){let y=8.8,v=(N,st,et)=>{let yt=Ri(N-o.run)-st;yt<28&&(y=po(y,xr(et,8.8,li(Pn(yt/28,0,1)))))};for(let N of mo)X>0&&v(N.at,5,5);for(let N of _r)N.side===X&&v(N.at,9,7.2);for(let N of od(o))v(N.at,9,7.2);return y},drift(X){if(o.run>On-45)return 0;if(o.lost){for(let y of mo)if(Ri(y.at-6-o.run)<16)return 3.3}return o.mode!=="collect"?X:(_r.forEach((y,v)=>{y.at-o.run<36&&o.run<y.at+3&&(X=-y.side*(o.plan.hat===v?2:3.5))}),o.place?w.drift(X):(go.forEach((y,v)=>{let N=y.at-o.run;N<40&&N>-4&&(N>38&&(o.dodge=$[0].o>0?-1:1),X=o.plan.cut===v?$[0].o:y.sharks>1?0:3.3*o.dodge)}),X))},get lookAtStall(){return!!pt},get friend(){return b[o.place].root.visible&&T.z<g(o.run-6)?T:null},get cutting(){return!!K},coinAt(X){if(!o.place)return 0;let y=fr.find(v=>X>v.at-26&&X<v.at+9);return y?y.dir*4.4:0},step(X,y){B(X,y),o.place&&w.step(X,y);let v=dt(X,y);return at(X,y),At(X,y),v},leap(){return o.stage==="leap"?Pn(Yt.t/Ea,0,1):o.stage==="end"||o.stage==="gone"?1:-1},camera(X,y){if(pt)return X.set(h(pt.q.at)+5.9,3.1,g(pt.q.at)+7.6),y.set(h(pt.q.at)+6.5,1.95,g(pt.q.at)),!0;if(K&&K.t<U+.15)return X.set(h(o.run)+o.o+8.2,4.2,g(o.run)+6.2),y.set(h(o.run)+o.o-.3,1.2,g(o.run)+.2),!0;if(o.stage!=="go"&&o.stage!=="shop"){let v=h(On),N=g(On);return X.set(v+9.6,5,N+16.2),y.set(v-1.2,o.stage==="end"?4.2:2.3,N+3),!0}return!1},hint(X){return o.stage==="chest"&&Yt.t>1?(X.set(h(On)+.4,1.2,g(On)+1.6),!0):pt&&pt.done<0&&pt.t>2.5&&!a.seen?(ct[pt.pick].m.getWorldPosition(X),X.y+=.4,!0):!1},showAll(X){w.showAll(X),X&&(w.root.visible=!0);for(let y of[R,...b.flatMap(v=>[v.root,v.snack,...v.shades]),...$.flatMap(v=>[v.g,v.f]),k,ht,St,ft,wt,...$t])y.visible=X;X&&pe.push({x:0,y:1,z:0,vx:0,vy:0,vz:0,r:0,w:0,k:1,t:1})},test:{sharks:$,critters:w,get bite(){return C},get shop(){return pt},get chest(){return Yt},petals:pe,hats:ct}}}var vo=["#f3b48e","#fbd3b6","#dc9c70","#bb7a4b","#8d5836","#633f29"],vr=["#5d3520","#2b2226","#ecbd55","#cf6a2f","#9a6533","#e9e2d8","#f27fb2","#5a8fe0","#8d5fd0"],Mr=[null,"#ea3a2c","#f58a1f","#f7c325","#5fb04a","#1fa39b","#3f86dd","#8a5fd0","#f27fb2","#3a3446","#f4eee4"],vs={none:{},bush:{m:"hatBush",over:"top",dye:{hat:1,band:.45}},felt:{m:"hatFelt",over:"top",dye:{felt:1,plait:.45}},cap:{m:"hatCap",over:"top"},pink:{m:"hatPink",over:"top",dye:{pink:1}},dino:{m:"hatDino",over:"all",dye:{dino:1,dinoDark:.7}},astro:{m:"hatAstro",over:"all",dye:{suitWhite:1}},pirate:{m:"hatPirate",over:"top",dye:{pirate:1}},hero:{m:"hatHero",dye:{heroTrim:1}},cow:{m:"hatCow",over:"top",dye:{cowHat:1}},roo:{m:"hatRoo",over:"all",dye:{roo:1,rooLight:1.5}},fire:{m:"hatFire",over:"top",dye:{helmet:1}},cat:{m:"hatCat",over:"all",dye:{cat:1}},shark:{m:"hatShark",over:"all",dye:{sharkSkin:1}},knight:{m:"hatKnight",over:"all",dye:{stripe:1}},wizard:{m:"hatWizard",over:"top",dye:{robe:1}}},xo={short:"hairShort",long:"hairLong",curly:"hairCurly",pigs:"hairPigs",spiky:"hairSpiky",bun:"hairBun",pony:"hairPony",bob:"hairBob",mohawk:"hairMohawk",bald:null},yr={tee:{m:"body",arm:["shirt"],dye:{shirt:1}},stripes:{m:"bodyStripes",arm:["shirt"],dye:{shirt:1}},overalls:{m:"bodyOveralls",arm:["shirt"],dye:{shirt:1}},dino:{m:"bodyDino",back:"dino",arm:["dino","dino"],dye:{dino:1,dinoBelly:1.5}},astro:{m:"bodyAstro",back:"pack",arm:["suitWhite","button"],dye:{suitWhite:1}},pirate:{m:"bodyPirate",arm:["stripe"],dye:{stripe:1}},hero:{m:"bodyHero",back:"cape",arm:["hero","heroTrim"],dye:{hero:1}},cow:{m:"bodyCow",arm:["denim"],dye:{denim:1}},roo:{m:"bodyRoo",back:"roo",arm:["roo","roo"],dye:{roo:1,rooLight:1.5}},fire:{m:"bodyFire",arm:["fire","leather"],dye:{fire:1}},cat:{m:"bodyCat",back:"cat",arm:["cat","cat"],dye:{cat:1}},shark:{m:"bodyShark",back:"shark",arm:["sharkSkin","sharkSkin"],dye:{sharkSkin:1}},knight:{m:"bodyKnight",arm:["steel","steelDark"],dye:{button:1}},wizard:{m:"bodyWizard",arm:["robe"],dye:{robe:1}}},_o={pants:{m:"legs"},shorts:{m:"legsShorts",bare:!0},skirt:{m:"legsSkirt",bare:!0,dye:{skirt:1}},dino:{m:"legsPaws",dye:{dino:1}},astro:{m:"legsBoots",paint:{navy:"suitWhite",boot:"panel",cuff:"button"},dye:{navy:1}},pirate:{m:"legsBoots",paint:{navy:"pirate",boot:"boot",cuff:"leather"}},hero:{m:"legsBoots",paint:{navy:"hero",boot:"heroTrim",cuff:"heroTrim"},dye:{navy:1}},cow:{m:"legsBoots",paint:{navy:"denim"},dye:{}},roo:{m:"legsPaws",paint:{dino:"roo"},dye:{dino:1}},fire:{m:"legsBoots",paint:{navy:"fire",boot:"pirate",cuff:"fireBand"},dye:{navy:1}},cat:{m:"legsPaws",paint:{dino:"cat"},dye:{dino:1}},shark:{m:"legsPaws",paint:{dino:"sharkSkin"},dye:{dino:1}},knight:{m:"legsBoots",paint:{navy:"steel",boot:"steelDark",cuff:"steel"}},wizard:{m:"legsRobe",dye:{robe:1}}},yo=[{id:"plain",wear:{hat:"bush",top:"tee",legs:"pants"}},{id:"dino"},{id:"astro"},{id:"pirate"},{id:"hero"},{id:"cow"},{id:"fire"},{id:"roo"},{id:"cat"},{id:"shark",price:30},{id:"knight",price:40},{id:"wizard",price:50}].map(i=>({...i,wear:i.wear||{hat:i.id,top:i.id,legs:i.id}})),ld=[{hat:"bush",hair:"short",top:"tee",legs:"pants",skin:0,tint:0,dye:0},{hat:"bush",hair:"short",top:"tee",legs:"pants",skin:0,tint:0,dye:3}],Qi=i=>[1,3,5].map(t=>parseInt(i.slice(t,t+2),16)),ad=i=>i[0]<<16|i[1]<<8|i[2],Uy=(i,t)=>Qi(i).map(e=>Math.round(t>1?e+(255-e)*(t-1):e*t));function cd(i){let t={},e=new Map,n=s=>t[s]||(t[s]=be(i[s]));return{get(s,r){let o=r?Object.keys(r):[];if(!o.length)return n(s);let a=s+JSON.stringify(r),l=e.get(a);if(l)return l;let c=n(s),p=new Map(o.map(h=>[ad(Qi(Yi[h])),r[h]])),m=new Uint8Array(i[s].col);for(let h=0;h<m.length;h+=4){let g=p.get(m[h]<<16|m[h+1]<<8|m[h+2]);g&&(m[h]=g[0],m[h+1]=g[1],m[h+2]=g[2])}return l=new bn,l.setAttribute("position",c.attributes.position),l.setAttribute("nrm",c.attributes.nrm),l.setAttribute("col",new en(m,4,!0)),l.setIndex(c.index),l.boundingSphere=c.boundingSphere,e.set(a,l),l}}}var jc=(i,t)=>{let e={};for(let n in i.paint||{})e[n]=Qi(Yi[i.paint[n]]);if(t)for(let n in i.dye||{})e[n]=Uy(t,i.dye[n]);return e},tu=(i,t)=>{let e=vs[t.hat];return e&&e.m?i.get(e.m,jc(e,Mr[t.dye])):null};function Aa(i,t,{seated:e=!1}={}){let n=new se,s=new se,r=new se,o=new se,a=f=>{let u=new Jt(i.get("face"),t);return u.frustumCulled=!1,f.add(u),u},l=a(n);n.add(s);let c=a(s);s.add(r,o),r.position.y=.98;let p=a(r),m=a(r),h=a(r),g=a(o),_=[-1,1].map(f=>{let u=a(s);return u.position.set(f*.27,.9,0),u});l.visible=!e,m.scale.set(1.015,1,1.015);let M={root:n,chest:s,head:r,legs:l,arms:_,back:o,hat:h,look:null,kind:null,wear(f,u){M.look=f;let b=yr[f.top]||yr.tee,P=_o[f.legs]||_o.pants,R=Mr[f.dye],T=jc(b,R),S=Qi(vo[f.skin]);c.geometry=i.get(b.m,T),l.geometry=i.get(P.m,P.bare?{...jc(P,R),skin:S}:jc(P,R));let[d,x]=b.arm,I=C=>T[C]||Qi(Yi[C]);_.forEach(C=>{C.geometry=i.get("arm",{shirt:I(d),skin:x?I(x):S})}),p.geometry=i.get("face",{skin:S,cheek:S.map((C,B)=>Math.round(C*[.98,.76,.83][B]))}),M.kind=b.back||null,g.visible=!!b.back&&!e,g.visible&&(g.geometry=i.get("back"+b.back[0].toUpperCase()+b.back.slice(1),b.back==="cape"?{}:T),o.position.set(...vp[b.back])),M.setHat(u?null:tu(i,f),(vs[f.hat]||{}).over)},air(f,u){if(!h.visible)return;let b=f>.02;if(h.position.y=.66*f+(b?.025*Math.sin(u*3)*f:0),h.rotation.set(.1*f,0,.1*f*Math.sin(u*2.1)),b===M.up)return;M.up=b;let P=xo[M.look.hair],R=b?null:(vs[M.look.hat]||{}).over;m.visible=!!P&&R!=="all",m.visible&&(m.geometry=i.get(R==="top"?P+"Hat":P,{hair:Qi(vr[M.look.tint])}))},setHat(f,u){M.up=!1,h.visible=!!f,f&&(h.geometry=f);let b=xo[M.look.hair],P=f?u:null;if(m.visible=!!b&&P!=="all",m.visible&&(m.geometry=i.get(P==="top"?b+"Hat":b,{hair:Qi(vr[M.look.tint])})),e&&f&&M.open)h.scale.y=1,h.position.y=0;else if(e&&f){let R=f.boundingBox||(f.computeBoundingBox(),f.boundingBox),T=R.max.y>.76?.31/(R.max.y-.45):1;h.scale.y=T,h.position.y=.45*(1-T)}},sway(f,u){g.visible&&(M.kind==="cape"?o.rotation.set(-.02-u*.022-.05*Math.sin(f*9),0,.03*Math.sin(f*5)):M.kind!=="pack"?o.rotation.set(.05*Math.sin(f*7),.28*Math.sin(f*5),0):o.rotation.set(0,0,0))}};return M}var Gn=["surf","dog","flag","cat","pinwheel","balloons","duck","flowers","horns","rockets","teddy","sunnies"].map(i=>({id:i})),ji=100,Ci=[{id:"teal",c:"#189a93"},{id:"red",c:"#e23a2c"},{id:"yellow",c:"#f6b91d"},{id:"green",c:"#5aa83f"},{id:"blue",c:"#3a7fd8"},{id:"purple",c:"#8a5fd0"},{id:"pink",c:"#f07db0"},{id:"white",c:"#efe8dc"},{id:"flames",c:"#33293f",kind:2},{id:"spots",c:"#7cb944",kind:3},{id:"rainbow",c:"#ffffff",kind:1,price:30},{id:"gold",c:"#f7b91a",kind:4,price:60}];function am(i,t){let e=(a,l)=>{let c=i.get(a),p=ad(Qi(Yi[l])),m=t[a].col,h=[],g=[],_=c.index.array;for(let M=0;M<_.length;M+=3){let f=_[M]*4;(ad([m[f],m[f+1],m[f+2]])===p?h:g).push(_[M],_[M+1],_[M+2])}return[h,g].map(M=>{let f=new bn;for(let u of["position","nrm","col"])f.setAttribute(u,c.attributes[u]);return f.setIndex(M),f})},[n,s]=e("uteFront","teal"),[r,o]=e("uteBack","tray");return{panels:n,front:s,tray:r,back:o}}function lm(){let i=["teal","tray"].map(e=>{let n=ee({lump:.45,freq:.36,paint:!0});return n.userData.own=Qi(Yi[e]).map(s=>s/255),n}),t=e=>{let n=Ci.find(r=>r.id===e)||Ci[0],s=Qi(n.c).map(r=>r/255);i.forEach((r,o)=>{let a=o===1&&!n.kind,l=a?r.userData.own:s;r.uniforms.uTint.value.set(...l.map((c,p)=>(c/r.userData.own[p])**2)),r.uniforms.uKind.value=a?0:n.kind||0})};return t("teal"),{mats:i,set:t}}var{sin:Bn,cos:cm,max:um,min:Fy,abs:hm,exp:Oy,PI:Mo}=Math,Ra=(i=0,t=0,e=0)=>new j(i,t,e),Ca=(i,t)=>1-Oy(-i*t),Pa=(i,t,e)=>i+(t-i)*e,dm=.55,ud={mate:[0,2.76,.86],driver:[0,2.66,-.22]},By=[[-1,-.9],[1,-.9],[-1,2],[1,2]],zy=[0,.5,.55,.05];function fm(i){let t=new se,e=new se,n=new se,s=new se,r=[Ra(),Ra(),Ra(),Ra()],o=ee({lump:.5,freq:.2,round:!0}),a=ee({lump:.4,freq:.6,round:!0}),l=(u,b,P)=>{let R=new Jt(i.get(u),b);return R.frustumCulled=!1,P.add(R),R};t.add(e,s),e.scale.setScalar(dm),e.add(n),l("rideBody",o,n),l("dinoNeck",ee({lump:.5,freq:.2,round:!0,neck:r}),n);let c=new se;c.rotation.order="YXZ",n.add(c),l("dinoHead",a,c);let p=l("dinoJaw",a,c);p.position.y=-.08;let m=By.map(([u,b])=>{let P=new se;return P.position.set(u,3,b),l("rideLeg",o,P),e.add(P),P}),h=l("saddle",ee({lump:.4,freq:.5,round:!0}),s),g=Ra(0,8.3,-4.9),_=0,M=0,f=0;return t.visible=!1,{root:t,deck:s,head:c,colour(u){h.geometry=i.get("saddle",{blanket:u})},step(u,b,{speed:P,steer:R,up:T,shock:S,party:d,look:x,dive:I=0,low:C=!1}){let B=Fy(1,P/9),z=P>.4?.9+B*1.75:0,D=Math.floor(_*2);_+=z*u;let F=.12+.46*B,Y=T>.4;m.forEach((K,ot)=>{let dt=(_+zy[ot])*2*Mo,k=Y?ot<2?Pa(.75,1.5,I):-.75:z?Bn(dt)*F:0;K.rotation.x+=(k-K.rotation.x)*Ca(Y?9:30,u),K.position.y=3+(Y||!z?0:um(0,cm(dt))*.42*B)});let $=z?hm(Bn(_*2*Mo+.6)):0,U=$*.34*B+.05*Bn(b*2.1);n.position.y=U,n.rotation.set(z?.035*B*Bn(_*4*Mo):0,0,.03*B*Bn(_*2*Mo)),s.position.y=U*dm,s.rotation.set(n.rotation.x*.8,0,n.rotation.z*.8);let J=.55*Bn(b*.7)*um(0,Bn(b*.23)),Z=x!==null?x:-R*1.5+J;f+=(Z-f)*Ca(4,u),g.x+=(-Bn(f)*2.6-g.x)*Ca(5,u),g.y+=((S?9:(C?6.6:8.3)+.35*Bn(_*4*Mo)*B+.15*Bn(b*1.4))-g.y)*Ca(8,u),g.z=Pa(C?-5.3:-4.9,-4.2,hm(Bn(f))),I&&(g.x*=1-I,g.y=Pa(g.y,3.7,I),g.z=Pa(g.z,-7.2,I),f*=1-I),c.position.copy(g);let W=S?.35:-.12+.1*Bn(_*4*Mo+1)*B;return c.rotation.set(W,f*.9,.06*Bn(b*1.9)),M+=((S||d?.55+.2*Bn(b*14):.1+.05*Bn(b*2.4))-M)*Ca(14,u),p.rotation.x=-M,r[0].set(0,3.55,.1),r[3].copy(g),r[2].set(g.x+Bn(f)*1.9,g.y+.7*(1-I),g.z+cm(f)*2.2),r[1].set(g.x*.12,Pa(C?5.9:6.6,3.7,I),-2.7),z&&!Y&&Math.floor(_*2)!==D}}}var{sin:ts,exp:ky,max:Hy,min:Vy,PI:Gy}=Math;function pm(i,t,e){let n=ee({lump:.4,freq:.7,round:!0}),s={},r=(u,b,P=[0,0,0])=>{let R=new Jt(i.get(u),n);return R.position.set(...P),R.frustumCulled=!1,b.add(R),R},o=(u,b,P=[0,0,0])=>{let R=new se;return R.position.set(...P),R.visible=!1,b.add(R),s[u]={g:R,at:P,t:9},R};r("toySurf",o("surf",t)),r("toyDuck",o("duck",t)),r("toyTeddy",o("teddy",t)),r("toyHorns",o("horns",t)),r("toyPuss",o("cat",t)),r("toySunnies",o("sunnies",t)),r("toyGarland",o("flowers",e));let a=o("dog",e,[.5,1.07,1.72]),l=r("pup",a),c=r("pupHead",a,[0,.78,-.06]),p=r("pupTail",a,[0,.2,.33]);a.rotation.y=-.25;let m=o("flag",e,[-1,2.44,.14]);r("toyFlag",m);let h=o("balloons",e,[-1.08,1.5,2.5]);r("balloons",h);let g=o("pinwheel",e,[.96,2.44,.14]);r("pinStick",g);let _=r("pinWheel",g,[0,.9,.07]),M=o("rockets",e);r("toyRockets",M);let f=[-1.36,1.36].map(u=>r("flame",M,[u,1.18,2.1]));return{show(u){for(let{id:b}of Gn)s[b].g.visible=u.includes(b)},pop(u){let b=s[u];b.g.visible=!0,b.t=0},step(u,b,P,R,T){let S=Vy(1,P/9),d=.2+.8*S;for(let{id:x}of Gn){let I=s[x];if(I.t>1.2)continue;I.t+=u;let C=I.t>1.2?1:Hy(.01,1-ky(-I.t*6)*Math.cos(I.t*15)*1);I.g.scale.setScalar(C),I.g.position.set(I.at[0],I.at[1]+(I.at[1]?0:(1-C)*1.5),I.at[2])}a.visible&&(c.rotation.set(.1*ts(b*2.3),T*.8,.1*ts(b*1.3)),p.rotation.z=.7*ts(b*13),l.rotation.z=-R*.25,a.position.y=s.dog.at[1]+.03*Math.abs(ts(b*9))*S),m.visible&&m.rotation.set(.1*d+.05*ts(b*7),.35*ts(b*6)*d,.07*ts(b*5)-R*.4),h.visible&&h.rotation.set(.32*d+.08*ts(b*2.7),0,.12*ts(b*2.1)-R*.6+.12),g.visible&&(_.rotation.z-=u*(1.2+P*1.1)),M.visible&&f.forEach((x,I)=>{x.scale.set(1,1,.45+.75*S+.18*ts(b*31+I*2)),x.rotation.z=Math.floor(b*12+I)*1.3%(Gy*2)})}}}var mm="outback-treasure-hunt",hd=()=>11+Math.floor(Math.random()*2),dd=()=>21+Math.floor(Math.random()*14),Ft={coins:0,owned:[],looks:ld.map(i=>({...i})),ute:"teal",dry:4,mist:hd(),ride:dd(),won:[],toys:[],due:0,found:0,place:0},ys=(i,t)=>Number.isInteger(i)&&i>=0&&i<t?i:0,Wy=(i,t)=>{i=i&&typeof i=="object"?i:{};let e=(n,s)=>Object.prototype.hasOwnProperty.call(s,i[n])?i[n]:t[n];return{hat:e("hat",vs),hair:e("hair",xo),top:e("top",yr),legs:e("legs",_o),skin:ys(i.skin,vo.length),tint:ys(i.tint,vr.length),dye:i.dye===void 0?t.dye:ys(i.dye,Mr.length)}};try{let i=JSON.parse(localStorage.getItem(mm));if(i&&typeof i=="object"){let t=Number.isInteger(i.coins)&&i.coins>=0?i.coins:0;Ft.coins=t%ji,Ft.due=Math.min(3,ys(i.due,4)+Math.floor(t/ji));let e=[...yo,...Ci].filter(s=>s.price).map(s=>s.id);Ft.owned=Array.isArray(i.owned)?e.filter(s=>i.owned.includes(s)):[],Ft.found=ys(i.found,2),Ft.place=ys(i.place,Ft.found+1),i.dry!==void 0&&(Ft.dry=ys(i.dry,6)),Number.isInteger(i.mist)&&(Ft.mist=ys(i.mist,13)),Number.isInteger(i.ride)&&(Ft.ride=ys(i.ride,36));let n=s=>Array.isArray(s)?Gn.map(r=>r.id).filter(r=>s.includes(r)):[];Ft.won=n(i.won),Ft.toys=n(i.toys).filter(s=>Ft.won.includes(s)),Ft.looks=ld.map((s,r)=>Wy(Array.isArray(i.looks)?i.looks[r]:null,s)),Ci.some(s=>s.id===i.ute&&(!s.price||Ft.owned.includes(s.id)))&&(Ft.ute=i.ute)}}catch{}var eu=0,Ms=()=>{clearTimeout(eu),eu=0;try{localStorage.setItem(mm,JSON.stringify(Ft))}catch{}},Sr=()=>{eu||(eu=setTimeout(Ms,1500))};addEventListener("pagehide",Ms);document.addEventListener("visibilitychange",()=>{document.hidden&&Ms()});var Xy=[.88,.604,.852,.8,.904,.768,.855,.788,.809,.843],br=(i,t)=>{let e=String(t);i.dataset.n!==e&&(i.dataset.n=e,i.setAttribute("aria-label",e),i.setAttribute("role","img"),i.replaceChildren(...[...e].map(n=>{let s=document.createElement("i"),r=Xy[n];return s.className="digit",s.style.backgroundPosition=`${n*100/9}% 0`,s.style.margin=`-.1em ${((r-1.2)/2).toFixed(3)}em`,s})))};var In=i=>document.getElementById(i),{sin:Ln,cos:nu,PI:wr,min:iu,max:gm,exp:_m,abs:xm}=Math,fd=(i,t)=>1-_m(-i*t),su=["hat","hair","top","legs"],qy={hat:vs,hair:xo,top:yr,legs:_o};function vm({kit:i,near:t,blob:e,shadowMap:n,ute:s,paint:r,toys:o,onDone:a,onCoins:l}){let c=new ir,p=new Tn(17,16/9,1,200),m=In("builder"),h=new Jt(new wn(2,2),new an({depthWrite:!1,depthTest:!1,uniforms:{a:{value:1.78},uDent:ge.uDent},vertexShader:"varying vec2 p; void main(){ p = position.xy; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:`uniform float a; uniform sampler2D uDent; varying vec2 p; void main(){ vec2 q = vec2(p.x * a, p.y); vec4 t = texture2D(uDent, q * 0.42 + 0.2), s = texture2D(uDent, q * vec2(0.10, 0.25) + 0.6); // rolled flat and patted down by hand, paler where the light falls
      float d = length((p - vec2(-0.49, 0.05)) * vec2(a, 1.15)) + (s.a - 0.5) * 0.5; vec3 c = mix(vec3(0.99, 0.87, 0.62), vec3(0.94, 0.65, 0.40), smoothstep(0.1, 1.5, d)); c = mix(c, vec3(0.86, 0.50, 0.33), smoothstep(-0.55, -1.25, p.y + (s.z - 0.55) * 0.3) * 0.8);
      gl_FragColor = vec4(c * (1.0 + dot(vec2(0.5) - t.xy, vec2(-0.6, 0.8)) * 0.62 + (t.z - 0.55) * 0.20), 1.0); }`}));h.renderOrder=-10,h.frustumCulled=!1,c.add(h);let g=ee({lump:.4,freq:.7,round:!0}),_=Aa(t,g),M=new Jt(i.get("stand"),ee({lump:.4,freq:.4,round:!0}));c.add(_.root,M);let f=new wn(1,1);f.rotateX(-wr/2);let u=new Jt(f,Rn(e,.8));u.position.y=.012,u.renderOrder=-4,M.renderOrder=-8,c.add(u);let b=new Xo(3.7,40);b.rotateX(-wr/2);{let at=b.attributes.position,mt=ps.ute;for(let ft=0;ft<at.count;ft++)b.attributes.uv.setXY(ft,(at.getX(ft)/mt+1)/8,1-(at.getZ(ft)/mt+1)/8)}let P=new Jt(b,Rn(n,.8));P.renderOrder=-4,c.add(P);let R=new j(0,-1,0),T=new j,S=new on,d=new j,x={on:!1,who:0,t:0,air:0,up:0,pop:9,party:0,home:null,look:null,before:null,ute:"teal",turn:0,box:!1,back:!1},I=(at,mt)=>{let ft=document.createElement("div");ft.innerHTML=at;let Ut=ft.firstElementChild;return mt.appendChild(Ut),Ut},C=su.flatMap((at,mt)=>[-1,1].map(ft=>{let Ut=I(`<button class="arr r${mt} ${ft<0?"l":""}" aria-label="${ft<0?"previous":"next"} ${at}"><img src="${m.dataset.arrow}" alt=""></button>`,m);return Ut.onclick=()=>k(at,ft),Ut}));su.forEach((at,mt)=>{let ft=I(`<img class="what r${mt}" src="${m.dataset[at]}" alt="">`,m);ft.onclick=()=>k(at,1)});let B=Array.from({length:12},(at,mt)=>{let ft=I('<button class="tile"><i></i><span></span></button>',In("shelf"));return ft.onclick=()=>ct(mt),ft}),D=["skin","tint","dye"].map(at=>{let mt=In("pot-"+at);return mt.onclick=()=>pt(at),mt}).map(at=>{let mt=at.querySelector("canvas"),ft=mt.getContext("2d"),Ut=new Image,jt="#fff",Xt=()=>{if(!Ut.naturalWidth)return;let[Ct,wt]=[mt.width,mt.height];ft.globalCompositeOperation="source-over",ft.clearRect(0,0,Ct,wt),ft.drawImage(Ut,0,0,Ct,wt),ft.globalCompositeOperation="multiply",ft.fillStyle=jt,ft.fillRect(0,0,Ct,wt),ft.globalCompositeOperation="destination-in",ft.drawImage(Ut,0,0,Ct,wt)};return Ut.onload=Xt,Ut.src=mt.dataset.pot,Ct=>{Ct!==jt&&(jt=Ct,Xt())}}),F=[0,1,2].map(at=>{let mt=In("who"+at);return mt.onclick=()=>{x.who!==at&&(Z(),K(at),Vs())},mt});In("done").onclick=()=>{Z(),W(),a()},In("buy").onclick=St,In("tabpaint").onclick=()=>Y(!1),In("tabtoys").onclick=()=>Y(!0);let Y=at=>{x.box!==at&&(Z(),x.box=at,x.back=!1,Vs(),ot())},$=at=>!at.price||Ft.owned.includes(at.id),U=at=>yo.find(mt=>mt.id===at&&!$(mt)),J=()=>x.who===2?Ci.find(at=>at.id===x.ute&&!$(at)):x.look&&["hat","top","legs"].map(at=>U(x.look[at])).find(Boolean);function Z(){if(x.who===2)J()&&(x.ute=Ft.ute),Ft.ute=x.ute,r.set(x.ute);else if(x.look){for(let at of["hat","top","legs"])U(x.look[at])&&(x.look[at]=x.before[at]);Ft.looks[x.who]=x.look}}let W=()=>Ms();function K(at){x.who=at,x.ute=Ft.ute,x.back=!1,at<2?(x.look={...Ft.looks[at]},x.before={...x.look},_.wear(x.look)):x.look=null,_.root.visible=at<2,s.visible=at===2,x.pop=0,m.classList.toggle("car",at===2),F.forEach((mt,ft)=>mt.classList.toggle("on",ft===at)),ot()}function ot(){let at=x.who===2?Ci:yo,mt=J(),ft=x.who===2&&x.box;if(In("tabpaint").classList.toggle("on",!x.box),In("tabtoys").classList.toggle("on",x.box),B.forEach((Ut,jt)=>{if(Ut.classList.toggle("toy",ft),Ut.classList.toggle("shut",ft&&!Ft.won.includes(Gn[jt].id)),ft){let{id:Vt}=Gn[jt],Pt=Ft.won.includes(Vt),ne=Pt?jt:12;Ut.firstChild.style.backgroundPosition=`${ne%7*100/6}% ${Math.floor(ne/7)*100}%, center`,Ut.classList.toggle("on",Pt&&Ft.toys.includes(Vt)),Ut.lastChild.textContent="",delete Ut.lastChild.dataset.n,Ut.setAttribute("aria-label",Pt?Vt:"a present still to win");return}let Xt=at[jt],Ct=jt+(x.who===2?12:0),wt=x.who===2?x.ute===Xt.id:su.every(Vt=>Vt==="hair"||x.look[Vt]===Xt.wear[Vt]);Ut.firstChild.style.backgroundPosition=`${Ct%6*20}% ${Math.floor(Ct/6)*100/3}%`,Ut.classList.toggle("on",wt),$(Xt)?(Ut.lastChild.textContent="",delete Ut.lastChild.dataset.n):br(Ut.lastChild,Xt.price),Ut.setAttribute("aria-label",Xt.id)}),x.look){let Ut=yr[x.look.top],jt=Yi[Object.keys(Ut.dye)[0]];[vo[x.look.skin],vr[x.look.tint],Mr[x.look.dye]||jt].forEach((Xt,Ct)=>D[Ct](Xt))}In("buy").style.display=mt?"":"none",mt&&(br(In("cost2"),mt.price),In("buy").classList.toggle("poor",Ft.coins<mt.price)),br(In("jar"),Ft.coins),In("heap2").style.transform=`translateY(${(100-96*iu(1,Ft.coins/ji)**.9).toFixed(1)}%)`}let dt=()=>{x.look?_.wear(x.look):r.set(x.ute),x.pop=0,ot()};function k(at,mt){{let ft=Object.keys(qy[at]).filter(jt=>!U(jt)),Ut=ft.indexOf(x.look[at]);x.look[at]=ft[(Ut+mt+ft.length)%ft.length]}x.air=at==="hair"?4:0,Hs(),dt()}let ht=["dog","flag","balloons","pinwheel","rockets","flowers"];function ct(at){if(x.who===2&&x.box){let{id:mt}=Gn[at];if(!Ft.won.includes(mt)){Ti();let Ut=B[at];Ut.classList.remove("no"),Ut.offsetWidth,Ut.classList.add("no");return}let ft=Ft.toys.indexOf(mt);ft<0?Ft.toys.push(mt):Ft.toys.splice(ft,1),o.show(Ft.toys),x.back=ht.includes(mt),ft<0?(o.pop(mt),uo()):Hs(),Ms(),x.pop=0,ot();return}if(x.who===2){let mt=Ci[at];if(x.ute===mt.id&&!$(mt))return St();x.ute=mt.id}else{let mt=yo[at];if(!$(mt)&&su.every(ft=>ft==="hair"||x.look[ft]===mt.wear[ft]))return St();Object.assign(x.look,mt.wear,{dye:at?0:x.look.dye})}x.air=0,co(),dt()}function pt(at){let mt={skin:vo,tint:vr,dye:Mr}[at].length;x.air=at==="tint"?4:0,at==="tint"&&x.look.hair==="bald"?x.look.hair="short":x.look[at]=(x.look[at]+1)%mt,co(),dt()}function St(){let at=J();if(!at)return;let mt=ft=>{ft.classList.remove("no"),ft.offsetWidth,ft.classList.add("no")};if(Ft.coins<at.price){Sa(),mt(In("buy")),mt(In("jar").parentNode);return}Ft.coins-=at.price,Ft.owned.push(at.id),l(),$c(iu(8,at.price)),Gs(),x.party=2.2,x.pop=0,Z(),Ms(),ot()}return{S:x,scene:c,camera:p,redress(){x.look&&_.wear(x.look)},open(at=0){x.on=!0,x.t=0,x.air=x.up=0,x.home=s.parent,c.add(s),s.position.set(0,0,0),s.rotation.set(0,0,0),s.scale.set(1,1,1);for(let mt of s.children)mt.position.z=0,mt.rotation.x=0;document.body.classList.add("build"),K(at)},close(){x.on=!1,x.home.add(s),s.visible=!0,document.body.classList.remove("build")},step(at){x.t+=at,x.pop+=at,x.party=gm(0,x.party-at);let mt=x.t,ft=x.who===2,Ut=innerHeight,jt=iu(Ut/100,innerWidth/178),Xt=ft?8.4:3.3,Ct=ft?28.7:11.3;ge.uTime.value=mt;let wt=x.pop<.55?Ln(x.pop/.55*wr):0,Vt=x.pop<.9?.1*Ln(x.pop*16)*_m(-x.pop*4):0;if(ft)s.position.y=.22*wt+(x.party>0?.2*xm(Ln(mt*9)):0),s.scale.set(1-Vt*.3,1+Vt*.7,1-Vt*.3),x.turn+=((x.back?1.75:0)-x.turn)*fd(3.5,at),o.step(at,mt,3,0,.6*Ln(mt*.8));else{let le=iu(1,x.pop/.75),At=(1-(1-le)*(1-le))*wr*2,w=x.party>0;_.root.rotation.y=wr+.35+.42*Ln(mt*.6)+(x.pop<.75?At:0),_.root.position.y=.24*wt+(w?.18*xm(Ln(mt*9)):0),_.root.scale.set(1-Vt*.5,1+Vt,1-Vt*.5),_.head.rotation.set(0,.1*Ln(mt*.9),.05*Ln(mt*1.7)),_.legs.rotation.y=0,_.sway(mt,3+4*wt),x.air=gm(0,x.air-at),x.up+=((x.air>0?1:0)-x.up)*fd(x.air>0?9:12,at),!x.air&&x.up<.02&&(x.up=0),_.air(x.up,mt),_.arms.forEach((Ot,X)=>{let y=X?1:-1;w||x.pop<.5?T.set(y*(.6+.2*Ln(mt*16)),1,.1):X&&mt%9<1.6?T.set(.7+.3*Ln(mt*9),1,-.15):T.set(y*.62,-.8+.05*Ln(mt*2.2),-.05),S.setFromUnitVectors(R,T.normalize()),Ot.quaternion.slerp(S,fd(12,at))})}let Pt=ft?3.75:.86;M.scale.set(Pt,ft?1.6:1,Pt),u.scale.set(1.35,1,1.35),u.position.y=.014,u.visible=!ft,P.visible=ft,P.position.set(-ln[0]*s.position.y*.6,.03,-ln[2]*s.position.y*.6);let ne=ft?wr+.8+x.turn+(.55-.1*x.turn)*Ln(mt*.45):.35,$t=43.5/100*Xt,pe=ft?.3:.12,Yt=nu(ne),xe=ft?Ln(ne):-Ln(ne),H=ft?-Ln(ne):Ln(ne),Me=nu(ne),me=ft?1.75:1.3;p.aspect=innerWidth/Ut,p.fov=2*Math.atan(Xt/2*(Ut/(100*jt))/Ct)*180/wr,p.near=Ct*.7,p.far=Ct*1.5,p.updateProjectionMatrix(),h.material.uniforms.a.value=p.aspect,d.set(Yt*$t,me,xe*$t),p.position.set(d.x+H*Ct*nu(pe),me+Ln(pe)*Ct,d.z+Me*Ct*nu(pe)),p.lookAt(d)}}}var{min:bw,max:Yy,sin:Ia,cos:ym,random:Xs}=Math,Zy=i=>i<0?0:i>1?1:i,ru=i=>(i=Zy(i),i*i*(3-2*i)),ci=(...i)=>new j(...i),Mm={uSunC:ci(.56,.52,.54),uSkyC:ci(.46,.48,.58),uGndC:ci(.36,.25,.22),uRimC:ci(.34,.33,.42),uFogC:fa("#ad948f")},$y={uSunC:ci(.5,.46,.45),uSkyC:ci(.6,.59,.62),uGndC:ci(.46,.39,.36),uRimC:ci(.4,.38,.4),uFogC:fa("#dccdbb")},Sm=ai[0].light,bm=40;function pd(i,t,e){let n=be(i),s=new Jo;s.index=n.index,s.setAttribute("position",n.attributes.position),s.setAttribute("nrm",n.attributes.nrm),s.instanceCount=t;let r=new Float32Array(t*4),o=11;for(let l=0;l<r.length;l++)o=o*16807%2147483647,r[l]=l%4===3?((l-3)/4+.5)/t:o/2147483647;s.setAttribute("seed",new rr(r,4));let a=new Jt(s,new an({uniforms:{uTime:ge.uTime,uL:ge.uL,uSunC:ge.uSunC,uSkyC:ge.uSkyC,uGndC:ge.uGndC,uFogC:ge.uFogC,uDent:ge.uDent,uBend:ge.uBend,uRain:{value:0}},vertexShader:`attribute vec4 seed, nrm; uniform float uTime, uRain; varying vec3 vN, vC; varying vec2 vT; varying float vF; ${Wc}
      vec2 around(vec2 p){ return vec2(mod(p.x - cameraPosition.x, 40.0) - 20.0 + cameraPosition.x, mod(p.y - cameraPosition.z, ${bm}.0) - 35.0 + cameraPosition.z); }
      mat2 turn(float a){ float c = cos(a), s = sin(a); return mat2(c, s, -s, c); }
      void main(){ vec3 w, N = nrm.xyz; ${e} vN = N; vT = (position.xy + position.zz * vec2(0.55, 0.45)) * 0.17 + seed.xz * 7.0; float shade = fract(seed.y * 23.0); vC = mix(vec3(0.055, 0.21, 0.44), vec3(0.13, 0.36, 0.58), shade); vF = smoothstep(60.0, 260.0, distance(w, cameraPosition)) * 0.44; w = bend(w); gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.0); }`,fragmentShader:`uniform sampler2D uDent; uniform vec3 uL, uSunC, uSkyC, uGndC, uFogC; varying vec3 vN, vC; varying vec2 vT; varying float vF;
      void main(){ vec4 t = texture2D(uDent, vT); vec3 N = normalize(normalize(vN) + vec3(0.5 - t.x, 0.5 - t.y, t.x - 0.5) * 1.5); vec3 sun = clamp(dot(N, uL) * vec3(0.74, 0.80, 0.83) + vec3(0.26, 0.20, 0.17), 0.0, 1.0);
      vec3 c = vC * (0.80 + 0.4 * t.z) * (uSunC * sun * 1.25 + mix(uGndC, uSkyC, N.y * 0.5 + 0.5) + 0.07); gl_FragColor = vec4(sqrt(mix(c, uFogC, vF)), 1.0); }`}));return a.frustumCulled=!1,a.visible=!1,a}function wm({scene:i,M:t,world:e,camera:n}){let s=(U,J,Z,W)=>`float big = fract(seed.x * 53.0); vec2 q = ${U===40?"around(seed.xz * 40.0)":`vec2(mod(seed.x * ${U}.0 - cameraPosition.x, ${U}.0) - ${U/2}.0 + cameraPosition.x, mod(seed.z * 120.0 - cameraPosition.z, 120.0) - 122.0 + cameraPosition.z)`}; float y = mod(seed.y * ${J}.0 - uTime * (14.0 + 5.0 * big), ${J}.0);
    float k = smoothstep(${Z}, distance(q, cameraPosition.xz)) * step(seed.w, uRain) * (0.75 + 0.5 * big) * ${W}; vec3 p = position * vec3(0.15, 0.22 + 0.12 * fract(seed.z * 17.0), 0.15);
    mat2 spin = turn(seed.y * 40.0), tip = turn(-0.16 + (fract(seed.y * 37.0) - 0.5) * 1.1); p.xz = spin * p.xz; N.xz = spin * N.xz; p.xy = tip * p.xy; N.xy = tip * N.xy; w = vec3(q.x + y * 0.16, y, q.y) + p * k;`,r=pd(t.crumb,190,s(40,16,"2.5, 6.0","1.0")),o=pd(t.crumbFar,460,s(120,30,"28.0, 40.0","2.2")),a=pd(t.splat,90,`float t = uTime * 1.15 + seed.x * 7.0, id = floor(t), f = floor(fract(t) * 11.0) / 11.0; vec2 h = fract(sin(vec2(dot(vec2(id, seed.x), vec2(12.7, 311.7)), dot(vec2(id, seed.z), vec2(26.9, 183.3)))) * 4375.85), q = around(h * vec2(40.0, ${bm}.0));
    float on = step(seed.w, uRain) * smoothstep(3.0, 6.0, distance(q, cameraPosition.xz)), out1 = f < 0.05 ? 0.45 : f < 0.14 ? 0.85 : 1.0, k = on * out1 * (1.0 - smoothstep(0.40, 0.88, f)) * (0.20 + 0.13 * fract(seed.y * 91.0)); float tall = f < 0.05 ? 2.6 : f < 0.14 ? 1.3 : 0.8;
    mat2 spin = turn(h.x * 40.0); vec3 p = position; p.xz = spin * p.xz; N.xz = spin * N.xz; w = vec3(q.x, 0.02, q.y) + vec3(p.x, p.y * tall, p.z) * k;`),l=new se,c=ee({backdrop:!0,up:!0,round:!0,lump:.7,freq:.05,haze:.12,tint:[.33,.345,.43],glow:.03}),p=[],m=7,h=()=>(m=m*16807%2147483647)/2147483647;for(let[U,J,Z,W]of[[215,33,1.75,.15],[170,32.5,1.6,.17],[128,31,1.35,.2]])for(let K=-1.75+h()*.1;K<1.75;K+=W*(.85+.3*h())){let ot=U+h()*14,dt=J+(h()-.5)*5;p.push({m:t[h()<.5?"cloud1Far":"cloud2Far"],x:Ia(K)*ot,y:dt,z:-ym(K)*ot,s:Z*(.85+.4*h()),r:-K+(h()-.5)*.5,tint:.8+h()*.2})}let g=new Jt(be(Cn(p)),c);g.frustumCulled=!1;let _={uDown:{value:0}},M=["bolt1","bolt2"].map(U=>new Jt(be(t[U]),new an({uniforms:_,vertexShader:"attribute vec4 nrm; varying vec3 vN; varying float vH; void main(){ vH = position.y; vN = normalize(mat3(modelViewMatrix) * nrm.xyz); vec4 p = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * p; }",fragmentShader:"uniform float uDown; varying vec3 vN; varying float vH; void main(){ if (vH < 1.0 - uDown) discard; vec3 N = normalize(vN); float l = clamp(dot(N, vec3(-0.55, 0.45, 0.70)) * 0.75 + 0.25, 0.0, 1.0); gl_FragColor = vec4(mix(vec3(0.93, 0.58, 0.16), vec3(1.0, 0.93, 0.56), l), 1.0); }"}))),f=[r,o,a],u=new se;u.add(...M),u.visible=!1,l.add(g,u),l.visible=!1,i.add(...f,l);for(let U of M)U.frustumCulled=!1;M.forEach(U=>{U.renderOrder=-8.4}),g.renderOrder=-8.3,a.renderOrder=-2,r.renderOrder=o.renderOrder=8;let b=12,P=6,R=ee({up:!0,round:!0,lump:.6,freq:.1,tint:[.98,.95,.94],glow:.16}),T=new Mi(be(t.cloud1Far),R,b);T.frustumCulled=!1,T.visible=!1,i.add(T);let S=new Ne,d=ci(),x=ci(),I=new on,C=ci(0,1,0),B=(U,J)=>{let Z=Ia(U*127.1+J*311.7)*43758.5;return Z-Math.floor(Z)},z=U=>{let J=Math.floor(-n.position.z/P)-1;for(let Z=0;Z<b;Z++){let W=J+Z,K=(W%80+80)%80,ot=W%2?1:-1,dt=W*P,k=ot*(11+9*B(K,1))+1.8*Ia(U*.16+K),ht=.22+.13*B(K,2);T.setMatrixAt(Z,S.compose(d.set(Pe(dt)+k,ht*3.1+.2*Ia(U*.3+K*2),-dt),I.setFromAxisAngle(C,B(K,3)*6.28),x.set(ht*1.15,ht*1.45,ht*1.5)))}T.instanceMatrix.needsUpdate=!0},D=ci(),F={kind:"sun",cloud:0,wet:0,mist:0,next:0,flash:9,boom:0},Y=(U,J,Z,W=0)=>{for(let dt in Mm)ge[dt].value.lerpVectors(Sm[dt],Mm[dt],U),W&&ge[dt].value.lerp($y[dt],W);ge.uMist.value=W,ge.uSkyC.value.addScalar(J*.3),ge.uSunC.value.addScalar(J*.16),ge.uStorm.value=U,ge.uFlash.value=J,ge.uShade.value=(1-.55*U)*(1-.45*W),ge.uWet.value=Z,c.uniforms.uGlow.value=.03+.22*J;let K=1-.3*Z;e.ground.uniforms.uTint.value.set(K,K*.99,1-.24*Z);let ot=1-.5*U;e.clouds.uniforms.uTint.value.set(ot,ot,ot*1.04)},$=U=>{F.kind=U,F.mist=U==="fog"?1:0,F.wet=U==="rain"||U==="storm"?1:0,F.cloud=F.wet?U==="storm"?1:.78:0,F.next=3,F.flash=9,F.boom=0,e.rainy(F.wet>0),e.foggy(F.mist>0)};return{S:F,plan(U,J){if(!U)return $("sun");let Z=ot=>Ft[ot]>0?(Ft[ot]--,!1):!J,W=Z("dry");Z("mist")?(Ft.mist=hd(),$("fog")):W?(Ft.dry=Xs()<.5?4:5,$(Xs()<.55?"rain":"storm")):$("sun"),Sr()},go(U){Sm=ai[U].light,ge.uSky.value=ai[U].sky},force:$,clear(){Y(0,0,0),Ma(0)},step(U){if(F.flash+=U,F.kind==="storm"&&(F.next-=U)<=0){F.next=8+Xs()*7,F.flash=0,F.boom=.9+Xs()*.9,n.getWorldDirection(D);let ot=Math.atan2(D.x,-D.z)+(Xs()-.5)*.75,dt=36,k=176,ht=dt*(1.15+Xs()*.3),ct=Xs()<.5;u.position.set(Ia(ot)*k,-.075*k,-ym(ot)*k),u.rotation.y=-ot,u.scale.set(Xs()<.5?-ht:ht,dt+.075*k-1,ht),M.forEach((pt,St)=>{pt.visible=St===0===ct})}F.boom>0&&(F.boom-=U)<=0&&zp(.9);let J=F.flash,Z=J<.12?ru(J/.12):Math.exp(-(J-.12)*4.2);_.uDown.value=ru(J/.13)*(J<.5?1.1:Yy(0,1.1*(1-ru((J-.5)/.3)))),Y(ru(F.cloud),J<2?Z:0,F.wet,F.mist),T.visible=F.mist>0,F.mist&&z(ge.uTime.value);let W=F.wet>0,K=F.kind==="storm"?1:W?.7:0;for(let ot of f)ot.visible=W,ot.material.uniforms.uRain.value=K;Ma(K),l.visible=W,W&&l.position.set(n.position.x,0,n.position.z),u.visible=J<1.6},get wet(){return F.wet},get rain(){return r},showAll(U){for(let J of[...f,T,l,u,...M])J.visible=U}}}var re=i=>document.getElementById(i),md=i=>window.ASSETS&&window.ASSETS[i]||`${i}?v=${15}`,{min:fn,max:ei,abs:Oe,sin:Te,cos:qs,exp:lu,atan2:ou,floor:Er,PI:ui,hypot:au,random:Ye}=Math,$e=(i,t,e)=>i<t?t:i>e?e:i,je=(i,t,e)=>i+(t-i)*e,hi=(i,t)=>1-lu(-i*t),ni=(i=0,t=0,e=0)=>new j(i,t,e);window.addEventListener("error",i=>{re("stats").textContent=`problem: ${i.message} \xB7 v${15}`});window.addEventListener("unhandledrejection",i=>{re("stats").textContent=`problem: ${i.reason&&i.reason.message||i.reason} \xB7 v${15}`});async function Jy(){let i=re("view"),t;try{t=new kc({canvas:i,antialias:!0,powerPreference:"high-performance",stencil:!1})}catch{re("loading").classList.add("no"),re("stats").textContent=`no 3D \xB7 v${15} \xB7 ${navigator.userAgent}`;return}t.outputColorSpace=nr,t.setPixelRatio(1),t.setClearColor(15771752,1);let e=new ir,n=new Tn(46,16/9,.5,700);ge.uTex.value=yp(),ge.uDent.value=Mp(),ge.uBend.value=Vh;let s=A=>new Promise((G,ut)=>new Zo().load(md(A),G,void 0,()=>ut(new Error(A)))),r=async A=>{if(window.ASSETS)return Xc(Uint8Array.from(atob(window.ASSETS[A].split(",")[1]),ut=>ut.charCodeAt(0)).buffer);let G=await fetch(md(A));if(!G.ok)throw new Error(`${A} ${G.status}`);return Xc(await G.arrayBuffer())},[o,a,l,c,p]=await Promise.all([r("models.bin"),r("garden.bin"),s("shadows.png"),s("shadows2.png"),s("shadows3.png")]),m={...o,...a},h={};for(let A of["coin","coinFar","puff"])h[A]=be(m[A]);let g=cd(m);for(let A of["hatBush","hatCap","hatPink"])h[A]=g.get(A);let _=[Pp(e,m,l),Op(e,m,p)],M=_[0];e.add(Ep());let f=wm({scene:e,M:m,camera:n,world:{get ground(){return M.ground},get clouds(){return M.clouds},rainy:A=>M.rainy(A),foggy:A=>M.foggy(A)}}),u=ee({lump:.45,freq:.36,round:!0}),b=ee({lump:.4,freq:.7,round:!0}),P=new se;P.name="ute",e.add(P);let R=am(g,m),T=lm();T.set(Ft.ute);let S=[["panels","front"],["tray","back"]].map((A,G)=>{let ut=new se,Tt=new se;return Tt.add(new Jt(R[A[0]],T.mats[G]),new Jt(R[A[1]],u)),ut.add(Tt),P.add(ut),{g:ut,shell:Tt}}),d=S[1].shell,x=xp.map(([A,G,ut],Tt)=>{let Mt=new se,Ht=new Jt(g.get("wheel"),b);return Mt.position.set(A,G,ut),Mt.add(Ht),S[Tt<2?0:1].g.add(Mt),{hub:Mt,w:Ht}}),I=null,C=!1,B={get:(A,G)=>(C&&I?I:g).get(A,G)},z=Aa(B,b),{root:D,chest:F,head:Y,arms:$}=z;D.position.set(...Gc),d.add(D);let U=[.74,.7,.72],J=ee({lump:.4,freq:.7,round:!0,tint:U}),Z=Aa(g,J,{seated:!0}),W=pm(g,S[0].shell,d),K=fm(g);P.add(K.root),W.show(Ft.toys);let ot,dt=Gc,k=!1,ht=A=>{k=A,S.forEach(G=>{G.g.visible=!A}),K.root.visible=A,dt=A?ud.mate:Gc,(A?K.deck:d).add(D),(A?K.deck:S[0].shell).add(Z.root),D.position.set(...dt),Z.root.position.set(...A?ud.driver:[.44,.85,-.5]),Z.root.scale.setScalar(A?1:.82),J.uniforms.uTint.value.set(...A?[1,1,1]:U),Z.open=A,Z.look&&Z.wear(Z.look)};ht(!1);let ct=A=>{if(A=A&&!!I,A!==C){C=A;for(let G of["hatBush","hatCap","hatPink"])h[G]=B.get(G);h.mine=tu(B,Ft.looks[0]),z.wear(Ft.looks[0]),ot=void 0}},pt=()=>{h.mine=tu(B,Ft.looks[0]),z.wear(Ft.looks[0]),Z.wear(Ft.looks[1]),Z.arms.forEach((G,ut)=>{let Tt=ut?1:-1;G.quaternion.setFromUnitVectors(ni(0,-1,0),ni(-Tt*.06,-.16,-1).normalize())}),T.set(Ft.ute),W.show(Ft.toys);let A=Ci.find(G=>G.id===Ft.ute);K.colour([1,3,5].map(G=>parseInt((A.id==="rainbow"?"#f07db0":A.c).slice(G,G+2),16))),ot=void 0};pt();let St=(()=>{let A=new wn(ps.ute*2,ps.ute*2);A.rotateX(-ui/2);let G=A.attributes.uv;for(let Tt=0;Tt<4;Tt++)G.setXY(Tt,G.getX(Tt)/4,.75+G.getY(Tt)/4);let ut=new Jt(A,Rn(l,.66));return ut.position.y=.055,ut.renderOrder=-3,ut.material.depthTest=!1,ut.frustumCulled=!1,e.add(ut),ut})(),at=(()=>{let A=ha.ride,G=new wn(A*2,A*2),ut=Object.keys(ha).indexOf("ride"),Tt=G.attributes.uv;G.rotateX(-ui/2);for(let Ht=0;Ht<4;Ht++)Tt.setXY(Ht,(ut%4+Tt.getX(Ht))/4,(1-Er(ut/4)+Tt.getY(Ht))/2);let Mt=new Jt(G,Rn(c,.66));return Mt.position.y=.055,Mt.renderOrder=-3,Mt.material.depthTest=!1,Mt.frustumCulled=!1,Mt.visible=!1,e.add(Mt),Mt})(),mt=new Jt(g.get("gift"),b);mt.visible=!1,P.add(mt);for(let A of[P])A.traverse(G=>{G.frustumCulled=!1});let ft=10,Ut=12,jt=56,Xt=40,Ct=56,wt=(A,G,ut)=>{let Tt=new Mi(A,G,ut);return Tt.frustumCulled=!1,Tt.instanceMatrix.setUsage(xh),e.add(Tt),Tt},Vt=wt(h.coin,ee({lump:.5,freq:.62,glow:.07}),ft+Ut),Pt=wt(h.coinFar,Vt.material,ft+Ut),ne=wt(h.puff,ee({tint:[.8,.29,.12],lump:.6,freq:.32,glow:.12}),jt),$t=wt(be(m.crumb),ee({tint:[.93,.5,.012],lump:.8,freq:.3,glow:.12}),Xt),pe=(()=>{let G=new Uint8Array(4096);for(let Tt=0;Tt<1024;Tt++){let Mt=au(Tt%32-15.5,Er(Tt/32)-15.5)/15.5;G[Tt*4]=255*$e(1-Mt,0,1)**1.3*1,G[Tt*4+3]=255}let ut=new yi(G,32,32);return ut.magFilter=ut.minFilter=rn,ut.needsUpdate=!0,ut})(),Yt=new wn(1,1);Yt.rotateX(-ui/2);let xe=wt(Yt,Rn(pe,.7),ft+Ut);xe.position.y=.07,xe.renderOrder=-3,xe.material.depthTest=!1;let H=wt(be(m.crumb),ee({tint:[.1,.31,.54],lump:.8,freq:.3,glow:.12}),Ct),Me=[],me=[],le=[],At=[];for(let A=0;A<Ct;A++)At.push({t:9,life:1});for(let A=0;A<jt;A++)me.push({t:9,life:1});for(let A=0;A<Xt;A++)le.push({t:9,life:1});let w={stage:"go",run:20,hat:h.mine?"mine":null,lost:!1,y:0,vy:0,gap:0,shock:0,slowT:0,slowV:0,peek:0,dodge:1,wet:!1,plan:{hat:0,cut:1},tally:{},mode:"title",s:20,o:0,vo:0,skid:0,drift:0,place:0,nose:0,tilt:0,speed:8,wheel:0,steer:0,yaw:0,lean:0,count:0,nextCoin:0,nextS:0,grab:0,party:0,view:0,time:0,camYaw:Ei(20),puffT:0,face:.5},Ot={x:0,y:0,seen:!1},X={l:0,r:0},y=1e6;function v(A){if(A.fly=-1,A.big=1,A.drop=1,A.pay=-1,A.extra){A.s=y;return}let G=w.nextCoin++,ut=w.mode==="drive"||w.mode==="both"&&G%2===0;A.i=G;let Tt;if(w.mode!=="title")for(;;){if(Tt=w.run+w.nextS-w.s,Tt>On-26){A.s=y;return}if(!(od(w).find(Ht=>Oe(Tt-Ht.at)<13)||mo.find(Ht=>Oe(Tt-Ht.at)<8)))break;w.nextS+=3}if(A.s=w.nextS,ut){A.o=3.4*Te(G*.95)+.9*Te(G*2.3),A.y=1.35,w.nextS+=w.mode==="both"?12:17;let Mt=_r.find(Ht=>Tt>Ht.at-30&&Tt<Ht.at+10);Mt?A.o=-Mt.side*3.3:w.mode!=="title"&&(A.o=E.coinAt(Tt)||A.o)}else{let Mt=G%2?1:-1;A.o=Mt*(3.3+2.9*Oe(Te(G*1.7)))*(w.mode==="both"&&G%4===1?-1:1),A.y=1.9+1.7*Oe(Te(G*2.9+1)),w.nextS+=12}}function N(A){w.nextS=w.s+A,w.nextCoin=0,Me.length=0;for(let G=0;G<ft+Ut;G++){let ut={extra:G>=ft,i:G,o:0,y:1.35};v(ut),Me.push(ut)}}function st(A){w.place=A,ga(A),M=_[A],_.forEach(ut=>{ut.root.visible=ut===M}),f.go(A),ne.material.uniforms.uTint.value.set(...ai[A].dust);let G=document.documentElement.classList;G.toggle("garden",A===1),G.toggle("found",Ft.found>0)}function et(A,G=!1){let{hat:ut,lost:Tt}=w;G&&(Ft.place=Ft.found=fn(_.length-1,w.place+1),Sr()),st(Ft.place),w.paused=!1,w.mode=A,w.stage="go",document.body.className=A;let Mt=A!=="title",Ht=G?k:w.next==="ride"||Ft.ride===0;G||(w.rode=w.next==="ride",Mt&&!Ht&&Ft.ride--),Ht!==k&&ht(Ht),w.riding=Ht,w.gift&&(w.gift=null,mt.visible=!1),w.giftWait=2.5,re("prize").className="",kt(),Object.assign(w,{s:Mt?0:20,run:Mt?0:20,o:0,vo:0,skid:0,drift:0,yaw:0,y:0,vy:0,gap:0,shock:0,slowT:0,peek:0,party:0,grab:0,nose:0,tilt:0,hat:h.mine?"mine":null,lost:!1,view:Mt?1:0,speed:Mt?2:8,tally:{},plan:{hat:Ye()<.6?0:1,cut:Ye()<.4?0:1,bee:Er(Ye()*3),grub:Er(Ye()*3)}}),G&&(Object.assign(w,{hat:ut,lost:Tt,y:10.5,vy:-1,party:1.6}),Jp()),w.camYaw=Ei(w.s),Mt&&w.next&&!Ht?f.force(w.next):f.plan(Mt,Ht),Mt&&(w.next=null,Kt());for(let oe of[me,le,At])for(let fe of oe)fe.t=9;E&&E.fresh(),O.price(0),q(Ft.coins,!0),N(34),qn.fresh(),Ot.x=0,Ot.seen=!1,bt=null,P.visible=!0}let yt=(A,G)=>{A.style.transform=`translateY(${(100-96*fn(1,G/ji)**.9).toFixed(1)}%)`},q=(A,G)=>{w.count=Ft.coins=A,G||Sr(),w.gift&&w.gift.t<1.3&&(A=ji),br(re("count"),A),yt(re("heap"),A),yt(re("heap2"),Ft.coins);let ut=re("counter");ut.classList.remove("bump"),ut.offsetWidth,A&&!G&&ut.classList.add("bump")},O={travel(){Qt(()=>et(w.mode,!0),!0)},mateHead(A,G){Y.updateWorldMatrix(!0,!1),A.set(0,G?0:.3,0).applyMatrix4(Y.matrixWorld)},slow(A,G){w.slowV=A,w.slowT=G},hop(A){w.vy=A,w.y=ei(w.y,.01)},party(A){w.party=A},count(A){w.tally[A]=(w.tally[A]||0)+1},price(A){re("price").style.display=A?"":"none",br(re("cost"),A)},spill(){let A=fn(5,w.count);if(!A){Sa();return}let G=0;O.mateHead(Lt);for(let ut of Me){if(G>=A)break;!ut.extra||ut.s!==y||ut.pay>=0||(Object.assign(ut,{s:w.s+14+G*5,o:$e(w.o*.5+(G%2?1:-1)*(.6+Ye()*2.4),-4,4),y:1.35,drop:0,wait:G*.05,from:Lt.clone()}),G++)}q(w.count-G),Sa(),Gp(G)},pay(A,G){let ut=0;O.mateHead(Lt);for(let Tt of Me){if(ut>=A)break;!Tt.extra||Tt.s!==y||Tt.pay>=0||(Object.assign(Tt,{pay:0,wait:ut*.11,from:Lt.clone(),to:G.clone()}),ut++)}q(w.count-A)},puffs(A,G){for(let ut of me){if(!G)break;if(ut.t<ut.life)continue;G--;let Tt=Ye()*6.283;Object.assign(ut,{t:0,life:.7+Ye()*.4,x:A.x+qs(Tt)*.4,y:.25,z:A.z+Te(Tt)*.4,vx:qs(Tt)*3,vy:.8+Ye(),vz:Te(Tt)*3,size:.45+Ye()*.4,r:Ye()*6})}},drops(A,G,ut,Tt){for(let Mt of At){if(!G)break;if(Mt.t<Mt.life)continue;G--;let Ht=Ye()*6.283,oe=.4+Ye()*.6;Object.assign(Mt,{t:0,life:Tt?.45:.8,x:A.x,y:A.y,z:A.z,vx:qs(Ht)*ut*oe,vz:Te(Ht)*ut*oe,vy:(Tt?1.6:3)+Ye()*ut,size:(Tt?.1:.16)+Ye()*.14})}},burst:(...A)=>rt(...A)};function it(A,G){A.fly>=0||A.drop<1||(A.fly=0,A.from=ni(Pe(A.s)+A.o,A.y,-A.s),w.grab=.45,w.target=A,G||Hs())}function _t(){let A=Gn.map(ut=>ut.id).filter(ut=>!Ft.won.includes(ut)),G=A.length?A[0]:Gn[Er(Ye()*Gn.length)].id;A.length&&Ft.won.push(G),Ft.toys.includes(G)||Ft.toys.push(G),w.gift={id:G,t:0},q(ei(0,w.count-ji),!0),Ms(),Yp(),re("counter").classList.add("full")}function gt(A,G){!w.gift&&w.stage==="go"&&w.mode!=="title"&&Ft.due>0&&(w.giftWait-=A)<0&&(Ft.due--,w.giftWait=7,_t());let ut=w.gift;if(!ut)return;let Tt=ut.t;ut.t+=A;let Mt=ut.t,Ht=k?5.6:3.7,oe=fe=>Tt<fe&&Mt>=fe;if(oe(1.3)&&(re("counter").classList.remove("full"),q(w.count,!0),O.party(3.2)),mt.visible=Mt>1&&Mt<2.5,mt.visible){let fe=fn(1,(Mt-1)/.45),qe=ei(0,Mt-1.45),nn=.22*lu(-qe*6)*qs(qe*24)*(Mt>1.45?1:0),Fe=Mt>2.25?1+(Mt-2.25)*1.6:1;mt.position.set(0,je(Ht+7,Ht,fe*fe),.6),mt.scale.set(Fe*(1+nn*.6),Fe*(1-nn),Fe*(1+nn*.6)),mt.rotation.set(0,.5,Mt>1.6?.13*Te((Mt-1.6)*34)*fn(1,(Mt-1.6)*2):0)}if(oe(1.45)&&Ti(),oe(2.5)){mt.getWorldPosition(Lt),O.burst(Lt.clone(),40,8),Zp(),Gs(),W.show(Ft.toys),W.pop(ut.id);let fe=Gn.findIndex(qe=>qe.id===ut.id);re("prize").firstElementChild.style.backgroundPosition=`${fe%7*100/6}% ${Er(fe/7)*100}%`,re("prize").className="on"}oe(2.7)&&uo(),Mt>5.4&&(re("prize").className="",w.gift=null)}function L(A,G){q(w.count+1),Zc(w.count-1),rt(G,7,3),w.count>=ji&&!w.gift?_t():w.count%10===0&&(w.party=2.2,Gs(),rt(G,26,6)),v(A)}function rt(A,G,ut){for(let Tt of le){if(!G)break;if(Tt.t<Tt.life)continue;G--;let Mt=Ye()*6.283,Ht=Ye();Tt.t=0,Tt.life=.6+Ye()*.5,Tt.x=A.x,Tt.y=A.y,Tt.z=A.z,Tt.vx=qs(Mt)*ut*Ht,Tt.vz=Te(Mt)*ut*Ht-w.speed*.8,Tt.vy=2+Ye()*ut,Tt.size=.12+Ye()*.14}}let vt=()=>{let A=null,G=1,ut=ni(),Tt=n.aspect;for(let Mt of Me){if(Mt.fly>=0||Mt.drop<1||Mt.s-w.s>(f.S.mist?40:62)||(ut.set(Pe(Mt.s)+Mt.o,Mt.y-bp(Pe(Mt.s)+Mt.o,-Mt.s,n.position),-Mt.s).project(n),ut.z>1||Oe(ut.x)>1.1))continue;let oe=au(n.position.x-Pe(Mt.s)-Mt.o,n.position.z+Mt.s),fe=.6/(oe*.4245),qe=au((ut.x-Ot.x)*Tt,ut.y-Ot.y)/ei(.17,fe*1.7);qe<G&&(G=qe,A=Mt)}return A},bt=null,Et="remote",Rt=A=>{Et="remote",Ot.x=A.clientX/innerWidth*2-1,Ot.y=1-A.clientY/innerHeight*2,Ot.seen=Ot.steer=!0,X.l=X.r=0},Wt=window.PointerEvent?"pointer":"mouse";addEventListener(Wt+"move",Rt,{passive:!0}),addEventListener(Wt+"down",A=>{if(Rt(A),lo(),Xe.S.on||w.paused||A.target.closest&&A.target.closest("button")||E.press(!0)||w.mode!=="collect"&&w.mode!=="both")return;let G=vt();G?it(G):(Ti(),w.grab=.25,w.target=null)});let xt="",Kt=()=>{re("about").textContent=w.next?`next drive: ${{fog:"fog",rain:"rain",storm:"thunderstorm",ride:"dinosaur ride"}[w.next]}`:xt};re("corner").onclick=()=>{if(w.mode!=="title"||It)return;let A=[null,"fog","rain","storm","ride"];w.next=A[(A.indexOf(w.next||null)+1)%A.length],lo(),Vs(),Kt();let G=w.next==="ride"||Ft.ride===0;G!==k&&(ht(G),w.riding=G)};let kt=()=>{let A=w.mode!=="title"&&Gt.on;re("tip").className=A?"on":"",w.tip=A?8:0},It=!1,Qt=(A,G)=>{It||(It=!0,G||(lo(),Vs(),A!=="title"&&Le()),re("wipe").className="on",setTimeout(()=>{typeof A=="function"?A():et(A),setTimeout(()=>{re("wipe").className="",It=!1},90)},230))},Le=()=>{try{if(!document.fullscreenElement){let A=document.documentElement.requestFullscreen();A&&A.catch(()=>{})}}catch{}};re("drive").onclick=()=>Qt("drive"),re("collect").onclick=()=>Qt("collect"),re("both").onclick=()=>Qt("both"),re("build").onclick=re("me").onclick=()=>Qt(()=>Xe.open(w.mode==="drive"?1:0)),re("home").onclick=re("home2").onclick=()=>Qt("title"),re("again").onclick=()=>Qt(w.mode),re("place").onclick=()=>Qt(()=>{Ft.place=Ft.place?0:Ft.found,Sr(),et("title")}),re("pads").onclick=()=>{lo(),Vs(),setTimeout(()=>{location.href=`pads.html?v=${15}`},150)};let un={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]},ii=()=>Xe.S.on||w.paused||w.mode==="title"||w.stage==="end",di=()=>{Qh(!1,0),Ma(0),ba(0)},Ss=A=>{A===!!w.paused||A&&(It||Xe.S.on||w.mode==="title"||w.stage==="end")||(w.paused=A,document.body.classList.toggle("paused",A),A?(di(),X.l=X.r=0):(Ot.seen=!1,document.activeElement&&document.activeElement.blur()),Vs())};re("onward").onclick=()=>Ss(!1),re("home3").onclick=()=>Qt("title"),re("halt").onclick=()=>Ss(!0),re("me3").onclick=re("me").onclick,addEventListener("keydown",A=>{let G=un[A.key];if(A.key==="Enter"&&!ii()&&!(document.activeElement&&document.activeElement.closest("button"))&&!A.repeat){A.preventDefault(),E.press(!1);return}if(G){if(A.preventDefault(),ii()){Et="pad",A.repeat||bs(...G);return}G[0]&&(G[0]<0?X.l=1:X.r=1,A.repeat||E.pick(G[0]))}});function bs(A,G){let ut=document.activeElement,Tt=[...document.querySelectorAll("button")].filter(nn=>nn.offsetWidth&&getComputedStyle(nn).visibility!=="hidden"),Mt=nn=>{let Fe=nn.getBoundingClientRect();return[Fe.left+Fe.width/2,Fe.top+Fe.height/2]};if(!Tt.includes(ut)){(Xe.S.on?re("shelf").firstChild:w.paused?re("onward"):w.stage==="end"?re("again"):A>0?re("collect"):re("drive")).focus({focusVisible:!0});return}let[Ht,oe]=Mt(ut),fe=null,qe=1e9;for(let nn of Tt){if(nn===ut)continue;let[Fe,sn]=Mt(nn),is=(Fe-Ht)*A+(sn-oe)*G,ss=Oe((Fe-Ht)*G)+Oe((sn-oe)*A);if(is<8||ss>is*2.2)continue;let Li=is*(ss<(A?ut.offsetHeight:ut.offsetWidth)*.4?.4:1)+ss*1.8;Li<qe&&(qe=Li,fe=nn)}fe&&(fe.focus({focusVisible:!0}),Hs())}let Gt={x:0,tilt:0,on:!1,down:!1,side:0,wait:0,back:!1,again:0},Qe=()=>{let A=document.activeElement&&document.activeElement.closest("button");return A&&A.offsetWidth&&getComputedStyle(A).visibility!=="hidden"?A:null},En=!1,ws=()=>{let A=Et==="pad"&&ii();if(A!==En&&(En=A,document.documentElement.classList.toggle("steer",A)),A&&!It&&!Qe()){let G=Xe.S.on?re("shelf").firstChild:w.paused?re("onward"):w.stage==="end"?re("again"):re("drive");G&&G.focus({focusVisible:!0})}};function Ar(A){if(ws(),(Gt.wait-=A)>0)return;let G=null,ut=0,Tt=0,Mt=!1,Ht=!1;try{for(let Fe of navigator.getGamepads?navigator.getGamepads():[])if(Fe&&Fe.connected&&Fe.axes.length>1&&Fe.buttons.length){let sn=Li=>!!(Fe.buttons[Li]&&Fe.buttons[Li].pressed),is=(sn(15)?1:0)-(sn(14)?1:0)||Fe.axes[0],ss=(sn(13)?1:0)-(sn(12)?1:0)||Fe.axes[1];G=Fe,Oe(is)>Oe(ut)&&(ut=is),Oe(ss)>Oe(Tt)&&(Tt=ss),Mt=Mt||sn(0)||sn(1)||sn(2)||sn(3),Ht=Ht||sn(8)||sn(9)||sn(16)||sn(17)||sn(4)&&sn(5)}}catch{G=null}if(!!G!==Gt.on&&(Gt.on=!!G,document.documentElement.classList.toggle("pad",Gt.on),kt()),!G){Gt.wait=.5,Gt.x=0;return}let oe=Et==="pad";(Mt||Ht||Oe(ut)>.5||Oe(Tt)>.5)&&(Et="pad"),Gt.x=Oe(ut)<.15?0:(ut-.15*Math.sign(ut))/.85;let fe=Oe(Tt)>Oe(ut)&&Oe(Tt)>.6?Math.sign(Tt):0,qe=fe?0:ut>.6?1:ut<-.6?-1:0,nn=(qe||fe)&&(qe!==Gt.side||fe!==Gt.tilt);if(nn?Gt.again=.45:(qe||fe)&&ii()&&(Gt.again-=A)<=0&&(Gt.again=.17,nn=!0),nn&&(ii()?oe&&Qe()&&bs(qe,fe):qe&&w.stage!=="go"&&E.pick(qe)),Gt.side=qe,Gt.tilt=fe,Mt&&!Gt.down)if(lo(),ii()){let Fe=Qe();Fe&&En&&Fe.click()}else E.press(!1);Gt.down=Mt,Ht&&!Gt.back&&(Xe.S.on?re("done").click():w.stage==="end"?Qt("title"):Ss(!w.paused)),Gt.back=Ht,ws()}addEventListener("keyup",A=>{A.key==="ArrowLeft"&&(X.l=0),A.key==="ArrowRight"&&(X.r=0)}),addEventListener("contextmenu",A=>A.preventDefault());let es=[720,810,900,1080],La=[24,25,30,48,50,60,72,75,90,100,120,144,165],So=+new URLSearchParams(location.search).get("q")||0,Pi=!1,qn={size:es.length-1,good:0,need:4,wait:30,hold:0,slow:0,sum:0,trial:null,n:0,t0:0,last:0,low:0,skip:2,fps:0,hz:60,work:0,gaps:[],fresh(){this.low=0,this.skip=2,this.slow=this.sum=0,this.trial&&(this.size=this.trial.from,this.trial=null,ns())},to(A){this.size=A,this.slow=this.sum=this.good=0,this.skip=1,ns()},tick(A,G=0){if(!this.t0){this.t0=this.last=A;return}this.gaps.push(A-this.last),this.last=A,this.work+=G,this.n++;let ut=A-this.t0;if(ut<1e3)return;this.fps=this.n*1e3/ut;let Tt=this.work/this.n,Mt=this.gaps.sort((fe,qe)=>fe-qe),Ht=1e3/Mt[Er(Mt.length*.25)],oe=La.find(fe=>Oe(fe-Ht)<fe*.03);this.hz=oe||Math.round(Ht),this.n=0,this.t0=A,this.work=0,this.gaps.length=0,this.skip>0?this.skip--:((!this.low||this.fps<this.low)&&(this.low=this.fps),!So&&!Pi&&this.judge(this.fps)),re("stats").textContent=`${Math.round(this.fps)} fps${this.low?` \xB7 lowest ${Math.round(this.low)}`:""} \xB7 ${i.height}p \xB7 screen ${this.hz} \xB7 work ${Tt.toFixed(1)} \xB7 v${15}`},judge(A){this.hold--;let G=this.hz>=48&&this.hz<60?this.hz:60;if(this.trial){let ut=this.trial;if(ut.sum+=A,++ut.n<2)return;this.trial=null,ut.sum/2>ut.before+2.5?(this.need=fn(90,this.need*4),this.good=0):(this.hold=this.wait,this.wait=fn(600,this.wait*4),this.to(ut.from))}else A<G*.9?(this.good=0,this.sum+=A,++this.slow>=2&&this.size>0&&this.hold<=0&&(this.trial={from:this.size,before:this.sum/this.slow,n:0,sum:0},this.to(ei(0,this.size-(this.size===es.length-1?2:1))))):(this.slow=this.sum=0,A>G*.95&&++this.good>=this.need&&this.size<es.length-1&&this.to(this.size+1))}};function ns(){let A=innerWidth/innerHeight,G=Math.round(innerHeight*(devicePixelRatio||1)),ut=So||fn(Pi?1440:es[qn.size],G);t.setSize(Math.round(ut*A),ut,!1),n.aspect=A,n.fov=A<1.4?62:46,n.updateProjectionMatrix()}addEventListener("resize",ns),ns(),document.addEventListener("visibilitychange",()=>{Bp(document.hidden),qn.n=0,qn.t0=0,qn.work=0,qn.gaps.length=0,qn.skip=2});let Xe=vm({kit:g,near:{get:(A,G)=>(I||g).get(A,G)},blob:pe,shadowMap:l,ute:P,paint:T,toys:W,onCoins:()=>q(Ft.coins,!0),onDone:()=>Qt(()=>{let A=Xe.S.hatWas,G=Ft.looks[0];Xe.close(),Pi=!1,zn&&(zn.dispose(),zn=null),qn.fresh(),ns(),pt();let ut=G.hat+G.dye;((w.mode==="title"||!w.lost)&&(w.hat==="mine"||!w.hat)||ut!==A)&&(w.hat=h.mine?"mine":null,w.lost=!1,E.skipShop()),q(Ft.coins,!0),k!==w.riding&&ht(w.riding),w.paused&&(zt(1e-4),di()),Ot.seen=!1,X.l=X.r=0,mn=performance.now()})}),zn=null,bo=new Jt(new wn(2,2),new an({depthTest:!1,depthWrite:!1,uniforms:{map:{value:null}},vertexShader:"varying vec2 p; void main(){ p = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:"uniform sampler2D map; varying vec2 p; void main(){ gl_FragColor = vec4(texture2D(map, p).rgb, 1.0); }"}));bo.frustumCulled=!1,Xe.paint=()=>{let A=i.width,G=i.height;zn?(zn.width!==A||zn.height!==G)&&zn.setSize(A,G):(zn=new Hn(A,G,{samples:4,minFilter:Ze,magFilter:Ze}),t.properties.get(zn).__useRenderToTexture=!1),t.setRenderTarget(zn),t.render(Xe.scene,Xe.camera),t.setRenderTarget(null),bo.material.uniforms.map.value=zn.texture,t.render(bo,Xe.camera)};let wo=Xe.open;Xe.open=A=>{Xe.S.hatWas=Ft.looks[0].hat+Ft.looks[0].dye,di(),f.clear(),k&&ht(!1),at.visible=!1,wo(A),Pi=!0,qn.fresh(),ns()};let E=om({scene:e,M:m,geo:h,bigShadow:c,greenShadow:p,blob:pe,G:w,ptr:Ot,camera:n,act:O}),V=new Ne,lt=new on,Q=new on,nt=new oi,Lt=ni(),qt=ni(),Dt=ni(),Nt=ni(),te=ni(0,-1,0),ie=ni(),Se=ni(),Zt=ni(),ue=ni(),He=(A,G,ut,Tt,Mt,Ht,oe,fe,qe=0,nn=0,Fe=0)=>{A.setMatrixAt(G,V.compose(Lt.set(ut,Tt,Mt),lt.setFromEuler(nt.set(qe,nn,Fe)),qt.set(Ht,oe,fe)))},Be=A=>(A=$e(A,0,1),A*A*(3-2*A)),Ve=A=>{let G=$e((A-.6)/.2,0,1),ut=Te(G*ui);return{along:Be(A/.46),y:A<.3?5.7*Te(A/.3*ui/2):A<.6?je(5.7,2.3,((A-.3)/.3)**2):A<.8?2.3+.1*Te(G*38)*ut:je(2.3,-5.2,((A-.8)/.2)**2),pitch:A<.14?.5*Be(A/.14):je(.5,-ui/2,Be((A-.14)/.38)),roll:.13*Te(G*32)*ut}},pn=.5;function zt(A){w.time+=A,ge.uTime.value=w.time,Ar(A);let G=w.mode!=="title",ut=w.mode==="drive"||w.mode==="both",Tt=E.leap(),Mt=w.mode==="drive"?13:w.mode==="both"?10:w.mode==="collect"?8.5:8;w.slowT=ei(0,w.slowT-A),w.shock=ei(0,w.shock-A),w.wet&&(Mt=fn(Mt,8.5)),w.slowT>0&&(Mt=fn(Mt,w.slowV));let Ht=Mt;G&&(Mt=E.speed(Mt)),w.speed+=(Mt-w.speed)*hi(w.slowT>0||Mt<Ht?7:1.7,A),Mt===0&&w.speed<.05&&(w.speed=0),Tt>=0&&(w.speed=0);let oe=Tt>=0?Ve(Tt):null;oe?w.from||(w.from={o:w.o,run:w.run}):w.from=null,oe&&(w.vo=0,w.o=je(w.from.o,0,oe.along));let fe=1.2*Te(w.time*.5),qe=null;ut&&(w.mode==="drive"&&(X.l||X.r)&&w.stage==="go"&&(Ot.x=$e(Ot.x+(X.r-X.l)*A*1.4,-.75,.75),Ot.seen=!0),Gt.x?(qe=Math.sign(Gt.x)*Math.pow(Oe(Gt.x),1.4),fe=w.o+qe*3,Ot.steer=!1):w.mode==="drive"&&Ot.seen&&Ot.steer!==!1?fe=Ot.x*n.aspect*.4245*10.5/(1-pn):(fe=Gt.on?w.o:0,Gt.on&&(qe=0)),fe=$e(fe,-E.edge(-1),E.edge(1)));let nn=fe;G&&(fe=E.drift(fe));let Fe=ut&&w.stage==="go"&&fe===nn,sn=Math.sign(w.vo),is=G&&Fe?f.wet:0,ss=sn&&w.o*sn>E.edge(sn)-.6?1:1-.62*is,Li;if(Fe&&qe!==null){let tt=$e(qe*6.5,(-E.edge(-1)-w.o)*3,(E.edge(1)-w.o)*3);Li=(tt-w.vo)*(Oe(tt)<Oe(w.vo)?8:5)*ss,w.skid=tt-w.vo}else{let tt=Fe?4.4:ut&&w.stage==="go"?6.5:2.4,ve=(fe-w.o)*tt/2;Li=((Fe?$e(ve,-7.5,7.5):ve)-w.vo)*2*tt*ss,w.skid=$e(ve,-7.5,7.5)-w.vo}if(w.drift+=($e(w.skid*.055,-.26,.26)*is-w.drift)*hi(6,A),w.vo=$e(w.vo+Li*A,-11,11),w.stage==="go"||Tt>=0?w.o+=w.vo*A:w.vo=0,w.s+=w.speed*A,w.run+=w.speed*A,w.s>Ee){w.s-=Ee,G||(w.run-=Ee),w.nextS-=Ee;for(let tt of Me)tt.s!==y&&(tt.s-=Ee),tt.from&&(tt.from.z+=Ee);for(let tt of[me,le,At])for(let ve of tt)ve.z+=Ee}(w.y>0||w.vy>0)&&(w.vy-=17*A,w.y+=w.vy*A,w.y<=0&&(w.y=0,w.vy<-2.4?(w.vy*=-.38,w.y=.01,Ti(),Oe(w.o)<ke&&!w.wet&&O.puffs(ue.set(Pe(w.s)+w.o,0,-w.s+1),5)):w.vy=0));let gd=Ei(w.s),Eo=Pe(w.s)+w.o,Zs=-w.s,Em=ou(gd*ei(w.speed,1)+w.vo,ei(w.speed,1));w.yaw+=(Em-w.yaw)*hi(16,A),w.steer+=($e((fe-w.o)*.16+(Ei(w.s+6)-gd)*1.2,-.55,.55)-w.steer)*hi(18,A),w.lean+=($e(-Li*.0016,-.09,.09)-w.lean)*hi(9,A);let xd=Oe(w.o)<ke-.6,uu=xd?.012:.03,tn=w.time,Da=oe?oe.y:w.y,hu=oe?Zs-oe.along*(On-1.5-w.from.run):Zs,du=oe?je(Eo,Pe(w.s+On-w.run),oe.along):Eo;P.visible=Tt<1;let Na=(-w.yaw-w.drift)*(oe?1-oe.along:1);P.position.set(du,Da,hu),oe?P.rotation.set(oe.pitch,Na,oe.roll,"YXZ"):(w.tilt+=((w.y>.02?w.nose:0)-w.tilt)*hi(11,A),P.rotation.set($e(w.vy*.02,-.12,.12)+w.tilt,Na,0,"YXZ")),St.position.set(du-ln[0]*Da*.6,.055,hu-ln[2]*Da*.6),St.rotation.y=at.rotation.y=Na,at.position.copy(St.position),St.visible=Tt<.36&&!k,at.visible=Tt<.36&&k;let fu=fn(1,w.speed/6),Tm=uu*(Te(tn*21)+Te(tn*33.7))*fu+.006*Te(tn*40)+.012;for(let tt of S)tt.shell.rotation.set(uu*.35*Te(tn*17)*fu,0,-w.lean+uu*.4*Te(tn*13.3)*fu),tt.shell.position.y=Tm+.9*Oe(tt.shell.rotation.z)+1.7*Oe(tt.shell.rotation.x);if(S[0].g.position.z=-w.gap,S[1].g.position.z=w.gap*.85,S[0].g.rotation.x=$e(w.gap,-.2,1.3)*.14,S[1].g.rotation.x=-$e(w.gap,-.2,1.3)*.12,P.scale.z=w.gap<0?1+w.gap:1,w.wheel-=w.speed*A/.52,x.forEach((tt,ve)=>{tt.w.rotation.x=w.wheel,tt.hub.rotation.y=ve<2?-w.steer:0}),k){let tt=E.friend,ve=null;if(tt){let Ge=ou(-(tt.x-du),-(tt.z-hu));ve=$e(Ge-Na,-1.25,1.25)}K.root.rotation.z=-w.lean*1.2,K.root.position.y=oe?-.9*oe.along:0,K.step(A,tn,{speed:w.speed,steer:w.steer,up:Da,shock:w.shock>0,party:w.party>0,look:ve,dive:oe?oe.along:0,low:!G})&&G&&qp(w.foot=!w.foot),!w.rode&&w.run>240&&G&&(w.rode=!0,Ft.ride=dd(),Sr())}else W.step(A,tn,w.speed,w.steer,$e(-w.face,-1.2,1.2));gt(A,tn),w.tip>0&&(w.tip-=A)<=0&&(re("tip").className="");let $s=w.grab>0&&w.target?w.target:null,_d=1e9;if(!$s)for(let tt of Me){let ve=tt.s-w.s;tt.fly<0&&tt.drop>=1&&ve>-2&&ve<26&&ve<_d&&(_d=ve,$s=tt)}w.grab=ei(0,w.grab-A),w.party=ei(0,w.party-A),P.updateMatrixWorld();let Rr=.35*Te(tn*.6),Ua=0,To=0,Am=0;$s&&(Nt.set(Pe($s.s)+$s.o,$s.y,-$s.s),D.worldToLocal(Nt),Rr=$e(ou(Nt.x,-Nt.z+1.5)*1.15,-1.7,1.7),To=$e(1-(au(Nt.x,Nt.z)-3)/14,.25,1),Ua=$e((Nt.y-1)*.12,0,.5)),w.mode==="title"&&(Rr=Te(tn*.7)*.5),E.lookAtStall?(Rr=1.25,Ua=.15,To=0):(w.stage==="chest"||w.stage==="open")&&(Rr=0,To=0),w.party>0&&(Rr=w.party>.5?ui-.35:0),ct(w.stage==="shop"),w.hat!==ot&&(ot=w.hat,z.setHat(w.hat?h[w.hat]:null,w.hat==="mine"?(vs[Ft.looks[0].hat]||{}).over:"top")),z.sway(tn,w.speed*.5),Z.head.rotation.y=$e(-w.steer*.7,-.4,.4),w.face+=(Rr-w.face)*hi(w.party?7:8,A),F.rotation.y=-w.face,Y.rotation.set(-Ua*.6,0,.05*Te(tn*3)),z.legs.rotation.y=-w.face*.75,D.position.y=dt[1]+(w.party>0?Oe(Te(tn*9))*.28:0)+(k?0:ei(0,d.position.y));let Fa=w.grab>0;$.forEach((tt,ve)=>{let Ge=ve?1:-1,vn=ve===1;Am=vn,w.shock>0?Nt.set(Ge*(.35+.1*Te(tn*30)),1,-.1):w.party>0?Nt.set(Ge*(.55+.25*Te(tn*16)),1,.1):w.mode==="title"&&vn?Nt.set(.75+.35*Te(tn*7),1,-.2):vn&&(To>0||Fa)?Nt.set(.25,je(-.1,.75,Fa?1:To)+Ua,Fa?-1.1:-.75):Nt.set(Ge*.85,-.75+.08*Te(tn*5),.15),Q.setFromUnitVectors(te,Nt.normalize()),tt.quaternion.slerp(Q,hi(Fa?26:9,A))}),$[1].updateWorldMatrix(!0,!1),Dt.set(0,-.55,0).applyMatrix4($[1].matrixWorld),bt=(w.mode==="collect"||w.mode==="both")&&Ot.seen&&w.stage==="go"?vt():null;let pi=0,vd=0,yd=0;if(Me.forEach(tt=>{let ve=Pe(tt.s)+tt.o,Ge=tt.y+.12*Te(tn*2.6+tt.i),vn=-tt.s,yn=1,Es=.55*Te(tn*2.1+tt.i*.8);if(tt.pay>=0){tt.wait-=A,tt.wait<0&&(tt.pay+=A/.55);let Mn=fn(1,tt.pay);ve=je(tt.from.x,tt.to.x,Mn),Ge=je(tt.from.y,tt.to.y,Mn)+Te(Mn*ui)*1.6,vn=je(tt.from.z,tt.to.z,Mn),yn=tt.pay>0?.75:0,Es=Mn*10,tt.pay>=1&&(tt.pay=-1,yn=0)}else if(tt.drop<1){tt.wait-=A,tt.wait<0&&(tt.drop=fn(1,tt.drop+A/.75));let Mn=tt.drop;ve=je(tt.from.x,ve,Mn),vn=je(tt.from.z,vn,Mn),Ge=je(tt.from.y,tt.y,Mn)+Te(Mn*ui)*3,yn=tt.wait<0?fn(1,Mn*8):0,Es=Mn*12}else if(tt.fly<0){let Mn=tt.s-w.s-.6;ut&&w.stage==="go"&&Oe(Mn)<2.3&&Oe(tt.o-w.o)<2.7?it(tt,!0):Mn<-10&&v(tt),tt.big+=((tt===bt?1.4:w.mode==="collect"?1.12:1)-tt.big)*hi(14,A),yn=w.mode==="title"?0:tt.big*$e((95-Mn)/15,0,1)}if(tt.fly>=0){let Mn=tt.from.distanceTo(Dt);tt.dur=tt.dur&&tt.fly>0?tt.dur:$e(Mn*.018,.2,.5),tt.fly+=A/tt.dur;let Ao=fn(1,tt.fly),za=Ao*Ao*(3-2*Ao);ve=je(tt.from.x,Dt.x,za),Ge=je(tt.from.y,Dt.y+.35,za)+Te(Ao*ui)*.8,vn=je(tt.from.z,Dt.z,za),yn=je(tt.big,.55,za),Es=Ao*9,w.grab=ei(w.grab,.1),w.target=tt,tt.fly>=1&&(tt.fly=-1,tt.dur=0,L(tt,Dt),yn=0)}let Ed=.22*Te(tt.i*2.3),Td=1+.045*Te(tt.i*3.7);if(yn<.01)return;let Lm=pi++;tt.fly<0&&tt.s-w.s>24?He(Pt,yd++,ve,Ge,vn,yn,yn*Td,yn,0,-w.camYaw+Es,Ed):He(Vt,vd++,ve,Ge,vn,yn,yn*Td,yn,0,-w.camYaw+Es,Ed);let Ad=Ge/ln[1];He(xe,Lm,ve-ln[0]*Ad,0,vn-ln[2]*Ad,1.5*yn,1,1.15*yn)}),xe.count=pi,Vt.count=vd,Pt.count=yd,Pt.instanceMatrix.needsUpdate=Vt.instanceMatrix.needsUpdate=xe.instanceMatrix.needsUpdate=!0,w.puffT-=A,w.puffT<=0&&f.wet>.35&&!w.wet&&w.speed>3&&w.y<.1&&Tt<0){w.puffT=.11-.07*fn(1,Oe(w.drift)*4),w.side=!w.side;let tt=w.side?1:-1;O.drops(ue.set(Eo+tt*1,.12,Zs+1.7),1,.9,!0)}if(w.puffT<=0&&xd&&!w.wet&&w.speed>1&&w.y<.1&&Tt<0){w.puffT=.34/w.speed,w.side=!w.side;let tt=me.find(ve=>ve.t>=ve.life);if(tt){let ve=w.side?1:-1,Ge=qs(w.yaw),vn=Te(w.yaw),yn=ve*.98,Es=1.75+Ye()*.3;Object.assign(tt,{t:0,life:.75+Ye()*.5,x:Eo+yn*Ge-Es*vn,y:.16,z:Zs+Es*Ge+yn*vn,vx:ve*(.9+Ye()*1.9)+w.vo*.4,vy:.5+Ye()*1,vz:-w.speed*.8,size:.3+Ye()*.32,r:Ye()*6})}}pi=0,me.forEach(tt=>{if(tt.t+=A,tt.t>=tt.life)return;let ve=pi++,Ge=tt.t/tt.life,vn=tt.size*fn(1,Ge*5)*(.45+Ge*1.5)*fn(1,(1-Ge)*2.2);tt.vz*=lu(-1.5*A),tt.vx*=lu(-1.2*A),tt.x+=tt.vx*A,tt.y+=tt.vy*A,tt.z+=tt.vz*A,He(ne,ve,tt.x,tt.y,tt.z,vn,vn*.86,vn,tt.r+Ge*1.5,tt.r,Ge)}),ne.count=pi,ne.instanceMatrix.needsUpdate=!0,pi=0,le.forEach(tt=>{if(tt.t+=A,tt.t>=tt.life)return;let ve=pi++;tt.vy-=9*A,tt.x+=tt.vx*A,tt.y+=tt.vy*A,tt.z+=tt.vz*A;let Ge=tt.size*fn(1,(1-tt.t/tt.life)*3);He($t,ve,tt.x,tt.y,tt.z,Ge*1.25,Ge*(.75+ve%3*.15),Ge,tt.t*7,tt.t*5,ve)}),$t.count=pi,$t.instanceMatrix.needsUpdate=!0,pi=0,At.forEach(tt=>{if(tt.t+=A,tt.t>=tt.life||tt.y<0){tt.t=9;return}let ve=pi++;tt.vy-=12*A,tt.x+=tt.vx*A,tt.y+=tt.vy*A,tt.z+=tt.vz*A;let Ge=tt.size*fn(1,(1-tt.t/tt.life)*3);He(H,ve,tt.x,tt.y,tt.z,Ge,Ge*1.25,Ge,tt.t*4,0,0)}),H.count=pi,H.instanceMatrix.needsUpdate=!0;let pu=E.step(A,tn);if(pu&&!w.wet&&G&&kp(),w.wet=pu,pu&&w.speed>1&&(w.sprayT=(w.sprayT||0)-A)<0){w.sprayT=.045,w.side=!w.side;let tt=w.side?1:-1;O.drops(ue.set(Eo+tt*1.05,.15,Zs+(Ye()-.4)*3),1,1.8)}let Rm=ou(Pe(w.s+16)-Pe(w.s),16);w.camYaw+=(Rm-w.camYaw)*hi(3,A),w.view+=((G?1:0)-w.view)*hi(2.6,A),Oe(w.view-(G?1:0))<.002&&(w.view=G?1:0);let Js=w.view,Cr=k?1:0,Cm=je(ui+.86+.1*Te(tn*.25),0,Js),Md=je(10.4+2.6*Cr,9.3+2.4*Cr,Js)+Te(Js*ui)*2.5,Pm=je(2.3+.5*Cr,4.7+2.1*Cr,Js),Im=je(1,pn,Js),Sd=Pe(w.s)+Im*w.o,bd=w.camYaw+Cm;n.position.set(Sd-Te(bd)*Md,Pm,Zs+qs(bd)*Md);let wd=je(0,7,Js);ie.set(Sd+Te(w.camYaw)*wd,je(.1+1.1*Cr,1.15+.3*Cr,Js),Zs-qs(w.camYaw)*wd),n.lookAt(ie);let mu=G&&E.camera(Se,Zt);if(w.peek+=((mu?1:0)-w.peek)*hi(E.cutting?6:mu?2.6:3.2,A),!mu&&w.peek<.003&&(w.peek=0),w.peek>0){let tt=w.peek*w.peek*(3-2*w.peek);n.position.lerp(Se,tt),ie.lerp(Zt,tt)}n.lookAt(ie),n.updateMatrixWorld();let Oa=re("hint"),Ba=G&&E.hint(ue);Ba&&(ue.project(n),Oa.style.transform=`translate(${((ue.x+1)/2*innerWidth).toFixed(1)}px, ${((1-ue.y)/2*innerHeight).toFixed(1)}px)`),Ba!==Oa.on&&(Oa.on=Ba,Oa.style.display=Ba?"block":"none"),M.update(w.s,n.position,tn,!G),f.step(A),Qh(G&&Tt<0&&!k,$e(Oe(w.vo)/8,0,1))}for(let A of _)A.showAll(!0);ht(!0),K.colour([24,154,148]),mt.visible=!0,W.show(Gn.map(A=>A.id)),zt(.016),S.forEach(A=>{A.g.visible=!0}),at.visible=mt.visible=!0,E.showAll(!0),f.showAll(!0);for(let A of[Vt,Pt,xe,ne,$t,H])A.count=1;t.compile(e,n),t.render(e,n),wo(0),Xe.step(.016),P.visible=!0,t.compile(Xe.scene,Xe.camera),Xe.paint(),Xe.close(),zn.dispose(),zn=null,f.showAll(!1),w.riding=Ft.ride===0,ht(w.riding),mt.visible=!1,pt(),q(Ft.coins,!0),zt(.016);for(let A of _)A.showAll(!1);E.showAll(!1),st(Ft.place),w.camYaw=Ei(w.s),E.fresh(),f.force("sun"),zt(.016),document.body.className="title",re("loading").remove();let mn=performance.now(),De=0;window.ASSETS||fetch(md("people.bin")).then(A=>A.ok?A.arrayBuffer():Promise.reject(A.status)).then(A=>{I=cd(Xc(A)),Xe.redress()}).catch(()=>{});function Ii(A){requestAnimationFrame(Ii);let G=$e((A-mn)/1e3,.001,.05);mn=A;let ut=performance.now();qn.tick(A,De),Xe.S.on?(Ar(G),Xe.step(G),Xe.paint()):w.paused?(Ar(G),t.render(e,n)):(zt(G),t.render(e,n)),De=performance.now()-ut}requestAnimationFrame(Ii);let gn=t.getContext(),Ys=gn.getExtension("WEBGL_debug_renderer_info"),fi=/Chrom(?:e|ium)\/(\d+)/.exec(navigator.userAgent);xt=`${fi?"Chromium "+fi[1]:"browser ?"} \xB7 ${Ys?gn.getParameter(Ys.UNMASKED_RENDERER_WEBGL):"?"} \xB7 ${innerWidth}\xD7${innerHeight}`,Kt(),window.__game={settle:st,lands:_,mount:ht,ride:K,toys:W,full:_t,gift:mt,about:Kt,get riding(){return k},G:w,coins:Me,renderer:t,stats:qn,ptr:Ot,camera:n,step:zt,scene:e,level:E,go:et,act:O,choose:Qt,stick:Gt,builder:Xe,saved:Ft,dress:pt,buddy:z,driver:Z,weather:f},window.ASSETS||fetch("version.json?t="+Date.now(),{cache:"no-store"}).then(A=>A.json()).then(({version:A})=>{A!==15&&new URLSearchParams(location.search).get("v")!==String(A)&&location.replace(`?v=${A}`)}).catch(()=>{})}Jy();})();
