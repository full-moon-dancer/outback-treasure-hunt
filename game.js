/* Includes three.js, MIT licence, https://threejs.org */
(()=>{var sm=0,xf=1,rm=2;var Gl=1,om=2,Wa=3,Jr=0,wi=1,Ks=2,Io=0,Ga=1,yf=2,vf=3,_f=4,Qu=5;var Po=100,am=101,lm=102,cm=103,um=104,ql=200,eh=201,th=202,hm=203,bf=204,Sf=205,dm=206,fm=207,pm=208,mm=209,gm=210,xm=211,ym=212,vm=213,_m=214,_u=0,bu=1,Su=2,Ua=3,Mu=4,wu=5,Eu=6,Tu=7,Mf=0,bm=1,Sm=2,js=0,wf=1,Ef=2,Tf=3,Af=4,Rf=5,Cf=6,If=7;var Pf=300,Mr=301,Zr=302,Xl=303,Yl=304,Gr=1e3,qs=1001,Au=1002,Hn=1003,nh=1004;var Lf=1005;var si=1006,Mm=1007;var Qs=1008;var cs=1009,Df=1010,Nf=1011,qa=1012,ih=1013,Ls=1014,us=1015,Ds=1016,sh=1017,rh=1018,Lo=1020,Uf=35902,Ff=35899,Of=1021,Bf=1022,Vi=1023,Ys=1026,er=1027,oh=1028,ah=1029,Kr=1030,lh=1031;var ch=1033,$l=33776,Jl=33777,Zl=33778,Kl=33779,uh=35840,hh=35841,dh=35842,fh=35843,ph=36196,mh=37492,gh=37496,xh=37488,yh=37489,jl=37490,vh=37491,_h=37808,bh=37809,Sh=37810,Mh=37811,wh=37812,Eh=37813,Th=37814,Ah=37815,Rh=37816,Ch=37817,Ih=37818,Ph=37819,Lh=37820,Dh=37821,Nh=36492,Uh=36494,Fh=36495,Oh=36283,Bh=36284,Ql=36285,kh=36286;var Tl=2300,Ru=2301,xu=2302,hf=2303,df=2400,ff=2401,pf=2402;var wm=3200;var kf=0,Em=1,wr="",as="srgb",Eo="srgb-linear",Al="linear",Cn="srgb";var yu=7680;var Tm=519,Am=512,Rm=513,Cm=514,zf=515,Im=516,Pm=517,Hf=518,Vf=519,Lm=35044,ec=35048;var Wf="300 es",vs=2e3,Rl=2001;function h1(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var d1={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(d1.Float16Array=Float16Array);function f1(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Fa(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Dm(){let i=Fa("canvas");return i.style.display="block",i}var P0={},Oa=null;function Gf(...i){let e="THREE."+i.shift();Oa?Oa("log",e,...i):console.log(e,...i)}function Nm(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function jt(...i){i=Nm(i);let e="THREE."+i.shift();if(Oa)Oa("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Zt(...i){i=Nm(i);let e="THREE."+i.shift();if(Oa)Oa("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Xs(...i){let e=i.join(" ");e in P0||(P0[e]=!0,jt(...i))}function Um(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Fm={[_u]:_u,[Su]:Eu,[Mu]:Mu,[Ua]:wu,[bu]:bu,[Eu]:Su,[Tu]:Tu,[wu]:Ua},$s=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Ci=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Hd=Math.PI/180,Cu=180/Math.PI;function tc(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ci[i&255]+Ci[i>>8&255]+Ci[i>>16&255]+Ci[i>>24&255]+"-"+Ci[e&255]+Ci[e>>8&255]+"-"+Ci[e>>16&15|64]+Ci[e>>24&255]+"-"+Ci[t&63|128]+Ci[t>>8&255]+"-"+Ci[t>>16&255]+Ci[t>>24&255]+Ci[n&255]+Ci[n>>8&255]+Ci[n>>16&255]+Ci[n>>24&255]).toLowerCase()}function xn(i,e,t){return Math.max(e,Math.min(t,i))}function p1(i,e){return(i%e+e)%e}function Vd(i,e,t){return(1-t)*i+t*e}function zh(i){return Math.pow(2,Math.floor(Math.log2(i)))}function qf(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function m1(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=qf(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function g1(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=qf(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Zf=class Zf{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=xn(this.x,e.x,t.x),this.y=xn(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=xn(this.x,e,t),this.y=xn(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(xn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(xn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Zf.prototype.isVector2=!0;var cn=Zf,Gn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,l){let a=n[s+0],c=n[s+1],p=n[s+2],m=n[s+3],u=r[o+0],g=r[o+1],v=r[o+2],w=r[o+3];if(m!==w||a!==u||c!==g||p!==v){let d=a*u+c*g+p*v+m*w;d<0&&(u=-u,g=-g,v=-v,w=-w,d=-d);let h=1-l;if(d<.9995){let b=Math.acos(d),M=Math.sin(b);h=Math.sin(h*b)/M,l=Math.sin(l*b)/M,a=a*h+u*l,c=c*h+g*l,p=p*h+v*l,m=m*h+w*l}else{a=a*h+u*l,c=c*h+g*l,p=p*h+v*l,m=m*h+w*l;let b=1/Math.sqrt(a*a+c*c+p*p+m*m);a*=b,c*=b,p*=b,m*=b}}e[t]=a,e[t+1]=c,e[t+2]=p,e[t+3]=m}static multiplyQuaternionsFlat(e,t,n,s,r,o){let l=n[s],a=n[s+1],c=n[s+2],p=n[s+3],m=r[o],u=r[o+1],g=r[o+2],v=r[o+3];return e[t]=l*v+p*m+a*g-c*u,e[t+1]=a*v+p*u+c*m-l*g,e[t+2]=c*v+p*g+l*u-a*m,e[t+3]=p*v-l*m-a*u-c*g,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,l=Math.cos,a=Math.sin,c=l(n/2),p=l(s/2),m=l(r/2),u=a(n/2),g=a(s/2),v=a(r/2);switch(o){case"XYZ":this._x=u*p*m+c*g*v,this._y=c*g*m-u*p*v,this._z=c*p*v+u*g*m,this._w=c*p*m-u*g*v;break;case"YXZ":this._x=u*p*m+c*g*v,this._y=c*g*m-u*p*v,this._z=c*p*v-u*g*m,this._w=c*p*m+u*g*v;break;case"ZXY":this._x=u*p*m-c*g*v,this._y=c*g*m+u*p*v,this._z=c*p*v+u*g*m,this._w=c*p*m-u*g*v;break;case"ZYX":this._x=u*p*m-c*g*v,this._y=c*g*m+u*p*v,this._z=c*p*v-u*g*m,this._w=c*p*m+u*g*v;break;case"YZX":this._x=u*p*m+c*g*v,this._y=c*g*m+u*p*v,this._z=c*p*v-u*g*m,this._w=c*p*m-u*g*v;break;case"XZY":this._x=u*p*m-c*g*v,this._y=c*g*m-u*p*v,this._z=c*p*v+u*g*m,this._w=c*p*m+u*g*v;break;default:jt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],l=t[5],a=t[9],c=t[2],p=t[6],m=t[10],u=n+l+m;if(u>0){let g=.5/Math.sqrt(u+1);this._w=.25/g,this._x=(p-a)*g,this._y=(r-c)*g,this._z=(o-s)*g}else if(n>l&&n>m){let g=2*Math.sqrt(1+n-l-m);this._w=(p-a)/g,this._x=.25*g,this._y=(s+o)/g,this._z=(r+c)/g}else if(l>m){let g=2*Math.sqrt(1+l-n-m);this._w=(r-c)/g,this._x=(s+o)/g,this._y=.25*g,this._z=(a+p)/g}else{let g=2*Math.sqrt(1+m-n-l);this._w=(o-s)/g,this._x=(r+c)/g,this._y=(a+p)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(xn(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,l=t._x,a=t._y,c=t._z,p=t._w;return this._x=n*p+o*l+s*c-r*a,this._y=s*p+o*a+r*l-n*c,this._z=r*p+o*c+n*a-s*l,this._w=o*p-n*l-s*a-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,l=this.dot(e);l<0&&(n=-n,s=-s,r=-r,o=-o,l=-l);let a=1-t;if(l<.9995){let c=Math.acos(l),p=Math.sin(c);a=Math.sin(a*c)/p,t=Math.sin(t*c)/p,this._x=this._x*a+n*t,this._y=this._y*a+s*t,this._z=this._z*a+r*t,this._w=this._w*a+o*t,this._onChangeCallback()}else this._x=this._x*a+n*t,this._y=this._y*a+s*t,this._z=this._z*a+r*t,this._w=this._w*a+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Kf=class Kf{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(L0.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(L0.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,l=e.z,a=e.w,c=2*(o*s-l*n),p=2*(l*t-r*s),m=2*(r*n-o*t);return this.x=t+a*c+o*m-l*p,this.y=n+a*p+l*c-r*m,this.z=s+a*m+r*p-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=xn(this.x,e.x,t.x),this.y=xn(this.y,e.y,t.y),this.z=xn(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=xn(this.x,e,t),this.y=xn(this.y,e,t),this.z=xn(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(xn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,l=t.y,a=t.z;return this.x=s*a-r*l,this.y=r*o-n*a,this.z=n*l-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Wd.copy(this).projectOnVector(e),this.sub(Wd)}reflect(e){return this.sub(Wd.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(xn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Kf.prototype.isVector3=!0;var le=Kf,Wd=new le,L0=new Gn,jf=class jf{constructor(e,t,n,s,r,o,l,a,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,l,a,c)}set(e,t,n,s,r,o,l,a,c){let p=this.elements;return p[0]=e,p[1]=s,p[2]=l,p[3]=t,p[4]=r,p[5]=a,p[6]=n,p[7]=o,p[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],l=n[3],a=n[6],c=n[1],p=n[4],m=n[7],u=n[2],g=n[5],v=n[8],w=s[0],d=s[3],h=s[6],b=s[1],M=s[4],_=s[7],E=s[2],S=s[5],f=s[8];return r[0]=o*w+l*b+a*E,r[3]=o*d+l*M+a*S,r[6]=o*h+l*_+a*f,r[1]=c*w+p*b+m*E,r[4]=c*d+p*M+m*S,r[7]=c*h+p*_+m*f,r[2]=u*w+g*b+v*E,r[5]=u*d+g*M+v*S,r[8]=u*h+g*_+v*f,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],l=e[5],a=e[6],c=e[7],p=e[8];return t*o*p-t*l*c-n*r*p+n*l*a+s*r*c-s*o*a}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],l=e[5],a=e[6],c=e[7],p=e[8],m=p*o-l*c,u=l*a-p*r,g=c*r-o*a,v=t*m+n*u+s*g;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);let w=1/v;return e[0]=m*w,e[1]=(s*c-p*n)*w,e[2]=(l*n-s*o)*w,e[3]=u*w,e[4]=(p*t-s*a)*w,e[5]=(s*r-l*t)*w,e[6]=g*w,e[7]=(n*a-c*t)*w,e[8]=(o*t-n*r)*w,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,l){let a=Math.cos(r),c=Math.sin(r);return this.set(n*a,n*c,-n*(a*o+c*l)+o+e,-s*c,s*a,-s*(-c*o+a*l)+l+t,0,0,1),this}scale(e,t){return Xs("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Gd.makeScale(e,t)),this}rotate(e){return Xs("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Gd.makeRotation(-e)),this}translate(e,t){return Xs("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Gd.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};jf.prototype.isMatrix3=!0;var tn=jf,Gd=new tn,D0=new tn().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),N0=new tn().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function x1(){let i={enabled:!0,workingColorSpace:Eo,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Cn&&(s.r=br(s.r),s.g=br(s.g),s.b=br(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Cn&&(s.r=Na(s.r),s.g=Na(s.g),s.b=Na(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===wr?Al:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Eo]:{primaries:e,whitePoint:n,transfer:Al,toXYZ:D0,fromXYZ:N0,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:as},outputColorSpaceConfig:{drawingBufferColorSpace:as}},[as]:{primaries:e,whitePoint:n,transfer:Cn,toXYZ:D0,fromXYZ:N0,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:as}}}),i}var gn=x1();function br(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Na(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var va,Iu=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{va===void 0&&(va=Fa("canvas")),va.width=e.width,va.height=e.height;let s=va.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=va}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Fa("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=br(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(br(t[n]/255)*255):t[n]=br(t[n]);return{data:t,width:e.width,height:e.height}}else return jt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},y1=0,Ba=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:y1++}),this.uuid=tc(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,l=s.length;o<l;o++)s[o].isDataTexture?r.push(qd(s[o].image)):r.push(qd(s[o]))}else r=qd(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function qd(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Iu.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(jt("Texture: Unable to serialize Texture."),{})}var v1=0,Xd=new le,zi=class i extends $s{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=qs,s=qs,r=si,o=Qs,l=Vi,a=cs,c=i.DEFAULT_ANISOTROPY,p=wr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:v1++}),this.uuid=tc(),this.name="",this.source=new Ba(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=l,this.internalFormat=null,this.type=a,this.offset=new cn(0,0),this.repeat=new cn(1,1),this.center=new cn(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new tn,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=p,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Xd).x}get height(){return this.source.getSize(Xd).y}get depth(){return this.source.getSize(Xd).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){jt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){jt(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Pf)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Gr:e.x=e.x-Math.floor(e.x);break;case qs:e.x=e.x<0?0:1;break;case Au:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Gr:e.y=e.y-Math.floor(e.y);break;case qs:e.y=e.y<0?0:1;break;case Au:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};zi.DEFAULT_IMAGE=null;zi.DEFAULT_MAPPING=Pf;zi.DEFAULT_ANISOTROPY=1;var Qf=class Qf{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=xn(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,a=e.elements,c=a[0],p=a[4],m=a[8],u=a[1],g=a[5],v=a[9],w=a[2],d=a[6],h=a[10];if(Math.abs(p-u)<.01&&Math.abs(m-w)<.01&&Math.abs(v-d)<.01){if(Math.abs(p+u)<.1&&Math.abs(m+w)<.1&&Math.abs(v+d)<.1&&Math.abs(c+g+h-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(c+1)/2,_=(g+1)/2,E=(h+1)/2,S=(p+u)/4,f=(m+w)/4,T=(v+d)/4;return M>_&&M>E?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=S/n,r=f/n):_>E?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=S/s,r=T/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=f/r,s=T/r),this.set(n,s,r,t),this}let b=Math.sqrt((d-v)*(d-v)+(m-w)*(m-w)+(u-p)*(u-p));return Math.abs(b)<.001&&(b=1),this.x=(d-v)/b,this.y=(m-w)/b,this.z=(u-p)/b,this.w=Math.acos((c+g+h-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=xn(this.x,e.x,t.x),this.y=xn(this.y,e.y,t.y),this.z=xn(this.z,e.z,t.z),this.w=xn(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=xn(this.x,e,t),this.y=xn(this.y,e,t),this.z=xn(this.z,e,t),this.w=xn(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(xn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Qf.prototype.isVector4=!0;var Fn=Qf,Pu=class extends $s{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:si,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Fn(0,0,e,t),this.scissorTest=!1,this.viewport=new Fn(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new zi({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:si,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let l=this.textures[r],a=l.images?l.images[0]:l.image;a.width=e,a.height=t,a.depth=n,l.isData3DTexture!==!0&&(l.isArrayTexture=a.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Ba(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Hi=class extends Pu{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Cl=class extends zi{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Hn,this.minFilter=Hn,this.wrapR=qs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Lu=class extends zi{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Hn,this.minFilter=Hn,this.wrapR=qs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var ju=class ju{constructor(e,t,n,s,r,o,l,a,c,p,m,u,g,v,w,d){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,l,a,c,p,m,u,g,v,w,d)}set(e,t,n,s,r,o,l,a,c,p,m,u,g,v,w,d){let h=this.elements;return h[0]=e,h[4]=t,h[8]=n,h[12]=s,h[1]=r,h[5]=o,h[9]=l,h[13]=a,h[2]=c,h[6]=p,h[10]=m,h[14]=u,h[3]=g,h[7]=v,h[11]=w,h[15]=d,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ju().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/_a.setFromMatrixColumn(e,0).length(),r=1/_a.setFromMatrixColumn(e,1).length(),o=1/_a.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),l=Math.sin(n),a=Math.cos(s),c=Math.sin(s),p=Math.cos(r),m=Math.sin(r);if(e.order==="XYZ"){let u=o*p,g=o*m,v=l*p,w=l*m;t[0]=a*p,t[4]=-a*m,t[8]=c,t[1]=g+v*c,t[5]=u-w*c,t[9]=-l*a,t[2]=w-u*c,t[6]=v+g*c,t[10]=o*a}else if(e.order==="YXZ"){let u=a*p,g=a*m,v=c*p,w=c*m;t[0]=u+w*l,t[4]=v*l-g,t[8]=o*c,t[1]=o*m,t[5]=o*p,t[9]=-l,t[2]=g*l-v,t[6]=w+u*l,t[10]=o*a}else if(e.order==="ZXY"){let u=a*p,g=a*m,v=c*p,w=c*m;t[0]=u-w*l,t[4]=-o*m,t[8]=v+g*l,t[1]=g+v*l,t[5]=o*p,t[9]=w-u*l,t[2]=-o*c,t[6]=l,t[10]=o*a}else if(e.order==="ZYX"){let u=o*p,g=o*m,v=l*p,w=l*m;t[0]=a*p,t[4]=v*c-g,t[8]=u*c+w,t[1]=a*m,t[5]=w*c+u,t[9]=g*c-v,t[2]=-c,t[6]=l*a,t[10]=o*a}else if(e.order==="YZX"){let u=o*a,g=o*c,v=l*a,w=l*c;t[0]=a*p,t[4]=w-u*m,t[8]=v*m+g,t[1]=m,t[5]=o*p,t[9]=-l*p,t[2]=-c*p,t[6]=g*m+v,t[10]=u-w*m}else if(e.order==="XZY"){let u=o*a,g=o*c,v=l*a,w=l*c;t[0]=a*p,t[4]=-m,t[8]=c*p,t[1]=u*m+w,t[5]=o*p,t[9]=g*m-v,t[2]=v*m-g,t[6]=l*p,t[10]=w*m+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(_1,e,b1)}lookAt(e,t,n){let s=this.elements;return rs.subVectors(e,t),rs.lengthSq()===0&&(rs.z=1),rs.normalize(),zr.crossVectors(n,rs),zr.lengthSq()===0&&(Math.abs(n.z)===1?rs.x+=1e-4:rs.z+=1e-4,rs.normalize(),zr.crossVectors(n,rs)),zr.normalize(),qc.crossVectors(rs,zr),s[0]=zr.x,s[4]=qc.x,s[8]=rs.x,s[1]=zr.y,s[5]=qc.y,s[9]=rs.y,s[2]=zr.z,s[6]=qc.z,s[10]=rs.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],l=n[4],a=n[8],c=n[12],p=n[1],m=n[5],u=n[9],g=n[13],v=n[2],w=n[6],d=n[10],h=n[14],b=n[3],M=n[7],_=n[11],E=n[15],S=s[0],f=s[4],T=s[8],C=s[12],P=s[1],V=s[5],$=s[9],O=s[13],q=s[2],F=s[6],z=s[10],W=s[14],X=s[3],B=s[7],U=s[11],K=s[15];return r[0]=o*S+l*P+a*q+c*X,r[4]=o*f+l*V+a*F+c*B,r[8]=o*T+l*$+a*z+c*U,r[12]=o*C+l*O+a*W+c*K,r[1]=p*S+m*P+u*q+g*X,r[5]=p*f+m*V+u*F+g*B,r[9]=p*T+m*$+u*z+g*U,r[13]=p*C+m*O+u*W+g*K,r[2]=v*S+w*P+d*q+h*X,r[6]=v*f+w*V+d*F+h*B,r[10]=v*T+w*$+d*z+h*U,r[14]=v*C+w*O+d*W+h*K,r[3]=b*S+M*P+_*q+E*X,r[7]=b*f+M*V+_*F+E*B,r[11]=b*T+M*$+_*z+E*U,r[15]=b*C+M*O+_*W+E*K,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],l=e[5],a=e[9],c=e[13],p=e[2],m=e[6],u=e[10],g=e[14],v=e[3],w=e[7],d=e[11],h=e[15],b=a*g-c*u,M=l*g-c*m,_=l*u-a*m,E=o*g-c*p,S=o*u-a*p,f=o*m-l*p;return t*(w*b-d*M+h*_)-n*(v*b-d*E+h*S)+s*(v*M-w*E+h*f)-r*(v*_-w*S+d*f)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],l=e[9],a=e[2],c=e[6],p=e[10];return t*(o*p-l*c)-n*(r*p-l*a)+s*(r*c-o*a)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],l=e[5],a=e[6],c=e[7],p=e[8],m=e[9],u=e[10],g=e[11],v=e[12],w=e[13],d=e[14],h=e[15],b=t*l-n*o,M=t*a-s*o,_=t*c-r*o,E=n*a-s*l,S=n*c-r*l,f=s*c-r*a,T=p*w-m*v,C=p*d-u*v,P=p*h-g*v,V=m*d-u*w,$=m*h-g*w,O=u*h-g*d,q=b*O-M*$+_*V+E*P-S*C+f*T;if(q===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let F=1/q;return e[0]=(l*O-a*$+c*V)*F,e[1]=(s*$-n*O-r*V)*F,e[2]=(w*f-d*S+h*E)*F,e[3]=(u*S-m*f-g*E)*F,e[4]=(a*P-o*O-c*C)*F,e[5]=(t*O-s*P+r*C)*F,e[6]=(d*_-v*f-h*M)*F,e[7]=(p*f-u*_+g*M)*F,e[8]=(o*$-l*P+c*T)*F,e[9]=(n*P-t*$-r*T)*F,e[10]=(v*S-w*_+h*b)*F,e[11]=(m*_-p*S-g*b)*F,e[12]=(l*C-o*V-a*T)*F,e[13]=(t*V-n*C+s*T)*F,e[14]=(w*M-v*E-d*b)*F,e[15]=(p*E-m*M+u*b)*F,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,l=e.y,a=e.z,c=r*o,p=r*l;return this.set(c*o+n,c*l-s*a,c*a+s*l,0,c*l+s*a,p*l+n,p*a-s*o,0,c*a-s*l,p*a+s*o,r*a*a+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,l=t._z,a=t._w,c=r+r,p=o+o,m=l+l,u=r*c,g=r*p,v=r*m,w=o*p,d=o*m,h=l*m,b=a*c,M=a*p,_=a*m,E=n.x,S=n.y,f=n.z;return s[0]=(1-(w+h))*E,s[1]=(g+_)*E,s[2]=(v-M)*E,s[3]=0,s[4]=(g-_)*S,s[5]=(1-(u+h))*S,s[6]=(d+b)*S,s[7]=0,s[8]=(v+M)*f,s[9]=(d-b)*f,s[10]=(1-(u+w))*f,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=_a.set(s[0],s[1],s[2]).length(),l=_a.set(s[4],s[5],s[6]).length(),a=_a.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Ts.copy(this);let c=1/o,p=1/l,m=1/a;return Ts.elements[0]*=c,Ts.elements[1]*=c,Ts.elements[2]*=c,Ts.elements[4]*=p,Ts.elements[5]*=p,Ts.elements[6]*=p,Ts.elements[8]*=m,Ts.elements[9]*=m,Ts.elements[10]*=m,t.setFromRotationMatrix(Ts),n.x=o,n.y=l,n.z=a,this}makePerspective(e,t,n,s,r,o,l=vs,a=!1){let c=this.elements,p=2*r/(t-e),m=2*r/(n-s),u=(t+e)/(t-e),g=(n+s)/(n-s),v,w;if(a)v=r/(o-r),w=o*r/(o-r);else if(l===vs)v=-(o+r)/(o-r),w=-2*o*r/(o-r);else if(l===Rl)v=-o/(o-r),w=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return c[0]=p,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=m,c[9]=g,c[13]=0,c[2]=0,c[6]=0,c[10]=v,c[14]=w,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,l=vs,a=!1){let c=this.elements,p=2/(t-e),m=2/(n-s),u=-(t+e)/(t-e),g=-(n+s)/(n-s),v,w;if(a)v=1/(o-r),w=o/(o-r);else if(l===vs)v=-2/(o-r),w=-(o+r)/(o-r);else if(l===Rl)v=-1/(o-r),w=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return c[0]=p,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=m,c[9]=0,c[13]=g,c[2]=0,c[6]=0,c[10]=v,c[14]=w,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};ju.prototype.isMatrix4=!0;var un=ju,_a=new le,Ts=new un,_1=new le(0,0,0),b1=new le(1,1,1),zr=new le,qc=new le,rs=new le,U0=new un,F0=new Gn,Pi=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],l=s[8],a=s[1],c=s[5],p=s[9],m=s[2],u=s[6],g=s[10];switch(t){case"XYZ":this._y=Math.asin(xn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-p,g),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-xn(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(l,g),this._z=Math.atan2(a,c)):(this._y=Math.atan2(-m,r),this._z=0);break;case"ZXY":this._x=Math.asin(xn(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-m,g),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(a,r));break;case"ZYX":this._y=Math.asin(-xn(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(u,g),this._z=Math.atan2(a,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(xn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-p,c),this._y=Math.atan2(-m,r)):(this._x=0,this._y=Math.atan2(l,g));break;case"XZY":this._z=Math.asin(-xn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(l,r)):(this._x=Math.atan2(-p,g),this._y=0);break;default:jt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return U0.makeRotationFromQuaternion(e),this.setFromRotationMatrix(U0,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return F0.setFromEuler(this),this.setFromQuaternion(F0,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Pi.DEFAULT_ORDER="XYZ";var Il=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},S1=0,O0=new le,ba=new Gn,gr=new un,Xc=new le,_l=new le,M1=new le,w1=new Gn,B0=new le(1,0,0),k0=new le(0,1,0),z0=new le(0,0,1),H0={type:"added"},E1={type:"removed"},Sa={type:"childadded",child:null},Yd={type:"childremoved",child:null},$d=!0,Jd=!0,Js=class i extends $s{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:S1++}),this.uuid=tc(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new le,t=new Pi,n=new Gn,s=new le(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new un},normalMatrix:{value:new tn}}),this.matrix=new un,this.matrixWorld=new un,this.matrixAutoUpdate=$d,this.matrixWorldAutoUpdate=Jd,this.matrixWorldNeedsUpdate=!1,this.layers=new Il,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ba.setFromAxisAngle(e,t),this.quaternion.multiply(ba),this}rotateOnWorldAxis(e,t){return ba.setFromAxisAngle(e,t),this.quaternion.premultiply(ba),this}rotateX(e){return this.rotateOnAxis(B0,e)}rotateY(e){return this.rotateOnAxis(k0,e)}rotateZ(e){return this.rotateOnAxis(z0,e)}translateOnAxis(e,t){return O0.copy(e).applyQuaternion(this.quaternion),this.position.add(O0.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(B0,e)}translateY(e){return this.translateOnAxis(k0,e)}translateZ(e){return this.translateOnAxis(z0,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(gr.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Xc.copy(e):Xc.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),_l.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?gr.lookAt(_l,Xc,this.up):gr.lookAt(Xc,_l,this.up),this.quaternion.setFromRotationMatrix(gr),s&&(gr.extractRotation(s.matrixWorld),ba.setFromRotationMatrix(gr),this.quaternion.premultiply(ba.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Zt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(H0),Sa.child=e,this.dispatchEvent(Sa),Sa.child=null):Zt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(E1),Yd.child=e,this.dispatchEvent(Yd),Yd.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),gr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),gr.multiply(e.parent.matrixWorld)),e.applyMatrix4(gr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(H0),Sa.child=e,this.dispatchEvent(Sa),Sa.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_l,e,M1),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_l,w1,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,l=r.length;o<l;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(l=>({...l})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(l,a){return l[a.uuid]===void 0&&(l[a.uuid]=a.toJSON(e)),a.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let a=l.shapes;if(Array.isArray(a))for(let c=0,p=a.length;c<p;c++){let m=a[c];r(e.shapes,m)}else r(e.shapes,a)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let a=0,c=this.material.length;a<c;a++)l.push(r(e.materials,this.material[a]));s.material=l}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let l=0;l<this.children.length;l++)s.children.push(this.children[l].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let l=0;l<this.animations.length;l++){let a=this.animations[l];s.animations.push(r(e.animations,a))}}if(t){let l=o(e.geometries),a=o(e.materials),c=o(e.textures),p=o(e.images),m=o(e.shapes),u=o(e.skeletons),g=o(e.animations),v=o(e.nodes);l.length>0&&(n.geometries=l),a.length>0&&(n.materials=a),c.length>0&&(n.textures=c),p.length>0&&(n.images=p),m.length>0&&(n.shapes=m),u.length>0&&(n.skeletons=u),g.length>0&&(n.animations=g),v.length>0&&(n.nodes=v)}return n.object=s,n;function o(l){let a=[];for(let c in l){let p=l[c];delete p.metadata,a.push(p)}return a}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Xs('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),$d}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Xs('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),$d=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Xs('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Jd}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Xs('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Jd=e}};Js.DEFAULT_UP=new le(0,1,0);var vt=class extends Js{constructor(){super(),this.isGroup=!0,this.type="Group"}},T1={type:"move"},ka=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new vt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new vt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new le,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new le),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new vt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new le,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new le,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,l=this._targetRay,a=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let w of e.hand.values()){let d=t.getJointPose(w,n),h=this._getHandJoint(c,w);d!==null&&(h.matrix.fromArray(d.transform.matrix),h.matrix.decompose(h.position,h.quaternion,h.scale),h.matrixWorldNeedsUpdate=!0,h.jointRadius=d.radius),h.visible=d!==null}let p=c.joints["index-finger-tip"],m=c.joints["thumb-tip"],u=p.position.distanceTo(m.position),g=.02,v=.005;c.inputState.pinching&&u>g+v?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=g-v&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else a!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,a.eventsEnabled&&a.dispatchEvent({type:"gripUpdated",data:e,target:this})));l!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(T1)))}return l!==null&&(l.visible=s!==null),a!==null&&(a.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new vt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Om={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},As={h:0,s:0,l:0},_o={h:0,s:0,l:0};function Zd(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var bn=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=as){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,gn.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=gn.workingColorSpace){return this.r=e,this.g=t,this.b=n,gn.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=gn.workingColorSpace){if(e=p1(e,1),t=xn(t,0,1),n=xn(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Zd(o,r,e+1/3),this.g=Zd(o,r,e),this.b=Zd(o,r,e-1/3)}return gn.colorSpaceToWorking(this,s),this}setStyle(e,t=as){function n(r){r!==void 0&&parseFloat(r)<1&&jt("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],l=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:jt("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);jt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=as){let n=Om[e.toLowerCase()];return n!==void 0?this.setHex(n,t):jt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=br(e.r),this.g=br(e.g),this.b=br(e.b),this}copyLinearToSRGB(e){return this.r=Na(e.r),this.g=Na(e.g),this.b=Na(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=as){return gn.workingToColorSpace(Ii.copy(this),e),Math.round(xn(Ii.r*255,0,255))*65536+Math.round(xn(Ii.g*255,0,255))*256+Math.round(xn(Ii.b*255,0,255))}getHexString(e=as){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=gn.workingColorSpace){gn.workingToColorSpace(Ii.copy(this),t);let n=Ii.r,s=Ii.g,r=Ii.b,o=Math.max(n,s,r),l=Math.min(n,s,r),a,c,p=(l+o)/2;if(l===o)a=0,c=0;else{let m=o-l;switch(c=p<=.5?m/(o+l):m/(2-o-l),o){case n:a=(s-r)/m+(s<r?6:0);break;case s:a=(r-n)/m+2;break;case r:a=(n-s)/m+4;break}a/=6}return e.h=a,e.s=c,e.l=p,e}getRGB(e,t=gn.workingColorSpace){return gn.workingToColorSpace(Ii.copy(this),t),e.r=Ii.r,e.g=Ii.g,e.b=Ii.b,e}getStyle(e=as){gn.workingToColorSpace(Ii.copy(this),e);let t=Ii.r,n=Ii.g,s=Ii.b;return e!==as?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(As),this.setHSL(As.h+e,As.s+t,As.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(As),e.getHSL(_o),As.s===0&&(As.h=_o.h),_o.s===0&&(_o.h=As.h);let n=Vd(As.h,_o.h,t),s=Vd(As.s,_o.s,t),r=Vd(As.l,_o.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ii=new bn;bn.NAMES=Om;var To=class extends Js{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Pi,this.environmentIntensity=1,this.environmentRotation=new Pi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Rs=new le,xr=new le,Kd=new le,yr=new le,Ma=new le,wa=new le,V0=new le,jd=new le,Qd=new le,ef=new le,tf=new Fn,nf=new Fn,sf=new Fn,Pl=class i{constructor(e=new le,t=new le,n=new le){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Rs.subVectors(e,t),s.cross(Rs);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Rs.subVectors(s,t),xr.subVectors(n,t),Kd.subVectors(e,t);let o=Rs.dot(Rs),l=Rs.dot(xr),a=Rs.dot(Kd),c=xr.dot(xr),p=xr.dot(Kd),m=o*c-l*l;if(m===0)return r.set(0,0,0),null;let u=1/m,g=(c*a-l*p)*u,v=(o*p-l*a)*u;return r.set(1-g-v,v,g)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,yr)===null?!1:yr.x>=0&&yr.y>=0&&yr.x+yr.y<=1}static getInterpolation(e,t,n,s,r,o,l,a){return this.getBarycoord(e,t,n,s,yr)===null?(a.x=0,a.y=0,"z"in a&&(a.z=0),"w"in a&&(a.w=0),null):(a.setScalar(0),a.addScaledVector(r,yr.x),a.addScaledVector(o,yr.y),a.addScaledVector(l,yr.z),a)}static getInterpolatedAttribute(e,t,n,s,r,o){return tf.setScalar(0),nf.setScalar(0),sf.setScalar(0),tf.fromBufferAttribute(e,t),nf.fromBufferAttribute(e,n),sf.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(tf,r.x),o.addScaledVector(nf,r.y),o.addScaledVector(sf,r.z),o}static isFrontFacing(e,t,n,s){return Rs.subVectors(n,t),xr.subVectors(e,t),Rs.cross(xr).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Rs.subVectors(this.c,this.b),xr.subVectors(this.a,this.b),Rs.cross(xr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,l;Ma.subVectors(s,n),wa.subVectors(r,n),jd.subVectors(e,n);let a=Ma.dot(jd),c=wa.dot(jd);if(a<=0&&c<=0)return t.copy(n);Qd.subVectors(e,s);let p=Ma.dot(Qd),m=wa.dot(Qd);if(p>=0&&m<=p)return t.copy(s);let u=a*m-p*c;if(u<=0&&a>=0&&p<=0&&a-p>0)return o=a/(a-p),t.copy(n).addScaledVector(Ma,o);ef.subVectors(e,r);let g=Ma.dot(ef),v=wa.dot(ef);if(v>=0&&g<=v)return t.copy(r);let w=g*c-a*v;if(w<=0&&c>=0&&v<=0)return l=c/(c-v),t.copy(n).addScaledVector(wa,l);let d=p*v-g*m;if(d<=0&&m-p>=0&&g-v>=0)return V0.subVectors(r,s),l=(m-p)/(m-p+(g-v)),t.copy(s).addScaledVector(V0,l);let h=1/(d+w+u);return o=w*h,l=u*h,t.copy(n).addScaledVector(Ma,o).addScaledVector(wa,l)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Zs=class{constructor(e=new le(1/0,1/0,1/0),t=new le(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Cs.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Cs.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Cs.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,l=r.count;o<l;o++)e.isMesh===!0?e.getVertexPosition(o,Cs):Cs.fromBufferAttribute(r,o),Cs.applyMatrix4(e.matrixWorld),this.expandByPoint(Cs);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Yc.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Yc.copy(n.boundingBox)),Yc.applyMatrix4(e.matrixWorld),this.union(Yc)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Cs),Cs.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(bl),$c.subVectors(this.max,bl),Ea.subVectors(e.a,bl),Ta.subVectors(e.b,bl),Aa.subVectors(e.c,bl),!rf(A1,Ea,Ta,Aa,$c)))return!1;Hr.subVectors(Ta,Ea),Vr.subVectors(Aa,Ta),bo.subVectors(Ea,Aa);let t=[0,-Hr.z,Hr.y,0,-Vr.z,Vr.y,0,-bo.z,bo.y,Hr.z,0,-Hr.x,Vr.z,0,-Vr.x,bo.z,0,-bo.x,-Hr.y,Hr.x,0,-Vr.y,Vr.x,0,-bo.y,bo.x,0];return rf(t,Ea,Ta,Aa,$c)?(Jc.crossVectors(Hr,Vr),t=[Jc.x,Jc.y,Jc.z],rf(t,Ea,Ta,Aa,$c)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Cs).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Cs).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(vr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),vr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),vr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),vr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),vr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),vr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),vr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),vr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(vr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},vr=[new le,new le,new le,new le,new le,new le,new le,new le],Cs=new le,Yc=new Zs,Ea=new le,Ta=new le,Aa=new le,Hr=new le,Vr=new le,bo=new le,bl=new le,$c=new le,Jc=new le,So=new le,A1=[1,0,0,0,1,0,0,0,1];function rf(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){So.fromArray(i,r);let l=s.x*Math.abs(So.x)+s.y*Math.abs(So.y)+s.z*Math.abs(So.z),a=e.dot(So),c=t.dot(So),p=n.dot(So);if(Math.max(-Math.max(a,c,p),Math.min(a,c,p))>l)return!1}return!0}var ci=new le,Zc=new cn,R1=0,An=class extends $s{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:R1++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Lm,this.updateRanges=[],this.gpuType=us,this.version=0,this._normalizationScale=e!==void 0?qf(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Zc.fromBufferAttribute(this,t),Zc.applyMatrix3(e),this.setXY(t,Zc.x,Zc.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)ci.fromBufferAttribute(this,t),ci.applyMatrix3(e),this.setXYZ(t,ci.x,ci.y,ci.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)ci.fromBufferAttribute(this,t),ci.applyMatrix4(e),this.setXYZ(t,ci.x,ci.y,ci.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ci.fromBufferAttribute(this,t),ci.applyNormalMatrix(e),this.setXYZ(t,ci.x,ci.y,ci.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ci.fromBufferAttribute(this,t),ci.transformDirection(e),this.setXYZ(t,ci.x,ci.y,ci.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):m1(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):g1(e,this.array)}};var Ll=class extends An{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Dl=class extends An{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var ii=class extends An{constructor(e,t,n){super(new Float32Array(e),t,n)}},C1=new Zs,Sl=new le,of=new le,qr=class{constructor(e=new le,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):C1.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Sl.subVectors(e,this.center);let t=Sl.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Sl,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(of.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Sl.copy(e.center).add(of)),this.expandByPoint(Sl.copy(e.center).sub(of))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},I1=0,ys=new un,af=new Js,Ra=new le,os=new Zs,Ml=new Zs,Ws=new le,Kc=new le,jc=new le,$n=class i extends $s{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:I1++}),this.uuid=tc(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(h1(e)?Dl:Ll)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new tn().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ys.makeRotationFromQuaternion(e),this.applyMatrix4(ys),this}rotateX(e){return ys.makeRotationX(e),this.applyMatrix4(ys),this}rotateY(e){return ys.makeRotationY(e),this.applyMatrix4(ys),this}rotateZ(e){return ys.makeRotationZ(e),this.applyMatrix4(ys),this}translate(e,t,n){return ys.makeTranslation(e,t,n),this.applyMatrix4(ys),this}scale(e,t,n){return ys.makeScale(e,t,n),this.applyMatrix4(ys),this}lookAt(e){return af.lookAt(e),af.updateMatrix(),this.applyMatrix4(af.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ra).negate(),this.translate(Ra.x,Ra.y,Ra.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ii(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&jt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Zs);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Zt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new le(-1/0,-1/0,-1/0),new le(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];os.setFromBufferAttribute(r),this.morphTargetsRelative?(Kc.addVectors(this.boundingBox.min,os.min),jc.addVectors(this.boundingBox.max,os.max),this.boundingBox.expandByPoint(Kc),this.boundingBox.expandByPoint(jc)):(this.boundingBox.expandByPoint(os.min),this.boundingBox.expandByPoint(os.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Zt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new qr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Zt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new le,1/0);return}if(e){let n=this.boundingSphere.center;if(os.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let l=t[r];Ml.setFromBufferAttribute(l),this.morphTargetsRelative?(Kc.addVectors(os.min,Ml.min),jc.addVectors(os.max,Ml.max),os.expandByPoint(Kc),os.expandByPoint(jc)):(os.expandByPoint(Ml.min),os.expandByPoint(Ml.max))}os.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Ws.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Ws));if(t)for(let r=0,o=t.length;r<o;r++){let l=t[r],a=this.morphTargetsRelative;for(let c=0,p=l.count;c<p;c++)Ws.fromBufferAttribute(l,c),a&&(Ra.fromBufferAttribute(e,c),Ws.add(Ra)),s=Math.max(s,n.distanceToSquared(Ws))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Zt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Zt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new An(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let l=[],a=[],c=new Uint8Array(n.count);for(let C=0;C<n.count;C++)l[C]=new le,a[C]=new le;let p=new le,m=new le,u=new le,g=new cn,v=new cn,w=new cn,d=new le,h=new le;function b(C,P,V){c[C]=c[P]=c[V]=1,p.fromBufferAttribute(n,C),m.fromBufferAttribute(n,P),u.fromBufferAttribute(n,V),g.fromBufferAttribute(r,C),v.fromBufferAttribute(r,P),w.fromBufferAttribute(r,V),m.sub(p),u.sub(p),v.sub(g),w.sub(g);let $=1/(v.x*w.y-w.x*v.y);isFinite($)&&(d.copy(m).multiplyScalar(w.y).addScaledVector(u,-v.y).multiplyScalar($),h.copy(u).multiplyScalar(v.x).addScaledVector(m,-w.x).multiplyScalar($),l[C].add(d),l[P].add(d),l[V].add(d),a[C].add(h),a[P].add(h),a[V].add(h))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let C=0,P=M.length;C<P;++C){let V=M[C],$=V.start,O=V.count;for(let q=$,F=Math.min(e.count,$+O);q<F;q+=3)b(e.getX(q+0),e.getX(q+1),e.getX(q+2))}let _=new le,E=new le,S=new le,f=new le;function T(C){S.fromBufferAttribute(s,C),f.copy(S);let P=l[C];_.copy(P),_.sub(S.multiplyScalar(S.dot(P))).normalize(),_.lengthSq()===0&&(Math.abs(f.x)<.9?_.set(1,0,0):_.set(0,1,0),_.crossVectors(f,_).normalize()),E.crossVectors(f,P);let $=E.dot(a[C])<0?-1:1;o.setXYZW(C,_.x,_.y,_.z,$)}for(let C=0,P=n.count;C<P;++C)c[C]&&T(C);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new An(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,g=n.count;u<g;u++)n.setXYZ(u,0,0,0);let s=new le,r=new le,o=new le,l=new le,a=new le,c=new le,p=new le,m=new le;if(e)for(let u=0,g=e.count;u<g;u+=3){let v=e.getX(u+0),w=e.getX(u+1),d=e.getX(u+2);s.fromBufferAttribute(t,v),r.fromBufferAttribute(t,w),o.fromBufferAttribute(t,d),p.subVectors(o,r),m.subVectors(s,r),p.cross(m),l.fromBufferAttribute(n,v),a.fromBufferAttribute(n,w),c.fromBufferAttribute(n,d),l.add(p),a.add(p),c.add(p),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(w,a.x,a.y,a.z),n.setXYZ(d,c.x,c.y,c.z)}else for(let u=0,g=t.count;u<g;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),o.fromBufferAttribute(t,u+2),p.subVectors(o,r),m.subVectors(s,r),p.cross(m),n.setXYZ(u+0,p.x,p.y,p.z),n.setXYZ(u+1,p.x,p.y,p.z),n.setXYZ(u+2,p.x,p.y,p.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Ws.fromBufferAttribute(e,t),Ws.normalize(),e.setXYZ(t,Ws.x,Ws.y,Ws.z)}toNonIndexed(){function e(l,a){let c=l.array,p=l.itemSize,m=l.normalized,u=new c.constructor(a.length*p),g=0,v=0;for(let w=0,d=a.length;w<d;w++){l.isInterleavedBufferAttribute?g=a[w]*l.data.stride+l.offset:g=a[w]*p;for(let h=0;h<p;h++)u[v++]=c[g++]}return new An(u,p,m)}if(this.index===null)return jt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let l in s){let a=s[l],c=e(a,n);t.setAttribute(l,c)}let r=this.morphAttributes;for(let l in r){let a=[],c=r[l];for(let p=0,m=c.length;p<m;p++){let u=c[p],g=e(u,n);a.push(g)}t.morphAttributes[l]=a}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let l=0,a=o.length;l<a;l++){let c=o[l];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let a=this.parameters;for(let c in a)a[c]!==void 0&&(e[c]=a[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let a in n){let c=n[a];e.data.attributes[a]=c.toJSON(e.data)}let s={},r=!1;for(let a in this.morphAttributes){let c=this.morphAttributes[a],p=[];for(let m=0,u=c.length;m<u;m++){let g=c[m];p.push(g.toJSON(e.data))}p.length>0&&(s[a]=p,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let l=this.boundingSphere;return l!==null&&(e.data.boundingSphere=l.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let p=s[c];this.setAttribute(c,p.clone(t))}let r=e.morphAttributes;for(let c in r){let p=[],m=r[c];for(let u=0,g=m.length;u<g;u++)p.push(m[u].clone(t));this.morphAttributes[c]=p}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,p=o.length;c<p;c++){let m=o[c];this.addGroup(m.start,m.count,m.materialIndex)}let l=e.boundingBox;l!==null&&(this.boundingBox=l.clone());let a=e.boundingSphere;return a!==null&&(this.boundingSphere=a.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var lf=new le,P1=new le,L1=new tn,Is=class{constructor(e=new le(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=lf.subVectors(n,t).cross(P1.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(lf),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||L1.getNormalMatrix(e),s=this.coplanarPoint(lf).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},D1=0,Ao=class extends $s{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:D1++}),this.uuid=tc(),this.name="",this.type="Material",this.blending=Ga,this.side=Jr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=bf,this.blendDst=Sf,this.blendEquation=Po,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new bn(0,0,0),this.blendAlpha=0,this.depthFunc=Ua,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Tm,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=yu,this.stencilZFail=yu,this.stencilZPass=yu,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){jt(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){jt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let l in r){let a=r[l];delete a.metadata,o.push(a)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new bn().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Is().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new cn().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new cn().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var _r=new le,cf=new le,Qc=new le,eu=new le,Du=class{constructor(e=new le,t=new le(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,_r)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=_r.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(_r.copy(this.origin).addScaledVector(this.direction,t),_r.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){cf.copy(e).add(t).multiplyScalar(.5),Qc.copy(t).sub(e).normalize(),eu.copy(this.origin).sub(cf);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Qc),l=eu.dot(this.direction),a=-eu.dot(Qc),c=eu.lengthSq(),p=Math.abs(1-o*o),m,u,g,v;if(p>0)if(m=o*a-l,u=o*l-a,v=r*p,m>=0)if(u>=-v)if(u<=v){let w=1/p;m*=w,u*=w,g=m*(m+o*u+2*l)+u*(o*m+u+2*a)+c}else u=r,m=Math.max(0,-(o*u+l)),g=-m*m+u*(u+2*a)+c;else u=-r,m=Math.max(0,-(o*u+l)),g=-m*m+u*(u+2*a)+c;else u<=-v?(m=Math.max(0,-(-o*r+l)),u=m>0?-r:Math.min(Math.max(-r,-a),r),g=-m*m+u*(u+2*a)+c):u<=v?(m=0,u=Math.min(Math.max(-r,-a),r),g=u*(u+2*a)+c):(m=Math.max(0,-(o*r+l)),u=m>0?r:Math.min(Math.max(-r,-a),r),g=-m*m+u*(u+2*a)+c);else u=o>0?-r:r,m=Math.max(0,-(o*u+l)),g=-m*m+u*(u+2*a)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,m),s&&s.copy(cf).addScaledVector(Qc,u),g}intersectSphere(e,t){if(e.radius<0)return null;_r.subVectors(e.center,this.origin);let n=_r.dot(this.direction),s=_r.dot(_r)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),l=n-o,a=n+o;return a<0?null:l<0?this.at(a,t):this.at(l,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,l,a,c=1/this.direction.x,p=1/this.direction.y,m=1/this.direction.z,u=this.origin;return c>=0?(n=(e.min.x-u.x)*c,s=(e.max.x-u.x)*c):(n=(e.max.x-u.x)*c,s=(e.min.x-u.x)*c),p>=0?(r=(e.min.y-u.y)*p,o=(e.max.y-u.y)*p):(r=(e.max.y-u.y)*p,o=(e.min.y-u.y)*p),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),m>=0?(l=(e.min.z-u.z)*m,a=(e.max.z-u.z)*m):(l=(e.max.z-u.z)*m,a=(e.min.z-u.z)*m),n>a||l>s)||((l>n||n!==n)&&(n=l),(a<s||s!==s)&&(s=a),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,_r)!==null}intersectTriangle(e,t,n,s,r){let o=this.origin,l=this.direction,a=l.x,c=l.y,p=l.z,m=e.x-o.x,u=e.y-o.y,g=e.z-o.z,v=t.x-o.x,w=t.y-o.y,d=t.z-o.z,h=n.x-o.x,b=n.y-o.y,M=n.z-o.z,_=Math.abs(a),E=Math.abs(c),S=Math.abs(p),f,T,C,P,V,$,O,q,F,z,W,X;if(_>=E&&_>=S?(C=a,$=m,F=v,X=h,a>=0?(f=c,T=p,P=u,V=g,O=w,q=d,z=b,W=M):(f=p,T=c,P=g,V=u,O=d,q=w,z=M,W=b)):E>=S?(C=c,$=u,F=w,X=b,c>=0?(f=p,T=a,P=g,V=m,O=d,q=v,z=M,W=h):(f=a,T=p,P=m,V=g,O=v,q=d,z=h,W=M)):(C=p,$=g,F=d,X=M,p>=0?(f=a,T=c,P=m,V=u,O=v,q=w,z=h,W=b):(f=c,T=a,P=u,V=m,O=w,q=v,z=b,W=h)),C===0)return null;let B=f/C,U=T/C,K=1/C,pe=P-B*$,j=V-U*$,G=O-B*F,ue=q-U*F,ce=z-B*X,Re=W-U*X,Q=ce*ue-Re*G,Se=pe*Re-j*ce,ye=G*j-ue*pe;if(s){if(Q<0||Se<0||ye<0)return null}else if((Q<0||Se<0||ye<0)&&(Q>0||Se>0||ye>0))return null;let re=Q+Se+ye;if(re===0)return null;let Ne=K*(Q*$+Se*F+ye*X);return(re>0?Ne<0:Ne>0)?null:this.at(Ne/re,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Nu=class extends Ao{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new bn(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pi,this.combine=Mf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},W0=new un,Mo=new Du,tu=new qr,G0=new le,nu=new le,iu=new le,su=new le,q0=new le,X0=new le,Y0=new le,ru=new cn,ou=new cn,au=new cn,uf=new Fn,lu=new Fn,$0=new le,cu=new le,at=class extends Js{constructor(e=new $n,t=new Nu){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],o=s.morphAttributes[e],l=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let a=this.morphTargetInfluences;if(o&&a){lu.setScalar(0);for(let c=0,p=o.length;c<p;c++){let m=a[c];m!==0&&(uf.fromBufferAttribute(o[c],t),l?lu.addScaledVector(uf,m):lu.addScaledVector(uf.sub(n),m))}n.add(lu)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),tu.copy(n.boundingSphere),tu.applyMatrix4(r),Mo.copy(e.ray).recast(e.near),!(tu.containsPoint(Mo.origin)===!1&&(Mo.intersectSphere(tu,G0)===null||Mo.origin.distanceToSquared(G0)>(e.far-e.near)**2))&&(W0.copy(r).invert(),Mo.copy(e.ray).applyMatrix4(W0),!(n.boundingBox!==null&&Mo.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Mo)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,l=r.index,a=r.attributes.position,c=r.attributes.uv,p=r.attributes.uv1,m=r.attributes.normal,u=r.groups,g=r.drawRange;if(l!==null)if(Array.isArray(o))for(let v=0,w=u.length;v<w;v++){let d=u[v],h=o[d.materialIndex],b=Math.max(d.start,g.start),M=Math.min(l.count,Math.min(d.start+d.count,g.start+g.count));for(let _=b,E=M;_<E;_+=3){let S=l.getX(_),f=l.getX(_+1),T=l.getX(_+2);s=uu(this,h,e,n,c,p,m,S,f,T),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=d.materialIndex,t.push(s))}}else{let v=Math.max(0,g.start),w=Math.min(l.count,g.start+g.count);for(let d=v,h=w;d<h;d+=3){let b=l.getX(d),M=l.getX(d+1),_=l.getX(d+2);s=uu(this,o,e,n,c,p,m,b,M,_),s&&(s.faceIndex=Math.floor(d/3),t.push(s))}}else if(a!==void 0)if(Array.isArray(o))for(let v=0,w=u.length;v<w;v++){let d=u[v],h=o[d.materialIndex],b=Math.max(d.start,g.start),M=Math.min(a.count,Math.min(d.start+d.count,g.start+g.count));for(let _=b,E=M;_<E;_+=3){let S=_,f=_+1,T=_+2;s=uu(this,h,e,n,c,p,m,S,f,T),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=d.materialIndex,t.push(s))}}else{let v=Math.max(0,g.start),w=Math.min(a.count,g.start+g.count);for(let d=v,h=w;d<h;d+=3){let b=d,M=d+1,_=d+2;s=uu(this,o,e,n,c,p,m,b,M,_),s&&(s.faceIndex=Math.floor(d/3),t.push(s))}}}};function N1(i,e,t,n,s,r,o,l){let a;if(e.side===wi?a=n.intersectTriangle(o,r,s,!0,l):a=n.intersectTriangle(s,r,o,e.side===Jr,l),a===null)return null;cu.copy(l),cu.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(cu);return c<t.near||c>t.far?null:{distance:c,point:cu.clone(),object:i}}function uu(i,e,t,n,s,r,o,l,a,c){i.getVertexAttribute("position",l,nu),i.getVertexAttribute("position",a,iu),i.getVertexAttribute("position",c,su);let p=N1(i,e,t,n,nu,iu,su,$0);if(p){let m=new le;Pl.getBarycoord($0,nu,iu,su,m),s&&(i.getVertexAttribute("uv",l,ru),i.getVertexAttribute("uv",a,ou),i.getVertexAttribute("uv",c,au),p.uv=new cn().addScaledVector(ru,m.x).addScaledVector(ou,m.y).addScaledVector(au,m.z)),r&&(i.getVertexAttribute("uv1",l,ru),i.getVertexAttribute("uv1",a,ou),i.getVertexAttribute("uv1",c,au),p.uv1=new cn().addScaledVector(ru,m.x).addScaledVector(ou,m.y).addScaledVector(au,m.z)),o&&(i.getVertexAttribute("normal",l,q0),i.getVertexAttribute("normal",a,X0),i.getVertexAttribute("normal",c,Y0),p.normal=new le().addScaledVector(q0,m.x).addScaledVector(X0,m.y).addScaledVector(Y0,m.z),p.normal.dot(n.direction)>0&&p.normal.multiplyScalar(-1));let u={a:l,b:a,c,normal:new le,materialIndex:0};Pl.getNormal(nu,iu,su,u.normal),p.face=u,p.barycoord=m}return p}var Ps=class extends zi{constructor(e=null,t=1,n=1,s,r,o,l,a,c=Hn,p=Hn,m,u){super(null,o,l,a,c,p,s,r,m,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ro=class extends An{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ca=new un,J0=new un,hu=[],Z0=new Zs,U1=new un,wl=new at,El=new qr,Mi=class extends at{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ro(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,U1)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Zs),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ca),Z0.copy(e.boundingBox).applyMatrix4(Ca),this.boundingBox.union(Z0)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new qr),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ca),El.copy(e.boundingSphere).applyMatrix4(Ca),this.boundingSphere.union(El)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let l=0;l<n.length;l++)n[l]=s[o+l]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(wl.geometry=this.geometry,wl.material=this.material,wl.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),El.copy(this.boundingSphere),El.applyMatrix4(n),e.ray.intersectsSphere(El)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ca),J0.multiplyMatrices(n,Ca),wl.matrixWorld=J0,wl.raycast(e,hu);for(let o=0,l=hu.length;o<l;o++){let a=hu[o];a.instanceId=r,a.object=this,t.push(a)}hu.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Ro(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ps(new Float32Array(s*this.count),s,this.count,oh,us));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let l=this.geometry.morphTargetsRelative?1:1-o,a=s*e;return r[a]=l,r.set(n,a+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},wo=new qr,F1=new cn(.5,.5),du=new le,Co=class{constructor(e=new Is,t=new Is,n=new Is,s=new Is,r=new Is,o=new Is){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let l=this.planes;return l[0].copy(e),l[1].copy(t),l[2].copy(n),l[3].copy(s),l[4].copy(r),l[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=vs,n=!1){let s=this.planes,r=e.elements,o=r[0],l=r[1],a=r[2],c=r[3],p=r[4],m=r[5],u=r[6],g=r[7],v=r[8],w=r[9],d=r[10],h=r[11],b=r[12],M=r[13],_=r[14],E=r[15];if(s[0].setComponents(c-o,g-p,h-v,E-b).normalize(),s[1].setComponents(c+o,g+p,h+v,E+b).normalize(),s[2].setComponents(c+l,g+m,h+w,E+M).normalize(),s[3].setComponents(c-l,g-m,h-w,E-M).normalize(),n)s[4].setComponents(a,u,d,_).normalize(),s[5].setComponents(c-a,g-u,h-d,E-_).normalize();else if(s[4].setComponents(c-a,g-u,h-d,E-_).normalize(),t===vs)s[5].setComponents(c+a,g+u,h+d,E+_).normalize();else if(t===Rl)s[5].setComponents(a,u,d,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),wo.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),wo.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(wo)}intersectsSprite(e){wo.center.set(0,0,0);let t=F1.distanceTo(e.center);return wo.radius=.7071067811865476+t,wo.applyMatrix4(e.matrixWorld),this.intersectsSphere(wo)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(du.x=s.normal.x>0?e.max.x:e.min.x,du.y=s.normal.y>0?e.max.y:e.min.y,du.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(du)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},K0=new un,Uu=class i{constructor(){this.coordinateSystem=vs,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];K0.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Co),n[s].setFromProjectionMatrix(K0,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Co),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Nl=class extends zi{constructor(e=[],t=Mr,n,s,r,o,l,a,c,p){super(e,t,n,s,r,o,l,a,c,p),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};var Sr=class extends zi{constructor(e,t,n=Ls,s,r,o,l=Hn,a=Hn,c,p=Ys,m=1){if(p!==Ys&&p!==er)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:m};super(u,s,r,o,l,a,p,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ba(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Ul=class extends Sr{constructor(e,t=Ls,n=Mr,s,r,o=Hn,l=Hn,a,c=Ys){let p={width:e,height:e,depth:1},m=[p,p,p,p,p,p];super(e,e,t,n,s,r,o,l,a,c),this.image=m,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Fl=class extends zi{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},za=class i extends $n{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let l=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let a=[],c=[],p=[],m=[],u=0,g=0;v("z","y","x",-1,-1,n,t,e,o,r,0),v("z","y","x",1,-1,n,t,-e,o,r,1),v("x","z","y",1,1,e,n,t,s,o,2),v("x","z","y",1,-1,e,n,-t,s,o,3),v("x","y","z",1,-1,e,t,n,s,r,4),v("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(a),this.setAttribute("position",new ii(c,3)),this.setAttribute("normal",new ii(p,3)),this.setAttribute("uv",new ii(m,2));function v(w,d,h,b,M,_,E,S,f,T,C){let P=_/f,V=E/T,$=_/2,O=E/2,q=S/2,F=f+1,z=T+1,W=0,X=0,B=new le;for(let U=0;U<z;U++){let K=U*V-O;for(let pe=0;pe<F;pe++){let j=pe*P-$;B[w]=j*b,B[d]=K*M,B[h]=q,c.push(B.x,B.y,B.z),B[w]=0,B[d]=0,B[h]=S>0?1:-1,p.push(B.x,B.y,B.z),m.push(pe/f),m.push(1-U/T),W+=1}}for(let U=0;U<T;U++)for(let K=0;K<f;K++){let pe=u+K+F*U,j=u+K+F*(U+1),G=u+(K+1)+F*(U+1),ue=u+(K+1)+F*U;a.push(pe,j,ue),a.push(j,G,ue),X+=6}l.addGroup(g,X,C),g+=X,u+=W}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Ol=class i extends $n{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],l=[],a=[],c=new le,p=new cn;o.push(0,0,0),l.push(0,0,1),a.push(.5,.5);for(let m=0,u=3;m<=t;m++,u+=3){let g=n+m/t*s;c.x=e*Math.cos(g),c.y=e*Math.sin(g),o.push(c.x,c.y,c.z),l.push(0,0,1),p.x=(o[u]/e+1)/2,p.y=(o[u+1]/e+1)/2,a.push(p.x,p.y)}for(let m=1;m<=t;m++)r.push(m,m+1,0);this.setIndex(r),this.setAttribute("position",new ii(o,3)),this.setAttribute("normal",new ii(l,3)),this.setAttribute("uv",new ii(a,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}};var Fu=class i extends $n{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];l(s),c(n),p(),this.setAttribute("position",new ii(r,3)),this.setAttribute("normal",new ii(r.slice(),3)),this.setAttribute("uv",new ii(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function l(b){let M=new le,_=new le,E=new le;for(let S=0;S<t.length;S+=3)g(t[S+0],M),g(t[S+1],_),g(t[S+2],E),a(M,_,E,b)}function a(b,M,_,E){let S=E+1,f=[];for(let T=0;T<=S;T++){f[T]=[];let C=b.clone().lerp(_,T/S),P=M.clone().lerp(_,T/S),V=S-T;for(let $=0;$<=V;$++)$===0&&T===S?f[T][$]=C:f[T][$]=C.clone().lerp(P,$/V)}for(let T=0;T<S;T++)for(let C=0;C<2*(S-T)-1;C++){let P=Math.floor(C/2);C%2===0?(u(f[T][P+1]),u(f[T+1][P]),u(f[T][P])):(u(f[T][P+1]),u(f[T+1][P+1]),u(f[T+1][P]))}}function c(b){let M=new le;for(let _=0;_<r.length;_+=3)M.x=r[_+0],M.y=r[_+1],M.z=r[_+2],M.normalize().multiplyScalar(b),r[_+0]=M.x,r[_+1]=M.y,r[_+2]=M.z}function p(){let b=new le;for(let M=0;M<r.length;M+=3){b.x=r[M+0],b.y=r[M+1],b.z=r[M+2];let _=d(b)/2/Math.PI+.5,E=h(b)/Math.PI+.5;o.push(_,1-E)}v(),m()}function m(){for(let b=0;b<o.length;b+=6){let M=o[b+0],_=o[b+2],E=o[b+4],S=Math.max(M,_,E),f=Math.min(M,_,E);S>.9&&f<.1&&(M<.2&&(o[b+0]+=1),_<.2&&(o[b+2]+=1),E<.2&&(o[b+4]+=1))}}function u(b){r.push(b.x,b.y,b.z)}function g(b,M){let _=b*3;M.x=e[_+0],M.y=e[_+1],M.z=e[_+2]}function v(){let b=new le,M=new le,_=new le,E=new le,S=new cn,f=new cn,T=new cn;for(let C=0,P=0;C<r.length;C+=9,P+=6){b.set(r[C+0],r[C+1],r[C+2]),M.set(r[C+3],r[C+4],r[C+5]),_.set(r[C+6],r[C+7],r[C+8]),S.set(o[P+0],o[P+1]),f.set(o[P+2],o[P+3]),T.set(o[P+4],o[P+5]),E.copy(b).add(M).add(_).divideScalar(3);let V=d(E);w(S,P+0,b,V),w(f,P+2,M,V),w(T,P+4,_,V)}}function w(b,M,_,E){E<0&&b.x===1&&(o[M]=b.x-1),_.x===0&&_.z===0&&(o[M]=E/2/Math.PI+.5)}function d(b){return Math.atan2(b.z,-b.x)}function h(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};var Bl=class i extends Fu{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var qn=class i extends $n{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,l=Math.floor(n),a=Math.floor(s),c=l+1,p=a+1,m=e/l,u=t/a,g=[],v=[],w=[],d=[];for(let h=0;h<p;h++){let b=h*u-o;for(let M=0;M<c;M++){let _=M*m-r;v.push(_,-b,0),w.push(0,0,1),d.push(M/l),d.push(1-h/a)}}for(let h=0;h<a;h++)for(let b=0;b<l;b++){let M=b+c*h,_=b+c*(h+1),E=b+1+c*(h+1),S=b+1+c*h;g.push(M,_,S),g.push(_,E,S)}this.setIndex(g),this.setAttribute("position",new ii(v,3)),this.setAttribute("normal",new ii(w,3)),this.setAttribute("uv",new ii(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var kl=class i extends $n{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:l},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let a=Math.min(o+l,Math.PI),c=0,p=[],m=new le,u=new le,g=[],v=[],w=[],d=[];for(let h=0;h<=n;h++){let b=[],M=h/n,_=o+M*l,E=e*Math.cos(_),S=Math.sqrt(e*e-E*E),f=0;h===0&&o===0?f=.5/t:h===n&&a===Math.PI&&(f=-.5/t);for(let T=0;T<=t;T++){let C=T/t,P=s+C*r;m.x=-S*Math.cos(P),m.y=E,m.z=S*Math.sin(P),v.push(m.x,m.y,m.z),u.copy(m).normalize(),w.push(u.x,u.y,u.z),d.push(C+f,1-M),b.push(c++)}p.push(b)}for(let h=0;h<n;h++)for(let b=0;b<t;b++){let M=p[h][b+1],_=p[h][b],E=p[h+1][b],S=p[h+1][b+1];(h!==0||o>0)&&g.push(M,_,S),(h!==n-1||a<Math.PI)&&g.push(_,E,S)}this.setIndex(g),this.setAttribute("position",new ii(v,3)),this.setAttribute("normal",new ii(w,3)),this.setAttribute("uv",new ii(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};function Do(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(j0(s))s.isRenderTargetTexture?(jt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(j0(s[0])){let r=[];for(let o=0,l=s.length;o<l;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Li(i){let e={};for(let t=0;t<i.length;t++){let n=Do(i[t]);for(let s in n)e[s]=n[s]}return e}function j0(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function O1(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Xf(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:gn.workingColorSpace}var Bm={clone:Do,merge:Li},B1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,k1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ri=class extends Ao{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=B1,this.fragmentShader=k1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Do(e.uniforms),this.uniformsGroups=O1(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new bn().setHex(s.value);break;case"v2":this.uniforms[n].value=new cn().fromArray(s.value);break;case"v3":this.uniforms[n].value=new le().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Fn().fromArray(s.value);break;case"m3":this.uniforms[n].value=new tn().fromArray(s.value);break;case"m4":this.uniforms[n].value=new un().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Ou=class extends ri{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Bu=class extends Ao{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=wm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ku=class extends Ao{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ia(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function fu(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Xr=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let l=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===l)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let l=t[1];e<l&&(n=2,r=l);for(let a=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let l=n+o>>>1;e<t[l]?o=l:n=l+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},zu=class extends Xr{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:df,endingEnd:df}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,l=s[r],a=s[o];if(l===void 0)switch(this.getSettings_().endingStart){case ff:r=e,l=2*t-n;break;case pf:r=s.length-2,l=t+s[r]-s[r+1];break;default:r=e,l=n}if(a===void 0)switch(this.getSettings_().endingEnd){case ff:o=e,a=2*n-t;break;case pf:o=1,a=n+s[1]-s[0];break;default:o=e-1,a=t}let c=(n-t)*.5,p=this.valueSize;this._weightPrev=c/(t-l),this._weightNext=c/(a-n),this._offsetPrev=r*p,this._offsetNext=o*p}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,a=e*l,c=a-l,p=this._offsetPrev,m=this._offsetNext,u=this._weightPrev,g=this._weightNext,v=(n-t)/(s-t),w=v*v,d=w*v,h=-u*d+2*u*w-u*v,b=(1+u)*d+(-1.5-2*u)*w+(-.5+u)*v+1,M=(-1-g)*d+(1.5+g)*w+.5*v,_=g*d-g*w;for(let E=0;E!==l;++E)r[E]=h*o[p+E]+b*o[c+E]+M*o[a+E]+_*o[m+E];return r}},Hu=class extends Xr{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,a=e*l,c=a-l,p=(n-t)/(s-t),m=1-p;for(let u=0;u!==l;++u)r[u]=o[c+u]*m+o[a+u]*p;return r}},Vu=class extends Xr{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Wu=class extends Xr{interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,a=e*l,c=a-l,p=this.inTangents,m=this.outTangents;if(!p||!m){let v=(n-t)/(s-t),w=1-v;for(let d=0;d!==l;++d)r[d]=o[c+d]*w+o[a+d]*v;return r}let u=l*2,g=e-1;for(let v=0;v!==l;++v){let w=o[c+v],d=o[a+v],h=g*u+v*2,b=m[h],M=m[h+1],_=e*u+v*2,E=p[_],S=p[_+1],f=H1(n,t,b,E,s);r[v]=km(f,w,M,S,d)}return r}};function km(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function z1(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function H1(i,e,t,n,s){let r=(i-e)/(s-e);for(let o=0;o<8;o++){let l=km(r,e,t,n,s)-i;if(Math.abs(l)<1e-10)break;let a=z1(r,e,t,n,s);if(Math.abs(a)<1e-10)break;r=Math.max(0,Math.min(1,r-l/a))}return r}var ls=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ia(t,this.TimeBufferType),this.values=Ia(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ia(e.times,Array),values:Ia(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),fu(e.settings)&&(n.settings={inTangents:Ia(e.settings.inTangents,Array),outTangents:Ia(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Vu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Hu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new zu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Wu(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Tl:t=this.InterpolantFactoryMethodDiscrete;break;case Ru:t=this.InterpolantFactoryMethodLinear;break;case xu:t=this.InterpolantFactoryMethodSmooth;break;case hf:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return jt("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Tl;case this.InterpolantFactoryMethodLinear:return Ru;case this.InterpolantFactoryMethodSmooth:return xu;case this.InterpolantFactoryMethodBezier:return hf}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;fu(this.settings)&&(Q0(this.settings.inTangents,e),Q0(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;fu(this.settings)&&(em(this.settings.inTangents,e),em(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let l=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*l,o*l)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Zt("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Zt("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let l=0;l!==r;l++){let a=n[l];if(typeof a=="number"&&isNaN(a)){Zt("KeyframeTrack: Time is not a valid number.",this,l,a),e=!1;break}if(o!==null&&o>a){Zt("KeyframeTrack: Out of order keys.",this,l,a,o),e=!1;break}o=a}if(s!==void 0&&f1(s))for(let l=0,a=s.length;l!==a;++l){let c=s[l];if(isNaN(c)){Zt("KeyframeTrack: Value is not a valid number.",this,l,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===xu,r=e.length-1,o=1;for(let l=1;l<r;++l){let a=!1,c=e[l],p=e[l+1];if(c!==p&&(l!==1||c!==e[0]))if(s)a=!0;else{let m=l*n,u=m-n,g=m+n;for(let v=0;v!==n;++v){let w=t[m+v];if(w!==t[u+v]||w!==t[g+v]){a=!0;break}}}if(a){if(l!==o){e[o]=e[l];let m=l*n,u=o*n;for(let g=0;g!==n;++g)t[u+g]=t[m+g]}++o}}if(r>0){e[o]=e[r];for(let l=r*n,a=o*n,c=0;c!==n;++c)t[a+c]=t[l+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,fu(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Q0(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function em(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}ls.prototype.ValueTypeName="";ls.prototype.TimeBufferType=Float32Array;ls.prototype.ValueBufferType=Float32Array;ls.prototype.DefaultInterpolation=Ru;var Yr=class extends ls{constructor(e,t,n){super(e,t,n)}};Yr.prototype.ValueTypeName="bool";Yr.prototype.ValueBufferType=Array;Yr.prototype.DefaultInterpolation=Tl;Yr.prototype.InterpolantFactoryMethodLinear=void 0;Yr.prototype.InterpolantFactoryMethodSmooth=void 0;var Gu=class extends ls{constructor(e,t,n,s){super(e,t,n,s)}};Gu.prototype.ValueTypeName="color";var qu=class extends ls{constructor(e,t,n,s){super(e,t,n,s)}};qu.prototype.ValueTypeName="number";var Xu=class extends Xr{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,a=(n-t)/(s-t),c=e*l;for(let p=c+l;c!==p;c+=4)Gn.slerpFlat(r,0,o,c-l,o,c,a);return r}},zl=class extends ls{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Xu(this.times,this.values,this.getValueSize(),e)}};zl.prototype.ValueTypeName="quaternion";zl.prototype.InterpolantFactoryMethodSmooth=void 0;var $r=class extends ls{constructor(e,t,n){super(e,t,n)}};$r.prototype.ValueTypeName="string";$r.prototype.ValueBufferType=Array;$r.prototype.DefaultInterpolation=Tl;$r.prototype.InterpolantFactoryMethodLinear=void 0;$r.prototype.InterpolantFactoryMethodSmooth=void 0;var Yu=class extends ls{constructor(e,t,n,s){super(e,t,n,s)}};Yu.prototype.ValueTypeName="vector";var vu={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(tm(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!tm(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function tm(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var $u=class{constructor(e,t,n){let s=this,r=!1,o=0,l=0,a,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(p){l++,r===!1&&s.onStart!==void 0&&s.onStart(p,o,l),r=!0},this.itemEnd=function(p){o++,s.onProgress!==void 0&&s.onProgress(p,o,l),o===l&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(p){s.onError!==void 0&&s.onError(p)},this.resolveURL=function(p){return p=p.normalize("NFC"),a?a(p):p},this.setURLModifier=function(p){return a=p,this},this.addHandler=function(p,m){return c.push(p,m),this},this.removeHandler=function(p){let m=c.indexOf(p);return m!==-1&&c.splice(m,2),this},this.getHandler=function(p){for(let m=0,u=c.length;m<u;m+=2){let g=c[m],v=c[m+1];if(g.global&&(g.lastIndex=0),g.test(p))return v}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},zm=new $u,Ha=class{constructor(e){this.manager=e!==void 0?e:zm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Ha.DEFAULT_MATERIAL_NAME="__DEFAULT";var Pa=new WeakMap,Ju=class extends Ha{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=vu.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let m=Pa.get(o);m===void 0&&(m=[],Pa.set(o,m)),m.push({onLoad:t,onError:s})}return o}let l=Fa("img");function a(){p(),t&&t(this);let m=Pa.get(this)||[];for(let u=0;u<m.length;u++){let g=m[u];g.onLoad&&g.onLoad(this)}Pa.delete(this),r.manager.itemEnd(e)}function c(m){p(),s&&s(m),vu.remove(`image:${e}`);let u=Pa.get(this)||[];for(let g=0;g<u.length;g++){let v=u[g];v.onError&&v.onError(m)}Pa.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function p(){l.removeEventListener("load",a,!1),l.removeEventListener("error",c,!1)}return l.addEventListener("load",a,!1),l.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(l.crossOrigin=this.crossOrigin),vu.add(`image:${e}`,l),r.manager.itemStart(e),l.fetchPriority=this.priority,l.src=e,l}};var Hl=class extends Ha{constructor(e){super(e)}load(e,t,n,s){let r=new zi,o=new Ju(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(l){r.image=l,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}};var pu=new le,mu=new Gn,Gs=new le,Vl=class extends Js{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new un,this.projectionMatrix=new un,this.projectionMatrixInverse=new un,this.coordinateSystem=vs,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(pu,mu,Gs),Gs.x===1&&Gs.y===1&&Gs.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(pu,mu,Gs.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(pu,mu,Gs),Gs.x===1&&Gs.y===1&&Gs.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(pu,mu,Gs.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Wr=new le,nm=new cn,im=new cn,Si=class extends Vl{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Cu*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Hd*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Cu*2*Math.atan(Math.tan(Hd*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Wr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Wr.x,Wr.y).multiplyScalar(-e/Wr.z),Wr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Wr.x,Wr.y).multiplyScalar(-e/Wr.z)}getViewSize(e,t){return this.getViewBounds(e,nm,im),t.subVectors(im,nm)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Hd*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let a=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/a,t-=o.offsetY*n/c,s*=o.width/a,n*=o.height/c}let l=this.filmOffset;l!==0&&(r+=e*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Zu=class extends Vl{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,l=s+t,a=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,p=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,l-=p*this.view.offsetY,a=l-p*this.view.height}this.projectionMatrix.makeOrthographic(r,o,l,a,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var Wl=class extends $n{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var La=-90,Da=1,Va=class extends Js{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Si(La,Da,e,t);s.layers=this.layers,this.add(s);let r=new Si(La,Da,e,t);r.layers=this.layers,this.add(r);let o=new Si(La,Da,e,t);o.layers=this.layers,this.add(o);let l=new Si(La,Da,e,t);l.layers=this.layers,this.add(l);let a=new Si(La,Da,e,t);a.layers=this.layers,this.add(a);let c=new Si(La,Da,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,l,a]=t;for(let c of t)this.remove(c);if(e===vs)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),a.up.set(0,1,0),a.lookAt(0,0,-1);else if(e===Rl)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),a.up.set(0,-1,0),a.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,l,a,c,p]=this.children,m=e.getRenderTarget(),u=e.getActiveCubeFace(),g=e.getActiveMipmapLevel(),v=e.xr.enabled;e.xr.enabled=!1;let w=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let d=!1;e.isWebGLRenderer===!0?d=e.state.buffers.depth.getReversed():d=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,3,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,4,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=w,e.setRenderTarget(n,5,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,p),e.setRenderTarget(m,u,g),e.xr.enabled=v,n.texture.needsPMREMUpdate=!0}},Ku=class extends Si{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Yf="\\[\\]\\.:\\/",V1=new RegExp("["+Yf+"]","g"),$f="[^"+Yf+"]",W1="[^"+Yf.replace("\\.","")+"]",G1=/((?:WC+[\/:])*)/.source.replace("WC",$f),q1=/(WCOD+)?/.source.replace("WCOD",W1),X1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",$f),Y1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",$f),$1=new RegExp("^"+G1+q1+X1+Y1+"$"),J1=["material","materials","bones","map"],gu=["__proto__","constructor","prototype"],mf=class{constructor(e,t,n){let s=n||Wn.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Wn=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(V1,"")}static parseTrackName(e){let t=$1.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);J1.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let l=r[o];if(l.name===t||l.uuid===t)return l;let a=n(l.children);if(a)return a}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){jt("PropertyBinding: No target node found for track: "+this.path+".");return}if(gu.includes(n)||gu.includes(t.objectIndex)||gu.includes(s)||gu.includes(r)){Zt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){Zt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Zt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Zt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let p=0;p<e.length;p++)if(e[p].name===c){c=p;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Zt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Zt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Zt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){Zt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;Zt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let l=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?l=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let a=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Zt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Zt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(o[r]===void 0){Zt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}a=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(a=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(a=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[a],this.setValue=this.SetterByBindingTypeAndVersioning[a][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Wn.Composite=mf;Wn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Wn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Wn.prototype.GetterByBindingType=[Wn.prototype._getValue_direct,Wn.prototype._getValue_array,Wn.prototype._getValue_arrayElement,Wn.prototype._getValue_toArray];Wn.prototype.SetterByBindingTypeAndVersioning=[[Wn.prototype._setValue_direct,Wn.prototype._setValue_direct_setNeedsUpdate,Wn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Wn.prototype._setValue_array,Wn.prototype._setValue_array_setNeedsUpdate,Wn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Wn.prototype._setValue_arrayElement,Wn.prototype._setValue_arrayElement_setNeedsUpdate,Wn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Wn.prototype._setValue_fromArray,Wn.prototype._setValue_fromArray_setNeedsUpdate,Wn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var $M=new Float32Array(1);var ep=class ep{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};ep.prototype.isMatrix2=!0;var gf=ep;function Jf(i,e,t,n){let s=Z1(n);switch(t){case Of:return i*e;case oh:return i*e/s.components*s.byteLength;case ah:return i*e/s.components*s.byteLength;case Kr:return i*e*2/s.components*s.byteLength;case lh:return i*e*2/s.components*s.byteLength;case Bf:return i*e*3/s.components*s.byteLength;case Vi:return i*e*4/s.components*s.byteLength;case ch:return i*e*4/s.components*s.byteLength;case $l:case Jl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Zl:case Kl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case hh:case fh:return Math.max(i,16)*Math.max(e,8)/4;case uh:case dh:return Math.max(i,8)*Math.max(e,8)/2;case ph:case mh:case xh:case yh:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case gh:case jl:case vh:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case _h:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case bh:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Sh:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Mh:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case wh:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Eh:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Th:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Ah:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Rh:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Ch:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Ih:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Ph:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Lh:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Dh:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Nh:case Uh:case Fh:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Oh:case Bh:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Ql:case kh:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Z1(i){switch(i){case cs:case Df:return{byteLength:1,components:1};case qa:case Nf:case Ds:return{byteLength:2,components:1};case sh:case rh:return{byteLength:2,components:4};case Ls:case ih:case us:return{byteLength:4,components:1};case Uf:case Ff:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?jt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function lg(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function j1(i){let e=new WeakMap;function t(a,c){let p=a.array,m=a.usage,u=p.byteLength,g=i.createBuffer();i.bindBuffer(c,g),i.bufferData(c,p,m),a.onUploadCallback();let v;if(p instanceof Float32Array)v=i.FLOAT;else if(typeof Float16Array<"u"&&p instanceof Float16Array)v=i.HALF_FLOAT;else if(p instanceof Uint16Array)v=i.UNSIGNED_SHORT;else if(p instanceof Int16Array)v=i.SHORT;else if(p instanceof Uint32Array)v=i.UNSIGNED_INT;else if(p instanceof Int32Array)v=i.INT;else if(p instanceof Int8Array)v=i.BYTE;else if(p instanceof Uint8Array)v=i.UNSIGNED_BYTE;else if(p instanceof Uint8ClampedArray)v=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+p);return{buffer:g,type:v,bytesPerElement:p.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,p){let m=c.array,u=c.updateRanges;if(i.bindBuffer(p,a),u.length===0)i.bufferSubData(p,0,m);else{u.sort(s);let g=0;for(let v=1;v<u.length;v++){let w=u[g],d=u[v];d.start<=w.start+w.count+1?w.count=Math.max(w.count,d.start+d.count-w.start):(++g,u[g]=d)}u.length=g+1;for(let v=0,w=u.length;v<w;v++){let d=u[v];i.bufferSubData(p,d.start*m.BYTES_PER_ELEMENT,m,d.start,d.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a,c){return a.start-c.start}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function o(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(i.deleteBuffer(c.buffer),e.delete(a))}function l(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let m=e.get(a);(!m||m.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let p=e.get(a);if(p===void 0)e.set(a,t(a,c));else if(p.version<a.version){if(p.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(p.buffer,a,c),p.version=a.version}}return{get:r,remove:o,update:l}}var Q1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ey=`#ifdef USE_ALPHAHASH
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
#endif`,ty=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ny=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,iy=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,sy=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ry=`#ifdef USE_AOMAP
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
#endif`,oy=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ay=`#ifdef USE_BATCHING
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
#endif`,ly=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,cy=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,uy=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,hy=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,dy=`#ifdef USE_IRIDESCENCE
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
#endif`,fy=`#ifdef USE_BUMPMAP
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
#endif`,py=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,my=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,gy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,xy=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,yy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,vy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,_y=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,by=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Sy=`#define PI 3.141592653589793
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
} // validated`,My=`vec3 transformedNormal = objectNormal;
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
#endif`,wy=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ey=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ty=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ay=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ry="gl_FragColor = linearToOutputTexel( gl_FragColor );",Cy=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Iy=`#ifdef USE_ENVMAP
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
#endif`,Py=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Ly=`#ifdef USE_ENVMAP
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
#endif`,Dy=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ny=`#ifdef USE_ENVMAP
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
#endif`,Uy=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Fy=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Oy=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,By=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ky=`#ifdef USE_GRADIENTMAP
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
}`,zy=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Hy=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Vy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Wy=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Gy=`#ifdef USE_ANISOTROPY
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
#endif`,qy=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Xy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Yy=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,$y=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Jy=`PhysicalMaterial material;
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
#endif`,Zy=`uniform sampler2D dfgLUT;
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
}`,Ky=`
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
#endif`,jy=`#if defined( RE_IndirectDiffuse )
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
#endif`,Qy=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ev=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,tv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,nv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,iv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,sv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,rv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ov=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,av=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,lv=`#if defined( USE_POINTS_UV )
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
#endif`,cv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,uv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,hv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,dv=`#if defined( USE_MORPHCOLORS )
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
#endif`,fv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,pv=`#ifdef USE_MORPHTARGETS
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
#endif`,mv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,gv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,xv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,yv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,vv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_v=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,bv=`#ifdef USE_NORMALMAP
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
#endif`,Sv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Mv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,wv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ev=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Tv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Av=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Rv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Cv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Iv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Pv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Lv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Dv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Nv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Uv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Fv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ov=`float getShadowMask() {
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
}`,Bv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,kv=`#ifdef USE_SKINNING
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
#endif`,zv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Hv=`#ifdef USE_SKINNING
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
#endif`,Vv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Wv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Gv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,qv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Xv=`#ifdef USE_TRANSMISSION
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
#endif`,Yv=`#ifdef USE_TRANSMISSION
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
#endif`,$v=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Jv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Zv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Kv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,jv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Qv=`uniform sampler2D t2D;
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
}`,e_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,t_=`uniform float backgroundBlurriness;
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
}`,n_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,i_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,s_=`#include <common>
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
}`,r_=`#if DEPTH_PACKING == 3200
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
}`,o_=`#define DISTANCE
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
}`,a_=`#define DISTANCE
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
}`,l_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,c_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,u_=`uniform float scale;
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
}`,h_=`uniform vec3 diffuse;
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
}`,d_=`#include <common>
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
}`,f_=`uniform vec3 diffuse;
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
}`,p_=`#define LAMBERT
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
}`,m_=`#define LAMBERT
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
}`,g_=`#define MATCAP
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
}`,x_=`#define MATCAP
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
}`,y_=`#define NORMAL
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
}`,v_=`#define NORMAL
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
}`,__=`#define PHONG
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
}`,b_=`#define PHONG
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
}`,S_=`#define STANDARD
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
}`,M_=`#define STANDARD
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
}`,w_=`#define TOON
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
}`,E_=`#define TOON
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
}`,T_=`uniform float size;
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
}`,A_=`uniform vec3 diffuse;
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
}`,R_=`#include <common>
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
}`,C_=`uniform vec3 color;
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
}`,I_=`uniform float rotation;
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
}`,P_=`uniform vec3 diffuse;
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
}`,hn={alphahash_fragment:Q1,alphahash_pars_fragment:ey,alphamap_fragment:ty,alphamap_pars_fragment:ny,alphatest_fragment:iy,alphatest_pars_fragment:sy,aomap_fragment:ry,aomap_pars_fragment:oy,batching_pars_vertex:ay,batching_vertex:ly,begin_vertex:cy,beginnormal_vertex:uy,bsdfs:hy,iridescence_fragment:dy,bumpmap_pars_fragment:fy,clipping_planes_fragment:py,clipping_planes_pars_fragment:my,clipping_planes_pars_vertex:gy,clipping_planes_vertex:xy,color_fragment:yy,color_pars_fragment:vy,color_pars_vertex:_y,color_vertex:by,common:Sy,defaultnormal_vertex:My,displacementmap_pars_vertex:wy,displacementmap_vertex:Ey,emissivemap_fragment:Ty,emissivemap_pars_fragment:Ay,colorspace_fragment:Ry,colorspace_pars_fragment:Cy,envmap_fragment:Iy,envmap_common_pars_fragment:Py,envmap_pars_fragment:Ly,envmap_pars_vertex:Dy,envmap_physical_pars_fragment:Gy,envmap_vertex:Ny,fog_vertex:Uy,fog_pars_vertex:Fy,fog_fragment:Oy,fog_pars_fragment:By,gradientmap_pars_fragment:ky,lightmap_pars_fragment:zy,lights_lambert_fragment:Hy,lights_lambert_pars_fragment:Vy,lights_pars_begin:Wy,lights_toon_fragment:qy,lights_toon_pars_fragment:Xy,lights_phong_fragment:Yy,lights_phong_pars_fragment:$y,lights_physical_fragment:Jy,lights_physical_pars_fragment:Zy,lights_fragment_begin:Ky,lights_fragment_maps:jy,lights_fragment_end:Qy,lightprobes_pars_fragment:ev,logdepthbuf_fragment:tv,logdepthbuf_pars_fragment:nv,logdepthbuf_pars_vertex:iv,logdepthbuf_vertex:sv,map_fragment:rv,map_pars_fragment:ov,map_particle_fragment:av,map_particle_pars_fragment:lv,metalnessmap_fragment:cv,metalnessmap_pars_fragment:uv,morphinstance_vertex:hv,morphcolor_vertex:dv,morphnormal_vertex:fv,morphtarget_pars_vertex:pv,morphtarget_vertex:mv,normal_fragment_begin:gv,normal_fragment_maps:xv,normal_pars_fragment:yv,normal_pars_vertex:vv,normal_vertex:_v,normalmap_pars_fragment:bv,clearcoat_normal_fragment_begin:Sv,clearcoat_normal_fragment_maps:Mv,clearcoat_pars_fragment:wv,iridescence_pars_fragment:Ev,opaque_fragment:Tv,packing:Av,premultiplied_alpha_fragment:Rv,project_vertex:Cv,dithering_fragment:Iv,dithering_pars_fragment:Pv,roughnessmap_fragment:Lv,roughnessmap_pars_fragment:Dv,shadowmap_pars_fragment:Nv,shadowmap_pars_vertex:Uv,shadowmap_vertex:Fv,shadowmask_pars_fragment:Ov,skinbase_vertex:Bv,skinning_pars_vertex:kv,skinning_vertex:zv,skinnormal_vertex:Hv,specularmap_fragment:Vv,specularmap_pars_fragment:Wv,tonemapping_fragment:Gv,tonemapping_pars_fragment:qv,transmission_fragment:Xv,transmission_pars_fragment:Yv,uv_pars_fragment:$v,uv_pars_vertex:Jv,uv_vertex:Zv,worldpos_vertex:Kv,background_vert:jv,background_frag:Qv,backgroundCube_vert:e_,backgroundCube_frag:t_,cube_vert:n_,cube_frag:i_,depth_vert:s_,depth_frag:r_,distance_vert:o_,distance_frag:a_,equirect_vert:l_,equirect_frag:c_,linedashed_vert:u_,linedashed_frag:h_,meshbasic_vert:d_,meshbasic_frag:f_,meshlambert_vert:p_,meshlambert_frag:m_,meshmatcap_vert:g_,meshmatcap_frag:x_,meshnormal_vert:y_,meshnormal_frag:v_,meshphong_vert:__,meshphong_frag:b_,meshphysical_vert:S_,meshphysical_frag:M_,meshtoon_vert:w_,meshtoon_frag:E_,points_vert:T_,points_frag:A_,shadow_vert:R_,shadow_frag:C_,sprite_vert:I_,sprite_frag:P_},sc=class extends Hi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Nl(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new za(5,5,5),r=new ri({name:"CubemapFromEquirect",uniforms:Do(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:wi,blending:Io});r.uniforms.tEquirect.value=t;let o=new at(s,r),l=t.minFilter;return t.minFilter===Qs&&(t.minFilter=si),new Va(1,10,this).update(e,o),t.minFilter=l,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},Wh=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Va(1,10,null),this._boxMesh=new at(new za(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===Mr||e.mapping===Zr?(this._cubemapMaterial===null&&(this._cubemapMaterial=Vm(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Hm(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Vm(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Hm(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Gh(i,e,t){return new sc(i,{minFilter:Qs,generateMipmaps:e,type:Ds,colorSpace:Eo,depthBuffer:t})}function Ya(i,e,t){return new ri({name:i,uniforms:e,vertexShader:hn.cube_vert,fragmentShader:t,side:wi,blending:Io,depthTest:!1,depthWrite:!1})}function Hm(i){return Ya(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Vm(i){return Ya(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var L_=256,Wm=256,D_=512,ip=class{constructor(e){this._cubeMapGenerator=new Wh(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(zh(6/r),16),L_),l=Math.min(2*o,Wm),a=2/l,c=2/o,p=Math.max(Math.sqrt(Math.max(r*r-c*c/3-a*a/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=Gh(o,!1,!1),n.texture.minFilter=si);let m=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=N_());let u=this._blurMaterial.uniforms;return u.envMap.value=m.texture,u.falloff.value=-.5/(p*p),u.level.value=Math.log2(m.width/l),u.sourceSize.value=l,u.radius.value=o>16?Math.ceil(4*p/a):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===Mr||e.mapping===Zr?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(zh(s),Wm),D_);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Gh(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function N_(){return Ya("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var gt={common:{diffuse:{value:new bn(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new tn},alphaMap:{value:null},alphaMapTransform:{value:new tn},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new tn}},envmap:{envMap:{value:null},envMapRotation:{value:new tn},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new tn}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new tn}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new tn},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new tn},normalScale:{value:new cn(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new tn},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new tn}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new tn}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new tn}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new bn(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new bn(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new tn},alphaTest:{value:0},uvTransform:{value:new tn}},sprite:{diffuse:{value:new bn(16777215)},opacity:{value:1},center:{value:new cn(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new tn},alphaMap:{value:null},alphaMapTransform:{value:new tn},alphaTest:{value:0}}},nr={basic:{uniforms:Li([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.fog]),vertexShader:hn.meshbasic_vert,fragmentShader:hn.meshbasic_frag},lambert:{uniforms:Li([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,gt.lights,{emissive:{value:new bn(0)},envMapIntensity:{value:1}}]),vertexShader:hn.meshlambert_vert,fragmentShader:hn.meshlambert_frag},phong:{uniforms:Li([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,gt.lights,{emissive:{value:new bn(0)},specular:{value:new bn(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:hn.meshphong_vert,fragmentShader:hn.meshphong_frag},standard:{uniforms:Li([gt.common,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.roughnessmap,gt.metalnessmap,gt.fog,gt.lights,{emissive:{value:new bn(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:hn.meshphysical_vert,fragmentShader:hn.meshphysical_frag},toon:{uniforms:Li([gt.common,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.gradientmap,gt.fog,gt.lights,{emissive:{value:new bn(0)}}]),vertexShader:hn.meshtoon_vert,fragmentShader:hn.meshtoon_frag},matcap:{uniforms:Li([gt.common,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,{matcap:{value:null}}]),vertexShader:hn.meshmatcap_vert,fragmentShader:hn.meshmatcap_frag},points:{uniforms:Li([gt.points,gt.fog]),vertexShader:hn.points_vert,fragmentShader:hn.points_frag},dashed:{uniforms:Li([gt.common,gt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:hn.linedashed_vert,fragmentShader:hn.linedashed_frag},depth:{uniforms:Li([gt.common,gt.displacementmap]),vertexShader:hn.depth_vert,fragmentShader:hn.depth_frag},normal:{uniforms:Li([gt.common,gt.bumpmap,gt.normalmap,gt.displacementmap,{opacity:{value:1}}]),vertexShader:hn.meshnormal_vert,fragmentShader:hn.meshnormal_frag},sprite:{uniforms:Li([gt.sprite,gt.fog]),vertexShader:hn.sprite_vert,fragmentShader:hn.sprite_frag},background:{uniforms:{uvTransform:{value:new tn},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:hn.background_vert,fragmentShader:hn.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new tn}},vertexShader:hn.backgroundCube_vert,fragmentShader:hn.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:hn.cube_vert,fragmentShader:hn.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:hn.equirect_vert,fragmentShader:hn.equirect_frag},distance:{uniforms:Li([gt.common,gt.displacementmap,{referencePosition:{value:new le},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:hn.distance_vert,fragmentShader:hn.distance_frag},shadow:{uniforms:Li([gt.lights,gt.fog,{color:{value:new bn(0)},opacity:{value:1}}]),vertexShader:hn.shadow_vert,fragmentShader:hn.shadow_frag}};nr.physical={uniforms:Li([nr.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new tn},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new tn},clearcoatNormalScale:{value:new cn(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new tn},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new tn},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new tn},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new tn},sheen:{value:0},sheenColor:{value:new bn(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new tn},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new tn},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new tn},transmissionSamplerSize:{value:new cn},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new tn},attenuationDistance:{value:0},attenuationColor:{value:new bn(0)},specularColor:{value:new bn(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new tn},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new tn},anisotropyVector:{value:new cn},anisotropyMap:{value:null},anisotropyMapTransform:{value:new tn}}]),vertexShader:hn.meshphysical_vert,fragmentShader:hn.meshphysical_frag};var Hh={r:0,b:0,g:0},U_=new un,cg=new tn;cg.set(-1,0,0,0,1,0,0,0,1);function F_(i,e,t,n,s,r){let o=new bn(0),l=s===!0?0:1,a,c,p=null,m=0,u=null,g=new WeakMap,v=null;function w(E){let S=E.isScene===!0?E.background:null;if(S&&S.isTexture){let f=S.mapping;(f===Mr||f===Zr||f===Xl||f===Yl)&&E.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=d(E):S=e.get(S)}return S}function d(E){let S=E.background,f=g.get(E);f===void 0&&(f={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){f.texture.removeEventListener("dispose",f.onTextureDispose),f.texture=null,f.renderTarget.dispose(),f.renderTarget=null}},g.set(E,f));let T=E.backgroundBlurriness;if(f.texture!==S||f.version!==S.pmremVersion||f.blurriness!==T){let C=S.image;if(!(C&&(S.isCubeTexture===!0?C.length===6&&C.includes(void 0)===!1:C.height>0)))return null;v===null&&(v=new ip(i)),f.renderTarget=v.fromTexture(S,T,f.renderTarget),f.texture!==S&&(f.texture!==null&&f.texture.removeEventListener("dispose",f.onTextureDispose),S.addEventListener("dispose",f.onTextureDispose),f.texture=S),f.version=S.pmremVersion,f.blurriness=T}return f.renderTarget.texture}function h(E){let S=!1,f=w(E);f===null?M(o,l):f&&f.isColor&&(M(f,1),S=!0);let T=i.xr.getEnvironmentBlendMode();T==="additive"?t.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||S)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function b(E,S){let f=w(S);f&&f.isCubeTexture?(c===void 0&&(c=new at(new za(1,1,1),new ri({name:"BackgroundCubeMaterial",uniforms:Do(nr.backgroundCube.uniforms),vertexShader:nr.backgroundCube.vertexShader,fragmentShader:nr.backgroundCube.fragmentShader,side:wi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,C,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=f,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(U_.makeRotationFromEuler(S.backgroundRotation)).transpose(),f.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(cg),c.material.toneMapped=gn.getTransfer(f.colorSpace)!==Cn,(p!==f||m!==f.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,p=f,m=f.version,u=i.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null)):f&&f.isTexture&&(a===void 0&&(a=new at(new qn(2,2),new ri({name:"BackgroundMaterial",uniforms:Do(nr.background.uniforms),vertexShader:nr.background.vertexShader,fragmentShader:nr.background.fragmentShader,side:Jr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),a.geometry.deleteAttribute("normal"),Object.defineProperty(a.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(a)),a.material.uniforms.t2D.value=f,a.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,a.material.toneMapped=gn.getTransfer(f.colorSpace)!==Cn,f.matrixAutoUpdate===!0&&f.updateMatrix(),a.material.uniforms.uvTransform.value.copy(f.matrix),(p!==f||m!==f.version||u!==i.toneMapping)&&(a.material.needsUpdate=!0,p=f,m=f.version,u=i.toneMapping),a.layers.enableAll(),E.unshift(a,a.geometry,a.material,0,0,null))}function M(E,S){E.getRGB(Hh,Xf(i)),t.buffers.color.setClear(Hh.r,Hh.g,Hh.b,S,r)}function _(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),a!==void 0&&(a.geometry.dispose(),a.material.dispose(),a=void 0),g=new WeakMap,v!==null&&(v.dispose(),v=null)}return{getClearColor:function(){return o},setClearColor:function(E,S=1){o.set(E),l=S,M(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(E){l=E,M(o,l)},render:h,addToRenderList:b,dispose:_}}function O_(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,o=!1;function l(V,$,O,q,F){let z=!1,W=m(V,q,O,$);r!==W&&(r=W,c(r.object)),z=g(V,q,O,F),z&&v(V,q,O,F),F!==null&&e.update(F,i.ELEMENT_ARRAY_BUFFER),(z||o)&&(o=!1,_(V,$,O,q),F!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(F).buffer))}function a(){return i.createVertexArray()}function c(V){return i.bindVertexArray(V)}function p(V){return i.deleteVertexArray(V)}function m(V,$,O,q){let F=q.wireframe===!0,z=n[$.id];z===void 0&&(z={},n[$.id]=z);let W=V.isInstancedMesh===!0?V.id:0,X=z[W];X===void 0&&(X={},z[W]=X);let B=X[O.id];B===void 0&&(B={},X[O.id]=B);let U=B[F];return U===void 0&&(U=u(a()),B[F]=U),U}function u(V){let $=[],O=[],q=[];for(let F=0;F<t;F++)$[F]=0,O[F]=0,q[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:$,enabledAttributes:O,attributeDivisors:q,object:V,attributes:{},index:null}}function g(V,$,O,q){let F=r.attributes,z=$.attributes,W=0,X=O.getAttributes();for(let B in X)if(X[B].location>=0){let K=F[B],pe=z[B];if(pe===void 0&&(B==="instanceMatrix"&&V.instanceMatrix&&(pe=V.instanceMatrix),B==="instanceColor"&&V.instanceColor&&(pe=V.instanceColor)),K===void 0||K.attribute!==pe||pe&&K.data!==pe.data)return!0;W++}return r.attributesNum!==W||r.index!==q}function v(V,$,O,q){let F={},z=$.attributes,W=0,X=O.getAttributes();for(let B in X)if(X[B].location>=0){let K=z[B];K===void 0&&(B==="instanceMatrix"&&V.instanceMatrix&&(K=V.instanceMatrix),B==="instanceColor"&&V.instanceColor&&(K=V.instanceColor));let pe={};pe.attribute=K,K&&K.data&&(pe.data=K.data),F[B]=pe,W++}r.attributes=F,r.attributesNum=W,r.index=q}function w(){let V=r.newAttributes;for(let $=0,O=V.length;$<O;$++)V[$]=0}function d(V){h(V,0)}function h(V,$){let O=r.newAttributes,q=r.enabledAttributes,F=r.attributeDivisors;O[V]=1,q[V]===0&&(i.enableVertexAttribArray(V),q[V]=1),F[V]!==$&&(i.vertexAttribDivisor(V,$),F[V]=$)}function b(){let V=r.newAttributes,$=r.enabledAttributes;for(let O=0,q=$.length;O<q;O++)$[O]!==V[O]&&(i.disableVertexAttribArray(O),$[O]=0)}function M(V,$,O,q,F,z,W){W===!0?i.vertexAttribIPointer(V,$,O,F,z):i.vertexAttribPointer(V,$,O,q,F,z)}function _(V,$,O,q){w();let F=q.attributes,z=O.getAttributes(),W=$.defaultAttributeValues;for(let X in z){let B=z[X];if(B.location>=0){let U=F[X];if(U===void 0&&(X==="instanceMatrix"&&V.instanceMatrix&&(U=V.instanceMatrix),X==="instanceColor"&&V.instanceColor&&(U=V.instanceColor)),U!==void 0){let K=U.normalized,pe=U.itemSize,j=e.get(U);if(j===void 0)continue;let G=j.buffer,ue=j.type,ce=j.bytesPerElement,Re=ue===i.INT||ue===i.UNSIGNED_INT||U.gpuType===ih;if(U.isInterleavedBufferAttribute){let Q=U.data,Se=Q.isInterleavedBuffer===!0?Q.stride:Q.itemSize,ye=U.offset;if(Q.isInstancedInterleavedBuffer||Q.isInstancedBufferAttribute){for(let re=0;re<B.locationSize;re++)h(B.location+re,Q.meshPerAttribute);V.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let re=0;re<B.locationSize;re++)d(B.location+re);i.bindBuffer(i.ARRAY_BUFFER,G);for(let re=0;re<B.locationSize;re++)M(B.location+re,pe/B.locationSize,ue,K,Se*ce,(ye+pe/B.locationSize*re)*ce,Re)}else{if(U.isInstancedBufferAttribute){for(let Q=0;Q<B.locationSize;Q++)h(B.location+Q,U.meshPerAttribute);V.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=U.meshPerAttribute*U.count)}else for(let Q=0;Q<B.locationSize;Q++)d(B.location+Q);i.bindBuffer(i.ARRAY_BUFFER,G);for(let Q=0;Q<B.locationSize;Q++)M(B.location+Q,pe/B.locationSize,ue,K,pe*ce,pe/B.locationSize*Q*ce,Re)}}else if(W!==void 0){let K=W[X];if(K!==void 0)switch(K.length){case 2:i.vertexAttrib2fv(B.location,K);break;case 3:i.vertexAttrib3fv(B.location,K);break;case 4:i.vertexAttrib4fv(B.location,K);break;default:i.vertexAttrib1fv(B.location,K)}}}}b()}function E(){C();for(let V in n){let $=n[V];for(let O in $){let q=$[O];for(let F in q){let z=q[F];for(let W in z)p(z[W].object),delete z[W];delete q[F]}}delete n[V]}}function S(V){if(n[V.id]===void 0)return;let $=n[V.id];for(let O in $){let q=$[O];for(let F in q){let z=q[F];for(let W in z)p(z[W].object),delete z[W];delete q[F]}}delete n[V.id]}function f(V){for(let $ in n){let O=n[$];for(let q in O){let F=O[q];if(F[V.id]===void 0)continue;let z=F[V.id];for(let W in z)p(z[W].object),delete z[W];delete F[V.id]}}}function T(V){for(let $ in n){let O=n[$],q=V.isInstancedMesh===!0?V.id:0,F=O[q];if(F!==void 0){for(let z in F){let W=F[z];for(let X in W)p(W[X].object),delete W[X];delete F[z]}delete O[q],Object.keys(O).length===0&&delete n[$]}}}function C(){P(),o=!0,r!==s&&(r=s,c(r.object))}function P(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:l,reset:C,resetDefaultState:P,dispose:E,releaseStatesOfGeometry:S,releaseStatesOfObject:T,releaseStatesOfProgram:f,initAttributes:w,enableAttribute:d,disableUnusedAttributes:b}}function B_(i,e,t){let n;function s(a){n=a}function r(a,c){i.drawArrays(n,a,c),t.update(c,n,1)}function o(a,c,p){p!==0&&(i.drawArraysInstanced(n,a,c,p),t.update(c,n,p))}function l(a,c,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,a,0,c,0,p);let u=0;for(let g=0;g<p;g++)u+=c[g];t.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=l}function k_(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let f=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(f.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(f){return!(f!==Vi&&n.convert(f)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(f){let T=f===Ds&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(f!==cs&&f!==us&&!T&&n.convert(f)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function a(f){if(f==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";f="mediump"}return f==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",p=a(c);p!==c&&(jt("WebGLRenderer:",c,"not supported, using",p,"instead."),c=p);let m=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&m===!1;t.reversedDepthBuffer===!0&&m===!1&&jt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&m===!0&&jt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let g=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),w=i.getParameter(i.MAX_TEXTURE_SIZE),d=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),h=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:a,textureFormatReadable:o,textureTypeReadable:l,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:m,maxTextures:g,maxVertexTextures:v,maxTextureSize:w,maxCubemapSize:d,maxAttributes:h,maxVertexUniforms:b,maxVaryings:M,maxFragmentUniforms:_,maxSamples:E,samples:S}}function z_(i){let e=this,t=null,n=0,s=!1,r=!1,o=new Is,l=new tn,a={value:null,needsUpdate:!1};this.uniform=a,this.numPlanes=0,this.numIntersection=0,this.init=function(m,u){let g=m.length!==0||u||n!==0||s;return s=u,n=m.length,g},this.beginShadows=function(){r=!0,p(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(m,u){t=p(m,u,0)},this.setState=function(m,u,g){let v=m.clippingPlanes,w=m.clipIntersection,d=m.clipShadows,h=i.get(m);if(!s||v===null||v.length===0||r&&!d)r?p(null):c();else{let b=r?0:n,M=b*4,_=h.clippingState||null;a.value=_,_=p(v,u,M,g);for(let E=0;E!==M;++E)_[E]=t[E];h.clippingState=_,this.numIntersection=w?this.numPlanes:0,this.numPlanes+=b}};function c(){a.value!==t&&(a.value=t,a.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function p(m,u,g,v){let w=m!==null?m.length:0,d=null;if(w!==0){if(d=a.value,v!==!0||d===null){let h=g+w*4,b=u.matrixWorldInverse;l.getNormalMatrix(b),(d===null||d.length<h)&&(d=new Float32Array(h));for(let M=0,_=g;M!==w;++M,_+=4)o.copy(m[M]).applyMatrix4(b,l),o.normal.toArray(d,_),d[_+3]=o.constant}a.value=d,a.needsUpdate=!0}return e.numPlanes=w,e.numIntersection=0,d}}var Gm=256,H_=3,V_=20,ug=256,hg=16,W_=3,G_=new le,q_=new bn,qh=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Wh(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:l=G_}=r,a=this._renderer;this._setSize(o);let c=this._allocateTarget(),p=this._getSourceTarget(!0);t>0&&(p.texture.mipmapsAutoUpdate=!1);let m=a.autoClear,u=a.autoClearColor,g=a.autoClearDepth,v=a.autoClearStencil,w=e.background;a.autoClear=!0,a.autoClearColor=!0,a.autoClearDepth=!0,a.autoClearStencil=!0,w===null&&(e.background=a.getClearColor(q_));let d=new Va(n,s,p);return d.position.copy(l),d.update(a,e),a.autoClear=m,a.autoClearColor=u,a.autoClearDepth=g,a.autoClearStencil=v,e.background=w,t>0&&(p.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Gm,zh(e))}_fromTexture(e,t){e.mapping===Mr||e.mapping===Zr?this._setSize(e.image.length===0?Gm:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Gh(e,!1,!1),n=Math.log2(e)-H_;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Gh(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=X_(),this._integrationMaterial=Y_());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/hg);for(let o=0;o<=n;o++){let l=i.lodToRoughness(o,n);if(o>n-W_)r.roughness.value=l,this._cubeMapGenerator.render(e,o,this._integrationMaterial);else{let a=l>0?Math.log2(t)+.5*Math.log2(6/(ug*Math.pow(l,4)))+.5:0;s.roughness.value=l,s.lodBias.value=a,this._cubeMapGenerator.render(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=$_());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function X_(){return Ya("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${ug}u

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
	`)}function Y_(){return Ya("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:hg}},`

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
	`)}function $_(){return Ya("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${V_}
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
	`)}function J_(i){let e=new WeakMap,t=new WeakMap,n=null;function s(u,g=!1){return u==null?null:g?o(u):r(u)}function r(u){if(u&&u.isTexture){let g=u.mapping;if(g===Xl||g===Yl)if(e.has(u)){let v=e.get(u).texture;return l(v,u.mapping)}else{let v=u.image;if(v&&v.height>0){let w=new sc(v.height);return w.fromEquirectangularTexture(i,u),e.set(u,w),u.addEventListener("dispose",c),l(w.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let g=u.mapping,v=g===Xl||g===Yl,w=g===Mr||g===Zr;if(v||w){let d=t.get(u),h=d!==void 0?d.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==h)return n===null&&(n=new qh(i)),d=v?n.fromEquirectangular(u,d):n.fromCubemap(u,d),d.texture.pmremVersion=u.pmremVersion,t.set(u,d),d.texture;if(d!==void 0)return d.texture;{let b=u.image;return v&&b&&b.height>0||w&&b&&a(b)?(n===null&&(n=new qh(i)),d=v?n.fromEquirectangular(u):n.fromCubemap(u),d.texture.pmremVersion=u.pmremVersion,t.set(u,d),u.addEventListener("dispose",p),d.texture):null}}}return u}function l(u,g){return g===Xl?u.mapping=Mr:g===Yl&&(u.mapping=Zr),u}function a(u){let g=0,v=6;for(let w=0;w<v;w++)u[w]!==void 0&&g++;return g===v}function c(u){let g=u.target;g.removeEventListener("dispose",c);let v=e.get(g);v!==void 0&&(e.delete(g),v.dispose())}function p(u){let g=u.target;g.removeEventListener("dispose",p);let v=t.get(g);v!==void 0&&(t.delete(g),v.dispose())}function m(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:m}}function Z_(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Xs("WebGLRenderer: "+n+" extension not supported."),s}}}function K_(i,e,t,n){let s={},r=new WeakMap,o=new FinalizationRegistry(v=>delete s[v]);function l(v){a(v.target)}function a(v){v.index!==null&&e.remove(v.index);for(let d in v.attributes)e.remove(v.attributes[d]);v.removeEventListener("dispose",l),delete s[v.id],o.unregister(v);let w=r.get(v);w&&(e.remove(w),r.delete(v)),n.releaseStatesOfGeometry(v),v.isInstancedBufferGeometry===!0&&delete v._maxInstanceCount,t.memory.geometries--}function c(v,w){return s[w.id]!==void 0||(w.addEventListener("dispose",l),s[w.id]=new WeakRef(w),o.register(w,w.id,w),t.memory.geometries++),w}function p(v){let w=v.attributes;for(let d in w)e.update(w[d],i.ARRAY_BUFFER)}function m(v){let w=v.index,d=v.attributes.position,h=0;if(d===void 0)return;let b=w!==null?w.count:d.count-1,M=d.count>=65535?Dl:Ll,_=new M(Math.ceil(b/3)*6,1),E=_.array;if(w!==null){let f=w.array;h=w.version;for(let T=0,C=0;T<b;T+=3){let P=f[T+0],V=f[T+1],$=f[T+2];E[C++]=P,E[C++]=V,E[C++]=V,E[C++]=$,E[C++]=$,E[C++]=P}}else{h=d.version;for(let f=0,T=0;f<b;f+=3){let C=f+0,P=f+1,V=f+2;E[T++]=C,E[T++]=P,E[T++]=P,E[T++]=V,E[T++]=V,E[T++]=C}}_.version=h;let S=r.get(v);S&&e.remove(S),r.set(v,_)}function u(v){let w=r.get(v);if(w){let d=v.index;d!==null&&w.version<d.version&&m(v)}else m(v);return r.get(v)}function g(){for(let v in s){let w=s[v].deref();w!==void 0&&a(w)}}return{get:c,update:p,getWireframeAttribute:u,dispose:g}}function j_(i,e,t){let n;function s(m){n=m}let r,o;function l(m){r=m.type,o=m.bytesPerElement}function a(m,u){i.drawElements(n,u,r,m*o),t.update(u,n,1)}function c(m,u,g){g!==0&&(i.drawElementsInstanced(n,u,r,m*o,g),t.update(u,n,g))}function p(m,u,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,m,0,g);let w=0;for(let d=0;d<g;d++)w+=u[d];t.update(w,n,1)}this.setMode=s,this.setIndex=l,this.render=a,this.renderInstances=c,this.renderMultiDraw=p}function Q_(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,l){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=l*(r/3);break;case i.LINES:t.lines+=l*(r/2);break;case i.LINE_STRIP:t.lines+=l*(r-1);break;case i.LINE_LOOP:t.lines+=l*r;break;case i.POINTS:t.points+=l*r;break;default:Zt("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function eb(i,e,t){let n=new WeakMap,s=new Fn;function r(o,l,a){let c=o.morphTargetInfluences,p=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,m=p!==void 0?p.length:0,u=n.get(l);if(u===void 0||u.count!==m){let C=function(){f.dispose(),n.delete(l),l.removeEventListener("dispose",C)};u!==void 0&&u.texture.dispose();let g=l.morphAttributes.position!==void 0,v=l.morphAttributes.normal!==void 0,w=l.morphAttributes.color!==void 0,d=l.morphAttributes.position||[],h=l.morphAttributes.normal||[],b=l.morphAttributes.color||[],M=0;g===!0&&(M=1),v===!0&&(M=2),w===!0&&(M=3);let _=l.attributes.position.count*M,E=1;_>e.maxTextureSize&&(E=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let S=new Float32Array(_*E*4*m),f=new Cl(S,_,E,m);f.type=us,f.needsUpdate=!0;let T=M*4;for(let P=0;P<m;P++){let V=d[P],$=h[P],O=b[P],q=_*E*4*P;for(let F=0;F<V.count;F++){let z=F*T;g===!0&&(s.fromBufferAttribute(V,F),S[q+z+0]=s.x,S[q+z+1]=s.y,S[q+z+2]=s.z,S[q+z+3]=0),v===!0&&(s.fromBufferAttribute($,F),S[q+z+4]=s.x,S[q+z+5]=s.y,S[q+z+6]=s.z,S[q+z+7]=0),w===!0&&(s.fromBufferAttribute(O,F),S[q+z+8]=s.x,S[q+z+9]=s.y,S[q+z+10]=s.z,S[q+z+11]=O.itemSize===4?s.w:1)}}u={count:m,texture:f,size:new cn(_,E)},n.set(l,u),l.addEventListener("dispose",C)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)a.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let g=0;for(let w=0;w<c.length;w++)g+=c[w];let v=l.morphTargetsRelative?1:1-g;a.getUniforms().setValue(i,"morphTargetBaseInfluence",v),a.getUniforms().setValue(i,"morphTargetInfluences",c)}a.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),a.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function tb(i,e,t,n,s){let r=new WeakMap;function o(c){let p=s.render.frame,m=c.geometry,u=e.get(c,m);if(r.get(u)!==p&&(e.update(u),r.set(u,p)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),r.get(c)!==p&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,p))),c.isSkinnedMesh){let g=c.skeleton;r.get(g)!==p&&(g.update(),r.set(g,p))}return u}function l(){r=new WeakMap}function a(c){let p=c.target;p.removeEventListener("dispose",a),n.releaseStatesOfObject(p),t.remove(p.instanceMatrix),p.instanceColor!==null&&t.remove(p.instanceColor)}return{update:o,dispose:l}}var nb={[wf]:"LINEAR_TONE_MAPPING",[Ef]:"REINHARD_TONE_MAPPING",[Tf]:"CINEON_TONE_MAPPING",[Af]:"ACES_FILMIC_TONE_MAPPING",[Cf]:"AGX_TONE_MAPPING",[If]:"NEUTRAL_TONE_MAPPING",[Rf]:"CUSTOM_TONE_MAPPING"};function ib(i,e,t,n,s,r){let o=new Hi(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,a=null,c=null,p=new $n;p.setAttribute("position",new ii([-1,3,0,-1,-1,0,3,-1,0],3)),p.setAttribute("uv",new ii([0,2,0,0,2,0],2));let m=new Ou({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new at(p,m),g=new Zu(-1,1,1,-1,0,1),v=null,w=null,d=!1,h,b=null,M=[],_=!1,E=performance.now();this.setSize=function(S,f){o.setSize(S,f),l!==null&&l.setSize(S,f),a!==null&&a.setSize(S,f);for(let T=0;T<M.length;T++){let C=M[T];C.setSize&&C.setSize(S,f)}},this.setEffects=function(S){M=S,_=M.length>0&&M[0].isRenderPass===!0;let f=o.width,T=o.height;M.length>0&&l===null&&(l=new Hi(f,T,{type:Ds,depthBuffer:!1,stencilBuffer:!1}),a=new Hi(f,T,{type:Ds,depthBuffer:!1,stencilBuffer:!1}));let C=s===!0&&M.some(P=>P.needsDepthTexture===!0);C!==(o.depthTexture!==null)&&(C===!0&&c===null&&(c=new Sr(f,T),r===!0&&(c.format=er,c.type=Lo)),o.dispose(),o.depthTexture=C?c:null,o.resolveDepthBuffer=C,o.storeMultisampledDepthBuffer=C);for(let P=0;P<M.length;P++){let V=M[P];V.setSize&&V.setSize(f,T),C&&V.needsDepthTexture===!0&&V.setDepthTexture&&V.setDepthTexture(c)}},this.begin=function(S,f){if(d||S.toneMapping===js&&M.length===0)return!1;if(b=f,f!==null){let T=f.width,C=f.height;(o.width!==T||o.height!==C)&&this.setSize(T,C)}return _===!1&&S.setRenderTarget(o),h=S.toneMapping,S.toneMapping=js,!0},this.hasRenderPass=function(){return _},this.end=function(S){S.toneMapping=h,d=!0;let f=performance.now(),T=(f-E)/1e3;E=f;let C=o,P=l;for(let V=0;V<M.length;V++){let $=M[V];$.enabled!==!1&&($.render(S,P,C,T),$.needsSwap!==!1&&(C=P,P=P===l?a:l))}if(v!==S.outputColorSpace||w!==S.toneMapping){v=S.outputColorSpace,w=S.toneMapping,m.defines={},gn.getTransfer(v)===Cn&&(m.defines.SRGB_TRANSFER="");let V=nb[w];V&&(m.defines[V]=""),m.needsUpdate=!0}m.uniforms.tDiffuse.value=C.texture,S.setRenderTarget(b),S.render(u,g),b=null,d=!1},this.isCompositing=function(){return d},this.dispose=function(){o.dispose(),l!==null&&l.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),p.dispose(),m.dispose()}}var dg=new zi,fg=new Sr(1,1),pg=new Ul(1),mg=new Cl,gg=new Lu,xg=new Nl,qm=[],Xm=[],Ym=new Float32Array(16),$m=new Float32Array(9),Jm=new Float32Array(4);function $a(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=qm[s];if(r===void 0&&(r=new Float32Array(s),qm[s]=r),e!==0){n.toArray(r,0);for(let o=1,l=0;o!==e;++o)l+=t,i[o].toArray(r,l)}return r}function fi(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function pi(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Yh(i,e){let t=Xm[e];t===void 0&&(t=new Int32Array(e),Xm[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function sb(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function rb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(fi(t,e))return;i.uniform2fv(this.addr,e),pi(t,e)}}function ob(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(fi(t,e))return;i.uniform3fv(this.addr,e),pi(t,e)}}function ab(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(fi(t,e))return;i.uniform4fv(this.addr,e),pi(t,e)}}function lb(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(fi(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),pi(t,e)}else{if(fi(t,n))return;Jm.set(n),i.uniformMatrix2fv(this.addr,!1,Jm),pi(t,n)}}function cb(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(fi(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),pi(t,e)}else{if(fi(t,n))return;$m.set(n),i.uniformMatrix3fv(this.addr,!1,$m),pi(t,n)}}function ub(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(fi(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),pi(t,e)}else{if(fi(t,n))return;Ym.set(n),i.uniformMatrix4fv(this.addr,!1,Ym),pi(t,n)}}function hb(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function db(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(fi(t,e))return;i.uniform2iv(this.addr,e),pi(t,e)}}function fb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(fi(t,e))return;i.uniform3iv(this.addr,e),pi(t,e)}}function pb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(fi(t,e))return;i.uniform4iv(this.addr,e),pi(t,e)}}function mb(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function gb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(fi(t,e))return;i.uniform2uiv(this.addr,e),pi(t,e)}}function xb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(fi(t,e))return;i.uniform3uiv(this.addr,e),pi(t,e)}}function yb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(fi(t,e))return;i.uniform4uiv(this.addr,e),pi(t,e)}}function $h(i){return i.version===0&&(i.compareFunction=Vf,i.needsUpdate=!0),i}function vb(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=$h(fg):r=dg,t.setTexture2D(e||r,s)}function _b(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||gg,s)}function bb(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=$h(pg):r=xg,t.setTextureCube(e||r,s)}function Sb(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||mg,s)}function Mb(i){switch(i){case 5126:return sb;case 35664:return rb;case 35665:return ob;case 35666:return ab;case 35674:return lb;case 35675:return cb;case 35676:return ub;case 5124:case 35670:return hb;case 35667:case 35671:return db;case 35668:case 35672:return fb;case 35669:case 35673:return pb;case 5125:return mb;case 36294:return gb;case 36295:return xb;case 36296:return yb;case 35678:case 36198:case 36298:case 36306:case 35682:return vb;case 35679:case 36299:case 36307:return _b;case 35680:case 36300:case 36308:case 36293:return bb;case 36289:case 36303:case 36311:case 36292:return Sb}}function wb(i,e){i.uniform1fv(this.addr,e)}function Eb(i,e){let t=$a(e,this.size,2);i.uniform2fv(this.addr,t)}function Tb(i,e){let t=$a(e,this.size,3);i.uniform3fv(this.addr,t)}function Ab(i,e){let t=$a(e,this.size,4);i.uniform4fv(this.addr,t)}function Rb(i,e){let t=$a(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Cb(i,e){let t=$a(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Ib(i,e){let t=$a(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Pb(i,e){i.uniform1iv(this.addr,e)}function Lb(i,e){i.uniform2iv(this.addr,e)}function Db(i,e){i.uniform3iv(this.addr,e)}function Nb(i,e){i.uniform4iv(this.addr,e)}function Ub(i,e){i.uniform1uiv(this.addr,e)}function Fb(i,e){i.uniform2uiv(this.addr,e)}function Ob(i,e){i.uniform3uiv(this.addr,e)}function Bb(i,e){i.uniform4uiv(this.addr,e)}function kb(i,e,t){let n=this.cache,s=e.length,r=Yh(t,s);fi(n,r)||(i.uniform1iv(this.addr,r),pi(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=$h(fg):o=dg;for(let l=0;l!==s;++l)t.setTexture2D(e[l]||o,r[l])}function zb(i,e,t){let n=this.cache,s=e.length,r=Yh(t,s);fi(n,r)||(i.uniform1iv(this.addr,r),pi(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||gg,r[o])}function Hb(i,e,t){let n=this.cache,s=e.length,r=Yh(t,s);fi(n,r)||(i.uniform1iv(this.addr,r),pi(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=$h(pg):o=xg;for(let l=0;l!==s;++l)t.setTextureCube(e[l]||o,r[l])}function Vb(i,e,t){let n=this.cache,s=e.length,r=Yh(t,s);fi(n,r)||(i.uniform1iv(this.addr,r),pi(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||mg,r[o])}function Wb(i){switch(i){case 5126:return wb;case 35664:return Eb;case 35665:return Tb;case 35666:return Ab;case 35674:return Rb;case 35675:return Cb;case 35676:return Ib;case 5124:case 35670:return Pb;case 35667:case 35671:return Lb;case 35668:case 35672:return Db;case 35669:case 35673:return Nb;case 5125:return Ub;case 36294:return Fb;case 36295:return Ob;case 36296:return Bb;case 35678:case 36198:case 36298:case 36306:case 35682:return kb;case 35679:case 36299:case 36307:return zb;case 35680:case 36300:case 36308:case 36293:return Hb;case 36289:case 36303:case 36311:case 36292:return Vb}}var sp=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Mb(t.type)}},rp=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Wb(t.type)}},op=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let l=s[r];l.setValue(e,t[l.id],n)}}},tp=/(\w+)(\])?(\[|\.)?/g;function Zm(i,e){i.seq.push(e),i.map[e.id]=e}function Gb(i,e,t){let n=i.name,s=n.length;for(tp.lastIndex=0;;){let r=tp.exec(n),o=tp.lastIndex,l=r[1],a=r[2]==="]",c=r[3];if(a&&(l=l|0),c===void 0||c==="["&&o+2===s){Zm(t,c===void 0?new sp(l,i,e):new rp(l,i,e));break}else{let m=t.map[l];m===void 0&&(m=new op(l),Zm(t,m)),t=m}}}var Xa=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let l=e.getActiveUniform(t,o),a=e.getUniformLocation(t,l.name);Gb(l,a,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let l=t[r],a=n[l.id];a.needsUpdate!==!1&&l.setValue(e,a.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function Km(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var qb=37297,Xb=0;function Yb(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let l=o+1;n.push(`${l===e?">":" "} ${l}: ${t[o]}`)}return n.join(`
`)}var jm=new tn;function $b(i){gn._getMatrix(jm,gn.workingColorSpace,i);let e=`mat3( ${jm.elements.map(t=>t.toFixed(4))} )`;switch(gn.getTransfer(i)){case Al:return[e,"LinearTransferOETF"];case Cn:return[e,"sRGBTransferOETF"];default:return jt("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Qm(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let l=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+Yb(i.getShaderSource(e),l)}else return r}function Jb(i,e){let t=$b(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Zb={[wf]:"Linear",[Ef]:"Reinhard",[Tf]:"Cineon",[Af]:"ACESFilmic",[Cf]:"AgX",[If]:"Neutral",[Rf]:"Custom"};function Kb(i,e){let t=Zb[e];return t===void 0?(jt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Vh=new le;function jb(){gn.getLuminanceCoefficients(Vh);let i=Vh.x.toFixed(4),e=Vh.y.toFixed(4),t=Vh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Qb(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ic).join(`
`)}function eS(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function tS(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,l=1;r.type===i.FLOAT_MAT2&&(l=2),r.type===i.FLOAT_MAT3&&(l=3),r.type===i.FLOAT_MAT4&&(l=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:l}}return t}function ic(i){return i!==""}function eg(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function tg(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var nS=/^[ \t]*#include +<([\w\d./]+)>/gm;function ap(i){return i.replace(nS,iS)}function iS(i,e){let t=hn[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return ap(t)}var sS=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ng(i){return i.replace(sS,rS)}function rS(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function ig(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var oS={[Gl]:"SHADOWMAP_TYPE_PCF",[Wa]:"SHADOWMAP_TYPE_VSM"};function aS(i){return oS[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var lS={[Zr]:"ENVMAP_MODE_REFRACTION"};function cS(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":lS[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var uS={[Mf]:"ENVMAP_BLENDING_MULTIPLY",[bm]:"ENVMAP_BLENDING_MIX",[Sm]:"ENVMAP_BLENDING_ADD"};function hS(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":uS[i.combine]||"ENVMAP_BLENDING_NONE"}function dS(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,l=t.fragmentShader,a=aS(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",p=cS(t),m=hS(t),u=Qb(t),g=eS(r),v=s.createProgram(),w,d,h=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(w=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(ic).join(`
`),w.length>0&&(w+=`
`),d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(ic).join(`
`),d.length>0&&(d+=`
`)):(w=[ig(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+p:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+a:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ic).join(`
`),d=[ig(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+p:"",t.envMap?"#define "+m:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+a:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==js?"#define TONE_MAPPING":"",t.toneMapping!==js?hn.tonemapping_pars_fragment:"",t.toneMapping!==js?Kb("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",hn.colorspace_pars_fragment,Jb("linearToOutputTexel",t.outputColorSpace),jb(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ic).join(`
`)),o=ap(o),o=eg(o,t),o=tg(o,t),l=ap(l),l=eg(l,t),l=tg(l,t),o=ng(o),l=ng(l),t.isRawShaderMaterial!==!0&&(h=`#version 300 es
`,w=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+w,d=["#define varying in",t.glslVersion===Wf?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Wf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let b=h+w+o,M=h+d+l,_=Km(s,s.VERTEX_SHADER,b),E=Km(s,s.FRAGMENT_SHADER,M);s.attachShader(v,_),s.attachShader(v,E),t.index0AttributeName!==void 0?s.bindAttribLocation(v,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function S(P){if(i.debug.checkShaderErrors){let V=s.getProgramInfoLog(v)||"",$=s.getShaderInfoLog(_)||"",O=s.getShaderInfoLog(E)||"",q=V.trim(),F=$.trim(),z=O.trim(),W=!0,X=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(W=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,_,E);else{let B=Qm(s,_,"vertex"),U=Qm(s,E,"fragment");Zt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+q+`
`+B+`
`+U)}else q!==""?jt("WebGLProgram: Program Info Log:",q):(F===""||z==="")&&(X=!1);X&&(P.diagnostics={runnable:W,programLog:q,vertexShader:{log:F,prefix:w},fragmentShader:{log:z,prefix:d}})}s.deleteShader(_),s.deleteShader(E),f=new Xa(s,v),T=tS(s,v)}let f;this.getUniforms=function(){return f===void 0&&S(this),f};let T;this.getAttributes=function(){return T===void 0&&S(this),T};let C=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=s.getProgramParameter(v,qb)),C},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Xb++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=_,this.fragmentShader=E,this}var fS=0,lp=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new cp(e),t.set(e,n)),n}},cp=class{constructor(e){this.id=fS++,this.code=e,this.usedTimes=0}};function pS(i){return i===Kr||i===jl||i===Ql}function mS(i,e,t,n,s,r){let o=new Il,l=new lp,a=new Set,c=[],p=new Map,m=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(f){return a.add(f),f===0?"uv":`uv${f}`}function v(f,T,C,P,V,$){let O=P.fog,q=V.geometry,F=f.isMeshStandardMaterial||f.isMeshLambertMaterial||f.isMeshPhongMaterial?P.environment:null,z=f.isMeshStandardMaterial||f.isMeshLambertMaterial&&!f.envMap||f.isMeshPhongMaterial&&!f.envMap,W=e.get(f.envMap||F,z),X=u[f.type],B=n.precision;f.precision!==null&&(B=n.getMaxPrecision(f.precision),B!==f.precision&&jt("WebGLProgram.getParameters:",f.precision,"not supported, using",B,"instead."));let U=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,K=U!==void 0?U.length:0,pe=0;q.morphAttributes.position!==void 0&&(pe=1),q.morphAttributes.normal!==void 0&&(pe=2),q.morphAttributes.color!==void 0&&(pe=3);let j,G,ue,ce;if(X){let Ke=nr[X];j=Ke.vertexShader,G=Ke.fragmentShader}else{j=f.vertexShader,G=f.fragmentShader;let Ke=l.getVertexShaderStage(f),te=l.getFragmentShaderStage(f);l.update(f,Ke,te),ue=Ke.id,ce=te.id}let Re=i.getRenderTarget(),Q=i.state.buffers.depth.getReversed(),Se=V.isInstancedMesh===!0,ye=V.isBatchedMesh===!0,re=!!f.map,Ne=!!f.matcap,Be=!!W,x=Be&&W.isPMREMTexture===!0,Bt=!!f.aoMap,wt=!!f.lightMap,kt=!!f.bumpMap&&f.wireframe===!1,qe=!!f.normalMap,Ee=!!f.displacementMap,it=!!f.emissiveMap,lt=!!f.metalnessMap,Tt=!!f.roughnessMap,Je=f.anisotropy>0,Z=f.clearcoat>0,Kt=f.diffuseRoughness>0,ot=f.dispersion>0,Ut=f.retroreflectivity>0,ne=f.iridescence>0,Ae=f.sheen>0,ae=f.transmission>0,Le=Je&&!!f.anisotropyMap,D=Z&&!!f.clearcoatMap,R=Z&&!!f.clearcoatNormalMap,J=Z&&!!f.clearcoatRoughnessMap,he=Kt&&!!f.diffuseRoughnessMap,me=ne&&!!f.iridescenceMap,Ie=ne&&!!f.iridescenceThicknessMap,Xe=Ae&&!!f.sheenColorMap,ge=Ae&&!!f.sheenRoughnessMap,fe=!!f.specularMap,ke=!!f.specularColorMap,Qe=!!f.specularIntensityMap,k=ae&&!!f.transmissionMap,we=ae&&!!f.thicknessMap,ze=!!f.gradientMap,Ve=!!f.alphaMap,et=f.alphaTest>0,Ze=!!f.alphaHash,Lt=!!f.extensions,He=js;f.toneMapped&&(Re===null||Re.isXRRenderTarget===!0)&&(He=i.toneMapping);let Ft=x?W.isCompressedCubeTexture?W.image[0].mipmaps:W.mipmaps:null,_t={shaderID:X,shaderType:f.type,shaderName:f.name,vertexShader:j,fragmentShader:G,defines:f.defines,customVertexShaderID:ue,customFragmentShaderID:ce,isRawShaderMaterial:f.isRawShaderMaterial===!0,glslVersion:f.glslVersion,precision:B,batching:ye,batchingColor:ye&&V._colorsTexture!==null,instancing:Se,instancingColor:Se&&V.instanceColor!==null,instancingMorph:Se&&V.morphTexture!==null,outputColorSpace:Re===null?i.outputColorSpace:Re.isXRRenderTarget===!0?Re.texture.colorSpace:gn.workingColorSpace,alphaToCoverage:!!f.alphaToCoverage,map:re,matcap:Ne,envMap:Be,envMapMode:Be&&W.mapping,envMapPMREM:x,envMapMaxLod:x?Ft.length-1:null,envMapSize:x?Ft[0].width:null,aoMap:Bt,lightMap:wt,bumpMap:kt,normalMap:qe,displacementMap:Ee,emissiveMap:it,normalMapObjectSpace:qe&&f.normalMapType===Em,normalMapTangentSpace:qe&&f.normalMapType===kf,packedNormalMap:qe&&f.normalMapType===kf&&pS(f.normalMap.format),metalnessMap:lt,roughnessMap:Tt,anisotropy:Je,anisotropyMap:Le,clearcoat:Z,clearcoatMap:D,clearcoatNormalMap:R,clearcoatRoughnessMap:J,diffuseRoughness:Kt,diffuseRoughnessMap:he,dispersion:ot,retroreflection:Ut,iridescence:ne,iridescenceMap:me,iridescenceThicknessMap:Ie,sheen:Ae,sheenColorMap:Xe,sheenRoughnessMap:ge,specularMap:fe,specularColorMap:ke,specularIntensityMap:Qe,transmission:ae,transmissionMap:k,thicknessMap:we,gradientMap:ze,opaque:f.transparent===!1&&f.blending===Ga&&f.alphaToCoverage===!1,alphaMap:Ve,alphaTest:et,alphaHash:Ze,combine:f.combine,mapUv:re&&g(f.map.channel),aoMapUv:Bt&&g(f.aoMap.channel),lightMapUv:wt&&g(f.lightMap.channel),bumpMapUv:kt&&g(f.bumpMap.channel),normalMapUv:qe&&g(f.normalMap.channel),displacementMapUv:Ee&&g(f.displacementMap.channel),emissiveMapUv:it&&g(f.emissiveMap.channel),metalnessMapUv:lt&&g(f.metalnessMap.channel),roughnessMapUv:Tt&&g(f.roughnessMap.channel),anisotropyMapUv:Le&&g(f.anisotropyMap.channel),clearcoatMapUv:D&&g(f.clearcoatMap.channel),clearcoatNormalMapUv:R&&g(f.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:J&&g(f.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:he&&g(f.diffuseRoughnessMap.channel),iridescenceMapUv:me&&g(f.iridescenceMap.channel),iridescenceThicknessMapUv:Ie&&g(f.iridescenceThicknessMap.channel),sheenColorMapUv:Xe&&g(f.sheenColorMap.channel),sheenRoughnessMapUv:ge&&g(f.sheenRoughnessMap.channel),specularMapUv:fe&&g(f.specularMap.channel),specularColorMapUv:ke&&g(f.specularColorMap.channel),specularIntensityMapUv:Qe&&g(f.specularIntensityMap.channel),transmissionMapUv:k&&g(f.transmissionMap.channel),thicknessMapUv:we&&g(f.thicknessMap.channel),alphaMapUv:Ve&&g(f.alphaMap.channel),vertexTangents:!!q.attributes.tangent&&(qe||Je),vertexNormals:!!q.attributes.normal,vertexColors:f.vertexColors,vertexAlphas:f.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,pointsUvs:V.isPoints===!0&&!!q.attributes.uv&&(re||Ve),fog:!!O,useFog:f.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:f.wireframe===!1&&(f.flatShading===!0||q.attributes.normal===void 0&&qe===!1&&(f.isMeshLambertMaterial||f.isMeshPhongMaterial||f.isMeshStandardMaterial||f.isMeshPhysicalMaterial)),sizeAttenuation:f.sizeAttenuation===!0,logarithmicDepthBuffer:m,reversedDepthBuffer:Q,skinning:V.isSkinnedMesh===!0,hasPositionAttribute:q.attributes.position!==void 0,morphTargets:q.morphAttributes.position!==void 0,morphNormals:q.morphAttributes.normal!==void 0,morphColors:q.morphAttributes.color!==void 0,morphTargetsCount:K,morphTextureStride:pe,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbeGrids:$.filter(Ke=>Ke.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:f.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:He,decodeVideoTexture:re&&f.map.isVideoTexture===!0&&gn.getTransfer(f.map.colorSpace)===Cn,decodeVideoTextureEmissive:it&&f.emissiveMap.isVideoTexture===!0&&gn.getTransfer(f.emissiveMap.colorSpace)===Cn,premultipliedAlpha:f.premultipliedAlpha,doubleSided:f.side===Ks,flipSided:f.side===wi,useDepthPacking:f.depthPacking>=0,depthPacking:f.depthPacking||0,index0AttributeName:f.index0AttributeName,extensionClipCullDistance:Lt&&f.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Lt&&f.extensions.multiDraw===!0||ye)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:f.customProgramCacheKey()};return _t.vertexUv1s=a.has(1),_t.vertexUv2s=a.has(2),_t.vertexUv3s=a.has(3),a.clear(),_t}function w(f){let T=[];if(f.shaderID?T.push(f.shaderID):(T.push(f.customVertexShaderID),T.push(f.customFragmentShaderID)),f.defines!==void 0)for(let C in f.defines)T.push(C),T.push(f.defines[C]);return f.isRawShaderMaterial===!1&&(d(T,f),h(T,f)),T.push(f.customProgramCacheKey),T.join()}function d(f,T){f.push(T.precision),f.push(T.outputColorSpace),f.push(T.envMapMode),f.push(T.envMapPMREM),f.push(T.envMapMaxLod),f.push(T.envMapSize),f.push(T.mapUv),f.push(T.alphaMapUv),f.push(T.lightMapUv),f.push(T.aoMapUv),f.push(T.bumpMapUv),f.push(T.normalMapUv),f.push(T.displacementMapUv),f.push(T.emissiveMapUv),f.push(T.metalnessMapUv),f.push(T.roughnessMapUv),f.push(T.anisotropyMapUv),f.push(T.clearcoatMapUv),f.push(T.clearcoatNormalMapUv),f.push(T.clearcoatRoughnessMapUv),f.push(T.diffuseRoughnessMapUv),f.push(T.iridescenceMapUv),f.push(T.iridescenceThicknessMapUv),f.push(T.sheenColorMapUv),f.push(T.sheenRoughnessMapUv),f.push(T.specularMapUv),f.push(T.specularColorMapUv),f.push(T.specularIntensityMapUv),f.push(T.transmissionMapUv),f.push(T.thicknessMapUv),f.push(T.combine),f.push(T.fogExp2),f.push(T.sizeAttenuation),f.push(T.morphTargetsCount),f.push(T.numSunLights),f.push(T.numDirLights),f.push(T.numPointLights),f.push(T.numSpotLights),f.push(T.numSpotLightMaps),f.push(T.numHemiLights),f.push(T.numRectAreaLights),f.push(T.numSunLightShadows),f.push(T.numDirLightShadows),f.push(T.numPointLightShadows),f.push(T.numSpotLightShadows),f.push(T.numSpotLightShadowsWithMaps),f.push(T.numLightProbeGrids),f.push(T.shadowMapType),f.push(T.toneMapping),f.push(T.numClippingPlanes),f.push(T.numClipIntersection),f.push(T.depthPacking)}function h(f,T){o.disableAll(),T.instancing&&o.enable(0),T.instancingColor&&o.enable(1),T.instancingMorph&&o.enable(2),T.matcap&&o.enable(3),T.envMap&&o.enable(4),T.normalMapObjectSpace&&o.enable(5),T.normalMapTangentSpace&&o.enable(6),T.clearcoat&&o.enable(7),T.iridescence&&o.enable(8),T.alphaTest&&o.enable(9),T.vertexColors&&o.enable(10),T.vertexAlphas&&o.enable(11),T.vertexUv1s&&o.enable(12),T.vertexUv2s&&o.enable(13),T.vertexUv3s&&o.enable(14),T.vertexTangents&&o.enable(15),T.anisotropy&&o.enable(16),T.alphaHash&&o.enable(17),T.batching&&o.enable(18),T.dispersion&&o.enable(19),T.retroreflection&&o.enable(24),T.diffuseRoughness&&o.enable(25),T.batchingColor&&o.enable(20),T.gradientMap&&o.enable(21),T.packedNormalMap&&o.enable(22),T.vertexNormals&&o.enable(23),f.push(o.mask),o.disableAll(),T.fog&&o.enable(0),T.useFog&&o.enable(1),T.flatShading&&o.enable(2),T.logarithmicDepthBuffer&&o.enable(3),T.reversedDepthBuffer&&o.enable(4),T.skinning&&o.enable(5),T.morphTargets&&o.enable(6),T.morphNormals&&o.enable(7),T.morphColors&&o.enable(8),T.premultipliedAlpha&&o.enable(9),T.shadowMapEnabled&&o.enable(10),T.doubleSided&&o.enable(11),T.flipSided&&o.enable(12),T.useDepthPacking&&o.enable(13),T.dithering&&o.enable(14),T.transmission&&o.enable(15),T.sheen&&o.enable(16),T.opaque&&o.enable(17),T.pointsUvs&&o.enable(18),T.decodeVideoTexture&&o.enable(19),T.decodeVideoTextureEmissive&&o.enable(20),T.alphaToCoverage&&o.enable(21),T.numLightProbeGrids>0&&o.enable(22),T.hasPositionAttribute&&o.enable(23),f.push(o.mask)}function b(f){let T=u[f.type],C;if(T){let P=nr[T];C=Bm.clone(P.uniforms)}else C=f.uniforms;return C}function M(f,T){let C=p.get(T);return C!==void 0?++C.usedTimes:(C=new dS(i,T,f,s),c.push(C),p.set(T,C)),C}function _(f){if(--f.usedTimes===0){let T=c.indexOf(f);c[T]=c[c.length-1],c.pop(),p.delete(f.cacheKey),f.destroy()}}function E(f){l.remove(f)}function S(){l.dispose()}return{getParameters:v,getProgramCacheKey:w,getUniforms:b,acquireProgram:M,releaseProgram:_,releaseShaderCache:E,programs:c,dispose:S}}function gS(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let l=i.get(o);return l===void 0&&(l={},i.set(o,l)),l}function n(o){i.delete(o)}function s(o,l,a){i.get(o)[l]=a}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function xS(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function sg(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function rg(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(u){let g=0;return u.isInstancedMesh&&(g+=2),u.isSkinnedMesh&&(g+=1),g}function l(u,g,v,w,d,h){let b=i[e];return b===void 0?(b={id:u.id,object:u,geometry:g,material:v,materialVariant:o(u),groupOrder:w,renderOrder:u.renderOrder,z:d,group:h},i[e]=b):(b.id=u.id,b.object=u,b.geometry=g,b.material=v,b.materialVariant=o(u),b.groupOrder=w,b.renderOrder=u.renderOrder,b.z=d,b.group=h),e++,b}function a(u,g,v,w,d,h,b){b.reversedDepth===!0&&(d=-d);let M=l(u,g,v,w,d,h);v.transmission>0?n.push(M):v.transparent===!0?s.push(M):t.push(M)}function c(u,g,v,w,d,h){let b=l(u,g,v,w,d,h);v.transmission>0?n.unshift(b):v.transparent===!0?s.unshift(b):t.unshift(b)}function p(u,g){t.length>1&&t.sort(u||xS),n.length>1&&n.sort(g||sg),s.length>1&&s.sort(g||sg)}function m(){for(let u=e,g=i.length;u<g;u++){let v=i[u];if(v.id===null)break;v.id=null,v.object=null,v.geometry=null,v.material=null,v.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:m,sort:p}}function yS(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new rg,i.set(n,[o])):s>=r.length?(o=new rg,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function vS(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new le,color:new bn};break;case"SpotLight":t={position:new le,direction:new le,color:new bn,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new le,color:new bn,distance:0,decay:0};break;case"HemisphereLight":t={direction:new le,skyColor:new bn,groundColor:new bn};break;case"RectAreaLight":t={color:new bn,position:new le,halfWidth:new le,halfHeight:new le};break}return i[e.id]=t,t}}}function _S(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new cn};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new cn};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new cn,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var bS=0;function SS(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function MS(i){let e=new vS,t=_S(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new le,r=new un,o=new un;function l(c){let p=0,m=0,u=0,g=0,v=0,w=0,d=0,h=0,b=0,M=0,_=0,E=0,S=0,f=0,T=0,C=0;c.sort(SS);for(let V=0,$=c.length;V<$;V++){let O=c[V],q=O.color,F=O.intensity,z=O.distance,W=null;if(O.shadow&&O.shadow.map&&(O.shadow.map.texture.format===Kr?W=O.shadow.map.texture:W=O.shadow.map.depthTexture||O.shadow.map.texture),O.isAmbientLight)p+=q.r*F,m+=q.g*F,u+=q.b*F;else if(O.isSunLight){let X=e.get(O);if(X.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){let B=O.shadow,U=t.get(O);U.shadowIntensity=B.intensity,U.shadowBias=B.bias,U.shadowNormalBias=B.normalBias,U.shadowRadius=B.radius,U.shadowMapSize.copy(B.mapSize).multiply(B.getFrameExtents()),n.sunShadow[v]=U,n.sunShadowMap[v]=W;let K=B.getViewportCount();for(let pe=0;pe<K;pe++)n.sunShadowMatrix[w+pe]=B.getMatrix(pe),n.sunShadowCascade[w+pe]=B._cascadeData[pe];w+=K,v++}n.sun[g]=X,g++}else if(O.isDirectionalLight){let X=e.get(O);if(X.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){let B=O.shadow,U=t.get(O);U.shadowIntensity=B.intensity,U.shadowBias=B.bias,U.shadowNormalBias=B.normalBias,U.shadowRadius=B.radius,U.shadowMapSize=B.mapSize,n.directionalShadow[d]=U,n.directionalShadowMap[d]=W,n.directionalShadowMatrix[d]=O.shadow.matrix,E++}n.directional[d]=X,d++}else if(O.isSpotLight){let X=e.get(O);X.position.setFromMatrixPosition(O.matrixWorld),X.color.copy(q).multiplyScalar(F),X.distance=z,X.coneCos=Math.cos(O.angle),X.penumbraCos=Math.cos(O.angle*(1-O.penumbra)),X.decay=O.decay,n.spot[b]=X;let B=O.shadow;if(O.map&&(n.spotLightMap[T]=O.map,T++,B.updateMatrices(O),O.castShadow&&C++),n.spotLightMatrix[b]=B.matrix,O.castShadow){let U=t.get(O);U.shadowIntensity=B.intensity,U.shadowBias=B.bias,U.shadowNormalBias=B.normalBias,U.shadowRadius=B.radius,U.shadowMapSize=B.mapSize,n.spotShadow[b]=U,n.spotShadowMap[b]=W,f++}b++}else if(O.isRectAreaLight){let X=e.get(O);X.color.copy(q).multiplyScalar(F),X.halfWidth.set(O.width*.5,0,0),X.halfHeight.set(0,O.height*.5,0),n.rectArea[M]=X,M++}else if(O.isPointLight){let X=e.get(O);if(X.color.copy(O.color).multiplyScalar(O.intensity),X.distance=O.distance,X.decay=O.decay,O.castShadow){let B=O.shadow,U=t.get(O);U.shadowIntensity=B.intensity,U.shadowBias=B.bias,U.shadowNormalBias=B.normalBias,U.shadowRadius=B.radius,U.shadowMapSize=B.mapSize,U.shadowCameraNear=B.camera.near,U.shadowCameraFar=B.camera.far,n.pointShadow[h]=U,n.pointShadowMap[h]=W,n.pointShadowMatrix[h]=O.shadow.matrix,S++}n.point[h]=X,h++}else if(O.isHemisphereLight){let X=e.get(O);X.skyColor.copy(O.color).multiplyScalar(F),X.groundColor.copy(O.groundColor).multiplyScalar(F),n.hemi[_]=X,_++}}M>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=gt.LTC_FLOAT_1,n.rectAreaLTC2=gt.LTC_FLOAT_2):(n.rectAreaLTC1=gt.LTC_HALF_1,n.rectAreaLTC2=gt.LTC_HALF_2)),n.ambient[0]=p,n.ambient[1]=m,n.ambient[2]=u;let P=n.hash;(P.sunLength!==g||P.directionalLength!==d||P.pointLength!==h||P.spotLength!==b||P.rectAreaLength!==M||P.hemiLength!==_||P.numSunShadows!==v||P.numDirectionalShadows!==E||P.numPointShadows!==S||P.numSpotShadows!==f||P.numSpotMaps!==T)&&(n.sun.length=g,n.directional.length=d,n.spot.length=b,n.rectArea.length=M,n.point.length=h,n.hemi.length=_,n.sunShadow.length=v,n.sunShadowMap.length=v,n.sunShadowMatrix.length=w,n.sunShadowCascade.length=w,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=f,n.spotShadowMap.length=f,n.spotLightMatrix.length=f+T-C,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=C,P.sunLength=g,P.directionalLength=d,P.pointLength=h,P.spotLength=b,P.rectAreaLength=M,P.hemiLength=_,P.numSunShadows=v,P.numDirectionalShadows=E,P.numPointShadows=S,P.numSpotShadows=f,P.numSpotMaps=T,n.version=bS++)}function a(c,p){let m=0,u=0,g=0,v=0,w=0,d=0,h=p.matrixWorldInverse;for(let b=0,M=c.length;b<M;b++){let _=c[b];if(_.isSunLight){let E=n.sun[m];E.direction.setFromMatrixPosition(_.matrixWorld),E.direction.transformDirection(h),m++}else if(_.isDirectionalLight){let E=n.directional[u];E.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(h),u++}else if(_.isSpotLight){let E=n.spot[v];E.position.setFromMatrixPosition(_.matrixWorld),E.position.applyMatrix4(h),E.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(h),v++}else if(_.isRectAreaLight){let E=n.rectArea[w];E.position.setFromMatrixPosition(_.matrixWorld),E.position.applyMatrix4(h),o.identity(),r.copy(_.matrixWorld),r.premultiply(h),o.extractRotation(r),E.halfWidth.set(_.width*.5,0,0),E.halfHeight.set(0,_.height*.5,0),E.halfWidth.applyMatrix4(o),E.halfHeight.applyMatrix4(o),w++}else if(_.isPointLight){let E=n.point[g];E.position.setFromMatrixPosition(_.matrixWorld),E.position.applyMatrix4(h),g++}else if(_.isHemisphereLight){let E=n.hemi[d];E.direction.setFromMatrixPosition(_.matrixWorld),E.direction.transformDirection(h),d++}}}return{setup:l,setupView:a,state:n}}function og(i){let e=new MS(i),t=[],n=[],s=[];function r(m){p.camera=m,t.length=0,n.length=0,s.length=0}function o(m){m.isLightProbeGrid?s.push(m):t.push(m)}function l(m){n.push(m)}function a(){e.setup(t),s.sort((m,u)=>m.priority-u.priority||m.id-u.id)}function c(m){e.setupView(t,m)}let p={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:p,setupLights:a,setupLightsView:c,pushLight:o,pushShadow:l}}function wS(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),l;return o===void 0?(l=new og(i),e.set(s,[l])):r>=o.length?(l=new og(i),o.push(l)):l=o[r],l}function n(){e=new WeakMap}return{get:t,dispose:n}}var ES=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,TS=`uniform sampler2D shadow_pass;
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
}`,AS=[new le(1,0,0),new le(-1,0,0),new le(0,1,0),new le(0,-1,0),new le(0,0,1),new le(0,0,-1)],RS=[new le(0,-1,0),new le(0,-1,0),new le(0,0,1),new le(0,0,-1),new le(0,-1,0),new le(0,-1,0)],ag=new un,nc=new le,np=new le;function CS(i,e,t){let n=new Co,s=new cn,r=new cn,o=new Fn,l=new Bu,a=new ku,c={},p=t.maxTextureSize,m={[Jr]:wi,[wi]:Jr,[Ks]:Ks},u=new ri({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new cn},radius:{value:4}},vertexShader:ES,fragmentShader:TS}),g=u.clone();g.defines.HORIZONTAL_PASS=1;let v=new $n;v.setAttribute("position",new An(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let w=new at(v,u),d=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Gl;let h=this.type;this.render=function(S,f,T){if(d.enabled===!1||d.autoUpdate===!1&&d.needsUpdate===!1||S.length===0)return;this.type===om&&(jt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Gl);let C=i.getRenderTarget(),P=i.getActiveCubeFace(),V=i.getActiveMipmapLevel(),$=i.state;$.setBlending(Io),$.buffers.depth.getReversed()===!0?$.buffers.color.setClear(0,0,0,0):$.buffers.color.setClear(1,1,1,1),$.buffers.depth.setTest(!0),$.setScissorTest(!1);let O=h!==this.type;O&&f.traverse(function(q){q.material&&(Array.isArray(q.material)?q.material.forEach(F=>F.needsUpdate=!0):q.material.needsUpdate=!0)});for(let q=0,F=S.length;q<F;q++){let z=S[q],W=z.shadow;if(W===void 0){jt("WebGLShadowMap:",z,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);let X=W.getFrameExtents();s.multiply(X),r.copy(W.mapSize),(s.x>p||s.y>p)&&(s.x>p&&(r.x=Math.floor(p/X.x),s.x=r.x*X.x,W.mapSize.x=r.x),s.y>p&&(r.y=Math.floor(p/X.y),s.y=r.y*X.y,W.mapSize.y=r.y));let B=i.state.buffers.depth.getReversed();if(W.camera._reversedDepth=B,W.map===null||O===!0){if(W.map!==null&&(W.map.depthTexture!==null&&(W.map.depthTexture.dispose(),W.map.depthTexture=null),W.map.dispose()),this.type===Wa){if(z.isPointLight){jt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}W.map=new Hi(s.x,s.y,{format:Kr,type:Ds,minFilter:si,magFilter:si,generateMipmaps:!1}),W.map.texture.name=z.name+".shadowMap",W.map.depthTexture=new Sr(s.x,s.y,us),W.map.depthTexture.name=z.name+".shadowMapDepth",W.map.depthTexture.format=Ys,W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=Hn,W.map.depthTexture.magFilter=Hn}else z.isPointLight?(W.map=new sc(s.x),W.map.depthTexture=new Ul(s.x,Ls)):(W.map=new Hi(s.x,s.y),W.map.depthTexture=new Sr(s.x,s.y,Ls)),W.map.depthTexture.name=z.name+".shadowMap",W.map.depthTexture.format=Ys,this.type===Gl?(W.map.depthTexture.compareFunction=B?Hf:zf,W.map.depthTexture.minFilter=si,W.map.depthTexture.magFilter=si):(W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=Hn,W.map.depthTexture.magFilter=Hn);W.camera.updateProjectionMatrix()}W.map.isWebGLCubeRenderTarget!==!0&&(W.map.width!==s.x||W.map.height!==s.y)&&W.map.setSize(s.x,s.y);let U=W.map.isWebGLCubeRenderTarget?6:W.getViewportCount();z.isPointLight!==!0&&W.updateMatrices(z,T);let K=(W.camera.layers.mask&4294967294)!==0?W.camera.layers:T.layers;for(let pe=0;pe<U;pe++){let j=W.getCamera(pe);if(z.isPointLight){let G=W.camera,ue=W.matrix,ce=z.distance||G.far;ce!==G.far&&(G.far=ce,G.updateProjectionMatrix()),nc.setFromMatrixPosition(z.matrixWorld),G.position.copy(nc),np.copy(G.position),np.add(AS[pe]),G.up.copy(RS[pe]),G.lookAt(np),G.updateMatrixWorld(),ue.makeTranslation(-nc.x,-nc.y,-nc.z),ag.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),W._frustum.setFromProjectionMatrix(ag,G.coordinateSystem,G.reversedDepth)}if(W.map.isWebGLCubeRenderTarget)i.setRenderTarget(W.map,pe),i.clear();else{pe===0&&(i.setRenderTarget(W.map),i.clear());let G=W.getViewport(pe);o.set(r.x*G.x,r.y*G.y,r.x*G.z,r.y*G.w),$.viewport(o)}n=W.getFrustum(pe),_(f,T,j,z,K,this.type)}W.isPointLightShadow!==!0&&this.type===Wa&&b(W,T),W.needsUpdate=!1}h=this.type,d.needsUpdate=!1,i.setRenderTarget(C,P,V)};function b(S,f){let T=e.update(w);u.defines.VSM_SAMPLES!==S.blurSamples&&(u.defines.VSM_SAMPLES=S.blurSamples,g.defines.VSM_SAMPLES=S.blurSamples,u.needsUpdate=!0,g.needsUpdate=!0),S.mapPass===null?S.mapPass=new Hi(s.x,s.y,{format:Kr,type:Ds}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),u.uniforms.shadow_pass.value=S.map.depthTexture,u.uniforms.resolution.value.set(S.map.width,S.map.height),u.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(f,null,T,u,w,null),g.uniforms.shadow_pass.value=S.mapPass.texture,g.uniforms.resolution.value.set(S.map.width,S.map.height),g.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(f,null,T,g,w,null)}function M(S,f,T,C){let P=null,V=T.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(V!==void 0)P=V;else if(P=T.isPointLight===!0?a:l,i.localClippingEnabled&&f.clipShadows===!0&&Array.isArray(f.clippingPlanes)&&f.clippingPlanes.length!==0||f.displacementMap&&f.displacementScale!==0||f.alphaMap&&f.alphaTest>0||f.map&&f.alphaTest>0||f.alphaToCoverage===!0){let $=P.uuid,O=f.uuid,q=c[$];q===void 0&&(q={},c[$]=q);let F=q[O];F===void 0&&(F=P.clone(),q[O]=F,f.addEventListener("dispose",E)),P=F}if(P.visible=f.visible,P.wireframe=f.wireframe,C===Wa?P.side=f.shadowSide!==null?f.shadowSide:f.side:P.side=f.shadowSide!==null?f.shadowSide:m[f.side],P.alphaMap=f.alphaMap,P.alphaTest=f.alphaToCoverage===!0?.5:f.alphaTest,P.map=f.map,P.clipShadows=f.clipShadows,P.clippingPlanes=f.clippingPlanes,P.clipIntersection=f.clipIntersection,P.displacementMap=f.displacementMap,P.displacementScale=f.displacementScale,P.displacementBias=f.displacementBias,P.wireframeLinewidth=f.wireframeLinewidth,P.linewidth=f.linewidth,T.isPointLight===!0&&P.isMeshDistanceMaterial===!0){let $=i.properties.get(P);$.light=T}return P}function _(S,f,T,C,P,V){if(S.visible===!1)return;if(S.layers.test(P)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&V===Wa)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,S.matrixWorld);let q=e.update(S),F=S.material;if(Array.isArray(F)){let z=q.groups;for(let W=0,X=z.length;W<X;W++){let B=z[W],U=F[B.materialIndex];if(U&&U.visible){let K=M(S,U,C,V);S.onBeforeShadow(i,S,f,T,q,K,B),i.renderBufferDirect(T,null,q,K,S,B),S.onAfterShadow(i,S,f,T,q,K,B)}}}else if(F.visible){let z=M(S,F,C,V);S.onBeforeShadow(i,S,f,T,q,z,null),i.renderBufferDirect(T,null,q,z,S,null),S.onAfterShadow(i,S,f,T,q,z,null)}}let O=S.children;for(let q=0,F=O.length;q<F;q++)_(O[q],f,T,C,P,V)}function E(S){S.target.removeEventListener("dispose",E);for(let T in c){let C=c[T],P=S.target.uuid;P in C&&(C[P].dispose(),delete C[P])}}}function IS(i,e){function t(){let k=!1,we=new Fn,ze=null,Ve=new Fn(0,0,0,0);return{setMask:function(et){ze!==et&&!k&&(i.colorMask(et,et,et,et),ze=et)},setLocked:function(et){k=et},setClear:function(et,Ze,Lt,He,Ft){Ft===!0&&(et*=He,Ze*=He,Lt*=He),we.set(et,Ze,Lt,He),Ve.equals(we)===!1&&(i.clearColor(et,Ze,Lt,He),Ve.copy(we))},reset:function(){k=!1,ze=null,Ve.set(-1,0,0,0)}}}function n(){let k=!1,we=!1,ze=null,Ve=null,et=null;return{setReversed:function(Ze){if(we!==Ze){let Lt=e.get("EXT_clip_control");Ze?Lt.clipControlEXT(Lt.LOWER_LEFT_EXT,Lt.ZERO_TO_ONE_EXT):Lt.clipControlEXT(Lt.LOWER_LEFT_EXT,Lt.NEGATIVE_ONE_TO_ONE_EXT),we=Ze;let He=et;et=null,this.setClear(He)}},getReversed:function(){return we},setTest:function(Ze){Ze?Q(i.DEPTH_TEST):Se(i.DEPTH_TEST)},setMask:function(Ze){ze!==Ze&&!k&&(i.depthMask(Ze),ze=Ze)},setFunc:function(Ze){if(we&&(Ze=Fm[Ze]),Ve!==Ze){switch(Ze){case _u:i.depthFunc(i.NEVER);break;case bu:i.depthFunc(i.ALWAYS);break;case Su:i.depthFunc(i.LESS);break;case Ua:i.depthFunc(i.LEQUAL);break;case Mu:i.depthFunc(i.EQUAL);break;case wu:i.depthFunc(i.GEQUAL);break;case Eu:i.depthFunc(i.GREATER);break;case Tu:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ve=Ze}},setLocked:function(Ze){k=Ze},setClear:function(Ze){et!==Ze&&(et=Ze,we&&(Ze=1-Ze),i.clearDepth(Ze))},reset:function(){k=!1,ze=null,Ve=null,et=null,we=!1}}}function s(){let k=!1,we=null,ze=null,Ve=null,et=null,Ze=null,Lt=null,He=null,Ft=null;return{setTest:function(_t){k||(_t?Q(i.STENCIL_TEST):Se(i.STENCIL_TEST))},setMask:function(_t){we!==_t&&!k&&(i.stencilMask(_t),we=_t)},setFunc:function(_t,Ke,te){(ze!==_t||Ve!==Ke||et!==te)&&(i.stencilFunc(_t,Ke,te),ze=_t,Ve=Ke,et=te)},setOp:function(_t,Ke,te){(Ze!==_t||Lt!==Ke||He!==te)&&(i.stencilOp(_t,Ke,te),Ze=_t,Lt=Ke,He=te)},setLocked:function(_t){k=_t},setClear:function(_t){Ft!==_t&&(i.clearStencil(_t),Ft=_t)},reset:function(){k=!1,we=null,ze=null,Ve=null,et=null,Ze=null,Lt=null,He=null,Ft=null}}}let r=new t,o=new n,l=new s,a={},c=new WeakMap,p={},m={},u={},g=new WeakMap,v=[],w=null,d=!1,h=null,b=null,M=null,_=null,E=null,S=null,f=null,T=new bn(0,0,0),C=0,P=!1,V=null,$=null,O=null,q=null,F=null,z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),W=!1,X=0,B=i.getParameter(i.VERSION);B.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(B)[1]),W=X>=1):B.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),W=X>=2);let U=null,K={},pe=i.getParameter(i.SCISSOR_BOX),j=i.getParameter(i.VIEWPORT),G=new Fn().fromArray(pe),ue=new Fn().fromArray(j);function ce(k,we,ze,Ve){let et=new Uint8Array(4),Ze=i.createTexture();i.bindTexture(k,Ze),i.texParameteri(k,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(k,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Lt=0;Lt<ze;Lt++)k===i.TEXTURE_3D||k===i.TEXTURE_2D_ARRAY?i.texImage3D(we,0,i.RGBA,1,1,Ve,0,i.RGBA,i.UNSIGNED_BYTE,et):i.texImage2D(we+Lt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,et);return Ze}let Re={};Re[i.TEXTURE_2D]=ce(i.TEXTURE_2D,i.TEXTURE_2D,1),Re[i.TEXTURE_CUBE_MAP]=ce(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Re[i.TEXTURE_2D_ARRAY]=ce(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Re[i.TEXTURE_3D]=ce(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),l.setClear(0),Q(i.DEPTH_TEST),o.setFunc(Ua),qe(!1),Ee(xf),Q(i.CULL_FACE),wt(Io);function Q(k){p[k]!==!0&&(i.enable(k),p[k]=!0)}function Se(k){p[k]!==!1&&(i.disable(k),p[k]=!1)}function ye(k,we){return k===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===we&&u[i.READ_FRAMEBUFFER]===we?!1:(i.bindFramebuffer(i.FRAMEBUFFER,we),u[i.DRAW_FRAMEBUFFER]=we,u[i.READ_FRAMEBUFFER]=we,!0):u[k]===we?!1:(i.bindFramebuffer(k,we),u[k]=we,!0)}function re(k){return k===i.FRAMEBUFFER&&(k=i.DRAW_FRAMEBUFFER),u[k]||null}function Ne(k,we){let ze=v,Ve=!1;if(k){ze=g.get(we),ze===void 0&&(ze=[],g.set(we,ze));let et=k.textures;if(ze.length!==et.length||ze[0]!==i.COLOR_ATTACHMENT0){for(let Ze=0,Lt=et.length;Ze<Lt;Ze++)ze[Ze]=i.COLOR_ATTACHMENT0+Ze;ze.length=et.length,Ve=!0}}else ze[0]!==i.BACK&&(ze[0]=i.BACK,Ve=!0);Ve&&i.drawBuffers(ze)}function Be(k){return w!==k?(i.useProgram(k),w=k,!0):!1}let x={[Po]:i.FUNC_ADD,[am]:i.FUNC_SUBTRACT,[lm]:i.FUNC_REVERSE_SUBTRACT};x[cm]=i.MIN,x[um]=i.MAX;let Bt={[ql]:i.ZERO,[eh]:i.ONE,[th]:i.SRC_COLOR,[bf]:i.SRC_ALPHA,[gm]:i.SRC_ALPHA_SATURATE,[pm]:i.DST_COLOR,[dm]:i.DST_ALPHA,[hm]:i.ONE_MINUS_SRC_COLOR,[Sf]:i.ONE_MINUS_SRC_ALPHA,[mm]:i.ONE_MINUS_DST_COLOR,[fm]:i.ONE_MINUS_DST_ALPHA,[xm]:i.CONSTANT_COLOR,[ym]:i.ONE_MINUS_CONSTANT_COLOR,[vm]:i.CONSTANT_ALPHA,[_m]:i.ONE_MINUS_CONSTANT_ALPHA};function wt(k,we,ze,Ve,et,Ze,Lt,He,Ft,_t){if(k===Io){d===!0&&(Se(i.BLEND),d=!1);return}if(d===!1&&(Q(i.BLEND),d=!0),k!==Qu){if(k!==h||_t!==P){if((b!==Po||E!==Po)&&(i.blendEquation(i.FUNC_ADD),b=Po,E=Po),_t)switch(k){case Ga:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case yf:i.blendFunc(i.ONE,i.ONE);break;case vf:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case _f:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Zt("WebGLState: Invalid blending: ",k);break}else switch(k){case Ga:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case yf:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case vf:Zt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case _f:Zt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Zt("WebGLState: Invalid blending: ",k);break}M=null,_=null,S=null,f=null,T.set(0,0,0),C=0,h=k,P=_t}return}et=et||we,Ze=Ze||ze,Lt=Lt||Ve,(we!==b||et!==E)&&(i.blendEquationSeparate(x[we],x[et]),b=we,E=et),(ze!==M||Ve!==_||Ze!==S||Lt!==f)&&(i.blendFuncSeparate(Bt[ze],Bt[Ve],Bt[Ze],Bt[Lt]),M=ze,_=Ve,S=Ze,f=Lt),(He.equals(T)===!1||Ft!==C)&&(i.blendColor(He.r,He.g,He.b,Ft),T.copy(He),C=Ft),h=k,P=!1}function kt(k,we){k.side===Ks?Se(i.CULL_FACE):Q(i.CULL_FACE);let ze=k.side===wi;we&&(ze=!ze),qe(ze),k.blending===Ga&&k.transparent===!1?wt(Io):wt(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),o.setFunc(k.depthFunc),o.setTest(k.depthTest),o.setMask(k.depthWrite),r.setMask(k.colorWrite);let Ve=k.stencilWrite;l.setTest(Ve),Ve&&(l.setMask(k.stencilWriteMask),l.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),l.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),lt(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?Q(i.SAMPLE_ALPHA_TO_COVERAGE):Se(i.SAMPLE_ALPHA_TO_COVERAGE)}function qe(k){V!==k&&(k?i.frontFace(i.CW):i.frontFace(i.CCW),V=k)}function Ee(k){k!==sm?(Q(i.CULL_FACE),k!==$&&(k===xf?i.cullFace(i.BACK):k===rm?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Se(i.CULL_FACE),$=k}function it(k){k!==O&&(W&&i.lineWidth(k),O=k)}function lt(k,we,ze){k?(Q(i.POLYGON_OFFSET_FILL),(q!==we||F!==ze)&&(q=we,F=ze,o.getReversed()&&(we=-we,ze=-ze),i.polygonOffset(we,ze))):Se(i.POLYGON_OFFSET_FILL)}function Tt(k){k?Q(i.SCISSOR_TEST):Se(i.SCISSOR_TEST)}function Je(k){k===void 0&&(k=i.TEXTURE0+z-1),U!==k&&(i.activeTexture(k),U=k)}function Z(k,we,ze){ze===void 0&&(U===null?ze=i.TEXTURE0+z-1:ze=U);let Ve=K[ze];Ve===void 0&&(Ve={type:void 0,texture:void 0},K[ze]=Ve),(Ve.type!==k||Ve.texture!==we)&&(U!==ze&&(i.activeTexture(ze),U=ze),i.bindTexture(k,we||Re[k]),Ve.type=k,Ve.texture=we)}function Kt(){let k=K[U];k!==void 0&&k.type!==void 0&&(i.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function ot(){try{i.compressedTexImage2D(...arguments)}catch(k){Zt("WebGLState:",k)}}function Ut(){try{i.compressedTexImage3D(...arguments)}catch(k){Zt("WebGLState:",k)}}function ne(){try{i.texSubImage2D(...arguments)}catch(k){Zt("WebGLState:",k)}}function Ae(){try{i.texSubImage3D(...arguments)}catch(k){Zt("WebGLState:",k)}}function ae(){try{i.compressedTexSubImage2D(...arguments)}catch(k){Zt("WebGLState:",k)}}function Le(){try{i.compressedTexSubImage3D(...arguments)}catch(k){Zt("WebGLState:",k)}}function D(){try{i.texStorage2D(...arguments)}catch(k){Zt("WebGLState:",k)}}function R(){try{i.texStorage3D(...arguments)}catch(k){Zt("WebGLState:",k)}}function J(){try{i.texImage2D(...arguments)}catch(k){Zt("WebGLState:",k)}}function he(){try{i.texImage3D(...arguments)}catch(k){Zt("WebGLState:",k)}}function me(k){return m[k]!==void 0?m[k]:i.getParameter(k)}function Ie(k,we){m[k]!==we&&(i.pixelStorei(k,we),m[k]=we)}function Xe(k){G.equals(k)===!1&&(i.scissor(k.x,k.y,k.z,k.w),G.copy(k))}function ge(k){ue.equals(k)===!1&&(i.viewport(k.x,k.y,k.z,k.w),ue.copy(k))}function fe(k,we){let ze=c.get(we);ze===void 0&&(ze=new WeakMap,c.set(we,ze));let Ve=ze.get(k);Ve===void 0&&(Ve=i.getUniformBlockIndex(we,k.name),i.uniformBlockBinding(we,Ve,Ve),ze.set(k,Ve))}function ke(k,we,ze){let et=c.get(we).get(k);a[et]!==ze&&(i.bindBufferBase(i.UNIFORM_BUFFER,et,ze),a[et]=ze)}function Qe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),p={},m={},U=null,K={},u={},a={},g=new WeakMap,v=[],w=null,d=!1,h=null,b=null,M=null,_=null,E=null,S=null,f=null,T=new bn(0,0,0),C=0,P=!1,V=null,$=null,O=null,q=null,F=null,G.set(0,0,i.canvas.width,i.canvas.height),ue.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),l.reset()}return{buffers:{color:r,depth:o,stencil:l},enable:Q,disable:Se,bindFramebuffer:ye,getBoundFramebuffer:re,drawBuffers:Ne,useProgram:Be,setBlending:wt,setMaterial:kt,setFlipSided:qe,setCullFace:Ee,setLineWidth:it,setPolygonOffset:lt,setScissorTest:Tt,activeTexture:Je,bindTexture:Z,unbindTexture:Kt,compressedTexImage2D:ot,compressedTexImage3D:Ut,texImage2D:J,texImage3D:he,pixelStorei:Ie,getParameter:me,updateUBOMapping:fe,uniformBlockBinding:ke,texStorage2D:D,texStorage3D:R,texSubImage2D:ne,texSubImage3D:Ae,compressedTexSubImage2D:ae,compressedTexSubImage3D:Le,scissor:Xe,viewport:ge,reset:Qe}}function PS(i,e,t,n,s,r,o){let l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,a=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new cn,p=new WeakMap,m=new Set,u,g=new WeakMap,v=new Set,w=new FinalizationRegistry(D=>v.delete(D)),d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function h(D,R){return d?new OffscreenCanvas(D,R):Fa("canvas")}function b(D,R,J){let he=1,me=Le(D);if((me.width>J||me.height>J)&&(he=J/Math.max(me.width,me.height)),he<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){let Ie=Math.floor(he*me.width),Xe=Math.floor(he*me.height);u===void 0&&(u=h(Ie,Xe));let ge=R?h(Ie,Xe):u;return ge.width=Ie,ge.height=Xe,ge.getContext("2d").drawImage(D,0,0,Ie,Xe),jt("WebGLRenderer: Texture has been resized from ("+me.width+"x"+me.height+") to ("+Ie+"x"+Xe+")."),ge}else return"data"in D&&jt("WebGLRenderer: Image in DataTexture is too big ("+me.width+"x"+me.height+")."),D;return D}function M(D){return D.type===us&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:D.generateMipmaps}function _(D){i.generateMipmap(D)}function E(D){return D.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?i.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(D,R,J,he,me,Ie=!1){if(D!==null){if(i[D]!==void 0)return i[D];jt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let Xe;he&&(Xe=e.get("EXT_texture_norm16"),Xe||jt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ge=R;if(R===i.RED&&(J===i.FLOAT&&(ge=i.R32F),J===i.HALF_FLOAT&&(ge=i.R16F),J===i.UNSIGNED_BYTE&&(ge=i.R8),J===i.UNSIGNED_SHORT&&Xe&&(ge=Xe.R16_EXT),J===i.SHORT&&Xe&&(ge=Xe.R16_SNORM_EXT)),R===i.RED_INTEGER&&(J===i.UNSIGNED_BYTE&&(ge=i.R8UI),J===i.UNSIGNED_SHORT&&(ge=i.R16UI),J===i.UNSIGNED_INT&&(ge=i.R32UI),J===i.BYTE&&(ge=i.R8I),J===i.SHORT&&(ge=i.R16I),J===i.INT&&(ge=i.R32I)),R===i.RG&&(J===i.FLOAT&&(ge=i.RG32F),J===i.HALF_FLOAT&&(ge=i.RG16F),J===i.UNSIGNED_BYTE&&(ge=i.RG8),J===i.UNSIGNED_SHORT&&Xe&&(ge=Xe.RG16_EXT),J===i.SHORT&&Xe&&(ge=Xe.RG16_SNORM_EXT)),R===i.RG_INTEGER&&(J===i.UNSIGNED_BYTE&&(ge=i.RG8UI),J===i.UNSIGNED_SHORT&&(ge=i.RG16UI),J===i.UNSIGNED_INT&&(ge=i.RG32UI),J===i.BYTE&&(ge=i.RG8I),J===i.SHORT&&(ge=i.RG16I),J===i.INT&&(ge=i.RG32I)),R===i.RGB_INTEGER&&(J===i.UNSIGNED_BYTE&&(ge=i.RGB8UI),J===i.UNSIGNED_SHORT&&(ge=i.RGB16UI),J===i.UNSIGNED_INT&&(ge=i.RGB32UI),J===i.BYTE&&(ge=i.RGB8I),J===i.SHORT&&(ge=i.RGB16I),J===i.INT&&(ge=i.RGB32I)),R===i.RGBA_INTEGER&&(J===i.UNSIGNED_BYTE&&(ge=i.RGBA8UI),J===i.UNSIGNED_SHORT&&(ge=i.RGBA16UI),J===i.UNSIGNED_INT&&(ge=i.RGBA32UI),J===i.BYTE&&(ge=i.RGBA8I),J===i.SHORT&&(ge=i.RGBA16I),J===i.INT&&(ge=i.RGBA32I)),R===i.RGB&&(J===i.UNSIGNED_SHORT&&Xe&&(ge=Xe.RGB16_EXT),J===i.SHORT&&Xe&&(ge=Xe.RGB16_SNORM_EXT),J===i.UNSIGNED_INT_5_9_9_9_REV&&(ge=i.RGB9_E5),J===i.UNSIGNED_INT_10F_11F_11F_REV&&(ge=i.R11F_G11F_B10F)),R===i.RGBA){let fe=Ie?Al:gn.getTransfer(me);J===i.FLOAT&&(ge=i.RGBA32F),J===i.HALF_FLOAT&&(ge=i.RGBA16F),J===i.UNSIGNED_BYTE&&(ge=fe===Cn?i.SRGB8_ALPHA8:i.RGBA8),J===i.UNSIGNED_SHORT&&Xe&&(ge=Xe.RGBA16_EXT),J===i.SHORT&&Xe&&(ge=Xe.RGBA16_SNORM_EXT),J===i.UNSIGNED_SHORT_4_4_4_4&&(ge=i.RGBA4),J===i.UNSIGNED_SHORT_5_5_5_1&&(ge=i.RGB5_A1)}return(ge===i.R16F||ge===i.R32F||ge===i.RG16F||ge===i.RG32F||ge===i.RGBA16F||ge===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ge}function f(D,R){let J;return D?R===null||R===Ls||R===Lo?J=i.DEPTH24_STENCIL8:R===us?J=i.DEPTH32F_STENCIL8:R===qa&&(J=i.DEPTH24_STENCIL8,jt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===Ls||R===Lo?J=i.DEPTH_COMPONENT24:R===us?J=i.DEPTH_COMPONENT32F:R===qa&&(J=i.DEPTH_COMPONENT16),J}function T(D,R){return M(D)===!0||D.isFramebufferTexture&&D.minFilter!==Hn&&D.minFilter!==si?Math.log2(Math.max(R.width,R.height))+1:D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?R.mipmaps.length:1}function C(D){let R=new WeakRef(D);n.get(D).__ref=R,v.add(R),w.register(D,R,R)}function P(D){let R=n.get(D).__ref;R!==void 0&&(v.delete(R),w.unregister(R))}function V(D){O(D.target)}function $(D){q(D.target)}function O(D){D.removeEventListener("dispose",V),P(D),z(D),D.isVideoTexture&&p.delete(D),D.isHTMLTexture&&m.delete(D)}function q(D){D.removeEventListener("dispose",$),P(D),X(D)}function F(){for(let D of v){let R=D.deref();R!==void 0&&(R.isRenderTarget===!0?q(R):O(R))}v.clear(),m.clear()}function z(D){let R=n.get(D);if(R.__webglInit===void 0)return;let J=D.source,he=g.get(J);if(he){let me=he[R.__cacheKey];me.usedTimes--,me.usedTimes===0&&W(D),Object.keys(he).length===0&&g.delete(J)}n.remove(D)}function W(D){let R=n.get(D);i.deleteTexture(R.__webglTexture);let J=D.source,he=g.get(J);delete he[R.__cacheKey],o.memory.textures--}function X(D){let R=n.get(D);R.__depthDisposeCallback&&R.__depthDisposeCallback();let J=D.depthTexture;if(J&&J.renderTarget===D&&O(J),D.isWebGLCubeRenderTarget)for(let me=0;me<6;me++){if(Array.isArray(R.__webglFramebuffer[me]))for(let Ie=0;Ie<R.__webglFramebuffer[me].length;Ie++)i.deleteFramebuffer(R.__webglFramebuffer[me][Ie]);else i.deleteFramebuffer(R.__webglFramebuffer[me]);R.__webglDepthbuffer&&i.deleteRenderbuffer(R.__webglDepthbuffer[me])}else{if(Array.isArray(R.__webglFramebuffer))for(let me=0;me<R.__webglFramebuffer.length;me++)i.deleteFramebuffer(R.__webglFramebuffer[me]);else i.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&i.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&i.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let me=0;me<R.__webglColorRenderbuffer.length;me++)R.__webglColorRenderbuffer[me]&&i.deleteRenderbuffer(R.__webglColorRenderbuffer[me]);R.__webglDepthRenderbuffer&&i.deleteRenderbuffer(R.__webglDepthRenderbuffer)}let he=D.textures;for(let me=0,Ie=he.length;me<Ie;me++){let Xe=n.get(he[me]);Xe.__webglTexture&&(i.deleteTexture(Xe.__webglTexture),o.memory.textures--),n.remove(he[me])}n.remove(D)}let B=0;function U(){B=0}function K(){return B}function pe(D){B=D}function j(){let D=B;return D>=s.maxTextures&&jt("WebGLTextures: Trying to use "+(D+1)+" texture units while this GPU supports only "+s.maxTextures),B+=1,D}function G(D){let R=[];return R.push(D.wrapS),R.push(D.wrapT),R.push(D.wrapR||0),R.push(D.magFilter),R.push(D.minFilter),R.push(D.anisotropy),R.push(D.internalFormat),R.push(D.format),R.push(D.type),R.push(D.generateMipmaps),R.push(D.mipmapsAutoUpdate),R.push(D.premultiplyAlpha),R.push(D.flipY),R.push(D.unpackAlignment),R.push(D.colorSpace),R.join()}function ue(D,R){let J=n.get(D);if(D.isVideoTexture&&Ae(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&J.__version!==D.version){let he=D.image;if(he===null)jt("WebGLRenderer: Texture marked for update but no image data found.");else if(he.complete===!1)jt("WebGLRenderer: Texture marked for update but image is incomplete");else{wt(J,D,R);return}}else D.isExternalTexture&&(J.__webglTexture=D.sourceTexture?D.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,J.__webglTexture,i.TEXTURE0+R)}function ce(D,R){let J=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&J.__version!==D.version){wt(J,D,R);return}else D.isExternalTexture&&(J.__webglTexture=D.sourceTexture?D.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,J.__webglTexture,i.TEXTURE0+R)}function Re(D,R){let J=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&J.__version!==D.version){wt(J,D,R);return}t.bindTexture(i.TEXTURE_3D,J.__webglTexture,i.TEXTURE0+R)}function Q(D,R){let J=n.get(D);if(D.version>0&&J.__version!==D.version){kt(J,D,R);return}t.bindTexture(i.TEXTURE_CUBE_MAP,J.__webglTexture,i.TEXTURE0+R)}let Se={[Gr]:i.REPEAT,[qs]:i.CLAMP_TO_EDGE,[Au]:i.MIRRORED_REPEAT},ye={[Hn]:i.NEAREST,[nh]:i.NEAREST_MIPMAP_NEAREST,[Lf]:i.NEAREST_MIPMAP_LINEAR,[si]:i.LINEAR,[Mm]:i.LINEAR_MIPMAP_NEAREST,[Qs]:i.LINEAR_MIPMAP_LINEAR},re={[Am]:i.NEVER,[Vf]:i.ALWAYS,[Rm]:i.LESS,[zf]:i.LEQUAL,[Cm]:i.EQUAL,[Hf]:i.GEQUAL,[Im]:i.GREATER,[Pm]:i.NOTEQUAL};function Ne(D,R){let J=R.magFilter,he=R.minFilter;if(R.type===us&&R.format!==Ys&&R.format!==er&&e.has("OES_texture_float_linear")===!1&&((J!==Hn||he!==Hn&&he!==nh)&&Xs("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),J=Hn,he=he!==Hn&&he!==si&&R.mipmaps.length>0?nh:Hn),i.texParameteri(D,i.TEXTURE_WRAP_S,Se[R.wrapS]),i.texParameteri(D,i.TEXTURE_WRAP_T,Se[R.wrapT]),(D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY)&&i.texParameteri(D,i.TEXTURE_WRAP_R,Se[R.wrapR]),i.texParameteri(D,i.TEXTURE_MAG_FILTER,ye[J]),i.texParameteri(D,i.TEXTURE_MIN_FILTER,ye[he]),R.compareFunction&&(i.texParameteri(D,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(D,i.TEXTURE_COMPARE_FUNC,re[R.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===Hn||R.minFilter!==Lf&&R.minFilter!==Qs||R.type===us&&e.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||n.get(R).__currentAnisotropy){let me=e.get("EXT_texture_filter_anisotropic");i.texParameterf(D,me.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,s.getMaxAnisotropy())),n.get(R).__currentAnisotropy=R.anisotropy}}}function Be(D,R){let J=!1;D.__webglInit===void 0&&(D.__webglInit=!0,R.addEventListener("dispose",V),C(R));let he=R.source,me=g.get(he);me===void 0&&(me={},g.set(he,me));let Ie=G(R);if(Ie!==D.__cacheKey){me[Ie]===void 0&&(me[Ie]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,J=!0),me[Ie].usedTimes++;let Xe=me[D.__cacheKey];Xe!==void 0&&(me[D.__cacheKey].usedTimes--,Xe.usedTimes===0&&W(R)),D.__cacheKey=Ie,D.__webglTexture=me[Ie].texture}return J}function x(D,R,J){return Math.floor(Math.floor(D/J)/R)}function Bt(D,R,J,he){let Ie=D.updateRanges;if(Ie.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,R.width,R.height,J,he,R.data);else{Ie.sort((Qe,k)=>Qe.start-k.start);let Xe=0;for(let Qe=1;Qe<Ie.length;Qe++){let k=Ie[Xe],we=Ie[Qe],ze=k.start+k.count,Ve=x(we.start,R.width,4),et=x(k.start,R.width,4);we.start<=ze+1&&Ve===et&&x(we.start+we.count-1,R.width,4)===Ve?k.count=Math.max(k.count,we.start+we.count-k.start):(++Xe,Ie[Xe]=we)}Ie.length=Xe+1;let ge=t.getParameter(i.UNPACK_ROW_LENGTH),fe=t.getParameter(i.UNPACK_SKIP_PIXELS),ke=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,R.width);for(let Qe=0,k=Ie.length;Qe<k;Qe++){let we=Ie[Qe],ze=Math.floor(we.start/4),Ve=Math.ceil(we.count/4),et=ze%R.width,Ze=Math.floor(ze/R.width),Lt=Ve,He=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,et),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ze),t.texSubImage2D(i.TEXTURE_2D,0,et,Ze,Lt,He,J,he,R.data)}D.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,ge),t.pixelStorei(i.UNPACK_SKIP_PIXELS,fe),t.pixelStorei(i.UNPACK_SKIP_ROWS,ke)}}function wt(D,R,J){let he=i.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(he=i.TEXTURE_2D_ARRAY),R.isData3DTexture&&(he=i.TEXTURE_3D);let me=Be(D,R),Ie=R.source;t.bindTexture(he,D.__webglTexture,i.TEXTURE0+J);let Xe=n.get(Ie);if(Ie.version!==Xe.__version||me===!0){if(t.activeTexture(i.TEXTURE0+J),(typeof ImageBitmap<"u"&&R.image instanceof ImageBitmap)===!1){let He=gn.getPrimaries(gn.workingColorSpace),Ft=R.colorSpace===wr?null:gn.getPrimaries(R.colorSpace),_t=R.colorSpace===wr||He===Ft?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,R.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,_t)}t.pixelStorei(i.UNPACK_ALIGNMENT,R.unpackAlignment);let fe=b(R.image,!1,s.maxTextureSize);fe=ae(R,fe);let ke=r.convert(R.format,R.colorSpace),Qe=r.convert(R.type),k=S(R.internalFormat,ke,Qe,R.normalized,R.colorSpace,R.isVideoTexture);Ne(he,R);let we,ze=R.mipmaps,Ve=R.isVideoTexture!==!0,et=Xe.__version===void 0||me===!0,Ze=Ie.dataReady,Lt=T(R,fe);if(R.isDepthTexture)k=f(R.format===er,R.type),et&&(Ve?t.texStorage2D(i.TEXTURE_2D,1,k,fe.width,fe.height):t.texImage2D(i.TEXTURE_2D,0,k,fe.width,fe.height,0,ke,Qe,null));else if(R.isDataTexture)if(ze.length>0){Ve&&et&&t.texStorage2D(i.TEXTURE_2D,Lt,k,ze[0].width,ze[0].height);for(let He=0,Ft=ze.length;He<Ft;He++)we=ze[He],Ve?Ze&&t.texSubImage2D(i.TEXTURE_2D,He,0,0,we.width,we.height,ke,Qe,we.data):t.texImage2D(i.TEXTURE_2D,He,k,we.width,we.height,0,ke,Qe,we.data);R.generateMipmaps=!1}else Ve?(et&&t.texStorage2D(i.TEXTURE_2D,Lt,k,fe.width,fe.height),Ze&&Bt(R,fe,ke,Qe)):t.texImage2D(i.TEXTURE_2D,0,k,fe.width,fe.height,0,ke,Qe,fe.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){Ve&&et&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Lt,k,ze[0].width,ze[0].height,fe.depth);for(let He=0,Ft=ze.length;He<Ft;He++)if(we=ze[He],R.format!==Vi)if(ke!==null)if(Ve){if(Ze)if(R.layerUpdates.size>0){let _t=Jf(we.width,we.height,R.format,R.type);for(let Ke of R.layerUpdates){let te=we.data.subarray(Ke*_t/we.data.BYTES_PER_ELEMENT,(Ke+1)*_t/we.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,He,0,0,Ke,we.width,we.height,1,ke,te)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,He,0,0,0,we.width,we.height,fe.depth,ke,we.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,He,k,we.width,we.height,fe.depth,0,we.data,0,0);else jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ve?Ze&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,He,0,0,0,we.width,we.height,fe.depth,ke,Qe,we.data):t.texImage3D(i.TEXTURE_2D_ARRAY,He,k,we.width,we.height,fe.depth,0,ke,Qe,we.data);R.layerUpdates.size>0&&R.clearLayerUpdates()}else{Ve&&et&&t.texStorage2D(i.TEXTURE_2D,Lt,k,ze[0].width,ze[0].height);for(let He=0,Ft=ze.length;He<Ft;He++)we=ze[He],R.format!==Vi?ke!==null?Ve?Ze&&t.compressedTexSubImage2D(i.TEXTURE_2D,He,0,0,we.width,we.height,ke,we.data):t.compressedTexImage2D(i.TEXTURE_2D,He,k,we.width,we.height,0,we.data):jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ve?Ze&&t.texSubImage2D(i.TEXTURE_2D,He,0,0,we.width,we.height,ke,Qe,we.data):t.texImage2D(i.TEXTURE_2D,He,k,we.width,we.height,0,ke,Qe,we.data)}else if(R.isDataArrayTexture)if(Ve){if(et&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Lt,k,fe.width,fe.height,fe.depth),Ze)if(R.layerUpdates.size>0){let He=Jf(fe.width,fe.height,R.format,R.type);for(let Ft of R.layerUpdates){let _t=fe.data.subarray(Ft*He/fe.data.BYTES_PER_ELEMENT,(Ft+1)*He/fe.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ft,fe.width,fe.height,1,ke,Qe,_t)}R.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,fe.width,fe.height,fe.depth,ke,Qe,fe.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,k,fe.width,fe.height,fe.depth,0,ke,Qe,fe.data);else if(R.isData3DTexture)Ve?(et&&t.texStorage3D(i.TEXTURE_3D,Lt,k,fe.width,fe.height,fe.depth),Ze&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,fe.width,fe.height,fe.depth,ke,Qe,fe.data)):t.texImage3D(i.TEXTURE_3D,0,k,fe.width,fe.height,fe.depth,0,ke,Qe,fe.data);else if(R.isFramebufferTexture){if(et)if(Ve)t.texStorage2D(i.TEXTURE_2D,Lt,k,fe.width,fe.height);else{let He=fe.width,Ft=fe.height;for(let _t=0;_t<Lt;_t++)t.texImage2D(i.TEXTURE_2D,_t,k,He,Ft,0,ke,Qe,null),He>>=1,Ft>>=1}}else if(R.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let He=i.canvas;if(He.getAttribute("content")!=="drawable"&&He.setAttribute("content","drawable"),fe.hasAttribute("drawable")||fe.setAttribute("drawable",""),fe.parentNode!==He){He.appendChild(fe),m.add(R),He.onpaint=te=>{let Me=te.changedElements;for(let de of m)Me.includes(de.image)&&(de.needsUpdate=!0)},He.requestPaint();return}let Ft;try{Ft=He.getElementImageDefaultSize(fe)}catch(te){if(te.name!=="InvalidStateError")throw te;He.requestPaint();return}let _t=Math.ceil(Ft.width),Ke=Math.ceil(Ft.height);if(_t===0||Ke===0)return;(et||D.__width!==_t||D.__height!==Ke)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,_t,Ke,0,i.RGBA,i.UNSIGNED_BYTE,null),D.__width=_t,D.__height=Ke),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,fe,{width:_t,height:Ke}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ze.length>0){if(Ve&&et){let He=Le(ze[0]);t.texStorage2D(i.TEXTURE_2D,Lt,k,He.width,He.height)}for(let He=0,Ft=ze.length;He<Ft;He++)we=ze[He],Ve?Ze&&t.texSubImage2D(i.TEXTURE_2D,He,0,0,ke,Qe,we):t.texImage2D(i.TEXTURE_2D,He,k,ke,Qe,we);R.generateMipmaps=!1}else if(Ve){if(et){let He=Le(fe);t.texStorage2D(i.TEXTURE_2D,Lt,k,He.width,He.height)}Ze&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ke,Qe,fe)}else t.texImage2D(i.TEXTURE_2D,0,k,ke,Qe,fe);M(R)&&R.mipmapsAutoUpdate===!0&&_(he),Xe.__version=Ie.version,R.onUpdate&&R.onUpdate(R)}D.__version=R.version}function kt(D,R,J){if(R.image.length!==6)return;let he=Be(D,R),me=R.source;t.bindTexture(i.TEXTURE_CUBE_MAP,D.__webglTexture,i.TEXTURE0+J);let Ie=n.get(me);if(me.version!==Ie.__version||he===!0){t.activeTexture(i.TEXTURE0+J);let Xe=gn.getPrimaries(gn.workingColorSpace),ge=R.colorSpace===wr?null:gn.getPrimaries(R.colorSpace),fe=R.colorSpace===wr||Xe===ge?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,R.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,R.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,fe);let ke=R.isCompressedTexture||R.image[0].isCompressedTexture,Qe=R.image[0]&&R.image[0].isDataTexture,k=[];for(let Ke=0;Ke<6;Ke++)!ke&&!Qe?k[Ke]=b(R.image[Ke],!0,s.maxCubemapSize):k[Ke]=Qe?R.image[Ke].image:R.image[Ke],k[Ke]=ae(R,k[Ke]);let we=k[0],ze=r.convert(R.format,R.colorSpace),Ve=r.convert(R.type),et=S(R.internalFormat,ze,Ve,R.normalized,R.colorSpace),Ze=R.isVideoTexture!==!0,Lt=Ie.__version===void 0||he===!0,He=me.dataReady,Ft=T(R,we);Ne(i.TEXTURE_CUBE_MAP,R);let _t;if(R.isDepthTexture){if(et=f(R.format===er,R.type),Lt)if(Ze)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,et,we.width,we.height);else for(let Ke=0;Ke<6;Ke++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ke,0,et,we.width,we.height,0,ze,Ve,null)}else if(ke){Ze&&Lt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ft,et,we.width,we.height);for(let Ke=0;Ke<6;Ke++){_t=k[Ke].mipmaps;for(let te=0;te<_t.length;te++){let Me=_t[te];R.format!==Vi?ze!==null?Ze?He&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ke,te,0,0,Me.width,Me.height,ze,Me.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ke,te,et,Me.width,Me.height,0,Me.data):jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ze?He&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ke,te,0,0,Me.width,Me.height,ze,Ve,Me.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ke,te,et,Me.width,Me.height,0,ze,Ve,Me.data)}}}else{if(_t=R.mipmaps,Ze&&Lt){_t.length>0&&Ft++;let Ke=Le(k[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ft,et,Ke.width,Ke.height)}for(let Ke=0;Ke<6;Ke++)if(Qe){Ze?He&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ke,0,0,0,k[Ke].width,k[Ke].height,ze,Ve,k[Ke].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ke,0,et,k[Ke].width,k[Ke].height,0,ze,Ve,k[Ke].data);for(let te=0;te<_t.length;te++){let de=_t[te].image[Ke].image;Ze?He&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ke,te+1,0,0,de.width,de.height,ze,Ve,de.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ke,te+1,et,de.width,de.height,0,ze,Ve,de.data)}}else{Ze?He&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ke,0,0,0,ze,Ve,k[Ke]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ke,0,et,ze,Ve,k[Ke]);for(let te=0;te<_t.length;te++){let Me=_t[te];Ze?He&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ke,te+1,0,0,ze,Ve,Me.image[Ke]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ke,te+1,et,ze,Ve,Me.image[Ke])}}}M(R)&&R.mipmapsAutoUpdate===!0&&_(i.TEXTURE_CUBE_MAP),Ie.__version=me.version,R.onUpdate&&R.onUpdate(R)}D.__version=R.version}function qe(D,R,J,he,me,Ie){let Xe=r.convert(J.format,J.colorSpace),ge=r.convert(J.type),fe=S(J.internalFormat,Xe,ge,J.normalized,J.colorSpace),ke=n.get(R),Qe=n.get(J);if(Qe.__renderTarget=R,!ke.__hasExternalTextures){let k=Math.max(1,R.width>>Ie),we=Math.max(1,R.height>>Ie);me===i.TEXTURE_3D||me===i.TEXTURE_2D_ARRAY?t.texImage3D(me,Ie,fe,k,we,R.depth,0,Xe,ge,null):t.texImage2D(me,Ie,fe,k,we,0,Xe,ge,null)}t.bindFramebuffer(i.FRAMEBUFFER,D),ne(R)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,he,me,Qe.__webglTexture,0,Ut(R)):(me===i.TEXTURE_2D||me>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&me<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,he,me,Qe.__webglTexture,Ie),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ee(D,R,J){if(i.bindRenderbuffer(i.RENDERBUFFER,D),R.depthBuffer){let he=R.depthTexture,me=he&&he.isDepthTexture?he.type:null,Ie=f(R.stencilBuffer,me),Xe=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ne(R)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ut(R),Ie,R.width,R.height):J?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ut(R),Ie,R.width,R.height):i.renderbufferStorage(i.RENDERBUFFER,Ie,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Xe,i.RENDERBUFFER,D)}else{let he=R.textures;for(let me=0;me<he.length;me++){let Ie=he[me],Xe=r.convert(Ie.format,Ie.colorSpace),ge=r.convert(Ie.type),fe=S(Ie.internalFormat,Xe,ge,Ie.normalized,Ie.colorSpace);ne(R)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ut(R),fe,R.width,R.height):J?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ut(R),fe,R.width,R.height):i.renderbufferStorage(i.RENDERBUFFER,fe,R.width,R.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function it(D,R,J){let he=R.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,D),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let me=n.get(R.depthTexture);me.__renderTarget=R;let Ie=he?R.depthTexture.image[0]:R.depthTexture.image;(!me.__webglTexture||Ie.width!==R.width||Ie.height!==R.height)&&(Ie.width=R.width,Ie.height=R.height,R.depthTexture.needsUpdate=!0),he?Q(R.depthTexture,0):ue(R.depthTexture,0);let Xe=me.__webglTexture,ge=Ut(R),fe=he?i.TEXTURE_CUBE_MAP_POSITIVE_X+J:i.TEXTURE_2D,ke=R.depthTexture.format===er?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(R.depthTexture.format===Ys)ne(R)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ke,fe,Xe,0,ge):i.framebufferTexture2D(i.FRAMEBUFFER,ke,fe,Xe,0);else if(R.depthTexture.format===er)ne(R)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ke,fe,Xe,0,ge):i.framebufferTexture2D(i.FRAMEBUFFER,ke,fe,Xe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function lt(D){let R=n.get(D),J=D.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==D.depthTexture){let he=D.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),he){let me=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,he.removeEventListener("dispose",me)};he.addEventListener("dispose",me),R.__depthDisposeCallback=me}R.__boundDepthTexture=he}if(D.depthTexture&&!R.__autoAllocateDepthBuffer)if(J)for(let he=0;he<6;he++)it(R.__webglFramebuffer[he],D,he);else D.texture.mipmaps.length>0?it(R.__webglFramebuffer[0],D,0):it(R.__webglFramebuffer,D,0);else if(J){R.__webglDepthbuffer=[];for(let he=0;he<6;he++)if(t.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer[he]),R.__webglDepthbuffer[he]===void 0)R.__webglDepthbuffer[he]=i.createRenderbuffer(),Ee(R.__webglDepthbuffer[he],D,!1);else{let me=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ie=R.__webglDepthbuffer[he];i.bindRenderbuffer(i.RENDERBUFFER,Ie),i.framebufferRenderbuffer(i.FRAMEBUFFER,me,i.RENDERBUFFER,Ie)}}else if(D.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=i.createRenderbuffer(),Ee(R.__webglDepthbuffer,D,!1);else{let me=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ie=R.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Ie),i.framebufferRenderbuffer(i.FRAMEBUFFER,me,i.RENDERBUFFER,Ie)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Tt(D,R,J){let he=n.get(D);R!==void 0&&qe(he.__webglFramebuffer,D,D.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),J!==void 0&&lt(D)}function Je(D){let R=D.texture,J=n.get(D),he=n.get(R);D.addEventListener("dispose",$),C(D);let me=D.textures,Ie=D.isWebGLCubeRenderTarget===!0,Xe=me.length>1;if(Xe||(he.__webglTexture===void 0&&(he.__webglTexture=i.createTexture()),he.__version=R.version,o.memory.textures++),Ie){J.__webglFramebuffer=[];for(let ge=0;ge<6;ge++)if(R.mipmaps.length>0){J.__webglFramebuffer[ge]=[];for(let fe=0;fe<R.mipmaps.length;fe++)J.__webglFramebuffer[ge][fe]=i.createFramebuffer()}else J.__webglFramebuffer[ge]=i.createFramebuffer()}else{if(R.mipmaps.length>0){J.__webglFramebuffer=[];for(let ge=0;ge<R.mipmaps.length;ge++)J.__webglFramebuffer[ge]=i.createFramebuffer()}else J.__webglFramebuffer=i.createFramebuffer();if(Xe)for(let ge=0,fe=me.length;ge<fe;ge++){let ke=n.get(me[ge]);ke.__webglTexture===void 0&&(ke.__webglTexture=i.createTexture(),o.memory.textures++)}if(D.samples>0&&ne(D)===!1){J.__webglMultisampledFramebuffer=i.createFramebuffer(),J.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,J.__webglMultisampledFramebuffer);for(let ge=0;ge<me.length;ge++){let fe=me[ge];J.__webglColorRenderbuffer[ge]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,J.__webglColorRenderbuffer[ge]);let ke=r.convert(fe.format,fe.colorSpace),Qe=r.convert(fe.type),k=S(fe.internalFormat,ke,Qe,fe.normalized,fe.colorSpace,D.isXRRenderTarget===!0),we=Ut(D);i.renderbufferStorageMultisample(i.RENDERBUFFER,we,k,D.width,D.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ge,i.RENDERBUFFER,J.__webglColorRenderbuffer[ge])}i.bindRenderbuffer(i.RENDERBUFFER,null),D.depthBuffer&&(J.__webglDepthRenderbuffer=i.createRenderbuffer(),Ee(J.__webglDepthRenderbuffer,D,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Ie){t.bindTexture(i.TEXTURE_CUBE_MAP,he.__webglTexture),Ne(i.TEXTURE_CUBE_MAP,R);for(let ge=0;ge<6;ge++)if(R.mipmaps.length>0)for(let fe=0;fe<R.mipmaps.length;fe++)qe(J.__webglFramebuffer[ge][fe],D,R,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,fe);else qe(J.__webglFramebuffer[ge],D,R,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0);M(R)?_(i.TEXTURE_CUBE_MAP):R.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,R.mipmaps.length-1),t.unbindTexture()}else if(Xe){for(let ge=0,fe=me.length;ge<fe;ge++){let ke=me[ge],Qe=n.get(ke),k=i.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(k=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(k,Qe.__webglTexture),Ne(k,ke),qe(J.__webglFramebuffer,D,ke,i.COLOR_ATTACHMENT0+ge,k,0),M(ke)&&_(k)}t.unbindTexture()}else{let ge=i.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(ge=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ge,he.__webglTexture),Ne(ge,R),R.mipmaps.length>0)for(let fe=0;fe<R.mipmaps.length;fe++)qe(J.__webglFramebuffer[fe],D,R,i.COLOR_ATTACHMENT0,ge,fe);else qe(J.__webglFramebuffer,D,R,i.COLOR_ATTACHMENT0,ge,0);M(R)?_(ge):R.mipmaps.length>0&&i.texParameteri(ge,i.TEXTURE_MAX_LEVEL,R.mipmaps.length-1),t.unbindTexture()}D.depthBuffer&&lt(D)}function Z(D){let R=D.textures;for(let J=0,he=R.length;J<he;J++){let me=R[J];if(M(me)&&me.mipmapsAutoUpdate===!0){let Ie=E(D),Xe=n.get(me).__webglTexture;t.bindTexture(Ie,Xe),_(Ie),t.unbindTexture()}}}let Kt=[];function ot(D){if(D.samples>0){if(ne(D)===!1){let R=D.textures,J=D.width,he=D.height,me=i.COLOR_BUFFER_BIT,Ie=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Xe=n.get(D),ge=R.length>1;if(ge)for(let ke=0;ke<R.length;ke++)t.bindFramebuffer(i.FRAMEBUFFER,Xe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ke,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Xe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ke,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Xe.__webglMultisampledFramebuffer),D.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Xe.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Xe.__webglFramebuffer);for(let ke=0;ke<R.length;ke++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(me|=i.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(me|=i.STENCIL_BUFFER_BIT)),ge){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Xe.__webglColorRenderbuffer[ke]);let Qe=n.get(R[ke]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Qe,0)}i.blitFramebuffer(0,0,J,he,0,0,J,he,me,i.NEAREST),a===!0&&(Kt.length=0,Kt.push(i.COLOR_ATTACHMENT0+ke),D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&Kt.push(Ie),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Kt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ge)for(let ke=0;ke<R.length;ke++){t.bindFramebuffer(i.FRAMEBUFFER,Xe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ke,i.RENDERBUFFER,Xe.__webglColorRenderbuffer[ke]);let Qe=n.get(R[ke]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Xe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ke,i.TEXTURE_2D,Qe,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Xe.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&a){let R=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[R])}}}function Ut(D){return Math.min(s.maxSamples,D.samples)}function ne(D){let R=n.get(D);return D.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function Ae(D){let R=o.render.frame;p.get(D)!==R&&(p.set(D,R),D.update())}function ae(D,R){let J=D.colorSpace,he=D.format,me=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||J!==Eo&&J!==wr&&(gn.getTransfer(J)===Cn?(he!==Vi||me!==cs)&&jt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Zt("WebGLTextures: Unsupported texture color space:",J)),R}function Le(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(c.width=D.naturalWidth||D.width,c.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(c.width=D.displayWidth,c.height=D.displayHeight):(c.width=D.width,c.height=D.height),c}this.allocateTextureUnit=j,this.resetTextureUnits=U,this.getTextureUnits=K,this.setTextureUnits=pe,this.setTexture2D=ue,this.setTexture2DArray=ce,this.setTexture3D=Re,this.setTextureCube=Q,this.rebindTextures=Tt,this.setupRenderTarget=Je,this.updateRenderTargetMipmap=Z,this.updateMultisampleRenderTarget=ot,this.setupDepthRenderbuffer=lt,this.setupFrameBufferTexture=qe,this.useMultisampledRTT=ne,this.dispose=F}function LS(i,e){function t(n,s=wr){let r,o=gn.getTransfer(s);if(n===cs)return i.UNSIGNED_BYTE;if(n===sh)return i.UNSIGNED_SHORT_4_4_4_4;if(n===rh)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Uf)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Ff)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Df)return i.BYTE;if(n===Nf)return i.SHORT;if(n===qa)return i.UNSIGNED_SHORT;if(n===ih)return i.INT;if(n===Ls)return i.UNSIGNED_INT;if(n===us)return i.FLOAT;if(n===Ds)return i.HALF_FLOAT;if(n===Of)return i.ALPHA;if(n===Bf)return i.RGB;if(n===Vi)return i.RGBA;if(n===Ys)return i.DEPTH_COMPONENT;if(n===er)return i.DEPTH_STENCIL;if(n===oh)return i.RED;if(n===ah)return i.RED_INTEGER;if(n===Kr)return i.RG;if(n===lh)return i.RG_INTEGER;if(n===ch)return i.RGBA_INTEGER;if(n===$l||n===Jl||n===Zl||n===Kl)if(o===Cn)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===$l)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Jl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Zl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Kl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===$l)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Jl)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Zl)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Kl)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===uh||n===hh||n===dh||n===fh)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===uh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===hh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===dh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===fh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ph||n===mh||n===gh||n===xh||n===yh||n===jl||n===vh)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ph||n===mh)return o===Cn?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===gh)return o===Cn?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===xh)return r.COMPRESSED_R11_EAC;if(n===yh)return r.COMPRESSED_SIGNED_R11_EAC;if(n===jl)return r.COMPRESSED_RG11_EAC;if(n===vh)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===_h||n===bh||n===Sh||n===Mh||n===wh||n===Eh||n===Th||n===Ah||n===Rh||n===Ch||n===Ih||n===Ph||n===Lh||n===Dh)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===_h)return o===Cn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===bh)return o===Cn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Sh)return o===Cn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Mh)return o===Cn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===wh)return o===Cn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Eh)return o===Cn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Th)return o===Cn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ah)return o===Cn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Rh)return o===Cn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ch)return o===Cn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ih)return o===Cn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ph)return o===Cn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Lh)return o===Cn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Dh)return o===Cn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Nh||n===Uh||n===Fh)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Nh)return o===Cn?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Uh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Fh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Oh||n===Bh||n===Ql||n===kh)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Oh)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Bh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ql)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===kh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Lo?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var DS=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,NS=`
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

}`,up=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Fl(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new ri({vertexShader:DS,fragmentShader:NS,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new at(new qn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},hp=class extends $s{constructor(e,t){super();let n=this,s=null,r=1,o=null,l="local-floor",a=1,c=null,p=null,m=null,u=null,g=null,v=null,w=typeof XRWebGLBinding<"u",d=new up,h={},b=t.getContextAttributes(),M=null,_=null,E=[],S=[],f=new cn,T=null,C=null,P=new Si;P.viewport=new Fn;let V=new Si;V.viewport=new Fn;let $=[P,V],O=new Ku,q=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(G){let ue=E[G];return ue===void 0&&(ue=new ka,E[G]=ue),ue.getTargetRaySpace()},this.getControllerGrip=function(G){let ue=E[G];return ue===void 0&&(ue=new ka,E[G]=ue),ue.getGripSpace()},this.getHand=function(G){let ue=E[G];return ue===void 0&&(ue=new ka,E[G]=ue),ue.getHandSpace()};function z(G){let ue=S.indexOf(G.inputSource);if(ue===-1)return;let ce=E[ue];ce!==void 0&&(ce.update(G.inputSource,G.frame,c||o),ce.dispatchEvent({type:G.type,data:G.inputSource}))}function W(){s.removeEventListener("select",z),s.removeEventListener("selectstart",z),s.removeEventListener("selectend",z),s.removeEventListener("squeeze",z),s.removeEventListener("squeezestart",z),s.removeEventListener("squeezeend",z),s.removeEventListener("end",W),s.removeEventListener("inputsourceschange",X);for(let G=0;G<E.length;G++){let ue=S[G];ue!==null&&(S[G]=null,E[G].disconnect(ue))}q=null,F=null,d.reset();for(let G in h)delete h[G];if(e.setRenderTarget(M),g=null,u=null,m=null,s=null,_=null,j.stop(),n.isPresenting=!1,e.setPixelRatio(T),e.setSize(f.width,f.height,!1),C!==null){let G=C.camera;G.fov=C.fov,G.zoom=C.zoom,G.updateProjectionMatrix(),C=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(G){r=G,n.isPresenting===!0&&jt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(G){l=G,n.isPresenting===!0&&jt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(G){c=G},this.getBaseLayer=function(){return u!==null?u:g},this.getBinding=function(){return m===null&&w&&(m=new XRWebGLBinding(s,t)),m},this.getFrame=function(){return v},this.getSession=function(){return s},this.setSession=async function(G){if(s=G,s!==null){if(M=e.getRenderTarget(),s.addEventListener("select",z),s.addEventListener("selectstart",z),s.addEventListener("selectend",z),s.addEventListener("squeeze",z),s.addEventListener("squeezestart",z),s.addEventListener("squeezeend",z),s.addEventListener("end",W),s.addEventListener("inputsourceschange",X),b.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(f),w&&"createProjectionLayer"in XRWebGLBinding.prototype){let ce=null,Re=null,Q=null;b.depth&&(Q=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ce=b.stencil?er:Ys,Re=b.stencil?Lo:Ls);let Se={colorFormat:t.RGBA8,depthFormat:Q,scaleFactor:r};m=this.getBinding(),u=m.createProjectionLayer(Se),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),_=new Hi(u.textureWidth,u.textureHeight,{format:Vi,type:cs,depthTexture:new Sr(u.textureWidth,u.textureHeight,Re,void 0,void 0,void 0,void 0,void 0,void 0,ce),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let ce={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};g=new XRWebGLLayer(s,t,ce),s.updateRenderState({baseLayer:g}),e.setPixelRatio(1),e.setSize(g.framebufferWidth,g.framebufferHeight,!1),_=new Hi(g.framebufferWidth,g.framebufferHeight,{format:Vi,type:cs,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1,storeMultisampledDepthBuffer:g.ignoreDepthValues===!1,storeMultisampledStencilBuffer:g.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(a),c=null,o=await s.requestReferenceSpace(l),j.setContext(s),j.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return d.getDepthTexture()};function X(G){for(let ue=0;ue<G.removed.length;ue++){let ce=G.removed[ue],Re=S.indexOf(ce);Re>=0&&(S[Re]=null,E[Re].disconnect(ce))}for(let ue=0;ue<G.added.length;ue++){let ce=G.added[ue],Re=S.indexOf(ce);if(Re===-1){for(let Se=0;Se<E.length;Se++)if(Se>=S.length){S.push(ce),Re=Se;break}else if(S[Se]===null){S[Se]=ce,Re=Se;break}if(Re===-1)break}let Q=E[Re];Q&&Q.connect(ce)}}function B(G,ue){ue===null?G.matrixWorld.copy(G.matrix):G.matrixWorld.multiplyMatrices(ue.matrixWorld,G.matrix),G.matrixWorldInverse.copy(G.matrixWorld).invert()}this.updateCamera=function(G){if(s===null)return;let ue=G.near,ce=G.far;d.texture!==null&&(d.depthNear>0&&(ue=d.depthNear),d.depthFar>0&&(ce=d.depthFar)),O.near=V.near=P.near=ue,O.far=V.far=P.far=ce,(q!==O.near||F!==O.far)&&(s.updateRenderState({depthNear:O.near,depthFar:O.far}),q=O.near,F=O.far),O.layers.mask=G.layers.mask|6,P.layers.mask=O.layers.mask&-5,V.layers.mask=O.layers.mask&-3;let Re=G.parent,Q=O.cameras;B(O,Re);for(let Se=0;Se<Q.length;Se++)B(Q[Se],Re);O.projectionMatrix.copy(P.projectionMatrix),O.projectionMatrixInverse.copy(P.projectionMatrixInverse),C===null&&G.isPerspectiveCamera&&(C={camera:G,fov:G.fov,zoom:G.zoom}),U(G,O,Re)};function U(G,ue,ce){ce===null?G.matrix.copy(ue.matrixWorld):(G.matrix.copy(ce.matrixWorld),G.matrix.invert(),G.matrix.multiply(ue.matrixWorld)),G.matrix.decompose(G.position,G.quaternion,G.scale),G.updateMatrixWorld(!0),G.projectionMatrix.copy(ue.projectionMatrix),G.projectionMatrixInverse.copy(ue.projectionMatrixInverse),G.isPerspectiveCamera&&(G.fov=Cu*2*Math.atan(1/G.projectionMatrix.elements[5]),G.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(u===null&&g===null))return a},this.setFoveation=function(G){a=G,u!==null&&(u.fixedFoveation=G),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=G)},this.hasDepthSensing=function(){return d.texture!==null},this.getDepthSensingMesh=function(){return d.getMesh(O)},this.getCameraTexture=function(G){return h[G]};let K=null;function pe(G,ue){if(p=ue.getViewerPose(c||o),v=ue,p!==null){let ce=p.views;g!==null&&(e.setRenderTargetFramebuffer(_,g.framebuffer),e.setRenderTarget(_));let Re=!1;ce.length!==O.cameras.length&&(O.cameras.length=0,Re=!0);for(let re=0;re<ce.length;re++){let Ne=ce[re],Be=null;if(g!==null)Be=g.getViewport(Ne);else{let Bt=m.getViewSubImage(u,Ne);Be=Bt.viewport,re===0&&(e.setRenderTargetTextures(_,Bt.colorTexture,Bt.depthStencilTexture),e.setRenderTarget(_))}let x=$[re];x===void 0&&(x=new Si,x.layers.enable(re),x.viewport=new Fn,$[re]=x),x.matrix.fromArray(Ne.transform.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale),x.projectionMatrix.fromArray(Ne.projectionMatrix),x.projectionMatrixInverse.copy(x.projectionMatrix).invert(),x.viewport.set(Be.x,Be.y,Be.width,Be.height),re===0&&(O.matrix.copy(x.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),Re===!0&&O.cameras.push(x)}let Q=s.enabledFeatures;if(Q&&Q.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&w){m=n.getBinding();let re=m.getDepthInformation(ce[0]);re&&re.isValid&&re.texture&&d.init(re,s.renderState)}if(Q&&Q.includes("camera-access")&&w){e.state.unbindTexture(),m=n.getBinding();for(let re=0;re<ce.length;re++){let Ne=ce[re].camera;if(Ne){let Be=h[Ne];Be||(Be=new Fl,h[Ne]=Be);let x=m.getCameraImage(Ne);Be.sourceTexture=x}}}}for(let ce=0;ce<E.length;ce++){let Re=S[ce],Q=E[ce];Re!==null&&Q!==void 0&&Q.update(Re,ue,c||o)}K&&K(G,ue),ue.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ue}),v=null}let j=new lg;j.setAnimationLoop(pe),this.setAnimationLoop=function(G){K=G},this.dispose=function(){}}},US=new un,yg=new tn;yg.set(-1,0,0,0,1,0,0,0,1);function FS(i,e){function t(d,h){d.matrixAutoUpdate===!0&&d.updateMatrix(),h.value.copy(d.matrix)}function n(d,h){h.color.getRGB(d.fogColor.value,Xf(i)),h.isFog?(d.fogNear.value=h.near,d.fogFar.value=h.far):h.isFogExp2&&(d.fogDensity.value=h.density)}function s(d,h,b,M,_){h.isNodeMaterial?h.uniformsNeedUpdate=!1:h.isMeshBasicMaterial?r(d,h):h.isMeshLambertMaterial?(r(d,h),h.envMap&&(d.envMapIntensity.value=h.envMapIntensity)):h.isMeshToonMaterial?(r(d,h),m(d,h)):h.isMeshPhongMaterial?(r(d,h),p(d,h),h.envMap&&(d.envMapIntensity.value=h.envMapIntensity)):h.isMeshStandardMaterial?(r(d,h),u(d,h),h.isMeshPhysicalMaterial&&g(d,h,_)):h.isMeshMatcapMaterial?(r(d,h),v(d,h)):h.isMeshDepthMaterial?r(d,h):h.isMeshDistanceMaterial?(r(d,h),w(d,h)):h.isMeshNormalMaterial?r(d,h):h.isLineBasicMaterial?(o(d,h),h.isLineDashedMaterial&&l(d,h)):h.isPointsMaterial?a(d,h,b,M):h.isSpriteMaterial?c(d,h):h.isShadowMaterial?(d.color.value.copy(h.color),d.opacity.value=h.opacity):h.isShaderMaterial&&(h.uniformsNeedUpdate=!1)}function r(d,h){d.opacity.value=h.opacity,h.color&&d.diffuse.value.copy(h.color),h.emissive&&d.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity),h.map&&(d.map.value=h.map,t(h.map,d.mapTransform)),h.alphaMap&&(d.alphaMap.value=h.alphaMap,t(h.alphaMap,d.alphaMapTransform)),h.bumpMap&&(d.bumpMap.value=h.bumpMap,t(h.bumpMap,d.bumpMapTransform),d.bumpScale.value=h.bumpScale,h.side===wi&&(d.bumpScale.value*=-1)),h.normalMap&&(d.normalMap.value=h.normalMap,t(h.normalMap,d.normalMapTransform),d.normalScale.value.copy(h.normalScale),h.side===wi&&d.normalScale.value.negate()),h.displacementMap&&(d.displacementMap.value=h.displacementMap,t(h.displacementMap,d.displacementMapTransform),d.displacementScale.value=h.displacementScale,d.displacementBias.value=h.displacementBias),h.emissiveMap&&(d.emissiveMap.value=h.emissiveMap,t(h.emissiveMap,d.emissiveMapTransform)),h.specularMap&&(d.specularMap.value=h.specularMap,t(h.specularMap,d.specularMapTransform)),h.alphaTest>0&&(d.alphaTest.value=h.alphaTest);let b=e.get(h),M=b.envMap,_=b.envMapRotation;M&&(d.envMap.value=M,d.envMapRotation.value.setFromMatrix4(US.makeRotationFromEuler(_)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&d.envMapRotation.value.premultiply(yg),d.reflectivity.value=h.reflectivity,d.ior.value=h.ior,d.refractionRatio.value=h.refractionRatio),h.lightMap&&(d.lightMap.value=h.lightMap,d.lightMapIntensity.value=h.lightMapIntensity,t(h.lightMap,d.lightMapTransform)),h.aoMap&&(d.aoMap.value=h.aoMap,d.aoMapIntensity.value=h.aoMapIntensity,t(h.aoMap,d.aoMapTransform))}function o(d,h){d.diffuse.value.copy(h.color),d.opacity.value=h.opacity,h.map&&(d.map.value=h.map,t(h.map,d.mapTransform))}function l(d,h){d.dashSize.value=h.dashSize,d.totalSize.value=h.dashSize+h.gapSize,d.scale.value=h.scale}function a(d,h,b,M){d.diffuse.value.copy(h.color),d.opacity.value=h.opacity,d.size.value=h.size*b,d.scale.value=M*.5,h.map&&(d.map.value=h.map,t(h.map,d.uvTransform)),h.alphaMap&&(d.alphaMap.value=h.alphaMap,t(h.alphaMap,d.alphaMapTransform)),h.alphaTest>0&&(d.alphaTest.value=h.alphaTest)}function c(d,h){d.diffuse.value.copy(h.color),d.opacity.value=h.opacity,d.rotation.value=h.rotation,h.map&&(d.map.value=h.map,t(h.map,d.mapTransform)),h.alphaMap&&(d.alphaMap.value=h.alphaMap,t(h.alphaMap,d.alphaMapTransform)),h.alphaTest>0&&(d.alphaTest.value=h.alphaTest)}function p(d,h){d.specular.value.copy(h.specular),d.shininess.value=Math.max(h.shininess,1e-4)}function m(d,h){h.gradientMap&&(d.gradientMap.value=h.gradientMap)}function u(d,h){d.metalness.value=h.metalness,h.metalnessMap&&(d.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,d.metalnessMapTransform)),d.roughness.value=h.roughness,h.roughnessMap&&(d.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,d.roughnessMapTransform)),h.envMap&&(d.envMapIntensity.value=h.envMapIntensity)}function g(d,h,b){d.ior.value=h.ior,h.diffuseRoughness>0&&(d.diffuseRoughness.value=h.diffuseRoughness,h.diffuseRoughnessMap&&(d.diffuseRoughnessMap.value=h.diffuseRoughnessMap,t(h.diffuseRoughnessMap,d.diffuseRoughnessMapTransform))),h.sheen>0&&(d.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),d.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(d.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,d.sheenColorMapTransform)),h.sheenRoughnessMap&&(d.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,d.sheenRoughnessMapTransform))),h.clearcoat>0&&(d.clearcoat.value=h.clearcoat,d.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(d.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,d.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(d.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,d.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(d.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,d.clearcoatNormalMapTransform),d.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===wi&&d.clearcoatNormalScale.value.negate())),h.dispersion>0&&(d.dispersion.value=h.dispersion),h.retroreflectivity>0&&(d.retroreflectivity.value=h.retroreflectivity),h.iridescence>0&&(d.iridescence.value=h.iridescence,d.iridescenceIOR.value=h.iridescenceIOR,d.iridescenceThicknessMinimum.value=h.iridescenceThicknessMinimum,d.iridescenceThicknessMaximum.value=h.iridescenceThicknessMaximum,h.iridescenceMap&&(d.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,d.iridescenceMapTransform)),h.iridescenceThicknessMap&&(d.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,d.iridescenceThicknessMapTransform))),h.transmission>0&&(d.transmission.value=h.transmission,d.transmissionSamplerMap.value=b.texture,d.transmissionSamplerSize.value.set(b.width,b.height),h.transmissionMap&&(d.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,d.transmissionMapTransform)),d.thickness.value=h.thickness,h.thicknessMap&&(d.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,d.thicknessMapTransform)),d.attenuationDistance.value=h.attenuationDistance,d.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(d.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(d.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,d.anisotropyMapTransform))),d.specularIntensity.value=h.specularIntensity,d.specularColor.value.copy(h.specularColor),h.specularColorMap&&(d.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,d.specularColorMapTransform)),h.specularIntensityMap&&(d.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,d.specularIntensityMapTransform))}function v(d,h){h.matcap&&(d.matcap.value=h.matcap)}function w(d,h){let b=e.get(h).light;d.referencePosition.value.setFromMatrixPosition(b.matrixWorld),d.nearDistance.value=b.shadow.camera.near,d.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function OS(i,e,t,n){let s={},r={};function o(b,M){let _=M.program;n.uniformBlockBinding(b,_,s[b.id])}function l(b,M){let _=s[b.id];_===void 0&&(v(b),_=a(b),s[b.id]=_,b.addEventListener("dispose",d));let E=M.program;n.updateUBOMapping(b,E);let S=e.render.frame;r[b.id]!==S&&(c(b),r[b.id]=S)}function a(b){let M=i.createBuffer(),_=b.__size,E=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,_,E),i.bindBuffer(i.UNIFORM_BUFFER,null),M}function c(b){let M=s[b.id],_=b.uniforms,E=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let S=0,f=_.length;S<f;S++){let T=_[S];if(Array.isArray(T))for(let C=0,P=T.length;C<P;C++)p(T[C],S,C,E);else p(T,S,0,E)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(b,M,_,E){if(u(b,M,_,E)===!0){let S=b.__offset,f=b.value;if(Array.isArray(f)){let T=0;for(let C=0;C<f.length;C++){let P=f[C],V=w(P,!0);m(P,b.__data,T),T+=V.storage/Float32Array.BYTES_PER_ELEMENT}}else m(f,b.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,S,b.__data)}}function m(b,M,_){typeof b=="number"||typeof b=="boolean"?M[_]=b:b.isMatrix3?(M[_]=b.elements[0],M[_+1]=b.elements[1],M[_+2]=b.elements[2],M[_+3]=0,M[_+4]=b.elements[3],M[_+5]=b.elements[4],M[_+6]=b.elements[5],M[_+7]=0,M[_+8]=b.elements[6],M[_+9]=b.elements[7],M[_+10]=b.elements[8],M[_+11]=0):ArrayBuffer.isView(b)?M.set(b.subarray(0,M.length-_),_):b.toArray(M,_)}function u(b,M,_,E){let S=b.value,f=M+"_"+_;if(Array.isArray(S)){E[f]===void 0&&(E[f]=[]);let T=E[f],C=!1;for(let P=0;P<S.length;P++)g(S[P],T,P)===!0&&(C=!0);return C}return g(S,E,f)}function g(b,M,_){if(M[_]===void 0)return typeof b=="number"||typeof b=="boolean"?M[_]=b:ArrayBuffer.isView(b)?M[_]=b.slice():M[_]=b.clone(),!0;{let E=M[_];if(typeof b=="number"||typeof b=="boolean"){if(E!==b)return M[_]=b,!0}else{if(ArrayBuffer.isView(b))return!0;if(E.equals(b)===!1)return E.copy(b),!0}}return!1}function v(b){let M=b.uniforms,_=0,E=16;for(let f=0,T=M.length;f<T;f++){let C=Array.isArray(M[f])?M[f]:[M[f]];for(let P=0,V=C.length;P<V;P++){let $=C[P],O=Array.isArray($.value)?$.value:[$.value],q=Array.isArray(M[f])||Array.isArray($.value),F=_;for(let W=0,X=O.length;W<X;W++){let B=O[W],U=w(B,q),K=_%E,pe=K%U.boundary,j=K+pe;_+=pe,j!==0&&E-j<U.storage&&(_+=E-j),W===0&&(F=_),_+=U.storage}let z=$.type==="int"?Int32Array:$.type==="uint"?Uint32Array:Float32Array;$.__data=new z((_-F)/Float32Array.BYTES_PER_ELEMENT),$.__offset=F}}let S=_%E;return S>0&&(_+=E-S),b.__size=_,b.__cache={},this}function w(b,M){let _={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(_.boundary=4,_.storage=4):b.isVector2?(_.boundary=8,_.storage=8):b.isVector3||b.isColor?(_.boundary=16,_.storage=12):b.isVector4?(_.boundary=16,_.storage=16):b.isMatrix3?(_.boundary=16,_.storage=48):b.isMatrix4?(_.boundary=16,_.storage=64):b.isTexture?jt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(b)?(_.boundary=16,_.storage=b.byteLength):jt("WebGLRenderer: Unsupported uniform value type.",b),M===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function d(b){let M=b.target;M.removeEventListener("dispose",d),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function h(){for(let b in s)i.deleteBuffer(s[b]);s={},r={}}return{bind:o,update:l,dispose:h}}var BS=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),tr=null;function kS(){return tr===null&&(tr=new Ps(BS,16,16,Kr,Ds),tr.name="DFG_LUT",tr.minFilter=si,tr.magFilter=si,tr.wrapS=qs,tr.wrapT=qs,tr.generateMipmaps=!1,tr.needsUpdate=!0),tr}var Xh=class{constructor(e={}){let{canvas:t=Dm(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:l=!1,premultipliedAlpha:a=!0,preserveDrawingBuffer:c=!1,powerPreference:p="default",failIfMajorPerformanceCaveat:m=!1,reversedDepthBuffer:u=!1,outputBufferType:g=cs}=e;this.isWebGLRenderer=!0;let v;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");v=n.getContextAttributes().alpha}else v=o;let w=g,d=new Set([ch,lh,ah]),h=new Set([cs,Ls,qa,Lo,sh,rh]),b=new Uint32Array(4),M=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[],intensity:[]},E=null,S=null,f=[],T=[],C=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=js,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,V=!1,$=null,O=null,q=null,F=null;this._outputColorSpace=as;let z=0,W=0,X=null,B=-1,U=null,K=new Fn,pe=new Fn,j=null,G=new bn(0),ue=0,ce=t.width,Re=t.height,Q=1,Se=null,ye=null,re=new Fn(0,0,ce,Re),Ne=new Fn(0,0,ce,Re),Be=!1,x=new Co,Bt=new Uu,wt=!1,kt=!1,qe=new un,Ee=new le,it=new Fn,lt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Tt=!1;function Je(){return X===null?Q:1}let Z=n;function Kt(y,I){return t.getContext(y,I)}let ot,Ut,ne,Ae,ae,Le,D,R,J,he,me,Ie,Xe,ge,fe,ke,Qe,k,we,ze,Ve,et,Ze;try{let y={alpha:!0,depth:s,stencil:r,antialias:l,premultipliedAlpha:a,preserveDrawingBuffer:c,powerPreference:p,failIfMajorPerformanceCaveat:m};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",Ft,!1),t.addEventListener("webglcontextrestored",_t,!1),t.addEventListener("webglcontextcreationerror",Ke,!1),Z===null){let I="webgl2";if(Z=Kt(I,y),Z===null)throw Kt(I)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Lt()}catch(y){throw t.removeEventListener("webglcontextlost",Ft,!1),t.removeEventListener("webglcontextrestored",_t,!1),t.removeEventListener("webglcontextcreationerror",Ke,!1),Zt("WebGLRenderer: "+y.message),y}function Lt(){ot=new Z_(Z),ot.init(),Ve=new LS(Z,ot),Ut=new k_(Z,ot,e,Ve),ne=new IS(Z,ot),Ut.reversedDepthBuffer&&u&&ne.buffers.depth.setReversed(!0),O=Z.createFramebuffer(),q=Z.createFramebuffer(),F=Z.createFramebuffer(),Ae=new Q_(Z),ae=new gS,Le=new PS(Z,ot,ne,ae,Ut,Ve,Ae),D=new J_(P),R=new j1(Z),et=new O_(Z,R),J=new K_(Z,R,Ae,et),he=new tb(Z,J,R,et,Ae),k=new eb(Z,Ut,Le),fe=new z_(ae),me=new mS(P,D,ot,Ut,et,fe),Ie=new FS(P,ae),Xe=new yS,ge=new wS(ot),Qe=new F_(P,D,ne,he,v,a),ke=new CS(P,he,Ut),Ze=new OS(Z,Ae,Ut,ne),we=new B_(Z,ot,Ae),ze=new j_(Z,ot,Ae),Ae.programs=me.programs,P.capabilities=Ut,P.extensions=ot,P.properties=ae,P.renderLists=Xe,P.shadowMap=ke,P.state=ne,P.info=Ae}w!==cs&&(C=new ib(w,t.width,t.height,l,s,r));let He=new hp(P,Z);this.xr=He,this.getContext=function(){return Z},this.getContextAttributes=function(){return Z.getContextAttributes()},this.forceContextLoss=function(){let y=ot.get("WEBGL_lose_context");y&&y.loseContext()},this.forceContextRestore=function(){let y=ot.get("WEBGL_lose_context");y&&y.restoreContext()},this.getPixelRatio=function(){return Q},this.setPixelRatio=function(y){y===void 0||y===Q||(Q=y,this.setSize(ce,Re,!1))},this.getSize=function(y){return y.set(ce,Re)},this.setSize=function(y,I,N=!0){if(He.isPresenting){jt("WebGLRenderer: Can't change size while VR device is presenting.");return}ce=y,Re=I,t.width=Math.floor(y*Q),t.height=Math.floor(I*Q),N===!0&&(t.style.width=y+"px",t.style.height=I+"px"),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,y,I)},this.getDrawingBufferSize=function(y){return y.set(ce*Q,Re*Q).floor()},this.setDrawingBufferSize=function(y,I,N){ce=y,Re=I,Q=N,t.width=Math.floor(y*N),t.height=Math.floor(I*N),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,y,I)},this.setEffects=function(y){if(w===cs){Zt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(y){for(let I=0;I<y.length;I++)if(y[I].isOutputPass===!0){jt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(y||[])},this.getCurrentViewport=function(y){return y.copy(K)},this.getViewport=function(y){return y.copy(re)},this.setViewport=function(y,I,N,L){y.isVector4?re.set(y.x,y.y,y.z,y.w):re.set(y,I,N,L),ne.viewport(K.copy(re).multiplyScalar(Je()).round())},this.getScissor=function(y){return y.copy(Ne)},this.setScissor=function(y,I,N,L){y.isVector4?Ne.set(y.x,y.y,y.z,y.w):Ne.set(y,I,N,L),ne.scissor(pe.copy(Ne).multiplyScalar(Je()).round())},this.getScissorTest=function(){return Be},this.setScissorTest=function(y){ne.setScissorTest(Be=y)},this.setOpaqueSort=function(y){Se=y},this.setTransparentSort=function(y){ye=y},this.getClearColor=function(y){return y.copy(Qe.getClearColor())},this.setClearColor=function(){Qe.setClearColor(...arguments)},this.getClearAlpha=function(){return Qe.getClearAlpha()},this.setClearAlpha=function(){Qe.setClearAlpha(...arguments)},this.clear=function(y=!0,I=!0,N=!0){let L=0;if(y){let H=!1;if(X!==null){let _e=X.texture.format;H=d.has(_e)}if(H){let _e=X.texture.type,ee=h.has(_e),ve=Qe.getClearColor(),Ce=Qe.getClearAlpha(),Ge=ve.r,je=ve.g,ht=ve.b;ee?(b[0]=Ge,b[1]=je,b[2]=ht,b[3]=Ce,Z.clearBufferuiv(Z.COLOR,0,b)):(M[0]=Ge,M[1]=je,M[2]=ht,M[3]=Ce,Z.clearBufferiv(Z.COLOR,0,M))}else L|=Z.COLOR_BUFFER_BIT}I&&(L|=Z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),N&&(L|=Z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L!==0&&Z.clear(L)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(y){y.setRenderer(this),$=y},this.dispose=function(){t.removeEventListener("webglcontextlost",Ft,!1),t.removeEventListener("webglcontextrestored",_t,!1),t.removeEventListener("webglcontextcreationerror",Ke,!1),C!==null&&C.dispose(),Qe.dispose(),Xe.dispose(),ge.dispose(),Le.dispose(),ae.dispose(),D.dispose(),he.dispose(),J.dispose(),et.dispose(),Ze.dispose(),me.dispose(),He.dispose(),He.removeEventListener("sessionstart",De),He.removeEventListener("sessionend",It),Wt.stop()};function Ft(y){y.preventDefault(),Gf("WebGLRenderer: Context Lost."),V=!0}function _t(){Gf("WebGLRenderer: Context Restored."),V=!1;let y=Ae.autoReset,I=ke.enabled,N=ke.autoUpdate,L=ke.needsUpdate,H=ke.type;Lt(),Ae.autoReset=y,ke.enabled=I,ke.autoUpdate=N,ke.needsUpdate=L,ke.type=H}function Ke(y){Zt("WebGLRenderer: A WebGL context could not be created. Reason: ",y.statusMessage)}function te(y){let I=y.target;I.removeEventListener("dispose",te),Me(I)}function Me(y){de(y),ae.remove(y)}function de(y){let I=ae.get(y).programs;I!==void 0&&(I.forEach(function(N){me.releaseProgram(N)}),(y.isShaderMaterial||y.isNodeMaterial)&&me.releaseShaderCache(y))}this.renderBufferDirect=function(y,I,N,L,H,_e){I===null&&(I=lt);let ee=H.isMesh&&H.matrixWorld.determinantAffine()<0,ve=yt(y,I,N,L,H);ne.setMaterial(L,ee);let Ce=N.index,Ge=1;if(L.wireframe===!0){if(Ce=J.getWireframeAttribute(N),Ce===void 0)return;Ge=2}let je=N.drawRange,ht=N.attributes.position,nt=je.start*Ge,$e=(je.start+je.count)*Ge;_e!==null&&(nt=Math.max(nt,_e.start*Ge),$e=Math.min($e,(_e.start+_e.count)*Ge)),Ce!==null?(nt=Math.max(nt,0),$e=Math.min($e,Ce.count)):ht!=null&&(nt=Math.max(nt,0),$e=Math.min($e,ht.count));let Dt=$e-nt;if(Dt<0||Dt===1/0)return;et.setup(H,L,ve,N,Ce);let Rt,bt=we;if(Ce!==null&&(Rt=R.get(Ce),bt=ze,bt.setIndex(Rt)),H.isMesh)L.wireframe===!0?(ne.setLineWidth(L.wireframeLinewidth*Je()),bt.setMode(Z.LINES)):bt.setMode(Z.TRIANGLES);else if(H.isLine){let pn=L.linewidth;pn===void 0&&(pn=1),ne.setLineWidth(pn*Je()),H.isLineSegments?bt.setMode(Z.LINES):H.isLineLoop?bt.setMode(Z.LINE_LOOP):bt.setMode(Z.LINE_STRIP)}else H.isPoints?bt.setMode(Z.POINTS):H.isSprite&&bt.setMode(Z.TRIANGLES);if(H.isBatchedMesh)if(ot.get("WEBGL_multi_draw"))bt.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{let pn=H._multiDrawStarts,dt=H._multiDrawCounts,zn=H._multiDrawCount,sn=Ce?R.get(Ce).bytesPerElement:1,Xt=ae.get(L).currentProgram.getUniforms();for(let Nt=0;Nt<zn;Nt++)Xt.setValue(Z,"_gl_DrawID",Nt),bt.render(pn[Nt]/sn,dt[Nt])}else if(H.isInstancedMesh)bt.renderInstances(nt,Dt,H.count);else if(N.isInstancedBufferGeometry){let pn=N._maxInstanceCount!==void 0?N._maxInstanceCount:1/0,dt=Math.min(N.instanceCount,pn);bt.renderInstances(nt,Dt,dt)}else bt.render(nt,Dt)};function Pe(y,I,N,L){$!==null&&y.isNodeMaterial&&$.setObject(L,y),wt===!0&&fe.setState(y,N,!1),y.transparent===!0&&y.side===Ks&&y.forceSinglePass===!1?(y.side=wi,y.needsUpdate=!0,oe(y,I,L),y.side=Jr,y.needsUpdate=!0,oe(y,I,L),y.side=Ks):oe(y,I,L)}this.compile=function(y,I,N=null){N===null&&(N=y),$!==null&&$.renderStart(y,I,N),S=ge.get(N),S.init(I),T.push(S),N.traverseVisible(function(H){H.isLight&&H.layers.test(I.layers)&&(S.pushLight(H),H.castShadow&&S.pushShadow(H))}),y!==N&&y.traverseVisible(function(H){H.isLight&&H.layers.test(I.layers)&&(S.pushLight(H),H.castShadow&&S.pushShadow(H))}),S.setupLights(),$!==null&&$.updateLights(S.state.lightsArray),kt=this.localClippingEnabled,wt=fe.init(this.clippingPlanes,kt),wt===!0&&fe.setGlobalState(this.clippingPlanes,I),$!==null&&ke.render(S.state.shadowsArray,N,I);let L=new Set;return y.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let _e=H.material;if(_e)if(Array.isArray(_e))for(let ee=0;ee<_e.length;ee++){let ve=_e[ee];Pe(ve,N,I,H),L.add(ve)}else Pe(_e,N,I,H),L.add(_e)}),S=T.pop(),$!==null&&$.renderEnd(),L},this.compileAsync=function(y,I,N=null){let L=this.compile(y,I,N);return new Promise(H=>{function _e(){if(L.forEach(function(ee){let Ce=ae.get(ee).currentProgram;(Ce===void 0||Ce.isReady())&&L.delete(ee)}),L.size===0){H(y);return}setTimeout(_e,10)}ot.get("KHR_parallel_shader_compile")!==null?_e():setTimeout(_e,10)})};let Oe=null;function ct(y){Oe&&Oe(y)}function De(){Wt.stop()}function It(){Wt.start()}let Wt=new lg;Wt.setAnimationLoop(ct),typeof self<"u"&&Wt.setContext(self),this.setAnimationLoop=function(y){Oe=y,He.setAnimationLoop(y),y===null?Wt.stop():Wt.start()},He.addEventListener("sessionstart",De),He.addEventListener("sessionend",It),this.render=function(y,I){if(I!==void 0&&I.isCamera!==!0){Zt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(V===!0)return;$!==null&&$.renderStart(y,I);let N=He.enabled===!0&&He.isPresenting===!0,L=C!==null&&(X===null||N)&&C.begin(P,X);if(y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),I.parent===null&&I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),He.enabled===!0&&He.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(He.cameraAutoUpdate===!0&&He.updateCamera(I),I=He.getCamera()),y.isScene===!0&&y.onBeforeRender(P,y,I,X),S=ge.get(y,T.length),S.init(I),S.state.textureUnits=Le.getTextureUnits(),T.push(S),qe.multiplyMatrices(I.projectionMatrix,I.matrixWorldInverse),I.isArrayCamera?Bt.setFromArrayCamera(I):x.setFromProjectionMatrix(qe,vs,I.reversedDepth),kt=this.localClippingEnabled,wt=fe.init(this.clippingPlanes,kt),E=Xe.get(y,f.length),E.init(),f.push(E),this.info.render.frame++,He.enabled===!0&&He.isPresenting===!0){let ee=P.xr.getDepthSensingMesh();ee!==null&&At(ee,I,-1/0,P.sortObjects)}At(y,I,0,P.sortObjects),E.finish(),$!==null&&$.updateLights(S.state.lightsArray),P.sortObjects===!0&&E.sort(Se,ye),Tt=He.enabled===!1||He.isPresenting===!1||He.hasDepthSensing()===!1,Tt&&Qe.addToRenderList(E,y),this.info.autoReset===!0&&this.info.reset(),wt===!0&&fe.beginShadows();let H=S.state.shadowsArray;if(ke.render(H,y,I),wt===!0&&fe.endShadows(),(L&&C.hasRenderPass())===!1){let ee=E.opaque,ve=E.transmissive;if(S.setupLights(),I.isArrayCamera){let Ce=I.cameras;if(ve.length>0)for(let Ge=0,je=Ce.length;Ge<je;Ge++){let ht=Ce[Ge];Gt(ee,ve,y,ht)}Tt&&Qe.render(y);for(let Ge=0,je=Ce.length;Ge<je;Ge++){let ht=Ce[Ge];dn(E,y,ht,ht.viewport)}}else ve.length>0&&Gt(ee,ve,y,I),Tt&&Qe.render(y),dn(E,y,I)}X!==null&&W===0&&(Le.updateMultisampleRenderTarget(X),Le.updateRenderTargetMipmap(X)),L&&C.end(P),y.isScene===!0&&y.onAfterRender(P,y,I),et.resetDefaultState(),B=-1,U=null,T.pop(),T.length>0?(S=T[T.length-1],Le.setTextureUnits(S.state.textureUnits),wt===!0&&fe.setGlobalState(P.clippingPlanes,S.state.camera)):S=null,f.pop(),f.length>0?E=f[f.length-1]:E=null,$!==null&&$.renderEnd()};function At(y,I,N,L){if(y.visible===!1)return;if(y.layers.test(I.layers)){if(y.isGroup)N=y.renderOrder;else if(y.isLOD)y.autoUpdate===!0&&y.update(I);else if(y.isLight)S.pushLight(y),y.castShadow&&S.pushShadow(y);else if(y.isSprite){let ee=I.isArrayCamera?Bt:x;if(!y.frustumCulled||y.intersectsFrustum(ee)){L&&it.setFromMatrixPosition(y.matrixWorld).applyMatrix4(qe);let ve=he.update(y),Ce=y.material;Ce.visible&&E.push(y,ve,Ce,N,it.z,null,I)}}else if(y.isMesh||y.isLine||y.isPoints){let ee=I.isArrayCamera?Bt:x;if(!y.frustumCulled||y.intersectsFrustum(ee)){let ve=he.update(y),Ce=y.material;if(L&&(y.boundingSphere!==void 0?(y.boundingSphere===null&&y.computeBoundingSphere(),it.copy(y.boundingSphere.center)):(ve.boundingSphere===null&&ve.computeBoundingSphere(),it.copy(ve.boundingSphere.center)),it.applyMatrix4(y.matrixWorld).applyMatrix4(qe)),Array.isArray(Ce)){let Ge=ve.groups;for(let je=0,ht=Ge.length;je<ht;je++){let nt=Ge[je],$e=Ce[nt.materialIndex];$e&&$e.visible&&E.push(y,ve,$e,N,it.z,nt,I)}}else Ce.visible&&E.push(y,ve,Ce,N,it.z,null,I)}}}let _e=y.children;for(let ee=0,ve=_e.length;ee<ve;ee++)At(_e[ee],I,N,L)}function dn(y,I,N,L){let{opaque:H,transmissive:_e,transparent:ee}=y;S.setupLightsView(N),wt===!0&&fe.setGlobalState(P.clippingPlanes,N),L&&ne.viewport(K.copy(L)),H.length>0&&ln(H,I,N),_e.length>0&&ln(_e,I,N),ee.length>0&&ln(ee,I,N),ne.buffers.depth.setTest(!0),ne.buffers.depth.setMask(!0),ne.buffers.color.setMask(!0),ne.setPolygonOffset(!1)}function Gt(y,I,N,L){if((N.isScene===!0?N.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[L.id]===void 0){let nt=ot.has("EXT_color_buffer_half_float")||ot.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[L.id]=new Hi(1,1,{generateMipmaps:!0,type:nt?Ds:cs,minFilter:Qs,samples:Math.max(4,Ut.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:gn.workingColorSpace})}let _e=S.state.transmissionRenderTarget[L.id],ee=L.viewport||K;_e.setSize(ee.z*P.transmissionResolutionScale,ee.w*P.transmissionResolutionScale);let ve=P.getRenderTarget(),Ce=P.getActiveCubeFace(),Ge=P.getActiveMipmapLevel();P.setRenderTarget(_e),P.getClearColor(G),ue=P.getClearAlpha(),ue<1&&P.setClearColor(16777215,.5),P.clear(),Tt&&Qe.render(N);let je=P.toneMapping;P.toneMapping=js;let ht=L.viewport;if(L.viewport!==void 0&&(L.viewport=void 0),S.setupLightsView(L),wt===!0&&fe.setGlobalState(P.clippingPlanes,L),ln(y,N,L),Le.updateMultisampleRenderTarget(_e),Le.updateRenderTargetMipmap(_e),ot.has("WEBGL_multisampled_render_to_texture")===!1){let nt=!1;for(let $e=0,Dt=I.length;$e<Dt;$e++){let Rt=I[$e],{object:bt,geometry:pn,material:dt,group:zn}=Rt;if(dt.side===Ks&&bt.layers.test(L.layers)){let sn=dt.side;dt.side=wi,dt.needsUpdate=!0,Y(bt,N,L,pn,dt,zn),dt.side=sn,dt.needsUpdate=!0,nt=!0}}nt===!0&&(Le.updateMultisampleRenderTarget(_e),Le.updateRenderTargetMipmap(_e))}P.setRenderTarget(ve,Ce,Ge),P.setClearColor(G,ue),ht!==void 0&&(L.viewport=ht),P.toneMapping=je}function ln(y,I,N){let L=I.isScene===!0?I.overrideMaterial:null;for(let H=0,_e=y.length;H<_e;H++){let ee=y[H],{object:ve,geometry:Ce,group:Ge}=ee,je=ee.material;je.allowOverride===!0&&L!==null&&(je=L),ve.layers.test(N.layers)&&Y(ve,I,N,Ce,je,Ge)}}function Y(y,I,N,L,H,_e){$!==null&&H.isNodeMaterial&&$.setObject(y,H),y.onBeforeRender(P,I,N,L,H,_e),y.modelViewMatrix.multiplyMatrices(N.matrixWorldInverse,y.matrixWorld),y.normalMatrix.getNormalMatrix(y.modelViewMatrix),H.onBeforeRender(P,I,N,L,y,_e),H.transparent===!0&&H.side===Ks&&H.forceSinglePass===!1?(H.side=wi,H.needsUpdate=!0,P.renderBufferDirect(N,I,L,H,y,_e),H.side=Jr,H.needsUpdate=!0,P.renderBufferDirect(N,I,L,H,y,_e),H.side=Ks):P.renderBufferDirect(N,I,L,H,y,_e),y.onAfterRender(P,I,N,L,H,_e)}function xe(y){let I=0;for(let N of y)N.texture!==null&&I++;return I}function oe(y,I,N){I.isScene!==!0&&(I=lt);let L=ae.get(y),H=S.state.lights,_e=S.state.shadowsArray,ee=H.state.version,ve=me.getParameters(y,H.state,_e,I,N,S.state.lightProbeGridArray),Ce=me.getProgramCacheKey(ve),Ge=L.programs;L.environment=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?I.environment:null,L.fog=I.fog;let je=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap;L.envMap=D.get(y.envMap||L.environment,je),L.envMapRotation=L.environment!==null&&y.envMap===null?I.environmentRotation:y.envMapRotation,Ge===void 0&&(y.addEventListener("dispose",te),Ge=new Map,L.programs=Ge,L.programVariants=new Map);let ht=Ge.get(Ce);if(ht!==void 0){if(L.currentProgram===ht&&L.lightsStateVersion===ee)return rt(y,ve),ht}else ve.uniforms=me.getUniforms(y),$!==null&&y.isNodeMaterial&&$.build(y,N,ve),y.onBeforeCompile(ve,P),ht=me.acquireProgram(ve,Ce),Ge.set(Ce,ht),L.uniforms=ve.uniforms;let nt=L.uniforms;return(!y.isShaderMaterial&&!y.isRawShaderMaterial||y.clipping===!0)&&(nt.clippingPlanes=fe.uniform),rt(y,ve),L.needsLights=Te(y),L.lightsStateVersion=ee,L.needsLights&&(nt.ambientLightColor.value=H.state.ambient,nt.sunLights.value=H.state.sun,nt.sunLightShadows.value=H.state.sunShadow,nt.directionalLights.value=H.state.directional,nt.directionalLightShadows.value=H.state.directionalShadow,nt.spotLights.value=H.state.spot,nt.spotLightShadows.value=H.state.spotShadow,nt.rectAreaLights.value=H.state.rectArea,nt.ltc_1.value=H.state.rectAreaLTC1,nt.ltc_2.value=H.state.rectAreaLTC2,nt.pointLights.value=H.state.point,nt.pointLightShadows.value=H.state.pointShadow,nt.hemisphereLights.value=H.state.hemi,nt.sunShadowMatrix.value=H.state.sunShadowMatrix,nt.sunShadowCascade.value=H.state.sunShadowCascade,nt.directionalShadowMatrix.value=H.state.directionalShadowMatrix,nt.spotLightMatrix.value=H.state.spotLightMatrix,nt.spotLightMap.value=H.state.spotLightMap,nt.pointShadowMatrix.value=H.state.pointShadowMatrix),L.numLightProbeGrids=xe(S.state.lightProbeGridArray),L.currentProgram=ht,L.uniformsList=null,ht}function Fe(y,I,N,L,H){let _e=ae.get(y),ee=_e.currentProgram.id+","+L+","+H,ve=_e.programVariants.get(ee);return ve===void 0?(ve=oe(y,I,N),_e.programVariants.set(ee,ve)):(_e.currentProgram=ve,_e.uniformsList=null,_e.outputColorSpace=L,_e.toneMapping=H),ve}function st(y){if(y.uniformsList===null){let I=y.currentProgram.getUniforms();y.uniformsList=Xa.seqWithValue(I.seq,y.uniforms)}return y.uniformsList}function rt(y,I){let N=ae.get(y);N.outputColorSpace=I.outputColorSpace,N.batching=I.batching,N.batchingColor=I.batchingColor,N.instancing=I.instancing,N.instancingColor=I.instancingColor,N.instancingMorph=I.instancingMorph,N.skinning=I.skinning,N.morphTargets=I.morphTargets,N.morphNormals=I.morphNormals,N.morphColors=I.morphColors,N.morphTargetsCount=I.morphTargetsCount,N.numClippingPlanes=I.numClippingPlanes,N.numIntersection=I.numClipIntersection,N.vertexAlphas=I.vertexAlphas,N.vertexTangents=I.vertexTangents,N.toneMapping=I.toneMapping}function yt(y,I,N,L,H){I.isScene!==!0&&(I=lt),Le.resetTextureUnits();let _e=I.fog,ee=L.isMeshStandardMaterial||L.isMeshLambertMaterial||L.isMeshPhongMaterial?I.environment:null,ve=X===null?P.outputColorSpace:X.isXRRenderTarget===!0?X.texture.colorSpace:gn.workingColorSpace,Ce=L.isMeshStandardMaterial||L.isMeshLambertMaterial&&!L.envMap||L.isMeshPhongMaterial&&!L.envMap,Ge=D.get(L.envMap||ee,Ce),je=L.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,ht=!!N.attributes.tangent&&(!!L.normalMap||L.anisotropy>0),nt=!!N.morphAttributes.position,$e=!!N.morphAttributes.normal,Dt=!!N.morphAttributes.color,Rt=js;L.toneMapped&&(X===null||X.isXRRenderTarget===!0)&&(Rt=P.toneMapping);let bt=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,pn=bt!==void 0?bt.length:0,dt=ae.get(L),zn=S.state.lights;if(wt===!0&&(kt===!0||y!==U)){let St=y===U&&L.id===B;fe.setState(L,y,St)}let sn=!1,Xt=!1;L.version===dt.__version?dt.needsLights&&dt.lightsStateVersion!==zn.state.version||H.isBatchedMesh&&dt.batching===!1||!H.isBatchedMesh&&dt.batching===!0||H.isBatchedMesh&&dt.batchingColor===!0&&H._colorsTexture===null||H.isBatchedMesh&&dt.batchingColor===!1&&H._colorsTexture!==null||H.isInstancedMesh&&dt.instancing===!1||!H.isInstancedMesh&&dt.instancing===!0||H.isSkinnedMesh&&dt.skinning===!1||!H.isSkinnedMesh&&dt.skinning===!0||H.isInstancedMesh&&dt.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&dt.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&dt.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&dt.instancingMorph===!1&&H.morphTexture!==null||dt.envMap!==Ge||L.fog===!0&&dt.fog!==_e||dt.numClippingPlanes!==void 0&&(dt.numClippingPlanes!==fe.numPlanes||dt.numIntersection!==fe.numIntersection)||dt.vertexAlphas!==je||dt.vertexTangents!==ht||dt.morphTargets!==nt||dt.morphNormals!==$e||dt.morphColors!==Dt||dt.morphTargetsCount!==pn||dt.numLightProbeGrids!==xe(S.state.lightProbeGridArray)?sn=!0:(dt.outputColorSpace!==ve||dt.toneMapping!==Rt)&&(Xt=!0):(sn=!0,dt.__version=L.version);let Nt=dt.currentProgram;(sn===!0||Xt===!0)&&(Nt=Xt===!0?Fe(L,I,H,ve,Rt):oe(L,I,H),$&&L.isNodeMaterial&&$.onUpdateProgram(L,Nt,dt));let Vn=!1,ps=!1,vn=!1,Qt=Nt.getUniforms(),Zn=dt.uniforms;if(ne.useProgram(Nt.program)&&(Vn=!0,ps=!0,vn=!0),L.id!==B&&(B=L.id,ps=!0),Vn||U!==y){ne.buffers.depth.getReversed()&&y.reversedDepth!==!0&&(y._reversedDepth=!0,y.updateProjectionMatrix()),Qt.setValue(Z,"projectionMatrix",y.projectionMatrix),Qt.setValue(Z,"viewMatrix",y.matrixWorldInverse);let ni=Qt.map.cameraPosition;ni!==void 0&&ni.setValue(Z,Ee.setFromMatrixPosition(y.matrixWorld)),Ut.logarithmicDepthBuffer&&Qt.setValue(Z,"logDepthBufFC",2/(Math.log(y.far+1)/Math.LN2)),(L.isMeshPhongMaterial||L.isMeshToonMaterial||L.isMeshLambertMaterial||L.isMeshBasicMaterial||L.isMeshStandardMaterial||L.isShaderMaterial)&&Qt.setValue(Z,"isOrthographic",y.isOrthographicCamera===!0),U!==y&&(U=y,ps=!0,vn=!0)}if(dt.needsLights&&(zn.state.sunShadowMap.length>0&&Qt.setValue(Z,"sunShadowMap",zn.state.sunShadowMap,Le),zn.state.directionalShadowMap.length>0&&Qt.setValue(Z,"directionalShadowMap",zn.state.directionalShadowMap,Le),zn.state.spotShadowMap.length>0&&Qt.setValue(Z,"spotShadowMap",zn.state.spotShadowMap,Le),zn.state.pointShadowMap.length>0&&Qt.setValue(Z,"pointShadowMap",zn.state.pointShadowMap,Le)),H.isSkinnedMesh){Qt.setOptional(Z,H,"bindMatrix"),Qt.setOptional(Z,H,"bindMatrixInverse");let St=H.skeleton;St&&(St.boneTexture===null&&St.computeBoneTexture(),Qt.setValue(Z,"boneTexture",St.boneTexture,Le))}H.isBatchedMesh&&(Qt.setOptional(Z,H,"batchingTexture"),Qt.setValue(Z,"batchingTexture",H._matricesTexture,Le),Qt.setOptional(Z,H,"batchingIdTexture"),Qt.setValue(Z,"batchingIdTexture",H._indirectTexture,Le),Qt.setOptional(Z,H,"batchingColorTexture"),H._colorsTexture!==null&&Qt.setValue(Z,"batchingColorTexture",H._colorsTexture,Le));let Yi=N.morphAttributes;if((Yi.position!==void 0||Yi.normal!==void 0||Yi.color!==void 0)&&k.update(H,N,Nt),(ps||dt.receiveShadow!==H.receiveShadow)&&(dt.receiveShadow=H.receiveShadow,Qt.setValue(Z,"receiveShadow",H.receiveShadow)),(L.isMeshStandardMaterial||L.isMeshLambertMaterial||L.isMeshPhongMaterial)&&L.envMap===null&&I.environment!==null&&(Zn.envMapIntensity.value=I.environmentIntensity),Zn.dfgLUT!==void 0&&(Zn.dfgLUT.value=kS()),ps){if(Qt.setValue(Z,"toneMappingExposure",P.toneMappingExposure),dt.needsLights&&qt(Zn,vn),_e&&L.fog===!0&&Ie.refreshFogUniforms(Zn,_e),Ie.refreshMaterialUniforms(Zn,L,Q,Re,S.state.transmissionRenderTarget[y.id]),dt.needsLights&&dt.numLightProbeGrids>0){let St=_,ni=0;for(let ms of S.state.lightProbeGridArray)ms.texture!==null&&(St.textures[ni]=ms.texture,St.min[ni]=ms.boundingBox.min,St.max[ni]=ms.boundingBox.max,St.resolution[ni]=ms.resolution,St.intensity[ni]=ms.intensity,ni++);for(let ms in St)St[ms].length=ni;Zn.probesSH.value=St.textures,Zn.probesMin.value=St.min,Zn.probesMax.value=St.max,Zn.probesResolution.value=St.resolution,Zn.probesIntensity.value=St.intensity}Xa.upload(Z,st(dt),Zn,Le)}if(L.isShaderMaterial&&L.uniformsNeedUpdate===!0&&(Xa.upload(Z,st(dt),Zn,Le),L.uniformsNeedUpdate=!1),L.isSpriteMaterial&&Qt.setValue(Z,"center",H.center),Qt.setValue(Z,"modelViewMatrix",H.modelViewMatrix),Qt.setValue(Z,"normalMatrix",H.normalMatrix),Qt.setValue(Z,"modelMatrix",H.matrixWorld),L.uniformsGroups!==void 0){let St=L.uniformsGroups;for(let ni=0,ms=St.length;ni<ms;ni++){let yl=St[ni];Ze.update(yl,Nt),Ze.bind(yl,Nt)}}return Nt}function qt(y,I){y.ambientLightColor.needsUpdate=I,y.sunLights.needsUpdate=I,y.sunLightShadows.needsUpdate=I,y.directionalLights.needsUpdate=I,y.directionalLightShadows.needsUpdate=I,y.pointLights.needsUpdate=I,y.pointLightShadows.needsUpdate=I,y.spotLights.needsUpdate=I,y.spotLightShadows.needsUpdate=I,y.rectAreaLights.needsUpdate=I,y.hemisphereLights.needsUpdate=I}function Te(y){return y.isMeshLambertMaterial||y.isMeshToonMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isShadowMaterial||y.isShaderMaterial&&y.lights===!0}this.getActiveCubeFace=function(){return z},this.getActiveMipmapLevel=function(){return W},this.getRenderTarget=function(){return X},this.setRenderTargetTextures=function(y,I,N){let L=ae.get(y);L.__autoAllocateDepthBuffer=y.resolveDepthBuffer===!1,L.__autoAllocateDepthBuffer===!1&&(L.__useRenderToTexture=!1),ae.get(y.texture).__webglTexture=I,ae.get(y.depthTexture).__webglTexture=L.__autoAllocateDepthBuffer?void 0:N,L.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(y,I){let N=ae.get(y);N.__webglFramebuffer=I,N.__useDefaultFramebuffer=I===void 0},this.setRenderTarget=function(y,I=0,N=0){X=y,z=I,W=N;let L=null,H=!1,_e=!1;if(y){let ve=ae.get(y);if(ve.__useDefaultFramebuffer!==void 0){ne.bindFramebuffer(Z.FRAMEBUFFER,ve.__webglFramebuffer),K.copy(y.viewport),pe.copy(y.scissor),j=y.scissorTest,ne.viewport(K),ne.scissor(pe),ne.setScissorTest(j),B=-1;return}else if(ve.__webglFramebuffer===void 0)Le.setupRenderTarget(y);else if(ve.__hasExternalTextures)Le.rebindTextures(y,ae.get(y.texture).__webglTexture,ae.get(y.depthTexture).__webglTexture);else if(y.depthBuffer){let je=y.depthTexture;if(ve.__boundDepthTexture!==je){if(je!==null&&ae.has(je)&&(y.width!==je.image.width||y.height!==je.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Le.setupDepthRenderbuffer(y)}}let Ce=y.texture;(Ce.isData3DTexture||Ce.isDataArrayTexture||Ce.isCompressedArrayTexture)&&(_e=!0);let Ge=ae.get(y).__webglFramebuffer;y.isWebGLCubeRenderTarget?(Array.isArray(Ge[I])?L=Ge[I][N]:L=Ge[I],H=!0):y.samples>0&&Le.useMultisampledRTT(y)===!1?L=ae.get(y).__webglMultisampledFramebuffer:Array.isArray(Ge)?L=Ge[N]:L=Ge,K.copy(y.viewport),pe.copy(y.scissor),j=y.scissorTest}else K.copy(re).multiplyScalar(Q).round(),pe.copy(Ne).multiplyScalar(Q).round(),j=Be;if(N!==0&&(L=O),ne.bindFramebuffer(Z.FRAMEBUFFER,L)&&ne.drawBuffers(y,L),ne.viewport(K),ne.scissor(pe),ne.setScissorTest(j),H){let ve=ae.get(y.texture);Z.framebufferTexture2D(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_CUBE_MAP_POSITIVE_X+I,ve.__webglTexture,N)}else if(_e){let ve=I;for(let Ce=0;Ce<y.textures.length;Ce++){let Ge=ae.get(y.textures[Ce]);Z.framebufferTextureLayer(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0+Ce,Ge.__webglTexture,N,ve)}}else if(y!==null&&N!==0){let ve=ae.get(y.texture);Z.framebufferTexture2D(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_2D,ve.__webglTexture,N)}B=-1};function Ue(y){let I=ae.get(y);return(I.__readFormat!==y.format||I.__readType!==y.type)&&(I.__readFormat=y.format,I.__readType=y.type,I.__formatReadable=Ut.textureFormatReadable(y.format),I.__typeReadable=Ut.textureTypeReadable(y.type)),I}this.readRenderTargetPixels=function(y,I,N,L,H,_e,ee,ve=0){if(!(y&&y.isWebGLRenderTarget)){Zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ce=ae.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&ee!==void 0&&(Ce=Ce[ee]),Array.isArray(Ce)&&(Ce=Ce[0]),Ce){let Ge=ne.getBoundFramebuffer(Z.READ_FRAMEBUFFER);ne.bindFramebuffer(Z.READ_FRAMEBUFFER,Ce);try{let je=y.textures[ve],ht=je.format,nt=je.type;y.textures.length>1&&Z.readBuffer(Z.COLOR_ATTACHMENT0+ve);let $e=Ue(je);if($e.__formatReadable===!1){Zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if($e.__typeReadable===!1){Zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}I>=0&&I<=y.width-L&&N>=0&&N<=y.height-H&&Z.readPixels(I,N,L,H,Ve.convert(ht),Ve.convert(nt),_e)}finally{ne.bindFramebuffer(Z.READ_FRAMEBUFFER,Ge)}}},this.readRenderTargetPixelsAsync=async function(y,I,N,L,H,_e,ee,ve=0){if(!(y&&y.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ce=ae.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&ee!==void 0&&(Ce=Ce[ee]),Array.isArray(Ce)&&(Ce=Ce[0]),Ce)if(I>=0&&I<=y.width-L&&N>=0&&N<=y.height-H){let Ge=ne.getBoundFramebuffer(Z.READ_FRAMEBUFFER);ne.bindFramebuffer(Z.READ_FRAMEBUFFER,Ce);let je=y.textures[ve],ht=je.format,nt=je.type;y.textures.length>1&&Z.readBuffer(Z.COLOR_ATTACHMENT0+ve);let $e=Ue(je);if($e.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if($e.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Dt=Z.createBuffer();Z.bindBuffer(Z.PIXEL_PACK_BUFFER,Dt),Z.bufferData(Z.PIXEL_PACK_BUFFER,_e.byteLength,Z.STREAM_READ),Z.readPixels(I,N,L,H,Ve.convert(ht),Ve.convert(nt),0),Z.bindBuffer(Z.PIXEL_PACK_BUFFER,null),ne.bindFramebuffer(Z.READ_FRAMEBUFFER,Ge);let Rt=Z.fenceSync(Z.SYNC_GPU_COMMANDS_COMPLETE,0);return Z.flush(),await Um(Z,Rt,4),Z.bindBuffer(Z.PIXEL_PACK_BUFFER,Dt),Z.getBufferSubData(Z.PIXEL_PACK_BUFFER,0,_e),Z.bindBuffer(Z.PIXEL_PACK_BUFFER,null),Z.deleteBuffer(Dt),Z.deleteSync(Rt),_e}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(y,I=null,N=0){let L=Math.pow(2,-N),H=Math.floor(y.image.width*L),_e=Math.floor(y.image.height*L),ee=I!==null?I.x:0,ve=I!==null?I.y:0;Le.setTexture2D(y,0),ne.activeTexture(Z.TEXTURE0),Z.copyTexSubImage2D(Z.TEXTURE_2D,N,0,0,ee,ve,H,_e),ne.unbindTexture()},this.copyTextureToTexture=function(y,I,N=null,L=null,H=0,_e=0){let ee,ve,Ce,Ge,je,ht,nt,$e,Dt,Rt=y.isCompressedTexture?y.mipmaps[_e]:y.image;if(N!==null)ee=N.max.x-N.min.x,ve=N.max.y-N.min.y,Ce=N.isBox3?N.max.z-N.min.z:1,Ge=N.min.x,je=N.min.y,ht=N.isBox3?N.min.z:0;else{let Qt=Math.pow(2,-H);ee=Math.floor(y.width*Qt),ve=Math.floor(y.height*Qt),y.isDataArrayTexture?Ce=Rt.depth:y.isData3DTexture?Ce=Math.floor(Rt.depth*Qt):Ce=1,Ge=0,je=0,ht=0}L!==null?(nt=L.x,$e=L.y,Dt=L.z):(nt=0,$e=0,Dt=0);let bt=Ve.convert(I.format),pn=Ve.convert(I.type),dt;I.isData3DTexture?(Le.setTexture3D(I,0),dt=Z.TEXTURE_3D):I.isDataArrayTexture||I.isCompressedArrayTexture?(Le.setTexture2DArray(I,0),dt=Z.TEXTURE_2D_ARRAY):(Le.setTexture2D(I,0),dt=Z.TEXTURE_2D),ne.activeTexture(Z.TEXTURE0),ne.pixelStorei(Z.UNPACK_FLIP_Y_WEBGL,I.flipY),ne.pixelStorei(Z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),ne.pixelStorei(Z.UNPACK_ALIGNMENT,I.unpackAlignment);let zn=ne.getParameter(Z.UNPACK_ROW_LENGTH),sn=ne.getParameter(Z.UNPACK_IMAGE_HEIGHT),Xt=ne.getParameter(Z.UNPACK_SKIP_PIXELS),Nt=ne.getParameter(Z.UNPACK_SKIP_ROWS),Vn=ne.getParameter(Z.UNPACK_SKIP_IMAGES);ne.pixelStorei(Z.UNPACK_ROW_LENGTH,Rt.width),ne.pixelStorei(Z.UNPACK_IMAGE_HEIGHT,Rt.height),ne.pixelStorei(Z.UNPACK_SKIP_PIXELS,Ge),ne.pixelStorei(Z.UNPACK_SKIP_ROWS,je),ne.pixelStorei(Z.UNPACK_SKIP_IMAGES,ht);let ps=y.isDataArrayTexture||y.isData3DTexture,vn=I.isDataArrayTexture||I.isData3DTexture;if(y.isDepthTexture){let Qt=ae.get(y),Zn=ae.get(I),Yi=ae.get(Qt.__renderTarget),St=ae.get(Zn.__renderTarget);ne.bindFramebuffer(Z.READ_FRAMEBUFFER,Yi.__webglFramebuffer),ne.bindFramebuffer(Z.DRAW_FRAMEBUFFER,St.__webglFramebuffer);for(let ni=0;ni<Ce;ni++)ps&&(Z.framebufferTextureLayer(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,ae.get(y).__webglTexture,H,ht+ni),Z.framebufferTextureLayer(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,ae.get(I).__webglTexture,_e,Dt+ni)),Z.blitFramebuffer(Ge,je,Ge+ee,je+ve,nt,$e,nt+ee,$e+ve,Z.DEPTH_BUFFER_BIT,Z.NEAREST);ne.bindFramebuffer(Z.READ_FRAMEBUFFER,null),ne.bindFramebuffer(Z.DRAW_FRAMEBUFFER,null)}else if(H!==0||y.isRenderTargetTexture||ae.has(y)){let Qt=ae.get(y),Zn=ae.get(I);ne.bindFramebuffer(Z.READ_FRAMEBUFFER,q),ne.bindFramebuffer(Z.DRAW_FRAMEBUFFER,F);for(let Yi=0;Yi<Ce;Yi++)ps?Z.framebufferTextureLayer(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Qt.__webglTexture,H,ht+Yi):Z.framebufferTexture2D(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_2D,Qt.__webglTexture,H),vn?Z.framebufferTextureLayer(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Zn.__webglTexture,_e,Dt+Yi):Z.framebufferTexture2D(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_2D,Zn.__webglTexture,_e),H!==0?Z.blitFramebuffer(Ge,je,Ge+ee,je+ve,nt,$e,nt+ee,$e+ve,Z.COLOR_BUFFER_BIT,Z.NEAREST):vn?Z.copyTexSubImage3D(dt,_e,nt,$e,Dt+Yi,Ge,je,ee,ve):Z.copyTexSubImage2D(dt,_e,nt,$e,Ge,je,ee,ve);ne.bindFramebuffer(Z.READ_FRAMEBUFFER,null),ne.bindFramebuffer(Z.DRAW_FRAMEBUFFER,null)}else vn?y.isDataTexture||y.isData3DTexture?Z.texSubImage3D(dt,_e,nt,$e,Dt,ee,ve,Ce,bt,pn,Rt.data):I.isCompressedArrayTexture?Z.compressedTexSubImage3D(dt,_e,nt,$e,Dt,Rt.width,Rt.height,Ce,bt,Rt.data):Z.texSubImage3D(dt,_e,nt,$e,Dt,ee,ve,Ce,bt,pn,Rt):y.isDataTexture?Z.texSubImage2D(Z.TEXTURE_2D,_e,nt,$e,ee,ve,bt,pn,Rt.data):y.isCompressedTexture?Z.compressedTexSubImage2D(Z.TEXTURE_2D,_e,nt,$e,Rt.width,Rt.height,bt,Rt.data):Z.texSubImage2D(Z.TEXTURE_2D,_e,nt,$e,ee,ve,bt,pn,Rt);ne.pixelStorei(Z.UNPACK_ROW_LENGTH,zn),ne.pixelStorei(Z.UNPACK_IMAGE_HEIGHT,sn),ne.pixelStorei(Z.UNPACK_SKIP_PIXELS,Xt),ne.pixelStorei(Z.UNPACK_SKIP_ROWS,Nt),ne.pixelStorei(Z.UNPACK_SKIP_IMAGES,Vn),_e===0&&I.generateMipmaps===!0&&I.mipmapsAutoUpdate===!0&&Z.generateMipmap(dt),ne.unbindTexture()},this.initRenderTarget=function(y){ae.get(y).__webglFramebuffer===void 0&&Le.setupRenderTarget(y)},this.initTexture=function(y){y.isCubeTexture?Le.setTextureCube(y,0):y.isData3DTexture?Le.setTexture3D(y,0):y.isDataArrayTexture||y.isCompressedArrayTexture?Le.setTexture2DArray(y,0):Le.setTexture2D(y,0),ne.unbindTexture()},this.resetState=function(){z=0,W=0,X=null,ne.reset(),et.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return vs}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=gn._getDrawingBufferColorSpace(e),t.unpackColorSpace=gn._getUnpackColorSpace()}};var _n=[.6101936608636911,.7086119932610606,.3543059966305303],vg=[[-.93,.52,-1.78],[.93,.52,-1.78],[-.93,.52,1.28],[.93,.52,1.28]],Jh=[-.42,1.06,1.3],Er={ute:5.2,gum1:11,gum2:11,gum3:8,spinifex:1.7,rock1:1.9,rock2:1.9,mound:3.4,dune:14},rc={dinoRight:12,dinoLeft:12,stall:6,chest:4,ride:5.2},Zh={daisy:12.5,bloom:10.5,tulip:10,wattle:12,brush:12,toadstool:6,tuft:5,clover:3.2,ladybird:2,can:9,snapPot:8.5},oc={fig:14,fanpalm:12,treefern:8.5,bigleaf:5,fern:2.6,hibiscus:4,scute:2.8,walker:9,crocFace:24,thicket:8,banana:6.5},No={sheep:2.4,graze:2.4,doze:2,turbine:20,shed:15,fence:4.6,bale:2.8,pine:12,homestead:10,signpost:9,bigBody:26,swing:20,posy:1.7,spike:1.8,snowman:4.6,welcome:13,gum1:11,gum2:11,gum3:8,rock1:1.9,cow:3.8,cowGraze:3.8},_g=[2.073639537722758,-2.073639537722758],bg={dino:[0,.44,.2],pack:[0,.74,.2],cape:[0,.96,.17],roo:[0,.42,.18],cat:[0,.42,.2],shark:[0,.52,.18]},ir={teal:"#189a93",alloy:"#c3c3d2",dark:"#2f2a48",tyre:"#37303a",hub:"#e9e4ec",red:"#ea2a20",cream:"#f6ecdd",seat:"#8a5a3c",shirt:"#dd2f26",navy:"#2c2f5c",skin:"#f3b48e",cheek:"#ee8a76",hair:"#5d3520",hat:"#a96a35",band:"#4a2c1c",yellow:"#f4bd1e",gold:"#f7bb1c",goldDeep:"#d98f0c",black:"#1d1820",bark:"#f0dcc0",barkPink:"#d9a583",leaf:"#7f9f4c",leafCool:"#8aa86a",dino:"#6fae45",dinoDark:"#4b8f3a",dinoBelly:"#a9cf6d",shark:"#74808f",wood:"#9a5a2c",woodDark:"#7c4522",pink:"#f27fb2",purple:"#9b6bd3",blue:"#4b9be0",tongue:"#ec7f8c",spin:"#cdb552",spinTip:"#e6d58a",rock:"#efb888",rockRed:"#cf6a43",mound:"#c9592f",hill:"#e0704a",hillFar:"#df7f58",hillPale:"#ec8d5e",sand:"#ff9d5c",sandDeep:"#f58c4e",cloud:"#fbe0cc",orange:"#f58a1f",cape:"#ff9a1c",tray:"#c3c3d1",suitWhite:"#eceef3",steel:"#b4bece",steelDark:"#8490a6",hero:"#7b4fc6",heroTrim:"#ffb21e",roo:"#c4875a",rooLight:"#eccb9c",cowHat:"#d8a05a",felt:"#c39d72",plait:"#5a3a26",vest:"#7a4526",denim:"#4a78b8",fire:"#e2a52a",fireBand:"#f1f4d8",helmet:"#df3324",robe:"#5546b4",cat:"#f486b8",catTrim:"#a472dc",sharkSkin:"#75869a",sharkBelly:"#eaf0f5",spike:"#f7c52c",pirate:"#342c44",stripe:"#d8342c",boot:"#5b3a24",cuff:"#8a5a34",skirt:"#f58cc0",shoe:"#8e63cf",tie:"#ff6fae",sock:"#fbf3e4",leather:"#6b4128",kerchief:"#d93a2c",panel:"#8d98ab",button:"#3d8fe0",wicker:"#d9a04e",wickerDark:"#a96a2e",blanket:"#189a94",rope:"#6b4129",tan:"#c98647",tanLight:"#f0cfa0",nose:"#e58f8a",bandana:"#dd3226",duck:"#ffcb1f",beak:"#f5821e",surf:"#fbeedb",surfPink:"#f27fb3",surfBlue:"#4b9be1",teddy:"#a8713f",teddyLight:"#dfb27c",horn:"#cfa56c",hornTip:"#5b4436",tabby:"#ee9238",tabbyDark:"#b85f1c",rocket:"#e23a2d",flameOut:"#ff8a1c",flameIn:"#ffd23c",frame:"#f27fb4",lens:"#241c2c",gift:"#8f5fd6",ribbon:"#ffc928",jar:"#a9d8e6",jarRim:"#6fb4cc",bread:"#f6dfb2",crust:"#c9843f",snag:"#a4502b",sauce:"#d92b20",fish:"#ff8f3a",fishFin:"#f4682a",stem:"#5a9c3c",stemDark:"#4f8c34",leafy:"#86bf48",petalWhite:"#fbf3e8",petal:"#f37fb4",tulip:"#ea4a5e",wattle:"#ffcd2a",wattleLeaf:"#86a86c",brush:"#df2a3b",brushTip:"#ffb84a",toad:"#e2382d",stalk:"#f3e4cc",blade:"#6fb23f",bladeTip:"#b7dc66",tin:"#c9523a",tinRim:"#9ad4e8",terra:"#c9683c",terraRim:"#dc8150",soil:"#5b3b2b",snap:"#64b53d",snapDark:"#3f8e37",snapPink:"#f0638e",bee:"#ffc41f",beeDark:"#3b2a31",wing:"#e2f1f6",grub:"#9ad14d",grubFoot:"#f5a42d",jungle:"#46a04a",jungleVein:"#8fcf62",picket:"#f8efe1",flutter:"#f58cc2",croc:"#6fa552",crocDark:"#3f7d49",crocPale:"#b9d27e",bark2:"#94604f",bark2Pale:"#bd8465",canopy:"#2f9d62",canopyLight:"#6cc258",palm:"#3fb163",palmDark:"#1f8157",frond:"#7ccb52",frondDark:"#2f9455",vine:"#4c9b45",hib:"#ff7fbe",hibDeep:"#d8488f",moon:"#fbe7ae",moonDent:"#c9a570",moonPink:"#ff9db6",ink:"#3b2a4a",star:"#ffe27a",eyeGold:"#ffc936",iris:"#58c27a",wool:"#fbf4e6",woolDark:"#4a3a44",gust:"#e4eefb",zed:"#f2ecff",fleece:"#fbf3e2",fleeceShade:"#e9dcc4",face:"#e8bd9c",faceLight:"#f4d6bd",hoof:"#6b4a3c",horn2:"#a87a48",skyBoard:"#6fb7e6",grassBoard:"#69ab3c",white2:"#f7f5f0",steel2:"#cfd8e2",tinPale:"#dc6f50",timber:"#b98250",timberDark:"#8c5a35",rail:"#cfa878",railDark:"#a67c50",straw:"#eac25a",strawDark:"#cf9e3c",pine:"#2f7d4d",pinePale:"#4fa35f",down:"#7dbb45",downPale:"#a5d160",downGold:"#dccb5a",downDark:"#5da041",creamWall:"#f4e6c8",tray2:"#f2efe6",posy:"#f48fc0",snow:"#f4f7fc",snowBlue:"#dbe6f5",carrot:"#f2852e",scarf:"#e2453a",cowWhite:"#f8f1e4",cowBlack:"#3b3436",cowBrown:"#a4552f",cowBrown2:"#8a4426",muzzle:"#eda79c",roo2:"#a86d44",rooBelly:"#ecd0ab",rooDark:"#5f4232",joey:"#d69c6c"};var{sin:Kh,cos:Sg,abs:zS,PI:cc}=Math,Tr=(i,e,t)=>{let n=t<=i?0:t>=e?1:(t-i)/(e-i);return n*n*(3-2*n)},HS=480,jr=2*cc/HS,$i=[[8,1,.9],[2.6,3,2.2]],Mg=34,ac=[180,330],lc=[870,1020],jh=204;var wg=5.6,Pn=i=>i<=ac[0]||i>=lc[1]?0:Mg*(Tr(ac[0],ac[1],i)-Tr(lc[0],lc[1],i)),Nn=i=>$i[0][0]*Kh($i[0][1]*jr*i+$i[0][2])+$i[1][0]*Kh($i[1][1]*jr*i+$i[1][2]),Uo=(i,e)=>Nn(i)+e*Pn(i),ft={on:!1,shift:0,m:0,lane:0};function _s(i,e){let t=ft.on&&i>330&&i<870,n=ft.on?Pn(i):0,s=zS(e)-n,r=0;if(t&&(r=Tr(0,.9,.5+.5*Sg((i-375)/90*2*cc))*wg*(1-Tr(-22,-3,e))*(1-Tr(34,106,s))+(.5-.5*Sg((i-330)/60*2*cc))*.9*Tr(3,22,e)*(1-Tr(30,70,s))),s>15&&s<104){let o=e<0?0:2.1;r+=Tr(15,58,s)*(1-Tr(62,104,s))*(5.2+3.1*Kh(i*jr*3+o)+1.5*Kh(i*jr*7+o*2.3))}return r}var Ar=(i,e)=>{let t=ft.shift-e;return _s(t,i-Nn(t))},Di=i=>{let e=i.toFixed(9).replace(/0+$/,"");return e.endsWith(".")?e+"0":e},Eg=`
uniform vec2 uHills; /* 0: no hills here. 1: a farm road without the split. 2: with it. And how far run is ahead of the loop */
float hillMid(float s) { return ${Di($i[0][0])} * sin(${Di($i[0][1]*jr)} * s + ${Di($i[0][2])}) + ${Di($i[1][0])} * sin(${Di($i[1][1]*jr)} * s + ${Di($i[1][2])}); }
float hill(vec2 p) {
  float run = uHills.y - p.y, u = p.x - hillMid(run), on = uHills.x > 1.5 ? 1.0 : 0.0, g = on * ${Di(Mg)} * (smoothstep(${Di(ac[0])}, ${Di(ac[1])}, run) - smoothstep(${Di(lc[0])}, ${Di(lc[1])}, run)), inside = on * step(330.0, run) * step(run, 870.0), e = abs(u) - g, side = u < 0.0 ? 0.0 : 2.1;
  float big = smoothstep(0.0, 0.9, 0.5 + 0.5 * cos((run - 375.0) * ${Di(2*cc/90)})), low = 0.5 - 0.5 * cos((run - 330.0) * ${Di(2*cc/60)});
  return inside * (big * ${Di(wg)} * (1.0 - smoothstep(-22.0, -3.0, u)) * (1.0 - smoothstep(34.0, 106.0, e)) + low * 0.9 * smoothstep(3.0, 22.0, u) * (1.0 - smoothstep(30.0, 70.0, e))) + smoothstep(15.0, 58.0, e) * (1.0 - smoothstep(62.0, 104.0, e)) * (5.2 + 3.1 * sin(run * ${Di(jr*3)} + side) + 1.5 * sin(run * ${Di(jr*7)} + side * 2.3));
}
`;var Rr=i=>{let e=[1,3,5].map(t=>parseInt(i.slice(t,t+2),16)/255);return new le(e[0]*e[0],e[1]*e[1],e[2]*e[2])};var uc=new le(Math.sin(1.08),.1,-Math.cos(1.08)).normalize(),VS="#f2b067",en=(...i)=>new le(...i),Ni=[{sky:[en(.957,.694,.396),en(.892,.7,.462),en(.725,.69,.625),en(.44,.655,.735),en(.285,.615,.755),en(1,.885,.63)],light:{uSunC:en(1.12,.9,.66),uSkyC:en(.4,.42,.56),uGndC:en(.46,.24,.16),uRimC:en(1,.55,.22),uFogC:Rr(VS)},dust:[.8,.29,.12]},{sky:[en(.985,.8,.765),en(.955,.795,.8),en(.825,.79,.86),en(.555,.745,.9),en(.36,.665,.88),en(1,.945,.84)],light:{uSunC:en(1.1,.97,.8),uSkyC:en(.44,.47,.6),uGndC:en(.3,.34,.17),uRimC:en(.95,.66,.46),uFogC:Rr("#f3cbbd")},dust:[.5,.25,.12]},{sky:[en(.975,.62,.66),en(.83,.525,.73),en(.56,.415,.76),en(.34,.335,.69),en(.185,.215,.53),en(.9,.7,.86)],light:{uSunC:en(1,.93,.98),uSkyC:en(.46,.46,.76),uGndC:en(.27,.27,.34),uRimC:en(.85,.66,1),uFogC:Rr("#c08fc4")},mist:Rr("#d3bfdb"),dust:[.42,.21,.17]},{sky:[en(.975,.93,.815),en(.9,.915,.87),en(.745,.865,.92),en(.455,.725,.925),en(.255,.59,.88),en(1,.965,.84)],light:{uSunC:en(1.13,1.02,.82),uSkyC:en(.43,.5,.62),uGndC:en(.31,.36,.18),uRimC:en(.95,.8,.54),uFogC:Rr("#dfe5d6")},dust:[.56,.33,.16],dusk:[.36,.26,.34],snow:[en(.93,.925,.945),en(.89,.905,.94),en(.825,.865,.93),en(.69,.775,.89),en(.56,.675,.84),en(.985,.96,.945)]}],mt={uL:{value:new le(..._n)},uSunDir:{value:uc.clone()},uSunC:{value:Ni[0].light.uSunC.clone()},uSkyC:{value:Ni[0].light.uSkyC.clone()},uGndC:{value:Ni[0].light.uGndC.clone()},uRimC:{value:Ni[0].light.uRimC.clone()},uFogC:{value:Ni[0].light.uFogC.clone()},uTex:{value:null},uDent:{value:null},uBend:{value:0},uHeave:{value:new Fn},uHills:{value:new cn},uSnow:{value:0},uSoft:{value:null},uTime:{value:0},uStorm:{value:0},uFlash:{value:0},uShade:{value:1},uDusk:{value:en(.36,.15,.27)},uMoon:{value:0},uWet:{value:0},uMist:{value:0},uSky:{value:Ni[0].sky}};function Tg(){let e=new Uint8Array(262144),t=[[8,.55],[21,.3],[47,.15]],n=new Float32Array(4096),s=7;for(let a=0;a<4096;a++)s=s*16807%2147483647,n[a]=s/2147483647;let r=(a,c,p)=>n[a*57+c*911+p*1733+a*c%13*71&4095],o=new Float32Array(256*256*4);for(let[a,c]of t)for(let p=0;p<256;p++){let m=p/256*a,u=Math.floor(m),g=(u+1)%a,v=m-u;v=v*v*(3-2*v);for(let w=0;w<256;w++){let d=w/256*a,h=Math.floor(d),b=(h+1)%a,M=d-h;M=M*M*(3-2*M);for(let _=0;_<4;_++){let E=r(h,u,_+a),S=r(b,u,_+a),f=r(h,g,_+a),T=r(b,g,_+a),C=E+(S-E)*M;o[(p*256+w)*4+_]+=c*(C+(f+(T-f)*M-C)*v)}}}for(let a=0;a<o.length;a++)e[a]=Math.max(0,Math.min(255,o[a]*255));let l=new Ps(e,256,256,Vi);return l.wrapS=l.wrapT=Gr,l.magFilter=si,l.minFilter=Qs,l.generateMipmaps=!0,l.anisotropy=2,l.needsUpdate=!0,l}var dp=i=>i<0?0:i>1?1:i*i*(3-2*i);function Ag(){let t=new Float32Array(262144),n=new Float32Array(512*512),s=new Uint8Array(512*512*4),r=11,o=()=>(r=r*16807%2147483647)/2147483647,l=(w,d,h)=>{let b=Float32Array.from({length:d*d},o);for(let M=0;M<512;M++){let _=M/512*d,E=_|0,S=(E+1)%d,f=_-E;f=f*f*(3-2*f);for(let T=0;T<512;T++){let C=T/512*d,P=C|0,V=(P+1)%d,$=C-P;$=$*$*(3-2*$);let O=b[E*d+P],q=b[E*d+V],F=b[S*d+P],z=b[S*d+V],W=O+(q-O)*$;w[M*512+T]+=h*(W+(F+(z-F)*$-W)*f-.5)}}};l(n,5,.75),l(n,13,.45),l(t,7,9),l(t,19,2.2);let a=Array.from({length:6},()=>o()*9);for(let w=0;w<120;w++){let d=o()*6.283,h=Math.cos(d),b=Math.sin(d),M=w%9===2,_=M?48+o()*30:24+o()*30,E=M?19+o()*9:_*(.6+o()*.3),S=Math.floor(o()*512),f=Math.floor(o()*512),T=2.3+o()*2.4,C=(o()-.5)*2.6,P=o()*9,V=w%11===3,$=Math.ceil(_*1.35),O=t[f*512+S];for(let q=-$;q<=$;q++)for(let F=-$;F<=$;F++){let z=(F*h+q*b)/_,W=(q*h-F*b)/E,X=1+.1*Math.sin(Math.atan2(W,z)*2+P)+.06*Math.sin(Math.atan2(W,z)*3+P*2),B=Math.sqrt(z*z+W*W)/X;if(B>1.34)continue;let U=(f+q&511)*512+(S+F&511),K=dp((1.12-B)/.62)*.82,pe=Math.exp(-(B-1.06)*(B-1.06)*26);t[U]+=(O-T*(1-B*B*.8)+C*z-t[U])*K+.42*pe,V&&B<.7&&(t[U]+=.17*dp((.7-B)/.4)*Math.sin(q*1.15+5*Math.exp(-F*F/160)+Math.sin(F*.2+a[w%6])*1.4)*dp(.5+.7*Math.sin(F*.31+P)+.6*Math.sin(q*.23+P*2)))}}for(let w=0;w<16;w++){let d=o()*512,h=o()*512,b=o()*6.283,M=(o()-.5)*.12,_=7+o()*16;for(let E=0;E<_;E++){b+=M,d+=Math.cos(b),h+=Math.sin(b);let S=Math.sin((E+.5)/_*Math.PI);for(let f=-4;f<=4;f++)for(let T=-4;T<=4;T++){let C=Math.round(d)+T-d,P=Math.round(h)+f-h,V=C*C+P*P;t[(Math.round(h)+f&511)*512+(Math.round(d)+T&511)]-=.16*S*Math.exp(-V/2.6)}}}l(t,59,.4),l(t,101,.16);let c=w=>w/(1+Math.abs(w)*1.7),p=w=>Math.max(0,Math.min(255,Math.round(w*255)));for(let w=0;w<512;w++)for(let d=0;d<512;d++){let h=w*512+d,b=t[w*512+(d+1&511)]-t[w*512+(d-1&511)],M=t[(w+1&511)*512+d]-t[(w-1&511)*512+d];s[h*4]=p(.5+c(b*.44)),s[h*4+1]=p(.5+c(M*.44)),s[h*4+2]=p(.55+t[h]*.045),s[h*4+3]=p(.5+n[h])}let m=new Ps(s,512,512,Vi);m.wrapS=m.wrapT=Gr,m.magFilter=si,m.minFilter=Qs,m.generateMipmaps=!0,m.anisotropy=2,m.needsUpdate=!0;let u=512/4,g=new Uint8Array(u*u*4);for(let w=0;w<u;w++)for(let d=0;d<u;d++)for(let h=0;h<4;h++){let b=0;for(let M=-2;M<6;M++)for(let _=-2;_<6;_++)b+=s[((w*4+M&511)*512+(d*4+_&511))*4+h];g[(w*u+d)*4+h]=Math.round(b/64)}let v=new Ps(g,u,u,Vi);return v.wrapS=v.wrapT=Gr,v.magFilter=v.minFilter=si,v.needsUpdate=!0,mt.uSoft.value=v,m}var Rg=25,fp=36e-5,WS=(i,e,t)=>fp*Math.max(0,Math.hypot(i-t.x,e-t.z)-Rg)**2,Fo=44,Cg=`uniform float uMist; float murk(float d) { return uMist * (0.10 + 0.90 * smoothstep(7.0, ${Fo}.0, d)); }`,Ig=12*Math.PI/480,hc=i=>{let e=mt.uHeave.value;return e.x*(.5-.5*Math.cos(i*Ig+e.y))},pp=(i,e,t)=>hc(e)+(mt.uHills.value.x?Ar(i,e):0)-mt.uHeave.value.z*Math.min(50,Math.max(0,Math.abs(i-t.x)-14))**2,Ja=(i,e,t)=>pp(i,e,t)-WS(i,e,t),Qh=`uniform float uBend; uniform vec4 uHeave; ${Eg}
vec3 bend(vec3 w, float hang) {
  vec2 q = w.xz - cameraPosition.xz; float r = length(q), d = max(r - ${Rg}.0, 0.0), e = clamp(abs(q.x) - 14.0, 0.0, 50.0);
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
  w.y += uHeave.x * (0.5 - 0.5 * cos(w.z * ${Ig.toFixed(8)} + uHeave.y)) * (1.0 - smoothstep(170.0, 235.0, r)) - uBend * d * d - uHeave.z * e * e; return w;
}
vec3 bend(vec3 w) { return bend(w, 0.0); }
`,GS=`
attribute vec4 nrm; attribute vec4 col;
uniform vec3 uTint; uniform float uFreq, uHaze, uTime, uStorm;
${Cg}
invariant gl_Position; // so pieces drawn in different ways still meet exactly, with no pinholes between them
centroid varying vec3 vN; centroid varying vec3 vC; centroid varying vec3 vS; varying vec3 vV; varying vec2 vUv;
#ifdef ROUND
varying vec3 vO; varying vec3 vM;
#endif
#ifdef NECK
uniform vec3 uP[4];
#endif
${Qh}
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
}`,qS=`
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
}`;function tt({tint:i=[1,1,1],lump:e=.5,freq:t=.62,glow:n=0,ground:s=!1,water:r=!1,neck:o=null,paint:l=!1,round:a=l,backdrop:c=!1,up:p=!1,haze:m=.3,tracks:u=!1,foam:g=!1,melt:v=!1,baked:w=!1,stiff:d=!1,snowy:h=!1}={}){let b=new ri({vertexShader:GS,fragmentShader:qS,defines:{},uniforms:{...mt,uTint:{value:new le(...i)},uLump:{value:e},uFreq:{value:t},uGlow:{value:n},uHaze:{value:m}}});return(s||r)&&(b.defines.GROUND=1),r&&(b.defines.WATER=1),o&&(b.defines.NECK=1,b.uniforms.uP={value:o}),l&&(b.defines.PAINT=1,b.uniforms.uKind={value:0}),a&&(b.defines.ROUND=1),c&&(b.defines.BACKDROP=1),p&&(b.defines.UP=1),u&&(b.defines.TRACKS=1),g&&(b.defines.FOAM=1),w&&(b.defines.BAKED=1),d&&(b.defines.STIFF=1),h&&(b.defines.SNOWY=1),v&&(b.defines.MELT=1,b.uniforms.uMelt={value:1}),b}function En(i,e=.62,t=!1){return new ri({defines:t?{BAKED:1,STIFF:1}:{},blending:Qu,blendSrc:ql,blendDst:th,blendSrcAlpha:ql,blendDstAlpha:eh,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3,uniforms:{map:{value:i},k:{value:e},uShade:mt.uShade,uDusk:mt.uDusk,uBend:mt.uBend,uHeave:mt.uHeave,uHills:mt.uHills,uMist:mt.uMist},vertexShader:`varying vec3 vT; ${Qh} ${Cg}
    void main(){ mat4 m = modelMatrix;
      #ifdef USE_INSTANCING
        m = m * instanceMatrix;
      #endif
      vec4 w = m * vec4(position,1.0); float edge = sqrt(max(cameraPosition.y, 1.0) / max(uBend, 1e-5) + 625.0); vT = vec3(uv, 1.0 - smoothstep(0.7, 0.97, length(cameraPosition.xz - w.xz) / edge)); vT.z *= 1.0 - murk(distance(cameraPosition, w.xyz)); w.xyz = bend(w.xyz); if (uHills.x > 0.5) { vec3 c = cameraPosition - w.xyz; float l = length(c); w.xyz += c * min(0.5, (0.25 + 0.035 * l) / l); } /* among hills a shadow can be hidden behind one, so its depth counts, but it's held a little towards you, clear of the grass */ gl_Position = projectionMatrix * viewMatrix * w; }`,fragmentShader:"uniform sampler2D map; uniform float k, uShade; uniform vec3 uDusk; varying vec3 vT; void main(){ gl_FragColor = vec4(mix(vec3(1.0), uDusk, texture2D(map, vT.xy).r * k * uShade * vT.z), 1.0); }"})}function Pg(){let i=new at(new kl(1,48,20,0,Math.PI*2,0,Math.PI*.6),new ri({side:wi,depthWrite:!1,uniforms:{uSoft:mt.uSoft,uSunDir:mt.uSunDir,uFogC:mt.uFogC,uStorm:mt.uStorm,uFlash:mt.uFlash,uMist:mt.uMist,uSky:mt.uSky,uMoon:mt.uMoon},vertexShader:`varying vec3 vD; varying vec2 vT; void main(){ vD = position; float across = atan(position.x, abs(position.z) + 1e-4); vT = vec2(across * 0.55 + position.y * 0.5, position.y * 1.35 + 0.42); // mirrored behind you, so there's no join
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
      }`}));return i.frustumCulled=!1,i.renderOrder=-10,i}function ed(i){let e=new Uint32Array(i,0,1)[0],t=JSON.parse(new TextDecoder().decode(new Uint8Array(i,4,e))),n=4+e,s={};for(let r in t){let o=t[r],l=new Int16Array(i,n+o.p,o.n*4),a=new Float32Array(o.n*3),c=o.s/32767;for(let p=0;p<o.n;p++)a[p*3]=l[p*4]*c,a[p*3+1]=l[p*4+1]*c,a[p*3+2]=l[p*4+2]*c;s[r]={n:o.n,pos:a,nrm:new Int8Array(i,n+o.r,o.n*4),col:new Uint8Array(i,n+o.c,o.n*4),idx:new Uint16Array(i,n+o.i,o.t)}}return s}function Et(i){let e=new $n;return e.setAttribute("position",new An(i.pos,3)),e.setAttribute("nrm",new An(i.nrm,4,!0)),e.setAttribute("col",new An(i.col,4,!0)),e.setIndex(new An(i.idx,1)),e.computeBoundingSphere(),e}function On(i){let e=0,t=0;for(let o of i)e+=o.m.n,t+=o.m.idx.length;let n={n:e,pos:new Float32Array(e*3),nrm:new Int8Array(e*4),col:new Uint8Array(e*4),idx:e>65535?new Uint32Array(t):new Uint16Array(t)},s=0,r=0;for(let{m:o,x:l=0,y:a=0,z:c=0,s:p=1,r:m=0,tint:u=1}of i){let g=Math.cos(m)*p,v=Math.sin(m)*p,w=Math.cos(m),d=Math.sin(m);for(let h=0;h<o.n;h++){let b=s+h,M=o.pos[h*3],_=o.pos[h*3+2],E=o.nrm[h*4],S=o.nrm[h*4+2];n.pos[b*3]=M*g+_*v+l,n.pos[b*3+1]=o.pos[h*3+1]*p+a,n.pos[b*3+2]=_*g-M*v+c,n.nrm[b*4]=E*w+S*d,n.nrm[b*4+1]=o.nrm[h*4+1],n.nrm[b*4+2]=S*w-E*d,n.nrm[b*4+3]=o.nrm[h*4+3];for(let f=0;f<3;f++)n.col[b*4+f]=Math.min(255,o.col[h*4+f]*u);n.col[b*4+3]=o.col[h*4+3]}for(let h=0;h<o.idx.length;h++)n.idx[r+h]=o.idx[h]+s;s+=o.n,r+=o.idx.length}return n}var Jt=480,pt=60,yn=4.7,Ji=450,Dg=8,Oo=205,to=275,hs=160,Lg=(i,e)=>(i=(i%Jt+Jt)%Jt,Math.abs(i-Ji)<17||Math.abs(i-Oo)<17&&Math.abs(e)<24||Math.abs(i-to)<14&&e>2&&e<15||Math.abs(i-hs)<14&&Math.abs(e)<9),Cr=Math.PI*2/Jt,Ng=[[[15,1,0],[6,3,1]],[[9,2,.6],[4.5,3,2.4]],[[12,2,.5236],[4,5,.5236]],$i],[Qr,eo]=Ng[0],Ns=i=>{[Qr,eo]=Ng[i]},nn=i=>Qr[0]*Math.sin(Qr[1]*Cr*i+Qr[2])+eo[0]*Math.sin(eo[1]*Cr*i+eo[2])+(ft.m?ft.m*Pn(i+ft.shift):0),Gi=i=>Qr[0]*Qr[1]*Cr*Math.cos(Qr[1]*Cr*i+Qr[2])+eo[0]*eo[1]*Cr*Math.cos(eo[1]*Cr*i+eo[2])+(ft.m?ft.m*(Pn(i+ft.shift+.5)-Pn(i+ft.shift-.5)):0),mi=i=>()=>(i=i*16807%2147483647,i/2147483647),Za=(i,e)=>.22*Math.sin(Cr*17*i+e)+.14*Math.sin(Cr*41*i+e*2.3)+.075*Math.sin(Cr*97*i+e*5.1),mn=i=>[1,3,5].map(e=>parseInt(i.slice(e,e+2),16)),yp=mn("#ff9d5c"),Ug=mn("#c45f40"),XS=mn("#ad4f36"),YS=mn("#db7a50"),$S=[yp,Ug,XS,YS],vp=([i,e,t,n])=>[[-yn-.16,0,.15,i,1],[-yn-.03,.02,1.1,i,1],[-yn,.05,1.5,n,1],[-yn+.14,.13,.55,n,1],[-yn+.36,.15,-.1,e,1],[-yn+.68,.07,-.32,e,1],[-yn+1.15,0,-.04,e,1],[-1.62,.02,.1,e],[-1.42,.02,-.55,e,0,.3],[-1.28,0,-.2,t,0,1],[-.68,0,.2,t,0,1],[-.54,.02,.55,e,0,.3],[-.34,.02,-.1,e],[.34,.02,.1,e],[.54,.02,-.55,e,0,.3],[.68,0,-.2,t,0,1],[1.28,0,.2,t,0,1],[1.42,.02,.55,e,0,.3],[1.62,.02,-.1,e],[yn-1.15,0,.04,e,2],[yn-.68,.07,.32,e,2],[yn-.36,.15,.1,e,2],[yn-.14,.13,-.55,n,2],[yn,.05,-1.5,n,2],[yn+.03,.02,-1.1,i,2],[yn+.16,0,-.15,i,2]];function dc(i,e,t=$S,n=!0,s=[75,52,32,14]){let r=t[0],o=[...s.map(g=>[-g,0,0,r]),...vp(t),...s.slice().reverse().map(g=>[g,0,0,r])],l=(e+1)*o.length,a=new Float32Array(l*3),c=new Int8Array(l*4),p=new Uint8Array(l*4),m=[],u=0;for(let g=0;g<=e;g++)for(let v=0;v<o.length;v++,u++){let w=i*pt+g/e*pt,[d,h,b,M,_,E=0]=o[v],S=n?Math.min(1,Math.max(0,(Math.abs((w%Jt+Jt)%Jt-Ji)-9.6)/3)):1,f=h*S,T=b*S;a.set([nn(w)+d+(_?Za(w,_):0),f,-g/e*pt],u*3);let C=Math.hypot(T,1);if(c.set([-T/C*127,127/C,0,127-32*E],u*4),p.set([M[0],M[1],M[2],255],u*4),g<e&&v<o.length-1){let P=u,V=u+o.length;m.push(P,P+1,V,V,P+1,V+1)}}return{n:l,pos:a,nrm:c,col:p,idx:new Uint16Array(m)}}function fc(){let n=Jt/.25,s=new Uint8Array(93*n),r=(o,l)=>l<-46||l>46?0:s[(o%n+n)%n*93+l+46];return{press(o,l){let a=o.attributes.position.array,c=o.index.array;for(let p=0;p<c.length;p+=3){let m=c[p]*3,u=c[p+1]*3,g=c[p+2]*3,v=a[m+1],w=a[u+1],d=a[g+1];if(Math.max(v,w,d)<.012)continue;let h=a[m],b=a[u],M=a[g],_=-a[m+2],E=-a[u+2],S=-a[g+2],f=(E-S)*(h-M)+(M-b)*(_-S);if(!(Math.abs(f)<1e-9))for(let T=Math.ceil(Math.min(_,E,S)/.25);T<=Math.max(_,E,S)/.25;T++){let C=T*.25,P=nn(l*pt+C);for(let V=Math.max(-46,Math.ceil((Math.min(h,b,M)-P)/.25));V<=Math.min(46,(Math.max(h,b,M)-P)/.25);V++){let $=P+V*.25,O=((E-S)*($-M)+(M-b)*(C-S))/f,q=((S-_)*($-M)+(h-M)*(C-S))/f;if(O<-.001||q<-.001||O+q>1.001)continue;let F=Math.round((O*v+q*w+(1-O-q)*d)*500),z=((T+l*pt/.25)%n+n)%n*93+V+46;F>s[z]&&(s[z]=Math.min(255,F))}}}},at(o,l){let a=o/.25,c=l/.25,p=Math.floor(a),m=Math.floor(c),u=a-p,g=c-m;return((r(p,m)*(1-g)+r(p,m+1)*g)*(1-u)+(r(p+1,m)*(1-g)+r(p+1,m+1)*g)*u)/500}}}var mp=i=>Ji+6*Math.sin(i*.03)*Math.min(1,Math.abs(i)/14),gp=i=>Dg+1.4*Math.sin(i*.06+1)*Math.min(1,Math.abs(i)/10);function JS(i){let e=[230,185,145,115,92,75,60,52,45,39,34,29,25,21,18,15,12.5,10,8,6,yn+.01,yn,3,1.5],t=[...e.map(d=>-d),0,...e.slice().reverse()],n=mn("#c98350"),s=mn("#9c4a30"),r=mn("#3f9fd8"),o=mn("#2f86c6"),l=mp,a=gp,c=[],p=[],m=[],u=[],g=(d,h,b,M,_)=>{let E=Math.abs(h)<yn+.1&&Math.abs(h)>yn-.1;c.push(nn(d)+h+(E?Za(d,h<0?1:2):0),b,-(d-420));let S=Math.hypot(1,M);p.push(0,127/S,M/S*127,127),m.push(..._,255)},v=d=>{let h=c.length/3;d.forEach((b,M)=>t.forEach((_,E)=>{if(b(_),M&&E){let S=h+M*t.length+E,f=S-t.length,T=c[S*3+2]<c[f*3+2];u.push(...T?[f-1,f,S-1,f,S,S-1]:[f-1,S-1,f,f,S-1,S])}}))},w=d=>Math.abs(d)<=yn;if(i)v([-1,-.6,0,.6,1].map(d=>h=>g(l(h)+d*(a(h)-.1),h,.075,0,Math.abs(d)===1?r:o)));else for(let d of[-1,1])v([[3.6,-.03,0],[2.2,.1,-.1],[1.1,.2,0],[.3,.13,.35],[-.5,-.06,.3]].map(([h,b,M],_)=>E=>g(l(E)+d*(a(E)+h),E,b<0?b:b*(w(E)?.45:1),M*d*(w(E)?.5:1),w(E)?_>2?s:Ug:_>2?n:yp)));return{n:c.length/3,pos:new Float32Array(c),nrm:new Int8Array(p),col:new Uint8Array(m),idx:new Uint16Array(u)}}function xp(i,e,t,n,s,r){let o=(t+1)*n,l={n:o,pos:new Float32Array(o*3),nrm:new Int8Array(o*4),col:new Uint8Array(o*4),idx:new Uint16Array(t*(n-1)*6)},a=mn(s),c=mn(r),p=(m,u)=>{let g=Math.min(1,Math.max(0,m/t)),v=i(g),w=i(Math.min(1,g+.01)),d=i(Math.max(0,g-.01)),h=w[0]-d[0],b=w[1]-d[1],M=Math.hypot(h,b)||1,_=-.25+u/(n-1)*(Math.PI+.5),E=e(g,_);return[v[0]-b/M*Math.cos(_)*E,Math.sin(_)*E*.82,v[1]+h/M*Math.cos(_)*E]};for(let m=0,u=0,g=0;m<=t;m++)for(let v=0;v<n;v++,u++){let w=p(m,v),d=p(Math.max(0,m-.3),v),h=p(Math.min(t,m+.3),v),b=p(m,v-.3),M=p(m,v+.3),_=h.map((C,P)=>C-d[P]),E=M.map((C,P)=>C-b[P]),S=[_[1]*E[2]-_[2]*E[1],_[2]*E[0]-_[0]*E[2],_[0]*E[1]-_[1]*E[0]],f=Math.hypot(...S)||1;S=S.map(C=>C/f),S[1]<0&&v>0&&v<n-1&&(S=S.map(C=>-C));let T=Math.min(1,Math.max(0,1.15-w[1]/(e(.5,1.5)*.6)));l.pos.set(w,u*3),l.nrm.set([S[0]*127,S[1]*127,S[2]*127,127-T*45],u*4),l.col.set([...a.map((C,P)=>C+(c[P]-C)*T),255-T*105],u*4),m&&v&&(l.idx.set([u-n-1,u-1,u-n,u-n,u-1,u],g),g+=6)}return l}function ZS(){let i=mi(77),e=[];for(let t=0;t<4;t++)for(let n=-64+i()*5;n<64;n+=6.4+i()*3.6){let s=mp(n)+((t-1.5)/1.9+(i()-.5)*.12)*(gp(n)-.6),r=1.5+i()*1.5,o=i()*9,l=(i()-.5)*.22,a=.2+i()*.1,c=Math.abs(n)<36,p=m=>.3*Math.sin((m*2-1)*2.4+o);for(let m of[0,1]){let u=r*(m?.78:1),g=m?-.3-a*.5:0;e.push({m:xp(v=>[-Math.cos(v*Math.PI)*u+g*.7,p(.5-.5*Math.cos(v*Math.PI))+g],(v,w)=>a*(m?1.05:1)*Math.sqrt(Math.sin(v*Math.PI))*(1-.25*Math.cos(v*Math.PI)**2)*(1+.13*Math.sin(v*9+o)+.08*Math.sin(v*17+w*2+o))+.004,c?11:7,c?6:5,m?"#4fa3d8":"#a3d3ea","#2f7fbd"),x:nn(s)+n,y:.075,z:-(s-420),r:l})}}for(let t of[-1,1])e.push({m:xp(n=>{let s=-66+n*132,r=mp(s)+t*(gp(s)+.04+.07*Math.sin(s*1.7+t));return[nn(r)+s,-(r-420)]},(n,s)=>{let r=-66+n*132;return .25*(1+.16*Math.sin(r*2.1+t)+.12*Math.sin(r*3.3+t*2+s)+.06*Math.sin(r*.7))*Math.min(1,(66.3-Math.abs(r))/6)},180,5,"#9fd0e8","#4a92c4"),y:.045});return On(e)}function KS(){let i=[];for(let e of[-1,1])for(let t of[-1,1]){let n=Dg+.35,s=15,r=xp(o=>{let l=Ji+t*jS(n,s,o);return[nn(l)+e*(yn-.3)+Za(l,e<0?1:2),-(l-420)]},o=>.36*Math.min(1,o*7+.35,(1-o)*2.2+.1)*(1+.07*Math.sin(o*11+e+t)),18,7,"#cd6847","#c86244");for(let o=3;o<r.nrm.length;o+=4)r.nrm[o]=127,r.col[o]=255;i.push({m:r,y:-.13})}return i}var jS=(i,e,t)=>i+(e-i)*t;function sr(i,e,t,n=e){let s=mi(i*7919+13),r=[2,3,5].map(v=>[v,s()*6.283,.13/Math.sqrt(v)*(.6+.8*s())]),o=18,l=[[1,-.02,1.4],[.975,.7,.8],[.9,1,.08]],a=[],c=[],p=[],m=[];l.forEach(([v,w,d],h)=>{for(let b=0;b<=o;b++){let M=b/o*Math.PI*2,_=v*r.reduce((S,[f,T,C])=>S+C*Math.sin(f*M+T),1),E=Math.hypot(1,d);if(a.push(Math.cos(M)*_,w*t,Math.sin(M)*_*.8),c.push(Math.cos(M)*d/E*127,127/E,Math.sin(M)*d/E*127,127),p.push(...h<2?n:e,h?255:190),h&&b<o){let S=h*(o+1)+b,f=S-o-1;m.push(f,S,f+1,f+1,S,S+1)}}});let u=a.length/3,g=(l.length-1)*(o+1);a.push(0,t*.92,0),c.push(0,127,0,127),p.push(...e,255);for(let v=0;v<o;v++)m.push(g+v,u,g+v+1);return{n:u+1,pos:new Float32Array(a),nrm:new Int8Array(c),col:new Uint8Array(p),idx:new Uint16Array(m)}}function _p(i,e,t=Er,n=1){if(n>1)return QS(i,e,t,n);let s=i.length,r=new Float32Array(s*12),o=new Float32Array(s*8),l=new Uint16Array(s*6);i.forEach(({name:c,x:p,z:m,s:u},g)=>{let v=t[c]*u,w=e.indexOf(c),d=w%4/4,h=1-(w>>2)/4;[[-1,-1],[1,-1],[1,1],[-1,1]].forEach(([b,M],_)=>{r.set([p+b*v,.02,m+M*v],(g*4+_)*3),o.set([d+(b+1)/8,h-(M+1)/8],(g*4+_)*2)}),l.set([0,2,1,0,3,2].map(b=>b+g*4),g*6)});let a=new $n;return a.setAttribute("position",new An(r,3)),a.setAttribute("uv",new An(o,2)),a.setIndex(new An(l,1)),a.computeBoundingSphere(),a}function QS(i,e,t,n){let s=[],r=[],o=[];for(let{name:a,x:c,z:p,s:m}of i){let u=t[a]*m,g=e.indexOf(a),v=s.length/3,w=u>4?n:1;for(let d=0;d<=w;d++)for(let h=0;h<=w;h++){let b=h/w*2-1,M=d/w*2-1;if(s.push(c+b*u,.02,p+M*u),r.push(g%4/4+(b+1)/8,1-(g>>2)/4-(M+1)/8),h<w&&d<w){let _=v+d*(w+1)+h,E=_+w+1;o.push(_,E,_+1,_+1,E,E+1)}}}let l=new $n;return l.setAttribute("position",new An(new Float32Array(s),3)),l.setAttribute("uv",new An(new Float32Array(r),2)),l.setIndex(s.length/3>65535?new An(new Uint32Array(o),1):new An(new Uint16Array(o),1)),l.computeBoundingSphere(),l}function Bo(i,e){let n=[],s=[],r=[],o=[],l=[30,50,70,90,110,130,155,190,240,320];l.forEach((c,p)=>{for(let m=0;m<=40;m++){let u=m/40*Math.PI*2;if(n.push(Math.sin(u)*c,-.3,-Math.cos(u)*c),s.push(0,127,0,127),r.push(...i,255),p<l.length-1&&m<40){let g=p*41+m,v=g+40+1;o.push(g,g+1,v,v,g+1,v+1)}}});let a=new at(Et({pos:new Float32Array(n),nrm:new Int8Array(s),col:new Uint8Array(r),idx:new Uint16Array(o)}),e);return a.frustumCulled=!1,a.renderOrder=-8,a}function Fg(i,e,t){let n=fc(),s={ground:tt({ground:!0,lump:.5}),floor:tt({ground:!0,tracks:!0,lump:.5}),dunes:tt({round:!0,lump:.55,freq:.085}),stuff:tt({lump:.5,freq:.24}),back:tt({backdrop:!0,round:!0,lump:.6,freq:.014,haze:.06}),foam:tt({foam:!0,round:!0,lump:.6,freq:.3}),shade:En(t,.6)};s.shade.depthTest=!1,s.dunes.uniforms.uTint=s.floor.uniforms.uTint=s.ground.uniforms.uTint;let r=new vt;i.add(r);let o=tt({water:!0,lump:.5}),l=tt({ground:!0,lump:.4}),a=Object.keys(Er),c=[],p=[],m=null,u=mn("#3f97cc"),g=mn("#7cc3e6");for(let S=0;S<Jt/pt;S++){let f=mi(1e3+S*77),T=[],C=[],P=[],V=[],$=[],O=mi(500+S*131),q=(K,pe,j,G,ue,ce,Re=.25)=>{for(let Q=0;Q<12;Q++){let Se=f()*pt,ye=S*pt+Se,re=pe*(j+(G-j)*Math.pow(f(),1.4)),Ne=ue+(ce-ue)*f(),Be=nn(ye)+re,x=-Se,Bt=(K.startsWith("gum")?5.5:1.6)*Ne;if(!(Lg(ye,re)||Math.abs(re)-Math.abs(Gi(ye))*2<j-.5||T.some(wt=>Math.hypot(wt.x-Be,wt.z-x)<Bt+wt.room))){T.push({n:K,x:Be,z:x,s:Ne,r:(f()-.5)*Re*2,tint:.94+f()*.1,room:Bt*.6}),Er[K]&&C.push({name:K,x:Be,z:x,s:Ne});return}}},F=()=>f()<.5?-1:1,z=K=>K[Math.floor(f()*K.length)];for(let K of[-1,1])if(O()<.75){let pe=O()*pt,j=S*pt+pe,G=K*(34+O()*22),ue=.8+O()*.6;if(Math.abs((j%Jt+Jt)%Jt-Ji)<32)continue;let ce=nn(j)+G;T.push({x:ce,z:-pe,room:11*ue}),V.push({x:ce,z:-pe,s:ue,r:(O()-.5)*.9}),C.push({name:"dune",x:ce,z:-pe,s:ue})}for(let K=0;K<13;K++){let pe=O()*pt,j=S*pt+pe,G=1.6+O()*O()*5,ue=O()<.5?-1:1,ce=ue*(yn+3.6+G*1.3+O()*34);if(Math.abs((j%Jt+Jt)%Jt-Ji)<14+G*1.3||Math.abs(ce)-Math.abs(Gi(j))*G<yn+G*1.3)continue;let Re=[[238,124,68],[255,184,122],[226,112,62],[255,172,104]][Math.floor(O()*4)];P.push({m:sr(S*20+K,Re,.15/G),x:nn(j)+ce,z:-pe,s:G,r:O()*6})}for(let K=0;K<5;K++){let pe=(K+.2+O()*.6)*pt/5,j=S*pt+pe,G=.7+O()*.9,ue=(O()-.5)*2*(K%2?9:3.6);Lg(j,ue)||($.push({m:sr(S*9+K+700,u,.06/G,g),x:nn(j)+ue,z:-pe,s:G,r:O()*6,y:.012}),p.push({s:j,o:ue,r:G}))}for(let K=0;K<6;K++)q(z(["gum1","gum2","gum3"]),K%2?1:-1,12,52,.85,1.2);for(let K=0;K<13;K++)q("spinifex",F(),11,34,.8,1.45,3);for(let K=0;K<4;K++)q(z(["rock1","rock2"]),K%2?1:-1,12.8,28,.7,1.7);q("mound",F(),13,26,.9,1.3);for(let K=0;K<26;K++){let pe=f()*pt,j=S*pt+pe,G=F(),ue=G*(yn+.5+f()*f()*6.5),ce=.12+f()*.24,Re=f()<.5?[205,98,62]:[240,188,138];Math.abs(j-Ji)<13||T.push({n:"crumb",c:Re,x:nn(j)+ue,y:ce*.25,z:-pe,s:ce,r:f()*6,room:0})}let W=new vt,X=["","Far"].map(K=>{let pe=new vt,j=new at(Et(On([{m:dc(S,K?24:60)},...P,...S===Math.floor(Ji/pt)?KS():[]])),s.floor);if(j.renderOrder=-7,K||n.press(j.geometry,S),pe.add(j,new at(Et(On(T.filter(G=>G.n).map(({n:G,c:ue,...ce})=>{let Re=e[G+K];return{...ce,m:ue?{...Re,col:Re.col.map((Q,Se)=>(Se&3)===3?Q:ue[Se&3])}:Re}}))),s.stuff)),V.length){let G=new at(Et(On(V.map(ue=>({...ue,m:e["dune"+K]})))),s.dunes);G.renderOrder=-1,pe.add(G)}return W.add(pe),pe}),B=new at(_p(C,a),s.shade);if(B.renderOrder=-4,W.add(B),S===Math.floor(Ji/pt)&&(m=new at(Et(ZS()),s.foam),m.frustumCulled=!1,W.add(m)),S===Math.floor(Ji/pt))for(let K of[!1,!0]){let pe=new at(Et(JS(K)),K?o:s.ground);pe.renderOrder=K?-5:-6,W.add(pe)}let U=new at(Et(On($)),l);U.renderOrder=-5,U.visible=!1,W.add(U),r.add(W),c.push({g:W,detail:X,pool:U})}let v=mi(5),w=[];[[-.75,1,1],[-.2,2,.9],[.3,1,1.25],[.62,2,1.25],[1.25,1,.9],[1.9,2,1.1],[2.5,1,1.05],[3.1,2,1],[3.7,1,1.1],[4.35,2,1.2],[4.95,1,.8]].forEach(([S,f,T])=>w.push({m:e["hill"+f],x:Math.sin(S)*265,z:-Math.cos(S)*265,y:5,s:T,r:-S}));let d=new vt;for(let S of w){let f=new at(Et(On([S])),s.back);f.renderOrder=-9,d.add(f)}let h=[];for(let S=0;S<11;S++){let f=S/11*6.283+v()*.3-.2,T=(S%3?30:48)+v()*20;h.push({m:e[S%2?"cloud1":"cloud2"],x:Math.sin(f)*270,y:T,z:-Math.cos(f)*270,s:1.5+v()*1,r:-f})}let b=new at(Et(On(h)),tt({backdrop:!0,up:!0,round:!0,lump:.7,freq:.05,haze:.05,glow:.1}));b.frustumCulled=!1;let M=Bo(yp,s.ground),_=!1,E=!1;return b.renderOrder=-9,r.add(d,b,M),{root:r,ground:s.ground,clouds:b.material,pools:p,under:n,foggy(S){E=S,d.visible=b.visible=!S},rainy(S){for(let f of c)f.pool.visible=_||S},update(S,f,T,C=!1,P=!1){let V=C?380:130,$=C?-240:-pt-40,O=C?-360:-pt-18;for(let F=0;F<c.length;F++){let z=P?S-(F+1)*pt:F*pt-S;z-=Math.floor((z+V)/Jt)*Jt;let W=c[F],X=z>62||z<$;W.g.position.z=P?z+pt-S:-(S+z),W.g.visible=_||(E?z<Fo+8&&z>O:z<300&&z>O),W.detail[0].visible=_||!X,W.detail[1].visible=_||X}let q=m.parent.position.z-f.z;m.visible=_||(C||P?q>-62&&q<220:q>-220&&q<62),d.position.set(f.x*.85,0,f.z),M.position.set(f.x,0,f.z),b.position.copy(d.position),b.rotation.y=T*.002},showAll(S){_=S,S&&(d.visible=b.visible=!0);for(let f of c)f.pool.visible=S;for(let f of c)f.g.traverse(T=>{T.frustumCulled=!S})}}}var{sin:pc,cos:mc,abs:Zi,min:zg,max:eM,floor:td,PI:bp,hypot:Og}=Math,tM=(i,e,t)=>eM(e,zg(t,i)),Hg=mn("#8cc04c"),nM=[Hg,mn("#a86d47"),mn("#93593a"),mn("#c18a5c")],Vg=[[120,178,66],[160,207,92],[110,168,62],[172,214,104]],ko=[{at:120,side:1},{at:475,side:-1},{at:860,side:1}],zo=[{at:370,dir:1},{at:590,dir:-1},{at:950,dir:1}],gc=(i,e)=>{let t=Zi(((i-e)%Jt+Jt)%Jt);return Math.min(t,Jt-t)},Bg=(i,e)=>gc(i,Oo)<17&&Zi(e)<24||gc(i,to)<14&&e>2&&e<15||gc(i,hs)<14&&Zi(e)<9||zo.some(t=>gc(i,t.at)<5&&Zi(e)<19)||ko.some(t=>gc(i,t.at)<7&&Zi(e)<14),ds=(i,e,t)=>{let n=mn(ir[e]),s=mn(t),r=i.col.slice();for(let o=0;o<r.length;o+=4)Zi(r[o]-n[0])+Zi(r[o+1]-n[1])+Zi(r[o+2]-n[2])<24&&(r[o]=s[0],r[o+1]=s[1],r[o+2]=s[2]);return{...i,col:r}},iM="#f37fb4",sM="#a67be2",rM="#5ea9ee",oM=24,aM={bloom:["petal",iM,sM,rM,"#ff9d4d"],tulip:["tulip","#ea4a5e","#ffca3c","#f58cc2","#8f6fe0"],toadstool:["toad","#e2382d","#9b62d2","#f08a3c"],daisy:["petalWhite","#fbf3e8","#ffd9ea"]},kg=(i,e)=>({...i,col:i.col.map((t,n)=>(n&3)===3?t:e[n&3])});function Sp(i,{k:e,under:t,mats:n,models:s,kinds:r,shadows:o,blue:l,items:a,dark:c,pads:p,humps:m=[],wet:u,ground:g,cut:v}){let w=new vt,d=["","Far","Dot"].map(_=>{let E=_&&"Far",S=new vt,f=new at(Et(On([{m:g(_?24:60)},...typeof p=="function"?p(_):p])),n.floor);if(f.renderOrder=-7,_||t.press(f.geometry,e),S.add(f),m.length){let T=new at(Et(On(m.map(C=>({...C,m:kg(s["dune"+E],Vg[1])})))),n.dunes);T.renderOrder=-1,S.add(T)}return w.add(S),S}),h=[0,1].map(_=>["","Far","Dot"].map(E=>{let S=new at(Et(On(a.filter(f=>f.n&&-f.z>=pt/2==!!_).map(({n:f,c:T,v:C,away:P,...V})=>({...V,m:T?kg(s[f+(E&&"Far")],T):r[f+(E||(P?"Far":""))][C]})))),n.stuff);return w.add(S),S})),b=new at(_p(c,Object.keys(o),o,v),n.shade);b.renderOrder=-4,w.add(b);let M=new at(Et(On(u)),l);return M.renderOrder=-5,M.visible=!1,w.add(M),i.add(w),{g:w,detail:d,halves:h,pool:M}}function Wg(i,e,t){Ns(1);let n=fc(),s=new vt;i.add(s);let r={ground:tt({ground:!0,lump:.5}),floor:tt({ground:!0,tracks:!0,lump:.5}),dunes:tt({round:!0,lump:.55,freq:.085}),stuff:tt({lump:.5,freq:.24}),back:tt({backdrop:!0,lump:.6,freq:.02,haze:.1}),shade:En(t,.6),melt:[0,1,2,3].map(()=>tt({lump:.5,freq:.24,melt:!0}))};r.shade.depthTest=!1,r.dunes.uniforms.uTint=r.floor.uniforms.uTint=r.ground.uniforms.uTint;let o=tt({ground:!0,lump:.4}),l=[],a=[],c=mn("#3f97cc"),p=mn("#7cc3e6"),m={};for(let _ of["daisy","bloom","tulip","wattle","brush","toadstool","tuft","clover","ladybird","can"])for(let E of["","Far","Dot"]){let S=aM[_];m[_+E]=S?S.slice(1).map(f=>ds(e[_+E],S[0],f)):[e[_+E]]}for(let _=0;_<Jt/pt;_++){let E=mi(3100+_*91),S=mi(900+_*137),f=[],T=[],C=[],P=[],V=[],$=()=>E()<.5?-1:1,O=(F,z,W,X,B,U,K,pe)=>{for(let j=0;j<14;j++){let G=E()*pt,ue=_*pt+G,ce=z*(W+(X-W)*Math.pow(E(),1.35)),Re=B+(U-B)*E(),Q=nn(ue)+ce,Se=-G,ye=K*Re;if(!(Bg(ue,ce)||Zi(ce)-Zi(Gi(ue))*2<W-.5||f.some(re=>Og(re.x-Q,re.z-Se)<ye+re.room))){f.push({n:F,away:Zi(ce)>oM,v:td(E()*m[F].length),x:Q,z:Se,s:Re,r:pe===void 0?E()*6.28:(E()-.5)*pe+(E()<.3?bp:0),tint:.95+E()*.08,room:ye*.6}),T.push({name:F,x:Q,z:Se,s:Re});return}}};if(_===5){let F=_*pt+26,z=-23,W=nn(F)+z;f.push({n:"can",v:0,x:W,z:-26,s:1.5,r:.5,tint:1,room:8}),T.push({name:"can",x:W,z:-26,s:1.5})}for(let F of[-1,1])if(S()<.8){let z=S()*pt,W=_*pt+z,X=F*(36+S()*22),B=.8+S()*.6,U=nn(W)+X;if(f.some(K=>Og(K.x-U,K.z+z)<18))continue;P.push({x:U,z:-z,s:B,r:(S()-.5)*.9,tint:.97+S()*.06}),f.push({x:U,z:-z,room:10*B})}for(let F=0;F<13;F++){let z=S()*pt,W=_*pt+z,X=1.6+S()*S()*5,B=(S()<.5?-1:1)*(yn+3.6+X*1.3+S()*34);Zi(B)-Zi(Gi(W))*X<yn+X*1.3||C.push({m:sr(_*20+F+400,Vg[td(S()*4)],.15/X),x:nn(W)+B,z:-z,s:X,r:S()*6})}for(let F=0;F<5;F++){let z=(F+.2+S()*.6)*pt/5,W=_*pt+z,X=.7+S()*.9,B=(S()-.5)*2*(F%2?9:3.6);Bg(W,B)||(V.push({m:sr(_*9+F+900,c,.06/X,p),x:nn(W)+B,z:-z,s:X,r:S()*6,y:.012}),a.push({s:W,o:B,r:X}))}let q=["daisy","bloom","tulip","bloom","wattle","daisy","brush","tulip"];for(let F=0;F<14;F++)O(q[(F*3+_)%8],F%2?1:-1,F<9?12:24,F<9?24:56,.88,1.2,F<9?2.9:3.6,1);for(let F=0;F<2;F++)O("toadstool",F%2?1:-1,13.5,30,.6,1.25,3);for(let F=0;F<8;F++)O("tuft",$(),12.2,38,.8,1.4,1.5);for(let F=0;F<5;F++)O("clover",$(),11.5,24,.75,1.25,1.4,1.4);_%2&&O("ladybird",$(),12,15.5,1.1,1.5,1.4);for(let F=0;F<16;F++){let z=E()*pt,W=_*pt+z,X=$()*(yn+.5+E()*E()*5.5),B=.14+E()*.26;f.push({n:"crumb",c:[[214,200,184],[186,170,160],[236,222,200]][td(E()*3)],x:nn(W)+X,y:B*.25,z:-z,s:B,r:E()*6,room:0})}l.push(Sp(s,{k:_,under:n,mats:r,models:e,kinds:m,shadows:Zh,blue:o,items:f,dark:T,pads:C,humps:P,wet:V,ground:F=>dc(_,F,nM,!1)}))}Ns(0);let u=mi(8),g=new vt,v=18,w=2*bp,d=(_,E,S)=>{let f=[],T=[],C=[],P=[];for(let O=0;O<=4;O++){let q=_+(E-_)*O/4;[[S-2,.2],[S-1.4,0],[S+1.4,0],[S+2,-.6]].forEach(([F,z],W)=>{if(f.push(pc(q)*268,F,-mc(q)*268),T.push(-pc(q)*120,-z*127,mc(q)*120,90),C.push(248,239,225,W?235:190),O&&W){let X=O*4+W,B=X-4;P.push(B-1,X-1,B,B,X-1,X)}})}return{n:f.length/3,pos:new Float32Array(f),nrm:new Int8Array(T),col:new Uint8Array(C),idx:new Uint16Array(P)}};for(let _=0;_<v;_++){let E=w/v,S=-E/2,f=E/2,T=[{m:d(S,f,13)},{m:d(S,f,27)}];for(let P=0;P<6;P++){let V=S+(P+.5)/6*(f-S);T.push({m:e.picket,x:pc(V)*266,z:-mc(V)*266,y:-4+u()*1.2,s:1.95+u()*.1,r:-V+(u()-.5)*.06})}for(let P=0;P<2;P++){let V=S+(P+.5)/2*(f-S),$=238+P%2*11,O=1.85+u()*.45;T.push({m:e.hedge,x:pc(V)*$,z:-mc(V)*$,y:1+u()*2,s:O,r:-V+(u()<.5?bp:0)+(u()-.5)*.12,tint:.92+u()*.1})}let C=new at(Et(On(T)),r.back);C.renderOrder=-9,C.rotation.y=-(_+.5)*E,g.add(C)}let h=[];for(let _=0;_<11;_++){let E=_/11*6.283+u()*.3,S=(_%3?36:54)+u()*20;h.push({m:e[_%2?"cloud1":"cloud2"],x:pc(E)*275,y:S,z:-mc(E)*275,s:1.5+u()*1,r:-E})}let b=new at(Et(On(h)),tt({backdrop:!0,up:!0,round:!0,lump:.7,freq:.05,haze:.05,glow:.12}));b.frustumCulled=!1,b.renderOrder=-8.9;let M=Bo(Hg,r.ground);return s.add(g,b,M),xc({root:s,under:n,mats:r,chunks:l,pools:a,back:g,clouds:b,plain:M})}function xc({root:i,under:e,mats:t,chunks:n,pools:s,back:r,clouds:o,plain:l,at:a=null,aside:c=null,sky:p=null,lod:[m,u,g,v,w]=[54,150,330,-240,-370]}){let d=!1,h=!1,b=.35,M=[null,null];return{root:i,ground:t.ground,clouds:o.material,pools:s,under:e,foggy(_){h=_,r.visible=o.visible=!_,p&&_&&(p.visible=!1)},rainy(_){for(let E of n)E.pool.visible=d||_;p&&(p.visible=d||!_)},update(_,E,S,f=!1,T=!1){let C=f?380:130,P=f?v:-pt-40,V=f?w:-pt-18;for(let $=0;$<n.length;$++){let O=n[$],q=T?_-($+1)*pt:$*pt-_;q-=td((q+C)/Jt)*Jt,a&&(q=a(O,_,T,q));let F=q>140||q<P-60?2:q>50||q<P?1:0;O.g.position.z=T?q+pt-_:-(_+q),O.g.visible=d||(h?q<Fo+8&&q>V:q<g&&q>V),O.detail.forEach((z,W)=>{z.visible=d||W===F}),O.halves.forEach((z,W)=>{let X=q+(T?1-(W&1):W&1)*pt/2,B=c?c(O,W):0,U=X>u-B||X<P-60?2:X>m-B||X<P?1:0,K=X>V+pt/2;if(U!==z.use){let j=zg(U,z.use);z.melt=null,X>0&&Zi(U-z.use)===1&&(M[j]&&(M[j].melt=null),M[j]=z,z.melt={p:j,t:S}),z.use=U}let pe=z.melt?(S-z.melt.t)/b:1;if((d||!(pe>=0&&pe<1))&&(z.melt=null),z.forEach((j,G)=>{j.visible=d||G===U&&K,d||(j.material=t.stuff)}),z.melt){let j=z.melt.p,G=tM(U===j?pe:1-pe,.01,.99);[0,1].forEach(ue=>{let ce=z[j+ue];ce.visible=K,ce.material=t.melt[j*2+ue],ce.material.uniforms.uMelt.value=ue?-G:G})}})}r.position.set(E.x*.85,0,E.z),l.position.x=E.x,l.position.z=E.z,o.position.copy(r.position),o.rotation.y=S*.002,p&&p.position.copy(r.position)},showAll(_){d=_,_&&n[0].halves[0].forEach((E,S)=>{E.material=t.melt[S]}),_&&(r.visible=o.visible=!0),p&&_&&(p.visible=!0);for(let E of n)E.pool.visible=_;for(let E of[...n.map(S=>S.g),r])E.traverse(S=>{S.frustumCulled=!_})}}}var{sin:Ui,cos:no,abs:Ho,max:lM,floor:nd,PI:wp,hypot:Gg}=Math,cM=mn("#4d8a5c"),uM=[cM,mn("#b0705f"),mn("#965a50"),mn("#c98b74")],hM=["#6cab61","#7cb863","#5c9d5d","#8ac26b","#66a874"].map(mn),dM=[75,62,52,44,37,31,25,20,15,10.5],Vo=[{at:120,dir:1},{at:370,dir:-1},{at:590,dir:1},{at:880,dir:-1}],yc=[{at:205},{at:685}],Wo=[{at:450,side:1},{at:812,side:-1},{at:985,side:1}],Ep=13.8,fM=[35,70,104,228,318,408,432],id=(i,e)=>{let t=Ho(((i-e)%Jt+Jt)%Jt);return Math.min(t,Jt-t)},pM=hs+Ep+3,Mp=(i,e)=>id(i,to)<14&&e>2&&e<15||id(i,pM)<25&&Ho(e)<14||Vo.some(t=>id(i,t.at)<6&&Ho(e)<20)||Wo.some(t=>id(i,t.at)<7&&e*t.side>0&&Ho(e)<26),mM={hibiscus:["hib","#ff7fbe","#a77bf2","#62aef8","#ff7fbe"]};function gM(i,e,t,n){let s=mi(i*6151+7),r=[2,3].map(v=>[v,s()*6.283,.05]),o=t>9?[[1,-.02,1.5],[.93,.8,.7]]:[[1,.1,.9]],l=[],a=[],c=[],p=[],m=e.map(v=>v*.86);o.forEach(([v,w,d],h)=>{for(let b=0;b<=t;b++){let M=b/t*wp*2,_=v*(1+.05*no(6*M)+r.reduce((S,[f,T,C])=>S+C*Ui(f*M+T),0)),E=Gg(1,d);if(l.push(no(M)*_,w*n,Ui(M)*_*.87),a.push(no(M)*d/E*127,127/E,Ui(M)*d/E*127,127),c.push(...h||t<10?e:m,h||t<10?255:170),h&&b<t){let S=h*(t+1)+b,f=S-t-1;p.push(f,S,f+1,f+1,S,S+1)}}});let u=l.length/3,g=(o.length-1)*(t+1);l.push(0,n*1.25,0),a.push(0,127,0,127),c.push(...e,255);for(let v=0;v<t;v++)p.push(g+v,u,g+v+1);return{n:u+1,pos:new Float32Array(l),nrm:new Int8Array(a),col:new Uint8Array(c),idx:new Uint16Array(p)}}function qg(i,e,t){Ns(2);let n=fc(),s=new vt;i.add(s);let r={ground:tt({ground:!0,lump:.5}),floor:tt({ground:!0,tracks:!0,lump:.5}),dunes:tt({round:!0,lump:.55,freq:.085}),stuff:tt({lump:.5,freq:.24}),back:tt({backdrop:!0,round:!0,lump:.6,freq:.02,haze:.26}),shade:En(t,.6),melt:[0,1,2,3].map(()=>tt({lump:.5,freq:.24,melt:!0}))};r.shade.depthTest=!1,r.floor.uniforms.uTint=r.ground.uniforms.uTint;let o=tt({ground:!0,lump:.4}),l=[],a=[],c=mn("#3f7fcc"),p=mn("#86a8ea"),m={};for(let M of["fig","fanpalm","treefern","bigleaf","fern","hibiscus","scute","thicket","garland","banana"])for(let _ of["","Far","Dot"]){let E=mM[M];m[M+_]=E?E.slice(1).map(S=>ds(e[M+_],E[0],S)):[e[M+_]]}for(let M of["","Far","Dot"])m["garland"+M]=m["garland"+M].map(_=>{let E=_.nrm.slice();for(let S=3;S<E.length;S+=4)E[S]=-lM(1,E[S]);return{..._,nrm:E}});for(let M=0;M<Jt/pt;M++){let _=mi(5200+M*97),E=mi(1700+M*149),S=[],f=[],T=[],C=()=>_()<.5?-1:1,P=(F,z,W,X,B,U,K,pe)=>{for(let j=0;j<14;j++){let G=_()*pt,ue=M*pt+G,ce=z*(W+(X-W)*Math.pow(_(),1.3)),Re=B+(U-B)*_(),Q=nn(ue)+ce,Se=-G,ye=K*Re;if(!(Mp(ue,ce)||Ho(ce)-Ho(Gi(ue))*2<W-.5||S.some(re=>Gg(re.x-Q,re.z-Se)<ye+re.room))){S.push({n:F,away:Ho(ce)>24,v:nd(_()*m[F].length),x:Q,z:Se,s:Re,r:pe===void 0?_()*6.28:(_()-.5)*pe,tint:.95+_()*.08,room:ye*.6}),f.push({name:F,x:Q,z:Se,s:Re});return}}};for(let F of[-1,1])for(let z=0;z<12;z++){let W=(z+.5+(F>0?.25:-.1))*5,X=M*pt+W,B=F*(11.6+.25*Ui(z*2.1+M)),U=.98+.26*Ui(z*1.9+M*2+F);Mp(X,B)||(S.push({n:"scute",v:0,x:nn(X)+B,z:-W,s:U,r:-Math.atan(Gi(X))+.1*Ui(z*3.3),tint:.96+.06*Ui(z*2.7),room:.7}),f.push({name:"scute",x:nn(X)+B,z:-W,s:U}))}let V=F=>{let z=[],W=F==="Dot"?3:F?4:5,X=F==="Dot"?5:F?6:12;for(let B=0;B<18;B++)for(let U of[-1,1])for(let K=0;K<W;K++){let pe=mi(M*5e3+B*40+K*2+(U>0?1:0)+3),j=(B+.25+K%2*.5)*pt/18,G=M*pt+j,ue=1.72+.2*pe(),ce=U*(7.5+K*3.15+.2*pe());z.push({m:gM(B*31+K*7+M,hM[nd(pe()*5)],X,.17/ue),x:nn(G)+ce,z:-j,s:ue,r:(pe()-.5)*.3})}return z};for(let F=0;F<5;F++){let z=(F+.2+E()*.6)*pt/5,W=M*pt+z,X=.7+E()*.9,B=(E()-.5)*2*3.6;Mp(W,B)||(T.push({m:sr(M*9+F+1100,c,.06/X,p),x:nn(W)+B,z:-z,s:X,r:E()*6,y:.012}),a.push({s:W,o:B,r:X}))}let $=(F,z,W,X,B,U=0,K=!0)=>{let pe=nn(z)+W,j=-(z-M*pt);S.push({n:F,away:!1,v:0,x:pe,z:j,s:X,r:B-Math.atan(Gi(z)),tint:.95+_()*.08,room:U}),K&&f.push({name:F,x:pe,z:j,s:X})},O=fM.filter(F=>nd(F/pt)===M);for(let F of O){$("garland",F,0,1,0,0,!1);for(let z of[-1,1])$("fig",F,z*(15.4+.4*Ui(F)),1.12+.08*Ui(F*z),z+F,2.6)}for(let F of[-1,1])for(let z=0;z<7;z++){let W=M*pt+(z+.5)*pt/7;$("thicket",W,F*(21.8+.9*Ui(z*2.4+M+F)),1.04+.16*Ui(z*1.7+M*3+F),-F*wp/2+.12*Ui(z*3.1),0)}let q=["fig","fanpalm","treefern","banana","fanpalm","treefern","banana"];for(let F=0;F<12-O.length*2;F++)P(q[(F*2+M)%7],F%2?1:-1,13.9,18.2,.95,1.25,2.3,1.2);for(let F=0;F<4;F++)P(["fig","fanpalm","fig"][F%3],F%2?1:-1,25,33,1.1,1.4,2.6,1.2);for(let F=0;F<6;F++)P("bigleaf",F%2?1:-1,13.2,18.6,.9,1.35,1.5,1);for(let F=0;F<4;F++)P("hibiscus",F%2?1:-1,13.2,17,.8,1.15,1.5,.9);for(let F=0;F<8;F++)P("fern",C(),13,18.5,.8,1.35,1.1);for(let F=0;F<14;F++){let z=_()*pt,W=M*pt+z,X=C()*(yn+.4+_()*_()*4.5),B=.14+_()*.22;S.push({n:"crumb",c:[[214,176,200],[170,140,180],[232,205,214]][nd(_()*3)],x:nn(W)+X,y:B*.25,z:-z,s:B,r:_()*6,room:0})}l.push(Sp(s,{k:M,under:n,mats:r,models:e,kinds:m,shadows:oc,blue:o,items:S,dark:f,pads:V,wet:T,cut:4,ground:F=>dc(M,F,uM,!1,dM)}))}Ns(0);let u=mi(15),g=new vt;for(let M=0;M<12;M++){let _=M/12*2*wp+u()*.2-.3,E=.85+u()*.4,S=new at(Et(e["ridge"+(1+M%2)]),r.back);S.position.set(Ui(_)*262,-3,-no(_)*262),S.rotation.y=-_,S.scale.setScalar(E),S.renderOrder=-9,g.add(S)}let v=[],w=[];for(let M=0;M<9;M++){let _=M/9*6.283+u()*.3,E=(M%3?34:56)+u()*18;v.push({m:e[M%2?"cloud1":"cloud2"],x:Ui(_)*285,y:E,z:-no(_)*285,s:1.2+u()*.8,r:-_,tint:1})}for(let M of v)M.m={...M.m,col:M.m.col.map((_,E)=>_*[.93,.7,.9,1][E&3])};for(let M=0;M<64;M++){let _=M*2.39996,E=.055+.62*Math.pow(u(),1.5),S=330;w.push({m:e.star,x:Ui(_)*no(E)*S,y:Ui(E)*S,z:-no(_)*no(E)*S,s:1.5+u()*1.7,r:-_})}let d=new at(Et(On(v)),tt({backdrop:!0,up:!0,round:!0,lump:.7,freq:.05,haze:.05,glow:.1}));d.frustumCulled=!1,d.renderOrder=-8.9;let h=new at(Et(On(w)),tt({backdrop:!0,up:!0,round:!0,lump:.4,freq:.3,haze:0,glow:.42}));h.frustumCulled=!1,h.renderOrder=-9.6;let b=Bo(mn("#3f7d63"),r.ground);return b.position.y=-2.4,s.add(g,d,h,b),xc({root:s,under:n,mats:r,chunks:l,pools:a,back:g,clouds:d,plain:b,sky:h,lod:[32,98,262,-70,-262]})}var{sin:rr,cos:Ka,abs:gi,min:od,max:ld,floor:bs,ceil:Yg,PI:xM,hypot:Rp}=Math,Ir=2*xM,vc=(i,e,t)=>i+(e-i)*t,io=44,qi=122,qo=232,xi={at:570,lane:1},ja=[{at:412,lane:1},{at:846,lane:1}],Qa=[{at:465,lane:-1},{at:825,lane:-1}],Pp=[{at:555,lane:-1},{at:655,lane:1}],bc=[{at:76},{at:735,lane:-1},{at:748,lane:1}],$g=[{at:172},{at:512,lane:-1},{at:690,lane:-1},{at:482,lane:1},{at:800,lane:1},{at:1042}],Jg=[375,645],cd=mn("#83b84a"),yM=[cd,mn("#b3835a"),mn("#9a6c48"),mn("#c99c6e")],Cp=["#83b84a","#9cc957","#74a944","#adcf62","#8fbf4e"].map(mn),Xg=[112,96,80,66,54,44,35,27,20,14,8.5],_c=yn+.16,sd=7,Go=vp(yM),Ip=i=>{if(i<=Go[0][0]||i>=Go[Go.length-1][0])return[0,0,cd,0];let e=1;for(;Go[e][0]<i;)e++;let t=Go[e-1],n=Go[e],s=(i-t[0])/(n[0]-t[0]);return[vc(t[1],n[1],s),vc(t[2],n[2],s),t[3].map((r,o)=>vc(r,n[3][o],s)),vc(t[5]||0,n[5]||0,s)]},vM=(i,e)=>{let t=.5+.3*rr(i*Ir/480*9+e*.055)+.26*rr(i*Ir/480*23-e*.09+1)+.14*rr(e*.21+i*Ir/480*5),n=ld(0,od(3.999,t*4)),s=bs(n);return Cp[s].map((r,o)=>vc(r,Cp[s+1][o],n-s))};function _M(i,e){let n=[],s=[],r=[],o=[],l=[];for(let p of e?[-1,1]:[0]){let m=[...p<=0?Xg.map(w=>({out:-w})):[],...p>0?Array.from({length:sd},(w,d)=>({f:1-d/sd})):[],...Go.map(w=>({p:w})),...p<0?Array.from({length:sd},(w,d)=>({f:(d+1)/sd})):[],...p>=0?Xg.slice().reverse().map(w=>({out:w})):[]],u=m.length,g=n.length/3;for(let w=0;w<=40;w++){let d=i+w/40*pt,h=e?Pn(d):0,b=Nn(d),M=Nn(d+.5);for(let _ of m){let E,S=0,f=0,T=null,C=0;if(_.out)E=p*h+_.out;else if(_.p){let[z,,,,W]=_.p,X=z+(W?Za(d,W):0);E=p*h+X,[,S,f,T,,C=0]=_.p,p&&E*p<0&&(E=0,[S,f,T,C]=Ip(-p*h))}else{let z=od(_c+_.f*ld(0,h-_c),h);E=p*(h-z),h<=_c&&([S,f,T,C]=Ip(-p*h))}let P=_s(d,E),V=b+E,$=(_s(d,E+.5)-P)*2,O=(_s(d+.5,V-M)-P)*2,q=f+$,F=Rp(q,1,O);(!T||T===cd)&&(T=vM(d,E)),n.push(V,P+S,-(d-i)),s.push(-q/F*127,127/F,O/F*127,127-32*C),r.push(T[0],T[1],T[2],255)}}let v=(w,d)=>{for(let h=40-d;h>=0;h-=d)for(let b=0;b<u-1;b++){let M=g+h*u+b,_=M+d*u;w.push(M,M+1,_,_,M+1,_+1)}};v(o,1),v(l,2)}let a=Et({pos:new Float32Array(n),nrm:new Int8Array(s),col:new Uint8Array(r),idx:new Uint16Array(o)}),c=new $n;for(let p of["position","nrm","col"])c.setAttribute(p,a.attributes[p]);return c.setIndex(new An(new Uint16Array(l),1)),c.boundingSphere=a.boundingSphere,[a,c]}var Tp=({m:i,x:e,z:t,s:n=1,r:s=0,tint:r},o)=>{let l=Ka(s)*n,a=rr(s)*n,c=new Float32Array(i.n*3),p=i.nrm.slice(),m=Ka(s),u=rr(s);for(let g=0;g<i.n;g++){let v=i.pos[g*3],w=i.pos[g*3+2],d=v*l+w*a+e,h=w*l-v*a+t,b=o-h;c[g*3]=d,c[g*3+1]=i.pos[g*3+1]*n+_s(b,d-Nn(b)),c[g*3+2]=h;let M=i.nrm[g*4],_=i.nrm[g*4+2];p[g*4]=M*m+_*u,p[g*4+2]=_*m-M*u}return{m:{...i,pos:c,nrm:p},tint:r}},Zg=Object.keys(No),bM=Yg(Zg.length/4);function SM(i,e){let t=[],n=[],s=[];for(let{name:o,x:l,z:a,s:c}of i){let p=No[o]*c,m=Zg.indexOf(o),u=ld(1,Yg(p*2/3.6)),g=t.length/3;for(let v=0;v<=u;v++)for(let w=0;w<=u;w++){let d=w/u*2-1,h=v/u*2-1,b=l+d*p,M=a+h*p,_=e-M;if(t.push(b,.04+_s(_,b-Nn(_)),M),n.push((m%4+(d+1)/2)/4,1-(bs(m/4)+(h+1)/2)/bM),w<u&&v<u){let E=g+v*(u+1)+w,S=E+u+1;s.push(E,S,E+1,E+1,S,S+1)}}}let r=new $n;return r.setAttribute("position",new An(new Float32Array(t),3)),r.setAttribute("uv",new An(new Float32Array(n),2)),r.setIndex(new An(t.length/3>65535?new Uint32Array(s):new Uint16Array(s),1)),r.computeBoundingSphere(),r}var rd=(i,e,t)=>t-(i.lane||0)*Pn(e),ad=(i,e)=>gi(i-io)<5&&gi(e)<10.5||bc.some(t=>{let n=rd(t,i,e);return gi(i-t.at)<14&&n>2&&n<15.5})||gi(i-qi)<13&&gi(e)<13||gi(i-qo)<7&&gi(e)<9||ja.some(t=>gi(i-t.at)<21&&gi(rd(t,i,e))<15)||gi(i-xi.at)<15&&gi(rd(xi,i,e))<18||Qa.some(t=>{let n=rd(t,i,e);return gi(i-t.at)<20&&n>-14&&n<7.5})||gi(i-(Jt*2+hs))<15&&gi(e)<11,Ap={posy:["posy","#ff7fb8","#ffd23f","#fff4ea","#a987ee","#ff8f5a","#6fb2f5"],spike:["posy","#8a6fe8","#e85fa6","#5a9df0","#f7f0ff"]};function Kg(i,e,t){Ns(3);let n=new vt;i.add(n);let s={baked:!0,snowy:!0},r={...s,stiff:!0},o={lump:.5,freq:.24,...s},l={ground:tt({ground:!0,lump:.5,...r}),floor:tt({ground:!0,tracks:!0,lump:.5,...r}),stuff:tt(o),stiff:tt({...o,stiff:!0}),back:tt({backdrop:!0,round:!0,lump:.6,freq:.03,haze:.14,...r}),shade:En(t,.6,!0),melt:[0,1,2,3].map(()=>tt({...o,melt:!0}))};l.floor.uniforms.uTint=l.ground.uniforms.uTint;let a=tt({ground:!0,lump:.4,...r}),c=[],p=[],m=mn("#3f97cc"),u=mn("#7cc3e6"),g={},v=[],w=(B,U)=>e[B+U]||e[B+"Far"]||e[B];for(let B of["posy","spike","sheep","graze","doze","cow","cowGraze","fence","bale","pine","homestead","turbine","gum1","gum2","gum3","rock1","snowman"])for(let U of["","Far","Dot",...Ap[B]?["Low"]:[]]){let K=Ap[B],pe=w(B,U);g[B+U]=K?K.slice(1).map(j=>ds(pe,K[0],j)):[pe]}let d=["turbine","homestead","rock1","bale","fence"],h=[...Array.from({length:Jt/pt},(B,U)=>({k:U,base:U*pt,split:!1})),...Array.from({length:14},(B,U)=>({k:U%8,base:180+U*pt,split:!0}))];for(let{k:B,base:U,split:K}of h){ft.on=K;let pe=U+(K?7e3:0),j=mi(5100+pe*13),G=mi(2300+pe*7),ue=[],ce=[],Re=[],Q=[],Se=[],ye=K?[-1,1]:[0],re=(ne,Ae)=>{let ae=K?Pn(ne):0;return od(gi(Ae+ae),gi(Ae-ae))},Ne=(ne,Ae)=>ad(ne,Ae)||!K&&ad(ne+Jt*2,Ae),Be=(ne,Ae,ae,Le,D,R=0,J=0,he={})=>{let me=Nn(Ae)+ae,Ie=-(Ae-U);return ue.push({n:ne,v:J,x:me,z:Ie,s:Le,r:D,tint:.95+j()*.08,room:R,away:re(Ae,ae)>21,...he}),No[ne]&&ce.push({name:ne,x:me,z:Ie,s:Le}),ue[ue.length-1]},x=(ne,Ae,ae)=>{for(let Le=0;Le<12;Le++){let D=U+j()*pt,R=ye[bs(j()*ye.length)],J=K?Pn(D):0,he=ne+(Ae-ne)*Math.pow(j(),1.25),me=R?j()<.42?-R:R:j()<.5?-1:1,Ie=R*J+me*he;if(re(D,Ie)<ne-.1||Ne(D,Ie))continue;let Xe=Nn(D)+Ie,ge=-(D-U);if(!ue.some(fe=>Rp(fe.x-Xe,fe.z-ge)<ae+fe.room))return{run:D,u:Ie,e:re(D,Ie)}}return null};for(let ne of ye)for(let Ae of[-1,1])for(let ae=0;ae<10;ae++){let Le=U+(ae+.5)*6,D=J=>Nn(J)+ne*(K?Pn(J):0)+Ae*12.3,R=D(Le)-Nn(Le);re(Le,R)<12||Ne(Le,R)||ue.push({n:"fence",v:0,x:D(Le),z:-(Le-U),s:1,r:Math.atan2(1,(D(Le+3)-D(Le-3))/6),tint:.94+j()*.1,room:1.4,away:!1,drape:!0})}let Bt=K?[...U>=300&&U<840?[[-1,27+6*j(),1.15]]:[],[B%2?1:-1,56+6*j(),1.5]]:[[B%2?1:-1,55+7*j(),1.5],...B%3===1?[[B%2?-1:1,60,1.35]]:[]];for(let[ne,Ae,ae]of Bt){let Le=U+12+j()*36,D=ne*((K?Pn(Le):0)+Ae);if(Ne(Le,D))continue;let R=-ne*.25+(j()-.5)*.5,J=Be("turbine",Le,D,ae,R,5*ae);J.away=Ae>40,v.push({c:c.length,x:J.x,y:_s(Le,D)+15*ae,z:J.z,s:ae,yaw:R,turn:j()*Ir,pace:.8+j()*.4})}if(U===600&&K){Be("homestead",622,2,1.5,.4,13);for(let[ne,Ae]of[[606,-6],[602,4],[640,9],[643,-2]])Be("pine",ne,Ae,1+.2*j(),j()*6,2.4)}!K&&B===5&&Be("homestead",U+30,-33,1.4,.5,13);for(let ne=0;ne<5;ne++){let Ae=x(16,52,3.4);Ae&&Be("gum"+(1+bs(j()*3)),Ae.run,Ae.u,.95+j()*.45,(j()-.5)*1.2,2.4)}if(G()<.7){let ne=x(24,46,5);if(ne)for(let Ae=-2;Ae<=2;Ae++){let ae=ne.run+Ae*4.4,Le=ne.u+Ae*1.1;ae>U&&ae<U+pt&&re(ae,Le)>17&&!Ne(ae,Le)&&Be("pine",ae,Le,.85+j()*.3,j()*6,1.8)}}for(let ne=0;ne<4;ne++){let Ae=x(15.5,40,3.2);if(!Ae)continue;let ae=3+bs(j()*4);for(let Le=0;Le<ae;Le++){let D=Le*2.4+ne,R=1.5+.9*Le**.7,J=Ae.run+R*Ka(D),he=Ae.u+R*rr(D);J<U+.5||J>U+pt-.5||re(J,he)<14||Ne(J,he)||Be(["graze","sheep","graze","doze"][bs(j()*4)],J,he,.95+j()*.25,j()*Ir,.6)}}if(K?B%2===0||B===5:B%3!==2){let ne=x(18,34,5);if(ne)for(let Ae=0,ae=2+bs(G()*3);Ae<ae;Ae++){let Le=Ae*2.1+G(),D=Ae?3.4+G():0,R=ne.run+D*Ka(Le),J=ne.u+D*rr(Le);R<U+2||R>U+pt-2||re(R,J)<15.5||Ne(R,J)||Be(Ae%2?"cowGraze":"cow",R,J,1+G()*.15,G()*Ir,1.8,0,{away:!0})}}if(G()<.6){let ne=x(15.5,30,3);if(ne)for(let Ae=0;Ae<3;Ae++)Be("bale",ne.run+Ae*2.3,ne.u+.5*rr(Ae*2),1,.3+Ae*.2,1.1)}let wt=(ne,Ae,ae,Le,D,R,J,he)=>{for(let me=0;me<D;me++){let Ie=ae+(j()+j()-1)*J,Xe=Le+(j()+j()-1)*R,ge=re(Ie,Xe);Ie<U+.3||Ie>U+pt-.3||ge<9.7||gi(ge-12.3)<.75||Ne(Ie,Xe)||Be(ne,Ie,Xe,.62+j()*.5,j()*Ir,he,Ae,{away:ge>15})}};for(let ne of ye)for(let Ae of[-1,1])for(let ae=0;ae<(K?3:4);ae++){let Le=U+(ae+.2+.6*j())*pt/(K?3:4),D=j()<.62?"posy":"spike";wt(D,bs(j()*g[D].length),Le,ne*(K?Pn(Le):0)+Ae*10.6,5,1,5.5,0)}for(let ne=0;ne<(K?9:7);ne++){let Ae=x(16,46,1.4),ae=j()<.7?"posy":"spike";Ae&&wt(ae,bs(j()*g[ae].length),Ae.run,Ae.u,8,3.6,3.6,0)}for(let ne=0;ne<2;ne++){let Ae=x(14.5,34,2);Ae&&Be("rock1",Ae.run,Ae.u,1+j(),j()*6,1)}for(let ne of ye)for(let Ae=0;Ae<12;Ae++){let ae=U+j()*pt,Le=ne*(K?Pn(ae):0)+(j()<.5?-1:1)*(yn+.5+j()*j()*4),D=.13+j()*.2;re(ae,Le)<yn+.4||ue.push({n:"crumb",c:[[222,204,176],[178,158,134],[240,228,206]][bs(j()*3)],x:Nn(ae)+Le,y:D*.25,z:-(ae-U),s:D,r:j()*6,room:0})}if(K?B%3===1:B%4===1){let ne=x(10.2,11,1.2)||x(14,17,1.2);if(ne){let Ae=Nn(ne.run)+ne.u,ae=K?Math.sign(ne.u)||1:0,Le=ne.u-ae*(K?Pn(ne.run):0);Se.push({m:e.snowman,x:Ae,y:_s(ne.run,ne.u),z:-(ne.run-U),s:1.05,r:-Math.sign(Le)*.5}),ue.push({x:Ae,z:-(ne.run-U),room:2})}}for(let ne=0;ne<16;ne++){let Ae=U+G()*pt,ae=1.8+G()*G()*5,Le=ye[bs(G()*ye.length)],D=Le*(K?Pn(Ae):0)+(G()<.5?-1:1)*(11+ae+G()*38);re(Ae,D)<10+ae||Ae-U<ae||U+pt-Ae<ae||Q.push(Tp({m:sr(pe+ne+40,Cp[bs(G()*5)],.14/ae),x:Nn(Ae)+D,z:-(Ae-U),s:ae,r:G()*6},U))}for(let ne of ye)for(let Ae=0;Ae<4;Ae++){let ae=U+(Ae+.2+G()*.6)*pt/4,Le=.7+G()*.8,D=(G()-.5)*6.8,R=ne*(K?Pn(ae):0)+D;Ne(ae,R)||K&&Pn(ae)<9||Re.push(Tp({m:sr(pe+Ae+900+ne*9,m,.06/Le,u),x:Nn(ae)+R,z:-(ae-U),s:Le,r:G()*6},U))}let kt=new vt,qe=_M(U,K).map(ne=>{let Ae=new at(ne,l.floor);return Ae.renderOrder=-7,Ae}),Ee=Q.length?Et(On(Q)):null,it=({x:ne,z:Ae,y:ae=0})=>ae+_s(U-Ae,ne-Nn(U-Ae))-.03,lt=({n:ne,c:Ae,v:ae,away:Le,room:D,drape:R,...J},he)=>{let me=Ae?{...w(ne,he&&"Far"),col:w(ne,he&&"Far").col.map((Ie,Xe)=>(Xe&3)===3?Ie:Ae[Xe&3])}:g[ne+(he||(Le?Ap[ne]?"Low":"Far":""))][ae];return R?Tp({...J,m:me},U):{...J,m:me,y:it(J)}},Tt=["","Far","Dot"].map((ne,Ae)=>{let ae=new vt,Le=ue.filter(D=>d.includes(D.n)).map(D=>lt(D,ne));if(ae.add(Ae?new at(qe[1].geometry,l.floor):qe[0]),ae.children[0].renderOrder=-7,Ee){let D=new at(Ee,l.floor);D.renderOrder=-6.8,ae.add(D)}return Le.length&&ae.add(new at(Et(On(Le)),l.stiff)),kt.add(ae),ae}),Je=ne=>ne.x<Nn(U-ne.z),Z=(K?[0,1,2,3]:[0,1]).map(ne=>{let Ae=ue.filter(ae=>ae.n&&!d.includes(ae.n)&&-ae.z>=pt/2==!!(ne&1)&&(!K||Je(ae)===ne<2));return["","Far","Dot"].map(ae=>{let Le=new at(Et(On(Ae.map(D=>lt(D,ae)))),l.stuff);return kt.add(Le),Le})}),Kt=new at(SM(ce,U),l.shade);Kt.renderOrder=-4,kt.add(Kt);let ot=new at(Et(On(Re)),a);ot.renderOrder=-5,ot.visible=!1,kt.add(ot);let Ut=Se.length?new at(Et(On(Se)),l.stiff):null;Ut&&(Ut.visible=!1,kt.add(Ut)),n.add(kt),c.push({g:kt,detail:Tt,halves:Z,pool:ot,snow:Ut,run:K?U:void 0,base:U})}Ns(0),ft.on=!1;let b=[["rotor",6],["rotorFar",26]].map(([B,U])=>{let K=new Mi(Et(e[B]),tt({lump:.5,freq:.24,baked:!0,stiff:!0}),U);return K.frustumCulled=!1,n.add(K),K}),M=new un,_=new un,E=new un,S=new le,f=mi(27),T=new vt;for(let B=0;B<11;B++){let U=B/11*Ir+f()*.2-.2,K=1.55+f()*.5,pe=new at(Et(e[B%2?"down1":"down2"]),l.back);pe.position.set(rr(U)*268,-6,-Ka(U)*268),pe.rotation.y=-U,pe.scale.setScalar(K),pe.renderOrder=-9,T.add(pe)}let C=[];for(let B=0;B<12;B++){let U=B/12*Ir+f()*.3,K=(B%3?40:62)+f()*22;C.push({m:e[B%2?"cloud1":"cloud2"],x:rr(U)*285,y:K,z:-Ka(U)*285,s:1.4+f()*1.1,r:-U})}let P=new at(Et(On(C)),tt({backdrop:!0,up:!0,round:!0,lump:.7,freq:.05,haze:.05,glow:.16,stiff:!0}));P.frustumCulled=!1,P.renderOrder=-8.9;let V=Bo(cd,l.ground);n.add(T,P,V);let q=xc({root:n,under:{at(B,U){let K=0,pe=0,j=B;if(ft.on){j=B+ft.shift,pe=Pn(j);let ue=ft.m*pe+U;K=ue<0?-1:1,U=ue-K*pe,pe<_c&&U*K<-pe&&(U=-K*pe)}let G=gi(U);return G>_c+.5?0:Ip(G>3.4?U-Za(j,U<0?1:2):U)[0]}},mats:l,chunks:c,pools:p,back:T,clouds:P,plain:V,at:(B,U,K,pe)=>{if(!ft.on)return B.run===void 0?pe:999;let j=U+ft.shift,G=ue=>K?j-ue-pt:ue-j;if(B.run!==void 0)return G(B.run);for(let ue of[-1,0,2,3]){let ce=B.base+ue*Jt;if(ce>=180&&ce<1020)continue;let Re=G(ce);if(Re>-150&&Re<345)return Re}return 999},aside:(B,U)=>B.run===void 0||U<2==ft.m<0?0:1.4*Pn(B.run+(U&1?45:15)),lod:[30,96,318,-70,-330]}),F=0,z=.7,W=!1,X=!1;return{...q,windy(B){z=.7+2.1*B},snowy(B){W=B;for(let U of c)U.snow&&(U.snow.visible=X||B)},update(B,U,K,pe,j){q.update(B,U,K,pe,j);let G=[0,0],ue=od(.1,ld(0,K-F));F=K;for(let ce of c)if(ce.g.visible){let Re=gi(ce.g.position.z-pt/2+B);for(let Q of ce.detail)Q.children[0].renderOrder=-7-Re*4e-4,Q.children[1]&&Q.children[1].renderOrder<-6&&(Q.children[1].renderOrder=-6.8-Re*4e-4)}for(let ce of v){ce.turn-=ue*z*ce.pace;let Re=c[ce.c];if(!Re.g.visible)continue;let Q=ce.z+Re.g.position.z,Se=Rp(ce.x-U.x,Q-U.z)>62?1:0,ye=b[Se];G[Se]>=(Se?26:6)||(M.makeTranslation(ce.x,ce.y,Q).multiply(_.makeRotationY(ce.yaw)).multiply(E.makeRotationZ(ce.turn)).scale(S.setScalar(ce.s)),M.multiply(E.makeTranslation(0,0,2.6)),ye.setMatrixAt(G[Se]++,M))}b.forEach((ce,Re)=>{ce.count=X?1:G[Re],ce.instanceMatrix.needsUpdate=!0})},showAll(B){X=B,q.showAll(B);for(let U of b)U.count=1,U.visible=!0;for(let U of c)U.snow&&(U.snow.visible=B||W)}}}var nl=["#f3b48e","#fbd3b6","#dc9c70","#bb7a4b","#8d5836","#633f29"],Xo=["#5d3520","#2b2226","#ecbd55","#cf6a2f","#9a6533","#e9e2d8","#f27fb2","#5a8fe0","#8d5fd0"],$o=[null,"#ea3a2c","#f58a1f","#f7c325","#5fb04a","#1fa39b","#3f86dd","#8a5fd0","#f27fb2","#3a3446","#f4eee4"],Ki={none:{},bush:{m:"hatBush",over:"top",dye:{hat:1,band:.45}},felt:{m:"hatFelt",over:"top",dye:{felt:1,plait:.45}},cap:{m:"hatCap",over:"top"},pink:{m:"hatPink",over:"top",dye:{pink:1}},dino:{m:"hatDino",over:"all",dye:{dino:1,dinoDark:.7}},astro:{m:"hatAstro",over:"all",dye:{suitWhite:1}},pirate:{m:"hatPirate",over:"top",dye:{pirate:1}},hero:{m:"hatHero",dye:{heroTrim:1}},cow:{m:"hatCow",over:"top",dye:{cowHat:1}},roo:{m:"hatRoo",over:"all",dye:{roo:1,rooLight:1.5}},fire:{m:"hatFire",over:"top",dye:{helmet:1}},cat:{m:"hatCat",over:"all",dye:{cat:1}},shark:{m:"hatShark",over:"all",dye:{sharkSkin:1}},knight:{m:"hatKnight",over:"all",dye:{stripe:1}},wizard:{m:"hatWizard",over:"top",dye:{robe:1}}},il=Object.values(Ki).filter(i=>i.m).map(i=>i.m),jg=i=>Object.values(Ki).find(e=>e.m===i)||{},el={short:"hairShort",long:"hairLong",curly:"hairCurly",pigs:"hairPigs",spiky:"hairSpiky",bun:"hairBun",pony:"hairPony",bob:"hairBob",mohawk:"hairMohawk",bald:null},Yo={tee:{m:"body",arm:["shirt"],dye:{shirt:1}},stripes:{m:"bodyStripes",arm:["shirt"],dye:{shirt:1}},overalls:{m:"bodyOveralls",arm:["shirt"],dye:{shirt:1}},dino:{m:"bodyDino",back:"dino",arm:["dino","dino"],dye:{dino:1,dinoBelly:1.5}},astro:{m:"bodyAstro",back:"pack",arm:["suitWhite","button"],dye:{suitWhite:1}},pirate:{m:"bodyPirate",arm:["stripe"],dye:{stripe:1}},hero:{m:"bodyHero",back:"cape",arm:["hero","heroTrim"],dye:{hero:1}},cow:{m:"bodyCow",arm:["denim"],dye:{denim:1}},roo:{m:"bodyRoo",back:"roo",arm:["roo","roo"],dye:{roo:1,rooLight:1.5}},fire:{m:"bodyFire",arm:["fire","leather"],dye:{fire:1}},cat:{m:"bodyCat",back:"cat",arm:["cat","cat"],dye:{cat:1}},shark:{m:"bodyShark",back:"shark",arm:["sharkSkin","sharkSkin"],dye:{sharkSkin:1}},knight:{m:"bodyKnight",arm:["steel","steelDark"],dye:{button:1}},wizard:{m:"bodyWizard",arm:["robe"],dye:{robe:1}}},tl={pants:{m:"legs"},shorts:{m:"legsShorts",bare:!0},skirt:{m:"legsSkirt",bare:!0,dye:{skirt:1}},dino:{m:"legsPaws",dye:{dino:1}},astro:{m:"legsBoots",paint:{navy:"suitWhite",boot:"panel",cuff:"button"},dye:{navy:1}},pirate:{m:"legsBoots",paint:{navy:"pirate",boot:"boot",cuff:"leather"}},hero:{m:"legsBoots",paint:{navy:"hero",boot:"heroTrim",cuff:"heroTrim"},dye:{navy:1}},cow:{m:"legsBoots",paint:{navy:"denim"},dye:{}},roo:{m:"legsPaws",paint:{dino:"roo"},dye:{dino:1}},fire:{m:"legsBoots",paint:{navy:"fire",boot:"pirate",cuff:"fireBand"},dye:{navy:1}},cat:{m:"legsPaws",paint:{dino:"cat"},dye:{dino:1}},shark:{m:"legsPaws",paint:{dino:"sharkSkin"},dye:{dino:1}},knight:{m:"legsBoots",paint:{navy:"steel",boot:"steelDark",cuff:"steel"}},wizard:{m:"legsRobe",dye:{robe:1}}},sl=[{id:"plain",wear:{hat:"bush",top:"tee",legs:"pants"}},{id:"dino"},{id:"astro"},{id:"pirate"},{id:"hero"},{id:"cow"},{id:"fire"},{id:"roo"},{id:"cat"},{id:"shark",price:30},{id:"knight",price:40},{id:"wizard",price:50}].map(i=>({...i,wear:i.wear||{hat:i.id,top:i.id,legs:i.id}})),Dp=[{hat:"bush",hair:"short",top:"tee",legs:"pants",skin:0,tint:0,dye:0},{hat:"bush",hair:"short",top:"tee",legs:"pants",skin:0,tint:0,dye:3}],or=i=>[1,3,5].map(e=>parseInt(i.slice(e,e+2),16)),Lp=i=>i[0]<<16|i[1]<<8|i[2],MM=(i,e)=>or(i).map(t=>Math.round(e>1?t+(255-t)*(e-1):t*e));function Np(i){for(let u in i)if(u.startsWith("hat")){let g=i[u];if(!g.lit){g.lit=!0;for(let v=3;v<g.col.length;v+=4)g.col[v]=Math.max(g.col[v],118),g.nrm[v]=Math.sign(g.nrm[v]||1)*Math.max(Math.abs(g.nrm[v]),34)}}let e={},t=new Map,n=u=>e[u]||(e[u]=Et(i[u])),s={},r=56,o=.76,l=u=>Math.floor((u/o+1)*r/2),a=u=>{if(s[u])return s[u];let{pos:g,idx:v}=i[u],w=s[u]=new Float32Array(r*r).fill(9);for(let d=0;d<v.length;d+=3){let[h,b,M]=[v[d]*3,v[d+1]*3,v[d+2]*3],_=(S,f)=>Math.hypot(g[S]-g[f],g[S+2]-g[f+2]),E=Math.min(24,Math.ceil(Math.max(_(h,b),_(b,M),_(M,h))/(o/r)));for(let S=0;S<=E;S++)for(let f=0;f<=E-S;f++){let T=S/E,C=f/E,P=1-T-C,V=l(g[h]*P+g[b]*T+g[M]*C),$=l(g[h+2]*P+g[b+2]*T+g[M+2]*C);V>=0&&$>=0&&V<r&&$<r&&(w[$*r+V]=Math.min(w[$*r+V],g[h+1]*P+g[b+1]*T+g[M+1]*C))}}return w},c={hatCap:[.455,.47,.34],hatPirate:[.44,.44,.28]},p=(u,g)=>{let v=`${u}<${g}`;if(e[v])return e[v];let w=i[u.slice(0,-3)],d=w.pos.slice(),[h,b,M]=c[g],_=u==="hairBunHat"?1:u==="hairMohawkHat"?.56:b;for(let E=0;E<d.length;E+=3){let S=d[E+1],f=Math.hypot(d[E],d[E+2]);if(!(S<=h))if(f<_){let T=Math.min(1,M/f);d[E]*=T,d[E+2]*=T,d[E+1]=Math.min(S,h+.05)}else d[E+1]=h+.09*Math.tanh((S-h)/.09)}return e[v]=Et({...w,pos:d})},m=(u,g)=>{if(c[g])return p(u,g);let v=`${u}<${g}`;if(e[v])return e[v];let w=a(g),d=i[u].pos.slice();for(let h=0;h<d.length;h+=3){let b=l(d[h]*1.015),M=l(d[h+2]*1.015);if(b<0||M<0||b>=r||M>=r)continue;let _=9;for(let E=-1;E<2;E++)for(let S=-1;S<2;S++)b+E>=0&&M+S>=0&&b+E<r&&M+S<r&&(_=Math.min(_,w[(M+S)*r+b+E]));d[h+1]=Math.min(d[h+1],_-.012)}return e[v]=Et({...i[u],pos:d})};return{get(u,g,v){let w=g?Object.keys(g):[];if(!w.length)return n(u);let d=u+JSON.stringify(g)+(v||""),h=t.get(d);if(h)return h;let b=v?m(u,v):n(u),M=new Map(w.map(E=>[Lp(or(ir[E])),g[E]])),_=new Uint8Array(i[c[v]?u.slice(0,-3):u].col);for(let E=0;E<_.length;E+=4){let S=M.get(_[E]<<16|_[E+1]<<8|_[E+2]);S&&(_[E]=S[0],_[E+1]=S[1],_[E+2]=S[2])}return h=new $n,h.setAttribute("position",b.attributes.position),h.setAttribute("nrm",b.attributes.nrm),h.setAttribute("col",new An(_,4,!0)),h.setIndex(b.index),h.boundingSphere=b.boundingSphere,t.set(d,h),h}}}var ud=(i,e)=>{let t={};for(let n in i.paint||{})t[n]=or(ir[i.paint[n]]);if(e)for(let n in i.dye||{})t[n]=MM(e,i.dye[n]);return t},hd=(i,e)=>{let t=Ki[e.hat];return t&&t.m?i.get(t.m,ud(t,$o[e.dye])):null};function Sc(i,e,{seated:t=!1}={}){let n=new vt,s=new vt,r=new vt,o=new vt,l=d=>{let h=new at(i.get("face"),e);return h.frustumCulled=!1,d.add(h),h},a=l(n);n.add(s);let c=l(s);s.add(r,o),r.position.y=.98;let p=l(r),m=l(r),u=l(r),g=l(o),v=[-1,1].map(d=>{let h=l(s);return h.position.set(d*.27,.9,0),h});a.visible=!t,m.scale.set(1.015,1,1.015);let w={root:n,chest:s,head:r,legs:a,arms:v,back:o,hat:u,look:null,kind:null,wear(d,h){w.look=d;let b=Yo[d.top]||Yo.tee,M=tl[d.legs]||tl.pants,_=$o[d.dye],E=ud(b,_),S=or(nl[d.skin]);c.geometry=i.get(b.m,E),a.geometry=i.get(M.m,M.bare?{...ud(M,_),skin:S}:ud(M,_));let[f,T]=b.arm,C=P=>E[P]||or(ir[P]);v.forEach(P=>{P.geometry=i.get("arm",{shirt:C(f),skin:T?C(T):S})}),p.geometry=i.get("face",{skin:S,cheek:S.map((P,V)=>Math.round(P*[.98,.76,.83][V]))}),w.kind=b.back||null,g.visible=!!b.back&&!t,g.visible&&(g.geometry=i.get("back"+b.back[0].toUpperCase()+b.back.slice(1),b.back==="cape"?{}:E),o.position.set(...bg[b.back])),w.setHat(h?null:hd(i,d),(Ki[d.hat]||{}).over,(Ki[d.hat]||{}).m)},air(d,h){if(!u.visible)return;let b=d>.02;if(u.position.y=.66*d+(b?.025*Math.sin(h*3)*d:0),u.rotation.set(.1*d,0,.1*d*Math.sin(h*2.1)),b===w.up)return;w.up=b;let M=el[w.look.hair],_=b?null:(Ki[w.look.hat]||{}).over;m.visible=!!M&&_!=="all",m.visible&&(m.geometry=i.get(_==="top"?M+"Hat":M,{hair:or(Xo[w.look.tint])},_==="top"&&Ki[w.look.hat].m))},setHat(d,h,b){w.up=!1,u.visible=!!d,d&&(u.geometry=d);let M=el[w.look.hair],_=d?h:null;if(m.visible=!!M&&_!=="all",m.visible&&(m.geometry=i.get(_==="top"?M+"Hat":M,{hair:or(Xo[w.look.tint])},_==="top"&&b)),t&&d&&w.open)u.scale.y=1,u.position.y=0;else if(t&&d){let E=d.boundingBox||(d.computeBoundingBox(),d.boundingBox),S=E.max.y>.76?.31/(E.max.y-.45):1;u.scale.y=S,u.position.y=.45*(1-S)}},sway(d,h){g.visible&&(w.kind==="cape"?o.rotation.set(-.02-h*.022-.05*Math.sin(d*9),0,.03*Math.sin(d*5)):w.kind!=="pack"?o.rotation.set(.05*Math.sin(d*7),.28*Math.sin(d*5),0):o.rotation.set(0,0,0))}};return w}var ji=["surf","dog","flag","cat","pinwheel","balloons","duck","flowers","horns","rockets","teddy","sunnies"].map(i=>({id:i})),Jo=100,Mc=20,Us=[{id:"teal",c:"#189a93"},{id:"red",c:"#e23a2c"},{id:"yellow",c:"#f6b91d"},{id:"green",c:"#5aa83f"},{id:"blue",c:"#3a7fd8"},{id:"purple",c:"#8a5fd0"},{id:"pink",c:"#f07db0"},{id:"white",c:"#efe8dc"},{id:"flames",c:"#33293f",kind:2},{id:"spots",c:"#7cb944",kind:3},{id:"rainbow",c:"#ffffff",kind:1,price:30},{id:"gold",c:"#f7b91a",kind:4,price:60}];function Qg(i,e){let t=(l,a)=>{let c=i.get(l),p=Lp(or(ir[a])),m=e[l].col,u=[],g=[],v=c.index.array;for(let w=0;w<v.length;w+=3){let d=v[w]*4;(Lp([m[d],m[d+1],m[d+2]])===p?u:g).push(v[w],v[w+1],v[w+2])}return[u,g].map(w=>{let d=new $n;for(let h of["position","nrm","col"])d.setAttribute(h,c.attributes[h]);return d.setIndex(w),d})},[n,s]=t("uteFront","teal"),[r,o]=t("uteBack","tray");return{panels:n,front:s,tray:r,back:o}}function ex(){let i=["teal","tray"].map(t=>{let n=tt({lump:.45,freq:.36,paint:!0});return n.userData.own=or(ir[t]).map(s=>s/255),n}),e=t=>{let n=Us.find(r=>r.id===t)||Us[0],s=or(n.c).map(r=>r/255);i.forEach((r,o)=>{let l=o===1&&!n.kind,a=l?r.userData.own:s;r.uniforms.uTint.value.set(...a.map((c,p)=>(c/r.userData.own[p])**2)),r.uniforms.uKind.value=l?0:n.kind||0})};return e("teal"),{mats:i,set:e}}var tx="outback-treasure-hunt",nx=()=>4+Math.floor(Math.random()*3),Up=()=>11+Math.floor(Math.random()*2),Fp=()=>21+Math.floor(Math.random()*14),ut={coins:0,owned:[],looks:Dp.map(i=>({...i})),ute:"teal",dry:4,mist:Up(),snow:3,ride:Fp(),won:[],toys:[],bare:1,found:0,place:0},Pr=(i,e)=>Number.isInteger(i)&&i>=0&&i<e?i:0,wM=(i,e)=>{i=i&&typeof i=="object"?i:{};let t=(n,s)=>Object.prototype.hasOwnProperty.call(s,i[n])?i[n]:e[n];return{hat:t("hat",Ki),hair:t("hair",el),top:t("top",Yo),legs:t("legs",tl),skin:Pr(i.skin,nl.length),tint:Pr(i.tint,Xo.length),dye:i.dye===void 0?e.dye:Pr(i.dye,$o.length)}};try{let i=JSON.parse(localStorage.getItem(tx));if(i&&typeof i=="object"){ut.coins=Number.isInteger(i.coins)&&i.coins>=0?Math.min(i.coins,Jo):0;let e=[...sl,...Us].filter(n=>n.price).map(n=>n.id);ut.owned=Array.isArray(i.owned)?e.filter(n=>i.owned.includes(n)):[],ut.found=Pr(i.found,4),ut.place=Pr(i.place,ut.found+1),i.dry!==void 0&&(ut.dry=Pr(i.dry,6)),Number.isInteger(i.mist)&&(ut.mist=Pr(i.mist,13)),Number.isInteger(i.snow)&&(ut.snow=Pr(i.snow,7)),Number.isInteger(i.ride)&&(ut.ride=Pr(i.ride,36));let t=n=>Array.isArray(n)?ji.map(s=>s.id).filter(s=>n.includes(s)):[];ut.won=t(i.won),ut.toys=i.bare===1?t(i.toys).filter(n=>ut.won.includes(n)):[],ut.looks=Dp.map((n,s)=>wM(Array.isArray(i.looks)?i.looks[s]:null,n)),Us.some(n=>n.id===i.ute&&(!n.price||ut.owned.includes(n.id)))&&(ut.ute=i.ute)}}catch{}var dd=0,Zo=()=>{clearTimeout(dd),dd=0;try{localStorage.setItem(tx,JSON.stringify(ut))}catch{}},so=()=>{dd||(dd=setTimeout(Zo,1500))};addEventListener("pagehide",Zo);document.addEventListener("visibilitychange",()=>{document.hidden&&Zo()});var Ct,Ss,rl;function ol(){if(Ct){Ct.state==="suspended"&&Ct.resume();return}let i=window.AudioContext||window.webkitAudioContext;if(!i)return;Ct=new i,Ss=Ct.createGain(),Ss.gain.value=.5,Ss.connect(Ct.destination);let e=Ct.createOscillator(),t=Ct.createOscillator(),n=Ct.createBiquadFilter(),s=Ct.createGain(),r=Ct.createOscillator(),o=Ct.createGain();e.type="sawtooth",e.frequency.value=52,t.type="triangle",t.frequency.value=104,n.type="lowpass",n.frequency.value=260,s.gain.value=0,r.frequency.value=13,o.gain.value=.02,r.connect(o),o.connect(s.gain),e.connect(n),t.connect(n),n.connect(s),s.connect(Ss),e.start(),t.start(),r.start(),rl={o1:e,o2:t,g:s,putt:r,pg:o}}function Op(i,e){if(!Ct)return;let t=Ct.currentTime;rl.g.gain.setTargetAtTime(i?.075:0,t,.2),rl.pg.gain.setTargetAtTime(i?.025:0,t,.2),rl.o1.frequency.setTargetAtTime(50+e*16,t,.12),rl.o2.frequency.setTargetAtTime(100+e*32,t,.12),rl.putt.frequency.setTargetAtTime(12+e*5,t,.12)}function zt(i,e,t,n,s="sine",r=1){if(!Ct)return;let o=Ct.currentTime+e,l=Ct.createOscillator(),a=Ct.createGain();l.type=s,l.frequency.setValueAtTime(i,o),r!==1&&l.frequency.exponentialRampToValueAtTime(i*r,o+t),a.gain.setValueAtTime(1e-4,o),a.gain.exponentialRampToValueAtTime(n,o+.008),a.gain.exponentialRampToValueAtTime(1e-4,o+t),l.connect(a),a.connect(Ss),l.start(o),l.stop(o+t+.02)}var EM=[523,587,659,784,880,1047,1175,1319,1568,1760],pd=i=>{let e=EM[i%10];zt(e,0,.12,.3,"triangle"),zt(e*1.5,.07,.35,.28,"triangle"),zt(e*3,.07,.25,.06)},oo=()=>zt(260,0,.12,.16,"sine",2.2),Fi=()=>zt(150,0,.12,.2,"sine",.6),Lr=()=>{zt(420,0,.09,.3,"triangle",1.5),zt(840,.06,.16,.2,"triangle")},Qo=()=>[523,659,784,1047,784,1047,1319].forEach((i,e)=>{zt(i,.18+e*.1,e===6?.6:.16,.24,"triangle"),zt(i/2,.18+e*.1,.16,.12,"square")}),ix=i=>{Ct&&(i?Ct.suspend():Ct.resume())},fd,Ko,md=()=>{if(!fd){fd=Ct.createBuffer(1,Ct.sampleRate,Ct.sampleRate);let e=fd.getChannelData(0);for(let t=0;t<e.length;t++)e[t]=Math.random()*2-1}let i=Ct.createBufferSource();return i.buffer=fd,i.loop=!0,i};function wc(i){if(!Ct||!Ko&&i<.01)return;if(!Ko){let n=md(),s=Ct.createBiquadFilter(),r=Ct.createBiquadFilter(),o=Ct.createGain();r.type="highpass",r.frequency.value=260,s.type="lowpass",s.frequency.value=1500,s.Q.value=.2,o.gain.value=0,n.connect(r),r.connect(s),s.connect(o),o.connect(Ss),n.start(),Ko={g:o,v:0}}if(Math.abs(i-Ko.v)<.02&&(i>0||Ko.v===0))return;Ko.v=i;let e=Ko.g.gain,t=Ct.currentTime;e.cancelScheduledValues(t),e.setTargetAtTime(i*.055,t,.4),i>0&&e.setTargetAtTime(i*.016,t+4,2.5)}function sx(i=1){if(!Ct)return;let e=Ct.currentTime,t=md(),n=Ct.createBiquadFilter(),s=Ct.createGain();t.playbackRate.value=.5,n.type="lowpass",n.frequency.setValueAtTime(260,e),n.frequency.exponentialRampToValueAtTime(90,e+3),s.gain.setValueAtTime(1e-4,e),[[.18,.75],[.42,.4],[.75,.62],[1.15,.3],[1.5,.42],[2.2,.14],[3.3,1e-4]].forEach(([r,o])=>s.gain.exponentialRampToValueAtTime(Math.max(1e-4,o*i),e+r)),t.connect(n),n.connect(s),s.connect(Ss),t.start(e,Math.random()*.5),t.stop(e+3.4)}function Xn(i,e,t,n,s,r=1){if(!Ct)return;let o=Ct.currentTime+i,l=md(),a=Ct.createBiquadFilter(),c=Ct.createGain();a.type="bandpass",a.Q.value=r,a.frequency.setValueAtTime(n,o),a.frequency.exponentialRampToValueAtTime(s,o+e),c.gain.setValueAtTime(1e-4,o),c.gain.exponentialRampToValueAtTime(t,o+.015),c.gain.exponentialRampToValueAtTime(1e-4,o+e),l.connect(a),a.connect(c),c.connect(Ss),l.start(o,Math.random()*.5),l.stop(o+e+.02)}var gd=()=>{Xn(0,.7,.5,1800,500,.7),Xn(.08,.5,.25,3500,1200,.8)},Bp=()=>{zt(150,0,.55,.3,"sawtooth",.7),zt(226,.02,.5,.14,"triangle",.7)},kp=()=>{Xn(0,.12,.7,900,300,2),zt(120,0,.14,.4,"triangle",.5),Xn(.14,.08,.4,700,300,2)},zp=()=>{for(let i=0;i<4;i++)Xn(.45+i*.32,.12,.35,650,350,2)},Hp=()=>{for(let i=0;i<6;i++)Xn(i*.07,.07,.35,i%2?2600:1700,i%2?1800:2600,5)},al=()=>{Xn(0,.25,.4,400,1500,3),zt(180,.02,.2,.35,"sine",2.6),zt(520,.2,.12,.25,"triangle",1.5)},Dr=()=>{zt(440,0,.16,.22,"triangle",.8),zt(330,.15,.3,.22,"triangle",.7)},rx=i=>{for(let e=0;e<i;e++)zt(1500+e*379%900,.06+e*.07,.14,.12,"triangle")},xd=i=>{for(let e=0;e<i;e++)zt(1100-e*60,e*.11,.12,.2,"triangle");zt(1320,i*.11+.05,.4,.25,"triangle"),zt(1980,i*.11+.05,.35,.12)},ll=()=>{zt(190,0,.6,.12,"sawtooth",1.7),Xn(0,.5,.12,500,900,6)},cl=()=>[1047,1319,1568,2093,2637,3136].forEach((i,e)=>zt(i,.35+e*.07,.5,.13)),ul=()=>{zt(300,0,1.1,.25,"triangle",4),zt(303,0,1.1,.15,"sine",4)},ox=i=>{zt(i?74:86,0,.13,.42,"sine",.55),Xn(0,.06,.1,420,200,1)},ax=()=>{for(let i=0;i<11;i++)zt(170+i*9,i*.085,.07,.1+i*.018,"triangle",.7)},lx=()=>{Xn(0,.18,.5,700,2600,1.5),[784,988,1175,1568,1976,2349].forEach((i,e)=>zt(i,.04+e*.055,.5,.15,"triangle"))},ro;function Ec(i){if(!(!Ct||!ro&&i<.02)){if(!ro){let e=Ct.createOscillator(),t=Ct.createOscillator(),n=Ct.createGain(),s=Ct.createBiquadFilter(),r=Ct.createGain();e.type="sawtooth",e.frequency.value=128,t.frequency.value=7,n.gain.value=9,t.connect(n),n.connect(e.frequency),s.type="lowpass",s.frequency.value=620,r.gain.value=0,e.connect(s),s.connect(r),r.connect(Ss),e.start(),t.start(),ro={o:e,g:r,v:0}}Math.abs(i-ro.v)<.015&&(i>0||ro.v===0)||(ro.v=i,ro.g.gain.setTargetAtTime(i*.075,Ct.currentTime,.08),ro.o.frequency.setTargetAtTime(118+i*52,Ct.currentTime,.1))}}var cx=()=>{zt(190,0,.5,.16,"sawtooth",1.9),zt(196,.02,.5,.12,"triangle",1.9)},ar=()=>[620,740,660,800,700,900].forEach((i,e)=>zt(i,.18+e*.075,.09,.14,"triangle",1.25)),ea=()=>{zt(120,0,.4,.26,"sawtooth",1.8),zt(300,.3,.22,.2,"triangle",.6),zt(180,.46,.25,.22,"triangle",1.7)},ux=()=>zt(900,0,.75,.2,"triangle",.3),hl=()=>zt(330,0,.22,.24,"triangle",2.1),yd=()=>{Xn(0,.07,.6,1600,500,1),zt(700,0,.09,.3,"triangle",.4)},vd=()=>{zt(380,0,.35,.2,"sine",1.9),Xn(0,.2,.12,900,2200,1)},_d=()=>{zp(),zt(294,.5,.28,.22,"triangle",1.25),zt(392,.85,.5,.24,"triangle",.85)},hx=()=>{Xn(0,.9,.35,1500,420,1.6),zt(250,0,.6,.12,"sawtooth",.6)},Ms=()=>{zt(210,0,.32,.3,"triangle",2.4),zt(330,.16,.22,.2,"sine",1.7)},Vp=(i,e)=>{if(i){Xn(0,2.5,.2*e,130,240,2.5);for(let t=0;t<12;t++)zt(50+t*1.2,.15+t*.17,.15,.15*e,"sawtooth",.85)}else Xn(0,1.7,.14*e,640,230,1.2),zt(420,.1,1.2,.025*e,"sine",.6)},dx=i=>{Xn(0,.5+.1*i,.1+.07*i,380+90*i,800+260*i,2.2),zt(130+26*i,0,.45+.1*i,.07+.035*i,"sawtooth",1.45)},fx=()=>{Xn(0,.1,.45,2600,3800,1.5),Xn(.1,1.5,.75,1500,210,.7),zt(210,.1,.55,.3,"sawtooth",.4),zt(105,.12,.7,.3,"triangle",.45)},Wp=i=>Xn(0,.45,.34*i,300,1500,1.1),px=()=>{Xn(0,.07,.7,1500,900,.9),zt(520,.05,.12,.2,"triangle",1.6)},mx=()=>{zt(150,0,.7,.13,"sawtooth",1.9),zt(230,.55,.3,.16,"triangle",1.5)},Gp=()=>{zt(880,0,.12,.2,"triangle",1.3),zt(1320,.11,.4,.22,"triangle")};function Nr(i=1,e=1,t=0){if(!Ct)return;let n=Ct.currentTime+t,s=.5+.35/i*.5,r=Ct.createOscillator(),o=Ct.createBiquadFilter(),l=Ct.createGain(),a=Ct.createOscillator(),c=Ct.createGain(),p=Ct.createGain();r.type="sawtooth",r.frequency.setValueAtTime(330*i,n),r.frequency.linearRampToValueAtTime(385*i,n+.09),r.frequency.linearRampToValueAtTime(290*i,n+s),o.type="bandpass",o.Q.value=1.1,o.frequency.value=950*Math.sqrt(i),a.frequency.value=8.5*Math.sqrt(i),c.gain.value=.42,p.gain.value=.58,a.connect(c),c.connect(p.gain),l.gain.setValueAtTime(1e-4,n),l.gain.exponentialRampToValueAtTime(.42*e,n+.05),l.gain.setValueAtTime(.42*e,n+s*.6),l.gain.exponentialRampToValueAtTime(1e-4,n+s),r.connect(o),o.connect(p),p.connect(l),l.connect(Ss),r.start(n),a.start(n),r.stop(n+s+.03),a.stop(n+s+.03)}var gx=()=>{zt(1500,0,.16,.2,"sine",1.5),zt(2250,.17,.12,.16,"sine",.72),zt(1500,.32,.34,.22,"sine",1.75)},qp=()=>{for(let i of[0,.24])zt(392,i,.17,.14,"square"),zt(494,i,.17,.12,"square")},xx=()=>{for(let i=0;i<9;i++)Xn(i*.1,.05,.2,3200,5200,4),Xn(i*.1+.05,.04,.16,5200,3e3,4)},Xp=(i,e)=>{Xn(0,e,.34*i,260,900,1.4),Xn(e*.3,e,.26*i,700,240,1.2)},jo;function Tc(i){if(!(!Ct||!jo&&i<.01)){if(!jo){let e=md(),t=Ct.createBiquadFilter(),n=Ct.createGain(),s=Ct.createOscillator(),r=Ct.createGain();t.type="bandpass",t.frequency.value=420,t.Q.value=.9,s.frequency.value=.23,r.gain.value=170,s.connect(r),r.connect(t.frequency),n.gain.value=0,e.connect(t),t.connect(n),n.connect(Ss),e.start(),s.start(),jo={g:n,v:0}}Math.abs(i-jo.v)<.03&&(i>0||jo.v===0)||(jo.v=i,jo.g.gain.setTargetAtTime(i*.1,Ct.currentTime,.4))}}function yx(i=1,e=1){if(!Ct)return;let t=Ct.currentTime,n=1.25,s=Ct.createOscillator(),r=Ct.createBiquadFilter(),o=Ct.createGain();s.type="sawtooth",s.frequency.setValueAtTime(128*i,t),s.frequency.linearRampToValueAtTime(172*i,t+.35),s.frequency.linearRampToValueAtTime(140*i,t+n),r.type="lowpass",r.Q.value=3,r.frequency.setValueAtTime(260,t),r.frequency.linearRampToValueAtTime(760,t+.4),r.frequency.linearRampToValueAtTime(420,t+n),o.gain.setValueAtTime(1e-4,t),o.gain.exponentialRampToValueAtTime(.22*e,t+.14),o.gain.setValueAtTime(.22*e,t+n*.6),o.gain.exponentialRampToValueAtTime(1e-4,t+n),s.connect(r),r.connect(o),o.connect(Ss),s.start(t),s.stop(t+n+.05)}var{min:TM,max:fs,abs:lr,sin:Rn,cos:Yp,exp:Jp,floor:vx,atan2:AM,PI:Oi}=Math,cr=(i,e,t)=>i<e?e:i>t?t:i,dl=(i,e,t)=>i+(e-i)*t,$p=(i,e)=>1-Jp(-i*e),ao=i=>(i=cr(i,0,1),i*i*(3-2*i)),na=(i=0,e=0,t=0)=>new le(i,e,t);function _x({scene:i,M:e,blob:t,G:n,act:s,X:r,Z:o,seen:l,camera:a,next:c,onward:p,met:m}){let u=new vt;i.add(u);let g=tt({lump:.55,freq:.45,round:!0}),v=tt({lump:.4,freq:.6,round:!0}),w=(qe,Ee,it)=>{let lt=new at(qe,Ee);return lt.frustumCulled=!1,it.add(lt),lt},d=new qn(1,1);d.rotateX(-Oi/2);let h=qe=>{let Ee=w(d,En(t,qe),u);return Ee.renderOrder=-3,Ee.position.y=.07,Ee},b=1.3,M=4.5,_=new vt;_.rotation.order="YXZ",_.scale.setScalar(b),u.add(_),w(Et(e.beeBody),g,_);let E=Et(e.beeWing),S=[0,1].map(qe=>{let Ee=w(E,v,_);return Ee.position.set(qe?-.42:.42,.74,0),Ee}),f=h(.95),T=na(),C=na(),P=na(),V=na(),$=na(),O=null;function q(qe,Ee){let it=n.mode==="title",lt=it?ko[0]:c(ko,30);if(_.visible=f.visible=!!lt&&(it||lr(lt.at-n.run)<l()),!_.visible)return O=null,0;(!O||O.b!==lt)&&(O={b:lt,lock:null,how:null,t:0,said:!1},T.set(r(lt.at)+lt.side*7,5,o(lt.at+1))),P.copy(T);let Tt=lt.side,Je=lt.at-n.run,Z=(Je-M)/fs(n.speed,4),Kt=3.5,ot=Oi,Ut=0,ne=0;if(it)V.set(.64+.03*Rn(Ee*.7),.36+.05*Rn(Ee*1.9),.5).unproject(a).sub(a.position).normalize().multiplyScalar(17).add(a.position),V.distanceTo(T)>8&&T.copy(V),Kt=7,ot=AM(T.x-a.position.x,T.z-a.position.z)+.35*Rn(Ee*.8),Ut=.14*Rn(Ee*2.6);else if(O.how){let he=O.t+=qe;if(O.how==="fed"&&he<2.6){let me=he-O.wait,Ie=fs(n.run+9,lt.at-14);V.set(r(Ie)+Tt*3.2+(me>0?1.7*Rn(me*5.2):0),4.4+(me>0?1.4*(1-Yp(me*5.2)):0),o(Ie)),Kt=me>0?9:6,Ut=me>0?.4*Rn(me*11):0}else if(O.how==="hit"&&he<1.9){let me=ao(he/.7),Ie=n.run+M+.2+8.3*me;V.set(r(Ie)+dl(O.lock,n.o*.4+3.4*Rn(he*4.4),me),2+2.8*ao(he/.45)+.6*me*Rn(he*8),o(Ie+1.5*me*Yp(he*4.4))),Kt=60,Ut=.55*Rn(he*4.4+1.5)}else if(O.how==="miss"&&he<.8){let me=O.lock-n.o;V.set(r(lt.at)+O.lock+(me<0?-1:1)*fs(0,2.75-lr(me)),1.15,o(lt.at)),Kt=14,ot=Oi+he*9,Ut=.4*Rn(he*20)}else V.set(r(fs(lt.at,n.run+16))+Tt*26,15,o(fs(lt.at,n.run+16))),Kt=1.7,ot=Tt>0?-Oi/2:Oi/2}else if(n.riding||!p()||m.has(lt)){O.lock=null,O.said=!1;let he=ao((26-Je)/14);V.set(r(lt.at)+Tt*dl(6.6,4.6,he)+.6*Rn(Ee*3),5+.5*he+.4*Rn(Ee*2.3),o(lt.at+1)),Ut=.3*he*Rn(Ee*7)}else if(Z>2.5)V.set(r(lt.at)+Tt*(6.4+.9*Rn(Ee*.9)),5+.45*Rn(Ee*2),o(lt.at+1));else if(Z>.95){O.said||(O.said=!0,cx());let he=ao((2.5-Z)/.9);V.set(r(lt.at)+dl(Tt*6.4,n.o*.7+Tt*1.6,he),5.2+1.7*he+.25*Rn(Ee*9),o(lt.at+1)),Kt=5,Ut=.28*he*Rn(Ee*13),ne=-.25*he}else{O.lock===null&&(O.lock=cr(n.o+n.vo*.12,-6.5,6.5),$.copy(T),$.z-=o(lt.at));let he=cr((.95-Z)/.95,0,1),me=he*he*(2.2-1.2*he);if(V.set(dl($.x,r(lt.at)+O.lock,ao(he*1.15)),dl($.y,2,me),o(lt.at)+dl($.z,0,he)),Kt=60,ne=-.75*Rn(TM(1,he*1.2)*Oi),Je<M+.1){let Ie=lr(n.o-O.lock)<2.3?"hit":"miss";m.add(lt),O.how=Ie,O.t=0,Ie==="hit"?(s.spill(),s.hop(3),n.shock=.9,s.slow(8,.4),s.count("bee")):(s.puffs(V.set(r(lt.at)+O.lock,.3,o(lt.at)),7),Fi(),s.count("beemiss")),V.copy(T)}}T.lerp(V,$p(Kt,qe));let Ae=cr((T.x-P.x)/fs(qe,.001)*.05,-.6,.6);_.position.copy(T);let ae=(ot-_.rotation.y)%(2*Oi);ae>Oi&&(ae-=2*Oi),ae<-Oi&&(ae+=2*Oi);let Le=$p(8,qe);_.rotation.y+=ae*Le,_.rotation.z+=(Ut+Ae-_.rotation.z)*Le,_.rotation.x+=(ne-_.rotation.x)*Le;let D=.3+.62*Rn(Ee*47);S[0].rotation.z=D,S[1].rotation.z=Oi-D;let R=T.y/_n[1],J=cr(4.4-T.y*.3,1.6,3.8);return f.position.x=T.x-_n[0]*R*.5,f.position.z=T.z-_n[2]*R*.5,f.scale.set(J,1,J),it?0:cr(1.15-lr(Je)/34,0,1)*(O.lock!==null&&!O.how?1.4:1)}let F=8,z=1.16,W=1.12,X=new vt;u.add(X);let B=["#f58cc2","#a67be2","#5ea9ee"].map(qe=>Et(ds(e.grubSeg,"grub",qe))),U=w(Et(ds(e.grubHead,"grub","#f58cc2")),v,X),K=(qe,Ee,it)=>{let lt=new Mi(qe,Ee,it);return lt.frustumCulled=!1,X.add(lt),lt};U.rotation.order="YXZ";let pe=B.map(qe=>K(qe,v,3)),j=K(d,En(t,.8),F+1),G=Array.from({length:F+1},(qe,Ee)=>({row:Ee?pe[Ee%3]:null,at:vx((Ee-1)/3),sq:0,v:0,x:0,y:0})),ue=new un,ce=new Gn,Re=na(),Q=na(0,1,0);j.renderOrder=-3,pe.forEach((qe,Ee)=>{qe.count=G.filter(it=>it.row===qe).length});let Se=null,ye=.7;function re(qe,Ee){let it=n.mode==="title",lt=it?null:c(zo,24);if(X.visible=!!lt&&lr(lt.at-n.run)<l(),!X.visible){Se=null;return}if(!Se||Se.g!==lt){Se={g:lt,o:-8.5,over:null,t:0,shy:0,f:n.f};for(let J of G)J.sq=J.v=0}let Tt=lt.dir,Je=(n.run-lt.at)*n.f,Z=-Je/fs(n.speed,4);Se.f!==n.f&&!(n.turn>0)&&(Se.f=n.f,lr(Je)>5&&(Se.over=null,Se.t=0));let Kt=zo.indexOf(lt),ot=0;n.f<0?ot=Je>8||Se.o>ye+.4?1.6:0:Je<-9?ot=cr((ye-Se.o)/fs(Z-.7,.15),0,2.4):Je>8&&(ot=1.6),Se.o+=ot*qe,Se.over===null&&Je>-4.6&&(Se.over=!n.riding&&Tt*n.o<Se.o+2&&Tt*n.o>Se.o-11,Se.over||s.count("dodge")),Se.over&&Se.t===0?Je<-2.2?(n.y=fs(n.y,.75*ao((Je+4.6)/2.4)),n.vy=0,n.nose=.42):(Se.t=.001,n.y=fs(n.y,.75),n.vy=6.6,n.nose=0,s.party(1.1),Ms(),ar(),s.count("bounce")):Se.t>0&&(Se.t+=qe);let Ut=Se.over===!1&&Je>-8&&Je<5?fs(0,Se.o+2.1-Tt*n.o):0;Se.shy+=(Ut-Se.shy)*$p(14,qe);let ne=Ee*5.2,Ae=cr(ot,0,1),ae=Se.t>0?Jp(-Se.t*1.6):0,Le=o(lt.at),D=r(lt.at);G.forEach((J,he)=>{let me=Se.o-Se.shy*Jp(-he*.5)-(he?1.36+(he-1)*z:0)-.1*Rn(ne-he*.8)*Ae,Ie=D+Tt*me,Xe=Se.over&&Je>-3.4&&Je<2.8&&lr(Tt*me-n.o)<1.7?.42*ao((Je+3.4)/1.6):0;J.v+=((Xe-J.sq)*260-J.v*11)*qe,J.sq+=J.v*qe;let ge=cr(J.sq,-.25,.5),fe=Le+.45*Rn(he*.75+.6)*(he?1:0),ke=.16*fs(0,Rn(ne-he*.8))*Ae+ae*.3*lr(Rn(Se.t*13-he*.7));J.x=Ie,J.y=ke,Re.set(W*(1+ge*.55),W*(1-ge),W*(1+ge*.55)),J.row?J.row.setMatrixAt(J.at,ue.compose(C.set(Ie,ke,fe),ce.setFromAxisAngle(Q,-Tt*Oi/2),Re)):(U.position.set(Ie,ke,fe),U.scale.copy(Re)),j.setMatrixAt(he,ue.compose(C.set(Ie-.35,.07,fe-.2),ce.identity(),Re.set(he?2.5:2.9,1,he?2.4:2.8)))});for(let J of[...pe,j])J.instanceMatrix.needsUpdate=!0;let R=ao((Je+24)/12)*(Je<6?1:0);U.rotation.y=-Tt*Oi/2*(1-R)+-Tt*Oi*.92*R,U.rotation.x=.1*Rn(Ee*2.3)*Ae,U.rotation.z=ae*.25*Rn(Se.t*12),!(!n.riding||Je<-3||Je>3||Se.t)&&(Se.t=.001,ar())}let Ne=58,Be=["#f58cc2","#5ea9ee","#ffb04a"].map(qe=>Et(ds(e.flutter,"flutter",qe))),x=Et(e.flutterBody),Bt=[0,1,2].map(qe=>{let Ee=new vt,it=[0,1].map(()=>w(Be[qe%3],v,Ee));return w(x,v,Ee),Ee.rotation.order="YXZ",u.add(Ee),it[0].position.x=.05,it[1].position.x=-.05,{g:Ee,w:it,shade:h(.6)}}),wt=(qe,Ee)=>{let it=Rn(qe*91.7+Ee*47.3)*9301.7;return it-vx(it)};function kt(qe,Ee){let it=n.mode==="title"||n.back?130:8,lt=Math.ceil((n.s-it)/Ne),Tt=mt.uWet.value>0;Bt.forEach((Je,Z)=>{let Kt=lt+((Z-lt)%3+3)%3,ot=(Kt%11+11)%11,Ut=Kt*Ne;if(Je.g.visible=Je.shade.visible=!Tt&&lr(Ut-n.s)<l(),!Je.g.visible)return;let ne=Ee*.7+ot*2,Ae=Kt%2?1:-1,ae=nn(Ut)+Ae*(8.6+1.2*wt(ot,1))+1.7*Rn(ne),Le=3.4+1.6*wt(ot,2)+.7*Rn(ne*2.1)+.12*Rn(Ee*15+Z),D=-Ut+1.7*Yp(ne*.8),R=.95*lr(Rn(Ee*8.5+Z*1.3))+.12;Je.g.position.set(ae,Le,D),Je.g.rotation.set(.5,ne*.6+ot,.2*Rn(ne)),Je.g.scale.setScalar(1.15),Je.w[0].rotation.z=R,Je.w[1].rotation.z=Oi-R,Je.shade.position.set(ae-_n[0]*Le*.6,.07,D-_n[2]*Le*.6),Je.shade.scale.set(1.5,1,1.5)})}return{root:u,step(qe,Ee){let it=q(qe,Ee);re(qe,Ee),kt(qe,Ee),Ec(it)},fresh(){O=Se=null,Ec(0)},hungry(qe){let Ee=O&&!O.how&&!m.has(O.b)&&_.visible?O.b:null,it=Ee?(Ee.at-n.run-M)/fs(n.speed,4):9;return it<qe&&it>.12?Ee:null},feed(qe){O.how="fed",O.t=0,O.wait=qe},mouth(qe){return qe.set(T.x,T.y-.5,T.z)},shift(qe){T.z+=qe},drift(qe){return zo.forEach((Ee,it)=>{let lt=Ee.at-n.run;lt<34&&lt>-5&&(qe=n.plan.grub===it?cr(qe,-1,0)*Ee.dir:Ee.dir*5.6)}),ko.forEach(Ee=>{let it=Ee.at-n.run;it<24&&it>-3&&(qe=0)}),qe},showAll(qe){for(let Ee of u.children)Ee.visible=qe},test:{get fly(){return O},get walk(){return Se},bee:_,parts:G,p:T}}}var{min:ia,max:Xi,abs:Qi,sin:Sn,cos:ur,exp:Kp,floor:Zp,atan2:bx,PI:lo,random:ui,hypot:Sx}=Math,bd=Jt*2+hs,hr=(i,e,t)=>i<e?e:i>t?t:i,co=(i,e,t)=>i+(e-i)*t,Fs=(i,e)=>1-Kp(-i*e),Os=i=>(i=hr(i,0,1),i*i*(3-2*i)),uo=(i=0,e=0,t=0)=>new le(i,e,t),jp=2.1;function Mx({scene:i,M:e,blob:t,sheet:n,geo:s,G:r,act:o,X:l,Z:a,seen:c,camera:p,next:m,onward:u,met:g}){let v=new vt;i.add(v);let w=tt({lump:.42,freq:.55,round:!0}),d=tt({lump:.5,freq:.13,round:!0}),h=(te,Me,de)=>{let Pe=new at(typeof te=="string"?Et(e[te]):te,Me);return Pe.frustumCulled=!1,de.add(Pe),Pe},b=new qn(1,1);b.rotateX(-lo/2);let M=(te,Me,de,Pe=v)=>{let Oe=new Mi(te,Me,de);return Oe.frustumCulled=!1,Pe.add(Oe),Oe},_=te=>{let Me=oc[te],de=12,Pe=new qn(Me*2,Me*2,de,de),Oe=Object.keys(oc).indexOf(te),ct=Pe.attributes.uv;Pe.rotateX(-lo/2);for(let It=0;It<ct.count;It++)ct.setXY(It,(Oe%4+ct.getX(It))/4,(3-Zp(Oe/4)+ct.getY(It))/4);let De=h(Pe,En(n,.6),v);return De.position.y=.06,De.renderOrder=-4,De},E=new un,S=new Gn,f=new Pi,T=uo(),C=uo(),P=uo(),V=()=>r.mode==="collect"||r.mode==="both",$=(te,Me)=>{let de=Sn(te*91.7+Me*47.3)*9301.7;return de-Zp(de)},O=(te,Me,de,Pe,Oe,ct,De=0,It=0,Wt=0)=>te.setMatrixAt(Me,E.compose(C.set(de,Pe,Oe),S.setFromEuler(f.set(De,It,Wt)),T.set(ct,ct,ct))),q=44,F=["#46a04a","#7dc84c"].map(te=>M(Et(ds(e.jungleLeaf,"jungle",te)),w,q/2)),z=Array.from({length:q},()=>({t:9,life:1}));function W(te,Me,de,Pe,Oe,ct,De=0){for(let It of z){if(!te)break;if(It.t<It.life)continue;te--;let Wt=ui()*6.283;Object.assign(It,{t:0,life:1.1+ui()*.8,x:Me+(ui()-.5)*Oe,y:de+(ui()-.5)*Oe*.6,z:Pe+(ui()-.5)*2,vx:ur(Wt)*ct,vy:ct*(.3+ui()*.7),vz:Sn(Wt)*ct+De,r:ui()*6,w:(ui()-.5)*12,k:.32+ui()*.3,fall:De?1.5:7})}}function X(te){let Me=[0,0];z.forEach((de,Pe)=>{if(de.t+=te,de.t>=de.life)return;de.vy-=de.fall*te,de.vx*=Kp(-.8*te),de.x+=de.vx*te,de.y=Xi(.1,de.y+de.vy*te),de.z+=de.vz*te,de.r+=de.w*te;let Oe=Pe%2;O(F[Oe],Me[Oe]++,de.x,de.y,de.z,de.k*ia(1,de.t*8,(de.life-de.t)*4),de.r,de.r*.7,de.r*.4)}),F.forEach((de,Pe)=>{de.count=Me[Pe],de.visible=Me[Pe]>0,de.instanceMatrix.needsUpdate=!0})}let B={p:0,swell:0,wind:0},U=null;function K(te){let Me=B.p%1;B.p+=te/6.8;let de=B.p%1,Pe=de<.42?Os(de/.42):1-Os((de-.5)/.42),Oe=bd-r.run,ct=r.mode==="title"?.35:Os((170-Oe)/95),De=r.mode==="title"?.35:.35+.65*Os((190-Oe)/150);!(U&&U.big>0)&&ne.wake<.2&&(de<Me&&Vp(!0,De),Me<.5&&de>=.5&&Vp(!1,De));let It=U?U.big:0;B.swell+=(It-B.swell)*Fs(It>B.swell?3:9,te),B.wind+=((U?U.wind:0)-B.wind)*Fs(U&&U.wind>0?14:3,te),mt.uHeave.value.set((.75+1.75*Pe)*(1-.8*ct)+1.5*B.swell,0,.0028,B.wind*(1+.13*Sn(mt.uTime.value*11)))}let pe=1.12,j=-1.7,G=(te,Me)=>{let de=new vt,Pe=new vt;v.add(de),de.scale.setScalar(te),de.add(Pe),h(Et(Me?Me(e.walker):e.walker),w,Pe);let Oe=new vt;Oe.position.set(0,2.9,.93),Pe.add(Oe);let ct=h("walkerEyes",w,Oe),De=h("walkerLids",w,Oe),It=[-.5,.5].map(At=>{let dn=h("walkerLeg",w,de);return dn.position.x=At,dn}),Wt=[-1,1].map(At=>{let dn=h(Et(Me?Me(e.walkerArm):e.walkerArm),w,Pe);return dn.position.set(At*.82,2.95,.15),dn.rotation.y=At<0?lo:0,dn});return{g:de,body:Pe,eyes:ct,lids:De,legs:It,arms:Wt,size:te,shade:_("walker"),up:0,vu:0,eye:0,raise:[0,0]}},ue=te=>{let Me=te.col.slice();for(let de=0;de<Me.length;de+=4){let[Pe,Oe,ct]=[Me[de],Me[de+1],Me[de+2]];if(Oe>Pe*1.15&&Oe>110){let De=hr((Pe-40)/75,0,1);Me[de]=co(214,255,De),Me[de+1]=co(96,146,De),Me[de+2]=co(190,214,De)}}return{...te,col:Me}},ce=G(pe,null),Re=G(.52,ue),Q=null,Se=new vt,ye=tt({lump:.5,freq:.62,glow:.1});v.add(Se),[[0,.52,0],[-.52,.12,.16],[.52,.12,.1]].forEach(([te,Me,de],Pe)=>{let Oe=h(s.coin,ye,Se);Oe.position.set(te,Me,de),Oe.rotation.z=[0,.35,-.35][Pe]});let re=0;function Ne(te,Me,de,Pe,Oe,ct,De,It,Wt,At,dn){te.vu+=(((It?1:0)-te.up)*150-te.vu*11)*Wt,te.up+=te.vu*Wt,te.eye+=((It?1:0)-te.eye)*Fs(11,Wt);let Gt=hr(te.vu*.035,-.12,.12),ln=Sn(At*.9+te.size*9)>.988;te.g.position.set(Me,Pe,de),te.g.rotation.y=Oe,te.body.position.y=te.up+.1*Qi(Sn(De))*ct,te.body.rotation.z=.09*Sn(De)*ct+.02*Sn(At*1.1),te.body.scale.set(1-Gt*.5,1+Gt,1-Gt*.5),te.eyes.visible=te.eye>.15&&!ln,te.eyes.scale.set(1,Xi(.12,te.eye),1),te.lids.visible=!te.eyes.visible,te.legs.forEach((Y,xe)=>{let oe=De+xe*lo;Y.position.y=te.up+Xi(0,ur(oe))*.22*ct,Y.rotation.x=Sn(oe)*.55*ct,Y.visible=te.up>.05}),te.arms.forEach((Y,xe)=>{let oe=dn&&dn[0]===(xe?1:-1)?dn[1]:0;te.raise[xe]+=(oe-te.raise[xe])*Fs(12,Wt),Y.rotation.z=-1.25+.25*Sn(De+xe*lo)*ct+te.raise[xe]}),te.shade.position.set(Me,.06,de),te.shade.scale.setScalar(te.size*(1-ia(.5,Pe*.08)))}function Be(te,Me){let de=r.mode==="title"?null:m(Vo,26),Pe=!!de&&Qi(de.at-r.run)<c();for(let Ue of[ce,Re])Ue.g.visible=Ue.shade.visible=Pe;if(!Pe){Q=null,re=0,Se.visible=!1;return}if(!Q||Q.g!==de){Q={g:de,o:-11,y:0,vy:0,how:null,five:!1,said:!1,stride:0,f:r.f,calm:0,aside:0};for(let Ue of[ce,Re])Ue.up=Ue.vu=Ue.eye=0}let Oe=de.dir,ct=(r.run-de.at)*r.f,De=-ct/Xi(r.speed,4),It=ct>-54||Q.said;It&&!Q.said&&(Q.said=!0,mx()),Q.f!==r.f&&!(r.turn>0)&&(Q.f=r.f,Qi(ct)>7&&(Q.how=null,Q.five=!1));let Wt=0;Q.how==="bump"?Wt=hr((Q.aside-Q.o)*9,-15,15):ce.up>.8&&(Wt=r.f<0||ct>6?Q.o<12.5?2.4:0:ct<-6.5?hr((j-Q.o)/Xi(De-.6,.15),0,3.6):0),Q.o+=Wt*te,Q.stride+=(2+ia(9,Qi(Wt))*2.2)*te*(Qi(Wt)>.05?1:0);let At=Oe*r.o,dn=At>Q.o+2.3||At<Q.o-5.6,Gt=u()&&!r.riding&&(!g.has(de)||Q.five);Q.calm=Xi(0,(Q.calm||0)-te),!Q.how&&ct>-5&&(Q.how="pass",dn&&Gt&&!Q.five&&o.count("dodge")),!V()&&Q.how==="pass"&&dn&&Gt&&!Q.five&&ct<-1&&(Q.five=!0,g.add(de)),It&&[[0,0,r.riding?2.7:2.15],[-3.5,1.1,r.riding?2.3:1.7]].forEach(([Ue,y,I])=>{let N=At-(Q.o+Ue),L=-3.6-y*r.f-(r.riding?.6:0),H=N<0?-1:1;if(!(Qi(N)>=I||Q.y>2||ct<L||ct>2.4)){if(ct>-1.6){r.o+=Oe*H*(I-Qi(N))*Fs(16,te),r.vo*Oe*H<0&&(r.vo=0);return}Q.calm>0||(Q.calm=.7,Q.how="bump",Q.five=!1,Q.aside=r.f<0?Xi(Q.o,At+8):ia(Q.o-2,At-4.6),Q.vy=7.5,ce.vu-=7,Re.vu-=7,o.bump(),W(16,l(de.at)+Oe*Q.o,4.6,a(de.at)+1.5*r.f,4,4),g.has(de)||o.spill(),g.add(de),ar(),o.count("bump"))}}),(Q.vy||Q.y>0)&&(Q.vy-=25*te,Q.y+=Q.vy*te,Q.y<=0&&(Q.y=Q.vy=0,ce.vu-=5,Re.vu-=5,Fi())),Q.five&&!Q.done&&ct>-.8&&(Q.done=!0,o.hand(P),W(9,P.x,P.y,P.z,.8,3.4),px(),o.treat(Se.position,3),o.party(1.1),o.count("five"),ce.vu+=6,Re.vu+=7);let ln=hr(Qi(Wt),0,1),Y=Os((ct+26)/16)*(ct<5?1:0),xe=Oe*co(.95,.12,Y)*(ln||Y?1:.3),oe=It&&ce.up>.6&&ct<1.6&&!r.riding&&u()&&Q.how!=="bump",Fe=oe?[Oe,Q.five&&ct>-3.4?.36:1.15+.12*Sn(Me*8)]:ct>0&&ct<14?[Oe,1.7+.35*Sn(Me*9)]:null,st=l(de.at)+Oe*Q.o,rt=a(de.at);Ne(ce,st,rt,Q.y,xe,ln,Q.stride,It,te,Me,Fe);let yt=oe&&!Q.done&&(Q.five||!g.has(de));if(re+=((yt?1:0)-re)*Fs(yt?9:30,te),Se.visible=re>.03,Se.visible){let Ue=ce.arms[Oe>0?1:0];Ue.updateWorldMatrix(!0,!1),Ue.localToWorld(Se.position.set(2,1.25,0)),Se.position.y+=.35,Se.position.z+=.65,Se.rotation.set(0,.5*Sn(Me*2.2),.05*Sn(Me*3)),Se.scale.setScalar(1.5*re)}let qt=Q.o-3.5,Te=Q.o>-10.9?ln:0;Ne(Re,l(de.at)+Oe*qt,rt+1.1,Q.y*.8+.22*Qi(Sn(Q.stride*1.9))*Te,xe,Te,Q.stride*1.9,It&&ct>-48,te,Me+1,ct>-20&&ct<14?[Oe,1.6+.4*Sn(Me*11)]:null)}let x=[uo(),uo(),uo(),uo()],Bt=new vt;v.add(Bt),h("crocTail",tt({lump:.5,freq:.3,round:!0,neck:x}),Bt);let wt=9,kt=M(b,En(t,.62),wt);kt.renderOrder=-3;let qe=17.5,Ee=null,it=uo();function lt(te,Me){let de=r.mode==="title"?null:m(Wo,26),Pe=!!de&&Qi(de.at-r.run)<c();if(Bt.visible=kt.visible=Pe,!Pe){Ee=null;return}(!Ee||Ee.q!==de)&&(Ee={q:de,how:null,phi:1.1,h:1.2,jump:!1,n:0});let Oe=de.side,ct=(r.run-de.at)*r.f,De=-ct/Xi(r.speed,4),It=u()&&!Ee.how&&!g.has(de),Wt=.55,At=17.8;Ee.jump&&It&&o.hang(De);let dn=(Ee.how?-1:1)*(1.1+.1*Sn(Me*1.3)),Gt=1.1+.45*Sn(Me*1.9),ln=4,Y=3.2,xe=Oe*r.o>-1.7;if(It&&De<3.6&&De>Wt){let rt=(3.6-De)*2.75;dn=1-.42*(.5-.5*ur(rt)),Gt=5+.5*Sn(rt),Y=6.4,ln=7;let yt=Zp(rt/lo);yt>Ee.n&&(Ee.n=yt,yt%2&&Wp(.5))}else if((It||Ee.how)&&De<=Wt&&De>-Wt){Ee.sung||(Ee.sung=!0,Wp(1));let rt=(Wt-De)/(2*Wt);dn=co(1,-1,Os(rt)),Gt=co(4.4,r.riding?.9:V()&&(xe||Ee.jump)?2.75:1.35,Os(rt*2.6)),Y=4.6,ln=40}It&&r.riding&&De<.36&&(Ee.leap||(Ee.leap=!0,o.hop(6.6))),It&&De<.03&&(g.add(de),r.riding?Ee.how="over":Ee.jump?(Ee.how="over",o.mateHead(P),o.treat(P.setY(P.y-1),3),o.party(1.2),o.count("over")):xe?(Ee.how="swish",r.whirl=1.5,o.spill(),o.hop(4.6),o.slow(5,1),r.shock=1.3,Ms(),ul(),o.count("swish")):(Ee.how="miss",o.count("missed")));let oe=Fs(ln,te);Ee.phi+=(dn-Ee.phi)*oe,Ee.h+=(Gt-Ee.h)*oe,Ee.arch=(Ee.arch??Y)+(Y-(Ee.arch??Y))*Fs(ln,te);let Fe=Ee.phi,st=.1*Sn(Me*2.1);Bt.position.set(l(de.at)+Oe*qe,0,a(de.at)),Bt.rotation.y=Oe*lo/2,x[0].set(0,-.2,0),x[1].set(Oe*Sn(Fe*.35)*At*.3,Ee.arch,-ur(Fe*.35)*At*.3),x[2].set(Oe*Sn(Fe*.75+st)*At*.72,Ee.arch*.75+Ee.h*.4,-ur(Fe*.75+st)*At*.72),x[3].set(Oe*Sn(Fe)*At,Ee.h,-ur(Fe)*At);for(let rt=0;rt<wt;rt++){let yt=(rt+.5)/wt,qt=1-yt;it.set(0,0,0).addScaledVector(x[0],qt*qt*qt).addScaledVector(x[1],3*qt*qt*yt).addScaledVector(x[2],3*qt*yt*yt).addScaledVector(x[3],yt*yt*yt);let Te=Bt.position.x+Oe*it.z,Ue=Bt.position.z-Oe*it.x,y=it.y/_n[1],I=co(4.2,2,yt)*(1+it.y*.05);kt.setMatrixAt(rt,E.compose(C.set(Te-_n[0]*y*.6,.075,Ue-_n[2]*y*.6),S.identity(),T.set(I,1,I)))}kt.instanceMatrix.needsUpdate=!0}let Tt=new vt;v.add(Tt);let Je=[[-1.1,.9,1],[1.2,.5,.85],[.1,-.6,1.1],[.2,1.9,.7]].map(([te,Me,de])=>{let Pe=h("curl",tt({lump:.4,freq:.6,round:!0,glow:.16}),Tt);return Pe.position.set(te,Me,0),Pe.scale.setScalar(de),Pe}),Z=h(b,En(t,.7),v);Z.renderOrder=-3,Z.position.y=.07;let Kt=h(s.hatBush,w,v),ot={t:9};function Ut(te,Me){let de=r.mode==="title"?null:m(yc,24);if(Kt.visible=ot.t<2,Kt.visible){let At=ot.t+=te,dn=ia(1,At/1.7);Kt.position.set(ot.x+ot.s*4.5*dn,ot.y+5.5*At-2.2*At*At,ot.z+(4+9*At)*At),Kt.rotation.set(At*5,At*7,At*3),Kt.scale.setScalar(ia(1,(2-At)*4))}if(!de||Qi(de.at-r.run)>110){U=null,Tt.visible=Z.visible=!1;return}(!U||U.q!==de)&&(U={q:de,n:0,big:0,wind:0,how:null,held:!1,lock:null,t:0});let Pe=U,Oe=(de.at-r.run)/Xi(r.speed,4);if(u()&&!Pe.how&&!g.has(de)){for(let[At,dn,Gt]of[[1,5,.35],[2,3.9,.65],[3,2.8,1]])Oe<dn&&Pe.n<At&&(Pe.n=At,Pe.big=Gt,Pe.wind=-.35*At,dx(At));Oe<1.55&&Pe.n===3&&(Pe.n=4,Pe.big=0,Pe.wind=1.5,Pe.t=0,r.quake=1,fx(),ge.wake=3,Pe.lock=hr(r.o+r.vo*.15,-6,6)),Pe.n<4&&Pe.n>1&&ui()<te*9*Pe.n&&W(1,l(r.run+8)+(ui()-.5)*22,2+ui()*4,a(r.run+4+ui()*16),1,.6,-13),Pe.n===4&&Oe<.02&&(Pe.how=r.riding?"pass":Qi(r.o-Pe.lock)>2.7?"miss":Pe.held?"held":"blown",g.add(de),Pe.how==="held"?(o.mateHead(P),o.treat(P.setY(P.y+.8),3),o.party(1.2),ar(),o.count("held")):Pe.how==="blown"?(o.mateHead(P),r.shock=1.4,o.slow(5,.9),W(8,P.x,P.y,P.z,2,3),Dr(),r.hat?(Kt.geometry=s[r.hat],Object.assign(ot,{t:0,x:P.x,y:P.y,z:P.z,s:r.o>0?-1:1}),r.hat=null,r.lost=!0,o.count("hat")):o.count("blown")):o.count("miss"))}else!Pe.how&&Pe.n<4&&(Pe.n=0,Pe.big=Pe.wind=0);if(Pe.n===4&&(Pe.t+=te,Pe.wind=1.5*Kp(-Xi(0,Pe.t-.9)*2.4),Pe.t<1.5)){for(let At=0;At<2;At++)if(ui()<.55){let dn=34+ui()*14;W(1,l(r.run+dn)+(ui()-.5)*26,1+ui()*5,a(r.run+dn),1,1.2,30+ui()*10)}}let De=Pe.n===4?Pe.how?Pe.t0=(Pe.t0??0)-te*34:Oe*(Xi(r.speed,4)+24):99;if(Tt.visible=Z.visible=Pe.n===4&&De>-22&&De<60&&Pe.lock!==null,!Tt.visible)return;let It=r.run+De,Wt=ia(1,Pe.t*5);Tt.position.set(l(It)+Pe.lock,1.75+.15*Sn(Me*17),a(It)),Tt.scale.setScalar(1.25*Wt),Je.forEach((At,dn)=>{At.rotation.z=-Me*(9+dn*2)+dn}),Z.position.x=Tt.position.x,Z.position.z=Tt.position.z,Z.scale.set(5*Wt,1,3.4*Wt),ui()<te*26&&W(1,Tt.position.x,1.6,Tt.position.z,3,2,20)}let ne={wake:0,look:[0,0],lids:[.42,.42]},Ae=new vt;v.add(Ae);let ae=h("crocFace",d,Ae),Le=h("crocFaceFar",d,Ae),D=_("crocFace"),R=.46,J=tt({lump:.18,freq:.3,round:!0,glow:.06}),he=[-5.1,5.1].map(te=>{let Me=new vt;Me.position.set(te,6.7,-4.6),Ae.add(Me);let de=h("crocEye",J,Me),Pe=h("crocLid",d,Me);return de.rotation.order="YXZ",{g:Me,ball:de,lid:Pe,open:0,v:0}}),me=M(Et(e.zed),tt({lump:.4,freq:.6,round:!0,glow:.22}),3);function Ie(te,Me){let de=bd-r.run,Pe=r.mode!=="title"&&de<c();if(Ae.visible=D.visible=me.visible=Pe,!Pe){ne.wake=0;return}let Oe=l(bd),ct=a(bd)-Ep,De=r.chestT||0,It=r.stage;ae.visible=de<90,Le.visible=!ae.visible,Ae.position.set(Oe,0,ct),D.position.set(Oe,.06,ct),Ae.scale.set(1,1+.018*Sn(B.p*2*lo-.6),1);let Wt=0,At=0;if(It==="go")Wt=de<46&&de>27?.34:0;else if(It==="chest")Wt=De>2&&De%4>2.9?.3:0;else if(It==="open")Wt=De<.8?0:1,De>2.05&&De<2.4&&(Wt=0),De>.8&&De<.8+te*1.5&&ll(),De>2.05&&De<2.05+te*1.5&&Gp();else if(It==="end"){let Gt=(De+.6)%5;Wt=Gt>4.4&&Gt<4.7?0:.85,Gt>4.4&&Gt-te<=4.4&&Gp()}else It==="leap"&&(Wt=De<2.7?1:0,At=De<2.6?1:0);let dn=It==="open"?De>.7:It==="end"||It==="leap"&&De<2.7;ne.wake+=((dn?1:0)-ne.wake)*Fs(5,te),It==="open"&&De>.6&&!ne.told&&(ne.told=!0,ge.wake=6),It==="go"&&(ne.told=!1),P.set(l(r.run)+r.o,1.6,a(r.run)),he.forEach((Gt,ln)=>{let Y=ln?Wt:At;Gt.v+=((Y-Gt.open)*190-Gt.v*22)*te,Gt.open+=Gt.v*te,Gt.lid.rotation.x=co(R,-.72,hr(Gt.open,0,1.1));let xe=P.x-(Oe+Gt.g.position.x),oe=P.y-6.7,Fe=P.z-(ct-4.6),st=hr(bx(xe,Fe),-.45,.45),rt=hr(-bx(oe,Sx(xe,Fe)),-.2,.26),yt=Fs(6,te);Gt.ball.rotation.y+=(st-Gt.ball.rotation.y)*yt,Gt.ball.rotation.x+=(rt-Gt.ball.rotation.x)*yt});for(let Gt=0;Gt<3;Gt++){let ln=(Me/5.4+Gt/3)%1,Y=Os(ln*5)*Os((1-ln)*4)*(1-ne.wake)*(.8+1.7*ln);O(me,Gt,Oe+8.6+3.2*ln+.7*Sn(ln*9+Gt),9.4+9*ln,ct-3+2*ln,Y,0,.25*Sn(Me+Gt),.22*Sn(Me*1.4+Gt*2))}me.instanceMatrix.needsUpdate=!0}let Xe=tt({backdrop:!0,up:!0,round:!0,lump:.07,freq:.3,haze:0,glow:.13}),ge={wake:0,next:9,flick:0},fe=new vt;v.add(fe);let ke=["moonCat","moonShut","moonOpen","moonTail"].map(te=>{let Me=h(te,Xe,fe);return Me.renderOrder=-9.5,Me}),[,Qe,k,we]=ke;we.position.set(2.7,-4,-.6);let ze=[.05,.088,4.9],Ve=[-1.925,.034,3.3];fe.rotation.order="YXZ";function et(te,Me){fe.visible=mt.uStorm.value<.3&&!mt.uMist.value,mt.uMoon.value=fe.visible?1:0;let[de,Pe,Oe]=r.mode==="title"?Ve:ze;P.set(Sn(de)*ur(Pe),Sn(Pe),-ur(de)*ur(Pe)),mt.uSunDir.value.copy(P),fe.position.copy(p.position).addScaledVector(P,300),fe.rotation.set(Pe,-de,0),fe.scale.setScalar(Oe),ge.wake=Xi(0,ge.wake-te),(ge.next-=te)<0&&(ge.next=13+ui()*10,ge.wake=Xi(ge.wake,1.8));let ct=ge.wake>0;ge.flick+=((ct?1:0)-ge.flick)*Fs(4,te),k.visible=ct,Qe.visible=!ct,we.rotation.z=.16*ge.flick*Sn(Me*2.6)}let Ze=24,Lt=3.4,He=M(Et(e.crumbFar),tt({lump:.4,freq:.6,round:!0,glow:.62,tint:[1,.8,.3]}),Ze);function Ft(te){if(He.visible=mt.uWet.value===0,!He.visible)return;let Me=Math.ceil((r.s-(r.mode==="title"||r.back?72:8))/Lt);for(let de=0;de<Ze;de++){let Pe=Me+((de-Me)%Ze+Ze)%Ze,Oe=(Pe%141+141)%141,ct=Pe*Lt,De=te*(.5+.3*$(Oe,3))+Oe,It=nn(ct)+(Oe%2?1:-1)*(6.4+5*$(Oe,1))+1.3*Sn(De),Wt=Os((Qi(ct-r.s)<72?72-Qi(ct-r.s):0)/14)*Os((Sx(It-p.position.x,-ct-p.position.z)-4)/4);O(He,de,It,1.2+2.6*$(Oe,2)+.6*Sn(De*1.7),-ct+1.2*ur(De*.9),(.2+.09*Sn(te*2.2+Oe*2))*Wt)}He.instanceMatrix.needsUpdate=!0}function _t(){if(!u()||r.stage!=="go"||!V()||r.riding)return null;let te=Xi(r.speed,4);if(Ee&&!Ee.how&&!Ee.jump&&!g.has(Ee.q)&&Bt.visible){let Me=(Ee.q.at-r.run)/te;if(Me<1.7&&Me>.08&&Ee.q.side*r.o>-2.4)return{kind:"jump",tb:Me}}if(U&&!U.how&&!U.held&&!g.has(U.q)&&U.n>2)return{kind:"hold"};if(Q&&!Q.how&&!Q.five&&!g.has(Q.g)){let Me=r.run-Q.g.at,de=-Me/te;if(de<2.2&&de>.1&&Q.g.dir*r.o>Q.o+2.3)return{kind:"five"}}return null}function Ke(){let te=_t();return te?(o.count("fed"),te.kind==="jump"?(Ee.jump=!0,o.leap(Xi(0,te.tb-.45)),"jump"):te.kind==="hold"?(U.held=!0,ea(),"hold"):(Q.five=!0,g.add(Q.g),vd(),"five")):!1}return{root:v,step(te,Me){K(te),Be(te,Me),lt(te,Me),Ut(te,Me),Ie(te,Me),et(te,Me),Ft(Me),X(te)},fresh(){Q=Ee=U=null,ot.t=9,Kt.visible=!1;for(let te of z)te.t=9;for(let te of he)te.open=te.v=0;ne.wake=0,ge.wake=0,B.swell=B.wind=0,v.visible=r.place===2,r.place!==2&&(mt.uHeave.value.set(0,0,0,0),mt.uSunDir.value.copy(uc),mt.uMoon.value=0)},shift(te){for(let Me of z)Me.z+=te;ot.z+=te},meal:_t,press:Ke,get five(){let te=_t();return te&&te.kind==="five"||Q&&Q.five&&r.run-Q.g.at<.8?-Q.g.dir:0},get holding(){return!!U&&U.held&&!U.how},drift(te){return Vo.forEach(Me=>{let de=Me.at-r.run;de<36&&de>-5&&(te=Me.dir*1.5)}),Wo.forEach(Me=>{let de=Me.at-r.run;de<32&&de>-4&&(te=Me.side*1.2)}),yc.forEach(Me=>{let de=Me.at-r.run;de<30&&de>-4&&(te=0)}),te},coinAt(te){let Me=Vo.find(Pe=>te>Pe.at-28&&te<Pe.at+10);if(Me)return Me.dir*3.6;let de=Wo.find(Pe=>te>Pe.at-28&&te<Pe.at+9);return de?-de.side*3.6:0},showAll(te){for(let Me of v.children)Me.visible=te;te&&(v.visible=k.visible=Qe.visible=!0)},test:{get walk(){return Q},get lash(){return Ee},get blow(){return U},face:ne,moon:ge,mum:ce,kid:Re,tail:Bt,head:Ae,eyes:he,cat:fe,lungs:B,leaves:z,puff:Tt,hat:Kt}}}var{min:Bs,max:ks,abs:fn,sin:Mn,cos:ws,exp:oa,floor:Qp,atan2:fl,PI:Yn,random:Bn,hypot:e0}=Math,pl=2*Yn,RM=Jt*2+hs,Ur=(i,e,t)=>i<e?e:i>t?t:i,t0=(i,e,t)=>i+(e-i)*t,sa=(i,e)=>1-oa(-i*e),ra=i=>(i=Ur(i,0,1),i*i*(3-2*i)),Ac=(i=0,e=0,t=0)=>new le(i,e,t),wx=1.12;function Ex({scene:i,M:e,blob:t,sheet:n,geo:s,G:r,act:o,X:l,Z:a,seen:c,camera:p,onward:m,met:u}){let g=new vt;i.add(g),g.visible=!1;let v=tt({lump:.42,freq:.55,round:!0}),w=tt({lump:.45,freq:.3,round:!0,snowy:!0,stiff:!0}),d=tt({lump:.5,freq:.13,round:!0,snowy:!0,stiff:!0}),h=tt({lump:.5,freq:.24,round:!0,snowy:!0,stiff:!0,baked:!0}),b=tt({lump:.5,freq:.62,glow:.1,baked:!0,stiff:!0}),M=(y,I,N=g)=>{let L=new at(typeof y=="string"?Et(e[y]):y,I);return L.frustumCulled=!1,N.add(L),L},_=(y=g)=>{let I=new vt;return y.add(I),I},E=new qn(1,1);E.rotateX(-Yn/2);let S=(y,I,N)=>{let L=new Mi(typeof y=="string"?Et(e[y]):y,I,N);return L.frustumCulled=!1,L.instanceMatrix.setUsage(ec),g.add(L),L},f=Object.keys(No),T=Math.max(4,Math.ceil(f.length/4)),C=(y,I=1)=>{let N=No[y]*I,L=12,H=new qn(N*2,N*2,L,L),_e=f.indexOf(y),ee=H.attributes.uv;H.rotateX(-Yn/2);for(let Ce=0;Ce<ee.count;Ce++)ee.setXY(Ce,(_e%4+ee.getX(Ce))/4,(T-1-Qp(_e/4)+ee.getY(Ce))/T);let ve=M(H,En(n,.6));return ve.position.y=.06,ve.renderOrder=-4,ve},P=new un,V=new Gn,$=new Pi(0,0,0,"YXZ"),O=Ac(),q=Ac(),F=Ac(),z=()=>r.mode==="collect"||r.mode==="both",W=(y,I)=>{let N=Mn(y*91.7+I*47.3)*9301.7;return N-Qp(N)},X=(y,I,N,L,H,_e,ee=_e,ve=_e,Ce=0,Ge=0,je=0)=>y.setMatrixAt(I,P.compose(q.set(N,L,H),V.setFromEuler($.set(Ce,Ge,je)),O.set(_e,ee,ve))),B=y=>y.lane&&ft.on?Uo(y.at,y.lane):l(y.at),U=y=>!y.lane||y.lane===ft.lane,K=()=>r.mode!=="title",pe=(y,I)=>{let N=y.filter(U);return r.back?N.findLast(L=>L.at<r.run+I):N.find(L=>r.run<L.at+I)},j=y=>y.reduce((I,N)=>!I||fn(N.at-r.run)<fn(I.at-r.run)?N:I,null),G=()=>ks(r.speed,4),ue=y=>K()&&fn(y-r.run)<c(),ce=60,Re=S("woolTuft",v,ce),Q=Array.from({length:ce},()=>({t:9,life:1}));function Se(y,I,N,L,H,_e,ee=0){for(let ve of Q){if(!y)break;if(ve.t<ve.life)continue;y--;let Ce=Bn()*pl;Object.assign(ve,{t:0,life:1.3+Bn()*1,x:I+(Bn()-.5)*H,y:N+(Bn()-.5)*H*.5,z:L+(Bn()-.5)*H,vx:ws(Ce)*_e,vy:_e*(.3+Bn()*.7),vz:Mn(Ce)*_e+ee,r:Bn()*6,w:(Bn()-.5)*7,k:.5+Bn()*.55})}}function ye(y){let I=0;for(let N of Q)N.t+=y,!(N.t>=N.life)&&(N.vy-=5*y,N.vx*=oa(-.9*y),N.x+=N.vx*y,N.y=ks(.15,N.y+N.vy*y),N.z+=N.vz*y,N.r+=N.w*y,X(Re,I++,N.x,N.y,N.z,N.k*Bs(1,N.t*8,(N.life-N.t)*4,ks(0,e0(N.x-p.position.x,N.z-p.position.z)-1.5)/4),void 0,void 0,N.r,N.r*.7,N.r*.4));Re.count=I,Re.visible=I>0,Re.instanceMatrix.needsUpdate=!0}let re=[["sheepFine",10],["sheep",22],["sheepFar",26],["sheepDot",26]].map(([y,I])=>S(y,v,I)),Ne=S(E,En(t,.62),60),Be=[0,0,0,0],x=0;Ne.renderOrder=-3;let Bt=(y,I,N,L,{pitch:H=0,k:_e=1,squash:ee=0,fine:ve=!1,top:Ce=0}={})=>{let Ge=e0(y-p.position.x,N-p.position.z),je=ve?0:Ge<36?1:Ge<105?2:3,ht=re[je];if(Be[je]<ht.instanceMatrix.count&&X(ht,Be[je]++,y,I,N,_e*(1+ee*.5),_e*(1-ee),_e*(1+ee*.5),H,L),Ce||x>=60||Ge>170)return;let nt=ks(0,I)/_n[1]*.7,$e=(2.5+I*.12)*_e;X(Ne,x++,y-_n[0]*nt,.05,N-_n[2]*nt,$e,1,$e)},wt=19,kt={said:0,next:0,moo:8};function qe(y,I){kt.next-=y,kt.moo-=y,kt.moo<0&&K()&&(kt.moo=14+Bn()*14,yx(.9+Bn()*.25,.35+Bn()*.3));let N=K()?r.run:r.s,L=K()&&!r.back?24:150,H=Math.ceil((N-(r.back?280:L))/wt),_e=Qp((N+(r.back?24:K()?285:60))/wt);for(let ee=H;ee<=_e&&ee<H+24;ee++){let ve=ee*wt+6*W(ee,1),Ce=ft.on?Pn(ve):0,Ge=Ce?ee%2?1:-1:0,je=Ge&&Ce<26?Ge:W(ee,2)<.5?-1:1,ht=Ge*Ce+je*(10.3+.7*W(ee,3));if(W(ee,5)<.22||ad(ve,ht)||K()&&ve>RM-20)continue;let nt=Nn(ve)+ht,$e=K()?a(ve):-ve,Dt=ve-N,Rt=fn(Dt)<24&&(!Ge||Ge===ft.lane||!ft.lane),bt=Rt?ra((24-fn(Dt))/8):0,pn=I*8.5+ee*2,dt=fn(Mn(pn))*bt*.95,zn=fl(-(l(r.run)+r.o-nt),-(-r.s-$e)),sn=W(ee,4)*pl;Bt(nt,dt,$e,sn+fl(Mn(zn-sn),ws(zn-sn))*bt,{k:1.08,pitch:.16*ws(pn)*bt,squash:.1*bt*(fn(Mn(pn))<.25?1:-.4)}),Rt&&kt.said!==ee&&kt.next<0&&Dt<16&&K()&&(kt.said=ee,kt.next=6+Bn()*6,Nr(.9+.35*W(ee,6),.5))}}let Ee=M("welcome",w),it=C("welcome"),lt=M("signpost",w),Tt=C("signpost",1.25);lt.scale.setScalar(1.25);function Je(y){if(Ee.visible=it.visible=ue(io),Ee.visible){let I=Nn(io),N=a(io),L=ra((26-fn(io-r.run))/10);Ee.position.set(I,0,N),it.position.set(I,.06,N),[[-4.6,.5],[5.2,-.4]].forEach(([H,_e],ee)=>{let ve=y*8+ee*1.7;Bt(I+H,11.46+fn(Mn(ve))*.6*L,N,Yn+_e,{k:.95,pitch:.12*ws(ve)*L,top:1})})}lt.visible=Tt.visible=ue(qo),lt.visible&&(lt.position.set(Nn(qo),0,a(qo)),Tt.position.set(Nn(qo),.06,a(qo)))}let Z=["shed","shedFar","shedDot"].map(y=>{let I=M(y,w);return I.scale.setScalar(wx),I}),Kt=C("shed",wx),ot={cut:!1,done:!1};function Ut(y){let I=qi-r.run,N=ue(qi),L=fn(I)<62?0:fn(I)<150?1:2;Z.forEach((H,_e)=>{H.visible=N&&_e===L,H.position.set(Nn(qi),0,a(qi))}),Kt.visible=N,Kt.position.set(Nn(qi),.06,a(qi)),!(!N||!m())&&(!ot.cut&&I<11&&I>0&&(ot.cut=!0,xx()),ot.cut&&!ot.done&&I>-8&&Bn()<y*26&&Se(1,l(r.run)+r.o+(Bn()-.5)*3,1.2+Bn()*2.4,a(r.run+2),1,2.4),!ot.done&&I<.5&&I>-20&&(ot.done=!0,r.riding||(o.wool(!0),o.party(1.5),o.count("woolly")),Se(24,l(r.run)+r.o,2,a(r.run),2.6,4.4,-r.speed*.6),Nr(.75,1)))}let ne=8,Ae=1.15,ae=null,Le=0;function D(y,I){let N=K()?pe(ja,26)||j(ja):null;if(!N||!ft.on||fn(N.at-r.run)>c()){ae=null;return}(!ae||ae.q!==N)&&(ae={q:N,how:null,wait:0,said:!1,crew:Array.from({length:ne},(ee,ve)=>({i:ve,run:N.at-11+ve*3.1,o:-10.6-2.4*W(ve,1),y:0,t:-1,done:!1,yaw:0,paid:!1}))});let L=U(N)&&ft.lane&&m()&&!u.has(N),H=N.at-r.run;L&&H<74&&!ae.said&&(ae.said=!0,Nr(.8,.9),Nr(1.1,.7,.25)),L&&!ae.how&&(!z()&&H<30?R():r.speed<1.2&&H<22&&(ae.wait+=y,ae.wait>3.2&&(ae.how="shoo",u.add(N),qp(),o.count("shoo")))),ae.how==="leap"&&H<-16&&u.add(N);let _e=r.riding?7.6:5;for(let ee of ae.crew){let ve=B(N)-Nn(N.at),Ce=()=>Nn(ee.run)+N.lane*Pn(ee.run)+ee.o,Ge=a(ee.run),je=ee.o,ht=5.2,nt=0,$e=0,Dt=Yn/2*.2*(ee.i%3-1),Rt=0;if(ee.t>=0){ee.t+=y/Ae;let bt=Bs(1,ee.t);ee.o=t0(ee.from,ee.to,bt),ee.y=_e*4*bt*(1-bt),nt=.75*(.5-bt),Dt=-Yn/2,$e=-.1,!ee.paid&&bt>.5&&(ee.paid=!0,ee.i%2&&o.treat(F.set(Ce(),ee.y,Ge),1)),bt>=1&&(ee.t=-1,ee.y=0,ee.done=!0,ee.land=0,Fi())}else{ae.how==="leap"&&!ee.done?(je=-6.3,ht=13,L&&ee.run-r.run<G()*Ae*.5+3.6&&ee.run>r.run-3&&(ee.t=0,ee.from=ee.o,ee.to=2*r.o-ee.o,hl(),Nr(.9+ee.i*.07,.6),o.count("leaps"))):ae.how==="shoo"?(je=9.2+2*W(ee.i,2),ht=6):ee.done?(je=ks(ee.o,8.4+2*W(ee.i,2)),ht=3):L&&H<66&&(je=(ee.i%3-1)*2.7+.8*W(ee.i,3));let bt=Ur((je-ee.o)*6,-ht,ht);ee.o+=bt*y,Rt=Bs(1,fn(bt)/2),Rt>.2?Dt=bt>0?-Yn/2:Yn/2:ee.done?Dt=-Yn/2+1.2*W(ee.i,4):Dt=Yn+.5*Mn(ee.i*2),ee.y=fn(Mn(I*11+ee.i))*.42*Rt,nt=.1*Mn(I*11+ee.i)*Rt,ee.land=(ee.land??9)+y,ee.land<.5&&($e=.22*oa(-ee.land*8)*ws(ee.land*24))}ee.yaw+=fl(Mn(Dt-ee.yaw),ws(Dt-ee.yaw))*sa(12,y),Bt(Ce(),ee.y,Ge,ee.yaw,{pitch:nt,squash:$e,fine:ee.t>=0||fn(ee.run-r.run)<9&&ae.how==="leap",k:1.12})}}let R=()=>{ae.how="leap",gx(),o.party(.9),o.count("whistle")},J=[0,1].map(()=>{let y=_(),I=_(y),N=M("rooLegs",v,I),L=M("rooTail",v,I);M("rooBody",v,I),N.position.set(0,1.1,.18),L.position.set(0,.95,.62),y.rotation.order="YXZ";let H=M(E,En(t,.66));return H.renderOrder=-3,{g:y,body:I,legs:N,tail:L,sh:H,q:null}}),he=.56,me=[],Ie=()=>{me=$g.filter(()=>Bn()<.38).map(y=>({...y,side:Bn()<.5?-1:1,early:1.75+Bn()*.75,stops:Bn()<.4}))};function Xe(y,I){let N=K()?me.filter(L=>ft.on&&fn(L.at-r.run)<c()&&(L.at>r.run-40||r.back)).sort((L,H)=>fn(L.at-r.run)-fn(H.at-r.run)).slice(0,2):[];for(let L of J)if(!N.includes(L.q)){let H=N.find(_e=>!J.some(ee=>ee.q===_e));L.q=null,H&&Object.assign(L,{q:H,o:H.side*11.4,y:0,k:0,how:null,wait:0,yaw:-H.side*.6,hop:0,land:9,calm:0})}for(let L of J){if(L.g.visible=L.sh.visible=!!L.q,!L.q)continue;let H=L.q,_e=H.at-r.run,ee=_e/G(),ve=U(H)&&m()&&!u.has(H)&&(H.lane?!!ft.lane:!0),Ce=0,Ge=.95,je=-H.side*.6+.3*Mn(I*.7);ve&&!L.how&&ee<H.early&&_e>3&&(L.how="go",Ms()),ve&&L.how==="go"&&H.stops&&!L.stopped&&fn(L.o)<1.4&&L.hop===0&&_e>2&&(L.stopped=!0,L.how="stare"),L.how==="stare"&&(L.wait+=y,(L.wait>1.5||_e<-4)&&(L.how="go")),L.how&&(L.calm-=y,_e<-10&&u.add(H)),L.how==="go"?Ce=6.4:L.how==="away"?(Ce=8.6,Ge=1.7):L.how==="over"&&(Ce=9.5,Ge=4.2);let ht=L.dir||-H.side,nt=L.o*ht>13.5;if(Ce&&!nt){let sn=L.how==="over"?.95:L.how==="away"?.72:he;L.hop+=y/sn,L.o+=ht*Ce*y,L.y=Ge*4*L.hop*(1-L.hop),je=ht>0?-Yn/2:Yn/2,L.hop>=1&&(L.hop=0,L.y=0,L.land=0,fn(_e)<40&&hl(),L.how!=="go"&&(L.how="away"))}else L.hop>0?(L.hop=Bs(1,L.hop+y/he),L.y=Ge*4*L.hop*(1-L.hop),L.hop>=1&&(L.hop=0,L.land=0)):(L.y=0,L.how==="stare"?je=Yn:nt&&(je=ht>0?-2.4:2.4));let $e=L.o-r.o;ve&&L.how&&L.how!=="away"&&L.how!=="over"&&!r.riding&&L.y<2&&_e>.5&&_e<4.4&&fn($e)<1.95?(u.add(H),L.how="over",L.hop=.02,L.dir=$e<0?-1:1,o.bump(),o.spill(),ar(.4),o.count("roo")):ve&&L.how&&_e<.4&&(u.add(H),o.count("rooPast")),L.land+=y,L.yaw+=fl(Mn(je-L.yaw),ws(je-L.yaw))*sa(10,y);let Dt=L.hop,Rt=Dt>0?Mn(Dt*Yn):0,bt=.16*oa(-L.land*7)*ws(L.land*22),pn=B(H)+L.o,dt=a(H.at);L.g.position.set(pn,L.y,dt),L.g.rotation.y=L.yaw,L.g.scale.set(1+bt*.5,1-bt,1+bt*.5),L.body.rotation.x=-.42*Rt+.03*Mn(I*1.7),L.legs.rotation.x=Dt>0?(Dt<.6?-1*Mn(Dt/.6*Yn*.5):t0(-1,.45,(Dt-.6)/.4))+.42*Rt:0,L.tail.rotation.x=Dt>0?-.45*Rt+.42*Rt:0;let zn=L.y/_n[1]*.7;L.sh.position.set(pn-_n[0]*zn,.06,dt-_n[2]*zn),L.sh.scale.set(2.9+L.y*.2,1,2.9+L.y*.2)}}let ge=()=>J.find(y=>y.q&&U(y.q)&&m()&&!u.has(y.q)&&(y.how==="go"||y.how==="stare")&&y.q.at-r.run>3&&(y.q.at-r.run)/G()<1.9&&fn(y.o)<6),fe=_(),ke=["bigBody","bigBodyFar"].map(y=>M(y,d,fe)),Qe=_(fe),k=[M("bigHead",d,Qe),M("bigEyes",v,Qe),M("bigLids",d,Qe),M("bigHeadFar",d,Qe)],we=M("bigTail",d,fe),ze=C("bigBody");Qe.position.set(-10.8,14.6,1.6),we.position.set(9,14,0),Qe.rotation.order="YXZ";let Ve={shake:9,said:!1,tickle:!1};function et(y,I){let N=xi.at-r.run,L=ft.on&&ue(xi.at);if(fe.visible=ze.visible=L,!L)return;let H=B(xi),_e=a(xi.at),ee=U(xi)&&ft.lane&&m()&&!u.has(xi),ve=ra((26-fn(N))/14)*(ft.lane===1?1:0);Ve.shake+=y;let Ce=oa(-Ve.shake*1.4)*Mn(Ve.shake*17);fe.position.set(H,0,_e),fe.rotation.z=.022*Ce,fe.scale.set(1,1+.008*Mn(I*1.2)+.02*Ce,1),ze.position.set(H,.06,_e),ke.forEach((bt,pn)=>{bt.visible=fn(N)>95==!!pn}),k[0].visible=fn(N)<=95,k[3].visible=!k[0].visible,ee&&N<62&&!Ve.said&&(Ve.said=!0,Nr(.42,1)),o.mateHead(F);let Ge=F.x-(H-10.8),je=F.y-14.6,ht=F.z-(_e+1.6),nt=Ur(fl(Ge,fn(ht)+6),-.85,1),$e=Ur(-fl(je,e0(Ge,ht)),-.2,.62),Dt=sa(3.5,y);Qe.rotation.y+=((N>-4?nt:.2)-Qe.rotation.y)*Dt,Qe.rotation.x+=((N>-4?$e*t0(.5,1,ve):0)-Qe.rotation.x)*Dt,Qe.rotation.z=.05*Mn(I*1.1)+.05*Ce;let Rt=Mn(I*.8)>.985||Ve.shake<.9;if(k[1].visible=!Rt,k[2].visible=Rt,we.rotation.z=(.1+.32*oa(-Ve.shake*.6))*Mn(I*(Ve.shake<4?11:3)),ee&&N<.4){u.add(xi);let bt=Ve.tickle||!z();Ve.shake=bt?0:2,bt?(o.treat(F.set(l(r.run)+r.o,6.6,a(r.run)-1),4),o.party(1.6),ar(),Nr(.5,1,.35),Se(14,l(r.run)+r.o,6.6,a(r.run+1),4,1.6,-r.speed*.7),o.count("tickle")):(Nr(.42,.8),o.count("under"))}}let Ze=14.6,Lt=15,He=8.75,Ft=.42,_t=6.4,Ke=M("swing",h),te=M("bigRotor",h),Me=M("dish",h),de=C("swing"),Pe=M(E,En(t,.7));te.rotation.order="YXZ",Pe.renderOrder=-3;let Oe=[55,115,180,245,305],ct=S(s.coin,b,Oe.length),De={q:null,a:0,t:-1,got:0};function It(y,I){let N=K()?pe(Qa,60)||j(Qa):null,L=!!N&&ft.on&&fn(N.at-r.run)<c();for(let Rt of[Ke,te,Me,de,Pe,ct])Rt.visible=L;if(!L){De.q=null,r.fly=null;return}De.q!==N&&(De={q:N,a:ft.lane?0:1,t:-1,got:0});let H=B(N),_e=a(N.at),ee=_s(N.at,N.lane*Pn(N.at)),ve=N.at-r.run,Ce=Wt(N),Ge=null;if(De.t>=0){let Rt=De.a;De.t+=y;let bt=Bs(1,De.t/_t);for(De.a=pl*(bt-.85*Mn(pl*bt)/pl),Rt<.35&&De.a>=.35&&ul(),Rt<Yn&&De.a>=Yn&&(cl(),o.party(1.6));De.got<Oe.length&&De.a>Oe[De.got]*Yn/180;){let pn=Oe[De.got++]*Yn/180;o.treat(F.set(H,ee+Lt-(Ze-4.6)*ws(pn),_e-(Ze-4.6)*Mn(pn)),1)}bt>=1&&(De.t=-1,De.a=0,De.done=!0,u.add(N),Fi(),o.count("ride"))}else Ce?(De.a+=(.035*Mn(I*1.4)*ra((fn(ve)-9)/6)-De.a)*sa(2.5,y),ve<.14&&ve>-2&&fn(De.a)<.05&&(De.t=0,ll(),o.party(1.2))):ft.lane!==N.lane?De.a=(De.a+y*.45)%pl:(ve<-5.5||ve>9||!De.done)&&(De.a+=(Yn-De.a)*sa(1.8,y));let je=De.a,ht=H,nt=ee+Lt-Ze*ws(je),$e=_e-Ze*Mn(je);Ke.position.set(H-He,ee,_e),Ke.rotation.y=Yn/2,te.position.set(H-He+6,ee+Lt,_e),te.rotation.set(0,Yn/2,Yn+je),Me.position.set(ht,nt,$e),Me.rotation.set(.04*Mn(I*2.3),je,.05*Mn(I*1.7)*(De.t>=0?1:.3)),de.position.set(H-He,.06,_e);let Dt=nt-ee-.4;Pe.position.set(ht-_n[0]*Dt*.35,.07,$e-_n[2]*Dt*.35),Pe.scale.set(7.2+Dt*.05,1,7.2+Dt*.05),ct.visible=!u.has(N)&&ft.lane===N.lane&&!r.riding,Oe.forEach((Rt,bt)=>{let pn=Rt*Yn/180,dt=bt<De.got;X(ct,bt,H,ee+Lt-(Ze-4.6)*ws(pn),_e-(Ze-4.6)*Mn(pn),dt?0:1.1,void 0,void 0,0,I*2+bt)}),ct.instanceMatrix.needsUpdate=!0,U(N)&&ft.lane&&(De.t>=0||De.done||Ce)&&fn(ve)<6&&(Ge={y:De.t>=0?Ze*(1-ws(je))+Ft:Ft*ra((4.9-fn(ve))/1.3),z:De.t>=0?-Ze*Mn(je):0,on:De.t>=0}),r.fly=Ge}let Wt=y=>U(y)&&!!ft.lane&&m()&&!r.riding&&!u.has(y)&&r.stage==="go",At=_(),dn=[[-1.1,.9,1],[1.2,.5,.85],[.1,-.6,1.1],[.2,1.9,.7]].map(([y,I,N])=>{let L=M("curl",tt({lump:.4,freq:.6,round:!0,glow:.16,stiff:!0}),At);return L.position.set(y,I,0),L.scale.setScalar(N),L}),Gt=M(E,En(t,.7));Gt.renderOrder=-3,Gt.position.y=.07;let ln=M(s.hatBush,v),Y={t:9},xe=null,oe=0;function Fe(y,I){if(ln.visible=Y.t<2,ln.visible){let ee=Y.t+=y,ve=Bs(1,ee/1.7);ln.position.set(Y.x+Y.s*4.5*ve,Y.y+5.5*ee-2.2*ee*ee,Y.z+(4+9*ee)*ee),ln.rotation.set(ee*5,ee*7,ee*3),ln.scale.setScalar(Bs(1,(2-ee)*4))}let N=o.sky().wind||0,L=K()&&ft.on&&ft.lane?pe(Pp,24):null,H=L&&fn(L.at-r.run)<100?xe&&xe.q===L?xe:xe={q:L,big:0,n:0,how:null,held:!1,lock:null,t:0}:xe=null,_e=N*(.42+.2*Mn(I*1.3)+.12*Mn(I*3.1))-.05*Mn(I*.9);if(At.visible=Gt.visible=!1,H){let ee=(L.at-r.run)/G();if(m()&&!H.how&&!u.has(L)){if(ee<3.6&&H.n<1&&(H.n=1,H.big=.55,Xp(.5,2.6)),ee<1.6&&H.n===1&&(H.n=2,H.big=1.7,H.t=0,H.lock=Ur(r.o+r.vo*.15,-6,6),Xp(1,2)),H.n===2&&ee<.02){u.add(L),o.mateHead(F);let Ce=fn(r.o-H.lock)<2.9;o.woolly()&&(o.wool(!1),Se(46,l(r.run)+r.o,2,a(r.run),3.2,4.6,9),yd(),o.count("fleeced")),H.how=r.riding?"pass":H.held?"held":Ce?"blown":"miss",H.how==="held"?(o.treat(F.setY(F.y+.8),3),o.party(1.2),ar(),o.count("held")):H.how==="blown"?(r.shock=1.3,o.slow(5.5,.9),Dr(),r.hat&&(ln.geometry=s[r.hat],Object.assign(Y,{t:0,x:F.x,y:F.y,z:F.z,s:r.o>0?-1:1}),r.hat=null,r.lost=!0,o.count("hat"))):o.count("miss")}}else H.how||(H.n=0,H.big=0);if(H.n===2){H.t+=y,H.big=1.7*oa(-ks(0,H.t-1.7)*2.2),H.t<2.2&&Bn()<y*14&&Se(1,l(r.run+20+Bn()*20)+(Bn()-.5)*22,1+Bn()*4,a(r.run+24+Bn()*14),1,1.2,26+Bn()*10);let Ce=H.how?H.d0=(H.d0??0)-y*34:ee*(G()+22);At.visible=Gt.visible=Ce>-22&&Ce<60;let Ge=r.run+Ce,je=Bs(1,H.t*5);At.position.set(l(Ge)+H.lock,1.75+.15*Mn(I*17),a(Ge)),At.scale.setScalar(1.3*je),dn.forEach((ht,nt)=>{ht.rotation.z=-I*(9+nt*2)+nt}),Gt.position.x=At.position.x,Gt.position.z=At.position.z,Gt.scale.set(5*je,1,3.4*je),Bn()<y*20&&Se(1,At.position.x,1.6,At.position.z,3,2,18)}_e=ks(_e,H.big*(1+.12*Mn(I*11)))}oe+=(_e-oe)*sa(_e>oe?5:2.2,y),mt.uHeave.value.set(0,0,0,oe),o.mills(Ur(ks(N*.7,oe*.8),0,1.4)),Tc(K()?Ur(N*.6+(H?H.big*.35:0),0,1):0)}let st=null;function rt(){let y=Jg.find(I=>r.run>I+2&&r.run<I+7);y&&y!==st&&ft.lane===-1&&m()&&r.stage==="go"&&r.speed>6&&r.y<.05&&(st=y,o.hop(4.4),Ms(),o.party(.7),o.count("hop"))}function yt(){if(!m()||r.stage!=="go"||!z())return null;if(ae&&!ae.how&&U(ae.q)&&ft.lane&&!u.has(ae.q)){let y=ae.q.at-r.run;if(y<44&&y>8)return{kind:"whistle"}}if(ge())return{kind:"horn"};if(!Ve.tickle&&U(xi)&&ft.lane&&!u.has(xi)){let y=(xi.at-r.run)/G();if(y<1.9&&y>.1)return{kind:"tickle",tb:y}}return xe&&!xe.how&&!xe.held&&xe.n>0&&!r.riding&&!u.has(xe.q)?{kind:"hold"}:null}function qt(){let y=yt();if(!y)return!1;if(o.count("fed"),y.kind==="whistle")R();else if(y.kind==="horn"){let I=ge();u.add(I.q),I.how="over",I.hop=ks(I.hop,.02),I.dir=I.o-r.o<0?-1:1,qp(),o.party(1),o.treat(F.set(B(I.q)+I.o,2.4,a(I.q.at)),2),o.count("toot")}else y.kind==="tickle"?(Ve.tickle=!0,o.leap(ks(.1,y.tb))):(xe.held=!0,ea());return y.kind}let Te=()=>De.t>=0,Ue={on:!1,p:Ac(),l:Ac()};return{root:g,meal:yt,press:qt,step(y,I){Be.fill(0),x=0,Je(I),Ut(y),D(y,I),Xe(y,I),et(y,I),It(y,I),Fe(y,I),rt(),qe(y,I),ye(y),re.forEach((N,L)=>{N.count=Be[L],N.visible=Be[L]>0,N.instanceMatrix.needsUpdate=!0}),Ne.count=x,Ne.instanceMatrix.needsUpdate=!0},fresh(){g.visible=r.place===3,ae=xe=st=null,Ie();for(let y of J)y.q=null;Ve={shake:9,said:!1,tickle:!1},De={q:null,a:0,t:-1,got:0},ot={cut:!1,done:!1},Y.t=9,ln.visible=!1,oe=0,r.fly=null,o.wool(!1);for(let y of Q)y.t=9;r.place===3?mt.uHeave.value.set(0,0,0,0):Tc(0)},shift(y){for(let I of Q)I.z+=y;Y.z+=y},five:0,get holding(){return!!xe&&xe.held&&!xe.how},get tied(){return Te()||!!De.q&&Wt(De.q)&&fn(De.q.at-r.run)<9},speed(y){if(Te())return 0;let I=N=>{let L=N-r.run;L>-2&&(y=Bs(y,ks(L*1.5,L<.12?0:.8)))};if(De.q&&Wt(De.q)&&I(fn(De.a)<.12||De.q.at-r.run<6?De.q.at:De.q.at-9),ae&&U(ae.q)&&ft.lane&&m()){let N=ae.q.at-r.run;!ae.how&&!u.has(ae.q)&&N<60?I(ae.q.at-17):ae.how==="leap"&&N<20&&N>-14?y=Bs(y,7.2):ae.how==="shoo"&&N>4&&ae.crew.some(L=>L.o<5)&&(y=Bs(y,1.5))}return y},edge(y,I,N){if(N(io,2,5.4),N(qi,8,3.3),ft.lane===1&&N(xi.at,8,3.8),ft.lane===-1)for(let L of Qa)I<0&&N(L.at,5,4.4);return y},inner(y){let I=Pn(r.run);return ft.lane&&y===-ft.lane&&I>.8?Ur(I-7,1.4,8.8):8.8},drift(y){return De.q&&Wt(De.q)&&De.q.at-r.run<24?0:r.run>qi-20&&r.run<qi+10?Ur(y,-2.6,2.6):y},wander(y){return y*.8},gaze(y){let I=ae&&ae.how==="leap"&&ae.q.at+12>r.run||K()&&ft.lane===1&&!r.back&&r.run>xi.at-75&&r.run<xi.at-6;return Le+=((I?1:0)-Le)*sa(2,y),Le},low(){return ra((r.run-qi+12)/8)*ra((qi+24-r.run)/8)},busy(y,I){return fn(y-qi)<16||[xi,...ja,...Pp].some(N=>N.lane===I&&y>N.at-46&&y<N.at+18)||me.some(N=>(N.lane||0)===I&&y>N.at-24&&y<N.at+8)},tight(y,I){return fn(y-qi)<11||fn(y-io)<3||[xi,...Qa].some(N=>N.lane===I&&fn(y-N.at)<11)||ja.some(N=>N.lane===I&&y>N.at-18&&y<N.at+17)},camera(y,I){if(!Te()&&!(Ue.on&&De.done&&De.q.at-r.run>-3))return Ue.on=!1,!1;Ue.on=!0;let N=r.fly||{y:0,z:0},L=B(De.q),H=a(De.q.at);return y.set(L+18.5,5.4+.62*N.y,H+15.5+.35*N.z),I.set(L-1.5,2.6+.8*N.y,H-1+.7*N.z),!0},showAll(y){for(let I of g.children)I.visible=y;if(y){g.visible=!0;for(let I of[...re,Ne,Re,ct])I.count=1}},test:{roos:J,get leaps(){return me},set leaps(y){me=y},get mob(){return ae},get huge(){return Ve},get wheel(){return De},get blow(){return xe},get shorn(){return ot},get air(){return oe}}}}var ei=Jt*2+hs,la=[{at:Oo,side:-1},{at:Oo+Jt,side:1}],fo=[{at:Ji,sharks:1},{at:Ji+Jt,sharks:2}],n0=[{at:to},{at:to+Jt}],Sd=i=>i.place===3?bc.filter(e=>!e.lane||e.lane===ft.lane):n0,i0=i=>i.place?[]:fo,Tx=ei-8.5,Md=1.7,Ax=1,CM=8.5,Rc=2.5,Rx=5,{min:dr,max:oi,abs:jn,sin:Vt,cos:aa,exp:Px,atan2:IM,asin:PM,floor:wd,PI:hi,random:es,sign:LM}=Math,yi=(i,e,t)=>i<e?e:i>t?t:i,ho=(i,e,t)=>i+(e-i)*t,fr=(i,e)=>1-Px(-i*e),ts=i=>(i=yi(i,0,1),i*i*(3-2*i)),Qn=(i=0,e=0,t=0)=>new le(i,e,t),Cx=[[la[0],{...la[0],at:Oo-Jt}],[fo[0],{...fo[0],at:Ji-Jt}]],Ix=(i,e,t)=>i<e&&i>-t,ml=()=>mt.uMist.value?Fo+12:290;function Lx({scene:i,M:e,geo:t,bigShadow:n,greenShadow:s,wildShadow:r,farmShadow:o,blob:l,G:a,ptr:c,camera:p,act:m}){let u=(Y,xe,oe)=>{let Fe=new at(t[Y]||(t[Y]=Et(e[Y])),xe);return Fe.frustumCulled=!1,oe.add(Fe),Fe},g=(Y,xe=1,oe=rc,Fe=n,st=2)=>{let rt=oe[Y]*xe,yt=new qn(rt*2,rt*2,6,6),qt=Object.keys(oe).indexOf(Y),Te=yt.attributes.uv;yt.rotateX(-hi/2);for(let y=0;y<Te.count;y++)Te.setXY(y,(qt%4+Te.getX(y))/4,(st-1-wd(qt/4)+Te.getY(y))/st);let Ue=new at(yt,En(Fe,.66));return Ue.position.y=.06,Ue.renderOrder=-4,Ue.frustumCulled=!1,i.add(Ue),Ue},v=(Y,xe)=>a.back?Y.findLast(oe=>oe.at<a.run+xe):Y.find(oe=>a.run<oe.at+xe),w=Y=>jn(Y.at-a.run)<ml(),d=()=>a.f>0&&!(a.turn>0),h=new Set,b=Y=>nn(a.s+Y-a.run),M=Y=>-(a.s+Y-a.run),_=Y=>Y.lane&&ft.on?Uo(Y.at,Y.lane):b(Y.at),E=()=>a.place===3?Me:te,S=tt({lump:.5,freq:.2,round:!0}),f=tt({lump:.4,freq:.6,round:!0}),T=(Y,xe,oe,Fe,st,rt,yt)=>{let qt=new vt,Te=new vt,Ue=[Qn(),Qn(),Qn(),Qn()];i.add(qt),u(Y,S,qt),u(xe,tt({lump:.5,freq:.2,round:!0,neck:Ue}),qt),Te.rotation.order="YXZ",Te.scale.setScalar(rt),qt.add(Te),u(oe,f,Te);let y=u(Fe,f,Te),I=u("hatBush",f,Te);return y.position.set(...st),I.visible=!1,{root:qt,head:Te,jaw:y,snack:I,bend:Ue,shades:yt}},C=g("snapPot",1,Zh,s,4),P=[T("dinoBody","dinoNeck","dinoHead","dinoJaw",[0,-.08,0],1,[g("dinoLeft"),g("dinoRight")]),T("snapPot","snapStalk","snapHead","snapJaw",[0,-.04,-.1],1.18,[C,C])],V=new qn(1,1);V.rotateX(-hi/2);let $=new at(V,En(l,.85));$.renderOrder=-3,$.frustumCulled=!1,i.add($);let O=Qn(),q=Qn(),F=Qn(),z=Qn(),W=Qn(),X=null;function B(Y,xe){if(a.place>1){for(let Xt of P){Xt.root.visible=!1;for(let Nt of Xt.shades)Nt.visible=!1}$.visible=!1,X=null;return}let oe=a.place===1,Fe=P[a.place],st=Fe.root,rt=Fe.head,{jaw:yt,snack:qt,bend:Te}=Fe,Ue=P[1-a.place];Ue.root.visible=!1;for(let Xt of Ue.shades)Xt.visible=!1;let y=a.mode==="title",I=y?Cx[0].find(Xt=>Ix(Xt.at-a.run,80,ml())):v(la,34);st.visible=!!I&&w(I);let N=!y&&!a.riding&&d()&&!(I&&h.has(I));if(Fe.shades.forEach((Xt,Nt)=>{Xt.visible=st.visible&&(oe||(I.side<0?Nt===0:Nt===1))}),$.visible=st.visible,!st.visible){X=null;return}let L=I.side,H=b(I.at)+L*10.6,_e=M(I.at+2.6),ee=b(I.at);(!X||X.d!==I)&&(X={d:I,t:99,how:null,lock:null},O.set(ee+L*6.5,7.2,M(I.at-1)),qt.visible=!1),st.position.set(H,oe?0:.06*Vt(xe*1.7),_e),st.rotation.y=_g[L>0?0:1],Fe.shades.forEach(Xt=>{Xt.position.x=H,Xt.position.z=_e});let ve=(I.at+1.3-a.run)/oi(a.speed,4);m.mateHead(W);let Ce=3,Ge=oe?.16+.14*oi(0,Vt(xe*2.2)):.08+.05*Vt(xe*2),je=oe?.1*Vt(xe*1.6):0;if(q.set(ee+L*(6.2+.7*Vt(xe*.9)),7.1+.35*Vt(xe*1.3),M(I.at-1)),F.copy(W),!y&&a.riding){let Xt=ts((26-(I.at-a.run))/14)*ts((a.run-I.at+24)/6+1);ve<2.6&&!X.said&&(X.said=!0,(oe?ea:Bp)()),F.set(b(a.run+3)+a.o,4,M(a.run+3)),q.lerp(z.set(ee+L*oi(4.4,L*a.o+2.6),4.9+.25*Vt(xe*5),M(I.at-1)),Xt),Ce=4.5,Ge+=.3*Xt*jn(Vt(xe*6)),je=.12*Xt*Vt(xe*7)}else if(!N&&!X.how)X.lock=null,X.said=!1,!y&&jn(I.at-a.run)<30&&(Ge+=.12*oi(0,Vt(xe*5)),je+=.1*Vt(xe*3));else if(!X.how){let Xt=Nt=>L*yi(L*Nt,0,4.5);if(ve<2.7&&ve>.72)X.said||(X.said=!0,(oe?ea:Bp)()),q.set(ee+Xt(a.o)+L*.5,5.3+.2*Vt(xe*6),M(I.at-.6)),Ce=4.5,Ge=.35+.15*Vt(xe*7);else if(ve<=.72){X.lock===null&&(X.lock=Xt(a.o+a.vo*.12),X.rear=0),X.rear+=Y,Ge=.85;let Nt=jn(a.o-X.lock),Vn=oe&&a.hat?Nt<2.9?"hat":"miss":Nt<1.3?"hit":Nt<2.9&&a.hat?"hat":"miss";ve>.42?(q.set(ee+X.lock+L*.8,6.4,M(I.at-.2)),Ce=9):(Ce=13,ve>.14||Vn==="miss"?q.set(ee+X.lock,Vn==="miss"?1.9:4.6,M(I.at)-.5):(q.copy(W),q.x+=L*.5,q.y+=Vn==="hat"?1.75:2,q.z-=.7),F.set(q.x,q.y-3,q.z+1.2)),Vn==="hat"&&ve<.26&&O.lerp(z.copy(W).add(U[a.place]),ts(1-ve/.26)),ve<.09&&Vn==="hat"&&(Ge=.1),ve<=0&&K(I,Vn)}}if(X.how){X.t+=Y;let Xt=X.t;if(X.how==="hat"&&Xt<2.3){q.set(ee+L*ho(1.5,3.2,ts(Xt)),ho(4.2,5.4,ts(Xt*1.4)),M(dr(I.at+5.5,a.run+1.5+Xt*1.6))),Ce=6,F.copy(p.position),Ge=Xt<.35?.1:.25+.25*Vt(Xt*20),je=.12*Vt(Xt*10);let Nt=Xt<1.6?1-wd(oi(0,Xt-.4)/.32)*.16:oi(0,1-(Xt-1.6)*5);qt.visible=Nt>.02,qt.scale.setScalar(oi(Nt,.01));let Vn=-1.15+.2*Vt(Xt*20),ps=.8*Nt;qt.position.set(0,-.2-ps*aa(Vn),-1.75-.35*Nt-ps*Vt(Vn)),qt.rotation.set(Vn,0,0)}else if(X.how==="fed"&&Xt<3.6){let Nt=Xt-X.wait;q.set(ee+L*4.2,5.1+(Nt>0?.25*Vt(Nt*9):0),M(I.at+.4)),Ce=7,F.copy(Nt<0&&Oe?Oe.p:W),Ge=Nt<0?.95:Nt<.18?.06:Nt<2?.22+.24*Vt(Nt*20):.16,je=Nt>2?.22*Vt(Nt*10):.06*Vt(Nt*10),Nt>=0&&!X.ate&&(X.ate=!0,m.treat(O,3),m.party(1.2));let Vn=Nt<0?0:1-wd(oi(0,Nt-.25)/.36)*.24;qt.visible=Vn>.05,qt.scale.setScalar(oi(Vn,.01)*1.05),qt.position.set(0,-.14,-1.42),qt.rotation.set(.1,0,.1*Vt(Nt*20))}else X.how==="miss"&&Xt<1.2?(q.set(ee+X.lock+L*.4*ts(Xt*2),Xt<.45?1.8:3.4,M(I.at)-.5),Ce=8,F.set(q.x,Xt<.45?-1.5:1.5,q.z+2),je=Xt>.45?.5*Vt(Xt*24):0,Ge=.05+(Xt>.45?.2:0)):X.how==="hit"&&Xt<1.2?(q.set(ee+L*3,5.6,M(I.at+2)),Ce=7,Ge=.2+.2*jn(Vt(Xt*14))):qt.visible=!1}O.lerp(q,fr(Ce,Y)),O.y=oi(O.y,.7),st.updateMatrixWorld(),z.copy(O),st.worldToLocal(z),rt.position.copy(z);let ht=z.x,nt=z.y,$e=z.z;z.copy(F),st.worldToLocal(z),z.x-=ht,z.y-=nt,z.z-=$e,z.normalize();let Dt=yi(IM(-z.x,-z.z),-1.5,1.5)*.8,Rt=yi(PM(yi(z.y,-1,1)),-1.2,.4),bt=fr(10,Y);rt.rotation.y+=(Dt+je-rt.rotation.y)*bt,rt.rotation.x+=(Rt-rt.rotation.x)*bt,rt.rotation.z=je*.6,yt.rotation.x+=(-Ge-yt.rotation.x)*fr(22,Y),Te[0].set(0,oe?2.7:3.55,oe?0:.1),Te[3].set(ht,nt,$e);let pn=rt.rotation.y,dt=rt.rotation.x;Te[2].set(ht+Vt(pn)*2.2*aa(dt),nt+oi(.5,-Vt(dt)*2.4+.5),$e+aa(pn)*2.2*aa(dt)),oe?Te[1].set(ht*.05+.35*Vt(xe*1.3),7.2,$e*.05):Te[1].set(ht*.12,oi(6.6,ho(6.6,nt+.6,.35)),-2.9);let zn=O.y/_n[1]*.6,sn=yi(3.8-O.y*.2,1.8,3.6);$.position.set(O.x-_n[0]*zn,.07,O.z-_n[2]*zn),$.scale.set(sn,1,sn)}let U=[Qn(0,1.75,-.7),Qn(0,1.75,-.7)];function K(Y,xe){h.add(Y),X.how=xe,X.t=0,kp(),xe==="hat"?(P[a.place].snack.geometry=t[a.hat],a.hat=null,a.lost=!0,a.shock=2,m.slow(2.6,1.9),zp(),m.count("hat")):xe==="hit"?(m.hop(5),a.shock=1.2,m.slow(6,.7),m.spill(),m.count("hit")):(m.puffs(z.set(b(Y.at)+X.lock,.3,M(Y.at)),9),Fi(),m.count("miss"))}let pe=-3.4,j=tt({lump:.6,freq:.5,round:!0}),G=tt({lump:.5,freq:.35,round:!0}),ue=[0,1].map(()=>{let Y=new vt;u("shark",G,Y),i.add(Y);let xe=u("foam",j,i);return Y.rotation.order="YXZ",{g:Y,f:xe,o:4,dir:1,y:pe,vy:0,v:0,turn:-hi/2,pitch:0,froth:0,duck:null,duckT:0}}),ce=2.25,Re=1.75,Q=.02,Se=-.16,ye=null,re=new Set;function Ne(Y,xe){if(a.place){for(let Te of ue)Te.g.visible&&(Te.g.visible=Te.f.visible=!1,Te.y=pe,Te.vy=Te.froth=Te.pitch=0,Te.duck=null);return!1}let oe=a.mode==="title",Fe=oe?Cx[1].find(Te=>Ix(Te.at-a.run,100,170)):v(fo,26),st=fo.indexOf(Fe),rt=Fe&&jn(Fe.at-a.run)<100,yt=Fe&&h.has(Fe)?Fe.side||1:0,qt=!1;if(ue.forEach((Te,Ue)=>{if(Te.g.visible=!!rt&&Ue<Fe.sharks,Te.f.visible=Te.g.visible,!Te.g.visible){Te.y=pe,Te.vy=Te.froth=Te.pitch=0,Te.duck=null;return}let y=Fe.sharks>1?Ue?1.7:-5.6:-5.2,I=Fe.sharks>1?Ue?5.6:-1.7:5.2,N=(Fe.at-a.run)*a.f,L=ye&&ye.k===Te,H=ho(y,I,.5+.5*Vt(xe*.8+Ue*2.2)),_e=3.4;N<-3&&(H=yi(H,y,I)),yt?(H=yt*(Fe.sharks>1&&yt>0==(Ue===0)?5.2:7.9),_e=7.5):!oe&&N<40&&N>-1&&(a.mode==="collect"?H=a.plan.cut===st&&Ue===0?yi(a.o,y,I):Fe.sharks>1?Ue?I:y:a.dodge>0?y+1:I-1:(H=yi(a.o,y,I),_e=Fe.sharks>1?2:2.4));let ee=yi((H-Te.o)*3,-_e,_e);Te.v+=(ee-Te.v)*fr(5,Y),L||(Te.o+=Te.v*Y),jn(Te.v)>.7&&(Te.dir=LM(Te.v)),!oe&&!Te.duck&&!(yt&&jn(Te.o-a.o)>2.7)&&N>-2&&(N<9||(N-2.6)/oi(a.speed,4)<1.15)?(Te.duck=Fe,Te.duckT=0):Te.duck&&(Te.duck!==Fe||N<-12||yt&&jn(Te.o-a.o)>3.2)&&(Te.duck=null);let ve=Fe.at,Ce=0,Ge=Te.y;if(L){let Rt=ye.t;Ce=ts((Rt-.12)/.6)*(1-ts((Rt-1.6)/.55)),Te.y=ho(pe,Se+.05*Vt(Rt*21),Ce),Te.vy=0,ve=a.run+Q,Te.dir=1,Te.turn=-hi/2,Te.v=0,Te.o=a.o-.2+.45*Ce*Vt(Rt*10.5)}else{let Rt=Te.duckT;Te.duck&&(Te.duckT+=Y);let bt=Te.duck?Rt<.18?-.6:pe:yt?-1+.8*jn(Vt(xe*5+Ue*1.4)):-1.45+.65*Vt(xe*3.2+Ue*2.6);Te.vy+=((bt-Te.y)*42-13*Te.vy)*Y,Te.y+=Te.vy*Y}let je=-2.75,ht=b(ve)+Te.o;(Ge-je)*(Te.y-je)<0&&m.drops(z.set(ht,.2,M(ve)),9,2.4),Te.pitch+=(yi((Te.y-Ge)/oi(Y,.001)*.1,-.55,.4)+Ce*(.07+.045*Vt(ye?ye.t*10.5+1.2:0))-Te.pitch)*fr(9,Y);let nt=Te.dir>0?-hi/2:hi/2;Te.turn+=yi((nt-Te.turn)*6,-4.5,4.5)*Y,Te.g.position.set(ht,Te.y,M(ve)),Te.g.rotation.set(Te.pitch,Te.turn+(L?0:.12*Vt(xe*7+Ue)),L?0:.08*Vt(xe*3.1));let $e=L?Ce>.1?1:0:Te.duck?Te.duckT<.3?1.15:N>4.5?.55:0:1;Te.froth+=($e-Te.froth)*fr(L?7:9,Y);let Dt=Te.froth;if(Te.f.visible=Dt>.02,Te.f.position.set(ht,.06,M(ve)),Te.f.rotation.y=Te.turn,Te.f.scale.set(Dt*(1+.08*Vt(xe*9)),Dt*(1+.25*Vt(xe*7+Ue)),Dt*(1+.05*Vt(xe*8+1))),Te.drip=(Te.drip||0)-Y,Te.drip<0&&Te.y>-2.2&&(Te.drip=.07,m.drops(z.set(ht+(es()-.5)*1.4,.15,M(ve)+(es()-.5)*.5),1,1.6,!0)),!oe&&!ye&&!re.has(st)&&d()&&a.run>=Fe.at-.25&&Ue===Fe.sharks-1){re.add(st);let Rt=!yt&&a.run<Fe.at+3&&ue.slice(0,Fe.sharks).find(bt=>jn(bt.o-a.o)<1.65);Rt&&!a.riding?(ye={k:Rt,t:0},Hp(),m.slow(1.3,2.4),a.shock=2.6,m.count("cut")):m.count("swim")}}),Fe&&jn(Fe.at-a.run)<10&&(qt=!0),ye){let Te=ye.t;ye.t+=Y;let Ue=ye.t;for(let y of[.65,1.1,1.55])Te<y&&Ue>=y&&Hp();Te<.7&&Ue>=.7&&m.spill(),Te<ce&&Ue>=ce&&al(),a.gap=Ue<ce?Re*ts((Ue-.02)/.3)+.03*Vt(Ue*40):Re*(1-ts((Ue-ce)/.16))-.14*Vt(yi((Ue-ce-.16)/.3,0,1)*hi),Te<ce+.16&&Ue>=ce+.16&&(m.hop(3.6),m.drops(z.set(b(a.run)+a.o,.3,M(a.run)),14,4)),Ue>ce+.6&&(ye=null,a.gap=0)}return qt}let Be=new vt;i.add(Be),u("stall",tt({lump:.45,freq:.4,round:!0}),Be).scale.setScalar(Ax);let x=g("stall",Ax),Bt=1.382,wt=-.16,kt=new WeakMap,qe=["hatBush","hatCow"],Ee=(Y,xe)=>{if(kt.has(Y))return kt.get(Y);let oe=Y.attributes.position,Fe=aa(wt),st=Vt(wt),rt=9,yt=-9,qt=0;for(let Ue of new Set(Y.index.array)){let y=oe.getX(Ue),I=oe.getY(Ue),N=oe.getZ(Ue);if(yt=oi(yt,I),qt=oi(qt,jn(y),jn(N)),!(xe&&Math.hypot(y,N)<.62))for(let L of[hi-.2,hi,hi+.2])rt=dr(rt,I*Fe-(N*aa(L)-y*Vt(L))*st)}let Te={low:rt,wide:qt,mid:(rt+yt)/2,up:yi(.98-(yt-rt),.05,.3)};return kt.set(Y,Te),Te},it=new WeakMap,lt=Y=>{let xe=t[Y];if(Y!=="hatPirate")return xe;if(it.has(xe))return it.get(xe);let oe=xe.attributes.position,Fe=xe.attributes.col,st=xe.index.array,rt=Te=>oe.getY(Te)<.53&&Fe.getX(Te)<.32&&Fe.getY(Te)<.32,yt=[];for(let Te=0;Te<st.length;Te+=3)rt(st[Te])&&rt(st[Te+1])&&rt(st[Te+2])||yt.push(st[Te],st[Te+1],st[Te+2]);let qt=xe.clone();return qt.setIndex(yt),it.set(xe,qt),qt},Tt=il.slice(0,3).map((Y,xe)=>{let oe=u(Y,f,Be);oe.renderOrder=2;let Fe=new at(V,En(l,.62));return Fe.renderOrder=1,Fe.frustumCulled=!1,Be.add(Fe),{n:Y,m:oe,dark:Fe,up:0,x:(xe-1)*1.42}}),Je=null,Z=null,Kt=()=>{let Y=Tt.map(oe=>oe.n),xe=il.filter(oe=>!Y.includes(oe)&&oe!==a.hat);Tt.forEach(oe=>{oe.n=xe.splice(wd(es()*xe.length),1)[0]})},ot=u("hatBush",f,i);ot.visible=!1;function Ut(Y,xe){let oe=v(Sd(a),30);if(oe!==Z&&(Z=oe,oe&&Kt()),Be.visible=x.visible=a.mode!=="title"&&!!oe&&w(oe),!Be.visible)return;Be.position.set(_(oe)+CM,0,M(oe.at)),x.position.x=Be.position.x,x.position.z=Be.position.z,a.stage==="go"&&a.lost&&!Je&&d()&&oe.at+1-a.run<.4&&oe.at+1-a.run>-3&&(Je={q:oe,t:0,pick:1,done:-1},a.stage="shop",document.body.classList.add("shop"),m.price(dr(Rx,ut.coins)));let Fe=Je&&Je.done<0;if(Je&&(Je.t+=Y),Fe&&c.seen){let st=ne();st>=0&&(Je.pick=st)}if(Tt.forEach((st,rt)=>{let yt=Fe&&Je.pick===rt;st.up+=((yt?1:0)-st.up)*fr(12,Y);let qt=Ee(st.m.geometry=lt(st.n),qe.includes(st.n));st.low=Bt-qt.low,st.mid=qt.mid;let Te=qt.wide*2.5*(1-.35*st.up);st.dark.position.set(st.x+.05,Bt+.01,.1),st.dark.scale.set(Te,1,Te*.9),st.dark.visible=st.m.visible=!(Je&&Je.done>=0&&Je.pick===rt),st.m.position.set(st.x,st.low+st.up*qt.up*(1+.45*jn(Vt(xe*5))),.12+st.up*.4),st.m.rotation.set(wt,hi+ho(.2*Vt(xe+rt),.55*Vt(xe*3),st.up),0)}),Je&&Je.done>=0){let st=Je.done;Je.done+=Y;let rt=yi((Je.done-.35)/.7,0,1);m.mateHead(W,!0);let yt=Tt[Je.pick];rt<1?(ot.visible=!0,z.set(Be.position.x+yt.x,1.3,Be.position.z+.12).lerp(W,ts(rt)),z.y+=Vt(rt*hi)*2.6,ot.position.copy(z),ot.rotation.set(0,hi+ts(rt)*hi*5,0)):(ot.visible=!1,a.hat||(a.hat=yt.n,a.lost=!1,m.party(1.4),pd(6))),Je.done>1.9&&(Je=null,a.stage="go",document.body.classList.remove("shop"))}}let ne=()=>{let Y=-1,xe=.34;return Tt.forEach((oe,Fe)=>{oe.m.getWorldPosition(z),z.y+=(oe.mid||.6)+Ja(z.x,z.z,p.position),z.project(p);let st=Math.hypot((z.x-c.x)*p.aspect,z.y-c.y);st<xe&&(xe=st,Y=Fe)}),Y},Ae=new vt,ae=new vt;i.add(Ae),Ae.scale.setScalar(Md),Ae.add(ae),ae.position.set(0,1.4,-1);let Le=u("chestBase",tt({lump:.45,freq:.5,round:!0}),Ae);Le.geometry.computeBoundingBox();let D=Le.geometry.boundingBox.max.x*Md,R=Le.geometry.boundingBox.max.z*Md;u("chestLid",tt({lump:.45,freq:.5,round:!0}),ae);let J=g("chest",Md),he=["#46a04a","#7dbb3c","#2f8a6b"],me=[["flowerPink","flowerPurple","flowerBlue"].map(Y=>Et(e[Y])),he.map(Y=>Et(ds(e.jungleLeaf,"jungle",Y))),[0,1,2].map(()=>Et(e.lamb)),[0,1,2].map(()=>Et(e.cog))],Ie=9,Xe=9,ge=me[0].map(Y=>{let xe=new Mi(Y,tt({lump:.4,freq:.8,glow:.05}),Xe);return xe.frustumCulled=!1,i.add(xe),xe}),fe=[],ke=(Y,xe)=>{if(a.place!==2)return 0;let oe=oi(jn(Y)/5.4,xe/2.9);return jp*(1-ts((oe-.82)/.26))},Qe=9,k={t:0,lid:0,vl:0,hopT:9},we=new un,ze=new Gn,Ve=new Pi,et=Qn();function Ze(Y,xe){for(let oe=0;oe<Y;oe++)fe.push({yaw:hi+(es()-.5)*2.4,x:(es()-.5)*2.6,y:2.4+a.high,z:(es()-.5)*1.2,vx:(es()-.5)*8,vy:xe+es()*4.5,vz:(es()-.35)*6,r:es()*6,w:(es()-.5)*9,k:(.55+es()*.45)*(a.place===2?1.5:1),t:0});for(;fe.length>Xe*3;)fe.shift()}function Lt(Y,xe){let oe=a.mode!=="title"&&ei-a.run<ml();if(Ae.visible=J.visible=oe,ge.forEach(Ue=>{Ue.visible=oe&&fe.length>0}),!oe)return;a.stage==="gone"&&m.travel();let Fe=b(ei),st=M(ei);k.t+=Y,k.hopT+=Y,Qe+=Y,a.chestT=k.t;let rt=a.place===2;a.stage==="go"&&a.run>=Tx-.4&&(a.stage="chest",k.t=0,document.body.classList.add("chest"),cl());let yt=0,qt=0,Te=0;if(a.stage==="chest"){let Ue=k.t%1.5;qt=Ue<.5?.45*Vt(Ue/.5*hi):0,Te=Ue<.5?.05*Vt(Ue*38):0,yt=Ue<.5?.12*Vt(Ue/.5*hi):0}if(a.stage==="open"&&(yt=1.95,k.t>(rt?3.3:1.5)&&(a.stage="end",k.t=0,document.body.classList.remove("chest"),document.body.classList.add("end"),m.ended())),a.stage==="end"&&(yt=1.95),a.stage==="leap"&&(yt=k.t>Rc+.05?0:1.95,k.t>Rc*.6&&!k.stuck&&(k.stuck=!0,al(),m.party(.9)),k.t>Rc+.05&&!k.shut&&(k.shut=!0,k.hopT=0,Fi(),cl(),Ze(rt?3:12,5)),k.t>Rc+1.4)){a.stage="gone";return}k.hopT<.45&&(qt=.7*Vt(k.hopT/.45*hi),Te=.07*Vt(k.hopT*40)),k.vl+=((yt-k.lid)*160-k.vl*13)*Y,k.lid=oi(0,k.lid+k.vl*Y),ae.rotation.x=-k.lid,Ae.position.set(Fe,qt+a.high,st),Ae.rotation.z=Te,J.position.set(Fe,.06+a.high,st),J.scale.setScalar(rt?.62:1),fe.forEach(Ue=>{Ue.t+=Y;let y=ke(Ue.x,Ue.z)+(rt?0:.16);rt&&Ue.y<=y+.01&&Ue.vy<=0&&es()<Y*.55&&(Ue.vy=3.4,Ue.turn=(es()-.5)*2),Ue.turn&&(Ue.yaw+=Ue.turn*Y*2,Ue.y<=y&&(Ue.turn=0)),(Ue.y>y||Ue.vy>0)&&(Ue.vy-=12*Y,Ue.x+=Ue.vx*Y,Ue.y+=Ue.vy*Y,Ue.z+=Ue.vz*Y,Ue.r+=Ue.w*Y,Ue.y<y&&(Ue.y=y,Ue.vy=Ue.vy<-3?-Ue.vy*.35:0,Ue.vx*=.5,Ue.vz*=.5,Ue.vy||(Ue.vx=Ue.vz=0)))}),fe.forEach((Ue,y)=>{if(Ue.vy>0)return;let I=.8*Ue.k,N=fr(7,Y);for(let _e=0;_e<y;_e++){let ee=fe[_e];if(ee.vy>0)continue;let ve=Ue.x-ee.x,Ce=Ue.z-ee.z,Ge=I+.8*ee.k,je=Math.hypot(ve,Ce)||.01;if(je>=Ge)continue;let ht=(Ge-je)/je*.5*N;ve=(ve||.01)*ht,Ce*=ht,Ue.x+=ve,Ue.z+=Ce,ee.x-=ve,ee.z-=Ce}let L=D+I-jn(Ue.x),H=R+I-jn(Ue.z);if(L>0&&H>0&&(L<H?Ue.x+=(Ue.x<0?-L:L)*N*1.6:Ue.z+=(Ue.z<0?-H:H)*N*1.6),rt&&a.stage!=="leap"){let _e=Ue.x-a.o,ee=Ue.z-(ei-a.run),ve=1.3+I-jn(_e),Ce=3+I-jn(ee);ve>0&&Ce>0&&(Ue.x+=(_e<0?-ve:ve)*N*1.6)}}),ge.forEach((Ue,y)=>{for(let I=0;I<Xe;I++){let N=fe[I*3+y];if(!N)we.makeScale(0,0,0);else{let L=rt?N.landed=N.landed||N.y<ke(N.x,N.z)+.02:N.y<=.17?1:0;N.flat=(N.flat||0)+(L-(N.flat||0))*fr(8,Y),we.compose(z.set(Fe+N.x,N.y,st+N.z),rt?ze.setFromEuler(Ve.set(Vt(N.r)*.9*(1-N.flat),N.yaw,aa(N.r)*.9*(1-N.flat))):ze.setFromEuler(Ve.set(-1.35*N.flat,0,N.r)),et.setScalar(N.k*dr(1,N.t*6)))}Ue.setMatrixAt(I,we)}Ue.instanceMatrix.needsUpdate=!0})}let He=[[Qn(4.4,8.4,24),Qn(0,3.5,-4)],[Qn(7.4,7,8.5),Qn(3.9,5.7,-18)],[Qn(7.6,8.4,30),Qn(-.6,4.3,-2)]],Ft={on:!1,p:Qn(),l:Qn()},_t=0,Ke=_x({scene:i,M:e,blob:l,G:a,act:m,X:b,Z:M,seen:ml,camera:p,next:v,onward:d,met:h}),te=Mx({scene:i,M:e,blob:l,sheet:r,geo:t,G:a,act:m,X:b,Z:M,seen:ml,camera:p,next:v,onward:d,met:h}),Me=Ex({scene:i,M:e,blob:l,sheet:o,geo:t,G:a,act:m,X:b,Z:M,seen:ml,camera:p,onward:d,met:h}),de={snag:u("snag",f,i),fish:u("fish",f,i),flower:u("flowerPink",f,i)},Pe=3.2;for(let Y in de)de[Y].visible=!1;let Oe=null,ct=0,De=null,It=Qn(),Wt=Qn(),At=()=>{if(a.place>1||!d()||a.stage!=="go"||a.mode!=="collect"&&a.mode!=="both"||a.riding||ye||Oe)return null;let Y=oi(a.speed,4),xe=X&&!X.how&&!h.has(X.d)&&P[a.place].root.visible?X.d:null,oe=xe?(xe.at+1.3-a.run)/Y:9;if(oe<Pe&&oe>.1)return{food:"snag",long:dr(.55,oi(.12,oe*.7)),who:xe};if(a.place){let rt=Ke.hungry(Pe);return rt?{food:"flower",long:.5,who:rt}:null}let Fe=fo.find(rt=>a.run<rt.at),st=Fe?(Fe.at-a.run)/Y:9;return Fe&&!h.has(Fe)&&st<Pe+.4&&st>.35?{food:"fish",long:.75,who:Fe}:null};function dn(){if(a.place>1)return E().press();let Y=At();return Y?(m.hand(It),Oe={...Y,t:0,from:It.clone(),p:It.clone(),done:!1},h.add(Y.who),vd(),m.count("fed"),Y.food==="snag"?(X.how="fed",X.t=0,X.ate=!1,X.wait=Y.long,P[a.place].snack.geometry=t.snag):Y.food==="flower"?Ke.feed(Y.long):Y.who.side=a.o>0?-1:1,!0):!1}function Gt(Y,xe){let oe=At();ct+=((oe?1:0)-ct)*fr(14,Y),a.hold=!!oe,a.five=a.place>1?E().five:0,a.brace=a.place>1&&E().holding,oe&&(De=oe.food);for(let yt in de)de[yt].visible=!1;if(m.hand(It),De&&ct>.03&&!Oe){let yt=de[De];yt.visible=!0,yt.scale.setScalar(.72*ct),yt.position.set(It.x,It.y+(De==="flower"?.5:De==="fish"?.42:.22)*ct+.06*Vt(xe*9),It.z),yt.rotation.set(De==="fish"?1.2:0,De==="fish"?0:.3,(De==="fish"?.35:.16)*Vt(xe*(De==="fish"?24:9)))}if(!Oe)return;let Fe=de[Oe.food],st=P[a.place].head;Oe.t+=Y;let rt=dr(1,Oe.t/Oe.long);Oe.food==="snag"?(q.set(0,-.14,-1.42),st.updateWorldMatrix(!0,!1),st.localToWorld(q)):Oe.food==="flower"?Ke.mouth(q):q.set(b(Oe.who.at)+Oe.who.side*7,.1,M(Oe.who.at)),Oe.done||(Wt.copy(Oe.p),Oe.p.lerpVectors(Oe.from,q,rt),Oe.p.y+=Vt(rt*hi)*(Oe.food==="fish"?3:1.5),Fe.visible=!0,Fe.scale.setScalar(ho(.72,1.05,rt)),Fe.position.copy(Oe.p),Fe.rotation.set(Oe.t*9,Oe.food==="fish"?hi/2*-Oe.who.side:0,0)),rt>=1&&!Oe.done&&(Oe.done=!0,Oe.food==="snag"?(kp(),_d()):Oe.food==="fish"?(gd(),_d(),m.drops(q,16,4),m.treat(z.copy(q).setY(1),3),m.party(1.2)):(_d(),m.treat(q,3),m.party(1.2))),Oe.done&&Oe.food==="flower"&&Ke.root.visible&&Oe.t<5?(Fe.visible=!0,Fe.scale.setScalar(1),Fe.position.copy(q),Fe.position.y-=.35,Fe.rotation.set(.5,0,.3*Vt(xe*6))):Oe.done&&(Oe=null)}function ln(Y){if(a.stage==="shop"&&Je&&Je.done<0&&Je.t>.5){if(Y){let oe=ne();if(oe<0)return!0;Je.pick=oe}let xe=dr(Rx,ut.coins);return Je.done=0,ot.geometry=t[Tt[Je.pick].n],m.pay(xe,z.set(Be.position.x,2.4,Be.position.z)),xd(xe),m.price(0),!0}return a.stage==="chest"&&k.t>.4?(a.stage="open",k.t=0,k.vl=6,ll(),cl(),Qo(),Ze(a.place===2?Ie:Xe*3,6),m.burst(z.set(b(ei),2.6+a.high,M(ei)),26,6),m.party(2),!0):(a.stage==="open"&&(Qe=0),a.stage!=="go")}return{press:ln,skipShop(){Je&&Je.done<0&&(Je=null,a.stage="go",document.body.classList.remove("shop"),m.price(0))},pick(Y){Je&&Je.done<0&&(c.seen=!1,Je.pick=yi(Je.pick+Y,0,2),oo())},fresh(){ge.forEach((Y,xe)=>{Y.geometry=me[a.place][xe]}),a.high=a.place===2?jp:0,Ke.root.visible=a.place===1,Ke.fresh(),te.fresh(),Me.fresh(),h.clear(),Oe=null,ct=0,De=null,a.hold=!1;for(let Y in de)de[Y].visible=!1;X=null,ye=null,re.clear(),Je=Z=null,ot.visible=P[0].snack.visible=P[1].snack.visible=!1,fe.length=0,k={t:0,lid:0,vl:0,hopT:9};for(let Y of ue)Y.o=4,Y.y=pe,Y.v=Y.vy=Y.froth=Y.pitch=0,Y.duck=null;a.gap=0},speed(Y){if(a.stage!=="go")return 0;if(a.f<0)return Y;let xe=oe=>{let Fe=oe-a.run;Fe>-3&&(Y=dr(Y,oi(Fe*1.5,.8)))};if(a.place===3&&(Y=Me.speed(Y)),a.lost)for(let oe of Sd(a))a.run<oe.at+1.5&&xe(oe.at+1.2);return a.run>ei-60&&xe(Tx+.2),Y},edge(Y){let xe=8.8,oe=(Fe,st,rt)=>{let yt=jn(Fe-a.run)-st;yt<28&&(xe=dr(xe,ho(rt,8.8,ts(yi(yt/28,0,1)))))};for(let Fe of Sd(a))Y>0&&oe(Fe.at,5,5);if(a.place===3)return Me.edge(xe,Y,oe),dr(xe,Me.inner(Y));if(a.place<2)for(let Fe of la)Fe.side===Y&&oe(Fe.at,9,7.2);for(let Fe of i0(a))oe(Fe.at,9,7.2);return xe},drift(Y){if(a.f<0)return Y;if(a.run>ei-45)return 0;if(a.lost){for(let xe of Sd(a))if(jn(xe.at-6-a.run)<16)return 3.3}return a.place===3?Me.drift(a.mode==="collect"?Me.wander(Y):Y):a.mode!=="collect"?Y:a.place>1?te.drift(Y):(la.forEach(xe=>{xe.at-a.run<36&&a.run<xe.at+3&&(Y=-xe.side*2)}),a.place?Ke.drift(Y):(fo.forEach((xe,oe)=>{let Fe=xe.at-a.run;Fe<40&&Fe>-4&&(Fe>38&&(a.dodge=ue[0].o>0?-1:1),Y=a.plan.cut===oe?ue[0].o:xe.sharks>1?0:3.3*a.dodge)}),Y))},get lookAtStall(){return!!Je},get friend(){return a.f>0&&a.place<2&&P[a.place].root.visible&&O.z<M(a.run-6)?O:null},get cutting(){return!!ye},get tied(){return a.place===3&&Me.tied},coinAt(Y){if(a.place===3)return 0;if(a.place>1)return te.coinAt(Y);let xe=la.find(Fe=>Y>Fe.at-30&&Y<Fe.at+10);if(xe)return-xe.side*3.3;if(!a.place)return 0;let oe=zo.find(Fe=>Y>Fe.at-26&&Y<Fe.at+9);return oe?oe.dir*4.4:0},get hungry(){return!!(a.place>1?E().meal():At())},feed:dn,shift(Y){O.z+=Y,Ke.shift(Y),te.shift(Y),Me.shift(Y),Oe&&(Oe.from.z+=Y,Oe.p.z+=Y)},busy(Y,xe){return a.place===3?Me.busy(Y,xe):(a.place>1?[...Vo,...Wo,...yc]:[...la,...a.place?ko:fo]).some(oe=>Y>oe.at-42&&Y<oe.at+14)},step(Y,xe){_t=Y,Gt(Y,xe),B(Y,xe),a.place===1&&Ke.step(Y,xe),a.place===2&&te.step(Y,xe),a.place===3&&Me.step(Y,xe);let oe=Ne(Y,xe);return Ut(Y,xe),Lt(Y,xe),oe},leap(){return a.stage==="leap"?yi(k.t/Rc,0,1):a.stage==="gone"?1:-1},get choosing(){return a.stage==="end"&&k.t>.4&&Qe>.7},poke(){Qe=0},dive(){this.choosing&&(a.stage="leap",k.t=0,document.body.classList.remove("end"),document.body.classList.add("chest"),ul())},camera(Y,xe){if(Je)return Y.set(_(Je.q)+5.9,3.1,M(Je.q.at)+7.6),xe.set(_(Je.q)+6.5,1.95,M(Je.q.at)),!0;if(ye&&ye.t<ce+.15)return Y.set(b(a.run)+a.o+8.2,4.2,M(a.run)+6.2),xe.set(b(a.run)+a.o-.3,1.2,M(a.run)+.2),!0;if(a.place===3&&Me.camera(Y,xe))return!0;if(a.stage!=="go"&&a.stage!=="shop"&&a.place===2){let oe=b(ei),Fe=M(ei),st=a.stage==="end"?He[2]:a.stage==="open"&&k.t>.75&&k.t<2.85?He[1]:He[0],rt=Ft.on?1-Px(-3.4*_t):1;return Ft.on=!0,Ft.p.lerp(st[0],rt),Ft.l.lerp(st[1],rt),Y.set(oe,0,Fe).add(Ft.p),xe.set(oe,0,Fe).add(Ft.l),!0}if(Ft.on=!1,a.stage!=="go"&&a.stage!=="shop"){let oe=b(ei),Fe=M(ei);return a.stage==="end"?(Y.set(oe+11.6,6,Fe+20.6),xe.set(oe-1.3,1.5,Fe+3.4)):(Y.set(oe+9.6,5,Fe+16.2),xe.set(oe-1.2,2.3,Fe+3)),!0}return!1},hint(Y){return a.stage==="chest"&&k.t>1?(Y.set(b(ei)+.4,1.2+a.high,M(ei)+1.6),!0):Je&&Je.done<0&&Je.t>2.5&&!c.seen?(Tt[Je.pick].m.getWorldPosition(Y),Y.y+=.4,!0):!1},showAll(Y){Ke.showAll(Y),te.showAll(Y),Me.showAll(Y),Y&&(Ke.root.visible=!0);for(let xe of[$,...P.flatMap(oe=>[oe.root,oe.snack,...oe.shades]),...ue.flatMap(oe=>[oe.g,oe.f]),Be,x,ot,...Object.values(de),Ae,J,...ge])xe.visible=Y;Y&&fe.push({x:0,y:1,z:0,vx:0,vy:0,vz:0,r:0,w:0,k:1,t:1})},gaze:Y=>a.place===3?Me.gaze(Y):0,tight:(Y,xe)=>a.place===3&&Me.tight(Y,xe),low:()=>a.place===3&&a.mode!=="title"?Me.low():0,test:{sharks:ue,critters:Ke,wild:te,flock:Me,met:h,FOOD:de,hp:O,SIP:U,BEASTS:P,get toss(){return Oe},get bite(){return X},get shop(){return Je},get chest(){return k},petals:fe,hats:Tt}}}var{sin:Bi,cos:Dx,max:Nx,min:DM,abs:Ux,exp:NM,PI:gl}=Math,Cc=(i=0,e=0,t=0)=>new le(i,e,t),Ic=(i,e)=>1-NM(-i*e),Pc=(i,e,t)=>i+(e-i)*t,Fx=.55,s0={mate:[0,2.76,.86],driver:[0,2.66,-.22]},UM=[[-1,-.9],[1,-.9],[-1,2],[1,2]],FM=[0,.5,.55,.05];function Ox(i){let e=new vt,t=new vt,n=new vt,s=new vt,r=[Cc(),Cc(),Cc(),Cc()],o=tt({lump:.5,freq:.2,round:!0}),l=tt({lump:.4,freq:.6,round:!0}),a=(h,b,M)=>{let _=new at(i.get(h),b);return _.frustumCulled=!1,M.add(_),_};e.add(t,s),t.scale.setScalar(Fx),t.add(n),a("rideBody",o,n),a("dinoNeck",tt({lump:.5,freq:.2,round:!0,neck:r}),n);let c=new vt;c.rotation.order="YXZ",n.add(c),a("dinoHead",l,c);let p=a("dinoJaw",l,c);p.position.y=-.08;let m=UM.map(([h,b])=>{let M=new vt;return M.position.set(h,3,b),a("rideLeg",o,M),t.add(M),M}),u=a("saddle",tt({lump:.4,freq:.5,round:!0}),s),g=Cc(0,8.3,-4.9),v=0,w=0,d=0;return e.visible=!1,{root:e,deck:s,head:c,colour(h){u.geometry=i.get("saddle",{blanket:h})},step(h,b,{speed:M,steer:_,up:E,shock:S,party:f,look:T,dive:C=0,low:P=!1}){let V=DM(1,M/9),$=M>.4?.9+V*1.75:0,O=Math.floor(v*2);v+=$*h;let q=.12+.46*V,F=E>.4;m.forEach((K,pe)=>{let j=(v+FM[pe])*2*gl,G=F?pe<2?Pc(.75,1.5,C):-.75:$?Bi(j)*q:0;K.rotation.x+=(G-K.rotation.x)*Ic(F?9:30,h),K.position.y=3+(F||!$?0:Nx(0,Dx(j))*.42*V)});let z=$?Ux(Bi(v*2*gl+.6)):0,W=z*.34*V+.05*Bi(b*2.1);n.position.y=W,n.rotation.set($?.035*V*Bi(v*4*gl):0,0,.03*V*Bi(v*2*gl)),s.position.y=W*Fx,s.rotation.set(n.rotation.x*.8,0,n.rotation.z*.8);let X=.55*Bi(b*.7)*Nx(0,Bi(b*.23)),B=T!==null?T:-_*1.5+X;d+=(B-d)*Ic(4,h),g.x+=(-Bi(d)*2.6-g.x)*Ic(5,h),g.y+=((S?9:(P?6.6:8.3)+.35*Bi(v*4*gl)*V+.15*Bi(b*1.4))-g.y)*Ic(8,h),g.z=Pc(P?-5.3:-4.9,-4.2,Ux(Bi(d))),C&&(g.x*=1-C,g.y=Pc(g.y,3.7,C),g.z=Pc(g.z,-7.2,C),d*=1-C),c.position.copy(g);let U=S?.35:-.12+.1*Bi(v*4*gl+1)*V;return c.rotation.set(U,d*.9,.06*Bi(b*1.9)),w+=((S||f?.55+.2*Bi(b*14):.1+.05*Bi(b*2.4))-w)*Ic(14,h),p.rotation.x=-w,r[0].set(0,3.55,.1),r[3].copy(g),r[2].set(g.x+Bi(d)*1.9,g.y+.7*(1-C),g.z+Dx(d)*2.2),r[1].set(g.x*.12,Pc(P?5.9:6.6,3.7,C),-2.7),$&&!F&&Math.floor(v*2)!==O}}}var{sin:pr,exp:OM,max:BM,min:kM,PI:zM}=Math;function Bx(i,e,t){let n=tt({lump:.4,freq:.7,round:!0}),s={},r=(h,b,M=[0,0,0])=>{let _=new at(i.get(h),n);return _.position.set(...M),_.frustumCulled=!1,b.add(_),_},o=(h,b,M=[0,0,0])=>{let _=new vt;return _.position.set(...M),_.visible=!1,b.add(_),s[h]={g:_,at:M,t:9},_};r("toySurf",o("surf",e)),r("toyDuck",o("duck",e)),r("toyTeddy",o("teddy",e)),r("toyHorns",o("horns",e)),r("toyPuss",o("cat",e)),r("toySunnies",o("sunnies",e)),r("toyGarland",o("flowers",t));let l=o("dog",t,[.5,1.07,1.72]),a=r("pup",l),c=r("pupHead",l,[0,.78,-.06]),p=r("pupTail",l,[0,.2,.33]);l.rotation.y=-.25;let m=o("flag",t,[-1,2.44,.14]);r("toyFlag",m);let u=o("balloons",t,[-1.08,1.5,2.5]);r("balloons",u);let g=o("pinwheel",t,[.96,2.44,.14]);r("pinStick",g);let v=r("pinWheel",g,[0,.9,.07]),w=o("rockets",t);r("toyRockets",w);let d=[-1.36,1.36].map(h=>r("flame",w,[h,1.18,2.1]));return{show(h){for(let{id:b}of ji)s[b].g.visible=h.includes(b)},pop(h){let b=s[h];b.g.visible=!0,b.t=0},step(h,b,M,_,E){let S=kM(1,M/9),f=.2+.8*S;for(let{id:T}of ji){let C=s[T];if(C.t>1.2)continue;C.t+=h;let P=C.t>1.2?1:BM(.01,1-OM(-C.t*6)*Math.cos(C.t*15)*1);C.g.scale.setScalar(P),C.g.position.set(C.at[0],C.at[1]+(C.at[1]?0:(1-P)*1.5),C.at[2])}l.visible&&(c.rotation.set(.1*pr(b*2.3),E*.8,.1*pr(b*1.3)),p.rotation.z=.7*pr(b*13),a.rotation.z=-_*.25,l.position.y=s.dog.at[1]+.03*Math.abs(pr(b*9))*S),m.visible&&m.rotation.set(.1*f+.05*pr(b*7),.35*pr(b*6)*f,.07*pr(b*5)-_*.4),u.visible&&u.rotation.set(.32*f+.08*pr(b*2.7),0,.12*pr(b*2.1)-_*.6+.12),g.visible&&(v.rotation.z-=h*(1.2+M*1.1)),w.visible&&d.forEach((T,C)=>{T.scale.set(1,1,.45+.75*S+.18*pr(b*31+C*2)),T.rotation.z=Math.floor(b*12+C)*1.3%(zM*2)})}}}var HM=[.88,.604,.852,.8,.904,.768,.855,.788,.809,.843],ca=(i,e)=>{let t=String(e);i.dataset.n!==t&&(i.dataset.n=t,i.setAttribute("aria-label",t),i.setAttribute("role","img"),i.replaceChildren(...[...t].map(n=>{let s=document.createElement("i"),r=HM[n];return s.className="digit",s.style.backgroundPosition=`${n*100/9}% 0`,s.style.margin=`-.1em ${((r-1.2)/2).toFixed(3)}em`,s})))};var Ei=i=>document.getElementById(i),{sin:Ti,cos:Ed,PI:ua,min:Td,max:kx,exp:Hx,abs:zx}=Math,r0=(i,e)=>1-Hx(-i*e),Ad=["hat","hair","top","legs"],VM={hat:Ki,hair:el,top:Yo,legs:tl};function Vx({kit:i,near:e,blob:t,shadowMap:n,ute:s,paint:r,toys:o,onDone:l,onCoins:a,worn:c}){let p=new To,m=new Si(17,16/9,1,200),u=Ei("builder"),g=new at(new qn(2,2),new ri({depthWrite:!1,depthTest:!1,uniforms:{a:{value:1.78},uDent:mt.uDent},vertexShader:"varying vec2 p; void main(){ p = position.xy; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:`uniform float a; uniform sampler2D uDent; varying vec2 p; void main(){ vec2 q = vec2(p.x * a, p.y); vec4 t = texture2D(uDent, q * 0.42 + 0.2), s = texture2D(uDent, q * vec2(0.10, 0.25) + 0.6); // rolled flat and patted down by hand, paler where the light falls
      float d = length((p - vec2(-0.49, 0.05)) * vec2(a, 1.15)) + (s.a - 0.5) * 0.5; vec3 c = mix(vec3(0.99, 0.87, 0.62), vec3(0.94, 0.65, 0.40), smoothstep(0.1, 1.5, d)); c = mix(c, vec3(0.86, 0.50, 0.33), smoothstep(-0.55, -1.25, p.y + (s.z - 0.55) * 0.3) * 0.8);
      gl_FragColor = vec4(c * (1.0 + dot(vec2(0.5) - t.xy, vec2(-0.6, 0.8)) * 0.62 + (t.z - 0.55) * 0.20), 1.0); }`}));g.renderOrder=-10,g.frustumCulled=!1,p.add(g);let v=tt({lump:.4,freq:.7,round:!0}),w=Sc(e,v),d=new at(i.get("stand"),tt({lump:.4,freq:.4,round:!0}));p.add(w.root,d);let h=new qn(1,1);h.rotateX(-ua/2);let b=new at(h,En(t,.8));b.position.y=.012,b.renderOrder=-4,d.renderOrder=-8,p.add(b);let M=new Ol(3.7,40);M.rotateX(-ua/2);{let ye=M.attributes.position,re=Er.ute;for(let Ne=0;Ne<ye.count;Ne++)M.attributes.uv.setXY(Ne,(ye.getX(Ne)/re+1)/8,1-(ye.getZ(Ne)/re+1)/8)}let _=new at(M,En(n,.8));_.renderOrder=-4,p.add(_);let E=new le(0,-1,0),S=new le,f=new Gn,T=new le,C={on:!1,who:0,t:0,air:0,up:0,pop:9,party:0,home:null,look:null,before:null,ute:"teal",turn:0,box:!1,back:!1},P=(ye,re)=>{let Ne=document.createElement("div");Ne.innerHTML=ye;let Be=Ne.firstElementChild;return re.appendChild(Be),Be},V=Ad.flatMap((ye,re)=>[-1,1].map(Ne=>{let Be=P(`<button class="arr r${re} ${Ne<0?"l":""}" aria-label="${Ne<0?"previous":"next"} ${ye}"><img src="${u.dataset.arrow}" alt=""></button>`,u);return Be.onclick=()=>ue(ye,Ne),Be}));Ad.forEach((ye,re)=>{let Ne=P(`<img class="what r${re}" src="${u.dataset[ye]}" alt="">`,u);Ne.onclick=()=>ue(ye,1)});let $=Array.from({length:12},(ye,re)=>{let Ne=P('<button class="tile"><i></i><span></span></button>',Ei("shelf"));return Ne.onclick=()=>Re(re),Ne}),q=["skin","tint","dye"].map(ye=>{let re=Ei("pot-"+ye);return re.onclick=()=>Q(ye),re}).map(ye=>{let re=ye.querySelector("canvas"),Ne=re.getContext("2d"),Be=new Image,x="#fff",Bt=()=>{if(!Be.naturalWidth)return;let[wt,kt]=[re.width,re.height];Ne.globalCompositeOperation="source-over",Ne.clearRect(0,0,wt,kt),Ne.drawImage(Be,0,0,wt,kt),Ne.globalCompositeOperation="multiply",Ne.fillStyle=x,Ne.fillRect(0,0,wt,kt),Ne.globalCompositeOperation="destination-in",Ne.drawImage(Be,0,0,wt,kt)};return Be.onload=Bt,Be.src=re.dataset.pot,wt=>{wt!==x&&(x=wt,Bt())}}),F=[0,1,2].map(ye=>{let re=Ei("who"+ye);return re.onclick=()=>{C.who!==ye&&(U(),pe(ye),Lr())},re});Ei("done").onclick=()=>{U(),K(),l()},Ei("buy").onclick=Se,Ei("tabpaint").onclick=()=>z(!1),Ei("tabtoys").onclick=()=>z(!0);let z=ye=>{C.box!==ye&&(U(),C.box=ye,C.back=!1,Lr(),j())},W=ye=>!ye.price||ut.owned.includes(ye.id),X=ye=>sl.find(re=>re.id===ye&&!W(re)),B=()=>C.who===2?Us.find(ye=>ye.id===C.ute&&!W(ye)):C.look&&["hat","top","legs"].map(ye=>X(C.look[ye])).find(Boolean);function U(){if(C.who===2)B()&&(C.ute=ut.ute),ut.ute=C.ute,r.set(C.ute);else if(C.look){for(let ye of["hat","top","legs"])X(C.look[ye])&&(C.look[ye]=C.before[ye]);ut.looks[C.who]=C.look}}let K=()=>Zo();function pe(ye){C.who=ye,C.ute=ut.ute,C.back=!1,ye<2?(C.look={...ut.looks[ye]},C.before={...C.look},w.wear(C.look)):C.look=null,w.root.visible=ye<2,s.visible=ye===2,C.pop=0,u.classList.toggle("car",ye===2),F.forEach((re,Ne)=>re.classList.toggle("on",Ne===ye)),j()}function j(){let ye=C.who===2?Us:sl,re=B(),Ne=C.who===2&&C.box;if(Ei("tabpaint").classList.toggle("on",!C.box),Ei("tabtoys").classList.toggle("on",C.box),$.forEach((Be,x)=>{if(Be.classList.toggle("toy",Ne),Be.classList.toggle("shut",Ne&&!ut.won.includes(ji[x].id)),Ne){let{id:qe}=ji[x],Ee=ut.won.includes(qe),it=Ee?x:12;Be.firstChild.style.backgroundPosition=`${it%7*100/6}% ${Math.floor(it/7)*100}%, center`,Be.classList.toggle("on",Ee&&c().includes(qe)),Be.lastChild.textContent="",delete Be.lastChild.dataset.n,Be.setAttribute("aria-label",Ee?qe:"a present still to win");return}let Bt=ye[x],wt=x+(C.who===2?12:0),kt=C.who===2?C.ute===Bt.id:Ad.every(qe=>qe==="hair"||C.look[qe]===Bt.wear[qe]);Be.firstChild.style.backgroundPosition=`${wt%6*20}% ${Math.floor(wt/6)*100/3}%`,Be.classList.toggle("on",kt),W(Bt)?(Be.lastChild.textContent="",delete Be.lastChild.dataset.n):ca(Be.lastChild,Bt.price),Be.setAttribute("aria-label",Bt.id)}),C.look){let Be=Yo[C.look.top],x=ir[Object.keys(Be.dye)[0]];[nl[C.look.skin],Xo[C.look.tint],$o[C.look.dye]||x].forEach((Bt,wt)=>q[wt](Bt))}Ei("buy").style.display=re?"":"none",re&&(ca(Ei("cost2"),re.price),Ei("buy").classList.toggle("poor",ut.coins<re.price)),ca(Ei("jar"),ut.coins),Ei("heap2").style.transform=`translateY(${(100-96*Td(1,ut.coins/Jo)**.9).toFixed(1)}%)`}let G=()=>{C.look?w.wear(C.look):r.set(C.ute),C.pop=0,j()};function ue(ye,re){{let Ne=Object.keys(VM[ye]).filter(x=>!X(x)),Be=Ne.indexOf(C.look[ye]);C.look[ye]=Ne[(Be+re+Ne.length)%Ne.length]}C.air=ye==="hair"?4:0,oo(),G()}let ce=["dog","flag","balloons","pinwheel","rockets","flowers"];function Re(ye){if(C.who===2&&C.box){let{id:re}=ji[ye];if(!ut.won.includes(re)){Fi();let Be=$[ye];Be.classList.remove("no"),Be.offsetWidth,Be.classList.add("no");return}let Ne=c().indexOf(re);for(let Be of new Set([ut.toys,c()])){let x=Be.indexOf(re);Ne<0&&x<0?Be.push(re):Ne>=0&&x>=0&&Be.splice(x,1)}o.show(c()),C.back=ce.includes(re),Ne<0?(o.pop(re),Ms()):oo(),Zo(),C.pop=0,j();return}if(C.who===2){let re=Us[ye];if(C.ute===re.id&&!W(re))return Se();C.ute=re.id}else{let re=sl[ye];if(!W(re)&&Ad.every(Ne=>Ne==="hair"||C.look[Ne]===re.wear[Ne]))return Se();Object.assign(C.look,re.wear,{dye:ye?0:C.look.dye})}C.air=0,al(),G()}function Q(ye){let re={skin:nl,tint:Xo,dye:$o}[ye].length;C.air=ye==="tint"?4:0,ye==="tint"&&C.look.hair==="bald"?C.look.hair="short":C.look[ye]=(C.look[ye]+1)%re,al(),G()}function Se(){let ye=B();if(!ye)return;let re=Ne=>{Ne.classList.remove("no"),Ne.offsetWidth,Ne.classList.add("no")};if(ut.coins<ye.price){Dr(),re(Ei("buy")),re(Ei("jar").parentNode);return}ut.coins-=ye.price,ut.owned.push(ye.id),a(),xd(Td(8,ye.price)),Qo(),C.party=2.2,C.pop=0,U(),Zo(),j()}return{S:C,scene:p,camera:m,redress(){C.look&&w.wear(C.look)},open(ye=0){C.on=!0,C.t=0,C.air=C.up=0,C.home=s.parent,p.add(s),s.position.set(0,0,0),s.rotation.set(0,0,0),s.scale.set(1,1,1);for(let re of s.children)re.position.z=0,re.rotation.x=0;document.body.classList.add("build"),pe(ye)},close(){C.on=!1,C.home.add(s),s.visible=!0,document.body.classList.remove("build")},step(ye){C.t+=ye,C.pop+=ye,C.party=kx(0,C.party-ye);let re=C.t,Ne=C.who===2,Be=innerHeight,x=Td(Be/100,innerWidth/178),Bt=Ne?8.4:3.3,wt=Ne?28.7:11.3;mt.uTime.value=re;let kt=C.pop<.55?Ti(C.pop/.55*ua):0,qe=C.pop<.9?.1*Ti(C.pop*16)*Hx(-C.pop*4):0;if(Ne)s.position.y=.22*kt+(C.party>0?.2*zx(Ti(re*9)):0),s.scale.set(1-qe*.3,1+qe*.7,1-qe*.3),C.turn+=((C.back?1.75:0)-C.turn)*r0(3.5,ye),o.step(ye,re,3,0,.6*Ti(re*.8));else{let ne=Td(1,C.pop/.75),Ae=(1-(1-ne)*(1-ne))*ua*2,ae=C.party>0;w.root.rotation.y=ua+.35+.42*Ti(re*.6)+(C.pop<.75?Ae:0),w.root.position.y=.24*kt+(ae?.18*zx(Ti(re*9)):0),w.root.scale.set(1-qe*.5,1+qe,1-qe*.5),w.head.rotation.set(0,.1*Ti(re*.9),.05*Ti(re*1.7)),w.legs.rotation.y=0,w.sway(re,3+4*kt),C.air=kx(0,C.air-ye),C.up+=((C.air>0?1:0)-C.up)*r0(C.air>0?9:12,ye),!C.air&&C.up<.02&&(C.up=0),w.air(C.up,re),w.arms.forEach((Le,D)=>{let R=D?1:-1;ae||C.pop<.5?S.set(R*(.6+.2*Ti(re*16)),1,.1):D&&re%9<1.6?S.set(.7+.3*Ti(re*9),1,-.15):S.set(R*.62,-.8+.05*Ti(re*2.2),-.05),f.setFromUnitVectors(E,S.normalize()),Le.quaternion.slerp(f,r0(12,ye))})}let Ee=Ne?3.75:.86;d.scale.set(Ee,Ne?1.6:1,Ee),b.scale.set(1.35,1,1.35),b.position.y=.014,b.visible=!Ne,_.visible=Ne,_.position.set(-_n[0]*s.position.y*.6,.03,-_n[2]*s.position.y*.6);let it=Ne?ua+.8+C.turn+(.55-.1*C.turn)*Ti(re*.45):.35,lt=43.5/100*Bt,Tt=Ne?.3:.12,Je=Ed(it),Z=Ne?Ti(it):-Ti(it),Kt=Ne?-Ti(it):Ti(it),ot=Ed(it),Ut=Ne?1.75:1.3;m.aspect=innerWidth/Be,m.fov=2*Math.atan(Bt/2*(Be/(100*x))/wt)*180/ua,m.near=wt*.7,m.far=wt*1.5,m.updateProjectionMatrix(),g.material.uniforms.a.value=m.aspect,T.set(Je*lt,Ut,Z*lt),m.position.set(T.x+Kt*wt*Ed(Tt),Ut+Ti(Tt)*wt,T.z+ot*wt*Ed(Tt)),m.lookAt(T)}}}var{min:KA,max:WM,sin:Lc,cos:Wx,random:Fr}=Math,GM=i=>i<0?0:i>1?1:i,Rd=i=>(i=GM(i),i*i*(3-2*i)),ki=(...i)=>new le(...i),Gx={uSunC:ki(.56,.52,.54),uSkyC:ki(.46,.48,.58),uGndC:ki(.36,.25,.22),uRimC:ki(.34,.33,.42),uFogC:Rr("#ad948f")},o0={uSunC:ki(.5,.46,.45),uSkyC:ki(.6,.59,.62),uGndC:ki(.46,.39,.36),uRimC:ki(.4,.38,.4),uFogC:Rr("#dccdbb")},qM={uSunC:ki(.88,.88,.92),uSkyC:ki(.56,.62,.76),uGndC:ki(.46,.5,.6),uRimC:ki(.7,.76,.95),uFogC:Rr("#e3e8ef")},qx=Ni[0].light,XM=o0.uFogC,Xx=40;function xl(i,e,t,n="vec3(0.055, 0.21, 0.44)",s="vec3(0.13, 0.36, 0.58)"){let r=Et(i),o=new Wl;o.index=r.index,o.setAttribute("position",r.attributes.position),o.setAttribute("nrm",r.attributes.nrm),o.instanceCount=e;let l=new Float32Array(e*4),a=11;for(let p=0;p<l.length;p++)a=a*16807%2147483647,l[p]=p%4===3?((p-3)/4+.5)/e:a/2147483647;o.setAttribute("seed",new Ro(l,4));let c=new at(o,new ri({uniforms:{uTime:mt.uTime,uL:mt.uL,uSunC:mt.uSunC,uSkyC:mt.uSkyC,uGndC:mt.uGndC,uFogC:mt.uFogC,uDent:mt.uDent,uBend:mt.uBend,uHeave:mt.uHeave,uHills:mt.uHills,uRain:{value:0}},vertexShader:`attribute vec4 seed, nrm; uniform float uTime, uRain; varying vec3 vN, vC; varying vec2 vT; varying float vF; ${Qh}
      vec2 around(vec2 p){ return vec2(mod(p.x - cameraPosition.x, 40.0) - 20.0 + cameraPosition.x, mod(p.y - cameraPosition.z, ${Xx}.0) - 35.0 + cameraPosition.z); }
      mat2 turn(float a){ float c = cos(a), s = sin(a); return mat2(c, s, -s, c); }
      void main(){ vec3 w, N = nrm.xyz; ${t} vN = N; vT = (position.xy + position.zz * vec2(0.55, 0.45)) * 0.17 + seed.xz * 7.0; float shade = fract(seed.y * 23.0); vC = mix(${n}, ${s}, shade); vF = smoothstep(60.0, 260.0, distance(w, cameraPosition)) * 0.44; w = bend(w); gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.0); }`,fragmentShader:`uniform sampler2D uDent; uniform vec3 uL, uSunC, uSkyC, uGndC, uFogC; varying vec3 vN, vC; varying vec2 vT; varying float vF;
      void main(){ vec4 t = texture2D(uDent, vT); vec3 N = normalize(normalize(vN) + vec3(0.5 - t.x, 0.5 - t.y, t.x - 0.5) * 1.5); vec3 sun = clamp(dot(N, uL) * vec3(0.74, 0.80, 0.83) + vec3(0.26, 0.20, 0.17), 0.0, 1.0);
      vec3 c = vC * (0.80 + 0.4 * t.z) * (uSunC * sun * 1.25 + mix(uGndC, uSkyC, N.y * 0.5 + 0.5) + 0.07); gl_FragColor = vec4(sqrt(mix(c, uFogC, vF)), 1.0); }`}));return c.frustumCulled=!1,c.visible=!1,c}function Yx({scene:i,M:e,world:t,camera:n}){let s=(j,G,ue,ce)=>`float big = fract(seed.x * 53.0); vec2 q = ${j===40?"around(seed.xz * 40.0)":`vec2(mod(seed.x * ${j}.0 - cameraPosition.x, ${j}.0) - ${j/2}.0 + cameraPosition.x, mod(seed.z * 120.0 - cameraPosition.z, 120.0) - 122.0 + cameraPosition.z)`}; float y = mod(seed.y * ${G}.0 - uTime * (14.0 + 5.0 * big), ${G}.0);
    float k = smoothstep(${ue}, distance(q, cameraPosition.xz)) * step(seed.w, uRain) * (0.75 + 0.5 * big) * ${ce}; vec3 p = position * vec3(0.15, 0.22 + 0.12 * fract(seed.z * 17.0), 0.15);
    mat2 spin = turn(seed.y * 40.0), tip = turn(-0.16 + (fract(seed.y * 37.0) - 0.5) * 1.1); p.xz = spin * p.xz; N.xz = spin * N.xz; p.xy = tip * p.xy; N.xy = tip * N.xy; w = vec3(q.x + y * 0.16, y, q.y) + p * k;`,r=xl(e.crumb,190,s(40,16,"2.5, 6.0","1.0")),o=xl(e.crumbFar,460,s(120,30,"28.0, 40.0","2.2")),l=xl(e.splat,90,`float t = uTime * 1.15 + seed.x * 7.0, id = floor(t), f = floor(fract(t) * 11.0) / 11.0; vec2 h = fract(sin(vec2(dot(vec2(id, seed.x), vec2(12.7, 311.7)), dot(vec2(id, seed.z), vec2(26.9, 183.3)))) * 4375.85), q = around(h * vec2(40.0, ${Xx}.0));
    float on = step(seed.w, uRain) * smoothstep(3.0, 6.0, distance(q, cameraPosition.xz)), out1 = f < 0.05 ? 0.45 : f < 0.14 ? 0.85 : 1.0, k = on * out1 * (1.0 - smoothstep(0.40, 0.88, f)) * (0.20 + 0.13 * fract(seed.y * 91.0)); float tall = f < 0.05 ? 2.6 : f < 0.14 ? 1.3 : 0.8;
    mat2 spin = turn(h.x * 40.0); vec3 p = position; p.xz = spin * p.xz; N.xz = spin * N.xz; w = vec3(q.x, 0.02, q.y) + vec3(p.x, p.y * tall, p.z) * k;`),a=(j,G,ue)=>`float big = fract(seed.x * 53.0); vec2 q = ${j===40?"around(seed.xz * 40.0)":`vec2(mod(seed.x * ${j}.0 - cameraPosition.x, ${j}.0) - ${j/2}.0 + cameraPosition.x, mod(seed.z * 120.0 - cameraPosition.z, 120.0) - 122.0 + cameraPosition.z)`}; float high = ${j===40?"15.0":"30.0"}, y = mod(seed.y * high - uTime * (1.7 + 1.1 * big), high), a = uTime * (0.7 + 0.5 * big) + seed.y * 40.0;
    float k = smoothstep(${G}, distance(q, cameraPosition.xz)) * (0.7 + 0.6 * big) * ${ue}; vec3 p = position * vec3(0.17, 0.15, 0.17); mat2 spin = turn(a * 0.8), tip = turn(seed.x * 30.0 + a * 0.5); p.xz = spin * p.xz; N.xz = spin * N.xz; p.xy = tip * p.xy; N.xy = tip * N.xy; w = vec3(q.x + 0.7 * sin(a), y, q.y + 0.6 * cos(a * 0.8)) + p * k;`,c=new Bl(.5).attributes.position,p={n:c.count,pos:c.array,nrm:Int8Array.from({length:c.count*4},(j,G)=>G%4===3?127:c.array[(G>>2)*3+G%4]*254),col:new Uint8Array(c.count*4).fill(255),idx:Uint16Array.from({length:c.count},(j,G)=>G)},m=["vec3(0.74, 0.80, 0.92)","vec3(0.94, 0.96, 1.0)"],u=[xl(e.crumbFar,240,a(40,"2.0, 5.0","1.0"),...m),xl(p,420,a(120,"28.0, 40.0","1.2"),...m)],g=xl(e.jungleLeaf,34,"vec2 q = around(vec2(seed.x * 40.0 + uTime * (4.5 + 3.0 * seed.y), seed.z * 40.0 + uTime * 2.2)); float a = uTime * (2.4 + 2.0 * seed.y) + seed.x * 40.0, y = 0.5 + 3.6 * seed.y + 0.7 * sin(a * 0.6); vec3 p = position * (0.17 + 0.10 * fract(seed.x * 31.0)) * smoothstep(3.0, 7.0, distance(q, cameraPosition.xz)); mat2 spin = turn(a), tip = turn(a * 0.7 + seed.z * 9.0); p.xz = spin * p.xz; N.xz = spin * N.xz; p.xy = tip * p.xy; N.xy = tip * N.xy; w = vec3(q.x, y, q.y) + p;","vec3(0.90, 0.28, 0.46)","vec3(1.0, 0.80, 0.36)"),v=new vt,w=tt({backdrop:!0,up:!0,round:!0,lump:.7,freq:.05,haze:.12,tint:[.33,.345,.43],glow:.03}),d=[],h=7,b=()=>(h=h*16807%2147483647)/2147483647;for(let[j,G,ue,ce]of[[215,33,1.75,.15],[170,32.5,1.6,.17],[128,31,1.35,.2]])for(let Re=-1.75+b()*.1;Re<1.75;Re+=ce*(.85+.3*b())){let Q=j+b()*14,Se=G+(b()-.5)*5;d.push({m:e[b()<.5?"cloud1Far":"cloud2Far"],x:Lc(Re)*Q,y:Se,z:-Wx(Re)*Q,s:ue*(.85+.4*b()),r:-Re+(b()-.5)*.5,tint:.8+b()*.2})}let M=new at(Et(On(d)),w);M.frustumCulled=!1;let _={uDown:{value:0}},E=["bolt1","bolt2"].map(j=>new at(Et(e[j]),new ri({uniforms:_,vertexShader:"attribute vec4 nrm; varying vec3 vN; varying float vH; void main(){ vH = position.y; vN = normalize(mat3(modelViewMatrix) * nrm.xyz); vec4 p = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * p; }",fragmentShader:"uniform float uDown; varying vec3 vN; varying float vH; void main(){ if (vH < 1.0 - uDown) discard; vec3 N = normalize(vN); float l = clamp(dot(N, vec3(-0.55, 0.45, 0.70)) * 0.75 + 0.25, 0.0, 1.0); gl_FragColor = vec4(mix(vec3(0.93, 0.58, 0.16), vec3(1.0, 0.93, 0.56), l), 1.0); }"}))),S=[r,o,l],f=new vt;f.add(...E),f.visible=!1,v.add(M,f),v.visible=!1,i.add(...S,...u,g,v);for(let j of[...u,g])j.renderOrder=8;for(let j of E)j.frustumCulled=!1;E.forEach(j=>{j.renderOrder=-8.4}),M.renderOrder=-8.3,l.renderOrder=-2,r.renderOrder=o.renderOrder=8;let T=12,C=6,P=tt({up:!0,round:!0,lump:.6,freq:.1,tint:[.98,.95,.94],glow:.16}),V=new Mi(Et(e.cloud1Far),P,T);V.frustumCulled=!1,V.visible=!1,i.add(V);let $=new un,O=ki(),q=ki(),F=new Gn,z=ki(0,1,0),W=(j,G)=>{let ue=Lc(j*127.1+G*311.7)*43758.5;return ue-Math.floor(ue)},X=j=>{let G=Math.floor(-n.position.z/C)-1;for(let ue=0;ue<T;ue++){let ce=G+ue,Re=(ce%80+80)%80,Q=ce%2?1:-1,Se=ce*C,ye=Q*(11+9*W(Re,1))+1.8*Lc(j*.16+Re),re=.22+.13*W(Re,2);V.setMatrixAt(ue,$.compose(O.set(nn(Se)+ye,re*3.1+.2*Lc(j*.3+Re*2)+pp(nn(Se)+ye,-Se,n.position),-Se),F.setFromAxisAngle(z,W(Re,3)*6.28),q.set(re*1.15,re*1.45,re*1.5)))}V.instanceMatrix.needsUpdate=!0},B=ki(),U={kind:"sun",cloud:0,wet:0,mist:0,snow:0,wind:0,place:0,next:0,flash:9,boom:0},K=(j,G,ue,ce=0)=>{for(let Se in Gx)mt[Se].value.lerpVectors(qx[Se],Gx[Se],j),ce&&mt[Se].value.lerp(o0[Se],ce),U.snow&&mt[Se].value.lerp(qM[Se],U.snow);mt.uMist.value=ce,mt.uSkyC.value.addScalar(G*.3),mt.uSunC.value.addScalar(G*.16),mt.uStorm.value=j,mt.uFlash.value=G,mt.uShade.value=(1-.55*j)*(1-.45*ce),mt.uWet.value=ue,w.uniforms.uGlow.value=.03+.22*G;let Re=1-.3*ue;t.ground.uniforms.uTint.value.set(Re,Re*.99,1-.24*ue);let Q=1-.5*j;t.clouds.uniforms.uTint.value.set(Q,Q,Q*1.04)},pe=j=>{U.kind=j,U.mist=j==="fog"?1:0,U.wet=j==="rain"||j==="storm"?1:0,U.cloud=U.wet?j==="storm"?1:.78:0,U.snow=j==="snow"?1:0,U.wind=j==="wind"?1:0,mt.uSnow.value=U.snow,mt.uSky.value=U.snow&&Ni[U.place].snow||Ni[U.place].sky,t.snowy(U.snow>0),U.next=3,U.flash=9,U.boom=0,t.rainy(U.wet>0),t.foggy(U.mist>0)};return{S:U,plan(j,G){if(!j)return pe("sun");let ue=Se=>ut[Se]>0?(ut[Se]--,!1):!G,ce=ue("dry"),Re=ue("mist");U.place===3&&ue("snow")?(ut.snow=nx(),pe("snow")):Re?(ut.mist=Up(),pe("fog")):ce?(ut.dry=Fr()<.5?4:5,pe(Fr()<.55?"rain":"storm")):U.place===3&&!G&&Fr()<.22?pe("wind"):pe("sun"),so()},go(j){U.place=j,qx=Ni[j].light,o0.uFogC=Ni[j].mist||XM,mt.uSky.value=Ni[j].sky},force:pe,clear(){let j=U.snow;U.snow=0,K(0,0,0),U.snow=j,wc(0)},step(j){if(U.flash+=j,U.kind==="storm"&&(U.next-=j)<=0){U.next=8+Fr()*7,U.flash=0,U.boom=.9+Fr()*.9,n.getWorldDirection(B);let Q=Math.atan2(B.x,-B.z)+(Fr()-.5)*.75,Se=36,ye=176,re=Se*(1.15+Fr()*.3),Ne=Fr()<.5;f.position.set(Lc(Q)*ye,-.075*ye,-Wx(Q)*ye),f.rotation.y=-Q,f.scale.set(Fr()<.5?-re:re,Se+.075*ye-1,re),E.forEach((Be,x)=>{Be.visible=x===0===Ne})}U.boom>0&&(U.boom-=j)<=0&&sx(.9);let G=U.flash,ue=G<.12?Rd(G/.12):Math.exp(-(G-.12)*4.2);_.uDown.value=Rd(G/.13)*(G<.5?1.1:WM(0,1.1*(1-Rd((G-.5)/.3)))),K(Rd(U.cloud),G<2?ue:0,U.wet,U.mist),V.visible=U.mist>0,U.mist&&X(mt.uTime.value);let ce=U.wet>0,Re=U.kind==="storm"?1:ce?.7:0;for(let Q of S)Q.visible=ce,Q.material.uniforms.uRain.value=Re;wc(Re);for(let Q of u)Q.visible=U.snow>0;g.visible=U.wind>0,v.visible=ce,ce&&v.position.set(n.position.x,0,n.position.z),f.visible=G<1.6},get wet(){return U.wet},get slip(){return U.wet||U.snow*.6},showAll(j){for(let G of[...S,...u,g,V,v,f,...E])G.visible=j}}}var $x=[.36,.15,.27],Ot=i=>document.getElementById(i),a0=i=>window.ASSETS&&window.ASSETS[i]||`${i}?v=${24}`,{min:ti,max:Jn,abs:an,sin:Yt,cos:Ai,exp:ha,atan2:Dc,floor:po,PI:di,hypot:Nc,random:Ln}=Math,wn=(i,e,t)=>i<e?e:i>t?t:i,kn=(i,e,t)=>i+(e-i)*t,ns=(i,e)=>1-ha(-i*e),is=(i=0,e=0,t=0)=>new le(i,e,t);window.addEventListener("error",i=>{Ot("stats").textContent=`problem: ${i.message} \xB7 v${24}`});window.addEventListener("unhandledrejection",i=>{Ot("stats").textContent=`problem: ${i.reason&&i.reason.message||i.reason} \xB7 v${24}`});async function YM(){let i=Ot("view"),e;try{e=new Xh({canvas:i,antialias:!0,powerPreference:"high-performance",stencil:!1})}catch{Ot("loading").classList.add("no"),Ot("stats").textContent=`no 3D \xB7 v${24} \xB7 ${navigator.userAgent}`;return}e.outputColorSpace=Eo,e.setPixelRatio(1),e.setClearColor(15771752,1);let t=new To,n=new Si(46,16/9,.5,700);mt.uTex.value=Tg(),mt.uDent.value=Ag(),mt.uBend.value=fp;let s=A=>new Promise((se,be)=>new Hl().load(a0(A),se,void 0,()=>be(new Error(A)))),r=async A=>{if(window.ASSETS)return ed(Uint8Array.from(atob(window.ASSETS[A].split(",")[1]),be=>be.charCodeAt(0)).buffer);let se=await fetch(a0(A));if(!se.ok)throw new Error(`${A} ${se.status}`);return ed(await se.arrayBuffer())},[o,l,a,c,p,m,u,g,v]=await Promise.all([r("models.bin"),r("garden.bin"),r("jungle.bin"),r("farm.bin"),s("shadows.png"),s("shadows2.png"),s("shadows3.png"),s("shadows4.png"),s("shadows5.png")]),w={...o,...l,...a,...c},d={};for(let A of["coin","coinFar","puff","loon"])d[A]=Et(w[A]);let h=Np(w);for(let A of il)d[A]=h.get(A);let b=[Fg(t,w,p),Wg(t,w,u),qg(t,w,g),Kg(t,w,v)],M=b[0];t.add(Pg());let _=Yx({scene:t,M:w,camera:n,world:{get ground(){return M.ground},get clouds(){return M.clouds},rainy:A=>M.rainy(A),foggy:A=>M.foggy(A),snowy:A=>{M.snowy&&M.snowy(A)}}}),E=tt({lump:.45,freq:.36,round:!0}),S=tt({lump:.4,freq:.7,round:!0}),f=new vt;f.name="ute",t.add(f);let T=Qg(h,w),C=ex();C.set(ut.ute);let P=[["panels","front"],["tray","back"]].map((A,se)=>{let be=new vt,We=new vt;return We.add(new at(T[A[0]],C.mats[se]),new at(T[A[1]],E)),be.add(We),f.add(be),{g:be,shell:We}}),V=P[1].shell,$=vg.map(([A,se,be],We)=>{let Ye=new vt,xt=new at(h.get("wheel"),S);return Ye.position.set(A,se,be),Ye.add(xt),P[We<2?0:1].g.add(Ye),{hub:Ye,w:xt,x:A,y:se,z:be,up:0}}),O={y:0,pitch:0,roll:0},q=(A,se,be)=>{let We=0;for(let Ye of[-.24,0,.24,be])for(let xt of[-.11,.11])We=Jn(We,M.under.at(Ye-se,A+xt-nn(Ye-se))-(an(Ye)===.24?.05:0));return We},F=(A,se,be,We,Ye)=>{let xt=Ai(be),Ht=Yt(be),Mt=x.speed*.045*(Ai(x.spin)<0?-1:1);for(let Un of $){let yo=We*q(A+Un.x*xt+Un.z*Ht,se-Un.x*Ht+Un.z*xt,Mt);Un.up+=(yo-Un.up)*ns(yo>Un.up?30:12,Ye)}let[Pt,on,rn,In]=$.map(Un=>Un.up),_i=(on-Pt+In-rn)/4/.93,Ri=(rn+In-Pt-on)/2/3.06,ss=(Pt+on+rn+In)/4+.25*Ri;O.y=ss,O.roll=.6*_i,O.pitch=-.6*Ri;for(let Un of $)Un.hub.position.y=Un.y+wn(Un.up-ss-.6*(_i*Un.x+Ri*Un.z),-.14,.14)},z=null,W=!1,X={get:(A,se)=>(W&&z?z:h).get(A,se)},B=Sc(X,S),{root:U,chest:K,head:pe,arms:j}=B;U.position.set(...Jh),V.add(U);let G=[.74,.7,.72],ue=tt({lump:.4,freq:.7,round:!0,tint:G}),ce=Sc(h,ue,{seated:!0}),Re=Bx(h,P[0].shell,V),Q=Ox(h);f.add(Q.root);let Se,ye=Jh,re=!1,Ne=()=>x.mode==="title"?ut.toys:x.toys,Be=A=>{re=A,P.forEach(se=>{se.g.visible=!A}),Q.root.visible=A,ye=A?s0.mate:Jh,(A?Q.deck:V).add(U),(A?Q.deck:P[0].shell).add(ce.root),U.position.set(...ye),ce.root.position.set(...A?s0.driver:[.44,.85,-.5]),ce.root.scale.setScalar(A?1:.82),ue.uniforms.uTint.value.set(...A?[1,1,1]:G),ce.open=A,ce.look&&ce.wear(ce.look)},x={stage:"go",run:20,hat:null,lost:!1,y:0,vy:0,gap:0,shock:0,slowT:0,slowV:0,peek:0,dodge:1,wet:!1,plan:{hat:0,cut:1},tally:{},toys:[],mode:"title",s:20,o:0,vo:0,skid:0,drift:0,place:0,nose:0,tilt:0,speed:8,wheel:0,steer:0,yaw:0,lean:0,count:0,grab:0,party:0,view:0,time:0,camYaw:Gi(20),puffT:0,face:.5,fly:null,f:1,turn:0,spin:0,look:0,from0:0,swing:1,tapped:-9,whirl:0,quake:0,high:0,brace:!1,five:0,bump:0,asked:0,roam:0};Be(!1);let Bt=A=>{if(A=A&&!!z,A!==W){W=A;for(let se of il)d[se]=X.get(se);d.mine=hd(X,ut.looks[0]),B.wear(ut.looks[0]),Se=void 0}},wt=()=>{d.mine=hd(X,ut.looks[0]),B.wear(ut.looks[0]),ce.wear(ut.looks[1]),ce.arms.forEach((se,be)=>{let We=be?1:-1;se.quaternion.setFromUnitVectors(is(0,-1,0),is(-We*.06,-.16,-1).normalize())}),C.set(ut.ute),Re.show(Ne());let A=Us.find(se=>se.id===ut.ute);Q.colour([1,3,5].map(se=>parseInt((A.id==="rainbow"?"#f07db0":A.c).slice(se,se+2),16))),Se=void 0};wt();let kt=(()=>{let A=new qn(Er.ute*2,Er.ute*2,5,5);A.rotateX(-di/2);let se=A.attributes.uv;for(let We=0;We<se.count;We++)se.setXY(We,se.getX(We)/4,.75+se.getY(We)/4);let be=new at(A,En(p,.66));return be.position.y=.055,be.renderOrder=-3,be.material.depthTest=!1,be.frustumCulled=!1,t.add(be),be})(),qe=(()=>{let A=rc.ride,se=new qn(A*2,A*2,5,5),be=Object.keys(rc).indexOf("ride"),We=se.attributes.uv;se.rotateX(-di/2);for(let xt=0;xt<We.count;xt++)We.setXY(xt,(be%4+We.getX(xt))/4,(1-po(be/4)+We.getY(xt))/2);let Ye=new at(se,En(m,.66));return Ye.position.y=.055,Ye.renderOrder=-3,Ye.material.depthTest=!1,Ye.frustumCulled=!1,Ye.visible=!1,t.add(Ye),Ye})(),Ee=new at(Et(w.woolly),S);Ee.visible=!1,Ee.t=9,P[0].shell.add(Ee);let it=new at(h.get("gift"),S);it.visible=!1,f.add(it);for(let A of[f])A.traverse(se=>{se.frustumCulled=!1});let lt=14,Tt=48,Je=56,Z=40,Kt=56,ot=(A,se,be)=>{let We=new Mi(A,se,be);return We.frustumCulled=!1,We.instanceMatrix.setUsage(ec),t.add(We),We},Ut=ot(d.coin,tt({lump:.5,freq:.62,glow:.07}),Tt),ne=ot(d.coinFar,Ut.material,Tt),Ae=tt({lump:.4,freq:.4,round:!0}),ae=[null,[150,104,214],[84,156,226]].map(A=>ot(A?h.get("loon",{pink:A}):d.loon,Ae,6)),Le=ot(d.puff,tt({tint:[.8,.29,.12],lump:.6,freq:.32,glow:.12}),Je),D=ot(Et(w.crumb),tt({tint:[.93,.5,.012],lump:.8,freq:.3,glow:.12}),Z),R=(()=>{let se=new Uint8Array(4096);for(let We=0;We<1024;We++){let Ye=Nc(We%32-15.5,po(We/32)-15.5)/15.5;se[We*4]=255*wn(1-Ye,0,1)**1.3*1,se[We*4+3]=255}let be=new Ps(se,32,32);return be.magFilter=be.minFilter=si,be.needsUpdate=!0,be})(),J=new qn(1,1);J.rotateX(-di/2);let he=ot(J,En(R,.7),Tt);he.position.y=.07,he.renderOrder=-3,he.material.depthTest=!1;let me=ot(Et(w.crumb),tt({tint:[.1,.31,.54],lump:.8,freq:.3,glow:.12}),Kt),Ie=[],Xe=[],ge=[],fe=[];for(let A=0;A<Kt;A++)fe.push({t:9,life:1});for(let A=0;A<Je;A++)Xe.push({t:9,life:1});for(let A=0;A<Z;A++)ge.push({t:9,life:1});x.hat=d.mine?"mine":null;let ke={x:0,y:0,seen:!1},Qe={l:0,r:0},k=A=>Object.assign(A,{fly:-1,big:1,drop:1,pay:-1,dur:0,wait:0,gone:!!A.extra}),we=A=>x.s+A.run-x.run,ze=A=>(A.lane?Uo(A.run,A.lane):nn(we(A)))+A.o,Ve=A=>!A.lane||!ft.lane||A.lane===ft.lane,et=A=>(A.run-x.run)*x.f,Ze=A=>A.kind==="high"||A.kind==="loon";function Lt(){Ie.length=0;for(let xt=0;xt<lt;xt++)Ie.push(k({extra:!0,i:xt,run:0,o:0,y:1.35}));if(x.mode==="title")return;let A=0,se=ye[1]+3.5,be=(xt,Ht,Mt,Pt)=>Ie.push(k({i:Ie.length,run:xt,o:Ht,y:Mt,kind:Pt,lane:A})),We=(xt,Ht=xt)=>!St.tight(xt,A)&&!St.tight(Ht,A)&&!i0(x).some(Mt=>xt<Mt.at+13&&Ht>Mt.at-13)&&!(x.place===3?bc.filter(Mt=>!Mt.lane||Mt.lane===A):n0).some(Mt=>xt<Mt.at+8&&Ht>Mt.at-8),Ye=(xt,Ht)=>St.coinAt(xt)||3.4*Yt(Ht*.95)+.9*Yt(Ht*2.3);for(let[xt,Ht,Mt]of x.place===3?[[0,34,208],[-1,214,1004],[1,214,1004],[0,1012,ei-26]]:[[0,34,ei-26]]){A=xt;for(let Pt=Ht,on=0,rn=0;Pt<Mt;on++){if(!We(Pt)){Pt+=3,on--;continue}if(x.mode==="drive"){be(Pt,Ye(Pt,on),1.35,"road"),Pt+=17;continue}let In="ccaccl"[rn%6],_i=!St.busy(Pt,A)&&We(Pt,Pt+6);if(rn++,In==="a"&&_i){let Ri=x.mode==="both"?wn(Ye(Pt,on),-2.2,2.2):0;[-.2,.15,-.2].forEach((ss,Un)=>be(Pt+Un*2.7,Ri+.25*(Un-1),se+ss,"high")),Pt+=5.4+14}else In==="l"&&_i?(be(Pt,x.mode==="both"?wn(Ye(Pt,on),-2.2,2.2):.3*Yt(on),se+1.15,"loon"),Pt+=15):x.mode==="both"?(be(Pt,Ye(Pt,on),1.35,"road"),Pt+=14):(be(Pt,(on%2?1:-1)*(3.3+2.9*an(Yt(on*1.7))),1.9+1.7*an(Yt(on*2.9+1)),"side"),Pt+=13)}}}let He=Ln()<.5?1:-1;function Ft(A){let se=x.place===3;if(ft.on=se&&x.mode!=="title",ft.shift=x.run-x.s,mt.uHills.value.set(se?ft.on?2:1:0,ft.shift),!ft.on){ft.m=ft.lane=0;return}let be=Pn(x.run),We=ft.m*be+x.o,Ye=x.mode!=="collect";if(x.run<jh-14)ft.lane=0;else if(x.run>=jh&&x.run<1020&&(!ft.lane||Ye&&x.run<jh+10&&We*ft.lane<-.5)){let Ht=ft.lane;ft.lane=Ye&&an(We)>.6?Math.sign(We):Ht||x.plan.lane,Ht||(He=-ft.lane)}let xt=ft.m+wn(ft.lane-ft.m,-A/.6,A/.6);x.o-=(xt-ft.m)*be,ft.m=xt}function _t(A){x.place=A,Ns(A),M=b[A],b.forEach(We=>{We.root.visible=We===M}),_.go(A),mt.uDusk.value.set(...Ni[A].dusk||$x),Le.material.uniforms.uTint.value.set(...Ni[A].dust);for(let We of[kt,qe,he])We.material.depthTest=A===3;let se=document.documentElement.classList,be=(A+1)%(ut.found+1);b.forEach((We,Ye)=>{se.toggle("in"+Ye,Ye===A),se.toggle("go"+Ye,Ye===be)}),se.toggle("found",ut.found>0)}function Ke(A,se=!1){let{hat:be,lost:We}=x,Ye=se&&x.place<b.length-1;se&&(ut.place=Ye?x.place+1:0,ut.found=Jn(ut.found,ut.place),so()),_t(ut.place),x.paused=!1,x.mode=A,x.stage="go",document.body.className=A;let xt=A!=="title",Ht=Ye?re:x.next==="ride"||ut.ride===0;Ye||(x.rode=x.next==="ride",xt&&!Ht&&ut.ride--),Ht!==re&&Be(Ht),x.riding=Ht,x.gift&&(x.gift=null,it.visible=!1),Ot("prize").className="",Ot("counter").classList.remove("full"),H(),Ye||(x.toys=[...ut.toys]),Re.show(Ne()),Object.assign(x,{s:xt?0:20,run:xt?0:20,o:0,vo:0,skid:0,drift:0,yaw:0,y:0,vy:0,gap:0,shock:0,slowT:0,peek:0,party:0,grab:0,nose:0,tilt:0,f:1,turn:0,spin:0,look:0,tapped:-9,whirl:0,quake:0,bump:0,asked:0,roam:0,brace:!1,chestT:0,target:null,hat:d.mine?"mine":null,lost:!1,view:xt?1:0,speed:xt?2:8,tally:{},plan:{hat:Ln()<.6?0:1,cut:Ln()<.4?0:1,bee:po(Ln()*3),grub:po(Ln()*3),lane:He},fly:null}),Ye&&Object.assign(x,{hat:be,lost:We}),se&&(Object.assign(x,{y:10.5,vy:-1,party:1.6}),ux()),ft.m=ft.lane=0,Ft(0),x.camYaw=Gi(x.s),xt&&x.next&&!Ht?_.force(x.next):_.plan(xt,Ht),_.S.snow&&Le.material.uniforms.uTint.value.set(.86,.9,.98),xt&&(x.next=null,L());for(let Mt of[Xe,ge,fe])for(let Pt of Mt)Pt.t=9;St&&St.fresh(),Pe.price(0),oe.t=-1,oe.long=Fe,$e.pad=null,de(Ye?x.count:0,!0),Lt(),Nt.fresh(),ke.x=0,ke.seen=!1,Gt=null,f.visible=!0}let te=(A,se,be)=>{A.style.transform=`translateY(${(100-96*ti(1,se/be)**.9).toFixed(1)}%)`},Me=A=>{ut.coins=wn(ut.coins+A,0,Jo),so(),te(Ot("heap2"),ut.coins,Jo)},de=(A,se)=>{x.count=A,x.gift&&x.gift.t<1.3&&(A=Mc),ca(Ot("count"),A),te(Ot("heap"),A,Mc);let be=Ot("counter");be.classList.remove("bump"),be.offsetWidth,A&&!se&&be.classList.add("bump")},Pe={travel(){ee(()=>Ke(x.mode,!0),!0)},mateHead(A,se){pe.updateWorldMatrix(!0,!1),A.set(0,se?0:.3,0).applyMatrix4(pe.matrixWorld)},leap(A){oe.t=0,oe.got=!0,oe.kind=0,oe.long=wn(A+Fe/2,Fe,1.9),hl(),Pe.count("jump")},hang(A){oe.t>=0&&(oe.long=Jn(oe.long,oe.t+A+Fe/2))},bump(){x.bump=14,x.speed=0,x.vy=3.4,x.y=Jn(x.y,.01),x.nose=.1,x.shock=.9,Ms()},slow(A,se){x.slowV=A,x.slowT=se},hop(A){x.vy=A,x.y=Jn(x.y,.01)},party(A){x.party=A},count(A){x.tally[A]=(x.tally[A]||0)+1},price(A){Ot("price").style.display=A?"":"none",ca(Ot("cost"),A)},spill(){let A=ti(5,x.count);if(!A){Dr();return}let se=0;Pe.mateHead(mo);for(let be of Oe(A))Object.assign(k(be),{gone:!1,run:x.run+14+se*5,o:wn(x.o*.5+(se%2?1:-1)*(.6+Ln()*2.4),-4,4),y:1.35,drop:0,wait:se*.05,from:mo.clone()}),se++;de(x.count-se),Me(-se),Dr(),rx(se)},pay(A,se){let be=0;Pe.mateHead(mo);for(let We of Oe(A))Object.assign(k(We),{gone:!1,pay:0,wait:be*.11,from:mo.clone(),to:se.clone()}),be++;de(Jn(0,x.count-A)),Me(-A)},treat(A,se){let be=0;for(let We of Oe(se))Object.assign(k(We),{gone:!1,run:x.run,fly:0,dur:.45+be*.16,from:is(A.x+(be-(se-1)/2)*.5,A.y+.3*(be%2),A.z)}),be++},puffs(A,se){for(let be of Xe){if(!se)break;if(be.t<be.life)continue;se--;let We=Ln()*6.283;Object.assign(be,{t:0,life:.7+Ln()*.4,x:A.x+Ai(We)*.4,y:.25,z:A.z+Yt(We)*.4,vx:Ai(We)*3,vy:.8+Ln(),vz:Yt(We)*3,size:.45+Ln()*.4,r:Ln()*6})}},drops(A,se,be,We){for(let Ye of fe){if(!se)break;if(Ye.t<Ye.life)continue;se--;let xt=Ln()*6.283,Ht=.4+Ln()*.6;Object.assign(Ye,{t:0,life:We?.45:.8,x:A.x,y:A.y,z:A.z,vx:Ai(xt)*be*Ht,vz:Yt(xt)*be*Ht,vy:(We?1.6:3)+Ln()*be,size:(We?.1:.16)+Ln()*.14})}},wool(A){A?(Ee.t=0,Ee.visible=!re):Ee.visible=!1},woolly:()=>Ee.visible,sky:()=>_.S,mills:A=>{M.windy&&M.windy(A)},burst:(...A)=>At(...A),hand:A=>A.copy(Or),ended(){let A=Ot("won");A.innerHTML="",x.toys.forEach(se=>{let be=ji.findIndex(Ye=>Ye.id===se),We=document.createElement("i");We.style.backgroundPosition=`${be%7*100/6}% ${po(be/7)*100}%`,A.appendChild(We)}),Ot("end").classList.toggle("loot",x.toys.length>0)}},Oe=A=>{let se=Ie.filter(be=>be.extra&&be.fly<0&&be.pay<0&&be.drop>=1);return[...se.filter(be=>be.gone),...se.filter(be=>!be.gone&&et(be)<-14)].slice(0,A)};function ct(A,se){if(A.gone||A.fly>=0||A.drop<1)return;let be=we(A);if(Ze(A)&&Pe.count("high"),A.kind==="loon"){A.gone=!0,ai.set(ze(A),A.y,-be),At(ai,16,5),yd(),Pe.treat(ai.setY(A.y-1.2),2),Pe.count("pop");return}A.fly=0,A.dur=0,A.from=is(ze(A),A.y,-be),x.grab=.45,x.target=A,se||oo()}function De(){let A=ji.map(xt=>xt.id),se=A.filter(xt=>!x.toys.includes(xt)),be=se.filter(xt=>!ut.won.includes(xt)),We=be.length&&Ln()<.6?be:se.length?se:A,Ye=We[po(Ln()*We.length)];ut.won.includes(Ye)||ut.won.push(Ye),x.toys.includes(Ye)||x.toys.push(Ye),x.gift={id:Ye,t:0},de(Jn(0,x.count-Mc),!0),so(),ax(),Ot("counter").classList.add("full")}function It(A,se){let be=x.gift;if(!be)return;let We=be.t;be.t+=A;let Ye=be.t,xt=re?5.6:3.7,Ht=Mt=>We<Mt&&Ye>=Mt;if(Ht(1.3)&&(Ot("counter").classList.remove("full"),de(x.count,!0),Pe.party(3.2)),it.visible=Ye>1&&Ye<2.5,it.visible){let Mt=ti(1,(Ye-1)/.45),Pt=Jn(0,Ye-1.45),on=.22*ha(-Pt*6)*Ai(Pt*24)*(Ye>1.45?1:0),rn=Ye>2.25?1+(Ye-2.25)*1.6:1;it.position.set(0,kn(xt+7,xt,Mt*Mt),.6),it.scale.set(rn*(1+on*.6),rn*(1-on),rn*(1+on*.6)),it.rotation.set(0,.5,Ye>1.6?.13*Yt((Ye-1.6)*34)*ti(1,(Ye-1.6)*2):0)}if(Ht(1.45)&&Fi(),Ht(2.5)){it.getWorldPosition(mo),Pe.burst(mo.clone(),40,8),lx(),Qo(),Re.show(Ne()),Re.pop(be.id);let Mt=ji.findIndex(Pt=>Pt.id===be.id);Ot("prize").firstElementChild.style.backgroundPosition=`${Mt%7*100/6}% ${po(Mt/7)*100}%`,Ot("prize").className="on"}Ht(2.7)&&Ms(),Ye>5.4&&(Ot("prize").className="",x.gift=null)}function Wt(A,se){de(x.count+1),Me(1),pd(x.count-1),A.gone=!0,At(se,7,3),x.count>=Mc&&!x.gift?De():x.count%10===0&&(x.party=2.2,Qo(),At(se,26,6))}function At(A,se,be){for(let We of ge){if(!se)break;if(We.t<We.life)continue;se--;let Ye=Ln()*6.283,xt=Ln();We.t=0,We.life=.6+Ln()*.5,We.x=A.x,We.y=A.y,We.z=A.z,We.vx=Ai(Ye)*be*xt,We.vz=Yt(Ye)*be*xt-x.speed*x.f*.8,We.vy=2+Ln()*be,We.size=.12+Ln()*.14}}let dn=()=>{let A=null,se=1,be=is(),We=n.aspect;for(let Ye of Ie){if(Ye.gone||Ye.fly>=0||Ye.drop<1||!Ve(Ye))continue;let xt=et(Ye),Ht=we(Ye),Mt=ze(Ye);if(xt>(_.S.mist?40:62)||xt<-9||(be.set(Mt,Ye.y+Ja(Mt,-Ht,n.position),-Ht).project(n),be.z>1||an(be.x)>1.1))continue;let Pt=Nc(n.position.x-Mt,n.position.z+Ht),on=.6/(Pt*.4245),rn=Nc((be.x-ke.x)*We,be.y-ke.y)/Jn(.17,on*1.7);rn<se&&(se=rn,A=Ye)}return A},Gt=null,ln="remote",Y=A=>{ln="remote",ke.x=A.clientX/innerWidth*2-1,ke.y=1-A.clientY/innerHeight*2,ke.seen=ke.steer=!0,Qe.l=Qe.r=0},xe=window.PointerEvent?"pointer":"mouse";addEventListener(xe+"move",Y,{passive:!0}),addEventListener(xe+"down",A=>{Y(A),ol(),!(vn.S.on||x.paused)&&(A.target.closest&&A.target.closest("button")||St.press(!0)||rt("pointer"))});let oe={t:-1,kind:3,land:9,got:!1},Fe=.9,st=1.55;function rt(A){if(!(x.mode==="title"||x.stage!=="go"||x.paused||vn.S.on||x.tapBy!==A&&x.time-x.tapped<.3)){if(x.tapped=x.time,x.tapBy=A,St.feed(Or)){x.grab=.35,x.target=null;return}if(A==="pointer"&&x.mode==="collect"){let se=dn();if(se&&!Ze(se)){ct(se);return}}oe.t<0&&(oe.t=0,oe.got=!1,oe.long=Fe,oe.kind=(oe.kind+1)%4,hl(),Pe.count("jump"))}}let yt=1.5,qt=()=>Ie.some(A=>!A.gone&&Ve(A)&&A.fly<0&&et(A)<-5&&et(A)>-170),Te=()=>x.mode!=="title"&&x.stage==="go"&&!x.paused&&!(x.turn>0)&&x.y<.2&&x.run<ei-58&&!St.cutting&&!St.tied&&(x.f<0||x.run>14),Ue=()=>{x.turn>0||(x.asked=1.6,y())},y=()=>{if(Te()){let A=x.f>0;x.asked=0,I(),x.roam=A&&!qt()?7:0}};function I(){Te()&&(x.turn=yt,x.from0=x.spin,x.swing=x.o*x.f>0?1:-1,ke.steer=!1,ke.x=0,hx(),Pe.count("turn"))}Ot("turn").onclick=()=>{Ue(),Ot("turn").blur()};let N="",L=()=>{Ot("about").textContent=x.next?`next drive: ${{fog:"fog",rain:"rain",storm:"thunderstorm",ride:"dinosaur ride",wind:"windy",snow:"snow"}[x.next]}`:N};Ot("corner").onclick=()=>{if(x.mode!=="title"||_e)return;let A=[null,"fog","rain","storm","ride",...x.place===3?["wind","snow"]:[]];x.next=A[(A.indexOf(x.next||null)+1)%A.length],ol(),Lr(),L();let se=x.next==="ride"||ut.ride===0;se!==re&&(Be(se),x.riding=se)};let H=()=>{let A=x.mode!=="title"&&$e.on;Ot("tip").className=A?"on":"",x.tip=A?8:0},_e=!1,ee=(A,se)=>{_e||(_e=!0,se||(ol(),Lr(),A!=="title"&&ve()),Ot("wipe").className="on",setTimeout(()=>{typeof A=="function"?A():Ke(A),setTimeout(()=>{Ot("wipe").className="",_e=!1},90)},230))},ve=()=>{try{if(!document.fullscreenElement){let A=document.documentElement.requestFullscreen();A&&A.catch(()=>{})}}catch{}};Ot("drive").onclick=()=>ee("drive"),Ot("collect").onclick=()=>ee("collect"),Ot("both").onclick=()=>ee("both"),Ot("build").onclick=Ot("me").onclick=()=>ee(()=>vn.open(x.mode==="drive"?1:0)),Ot("home").onclick=()=>ee("title"),Ot("again").onclick=()=>{St.choosing?ee(x.mode):St.poke()},Ot("next").onclick=()=>{if(!St.choosing||_e){St.poke();return}Lr(),St.dive(),Ot("next").blur()},Ot("place").onclick=()=>ee(()=>{ut.place=(ut.place+1)%(ut.found+1),so(),Ke("title")}),Ot("pads").onclick=()=>{ol(),Lr(),setTimeout(()=>{location.href=`pads.html?v=${24}`},150)};let Ce={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]},Ge=()=>vn.S.on||x.paused||x.mode==="title"||x.stage==="end",je=()=>{Op(!1,0),wc(0),Ec(0),Tc(0)},ht=A=>{A===!!x.paused||A&&(_e||vn.S.on||x.mode==="title"||x.stage==="end")||(x.paused=A,document.body.classList.toggle("paused",A),A?(je(),Qe.l=Qe.r=0):(ke.seen=!1,document.activeElement&&document.activeElement.blur()),Lr())};Ot("onward").onclick=()=>ht(!1),Ot("home3").onclick=()=>ee("title"),Ot("halt").onclick=()=>ht(!0),Ot("me3").onclick=Ot("me").onclick,addEventListener("keydown",A=>{let se=Ce[A.key];if(A.key==="Enter"&&!Ge()&&!(document.activeElement&&document.activeElement.closest("button"))&&!A.repeat){A.preventDefault(),St.press(!1)||rt("key");return}if(se){if(se[1]>0&&!Ge()&&!A.repeat&&!($e.on&&an($e.y)>.3)&&Ue(),A.preventDefault(),Ge()){ln="pad",A.repeat||nt(...se);return}se[0]&&(se[0]<0?Qe.l=1:Qe.r=1,A.repeat||St.pick(se[0]))}});function nt(A,se){let be=document.activeElement,We=[...document.querySelectorAll("button")].filter(on=>on.offsetWidth&&getComputedStyle(on).visibility!=="hidden"),Ye=on=>{let rn=on.getBoundingClientRect();return[rn.left+rn.width/2,rn.top+rn.height/2]};if(!We.includes(be)){(vn.S.on?Ot("shelf").firstChild:x.paused?Ot("onward"):x.stage==="end"?Ot("next"):A>0?Ot("collect"):Ot("drive")).focus({focusVisible:!0});return}let[xt,Ht]=Ye(be),Mt=null,Pt=1e9;for(let on of We){if(on===be)continue;let[rn,In]=Ye(on),_i=(rn-xt)*A+(In-Ht)*se,Ri=an((rn-xt)*se)+an((In-Ht)*A);if(_i<8||Ri>_i*2.2)continue;let ss=_i*(Ri<(A?be.offsetHeight:be.offsetWidth)*.4?.4:1)+Ri*1.8;ss<Pt&&(Pt=ss,Mt=on)}Mt&&(Mt.focus({focusVisible:!0}),oo())}let $e={x:0,y:0,tilt:0,on:!1,down:!1,side:0,wait:0,back:!1,again:0,pad:null,pull:0},Dt=()=>{let A=document.activeElement&&document.activeElement.closest("button");return A&&A.offsetWidth&&getComputedStyle(A).visibility!=="hidden"?A:null},Rt=!1,bt=()=>{let A=ln==="pad"&&Ge();if(A!==Rt&&(Rt=A,document.documentElement.classList.toggle("steer",A)),A&&!_e&&!Dt()){let se=vn.S.on?Ot("shelf").firstChild:x.paused?Ot("onward"):x.stage==="end"?Ot("next"):Ot("drive");se&&se.focus({focusVisible:!0})}};function pn(A){if(bt(),($e.wait-=A)>0)return;let se=null,be=0,We=0,Ye=!1,xt=!1;try{for(let rn of navigator.getGamepads?navigator.getGamepads():[])if(rn&&rn.connected&&rn.axes.length>1&&rn.buttons.length){let In=Un=>!!(rn.buttons[Un]&&rn.buttons[Un].pressed),_i=(In(15)?1:0)-(In(14)?1:0)||rn.axes[0],Ri=(In(13)?1:0)-(In(12)?1:0)||rn.axes[1];se=rn;let ss=x.mode==="both"&&!Ge();ss&&$e.pad===null&&(an(_i)>.5||an(Ri)>.5)&&($e.pad=rn.index),(!ss||$e.pad===null||$e.pad===rn.index)&&(an(_i)>an(be)&&(be=_i),an(Ri)>an(We)&&(We=Ri)),Ye=Ye||In(0)||In(1)||In(2)||In(3),xt=xt||In(8)||In(9)||In(16)||In(17)||In(4)&&In(5)}}catch{se=null}if(!!se!==$e.on&&($e.on=!!se,document.documentElement.classList.toggle("pad",$e.on),H()),!se){$e.wait=.5,$e.x=$e.y=0,$e.pad=null;return}$e.y=We;let Ht=ln==="pad";(Ye||xt||an(be)>.5||an(We)>.5)&&(ln="pad"),$e.x=an(be)<.15?0:(be-.15*Math.sign(be))/.85;let Mt=an(We)>an(be)&&an(We)>.6?Math.sign(We):0,Pt=Mt?0:be>.6?1:be<-.6?-1:0,on=(Pt||Mt)&&(Pt!==$e.side||Mt!==$e.tilt);if(on?$e.again=.45:(Pt||Mt)&&Ge()&&($e.again-=A)<=0&&($e.again=.17,on=!0),on&&(Ge()?Ht&&Dt()&&nt(Pt,Mt):Pt&&x.stage!=="go"&&St.pick(Pt)),$e.side=Pt,$e.tilt=Mt,We>.5&&We>an(be)*.85&&!Ge()){let rn=$e.pull;$e.pull+=A,rn<.13&&$e.pull>=.13&&Ue()}else We<.35&&($e.pull=0);if(Ye&&!$e.down)if(ol(),Ge()){let rn=Dt();rn&&Rt&&rn.click()}else St.press(!1)||rt("pad");$e.down=Ye,xt&&!$e.back&&(vn.S.on?Ot("done").click():x.stage==="end"?ee("title"):ht(!x.paused)),$e.back=xt,bt()}addEventListener("keyup",A=>{A.key==="ArrowLeft"&&(Qe.l=0),A.key==="ArrowRight"&&(Qe.r=0)}),addEventListener("contextmenu",A=>A.preventDefault());let dt=[720,810,900,1080],zn=[24,25,30,48,50,60,72,75,90,100,120,144,165],sn=+new URLSearchParams(location.search).get("q")||0,Xt=!1,Nt={size:dt.length-1,good:0,need:4,wait:30,hold:0,slow:0,sum:0,trial:null,n:0,t0:0,last:0,low:0,skip:2,fps:0,hz:60,work:0,gaps:[],fresh(){this.low=0,this.skip=2,this.slow=this.sum=0,this.trial&&(this.size=this.trial.from,this.trial=null,Vn())},to(A){this.size=A,this.slow=this.sum=this.good=0,this.skip=1,Vn()},tick(A,se=0){if(!this.t0){this.t0=this.last=A;return}this.gaps.push(A-this.last),this.last=A,this.work+=se,this.n++;let be=A-this.t0;if(be<1e3)return;this.fps=this.n*1e3/be;let We=this.work/this.n,Ye=this.gaps.sort((Mt,Pt)=>Mt-Pt),xt=1e3/Ye[po(Ye.length*.25)],Ht=zn.find(Mt=>an(Mt-xt)<Mt*.03);this.hz=Ht||Math.round(xt),this.n=0,this.t0=A,this.work=0,this.gaps.length=0,this.skip>0?this.skip--:((!this.low||this.fps<this.low)&&(this.low=this.fps),!sn&&!Xt&&this.judge(this.fps)),Ot("stats").textContent=`${Math.round(this.fps)} fps${this.low?` \xB7 lowest ${Math.round(this.low)}`:""} \xB7 ${i.height}p \xB7 screen ${this.hz} \xB7 work ${We.toFixed(1)} \xB7 v${24}`},judge(A){this.hold--;let se=this.hz>=48&&this.hz<60?this.hz:60;if(this.trial){let be=this.trial;if(be.sum+=A,++be.n<2)return;this.trial=null,be.sum/2>be.before+2.5?(this.need=ti(90,this.need*4),this.good=0):(this.hold=this.wait,this.wait=ti(600,this.wait*4),this.to(be.from))}else A<se*.9?(this.good=0,this.sum+=A,++this.slow>=2&&this.size>0&&this.hold<=0&&(this.trial={from:this.size,before:this.sum/this.slow,n:0,sum:0},this.to(Jn(0,this.size-(this.size===dt.length-1?2:1))))):(this.slow=this.sum=0,A>se*.95&&++this.good>=this.need&&this.size<dt.length-1&&this.to(this.size+1))}};function Vn(){let A=innerWidth/innerHeight,se=Math.round(innerHeight*(devicePixelRatio||1)),be=sn||ti(Xt?1440:dt[Nt.size],se);e.setSize(Math.round(be*A),be,!1),n.aspect=A,n.fov=A<1.4?62:46,n.updateProjectionMatrix()}addEventListener("resize",Vn),Vn(),document.addEventListener("visibilitychange",()=>{ix(document.hidden),Nt.n=0,Nt.t0=0,Nt.work=0,Nt.gaps.length=0,Nt.skip=2});let vn=Vx({kit:h,near:{get:(A,se,be)=>(z||h).get(A,se,be)},blob:R,shadowMap:p,ute:f,paint:C,toys:Re,worn:Ne,onCoins:()=>Me(0),onDone:()=>ee(()=>{let A=vn.S.hatWas,se=ut.looks[0];vn.close(),Xt=!1,Qt&&(Qt.dispose(),Qt=null),Nt.fresh(),Vn(),wt();let be=se.hat+se.dye;((x.mode==="title"||!x.lost)&&(x.hat==="mine"||!x.hat)||be!==A)&&(x.hat=d.mine?"mine":null,x.lost=!1,St.skipShop()),de(x.count,!0),re!==x.riding&&Be(x.riding),x.paused&&(fa(1e-4),je()),ke.seen=!1,Qe.l=Qe.r=0,Cd=performance.now()})}),Qt=null,Zn=new at(new qn(2,2),new ri({depthTest:!1,depthWrite:!1,uniforms:{map:{value:null}},vertexShader:"varying vec2 p; void main(){ p = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:"uniform sampler2D map; varying vec2 p; void main(){ gl_FragColor = vec4(texture2D(map, p).rgb, 1.0); }"}));Zn.frustumCulled=!1,vn.paint=()=>{let A=i.width,se=i.height;Qt?(Qt.width!==A||Qt.height!==se)&&Qt.setSize(A,se):(Qt=new Hi(A,se,{samples:4,minFilter:Hn,magFilter:Hn}),e.properties.get(Qt).__useRenderToTexture=!1),e.setRenderTarget(Qt),e.render(vn.scene,vn.camera),e.setRenderTarget(null),Zn.material.uniforms.map.value=Qt.texture,e.render(Zn,vn.camera)};let Yi=vn.open;vn.open=A=>{vn.S.hatWas=ut.looks[0].hat+ut.looks[0].dye,je(),_.clear(),mt.uHeave.value.set(0,0,0,0),mt.uHills.value.set(0,0),mt.uDusk.value.set(...$x),mt.uSunDir.value.copy(uc),re&&Be(!1),qe.visible=!1,Yi(A),Xt=!0,Nt.fresh(),Vn()};let St=Lx({scene:t,M:w,geo:d,bigShadow:m,greenShadow:u,wildShadow:g,farmShadow:v,blob:R,G:x,ptr:ke,camera:n,act:Pe}),ni=new un,ms=new Gn,yl=new Gn,Jx=new Pi,mo=is(),Zx=is(),Or=is(),vi=is(),Kx=is(0,-1,0),mr=is(),l0=is(),c0=is(),ai=is(),go=(A,se,be,We,Ye,xt,Ht,Mt,Pt=0,on=0,rn=0)=>{A.setMatrixAt(se,ni.compose(mo.set(be,We,Ye),ms.setFromEuler(Jx.set(Pt,on,rn)),Zx.set(xt,Ht,Mt)))},xo=A=>(A=wn(A,0,1),A*A*(3-2*A)),jx=A=>{let se=wn((A-.6)/.2,0,1),be=Yt(se*di);return{along:xo(A/.46),y:A<.3?5.7*Yt(A/.3*di/2):A<.6?kn(5.7,2.3,((A-.3)/.3)**2):A<.8?2.3+.1*Yt(se*38)*be:kn(2.3,-5.2,((A-.8)/.2)**2),pitch:A<.14?.5*xo(A/.14):kn(.5,-di/2,xo((A-.14)/.38)),roll:.13*Yt(se*32)*be}},u0=.5;function fa(A){x.time+=A,mt.uTime.value=x.time,pn(A);let se=x.mode!=="title",be=x.mode==="drive"||x.mode==="both",We=St.leap(),Ye=x.mode==="drive"?13:x.mode==="both"?10:x.mode==="collect"?8.5:8;x.slowT=Jn(0,x.slowT-A),x.shock=Jn(0,x.shock-A),x.wet&&(Ye=ti(Ye,8.5)),x.slowT>0&&(Ye=ti(Ye,x.slowV));let xt=Ye;se&&(Ye=St.speed(Ye));let Ht=x.turn>0;Ht&&(Ye=ti(Ye,4.2)),x.speed+=(Ye-x.speed)*ns(x.slowT>0||Ye<xt?7:1.7,A),Ye===0&&x.speed<.05&&(x.speed=0),x.bump>0&&(x.speed=0,x.bump=x.bump<.6?0:x.bump*ha(-4.6*A),x.bump||(x.nose=0)),We>=0&&(x.speed=0);let Mt=We>=0?jx(We):null;Mt?x.from||(x.from={o:x.o,run:x.run}):x.from=null,Mt&&(x.vo=0,x.o=kn(x.from.o,0,Mt.along));let Pt=1.2*Yt(x.time*.5),on=null;be&&(x.mode==="drive"&&(Qe.l||Qe.r)&&x.stage==="go"&&(ke.x=wn(ke.x+(Qe.r-Qe.l)*A*1.4,-.75,.75),ke.seen=ke.steer=!0),$e.x?(on=x.f*Math.sign($e.x)*Math.pow(an($e.x),1.4),Pt=x.o+on*3,ke.steer=!1):x.mode==="drive"&&ke.seen&&ke.steer!==!1?Pt=x.f*ke.x*n.aspect*.4245*10.5/(1-u0):(Pt=$e.on?x.o:0,$e.on&&(on=0)),Pt=wn(Pt,-St.edge(-1),St.edge(1)));let rn=Pt;se&&(Pt=St.drift(Pt));let In=be&&x.stage==="go"&&Pt===rn,_i=Math.sign(x.vo),Ri=se&&In?_.slip:0,ss=_i&&x.o*_i>St.edge(_i)-.6?1:1-.62*Ri,Un;if(In&&on!==null){let ie=wn(on*6.5,(-St.edge(-1)-x.o)*3,(St.edge(1)-x.o)*3);Un=(ie-x.vo)*(an(ie)<an(x.vo)?8:5)*ss,x.skid=ie-x.vo}else{let ie=In?4.4:be&&x.stage==="go"?6.5:2.4,$t=(Pt-x.o)*ie/2;Un=((In?wn($t,-7.5,7.5):$t)-x.vo)*2*ie*ss,x.skid=wn($t,-7.5,7.5)-x.vo}let yo=x.f;Ht&&(x.turn=Jn(0,x.turn-A),x.spin=x.from0+x.swing*di*xo(1-x.turn/yt),yo=Ai(x.spin),x.f=yo<0?-1:1,Un=0,x.skid=0,x.vo=-Yt(x.spin)*x.speed,Pt=x.o,!x.turn&&an(x.spin)>4&&(x.look-=x.spin,x.spin=0)),x.asked>0&&(x.asked-=A,y()),x.look+=(x.spin-x.look)*ns(Ht?3.2:4.5,A),x.back=se&&Ai(x.look)<0,x.f<0&&!Ht&&(x.run<14||!Ie.some(ie=>!ie.gone&&Ve(ie)&&et(ie)>-3&&et(ie)<170)&&!((x.roam-=A)>0))?(x.done1=(x.done1||0)+A)>.35&&(x.done1=0,I()):x.done1=0,x.drift+=(wn(x.skid*x.f*.055,-.26,.26)*Ri-x.drift)*ns(6,A),x.vo=wn(x.vo+Un*A,-11,11),x.stage==="go"||We>=0?x.o+=x.vo*A:x.vo=0;{let ie=(x.speed*yo-x.bump*x.f)*A;x.s+=ie,x.run+=ie}let g0=x.s>Jt?1:x.s<0?-1:0;if(g0){let ie=g0*Jt;x.s-=ie,se||(x.run-=ie);for(let $t of Ie)$t.from&&($t.from.z+=ie),$t.to&&($t.to.z+=ie);for(let $t of[Xe,ge,fe])for(let Tn of $t)Tn.z+=ie;St.shift(ie)}Ft(A),(x.y>0||x.vy>0)&&(x.vy-=17*A,x.y+=x.vy*A,x.y<=0&&(x.y=0,x.vy<-2.4?(x.vy*=-.38,x.y=.01,Fi(),an(x.o)<yn&&!x.wet&&Pe.puffs(ai.set(nn(x.s)+x.o,0,-x.s+1),5)):x.vy=0));let x0=Gi(x.s),zs=nn(x.s)+x.o,Hs=-x.s,e1=Dc(x0*Jn(x.speed,1)+(Ht?0:x.f*x.vo),Jn(x.speed,1));x.yaw+=(e1-x.yaw)*ns(16,A),x.steer+=((Ht?-.55*x.swing:wn(x.f*(Pt-x.o)*.16+(Gi(x.s+6*x.f)-x0)*1.2,-.55,.55))-x.steer)*ns(18,A),x.lean+=((Ht?.08*x.swing*Yt(di*x.turn/yt):wn(-Un*x.f*.0016,-.09,.09))-x.lean)*ns(9,A);let y0=an(x.o)<yn-.6,Id=y0?.012:.03,Dn=x.time,Vs=Mt?null:x.fly,Uc=Mt?Mt.y+x.high*Mt.along:x.y+(Vs?Vs.y+(Vs.z?Ar(zs,Hs)-Ar(zs,Hs+Vs.z):0):0),Fc=Mt?Hs-Mt.along*(ei-1.5-x.from.run):Hs+(Vs?Vs.z:0),Oc=Mt?kn(zs,nn(x.s+ei-x.run),Mt.along):zs;f.visible=We<1,x.whirl=Jn(0,x.whirl-A);let pa=(x.spin-x.yaw-x.drift+4*di*(x.whirl>0?xo(1-x.whirl/1.5):0))*(Mt?1-Mt.along:1);F(Oc,Fc,pa,Mt?1-Mt.along:Vs&&Vs.on?0:1,A),f.position.set(Oc,Uc+O.y,Fc),Mt?f.rotation.set(Mt.pitch,pa,Mt.roll,"YXZ"):(x.tilt+=((x.y>.02?x.nose:0)-x.tilt)*ns(11,A),f.rotation.set(wn(x.vy*.02,-.12,.12)+x.tilt+(re?0:O.pitch),pa,re?0:O.roll,"YXZ")),kt.position.set(Oc-_n[0]*Uc*.6,.055,Fc-_n[2]*Uc*.6),kt.rotation.y=qe.rotation.y=pa-(Ai(x.spin)<0?di:0),qe.position.copy(kt.position),kt.visible=We<.36&&!re&&!(Vs&&Vs.on),qe.visible=We<.36&&re,Ee.t<1.5&&(Ee.t+=A,Ee.scale.setScalar(Jn(.4,1-ha(-Ee.t*5)*Ai(Ee.t*16)*.5)));let Pd=ti(1,x.speed/6),t1=Id*(Yt(Dn*21)+Yt(Dn*33.7))*Pd+.006*Yt(Dn*40)+.012;for(let ie of P)ie.shell.rotation.set(Id*.35*Yt(Dn*17)*Pd,0,-x.lean+Id*.4*Yt(Dn*13.3)*Pd),ie.shell.position.y=t1+.9*an(ie.shell.rotation.z)+1.7*an(ie.shell.rotation.x);if(P[0].g.position.z=-x.gap,P[1].g.position.z=x.gap*.85,P[0].g.rotation.x=wn(x.gap,-.2,1.3)*.14,P[1].g.rotation.x=-wn(x.gap,-.2,1.3)*.12,f.scale.z=x.gap<0?1+x.gap:1,x.wheel-=x.speed*A/.52,$.forEach((ie,$t)=>{ie.w.rotation.x=x.wheel,ie.hub.rotation.y=$t<2?-x.steer:0}),re){let ie=St.friend,$t=null;if(ie){let Tn=Dc(-(ie.x-Oc),-(ie.z-Fc));$t=wn(Dc(Yt(Tn-pa),Ai(Tn-pa)),-1.25,1.25)}Q.root.rotation.z=-x.lean*1.2,Q.root.position.y=Mt?-.9*Mt.along:0,Q.step(A,Dn,{speed:x.speed,steer:x.steer,up:Uc,shock:x.shock>0,party:x.party>0,look:$t,dive:Mt?Mt.along:0,low:!se})&&se&&ox(x.foot=!x.foot),!x.rode&&x.run>240&&se&&(x.rode=!0,ut.ride=Fp(),so())}else Re.step(A,Dn,x.speed,x.steer,wn(-x.face,-1.2,1.2));It(A,Dn),x.tip>0&&(x.tip-=A)<=0&&(Ot("tip").className="");let ma=x.grab>0&&x.target?x.target:null,v0=1e9;if(!ma&&se)for(let ie of Ie){let $t=et(ie);!ie.gone&&Ve(ie)&&ie.fly<0&&ie.pay<0&&ie.drop>=1&&$t>-2&&$t<26&&$t<v0&&(v0=$t,ma=ie)}x.grab=Jn(0,x.grab-A),x.party=Jn(0,x.party-A),f.updateMatrixWorld();let ga=.35*Yt(Dn*.6),Bc=0,vl=0,n1=0;if(ma){let ie=we(ma);vi.set(ze(ma),ma.y,-ie),U.worldToLocal(vi),ga=wn(Dc(vi.x,-vi.z+1.5)*1.15,-1.7,1.7),vl=wn(1-(Nc(vi.x,vi.z)-3)/14,.25,1),Bc=wn((vi.y-1)*.12,0,.5)}x.mode==="title"&&(ga=Yt(Dn*.7)*.5),St.lookAtStall?(ga=1.25,Bc=.15,vl=0):(x.stage==="chest"||x.stage==="open"||x.stage==="end")&&(ga=0,vl=0),x.party>0&&(ga=x.party>.5?di-.35:0),Bt(x.stage==="shop"),x.hat!==Se&&(Se=x.hat,B.setHat(x.hat?d[x.hat]:null,x.hat==="mine"?(Ki[ut.looks[0].hat]||{}).over:jg(x.hat).over,x.hat==="mine"?(Ki[ut.looks[0].hat]||{}).m:x.hat)),B.sway(Dn,x.speed*.5),ce.head.rotation.y=wn(-x.steer*.7,-.4,.4),x.face+=(ga-x.face)*ns(x.party?7:8,A),K.rotation.y=-x.face,pe.rotation.set(-Bc*.6,0,.05*Yt(Dn*3)),B.legs.rotation.y=-x.face*.75;let _0=0,vo=0;oe.t>=0&&(oe.t+=A,vo=ti(1,oe.t/oe.long),_0=(st+.9*(oe.long-Fe))*(1-Math.pow(an(2*vo-1),2+2.4*(oe.long-Fe))),vo>=1&&(oe.t=-1,oe.land=0,Fi())),oe.land+=A,(x.party>0||x.stage!=="go")&&(oe.land=9);let Ld=oe.t>=0&&oe.kind===1?-2*di*xo((vo-.12)/.72):0,i1=oe.t>=0&&oe.kind===2?2*di*xo((vo-.08)/.8):0,b0=oe.t>=0&&oe.kind===3?Yt(vo*di):0,Dd=oe.t>=0?-.1*Yt(ti(1,vo*3)*di)-.2*b0:oe.land<.6?.2*ha(-oe.land*7)*Ai(oe.land*22):0;U.rotation.set(Ld,i1,.35*b0*Yt(Dn*20)),U.scale.set(1+Dd*.5,1-Dd,1+Dd*.5),U.position.z=ye[2]-1*Yt(Ld),U.position.y=ye[1]+_0+1*(1-Ai(Ld))+(x.party>0&&oe.t<0?an(Yt(Dn*9))*.28:0)+(re?0:Jn(0,V.position.y));let kc=x.grab>0;j.forEach((ie,$t)=>{let Tn=$t?1:-1,Kn=$t===1;n1=Kn,x.shock>0?vi.set(Tn*(.35+.1*Yt(Dn*30)),1,-.1):oe.t>=0?vi.set(Tn*(oe.kind===0?1.1:oe.kind===3?.25:.45),oe.kind===3?.2:1,oe.kind===3?-.9:-.1):x.brace?vi.set(Tn*.16,1,.02):x.five===Tn?vi.set(Tn*.95,.85+.12*Yt(Dn*9),-.35):x.hold&&Kn?vi.set(.42+.22*Yt(Dn*9),1,-.25):x.party>0?vi.set(Tn*(.55+.25*Yt(Dn*16)),1,.1):x.mode==="title"&&Kn?vi.set(.75+.35*Yt(Dn*7),1,-.2):Kn&&(vl>0||kc)?vi.set(.25,kn(-.1,.75,kc?1:vl)+Bc,kc?-1.1:-.75):vi.set(Tn*.85,-.75+.08*Yt(Dn*5),.15),yl.setFromUnitVectors(Kx,vi.normalize()),ie.quaternion.slerp(yl,ns(kc?26:9,A))}),j[1].updateWorldMatrix(!0,!1),Or.set(0,-.55,0).applyMatrix4(j[1].matrixWorld),Gt=x.mode==="collect"&&ke.seen&&x.stage==="go"?dn():null;let Nd=x.camYaw-x.look,s1=Ht||an(x.spin-x.look)>.3,Ud=[0,0,0],gs=0,S0=0,M0=0;if(Ie.forEach(ie=>{if(ie.gone)return;let $t=et(ie);if(ie.fly<0&&ie.pay<0&&ie.drop>=1&&($t>95||$t<(s1?-95:-12)))return;let Tn=we(ie),Kn=ze(ie),Es=ie.y+.12*Yt(Dn*2.6+ie.i),xs=-Tn,li=1,ya=.55*Yt(Dn*2.1+ie.i*.8);if(ie.pay>=0){ie.wait-=A,ie.wait<0&&(ie.pay+=A/.55);let bi=ti(1,ie.pay);Kn=kn(ie.from.x,ie.to.x,bi),Es=kn(ie.from.y,ie.to.y,bi)+Yt(bi*di)*1.6,xs=kn(ie.from.z,ie.to.z,bi),li=ie.pay>0?.75:0,ya=bi*10,ie.pay>=1&&(ie.pay=-1,ie.gone=!0,li=0)}else if(ie.drop<1){ie.wait-=A,ie.wait<0&&(ie.drop=ti(1,ie.drop+A/.75));let bi=ie.drop;Kn=kn(ie.from.x,Kn,bi),xs=kn(ie.from.z,xs,bi),Es=kn(ie.from.y,ie.y,bi)+Yt(bi*di)*3,li=ie.wait<0?ti(1,bi*8):0,ya=bi*12}else if(ie.fly<0){let bi=oe.t>=0&&x.stage==="go",kr=an(Kn-zs);(Ze(ie)?bi&&an($t)<3.2&&kr<4.2:be&&x.stage==="go"&&an($t-.6)<2.3&&kr<2.7)?ct(ie,!0):bi&&x.mode==="collect"&&!Ze(ie)&&Ve(ie)&&!oe.got&&$t>-3&&$t<10&&(oe.got=!0,ct(ie)),ie.big+=((ie===Gt?1.4:x.mode==="collect"?1.12:1)-ie.big)*ns(14,A),li=x.mode==="title"?0:ie.big*wn((95-an($t))/15,0,1)}if(ie.fly>=0){let bi=ie.from.distanceTo(Or);ie.dur=ie.dur&&ie.fly>0?ie.dur:wn(bi*.018,.2,.5),ie.fly+=A/ie.dur;let kr=ti(1,ie.fly),Gc=kr*kr*(3-2*kr);Kn=kn(ie.from.x,Or.x,Gc),Es=kn(ie.from.y,Or.y+.35,Gc)+Yt(kr*di)*.8,xs=kn(ie.from.z,Or.z,Gc),li=kn(ie.big,.55,Gc),ya=kr*9,x.grab=Jn(x.grab,.1),x.target=ie,ie.fly>=1&&(ie.fly=-1,ie.dur=0,Wt(ie,Or),li=0)}$t<0&&li>0&&(li*=wn((Nc(n.position.x-Kn,n.position.y-Es,n.position.z-xs)-1.6)/3,0,1));let R0=.22*Yt(ie.i*2.3),C0=1+.045*Yt(ie.i*3.7);if(li<.01||ie.gone||gs>=Tt)return;let u1=gs++,zd=ie.i%3;ie.kind==="loon"?Ud[zd]<6&&go(ae[zd],Ud[zd]++,Kn,Es,xs,li,li,li,.05*Yt(Dn*1.7+ie.i),ya*.6-Nd,.1*Yt(Dn*1.3+ie.i*2)):ie.fly<0&&an($t)>24?go(ne,M0++,Kn,Es,xs,li,li*C0,li,0,-Nd+ya,R0):go(Ut,S0++,Kn,Es,xs,li,li*C0,li,0,-Nd+ya,R0);let I0=Es/_n[1];go(he,u1,Kn-_n[0]*I0,0,xs-_n[2]*I0,1.5*li,1,1.15*li)}),ae.forEach((ie,$t)=>{ie.count=Ud[$t],ie.instanceMatrix.needsUpdate=!0}),he.count=gs,Ut.count=S0,ne.count=M0,ne.instanceMatrix.needsUpdate=Ut.instanceMatrix.needsUpdate=he.instanceMatrix.needsUpdate=!0,x.puffT-=A,x.puffT<=0&&_.wet>.35&&!x.wet&&x.speed>3&&x.y<.1&&We<0){x.puffT=.11-.07*ti(1,an(x.drift)*4),x.side=!x.side;let ie=x.side?1:-1;Pe.drops(ai.set(zs+ie*1,.12,Hs+1.7*x.f),1,.9,!0)}if(x.puffT<=0&&y0&&!x.wet&&x.speed>1&&x.y<.1&&We<0){x.puffT=(Ht?.14:.34)/x.speed,x.side=!x.side;let ie=Xe.find($t=>$t.t>=$t.life);if(ie){let $t=x.side?1:-1,Tn=Ai(x.yaw-x.spin),Kn=Yt(x.yaw-x.spin),Es=$t*.98,xs=1.75+Ln()*.3;Object.assign(ie,{t:0,life:.75+Ln()*.5,x:zs+Es*Tn-xs*Kn,y:.16,z:Hs+xs*Tn+Es*Kn,vx:$t*(.9+Ln()*1.9)+x.vo*.4,vy:.5+Ln()*1,vz:-x.speed*yo*.8,size:.3+Ln()*.32,r:Ln()*6})}}gs=0,Xe.forEach(ie=>{if(ie.t+=A,ie.t>=ie.life)return;let $t=gs++,Tn=ie.t/ie.life,Kn=ie.size*ti(1,Tn*5)*(.45+Tn*1.5)*ti(1,(1-Tn)*2.2);ie.vz*=ha(-1.5*A),ie.vx*=ha(-1.2*A),ie.x+=ie.vx*A,ie.y+=ie.vy*A,ie.z+=ie.vz*A,go(Le,$t,ie.x,ie.y,ie.z,Kn,Kn*.86,Kn,ie.r+Tn*1.5,ie.r,Tn)}),Le.count=gs,Le.instanceMatrix.needsUpdate=!0,gs=0,ge.forEach(ie=>{if(ie.t+=A,ie.t>=ie.life)return;let $t=gs++;ie.vy-=9*A,ie.x+=ie.vx*A,ie.y+=ie.vy*A,ie.z+=ie.vz*A;let Tn=ie.size*ti(1,(1-ie.t/ie.life)*3);go(D,$t,ie.x,ie.y,ie.z,Tn*1.25,Tn*(.75+$t%3*.15),Tn,ie.t*7,ie.t*5,$t)}),D.count=gs,D.instanceMatrix.needsUpdate=!0,gs=0,fe.forEach(ie=>{if(ie.t+=A,ie.t>=ie.life||ie.y<0){ie.t=9;return}let $t=gs++;ie.vy-=12*A,ie.x+=ie.vx*A,ie.y+=ie.vy*A,ie.z+=ie.vz*A;let Tn=ie.size*ti(1,(1-ie.t/ie.life)*3);go(me,$t,ie.x,ie.y,ie.z,Tn,Tn*1.25,Tn,ie.t*4,0,0)}),me.count=gs,me.instanceMatrix.needsUpdate=!0;let Fd=St.step(A,Dn);if(Fd&&!x.wet&&se&&gd(),x.wet=Fd,Fd&&x.speed>1&&(x.sprayT=(x.sprayT||0)-A)<0){x.sprayT=.045,x.side=!x.side;let ie=x.side?1:-1;Pe.drops(ai.set(zs+ie*1.05,.15,Hs+(Ln()-.4)*3),1,1.8)}let r1=(x.place!==2?1:se?.55:0)*Dc(x.f*(nn(x.s+16*x.f)-nn(x.s)),16);x.camYaw+=(r1-x.camYaw)*ns(3,A),x.view+=((se?1:0)-x.view)*ns(2.6,A),an(x.view-(se?1:0))<.002&&(x.view=se?1:0);let Br=x.view,xa=re?1:0,o1=kn(di+.86+(x.place===2?0:.1*Yt(Dn*.25)),0,Br),w0=kn(10.4+2.6*xa,9.3+2.4*xa,Br)+Yt(Br*di)*2.5,a1=kn(2.3+.5*xa,4.7+2.1*xa,Br),l1=kn(1,u0,Br),E0=nn(x.s)+l1*x.o,Od=x.camYaw-x.look,T0=Od+o1;n.position.set(E0-Yt(T0)*w0,a1+.8*Yt(x.look)**2-St.low()*(re?2:.7),Hs+Ai(T0)*w0);let A0=kn(0,7,Br);mr.set(E0+Yt(Od)*A0,kn(.1+1.1*xa,1.15+.3*xa,Br),Hs-Ai(Od)*A0),n.lookAt(mr);let Bd=se&&St.camera(l0,c0);if(x.peek+=((Bd?1:0)-x.peek)*ns(St.cutting?6:Bd?2.6:3.2,A),!Bd&&x.peek<.003&&(x.peek=0),x.peek>0){let ie=x.peek*x.peek*(3-2*x.peek);n.position.lerp(l0,ie),mr.lerp(c0,ie)}if(x.place===2&&(x.quake=Jn(0,x.quake-A*1.6),n.position.y+=hc(n.position.z)+.1*x.quake*Yt(Dn*38),mr.y+=hc(mr.z)+.55*Br*(1-x.peek)),x.place===3){let ie=Ar(zs,Hs),$t=Ar(n.position.x,n.position.z);n.position.y+=kn(Jn(kn(ie,$t,.45),$t-1.4),ie,x.peek),mr.y+=kn(kn(ie,Ar(mr.x,mr.z),.5),ie,x.peek)+1.1*St.gaze(A)*(1-x.peek)}n.lookAt(mr),n.updateMatrixWorld();let zc=Ot("hint"),Hc=se&&St.hint(ai);Hc&&(ai.y+=Ja(ai.x,ai.z,n.position),ai.project(n),zc.style.transform=`translate(${((ai.x+1)/2*innerWidth).toFixed(1)}px, ${((1-ai.y)/2*innerHeight).toFixed(1)}px)`),Hc!==zc.on&&(zc.on=Hc,zc.style.display=Hc?"block":"none");let c1=x.mode==="collect"||x.mode==="both",Vc=se&&c1&&x.stage==="go"&&x.f>0&&!Ht&&oe.t<0&&(St.hungry||(x.tally.high||0)<5&&Ie.some(ie=>!ie.gone&&Ze(ie)&&ie.fly<0&&et(ie)>-1&&et(ie)<9&&Ve(ie)&&an(ze(ie)-zs)<4.2)),Wc=Ot("tap");Vc&&(Pe.mateHead(ai),ai.y+=Ja(ai.x,ai.z,n.position),ai.project(n),Wc.style.transform=`translate(${((ai.x+1)/2*innerWidth).toFixed(1)}px, ${((1-ai.y)/2*innerHeight).toFixed(1)}px)`),Vc!==Wc.on&&(Wc.on=Vc,Wc.className=Vc?"on":"");let kd=se&&x.stage==="go"&&x.run<ei-58&&!St.cutting&&!St.tied&&(x.f<0||Ht||x.run>14&&qt());kd!==x.able&&(x.able=kd,document.body.classList.toggle("turnable",kd)),M.update(x.s,n.position,Dn,!se,x.back),_.step(A),Op(se&&We<0&&!re,wn(an(x.vo)/8,0,1))}let Qx=function(){this.array=null};for(let A of b)A.root.traverse(se=>{if(se.geometry&&se.geometry.boundingSphere)for(let be of[...Object.values(se.geometry.attributes),se.geometry.index])be&&be.onUpload(Qx)});i.addEventListener("webglcontextlost",()=>location.reload());for(let A of b)A.showAll(!0);Be(!0),Q.colour([24,154,148]),it.visible=!0,Re.show(ji.map(A=>A.id)),fa(.016),P.forEach(A=>{A.g.visible=!0}),qe.visible=it.visible=Ee.visible=!0,St.showAll(!0),_.showAll(!0);for(let A of[Ut,ne,he,...ae,Le,D,me])A.count=1;e.compile(t,n),e.render(t,n),Yi(0),vn.step(.016),f.visible=!0,e.compile(vn.scene,vn.camera),vn.paint(),vn.close(),Qt.dispose(),Qt=null,_.showAll(!1),x.riding=ut.ride===0,Be(x.riding),it.visible=Ee.visible=!1,wt(),Me(0),de(0,!0),fa(.016);for(let A of b)A.showAll(!1);St.showAll(!1),_t(ut.place),x.camYaw=Gi(x.s),St.fresh(),_.force("sun"),fa(.016),document.body.className="title",Ot("loading").remove();let Cd=performance.now(),h0=0;window.ASSETS||fetch(a0("people.bin")).then(A=>A.ok?A.arrayBuffer():Promise.reject(A.status)).then(A=>{z=Np(ed(A)),vn.redress()}).catch(()=>{});function d0(A){requestAnimationFrame(d0);let se=wn((A-Cd)/1e3,.001,.05);Cd=A;let be=performance.now();Nt.tick(A,h0),vn.S.on?(pn(se),vn.step(se),vn.paint()):x.paused?(pn(se),e.render(t,n)):(fa(se),e.render(t,n)),h0=performance.now()-be}requestAnimationFrame(d0);let f0=e.getContext(),p0=f0.getExtension("WEBGL_debug_renderer_info"),m0=/Chrom(?:e|ium)\/(\d+)/.exec(navigator.userAgent);N=`${m0?"Chromium "+m0[1]:"browser ?"} \xB7 ${p0?f0.getParameter(p0.UNMASKED_RENDERER_WEBGL):"?"} \xB7 ${innerWidth}\xD7${innerHeight}`,L(),window.__game={fork:ft,gap:Pn,mid:Nn,laneX:Uo,hillAt:Ar,split:Ft,wool:Ee,coinX:ze,layCoins:Lt,heave:hc,ute:f,roadX:nn,settle:_t,lands:b,mount:Be,ride:Q,toys:Re,spring:oe,tap:rt,turnRound:I,grabCoin:ct,coinS:we,ahead:et,full:De,gift:it,about:L,get riding(){return re},G:x,coins:Ie,renderer:e,stats:Nt,ptr:ke,camera:n,step:fa,scene:t,level:St,go:Ke,act:Pe,choose:ee,stick:$e,builder:vn,saved:ut,dress:wt,buddy:B,driver:ce,weather:_},window.ASSETS||fetch("version.json?t="+Date.now(),{cache:"no-store"}).then(A=>A.json()).then(({version:A})=>{A!==24&&new URLSearchParams(location.search).get("v")!==String(A)&&location.replace(`?v=${A}`)}).catch(()=>{})}YM();})();
