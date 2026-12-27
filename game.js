/* Includes three.js, MIT licence, https://threejs.org */
(()=>{var Gu=0,Vc=1,Wu=2;var ro=1,Xu=2,dr=3,es=0,cn=1,pi=2,Ms=0,fr=1,Gc=2,Wc=3,Xc=4,Ya=5;var Ss=100,qu=101,Yu=102,Zu=103,$u=104,oo=200,Za=201,$a=202,Ju=203,qc=204,Yc=205,Ku=206,Qu=207,ju=208,ed=209,td=210,nd=211,id=212,sd=213,rd=214,ma=0,ga=1,xa=2,sr=3,_a=4,va=5,ya=6,Ma=7,Zc=0,od=1,ad=2,mi=0,$c=1,Jc=2,Kc=3,Qc=4,jc=5,eh=6,th=7;var nh=300,Ui=301,ts=302,ao=303,lo=304,$i=1e3,li=1001,Sa=1002,Lt=1003,Ja=1004;var ih=1005;var Yt=1006,ld=1007;var gi=1008;var Nn=1009,sh=1010,rh=1011,pr=1012,Ka=1013,Kn=1014,Un=1015,Qn=1016,Qa=1017,ja=1018,bs=1020,oh=35902,ah=35899,lh=1021,ch=1022,Sn=1023,hi=1026,xi=1027,el=1028,tl=1029,ns=1030,nl=1031;var il=1033,co=33776,ho=33777,uo=33778,fo=33779,sl=35840,rl=35841,ol=35842,al=35843,ll=36196,cl=37492,hl=37496,ul=37488,dl=37489,po=37490,fl=37491,pl=37808,ml=37809,gl=37810,xl=37811,_l=37812,vl=37813,yl=37814,Ml=37815,Sl=37816,bl=37817,wl=37818,El=37819,Tl=37820,Al=37821,Rl=36492,Cl=36494,Il=36495,Pl=36283,Ll=36284,mo=36285,Dl=36286;var Vr=2300,ba=2301,da=2302,Fc=2303,Oc=2400,Bc=2401,zc=2402;var cd=3200;var hh=0,hd=1,Fi="",Ln="srgb",ms="srgb-linear",Gr="linear",bt="srgb";var fa=7680;var ud=519,dd=512,fd=513,pd=514,uh=515,md=516,gd=517,dh=518,fh=519,xd=35044,ph=35048;var mh="300 es",kn=2e3,Wr=2001;function Kf(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var Qf={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Qf.Float16Array=Float16Array);function jf(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function rr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function _d(){let i=rr("canvas");return i.style.display="block",i}var gu={},or=null;function gh(...i){let e="THREE."+i.shift();or?or("log",e,...i):console.log(e,...i)}function vd(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Xe(...i){i=vd(i);let e="THREE."+i.shift();if(or)or("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function We(...i){i=vd(i);let e="THREE."+i.shift();if(or)or("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function ci(...i){let e=i.join(" ");e in gu||(gu[e]=!0,Xe(...i))}function yd(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Md={[ma]:ma,[xa]:ya,[_a]:_a,[sr]:va,[ga]:ga,[ya]:xa,[Ma]:Ma,[va]:sr},ui=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},dn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var fc=Math.PI/180,wa=180/Math.PI;function go(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(dn[i&255]+dn[i>>8&255]+dn[i>>16&255]+dn[i>>24&255]+"-"+dn[e&255]+dn[e>>8&255]+"-"+dn[e>>16&15|64]+dn[e>>24&255]+"-"+dn[t&63|128]+dn[t>>8&255]+"-"+dn[t>>16&255]+dn[t>>24&255]+dn[n&255]+dn[n>>8&255]+dn[n>>16&255]+dn[n>>24&255]).toLowerCase()}function ct(i,e,t){return Math.max(e,Math.min(t,i))}function ep(i,e){return(i%e+e)%e}function pc(i,e,t){return(1-t)*i+t*e}function Nl(i){return Math.pow(2,Math.floor(Math.log2(i)))}function xh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function tp(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=xh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function np(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=xh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Sh=class Sh{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ct(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ct(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Sh.prototype.isVector2=!0;var ht=Sh,ln=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],p=n[s+2],m=n[s+3],u=r[o+0],g=r[o+1],x=r[o+2],y=r[o+3];if(m!==y||l!==u||c!==g||p!==x){let d=l*u+c*g+p*x+m*y;d<0&&(u=-u,g=-g,x=-x,y=-y,d=-d);let f=1-a;if(d<.9995){let S=Math.acos(d),C=Math.sin(S);f=Math.sin(f*S)/C,a=Math.sin(a*S)/C,l=l*f+u*a,c=c*f+g*a,p=p*f+x*a,m=m*f+y*a}else{l=l*f+u*a,c=c*f+g*a,p=p*f+x*a,m=m*f+y*a;let S=1/Math.sqrt(l*l+c*c+p*p+m*m);l*=S,c*=S,p*=S,m*=S}}e[t]=l,e[t+1]=c,e[t+2]=p,e[t+3]=m}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],p=n[s+3],m=r[o],u=r[o+1],g=r[o+2],x=r[o+3];return e[t]=a*x+p*m+l*g-c*u,e[t+1]=l*x+p*u+c*m-a*g,e[t+2]=c*x+p*g+a*u-l*m,e[t+3]=p*x-a*m-l*u-c*g,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),p=a(s/2),m=a(r/2),u=l(n/2),g=l(s/2),x=l(r/2);switch(o){case"XYZ":this._x=u*p*m+c*g*x,this._y=c*g*m-u*p*x,this._z=c*p*x+u*g*m,this._w=c*p*m-u*g*x;break;case"YXZ":this._x=u*p*m+c*g*x,this._y=c*g*m-u*p*x,this._z=c*p*x-u*g*m,this._w=c*p*m+u*g*x;break;case"ZXY":this._x=u*p*m-c*g*x,this._y=c*g*m+u*p*x,this._z=c*p*x+u*g*m,this._w=c*p*m-u*g*x;break;case"ZYX":this._x=u*p*m-c*g*x,this._y=c*g*m+u*p*x,this._z=c*p*x-u*g*m,this._w=c*p*m+u*g*x;break;case"YZX":this._x=u*p*m+c*g*x,this._y=c*g*m+u*p*x,this._z=c*p*x-u*g*m,this._w=c*p*m-u*g*x;break;case"XZY":this._x=u*p*m-c*g*x,this._y=c*g*m-u*p*x,this._z=c*p*x+u*g*m,this._w=c*p*m+u*g*x;break;default:Xe("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],p=t[6],m=t[10],u=n+a+m;if(u>0){let g=.5/Math.sqrt(u+1);this._w=.25/g,this._x=(p-l)*g,this._y=(r-c)*g,this._z=(o-s)*g}else if(n>a&&n>m){let g=2*Math.sqrt(1+n-a-m);this._w=(p-l)/g,this._x=.25*g,this._y=(s+o)/g,this._z=(r+c)/g}else if(a>m){let g=2*Math.sqrt(1+a-n-m);this._w=(r-c)/g,this._x=(s+o)/g,this._y=.25*g,this._z=(l+p)/g}else{let g=2*Math.sqrt(1+m-n-a);this._w=(o-s)/g,this._x=(r+c)/g,this._y=(l+p)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ct(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,p=t._w;return this._x=n*p+o*a+s*c-r*l,this._y=s*p+o*l+r*a-n*c,this._z=r*p+o*c+n*l-s*a,this._w=o*p-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),p=Math.sin(c);l=Math.sin(l*c)/p,t=Math.sin(t*c)/p,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},bh=class bh{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(xu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(xu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),p=2*(a*t-r*s),m=2*(r*n-o*t);return this.x=t+l*c+o*m-a*p,this.y=n+l*p+a*c-r*m,this.z=s+l*m+r*p-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this.z=ct(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this.z=ct(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ct(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return mc.copy(this).projectOnVector(e),this.sub(mc)}reflect(e){return this.sub(mc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ct(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};bh.prototype.isVector3=!0;var K=bh,mc=new K,xu=new ln,wh=class wh{constructor(e,t,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let p=this.elements;return p[0]=e,p[1]=s,p[2]=a,p[3]=t,p[4]=r,p[5]=l,p[6]=n,p[7]=o,p[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],p=n[4],m=n[7],u=n[2],g=n[5],x=n[8],y=s[0],d=s[3],f=s[6],S=s[1],C=s[4],R=s[7],I=s[2],M=s[5],h=s[8];return r[0]=o*y+a*S+l*I,r[3]=o*d+a*C+l*M,r[6]=o*f+a*R+l*h,r[1]=c*y+p*S+m*I,r[4]=c*d+p*C+m*M,r[7]=c*f+p*R+m*h,r[2]=u*y+g*S+x*I,r[5]=u*d+g*C+x*M,r[8]=u*f+g*R+x*h,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],p=e[8];return t*o*p-t*a*c-n*r*p+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],p=e[8],m=p*o-a*c,u=a*l-p*r,g=c*r-o*l,x=t*m+n*u+s*g;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/x;return e[0]=m*y,e[1]=(s*c-p*n)*y,e[2]=(a*n-s*o)*y,e[3]=u*y,e[4]=(p*t-s*l)*y,e[5]=(s*r-a*t)*y,e[6]=g*y,e[7]=(n*l-c*t)*y,e[8]=(o*t-n*r)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return ci("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(gc.makeScale(e,t)),this}rotate(e){return ci("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(gc.makeRotation(-e)),this}translate(e,t){return ci("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(gc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};wh.prototype.isMatrix3=!0;var Ze=wh,gc=new Ze,_u=new Ze().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),vu=new Ze().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ip(){let i={enabled:!0,workingColorSpace:ms,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===bt&&(s.r=Di(s.r),s.g=Di(s.g),s.b=Di(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===bt&&(s.r=ir(s.r),s.g=ir(s.g),s.b=ir(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Fi?Gr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ms]:{primaries:e,whitePoint:n,transfer:Gr,toXYZ:_u,fromXYZ:vu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ln},outputColorSpaceConfig:{drawingBufferColorSpace:Ln}},[Ln]:{primaries:e,whitePoint:n,transfer:bt,toXYZ:_u,fromXYZ:vu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ln}}}),i}var lt=ip();function Di(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ir(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Vs,Ea=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Vs===void 0&&(Vs=rr("canvas")),Vs.width=e.width,Vs.height=e.height;let s=Vs.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Vs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=rr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Di(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Di(t[n]/255)*255):t[n]=Di(t[n]);return{data:t,width:e.width,height:e.height}}else return Xe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},sp=0,ar=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:sp++}),this.uuid=go(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(xc(s[o].image)):r.push(xc(s[o]))}else r=xc(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function xc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ea.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Xe("Texture: Unable to serialize Texture."),{})}var rp=0,_c=new K,vn=class i extends ui{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=li,s=li,r=Yt,o=gi,a=Sn,l=Nn,c=i.DEFAULT_ANISOTROPY,p=Fi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:rp++}),this.uuid=go(),this.name="",this.source=new ar(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ht(0,0),this.repeat=new ht(1,1),this.center=new ht(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ze,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=p,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(_c).x}get height(){return this.source.getSize(_c).y}get depth(){return this.source.getSize(_c).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Xe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Xe(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==nh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case $i:e.x=e.x-Math.floor(e.x);break;case li:e.x=e.x<0?0:1;break;case Sa:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case $i:e.y=e.y-Math.floor(e.y);break;case li:e.y=e.y<0?0:1;break;case Sa:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};vn.DEFAULT_IMAGE=null;vn.DEFAULT_MAPPING=nh;vn.DEFAULT_ANISOTROPY=1;var Eh=class Eh{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=ct(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],p=l[4],m=l[8],u=l[1],g=l[5],x=l[9],y=l[2],d=l[6],f=l[10];if(Math.abs(p-u)<.01&&Math.abs(m-y)<.01&&Math.abs(x-d)<.01){if(Math.abs(p+u)<.1&&Math.abs(m+y)<.1&&Math.abs(x+d)<.1&&Math.abs(c+g+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let C=(c+1)/2,R=(g+1)/2,I=(f+1)/2,M=(p+u)/4,h=(m+y)/4,w=(x+d)/4;return C>R&&C>I?C<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(C),s=M/n,r=h/n):R>I?R<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(R),n=M/s,r=w/s):I<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(I),n=h/r,s=w/r),this.set(n,s,r,t),this}let S=Math.sqrt((d-x)*(d-x)+(m-y)*(m-y)+(u-p)*(u-p));return Math.abs(S)<.001&&(S=1),this.x=(d-x)/S,this.y=(m-y)/S,this.z=(u-p)/S,this.w=Math.acos((c+g+f-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this.z=ct(this.z,e.z,t.z),this.w=ct(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this.z=ct(this.z,e,t),this.w=ct(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ct(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Eh.prototype.isVector4=!0;var Ft=Eh,Ta=class extends ui{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Yt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Ft(0,0,e,t),this.scissorTest=!1,this.viewport=new Ft(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new vn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Yt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=e,l.height=t,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new ar(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},yn=class extends Ta{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Xr=class extends vn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Lt,this.minFilter=Lt,this.wrapR=li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Aa=class extends vn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Lt,this.minFilter=Lt,this.wrapR=li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var qa=class qa{constructor(e,t,n,s,r,o,a,l,c,p,m,u,g,x,y,d){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,p,m,u,g,x,y,d)}set(e,t,n,s,r,o,a,l,c,p,m,u,g,x,y,d){let f=this.elements;return f[0]=e,f[4]=t,f[8]=n,f[12]=s,f[1]=r,f[5]=o,f[9]=a,f[13]=l,f[2]=c,f[6]=p,f[10]=m,f[14]=u,f[3]=g,f[7]=x,f[11]=y,f[15]=d,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new qa().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Gs.setFromMatrixColumn(e,0).length(),r=1/Gs.setFromMatrixColumn(e,1).length(),o=1/Gs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),p=Math.cos(r),m=Math.sin(r);if(e.order==="XYZ"){let u=o*p,g=o*m,x=a*p,y=a*m;t[0]=l*p,t[4]=-l*m,t[8]=c,t[1]=g+x*c,t[5]=u-y*c,t[9]=-a*l,t[2]=y-u*c,t[6]=x+g*c,t[10]=o*l}else if(e.order==="YXZ"){let u=l*p,g=l*m,x=c*p,y=c*m;t[0]=u+y*a,t[4]=x*a-g,t[8]=o*c,t[1]=o*m,t[5]=o*p,t[9]=-a,t[2]=g*a-x,t[6]=y+u*a,t[10]=o*l}else if(e.order==="ZXY"){let u=l*p,g=l*m,x=c*p,y=c*m;t[0]=u-y*a,t[4]=-o*m,t[8]=x+g*a,t[1]=g+x*a,t[5]=o*p,t[9]=y-u*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let u=o*p,g=o*m,x=a*p,y=a*m;t[0]=l*p,t[4]=x*c-g,t[8]=u*c+y,t[1]=l*m,t[5]=y*c+u,t[9]=g*c-x,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let u=o*l,g=o*c,x=a*l,y=a*c;t[0]=l*p,t[4]=y-u*m,t[8]=x*m+g,t[1]=m,t[5]=o*p,t[9]=-a*p,t[2]=-c*p,t[6]=g*m+x,t[10]=u-y*m}else if(e.order==="XZY"){let u=o*l,g=o*c,x=a*l,y=a*c;t[0]=l*p,t[4]=-m,t[8]=c*p,t[1]=u*m+y,t[5]=o*p,t[9]=g*m-x,t[2]=x*m-g,t[6]=a*p,t[10]=y*m+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(op,e,ap)}lookAt(e,t,n){let s=this.elements;return In.subVectors(e,t),In.lengthSq()===0&&(In.z=1),In.normalize(),Xi.crossVectors(n,In),Xi.lengthSq()===0&&(Math.abs(n.z)===1?In.x+=1e-4:In.z+=1e-4,In.normalize(),Xi.crossVectors(n,In)),Xi.normalize(),ko.crossVectors(In,Xi),s[0]=Xi.x,s[4]=ko.x,s[8]=In.x,s[1]=Xi.y,s[5]=ko.y,s[9]=In.y,s[2]=Xi.z,s[6]=ko.z,s[10]=In.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],p=n[1],m=n[5],u=n[9],g=n[13],x=n[2],y=n[6],d=n[10],f=n[14],S=n[3],C=n[7],R=n[11],I=n[15],M=s[0],h=s[4],w=s[8],D=s[12],A=s[1],L=s[5],O=s[9],F=s[13],V=s[2],q=s[6],oe=s[10],H=s[14],ae=s[3],Y=s[7],de=s[11],Se=s[15];return r[0]=o*M+a*A+l*V+c*ae,r[4]=o*h+a*L+l*q+c*Y,r[8]=o*w+a*O+l*oe+c*de,r[12]=o*D+a*F+l*H+c*Se,r[1]=p*M+m*A+u*V+g*ae,r[5]=p*h+m*L+u*q+g*Y,r[9]=p*w+m*O+u*oe+g*de,r[13]=p*D+m*F+u*H+g*Se,r[2]=x*M+y*A+d*V+f*ae,r[6]=x*h+y*L+d*q+f*Y,r[10]=x*w+y*O+d*oe+f*de,r[14]=x*D+y*F+d*H+f*Se,r[3]=S*M+C*A+R*V+I*ae,r[7]=S*h+C*L+R*q+I*Y,r[11]=S*w+C*O+R*oe+I*de,r[15]=S*D+C*F+R*H+I*Se,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],p=e[2],m=e[6],u=e[10],g=e[14],x=e[3],y=e[7],d=e[11],f=e[15],S=l*g-c*u,C=a*g-c*m,R=a*u-l*m,I=o*g-c*p,M=o*u-l*p,h=o*m-a*p;return t*(y*S-d*C+f*R)-n*(x*S-d*I+f*M)+s*(x*C-y*I+f*h)-r*(x*R-y*M+d*h)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],p=e[10];return t*(o*p-a*c)-n*(r*p-a*l)+s*(r*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],p=e[8],m=e[9],u=e[10],g=e[11],x=e[12],y=e[13],d=e[14],f=e[15],S=t*a-n*o,C=t*l-s*o,R=t*c-r*o,I=n*l-s*a,M=n*c-r*a,h=s*c-r*l,w=p*y-m*x,D=p*d-u*x,A=p*f-g*x,L=m*d-u*y,O=m*f-g*y,F=u*f-g*d,V=S*F-C*O+R*L+I*A-M*D+h*w;if(V===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let q=1/V;return e[0]=(a*F-l*O+c*L)*q,e[1]=(s*O-n*F-r*L)*q,e[2]=(y*h-d*M+f*I)*q,e[3]=(u*M-m*h-g*I)*q,e[4]=(l*A-o*F-c*D)*q,e[5]=(t*F-s*A+r*D)*q,e[6]=(d*R-x*h-f*C)*q,e[7]=(p*h-u*R+g*C)*q,e[8]=(o*O-a*A+c*w)*q,e[9]=(n*A-t*O-r*w)*q,e[10]=(x*M-y*R+f*S)*q,e[11]=(m*R-p*M-g*S)*q,e[12]=(a*D-o*L-l*w)*q,e[13]=(t*L-n*D+s*w)*q,e[14]=(y*C-x*I-d*S)*q,e[15]=(p*I-m*C+u*S)*q,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,p=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,p*a+n,p*l-s*o,0,c*l-s*a,p*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,p=o+o,m=a+a,u=r*c,g=r*p,x=r*m,y=o*p,d=o*m,f=a*m,S=l*c,C=l*p,R=l*m,I=n.x,M=n.y,h=n.z;return s[0]=(1-(y+f))*I,s[1]=(g+R)*I,s[2]=(x-C)*I,s[3]=0,s[4]=(g-R)*M,s[5]=(1-(u+f))*M,s[6]=(d+S)*M,s[7]=0,s[8]=(x+C)*h,s[9]=(d-S)*h,s[10]=(1-(u+y))*h,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=Gs.set(s[0],s[1],s[2]).length(),a=Gs.set(s[4],s[5],s[6]).length(),l=Gs.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Xn.copy(this);let c=1/o,p=1/a,m=1/l;return Xn.elements[0]*=c,Xn.elements[1]*=c,Xn.elements[2]*=c,Xn.elements[4]*=p,Xn.elements[5]*=p,Xn.elements[6]*=p,Xn.elements[8]*=m,Xn.elements[9]*=m,Xn.elements[10]*=m,t.setFromRotationMatrix(Xn),n.x=o,n.y=a,n.z=l,this}makePerspective(e,t,n,s,r,o,a=kn,l=!1){let c=this.elements,p=2*r/(t-e),m=2*r/(n-s),u=(t+e)/(t-e),g=(n+s)/(n-s),x,y;if(l)x=r/(o-r),y=o*r/(o-r);else if(a===kn)x=-(o+r)/(o-r),y=-2*o*r/(o-r);else if(a===Wr)x=-o/(o-r),y=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=p,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=m,c[9]=g,c[13]=0,c[2]=0,c[6]=0,c[10]=x,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=kn,l=!1){let c=this.elements,p=2/(t-e),m=2/(n-s),u=-(t+e)/(t-e),g=-(n+s)/(n-s),x,y;if(l)x=1/(o-r),y=o/(o-r);else if(a===kn)x=-2/(o-r),y=-(o+r)/(o-r);else if(a===Wr)x=-1/(o-r),y=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=p,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=m,c[9]=0,c[13]=g,c[2]=0,c[6]=0,c[10]=x,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};qa.prototype.isMatrix4=!0;var Et=qa,Gs=new K,Xn=new Et,op=new K(0,0,0),ap=new K(1,1,1),Xi=new K,ko=new K,In=new K,yu=new Et,Mu=new ln,Hn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],p=s[9],m=s[2],u=s[6],g=s[10];switch(t){case"XYZ":this._y=Math.asin(ct(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-p,g),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ct(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(a,g),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-m,r),this._z=0);break;case"ZXY":this._x=Math.asin(ct(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-m,g),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ct(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(u,g),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ct(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-p,c),this._y=Math.atan2(-m,r)):(this._x=0,this._y=Math.atan2(a,g));break;case"XZY":this._z=Math.asin(-ct(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-p,g),this._y=0);break;default:Xe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return yu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(yu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Mu.setFromEuler(this),this.setFromQuaternion(Mu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Hn.DEFAULT_ORDER="XYZ";var qr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},lp=0,Su=new K,Ws=new ln,Ri=new Et,Ho=new K,Fr=new K,cp=new K,hp=new ln,bu=new K(1,0,0),wu=new K(0,1,0),Eu=new K(0,0,1),Tu={type:"added"},up={type:"removed"},Xs={type:"childadded",child:null},vc={type:"childremoved",child:null},yc=!0,Mc=!0,di=class i extends ui{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:lp++}),this.uuid=go(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new K,t=new Hn,n=new ln,s=new K(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Et},normalMatrix:{value:new Ze}}),this.matrix=new Et,this.matrixWorld=new Et,this.matrixAutoUpdate=yc,this.matrixWorldAutoUpdate=Mc,this.matrixWorldNeedsUpdate=!1,this.layers=new qr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ws.setFromAxisAngle(e,t),this.quaternion.multiply(Ws),this}rotateOnWorldAxis(e,t){return Ws.setFromAxisAngle(e,t),this.quaternion.premultiply(Ws),this}rotateX(e){return this.rotateOnAxis(bu,e)}rotateY(e){return this.rotateOnAxis(wu,e)}rotateZ(e){return this.rotateOnAxis(Eu,e)}translateOnAxis(e,t){return Su.copy(e).applyQuaternion(this.quaternion),this.position.add(Su.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(bu,e)}translateY(e){return this.translateOnAxis(wu,e)}translateZ(e){return this.translateOnAxis(Eu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ri.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ho.copy(e):Ho.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Fr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ri.lookAt(Fr,Ho,this.up):Ri.lookAt(Ho,Fr,this.up),this.quaternion.setFromRotationMatrix(Ri),s&&(Ri.extractRotation(s.matrixWorld),Ws.setFromRotationMatrix(Ri),this.quaternion.premultiply(Ws.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(We("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Tu),Xs.child=e,this.dispatchEvent(Xs),Xs.child=null):We("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(up),vc.child=e,this.dispatchEvent(vc),vc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ri.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ri.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ri),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Tu),Xs.child=e,this.dispatchEvent(Xs),Xs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fr,e,cp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fr,hp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,p=l.length;c<p;c++){let m=l[c];r(e.shapes,m)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),p=o(e.images),m=o(e.shapes),u=o(e.skeletons),g=o(e.animations),x=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),p.length>0&&(n.images=p),m.length>0&&(n.shapes=m),u.length>0&&(n.skeletons=u),g.length>0&&(n.animations=g),x.length>0&&(n.nodes=x)}return n.object=s,n;function o(a){let l=[];for(let c in a){let p=a[c];delete p.metadata,l.push(p)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ci('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),yc}static set DEFAULT_MATRIX_AUTO_UPDATE(e){ci('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),yc=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ci('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Mc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){ci('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Mc=e}};di.DEFAULT_UP=new K(0,1,0);var vt=class extends di{constructor(){super(),this.isGroup=!0,this.type="Group"}},dp={type:"move"},lr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new vt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new vt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new K,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new K),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new vt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new K,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new K,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let y of e.hand.values()){let d=t.getJointPose(y,n),f=this._getHandJoint(c,y);d!==null&&(f.matrix.fromArray(d.transform.matrix),f.matrix.decompose(f.position,f.quaternion,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=d.radius),f.visible=d!==null}let p=c.joints["index-finger-tip"],m=c.joints["thumb-tip"],u=p.position.distanceTo(m.position),g=.02,x=.005;c.inputState.pinching&&u>g+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=g-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(dp)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new vt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Sd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},qn={h:0,s:0,l:0},hs={h:0,s:0,l:0};function Sc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var gt=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ln){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,lt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=lt.workingColorSpace){return this.r=e,this.g=t,this.b=n,lt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=lt.workingColorSpace){if(e=ep(e,1),t=ct(t,0,1),n=ct(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Sc(o,r,e+1/3),this.g=Sc(o,r,e),this.b=Sc(o,r,e-1/3)}return lt.colorSpaceToWorking(this,s),this}setStyle(e,t=Ln){function n(r){r!==void 0&&parseFloat(r)<1&&Xe("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Xe("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);Xe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ln){let n=Sd[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Xe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Di(e.r),this.g=Di(e.g),this.b=Di(e.b),this}copyLinearToSRGB(e){return this.r=ir(e.r),this.g=ir(e.g),this.b=ir(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ln){return lt.workingToColorSpace(fn.copy(this),e),Math.round(ct(fn.r*255,0,255))*65536+Math.round(ct(fn.g*255,0,255))*256+Math.round(ct(fn.b*255,0,255))}getHexString(e=Ln){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=lt.workingColorSpace){lt.workingToColorSpace(fn.copy(this),t);let n=fn.r,s=fn.g,r=fn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,p=(a+o)/2;if(a===o)l=0,c=0;else{let m=o-a;switch(c=p<=.5?m/(o+a):m/(2-o-a),o){case n:l=(s-r)/m+(s<r?6:0);break;case s:l=(r-n)/m+2;break;case r:l=(n-s)/m+4;break}l/=6}return e.h=l,e.s=c,e.l=p,e}getRGB(e,t=lt.workingColorSpace){return lt.workingToColorSpace(fn.copy(this),t),e.r=fn.r,e.g=fn.g,e.b=fn.b,e}getStyle(e=Ln){lt.workingToColorSpace(fn.copy(this),e);let t=fn.r,n=fn.g,s=fn.b;return e!==Ln?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(qn),this.setHSL(qn.h+e,qn.s+t,qn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(qn),e.getHSL(hs),qn.s===0&&(qn.h=hs.h),hs.s===0&&(hs.h=qn.h);let n=pc(qn.h,hs.h,t),s=pc(qn.s,hs.s,t),r=pc(qn.l,hs.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},fn=new gt;gt.NAMES=Sd;var gs=class extends di{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Hn,this.environmentIntensity=1,this.environmentRotation=new Hn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Yn=new K,Ci=new K,bc=new K,Ii=new K,qs=new K,Ys=new K,Au=new K,wc=new K,Ec=new K,Tc=new K,Ac=new Ft,Rc=new Ft,Cc=new Ft,Yr=class i{constructor(e=new K,t=new K,n=new K){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Yn.subVectors(e,t),s.cross(Yn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Yn.subVectors(s,t),Ci.subVectors(n,t),bc.subVectors(e,t);let o=Yn.dot(Yn),a=Yn.dot(Ci),l=Yn.dot(bc),c=Ci.dot(Ci),p=Ci.dot(bc),m=o*c-a*a;if(m===0)return r.set(0,0,0),null;let u=1/m,g=(c*l-a*p)*u,x=(o*p-a*l)*u;return r.set(1-g-x,x,g)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Ii)===null?!1:Ii.x>=0&&Ii.y>=0&&Ii.x+Ii.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,Ii)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ii.x),l.addScaledVector(o,Ii.y),l.addScaledVector(a,Ii.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return Ac.setScalar(0),Rc.setScalar(0),Cc.setScalar(0),Ac.fromBufferAttribute(e,t),Rc.fromBufferAttribute(e,n),Cc.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Ac,r.x),o.addScaledVector(Rc,r.y),o.addScaledVector(Cc,r.z),o}static isFrontFacing(e,t,n,s){return Yn.subVectors(n,t),Ci.subVectors(e,t),Yn.cross(Ci).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Yn.subVectors(this.c,this.b),Ci.subVectors(this.a,this.b),Yn.cross(Ci).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;qs.subVectors(s,n),Ys.subVectors(r,n),wc.subVectors(e,n);let l=qs.dot(wc),c=Ys.dot(wc);if(l<=0&&c<=0)return t.copy(n);Ec.subVectors(e,s);let p=qs.dot(Ec),m=Ys.dot(Ec);if(p>=0&&m<=p)return t.copy(s);let u=l*m-p*c;if(u<=0&&l>=0&&p<=0&&l-p>0)return o=l/(l-p),t.copy(n).addScaledVector(qs,o);Tc.subVectors(e,r);let g=qs.dot(Tc),x=Ys.dot(Tc);if(x>=0&&g<=x)return t.copy(r);let y=g*c-l*x;if(y<=0&&c>=0&&x<=0)return a=c/(c-x),t.copy(n).addScaledVector(Ys,a);let d=p*x-g*m;if(d<=0&&m-p>=0&&g-x>=0)return Au.subVectors(r,s),a=(m-p)/(m-p+(g-x)),t.copy(s).addScaledVector(Au,a);let f=1/(d+y+u);return o=y*f,a=u*f,t.copy(n).addScaledVector(qs,o).addScaledVector(Ys,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},fi=class{constructor(e=new K(1/0,1/0,1/0),t=new K(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Zn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Zn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Zn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Zn):Zn.fromBufferAttribute(r,o),Zn.applyMatrix4(e.matrixWorld),this.expandByPoint(Zn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Vo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Vo.copy(n.boundingBox)),Vo.applyMatrix4(e.matrixWorld),this.union(Vo)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Zn),Zn.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Or),Go.subVectors(this.max,Or),Zs.subVectors(e.a,Or),$s.subVectors(e.b,Or),Js.subVectors(e.c,Or),!Ic(fp,Zs,$s,Js,Go)))return!1;qi.subVectors($s,Zs),Yi.subVectors(Js,$s),us.subVectors(Zs,Js);let t=[0,-qi.z,qi.y,0,-Yi.z,Yi.y,0,-us.z,us.y,qi.z,0,-qi.x,Yi.z,0,-Yi.x,us.z,0,-us.x,-qi.y,qi.x,0,-Yi.y,Yi.x,0,-us.y,us.x,0];return Ic(t,Zs,$s,Js,Go)?(Wo.crossVectors(qi,Yi),t=[Wo.x,Wo.y,Wo.z],Ic(t,Zs,$s,Js,Go)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Zn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Zn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Pi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Pi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Pi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Pi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Pi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Pi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Pi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Pi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Pi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Pi=[new K,new K,new K,new K,new K,new K,new K,new K],Zn=new K,Vo=new fi,Zs=new K,$s=new K,Js=new K,qi=new K,Yi=new K,us=new K,Or=new K,Go=new K,Wo=new K,ds=new K,fp=[1,0,0,0,1,0,0,0,1];function Ic(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){ds.fromArray(i,r);let a=s.x*Math.abs(ds.x)+s.y*Math.abs(ds.y)+s.z*Math.abs(ds.z),l=e.dot(ds),c=t.dot(ds),p=n.dot(ds);if(Math.max(-Math.max(l,c,p),Math.min(l,c,p))>a)return!1}return!0}var $t=new K,Xo=new ht,pp=0,Gt=class extends ui{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:pp++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=xd,this.updateRanges=[],this.gpuType=Un,this.version=0,this._normalizationScale=e!==void 0?xh(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Xo.fromBufferAttribute(this,t),Xo.applyMatrix3(e),this.setXY(t,Xo.x,Xo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)$t.fromBufferAttribute(this,t),$t.applyMatrix3(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)$t.fromBufferAttribute(this,t),$t.applyMatrix4(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)$t.fromBufferAttribute(this,t),$t.applyNormalMatrix(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)$t.fromBufferAttribute(this,t),$t.transformDirection(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):tp(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):np(e,this.array)}};var Zr=class extends Gt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var $r=class extends Gt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var rn=class extends Gt{constructor(e,t,n){super(new Float32Array(e),t,n)}},mp=new fi,Br=new K,Pc=new K,Ji=class{constructor(e=new K,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):mp.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Br.subVectors(e,this.center);let t=Br.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Br,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Pc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Br.copy(e.center).add(Pc)),this.expandByPoint(Br.copy(e.center).sub(Pc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},gp=0,zn=new Et,Lc=new di,Ks=new K,Pn=new fi,zr=new fi,oi=new K,qo=new K,Yo=new K,on=class i extends ui{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:gp++}),this.uuid=go(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Kf(e)?$r:Zr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ze().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return zn.makeRotationFromQuaternion(e),this.applyMatrix4(zn),this}rotateX(e){return zn.makeRotationX(e),this.applyMatrix4(zn),this}rotateY(e){return zn.makeRotationY(e),this.applyMatrix4(zn),this}rotateZ(e){return zn.makeRotationZ(e),this.applyMatrix4(zn),this}translate(e,t,n){return zn.makeTranslation(e,t,n),this.applyMatrix4(zn),this}scale(e,t,n){return zn.makeScale(e,t,n),this.applyMatrix4(zn),this}lookAt(e){return Lc.lookAt(e),Lc.updateMatrix(),this.applyMatrix4(Lc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ks).negate(),this.translate(Ks.x,Ks.y,Ks.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new rn(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Xe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new fi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){We("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new K(-1/0,-1/0,-1/0),new K(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Pn.setFromBufferAttribute(r),this.morphTargetsRelative?(qo.addVectors(this.boundingBox.min,Pn.min),Yo.addVectors(this.boundingBox.max,Pn.max),this.boundingBox.expandByPoint(qo),this.boundingBox.expandByPoint(Yo)):(this.boundingBox.expandByPoint(Pn.min),this.boundingBox.expandByPoint(Pn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&We('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ji);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){We("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new K,1/0);return}if(e){let n=this.boundingSphere.center;if(Pn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];zr.setFromBufferAttribute(a),this.morphTargetsRelative?(qo.addVectors(Pn.min,zr.min),Yo.addVectors(Pn.max,zr.max),Pn.expandByPoint(qo),Pn.expandByPoint(Yo)):(Pn.expandByPoint(zr.min),Pn.expandByPoint(zr.max))}Pn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)oi.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(oi));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,p=a.count;c<p;c++)oi.fromBufferAttribute(a,c),l&&(Ks.fromBufferAttribute(e,c),oi.add(Ks)),s=Math.max(s,n.distanceToSquared(oi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&We('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){We("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Gt(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let D=0;D<n.count;D++)a[D]=new K,l[D]=new K;let p=new K,m=new K,u=new K,g=new ht,x=new ht,y=new ht,d=new K,f=new K;function S(D,A,L){c[D]=c[A]=c[L]=1,p.fromBufferAttribute(n,D),m.fromBufferAttribute(n,A),u.fromBufferAttribute(n,L),g.fromBufferAttribute(r,D),x.fromBufferAttribute(r,A),y.fromBufferAttribute(r,L),m.sub(p),u.sub(p),x.sub(g),y.sub(g);let O=1/(x.x*y.y-y.x*x.y);isFinite(O)&&(d.copy(m).multiplyScalar(y.y).addScaledVector(u,-x.y).multiplyScalar(O),f.copy(u).multiplyScalar(x.x).addScaledVector(m,-y.x).multiplyScalar(O),a[D].add(d),a[A].add(d),a[L].add(d),l[D].add(f),l[A].add(f),l[L].add(f))}let C=this.groups;C.length===0&&(C=[{start:0,count:e.count}]);for(let D=0,A=C.length;D<A;++D){let L=C[D],O=L.start,F=L.count;for(let V=O,q=Math.min(e.count,O+F);V<q;V+=3)S(e.getX(V+0),e.getX(V+1),e.getX(V+2))}let R=new K,I=new K,M=new K,h=new K;function w(D){M.fromBufferAttribute(s,D),h.copy(M);let A=a[D];R.copy(A),R.sub(M.multiplyScalar(M.dot(A))).normalize(),R.lengthSq()===0&&(Math.abs(h.x)<.9?R.set(1,0,0):R.set(0,1,0),R.crossVectors(h,R).normalize()),I.crossVectors(h,A);let O=I.dot(l[D])<0?-1:1;o.setXYZW(D,R.x,R.y,R.z,O)}for(let D=0,A=n.count;D<A;++D)c[D]&&w(D);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Gt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,g=n.count;u<g;u++)n.setXYZ(u,0,0,0);let s=new K,r=new K,o=new K,a=new K,l=new K,c=new K,p=new K,m=new K;if(e)for(let u=0,g=e.count;u<g;u+=3){let x=e.getX(u+0),y=e.getX(u+1),d=e.getX(u+2);s.fromBufferAttribute(t,x),r.fromBufferAttribute(t,y),o.fromBufferAttribute(t,d),p.subVectors(o,r),m.subVectors(s,r),p.cross(m),a.fromBufferAttribute(n,x),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,d),a.add(p),l.add(p),c.add(p),n.setXYZ(x,a.x,a.y,a.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(d,c.x,c.y,c.z)}else for(let u=0,g=t.count;u<g;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),o.fromBufferAttribute(t,u+2),p.subVectors(o,r),m.subVectors(s,r),p.cross(m),n.setXYZ(u+0,p.x,p.y,p.z),n.setXYZ(u+1,p.x,p.y,p.z),n.setXYZ(u+2,p.x,p.y,p.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)oi.fromBufferAttribute(e,t),oi.normalize(),e.setXYZ(t,oi.x,oi.y,oi.z)}toNonIndexed(){function e(a,l){let c=a.array,p=a.itemSize,m=a.normalized,u=new c.constructor(l.length*p),g=0,x=0;for(let y=0,d=l.length;y<d;y++){a.isInterleavedBufferAttribute?g=l[y]*a.data.stride+a.offset:g=l[y]*p;for(let f=0;f<p;f++)u[x++]=c[g++]}return new Gt(u,p,m)}if(this.index===null)return Xe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let p=0,m=c.length;p<m;p++){let u=c[p],g=e(u,n);l.push(g)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],p=[];for(let m=0,u=c.length;m<u;m++){let g=c[m];p.push(g.toJSON(e.data))}p.length>0&&(s[l]=p,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let p=s[c];this.setAttribute(c,p.clone(t))}let r=e.morphAttributes;for(let c in r){let p=[],m=r[c];for(let u=0,g=m.length;u<g;u++)p.push(m[u].clone(t));this.morphAttributes[c]=p}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,p=o.length;c<p;c++){let m=o[c];this.addGroup(m.start,m.count,m.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Dc=new K,xp=new K,_p=new Ze,$n=class{constructor(e=new K(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Dc.subVectors(n,t).cross(xp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Dc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||_p.getNormalMatrix(e),s=this.coplanarPoint(Dc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},vp=0,xs=class extends ui{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:vp++}),this.uuid=go(),this.name="",this.type="Material",this.blending=fr,this.side=es,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=qc,this.blendDst=Yc,this.blendEquation=Ss,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new gt(0,0,0),this.blendAlpha=0,this.depthFunc=sr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ud,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=fa,this.stencilZFail=fa,this.stencilZPass=fa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Xe(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Xe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new gt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new $n().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ht().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ht().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Li=new K,Nc=new K,Zo=new K,$o=new K,Ra=class{constructor(e=new K,t=new K(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Li)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Li.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Li.copy(this.origin).addScaledVector(this.direction,t),Li.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Nc.copy(e).add(t).multiplyScalar(.5),Zo.copy(t).sub(e).normalize(),$o.copy(this.origin).sub(Nc);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Zo),a=$o.dot(this.direction),l=-$o.dot(Zo),c=$o.lengthSq(),p=Math.abs(1-o*o),m,u,g,x;if(p>0)if(m=o*l-a,u=o*a-l,x=r*p,m>=0)if(u>=-x)if(u<=x){let y=1/p;m*=y,u*=y,g=m*(m+o*u+2*a)+u*(o*m+u+2*l)+c}else u=r,m=Math.max(0,-(o*u+a)),g=-m*m+u*(u+2*l)+c;else u=-r,m=Math.max(0,-(o*u+a)),g=-m*m+u*(u+2*l)+c;else u<=-x?(m=Math.max(0,-(-o*r+a)),u=m>0?-r:Math.min(Math.max(-r,-l),r),g=-m*m+u*(u+2*l)+c):u<=x?(m=0,u=Math.min(Math.max(-r,-l),r),g=u*(u+2*l)+c):(m=Math.max(0,-(o*r+a)),u=m>0?r:Math.min(Math.max(-r,-l),r),g=-m*m+u*(u+2*l)+c);else u=o>0?-r:r,m=Math.max(0,-(o*u+a)),g=-m*m+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,m),s&&s.copy(Nc).addScaledVector(Zo,u),g}intersectSphere(e,t){if(e.radius<0)return null;Li.subVectors(e.center,this.origin);let n=Li.dot(this.direction),s=Li.dot(Li)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,p=1/this.direction.y,m=1/this.direction.z,u=this.origin;return c>=0?(n=(e.min.x-u.x)*c,s=(e.max.x-u.x)*c):(n=(e.max.x-u.x)*c,s=(e.min.x-u.x)*c),p>=0?(r=(e.min.y-u.y)*p,o=(e.max.y-u.y)*p):(r=(e.max.y-u.y)*p,o=(e.min.y-u.y)*p),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),m>=0?(a=(e.min.z-u.z)*m,l=(e.max.z-u.z)*m):(a=(e.max.z-u.z)*m,l=(e.min.z-u.z)*m),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Li)!==null}intersectTriangle(e,t,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,p=a.z,m=e.x-o.x,u=e.y-o.y,g=e.z-o.z,x=t.x-o.x,y=t.y-o.y,d=t.z-o.z,f=n.x-o.x,S=n.y-o.y,C=n.z-o.z,R=Math.abs(l),I=Math.abs(c),M=Math.abs(p),h,w,D,A,L,O,F,V,q,oe,H,ae;if(R>=I&&R>=M?(D=l,O=m,q=x,ae=f,l>=0?(h=c,w=p,A=u,L=g,F=y,V=d,oe=S,H=C):(h=p,w=c,A=g,L=u,F=d,V=y,oe=C,H=S)):I>=M?(D=c,O=u,q=y,ae=S,c>=0?(h=p,w=l,A=g,L=m,F=d,V=x,oe=C,H=f):(h=l,w=p,A=m,L=g,F=x,V=d,oe=f,H=C)):(D=p,O=g,q=d,ae=C,p>=0?(h=l,w=c,A=m,L=u,F=x,V=y,oe=f,H=S):(h=c,w=l,A=u,L=m,F=y,V=x,oe=S,H=f)),D===0)return null;let Y=h/D,de=w/D,Se=1/D,Ie=A-Y*O,Ue=L-de*O,le=F-Y*q,fe=V-de*q,G=oe-Y*ae,se=H-de*ae,X=G*fe-se*le,ce=Ie*se-Ue*G,Ne=le*Ue-fe*Ie;if(s){if(X<0||ce<0||Ne<0)return null}else if((X<0||ce<0||Ne<0)&&(X>0||ce>0||Ne>0))return null;let Ce=X+ce+Ne;if(Ce===0)return null;let Fe=Se*(X*O+ce*q+Ne*ae);return(Ce>0?Fe<0:Fe>0)?null:this.at(Fe/Ce,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ca=class extends xs{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new gt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hn,this.combine=Zc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Ru=new Et,fs=new Ra,Jo=new Ji,Cu=new K,Ko=new K,Qo=new K,jo=new K,Iu=new K,Pu=new K,Lu=new K,ea=new ht,ta=new ht,na=new ht,Uc=new Ft,ia=new Ft,Du=new K,sa=new K,$e=class extends di{constructor(e=new on,t=new Ca){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],o=s.morphAttributes[e],a=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(o&&l){ia.setScalar(0);for(let c=0,p=o.length;c<p;c++){let m=l[c];m!==0&&(Uc.fromBufferAttribute(o[c],t),a?ia.addScaledVector(Uc,m):ia.addScaledVector(Uc.sub(n),m))}n.add(ia)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Jo.copy(n.boundingSphere),Jo.applyMatrix4(r),fs.copy(e.ray).recast(e.near),!(Jo.containsPoint(fs.origin)===!1&&(fs.intersectSphere(Jo,Cu)===null||fs.origin.distanceToSquared(Cu)>(e.far-e.near)**2))&&(Ru.copy(r).invert(),fs.copy(e.ray).applyMatrix4(Ru),!(n.boundingBox!==null&&fs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,fs)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,p=r.attributes.uv1,m=r.attributes.normal,u=r.groups,g=r.drawRange;if(a!==null)if(Array.isArray(o))for(let x=0,y=u.length;x<y;x++){let d=u[x],f=o[d.materialIndex],S=Math.max(d.start,g.start),C=Math.min(a.count,Math.min(d.start+d.count,g.start+g.count));for(let R=S,I=C;R<I;R+=3){let M=a.getX(R),h=a.getX(R+1),w=a.getX(R+2);s=ra(this,f,e,n,c,p,m,M,h,w),s&&(s.faceIndex=Math.floor(R/3),s.face.materialIndex=d.materialIndex,t.push(s))}}else{let x=Math.max(0,g.start),y=Math.min(a.count,g.start+g.count);for(let d=x,f=y;d<f;d+=3){let S=a.getX(d),C=a.getX(d+1),R=a.getX(d+2);s=ra(this,o,e,n,c,p,m,S,C,R),s&&(s.faceIndex=Math.floor(d/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let x=0,y=u.length;x<y;x++){let d=u[x],f=o[d.materialIndex],S=Math.max(d.start,g.start),C=Math.min(l.count,Math.min(d.start+d.count,g.start+g.count));for(let R=S,I=C;R<I;R+=3){let M=R,h=R+1,w=R+2;s=ra(this,f,e,n,c,p,m,M,h,w),s&&(s.faceIndex=Math.floor(R/3),s.face.materialIndex=d.materialIndex,t.push(s))}}else{let x=Math.max(0,g.start),y=Math.min(l.count,g.start+g.count);for(let d=x,f=y;d<f;d+=3){let S=d,C=d+1,R=d+2;s=ra(this,o,e,n,c,p,m,S,C,R),s&&(s.faceIndex=Math.floor(d/3),t.push(s))}}}};function yp(i,e,t,n,s,r,o,a){let l;if(e.side===cn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===es,a),l===null)return null;sa.copy(a),sa.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(sa);return c<t.near||c>t.far?null:{distance:c,point:sa.clone(),object:i}}function ra(i,e,t,n,s,r,o,a,l,c){i.getVertexAttribute("position",a,Ko),i.getVertexAttribute("position",l,Qo),i.getVertexAttribute("position",c,jo);let p=yp(i,e,t,n,Ko,Qo,jo,Du);if(p){let m=new K;Yr.getBarycoord(Du,Ko,Qo,jo,m),s&&(i.getVertexAttribute("uv",a,ea),i.getVertexAttribute("uv",l,ta),i.getVertexAttribute("uv",c,na),p.uv=new ht().addScaledVector(ea,m.x).addScaledVector(ta,m.y).addScaledVector(na,m.z)),r&&(i.getVertexAttribute("uv1",a,ea),i.getVertexAttribute("uv1",l,ta),i.getVertexAttribute("uv1",c,na),p.uv1=new ht().addScaledVector(ea,m.x).addScaledVector(ta,m.y).addScaledVector(na,m.z)),o&&(i.getVertexAttribute("normal",a,Iu),i.getVertexAttribute("normal",l,Pu),i.getVertexAttribute("normal",c,Lu),p.normal=new K().addScaledVector(Iu,m.x).addScaledVector(Pu,m.y).addScaledVector(Lu,m.z),p.normal.dot(n.direction)>0&&p.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new K,materialIndex:0};Yr.getNormal(Ko,Qo,jo,u.normal),p.face=u,p.barycoord=m}return p}var Jn=class extends vn{constructor(e=null,t=1,n=1,s,r,o,a,l,c=Lt,p=Lt,m,u){super(null,o,a,l,c,p,s,r,m,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var _s=class extends Gt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Qs=new Et,Nu=new Et,oa=[],Uu=new fi,Mp=new Et,kr=new $e,Hr=new Ji,vs=class extends $e{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new _s(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Mp)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new fi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Qs),Uu.copy(e.boundingBox).applyMatrix4(Qs),this.boundingBox.union(Uu)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ji),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Qs),Hr.copy(e.boundingSphere).applyMatrix4(Qs),this.boundingSphere.union(Hr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(kr.geometry=this.geometry,kr.material=this.material,kr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Hr.copy(this.boundingSphere),Hr.applyMatrix4(n),e.ray.intersectsSphere(Hr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Qs),Nu.multiplyMatrices(n,Qs),kr.matrixWorld=Nu,kr.raycast(e,oa);for(let o=0,a=oa.length;o<a;o++){let l=oa[o];l.instanceId=r,l.object=this,t.push(l)}oa.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new _s(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Jn(new Float32Array(s*this.count),s,this.count,el,Un));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},ps=new Ji,Sp=new ht(.5,.5),aa=new K,ys=class{constructor(e=new $n,t=new $n,n=new $n,s=new $n,r=new $n,o=new $n){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=kn,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],p=r[4],m=r[5],u=r[6],g=r[7],x=r[8],y=r[9],d=r[10],f=r[11],S=r[12],C=r[13],R=r[14],I=r[15];if(s[0].setComponents(c-o,g-p,f-x,I-S).normalize(),s[1].setComponents(c+o,g+p,f+x,I+S).normalize(),s[2].setComponents(c+a,g+m,f+y,I+C).normalize(),s[3].setComponents(c-a,g-m,f-y,I-C).normalize(),n)s[4].setComponents(l,u,d,R).normalize(),s[5].setComponents(c-l,g-u,f-d,I-R).normalize();else if(s[4].setComponents(c-l,g-u,f-d,I-R).normalize(),t===kn)s[5].setComponents(c+l,g+u,f+d,I+R).normalize();else if(t===Wr)s[5].setComponents(l,u,d,R).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ps.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ps.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ps)}intersectsSprite(e){ps.center.set(0,0,0);let t=Sp.distanceTo(e.center);return ps.radius=.7071067811865476+t,ps.applyMatrix4(e.matrixWorld),this.intersectsSphere(ps)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(aa.x=s.normal.x>0?e.max.x:e.min.x,aa.y=s.normal.y>0?e.max.y:e.min.y,aa.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(aa)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Fu=new Et,Ia=class i{constructor(){this.coordinateSystem=kn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Fu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new ys),n[s].setFromProjectionMatrix(Fu,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new ys),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Jr=class extends vn{constructor(e=[],t=Ui,n,s,r,o,a,l,c,p){super(e,t,n,s,r,o,a,l,c,p),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};var Ni=class extends vn{constructor(e,t,n=Kn,s,r,o,a=Lt,l=Lt,c,p=hi,m=1){if(p!==hi&&p!==xi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:m};super(u,s,r,o,a,l,p,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ar(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Kr=class extends Ni{constructor(e,t=Kn,n=Ui,s,r,o=Lt,a=Lt,l,c=hi){let p={width:e,height:e,depth:1},m=[p,p,p,p,p,p];super(e,e,t,n,s,r,o,a,l,c),this.image=m,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Qr=class extends vn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},cr=class i extends on{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],p=[],m=[],u=0,g=0;x("z","y","x",-1,-1,n,t,e,o,r,0),x("z","y","x",1,-1,n,t,-e,o,r,1),x("x","z","y",1,1,e,n,t,s,o,2),x("x","z","y",1,-1,e,n,-t,s,o,3),x("x","y","z",1,-1,e,t,n,s,r,4),x("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new rn(c,3)),this.setAttribute("normal",new rn(p,3)),this.setAttribute("uv",new rn(m,2));function x(y,d,f,S,C,R,I,M,h,w,D){let A=R/h,L=I/w,O=R/2,F=I/2,V=M/2,q=h+1,oe=w+1,H=0,ae=0,Y=new K;for(let de=0;de<oe;de++){let Se=de*L-F;for(let Ie=0;Ie<q;Ie++){let Ue=Ie*A-O;Y[y]=Ue*S,Y[d]=Se*C,Y[f]=V,c.push(Y.x,Y.y,Y.z),Y[y]=0,Y[d]=0,Y[f]=M>0?1:-1,p.push(Y.x,Y.y,Y.z),m.push(Ie/h),m.push(1-de/w),H+=1}}for(let de=0;de<w;de++)for(let Se=0;Se<h;Se++){let Ie=u+Se+q*de,Ue=u+Se+q*(de+1),le=u+(Se+1)+q*(de+1),fe=u+(Se+1)+q*de;l.push(Ie,Ue,fe),l.push(Ue,le,fe),ae+=6}a.addGroup(g,ae,D),g+=ae,u+=H}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var jr=class i extends on{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new K,p=new ht;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let m=0,u=3;m<=t;m++,u+=3){let g=n+m/t*s;c.x=e*Math.cos(g),c.y=e*Math.sin(g),o.push(c.x,c.y,c.z),a.push(0,0,1),p.x=(o[u]/e+1)/2,p.y=(o[u+1]/e+1)/2,l.push(p.x,p.y)}for(let m=1;m<=t;m++)r.push(m,m+1,0);this.setIndex(r),this.setAttribute("position",new rn(o,3)),this.setAttribute("normal",new rn(a,3)),this.setAttribute("uv",new rn(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}};var Mn=class i extends on{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,p=l+1,m=e/a,u=t/l,g=[],x=[],y=[],d=[];for(let f=0;f<p;f++){let S=f*u-o;for(let C=0;C<c;C++){let R=C*m-r;x.push(R,-S,0),y.push(0,0,1),d.push(C/a),d.push(1-f/l)}}for(let f=0;f<l;f++)for(let S=0;S<a;S++){let C=S+c*f,R=S+c*(f+1),I=S+1+c*(f+1),M=S+1+c*f;g.push(C,R,M),g.push(R,I,M)}this.setIndex(g),this.setAttribute("position",new rn(x,3)),this.setAttribute("normal",new rn(y,3)),this.setAttribute("uv",new rn(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var eo=class i extends on{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,p=[],m=new K,u=new K,g=[],x=[],y=[],d=[];for(let f=0;f<=n;f++){let S=[],C=f/n,R=o+C*a,I=e*Math.cos(R),M=Math.sqrt(e*e-I*I),h=0;f===0&&o===0?h=.5/t:f===n&&l===Math.PI&&(h=-.5/t);for(let w=0;w<=t;w++){let D=w/t,A=s+D*r;m.x=-M*Math.cos(A),m.y=I,m.z=M*Math.sin(A),x.push(m.x,m.y,m.z),u.copy(m).normalize(),y.push(u.x,u.y,u.z),d.push(D+h,1-C),S.push(c++)}p.push(S)}for(let f=0;f<n;f++)for(let S=0;S<t;S++){let C=p[f][S+1],R=p[f][S],I=p[f+1][S],M=p[f+1][S+1];(f!==0||o>0)&&g.push(C,R,M),(f!==n-1||l<Math.PI)&&g.push(R,I,M)}this.setIndex(g),this.setAttribute("position",new rn(x,3)),this.setAttribute("normal",new rn(y,3)),this.setAttribute("uv",new rn(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};function ws(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Ou(s))s.isRenderTargetTexture?(Xe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Ou(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function pn(i){let e={};for(let t=0;t<i.length;t++){let n=ws(i[t]);for(let s in n)e[s]=n[s]}return e}function Ou(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function bp(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function _h(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:lt.workingColorSpace}var bd={clone:ws,merge:pn},wp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ep=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Zt=class extends xs{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=wp,this.fragmentShader=Ep,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ws(e.uniforms),this.uniformsGroups=bp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new gt().setHex(s.value);break;case"v2":this.uniforms[n].value=new ht().fromArray(s.value);break;case"v3":this.uniforms[n].value=new K().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Ft().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Ze().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Et().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Pa=class extends Zt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var La=class extends xs{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=cd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Da=class extends xs{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function js(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function la(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Ki=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Na=class extends Ki{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Oc,endingEnd:Oc}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Bc:r=e,a=2*t-n;break;case zc:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Bc:o=e,l=2*n-t;break;case zc:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,p=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*p,this._offsetNext=o*p}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,p=this._offsetPrev,m=this._offsetNext,u=this._weightPrev,g=this._weightNext,x=(n-t)/(s-t),y=x*x,d=y*x,f=-u*d+2*u*y-u*x,S=(1+u)*d+(-1.5-2*u)*y+(-.5+u)*x+1,C=(-1-g)*d+(1.5+g)*y+.5*x,R=g*d-g*y;for(let I=0;I!==a;++I)r[I]=f*o[p+I]+S*o[c+I]+C*o[l+I]+R*o[m+I];return r}},Ua=class extends Ki{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,p=(n-t)/(s-t),m=1-p;for(let u=0;u!==a;++u)r[u]=o[c+u]*m+o[l+u]*p;return r}},Fa=class extends Ki{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Oa=class extends Ki{interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,p=this.inTangents,m=this.outTangents;if(!p||!m){let x=(n-t)/(s-t),y=1-x;for(let d=0;d!==a;++d)r[d]=o[c+d]*y+o[l+d]*x;return r}let u=a*2,g=e-1;for(let x=0;x!==a;++x){let y=o[c+x],d=o[l+x],f=g*u+x*2,S=m[f],C=m[f+1],R=e*u+x*2,I=p[R],M=p[R+1],h=Ap(n,t,S,I,s);r[x]=wd(h,y,C,M,d)}return r}};function wd(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function Tp(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function Ap(i,e,t,n,s){let r=(i-e)/(s-e);for(let o=0;o<8;o++){let a=wd(r,e,t,n,s)-i;if(Math.abs(a)<1e-10)break;let l=Tp(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Dn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=js(t,this.TimeBufferType),this.values=js(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:js(e.times,Array),values:js(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),la(e.settings)&&(n.settings={inTangents:js(e.settings.inTangents,Array),outTangents:js(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Fa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ua(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Na(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Oa(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Vr:t=this.InterpolantFactoryMethodDiscrete;break;case ba:t=this.InterpolantFactoryMethodLinear;break;case da:t=this.InterpolantFactoryMethodSmooth;break;case Fc:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Xe("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Vr;case this.InterpolantFactoryMethodLinear:return ba;case this.InterpolantFactoryMethodSmooth:return da;case this.InterpolantFactoryMethodBezier:return Fc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;la(this.settings)&&(Bu(this.settings.inTangents,e),Bu(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;la(this.settings)&&(zu(this.settings.inTangents,e),zu(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(We("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(We("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){We("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){We("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&jf(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){We("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===da,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],p=e[a+1];if(c!==p&&(a!==1||c!==e[0]))if(s)l=!0;else{let m=a*n,u=m-n,g=m+n;for(let x=0;x!==n;++x){let y=t[m+x];if(y!==t[u+x]||y!==t[g+x]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let m=a*n,u=o*n;for(let g=0;g!==n;++g)t[u+g]=t[m+g]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,la(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Bu(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function zu(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Dn.prototype.ValueTypeName="";Dn.prototype.TimeBufferType=Float32Array;Dn.prototype.ValueBufferType=Float32Array;Dn.prototype.DefaultInterpolation=ba;var Qi=class extends Dn{constructor(e,t,n){super(e,t,n)}};Qi.prototype.ValueTypeName="bool";Qi.prototype.ValueBufferType=Array;Qi.prototype.DefaultInterpolation=Vr;Qi.prototype.InterpolantFactoryMethodLinear=void 0;Qi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ba=class extends Dn{constructor(e,t,n,s){super(e,t,n,s)}};Ba.prototype.ValueTypeName="color";var za=class extends Dn{constructor(e,t,n,s){super(e,t,n,s)}};za.prototype.ValueTypeName="number";var ka=class extends Ki{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let p=c+a;c!==p;c+=4)ln.slerpFlat(r,0,o,c-a,o,c,l);return r}},to=class extends Dn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new ka(this.times,this.values,this.getValueSize(),e)}};to.prototype.ValueTypeName="quaternion";to.prototype.InterpolantFactoryMethodSmooth=void 0;var ji=class extends Dn{constructor(e,t,n){super(e,t,n)}};ji.prototype.ValueTypeName="string";ji.prototype.ValueBufferType=Array;ji.prototype.DefaultInterpolation=Vr;ji.prototype.InterpolantFactoryMethodLinear=void 0;ji.prototype.InterpolantFactoryMethodSmooth=void 0;var Ha=class extends Dn{constructor(e,t,n,s){super(e,t,n,s)}};Ha.prototype.ValueTypeName="vector";var pa={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(ku(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!ku(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function ku(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Va=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(p){a++,r===!1&&s.onStart!==void 0&&s.onStart(p,o,a),r=!0},this.itemEnd=function(p){o++,s.onProgress!==void 0&&s.onProgress(p,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(p){s.onError!==void 0&&s.onError(p)},this.resolveURL=function(p){return p=p.normalize("NFC"),l?l(p):p},this.setURLModifier=function(p){return l=p,this},this.addHandler=function(p,m){return c.push(p,m),this},this.removeHandler=function(p){let m=c.indexOf(p);return m!==-1&&c.splice(m,2),this},this.getHandler=function(p){for(let m=0,u=c.length;m<u;m+=2){let g=c[m],x=c[m+1];if(g.global&&(g.lastIndex=0),g.test(p))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Ed=new Va,hr=class{constructor(e){this.manager=e!==void 0?e:Ed,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};hr.DEFAULT_MATERIAL_NAME="__DEFAULT";var er=new WeakMap,Ga=class extends hr{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=pa.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let m=er.get(o);m===void 0&&(m=[],er.set(o,m)),m.push({onLoad:t,onError:s})}return o}let a=rr("img");function l(){p(),t&&t(this);let m=er.get(this)||[];for(let u=0;u<m.length;u++){let g=m[u];g.onLoad&&g.onLoad(this)}er.delete(this),r.manager.itemEnd(e)}function c(m){p(),s&&s(m),pa.remove(`image:${e}`);let u=er.get(this)||[];for(let g=0;g<u.length;g++){let x=u[g];x.onError&&x.onError(m)}er.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function p(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),pa.add(`image:${e}`,a),r.manager.itemStart(e),a.fetchPriority=this.priority,a.src=e,a}};var no=class extends hr{constructor(e){super(e)}load(e,t,n,s){let r=new vn,o=new Ga(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}};var ca=new K,ha=new ln,ai=new K,io=class extends di{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Et,this.projectionMatrix=new Et,this.projectionMatrixInverse=new Et,this.coordinateSystem=kn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ca,ha,ai),ai.x===1&&ai.y===1&&ai.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ca,ha,ai.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(ca,ha,ai),ai.x===1&&ai.y===1&&ai.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ca,ha,ai.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Zi=new K,Hu=new ht,Vu=new ht,an=class extends io{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=wa*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(fc*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return wa*2*Math.atan(Math.tan(fc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Zi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Zi.x,Zi.y).multiplyScalar(-e/Zi.z),Zi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Zi.x,Zi.y).multiplyScalar(-e/Zi.z)}getViewSize(e,t){return this.getViewBounds(e,Hu,Vu),t.subVectors(Vu,Hu)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(fc*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Wa=class extends io{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,p=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=p*this.view.offsetY,l=a-p*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var so=class extends on{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var tr=-90,nr=1,ur=class extends di{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new an(tr,nr,e,t);s.layers=this.layers,this.add(s);let r=new an(tr,nr,e,t);r.layers=this.layers,this.add(r);let o=new an(tr,nr,e,t);o.layers=this.layers,this.add(o);let a=new an(tr,nr,e,t);a.layers=this.layers,this.add(a);let l=new an(tr,nr,e,t);l.layers=this.layers,this.add(l);let c=new an(tr,nr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===kn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Wr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,p]=this.children,m=e.getRenderTarget(),u=e.getActiveCubeFace(),g=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;let y=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let d=!1;e.isWebGLRenderer===!0?d=e.state.buffers.depth.getReversed():d=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=y,e.setRenderTarget(n,5,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,p),e.setRenderTarget(m,u,g),e.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},Xa=class extends an{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var vh="\\[\\]\\.:\\/",Rp=new RegExp("["+vh+"]","g"),yh="[^"+vh+"]",Cp="[^"+vh.replace("\\.","")+"]",Ip=/((?:WC+[\/:])*)/.source.replace("WC",yh),Pp=/(WCOD+)?/.source.replace("WCOD",Cp),Lp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",yh),Dp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",yh),Np=new RegExp("^"+Ip+Pp+Lp+Dp+"$"),Up=["material","materials","bones","map"],ua=["__proto__","constructor","prototype"],kc=class{constructor(e,t,n){let s=n||Ut.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Ut=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Rp,"")}static parseTrackName(e){let t=Np.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Up.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Xe("PropertyBinding: No target node found for track: "+this.path+".");return}if(ua.includes(n)||ua.includes(t.objectIndex)||ua.includes(s)||ua.includes(r)){We("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){We("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){We("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){We("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let p=0;p<e.length;p++)if(e[p].name===c){c=p;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){We("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){We("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){We("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){We("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;We("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){We("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){We("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(o[r]===void 0){We("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ut.Composite=kc;Ut.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ut.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ut.prototype.GetterByBindingType=[Ut.prototype._getValue_direct,Ut.prototype._getValue_array,Ut.prototype._getValue_arrayElement,Ut.prototype._getValue_toArray];Ut.prototype.SetterByBindingTypeAndVersioning=[[Ut.prototype._setValue_direct,Ut.prototype._setValue_direct_setNeedsUpdate,Ut.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ut.prototype._setValue_array,Ut.prototype._setValue_array_setNeedsUpdate,Ut.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ut.prototype._setValue_arrayElement,Ut.prototype._setValue_arrayElement_setNeedsUpdate,Ut.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ut.prototype._setValue_fromArray,Ut.prototype._setValue_fromArray_setNeedsUpdate,Ut.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var K_=new Float32Array(1);var Th=class Th{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};Th.prototype.isMatrix2=!0;var Hc=Th;function Mh(i,e,t,n){let s=Fp(n);switch(t){case lh:return i*e;case el:return i*e/s.components*s.byteLength;case tl:return i*e/s.components*s.byteLength;case ns:return i*e*2/s.components*s.byteLength;case nl:return i*e*2/s.components*s.byteLength;case ch:return i*e*3/s.components*s.byteLength;case Sn:return i*e*4/s.components*s.byteLength;case il:return i*e*4/s.components*s.byteLength;case co:case ho:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case uo:case fo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case rl:case al:return Math.max(i,16)*Math.max(e,8)/4;case sl:case ol:return Math.max(i,8)*Math.max(e,8)/2;case ll:case cl:case ul:case dl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case hl:case po:case fl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case pl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ml:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case gl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case xl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case _l:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case vl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case yl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Ml:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Sl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case bl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case wl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case El:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Tl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Al:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Rl:case Cl:case Il:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Pl:case Ll:return Math.ceil(i/4)*Math.ceil(e/4)*8;case mo:case Dl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Fp(i){switch(i){case Nn:case sh:return{byteLength:1,components:1};case pr:case rh:case Qn:return{byteLength:2,components:1};case Qa:case ja:return{byteLength:2,components:4};case Kn:case Ka:case Un:return{byteLength:4,components:1};case oh:case ah:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Xe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Yd(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Bp(i){let e=new WeakMap;function t(l,c){let p=l.array,m=l.usage,u=p.byteLength,g=i.createBuffer();i.bindBuffer(c,g),i.bufferData(c,p,m),l.onUploadCallback();let x;if(p instanceof Float32Array)x=i.FLOAT;else if(typeof Float16Array<"u"&&p instanceof Float16Array)x=i.HALF_FLOAT;else if(p instanceof Uint16Array)x=i.UNSIGNED_SHORT;else if(p instanceof Int16Array)x=i.SHORT;else if(p instanceof Uint32Array)x=i.UNSIGNED_INT;else if(p instanceof Int32Array)x=i.INT;else if(p instanceof Int8Array)x=i.BYTE;else if(p instanceof Uint8Array)x=i.UNSIGNED_BYTE;else if(p instanceof Uint8ClampedArray)x=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+p);return{buffer:g,type:x,bytesPerElement:p.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,c,p){let m=c.array,u=c.updateRanges;if(i.bindBuffer(p,l),u.length===0)i.bufferSubData(p,0,m);else{u.sort(s);let g=0;for(let x=1;x<u.length;x++){let y=u[g],d=u[x];d.start<=y.start+y.count+1?y.count=Math.max(y.count,d.start+d.count-y.start):(++g,u[g]=d)}u.length=g+1;for(let x=0,y=u.length;x<y;x++){let d=u[x];i.bufferSubData(p,d.start*m.BYTES_PER_ELEMENT,m,d.start,d.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let m=e.get(l);(!m||m.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let p=e.get(l);if(p===void 0)e.set(l,t(l,c));else if(p.version<l.version){if(p.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(p.buffer,l,c),p.version=l.version}}return{get:r,remove:o,update:a}}var zp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,kp=`#ifdef USE_ALPHAHASH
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
#endif`,Hp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Vp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Gp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Wp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Xp=`#ifdef USE_AOMAP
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
#endif`,qp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Yp=`#ifdef USE_BATCHING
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
#endif`,Zp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,$p=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Jp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Kp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Qp=`#ifdef USE_IRIDESCENCE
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
#endif`,jp=`#ifdef USE_BUMPMAP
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
#endif`,em=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,tm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,nm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,im=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,sm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,rm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,om=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,am=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,lm=`#define PI 3.141592653589793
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
} // validated`,cm=`vec3 transformedNormal = objectNormal;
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
#endif`,hm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,um=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,dm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,fm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,pm="gl_FragColor = linearToOutputTexel( gl_FragColor );",mm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,gm=`#ifdef USE_ENVMAP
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
#endif`,xm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,_m=`#ifdef USE_ENVMAP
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
#endif`,vm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ym=`#ifdef USE_ENVMAP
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
#endif`,Mm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Sm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,bm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,wm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Em=`#ifdef USE_GRADIENTMAP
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
}`,Tm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Am=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Rm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Cm=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Im=`#ifdef USE_ANISOTROPY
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
#endif`,Pm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Lm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Dm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Nm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Um=`PhysicalMaterial material;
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
#endif`,Fm=`uniform sampler2D dfgLUT;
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
}`,Om=`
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
#endif`,Bm=`#if defined( RE_IndirectDiffuse )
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
#endif`,zm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,km=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Hm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Vm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Gm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Wm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Xm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,qm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ym=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Zm=`#if defined( USE_POINTS_UV )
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
#endif`,$m=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Jm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Km=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Qm=`#if defined( USE_MORPHCOLORS )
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
#endif`,jm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,e0=`#ifdef USE_MORPHTARGETS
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
#endif`,t0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,n0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,i0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,s0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,r0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,o0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,a0=`#ifdef USE_NORMALMAP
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
#endif`,l0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,c0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,h0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,u0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,d0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,f0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,p0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,m0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,g0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,x0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,_0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,v0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,y0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,M0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,S0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,b0=`float getShadowMask() {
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
}`,w0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,E0=`#ifdef USE_SKINNING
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
#endif`,T0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,A0=`#ifdef USE_SKINNING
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
#endif`,R0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,C0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,I0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,P0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,L0=`#ifdef USE_TRANSMISSION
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
#endif`,D0=`#ifdef USE_TRANSMISSION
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
#endif`,N0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,U0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,F0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,O0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,B0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,z0=`uniform sampler2D t2D;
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
}`,k0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,H0=`uniform float backgroundBlurriness;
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
}`,V0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,G0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,W0=`#include <common>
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
}`,X0=`#if DEPTH_PACKING == 3200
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
}`,q0=`#define DISTANCE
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
}`,Y0=`#define DISTANCE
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
}`,Z0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,$0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,J0=`uniform float scale;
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
}`,K0=`uniform vec3 diffuse;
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
}`,Q0=`#include <common>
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
}`,j0=`uniform vec3 diffuse;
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
}`,eg=`#define LAMBERT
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
}`,tg=`#define LAMBERT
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
}`,ng=`#define MATCAP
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
}`,ig=`#define MATCAP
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
}`,sg=`#define NORMAL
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
}`,rg=`#define NORMAL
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
}`,og=`#define PHONG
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
}`,ag=`#define PHONG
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
}`,lg=`#define STANDARD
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
}`,cg=`#define STANDARD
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
}`,hg=`#define TOON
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
}`,ug=`#define TOON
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
}`,dg=`uniform float size;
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
}`,fg=`uniform vec3 diffuse;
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
}`,pg=`#include <common>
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
}`,mg=`uniform vec3 color;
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
}`,gg=`uniform float rotation;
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
}`,xg=`uniform vec3 diffuse;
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
}`,je={alphahash_fragment:zp,alphahash_pars_fragment:kp,alphamap_fragment:Hp,alphamap_pars_fragment:Vp,alphatest_fragment:Gp,alphatest_pars_fragment:Wp,aomap_fragment:Xp,aomap_pars_fragment:qp,batching_pars_vertex:Yp,batching_vertex:Zp,begin_vertex:$p,beginnormal_vertex:Jp,bsdfs:Kp,iridescence_fragment:Qp,bumpmap_pars_fragment:jp,clipping_planes_fragment:em,clipping_planes_pars_fragment:tm,clipping_planes_pars_vertex:nm,clipping_planes_vertex:im,color_fragment:sm,color_pars_fragment:rm,color_pars_vertex:om,color_vertex:am,common:lm,defaultnormal_vertex:cm,displacementmap_pars_vertex:hm,displacementmap_vertex:um,emissivemap_fragment:dm,emissivemap_pars_fragment:fm,colorspace_fragment:pm,colorspace_pars_fragment:mm,envmap_fragment:gm,envmap_common_pars_fragment:xm,envmap_pars_fragment:_m,envmap_pars_vertex:vm,envmap_physical_pars_fragment:Im,envmap_vertex:ym,fog_vertex:Mm,fog_pars_vertex:Sm,fog_fragment:bm,fog_pars_fragment:wm,gradientmap_pars_fragment:Em,lightmap_pars_fragment:Tm,lights_lambert_fragment:Am,lights_lambert_pars_fragment:Rm,lights_pars_begin:Cm,lights_toon_fragment:Pm,lights_toon_pars_fragment:Lm,lights_phong_fragment:Dm,lights_phong_pars_fragment:Nm,lights_physical_fragment:Um,lights_physical_pars_fragment:Fm,lights_fragment_begin:Om,lights_fragment_maps:Bm,lights_fragment_end:zm,lightprobes_pars_fragment:km,logdepthbuf_fragment:Hm,logdepthbuf_pars_fragment:Vm,logdepthbuf_pars_vertex:Gm,logdepthbuf_vertex:Wm,map_fragment:Xm,map_pars_fragment:qm,map_particle_fragment:Ym,map_particle_pars_fragment:Zm,metalnessmap_fragment:$m,metalnessmap_pars_fragment:Jm,morphinstance_vertex:Km,morphcolor_vertex:Qm,morphnormal_vertex:jm,morphtarget_pars_vertex:e0,morphtarget_vertex:t0,normal_fragment_begin:n0,normal_fragment_maps:i0,normal_pars_fragment:s0,normal_pars_vertex:r0,normal_vertex:o0,normalmap_pars_fragment:a0,clearcoat_normal_fragment_begin:l0,clearcoat_normal_fragment_maps:c0,clearcoat_pars_fragment:h0,iridescence_pars_fragment:u0,opaque_fragment:d0,packing:f0,premultiplied_alpha_fragment:p0,project_vertex:m0,dithering_fragment:g0,dithering_pars_fragment:x0,roughnessmap_fragment:_0,roughnessmap_pars_fragment:v0,shadowmap_pars_fragment:y0,shadowmap_pars_vertex:M0,shadowmap_vertex:S0,shadowmask_pars_fragment:b0,skinbase_vertex:w0,skinning_pars_vertex:E0,skinning_vertex:T0,skinnormal_vertex:A0,specularmap_fragment:R0,specularmap_pars_fragment:C0,tonemapping_fragment:I0,tonemapping_pars_fragment:P0,transmission_fragment:L0,transmission_pars_fragment:D0,uv_pars_fragment:N0,uv_pars_vertex:U0,uv_vertex:F0,worldpos_vertex:O0,background_vert:B0,background_frag:z0,backgroundCube_vert:k0,backgroundCube_frag:H0,cube_vert:V0,cube_frag:G0,depth_vert:W0,depth_frag:X0,distance_vert:q0,distance_frag:Y0,equirect_vert:Z0,equirect_frag:$0,linedashed_vert:J0,linedashed_frag:K0,meshbasic_vert:Q0,meshbasic_frag:j0,meshlambert_vert:eg,meshlambert_frag:tg,meshmatcap_vert:ng,meshmatcap_frag:ig,meshnormal_vert:sg,meshnormal_frag:rg,meshphong_vert:og,meshphong_frag:ag,meshphysical_vert:lg,meshphysical_frag:cg,meshtoon_vert:hg,meshtoon_frag:ug,points_vert:dg,points_frag:fg,shadow_vert:pg,shadow_frag:mg,sprite_vert:gg,sprite_frag:xg},vo=class extends yn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Jr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new cr(5,5,5),r=new Zt({name:"CubemapFromEquirect",uniforms:ws(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:cn,blending:Ms});r.uniforms.tEquirect.value=t;let o=new $e(s,r),a=t.minFilter;return t.minFilter===gi&&(t.minFilter=Yt),new ur(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},Ol=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new ur(1,10,null),this._boxMesh=new $e(new cr(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===Ui||e.mapping===ts?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ad(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Td(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ad(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Td(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Bl(i,e,t){return new vo(i,{minFilter:gi,generateMipmaps:e,type:Qn,colorSpace:ms,depthBuffer:t})}function gr(i,e,t){return new Zt({name:i,uniforms:e,vertexShader:je.cube_vert,fragmentShader:t,side:cn,blending:Ms,depthTest:!1,depthWrite:!1})}function Td(i){return gr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Ad(i){return gr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var _g=256,Rd=256,vg=512,Ch=class{constructor(e){this._cubeMapGenerator=new Ol(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(Nl(6/r),16),_g),a=Math.min(2*o,Rd),l=2/a,c=2/o,p=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=Bl(o,!1,!1),n.texture.minFilter=Yt);let m=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=yg());let u=this._blurMaterial.uniforms;return u.envMap.value=m.texture,u.falloff.value=-.5/(p*p),u.level.value=Math.log2(m.width/a),u.sourceSize.value=a,u.radius.value=o>16?Math.ceil(4*p/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===Ui||e.mapping===ts?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Nl(s),Rd),vg);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Bl(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function yg(){return gr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Pe={common:{diffuse:{value:new gt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ze},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ze}},envmap:{envMap:{value:null},envMapRotation:{value:new Ze},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ze}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ze}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ze},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ze},normalScale:{value:new ht(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ze},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ze}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ze}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ze}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new gt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new gt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0},uvTransform:{value:new Ze}},sprite:{diffuse:{value:new gt(16777215)},opacity:{value:1},center:{value:new ht(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ze},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0}}},vi={basic:{uniforms:pn([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.fog]),vertexShader:je.meshbasic_vert,fragmentShader:je.meshbasic_frag},lambert:{uniforms:pn([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,Pe.lights,{emissive:{value:new gt(0)},envMapIntensity:{value:1}}]),vertexShader:je.meshlambert_vert,fragmentShader:je.meshlambert_frag},phong:{uniforms:pn([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,Pe.lights,{emissive:{value:new gt(0)},specular:{value:new gt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:je.meshphong_vert,fragmentShader:je.meshphong_frag},standard:{uniforms:pn([Pe.common,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.roughnessmap,Pe.metalnessmap,Pe.fog,Pe.lights,{emissive:{value:new gt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag},toon:{uniforms:pn([Pe.common,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.gradientmap,Pe.fog,Pe.lights,{emissive:{value:new gt(0)}}]),vertexShader:je.meshtoon_vert,fragmentShader:je.meshtoon_frag},matcap:{uniforms:pn([Pe.common,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,{matcap:{value:null}}]),vertexShader:je.meshmatcap_vert,fragmentShader:je.meshmatcap_frag},points:{uniforms:pn([Pe.points,Pe.fog]),vertexShader:je.points_vert,fragmentShader:je.points_frag},dashed:{uniforms:pn([Pe.common,Pe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:je.linedashed_vert,fragmentShader:je.linedashed_frag},depth:{uniforms:pn([Pe.common,Pe.displacementmap]),vertexShader:je.depth_vert,fragmentShader:je.depth_frag},normal:{uniforms:pn([Pe.common,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,{opacity:{value:1}}]),vertexShader:je.meshnormal_vert,fragmentShader:je.meshnormal_frag},sprite:{uniforms:pn([Pe.sprite,Pe.fog]),vertexShader:je.sprite_vert,fragmentShader:je.sprite_frag},background:{uniforms:{uvTransform:{value:new Ze},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:je.background_vert,fragmentShader:je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ze}},vertexShader:je.backgroundCube_vert,fragmentShader:je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:je.cube_vert,fragmentShader:je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:je.equirect_vert,fragmentShader:je.equirect_frag},distance:{uniforms:pn([Pe.common,Pe.displacementmap,{referencePosition:{value:new K},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:je.distance_vert,fragmentShader:je.distance_frag},shadow:{uniforms:pn([Pe.lights,Pe.fog,{color:{value:new gt(0)},opacity:{value:1}}]),vertexShader:je.shadow_vert,fragmentShader:je.shadow_frag}};vi.physical={uniforms:pn([vi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ze},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ze},clearcoatNormalScale:{value:new ht(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ze},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ze},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ze},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ze},sheen:{value:0},sheenColor:{value:new gt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ze},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ze},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ze},transmissionSamplerSize:{value:new ht},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ze},attenuationDistance:{value:0},attenuationColor:{value:new gt(0)},specularColor:{value:new gt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ze},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ze},anisotropyVector:{value:new ht},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ze}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag};var Ul={r:0,b:0,g:0},Mg=new Et,Zd=new Ze;Zd.set(-1,0,0,0,1,0,0,0,1);function Sg(i,e,t,n,s,r){let o=new gt(0),a=s===!0?0:1,l,c,p=null,m=0,u=null,g=new WeakMap,x=null;function y(I){let M=I.isScene===!0?I.background:null;if(M&&M.isTexture){let h=M.mapping;(h===Ui||h===ts||h===ao||h===lo)&&I.backgroundBlurriness>0&&M.isPMREMTexture===!1?M=d(I):M=e.get(M)}return M}function d(I){let M=I.background,h=g.get(I);h===void 0&&(h={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){h.texture.removeEventListener("dispose",h.onTextureDispose),h.texture=null,h.renderTarget.dispose(),h.renderTarget=null}},g.set(I,h));let w=I.backgroundBlurriness;if(h.texture!==M||h.version!==M.pmremVersion||h.blurriness!==w){let D=M.image;if(!(D&&(M.isCubeTexture===!0?D.length===6&&D.includes(void 0)===!1:D.height>0)))return null;x===null&&(x=new Ch(i)),h.renderTarget=x.fromTexture(M,w,h.renderTarget),h.texture!==M&&(h.texture!==null&&h.texture.removeEventListener("dispose",h.onTextureDispose),M.addEventListener("dispose",h.onTextureDispose),h.texture=M),h.version=M.pmremVersion,h.blurriness=w}return h.renderTarget.texture}function f(I){let M=!1,h=y(I);h===null?C(o,a):h&&h.isColor&&(C(h,1),M=!0);let w=i.xr.getEnvironmentBlendMode();w==="additive"?t.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||M)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function S(I,M){let h=y(M);h&&h.isCubeTexture?(c===void 0&&(c=new $e(new cr(1,1,1),new Zt({name:"BackgroundCubeMaterial",uniforms:ws(vi.backgroundCube.uniforms),vertexShader:vi.backgroundCube.vertexShader,fragmentShader:vi.backgroundCube.fragmentShader,side:cn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,D,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=h,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Mg.makeRotationFromEuler(M.backgroundRotation)).transpose(),h.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Zd),c.material.toneMapped=lt.getTransfer(h.colorSpace)!==bt,(p!==h||m!==h.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,p=h,m=h.version,u=i.toneMapping),c.layers.enableAll(),I.unshift(c,c.geometry,c.material,0,0,null)):h&&h.isTexture&&(l===void 0&&(l=new $e(new Mn(2,2),new Zt({name:"BackgroundMaterial",uniforms:ws(vi.background.uniforms),vertexShader:vi.background.vertexShader,fragmentShader:vi.background.fragmentShader,side:es,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=h,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=lt.getTransfer(h.colorSpace)!==bt,h.matrixAutoUpdate===!0&&h.updateMatrix(),l.material.uniforms.uvTransform.value.copy(h.matrix),(p!==h||m!==h.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,p=h,m=h.version,u=i.toneMapping),l.layers.enableAll(),I.unshift(l,l.geometry,l.material,0,0,null))}function C(I,M){I.getRGB(Ul,_h(i)),t.buffers.color.setClear(Ul.r,Ul.g,Ul.b,M,r)}function R(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),g=new WeakMap,x!==null&&(x.dispose(),x=null)}return{getClearColor:function(){return o},setClearColor:function(I,M=1){o.set(I),a=M,C(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(I){a=I,C(o,a)},render:f,addToRenderList:S,dispose:R}}function bg(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,o=!1;function a(L,O,F,V,q){let oe=!1,H=m(L,V,F,O);r!==H&&(r=H,c(r.object)),oe=g(L,V,F,q),oe&&x(L,V,F,q),q!==null&&e.update(q,i.ELEMENT_ARRAY_BUFFER),(oe||o)&&(o=!1,R(L,O,F,V),q!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(q).buffer))}function l(){return i.createVertexArray()}function c(L){return i.bindVertexArray(L)}function p(L){return i.deleteVertexArray(L)}function m(L,O,F,V){let q=V.wireframe===!0,oe=n[O.id];oe===void 0&&(oe={},n[O.id]=oe);let H=L.isInstancedMesh===!0?L.id:0,ae=oe[H];ae===void 0&&(ae={},oe[H]=ae);let Y=ae[F.id];Y===void 0&&(Y={},ae[F.id]=Y);let de=Y[q];return de===void 0&&(de=u(l()),Y[q]=de),de}function u(L){let O=[],F=[],V=[];for(let q=0;q<t;q++)O[q]=0,F[q]=0,V[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:F,attributeDivisors:V,object:L,attributes:{},index:null}}function g(L,O,F,V){let q=r.attributes,oe=O.attributes,H=0,ae=F.getAttributes();for(let Y in ae)if(ae[Y].location>=0){let Se=q[Y],Ie=oe[Y];if(Ie===void 0&&(Y==="instanceMatrix"&&L.instanceMatrix&&(Ie=L.instanceMatrix),Y==="instanceColor"&&L.instanceColor&&(Ie=L.instanceColor)),Se===void 0||Se.attribute!==Ie||Ie&&Se.data!==Ie.data)return!0;H++}return r.attributesNum!==H||r.index!==V}function x(L,O,F,V){let q={},oe=O.attributes,H=0,ae=F.getAttributes();for(let Y in ae)if(ae[Y].location>=0){let Se=oe[Y];Se===void 0&&(Y==="instanceMatrix"&&L.instanceMatrix&&(Se=L.instanceMatrix),Y==="instanceColor"&&L.instanceColor&&(Se=L.instanceColor));let Ie={};Ie.attribute=Se,Se&&Se.data&&(Ie.data=Se.data),q[Y]=Ie,H++}r.attributes=q,r.attributesNum=H,r.index=V}function y(){let L=r.newAttributes;for(let O=0,F=L.length;O<F;O++)L[O]=0}function d(L){f(L,0)}function f(L,O){let F=r.newAttributes,V=r.enabledAttributes,q=r.attributeDivisors;F[L]=1,V[L]===0&&(i.enableVertexAttribArray(L),V[L]=1),q[L]!==O&&(i.vertexAttribDivisor(L,O),q[L]=O)}function S(){let L=r.newAttributes,O=r.enabledAttributes;for(let F=0,V=O.length;F<V;F++)O[F]!==L[F]&&(i.disableVertexAttribArray(F),O[F]=0)}function C(L,O,F,V,q,oe,H){H===!0?i.vertexAttribIPointer(L,O,F,q,oe):i.vertexAttribPointer(L,O,F,V,q,oe)}function R(L,O,F,V){y();let q=V.attributes,oe=F.getAttributes(),H=O.defaultAttributeValues;for(let ae in oe){let Y=oe[ae];if(Y.location>=0){let de=q[ae];if(de===void 0&&(ae==="instanceMatrix"&&L.instanceMatrix&&(de=L.instanceMatrix),ae==="instanceColor"&&L.instanceColor&&(de=L.instanceColor)),de!==void 0){let Se=de.normalized,Ie=de.itemSize,Ue=e.get(de);if(Ue===void 0)continue;let le=Ue.buffer,fe=Ue.type,G=Ue.bytesPerElement,se=fe===i.INT||fe===i.UNSIGNED_INT||de.gpuType===Ka;if(de.isInterleavedBufferAttribute){let X=de.data,ce=X.isInterleavedBuffer===!0?X.stride:X.itemSize,Ne=de.offset;if(X.isInstancedInterleavedBuffer||X.isInstancedBufferAttribute){for(let Ce=0;Ce<Y.locationSize;Ce++)f(Y.location+Ce,X.meshPerAttribute);L.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let Ce=0;Ce<Y.locationSize;Ce++)d(Y.location+Ce);i.bindBuffer(i.ARRAY_BUFFER,le);for(let Ce=0;Ce<Y.locationSize;Ce++)C(Y.location+Ce,Ie/Y.locationSize,fe,Se,ce*G,(Ne+Ie/Y.locationSize*Ce)*G,se)}else{if(de.isInstancedBufferAttribute){for(let X=0;X<Y.locationSize;X++)f(Y.location+X,de.meshPerAttribute);L.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=de.meshPerAttribute*de.count)}else for(let X=0;X<Y.locationSize;X++)d(Y.location+X);i.bindBuffer(i.ARRAY_BUFFER,le);for(let X=0;X<Y.locationSize;X++)C(Y.location+X,Ie/Y.locationSize,fe,Se,Ie*G,Ie/Y.locationSize*X*G,se)}}else if(H!==void 0){let Se=H[ae];if(Se!==void 0)switch(Se.length){case 2:i.vertexAttrib2fv(Y.location,Se);break;case 3:i.vertexAttrib3fv(Y.location,Se);break;case 4:i.vertexAttrib4fv(Y.location,Se);break;default:i.vertexAttrib1fv(Y.location,Se)}}}}S()}function I(){D();for(let L in n){let O=n[L];for(let F in O){let V=O[F];for(let q in V){let oe=V[q];for(let H in oe)p(oe[H].object),delete oe[H];delete V[q]}}delete n[L]}}function M(L){if(n[L.id]===void 0)return;let O=n[L.id];for(let F in O){let V=O[F];for(let q in V){let oe=V[q];for(let H in oe)p(oe[H].object),delete oe[H];delete V[q]}}delete n[L.id]}function h(L){for(let O in n){let F=n[O];for(let V in F){let q=F[V];if(q[L.id]===void 0)continue;let oe=q[L.id];for(let H in oe)p(oe[H].object),delete oe[H];delete q[L.id]}}}function w(L){for(let O in n){let F=n[O],V=L.isInstancedMesh===!0?L.id:0,q=F[V];if(q!==void 0){for(let oe in q){let H=q[oe];for(let ae in H)p(H[ae].object),delete H[ae];delete q[oe]}delete F[V],Object.keys(F).length===0&&delete n[O]}}}function D(){A(),o=!0,r!==s&&(r=s,c(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:D,resetDefaultState:A,dispose:I,releaseStatesOfGeometry:M,releaseStatesOfObject:w,releaseStatesOfProgram:h,initAttributes:y,enableAttribute:d,disableUnusedAttributes:S}}function wg(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function o(l,c,p){p!==0&&(i.drawArraysInstanced(n,l,c,p),t.update(c,n,p))}function a(l,c,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,p);let u=0;for(let g=0;g<p;g++)u+=c[g];t.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Eg(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let h=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(h.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(h){return!(h!==Sn&&n.convert(h)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(h){let w=h===Qn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(h!==Nn&&h!==Un&&!w&&n.convert(h)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(h){if(h==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";h="mediump"}return h==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",p=l(c);p!==c&&(Xe("WebGLRenderer:",c,"not supported, using",p,"instead."),c=p);let m=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&m===!1;t.reversedDepthBuffer===!0&&m===!1&&Xe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&m===!0&&Xe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let g=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),d=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),C=i.getParameter(i.MAX_VARYING_VECTORS),R=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),I=i.getParameter(i.MAX_SAMPLES),M=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:m,maxTextures:g,maxVertexTextures:x,maxTextureSize:y,maxCubemapSize:d,maxAttributes:f,maxVertexUniforms:S,maxVaryings:C,maxFragmentUniforms:R,maxSamples:I,samples:M}}function Tg(i){let e=this,t=null,n=0,s=!1,r=!1,o=new $n,a=new Ze,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(m,u){let g=m.length!==0||u||n!==0||s;return s=u,n=m.length,g},this.beginShadows=function(){r=!0,p(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(m,u){t=p(m,u,0)},this.setState=function(m,u,g){let x=m.clippingPlanes,y=m.clipIntersection,d=m.clipShadows,f=i.get(m);if(!s||x===null||x.length===0||r&&!d)r?p(null):c();else{let S=r?0:n,C=S*4,R=f.clippingState||null;l.value=R,R=p(x,u,C,g);for(let I=0;I!==C;++I)R[I]=t[I];f.clippingState=R,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function p(m,u,g,x){let y=m!==null?m.length:0,d=null;if(y!==0){if(d=l.value,x!==!0||d===null){let f=g+y*4,S=u.matrixWorldInverse;a.getNormalMatrix(S),(d===null||d.length<f)&&(d=new Float32Array(f));for(let C=0,R=g;C!==y;++C,R+=4)o.copy(m[C]).applyMatrix4(S,a),o.normal.toArray(d,R),d[R+3]=o.constant}l.value=d,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,d}}var Cd=256,Ag=3,Rg=20,$d=256,Jd=16,Cg=3,Ig=new K,Pg=new gt,zl=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Ol(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=Ig}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),p=this._getSourceTarget(!0);t>0&&(p.texture.mipmapsAutoUpdate=!1);let m=l.autoClear,u=l.autoClearColor,g=l.autoClearDepth,x=l.autoClearStencil,y=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(e.background=l.getClearColor(Pg));let d=new ur(n,s,p);return d.position.copy(a),d.update(l,e),l.autoClear=m,l.autoClearColor=u,l.autoClearDepth=g,l.autoClearStencil=x,e.background=y,t>0&&(p.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Cd,Nl(e))}_fromTexture(e,t){e.mapping===Ui||e.mapping===ts?this._setSize(e.image.length===0?Cd:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Bl(e,!1,!1),n=Math.log2(e)-Ag;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Bl(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Lg(),this._integrationMaterial=Dg());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Jd);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-Cg)r.roughness.value=a,this._cubeMapGenerator.render(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/($d*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Ng());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function Lg(){return gr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${$d}u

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
	`)}function Dg(){return gr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Jd}},`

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
	`)}function Ng(){return gr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Rg}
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
	`)}function Ug(i){let e=new WeakMap,t=new WeakMap,n=null;function s(u,g=!1){return u==null?null:g?o(u):r(u)}function r(u){if(u&&u.isTexture){let g=u.mapping;if(g===ao||g===lo)if(e.has(u)){let x=e.get(u).texture;return a(x,u.mapping)}else{let x=u.image;if(x&&x.height>0){let y=new vo(x.height);return y.fromEquirectangularTexture(i,u),e.set(u,y),u.addEventListener("dispose",c),a(y.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let g=u.mapping,x=g===ao||g===lo,y=g===Ui||g===ts;if(x||y){let d=t.get(u),f=d!==void 0?d.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==f)return n===null&&(n=new zl(i)),d=x?n.fromEquirectangular(u,d):n.fromCubemap(u,d),d.texture.pmremVersion=u.pmremVersion,t.set(u,d),d.texture;if(d!==void 0)return d.texture;{let S=u.image;return x&&S&&S.height>0||y&&S&&l(S)?(n===null&&(n=new zl(i)),d=x?n.fromEquirectangular(u):n.fromCubemap(u),d.texture.pmremVersion=u.pmremVersion,t.set(u,d),u.addEventListener("dispose",p),d.texture):null}}}return u}function a(u,g){return g===ao?u.mapping=Ui:g===lo&&(u.mapping=ts),u}function l(u){let g=0,x=6;for(let y=0;y<x;y++)u[y]!==void 0&&g++;return g===x}function c(u){let g=u.target;g.removeEventListener("dispose",c);let x=e.get(g);x!==void 0&&(e.delete(g),x.dispose())}function p(u){let g=u.target;g.removeEventListener("dispose",p);let x=t.get(g);x!==void 0&&(t.delete(g),x.dispose())}function m(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:m}}function Fg(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&ci("WebGLRenderer: "+n+" extension not supported."),s}}}function Og(i,e,t,n){let s={},r=new WeakMap,o=new FinalizationRegistry(x=>delete s[x]);function a(x){l(x.target)}function l(x){x.index!==null&&e.remove(x.index);for(let d in x.attributes)e.remove(x.attributes[d]);x.removeEventListener("dispose",a),delete s[x.id],o.unregister(x);let y=r.get(x);y&&(e.remove(y),r.delete(x)),n.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,t.memory.geometries--}function c(x,y){return s[y.id]!==void 0||(y.addEventListener("dispose",a),s[y.id]=new WeakRef(y),o.register(y,y.id,y),t.memory.geometries++),y}function p(x){let y=x.attributes;for(let d in y)e.update(y[d],i.ARRAY_BUFFER)}function m(x){let y=x.index,d=x.attributes.position,f=0;if(d===void 0)return;let S=y!==null?y.count:d.count-1,C=d.count>=65535?$r:Zr,R=new C(Math.ceil(S/3)*6,1),I=R.array;if(y!==null){let h=y.array;f=y.version;for(let w=0,D=0;w<S;w+=3){let A=h[w+0],L=h[w+1],O=h[w+2];I[D++]=A,I[D++]=L,I[D++]=L,I[D++]=O,I[D++]=O,I[D++]=A}}else{f=d.version;for(let h=0,w=0;h<S;h+=3){let D=h+0,A=h+1,L=h+2;I[w++]=D,I[w++]=A,I[w++]=A,I[w++]=L,I[w++]=L,I[w++]=D}}R.version=f;let M=r.get(x);M&&e.remove(M),r.set(x,R)}function u(x){let y=r.get(x);if(y){let d=x.index;d!==null&&y.version<d.version&&m(x)}else m(x);return r.get(x)}function g(){for(let x in s){let y=s[x].deref();y!==void 0&&l(y)}}return{get:c,update:p,getWireframeAttribute:u,dispose:g}}function Bg(i,e,t){let n;function s(m){n=m}let r,o;function a(m){r=m.type,o=m.bytesPerElement}function l(m,u){i.drawElements(n,u,r,m*o),t.update(u,n,1)}function c(m,u,g){g!==0&&(i.drawElementsInstanced(n,u,r,m*o,g),t.update(u,n,g))}function p(m,u,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,m,0,g);let y=0;for(let d=0;d<g;d++)y+=u[d];t.update(y,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=p}function zg(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:We("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function kg(i,e,t){let n=new WeakMap,s=new Ft;function r(o,a,l){let c=o.morphTargetInfluences,p=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,m=p!==void 0?p.length:0,u=n.get(a);if(u===void 0||u.count!==m){let D=function(){h.dispose(),n.delete(a),a.removeEventListener("dispose",D)};u!==void 0&&u.texture.dispose();let g=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,d=a.morphAttributes.position||[],f=a.morphAttributes.normal||[],S=a.morphAttributes.color||[],C=0;g===!0&&(C=1),x===!0&&(C=2),y===!0&&(C=3);let R=a.attributes.position.count*C,I=1;R>e.maxTextureSize&&(I=Math.ceil(R/e.maxTextureSize),R=e.maxTextureSize);let M=new Float32Array(R*I*4*m),h=new Xr(M,R,I,m);h.type=Un,h.needsUpdate=!0;let w=C*4;for(let A=0;A<m;A++){let L=d[A],O=f[A],F=S[A],V=R*I*4*A;for(let q=0;q<L.count;q++){let oe=q*w;g===!0&&(s.fromBufferAttribute(L,q),M[V+oe+0]=s.x,M[V+oe+1]=s.y,M[V+oe+2]=s.z,M[V+oe+3]=0),x===!0&&(s.fromBufferAttribute(O,q),M[V+oe+4]=s.x,M[V+oe+5]=s.y,M[V+oe+6]=s.z,M[V+oe+7]=0),y===!0&&(s.fromBufferAttribute(F,q),M[V+oe+8]=s.x,M[V+oe+9]=s.y,M[V+oe+10]=s.z,M[V+oe+11]=F.itemSize===4?s.w:1)}}u={count:m,texture:h,size:new ht(R,I)},n.set(a,u),a.addEventListener("dispose",D)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let g=0;for(let y=0;y<c.length;y++)g+=c[y];let x=a.morphTargetsRelative?1:1-g;l.getUniforms().setValue(i,"morphTargetBaseInfluence",x),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function Hg(i,e,t,n,s){let r=new WeakMap;function o(c){let p=s.render.frame,m=c.geometry,u=e.get(c,m);if(r.get(u)!==p&&(e.update(u),r.set(u,p)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==p&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,p))),c.isSkinnedMesh){let g=c.skeleton;r.get(g)!==p&&(g.update(),r.set(g,p))}return u}function a(){r=new WeakMap}function l(c){let p=c.target;p.removeEventListener("dispose",l),n.releaseStatesOfObject(p),t.remove(p.instanceMatrix),p.instanceColor!==null&&t.remove(p.instanceColor)}return{update:o,dispose:a}}var Vg={[$c]:"LINEAR_TONE_MAPPING",[Jc]:"REINHARD_TONE_MAPPING",[Kc]:"CINEON_TONE_MAPPING",[Qc]:"ACES_FILMIC_TONE_MAPPING",[eh]:"AGX_TONE_MAPPING",[th]:"NEUTRAL_TONE_MAPPING",[jc]:"CUSTOM_TONE_MAPPING"};function Gg(i,e,t,n,s,r){let o=new yn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,p=new on;p.setAttribute("position",new rn([-1,3,0,-1,-1,0,3,-1,0],3)),p.setAttribute("uv",new rn([0,2,0,0,2,0],2));let m=new Pa({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new $e(p,m),g=new Wa(-1,1,1,-1,0,1),x=null,y=null,d=!1,f,S=null,C=[],R=!1,I=performance.now();this.setSize=function(M,h){o.setSize(M,h),a!==null&&a.setSize(M,h),l!==null&&l.setSize(M,h);for(let w=0;w<C.length;w++){let D=C[w];D.setSize&&D.setSize(M,h)}},this.setEffects=function(M){C=M,R=C.length>0&&C[0].isRenderPass===!0;let h=o.width,w=o.height;C.length>0&&a===null&&(a=new yn(h,w,{type:Qn,depthBuffer:!1,stencilBuffer:!1}),l=new yn(h,w,{type:Qn,depthBuffer:!1,stencilBuffer:!1}));let D=s===!0&&C.some(A=>A.needsDepthTexture===!0);D!==(o.depthTexture!==null)&&(D===!0&&c===null&&(c=new Ni(h,w),r===!0&&(c.format=xi,c.type=bs)),o.dispose(),o.depthTexture=D?c:null,o.resolveDepthBuffer=D,o.storeMultisampledDepthBuffer=D);for(let A=0;A<C.length;A++){let L=C[A];L.setSize&&L.setSize(h,w),D&&L.needsDepthTexture===!0&&L.setDepthTexture&&L.setDepthTexture(c)}},this.begin=function(M,h){if(d||M.toneMapping===mi&&C.length===0)return!1;if(S=h,h!==null){let w=h.width,D=h.height;(o.width!==w||o.height!==D)&&this.setSize(w,D)}return R===!1&&M.setRenderTarget(o),f=M.toneMapping,M.toneMapping=mi,!0},this.hasRenderPass=function(){return R},this.end=function(M){M.toneMapping=f,d=!0;let h=performance.now(),w=(h-I)/1e3;I=h;let D=o,A=a;for(let L=0;L<C.length;L++){let O=C[L];O.enabled!==!1&&(O.render(M,A,D,w),O.needsSwap!==!1&&(D=A,A=A===a?l:a))}if(x!==M.outputColorSpace||y!==M.toneMapping){x=M.outputColorSpace,y=M.toneMapping,m.defines={},lt.getTransfer(x)===bt&&(m.defines.SRGB_TRANSFER="");let L=Vg[y];L&&(m.defines[L]=""),m.needsUpdate=!0}m.uniforms.tDiffuse.value=D.texture,M.setRenderTarget(S),M.render(u,g),S=null,d=!1},this.isCompositing=function(){return d},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),p.dispose(),m.dispose()}}var Kd=new vn,Qd=new Ni(1,1),jd=new Kr(1),ef=new Xr,tf=new Aa,nf=new Jr,Id=[],Pd=[],Ld=new Float32Array(16),Dd=new Float32Array(9),Nd=new Float32Array(4);function xr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Id[s];if(r===void 0&&(r=new Float32Array(s),Id[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Kt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Qt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Hl(i,e){let t=Pd[e];t===void 0&&(t=new Int32Array(e),Pd[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Wg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Xg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Kt(t,e))return;i.uniform2fv(this.addr,e),Qt(t,e)}}function qg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Kt(t,e))return;i.uniform3fv(this.addr,e),Qt(t,e)}}function Yg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Kt(t,e))return;i.uniform4fv(this.addr,e),Qt(t,e)}}function Zg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Kt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Qt(t,e)}else{if(Kt(t,n))return;Nd.set(n),i.uniformMatrix2fv(this.addr,!1,Nd),Qt(t,n)}}function $g(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Kt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Qt(t,e)}else{if(Kt(t,n))return;Dd.set(n),i.uniformMatrix3fv(this.addr,!1,Dd),Qt(t,n)}}function Jg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Kt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Qt(t,e)}else{if(Kt(t,n))return;Ld.set(n),i.uniformMatrix4fv(this.addr,!1,Ld),Qt(t,n)}}function Kg(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Qg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Kt(t,e))return;i.uniform2iv(this.addr,e),Qt(t,e)}}function jg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Kt(t,e))return;i.uniform3iv(this.addr,e),Qt(t,e)}}function ex(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Kt(t,e))return;i.uniform4iv(this.addr,e),Qt(t,e)}}function tx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function nx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Kt(t,e))return;i.uniform2uiv(this.addr,e),Qt(t,e)}}function ix(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Kt(t,e))return;i.uniform3uiv(this.addr,e),Qt(t,e)}}function sx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Kt(t,e))return;i.uniform4uiv(this.addr,e),Qt(t,e)}}function Vl(i){return i.version===0&&(i.compareFunction=fh,i.needsUpdate=!0),i}function rx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Vl(Qd):r=Kd,t.setTexture2D(e||r,s)}function ox(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||tf,s)}function ax(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Vl(jd):r=nf,t.setTextureCube(e||r,s)}function lx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||ef,s)}function cx(i){switch(i){case 5126:return Wg;case 35664:return Xg;case 35665:return qg;case 35666:return Yg;case 35674:return Zg;case 35675:return $g;case 35676:return Jg;case 5124:case 35670:return Kg;case 35667:case 35671:return Qg;case 35668:case 35672:return jg;case 35669:case 35673:return ex;case 5125:return tx;case 36294:return nx;case 36295:return ix;case 36296:return sx;case 35678:case 36198:case 36298:case 36306:case 35682:return rx;case 35679:case 36299:case 36307:return ox;case 35680:case 36300:case 36308:case 36293:return ax;case 36289:case 36303:case 36311:case 36292:return lx}}function hx(i,e){i.uniform1fv(this.addr,e)}function ux(i,e){let t=xr(e,this.size,2);i.uniform2fv(this.addr,t)}function dx(i,e){let t=xr(e,this.size,3);i.uniform3fv(this.addr,t)}function fx(i,e){let t=xr(e,this.size,4);i.uniform4fv(this.addr,t)}function px(i,e){let t=xr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function mx(i,e){let t=xr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function gx(i,e){let t=xr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function xx(i,e){i.uniform1iv(this.addr,e)}function _x(i,e){i.uniform2iv(this.addr,e)}function vx(i,e){i.uniform3iv(this.addr,e)}function yx(i,e){i.uniform4iv(this.addr,e)}function Mx(i,e){i.uniform1uiv(this.addr,e)}function Sx(i,e){i.uniform2uiv(this.addr,e)}function bx(i,e){i.uniform3uiv(this.addr,e)}function wx(i,e){i.uniform4uiv(this.addr,e)}function Ex(i,e,t){let n=this.cache,s=e.length,r=Hl(t,s);Kt(n,r)||(i.uniform1iv(this.addr,r),Qt(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Vl(Qd):o=Kd;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function Tx(i,e,t){let n=this.cache,s=e.length,r=Hl(t,s);Kt(n,r)||(i.uniform1iv(this.addr,r),Qt(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||tf,r[o])}function Ax(i,e,t){let n=this.cache,s=e.length,r=Hl(t,s);Kt(n,r)||(i.uniform1iv(this.addr,r),Qt(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Vl(jd):o=nf;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function Rx(i,e,t){let n=this.cache,s=e.length,r=Hl(t,s);Kt(n,r)||(i.uniform1iv(this.addr,r),Qt(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||ef,r[o])}function Cx(i){switch(i){case 5126:return hx;case 35664:return ux;case 35665:return dx;case 35666:return fx;case 35674:return px;case 35675:return mx;case 35676:return gx;case 5124:case 35670:return xx;case 35667:case 35671:return _x;case 35668:case 35672:return vx;case 35669:case 35673:return yx;case 5125:return Mx;case 36294:return Sx;case 36295:return bx;case 36296:return wx;case 35678:case 36198:case 36298:case 36306:case 35682:return Ex;case 35679:case 36299:case 36307:return Tx;case 35680:case 36300:case 36308:case 36293:return Ax;case 36289:case 36303:case 36311:case 36292:return Rx}}var Ih=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=cx(t.type)}},Ph=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Cx(t.type)}},Lh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},Ah=/(\w+)(\])?(\[|\.)?/g;function Ud(i,e){i.seq.push(e),i.map[e.id]=e}function Ix(i,e,t){let n=i.name,s=n.length;for(Ah.lastIndex=0;;){let r=Ah.exec(n),o=Ah.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Ud(t,c===void 0?new Ih(a,i,e):new Ph(a,i,e));break}else{let m=t.map[a];m===void 0&&(m=new Lh(a),Ud(t,m)),t=m}}}var mr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);Ix(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function Fd(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Px=37297,Lx=0;function Dx(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Od=new Ze;function Nx(i){lt._getMatrix(Od,lt.workingColorSpace,i);let e=`mat3( ${Od.elements.map(t=>t.toFixed(4))} )`;switch(lt.getTransfer(i)){case Gr:return[e,"LinearTransferOETF"];case bt:return[e,"sRGBTransferOETF"];default:return Xe("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Bd(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+Dx(i.getShaderSource(e),a)}else return r}function Ux(i,e){let t=Nx(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Fx={[$c]:"Linear",[Jc]:"Reinhard",[Kc]:"Cineon",[Qc]:"ACESFilmic",[eh]:"AgX",[th]:"Neutral",[jc]:"Custom"};function Ox(i,e){let t=Fx[e];return t===void 0?(Xe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Fl=new K;function Bx(){lt.getLuminanceCoefficients(Fl);let i=Fl.x.toFixed(4),e=Fl.y.toFixed(4),t=Fl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function zx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(_o).join(`
`)}function kx(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Hx(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function _o(i){return i!==""}function zd(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function kd(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Vx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Dh(i){return i.replace(Vx,Gx)}function Gx(i,e){let t=je[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Dh(t)}var Wx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Hd(i){return i.replace(Wx,Xx)}function Xx(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Vd(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var qx={[ro]:"SHADOWMAP_TYPE_PCF",[dr]:"SHADOWMAP_TYPE_VSM"};function Yx(i){return qx[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Zx={[ts]:"ENVMAP_MODE_REFRACTION"};function $x(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Zx[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Jx={[Zc]:"ENVMAP_BLENDING_MULTIPLY",[od]:"ENVMAP_BLENDING_MIX",[ad]:"ENVMAP_BLENDING_ADD"};function Kx(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Jx[i.combine]||"ENVMAP_BLENDING_NONE"}function Qx(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=Yx(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",p=$x(t),m=Kx(t),u=zx(t),g=kx(r),x=s.createProgram(),y,d,f=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(_o).join(`
`),y.length>0&&(y+=`
`),d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(_o).join(`
`),d.length>0&&(d+=`
`)):(y=[Vd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+p:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(_o).join(`
`),d=[Vd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+p:"",t.envMap?"#define "+m:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==mi?"#define TONE_MAPPING":"",t.toneMapping!==mi?je.tonemapping_pars_fragment:"",t.toneMapping!==mi?Ox("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",je.colorspace_pars_fragment,Ux("linearToOutputTexel",t.outputColorSpace),Bx(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(_o).join(`
`)),o=Dh(o),o=zd(o,t),o=kd(o,t),a=Dh(a),a=zd(a,t),a=kd(a,t),o=Hd(o),a=Hd(a),t.isRawShaderMaterial!==!0&&(f=`#version 300 es
`,y=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,d=["#define varying in",t.glslVersion===mh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===mh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let S=f+y+o,C=f+d+a,R=Fd(s,s.VERTEX_SHADER,S),I=Fd(s,s.FRAGMENT_SHADER,C);s.attachShader(x,R),s.attachShader(x,I),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function M(A){if(i.debug.checkShaderErrors){let L=s.getProgramInfoLog(x)||"",O=s.getShaderInfoLog(R)||"",F=s.getShaderInfoLog(I)||"",V=L.trim(),q=O.trim(),oe=F.trim(),H=!0,ae=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(H=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,R,I);else{let Y=Bd(s,R,"vertex"),de=Bd(s,I,"fragment");We("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+V+`
`+Y+`
`+de)}else V!==""?Xe("WebGLProgram: Program Info Log:",V):(q===""||oe==="")&&(ae=!1);ae&&(A.diagnostics={runnable:H,programLog:V,vertexShader:{log:q,prefix:y},fragmentShader:{log:oe,prefix:d}})}s.deleteShader(R),s.deleteShader(I),h=new mr(s,x),w=Hx(s,x)}let h;this.getUniforms=function(){return h===void 0&&M(this),h};let w;this.getAttributes=function(){return w===void 0&&M(this),w};let D=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=s.getProgramParameter(x,Px)),D},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Lx++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=R,this.fragmentShader=I,this}var jx=0,Nh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Uh(e),t.set(e,n)),n}},Uh=class{constructor(e){this.id=jx++,this.code=e,this.usedTimes=0}};function e_(i){return i===ns||i===po||i===mo}function t_(i,e,t,n,s,r){let o=new qr,a=new Nh,l=new Set,c=[],p=new Map,m=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(h){return l.add(h),h===0?"uv":`uv${h}`}function x(h,w,D,A,L,O){let F=A.fog,V=L.geometry,q=h.isMeshStandardMaterial||h.isMeshLambertMaterial||h.isMeshPhongMaterial?A.environment:null,oe=h.isMeshStandardMaterial||h.isMeshLambertMaterial&&!h.envMap||h.isMeshPhongMaterial&&!h.envMap,H=e.get(h.envMap||q,oe),ae=u[h.type],Y=n.precision;h.precision!==null&&(Y=n.getMaxPrecision(h.precision),Y!==h.precision&&Xe("WebGLProgram.getParameters:",h.precision,"not supported, using",Y,"instead."));let de=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,Se=de!==void 0?de.length:0,Ie=0;V.morphAttributes.position!==void 0&&(Ie=1),V.morphAttributes.normal!==void 0&&(Ie=2),V.morphAttributes.color!==void 0&&(Ie=3);let Ue,le,fe,G;if(ae){let ve=vi[ae];Ue=ve.vertexShader,le=ve.fragmentShader}else{Ue=h.vertexShader,le=h.fragmentShader;let ve=a.getVertexShaderStage(h),Oe=a.getFragmentShaderStage(h);a.update(h,ve,Oe),fe=ve.id,G=Oe.id}let se=i.getRenderTarget(),X=i.state.buffers.depth.getReversed(),ce=L.isInstancedMesh===!0,Ne=L.isBatchedMesh===!0,Ce=!!h.map,Fe=!!h.matcap,ke=!!H,He=ke&&H.isPMREMTexture===!0,ft=!!h.aoMap,T=!!h.lightMap,Ke=!!h.bumpMap&&h.wireframe===!1,Ve=!!h.normalMap,Rt=!!h.displacementMap,xt=!!h.emissiveMap,Mt=!!h.metalnessMap,Ge=!!h.roughnessMap,Pt=h.anisotropy>0,z=h.clearcoat>0,Jt=h.diffuseRoughness>0,_t=h.dispersion>0,mt=h.retroreflectivity>0,we=h.iridescence>0,At=h.sheen>0,Q=h.transmission>0,ge=Pt&&!!h.anisotropyMap,E=z&&!!h.clearcoatMap,_=z&&!!h.clearcoatNormalMap,U=z&&!!h.clearcoatRoughnessMap,ue=Jt&&!!h.diffuseRoughnessMap,re=we&&!!h.iridescenceMap,k=we&&!!h.iridescenceThicknessMap,j=At&&!!h.sheenColorMap,te=At&&!!h.sheenRoughnessMap,W=!!h.specularMap,xe=!!h.specularColorMap,Ee=!!h.specularIntensityMap,P=Q&&!!h.transmissionMap,ie=Q&&!!h.thicknessMap,_e=!!h.gradientMap,ye=!!h.alphaMap,Me=h.alphaTest>0,be=!!h.alphaHash,De=!!h.extensions,me=mi;h.toneMapped&&(se===null||se.isXRRenderTarget===!0)&&(me=i.toneMapping);let qe=He?H.isCompressedCubeTexture?H.image[0].mipmaps:H.mipmaps:null,pe={shaderID:ae,shaderType:h.type,shaderName:h.name,vertexShader:Ue,fragmentShader:le,defines:h.defines,customVertexShaderID:fe,customFragmentShaderID:G,isRawShaderMaterial:h.isRawShaderMaterial===!0,glslVersion:h.glslVersion,precision:Y,batching:Ne,batchingColor:Ne&&L._colorsTexture!==null,instancing:ce,instancingColor:ce&&L.instanceColor!==null,instancingMorph:ce&&L.morphTexture!==null,outputColorSpace:se===null?i.outputColorSpace:se.isXRRenderTarget===!0?se.texture.colorSpace:lt.workingColorSpace,alphaToCoverage:!!h.alphaToCoverage,map:Ce,matcap:Fe,envMap:ke,envMapMode:ke&&H.mapping,envMapPMREM:He,envMapMaxLod:He?qe.length-1:null,envMapSize:He?qe[0].width:null,aoMap:ft,lightMap:T,bumpMap:Ke,normalMap:Ve,displacementMap:Rt,emissiveMap:xt,normalMapObjectSpace:Ve&&h.normalMapType===hd,normalMapTangentSpace:Ve&&h.normalMapType===hh,packedNormalMap:Ve&&h.normalMapType===hh&&e_(h.normalMap.format),metalnessMap:Mt,roughnessMap:Ge,anisotropy:Pt,anisotropyMap:ge,clearcoat:z,clearcoatMap:E,clearcoatNormalMap:_,clearcoatRoughnessMap:U,diffuseRoughness:Jt,diffuseRoughnessMap:ue,dispersion:_t,retroreflection:mt,iridescence:we,iridescenceMap:re,iridescenceThicknessMap:k,sheen:At,sheenColorMap:j,sheenRoughnessMap:te,specularMap:W,specularColorMap:xe,specularIntensityMap:Ee,transmission:Q,transmissionMap:P,thicknessMap:ie,gradientMap:_e,opaque:h.transparent===!1&&h.blending===fr&&h.alphaToCoverage===!1,alphaMap:ye,alphaTest:Me,alphaHash:be,combine:h.combine,mapUv:Ce&&g(h.map.channel),aoMapUv:ft&&g(h.aoMap.channel),lightMapUv:T&&g(h.lightMap.channel),bumpMapUv:Ke&&g(h.bumpMap.channel),normalMapUv:Ve&&g(h.normalMap.channel),displacementMapUv:Rt&&g(h.displacementMap.channel),emissiveMapUv:xt&&g(h.emissiveMap.channel),metalnessMapUv:Mt&&g(h.metalnessMap.channel),roughnessMapUv:Ge&&g(h.roughnessMap.channel),anisotropyMapUv:ge&&g(h.anisotropyMap.channel),clearcoatMapUv:E&&g(h.clearcoatMap.channel),clearcoatNormalMapUv:_&&g(h.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:U&&g(h.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ue&&g(h.diffuseRoughnessMap.channel),iridescenceMapUv:re&&g(h.iridescenceMap.channel),iridescenceThicknessMapUv:k&&g(h.iridescenceThicknessMap.channel),sheenColorMapUv:j&&g(h.sheenColorMap.channel),sheenRoughnessMapUv:te&&g(h.sheenRoughnessMap.channel),specularMapUv:W&&g(h.specularMap.channel),specularColorMapUv:xe&&g(h.specularColorMap.channel),specularIntensityMapUv:Ee&&g(h.specularIntensityMap.channel),transmissionMapUv:P&&g(h.transmissionMap.channel),thicknessMapUv:ie&&g(h.thicknessMap.channel),alphaMapUv:ye&&g(h.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(Ve||Pt),vertexNormals:!!V.attributes.normal,vertexColors:h.vertexColors,vertexAlphas:h.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!V.attributes.uv&&(Ce||ye),fog:!!F,useFog:h.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:h.wireframe===!1&&(h.flatShading===!0||V.attributes.normal===void 0&&Ve===!1&&(h.isMeshLambertMaterial||h.isMeshPhongMaterial||h.isMeshStandardMaterial||h.isMeshPhysicalMaterial)),sizeAttenuation:h.sizeAttenuation===!0,logarithmicDepthBuffer:m,reversedDepthBuffer:X,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:V.attributes.position!==void 0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:Se,morphTextureStride:Ie,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbeGrids:O.filter(ve=>ve.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:h.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:me,decodeVideoTexture:Ce&&h.map.isVideoTexture===!0&&lt.getTransfer(h.map.colorSpace)===bt,decodeVideoTextureEmissive:xt&&h.emissiveMap.isVideoTexture===!0&&lt.getTransfer(h.emissiveMap.colorSpace)===bt,premultipliedAlpha:h.premultipliedAlpha,doubleSided:h.side===pi,flipSided:h.side===cn,useDepthPacking:h.depthPacking>=0,depthPacking:h.depthPacking||0,index0AttributeName:h.index0AttributeName,extensionClipCullDistance:De&&h.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(De&&h.extensions.multiDraw===!0||Ne)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:h.customProgramCacheKey()};return pe.vertexUv1s=l.has(1),pe.vertexUv2s=l.has(2),pe.vertexUv3s=l.has(3),l.clear(),pe}function y(h){let w=[];if(h.shaderID?w.push(h.shaderID):(w.push(h.customVertexShaderID),w.push(h.customFragmentShaderID)),h.defines!==void 0)for(let D in h.defines)w.push(D),w.push(h.defines[D]);return h.isRawShaderMaterial===!1&&(d(w,h),f(w,h)),w.push(h.customProgramCacheKey),w.join()}function d(h,w){h.push(w.precision),h.push(w.outputColorSpace),h.push(w.envMapMode),h.push(w.envMapPMREM),h.push(w.envMapMaxLod),h.push(w.envMapSize),h.push(w.mapUv),h.push(w.alphaMapUv),h.push(w.lightMapUv),h.push(w.aoMapUv),h.push(w.bumpMapUv),h.push(w.normalMapUv),h.push(w.displacementMapUv),h.push(w.emissiveMapUv),h.push(w.metalnessMapUv),h.push(w.roughnessMapUv),h.push(w.anisotropyMapUv),h.push(w.clearcoatMapUv),h.push(w.clearcoatNormalMapUv),h.push(w.clearcoatRoughnessMapUv),h.push(w.diffuseRoughnessMapUv),h.push(w.iridescenceMapUv),h.push(w.iridescenceThicknessMapUv),h.push(w.sheenColorMapUv),h.push(w.sheenRoughnessMapUv),h.push(w.specularMapUv),h.push(w.specularColorMapUv),h.push(w.specularIntensityMapUv),h.push(w.transmissionMapUv),h.push(w.thicknessMapUv),h.push(w.combine),h.push(w.fogExp2),h.push(w.sizeAttenuation),h.push(w.morphTargetsCount),h.push(w.numSunLights),h.push(w.numDirLights),h.push(w.numPointLights),h.push(w.numSpotLights),h.push(w.numSpotLightMaps),h.push(w.numHemiLights),h.push(w.numRectAreaLights),h.push(w.numSunLightShadows),h.push(w.numDirLightShadows),h.push(w.numPointLightShadows),h.push(w.numSpotLightShadows),h.push(w.numSpotLightShadowsWithMaps),h.push(w.numLightProbeGrids),h.push(w.shadowMapType),h.push(w.toneMapping),h.push(w.numClippingPlanes),h.push(w.numClipIntersection),h.push(w.depthPacking)}function f(h,w){o.disableAll(),w.instancing&&o.enable(0),w.instancingColor&&o.enable(1),w.instancingMorph&&o.enable(2),w.matcap&&o.enable(3),w.envMap&&o.enable(4),w.normalMapObjectSpace&&o.enable(5),w.normalMapTangentSpace&&o.enable(6),w.clearcoat&&o.enable(7),w.iridescence&&o.enable(8),w.alphaTest&&o.enable(9),w.vertexColors&&o.enable(10),w.vertexAlphas&&o.enable(11),w.vertexUv1s&&o.enable(12),w.vertexUv2s&&o.enable(13),w.vertexUv3s&&o.enable(14),w.vertexTangents&&o.enable(15),w.anisotropy&&o.enable(16),w.alphaHash&&o.enable(17),w.batching&&o.enable(18),w.dispersion&&o.enable(19),w.retroreflection&&o.enable(24),w.diffuseRoughness&&o.enable(25),w.batchingColor&&o.enable(20),w.gradientMap&&o.enable(21),w.packedNormalMap&&o.enable(22),w.vertexNormals&&o.enable(23),h.push(o.mask),o.disableAll(),w.fog&&o.enable(0),w.useFog&&o.enable(1),w.flatShading&&o.enable(2),w.logarithmicDepthBuffer&&o.enable(3),w.reversedDepthBuffer&&o.enable(4),w.skinning&&o.enable(5),w.morphTargets&&o.enable(6),w.morphNormals&&o.enable(7),w.morphColors&&o.enable(8),w.premultipliedAlpha&&o.enable(9),w.shadowMapEnabled&&o.enable(10),w.doubleSided&&o.enable(11),w.flipSided&&o.enable(12),w.useDepthPacking&&o.enable(13),w.dithering&&o.enable(14),w.transmission&&o.enable(15),w.sheen&&o.enable(16),w.opaque&&o.enable(17),w.pointsUvs&&o.enable(18),w.decodeVideoTexture&&o.enable(19),w.decodeVideoTextureEmissive&&o.enable(20),w.alphaToCoverage&&o.enable(21),w.numLightProbeGrids>0&&o.enable(22),w.hasPositionAttribute&&o.enable(23),h.push(o.mask)}function S(h){let w=u[h.type],D;if(w){let A=vi[w];D=bd.clone(A.uniforms)}else D=h.uniforms;return D}function C(h,w){let D=p.get(w);return D!==void 0?++D.usedTimes:(D=new Qx(i,w,h,s),c.push(D),p.set(w,D)),D}function R(h){if(--h.usedTimes===0){let w=c.indexOf(h);c[w]=c[c.length-1],c.pop(),p.delete(h.cacheKey),h.destroy()}}function I(h){a.remove(h)}function M(){a.dispose()}return{getParameters:x,getProgramCacheKey:y,getUniforms:S,acquireProgram:C,releaseProgram:R,releaseShaderCache:I,programs:c,dispose:M}}function n_(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function i_(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Gd(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Wd(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(u){let g=0;return u.isInstancedMesh&&(g+=2),u.isSkinnedMesh&&(g+=1),g}function a(u,g,x,y,d,f){let S=i[e];return S===void 0?(S={id:u.id,object:u,geometry:g,material:x,materialVariant:o(u),groupOrder:y,renderOrder:u.renderOrder,z:d,group:f},i[e]=S):(S.id=u.id,S.object=u,S.geometry=g,S.material=x,S.materialVariant=o(u),S.groupOrder=y,S.renderOrder=u.renderOrder,S.z=d,S.group=f),e++,S}function l(u,g,x,y,d,f,S){S.reversedDepth===!0&&(d=-d);let C=a(u,g,x,y,d,f);x.transmission>0?n.push(C):x.transparent===!0?s.push(C):t.push(C)}function c(u,g,x,y,d,f){let S=a(u,g,x,y,d,f);x.transmission>0?n.unshift(S):x.transparent===!0?s.unshift(S):t.unshift(S)}function p(u,g){t.length>1&&t.sort(u||i_),n.length>1&&n.sort(g||Gd),s.length>1&&s.sort(g||Gd)}function m(){for(let u=e,g=i.length;u<g;u++){let x=i[u];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:m,sort:p}}function s_(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new Wd,i.set(n,[o])):s>=r.length?(o=new Wd,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function r_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new K,color:new gt};break;case"SpotLight":t={position:new K,direction:new K,color:new gt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new K,color:new gt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new K,skyColor:new gt,groundColor:new gt};break;case"RectAreaLight":t={color:new gt,position:new K,halfWidth:new K,halfHeight:new K};break}return i[e.id]=t,t}}}function o_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var a_=0;function l_(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function c_(i){let e=new r_,t=o_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new K,r=new Et,o=new Et;function a(c){let p=0,m=0,u=0,g=0,x=0,y=0,d=0,f=0,S=0,C=0,R=0,I=0,M=0,h=0,w=0,D=0;c.sort(l_);for(let L=0,O=c.length;L<O;L++){let F=c[L],V=F.color,q=F.intensity,oe=F.distance,H=null;if(F.shadow&&F.shadow.map&&(F.shadow.map.texture.format===ns?H=F.shadow.map.texture:H=F.shadow.map.depthTexture||F.shadow.map.texture),F.isAmbientLight)p+=V.r*q,m+=V.g*q,u+=V.b*q;else if(F.isSunLight){let ae=e.get(F);if(ae.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){let Y=F.shadow,de=t.get(F);de.shadowIntensity=Y.intensity,de.shadowBias=Y.bias,de.shadowNormalBias=Y.normalBias,de.shadowRadius=Y.radius,de.shadowMapSize.copy(Y.mapSize).multiply(Y.getFrameExtents()),n.sunShadow[x]=de,n.sunShadowMap[x]=H;let Se=Y.getViewportCount();for(let Ie=0;Ie<Se;Ie++)n.sunShadowMatrix[y+Ie]=Y.getMatrix(Ie),n.sunShadowCascade[y+Ie]=Y._cascadeData[Ie];y+=Se,x++}n.sun[g]=ae,g++}else if(F.isDirectionalLight){let ae=e.get(F);if(ae.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){let Y=F.shadow,de=t.get(F);de.shadowIntensity=Y.intensity,de.shadowBias=Y.bias,de.shadowNormalBias=Y.normalBias,de.shadowRadius=Y.radius,de.shadowMapSize=Y.mapSize,n.directionalShadow[d]=de,n.directionalShadowMap[d]=H,n.directionalShadowMatrix[d]=F.shadow.matrix,I++}n.directional[d]=ae,d++}else if(F.isSpotLight){let ae=e.get(F);ae.position.setFromMatrixPosition(F.matrixWorld),ae.color.copy(V).multiplyScalar(q),ae.distance=oe,ae.coneCos=Math.cos(F.angle),ae.penumbraCos=Math.cos(F.angle*(1-F.penumbra)),ae.decay=F.decay,n.spot[S]=ae;let Y=F.shadow;if(F.map&&(n.spotLightMap[w]=F.map,w++,Y.updateMatrices(F),F.castShadow&&D++),n.spotLightMatrix[S]=Y.matrix,F.castShadow){let de=t.get(F);de.shadowIntensity=Y.intensity,de.shadowBias=Y.bias,de.shadowNormalBias=Y.normalBias,de.shadowRadius=Y.radius,de.shadowMapSize=Y.mapSize,n.spotShadow[S]=de,n.spotShadowMap[S]=H,h++}S++}else if(F.isRectAreaLight){let ae=e.get(F);ae.color.copy(V).multiplyScalar(q),ae.halfWidth.set(F.width*.5,0,0),ae.halfHeight.set(0,F.height*.5,0),n.rectArea[C]=ae,C++}else if(F.isPointLight){let ae=e.get(F);if(ae.color.copy(F.color).multiplyScalar(F.intensity),ae.distance=F.distance,ae.decay=F.decay,F.castShadow){let Y=F.shadow,de=t.get(F);de.shadowIntensity=Y.intensity,de.shadowBias=Y.bias,de.shadowNormalBias=Y.normalBias,de.shadowRadius=Y.radius,de.shadowMapSize=Y.mapSize,de.shadowCameraNear=Y.camera.near,de.shadowCameraFar=Y.camera.far,n.pointShadow[f]=de,n.pointShadowMap[f]=H,n.pointShadowMatrix[f]=F.shadow.matrix,M++}n.point[f]=ae,f++}else if(F.isHemisphereLight){let ae=e.get(F);ae.skyColor.copy(F.color).multiplyScalar(q),ae.groundColor.copy(F.groundColor).multiplyScalar(q),n.hemi[R]=ae,R++}}C>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Pe.LTC_FLOAT_1,n.rectAreaLTC2=Pe.LTC_FLOAT_2):(n.rectAreaLTC1=Pe.LTC_HALF_1,n.rectAreaLTC2=Pe.LTC_HALF_2)),n.ambient[0]=p,n.ambient[1]=m,n.ambient[2]=u;let A=n.hash;(A.sunLength!==g||A.directionalLength!==d||A.pointLength!==f||A.spotLength!==S||A.rectAreaLength!==C||A.hemiLength!==R||A.numSunShadows!==x||A.numDirectionalShadows!==I||A.numPointShadows!==M||A.numSpotShadows!==h||A.numSpotMaps!==w)&&(n.sun.length=g,n.directional.length=d,n.spot.length=S,n.rectArea.length=C,n.point.length=f,n.hemi.length=R,n.sunShadow.length=x,n.sunShadowMap.length=x,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=I,n.directionalShadowMap.length=I,n.directionalShadowMatrix.length=I,n.pointShadow.length=M,n.pointShadowMap.length=M,n.pointShadowMatrix.length=M,n.spotShadow.length=h,n.spotShadowMap.length=h,n.spotLightMatrix.length=h+w-D,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=D,A.sunLength=g,A.directionalLength=d,A.pointLength=f,A.spotLength=S,A.rectAreaLength=C,A.hemiLength=R,A.numSunShadows=x,A.numDirectionalShadows=I,A.numPointShadows=M,A.numSpotShadows=h,A.numSpotMaps=w,n.version=a_++)}function l(c,p){let m=0,u=0,g=0,x=0,y=0,d=0,f=p.matrixWorldInverse;for(let S=0,C=c.length;S<C;S++){let R=c[S];if(R.isSunLight){let I=n.sun[m];I.direction.setFromMatrixPosition(R.matrixWorld),I.direction.transformDirection(f),m++}else if(R.isDirectionalLight){let I=n.directional[u];I.direction.setFromMatrixPosition(R.matrixWorld),s.setFromMatrixPosition(R.target.matrixWorld),I.direction.sub(s),I.direction.transformDirection(f),u++}else if(R.isSpotLight){let I=n.spot[x];I.position.setFromMatrixPosition(R.matrixWorld),I.position.applyMatrix4(f),I.direction.setFromMatrixPosition(R.matrixWorld),s.setFromMatrixPosition(R.target.matrixWorld),I.direction.sub(s),I.direction.transformDirection(f),x++}else if(R.isRectAreaLight){let I=n.rectArea[y];I.position.setFromMatrixPosition(R.matrixWorld),I.position.applyMatrix4(f),o.identity(),r.copy(R.matrixWorld),r.premultiply(f),o.extractRotation(r),I.halfWidth.set(R.width*.5,0,0),I.halfHeight.set(0,R.height*.5,0),I.halfWidth.applyMatrix4(o),I.halfHeight.applyMatrix4(o),y++}else if(R.isPointLight){let I=n.point[g];I.position.setFromMatrixPosition(R.matrixWorld),I.position.applyMatrix4(f),g++}else if(R.isHemisphereLight){let I=n.hemi[d];I.direction.setFromMatrixPosition(R.matrixWorld),I.direction.transformDirection(f),d++}}}return{setup:a,setupView:l,state:n}}function Xd(i){let e=new c_(i),t=[],n=[],s=[];function r(m){p.camera=m,t.length=0,n.length=0,s.length=0}function o(m){m.isLightProbeGrid?s.push(m):t.push(m)}function a(m){n.push(m)}function l(){e.setup(t),s.sort((m,u)=>m.priority-u.priority||m.id-u.id)}function c(m){e.setupView(t,m)}let p={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:p,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function h_(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Xd(i),e.set(s,[a])):r>=o.length?(a=new Xd(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var u_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,d_=`uniform sampler2D shadow_pass;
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
}`,f_=[new K(1,0,0),new K(-1,0,0),new K(0,1,0),new K(0,-1,0),new K(0,0,1),new K(0,0,-1)],p_=[new K(0,-1,0),new K(0,-1,0),new K(0,0,1),new K(0,0,-1),new K(0,-1,0),new K(0,-1,0)],qd=new Et,xo=new K,Rh=new K;function m_(i,e,t){let n=new ys,s=new ht,r=new ht,o=new Ft,a=new La,l=new Da,c={},p=t.maxTextureSize,m={[es]:cn,[cn]:es,[pi]:pi},u=new Zt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ht},radius:{value:4}},vertexShader:u_,fragmentShader:d_}),g=u.clone();g.defines.HORIZONTAL_PASS=1;let x=new on;x.setAttribute("position",new Gt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new $e(x,u),d=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ro;let f=this.type;this.render=function(M,h,w){if(d.enabled===!1||d.autoUpdate===!1&&d.needsUpdate===!1||M.length===0)return;this.type===Xu&&(Xe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ro);let D=i.getRenderTarget(),A=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),O=i.state;O.setBlending(Ms),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let F=f!==this.type;F&&h.traverse(function(V){V.material&&(Array.isArray(V.material)?V.material.forEach(q=>q.needsUpdate=!0):V.material.needsUpdate=!0)});for(let V=0,q=M.length;V<q;V++){let oe=M[V],H=oe.shadow;if(H===void 0){Xe("WebGLShadowMap:",oe,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);let ae=H.getFrameExtents();s.multiply(ae),r.copy(H.mapSize),(s.x>p||s.y>p)&&(s.x>p&&(r.x=Math.floor(p/ae.x),s.x=r.x*ae.x,H.mapSize.x=r.x),s.y>p&&(r.y=Math.floor(p/ae.y),s.y=r.y*ae.y,H.mapSize.y=r.y));let Y=i.state.buffers.depth.getReversed();if(H.camera._reversedDepth=Y,H.map===null||F===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===dr){if(oe.isPointLight){Xe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new yn(s.x,s.y,{format:ns,type:Qn,minFilter:Yt,magFilter:Yt,generateMipmaps:!1}),H.map.texture.name=oe.name+".shadowMap",H.map.depthTexture=new Ni(s.x,s.y,Un),H.map.depthTexture.name=oe.name+".shadowMapDepth",H.map.depthTexture.format=hi,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=Lt,H.map.depthTexture.magFilter=Lt}else oe.isPointLight?(H.map=new vo(s.x),H.map.depthTexture=new Kr(s.x,Kn)):(H.map=new yn(s.x,s.y),H.map.depthTexture=new Ni(s.x,s.y,Kn)),H.map.depthTexture.name=oe.name+".shadowMap",H.map.depthTexture.format=hi,this.type===ro?(H.map.depthTexture.compareFunction=Y?dh:uh,H.map.depthTexture.minFilter=Yt,H.map.depthTexture.magFilter=Yt):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=Lt,H.map.depthTexture.magFilter=Lt);H.camera.updateProjectionMatrix()}H.map.isWebGLCubeRenderTarget!==!0&&(H.map.width!==s.x||H.map.height!==s.y)&&H.map.setSize(s.x,s.y);let de=H.map.isWebGLCubeRenderTarget?6:H.getViewportCount();oe.isPointLight!==!0&&H.updateMatrices(oe,w);let Se=(H.camera.layers.mask&4294967294)!==0?H.camera.layers:w.layers;for(let Ie=0;Ie<de;Ie++){let Ue=H.getCamera(Ie);if(oe.isPointLight){let le=H.camera,fe=H.matrix,G=oe.distance||le.far;G!==le.far&&(le.far=G,le.updateProjectionMatrix()),xo.setFromMatrixPosition(oe.matrixWorld),le.position.copy(xo),Rh.copy(le.position),Rh.add(f_[Ie]),le.up.copy(p_[Ie]),le.lookAt(Rh),le.updateMatrixWorld(),fe.makeTranslation(-xo.x,-xo.y,-xo.z),qd.multiplyMatrices(le.projectionMatrix,le.matrixWorldInverse),H._frustum.setFromProjectionMatrix(qd,le.coordinateSystem,le.reversedDepth)}if(H.map.isWebGLCubeRenderTarget)i.setRenderTarget(H.map,Ie),i.clear();else{Ie===0&&(i.setRenderTarget(H.map),i.clear());let le=H.getViewport(Ie);o.set(r.x*le.x,r.y*le.y,r.x*le.z,r.y*le.w),O.viewport(o)}n=H.getFrustum(Ie),R(h,w,Ue,oe,Se,this.type)}H.isPointLightShadow!==!0&&this.type===dr&&S(H,w),H.needsUpdate=!1}f=this.type,d.needsUpdate=!1,i.setRenderTarget(D,A,L)};function S(M,h){let w=e.update(y);u.defines.VSM_SAMPLES!==M.blurSamples&&(u.defines.VSM_SAMPLES=M.blurSamples,g.defines.VSM_SAMPLES=M.blurSamples,u.needsUpdate=!0,g.needsUpdate=!0),M.mapPass===null?M.mapPass=new yn(s.x,s.y,{format:ns,type:Qn}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),u.uniforms.shadow_pass.value=M.map.depthTexture,u.uniforms.resolution.value.set(M.map.width,M.map.height),u.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(h,null,w,u,y,null),g.uniforms.shadow_pass.value=M.mapPass.texture,g.uniforms.resolution.value.set(M.map.width,M.map.height),g.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(h,null,w,g,y,null)}function C(M,h,w,D){let A=null,L=w.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(L!==void 0)A=L;else if(A=w.isPointLight===!0?l:a,i.localClippingEnabled&&h.clipShadows===!0&&Array.isArray(h.clippingPlanes)&&h.clippingPlanes.length!==0||h.displacementMap&&h.displacementScale!==0||h.alphaMap&&h.alphaTest>0||h.map&&h.alphaTest>0||h.alphaToCoverage===!0){let O=A.uuid,F=h.uuid,V=c[O];V===void 0&&(V={},c[O]=V);let q=V[F];q===void 0&&(q=A.clone(),V[F]=q,h.addEventListener("dispose",I)),A=q}if(A.visible=h.visible,A.wireframe=h.wireframe,D===dr?A.side=h.shadowSide!==null?h.shadowSide:h.side:A.side=h.shadowSide!==null?h.shadowSide:m[h.side],A.alphaMap=h.alphaMap,A.alphaTest=h.alphaToCoverage===!0?.5:h.alphaTest,A.map=h.map,A.clipShadows=h.clipShadows,A.clippingPlanes=h.clippingPlanes,A.clipIntersection=h.clipIntersection,A.displacementMap=h.displacementMap,A.displacementScale=h.displacementScale,A.displacementBias=h.displacementBias,A.wireframeLinewidth=h.wireframeLinewidth,A.linewidth=h.linewidth,w.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let O=i.properties.get(A);O.light=w}return A}function R(M,h,w,D,A,L){if(M.visible===!1)return;if(M.layers.test(A)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&L===dr)&&(!M.frustumCulled||M.intersectsFrustum(n))){M.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,M.matrixWorld);let V=e.update(M),q=M.material;if(Array.isArray(q)){let oe=V.groups;for(let H=0,ae=oe.length;H<ae;H++){let Y=oe[H],de=q[Y.materialIndex];if(de&&de.visible){let Se=C(M,de,D,L);M.onBeforeShadow(i,M,h,w,V,Se,Y),i.renderBufferDirect(w,null,V,Se,M,Y),M.onAfterShadow(i,M,h,w,V,Se,Y)}}}else if(q.visible){let oe=C(M,q,D,L);M.onBeforeShadow(i,M,h,w,V,oe,null),i.renderBufferDirect(w,null,V,oe,M,null),M.onAfterShadow(i,M,h,w,V,oe,null)}}let F=M.children;for(let V=0,q=F.length;V<q;V++)R(F[V],h,w,D,A,L)}function I(M){M.target.removeEventListener("dispose",I);for(let w in c){let D=c[w],A=M.target.uuid;A in D&&(D[A].dispose(),delete D[A])}}}function g_(i,e){function t(){let P=!1,ie=new Ft,_e=null,ye=new Ft(0,0,0,0);return{setMask:function(Me){_e!==Me&&!P&&(i.colorMask(Me,Me,Me,Me),_e=Me)},setLocked:function(Me){P=Me},setClear:function(Me,be,De,me,qe){qe===!0&&(Me*=me,be*=me,De*=me),ie.set(Me,be,De,me),ye.equals(ie)===!1&&(i.clearColor(Me,be,De,me),ye.copy(ie))},reset:function(){P=!1,_e=null,ye.set(-1,0,0,0)}}}function n(){let P=!1,ie=!1,_e=null,ye=null,Me=null;return{setReversed:function(be){if(ie!==be){let De=e.get("EXT_clip_control");be?De.clipControlEXT(De.LOWER_LEFT_EXT,De.ZERO_TO_ONE_EXT):De.clipControlEXT(De.LOWER_LEFT_EXT,De.NEGATIVE_ONE_TO_ONE_EXT),ie=be;let me=Me;Me=null,this.setClear(me)}},getReversed:function(){return ie},setTest:function(be){be?X(i.DEPTH_TEST):ce(i.DEPTH_TEST)},setMask:function(be){_e!==be&&!P&&(i.depthMask(be),_e=be)},setFunc:function(be){if(ie&&(be=Md[be]),ye!==be){switch(be){case ma:i.depthFunc(i.NEVER);break;case ga:i.depthFunc(i.ALWAYS);break;case xa:i.depthFunc(i.LESS);break;case sr:i.depthFunc(i.LEQUAL);break;case _a:i.depthFunc(i.EQUAL);break;case va:i.depthFunc(i.GEQUAL);break;case ya:i.depthFunc(i.GREATER);break;case Ma:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ye=be}},setLocked:function(be){P=be},setClear:function(be){Me!==be&&(Me=be,ie&&(be=1-be),i.clearDepth(be))},reset:function(){P=!1,_e=null,ye=null,Me=null,ie=!1}}}function s(){let P=!1,ie=null,_e=null,ye=null,Me=null,be=null,De=null,me=null,qe=null;return{setTest:function(pe){P||(pe?X(i.STENCIL_TEST):ce(i.STENCIL_TEST))},setMask:function(pe){ie!==pe&&!P&&(i.stencilMask(pe),ie=pe)},setFunc:function(pe,ve,Oe){(_e!==pe||ye!==ve||Me!==Oe)&&(i.stencilFunc(pe,ve,Oe),_e=pe,ye=ve,Me=Oe)},setOp:function(pe,ve,Oe){(be!==pe||De!==ve||me!==Oe)&&(i.stencilOp(pe,ve,Oe),be=pe,De=ve,me=Oe)},setLocked:function(pe){P=pe},setClear:function(pe){qe!==pe&&(i.clearStencil(pe),qe=pe)},reset:function(){P=!1,ie=null,_e=null,ye=null,Me=null,be=null,De=null,me=null,qe=null}}}let r=new t,o=new n,a=new s,l={},c=new WeakMap,p={},m={},u={},g=new WeakMap,x=[],y=null,d=!1,f=null,S=null,C=null,R=null,I=null,M=null,h=null,w=new gt(0,0,0),D=0,A=!1,L=null,O=null,F=null,V=null,q=null,oe=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,ae=0,Y=i.getParameter(i.VERSION);Y.indexOf("WebGL")!==-1?(ae=parseFloat(/^WebGL (\d)/.exec(Y)[1]),H=ae>=1):Y.indexOf("OpenGL ES")!==-1&&(ae=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),H=ae>=2);let de=null,Se={},Ie=i.getParameter(i.SCISSOR_BOX),Ue=i.getParameter(i.VIEWPORT),le=new Ft().fromArray(Ie),fe=new Ft().fromArray(Ue);function G(P,ie,_e,ye){let Me=new Uint8Array(4),be=i.createTexture();i.bindTexture(P,be),i.texParameteri(P,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(P,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let De=0;De<_e;De++)P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY?i.texImage3D(ie,0,i.RGBA,1,1,ye,0,i.RGBA,i.UNSIGNED_BYTE,Me):i.texImage2D(ie+De,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Me);return be}let se={};se[i.TEXTURE_2D]=G(i.TEXTURE_2D,i.TEXTURE_2D,1),se[i.TEXTURE_CUBE_MAP]=G(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),se[i.TEXTURE_2D_ARRAY]=G(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),se[i.TEXTURE_3D]=G(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),X(i.DEPTH_TEST),o.setFunc(sr),Ve(!1),Rt(Vc),X(i.CULL_FACE),T(Ms);function X(P){p[P]!==!0&&(i.enable(P),p[P]=!0)}function ce(P){p[P]!==!1&&(i.disable(P),p[P]=!1)}function Ne(P,ie){return P===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===ie&&u[i.READ_FRAMEBUFFER]===ie?!1:(i.bindFramebuffer(i.FRAMEBUFFER,ie),u[i.DRAW_FRAMEBUFFER]=ie,u[i.READ_FRAMEBUFFER]=ie,!0):u[P]===ie?!1:(i.bindFramebuffer(P,ie),u[P]=ie,!0)}function Ce(P){return P===i.FRAMEBUFFER&&(P=i.DRAW_FRAMEBUFFER),u[P]||null}function Fe(P,ie){let _e=x,ye=!1;if(P){_e=g.get(ie),_e===void 0&&(_e=[],g.set(ie,_e));let Me=P.textures;if(_e.length!==Me.length||_e[0]!==i.COLOR_ATTACHMENT0){for(let be=0,De=Me.length;be<De;be++)_e[be]=i.COLOR_ATTACHMENT0+be;_e.length=Me.length,ye=!0}}else _e[0]!==i.BACK&&(_e[0]=i.BACK,ye=!0);ye&&i.drawBuffers(_e)}function ke(P){return y!==P?(i.useProgram(P),y=P,!0):!1}let He={[Ss]:i.FUNC_ADD,[qu]:i.FUNC_SUBTRACT,[Yu]:i.FUNC_REVERSE_SUBTRACT};He[Zu]=i.MIN,He[$u]=i.MAX;let ft={[oo]:i.ZERO,[Za]:i.ONE,[$a]:i.SRC_COLOR,[qc]:i.SRC_ALPHA,[td]:i.SRC_ALPHA_SATURATE,[ju]:i.DST_COLOR,[Ku]:i.DST_ALPHA,[Ju]:i.ONE_MINUS_SRC_COLOR,[Yc]:i.ONE_MINUS_SRC_ALPHA,[ed]:i.ONE_MINUS_DST_COLOR,[Qu]:i.ONE_MINUS_DST_ALPHA,[nd]:i.CONSTANT_COLOR,[id]:i.ONE_MINUS_CONSTANT_COLOR,[sd]:i.CONSTANT_ALPHA,[rd]:i.ONE_MINUS_CONSTANT_ALPHA};function T(P,ie,_e,ye,Me,be,De,me,qe,pe){if(P===Ms){d===!0&&(ce(i.BLEND),d=!1);return}if(d===!1&&(X(i.BLEND),d=!0),P!==Ya){if(P!==f||pe!==A){if((S!==Ss||I!==Ss)&&(i.blendEquation(i.FUNC_ADD),S=Ss,I=Ss),pe)switch(P){case fr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Gc:i.blendFunc(i.ONE,i.ONE);break;case Wc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Xc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:We("WebGLState: Invalid blending: ",P);break}else switch(P){case fr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Gc:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Wc:We("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Xc:We("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:We("WebGLState: Invalid blending: ",P);break}C=null,R=null,M=null,h=null,w.set(0,0,0),D=0,f=P,A=pe}return}Me=Me||ie,be=be||_e,De=De||ye,(ie!==S||Me!==I)&&(i.blendEquationSeparate(He[ie],He[Me]),S=ie,I=Me),(_e!==C||ye!==R||be!==M||De!==h)&&(i.blendFuncSeparate(ft[_e],ft[ye],ft[be],ft[De]),C=_e,R=ye,M=be,h=De),(me.equals(w)===!1||qe!==D)&&(i.blendColor(me.r,me.g,me.b,qe),w.copy(me),D=qe),f=P,A=!1}function Ke(P,ie){P.side===pi?ce(i.CULL_FACE):X(i.CULL_FACE);let _e=P.side===cn;ie&&(_e=!_e),Ve(_e),P.blending===fr&&P.transparent===!1?T(Ms):T(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),o.setFunc(P.depthFunc),o.setTest(P.depthTest),o.setMask(P.depthWrite),r.setMask(P.colorWrite);let ye=P.stencilWrite;a.setTest(ye),ye&&(a.setMask(P.stencilWriteMask),a.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),a.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),Mt(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?X(i.SAMPLE_ALPHA_TO_COVERAGE):ce(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ve(P){L!==P&&(P?i.frontFace(i.CW):i.frontFace(i.CCW),L=P)}function Rt(P){P!==Gu?(X(i.CULL_FACE),P!==O&&(P===Vc?i.cullFace(i.BACK):P===Wu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ce(i.CULL_FACE),O=P}function xt(P){P!==F&&(H&&i.lineWidth(P),F=P)}function Mt(P,ie,_e){P?(X(i.POLYGON_OFFSET_FILL),(V!==ie||q!==_e)&&(V=ie,q=_e,o.getReversed()&&(ie=-ie,_e=-_e),i.polygonOffset(ie,_e))):ce(i.POLYGON_OFFSET_FILL)}function Ge(P){P?X(i.SCISSOR_TEST):ce(i.SCISSOR_TEST)}function Pt(P){P===void 0&&(P=i.TEXTURE0+oe-1),de!==P&&(i.activeTexture(P),de=P)}function z(P,ie,_e){_e===void 0&&(de===null?_e=i.TEXTURE0+oe-1:_e=de);let ye=Se[_e];ye===void 0&&(ye={type:void 0,texture:void 0},Se[_e]=ye),(ye.type!==P||ye.texture!==ie)&&(de!==_e&&(i.activeTexture(_e),de=_e),i.bindTexture(P,ie||se[P]),ye.type=P,ye.texture=ie)}function Jt(){let P=Se[de];P!==void 0&&P.type!==void 0&&(i.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function _t(){try{i.compressedTexImage2D(...arguments)}catch(P){We("WebGLState:",P)}}function mt(){try{i.compressedTexImage3D(...arguments)}catch(P){We("WebGLState:",P)}}function we(){try{i.texSubImage2D(...arguments)}catch(P){We("WebGLState:",P)}}function At(){try{i.texSubImage3D(...arguments)}catch(P){We("WebGLState:",P)}}function Q(){try{i.compressedTexSubImage2D(...arguments)}catch(P){We("WebGLState:",P)}}function ge(){try{i.compressedTexSubImage3D(...arguments)}catch(P){We("WebGLState:",P)}}function E(){try{i.texStorage2D(...arguments)}catch(P){We("WebGLState:",P)}}function _(){try{i.texStorage3D(...arguments)}catch(P){We("WebGLState:",P)}}function U(){try{i.texImage2D(...arguments)}catch(P){We("WebGLState:",P)}}function ue(){try{i.texImage3D(...arguments)}catch(P){We("WebGLState:",P)}}function re(P){return m[P]!==void 0?m[P]:i.getParameter(P)}function k(P,ie){m[P]!==ie&&(i.pixelStorei(P,ie),m[P]=ie)}function j(P){le.equals(P)===!1&&(i.scissor(P.x,P.y,P.z,P.w),le.copy(P))}function te(P){fe.equals(P)===!1&&(i.viewport(P.x,P.y,P.z,P.w),fe.copy(P))}function W(P,ie){let _e=c.get(ie);_e===void 0&&(_e=new WeakMap,c.set(ie,_e));let ye=_e.get(P);ye===void 0&&(ye=i.getUniformBlockIndex(ie,P.name),i.uniformBlockBinding(ie,ye,ye),_e.set(P,ye))}function xe(P,ie,_e){let Me=c.get(ie).get(P);l[Me]!==_e&&(i.bindBufferBase(i.UNIFORM_BUFFER,Me,_e),l[Me]=_e)}function Ee(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),p={},m={},de=null,Se={},u={},l={},g=new WeakMap,x=[],y=null,d=!1,f=null,S=null,C=null,R=null,I=null,M=null,h=null,w=new gt(0,0,0),D=0,A=!1,L=null,O=null,F=null,V=null,q=null,le.set(0,0,i.canvas.width,i.canvas.height),fe.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:X,disable:ce,bindFramebuffer:Ne,getBoundFramebuffer:Ce,drawBuffers:Fe,useProgram:ke,setBlending:T,setMaterial:Ke,setFlipSided:Ve,setCullFace:Rt,setLineWidth:xt,setPolygonOffset:Mt,setScissorTest:Ge,activeTexture:Pt,bindTexture:z,unbindTexture:Jt,compressedTexImage2D:_t,compressedTexImage3D:mt,texImage2D:U,texImage3D:ue,pixelStorei:k,getParameter:re,updateUBOMapping:W,uniformBlockBinding:xe,texStorage2D:E,texStorage3D:_,texSubImage2D:we,texSubImage3D:At,compressedTexSubImage2D:Q,compressedTexSubImage3D:ge,scissor:j,viewport:te,reset:Ee}}function x_(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ht,p=new WeakMap,m=new Set,u,g=new WeakMap,x=new Set,y=new FinalizationRegistry(E=>x.delete(E)),d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(E,_){return d?new OffscreenCanvas(E,_):rr("canvas")}function S(E,_,U){let ue=1,re=ge(E);if((re.width>U||re.height>U)&&(ue=U/Math.max(re.width,re.height)),ue<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let k=Math.floor(ue*re.width),j=Math.floor(ue*re.height);u===void 0&&(u=f(k,j));let te=_?f(k,j):u;return te.width=k,te.height=j,te.getContext("2d").drawImage(E,0,0,k,j),Xe("WebGLRenderer: Texture has been resized from ("+re.width+"x"+re.height+") to ("+k+"x"+j+")."),te}else return"data"in E&&Xe("WebGLRenderer: Image in DataTexture is too big ("+re.width+"x"+re.height+")."),E;return E}function C(E){return E.type===Un&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:E.generateMipmaps}function R(E){i.generateMipmap(E)}function I(E){return E.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?i.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(E,_,U,ue,re,k=!1){if(E!==null){if(i[E]!==void 0)return i[E];Xe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let j;ue&&(j=e.get("EXT_texture_norm16"),j||Xe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let te=_;if(_===i.RED&&(U===i.FLOAT&&(te=i.R32F),U===i.HALF_FLOAT&&(te=i.R16F),U===i.UNSIGNED_BYTE&&(te=i.R8),U===i.UNSIGNED_SHORT&&j&&(te=j.R16_EXT),U===i.SHORT&&j&&(te=j.R16_SNORM_EXT)),_===i.RED_INTEGER&&(U===i.UNSIGNED_BYTE&&(te=i.R8UI),U===i.UNSIGNED_SHORT&&(te=i.R16UI),U===i.UNSIGNED_INT&&(te=i.R32UI),U===i.BYTE&&(te=i.R8I),U===i.SHORT&&(te=i.R16I),U===i.INT&&(te=i.R32I)),_===i.RG&&(U===i.FLOAT&&(te=i.RG32F),U===i.HALF_FLOAT&&(te=i.RG16F),U===i.UNSIGNED_BYTE&&(te=i.RG8),U===i.UNSIGNED_SHORT&&j&&(te=j.RG16_EXT),U===i.SHORT&&j&&(te=j.RG16_SNORM_EXT)),_===i.RG_INTEGER&&(U===i.UNSIGNED_BYTE&&(te=i.RG8UI),U===i.UNSIGNED_SHORT&&(te=i.RG16UI),U===i.UNSIGNED_INT&&(te=i.RG32UI),U===i.BYTE&&(te=i.RG8I),U===i.SHORT&&(te=i.RG16I),U===i.INT&&(te=i.RG32I)),_===i.RGB_INTEGER&&(U===i.UNSIGNED_BYTE&&(te=i.RGB8UI),U===i.UNSIGNED_SHORT&&(te=i.RGB16UI),U===i.UNSIGNED_INT&&(te=i.RGB32UI),U===i.BYTE&&(te=i.RGB8I),U===i.SHORT&&(te=i.RGB16I),U===i.INT&&(te=i.RGB32I)),_===i.RGBA_INTEGER&&(U===i.UNSIGNED_BYTE&&(te=i.RGBA8UI),U===i.UNSIGNED_SHORT&&(te=i.RGBA16UI),U===i.UNSIGNED_INT&&(te=i.RGBA32UI),U===i.BYTE&&(te=i.RGBA8I),U===i.SHORT&&(te=i.RGBA16I),U===i.INT&&(te=i.RGBA32I)),_===i.RGB&&(U===i.UNSIGNED_SHORT&&j&&(te=j.RGB16_EXT),U===i.SHORT&&j&&(te=j.RGB16_SNORM_EXT),U===i.UNSIGNED_INT_5_9_9_9_REV&&(te=i.RGB9_E5),U===i.UNSIGNED_INT_10F_11F_11F_REV&&(te=i.R11F_G11F_B10F)),_===i.RGBA){let W=k?Gr:lt.getTransfer(re);U===i.FLOAT&&(te=i.RGBA32F),U===i.HALF_FLOAT&&(te=i.RGBA16F),U===i.UNSIGNED_BYTE&&(te=W===bt?i.SRGB8_ALPHA8:i.RGBA8),U===i.UNSIGNED_SHORT&&j&&(te=j.RGBA16_EXT),U===i.SHORT&&j&&(te=j.RGBA16_SNORM_EXT),U===i.UNSIGNED_SHORT_4_4_4_4&&(te=i.RGBA4),U===i.UNSIGNED_SHORT_5_5_5_1&&(te=i.RGB5_A1)}return(te===i.R16F||te===i.R32F||te===i.RG16F||te===i.RG32F||te===i.RGBA16F||te===i.RGBA32F)&&e.get("EXT_color_buffer_float"),te}function h(E,_){let U;return E?_===null||_===Kn||_===bs?U=i.DEPTH24_STENCIL8:_===Un?U=i.DEPTH32F_STENCIL8:_===pr&&(U=i.DEPTH24_STENCIL8,Xe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===Kn||_===bs?U=i.DEPTH_COMPONENT24:_===Un?U=i.DEPTH_COMPONENT32F:_===pr&&(U=i.DEPTH_COMPONENT16),U}function w(E,_){return C(E)===!0||E.isFramebufferTexture&&E.minFilter!==Lt&&E.minFilter!==Yt?Math.log2(Math.max(_.width,_.height))+1:E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?_.mipmaps.length:1}function D(E){let _=new WeakRef(E);n.get(E).__ref=_,x.add(_),y.register(E,_,_)}function A(E){let _=n.get(E).__ref;_!==void 0&&(x.delete(_),y.unregister(_))}function L(E){F(E.target)}function O(E){V(E.target)}function F(E){E.removeEventListener("dispose",L),A(E),oe(E),E.isVideoTexture&&p.delete(E),E.isHTMLTexture&&m.delete(E)}function V(E){E.removeEventListener("dispose",O),A(E),ae(E)}function q(){for(let E of x){let _=E.deref();_!==void 0&&(_.isRenderTarget===!0?V(_):F(_))}x.clear(),m.clear()}function oe(E){let _=n.get(E);if(_.__webglInit===void 0)return;let U=E.source,ue=g.get(U);if(ue){let re=ue[_.__cacheKey];re.usedTimes--,re.usedTimes===0&&H(E),Object.keys(ue).length===0&&g.delete(U)}n.remove(E)}function H(E){let _=n.get(E);i.deleteTexture(_.__webglTexture);let U=E.source,ue=g.get(U);delete ue[_.__cacheKey],o.memory.textures--}function ae(E){let _=n.get(E);_.__depthDisposeCallback&&_.__depthDisposeCallback();let U=E.depthTexture;if(U&&U.renderTarget===E&&F(U),E.isWebGLCubeRenderTarget)for(let re=0;re<6;re++){if(Array.isArray(_.__webglFramebuffer[re]))for(let k=0;k<_.__webglFramebuffer[re].length;k++)i.deleteFramebuffer(_.__webglFramebuffer[re][k]);else i.deleteFramebuffer(_.__webglFramebuffer[re]);_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer[re])}else{if(Array.isArray(_.__webglFramebuffer))for(let re=0;re<_.__webglFramebuffer.length;re++)i.deleteFramebuffer(_.__webglFramebuffer[re]);else i.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&i.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let re=0;re<_.__webglColorRenderbuffer.length;re++)_.__webglColorRenderbuffer[re]&&i.deleteRenderbuffer(_.__webglColorRenderbuffer[re]);_.__webglDepthRenderbuffer&&i.deleteRenderbuffer(_.__webglDepthRenderbuffer)}let ue=E.textures;for(let re=0,k=ue.length;re<k;re++){let j=n.get(ue[re]);j.__webglTexture&&(i.deleteTexture(j.__webglTexture),o.memory.textures--),n.remove(ue[re])}n.remove(E)}let Y=0;function de(){Y=0}function Se(){return Y}function Ie(E){Y=E}function Ue(){let E=Y;return E>=s.maxTextures&&Xe("WebGLTextures: Trying to use "+(E+1)+" texture units while this GPU supports only "+s.maxTextures),Y+=1,E}function le(E){let _=[];return _.push(E.wrapS),_.push(E.wrapT),_.push(E.wrapR||0),_.push(E.magFilter),_.push(E.minFilter),_.push(E.anisotropy),_.push(E.internalFormat),_.push(E.format),_.push(E.type),_.push(E.generateMipmaps),_.push(E.mipmapsAutoUpdate),_.push(E.premultiplyAlpha),_.push(E.flipY),_.push(E.unpackAlignment),_.push(E.colorSpace),_.join()}function fe(E,_){let U=n.get(E);if(E.isVideoTexture&&At(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&U.__version!==E.version){let ue=E.image;if(ue===null)Xe("WebGLRenderer: Texture marked for update but no image data found.");else if(ue.complete===!1)Xe("WebGLRenderer: Texture marked for update but image is incomplete");else{T(U,E,_);return}}else E.isExternalTexture&&(U.__webglTexture=E.sourceTexture?E.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,U.__webglTexture,i.TEXTURE0+_)}function G(E,_){let U=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&U.__version!==E.version){T(U,E,_);return}else E.isExternalTexture&&(U.__webglTexture=E.sourceTexture?E.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,U.__webglTexture,i.TEXTURE0+_)}function se(E,_){let U=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&U.__version!==E.version){T(U,E,_);return}t.bindTexture(i.TEXTURE_3D,U.__webglTexture,i.TEXTURE0+_)}function X(E,_){let U=n.get(E);if(E.version>0&&U.__version!==E.version){Ke(U,E,_);return}t.bindTexture(i.TEXTURE_CUBE_MAP,U.__webglTexture,i.TEXTURE0+_)}let ce={[$i]:i.REPEAT,[li]:i.CLAMP_TO_EDGE,[Sa]:i.MIRRORED_REPEAT},Ne={[Lt]:i.NEAREST,[Ja]:i.NEAREST_MIPMAP_NEAREST,[ih]:i.NEAREST_MIPMAP_LINEAR,[Yt]:i.LINEAR,[ld]:i.LINEAR_MIPMAP_NEAREST,[gi]:i.LINEAR_MIPMAP_LINEAR},Ce={[dd]:i.NEVER,[fh]:i.ALWAYS,[fd]:i.LESS,[uh]:i.LEQUAL,[pd]:i.EQUAL,[dh]:i.GEQUAL,[md]:i.GREATER,[gd]:i.NOTEQUAL};function Fe(E,_){let U=_.magFilter,ue=_.minFilter;if(_.type===Un&&_.format!==hi&&_.format!==xi&&e.has("OES_texture_float_linear")===!1&&((U!==Lt||ue!==Lt&&ue!==Ja)&&ci("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),U=Lt,ue=ue!==Lt&&ue!==Yt&&_.mipmaps.length>0?Ja:Lt),i.texParameteri(E,i.TEXTURE_WRAP_S,ce[_.wrapS]),i.texParameteri(E,i.TEXTURE_WRAP_T,ce[_.wrapT]),(E===i.TEXTURE_3D||E===i.TEXTURE_2D_ARRAY)&&i.texParameteri(E,i.TEXTURE_WRAP_R,ce[_.wrapR]),i.texParameteri(E,i.TEXTURE_MAG_FILTER,Ne[U]),i.texParameteri(E,i.TEXTURE_MIN_FILTER,Ne[ue]),_.compareFunction&&(i.texParameteri(E,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(E,i.TEXTURE_COMPARE_FUNC,Ce[_.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===Lt||_.minFilter!==ih&&_.minFilter!==gi||_.type===Un&&e.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||n.get(_).__currentAnisotropy){let re=e.get("EXT_texture_filter_anisotropic");i.texParameterf(E,re.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,s.getMaxAnisotropy())),n.get(_).__currentAnisotropy=_.anisotropy}}}function ke(E,_){let U=!1;E.__webglInit===void 0&&(E.__webglInit=!0,_.addEventListener("dispose",L),D(_));let ue=_.source,re=g.get(ue);re===void 0&&(re={},g.set(ue,re));let k=le(_);if(k!==E.__cacheKey){re[k]===void 0&&(re[k]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,U=!0),re[k].usedTimes++;let j=re[E.__cacheKey];j!==void 0&&(re[E.__cacheKey].usedTimes--,j.usedTimes===0&&H(_)),E.__cacheKey=k,E.__webglTexture=re[k].texture}return U}function He(E,_,U){return Math.floor(Math.floor(E/U)/_)}function ft(E,_,U,ue){let k=E.updateRanges;if(k.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,_.width,_.height,U,ue,_.data);else{k.sort((Ee,P)=>Ee.start-P.start);let j=0;for(let Ee=1;Ee<k.length;Ee++){let P=k[j],ie=k[Ee],_e=P.start+P.count,ye=He(ie.start,_.width,4),Me=He(P.start,_.width,4);ie.start<=_e+1&&ye===Me&&He(ie.start+ie.count-1,_.width,4)===ye?P.count=Math.max(P.count,ie.start+ie.count-P.start):(++j,k[j]=ie)}k.length=j+1;let te=t.getParameter(i.UNPACK_ROW_LENGTH),W=t.getParameter(i.UNPACK_SKIP_PIXELS),xe=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,_.width);for(let Ee=0,P=k.length;Ee<P;Ee++){let ie=k[Ee],_e=Math.floor(ie.start/4),ye=Math.ceil(ie.count/4),Me=_e%_.width,be=Math.floor(_e/_.width),De=ye,me=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Me),t.pixelStorei(i.UNPACK_SKIP_ROWS,be),t.texSubImage2D(i.TEXTURE_2D,0,Me,be,De,me,U,ue,_.data)}E.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,te),t.pixelStorei(i.UNPACK_SKIP_PIXELS,W),t.pixelStorei(i.UNPACK_SKIP_ROWS,xe)}}function T(E,_,U){let ue=i.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(ue=i.TEXTURE_2D_ARRAY),_.isData3DTexture&&(ue=i.TEXTURE_3D);let re=ke(E,_),k=_.source;t.bindTexture(ue,E.__webglTexture,i.TEXTURE0+U);let j=n.get(k);if(k.version!==j.__version||re===!0){if(t.activeTexture(i.TEXTURE0+U),(typeof ImageBitmap<"u"&&_.image instanceof ImageBitmap)===!1){let me=lt.getPrimaries(lt.workingColorSpace),qe=_.colorSpace===Fi?null:lt.getPrimaries(_.colorSpace),pe=_.colorSpace===Fi||me===qe?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,pe)}t.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment);let W=S(_.image,!1,s.maxTextureSize);W=Q(_,W);let xe=r.convert(_.format,_.colorSpace),Ee=r.convert(_.type),P=M(_.internalFormat,xe,Ee,_.normalized,_.colorSpace,_.isVideoTexture);Fe(ue,_);let ie,_e=_.mipmaps,ye=_.isVideoTexture!==!0,Me=j.__version===void 0||re===!0,be=k.dataReady,De=w(_,W);if(_.isDepthTexture)P=h(_.format===xi,_.type),Me&&(ye?t.texStorage2D(i.TEXTURE_2D,1,P,W.width,W.height):t.texImage2D(i.TEXTURE_2D,0,P,W.width,W.height,0,xe,Ee,null));else if(_.isDataTexture)if(_e.length>0){ye&&Me&&t.texStorage2D(i.TEXTURE_2D,De,P,_e[0].width,_e[0].height);for(let me=0,qe=_e.length;me<qe;me++)ie=_e[me],ye?be&&t.texSubImage2D(i.TEXTURE_2D,me,0,0,ie.width,ie.height,xe,Ee,ie.data):t.texImage2D(i.TEXTURE_2D,me,P,ie.width,ie.height,0,xe,Ee,ie.data);_.generateMipmaps=!1}else ye?(Me&&t.texStorage2D(i.TEXTURE_2D,De,P,W.width,W.height),be&&ft(_,W,xe,Ee)):t.texImage2D(i.TEXTURE_2D,0,P,W.width,W.height,0,xe,Ee,W.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){ye&&Me&&t.texStorage3D(i.TEXTURE_2D_ARRAY,De,P,_e[0].width,_e[0].height,W.depth);for(let me=0,qe=_e.length;me<qe;me++)if(ie=_e[me],_.format!==Sn)if(xe!==null)if(ye){if(be)if(_.layerUpdates.size>0){let pe=Mh(ie.width,ie.height,_.format,_.type);for(let ve of _.layerUpdates){let Oe=ie.data.subarray(ve*pe/ie.data.BYTES_PER_ELEMENT,(ve+1)*pe/ie.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,me,0,0,ve,ie.width,ie.height,1,xe,Oe)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,me,0,0,0,ie.width,ie.height,W.depth,xe,ie.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,me,P,ie.width,ie.height,W.depth,0,ie.data,0,0);else Xe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ye?be&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,me,0,0,0,ie.width,ie.height,W.depth,xe,Ee,ie.data):t.texImage3D(i.TEXTURE_2D_ARRAY,me,P,ie.width,ie.height,W.depth,0,xe,Ee,ie.data);_.layerUpdates.size>0&&_.clearLayerUpdates()}else{ye&&Me&&t.texStorage2D(i.TEXTURE_2D,De,P,_e[0].width,_e[0].height);for(let me=0,qe=_e.length;me<qe;me++)ie=_e[me],_.format!==Sn?xe!==null?ye?be&&t.compressedTexSubImage2D(i.TEXTURE_2D,me,0,0,ie.width,ie.height,xe,ie.data):t.compressedTexImage2D(i.TEXTURE_2D,me,P,ie.width,ie.height,0,ie.data):Xe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ye?be&&t.texSubImage2D(i.TEXTURE_2D,me,0,0,ie.width,ie.height,xe,Ee,ie.data):t.texImage2D(i.TEXTURE_2D,me,P,ie.width,ie.height,0,xe,Ee,ie.data)}else if(_.isDataArrayTexture)if(ye){if(Me&&t.texStorage3D(i.TEXTURE_2D_ARRAY,De,P,W.width,W.height,W.depth),be)if(_.layerUpdates.size>0){let me=Mh(W.width,W.height,_.format,_.type);for(let qe of _.layerUpdates){let pe=W.data.subarray(qe*me/W.data.BYTES_PER_ELEMENT,(qe+1)*me/W.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,qe,W.width,W.height,1,xe,Ee,pe)}_.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,W.width,W.height,W.depth,xe,Ee,W.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,P,W.width,W.height,W.depth,0,xe,Ee,W.data);else if(_.isData3DTexture)ye?(Me&&t.texStorage3D(i.TEXTURE_3D,De,P,W.width,W.height,W.depth),be&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,W.width,W.height,W.depth,xe,Ee,W.data)):t.texImage3D(i.TEXTURE_3D,0,P,W.width,W.height,W.depth,0,xe,Ee,W.data);else if(_.isFramebufferTexture){if(Me)if(ye)t.texStorage2D(i.TEXTURE_2D,De,P,W.width,W.height);else{let me=W.width,qe=W.height;for(let pe=0;pe<De;pe++)t.texImage2D(i.TEXTURE_2D,pe,P,me,qe,0,xe,Ee,null),me>>=1,qe>>=1}}else if(_.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let me=i.canvas;if(me.getAttribute("content")!=="drawable"&&me.setAttribute("content","drawable"),W.hasAttribute("drawable")||W.setAttribute("drawable",""),W.parentNode!==me){me.appendChild(W),m.add(_),me.onpaint=Oe=>{let St=Oe.changedElements;for(let at of m)St.includes(at.image)&&(at.needsUpdate=!0)},me.requestPaint();return}let qe;try{qe=me.getElementImageDefaultSize(W)}catch(Oe){if(Oe.name!=="InvalidStateError")throw Oe;me.requestPaint();return}let pe=Math.ceil(qe.width),ve=Math.ceil(qe.height);if(pe===0||ve===0)return;(Me||E.__width!==pe||E.__height!==ve)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,pe,ve,0,i.RGBA,i.UNSIGNED_BYTE,null),E.__width=pe,E.__height=ve),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,W,{width:pe,height:ve}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(_e.length>0){if(ye&&Me){let me=ge(_e[0]);t.texStorage2D(i.TEXTURE_2D,De,P,me.width,me.height)}for(let me=0,qe=_e.length;me<qe;me++)ie=_e[me],ye?be&&t.texSubImage2D(i.TEXTURE_2D,me,0,0,xe,Ee,ie):t.texImage2D(i.TEXTURE_2D,me,P,xe,Ee,ie);_.generateMipmaps=!1}else if(ye){if(Me){let me=ge(W);t.texStorage2D(i.TEXTURE_2D,De,P,me.width,me.height)}be&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,xe,Ee,W)}else t.texImage2D(i.TEXTURE_2D,0,P,xe,Ee,W);C(_)&&_.mipmapsAutoUpdate===!0&&R(ue),j.__version=k.version,_.onUpdate&&_.onUpdate(_)}E.__version=_.version}function Ke(E,_,U){if(_.image.length!==6)return;let ue=ke(E,_),re=_.source;t.bindTexture(i.TEXTURE_CUBE_MAP,E.__webglTexture,i.TEXTURE0+U);let k=n.get(re);if(re.version!==k.__version||ue===!0){t.activeTexture(i.TEXTURE0+U);let j=lt.getPrimaries(lt.workingColorSpace),te=_.colorSpace===Fi?null:lt.getPrimaries(_.colorSpace),W=_.colorSpace===Fi||j===te?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,W);let xe=_.isCompressedTexture||_.image[0].isCompressedTexture,Ee=_.image[0]&&_.image[0].isDataTexture,P=[];for(let ve=0;ve<6;ve++)!xe&&!Ee?P[ve]=S(_.image[ve],!0,s.maxCubemapSize):P[ve]=Ee?_.image[ve].image:_.image[ve],P[ve]=Q(_,P[ve]);let ie=P[0],_e=r.convert(_.format,_.colorSpace),ye=r.convert(_.type),Me=M(_.internalFormat,_e,ye,_.normalized,_.colorSpace),be=_.isVideoTexture!==!0,De=k.__version===void 0||ue===!0,me=re.dataReady,qe=w(_,ie);Fe(i.TEXTURE_CUBE_MAP,_);let pe;if(_.isDepthTexture){if(Me=h(_.format===xi,_.type),De)if(be)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Me,ie.width,ie.height);else for(let ve=0;ve<6;ve++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,Me,ie.width,ie.height,0,_e,ye,null)}else if(xe){be&&De&&t.texStorage2D(i.TEXTURE_CUBE_MAP,qe,Me,ie.width,ie.height);for(let ve=0;ve<6;ve++){pe=P[ve].mipmaps;for(let Oe=0;Oe<pe.length;Oe++){let St=pe[Oe];_.format!==Sn?_e!==null?be?me&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Oe,0,0,St.width,St.height,_e,St.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Oe,Me,St.width,St.height,0,St.data):Xe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):be?me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Oe,0,0,St.width,St.height,_e,ye,St.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Oe,Me,St.width,St.height,0,_e,ye,St.data)}}}else{if(pe=_.mipmaps,be&&De){pe.length>0&&qe++;let ve=ge(P[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,qe,Me,ve.width,ve.height)}for(let ve=0;ve<6;ve++)if(Ee){be?me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,0,0,P[ve].width,P[ve].height,_e,ye,P[ve].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,Me,P[ve].width,P[ve].height,0,_e,ye,P[ve].data);for(let Oe=0;Oe<pe.length;Oe++){let at=pe[Oe].image[ve].image;be?me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Oe+1,0,0,at.width,at.height,_e,ye,at.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Oe+1,Me,at.width,at.height,0,_e,ye,at.data)}}else{be?me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,0,0,_e,ye,P[ve]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,Me,_e,ye,P[ve]);for(let Oe=0;Oe<pe.length;Oe++){let St=pe[Oe];be?me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Oe+1,0,0,_e,ye,St.image[ve]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Oe+1,Me,_e,ye,St.image[ve])}}}C(_)&&_.mipmapsAutoUpdate===!0&&R(i.TEXTURE_CUBE_MAP),k.__version=re.version,_.onUpdate&&_.onUpdate(_)}E.__version=_.version}function Ve(E,_,U,ue,re,k){let j=r.convert(U.format,U.colorSpace),te=r.convert(U.type),W=M(U.internalFormat,j,te,U.normalized,U.colorSpace),xe=n.get(_),Ee=n.get(U);if(Ee.__renderTarget=_,!xe.__hasExternalTextures){let P=Math.max(1,_.width>>k),ie=Math.max(1,_.height>>k);re===i.TEXTURE_3D||re===i.TEXTURE_2D_ARRAY?t.texImage3D(re,k,W,P,ie,_.depth,0,j,te,null):t.texImage2D(re,k,W,P,ie,0,j,te,null)}t.bindFramebuffer(i.FRAMEBUFFER,E),we(_)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ue,re,Ee.__webglTexture,0,mt(_)):(re===i.TEXTURE_2D||re>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&re<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ue,re,Ee.__webglTexture,k),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Rt(E,_,U){if(i.bindRenderbuffer(i.RENDERBUFFER,E),_.depthBuffer){let ue=_.depthTexture,re=ue&&ue.isDepthTexture?ue.type:null,k=h(_.stencilBuffer,re),j=_.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;we(_)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,mt(_),k,_.width,_.height):U?i.renderbufferStorageMultisample(i.RENDERBUFFER,mt(_),k,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,k,_.width,_.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,E)}else{let ue=_.textures;for(let re=0;re<ue.length;re++){let k=ue[re],j=r.convert(k.format,k.colorSpace),te=r.convert(k.type),W=M(k.internalFormat,j,te,k.normalized,k.colorSpace);we(_)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,mt(_),W,_.width,_.height):U?i.renderbufferStorageMultisample(i.RENDERBUFFER,mt(_),W,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,W,_.width,_.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function xt(E,_,U){let ue=_.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,E),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let re=n.get(_.depthTexture);re.__renderTarget=_;let k=ue?_.depthTexture.image[0]:_.depthTexture.image;(!re.__webglTexture||k.width!==_.width||k.height!==_.height)&&(k.width=_.width,k.height=_.height,_.depthTexture.needsUpdate=!0),ue?X(_.depthTexture,0):fe(_.depthTexture,0);let j=re.__webglTexture,te=mt(_),W=ue?i.TEXTURE_CUBE_MAP_POSITIVE_X+U:i.TEXTURE_2D,xe=_.depthTexture.format===xi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(_.depthTexture.format===hi)we(_)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,xe,W,j,0,te):i.framebufferTexture2D(i.FRAMEBUFFER,xe,W,j,0);else if(_.depthTexture.format===xi)we(_)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,xe,W,j,0,te):i.framebufferTexture2D(i.FRAMEBUFFER,xe,W,j,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Mt(E){let _=n.get(E),U=E.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==E.depthTexture){let ue=E.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),ue){let re=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,ue.removeEventListener("dispose",re)};ue.addEventListener("dispose",re),_.__depthDisposeCallback=re}_.__boundDepthTexture=ue}if(E.depthTexture&&!_.__autoAllocateDepthBuffer)if(U)for(let ue=0;ue<6;ue++)xt(_.__webglFramebuffer[ue],E,ue);else E.texture.mipmaps.length>0?xt(_.__webglFramebuffer[0],E,0):xt(_.__webglFramebuffer,E,0);else if(U){_.__webglDepthbuffer=[];for(let ue=0;ue<6;ue++)if(t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[ue]),_.__webglDepthbuffer[ue]===void 0)_.__webglDepthbuffer[ue]=i.createRenderbuffer(),Rt(_.__webglDepthbuffer[ue],E,!1);else{let re=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,k=_.__webglDepthbuffer[ue];i.bindRenderbuffer(i.RENDERBUFFER,k),i.framebufferRenderbuffer(i.FRAMEBUFFER,re,i.RENDERBUFFER,k)}}else if(E.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=i.createRenderbuffer(),Rt(_.__webglDepthbuffer,E,!1);else{let re=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,k=_.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,k),i.framebufferRenderbuffer(i.FRAMEBUFFER,re,i.RENDERBUFFER,k)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ge(E,_,U){let ue=n.get(E);_!==void 0&&Ve(ue.__webglFramebuffer,E,E.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),U!==void 0&&Mt(E)}function Pt(E){let _=E.texture,U=n.get(E),ue=n.get(_);E.addEventListener("dispose",O),D(E);let re=E.textures,k=E.isWebGLCubeRenderTarget===!0,j=re.length>1;if(j||(ue.__webglTexture===void 0&&(ue.__webglTexture=i.createTexture()),ue.__version=_.version,o.memory.textures++),k){U.__webglFramebuffer=[];for(let te=0;te<6;te++)if(_.mipmaps.length>0){U.__webglFramebuffer[te]=[];for(let W=0;W<_.mipmaps.length;W++)U.__webglFramebuffer[te][W]=i.createFramebuffer()}else U.__webglFramebuffer[te]=i.createFramebuffer()}else{if(_.mipmaps.length>0){U.__webglFramebuffer=[];for(let te=0;te<_.mipmaps.length;te++)U.__webglFramebuffer[te]=i.createFramebuffer()}else U.__webglFramebuffer=i.createFramebuffer();if(j)for(let te=0,W=re.length;te<W;te++){let xe=n.get(re[te]);xe.__webglTexture===void 0&&(xe.__webglTexture=i.createTexture(),o.memory.textures++)}if(E.samples>0&&we(E)===!1){U.__webglMultisampledFramebuffer=i.createFramebuffer(),U.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,U.__webglMultisampledFramebuffer);for(let te=0;te<re.length;te++){let W=re[te];U.__webglColorRenderbuffer[te]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,U.__webglColorRenderbuffer[te]);let xe=r.convert(W.format,W.colorSpace),Ee=r.convert(W.type),P=M(W.internalFormat,xe,Ee,W.normalized,W.colorSpace,E.isXRRenderTarget===!0),ie=mt(E);i.renderbufferStorageMultisample(i.RENDERBUFFER,ie,P,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+te,i.RENDERBUFFER,U.__webglColorRenderbuffer[te])}i.bindRenderbuffer(i.RENDERBUFFER,null),E.depthBuffer&&(U.__webglDepthRenderbuffer=i.createRenderbuffer(),Rt(U.__webglDepthRenderbuffer,E,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(k){t.bindTexture(i.TEXTURE_CUBE_MAP,ue.__webglTexture),Fe(i.TEXTURE_CUBE_MAP,_);for(let te=0;te<6;te++)if(_.mipmaps.length>0)for(let W=0;W<_.mipmaps.length;W++)Ve(U.__webglFramebuffer[te][W],E,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+te,W);else Ve(U.__webglFramebuffer[te],E,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+te,0);C(_)?R(i.TEXTURE_CUBE_MAP):_.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,_.mipmaps.length-1),t.unbindTexture()}else if(j){for(let te=0,W=re.length;te<W;te++){let xe=re[te],Ee=n.get(xe),P=i.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(P=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(P,Ee.__webglTexture),Fe(P,xe),Ve(U.__webglFramebuffer,E,xe,i.COLOR_ATTACHMENT0+te,P,0),C(xe)&&R(P)}t.unbindTexture()}else{let te=i.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(te=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(te,ue.__webglTexture),Fe(te,_),_.mipmaps.length>0)for(let W=0;W<_.mipmaps.length;W++)Ve(U.__webglFramebuffer[W],E,_,i.COLOR_ATTACHMENT0,te,W);else Ve(U.__webglFramebuffer,E,_,i.COLOR_ATTACHMENT0,te,0);C(_)?R(te):_.mipmaps.length>0&&i.texParameteri(te,i.TEXTURE_MAX_LEVEL,_.mipmaps.length-1),t.unbindTexture()}E.depthBuffer&&Mt(E)}function z(E){let _=E.textures;for(let U=0,ue=_.length;U<ue;U++){let re=_[U];if(C(re)&&re.mipmapsAutoUpdate===!0){let k=I(E),j=n.get(re).__webglTexture;t.bindTexture(k,j),R(k),t.unbindTexture()}}}let Jt=[];function _t(E){if(E.samples>0){if(we(E)===!1){let _=E.textures,U=E.width,ue=E.height,re=i.COLOR_BUFFER_BIT,k=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,j=n.get(E),te=_.length>1;if(te)for(let xe=0;xe<_.length;xe++)t.bindFramebuffer(i.FRAMEBUFFER,j.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,j.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+xe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,j.__webglMultisampledFramebuffer),E.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,j.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,j.__webglFramebuffer);for(let xe=0;xe<_.length;xe++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(re|=i.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(re|=i.STENCIL_BUFFER_BIT)),te){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,j.__webglColorRenderbuffer[xe]);let Ee=n.get(_[xe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ee,0)}i.blitFramebuffer(0,0,U,ue,0,0,U,ue,re,i.NEAREST),l===!0&&(Jt.length=0,Jt.push(i.COLOR_ATTACHMENT0+xe),E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&Jt.push(k),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Jt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),te)for(let xe=0;xe<_.length;xe++){t.bindFramebuffer(i.FRAMEBUFFER,j.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xe,i.RENDERBUFFER,j.__webglColorRenderbuffer[xe]);let Ee=n.get(_[xe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,j.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+xe,i.TEXTURE_2D,Ee,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,j.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&l){let _=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[_])}}}function mt(E){return Math.min(s.maxSamples,E.samples)}function we(E){let _=n.get(E);return E.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function At(E){let _=o.render.frame;p.get(E)!==_&&(p.set(E,_),E.update())}function Q(E,_){let U=E.colorSpace,ue=E.format,re=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||U!==ms&&U!==Fi&&(lt.getTransfer(U)===bt?(ue!==Sn||re!==Nn)&&Xe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):We("WebGLTextures: Unsupported texture color space:",U)),_}function ge(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(c.width=E.displayWidth,c.height=E.displayHeight):(c.width=E.width,c.height=E.height),c}this.allocateTextureUnit=Ue,this.resetTextureUnits=de,this.getTextureUnits=Se,this.setTextureUnits=Ie,this.setTexture2D=fe,this.setTexture2DArray=G,this.setTexture3D=se,this.setTextureCube=X,this.rebindTextures=Ge,this.setupRenderTarget=Pt,this.updateRenderTargetMipmap=z,this.updateMultisampleRenderTarget=_t,this.setupDepthRenderbuffer=Mt,this.setupFrameBufferTexture=Ve,this.useMultisampledRTT=we,this.dispose=q}function __(i,e){function t(n,s=Fi){let r,o=lt.getTransfer(s);if(n===Nn)return i.UNSIGNED_BYTE;if(n===Qa)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ja)return i.UNSIGNED_SHORT_5_5_5_1;if(n===oh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===ah)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===sh)return i.BYTE;if(n===rh)return i.SHORT;if(n===pr)return i.UNSIGNED_SHORT;if(n===Ka)return i.INT;if(n===Kn)return i.UNSIGNED_INT;if(n===Un)return i.FLOAT;if(n===Qn)return i.HALF_FLOAT;if(n===lh)return i.ALPHA;if(n===ch)return i.RGB;if(n===Sn)return i.RGBA;if(n===hi)return i.DEPTH_COMPONENT;if(n===xi)return i.DEPTH_STENCIL;if(n===el)return i.RED;if(n===tl)return i.RED_INTEGER;if(n===ns)return i.RG;if(n===nl)return i.RG_INTEGER;if(n===il)return i.RGBA_INTEGER;if(n===co||n===ho||n===uo||n===fo)if(o===bt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===co)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ho)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===uo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===fo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===co)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ho)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===uo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===fo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===sl||n===rl||n===ol||n===al)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===sl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===rl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ol)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===al)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ll||n===cl||n===hl||n===ul||n===dl||n===po||n===fl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ll||n===cl)return o===bt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===hl)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===ul)return r.COMPRESSED_R11_EAC;if(n===dl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===po)return r.COMPRESSED_RG11_EAC;if(n===fl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===pl||n===ml||n===gl||n===xl||n===_l||n===vl||n===yl||n===Ml||n===Sl||n===bl||n===wl||n===El||n===Tl||n===Al)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===pl)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ml)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===gl)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===xl)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===_l)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===vl)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===yl)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ml)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Sl)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===bl)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===wl)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===El)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Tl)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Al)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Rl||n===Cl||n===Il)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Rl)return o===bt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Cl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Il)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Pl||n===Ll||n===mo||n===Dl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Pl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ll)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===mo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Dl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===bs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var v_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,y_=`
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

}`,Fh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Qr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Zt({vertexShader:v_,fragmentShader:y_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new $e(new Mn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Oh=class extends ui{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,p=null,m=null,u=null,g=null,x=null,y=typeof XRWebGLBinding<"u",d=new Fh,f={},S=t.getContextAttributes(),C=null,R=null,I=[],M=[],h=new ht,w=null,D=null,A=new an;A.viewport=new Ft;let L=new an;L.viewport=new Ft;let O=[A,L],F=new Xa,V=null,q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(le){let fe=I[le];return fe===void 0&&(fe=new lr,I[le]=fe),fe.getTargetRaySpace()},this.getControllerGrip=function(le){let fe=I[le];return fe===void 0&&(fe=new lr,I[le]=fe),fe.getGripSpace()},this.getHand=function(le){let fe=I[le];return fe===void 0&&(fe=new lr,I[le]=fe),fe.getHandSpace()};function oe(le){let fe=M.indexOf(le.inputSource);if(fe===-1)return;let G=I[fe];G!==void 0&&(G.update(le.inputSource,le.frame,c||o),G.dispatchEvent({type:le.type,data:le.inputSource}))}function H(){s.removeEventListener("select",oe),s.removeEventListener("selectstart",oe),s.removeEventListener("selectend",oe),s.removeEventListener("squeeze",oe),s.removeEventListener("squeezestart",oe),s.removeEventListener("squeezeend",oe),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",ae);for(let le=0;le<I.length;le++){let fe=M[le];fe!==null&&(M[le]=null,I[le].disconnect(fe))}V=null,q=null,d.reset();for(let le in f)delete f[le];if(e.setRenderTarget(C),g=null,u=null,m=null,s=null,R=null,Ue.stop(),n.isPresenting=!1,e.setPixelRatio(w),e.setSize(h.width,h.height,!1),D!==null){let le=D.camera;le.fov=D.fov,le.zoom=D.zoom,le.updateProjectionMatrix(),D=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(le){r=le,n.isPresenting===!0&&Xe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(le){a=le,n.isPresenting===!0&&Xe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(le){c=le},this.getBaseLayer=function(){return u!==null?u:g},this.getBinding=function(){return m===null&&y&&(m=new XRWebGLBinding(s,t)),m},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(le){if(s=le,s!==null){if(C=e.getRenderTarget(),s.addEventListener("select",oe),s.addEventListener("selectstart",oe),s.addEventListener("selectend",oe),s.addEventListener("squeeze",oe),s.addEventListener("squeezestart",oe),s.addEventListener("squeezeend",oe),s.addEventListener("end",H),s.addEventListener("inputsourceschange",ae),S.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(h),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let G=null,se=null,X=null;S.depth&&(X=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,G=S.stencil?xi:hi,se=S.stencil?bs:Kn);let ce={colorFormat:t.RGBA8,depthFormat:X,scaleFactor:r};m=this.getBinding(),u=m.createProjectionLayer(ce),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),R=new yn(u.textureWidth,u.textureHeight,{format:Sn,type:Nn,depthTexture:new Ni(u.textureWidth,u.textureHeight,se,void 0,void 0,void 0,void 0,void 0,void 0,G),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let G={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};g=new XRWebGLLayer(s,t,G),s.updateRenderState({baseLayer:g}),e.setPixelRatio(1),e.setSize(g.framebufferWidth,g.framebufferHeight,!1),R=new yn(g.framebufferWidth,g.framebufferHeight,{format:Sn,type:Nn,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1,storeMultisampledDepthBuffer:g.ignoreDepthValues===!1,storeMultisampledStencilBuffer:g.ignoreDepthValues===!1})}R.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Ue.setContext(s),Ue.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return d.getDepthTexture()};function ae(le){for(let fe=0;fe<le.removed.length;fe++){let G=le.removed[fe],se=M.indexOf(G);se>=0&&(M[se]=null,I[se].disconnect(G))}for(let fe=0;fe<le.added.length;fe++){let G=le.added[fe],se=M.indexOf(G);if(se===-1){for(let ce=0;ce<I.length;ce++)if(ce>=M.length){M.push(G),se=ce;break}else if(M[ce]===null){M[ce]=G,se=ce;break}if(se===-1)break}let X=I[se];X&&X.connect(G)}}function Y(le,fe){fe===null?le.matrixWorld.copy(le.matrix):le.matrixWorld.multiplyMatrices(fe.matrixWorld,le.matrix),le.matrixWorldInverse.copy(le.matrixWorld).invert()}this.updateCamera=function(le){if(s===null)return;let fe=le.near,G=le.far;d.texture!==null&&(d.depthNear>0&&(fe=d.depthNear),d.depthFar>0&&(G=d.depthFar)),F.near=L.near=A.near=fe,F.far=L.far=A.far=G,(V!==F.near||q!==F.far)&&(s.updateRenderState({depthNear:F.near,depthFar:F.far}),V=F.near,q=F.far),F.layers.mask=le.layers.mask|6,A.layers.mask=F.layers.mask&-5,L.layers.mask=F.layers.mask&-3;let se=le.parent,X=F.cameras;Y(F,se);for(let ce=0;ce<X.length;ce++)Y(X[ce],se);F.projectionMatrix.copy(A.projectionMatrix),F.projectionMatrixInverse.copy(A.projectionMatrixInverse),D===null&&le.isPerspectiveCamera&&(D={camera:le,fov:le.fov,zoom:le.zoom}),de(le,F,se)};function de(le,fe,G){G===null?le.matrix.copy(fe.matrixWorld):(le.matrix.copy(G.matrixWorld),le.matrix.invert(),le.matrix.multiply(fe.matrixWorld)),le.matrix.decompose(le.position,le.quaternion,le.scale),le.updateMatrixWorld(!0),le.projectionMatrix.copy(fe.projectionMatrix),le.projectionMatrixInverse.copy(fe.projectionMatrixInverse),le.isPerspectiveCamera&&(le.fov=wa*2*Math.atan(1/le.projectionMatrix.elements[5]),le.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(u===null&&g===null))return l},this.setFoveation=function(le){l=le,u!==null&&(u.fixedFoveation=le),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=le)},this.hasDepthSensing=function(){return d.texture!==null},this.getDepthSensingMesh=function(){return d.getMesh(F)},this.getCameraTexture=function(le){return f[le]};let Se=null;function Ie(le,fe){if(p=fe.getViewerPose(c||o),x=fe,p!==null){let G=p.views;g!==null&&(e.setRenderTargetFramebuffer(R,g.framebuffer),e.setRenderTarget(R));let se=!1;G.length!==F.cameras.length&&(F.cameras.length=0,se=!0);for(let Ce=0;Ce<G.length;Ce++){let Fe=G[Ce],ke=null;if(g!==null)ke=g.getViewport(Fe);else{let ft=m.getViewSubImage(u,Fe);ke=ft.viewport,Ce===0&&(e.setRenderTargetTextures(R,ft.colorTexture,ft.depthStencilTexture),e.setRenderTarget(R))}let He=O[Ce];He===void 0&&(He=new an,He.layers.enable(Ce),He.viewport=new Ft,O[Ce]=He),He.matrix.fromArray(Fe.transform.matrix),He.matrix.decompose(He.position,He.quaternion,He.scale),He.projectionMatrix.fromArray(Fe.projectionMatrix),He.projectionMatrixInverse.copy(He.projectionMatrix).invert(),He.viewport.set(ke.x,ke.y,ke.width,ke.height),Ce===0&&(F.matrix.copy(He.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),se===!0&&F.cameras.push(He)}let X=s.enabledFeatures;if(X&&X.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){m=n.getBinding();let Ce=m.getDepthInformation(G[0]);Ce&&Ce.isValid&&Ce.texture&&d.init(Ce,s.renderState)}if(X&&X.includes("camera-access")&&y){e.state.unbindTexture(),m=n.getBinding();for(let Ce=0;Ce<G.length;Ce++){let Fe=G[Ce].camera;if(Fe){let ke=f[Fe];ke||(ke=new Qr,f[Fe]=ke);let He=m.getCameraImage(Fe);ke.sourceTexture=He}}}}for(let G=0;G<I.length;G++){let se=M[G],X=I[G];se!==null&&X!==void 0&&X.update(se,fe,c||o)}Se&&Se(le,fe),fe.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:fe}),x=null}let Ue=new Yd;Ue.setAnimationLoop(Ie),this.setAnimationLoop=function(le){Se=le},this.dispose=function(){}}},M_=new Et,sf=new Ze;sf.set(-1,0,0,0,1,0,0,0,1);function S_(i,e){function t(d,f){d.matrixAutoUpdate===!0&&d.updateMatrix(),f.value.copy(d.matrix)}function n(d,f){f.color.getRGB(d.fogColor.value,_h(i)),f.isFog?(d.fogNear.value=f.near,d.fogFar.value=f.far):f.isFogExp2&&(d.fogDensity.value=f.density)}function s(d,f,S,C,R){f.isNodeMaterial?f.uniformsNeedUpdate=!1:f.isMeshBasicMaterial?r(d,f):f.isMeshLambertMaterial?(r(d,f),f.envMap&&(d.envMapIntensity.value=f.envMapIntensity)):f.isMeshToonMaterial?(r(d,f),m(d,f)):f.isMeshPhongMaterial?(r(d,f),p(d,f),f.envMap&&(d.envMapIntensity.value=f.envMapIntensity)):f.isMeshStandardMaterial?(r(d,f),u(d,f),f.isMeshPhysicalMaterial&&g(d,f,R)):f.isMeshMatcapMaterial?(r(d,f),x(d,f)):f.isMeshDepthMaterial?r(d,f):f.isMeshDistanceMaterial?(r(d,f),y(d,f)):f.isMeshNormalMaterial?r(d,f):f.isLineBasicMaterial?(o(d,f),f.isLineDashedMaterial&&a(d,f)):f.isPointsMaterial?l(d,f,S,C):f.isSpriteMaterial?c(d,f):f.isShadowMaterial?(d.color.value.copy(f.color),d.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(d,f){d.opacity.value=f.opacity,f.color&&d.diffuse.value.copy(f.color),f.emissive&&d.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(d.map.value=f.map,t(f.map,d.mapTransform)),f.alphaMap&&(d.alphaMap.value=f.alphaMap,t(f.alphaMap,d.alphaMapTransform)),f.bumpMap&&(d.bumpMap.value=f.bumpMap,t(f.bumpMap,d.bumpMapTransform),d.bumpScale.value=f.bumpScale,f.side===cn&&(d.bumpScale.value*=-1)),f.normalMap&&(d.normalMap.value=f.normalMap,t(f.normalMap,d.normalMapTransform),d.normalScale.value.copy(f.normalScale),f.side===cn&&d.normalScale.value.negate()),f.displacementMap&&(d.displacementMap.value=f.displacementMap,t(f.displacementMap,d.displacementMapTransform),d.displacementScale.value=f.displacementScale,d.displacementBias.value=f.displacementBias),f.emissiveMap&&(d.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,d.emissiveMapTransform)),f.specularMap&&(d.specularMap.value=f.specularMap,t(f.specularMap,d.specularMapTransform)),f.alphaTest>0&&(d.alphaTest.value=f.alphaTest);let S=e.get(f),C=S.envMap,R=S.envMapRotation;C&&(d.envMap.value=C,d.envMapRotation.value.setFromMatrix4(M_.makeRotationFromEuler(R)).transpose(),C.isCubeTexture&&C.isRenderTargetTexture===!1&&d.envMapRotation.value.premultiply(sf),d.reflectivity.value=f.reflectivity,d.ior.value=f.ior,d.refractionRatio.value=f.refractionRatio),f.lightMap&&(d.lightMap.value=f.lightMap,d.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,d.lightMapTransform)),f.aoMap&&(d.aoMap.value=f.aoMap,d.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,d.aoMapTransform))}function o(d,f){d.diffuse.value.copy(f.color),d.opacity.value=f.opacity,f.map&&(d.map.value=f.map,t(f.map,d.mapTransform))}function a(d,f){d.dashSize.value=f.dashSize,d.totalSize.value=f.dashSize+f.gapSize,d.scale.value=f.scale}function l(d,f,S,C){d.diffuse.value.copy(f.color),d.opacity.value=f.opacity,d.size.value=f.size*S,d.scale.value=C*.5,f.map&&(d.map.value=f.map,t(f.map,d.uvTransform)),f.alphaMap&&(d.alphaMap.value=f.alphaMap,t(f.alphaMap,d.alphaMapTransform)),f.alphaTest>0&&(d.alphaTest.value=f.alphaTest)}function c(d,f){d.diffuse.value.copy(f.color),d.opacity.value=f.opacity,d.rotation.value=f.rotation,f.map&&(d.map.value=f.map,t(f.map,d.mapTransform)),f.alphaMap&&(d.alphaMap.value=f.alphaMap,t(f.alphaMap,d.alphaMapTransform)),f.alphaTest>0&&(d.alphaTest.value=f.alphaTest)}function p(d,f){d.specular.value.copy(f.specular),d.shininess.value=Math.max(f.shininess,1e-4)}function m(d,f){f.gradientMap&&(d.gradientMap.value=f.gradientMap)}function u(d,f){d.metalness.value=f.metalness,f.metalnessMap&&(d.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,d.metalnessMapTransform)),d.roughness.value=f.roughness,f.roughnessMap&&(d.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,d.roughnessMapTransform)),f.envMap&&(d.envMapIntensity.value=f.envMapIntensity)}function g(d,f,S){d.ior.value=f.ior,f.diffuseRoughness>0&&(d.diffuseRoughness.value=f.diffuseRoughness,f.diffuseRoughnessMap&&(d.diffuseRoughnessMap.value=f.diffuseRoughnessMap,t(f.diffuseRoughnessMap,d.diffuseRoughnessMapTransform))),f.sheen>0&&(d.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),d.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(d.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,d.sheenColorMapTransform)),f.sheenRoughnessMap&&(d.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,d.sheenRoughnessMapTransform))),f.clearcoat>0&&(d.clearcoat.value=f.clearcoat,d.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(d.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,d.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(d.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,d.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(d.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,d.clearcoatNormalMapTransform),d.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===cn&&d.clearcoatNormalScale.value.negate())),f.dispersion>0&&(d.dispersion.value=f.dispersion),f.retroreflectivity>0&&(d.retroreflectivity.value=f.retroreflectivity),f.iridescence>0&&(d.iridescence.value=f.iridescence,d.iridescenceIOR.value=f.iridescenceIOR,d.iridescenceThicknessMinimum.value=f.iridescenceThicknessMinimum,d.iridescenceThicknessMaximum.value=f.iridescenceThicknessMaximum,f.iridescenceMap&&(d.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,d.iridescenceMapTransform)),f.iridescenceThicknessMap&&(d.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,d.iridescenceThicknessMapTransform))),f.transmission>0&&(d.transmission.value=f.transmission,d.transmissionSamplerMap.value=S.texture,d.transmissionSamplerSize.value.set(S.width,S.height),f.transmissionMap&&(d.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,d.transmissionMapTransform)),d.thickness.value=f.thickness,f.thicknessMap&&(d.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,d.thicknessMapTransform)),d.attenuationDistance.value=f.attenuationDistance,d.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(d.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(d.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,d.anisotropyMapTransform))),d.specularIntensity.value=f.specularIntensity,d.specularColor.value.copy(f.specularColor),f.specularColorMap&&(d.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,d.specularColorMapTransform)),f.specularIntensityMap&&(d.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,d.specularIntensityMapTransform))}function x(d,f){f.matcap&&(d.matcap.value=f.matcap)}function y(d,f){let S=e.get(f).light;d.referencePosition.value.setFromMatrixPosition(S.matrixWorld),d.nearDistance.value=S.shadow.camera.near,d.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function b_(i,e,t,n){let s={},r={};function o(S,C){let R=C.program;n.uniformBlockBinding(S,R,s[S.id])}function a(S,C){let R=s[S.id];R===void 0&&(x(S),R=l(S),s[S.id]=R,S.addEventListener("dispose",d));let I=C.program;n.updateUBOMapping(S,I);let M=e.render.frame;r[S.id]!==M&&(c(S),r[S.id]=M)}function l(S){let C=i.createBuffer(),R=S.__size,I=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,C),i.bufferData(i.UNIFORM_BUFFER,R,I),i.bindBuffer(i.UNIFORM_BUFFER,null),C}function c(S){let C=s[S.id],R=S.uniforms,I=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,C);for(let M=0,h=R.length;M<h;M++){let w=R[M];if(Array.isArray(w))for(let D=0,A=w.length;D<A;D++)p(w[D],M,D,I);else p(w,M,0,I)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(S,C,R,I){if(u(S,C,R,I)===!0){let M=S.__offset,h=S.value;if(Array.isArray(h)){let w=0;for(let D=0;D<h.length;D++){let A=h[D],L=y(A,!0);m(A,S.__data,w),w+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else m(h,S.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,M,S.__data)}}function m(S,C,R){typeof S=="number"||typeof S=="boolean"?C[R]=S:S.isMatrix3?(C[R]=S.elements[0],C[R+1]=S.elements[1],C[R+2]=S.elements[2],C[R+3]=0,C[R+4]=S.elements[3],C[R+5]=S.elements[4],C[R+6]=S.elements[5],C[R+7]=0,C[R+8]=S.elements[6],C[R+9]=S.elements[7],C[R+10]=S.elements[8],C[R+11]=0):ArrayBuffer.isView(S)?C.set(S.subarray(0,C.length-R),R):S.toArray(C,R)}function u(S,C,R,I){let M=S.value,h=C+"_"+R;if(Array.isArray(M)){I[h]===void 0&&(I[h]=[]);let w=I[h],D=!1;for(let A=0;A<M.length;A++)g(M[A],w,A)===!0&&(D=!0);return D}return g(M,I,h)}function g(S,C,R){if(C[R]===void 0)return typeof S=="number"||typeof S=="boolean"?C[R]=S:ArrayBuffer.isView(S)?C[R]=S.slice():C[R]=S.clone(),!0;{let I=C[R];if(typeof S=="number"||typeof S=="boolean"){if(I!==S)return C[R]=S,!0}else{if(ArrayBuffer.isView(S))return!0;if(I.equals(S)===!1)return I.copy(S),!0}}return!1}function x(S){let C=S.uniforms,R=0,I=16;for(let h=0,w=C.length;h<w;h++){let D=Array.isArray(C[h])?C[h]:[C[h]];for(let A=0,L=D.length;A<L;A++){let O=D[A],F=Array.isArray(O.value)?O.value:[O.value],V=Array.isArray(C[h])||Array.isArray(O.value),q=R;for(let H=0,ae=F.length;H<ae;H++){let Y=F[H],de=y(Y,V),Se=R%I,Ie=Se%de.boundary,Ue=Se+Ie;R+=Ie,Ue!==0&&I-Ue<de.storage&&(R+=I-Ue),H===0&&(q=R),R+=de.storage}let oe=O.type==="int"?Int32Array:O.type==="uint"?Uint32Array:Float32Array;O.__data=new oe((R-q)/Float32Array.BYTES_PER_ELEMENT),O.__offset=q}}let M=R%I;return M>0&&(R+=I-M),S.__size=R,S.__cache={},this}function y(S,C){let R={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(R.boundary=4,R.storage=4):S.isVector2?(R.boundary=8,R.storage=8):S.isVector3||S.isColor?(R.boundary=16,R.storage=12):S.isVector4?(R.boundary=16,R.storage=16):S.isMatrix3?(R.boundary=16,R.storage=48):S.isMatrix4?(R.boundary=16,R.storage=64):S.isTexture?Xe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(S)?(R.boundary=16,R.storage=S.byteLength):Xe("WebGLRenderer: Unsupported uniform value type.",S),C===!0&&(R.boundary=16,R.storage=Math.ceil(R.storage/16)*16),R}function d(S){let C=S.target;C.removeEventListener("dispose",d),i.deleteBuffer(s[C.id]),delete s[C.id],delete r[C.id]}function f(){for(let S in s)i.deleteBuffer(s[S]);s={},r={}}return{bind:o,update:a,dispose:f}}var w_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),_i=null;function E_(){return _i===null&&(_i=new Jn(w_,16,16,ns,Qn),_i.name="DFG_LUT",_i.minFilter=Yt,_i.magFilter=Yt,_i.wrapS=li,_i.wrapT=li,_i.generateMipmaps=!1,_i.needsUpdate=!0),_i}var kl=class{constructor(e={}){let{canvas:t=_d(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:p="default",failIfMajorPerformanceCaveat:m=!1,reversedDepthBuffer:u=!1,outputBufferType:g=Nn}=e;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=n.getContextAttributes().alpha}else x=o;let y=g,d=new Set([il,nl,tl]),f=new Set([Nn,Kn,pr,bs,Qa,ja]),S=new Uint32Array(4),C=new Int32Array(4),R={textures:[],min:[],max:[],resolution:[],intensity:[]},I=null,M=null,h=[],w=[],D=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=mi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,L=!1,O=null,F=null,V=null,q=null;this._outputColorSpace=Ln;let oe=0,H=0,ae=null,Y=-1,de=null,Se=new Ft,Ie=new Ft,Ue=null,le=new gt(0),fe=0,G=t.width,se=t.height,X=1,ce=null,Ne=null,Ce=new Ft(0,0,G,se),Fe=new Ft(0,0,G,se),ke=!1,He=new ys,ft=new Ia,T=!1,Ke=!1,Ve=new Et,Rt=new K,xt=new Ft,Mt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ge=!1;function Pt(){return ae===null?X:1}let z=n;function Jt(b,B){return t.getContext(b,B)}let _t,mt,we,At,Q,ge,E,_,U,ue,re,k,j,te,W,xe,Ee,P,ie,_e,ye,Me,be;try{let b={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:p,failIfMajorPerformanceCaveat:m};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",qe,!1),t.addEventListener("webglcontextrestored",pe,!1),t.addEventListener("webglcontextcreationerror",ve,!1),z===null){let B="webgl2";if(z=Jt(B,b),z===null)throw Jt(B)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}De()}catch(b){throw t.removeEventListener("webglcontextlost",qe,!1),t.removeEventListener("webglcontextrestored",pe,!1),t.removeEventListener("webglcontextcreationerror",ve,!1),We("WebGLRenderer: "+b.message),b}function De(){_t=new Fg(z),_t.init(),ye=new __(z,_t),mt=new Eg(z,_t,e,ye),we=new g_(z,_t),mt.reversedDepthBuffer&&u&&we.buffers.depth.setReversed(!0),F=z.createFramebuffer(),V=z.createFramebuffer(),q=z.createFramebuffer(),At=new zg(z),Q=new n_,ge=new x_(z,_t,we,Q,mt,ye,At),E=new Ug(A),_=new Bp(z),Me=new bg(z,_),U=new Og(z,_,At,Me),ue=new Hg(z,U,_,Me,At),P=new kg(z,mt,ge),W=new Tg(Q),re=new t_(A,E,_t,mt,Me,W),k=new S_(A,Q),j=new s_,te=new h_(_t),Ee=new Sg(A,E,we,ue,x,l),xe=new m_(A,ue,mt),be=new b_(z,At,mt,we),ie=new wg(z,_t,At),_e=new Bg(z,_t,At),At.programs=re.programs,A.capabilities=mt,A.extensions=_t,A.properties=Q,A.renderLists=j,A.shadowMap=xe,A.state=we,A.info=At}y!==Nn&&(D=new Gg(y,t.width,t.height,a,s,r));let me=new Oh(A,z);this.xr=me,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let b=_t.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=_t.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return X},this.setPixelRatio=function(b){b===void 0||b===X||(X=b,this.setSize(G,se,!1))},this.getSize=function(b){return b.set(G,se)},this.setSize=function(b,B,ne=!0){if(me.isPresenting){Xe("WebGLRenderer: Can't change size while VR device is presenting.");return}G=b,se=B,t.width=Math.floor(b*X),t.height=Math.floor(B*X),ne===!0&&(t.style.width=b+"px",t.style.height=B+"px"),D!==null&&D.setSize(t.width,t.height),this.setViewport(0,0,b,B)},this.getDrawingBufferSize=function(b){return b.set(G*X,se*X).floor()},this.setDrawingBufferSize=function(b,B,ne){G=b,se=B,X=ne,t.width=Math.floor(b*ne),t.height=Math.floor(B*ne),D!==null&&D.setSize(t.width,t.height),this.setViewport(0,0,b,B)},this.setEffects=function(b){if(y===Nn){We("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(b){for(let B=0;B<b.length;B++)if(b[B].isOutputPass===!0){Xe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}D.setEffects(b||[])},this.getCurrentViewport=function(b){return b.copy(Se)},this.getViewport=function(b){return b.copy(Ce)},this.setViewport=function(b,B,ne,Z){b.isVector4?Ce.set(b.x,b.y,b.z,b.w):Ce.set(b,B,ne,Z),we.viewport(Se.copy(Ce).multiplyScalar(Pt()).round())},this.getScissor=function(b){return b.copy(Fe)},this.setScissor=function(b,B,ne,Z){b.isVector4?Fe.set(b.x,b.y,b.z,b.w):Fe.set(b,B,ne,Z),we.scissor(Ie.copy(Fe).multiplyScalar(Pt()).round())},this.getScissorTest=function(){return ke},this.setScissorTest=function(b){we.setScissorTest(ke=b)},this.setOpaqueSort=function(b){ce=b},this.setTransparentSort=function(b){Ne=b},this.getClearColor=function(b){return b.copy(Ee.getClearColor())},this.setClearColor=function(){Ee.setClearColor(...arguments)},this.getClearAlpha=function(){return Ee.getClearAlpha()},this.setClearAlpha=function(){Ee.setClearAlpha(...arguments)},this.clear=function(b=!0,B=!0,ne=!0){let Z=0;if(b){let v=!1;if(ae!==null){let N=ae.texture.format;v=d.has(N)}if(v){let N=ae.texture.type,$=f.has(N),J=Ee.getClearColor(),he=Ee.getClearAlpha(),Te=J.r,Re=J.g,Be=J.b;$?(S[0]=Te,S[1]=Re,S[2]=Be,S[3]=he,z.clearBufferuiv(z.COLOR,0,S)):(C[0]=Te,C[1]=Re,C[2]=Be,C[3]=he,z.clearBufferiv(z.COLOR,0,C))}else Z|=z.COLOR_BUFFER_BIT}B&&(Z|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ne&&(Z|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Z!==0&&z.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(b){b.setRenderer(this),O=b},this.dispose=function(){t.removeEventListener("webglcontextlost",qe,!1),t.removeEventListener("webglcontextrestored",pe,!1),t.removeEventListener("webglcontextcreationerror",ve,!1),D!==null&&D.dispose(),Ee.dispose(),j.dispose(),te.dispose(),ge.dispose(),Q.dispose(),E.dispose(),ue.dispose(),U.dispose(),Me.dispose(),be.dispose(),re.dispose(),me.dispose(),me.removeEventListener("sessionstart",Po),me.removeEventListener("sessionend",Vi),Ti.stop()};function qe(b){b.preventDefault(),gh("WebGLRenderer: Context Lost."),L=!0}function pe(){gh("WebGLRenderer: Context Restored."),L=!1;let b=At.autoReset,B=xe.enabled,ne=xe.autoUpdate,Z=xe.needsUpdate,v=xe.type;De(),At.autoReset=b,xe.enabled=B,xe.autoUpdate=ne,xe.needsUpdate=Z,xe.type=v}function ve(b){We("WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function Oe(b){let B=b.target;B.removeEventListener("dispose",Oe),St(B)}function St(b){at(b),Q.remove(b)}function at(b){let B=Q.get(b).programs;B!==void 0&&(B.forEach(function(ne){re.releaseProgram(ne)}),(b.isShaderMaterial||b.isNodeMaterial)&&re.releaseShaderCache(b))}this.renderBufferDirect=function(b,B,ne,Z,v,N){B===null&&(B=Mt);let $=v.isMesh&&v.matrixWorld.determinantAffine()<0,J=No(b,B,ne,Z,v);we.setMaterial(Z,$);let he=ne.index,Te=1;if(Z.wireframe===!0){if(he=U.getWireframeAttribute(ne),he===void 0)return;Te=2}let Re=ne.drawRange,Be=ne.attributes.position,Ae=Re.start*Te,ze=(Re.start+Re.count)*Te;N!==null&&(Ae=Math.max(Ae,N.start*Te),ze=Math.min(ze,(N.start+N.count)*Te)),he!==null?(Ae=Math.max(Ae,0),ze=Math.min(ze,he.count)):Be!=null&&(Ae=Math.max(Ae,0),ze=Math.min(ze,Be.count));let Qe=ze-Ae;if(Qe<0||Qe===1/0)return;Me.setup(v,Z,J,ne,he);let Ye,Je=ie;if(he!==null&&(Ye=_.get(he),Je=_e,Je.setIndex(Ye)),v.isMesh)Z.wireframe===!0?(we.setLineWidth(Z.wireframeLinewidth*Pt()),Je.setMode(z.LINES)):Je.setMode(z.TRIANGLES);else if(v.isLine){let Nt=Z.linewidth;Nt===void 0&&(Nt=1),we.setLineWidth(Nt*Pt()),v.isLineSegments?Je.setMode(z.LINES):v.isLineLoop?Je.setMode(z.LINE_LOOP):Je.setMode(z.LINE_STRIP)}else v.isPoints?Je.setMode(z.POINTS):v.isSprite&&Je.setMode(z.TRIANGLES);if(v.isBatchedMesh)if(_t.get("WEBGL_multi_draw"))Je.renderMultiDraw(v._multiDrawStarts,v._multiDrawCounts,v._multiDrawCount);else{let Nt=v._multiDrawStarts,Le=v._multiDrawCounts,Xt=v._multiDrawCount,it=he?_.get(he).bytesPerElement:1,_n=Q.get(Z).currentProgram.getUniforms();for(let en=0;en<Xt;en++)_n.setValue(z,"_gl_DrawID",en),Je.render(Nt[en]/it,Le[en])}else if(v.isInstancedMesh)Je.renderInstances(Ae,Qe,v.count);else if(ne.isInstancedBufferGeometry){let Nt=ne._maxInstanceCount!==void 0?ne._maxInstanceCount:1/0,Le=Math.min(ne.instanceCount,Nt);Je.renderInstances(Ae,Qe,Le)}else Je.render(Ae,Qe)};function Co(b,B,ne,Z){O!==null&&b.isNodeMaterial&&O.setObject(Z,b),T===!0&&W.setState(b,ne,!1),b.transparent===!0&&b.side===pi&&b.forceSinglePass===!1?(b.side=cn,b.needsUpdate=!0,Cn(b,B,Z),b.side=es,b.needsUpdate=!0,Cn(b,B,Z),b.side=pi):Cn(b,B,Z)}this.compile=function(b,B,ne=null){ne===null&&(ne=b),O!==null&&O.renderStart(b,B,ne),M=te.get(ne),M.init(B),w.push(M),ne.traverseVisible(function(v){v.isLight&&v.layers.test(B.layers)&&(M.pushLight(v),v.castShadow&&M.pushShadow(v))}),b!==ne&&b.traverseVisible(function(v){v.isLight&&v.layers.test(B.layers)&&(M.pushLight(v),v.castShadow&&M.pushShadow(v))}),M.setupLights(),O!==null&&O.updateLights(M.state.lightsArray),Ke=this.localClippingEnabled,T=W.init(this.clippingPlanes,Ke),T===!0&&W.setGlobalState(this.clippingPlanes,B),O!==null&&xe.render(M.state.shadowsArray,ne,B);let Z=new Set;return b.traverse(function(v){if(!(v.isMesh||v.isPoints||v.isLine||v.isSprite))return;let N=v.material;if(N)if(Array.isArray(N))for(let $=0;$<N.length;$++){let J=N[$];Co(J,ne,B,v),Z.add(J)}else Co(N,ne,B,v),Z.add(N)}),M=w.pop(),O!==null&&O.renderEnd(),Z},this.compileAsync=function(b,B,ne=null){let Z=this.compile(b,B,ne);return new Promise(v=>{function N(){if(Z.forEach(function($){let he=Q.get($).currentProgram;(he===void 0||he.isReady())&&Z.delete($)}),Z.size===0){v(b);return}setTimeout(N,10)}_t.get("KHR_parallel_shader_compile")!==null?N():setTimeout(N,10)})};let Cr=null;function Io(b){Cr&&Cr(b)}function Po(){Ti.stop()}function Vi(){Ti.start()}let Ti=new Yd;Ti.setAnimationLoop(Io),typeof self<"u"&&Ti.setContext(self),this.setAnimationLoop=function(b){Cr=b,me.setAnimationLoop(b),b===null?Ti.stop():Ti.start()},me.addEventListener("sessionstart",Po),me.addEventListener("sessionend",Vi),this.render=function(b,B){if(B!==void 0&&B.isCamera!==!0){We("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;O!==null&&O.renderStart(b,B);let ne=me.enabled===!0&&me.isPresenting===!0,Z=D!==null&&(ae===null||ne)&&D.begin(A,ae);if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),me.enabled===!0&&me.isPresenting===!0&&(D===null||D.isCompositing()===!1)&&(me.cameraAutoUpdate===!0&&me.updateCamera(B),B=me.getCamera()),b.isScene===!0&&b.onBeforeRender(A,b,B,ae),M=te.get(b,w.length),M.init(B),M.state.textureUnits=ge.getTextureUnits(),w.push(M),Ve.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),B.isArrayCamera?ft.setFromArrayCamera(B):He.setFromProjectionMatrix(Ve,kn,B.reversedDepth),Ke=this.localClippingEnabled,T=W.init(this.clippingPlanes,Ke),I=j.get(b,h.length),I.init(),h.push(I),this.info.render.frame++,me.enabled===!0&&me.isPresenting===!0){let $=A.xr.getDepthSensingMesh();$!==null&&si($,B,-1/0,A.sortObjects)}si(b,B,0,A.sortObjects),I.finish(),O!==null&&O.updateLights(M.state.lightsArray),A.sortObjects===!0&&I.sort(ce,Ne),Ge=me.enabled===!1||me.isPresenting===!1||me.hasDepthSensing()===!1,Ge&&Ee.addToRenderList(I,b),this.info.autoReset===!0&&this.info.reset(),T===!0&&W.beginShadows();let v=M.state.shadowsArray;if(xe.render(v,b,B),T===!0&&W.endShadows(),(Z&&D.hasRenderPass())===!1){let $=I.opaque,J=I.transmissive;if(M.setupLights(),B.isArrayCamera){let he=B.cameras;if(J.length>0)for(let Te=0,Re=he.length;Te<Re;Te++){let Be=he[Te];Lo($,J,b,Be)}Ge&&Ee.render(b);for(let Te=0,Re=he.length;Te<Re;Te++){let Be=he[Te];un(I,b,Be,Be.viewport)}}else J.length>0&&Lo($,J,b,B),Ge&&Ee.render(b),un(I,b,B)}ae!==null&&H===0&&(ge.updateMultisampleRenderTarget(ae),ge.updateRenderTargetMipmap(ae)),Z&&D.end(A),b.isScene===!0&&b.onAfterRender(A,b,B),Me.resetDefaultState(),Y=-1,de=null,w.pop(),w.length>0?(M=w[w.length-1],ge.setTextureUnits(M.state.textureUnits),T===!0&&W.setGlobalState(A.clippingPlanes,M.state.camera)):M=null,h.pop(),h.length>0?I=h[h.length-1]:I=null,O!==null&&O.renderEnd()};function si(b,B,ne,Z){if(b.visible===!1)return;if(b.layers.test(B.layers)){if(b.isGroup)ne=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(B);else if(b.isLight)M.pushLight(b),b.castShadow&&M.pushShadow(b);else if(b.isSprite){let $=B.isArrayCamera?ft:He;if(!b.frustumCulled||b.intersectsFrustum($)){Z&&xt.setFromMatrixPosition(b.matrixWorld).applyMatrix4(Ve);let J=ue.update(b),he=b.material;he.visible&&I.push(b,J,he,ne,xt.z,null,B)}}else if(b.isMesh||b.isLine||b.isPoints){let $=B.isArrayCamera?ft:He;if(!b.frustumCulled||b.intersectsFrustum($)){let J=ue.update(b),he=b.material;if(Z&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),xt.copy(b.boundingSphere.center)):(J.boundingSphere===null&&J.computeBoundingSphere(),xt.copy(J.boundingSphere.center)),xt.applyMatrix4(b.matrixWorld).applyMatrix4(Ve)),Array.isArray(he)){let Te=J.groups;for(let Re=0,Be=Te.length;Re<Be;Re++){let Ae=Te[Re],ze=he[Ae.materialIndex];ze&&ze.visible&&I.push(b,J,ze,ne,xt.z,Ae,B)}}else he.visible&&I.push(b,J,he,ne,xt.z,null,B)}}}let N=b.children;for(let $=0,J=N.length;$<J;$++)si(N[$],B,ne,Z)}function un(b,B,ne,Z){let{opaque:v,transmissive:N,transparent:$}=b;M.setupLightsView(ne),T===!0&&W.setGlobalState(A.clippingPlanes,ne),Z&&we.viewport(Se.copy(Z)),v.length>0&&Ai(v,B,ne),N.length>0&&Ai(N,B,ne),$.length>0&&Ai($,B,ne),we.buffers.depth.setTest(!0),we.buffers.depth.setMask(!0),we.buffers.color.setMask(!0),we.setPolygonOffset(!1)}function Lo(b,B,ne,Z){if((ne.isScene===!0?ne.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[Z.id]===void 0){let Ae=_t.has("EXT_color_buffer_half_float")||_t.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[Z.id]=new yn(1,1,{generateMipmaps:!0,type:Ae?Qn:Nn,minFilter:gi,samples:Math.max(4,mt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:lt.workingColorSpace})}let N=M.state.transmissionRenderTarget[Z.id],$=Z.viewport||Se;N.setSize($.z*A.transmissionResolutionScale,$.w*A.transmissionResolutionScale);let J=A.getRenderTarget(),he=A.getActiveCubeFace(),Te=A.getActiveMipmapLevel();A.setRenderTarget(N),A.getClearColor(le),fe=A.getClearAlpha(),fe<1&&A.setClearColor(16777215,.5),A.clear(),Ge&&Ee.render(ne);let Re=A.toneMapping;A.toneMapping=mi;let Be=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),M.setupLightsView(Z),T===!0&&W.setGlobalState(A.clippingPlanes,Z),Ai(b,ne,Z),ge.updateMultisampleRenderTarget(N),ge.updateRenderTargetMipmap(N),_t.has("WEBGL_multisampled_render_to_texture")===!1){let Ae=!1;for(let ze=0,Qe=B.length;ze<Qe;ze++){let Ye=B[ze],{object:Je,geometry:Nt,material:Le,group:Xt}=Ye;if(Le.side===pi&&Je.layers.test(Z.layers)){let it=Le.side;Le.side=cn,Le.needsUpdate=!0,Ir(Je,ne,Z,Nt,Le,Xt),Le.side=it,Le.needsUpdate=!0,Ae=!0}}Ae===!0&&(ge.updateMultisampleRenderTarget(N),ge.updateRenderTargetMipmap(N))}A.setRenderTarget(J,he,Te),A.setClearColor(le,fe),Be!==void 0&&(Z.viewport=Be),A.toneMapping=Re}function Ai(b,B,ne){let Z=B.isScene===!0?B.overrideMaterial:null;for(let v=0,N=b.length;v<N;v++){let $=b[v],{object:J,geometry:he,group:Te}=$,Re=$.material;Re.allowOverride===!0&&Z!==null&&(Re=Z),J.layers.test(ne.layers)&&Ir(J,B,ne,he,Re,Te)}}function Ir(b,B,ne,Z,v,N){O!==null&&v.isNodeMaterial&&O.setObject(b,v),b.onBeforeRender(A,B,ne,Z,v,N),b.modelViewMatrix.multiplyMatrices(ne.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),v.onBeforeRender(A,B,ne,Z,b,N),v.transparent===!0&&v.side===pi&&v.forceSinglePass===!1?(v.side=cn,v.needsUpdate=!0,A.renderBufferDirect(ne,B,Z,v,b,N),v.side=es,v.needsUpdate=!0,A.renderBufferDirect(ne,B,Z,v,b,N),v.side=pi):A.renderBufferDirect(ne,B,Z,v,b,N),b.onAfterRender(A,B,ne,Z,v,N)}function Pr(b){let B=0;for(let ne of b)ne.texture!==null&&B++;return B}function Cn(b,B,ne){B.isScene!==!0&&(B=Mt);let Z=Q.get(b),v=M.state.lights,N=M.state.shadowsArray,$=v.state.version,J=re.getParameters(b,v.state,N,B,ne,M.state.lightProbeGridArray),he=re.getProgramCacheKey(J),Te=Z.programs;Z.environment=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?B.environment:null,Z.fog=B.fog;let Re=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap;Z.envMap=E.get(b.envMap||Z.environment,Re),Z.envMapRotation=Z.environment!==null&&b.envMap===null?B.environmentRotation:b.envMapRotation,Te===void 0&&(b.addEventListener("dispose",Oe),Te=new Map,Z.programs=Te,Z.programVariants=new Map);let Be=Te.get(he);if(Be!==void 0){if(Z.currentProgram===Be&&Z.lightsStateVersion===$)return Do(b,J),Be}else J.uniforms=re.getUniforms(b),O!==null&&b.isNodeMaterial&&O.build(b,ne,J),b.onBeforeCompile(J,A),Be=re.acquireProgram(J,he),Te.set(he,Be),Z.uniforms=J.uniforms;let Ae=Z.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Ae.clippingPlanes=W.uniform),Do(b,J),Z.needsLights=Lr(b),Z.lightsStateVersion=$,Z.needsLights&&(Ae.ambientLightColor.value=v.state.ambient,Ae.sunLights.value=v.state.sun,Ae.sunLightShadows.value=v.state.sunShadow,Ae.directionalLights.value=v.state.directional,Ae.directionalLightShadows.value=v.state.directionalShadow,Ae.spotLights.value=v.state.spot,Ae.spotLightShadows.value=v.state.spotShadow,Ae.rectAreaLights.value=v.state.rectArea,Ae.ltc_1.value=v.state.rectAreaLTC1,Ae.ltc_2.value=v.state.rectAreaLTC2,Ae.pointLights.value=v.state.point,Ae.pointLightShadows.value=v.state.pointShadow,Ae.hemisphereLights.value=v.state.hemi,Ae.sunShadowMatrix.value=v.state.sunShadowMatrix,Ae.sunShadowCascade.value=v.state.sunShadowCascade,Ae.directionalShadowMatrix.value=v.state.directionalShadowMatrix,Ae.spotLightMatrix.value=v.state.spotLightMatrix,Ae.spotLightMap.value=v.state.spotLightMap,Ae.pointShadowMatrix.value=v.state.pointShadowMatrix),Z.numLightProbeGrids=Pr(M.state.lightProbeGridArray),Z.currentProgram=Be,Z.uniformsList=null,Be}function Gi(b,B,ne,Z,v){let N=Q.get(b),$=N.currentProgram.id+","+Z+","+v,J=N.programVariants.get($);return J===void 0?(J=Cn(b,B,ne),N.programVariants.set($,J)):(N.currentProgram=J,N.uniformsList=null,N.outputColorSpace=Z,N.toneMapping=v),J}function zs(b){if(b.uniformsList===null){let B=b.currentProgram.getUniforms();b.uniformsList=mr.seqWithValue(B.seq,b.uniforms)}return b.uniformsList}function Do(b,B){let ne=Q.get(b);ne.outputColorSpace=B.outputColorSpace,ne.batching=B.batching,ne.batchingColor=B.batchingColor,ne.instancing=B.instancing,ne.instancingColor=B.instancingColor,ne.instancingMorph=B.instancingMorph,ne.skinning=B.skinning,ne.morphTargets=B.morphTargets,ne.morphNormals=B.morphNormals,ne.morphColors=B.morphColors,ne.morphTargetsCount=B.morphTargetsCount,ne.numClippingPlanes=B.numClippingPlanes,ne.numIntersection=B.numClipIntersection,ne.vertexAlphas=B.vertexAlphas,ne.vertexTangents=B.vertexTangents,ne.toneMapping=B.toneMapping}function No(b,B,ne,Z,v){B.isScene!==!0&&(B=Mt),ge.resetTextureUnits();let N=B.fog,$=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial?B.environment:null,J=ae===null?A.outputColorSpace:ae.isXRRenderTarget===!0?ae.texture.colorSpace:lt.workingColorSpace,he=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial&&!Z.envMap||Z.isMeshPhongMaterial&&!Z.envMap,Te=E.get(Z.envMap||$,he),Re=Z.vertexColors===!0&&!!ne.attributes.color&&ne.attributes.color.itemSize===4,Be=!!ne.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),Ae=!!ne.morphAttributes.position,ze=!!ne.morphAttributes.normal,Qe=!!ne.morphAttributes.color,Ye=mi;Z.toneMapped&&(ae===null||ae.isXRRenderTarget===!0)&&(Ye=A.toneMapping);let Je=ne.morphAttributes.position||ne.morphAttributes.normal||ne.morphAttributes.color,Nt=Je!==void 0?Je.length:0,Le=Q.get(Z),Xt=M.state.lights;if(T===!0&&(Ke===!0||b!==de)){let wt=b===de&&Z.id===Y;W.setState(Z,b,wt)}let it=!1,_n=!1;Z.version===Le.__version?Le.needsLights&&Le.lightsStateVersion!==Xt.state.version||v.isBatchedMesh&&Le.batching===!1||!v.isBatchedMesh&&Le.batching===!0||v.isBatchedMesh&&Le.batchingColor===!0&&v._colorsTexture===null||v.isBatchedMesh&&Le.batchingColor===!1&&v._colorsTexture!==null||v.isInstancedMesh&&Le.instancing===!1||!v.isInstancedMesh&&Le.instancing===!0||v.isSkinnedMesh&&Le.skinning===!1||!v.isSkinnedMesh&&Le.skinning===!0||v.isInstancedMesh&&Le.instancingColor===!0&&v.instanceColor===null||v.isInstancedMesh&&Le.instancingColor===!1&&v.instanceColor!==null||v.isInstancedMesh&&Le.instancingMorph===!0&&v.morphTexture===null||v.isInstancedMesh&&Le.instancingMorph===!1&&v.morphTexture!==null||Le.envMap!==Te||Z.fog===!0&&Le.fog!==N||Le.numClippingPlanes!==void 0&&(Le.numClippingPlanes!==W.numPlanes||Le.numIntersection!==W.numIntersection)||Le.vertexAlphas!==Re||Le.vertexTangents!==Be||Le.morphTargets!==Ae||Le.morphNormals!==ze||Le.morphColors!==Qe||Le.morphTargetsCount!==Nt||Le.numLightProbeGrids!==Pr(M.state.lightProbeGridArray)?it=!0:(Le.outputColorSpace!==J||Le.toneMapping!==Ye)&&(_n=!0):(it=!0,Le.__version=Z.version);let en=Le.currentProgram;(it===!0||_n===!0)&&(en=_n===!0?Gi(Z,B,v,J,Ye):Cn(Z,B,v),O&&Z.isNodeMaterial&&O.onUpdateProgram(Z,en,Le));let ls=!1,On=!1,Ct=!1,st=en.getUniforms(),qt=Le.uniforms;if(we.useProgram(en.program)&&(ls=!0,On=!0,Ct=!0),Z.id!==Y&&(Y=Z.id,On=!0),ls||de!==b){we.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),st.setValue(z,"projectionMatrix",b.projectionMatrix),st.setValue(z,"viewMatrix",b.matrixWorldInverse);let Ht=st.map.cameraPosition;Ht!==void 0&&Ht.setValue(z,Rt.setFromMatrixPosition(b.matrixWorld)),mt.logarithmicDepthBuffer&&st.setValue(z,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&st.setValue(z,"isOrthographic",b.isOrthographicCamera===!0),de!==b&&(de=b,On=!0,Ct=!0)}if(Le.needsLights&&(Xt.state.sunShadowMap.length>0&&st.setValue(z,"sunShadowMap",Xt.state.sunShadowMap,ge),Xt.state.directionalShadowMap.length>0&&st.setValue(z,"directionalShadowMap",Xt.state.directionalShadowMap,ge),Xt.state.spotShadowMap.length>0&&st.setValue(z,"spotShadowMap",Xt.state.spotShadowMap,ge),Xt.state.pointShadowMap.length>0&&st.setValue(z,"pointShadowMap",Xt.state.pointShadowMap,ge)),v.isSkinnedMesh){st.setOptional(z,v,"bindMatrix"),st.setOptional(z,v,"bindMatrixInverse");let wt=v.skeleton;wt&&(wt.boneTexture===null&&wt.computeBoneTexture(),st.setValue(z,"boneTexture",wt.boneTexture,ge))}v.isBatchedMesh&&(st.setOptional(z,v,"batchingTexture"),st.setValue(z,"batchingTexture",v._matricesTexture,ge),st.setOptional(z,v,"batchingIdTexture"),st.setValue(z,"batchingIdTexture",v._indirectTexture,ge),st.setOptional(z,v,"batchingColorTexture"),v._colorsTexture!==null&&st.setValue(z,"batchingColorTexture",v._colorsTexture,ge));let En=ne.morphAttributes;if((En.position!==void 0||En.normal!==void 0||En.color!==void 0)&&P.update(v,ne,en),(On||Le.receiveShadow!==v.receiveShadow)&&(Le.receiveShadow=v.receiveShadow,st.setValue(z,"receiveShadow",v.receiveShadow)),(Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial)&&Z.envMap===null&&B.environment!==null&&(qt.envMapIntensity.value=B.environmentIntensity),qt.dfgLUT!==void 0&&(qt.dfgLUT.value=E_()),On){if(st.setValue(z,"toneMappingExposure",A.toneMappingExposure),Le.needsLights&&ks(qt,Ct),N&&Z.fog===!0&&k.refreshFogUniforms(qt,N),k.refreshMaterialUniforms(qt,Z,X,se,M.state.transmissionRenderTarget[b.id]),Le.needsLights&&Le.numLightProbeGrids>0){let wt=R,Ht=0;for(let Bn of M.state.lightProbeGridArray)Bn.texture!==null&&(wt.textures[Ht]=Bn.texture,wt.min[Ht]=Bn.boundingBox.min,wt.max[Ht]=Bn.boundingBox.max,wt.resolution[Ht]=Bn.resolution,wt.intensity[Ht]=Bn.intensity,Ht++);for(let Bn in wt)wt[Bn].length=Ht;qt.probesSH.value=wt.textures,qt.probesMin.value=wt.min,qt.probesMax.value=wt.max,qt.probesResolution.value=wt.resolution,qt.probesIntensity.value=wt.intensity}mr.upload(z,zs(Le),qt,ge)}if(Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(mr.upload(z,zs(Le),qt,ge),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&st.setValue(z,"center",v.center),st.setValue(z,"modelViewMatrix",v.modelViewMatrix),st.setValue(z,"normalMatrix",v.normalMatrix),st.setValue(z,"modelMatrix",v.matrixWorld),Z.uniformsGroups!==void 0){let wt=Z.uniformsGroups;for(let Ht=0,Bn=wt.length;Ht<Bn;Ht++){let ri=wt[Ht];be.update(ri,en),be.bind(ri,en)}}return en}function ks(b,B){b.ambientLightColor.needsUpdate=B,b.sunLights.needsUpdate=B,b.sunLightShadows.needsUpdate=B,b.directionalLights.needsUpdate=B,b.directionalLightShadows.needsUpdate=B,b.pointLights.needsUpdate=B,b.pointLightShadows.needsUpdate=B,b.spotLights.needsUpdate=B,b.spotLightShadows.needsUpdate=B,b.rectAreaLights.needsUpdate=B,b.hemisphereLights.needsUpdate=B}function Lr(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return oe},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return ae},this.setRenderTargetTextures=function(b,B,ne){let Z=Q.get(b);Z.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,Z.__autoAllocateDepthBuffer===!1&&(Z.__useRenderToTexture=!1),Q.get(b.texture).__webglTexture=B,Q.get(b.depthTexture).__webglTexture=Z.__autoAllocateDepthBuffer?void 0:ne,Z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,B){let ne=Q.get(b);ne.__webglFramebuffer=B,ne.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(b,B=0,ne=0){ae=b,oe=B,H=ne;let Z=null,v=!1,N=!1;if(b){let J=Q.get(b);if(J.__useDefaultFramebuffer!==void 0){we.bindFramebuffer(z.FRAMEBUFFER,J.__webglFramebuffer),Se.copy(b.viewport),Ie.copy(b.scissor),Ue=b.scissorTest,we.viewport(Se),we.scissor(Ie),we.setScissorTest(Ue),Y=-1;return}else if(J.__webglFramebuffer===void 0)ge.setupRenderTarget(b);else if(J.__hasExternalTextures)ge.rebindTextures(b,Q.get(b.texture).__webglTexture,Q.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let Re=b.depthTexture;if(J.__boundDepthTexture!==Re){if(Re!==null&&Q.has(Re)&&(b.width!==Re.image.width||b.height!==Re.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ge.setupDepthRenderbuffer(b)}}let he=b.texture;(he.isData3DTexture||he.isDataArrayTexture||he.isCompressedArrayTexture)&&(N=!0);let Te=Q.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Te[B])?Z=Te[B][ne]:Z=Te[B],v=!0):b.samples>0&&ge.useMultisampledRTT(b)===!1?Z=Q.get(b).__webglMultisampledFramebuffer:Array.isArray(Te)?Z=Te[ne]:Z=Te,Se.copy(b.viewport),Ie.copy(b.scissor),Ue=b.scissorTest}else Se.copy(Ce).multiplyScalar(X).round(),Ie.copy(Fe).multiplyScalar(X).round(),Ue=ke;if(ne!==0&&(Z=F),we.bindFramebuffer(z.FRAMEBUFFER,Z)&&we.drawBuffers(b,Z),we.viewport(Se),we.scissor(Ie),we.setScissorTest(Ue),v){let J=Q.get(b.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+B,J.__webglTexture,ne)}else if(N){let J=B;for(let he=0;he<b.textures.length;he++){let Te=Q.get(b.textures[he]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+he,Te.__webglTexture,ne,J)}}else if(b!==null&&ne!==0){let J=Q.get(b.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,J.__webglTexture,ne)}Y=-1};function Dr(b){let B=Q.get(b);return(B.__readFormat!==b.format||B.__readType!==b.type)&&(B.__readFormat=b.format,B.__readType=b.type,B.__formatReadable=mt.textureFormatReadable(b.format),B.__typeReadable=mt.textureTypeReadable(b.type)),B}this.readRenderTargetPixels=function(b,B,ne,Z,v,N,$,J=0){if(!(b&&b.isWebGLRenderTarget)){We("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let he=Q.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&$!==void 0&&(he=he[$]),Array.isArray(he)&&(he=he[0]),he){let Te=we.getBoundFramebuffer(z.READ_FRAMEBUFFER);we.bindFramebuffer(z.READ_FRAMEBUFFER,he);try{let Re=b.textures[J],Be=Re.format,Ae=Re.type;b.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+J);let ze=Dr(Re);if(ze.__formatReadable===!1){We("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ze.__typeReadable===!1){We("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=b.width-Z&&ne>=0&&ne<=b.height-v&&z.readPixels(B,ne,Z,v,ye.convert(Be),ye.convert(Ae),N)}finally{we.bindFramebuffer(z.READ_FRAMEBUFFER,Te)}}},this.readRenderTargetPixelsAsync=async function(b,B,ne,Z,v,N,$,J=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let he=Q.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&$!==void 0&&(he=he[$]),Array.isArray(he)&&(he=he[0]),he)if(B>=0&&B<=b.width-Z&&ne>=0&&ne<=b.height-v){let Te=we.getBoundFramebuffer(z.READ_FRAMEBUFFER);we.bindFramebuffer(z.READ_FRAMEBUFFER,he);let Re=b.textures[J],Be=Re.format,Ae=Re.type;b.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+J);let ze=Dr(Re);if(ze.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ze.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Qe=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,Qe),z.bufferData(z.PIXEL_PACK_BUFFER,N.byteLength,z.STREAM_READ),z.readPixels(B,ne,Z,v,ye.convert(Be),ye.convert(Ae),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),we.bindFramebuffer(z.READ_FRAMEBUFFER,Te);let Ye=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await yd(z,Ye,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,Qe),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,N),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(Qe),z.deleteSync(Ye),N}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,B=null,ne=0){let Z=Math.pow(2,-ne),v=Math.floor(b.image.width*Z),N=Math.floor(b.image.height*Z),$=B!==null?B.x:0,J=B!==null?B.y:0;ge.setTexture2D(b,0),we.activeTexture(z.TEXTURE0),z.copyTexSubImage2D(z.TEXTURE_2D,ne,0,0,$,J,v,N),we.unbindTexture()},this.copyTextureToTexture=function(b,B,ne=null,Z=null,v=0,N=0){let $,J,he,Te,Re,Be,Ae,ze,Qe,Ye=b.isCompressedTexture?b.mipmaps[N]:b.image;if(ne!==null)$=ne.max.x-ne.min.x,J=ne.max.y-ne.min.y,he=ne.isBox3?ne.max.z-ne.min.z:1,Te=ne.min.x,Re=ne.min.y,Be=ne.isBox3?ne.min.z:0;else{let st=Math.pow(2,-v);$=Math.floor(b.width*st),J=Math.floor(b.height*st),b.isDataArrayTexture?he=Ye.depth:b.isData3DTexture?he=Math.floor(Ye.depth*st):he=1,Te=0,Re=0,Be=0}Z!==null?(Ae=Z.x,ze=Z.y,Qe=Z.z):(Ae=0,ze=0,Qe=0);let Je=ye.convert(B.format),Nt=ye.convert(B.type),Le;B.isData3DTexture?(ge.setTexture3D(B,0),Le=z.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(ge.setTexture2DArray(B,0),Le=z.TEXTURE_2D_ARRAY):(ge.setTexture2D(B,0),Le=z.TEXTURE_2D),we.activeTexture(z.TEXTURE0),we.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,B.flipY),we.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),we.pixelStorei(z.UNPACK_ALIGNMENT,B.unpackAlignment);let Xt=we.getParameter(z.UNPACK_ROW_LENGTH),it=we.getParameter(z.UNPACK_IMAGE_HEIGHT),_n=we.getParameter(z.UNPACK_SKIP_PIXELS),en=we.getParameter(z.UNPACK_SKIP_ROWS),ls=we.getParameter(z.UNPACK_SKIP_IMAGES);we.pixelStorei(z.UNPACK_ROW_LENGTH,Ye.width),we.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Ye.height),we.pixelStorei(z.UNPACK_SKIP_PIXELS,Te),we.pixelStorei(z.UNPACK_SKIP_ROWS,Re),we.pixelStorei(z.UNPACK_SKIP_IMAGES,Be);let On=b.isDataArrayTexture||b.isData3DTexture,Ct=B.isDataArrayTexture||B.isData3DTexture;if(b.isDepthTexture){let st=Q.get(b),qt=Q.get(B),En=Q.get(st.__renderTarget),wt=Q.get(qt.__renderTarget);we.bindFramebuffer(z.READ_FRAMEBUFFER,En.__webglFramebuffer),we.bindFramebuffer(z.DRAW_FRAMEBUFFER,wt.__webglFramebuffer);for(let Ht=0;Ht<he;Ht++)On&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Q.get(b).__webglTexture,v,Be+Ht),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Q.get(B).__webglTexture,N,Qe+Ht)),z.blitFramebuffer(Te,Re,Te+$,Re+J,Ae,ze,Ae+$,ze+J,z.DEPTH_BUFFER_BIT,z.NEAREST);we.bindFramebuffer(z.READ_FRAMEBUFFER,null),we.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(v!==0||b.isRenderTargetTexture||Q.has(b)){let st=Q.get(b),qt=Q.get(B);we.bindFramebuffer(z.READ_FRAMEBUFFER,V),we.bindFramebuffer(z.DRAW_FRAMEBUFFER,q);for(let En=0;En<he;En++)On?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,st.__webglTexture,v,Be+En):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,st.__webglTexture,v),Ct?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,qt.__webglTexture,N,Qe+En):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,qt.__webglTexture,N),v!==0?z.blitFramebuffer(Te,Re,Te+$,Re+J,Ae,ze,Ae+$,ze+J,z.COLOR_BUFFER_BIT,z.NEAREST):Ct?z.copyTexSubImage3D(Le,N,Ae,ze,Qe+En,Te,Re,$,J):z.copyTexSubImage2D(Le,N,Ae,ze,Te,Re,$,J);we.bindFramebuffer(z.READ_FRAMEBUFFER,null),we.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else Ct?b.isDataTexture||b.isData3DTexture?z.texSubImage3D(Le,N,Ae,ze,Qe,$,J,he,Je,Nt,Ye.data):B.isCompressedArrayTexture?z.compressedTexSubImage3D(Le,N,Ae,ze,Qe,Ye.width,Ye.height,he,Je,Ye.data):z.texSubImage3D(Le,N,Ae,ze,Qe,$,J,he,Je,Nt,Ye):b.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,N,Ae,ze,$,J,Je,Nt,Ye.data):b.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,N,Ae,ze,Ye.width,Ye.height,Je,Ye.data):z.texSubImage2D(z.TEXTURE_2D,N,Ae,ze,$,J,Je,Nt,Ye);we.pixelStorei(z.UNPACK_ROW_LENGTH,Xt),we.pixelStorei(z.UNPACK_IMAGE_HEIGHT,it),we.pixelStorei(z.UNPACK_SKIP_PIXELS,_n),we.pixelStorei(z.UNPACK_SKIP_ROWS,en),we.pixelStorei(z.UNPACK_SKIP_IMAGES,ls),N===0&&B.generateMipmaps===!0&&B.mipmapsAutoUpdate===!0&&z.generateMipmap(Le),we.unbindTexture()},this.initRenderTarget=function(b){Q.get(b).__webglFramebuffer===void 0&&ge.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?ge.setTextureCube(b,0):b.isData3DTexture?ge.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?ge.setTexture2DArray(b,0):ge.setTexture2D(b,0),we.unbindTexture()},this.resetState=function(){oe=0,H=0,ae=null,we.reset(),Me.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return kn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=lt._getDrawingBufferColorSpace(e),t.unpackColorSpace=lt._getUnpackColorSpace()}};var bn=[.6101936608636911,.7086119932610606,.3543059966305303],rf=[[-.93,.52,-1.78],[.93,.52,-1.78],[-.93,.52,1.28],[.93,.52,1.28]],Bh=[-.42,1.06,1.3],Oi={ute:5.2,gum1:11,gum2:11,gum3:8,spinifex:1.7,rock1:1.9,rock2:1.9,mound:3.4,dune:14},zh={dinoRight:12,dinoLeft:12,stall:6,chest:4},of=[2.073639537722758,-2.073639537722758],af={dino:[0,.44,.2],pack:[0,.74,.2],cape:[0,.96,.17],roo:[0,.42,.18],cat:[0,.42,.2],shark:[0,.52,.18]},is={teal:"#189a93",alloy:"#c3c3d2",dark:"#2f2a48",tyre:"#37303a",hub:"#e9e4ec",red:"#ea2a20",cream:"#f6ecdd",seat:"#8a5a3c",shirt:"#dd2f26",navy:"#2c2f5c",skin:"#f3b48e",cheek:"#ee8a76",hair:"#5d3520",hat:"#a96a35",band:"#4a2c1c",yellow:"#f4bd1e",gold:"#f7bb1c",goldDeep:"#d98f0c",black:"#1d1820",bark:"#f0dcc0",barkPink:"#d9a583",leaf:"#7f9f4c",leafCool:"#8aa86a",dino:"#6fae45",dinoDark:"#4b8f3a",dinoBelly:"#a9cf6d",shark:"#74808f",wood:"#9a5a2c",woodDark:"#7c4522",pink:"#f27fb2",purple:"#9b6bd3",blue:"#4b9be0",tongue:"#ec7f8c",spin:"#cdb552",spinTip:"#e6d58a",rock:"#efb888",rockRed:"#cf6a43",mound:"#c9592f",hill:"#e0704a",hillFar:"#df7f58",hillPale:"#ec8d5e",sand:"#ff9d5c",sandDeep:"#f58c4e",cloud:"#fbe0cc",orange:"#f58a1f",cape:"#ff9a1c",tray:"#c3c3d1",suitWhite:"#eceef3",steel:"#b4bece",steelDark:"#8490a6",hero:"#7b4fc6",heroTrim:"#ffb21e",roo:"#b87a45",rooLight:"#eccb9c",cowHat:"#d8a05a",felt:"#c39d72",plait:"#5a3a26",vest:"#7a4526",denim:"#4a78b8",fire:"#e2a52a",fireBand:"#f1f4d8",helmet:"#df3324",robe:"#5546b4",cat:"#f486b8",catTrim:"#a472dc",sharkSkin:"#75869a",sharkBelly:"#eaf0f5",spike:"#f7c52c",pirate:"#342c44",stripe:"#d8342c",boot:"#5b3a24",cuff:"#8a5a34",skirt:"#f58cc0",shoe:"#8e63cf",tie:"#ff6fae",sock:"#fbf3e4",leather:"#6b4128",kerchief:"#d93a2c",panel:"#8d98ab",button:"#3d8fe0"};var Gl=i=>{let e=[1,3,5].map(t=>parseInt(i.slice(t,t+2),16)/255);return new K(e[0]*e[0],e[1]*e[1],e[2]*e[2])};var T_=new K(Math.sin(1.08),.1,-Math.cos(1.08)).normalize(),Hh="#f2b067",pt={uL:{value:new K(...bn)},uSunDir:{value:T_},uSunC:{value:new K(1.12,.9,.66)},uSkyC:{value:new K(.4,.42,.56)},uGndC:{value:new K(.46,.24,.16)},uRimC:{value:new K(1,.55,.22)},uFogC:{value:Gl(Hh)},uTex:{value:null},uDent:{value:null},uBend:{value:0},uSoft:{value:null},uTime:{value:0},uStorm:{value:0},uFlash:{value:0},uShade:{value:1},uWet:{value:0}};function lf(){let e=new Uint8Array(262144),t=[[8,.55],[21,.3],[47,.15]],n=new Float32Array(4096),s=7;for(let l=0;l<4096;l++)s=s*16807%2147483647,n[l]=s/2147483647;let r=(l,c,p)=>n[l*57+c*911+p*1733+l*c%13*71&4095],o=new Float32Array(256*256*4);for(let[l,c]of t)for(let p=0;p<256;p++){let m=p/256*l,u=Math.floor(m),g=(u+1)%l,x=m-u;x=x*x*(3-2*x);for(let y=0;y<256;y++){let d=y/256*l,f=Math.floor(d),S=(f+1)%l,C=d-f;C=C*C*(3-2*C);for(let R=0;R<4;R++){let I=r(f,u,R+l),M=r(S,u,R+l),h=r(f,g,R+l),w=r(S,g,R+l),D=I+(M-I)*C;o[(p*256+y)*4+R]+=c*(D+(h+(w-h)*C-D)*x)}}}for(let l=0;l<o.length;l++)e[l]=Math.max(0,Math.min(255,o[l]*255));let a=new Jn(e,256,256,Sn);return a.wrapS=a.wrapT=$i,a.magFilter=Yt,a.minFilter=gi,a.generateMipmaps=!0,a.anisotropy=2,a.needsUpdate=!0,a}var kh=i=>i<0?0:i>1?1:i*i*(3-2*i);function cf(){let t=new Float32Array(262144),n=new Float32Array(512*512),s=new Uint8Array(512*512*4),r=11,o=()=>(r=r*16807%2147483647)/2147483647,a=(y,d,f)=>{let S=Float32Array.from({length:d*d},o);for(let C=0;C<512;C++){let R=C/512*d,I=R|0,M=(I+1)%d,h=R-I;h=h*h*(3-2*h);for(let w=0;w<512;w++){let D=w/512*d,A=D|0,L=(A+1)%d,O=D-A;O=O*O*(3-2*O);let F=S[I*d+A],V=S[I*d+L],q=S[M*d+A],oe=S[M*d+L],H=F+(V-F)*O;y[C*512+w]+=f*(H+(q+(oe-q)*O-H)*h-.5)}}};a(n,5,.75),a(n,13,.45),a(t,7,9),a(t,19,2.2);let l=Array.from({length:6},()=>o()*9);for(let y=0;y<120;y++){let d=o()*6.283,f=Math.cos(d),S=Math.sin(d),C=y%9===2,R=C?48+o()*30:24+o()*30,I=C?19+o()*9:R*(.6+o()*.3),M=Math.floor(o()*512),h=Math.floor(o()*512),w=2.3+o()*2.4,D=(o()-.5)*2.6,A=o()*9,L=y%11===3,O=Math.ceil(R*1.35),F=t[h*512+M];for(let V=-O;V<=O;V++)for(let q=-O;q<=O;q++){let oe=(q*f+V*S)/R,H=(V*f-q*S)/I,ae=1+.1*Math.sin(Math.atan2(H,oe)*2+A)+.06*Math.sin(Math.atan2(H,oe)*3+A*2),Y=Math.sqrt(oe*oe+H*H)/ae;if(Y>1.34)continue;let de=(h+V&511)*512+(M+q&511),Se=kh((1.12-Y)/.62)*.82,Ie=Math.exp(-(Y-1.06)*(Y-1.06)*26);t[de]+=(F-w*(1-Y*Y*.8)+D*oe-t[de])*Se+.42*Ie,L&&Y<.7&&(t[de]+=.17*kh((.7-Y)/.4)*Math.sin(V*1.15+5*Math.exp(-q*q/160)+Math.sin(q*.2+l[y%6])*1.4)*kh(.5+.7*Math.sin(q*.31+A)+.6*Math.sin(V*.23+A*2)))}}for(let y=0;y<16;y++){let d=o()*512,f=o()*512,S=o()*6.283,C=(o()-.5)*.12,R=7+o()*16;for(let I=0;I<R;I++){S+=C,d+=Math.cos(S),f+=Math.sin(S);let M=Math.sin((I+.5)/R*Math.PI);for(let h=-4;h<=4;h++)for(let w=-4;w<=4;w++){let D=Math.round(d)+w-d,A=Math.round(f)+h-f,L=D*D+A*A;t[(Math.round(f)+h&511)*512+(Math.round(d)+w&511)]-=.16*M*Math.exp(-L/2.6)}}}a(t,59,.4),a(t,101,.16);let c=y=>y/(1+Math.abs(y)*1.7),p=y=>Math.max(0,Math.min(255,Math.round(y*255)));for(let y=0;y<512;y++)for(let d=0;d<512;d++){let f=y*512+d,S=t[y*512+(d+1&511)]-t[y*512+(d-1&511)],C=t[(y+1&511)*512+d]-t[(y-1&511)*512+d];s[f*4]=p(.5+c(S*.44)),s[f*4+1]=p(.5+c(C*.44)),s[f*4+2]=p(.55+t[f]*.045),s[f*4+3]=p(.5+n[f])}let m=new Jn(s,512,512,Sn);m.wrapS=m.wrapT=$i,m.magFilter=Yt,m.minFilter=gi,m.generateMipmaps=!0,m.anisotropy=2,m.needsUpdate=!0;let u=512/4,g=new Uint8Array(u*u*4);for(let y=0;y<u;y++)for(let d=0;d<u;d++)for(let f=0;f<4;f++){let S=0;for(let C=-2;C<6;C++)for(let R=-2;R<6;R++)S+=s[((y*4+C&511)*512+(d*4+R&511))*4+f];g[(y*u+d)*4+f]=Math.round(S/64)}let x=new Jn(g,u,u,Sn);return x.wrapS=x.wrapT=$i,x.magFilter=x.minFilter=Yt,x.needsUpdate=!0,pt.uSoft.value=x,m}var hf=25,Vh=36e-5,uf=(i,e,t)=>Vh*Math.max(0,Math.hypot(i-t.x,e-t.z)-hf)**2,Wl=`uniform float uBend; vec3 bend(vec3 w) { float d = max(distance(w.xz, cameraPosition.xz) - ${hf}.0, 0.0); w.y -= uBend * d * d; return w; }`,A_=`
attribute vec4 nrm; attribute vec4 col;
uniform vec3 uTint; uniform float uFreq, uHaze, uTime, uStorm;
invariant gl_Position; // so pieces drawn in different ways still meet exactly, with no pinholes between them
centroid varying vec3 vN; centroid varying vec3 vC; centroid varying vec3 vS; varying vec3 vV; varying vec2 vUv;
#ifdef ROUND
varying vec3 vO; varying vec3 vM;
#endif
#ifdef NECK
uniform vec3 uP[4];
#endif
${Wl}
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
    float fog = uHaze + 0.22 * uStorm;
  #else
    float fog = smoothstep(60.0, 260.0, length(vV)) * (0.10 + 0.34 * uStorm); // hardly any haze: clay keeps its colour however far away it is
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
}`,R_=`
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
}`;function ut({tint:i=[1,1,1],lump:e=.5,freq:t=.62,glow:n=0,ground:s=!1,water:r=!1,neck:o=null,paint:a=!1,round:l=a,backdrop:c=!1,up:p=!1,haze:m=.3,tracks:u=!1,foam:g=!1}={}){let x=new Zt({vertexShader:A_,fragmentShader:R_,defines:{},uniforms:{...pt,uTint:{value:new K(...i)},uLump:{value:e},uFreq:{value:t},uGlow:{value:n},uHaze:{value:m}}});return(s||r)&&(x.defines.GROUND=1),r&&(x.defines.WATER=1),o&&(x.defines.NECK=1,x.uniforms.uP={value:o}),a&&(x.defines.PAINT=1,x.uniforms.uKind={value:0}),l&&(x.defines.ROUND=1),c&&(x.defines.BACKDROP=1),p&&(x.defines.UP=1),u&&(x.defines.TRACKS=1),g&&(x.defines.FOAM=1),x}function jn(i,e=.62){return new Zt({blending:Ya,blendSrc:oo,blendDst:$a,blendSrcAlpha:oo,blendDstAlpha:Za,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3,uniforms:{map:{value:i},k:{value:e},uShade:pt.uShade,uBend:pt.uBend},vertexShader:`varying vec3 vT; ${Wl} void main(){ mat4 m = modelMatrix;
      #ifdef USE_INSTANCING
        m = m * instanceMatrix;
      #endif
      vec4 w = m * vec4(position,1.0); float edge = sqrt(max(cameraPosition.y, 1.0) / max(uBend, 1e-5) + 625.0); vT = vec3(uv, 1.0 - smoothstep(0.7, 0.97, length(cameraPosition.xz - w.xz) / edge)); w.xyz = bend(w.xyz); gl_Position = projectionMatrix * viewMatrix * w; }`,fragmentShader:"uniform sampler2D map; uniform float k, uShade; varying vec3 vT; void main(){ gl_FragColor = vec4(mix(vec3(1.0), vec3(0.36, 0.15, 0.27), texture2D(map, vT.xy).r * k * uShade * vT.z), 1.0); }"})}function df(){let i=new $e(new eo(1,48,18,0,Math.PI*2,0,Math.PI*.53),new Zt({side:cn,depthWrite:!1,uniforms:{uSoft:pt.uSoft,uSunDir:pt.uSunDir,uFogC:pt.uFogC,uStorm:pt.uStorm,uFlash:pt.uFlash},vertexShader:`varying vec3 vD; varying vec2 vT; void main(){ vD = position; float across = atan(position.x, abs(position.z) + 1e-4); vT = vec2(across * 0.55 + position.y * 0.5, position.y * 1.35 + 0.42); // mirrored behind you, so there's no join
      vec4 p = projectionMatrix * mat4(mat3(viewMatrix)) * vec4(position, 1.0); gl_Position = p.xyww; }`,fragmentShader:`varying vec3 vD; varying vec2 vT; uniform vec3 uSunDir, uFogC; uniform float uStorm, uFlash; uniform sampler2D uSoft;
      void main(){
        vec3 d = vD; vec4 t = texture2D(uSoft, vT);
        float y = max(d.y + (t.a - 0.5) * 0.026 + (t.z - 0.55) * 0.012, 0.0);
        vec3 c = mix(vec3(0.957,0.694,0.396), vec3(0.892,0.700,0.462), smoothstep(0.0, 0.07, y));
        c = mix(c, vec3(0.725,0.690,0.625), smoothstep(0.05, 0.14, y));
        c = mix(c, vec3(0.440,0.655,0.735), smoothstep(0.115, 0.215, y));
        c = mix(c, vec3(0.285,0.615,0.755), smoothstep(0.20, 0.40, y));
        float s = 0.5 + 0.5 * dot(d, uSunDir); s *= s; s *= s * s; c = mix(c, vec3(1.0, 0.885, 0.63), s * (1.0 - 0.62 * smoothstep(0.02, 0.55, y))); // no sun, just a warm glow painted on the side the light comes from
        c = mix(c, mix(sqrt(uFogC), vec3(0.36, 0.39, 0.49), smoothstep(0.0, 0.30, y)), uStorm * 0.94) + uFlash * vec3(0.20, 0.19, 0.24); // clouds over; lightning glows softly
        c *= 1.0 + dot(vec2(0.5) - t.xy, vec2(-0.5, 0.86)) * 0.11 + (t.z - 0.55) * 0.05;
        gl_FragColor = vec4(c, 1.0);
      }`}));return i.frustumCulled=!1,i.renderOrder=-10,i}function Gh(i){let e=new Uint32Array(i,0,1)[0],t=JSON.parse(new TextDecoder().decode(new Uint8Array(i,4,e))),n=4+e,s={};for(let r in t){let o=t[r],a=new Int16Array(i,n+o.p,o.n*4),l=new Float32Array(o.n*3),c=o.s/32767;for(let p=0;p<o.n;p++)l[p*3]=a[p*4]*c,l[p*3+1]=a[p*4+1]*c,l[p*3+2]=a[p*4+2]*c;s[r]={n:o.n,pos:l,nrm:new Int8Array(i,n+o.r,o.n*4),col:new Uint8Array(i,n+o.c,o.n*4),idx:new Uint16Array(i,n+o.i,o.t)}}return s}function Vt(i){let e=new on;return e.setAttribute("position",new Gt(i.pos,3)),e.setAttribute("nrm",new Gt(i.nrm,4,!0)),e.setAttribute("col",new Gt(i.col,4,!0)),e.setIndex(new Gt(i.idx,1)),e.computeBoundingSphere(),e}function yi(i){let e=0,t=0;for(let o of i)e+=o.m.n,t+=o.m.idx.length;let n={n:e,pos:new Float32Array(e*3),nrm:new Int8Array(e*4),col:new Uint8Array(e*4),idx:e>65535?new Uint32Array(t):new Uint16Array(t)},s=0,r=0;for(let{m:o,x:a=0,y:l=0,z:c=0,s:p=1,r:m=0,tint:u=1}of i){let g=Math.cos(m)*p,x=Math.sin(m)*p,y=Math.cos(m),d=Math.sin(m);for(let f=0;f<o.n;f++){let S=s+f,C=o.pos[f*3],R=o.pos[f*3+2],I=o.nrm[f*4],M=o.nrm[f*4+2];n.pos[S*3]=C*g+R*x+a,n.pos[S*3+1]=o.pos[f*3+1]*p+l,n.pos[S*3+2]=R*g-C*x+c,n.nrm[S*4]=I*y+M*d,n.nrm[S*4+1]=o.nrm[f*4+1],n.nrm[S*4+2]=M*y-I*d,n.nrm[S*4+3]=o.nrm[f*4+3];for(let h=0;h<3;h++)n.col[S*4+h]=Math.min(255,o.col[f*4+h]*u);n.col[S*4+3]=o.col[f*4+3]}for(let f=0;f<o.idx.length;f++)n.idx[r+f]=o.idx[f]+s;s+=o.n,r+=o.idx.length}return n}var yt=480,jt=60,Dt=4.7,An=450,mf=8,Mo=205,Yl=275,Yh=160,ff=(i,e)=>(i=(i%yt+yt)%yt,Math.abs(i-An)<17||Math.abs(i-Mo)<17&&Math.abs(e)<24||Math.abs(i-Yl)<14&&e>2&&e<15||Math.abs(i-Yh)<14&&Math.abs(e)<9),Bi=Math.PI*2/yt,Ot=i=>15*Math.sin(Bi*i)+6*Math.sin(3*Bi*i+1),Ts=i=>15*Bi*Math.cos(Bi*i)+18*Bi*Math.cos(3*Bi*i+1),yo=i=>()=>(i=i*16807%2147483647,i/2147483647),Zh=(i,e)=>.22*Math.sin(Bi*17*i+e)+.14*Math.sin(Bi*41*i+e*2.3)+.075*Math.sin(Bi*97*i+e*5.1),Vn=i=>[1,3,5].map(e=>parseInt(i.slice(e,e+2),16)),Tn=Vn("#ff9d5c"),wn=Vn("#c45f40"),Xl=Vn("#ad4f36"),ql=Vn("#db7a50");function C_(i,e){let t=[[-75,0,0,Tn],[-52,0,0,Tn],[-32,0,0,Tn],[-14,0,0,Tn],[-Dt-.16,0,.15,Tn,1],[-Dt-.03,.02,1.1,Tn,1],[-Dt,.05,1.5,ql,1],[-Dt+.14,.13,.55,ql,1],[-Dt+.36,.15,-.1,wn,1],[-Dt+.68,.07,-.32,wn,1],[-Dt+1.15,0,-.04,wn,1],[-1.62,.02,.1,wn],[-1.42,.02,-.55,wn,0,.3],[-1.28,0,-.2,Xl,0,1],[-.68,0,.2,Xl,0,1],[-.54,.02,.55,wn,0,.3],[-.34,.02,-.1,wn],[.34,.02,.1,wn],[.54,.02,-.55,wn,0,.3],[.68,0,-.2,Xl,0,1],[1.28,0,.2,Xl,0,1],[1.42,.02,.55,wn,0,.3],[1.62,.02,-.1,wn],[Dt-1.15,0,.04,wn,2],[Dt-.68,.07,.32,wn,2],[Dt-.36,.15,.1,wn,2],[Dt-.14,.13,-.55,ql,2],[Dt,.05,-1.5,ql,2],[Dt+.03,.02,-1.1,Tn,2],[Dt+.16,0,-.15,Tn,2],[14,0,0,Tn],[32,0,0,Tn],[52,0,0,Tn],[75,0,0,Tn]],n=(e+1)*t.length,s=new Float32Array(n*3),r=new Int8Array(n*4),o=new Uint8Array(n*4),a=[],l=0;for(let c=0;c<=e;c++)for(let p=0;p<t.length;p++,l++){let m=i*jt+c/e*jt,[u,g,x,y,d,f=0]=t[p],S=Math.min(1,Math.max(0,(Math.abs((m%yt+yt)%yt-An)-9.6)/3)),C=g*S,R=x*S;s.set([Ot(m)+u+(d?Zh(m,d):0),C,-c/e*jt],l*3);let I=Math.hypot(R,1);if(r.set([-R/I*127,127/I,0,127-32*f],l*4),o.set([y[0],y[1],y[2],255],l*4),c<e&&p<t.length-1){let M=l,h=l+t.length;a.push(M,M+1,h,h,M+1,h+1)}}return{n,pos:s,nrm:r,col:o,idx:new Uint16Array(a)}}var Wh=i=>An+6*Math.sin(i*.03)*Math.min(1,Math.abs(i)/14),Xh=i=>mf+1.4*Math.sin(i*.06+1)*Math.min(1,Math.abs(i)/10);function I_(i){let e=[230,185,145,115,92,75,60,52,45,39,34,29,25,21,18,15,12.5,10,8,6,Dt+.01,Dt,3,1.5],t=[...e.map(d=>-d),0,...e.slice().reverse()],n=Vn("#c98350"),s=Vn("#9c4a30"),r=Vn("#3f9fd8"),o=Vn("#2f86c6"),a=Wh,l=Xh,c=[],p=[],m=[],u=[],g=(d,f,S,C,R)=>{let I=Math.abs(f)<Dt+.1&&Math.abs(f)>Dt-.1;c.push(Ot(d)+f+(I?Zh(d,f<0?1:2):0),S,-(d-420));let M=Math.hypot(1,C);p.push(0,127/M,C/M*127,127),m.push(...R,255)},x=d=>{let f=c.length/3;d.forEach((S,C)=>t.forEach((R,I)=>{if(S(R),C&&I){let M=f+C*t.length+I,h=M-t.length,w=c[M*3+2]<c[h*3+2];u.push(...w?[h-1,h,M-1,h,M,M-1]:[h-1,M-1,h,h,M-1,M])}}))},y=d=>Math.abs(d)<=Dt;if(i)x([-1,-.6,0,.6,1].map(d=>f=>g(a(f)+d*(l(f)-.1),f,.075,0,Math.abs(d)===1?r:o)));else for(let d of[-1,1])x([[3.6,-.03,0],[2.2,.1,-.1],[1.1,.2,0],[.3,.13,.35],[-.5,-.06,.3]].map(([f,S,C],R)=>I=>g(a(I)+d*(l(I)+f),I,S<0?S:S*(y(I)?.45:1),C*d*(y(I)?.5:1),y(I)?R>2?s:wn:R>2?n:Tn)));return{n:c.length/3,pos:new Float32Array(c),nrm:new Int8Array(p),col:new Uint8Array(m),idx:new Uint16Array(u)}}function qh(i,e,t,n,s,r){let o=(t+1)*n,a={n:o,pos:new Float32Array(o*3),nrm:new Int8Array(o*4),col:new Uint8Array(o*4),idx:new Uint16Array(t*(n-1)*6)},l=Vn(s),c=Vn(r),p=(m,u)=>{let g=Math.min(1,Math.max(0,m/t)),x=i(g),y=i(Math.min(1,g+.01)),d=i(Math.max(0,g-.01)),f=y[0]-d[0],S=y[1]-d[1],C=Math.hypot(f,S)||1,R=-.25+u/(n-1)*(Math.PI+.5),I=e(g,R);return[x[0]-S/C*Math.cos(R)*I,Math.sin(R)*I*.82,x[1]+f/C*Math.cos(R)*I]};for(let m=0,u=0,g=0;m<=t;m++)for(let x=0;x<n;x++,u++){let y=p(m,x),d=p(Math.max(0,m-.3),x),f=p(Math.min(t,m+.3),x),S=p(m,x-.3),C=p(m,x+.3),R=f.map((D,A)=>D-d[A]),I=C.map((D,A)=>D-S[A]),M=[R[1]*I[2]-R[2]*I[1],R[2]*I[0]-R[0]*I[2],R[0]*I[1]-R[1]*I[0]],h=Math.hypot(...M)||1;M=M.map(D=>D/h),M[1]<0&&x>0&&x<n-1&&(M=M.map(D=>-D));let w=Math.min(1,Math.max(0,1.15-y[1]/(e(.5,1.5)*.6)));a.pos.set(y,u*3),a.nrm.set([M[0]*127,M[1]*127,M[2]*127,127-w*45],u*4),a.col.set([...l.map((D,A)=>D+(c[A]-D)*w),255-w*105],u*4),m&&x&&(a.idx.set([u-n-1,u-1,u-n,u-n,u-1,u],g),g+=6)}return a}function P_(){let i=yo(77),e=[];for(let t=0;t<4;t++)for(let n=-64+i()*5;n<64;n+=6.4+i()*3.6){let s=Wh(n)+((t-1.5)/1.9+(i()-.5)*.12)*(Xh(n)-.6),r=1.5+i()*1.5,o=i()*9,a=(i()-.5)*.22,l=.2+i()*.1,c=Math.abs(n)<36,p=m=>.3*Math.sin((m*2-1)*2.4+o);for(let m of[0,1]){let u=r*(m?.78:1),g=m?-.3-l*.5:0;e.push({m:qh(x=>[-Math.cos(x*Math.PI)*u+g*.7,p(.5-.5*Math.cos(x*Math.PI))+g],(x,y)=>l*(m?1.05:1)*Math.sqrt(Math.sin(x*Math.PI))*(1-.25*Math.cos(x*Math.PI)**2)*(1+.13*Math.sin(x*9+o)+.08*Math.sin(x*17+y*2+o))+.004,c?11:7,c?6:5,m?"#4fa3d8":"#a3d3ea","#2f7fbd"),x:Ot(s)+n,y:.075,z:-(s-420),r:a})}}for(let t of[-1,1])e.push({m:qh(n=>{let s=-66+n*132,r=Wh(s)+t*(Xh(s)+.04+.07*Math.sin(s*1.7+t));return[Ot(r)+s,-(r-420)]},(n,s)=>{let r=-66+n*132;return .25*(1+.16*Math.sin(r*2.1+t)+.12*Math.sin(r*3.3+t*2+s)+.06*Math.sin(r*.7))*Math.min(1,(66.3-Math.abs(r))/6)},180,5,"#9fd0e8","#4a92c4"),y:.045});return yi(e)}function L_(){let i=[];for(let e of[-1,1])for(let t of[-1,1]){let n=mf+.35,s=15,r=qh(o=>{let a=An+t*D_(n,s,o);return[Ot(a)+e*(Dt-.3)+Zh(a,e<0?1:2),-(a-420)]},o=>.36*Math.min(1,o*7+.35,(1-o)*2.2+.1)*(1+.07*Math.sin(o*11+e+t)),18,7,"#cd6847","#c86244");for(let o=3;o<r.nrm.length;o+=4)r.nrm[o]=127,r.col[o]=255;i.push({m:r,y:-.13})}return i}var D_=(i,e,t)=>i+(e-i)*t;function pf(i,e,t,n=e){let s=yo(i*7919+13),r=[2,3,5].map(x=>[x,s()*6.283,.13/Math.sqrt(x)*(.6+.8*s())]),o=18,a=[[1,-.02,1.4],[.975,.7,.8],[.9,1,.08]],l=[],c=[],p=[],m=[];a.forEach(([x,y,d],f)=>{for(let S=0;S<=o;S++){let C=S/o*Math.PI*2,R=x*r.reduce((M,[h,w,D])=>M+D*Math.sin(h*C+w),1),I=Math.hypot(1,d);if(l.push(Math.cos(C)*R,y*t,Math.sin(C)*R*.8),c.push(Math.cos(C)*d/I*127,127/I,Math.sin(C)*d/I*127,127),p.push(...f<2?n:e,f?255:190),f&&S<o){let M=f*(o+1)+S,h=M-o-1;m.push(h,M,h+1,h+1,M,M+1)}}});let u=l.length/3,g=(a.length-1)*(o+1);l.push(0,t*.92,0),c.push(0,127,0,127),p.push(...e,255);for(let x=0;x<o;x++)m.push(g+x,u,g+x+1);return{n:u+1,pos:new Float32Array(l),nrm:new Int8Array(c),col:new Uint8Array(p),idx:new Uint16Array(m)}}function N_(i,e){let t=i.length,n=new Float32Array(t*12),s=new Float32Array(t*8),r=new Uint16Array(t*6);i.forEach(({name:a,x:l,z:c,s:p},m)=>{let u=Oi[a]*p,g=e.indexOf(a),x=g%4/4,y=1-(g>>2)/4;[[-1,-1],[1,-1],[1,1],[-1,1]].forEach(([d,f],S)=>{n.set([l+d*u,.02,c+f*u],(m*4+S)*3),s.set([x+(d+1)/8,y-(f+1)/8],(m*4+S)*2)}),r.set([0,2,1,0,3,2].map(d=>d+m*4),m*6)});let o=new on;return o.setAttribute("position",new Gt(n,3)),o.setAttribute("uv",new Gt(s,2)),o.setIndex(new Gt(r,1)),o.computeBoundingSphere(),o}function gf(i,e,t){let n={ground:ut({ground:!0,lump:.5}),floor:ut({ground:!0,tracks:!0,lump:.5}),dunes:ut({round:!0,lump:.55,freq:.085}),stuff:ut({lump:.5,freq:.24}),back:ut({backdrop:!0,round:!0,lump:.6,freq:.014,haze:.06}),foam:ut({foam:!0,round:!0,lump:.6,freq:.3}),shade:jn(t,.6)};n.shade.depthTest=!1,n.dunes.uniforms.uTint=n.floor.uniforms.uTint=n.ground.uniforms.uTint;let s=ut({water:!0,lump:.5}),r=ut({ground:!0,lump:.4}),o=Object.keys(Oi),a=[],l=[],c=null,p=Vn("#3f97cc"),m=Vn("#7cc3e6");for(let A=0;A<yt/jt;A++){let L=yo(1e3+A*77),O=[],F=[],V=[],q=[],oe=[],H=yo(500+A*131),ae=(fe,G,se,X,ce,Ne,Ce=.25)=>{for(let Fe=0;Fe<12;Fe++){let ke=L()*jt,He=A*jt+ke,ft=G*(se+(X-se)*Math.pow(L(),1.4)),T=ce+(Ne-ce)*L(),Ke=Ot(He)+ft,Ve=-ke,Rt=(fe.startsWith("gum")?5.5:1.6)*T;if(!(ff(He,ft)||Math.abs(ft)-Math.abs(Ts(He))*2<se-.5||O.some(xt=>Math.hypot(xt.x-Ke,xt.z-Ve)<Rt+xt.room))){O.push({n:fe,x:Ke,z:Ve,s:T,r:(L()-.5)*Ce*2,tint:.94+L()*.1,room:Rt*.6}),Oi[fe]&&F.push({name:fe,x:Ke,z:Ve,s:T});return}}},Y=()=>L()<.5?-1:1,de=fe=>fe[Math.floor(L()*fe.length)];for(let fe of[-1,1])if(H()<.75){let G=H()*jt,se=A*jt+G,X=fe*(34+H()*22),ce=.8+H()*.6;if(Math.abs((se%yt+yt)%yt-An)<32)continue;let Ne=Ot(se)+X;O.push({x:Ne,z:-G,room:11*ce}),q.push({x:Ne,z:-G,s:ce,r:(H()-.5)*.9}),F.push({name:"dune",x:Ne,z:-G,s:ce})}for(let fe=0;fe<13;fe++){let G=H()*jt,se=A*jt+G,X=1.6+H()*H()*5,ce=H()<.5?-1:1,Ne=ce*(Dt+3.6+X*1.3+H()*34);if(Math.abs((se%yt+yt)%yt-An)<14+X*1.3||Math.abs(Ne)-Math.abs(Ts(se))*X<Dt+X*1.3)continue;let Ce=[[238,124,68],[255,184,122],[226,112,62],[255,172,104]][Math.floor(H()*4)];V.push({m:pf(A*20+fe,Ce,.15/X),x:Ot(se)+Ne,z:-G,s:X,r:H()*6})}for(let fe=0;fe<5;fe++){let G=(fe+.2+H()*.6)*jt/5,se=A*jt+G,X=.7+H()*.9,ce=(H()-.5)*2*(fe%2?9:3.6);ff(se,ce)||(oe.push({m:pf(A*9+fe+700,p,.06/X,m),x:Ot(se)+ce,z:-G,s:X,r:H()*6,y:.012}),l.push({s:se,o:ce,r:X}))}for(let fe=0;fe<6;fe++)ae(de(["gum1","gum2","gum3"]),fe%2?1:-1,12,52,.85,1.2);for(let fe=0;fe<13;fe++)ae("spinifex",Y(),11,34,.8,1.45,3);for(let fe=0;fe<4;fe++)ae(de(["rock1","rock2"]),fe%2?1:-1,12.8,28,.7,1.7);ae("mound",Y(),13,26,.9,1.3);for(let fe=0;fe<26;fe++){let G=L()*jt,se=A*jt+G,X=Y(),ce=X*(Dt+.5+L()*L()*6.5),Ne=.12+L()*.24,Ce=L()<.5?[205,98,62]:[240,188,138];Math.abs(se-An)<13||O.push({n:"crumb",c:Ce,x:Ot(se)+ce,y:Ne*.25,z:-G,s:Ne,r:L()*6,room:0})}let Se=new vt,Ie=["","Far"].map(fe=>{let G=new vt,se=new $e(Vt(yi([{m:C_(A,fe?24:60)},...V,...A===Math.floor(An/jt)?L_():[]])),n.floor);if(se.renderOrder=-7,G.add(se,new $e(Vt(yi(O.filter(X=>X.n).map(({n:X,c:ce,...Ne})=>{let Ce=e[X+fe];return{...Ne,m:ce?{...Ce,col:Ce.col.map((Fe,ke)=>(ke&3)===3?Fe:ce[ke&3])}:Ce}}))),n.stuff)),q.length){let X=new $e(Vt(yi(q.map(ce=>({...ce,m:e["dune"+fe]})))),n.dunes);X.renderOrder=-1,G.add(X)}return Se.add(G),G}),Ue=new $e(N_(F,o),n.shade);if(Ue.renderOrder=-4,Se.add(Ue),A===Math.floor(An/jt)&&(c=new $e(Vt(P_()),n.foam),c.frustumCulled=!1,Se.add(c)),A===Math.floor(An/jt))for(let fe of[!1,!0]){let G=new $e(Vt(I_(fe)),fe?s:n.ground);G.renderOrder=fe?-5:-6,Se.add(G)}let le=new $e(Vt(yi(oe)),r);le.renderOrder=-5,le.visible=!1,Se.add(le),i.add(Se),a.push({g:Se,detail:Ie,pool:le})}let u=yo(5),g=[];[[-.75,1,1],[-.2,2,.9],[.3,1,1.25],[.62,2,1.25],[1.25,1,.9],[1.9,2,1.1],[2.5,1,1.05],[3.1,2,1],[3.7,1,1.1],[4.35,2,1.2],[4.95,1,.8]].forEach(([A,L,O])=>g.push({m:e["hill"+L],x:Math.sin(A)*265,z:-Math.cos(A)*265,y:5,s:O,r:-A}));let x=new vt;for(let A of g){let L=new $e(Vt(yi([A])),n.back);L.renderOrder=-9,x.add(L)}let y=[];for(let A=0;A<11;A++){let L=A/11*6.283+u()*.3-.2,O=(A%3?30:48)+u()*20;y.push({m:e[A%2?"cloud1":"cloud2"],x:Math.sin(L)*270,y:O,z:-Math.cos(L)*270,s:1.5+u()*1,r:-L})}let d=new $e(Vt(yi(y)),ut({backdrop:!0,up:!0,round:!0,lump:.7,freq:.05,haze:.05,glow:.1}));d.frustumCulled=!1;let f=40,S=[],C=[],R=[],I=[],M=[30,50,70,90,110,130,155,190,240,320];M.forEach((A,L)=>{for(let O=0;O<=f;O++){let F=O/f*Math.PI*2;if(S.push(Math.sin(F)*A,-.3,-Math.cos(F)*A),C.push(0,127,0,127),R.push(...Tn,255),L<M.length-1&&O<f){let V=L*(f+1)+O,q=V+f+1;I.push(V,V+1,q,q,V+1,q+1)}}});let h=new $e(Vt({pos:new Float32Array(S),nrm:new Int8Array(C),col:new Uint8Array(R),idx:new Uint16Array(I)}),n.ground);h.frustumCulled=!1,h.renderOrder=-8;let w=df(),D=!1;return d.renderOrder=-9,i.add(x,d,h,w),{ground:n.ground,clouds:d.material,pools:l,rainy(A){for(let L of a)L.pool.visible=D||A},update(A,L,O,F=!1){let V=F?380:130,q=F?-240:-jt-40;for(let H=0;H<a.length;H++){let ae=H*jt-A;ae-=Math.floor((ae+V)/yt)*yt;let Y=a[H],de=ae>62||ae<q;Y.g.position.z=-(A+ae),Y.g.visible=D||ae<300&&ae>-360,Y.detail[0].visible=D||!de,Y.detail[1].visible=D||de}let oe=c.parent.position.z-L.z;c.visible=D||(F?oe>-62&&oe<220:oe>-220&&oe<62),x.position.set(L.x*.85,0,L.z),h.position.set(L.x,0,L.z),d.position.copy(x.position),d.rotation.y=O*.002},showAll(A){D=A;for(let L of a)L.pool.visible=A;for(let L of a)L.g.traverse(O=>{O.frustumCulled=!A})}}}var tt,ss,_r;function So(){if(tt){tt.state==="suspended"&&tt.resume();return}let i=window.AudioContext||window.webkitAudioContext;if(!i)return;tt=new i,ss=tt.createGain(),ss.gain.value=.5,ss.connect(tt.destination);let e=tt.createOscillator(),t=tt.createOscillator(),n=tt.createBiquadFilter(),s=tt.createGain(),r=tt.createOscillator(),o=tt.createGain();e.type="sawtooth",e.frequency.value=52,t.type="triangle",t.frequency.value=104,n.type="lowpass",n.frequency.value=260,s.gain.value=0,r.frequency.value=13,o.gain.value=.02,r.connect(o),o.connect(s.gain),e.connect(n),t.connect(n),n.connect(s),s.connect(ss),e.start(),t.start(),r.start(),_r={o1:e,o2:t,g:s,putt:r,pg:o}}function $l(i,e){if(!tt)return;let t=tt.currentTime;_r.g.gain.setTargetAtTime(i?.075:0,t,.2),_r.pg.gain.setTargetAtTime(i?.025:0,t,.2),_r.o1.frequency.setTargetAtTime(50+e*16,t,.12),_r.o2.frequency.setTargetAtTime(100+e*32,t,.12),_r.putt.frequency.setTargetAtTime(12+e*5,t,.12)}function Bt(i,e,t,n,s="sine",r=1){if(!tt)return;let o=tt.currentTime+e,a=tt.createOscillator(),l=tt.createGain();a.type=s,a.frequency.setValueAtTime(i,o),r!==1&&a.frequency.exponentialRampToValueAtTime(i*r,o+t),l.gain.setValueAtTime(1e-4,o),l.gain.exponentialRampToValueAtTime(n,o+.008),l.gain.exponentialRampToValueAtTime(1e-4,o+t),a.connect(l),l.connect(ss),a.start(o),a.stop(o+t+.02)}var U_=[523,587,659,784,880,1047,1175,1319,1568,1760],Jl=i=>{let e=U_[i%10];Bt(e,0,.12,.3,"triangle"),Bt(e*1.5,.07,.35,.28,"triangle"),Bt(e*3,.07,.25,.06)},Rs=()=>Bt(260,0,.12,.16,"sine",2.2),vr=()=>Bt(150,0,.12,.2,"sine",.6),yr=()=>{Bt(420,0,.09,.3,"triangle",1.5),Bt(840,.06,.16,.2,"triangle")},Cs=()=>[523,659,784,1047,784,1047,1319].forEach((i,e)=>{Bt(i,.18+e*.1,e===6?.6:.16,.24,"triangle"),Bt(i/2,.18+e*.1,.16,.12,"square")}),xf=i=>{tt&&(i?tt.suspend():tt.resume())},Zl,As,$h=()=>{if(!Zl){Zl=tt.createBuffer(1,tt.sampleRate,tt.sampleRate);let e=Zl.getChannelData(0);for(let t=0;t<e.length;t++)e[t]=Math.random()*2-1}let i=tt.createBufferSource();return i.buffer=Zl,i.loop=!0,i};function bo(i){if(!(!tt||!As&&i<.01)){if(!As){let e=$h(),t=tt.createBiquadFilter(),n=tt.createBiquadFilter(),s=tt.createGain();n.type="highpass",n.frequency.value=700,t.type="lowpass",t.frequency.value=4200,s.gain.value=0,e.connect(n),n.connect(t),t.connect(s),s.connect(ss),e.start(),As={g:s,v:0}}Math.abs(i-As.v)<.02&&(i>0||As.v===0)||(As.v=i,As.g.gain.setTargetAtTime(i*.13,tt.currentTime,.25))}}function _f(i=1){if(!tt)return;let e=tt.currentTime,t=$h(),n=tt.createBiquadFilter(),s=tt.createGain();t.playbackRate.value=.5,n.type="lowpass",n.frequency.setValueAtTime(260,e),n.frequency.exponentialRampToValueAtTime(90,e+3),s.gain.setValueAtTime(1e-4,e),[[.18,.75],[.42,.4],[.75,.62],[1.15,.3],[1.5,.42],[2.2,.14],[3.3,1e-4]].forEach(([r,o])=>s.gain.exponentialRampToValueAtTime(Math.max(1e-4,o*i),e+r)),t.connect(n),n.connect(s),s.connect(ss),t.start(e,Math.random()*.5),t.stop(e+3.4)}function rs(i,e,t,n,s,r=1){if(!tt)return;let o=tt.currentTime+i,a=$h(),l=tt.createBiquadFilter(),c=tt.createGain();l.type="bandpass",l.Q.value=r,l.frequency.setValueAtTime(n,o),l.frequency.exponentialRampToValueAtTime(s,o+e),c.gain.setValueAtTime(1e-4,o),c.gain.exponentialRampToValueAtTime(t,o+.015),c.gain.exponentialRampToValueAtTime(1e-4,o+e),a.connect(l),l.connect(c),c.connect(ss),a.start(o,Math.random()*.5),a.stop(o+e+.02)}var vf=()=>{rs(0,.7,.5,1800,500,.7),rs(.08,.5,.25,3500,1200,.8)},yf=()=>{Bt(150,0,.55,.3,"sawtooth",.7),Bt(226,.02,.5,.14,"triangle",.7)},Mf=()=>{rs(0,.12,.7,900,300,2),Bt(120,0,.14,.4,"triangle",.5),rs(.14,.08,.4,700,300,2)},Sf=()=>{for(let i=0;i<4;i++)rs(.45+i*.32,.12,.35,650,350,2)},Jh=()=>{for(let i=0;i<6;i++)rs(i*.07,.07,.35,i%2?2600:1700,i%2?1800:2600,5)},Mr=()=>{rs(0,.25,.4,400,1500,3),Bt(180,.02,.2,.35,"sine",2.6),Bt(520,.2,.12,.25,"triangle",1.5)},wo=()=>{Bt(440,0,.16,.22,"triangle",.8),Bt(330,.15,.3,.22,"triangle",.7)},bf=i=>{for(let e=0;e<i;e++)Bt(1500+e*379%900,.06+e*.07,.14,.12,"triangle")},Kl=i=>{for(let e=0;e<i;e++)Bt(1100-e*60,e*.11,.12,.2,"triangle");Bt(1320,i*.11+.05,.4,.25,"triangle"),Bt(1980,i*.11+.05,.35,.12)},wf=()=>{Bt(190,0,.6,.12,"sawtooth",1.7),rs(0,.5,.12,500,900,6)},Ql=()=>[1047,1319,1568,2093,2637,3136].forEach((i,e)=>Bt(i,.35+e*.07,.5,.13)),Ef=()=>{Bt(300,0,1.1,.25,"triangle",4),Bt(303,0,1.1,.15,"sine",4)};var mn=yt*2+Yh,Ps=[{at:Mo,side:-1},{at:Mo+yt,side:1}],os=[{at:An,sharks:1},{at:An+yt,sharks:2}],br=[{at:Yl},{at:Yl+yt}],F_=["hatBush","hatCap","hatPink"],Tf=mn-8.5,ec=1.7,Af=1,O_=8.5,Eo=2.5,Rf=5,{min:Sr,max:ei,abs:Mi,sin:dt,cos:tc,exp:B_,atan2:z_,asin:k_,floor:H_,PI:Rn,random:Si,sign:V_}=Math,hn=(i,e,t)=>i<e?e:i>t?t:i,Is=(i,e,t)=>i+(e-i)*t,zi=(i,e)=>1-B_(-i*e),bi=i=>(i=hn(i,0,1),i*i*(3-2*i)),wi=(i=0,e=0,t=0)=>new K(i,e,t),Cf=[[Ps[0],{...Ps[0],at:Mo-yt}],[os[0],{...os[0],at:An-yt}]],If=(i,e,t)=>i<e&&i>-t,nc=290;function Pf({scene:i,M:e,geo:t,bigShadow:n,blob:s,G:r,ptr:o,camera:a,act:l}){let c=(Q,ge,E)=>{let _=new $e(t[Q]||(t[Q]=Vt(e[Q])),ge);return _.frustumCulled=!1,E.add(_),_},p=(Q,ge=1)=>{let E=zh[Q]*ge,_=new Mn(E*2,E*2),U=Object.keys(zh).indexOf(Q),ue=_.attributes.uv;_.rotateX(-Rn/2);for(let k=0;k<4;k++)ue.setXY(k,(U+ue.getX(k))/4,ue.getY(k));let re=new $e(_,jn(n,.66));return re.position.y=.06,re.renderOrder=-4,re.frustumCulled=!1,i.add(re),re},m=Q=>Ot(r.s+Q-r.run),u=Q=>-(r.s+Q-r.run),g=ut({lump:.5,freq:.2,round:!0}),x=ut({lump:.4,freq:.6,round:!0}),y=[wi(),wi(),wi(),wi()],d=new vt;i.add(d),c("dinoBody",g,d),c("dinoNeck",ut({lump:.5,freq:.2,round:!0,neck:y}),d);let f=new vt;f.rotation.order="YXZ",d.add(f),c("dinoHead",x,f);let S=c("dinoJaw",x,f);S.position.set(0,-.08,0);let C=c("hatBush",x,f);C.visible=!1;let R=[p("dinoLeft"),p("dinoRight")],I=new Mn(1,1);I.rotateX(-Rn/2);let M=new $e(I,jn(s,.85));M.renderOrder=-3,M.frustumCulled=!1,i.add(M);let h=wi(),w=wi(),D=wi(),A=wi(),L=wi(),O=null;function F(Q,ge){let E=r.mode==="title",_=E?Cf[0].find(pe=>If(pe.at-r.run,80,nc)):Ps.find(pe=>r.run<pe.at+34);if(d.visible=!!_&&_.at-r.run<nc,R.forEach((pe,ve)=>{pe.visible=d.visible&&(_.side<0?ve===0:ve===1)}),M.visible=d.visible,!d.visible){O=null;return}let U=_.side,ue=m(_.at)+U*10.6,re=u(_.at+2.6),k=m(_.at);(!O||O.d!==_)&&(O={d:_,t:99,how:null,lock:null},h.set(k+U*6.5,7.2,u(_.at-1)),C.visible=!1),d.position.set(ue,.06*dt(ge*1.7),re),d.rotation.y=of[U>0?0:1],R.forEach(pe=>{pe.position.x=ue,pe.position.z=re});let j=(_.at+1.3-r.run)/ei(r.speed,4);l.mateHead(L);let te=3,W=.08+.05*dt(ge*2),xe=0;if(w.set(k+U*(6.2+.7*dt(ge*.9)),7.1+.35*dt(ge*1.3),u(_.at-1)),D.copy(L),!E&&!O.how){let pe=ve=>U*hn(U*ve,0,4.5);if(j<2.7&&j>.72)O.said||(O.said=!0,yf()),w.set(k+pe(r.o)+U*.5,5.3+.2*dt(ge*6),u(_.at-.6)),te=4.5,W=.35+.15*dt(ge*7);else if(j<=.72){O.lock===null&&(O.lock=pe(r.o+r.vo*.12),O.rear=0),O.rear+=Q,W=.85;let ve=Mi(r.o-O.lock),Oe=ve<1.3?"hit":ve<2.9?"hat":"miss";j>.42?(w.set(k+O.lock+U*.8,6.4,u(_.at-.2)),te=9):(te=13,j>.14||Oe==="miss"?w.set(k+O.lock,Oe==="miss"?1.9:4.6,u(_.at)-.5):(w.copy(L),w.x+=U*.5,w.y+=Oe==="hat"?1.75:2,w.z-=.7),D.set(w.x,w.y-3,w.z+1.2)),j<=0&&V(_,Oe==="hat"&&!r.hat?"miss":Oe)}}if(O.how){O.t+=Q;let pe=O.t;if(O.how==="hat"&&pe<2.3){w.set(k+U*Is(1.5,3.2,bi(pe)),Is(4.2,5.4,bi(pe*1.4)),u(Sr(_.at+5.5,r.run+1.5+pe*1.6))),te=6,D.copy(a.position),W=pe<.35?.1:.25+.25*dt(pe*20),xe=.12*dt(pe*10);let ve=pe<1.6?1-H_(ei(0,pe-.4)/.32)*.16:ei(0,1-(pe-1.6)*5);C.visible=ve>.02,C.scale.setScalar(ei(ve,.01));let Oe=-1.15+.2*dt(pe*20),St=.8*ve;C.position.set(0,-.2-St*tc(Oe),-1.75-.35*ve-St*dt(Oe)),C.rotation.set(Oe,0,0)}else O.how==="miss"&&pe<1.2?(w.set(k+O.lock+U*.4*bi(pe*2),pe<.45?1.8:3.4,u(_.at)-.5),te=8,D.set(w.x,pe<.45?-1.5:1.5,w.z+2),xe=pe>.45?.5*dt(pe*24):0,W=.05+(pe>.45?.2:0)):O.how==="hit"&&pe<1.2?(w.set(k+U*3,5.6,u(_.at+2)),te=7,W=.2+.2*Mi(dt(pe*14))):C.visible=!1}h.lerp(w,zi(te,Q)),h.y=ei(h.y,.7),d.updateMatrixWorld(),A.copy(h),d.worldToLocal(A),f.position.copy(A);let Ee=A.x,P=A.y,ie=A.z;A.copy(D),d.worldToLocal(A),A.x-=Ee,A.y-=P,A.z-=ie,A.normalize();let _e=hn(z_(-A.x,-A.z),-1.5,1.5)*.8,ye=hn(k_(hn(A.y,-1,1)),-1.2,.4),Me=zi(10,Q);f.rotation.y+=(_e+xe-f.rotation.y)*Me,f.rotation.x+=(ye-f.rotation.x)*Me,f.rotation.z=xe*.6,S.rotation.x+=(-W-S.rotation.x)*zi(22,Q),y[0].set(0,3.55,.1),y[3].set(Ee,P,ie);let be=f.rotation.y,De=f.rotation.x;y[2].set(Ee+dt(be)*2.2*tc(De),P+ei(.5,-dt(De)*2.4+.5),ie+tc(be)*2.2*tc(De)),y[1].set(Ee*.12,ei(6.6,Is(6.6,P+.6,.35)),-2.9);let me=h.y/bn[1]*.6,qe=hn(3.8-h.y*.2,1.8,3.6);M.position.set(h.x-bn[0]*me,.07,h.z-bn[2]*me),M.scale.set(qe,1,qe)}function V(Q,ge){O.how=ge,O.t=0,Mf(),ge==="hat"?(C.geometry=t[r.hat],r.hat=null,r.lost=!0,r.shock=2,l.slow(2.6,1.9),Sf(),l.count("hat")):ge==="hit"?(l.hop(5),r.shock=1.2,l.slow(6,.7),l.spill(),l.count("hit")):(l.puffs(A.set(m(Q.at)+O.lock,.3,u(Q.at)),9),vr(),l.count("miss"))}let q=-3.4,oe=ut({lump:.6,freq:.5,round:!0}),H=ut({lump:.5,freq:.35,round:!0}),ae=[0,1].map(()=>{let Q=new vt;c("shark",H,Q),i.add(Q);let ge=c("foam",oe,i);return Q.rotation.order="YXZ",{g:Q,f:ge,o:4,dir:1,y:q,vy:0,v:0,turn:-Rn/2,pitch:0,froth:0,duck:null,duckT:0}}),Y=2.25,de=1.75,Se=.02,Ie=-.16,Ue=null,le=new Set;function fe(Q,ge){let E=r.mode==="title",_=E?Cf[1].find(k=>If(k.at-r.run,100,170)):os.find(k=>r.run<k.at+26),U=os.indexOf(_),ue=_&&_.at-r.run<100,re=!1;if(ae.forEach((k,j)=>{if(k.g.visible=!!ue&&j<_.sharks,k.f.visible=k.g.visible,!k.g.visible){k.y=q,k.vy=k.froth=k.pitch=0,k.duck=null;return}let te=_.sharks>1?j?1.7:-5.6:-5.2,W=_.sharks>1?j?5.6:-1.7:5.2,xe=_.at-r.run,Ee=Ue&&Ue.k===k,P=Is(te,W,.5+.5*dt(ge*.8+j*2.2)),ie=3.4;xe<-3&&(P=hn(P,te,W)),!E&&xe<40&&xe>-1&&(r.mode==="collect"?P=r.plan.cut===U&&j===0?hn(r.o,te,W):_.sharks>1?j?W:te:r.dodge>0?te+1:W-1:(P=hn(r.o,te,W),ie=_.sharks>1?2:2.4));let _e=hn((P-k.o)*3,-ie,ie);k.v+=(_e-k.v)*zi(5,Q),Ee||(k.o+=k.v*Q),Mi(k.v)>.7&&(k.dir=V_(k.v)),!E&&!k.duck&&xe>-2&&(xe<9||(xe-2.6)/ei(r.speed,4)<1.15)?(k.duck=_,k.duckT=0):k.duck&&(k.duck!==_||xe<-12)&&(k.duck=null);let ye=_.at,Me=0,be=k.y;if(Ee){let Oe=Ue.t;Me=bi((Oe-.12)/.6)*(1-bi((Oe-1.6)/.55)),k.y=Is(q,Ie+.05*dt(Oe*21),Me),k.vy=0,ye=r.run+Se,k.dir=1,k.turn=-Rn/2,k.v=0,k.o=r.o-.2+.45*Me*dt(Oe*10.5)}else{let Oe=k.duckT;k.duck&&(k.duckT+=Q);let St=k.duck?Oe<.18?-.6:q:-1.45+.65*dt(ge*3.2+j*2.6);k.vy+=((St-k.y)*42-13*k.vy)*Q,k.y+=k.vy*Q}let De=-2.75,me=m(ye)+k.o;(be-De)*(k.y-De)<0&&l.drops(A.set(me,.2,u(ye)),9,2.4),k.pitch+=(hn((k.y-be)/ei(Q,.001)*.1,-.55,.4)+Me*(.07+.045*dt(Ue?Ue.t*10.5+1.2:0))-k.pitch)*zi(9,Q);let qe=k.dir>0?-Rn/2:Rn/2;k.turn+=hn((qe-k.turn)*6,-4.5,4.5)*Q,k.g.position.set(me,k.y,u(ye)),k.g.rotation.set(k.pitch,k.turn+(Ee?0:.12*dt(ge*7+j)),Ee?0:.08*dt(ge*3.1));let pe=Ee?Me>.1?1:0:k.duck?k.duckT<.3?1.15:xe>4.5?.55:0:1;k.froth+=(pe-k.froth)*zi(Ee?7:9,Q);let ve=k.froth;if(k.f.visible=ve>.02,k.f.position.set(me,.06,u(ye)),k.f.rotation.y=k.turn,k.f.scale.set(ve*(1+.08*dt(ge*9)),ve*(1+.25*dt(ge*7+j)),ve*(1+.05*dt(ge*8+1))),k.drip=(k.drip||0)-Q,k.drip<0&&k.y>-2.2&&(k.drip=.07,l.drops(A.set(me+(Si()-.5)*1.4,.15,u(ye)+(Si()-.5)*.5),1,1.6,!0)),!E&&!Ue&&!le.has(U)&&r.run>=_.at-.25&&j===_.sharks-1){le.add(U);let Oe=ae.slice(0,_.sharks).find(St=>Mi(St.o-r.o)<1.65);Oe?(Ue={k:Oe,t:0},Jh(),l.slow(1.3,2.4),r.shock=2.6,l.count("cut")):l.count("swim")}}),_&&Mi(_.at-r.run)<10&&(re=!0),Ue){let k=Ue.t;Ue.t+=Q;let j=Ue.t;for(let te of[.65,1.1,1.55])k<te&&j>=te&&Jh();k<.7&&j>=.7&&l.spill(),k<Y&&j>=Y&&Mr(),r.gap=j<Y?de*bi((j-.02)/.3)+.03*dt(j*40):de*(1-bi((j-Y)/.16))-.14*dt(hn((j-Y-.16)/.3,0,1)*Rn),k<Y+.16&&j>=Y+.16&&(l.hop(3.6),l.drops(A.set(m(r.run)+r.o,.3,u(r.run)),14,4)),j>Y+.6&&(Ue=null,r.gap=0)}return re}let G=new vt;i.add(G),c("stall",ut({lump:.45,freq:.4,round:!0}),G).scale.setScalar(Af);let se=p("stall",Af),X=F_.map((Q,ge)=>{let E=c(Q,x,G);return{n:Q,m:E,up:0,x:(ge-1)*1.42}}),ce=null,Ne=c("hatBush",x,i);Ne.visible=!1;function Ce(Q,ge){let E=br.find(U=>r.run<U.at+30);if(G.visible=se.visible=r.mode!=="title"&&!!E&&E.at-r.run<nc,!G.visible)return;G.position.set(m(E.at)+O_,0,u(E.at)),se.position.x=G.position.x,se.position.z=G.position.z,r.stage==="go"&&r.lost&&!ce&&E.at+1-r.run<.4&&E.at+1-r.run>-3&&(ce={q:E,t:0,pick:1,done:-1},r.stage="shop",document.body.classList.add("shop"),l.price(Sr(Rf,r.count)));let _=ce&&ce.done<0;if(ce&&(ce.t+=Q),_&&o.seen){let U=Fe();U>=0&&(ce.pick=U)}if(X.forEach((U,ue)=>{let re=_&&ce.pick===ue;U.up+=((re?1:0)-U.up)*zi(12,Q),U.m.geometry=t[U.n],U.m.visible=!(ce&&ce.done>=0&&ce.pick===ue),U.m.position.set(U.x,.91+U.up*(.3+.14*Mi(dt(ge*5))),.12),U.m.rotation.set(-.16,Rn+Is(.2*dt(ge+ue),.55*dt(ge*3),U.up),0)}),ce&&ce.done>=0){let U=ce.done;ce.done+=Q;let ue=hn((ce.done-.35)/.7,0,1);l.mateHead(L,!0);let re=X[ce.pick];ue<1?(Ne.visible=!0,A.set(G.position.x+re.x,1.3,G.position.z+.12).lerp(L,bi(ue)),A.y+=dt(ue*Rn)*2.6,Ne.position.copy(A),Ne.rotation.set(0,Rn+bi(ue)*Rn*5,0)):(Ne.visible=!1,r.hat||(r.hat=re.n,r.lost=!1,l.party(1.4),Jl(6))),ce.done>1.9&&(ce=null,r.stage="go",document.body.classList.remove("shop"))}}let Fe=()=>{let Q=-1,ge=.34;return X.forEach((E,_)=>{E.m.getWorldPosition(A),A.y+=.62,A.project(a);let U=Math.hypot((A.x-o.x)*a.aspect,A.y-o.y);U<ge&&(ge=U,Q=_)}),Q},ke=new vt,He=new vt;i.add(ke),ke.scale.setScalar(ec),ke.add(He),He.position.set(0,1.4,-1);let ft=c("chestBase",ut({lump:.45,freq:.5,round:!0}),ke);ft.geometry.computeBoundingBox();let T=ft.geometry.boundingBox.max.x*ec,Ke=ft.geometry.boundingBox.max.z*ec;c("chestLid",ut({lump:.45,freq:.5,round:!0}),He);let Ve=p("chest",ec),Rt=9,xt=["flowerPink","flowerPurple","flowerBlue"].map(Q=>{t[Q]=Vt(e[Q]);let ge=new vs(t[Q],ut({lump:.4,freq:.8,glow:.05}),Rt);return ge.frustumCulled=!1,i.add(ge),ge}),Mt=[],Ge={t:0,lid:0,vl:0,hopT:9},Pt=new Et,z=new ln,Jt=new Hn,_t=wi();function mt(Q,ge){for(let E=0;E<Q;E++)Mt.push({x:(Si()-.5)*2.6,y:2.4,z:(Si()-.5)*1.2,vx:(Si()-.5)*8,vy:ge+Si()*4.5,vz:(Si()-.35)*6,r:Si()*6,w:(Si()-.5)*9,k:.55+Si()*.45,t:0});for(;Mt.length>Rt*3;)Mt.shift()}function we(Q,ge){let E=r.mode!=="title"&&mn-r.run<nc;if(ke.visible=Ve.visible=E,xt.forEach(j=>{j.visible=E&&Mt.length>0}),!E)return;let _=m(mn),U=u(mn);Ge.t+=Q,Ge.hopT+=Q,r.stage==="go"&&r.run>=Tf-.4&&(r.stage="chest",Ge.t=0,document.body.classList.add("chest"),Ql());let ue=0,re=0,k=0;if(r.stage==="chest"){let j=Ge.t%1.5;re=j<.5?.45*dt(j/.5*Rn):0,k=j<.5?.05*dt(j*38):0,ue=j<.5?.12*dt(j/.5*Rn):0}r.stage==="open"&&(ue=1.95,Ge.t>1.7&&(r.stage="leap",Ge.t=0,Ef())),r.stage==="leap"&&(ue=Ge.t>Eo+.05?0:1.95,Ge.t>Eo*.6&&!Ge.stuck&&(Ge.stuck=!0,Mr(),l.party(.9)),Ge.t>Eo+.05&&!Ge.shut&&(Ge.shut=!0,Ge.hopT=0,vr(),Ql(),mt(12,5)),Ge.t>Eo+1.4&&(r.stage="end",document.body.classList.remove("chest"),document.body.classList.add("end"),Cs())),Ge.hopT<.45&&(re=.7*dt(Ge.hopT/.45*Rn),k=.07*dt(Ge.hopT*40)),Ge.vl+=((ue-Ge.lid)*160-Ge.vl*13)*Q,Ge.lid=ei(0,Ge.lid+Ge.vl*Q),He.rotation.x=-Ge.lid,ke.position.set(_,re,U),ke.rotation.z=k,Ve.position.x=_,Ve.position.z=U,Mt.forEach(j=>{j.t+=Q;let te=.16;(j.y>te||j.vy>0)&&(j.vy-=12*Q,j.x+=j.vx*Q,j.y+=j.vy*Q,j.z+=j.vz*Q,j.r+=j.w*Q,j.y<te&&(j.y=te,j.vy=j.vy<-3?-j.vy*.35:0,j.vx*=.5,j.vz*=.5,j.vy||(j.vx=j.vz=0)))}),Mt.forEach((j,te)=>{if(j.vy>0)return;let W=.8*j.k,xe=zi(7,Q);for(let ie=0;ie<te;ie++){let _e=Mt[ie];if(_e.vy>0)continue;let ye=j.x-_e.x,Me=j.z-_e.z,be=W+.8*_e.k,De=Math.hypot(ye,Me)||.01;if(De>=be)continue;let me=(be-De)/De*.5*xe;ye=(ye||.01)*me,Me*=me,j.x+=ye,j.z+=Me,_e.x-=ye,_e.z-=Me}let Ee=T+W-Mi(j.x),P=Ke+W-Mi(j.z);Ee>0&&P>0&&(Ee<P?j.x+=(j.x<0?-Ee:Ee)*xe*1.6:j.z+=(j.z<0?-P:P)*xe*1.6)}),xt.forEach((j,te)=>{for(let W=0;W<Rt;W++){let xe=Mt[W*3+te];if(!xe)Pt.makeScale(0,0,0);else{let Ee=xe.y<=.17?1:0;xe.flat=(xe.flat||0)+(Ee-(xe.flat||0))*zi(8,Q),Pt.compose(A.set(_+xe.x,xe.y,U+xe.z),z.setFromEuler(Jt.set(-1.35*xe.flat,0,xe.r)),_t.setScalar(xe.k*Sr(1,xe.t*6)))}j.setMatrixAt(W,Pt)}j.instanceMatrix.needsUpdate=!0})}function At(Q){if(r.stage==="shop"&&ce&&ce.done<0&&ce.t>.5){if(Q){let E=Fe();if(E<0)return!0;ce.pick=E}let ge=Sr(Rf,r.count);return ce.done=0,Ne.geometry=t[X[ce.pick].n],l.pay(ge,A.set(G.position.x,2.4,G.position.z)),Kl(ge),l.price(0),!0}return r.stage==="chest"&&Ge.t>.4?(r.stage="open",Ge.t=0,Ge.vl=6,wf(),Ql(),Cs(),mt(Rt*3,6),l.burst(A.set(m(mn),2.6,u(mn)),26,6),l.party(2),!0):r.stage!=="go"}return{press:At,skipShop(){ce&&ce.done<0&&(ce=null,r.stage="go",document.body.classList.remove("shop"),l.price(0))},pick(Q){ce&&ce.done<0&&(o.seen=!1,ce.pick=hn(ce.pick+Q,0,2),Rs())},fresh(){O=null,Ue=null,le.clear(),ce=null,Ne.visible=C.visible=!1,Mt.length=0,Ge={t:0,lid:0,vl:0,hopT:9};for(let Q of ae)Q.o=4,Q.y=q,Q.v=Q.vy=Q.froth=Q.pitch=0,Q.duck=null;r.gap=0},speed(Q){if(r.stage!=="go")return 0;let ge=E=>{let _=E-r.run;_>-3&&(Q=Sr(Q,ei(_*1.5,.8)))};if(r.lost)for(let E of br)r.run<E.at+1.5&&ge(E.at+1.2);return r.run>mn-60&&ge(Tf+.2),Q},edge(Q){let ge=8.8,E=(_,U,ue)=>{let re=Mi(_-r.run)-U;re<28&&(ge=Sr(ge,Is(ue,8.8,bi(hn(re/28,0,1)))))};for(let _ of br)Q>0&&E(_.at,5,5);for(let _ of Ps)_.side===Q&&E(_.at,9,7.2);for(let _ of os)E(_.at,9,7.2);return ge},drift(Q){if(r.run>mn-45)return 0;if(r.lost){for(let ge of br)if(Mi(ge.at-6-r.run)<16)return 3.3}return r.mode!=="collect"||(Ps.forEach((ge,E)=>{ge.at-r.run<36&&r.run<ge.at+3&&(Q=-ge.side*(r.plan.hat===E?2:3.5))}),os.forEach((ge,E)=>{let _=ge.at-r.run;_<40&&_>-4&&(_>38&&(r.dodge=ae[0].o>0?-1:1),Q=r.plan.cut===E?ae[0].o:ge.sharks>1?0:3.3*r.dodge)})),Q},get lookAtStall(){return!!ce},get cutting(){return!!Ue},step(Q,ge){F(Q,ge);let E=fe(Q,ge);return Ce(Q,ge),we(Q,ge),E},leap(){return r.stage==="leap"?hn(Ge.t/Eo,0,1):r.stage==="end"?1:-1},camera(Q,ge){if(ce)return Q.set(m(ce.q.at)+5.9,3.1,u(ce.q.at)+7.6),ge.set(m(ce.q.at)+6.5,1.95,u(ce.q.at)),!0;if(Ue&&Ue.t<Y+.15)return Q.set(m(r.run)+r.o+8.2,4.2,u(r.run)+6.2),ge.set(m(r.run)+r.o-.3,1.2,u(r.run)+.2),!0;if(r.stage!=="go"&&r.stage!=="shop"){let E=m(mn),_=u(mn);return Q.set(E+9.6,5,_+16.2),ge.set(E-1.2,r.stage==="end"?4.2:2.3,_+3),!0}return!1},hint(Q){return r.stage==="chest"&&Ge.t>1?(Q.set(m(mn)+.4,1.2,u(mn)+1.6),!0):ce&&ce.done<0&&ce.t>2.5&&!o.seen?(X[ce.pick].m.getWorldPosition(Q),Q.y+=.4,!0):!1},showAll(Q){for(let ge of[d,M,...R,...ae.flatMap(E=>[E.g,E.f]),G,se,Ne,C,ke,Ve,...xt])ge.visible=Q;Q&&Mt.push({x:0,y:1,z:0,vx:0,vy:0,vz:0,r:0,w:0,k:1,t:1})},test:{sharks:ae,get bite(){return O},get shop(){return ce},get chest(){return Ge},petals:Mt,hats:X}}}var Tr=["#f3b48e","#fbd3b6","#dc9c70","#bb7a4b","#8d5836","#633f29"],Ls=["#5d3520","#2b2226","#ecbd55","#cf6a2f","#9a6533","#e9e2d8","#f27fb2","#5a8fe0","#8d5fd0"],Ns=[null,"#ea3a2c","#f58a1f","#f7c325","#5fb04a","#1fa39b","#3f86dd","#8a5fd0","#f27fb2","#3a3446","#f4eee4"],ki={none:{},bush:{m:"hatBush",over:"top",dye:{hat:1,band:.45}},felt:{m:"hatFelt",over:"top",dye:{felt:1,plait:.45}},cap:{m:"hatCap",over:"top"},pink:{m:"hatPink",over:"top",dye:{pink:1}},dino:{m:"hatDino",over:"all",dye:{dino:1,dinoDark:.7}},astro:{m:"hatAstro",over:"all",dye:{suitWhite:1}},pirate:{m:"hatPirate",over:"top",dye:{pirate:1}},hero:{m:"hatHero",dye:{heroTrim:1}},cow:{m:"hatCow",over:"top",dye:{cowHat:1}},roo:{m:"hatRoo",over:"all",dye:{roo:1,rooLight:1.5}},fire:{m:"hatFire",over:"top",dye:{helmet:1}},cat:{m:"hatCat",over:"all",dye:{cat:1}},shark:{m:"hatShark",over:"all",dye:{sharkSkin:1}},knight:{m:"hatKnight",over:"all",dye:{stripe:1}},wizard:{m:"hatWizard",over:"top",dye:{robe:1}}},wr={short:"hairShort",long:"hairLong",curly:"hairCurly",pigs:"hairPigs",spiky:"hairSpiky",bun:"hairBun",pony:"hairPony",bob:"hairBob",mohawk:"hairMohawk",bald:null},Ds={tee:{m:"body",arm:["shirt"],dye:{shirt:1}},stripes:{m:"bodyStripes",arm:["shirt"],dye:{shirt:1}},overalls:{m:"bodyOveralls",arm:["shirt"],dye:{shirt:1}},dino:{m:"bodyDino",back:"dino",arm:["dino","dino"],dye:{dino:1,dinoBelly:1.5}},astro:{m:"bodyAstro",back:"pack",arm:["suitWhite","button"],dye:{suitWhite:1}},pirate:{m:"bodyPirate",arm:["stripe"],dye:{stripe:1}},hero:{m:"bodyHero",back:"cape",arm:["hero","heroTrim"],dye:{hero:1}},cow:{m:"bodyCow",arm:["denim"],dye:{denim:1}},roo:{m:"bodyRoo",back:"roo",arm:["roo","roo"],dye:{roo:1,rooLight:1.5}},fire:{m:"bodyFire",arm:["fire","leather"],dye:{fire:1}},cat:{m:"bodyCat",back:"cat",arm:["cat","cat"],dye:{cat:1}},shark:{m:"bodyShark",back:"shark",arm:["sharkSkin","sharkSkin"],dye:{sharkSkin:1}},knight:{m:"bodyKnight",arm:["steel","steelDark"],dye:{button:1}},wizard:{m:"bodyWizard",arm:["robe"],dye:{robe:1}}},Er={pants:{m:"legs"},shorts:{m:"legsShorts",bare:!0},skirt:{m:"legsSkirt",bare:!0,dye:{skirt:1}},dino:{m:"legsPaws",dye:{dino:1}},astro:{m:"legsBoots",paint:{navy:"suitWhite",boot:"panel",cuff:"button"},dye:{navy:1}},pirate:{m:"legsBoots",paint:{navy:"pirate",boot:"boot",cuff:"leather"}},hero:{m:"legsBoots",paint:{navy:"hero",boot:"heroTrim",cuff:"heroTrim"},dye:{navy:1}},cow:{m:"legsBoots",paint:{navy:"denim"},dye:{}},roo:{m:"legsPaws",paint:{dino:"roo"},dye:{dino:1}},fire:{m:"legsBoots",paint:{navy:"fire",boot:"pirate",cuff:"fireBand"},dye:{navy:1}},cat:{m:"legsPaws",paint:{dino:"cat"},dye:{dino:1}},shark:{m:"legsPaws",paint:{dino:"sharkSkin"},dye:{dino:1}},knight:{m:"legsBoots",paint:{navy:"steel",boot:"steelDark",cuff:"steel"}},wizard:{m:"legsRobe",dye:{robe:1}}},Ar=[{id:"plain",wear:{hat:"bush",top:"tee",legs:"pants"}},{id:"dino"},{id:"astro"},{id:"pirate"},{id:"hero"},{id:"cow"},{id:"fire"},{id:"roo"},{id:"cat"},{id:"shark",price:30},{id:"knight",price:40},{id:"wizard",price:50}].map(i=>({...i,wear:i.wear||{hat:i.id,top:i.id,legs:i.id}})),Qh=[{hat:"bush",hair:"short",top:"tee",legs:"pants",skin:0,tint:0,dye:0},{hat:"bush",hair:"short",top:"tee",legs:"pants",skin:0,tint:0,dye:3}],Ei=i=>[1,3,5].map(e=>parseInt(i.slice(e,e+2),16)),Kh=i=>i[0]<<16|i[1]<<8|i[2],G_=(i,e)=>Ei(i).map(t=>Math.round(e>1?t+(255-t)*(e-1):t*e));function jh(i){let e={},t=new Map,n=s=>e[s]||(e[s]=Vt(i[s]));return{get(s,r){let o=r?Object.keys(r):[];if(!o.length)return n(s);let a=s+JSON.stringify(r),l=t.get(a);if(l)return l;let c=n(s),p=new Map(o.map(u=>[Kh(Ei(is[u])),r[u]])),m=new Uint8Array(i[s].col);for(let u=0;u<m.length;u+=4){let g=p.get(m[u]<<16|m[u+1]<<8|m[u+2]);g&&(m[u]=g[0],m[u+1]=g[1],m[u+2]=g[2])}return l=new on,l.setAttribute("position",c.attributes.position),l.setAttribute("nrm",c.attributes.nrm),l.setAttribute("col",new Gt(m,4,!0)),l.setIndex(c.index),l.boundingSphere=c.boundingSphere,t.set(a,l),l}}}var ic=(i,e)=>{let t={};for(let n in i.paint||{})t[n]=Ei(is[i.paint[n]]);if(e)for(let n in i.dye||{})t[n]=G_(e,i.dye[n]);return t},sc=(i,e)=>{let t=ki[e.hat];return t&&t.m?i.get(t.m,ic(t,Ns[e.dye])):null};function To(i,e,{seated:t=!1}={}){let n=new vt,s=new vt,r=new vt,o=new vt,a=d=>{let f=new $e(i.get("face"),e);return f.frustumCulled=!1,d.add(f),f},l=a(n);n.add(s);let c=a(s);s.add(r,o),r.position.y=.98;let p=a(r),m=a(r),u=a(r),g=a(o),x=[-1,1].map(d=>{let f=a(s);return f.position.set(d*.27,.9,0),f});l.visible=!t,m.scale.set(1.015,1,1.015);let y={root:n,chest:s,head:r,legs:l,arms:x,back:o,hat:u,look:null,kind:null,wear(d,f){y.look=d;let S=Ds[d.top]||Ds.tee,C=Er[d.legs]||Er.pants,R=Ns[d.dye],I=ic(S,R),M=Ei(Tr[d.skin]);c.geometry=i.get(S.m,I),l.geometry=i.get(C.m,C.bare?{...ic(C,R),skin:M}:ic(C,R));let[h,w]=S.arm,D=A=>I[A]||Ei(is[A]);x.forEach(A=>{A.geometry=i.get("arm",{shirt:D(h),skin:w?D(w):M})}),p.geometry=i.get("face",{skin:M,cheek:M.map((A,L)=>Math.round(A*[.98,.76,.83][L]))}),y.kind=S.back||null,g.visible=!!S.back&&!t,g.visible&&(g.geometry=i.get("back"+S.back[0].toUpperCase()+S.back.slice(1),S.back==="cape"?{}:I),o.position.set(...af[S.back])),y.setHat(f?null:sc(i,d),(ki[d.hat]||{}).over)},air(d,f){if(!u.visible)return;let S=d>.02;if(u.position.y=.66*d+(S?.025*Math.sin(f*3)*d:0),u.rotation.set(.1*d,0,.1*d*Math.sin(f*2.1)),S===y.up)return;y.up=S;let C=wr[y.look.hair],R=S?null:(ki[y.look.hat]||{}).over;m.visible=!!C&&R!=="all",m.visible&&(m.geometry=i.get(R==="top"?C+"Hat":C,{hair:Ei(Ls[y.look.tint])}))},setHat(d,f){y.up=!1,u.visible=!!d,d&&(u.geometry=d);let S=wr[y.look.hair],C=d?f:null;if(m.visible=!!S&&C!=="all",m.visible&&(m.geometry=i.get(C==="top"?S+"Hat":S,{hair:Ei(Ls[y.look.tint])})),t&&d){let R=d.boundingBox||(d.computeBoundingBox(),d.boundingBox),I=R.max.y>.76?.31/(R.max.y-.45):1;u.scale.y=I,u.position.y=.45*(1-I)}},sway(d,f){g.visible&&(y.kind==="cape"?o.rotation.set(-.02-f*.022-.05*Math.sin(d*9),0,.03*Math.sin(d*5)):y.kind!=="pack"?o.rotation.set(.05*Math.sin(d*7),.28*Math.sin(d*5),0):o.rotation.set(0,0,0))}};return y}var Hi=[{id:"teal",c:"#189a93"},{id:"red",c:"#e23a2c"},{id:"yellow",c:"#f6b91d"},{id:"green",c:"#5aa83f"},{id:"blue",c:"#3a7fd8"},{id:"purple",c:"#8a5fd0"},{id:"pink",c:"#f07db0"},{id:"white",c:"#efe8dc"},{id:"flames",c:"#33293f",kind:2},{id:"spots",c:"#7cb944",kind:3},{id:"rainbow",c:"#ffffff",kind:1,price:30},{id:"gold",c:"#f7b91a",kind:4,price:60}];function Lf(i,e){let t=(a,l)=>{let c=i.get(a),p=Kh(Ei(is[l])),m=e[a].col,u=[],g=[],x=c.index.array;for(let y=0;y<x.length;y+=3){let d=x[y]*4;(Kh([m[d],m[d+1],m[d+2]])===p?u:g).push(x[y],x[y+1],x[y+2])}return[u,g].map(y=>{let d=new on;for(let f of["position","nrm","col"])d.setAttribute(f,c.attributes[f]);return d.setIndex(y),d})},[n,s]=t("uteFront","teal"),[r,o]=t("uteBack","tray");return{panels:n,front:s,tray:r,back:o}}function Df(){let i=["teal","tray"].map(t=>{let n=ut({lump:.45,freq:.36,paint:!0});return n.userData.own=Ei(is[t]).map(s=>s/255),n}),e=t=>{let n=Hi.find(r=>r.id===t)||Hi[0],s=Ei(n.c).map(r=>r/255);i.forEach((r,o)=>{let a=o===1&&!n.kind,l=a?r.userData.own:s;r.uniforms.uTint.value.set(...l.map((c,p)=>(c/r.userData.own[p])**2)),r.uniforms.uKind.value=a?0:n.kind||0})};return e("teal"),{mats:i,set:e}}var Nf="outback-treasure-hunt",et={coins:0,owned:[],looks:Qh.map(i=>({...i})),ute:"teal",dry:4},rc=(i,e)=>Number.isInteger(i)&&i>=0&&i<e?i:0,W_=(i,e)=>{i=i&&typeof i=="object"?i:{};let t=(n,s)=>Object.prototype.hasOwnProperty.call(s,i[n])?i[n]:e[n];return{hat:t("hat",ki),hair:t("hair",wr),top:t("top",Ds),legs:t("legs",Er),skin:rc(i.skin,Tr.length),tint:rc(i.tint,Ls.length),dye:i.dye===void 0?e.dye:rc(i.dye,Ns.length)}};try{let i=JSON.parse(localStorage.getItem(Nf));if(i&&typeof i=="object"){et.coins=Number.isInteger(i.coins)&&i.coins>=0?Math.min(i.coins,99999):0;let e=[...Ar,...Hi].filter(t=>t.price).map(t=>t.id);et.owned=Array.isArray(i.owned)?e.filter(t=>i.owned.includes(t)):[],i.dry!==void 0&&(et.dry=rc(i.dry,6)),et.looks=Qh.map((t,n)=>W_(Array.isArray(i.looks)?i.looks[n]:null,t)),Hi.some(t=>t.id===i.ute&&(!t.price||et.owned.includes(t.id)))&&(et.ute=i.ute)}}catch{}var oc=0,Rr=()=>{clearTimeout(oc),oc=0;try{localStorage.setItem(Nf,JSON.stringify(et))}catch{}},Ao=()=>{oc||(oc=setTimeout(Rr,1500))};addEventListener("pagehide",Rr);document.addEventListener("visibilitychange",()=>{document.hidden&&Rr()});var X_=[.88,.604,.852,.8,.904,.768,.855,.788,.809,.843],Us=(i,e)=>{let t=String(e);i.dataset.n!==t&&(i.dataset.n=t,i.setAttribute("aria-label",t),i.setAttribute("role","img"),i.replaceChildren(...[...t].map(n=>{let s=document.createElement("i"),r=X_[n];return s.className="digit",s.style.backgroundPosition=`${n*100/9}% 0`,s.style.margin=`-.1em ${((r-1.2)/2).toFixed(3)}em`,s})))};var Gn=i=>document.getElementById(i),{sin:gn,cos:ac,PI:Fs,min:eu,max:Uf,exp:Bf,abs:Ff}=Math,Of=(i,e)=>1-Bf(-i*e),lc=["hat","hair","top","legs"],q_={hat:ki,hair:wr,top:Ds,legs:Er};function zf({kit:i,near:e,blob:t,shadowMap:n,ute:s,paint:r,onDone:o,onCoins:a}){let l=new gs,c=new an(17,16/9,1,200),p=Gn("builder"),m=new $e(new Mn(2,2),new Zt({depthWrite:!1,depthTest:!1,uniforms:{a:{value:1.78},uDent:pt.uDent},vertexShader:"varying vec2 p; void main(){ p = position.xy; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:`uniform float a; uniform sampler2D uDent; varying vec2 p; void main(){ vec2 q = vec2(p.x * a, p.y); vec4 t = texture2D(uDent, q * 0.42 + 0.2), s = texture2D(uDent, q * vec2(0.10, 0.25) + 0.6); // rolled flat and patted down by hand, paler where the light falls
      float d = length((p - vec2(-0.49, 0.05)) * vec2(a, 1.15)) + (s.a - 0.5) * 0.5; vec3 c = mix(vec3(0.99, 0.87, 0.62), vec3(0.94, 0.65, 0.40), smoothstep(0.1, 1.5, d)); c = mix(c, vec3(0.86, 0.50, 0.33), smoothstep(-0.55, -1.25, p.y + (s.z - 0.55) * 0.3) * 0.8);
      gl_FragColor = vec4(c * (1.0 + dot(vec2(0.5) - t.xy, vec2(-0.6, 0.8)) * 0.62 + (t.z - 0.55) * 0.20), 1.0); }`}));m.renderOrder=-10,m.frustumCulled=!1,l.add(m);let u=ut({lump:.4,freq:.7,round:!0}),g=To(e,u),x=new $e(i.get("stand"),ut({lump:.4,freq:.4,round:!0}));l.add(g.root,x);let y=new Mn(1,1);y.rotateX(-Fs/2);let d=new $e(y,jn(t,.8));d.position.y=.012,d.renderOrder=-4,x.renderOrder=-8,l.add(d);let f=new jr(3.7,40);f.rotateX(-Fs/2);{let G=f.attributes.position,se=Oi.ute;for(let X=0;X<G.count;X++)f.attributes.uv.setXY(X,(G.getX(X)/se+1)/8,1-(G.getZ(X)/se+1)/8)}let S=new $e(f,jn(n,.8));S.renderOrder=-4,l.add(S);let C=new K(0,-1,0),R=new K,I=new ln,M=new K,h={on:!1,who:0,t:0,air:0,up:0,pop:9,party:0,home:null,look:null,before:null,ute:"teal",turn:0},w=(G,se)=>{let X=document.createElement("div");X.innerHTML=G;let ce=X.firstElementChild;return se.appendChild(ce),ce},D=lc.flatMap((G,se)=>[-1,1].map(X=>{let ce=w(`<button class="arr r${se} ${X<0?"l":""}" aria-label="${X<0?"previous":"next"} ${G}"><img src="${p.dataset.arrow}" alt=""></button>`,p);return ce.onclick=()=>Ie(G,X),ce}));lc.forEach((G,se)=>{let X=w(`<img class="what r${se}" src="${p.dataset[G]}" alt="">`,p);X.onclick=()=>Ie(G,1)});let A=Array.from({length:12},(G,se)=>{let X=w('<button class="tile"><i></i><span></span></button>',Gn("shelf"));return X.onclick=()=>Ue(se),X}),O=["skin","tint","dye"].map(G=>{let se=Gn("pot-"+G);return se.onclick=()=>le(G),se}).map(G=>{let se=G.querySelector("canvas"),X=se.getContext("2d"),ce=new Image,Ne="#fff",Ce=()=>{if(!ce.naturalWidth)return;let[Fe,ke]=[se.width,se.height];X.globalCompositeOperation="source-over",X.clearRect(0,0,Fe,ke),X.drawImage(ce,0,0,Fe,ke),X.globalCompositeOperation="multiply",X.fillStyle=Ne,X.fillRect(0,0,Fe,ke),X.globalCompositeOperation="destination-in",X.drawImage(ce,0,0,Fe,ke)};return ce.onload=Ce,ce.src=se.dataset.pot,Fe=>{Fe!==Ne&&(Ne=Fe,Ce())}}),F=[0,1,2].map(G=>{let se=Gn("who"+G);return se.onclick=()=>{h.who!==G&&(H(),Y(G),yr())},se});Gn("done").onclick=()=>{H(),ae(),o()},Gn("buy").onclick=fe;let V=G=>!G.price||et.owned.includes(G.id),q=G=>Ar.find(se=>se.id===G&&!V(se)),oe=()=>h.who===2?Hi.find(G=>G.id===h.ute&&!V(G)):h.look&&["hat","top","legs"].map(G=>q(h.look[G])).find(Boolean);function H(){if(h.who===2)oe()&&(h.ute=et.ute),et.ute=h.ute,r.set(h.ute);else if(h.look){for(let G of["hat","top","legs"])q(h.look[G])&&(h.look[G]=h.before[G]);et.looks[h.who]=h.look}}let ae=()=>Rr();function Y(G){h.who=G,h.ute=et.ute,G<2?(h.look={...et.looks[G]},h.before={...h.look},g.wear(h.look)):h.look=null,g.root.visible=G<2,s.visible=G===2,h.pop=0,p.classList.toggle("car",G===2),F.forEach((se,X)=>se.classList.toggle("on",X===G)),de()}function de(){let G=h.who===2?Hi:Ar,se=oe();if(A.forEach((X,ce)=>{let Ne=G[ce],Ce=ce+(h.who===2?12:0),Fe=h.who===2?h.ute===Ne.id:lc.every(ke=>ke==="hair"||h.look[ke]===Ne.wear[ke]);X.firstChild.style.backgroundPosition=`${Ce%6*20}% ${Math.floor(Ce/6)*100/3}%`,X.classList.toggle("on",Fe),V(Ne)?(X.lastChild.textContent="",delete X.lastChild.dataset.n):Us(X.lastChild,Ne.price),X.setAttribute("aria-label",Ne.id)}),h.look){let X=Ds[h.look.top],ce=is[Object.keys(X.dye)[0]];[Tr[h.look.skin],Ls[h.look.tint],Ns[h.look.dye]||ce].forEach((Ne,Ce)=>O[Ce](Ne))}Gn("buy").style.display=se?"":"none",se&&(Us(Gn("cost2"),se.price),Gn("buy").classList.toggle("poor",et.coins<se.price)),Us(Gn("jar"),et.coins)}let Se=()=>{h.look?g.wear(h.look):r.set(h.ute),h.pop=0,de()};function Ie(G,se){{let X=Object.keys(q_[G]).filter(Ne=>!q(Ne)),ce=X.indexOf(h.look[G]);h.look[G]=X[(ce+se+X.length)%X.length]}h.air=G==="hair"?4:0,Rs(),Se()}function Ue(G){if(h.who===2){let se=Hi[G];if(h.ute===se.id&&!V(se))return fe();h.ute=se.id}else{let se=Ar[G];if(!V(se)&&lc.every(X=>X==="hair"||h.look[X]===se.wear[X]))return fe();Object.assign(h.look,se.wear,{dye:G?0:h.look.dye})}h.air=0,Mr(),Se()}function le(G){let se={skin:Tr,tint:Ls,dye:Ns}[G].length;h.air=G==="tint"?4:0,G==="tint"&&h.look.hair==="bald"?h.look.hair="short":h.look[G]=(h.look[G]+1)%se,Mr(),Se()}function fe(){let G=oe();if(!G)return;let se=X=>{X.classList.remove("no"),X.offsetWidth,X.classList.add("no")};if(et.coins<G.price){wo(),se(Gn("buy")),se(Gn("jar").parentNode);return}et.coins-=G.price,et.owned.push(G.id),a(),Kl(eu(8,G.price)),Cs(),h.party=2.2,h.pop=0,H(),Rr(),de()}return{S:h,scene:l,camera:c,redress(){h.look&&g.wear(h.look)},open(G=0){h.on=!0,h.t=0,h.air=h.up=0,h.home=s.parent,l.add(s),s.position.set(0,0,0),s.rotation.set(0,0,0),s.scale.set(1,1,1);for(let se of s.children)se.position.z=0,se.rotation.x=0;document.body.classList.add("build"),Y(G)},close(){h.on=!1,h.home.add(s),s.visible=!0,document.body.classList.remove("build")},step(G){h.t+=G,h.pop+=G,h.party=Uf(0,h.party-G);let se=h.t,X=h.who===2,ce=innerHeight,Ne=eu(ce/100,innerWidth/178),Ce=X?8.4:3.3,Fe=X?28.7:11.3;pt.uTime.value=se;let ke=h.pop<.55?gn(h.pop/.55*Fs):0,He=h.pop<.9?.1*gn(h.pop*16)*Bf(-h.pop*4):0;if(X)s.position.y=.22*ke+(h.party>0?.2*Ff(gn(se*9)):0),s.scale.set(1-He*.3,1+He*.7,1-He*.3);else{let z=eu(1,h.pop/.75),Jt=(1-(1-z)*(1-z))*Fs*2,_t=h.party>0;g.root.rotation.y=Fs+.35+.42*gn(se*.6)+(h.pop<.75?Jt:0),g.root.position.y=.24*ke+(_t?.18*Ff(gn(se*9)):0),g.root.scale.set(1-He*.5,1+He,1-He*.5),g.head.rotation.set(0,.1*gn(se*.9),.05*gn(se*1.7)),g.legs.rotation.y=0,g.sway(se,3+4*ke),h.air=Uf(0,h.air-G),h.up+=((h.air>0?1:0)-h.up)*Of(h.air>0?9:12,G),!h.air&&h.up<.02&&(h.up=0),g.air(h.up,se),g.arms.forEach((mt,we)=>{let At=we?1:-1;_t||h.pop<.5?R.set(At*(.6+.2*gn(se*16)),1,.1):we&&se%9<1.6?R.set(.7+.3*gn(se*9),1,-.15):R.set(At*.62,-.8+.05*gn(se*2.2),-.05),I.setFromUnitVectors(C,R.normalize()),mt.quaternion.slerp(I,Of(12,G))})}let ft=X?3.75:.86;x.scale.set(ft,X?1.6:1,ft),d.scale.set(1.35,1,1.35),d.position.y=.014,d.visible=!X,S.visible=X,S.position.set(-bn[0]*s.position.y*.6,.03,-bn[2]*s.position.y*.6);let T=X?Fs+.8+.55*gn(se*.45):.35,Ke=43.5/100*Ce,Ve=X?.3:.12,Rt=ac(T),xt=X?gn(T):-gn(T),Mt=X?-gn(T):gn(T),Ge=ac(T),Pt=X?1.75:1.3;c.aspect=innerWidth/ce,c.fov=2*Math.atan(Ce/2*(ce/(100*Ne))/Fe)*180/Fs,c.near=Fe*.7,c.far=Fe*1.5,c.updateProjectionMatrix(),m.material.uniforms.a.value=c.aspect,M.set(Rt*Ke,Pt,xt*Ke),c.position.set(M.x+Mt*Fe*ac(Ve),Pt+gn(Ve)*Fe,M.z+Ge*Fe*ac(Ve)),c.lookAt(M)}}}var{min:r1,max:Y_,sin:kf,cos:Hf,random:as}=Math,Z_=i=>i<0?0:i>1?1:i,cc=i=>(i=Z_(i),i*i*(3-2*i)),Ro=(...i)=>new K(...i),nu={uSunC:Ro(.56,.52,.54),uSkyC:Ro(.46,.48,.58),uGndC:Ro(.36,.25,.22),uRimC:Ro(.34,.33,.42),uFogC:Gl("#ad948f")},$_=Object.fromEntries(Object.keys(nu).map(i=>[i,i==="uFogC"?Gl(Hh):pt[i].value.clone()])),Vf=40;function tu(i,e,t){let n=Vt(i),s=new so;s.index=n.index,s.setAttribute("position",n.attributes.position),s.setAttribute("nrm",n.attributes.nrm),s.instanceCount=e;let r=new Float32Array(e*4),o=11;for(let l=0;l<r.length;l++)o=o*16807%2147483647,r[l]=l%4===3?((l-3)/4+.5)/e:o/2147483647;s.setAttribute("seed",new _s(r,4));let a=new $e(s,new Zt({uniforms:{uTime:pt.uTime,uL:pt.uL,uSunC:pt.uSunC,uSkyC:pt.uSkyC,uGndC:pt.uGndC,uFogC:pt.uFogC,uDent:pt.uDent,uBend:pt.uBend,uRain:{value:0}},vertexShader:`attribute vec4 seed, nrm; uniform float uTime, uRain; varying vec3 vN, vC; varying vec2 vT; varying float vF; ${Wl}
      vec2 around(vec2 p){ return vec2(mod(p.x - cameraPosition.x, 40.0) - 20.0 + cameraPosition.x, mod(p.y - cameraPosition.z, ${Vf}.0) - 35.0 + cameraPosition.z); }
      mat2 turn(float a){ float c = cos(a), s = sin(a); return mat2(c, s, -s, c); }
      void main(){ vec3 w, N = nrm.xyz; ${t} vN = N; vT = (position.xy + position.zz * vec2(0.55, 0.45)) * 0.17 + seed.xz * 7.0; float shade = fract(seed.y * 23.0); vC = mix(vec3(0.055, 0.21, 0.44), vec3(0.13, 0.36, 0.58), shade); vF = smoothstep(60.0, 260.0, distance(w, cameraPosition)) * 0.44; w = bend(w); gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.0); }`,fragmentShader:`uniform sampler2D uDent; uniform vec3 uL, uSunC, uSkyC, uGndC, uFogC; varying vec3 vN, vC; varying vec2 vT; varying float vF;
      void main(){ vec4 t = texture2D(uDent, vT); vec3 N = normalize(normalize(vN) + vec3(0.5 - t.x, 0.5 - t.y, t.x - 0.5) * 1.5); vec3 sun = clamp(dot(N, uL) * vec3(0.74, 0.80, 0.83) + vec3(0.26, 0.20, 0.17), 0.0, 1.0);
      vec3 c = vC * (0.80 + 0.4 * t.z) * (uSunC * sun * 1.25 + mix(uGndC, uSkyC, N.y * 0.5 + 0.5) + 0.07); gl_FragColor = vec4(sqrt(mix(c, uFogC, vF)), 1.0); }`}));return a.frustumCulled=!1,a.visible=!1,a}function Gf({scene:i,M:e,world:t,camera:n}){let s=(M,h,w,D)=>`float big = fract(seed.x * 53.0); vec2 q = ${M===40?"around(seed.xz * 40.0)":`vec2(mod(seed.x * ${M}.0 - cameraPosition.x, ${M}.0) - ${M/2}.0 + cameraPosition.x, mod(seed.z * 120.0 - cameraPosition.z, 120.0) - 122.0 + cameraPosition.z)`}; float y = mod(seed.y * ${h}.0 - uTime * (14.0 + 5.0 * big), ${h}.0);
    float k = smoothstep(${w}, distance(q, cameraPosition.xz)) * step(seed.w, uRain) * (0.75 + 0.5 * big) * ${D}; vec3 p = position * vec3(0.15, 0.22 + 0.12 * fract(seed.z * 17.0), 0.15);
    mat2 spin = turn(seed.y * 40.0), tip = turn(-0.16 + (fract(seed.y * 37.0) - 0.5) * 1.1); p.xz = spin * p.xz; N.xz = spin * N.xz; p.xy = tip * p.xy; N.xy = tip * N.xy; w = vec3(q.x + y * 0.16, y, q.y) + p * k;`,r=tu(e.crumb,190,s(40,16,"2.5, 6.0","1.0")),o=tu(e.crumbFar,460,s(120,30,"28.0, 40.0","2.2")),a=tu(e.splat,90,`float t = uTime * 1.15 + seed.x * 7.0, id = floor(t), f = floor(fract(t) * 11.0) / 11.0; vec2 h = fract(sin(vec2(dot(vec2(id, seed.x), vec2(12.7, 311.7)), dot(vec2(id, seed.z), vec2(26.9, 183.3)))) * 4375.85), q = around(h * vec2(40.0, ${Vf}.0));
    float on = step(seed.w, uRain) * smoothstep(3.0, 6.0, distance(q, cameraPosition.xz)), out1 = f < 0.05 ? 0.45 : f < 0.14 ? 0.85 : 1.0, k = on * out1 * (1.0 - smoothstep(0.40, 0.88, f)) * (0.20 + 0.13 * fract(seed.y * 91.0)); float tall = f < 0.05 ? 2.6 : f < 0.14 ? 1.3 : 0.8;
    mat2 spin = turn(h.x * 40.0); vec3 p = position; p.xz = spin * p.xz; N.xz = spin * N.xz; w = vec3(q.x, 0.02, q.y) + vec3(p.x, p.y * tall, p.z) * k;`),l=new vt,c=ut({backdrop:!0,up:!0,round:!0,lump:.7,freq:.05,haze:.12,tint:[.33,.345,.43],glow:.03}),p=[],m=7,u=()=>(m=m*16807%2147483647)/2147483647;for(let[M,h,w,D]of[[215,33,1.75,.15],[170,32.5,1.6,.17],[128,31,1.35,.2]])for(let A=-1.75+u()*.1;A<1.75;A+=D*(.85+.3*u())){let L=M+u()*14,O=h+(u()-.5)*5;p.push({m:e[u()<.5?"cloud1Far":"cloud2Far"],x:kf(A)*L,y:O,z:-Hf(A)*L,s:w*(.85+.4*u()),r:-A+(u()-.5)*.5,tint:.8+u()*.2})}let g=new $e(Vt(yi(p)),c);g.frustumCulled=!1;let x={uDown:{value:0}},y=["bolt1","bolt2"].map(M=>new $e(Vt(e[M]),new Zt({uniforms:x,vertexShader:"attribute vec4 nrm; varying vec3 vN; varying float vH; void main(){ vH = position.y; vN = normalize(mat3(modelViewMatrix) * nrm.xyz); vec4 p = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * p; }",fragmentShader:"uniform float uDown; varying vec3 vN; varying float vH; void main(){ if (vH < 1.0 - uDown) discard; vec3 N = normalize(vN); float l = clamp(dot(N, vec3(-0.55, 0.45, 0.70)) * 0.75 + 0.25, 0.0, 1.0); gl_FragColor = vec4(mix(vec3(0.93, 0.58, 0.16), vec3(1.0, 0.93, 0.56), l), 1.0); }"}))),d=[r,o,a],f=new vt;f.add(...y),f.visible=!1,l.add(g,f),l.visible=!1,i.add(...d,l);for(let M of y)M.frustumCulled=!1;y.forEach(M=>{M.renderOrder=-8.4}),g.renderOrder=-8.3,a.renderOrder=-2,r.renderOrder=o.renderOrder=8;let S=Ro(),C={kind:"sun",cloud:0,wet:0,next:0,flash:9,boom:0},R=(M,h,w)=>{for(let L in nu)pt[L].value.lerpVectors($_[L],nu[L],M);pt.uSkyC.value.addScalar(h*.3),pt.uSunC.value.addScalar(h*.16),pt.uStorm.value=M,pt.uFlash.value=h,pt.uShade.value=1-.55*M,pt.uWet.value=w,c.uniforms.uGlow.value=.03+.22*h;let D=1-.3*w;t.ground.uniforms.uTint.value.set(D,D*.99,1-.24*w);let A=1-.5*M;t.clouds.uniforms.uTint.value.set(A,A,A*1.04)},I=M=>{C.kind=M,C.cloud=M==="sun"?0:M==="storm"?1:.78,C.wet=M==="sun"?0:1,C.next=3,C.flash=9,C.boom=0,t.rainy(C.wet>0)};return{S:C,plan(M){if(!M)return I("sun");if(et.dry>0)return et.dry--,Ao(),I("sun");et.dry=as()<.5?4:5,Ao(),I(as()<.55?"rain":"storm")},force:I,clear(){R(0,0,0),bo(0)},step(M){if(C.flash+=M,C.kind==="storm"&&(C.next-=M)<=0){C.next=8+as()*7,C.flash=0,C.boom=.9+as()*.9,n.getWorldDirection(S);let L=Math.atan2(S.x,-S.z)+(as()-.5)*.75,O=36,F=176,V=O*(1.15+as()*.3),q=as()<.5;f.position.set(kf(L)*F,-.075*F,-Hf(L)*F),f.rotation.y=-L,f.scale.set(as()<.5?-V:V,O+.075*F-1,V),y.forEach((oe,H)=>{oe.visible=H===0===q})}C.boom>0&&(C.boom-=M)<=0&&_f(.9);let h=C.flash,w=h<.12?cc(h/.12):Math.exp(-(h-.12)*4.2);x.uDown.value=cc(h/.13)*(h<.5?1.1:Y_(0,1.1*(1-cc((h-.5)/.3)))),R(cc(C.cloud),h<2?w:0,C.wet);let D=C.kind!=="sun",A=C.kind==="storm"?1:D?.7:0;for(let L of d)L.visible=D,L.material.uniforms.uRain.value=A;bo(A),l.visible=D,D&&l.position.set(n.position.x,0,n.position.z),f.visible=h<1.6},get wet(){return C.wet},get rain(){return r},showAll(M){for(let h of[...d,l,f,...y])h.visible=M}}}var ot=i=>document.getElementById(i),iu=i=>window.ASSETS&&window.ASSETS[i]||`${i}?v=${13}`,{min:xn,max:ti,abs:Tt,sin:nt,cos:Os,exp:ru,atan2:su,floor:Wf,PI:ni,hypot:hc,random:zt}=Math,kt=(i,e,t)=>i<e?e:i>t?t:i,Wt=(i,e,t)=>i+(e-i)*t,ii=(i,e)=>1-ru(-i*e),Fn=(i=0,e=0,t=0)=>new K(i,e,t);window.addEventListener("error",i=>{ot("stats").textContent=`problem: ${i.message} \xB7 v${13}`});window.addEventListener("unhandledrejection",i=>{ot("stats").textContent=`problem: ${i.reason&&i.reason.message||i.reason} \xB7 v${13}`});async function J_(){let i=ot("view"),e;try{e=new kl({canvas:i,antialias:!0,powerPreference:"high-performance",stencil:!1})}catch{ot("loading").classList.add("no"),ot("stats").textContent=`no 3D \xB7 v${13} \xB7 ${navigator.userAgent}`;return}e.outputColorSpace=ms,e.setPixelRatio(1),e.setClearColor(15771752,1);let t=new gs,n=new an(46,16/9,.5,700);pt.uTex.value=lf(),pt.uDent.value=cf(),pt.uBend.value=Vh;let s=v=>new Promise((N,$)=>new no().load(iu(v),N,void 0,()=>$(new Error(v)))),[r,o,a]=await Promise.all([window.ASSETS?Uint8Array.from(atob(window.ASSETS["models.bin"].split(",")[1]),v=>v.charCodeAt(0)).buffer:fetch(iu("models.bin")).then(v=>{if(!v.ok)throw new Error("models "+v.status);return v.arrayBuffer()}),s("shadows.png"),s("shadows2.png")]),l=Gh(r),c={};for(let v of["coin","coinFar","puff"])c[v]=Vt(l[v]);let p=jh(l);for(let v of["hatBush","hatCap","hatPink"])c[v]=p.get(v);let m=gf(t,l,o),u=Gf({scene:t,M:l,world:m,camera:n}),g=ut({lump:.45,freq:.36,round:!0}),x=ut({lump:.4,freq:.7,round:!0}),y=new vt;y.name="ute",t.add(y);let d=Lf(p,l),f=Df();f.set(et.ute);let S=[["panels","front"],["tray","back"]].map((v,N)=>{let $=new vt,J=new vt;return J.add(new $e(d[v[0]],f.mats[N]),new $e(d[v[1]],g)),$.add(J),y.add($),{g:$,shell:J}}),C=S[1].shell,R=rf.map(([v,N,$],J)=>{let he=new vt,Te=new $e(p.get("wheel"),x);return he.position.set(v,N,$),he.add(Te),S[J<2?0:1].g.add(he),{hub:he,w:Te}}),I=null,M=!1,h={get:(v,N)=>(M&&I?I:p).get(v,N)},w=To(h,x),{root:D,chest:A,head:L,arms:O}=w;D.position.set(...Bh),C.add(D);let F=To(p,ut({lump:.4,freq:.7,round:!0,tint:[.74,.7,.72]}),{seated:!0});F.root.position.set(.44,.85,-.5),F.root.scale.setScalar(.82),S[0].shell.add(F.root);let V,q=v=>{if(v=v&&!!I,v!==M){M=v;for(let N of["hatBush","hatCap","hatPink"])c[N]=h.get(N);c.mine=sc(h,et.looks[0]),w.wear(et.looks[0]),V=void 0}},oe=()=>{c.mine=sc(h,et.looks[0]),w.wear(et.looks[0]),F.wear(et.looks[1]),F.arms.forEach((v,N)=>{let $=N?1:-1;v.quaternion.setFromUnitVectors(Fn(0,-1,0),Fn(-$*.06,-.16,-1).normalize())}),f.set(et.ute),V=void 0};oe();let H=(()=>{let v=new Mn(Oi.ute*2,Oi.ute*2);v.rotateX(-ni/2);let N=v.attributes.uv;for(let J=0;J<4;J++)N.setXY(J,N.getX(J)/4,.75+N.getY(J)/4);let $=new $e(v,jn(o,.66));return $.position.y=.055,$.renderOrder=-3,$.material.depthTest=!1,$.frustumCulled=!1,t.add($),$})();for(let v of[y])v.traverse(N=>{N.frustumCulled=!1});let ae=10,Y=12,de=56,Se=40,Ie=56,Ue=(v,N,$)=>{let J=new vs(v,N,$);return J.frustumCulled=!1,J.instanceMatrix.setUsage(ph),t.add(J),J},le=Ue(c.coin,ut({lump:.5,freq:.62,glow:.07}),ae+Y),fe=Ue(c.coinFar,le.material,ae+Y),G=Ue(c.puff,ut({tint:[.8,.29,.12],lump:.6,freq:.32,glow:.12}),de),se=Ue(Vt(l.crumb),ut({tint:[.93,.5,.012],lump:.8,freq:.3,glow:.12}),Se),X=(()=>{let N=new Uint8Array(4096);for(let J=0;J<1024;J++){let he=hc(J%32-15.5,Wf(J/32)-15.5)/15.5;N[J*4]=255*kt(1-he,0,1)**1.3*1,N[J*4+3]=255}let $=new Jn(N,32,32);return $.magFilter=$.minFilter=Yt,$.needsUpdate=!0,$})(),ce=new Mn(1,1);ce.rotateX(-ni/2);let Ne=Ue(ce,jn(X,.7),ae+Y);Ne.position.y=.07,Ne.renderOrder=-3,Ne.material.depthTest=!1;let Ce=Ue(Vt(l.crumb),ut({tint:[.1,.31,.54],lump:.8,freq:.3,glow:.12}),Ie),Fe=[],ke=[],He=[],ft=[];for(let v=0;v<Ie;v++)ft.push({t:9,life:1});for(let v=0;v<de;v++)ke.push({t:9,life:1});for(let v=0;v<Se;v++)He.push({t:9,life:1});let T={stage:"go",run:20,hat:c.mine?"mine":null,lost:!1,y:0,vy:0,gap:0,shock:0,slowT:0,slowV:0,peek:0,dodge:1,wet:!1,plan:{hat:0,cut:1},tally:{},mode:"title",s:20,o:0,vo:0,skid:0,drift:0,speed:8,wheel:0,steer:0,yaw:0,lean:0,count:0,nextCoin:0,nextS:0,grab:0,party:0,view:0,time:0,camYaw:Ts(20),puffT:0,face:.5},Ke={x:0,y:0,seen:!1},Ve={l:0,r:0},Rt=1e6;function xt(v){if(v.fly=-1,v.big=1,v.drop=1,v.pay=-1,v.extra){v.s=Rt;return}let N=T.nextCoin++,$=T.mode==="drive"||T.mode==="both"&&N%2===0;v.i=N;let J;if(T.mode!=="title")for(;;){if(J=T.run+T.nextS-T.s,J>mn-26){v.s=Rt;return}if(!(os.find(Te=>Tt(J-Te.at)<13)||br.find(Te=>Tt(J-Te.at)<8)))break;T.nextS+=3}if(v.s=T.nextS,$){v.o=3.4*nt(N*.95)+.9*nt(N*2.3),v.y=1.35,T.nextS+=T.mode==="both"?12:17;let he=Ps.find(Te=>J>Te.at-30&&J<Te.at+10);he&&(v.o=-he.side*3.3)}else{let he=N%2?1:-1;v.o=he*(3.3+2.9*Tt(nt(N*1.7)))*(T.mode==="both"&&N%4===1?-1:1),v.y=1.9+1.7*Tt(nt(N*2.9+1)),T.nextS+=12}}function Mt(v){T.nextS=T.s+v,T.nextCoin=0,Fe.length=0;for(let N=0;N<ae+Y;N++){let $={extra:N>=ae,i:N,o:0,y:1.35};xt($),Fe.push($)}}Mt(40);function Ge(v){T.paused=!1,T.mode=v,T.stage="go",document.body.className=v;let N=v!=="title";Object.assign(T,{s:N?0:20,run:N?0:20,o:0,vo:0,skid:0,drift:0,yaw:0,y:0,vy:0,gap:0,shock:0,slowT:0,peek:0,party:0,grab:0,hat:c.mine?"mine":null,lost:!1,view:N?1:0,speed:N?2:8,tally:{},plan:{hat:zt()<.6?0:1,cut:zt()<.4?0:1}}),T.camYaw=Ts(T.s),u.plan(N);for(let $ of[ke,He,ft])for(let J of $)J.t=9;at&&at.fresh(),z.price(0),Pt(et.coins,!0),Mt(34),De.fresh(),Ke.x=0,Ke.seen=!1,At=null,y.visible=!0}let Pt=(v,N)=>{T.count=et.coins=v,N||Ao(),Us(ot("count"),v);let $=ot("counter");$.classList.remove("bump"),$.offsetWidth,v&&!N&&$.classList.add("bump")},z={mateHead(v,N){L.updateWorldMatrix(!0,!1),v.set(0,N?0:.3,0).applyMatrix4(L.matrixWorld)},slow(v,N){T.slowV=v,T.slowT=N},hop(v){T.vy=v,T.y=ti(T.y,.01)},party(v){T.party=v},count(v){T.tally[v]=(T.tally[v]||0)+1},price(v){ot("price").style.display=v?"":"none",Us(ot("cost"),v)},spill(){let v=xn(5,T.count);if(!v){wo();return}let N=0;z.mateHead(Vi);for(let $ of Fe){if(N>=v)break;!$.extra||$.s!==Rt||$.pay>=0||(Object.assign($,{s:T.s+14+N*5,o:kt(T.o*.5+(N%2?1:-1)*(.6+zt()*2.4),-4,4),y:1.35,drop:0,wait:N*.05,from:Vi.clone()}),N++)}Pt(T.count-N),wo(),bf(N)},pay(v,N){let $=0;z.mateHead(Vi);for(let J of Fe){if($>=v)break;!J.extra||J.s!==Rt||J.pay>=0||(Object.assign(J,{pay:0,wait:$*.11,from:Vi.clone(),to:N.clone()}),$++)}Pt(T.count-v)},puffs(v,N){for(let $ of ke){if(!N)break;if($.t<$.life)continue;N--;let J=zt()*6.283;Object.assign($,{t:0,life:.7+zt()*.4,x:v.x+Os(J)*.4,y:.25,z:v.z+nt(J)*.4,vx:Os(J)*3,vy:.8+zt(),vz:nt(J)*3,size:.45+zt()*.4,r:zt()*6})}},drops(v,N,$,J){for(let he of ft){if(!N)break;if(he.t<he.life)continue;N--;let Te=zt()*6.283,Re=.4+zt()*.6;Object.assign(he,{t:0,life:J?.45:.8,x:v.x,y:v.y,z:v.z,vx:Os(Te)*$*Re,vz:nt(Te)*$*Re,vy:(J?1.6:3)+zt()*$,size:(J?.1:.16)+zt()*.14})}},burst:(...v)=>mt(...v)};function Jt(v,N){v.fly>=0||v.drop<1||(v.fly=0,v.from=Fn(Ot(v.s)+v.o,v.y,-v.s),T.grab=.45,T.target=v,N||Rs())}function _t(v,N){Pt(T.count+1),Jl(T.count-1),mt(N,7,3),T.count%10===0&&(T.party=2.2,Cs(),mt(N,26,6)),xt(v)}function mt(v,N,$){for(let J of He){if(!N)break;if(J.t<J.life)continue;N--;let he=zt()*6.283,Te=zt();J.t=0,J.life=.6+zt()*.5,J.x=v.x,J.y=v.y,J.z=v.z,J.vx=Os(he)*$*Te,J.vz=nt(he)*$*Te-T.speed*.8,J.vy=2+zt()*$,J.size=.12+zt()*.14}}let we=()=>{let v=null,N=1,$=Fn(),J=n.aspect;for(let he of Fe){if(he.fly>=0||he.drop<1||he.s-T.s>62||($.set(Ot(he.s)+he.o,he.y-uf(Ot(he.s)+he.o,-he.s,n.position),-he.s).project(n),$.z>1||Tt($.x)>1.1))continue;let Re=hc(n.position.x-Ot(he.s)-he.o,n.position.z+he.s),Be=.6/(Re*.4245),Ae=hc(($.x-Ke.x)*J,$.y-Ke.y)/ti(.17,Be*1.7);Ae<N&&(N=Ae,v=he)}return v},At=null,Q="remote",ge=v=>{Q="remote",Ke.x=v.clientX/innerWidth*2-1,Ke.y=1-v.clientY/innerHeight*2,Ke.seen=Ke.steer=!0,Ve.l=Ve.r=0},E=window.PointerEvent?"pointer":"mouse";addEventListener(E+"move",ge,{passive:!0}),addEventListener(E+"down",v=>{if(ge(v),So(),pe.S.on||T.paused||v.target.closest&&v.target.closest("button")||at.press(!0)||T.mode!=="collect"&&T.mode!=="both")return;let N=we();N?Jt(N):(vr(),T.grab=.25,T.target=null)});let _=!1,U=v=>{_||(_=!0,So(),yr(),v!=="title"&&ue(),ot("wipe").className="on",setTimeout(()=>{typeof v=="function"?v():Ge(v),setTimeout(()=>{ot("wipe").className="",_=!1},90)},230))},ue=()=>{try{if(!document.fullscreenElement){let v=document.documentElement.requestFullscreen();v&&v.catch(()=>{})}}catch{}};ot("drive").onclick=()=>U("drive"),ot("collect").onclick=()=>U("collect"),ot("both").onclick=()=>U("both"),ot("build").onclick=ot("me").onclick=()=>U(()=>pe.open(T.mode==="drive"?1:0)),ot("home").onclick=ot("home2").onclick=()=>U("title"),ot("again").onclick=()=>U(T.mode),ot("pads").onclick=()=>{So(),yr(),setTimeout(()=>{location.href=`pads.html?v=${13}`},150)};let re={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]},k=()=>pe.S.on||T.paused||T.mode==="title"||T.stage==="end",j=v=>{v===!!T.paused||v&&(_||pe.S.on||T.mode==="title"||T.stage==="end")||(T.paused=v,document.body.classList.toggle("paused",v),v?($l(!1,0),bo(0),Ve.l=Ve.r=0):(Ke.seen=!1,document.activeElement&&document.activeElement.blur()),yr())};ot("onward").onclick=()=>j(!1),ot("home3").onclick=()=>U("title"),addEventListener("keydown",v=>{let N=re[v.key];if(v.key==="Enter"&&!k()&&!(document.activeElement&&document.activeElement.closest("button"))&&!v.repeat){v.preventDefault(),at.press(!1);return}if(N){if(v.preventDefault(),k()){Q="pad",v.repeat||te(...N);return}N[0]&&(N[0]<0?Ve.l=1:Ve.r=1,v.repeat||at.pick(N[0]))}});function te(v,N){let $=document.activeElement,J=[...document.querySelectorAll("button")].filter(ze=>ze.offsetWidth&&getComputedStyle(ze).visibility!=="hidden"),he=ze=>{let Qe=ze.getBoundingClientRect();return[Qe.left+Qe.width/2,Qe.top+Qe.height/2]};if(!J.includes($)){(pe.S.on?ot("shelf").firstChild:T.paused?ot("onward"):T.stage==="end"?ot("again"):v>0?ot("collect"):ot("drive")).focus({focusVisible:!0});return}let[Te,Re]=he($),Be=null,Ae=1e9;for(let ze of J){if(ze===$)continue;let[Qe,Ye]=he(ze),Je=(Qe-Te)*v+(Ye-Re)*N,Nt=Tt((Qe-Te)*N)+Tt((Ye-Re)*v);if(Je<8||Nt>Je*2.2)continue;let Le=Je+Nt*1.8;Le<Ae&&(Ae=Le,Be=ze)}Be&&(Be.focus({focusVisible:!0}),Rs())}let W={x:0,tilt:0,on:!1,down:!1,side:0,wait:0,back:!1,wear:!1,again:0},xe=()=>{let v=document.activeElement&&document.activeElement.closest("button");return v&&v.offsetWidth&&getComputedStyle(v).visibility!=="hidden"?v:null},Ee=!1,P=()=>{let v=Q==="pad"&&k();if(v!==Ee&&(Ee=v,document.documentElement.classList.toggle("steer",v)),v&&!_&&!xe()){let N=pe.S.on?ot("shelf").firstChild:T.paused?ot("onward"):T.stage==="end"?ot("again"):ot("drive");N&&N.focus({focusVisible:!0})}};function ie(v){if(P(),(W.wait-=v)>0)return;let N=null,$=0,J=0,he=!1,Te=!1,Re=!1;try{for(let Ye of navigator.getGamepads?navigator.getGamepads():[])if(Ye&&Ye.connected&&Ye.axes.length>1&&Ye.buttons.length){let Je=Xt=>!!(Ye.buttons[Xt]&&Ye.buttons[Xt].pressed),Nt=(Je(15)?1:0)-(Je(14)?1:0)||Ye.axes[0],Le=(Je(13)?1:0)-(Je(12)?1:0)||Ye.axes[1];N=Ye,Tt(Nt)>Tt($)&&($=Nt),Tt(Le)>Tt(J)&&(J=Le),he=he||Je(0)||Je(1)||Je(2)||Je(3),Te=Te||Je(9),Re=Re||Je(8)}}catch{N=null}if(!!N!==W.on&&(W.on=!!N,document.documentElement.classList.toggle("pad",W.on)),!N){W.wait=.5,W.x=0;return}let Be=Q==="pad";(he||Te||Re||Tt($)>.5||Tt(J)>.5)&&(Q="pad"),W.x=Tt($)<.15?0:($-.15*Math.sign($))/.85;let Ae=Tt(J)>Tt($)&&Tt(J)>.6?Math.sign(J):0,ze=Ae?0:$>.6?1:$<-.6?-1:0,Qe=(ze||Ae)&&(ze!==W.side||Ae!==W.tilt);if(Qe?W.again=.45:(ze||Ae)&&k()&&(W.again-=v)<=0&&(W.again=.17,Qe=!0),Qe&&(k()?Be&&xe()&&te(ze,Ae):ze&&T.stage!=="go"&&at.pick(ze)),W.side=ze,W.tilt=Ae,he&&!W.down)if(So(),k()){let Ye=xe();Ye&&Ee&&Ye.click()}else at.press(!1);W.down=he,Te&&!W.back&&(pe.S.on?ot("done").click():T.stage==="end"?U("title"):j(!T.paused)),W.back=Te,Re&&!W.wear&&!pe.S.on&&!T.paused&&T.stage!=="end"&&ot(T.mode==="title"?"build":"me").click(),W.wear=Re,P()}addEventListener("keyup",v=>{v.key==="ArrowLeft"&&(Ve.l=0),v.key==="ArrowRight"&&(Ve.r=0)}),addEventListener("contextmenu",v=>v.preventDefault());let _e=[720,810,900,1080],ye=[24,25,30,48,50,60,72,75,90,100,120,144,165],Me=+new URLSearchParams(location.search).get("q")||0,be=!1,De={size:_e.length-1,good:0,need:4,wait:30,hold:0,slow:0,sum:0,trial:null,n:0,t0:0,last:0,low:0,skip:2,fps:0,hz:60,work:0,gaps:[],fresh(){this.low=0,this.skip=2,this.slow=this.sum=0,this.trial&&(this.size=this.trial.from,this.trial=null,me())},to(v){this.size=v,this.slow=this.sum=this.good=0,this.skip=1,me()},tick(v,N=0){if(!this.t0){this.t0=this.last=v;return}this.gaps.push(v-this.last),this.last=v,this.work+=N,this.n++;let $=v-this.t0;if($<1e3)return;this.fps=this.n*1e3/$;let J=this.work/this.n,he=this.gaps.sort((Be,Ae)=>Be-Ae),Te=1e3/he[Wf(he.length*.25)],Re=ye.find(Be=>Tt(Be-Te)<Be*.03);this.hz=Re||Math.round(Te),this.n=0,this.t0=v,this.work=0,this.gaps.length=0,this.skip>0?this.skip--:((!this.low||this.fps<this.low)&&(this.low=this.fps),!Me&&!be&&this.judge(this.fps)),ot("stats").textContent=`${Math.round(this.fps)} fps${this.low?` \xB7 lowest ${Math.round(this.low)}`:""} \xB7 ${i.height}p \xB7 screen ${this.hz} \xB7 work ${J.toFixed(1)} \xB7 v${13}`},judge(v){this.hold--;let N=this.hz>=48&&this.hz<60?this.hz:60;if(this.trial){let $=this.trial;if($.sum+=v,++$.n<2)return;this.trial=null,$.sum/2>$.before+2.5?(this.need=xn(90,this.need*4),this.good=0):(this.hold=this.wait,this.wait=xn(600,this.wait*4),this.to($.from))}else v<N*.9?(this.good=0,this.sum+=v,++this.slow>=2&&this.size>0&&this.hold<=0&&(this.trial={from:this.size,before:this.sum/this.slow,n:0,sum:0},this.to(ti(0,this.size-(this.size===_e.length-1?2:1))))):(this.slow=this.sum=0,v>N*.95&&++this.good>=this.need&&this.size<_e.length-1&&this.to(this.size+1))}};function me(){let v=innerWidth/innerHeight,N=Math.round(innerHeight*(devicePixelRatio||1)),$=Me||xn(be?1440:_e[De.size],N);e.setSize(Math.round($*v),$,!1),n.aspect=v,n.fov=v<1.4?62:46,n.updateProjectionMatrix()}addEventListener("resize",me),me(),document.addEventListener("visibilitychange",()=>{xf(document.hidden),De.n=0,De.t0=0,De.work=0,De.gaps.length=0,De.skip=2});let pe=zf({kit:p,near:{get:(v,N)=>(I||p).get(v,N)},blob:X,shadowMap:o,ute:y,paint:f,onCoins:()=>Pt(et.coins,!0),onDone:()=>U(()=>{let v=pe.S.hatWas,N=et.looks[0];pe.close(),be=!1,ve&&(ve.dispose(),ve=null),De.fresh(),me(),oe();let $=N.hat+N.dye;((T.mode==="title"||!T.lost)&&(T.hat==="mine"||!T.hat)||$!==v)&&(T.hat=c.mine?"mine":null,T.lost=!1,at.skipShop()),Pt(et.coins,!0),Ke.seen=!1,Ve.l=Ve.r=0,Lr=performance.now()})}),ve=null,Oe=new $e(new Mn(2,2),new Zt({depthTest:!1,depthWrite:!1,uniforms:{map:{value:null}},vertexShader:"varying vec2 p; void main(){ p = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:"uniform sampler2D map; varying vec2 p; void main(){ gl_FragColor = vec4(texture2D(map, p).rgb, 1.0); }"}));Oe.frustumCulled=!1,pe.paint=()=>{let v=i.width,N=i.height;ve?(ve.width!==v||ve.height!==N)&&ve.setSize(v,N):(ve=new yn(v,N,{samples:4,minFilter:Lt,magFilter:Lt}),e.properties.get(ve).__useRenderToTexture=!1),e.setRenderTarget(ve),e.render(pe.scene,pe.camera),e.setRenderTarget(null),Oe.material.uniforms.map.value=ve.texture,e.render(Oe,pe.camera)};let St=pe.open;pe.open=v=>{pe.S.hatWas=et.looks[0].hat+et.looks[0].dye,$l(!1,0),u.clear(),St(v),be=!0,De.fresh(),me()};let at=Pf({scene:t,M:l,geo:c,bigShadow:a,blob:X,G:T,ptr:Ke,camera:n,act:z}),Co=new Et,Cr=new ln,Io=new ln,Po=new Hn,Vi=Fn(),Ti=Fn(),si=Fn(),un=Fn(),Lo=Fn(0,-1,0),Ai=Fn(),Ir=Fn(),Pr=Fn(),Cn=Fn(),Gi=(v,N,$,J,he,Te,Re,Be,Ae=0,ze=0,Qe=0)=>{v.setMatrixAt(N,Co.compose(Vi.set($,J,he),Cr.setFromEuler(Po.set(Ae,ze,Qe)),Ti.set(Te,Re,Be)))},zs=v=>(v=kt(v,0,1),v*v*(3-2*v)),Do=v=>{let N=kt((v-.6)/.2,0,1),$=nt(N*ni);return{along:zs(v/.46),y:v<.3?5.7*nt(v/.3*ni/2):v<.6?Wt(5.7,2.3,((v-.3)/.3)**2):v<.8?2.3+.1*nt(N*38)*$:Wt(2.3,-5.2,((v-.8)/.2)**2),pitch:v<.14?.5*zs(v/.14):Wt(.5,-ni/2,zs((v-.14)/.38)),roll:.13*nt(N*32)*$}},No=.5;function ks(v){T.time+=v,pt.uTime.value=T.time,ie(v);let N=T.mode!=="title",$=T.mode==="drive"||T.mode==="both",J=at.leap(),he=T.mode==="drive"?13:T.mode==="both"?10:T.mode==="collect"?8.5:8;T.slowT=ti(0,T.slowT-v),T.shock=ti(0,T.shock-v),T.wet&&(he=xn(he,8.5)),T.slowT>0&&(he=xn(he,T.slowV));let Te=he;N&&(he=at.speed(he)),T.speed+=(he-T.speed)*ii(T.slowT>0||he<Te?7:1.7,v),he===0&&T.speed<.05&&(T.speed=0),J>=0&&(T.speed=0);let Re=J>=0?Do(J):null;Re?T.from||(T.from={o:T.o,run:T.run}):T.from=null,Re&&(T.vo=0,T.o=Wt(T.from.o,0,Re.along));let Be=1.2*nt(T.time*.5),Ae=null;$&&(T.mode==="drive"&&(Ve.l||Ve.r)&&T.stage==="go"&&(Ke.x=kt(Ke.x+(Ve.r-Ve.l)*v*1.4,-.75,.75),Ke.seen=!0),W.x?(Ae=Math.sign(W.x)*Math.pow(Tt(W.x),1.4),Be=T.o+Ae*3,Ke.steer=!1):T.mode==="drive"&&Ke.seen&&Ke.steer!==!1?Be=Ke.x*n.aspect*.4245*10.5/(1-No):(Be=W.on?T.o:0,W.on&&(Ae=0)),Be=kt(Be,-at.edge(-1),at.edge(1)));let ze=Be;N&&(Be=at.drift(Be));let Qe=$&&T.stage==="go"&&Be===ze,Ye=Math.sign(T.vo),Je=N&&Qe?u.wet:0,Nt=Ye&&T.o*Ye>at.edge(Ye)-.6?1:1-.62*Je,Le;if(Qe&&Ae!==null){let ee=kt(Ae*6.5,(-at.edge(-1)-T.o)*3,(at.edge(1)-T.o)*3);Le=(ee-T.vo)*(Tt(ee)<Tt(T.vo)?8:5)*Nt,T.skid=ee-T.vo}else{let ee=Qe?4.4:$&&T.stage==="go"?6.5:2.4,rt=(Be-T.o)*ee/2;Le=((Qe?kt(rt,-7.5,7.5):rt)-T.vo)*2*ee*Nt,T.skid=kt(rt,-7.5,7.5)-T.vo}if(T.drift+=(kt(T.skid*.055,-.26,.26)*Je-T.drift)*ii(6,v),T.vo=kt(T.vo+Le*v,-11,11),T.stage==="go"||J>=0?T.o+=T.vo*v:T.vo=0,T.s+=T.speed*v,T.run+=T.speed*v,T.s>yt){T.s-=yt,N||(T.run-=yt),T.nextS-=yt;for(let ee of Fe)ee.s!==Rt&&(ee.s-=yt),ee.from&&(ee.from.z+=yt);for(let ee of[ke,He,ft])for(let rt of ee)rt.z+=yt}(T.y>0||T.vy>0)&&(T.vy-=17*v,T.y+=T.vy*v,T.y<=0&&(T.y=0,T.vy<-2.4?(T.vy*=-.38,T.y=.01,vr(),Tt(T.o)<Dt&&!T.wet&&z.puffs(Cn.set(Ot(T.s)+T.o,0,-T.s+1),5)):T.vy=0));let Xt=Ts(T.s),it=Ot(T.s)+T.o,_n=-T.s,en=su(Xt*ti(T.speed,1)+T.vo,ti(T.speed,1));T.yaw+=(en-T.yaw)*ii(16,v),T.steer+=(kt((Be-T.o)*.16+(Ts(T.s+6)-Xt)*1.2,-.55,.55)-T.steer)*ii(18,v),T.lean+=(kt(-Le*.0016,-.09,.09)-T.lean)*ii(9,v);let ls=Tt(T.o)<Dt-.6,On=ls?.012:.03,Ct=T.time,st=Re?Re.y:T.y,qt=Re?_n-Re.along*(mn-1.5-T.from.run):_n,En=Re?Wt(it,Ot(T.s+mn-T.run),Re.along):it;y.visible=J<1;let wt=(-T.yaw-T.drift)*(Re?1-Re.along:1);y.position.set(En,st,qt),Re?y.rotation.set(Re.pitch,wt,Re.roll,"YXZ"):y.rotation.set(kt(T.vy*.02,-.12,.12),wt,0,"YXZ"),H.position.set(En-bn[0]*st*.6,.055,qt-bn[2]*st*.6),H.rotation.y=wt,H.visible=J<.36;let Ht=xn(1,T.speed/6),Bn=On*(nt(Ct*21)+nt(Ct*33.7))*Ht+.006*nt(Ct*40)+.012;for(let ee of S)ee.shell.position.y=Bn,ee.shell.rotation.set(On*.35*nt(Ct*17)*Ht,0,-T.lean+On*.4*nt(Ct*13.3)*Ht);S[0].g.position.z=-T.gap,S[1].g.position.z=T.gap*.85,S[0].g.rotation.x=kt(T.gap,-.2,1.3)*.14,S[1].g.rotation.x=-kt(T.gap,-.2,1.3)*.12,y.scale.z=T.gap<0?1+T.gap:1,T.wheel-=T.speed*v/.52,R.forEach((ee,rt)=>{ee.w.rotation.x=T.wheel,ee.hub.rotation.y=rt<2?-T.steer:0});let ri=T.grab>0&&T.target?T.target:null,ou=1e9;if(!ri)for(let ee of Fe){let rt=ee.s-T.s;ee.fly<0&&ee.drop>=1&&rt>-2&&rt<26&&rt<ou&&(ou=rt,ri=ee)}T.grab=ti(0,T.grab-v),T.party=ti(0,T.party-v),y.updateMatrixWorld();let Hs=.35*nt(Ct*.6),Uo=0,Nr=0,Xf=0;ri&&(un.set(Ot(ri.s)+ri.o,ri.y,-ri.s),D.worldToLocal(un),Hs=kt(su(un.x,-un.z+1.5)*1.15,-1.7,1.7),Nr=kt(1-(hc(un.x,un.z)-3)/14,.25,1),Uo=kt((un.y-1)*.12,0,.5)),T.mode==="title"&&(Hs=nt(Ct*.7)*.5),at.lookAtStall?(Hs=1.25,Uo=.15,Nr=0):(T.stage==="chest"||T.stage==="open")&&(Hs=0,Nr=0),T.party>0&&(Hs=T.party>.5?ni-.35:0),q(T.stage==="shop"),T.hat!==V&&(V=T.hat,w.setHat(T.hat?c[T.hat]:null,T.hat==="mine"?(ki[et.looks[0].hat]||{}).over:"top")),w.sway(Ct,T.speed*.5),F.head.rotation.y=kt(-T.steer*.7,-.4,.4),T.face+=(Hs-T.face)*ii(T.party?7:8,v),A.rotation.y=-T.face,L.rotation.set(-Uo*.6,0,.05*nt(Ct*3)),w.legs.rotation.y=-T.face*.75,D.position.y=Bh[1]+(T.party>0?Tt(nt(Ct*9))*.28:0)+ti(0,C.position.y);let Fo=T.grab>0;O.forEach((ee,rt)=>{let It=rt?1:-1,tn=rt===1;Xf=tn,T.shock>0?un.set(It*(.35+.1*nt(Ct*30)),1,-.1):T.party>0?un.set(It*(.55+.25*nt(Ct*16)),1,.1):T.mode==="title"&&tn?un.set(.75+.35*nt(Ct*7),1,-.2):tn&&(Nr>0||Fo)?un.set(.25,Wt(-.1,.75,Fo?1:Nr)+Uo,Fo?-1.1:-.75):un.set(It*.85,-.75+.08*nt(Ct*5),.15),Io.setFromUnitVectors(Lo,un.normalize()),ee.quaternion.slerp(Io,ii(Fo?26:9,v))}),O[1].updateWorldMatrix(!0,!1),si.set(0,-.55,0).applyMatrix4(O[1].matrixWorld),At=(T.mode==="collect"||T.mode==="both")&&Ke.seen&&T.stage==="go"?we():null;let Wn=0,au=0,lu=0;if(Fe.forEach(ee=>{let rt=Ot(ee.s)+ee.o,It=ee.y+.12*nt(Ct*2.6+ee.i),tn=-ee.s,nn=1,Wi=.55*nt(Ct*2.1+ee.i*.8);if(ee.pay>=0){ee.wait-=v,ee.wait<0&&(ee.pay+=v/.55);let sn=xn(1,ee.pay);rt=Wt(ee.from.x,ee.to.x,sn),It=Wt(ee.from.y,ee.to.y,sn)+nt(sn*ni)*1.6,tn=Wt(ee.from.z,ee.to.z,sn),nn=ee.pay>0?.75:0,Wi=sn*10,ee.pay>=1&&(ee.pay=-1,nn=0)}else if(ee.drop<1){ee.wait-=v,ee.wait<0&&(ee.drop=xn(1,ee.drop+v/.75));let sn=ee.drop;rt=Wt(ee.from.x,rt,sn),tn=Wt(ee.from.z,tn,sn),It=Wt(ee.from.y,ee.y,sn)+nt(sn*ni)*3,nn=ee.wait<0?xn(1,sn*8):0,Wi=sn*12}else if(ee.fly<0){let sn=ee.s-T.s-.6;$&&T.stage==="go"&&Tt(sn)<2.3&&Tt(ee.o-T.o)<2.7?Jt(ee,!0):sn<-10&&xt(ee),ee.big+=((ee===At?1.4:T.mode==="collect"?1.12:1)-ee.big)*ii(14,v),nn=T.mode==="title"?0:ee.big*kt((95-sn)/15,0,1)}if(ee.fly>=0){let sn=ee.from.distanceTo(si);ee.dur=ee.dur&&ee.fly>0?ee.dur:kt(sn*.018,.2,.5),ee.fly+=v/ee.dur;let Ur=xn(1,ee.fly),zo=Ur*Ur*(3-2*Ur);rt=Wt(ee.from.x,si.x,zo),It=Wt(ee.from.y,si.y+.35,zo)+nt(Ur*ni)*.8,tn=Wt(ee.from.z,si.z,zo),nn=Wt(ee.big,.55,zo),Wi=Ur*9,T.grab=ti(T.grab,.1),T.target=ee,ee.fly>=1&&(ee.fly=-1,ee.dur=0,_t(ee,si),nn=0)}let fu=.22*nt(ee.i*2.3),pu=1+.045*nt(ee.i*3.7);if(nn<.01)return;let Jf=Wn++;ee.fly<0&&ee.s-T.s>24?Gi(fe,lu++,rt,It,tn,nn,nn*pu,nn,0,-T.camYaw+Wi,fu):Gi(le,au++,rt,It,tn,nn,nn*pu,nn,0,-T.camYaw+Wi,fu);let mu=It/bn[1];Gi(Ne,Jf,rt-bn[0]*mu,0,tn-bn[2]*mu,1.5*nn,1,1.15*nn)}),Ne.count=Wn,le.count=au,fe.count=lu,fe.instanceMatrix.needsUpdate=le.instanceMatrix.needsUpdate=Ne.instanceMatrix.needsUpdate=!0,T.puffT-=v,T.puffT<=0&&u.wet>.35&&!T.wet&&T.speed>3&&T.y<.1&&J<0){T.puffT=.11-.07*xn(1,Tt(T.drift)*4),T.side=!T.side;let ee=T.side?1:-1;z.drops(Cn.set(it+ee*1,.12,_n+1.7),1,.9,!0)}if(T.puffT<=0&&ls&&!T.wet&&T.speed>1&&T.y<.1&&J<0){T.puffT=.34/T.speed,T.side=!T.side;let ee=ke.find(rt=>rt.t>=rt.life);if(ee){let rt=T.side?1:-1,It=Os(T.yaw),tn=nt(T.yaw),nn=rt*.98,Wi=1.75+zt()*.3;Object.assign(ee,{t:0,life:.75+zt()*.5,x:it+nn*It-Wi*tn,y:.16,z:_n+Wi*It+nn*tn,vx:rt*(.9+zt()*1.9)+T.vo*.4,vy:.5+zt()*1,vz:-T.speed*.8,size:.3+zt()*.32,r:zt()*6})}}Wn=0,ke.forEach(ee=>{if(ee.t+=v,ee.t>=ee.life)return;let rt=Wn++,It=ee.t/ee.life,tn=ee.size*xn(1,It*5)*(.45+It*1.5)*xn(1,(1-It)*2.2);ee.vz*=ru(-1.5*v),ee.vx*=ru(-1.2*v),ee.x+=ee.vx*v,ee.y+=ee.vy*v,ee.z+=ee.vz*v,Gi(G,rt,ee.x,ee.y,ee.z,tn,tn*.86,tn,ee.r+It*1.5,ee.r,It)}),G.count=Wn,G.instanceMatrix.needsUpdate=!0,Wn=0,He.forEach(ee=>{if(ee.t+=v,ee.t>=ee.life)return;let rt=Wn++;ee.vy-=9*v,ee.x+=ee.vx*v,ee.y+=ee.vy*v,ee.z+=ee.vz*v;let It=ee.size*xn(1,(1-ee.t/ee.life)*3);Gi(se,rt,ee.x,ee.y,ee.z,It*1.25,It*(.75+rt%3*.15),It,ee.t*7,ee.t*5,rt)}),se.count=Wn,se.instanceMatrix.needsUpdate=!0,Wn=0,ft.forEach(ee=>{if(ee.t+=v,ee.t>=ee.life||ee.y<0){ee.t=9;return}let rt=Wn++;ee.vy-=12*v,ee.x+=ee.vx*v,ee.y+=ee.vy*v,ee.z+=ee.vz*v;let It=ee.size*xn(1,(1-ee.t/ee.life)*3);Gi(Ce,rt,ee.x,ee.y,ee.z,It,It*1.25,It,ee.t*4,0,0)}),Ce.count=Wn,Ce.instanceMatrix.needsUpdate=!0;let uc=at.step(v,Ct);if(uc&&!T.wet&&N&&vf(),T.wet=uc,uc&&T.speed>1&&(T.sprayT=(T.sprayT||0)-v)<0){T.sprayT=.045,T.side=!T.side;let ee=T.side?1:-1;z.drops(Cn.set(it+ee*1.05,.15,_n+(zt()-.4)*3),1,1.8)}let qf=su(Ot(T.s+16)-Ot(T.s),16);T.camYaw+=(qf-T.camYaw)*ii(3,v),T.view+=((N?1:0)-T.view)*ii(2.6,v),Tt(T.view-(N?1:0))<.002&&(T.view=N?1:0);let cs=T.view,Yf=Wt(ni+.86+.1*nt(Ct*.25),0,cs),cu=Wt(10.4,9.3,cs)+nt(cs*ni)*2.5,Zf=Wt(2.3,4.7,cs),$f=Wt(1,No,cs),hu=Ot(T.s)+$f*T.o,uu=T.camYaw+Yf;n.position.set(hu-nt(uu)*cu,Zf,_n+Os(uu)*cu);let du=Wt(0,7,cs);Ai.set(hu+nt(T.camYaw)*du,Wt(.1,1.15,cs),_n-Os(T.camYaw)*du),n.lookAt(Ai);let dc=N&&at.camera(Ir,Pr);if(T.peek+=((dc?1:0)-T.peek)*ii(at.cutting?6:dc?2.6:3.2,v),!dc&&T.peek<.003&&(T.peek=0),T.peek>0){let ee=T.peek*T.peek*(3-2*T.peek);n.position.lerp(Ir,ee),Ai.lerp(Pr,ee)}n.lookAt(Ai),n.updateMatrixWorld();let Oo=ot("hint"),Bo=N&&at.hint(Cn);Bo&&(Cn.project(n),Oo.style.transform=`translate(${((Cn.x+1)/2*innerWidth).toFixed(1)}px, ${((1-Cn.y)/2*innerHeight).toFixed(1)}px)`),Bo!==Oo.on&&(Oo.on=Bo,Oo.style.display=Bo?"block":"none"),m.update(T.s,n.position,Ct,!N),u.step(v),$l(N&&J<0,kt(Tt(T.vo)/8,0,1))}m.showAll(!0),ks(.016),at.showAll(!0),u.showAll(!0);for(let v of[le,fe,Ne,G,se,Ce])v.count=1;e.compile(t,n),e.render(t,n),St(0),pe.step(.016),y.visible=!0,e.compile(pe.scene,pe.camera),pe.paint(),pe.close(),ve.dispose(),ve=null,u.showAll(!1),ks(.016),m.showAll(!1),at.fresh(),document.body.className="title",ot("loading").remove();let Lr=performance.now(),Dr=0;window.ASSETS||fetch(iu("people.bin")).then(v=>v.ok?v.arrayBuffer():Promise.reject(v.status)).then(v=>{I=jh(Gh(v)),pe.redress()}).catch(()=>{});function b(v){requestAnimationFrame(b);let N=kt((v-Lr)/1e3,.001,.05);Lr=v;let $=performance.now();De.tick(v,Dr),pe.S.on?(ie(N),pe.step(N),pe.paint()):T.paused?(ie(N),e.render(t,n)):(ks(N),e.render(t,n)),Dr=performance.now()-$}requestAnimationFrame(b);let B=e.getContext(),ne=B.getExtension("WEBGL_debug_renderer_info"),Z=/Chrom(?:e|ium)\/(\d+)/.exec(navigator.userAgent);ot("about").textContent=`${Z?"Chromium "+Z[1]:"browser ?"} \xB7 ${ne?B.getParameter(ne.UNMASKED_RENDERER_WEBGL):"?"} \xB7 ${innerWidth}\xD7${innerHeight}`,window.__game={G:T,coins:Fe,renderer:e,stats:De,ptr:Ke,camera:n,step:ks,scene:t,level:at,go:Ge,act:z,choose:U,stick:W,builder:pe,saved:et,dress:oe,buddy:w,driver:F,weather:u},window.ASSETS||fetch("version.json?t="+Date.now(),{cache:"no-store"}).then(v=>v.json()).then(({version:v})=>{v!==13&&new URLSearchParams(location.search).get("v")!==String(v)&&location.replace(`?v=${v}`)}).catch(()=>{})}J_();})();
