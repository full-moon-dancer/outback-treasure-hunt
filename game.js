/* Includes three.js, MIT licence, https://threejs.org */
(()=>{var Hu=0,Hc=1,Vu=2;var so=1,Gu=2,ur=3,ji=0,ln=1,pi=2,ys=0,dr=1,Vc=2,Gc=3,Wc=4,Ya=5;var Ms=100,Wu=101,Xu=102,qu=103,Yu=104,ro=200,Za=201,Ja=202,Zu=203,Xc=204,qc=205,Ju=206,$u=207,Ku=208,Qu=209,ju=210,ed=211,td=212,nd=213,id=214,ma=0,ga=1,xa=2,ir=3,_a=4,va=5,ya=6,Ma=7,Yc=0,sd=1,rd=2,mi=0,Zc=1,Jc=2,$c=3,Kc=4,Qc=5,jc=6,eh=7;var th=300,Ui=301,es=302,oo=303,ao=304,Zi=1e3,li=1001,Sa=1002,Ct=1003,$a=1004;var nh=1005;var Yt=1006,od=1007;var gi=1008;var Pn=1009,ih=1010,sh=1011,fr=1012,Ka=1013,Qn=1014,Ln=1015,jn=1016,Qa=1017,ja=1018,Ss=1020,rh=35902,oh=35899,ah=1021,lh=1022,Mn=1023,hi=1026,xi=1027,el=1028,tl=1029,ts=1030,nl=1031;var il=1033,lo=33776,co=33777,ho=33778,uo=33779,sl=35840,rl=35841,ol=35842,al=35843,ll=36196,cl=37492,hl=37496,ul=37488,dl=37489,fo=37490,fl=37491,pl=37808,ml=37809,gl=37810,xl=37811,_l=37812,vl=37813,yl=37814,Ml=37815,Sl=37816,bl=37817,wl=37818,El=37819,Tl=37820,Al=37821,Rl=36492,Cl=36494,Il=36495,Pl=36283,Ll=36284,po=36285,Dl=36286;var Vr=2300,ba=2301,da=2302,Uc=2303,Fc=2400,Oc=2401,Bc=2402;var ad=3200;var ch=0,ld=1,Fi="",Cn="srgb",ps="srgb-linear",Gr="linear",St="srgb";var fa=7680;var cd=519,hd=512,ud=513,dd=514,hh=515,fd=516,pd=517,uh=518,dh=519,md=35044,fh=35048;var ph="300 es",On=2e3,Wr=2001;function Yf(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var Zf={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Zf.Float16Array=Float16Array);function Jf(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function sr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function gd(){let i=sr("canvas");return i.style.display="block",i}var pu={},rr=null;function mh(...i){let e="THREE."+i.shift();rr?rr("log",e,...i):console.log(e,...i)}function xd(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Xe(...i){i=xd(i);let e="THREE."+i.shift();if(rr)rr("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function We(...i){i=xd(i);let e="THREE."+i.shift();if(rr)rr("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function ci(...i){let e=i.join(" ");e in pu||(pu[e]=!0,Xe(...i))}function _d(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var vd={[ma]:ma,[xa]:ya,[_a]:_a,[ir]:va,[ga]:ga,[ya]:xa,[Ma]:Ma,[va]:ir},ui=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},hn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var dc=Math.PI/180,wa=180/Math.PI;function mo(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(hn[i&255]+hn[i>>8&255]+hn[i>>16&255]+hn[i>>24&255]+"-"+hn[e&255]+hn[e>>8&255]+"-"+hn[e>>16&15|64]+hn[e>>24&255]+"-"+hn[t&63|128]+hn[t>>8&255]+"-"+hn[t>>16&255]+hn[t>>24&255]+hn[n&255]+hn[n>>8&255]+hn[n>>16&255]+hn[n>>24&255]).toLowerCase()}function dt(i,e,t){return Math.max(e,Math.min(t,i))}function $f(i,e){return(i%e+e)%e}function fc(i,e,t){return(1-t)*i+t*e}function Nl(i){return Math.pow(2,Math.floor(Math.log2(i)))}function gh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Kf(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=gh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Qf(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=gh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Mh=class Mh{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=dt(this.x,e.x,t.x),this.y=dt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=dt(this.x,e,t),this.y=dt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(dt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(dt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Mh.prototype.isVector2=!0;var pt=Mh,on=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],f=n[s+2],m=n[s+3],h=r[o+0],g=r[o+1],x=r[o+2],M=r[o+3];if(m!==M||l!==h||c!==g||f!==x){let d=l*h+c*g+f*x+m*M;d<0&&(h=-h,g=-g,x=-x,M=-M,d=-d);let u=1-a;if(d<.9995){let b=Math.acos(d),R=Math.sin(b);u=Math.sin(u*b)/R,a=Math.sin(a*b)/R,l=l*u+h*a,c=c*u+g*a,f=f*u+x*a,m=m*u+M*a}else{l=l*u+h*a,c=c*u+g*a,f=f*u+x*a,m=m*u+M*a;let b=1/Math.sqrt(l*l+c*c+f*f+m*m);l*=b,c*=b,f*=b,m*=b}}e[t]=l,e[t+1]=c,e[t+2]=f,e[t+3]=m}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],f=n[s+3],m=r[o],h=r[o+1],g=r[o+2],x=r[o+3];return e[t]=a*x+f*m+l*g-c*h,e[t+1]=l*x+f*h+c*m-a*g,e[t+2]=c*x+f*g+a*h-l*m,e[t+3]=f*x-a*m-l*h-c*g,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),f=a(s/2),m=a(r/2),h=l(n/2),g=l(s/2),x=l(r/2);switch(o){case"XYZ":this._x=h*f*m+c*g*x,this._y=c*g*m-h*f*x,this._z=c*f*x+h*g*m,this._w=c*f*m-h*g*x;break;case"YXZ":this._x=h*f*m+c*g*x,this._y=c*g*m-h*f*x,this._z=c*f*x-h*g*m,this._w=c*f*m+h*g*x;break;case"ZXY":this._x=h*f*m-c*g*x,this._y=c*g*m+h*f*x,this._z=c*f*x+h*g*m,this._w=c*f*m-h*g*x;break;case"ZYX":this._x=h*f*m-c*g*x,this._y=c*g*m+h*f*x,this._z=c*f*x-h*g*m,this._w=c*f*m+h*g*x;break;case"YZX":this._x=h*f*m+c*g*x,this._y=c*g*m+h*f*x,this._z=c*f*x-h*g*m,this._w=c*f*m-h*g*x;break;case"XZY":this._x=h*f*m-c*g*x,this._y=c*g*m-h*f*x,this._z=c*f*x+h*g*m,this._w=c*f*m+h*g*x;break;default:Xe("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],f=t[6],m=t[10],h=n+a+m;if(h>0){let g=.5/Math.sqrt(h+1);this._w=.25/g,this._x=(f-l)*g,this._y=(r-c)*g,this._z=(o-s)*g}else if(n>a&&n>m){let g=2*Math.sqrt(1+n-a-m);this._w=(f-l)/g,this._x=.25*g,this._y=(s+o)/g,this._z=(r+c)/g}else if(a>m){let g=2*Math.sqrt(1+a-n-m);this._w=(r-c)/g,this._x=(s+o)/g,this._y=.25*g,this._z=(l+f)/g}else{let g=2*Math.sqrt(1+m-n-a);this._w=(o-s)/g,this._x=(r+c)/g,this._y=(l+f)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(dt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,f=t._w;return this._x=n*f+o*a+s*c-r*l,this._y=s*f+o*l+r*a-n*c,this._z=r*f+o*c+n*l-s*a,this._w=o*f-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),f=Math.sin(c);l=Math.sin(l*c)/f,t=Math.sin(t*c)/f,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Sh=class Sh{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(mu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(mu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),f=2*(a*t-r*s),m=2*(r*n-o*t);return this.x=t+l*c+o*m-a*f,this.y=n+l*f+a*c-r*m,this.z=s+l*m+r*f-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=dt(this.x,e.x,t.x),this.y=dt(this.y,e.y,t.y),this.z=dt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=dt(this.x,e,t),this.y=dt(this.y,e,t),this.z=dt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(dt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return pc.copy(this).projectOnVector(e),this.sub(pc)}reflect(e){return this.sub(pc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(dt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Sh.prototype.isVector3=!0;var J=Sh,pc=new J,mu=new on,bh=class bh{constructor(e,t,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let f=this.elements;return f[0]=e,f[1]=s,f[2]=a,f[3]=t,f[4]=r,f[5]=l,f[6]=n,f[7]=o,f[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],f=n[4],m=n[7],h=n[2],g=n[5],x=n[8],M=s[0],d=s[3],u=s[6],b=s[1],R=s[4],y=s[7],C=s[2],S=s[5],p=s[8];return r[0]=o*M+a*b+l*C,r[3]=o*d+a*R+l*S,r[6]=o*u+a*y+l*p,r[1]=c*M+f*b+m*C,r[4]=c*d+f*R+m*S,r[7]=c*u+f*y+m*p,r[2]=h*M+g*b+x*C,r[5]=h*d+g*R+x*S,r[8]=h*u+g*y+x*p,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],f=e[8];return t*o*f-t*a*c-n*r*f+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],f=e[8],m=f*o-a*c,h=a*l-f*r,g=c*r-o*l,x=t*m+n*h+s*g;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let M=1/x;return e[0]=m*M,e[1]=(s*c-f*n)*M,e[2]=(a*n-s*o)*M,e[3]=h*M,e[4]=(f*t-s*l)*M,e[5]=(s*r-a*t)*M,e[6]=g*M,e[7]=(n*l-c*t)*M,e[8]=(o*t-n*r)*M,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return ci("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(mc.makeScale(e,t)),this}rotate(e){return ci("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(mc.makeRotation(-e)),this}translate(e,t){return ci("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(mc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};bh.prototype.isMatrix3=!0;var $e=bh,mc=new $e,gu=new $e().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),xu=new $e().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function jf(){let i={enabled:!0,workingColorSpace:ps,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===St&&(s.r=Di(s.r),s.g=Di(s.g),s.b=Di(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===St&&(s.r=nr(s.r),s.g=nr(s.g),s.b=nr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Fi?Gr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ps]:{primaries:e,whitePoint:n,transfer:Gr,toXYZ:gu,fromXYZ:xu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Cn},outputColorSpaceConfig:{drawingBufferColorSpace:Cn}},[Cn]:{primaries:e,whitePoint:n,transfer:St,toXYZ:gu,fromXYZ:xu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Cn}}}),i}var ut=jf();function Di(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function nr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Hs,Ea=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Hs===void 0&&(Hs=sr("canvas")),Hs.width=e.width,Hs.height=e.height;let s=Hs.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Hs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=sr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Di(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Di(t[n]/255)*255):t[n]=Di(t[n]);return{data:t,width:e.width,height:e.height}}else return Xe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},ep=0,or=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:ep++}),this.uuid=mo(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(gc(s[o].image)):r.push(gc(s[o]))}else r=gc(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function gc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ea.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Xe("Texture: Unable to serialize Texture."),{})}var tp=0,xc=new J,_n=class i extends ui{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=li,s=li,r=Yt,o=gi,a=Mn,l=Pn,c=i.DEFAULT_ANISOTROPY,f=Fi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:tp++}),this.uuid=mo(),this.name="",this.source=new or(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new pt(0,0),this.repeat=new pt(1,1),this.center=new pt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $e,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(xc).x}get height(){return this.source.getSize(xc).y}get depth(){return this.source.getSize(xc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Xe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Xe(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==th)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Zi:e.x=e.x-Math.floor(e.x);break;case li:e.x=e.x<0?0:1;break;case Sa:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Zi:e.y=e.y-Math.floor(e.y);break;case li:e.y=e.y<0?0:1;break;case Sa:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};_n.DEFAULT_IMAGE=null;_n.DEFAULT_MAPPING=th;_n.DEFAULT_ANISOTROPY=1;var wh=class wh{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=dt(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],f=l[4],m=l[8],h=l[1],g=l[5],x=l[9],M=l[2],d=l[6],u=l[10];if(Math.abs(f-h)<.01&&Math.abs(m-M)<.01&&Math.abs(x-d)<.01){if(Math.abs(f+h)<.1&&Math.abs(m+M)<.1&&Math.abs(x+d)<.1&&Math.abs(c+g+u-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let R=(c+1)/2,y=(g+1)/2,C=(u+1)/2,S=(f+h)/4,p=(m+M)/4,T=(x+d)/4;return R>y&&R>C?R<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(R),s=S/n,r=p/n):y>C?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=S/s,r=T/s):C<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),n=p/r,s=T/r),this.set(n,s,r,t),this}let b=Math.sqrt((d-x)*(d-x)+(m-M)*(m-M)+(h-f)*(h-f));return Math.abs(b)<.001&&(b=1),this.x=(d-x)/b,this.y=(m-M)/b,this.z=(h-f)/b,this.w=Math.acos((c+g+u-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=dt(this.x,e.x,t.x),this.y=dt(this.y,e.y,t.y),this.z=dt(this.z,e.z,t.z),this.w=dt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=dt(this.x,e,t),this.y=dt(this.y,e,t),this.z=dt(this.z,e,t),this.w=dt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(dt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};wh.prototype.isVector4=!0;var Dt=wh,Ta=class extends ui{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Yt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Dt(0,0,e,t),this.scissorTest=!1,this.viewport=new Dt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new _n({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Yt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=e,l.height=t,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new or(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},vn=class extends Ta{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Xr=class extends _n{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Ct,this.minFilter=Ct,this.wrapR=li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Aa=class extends _n{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Ct,this.minFilter=Ct,this.wrapR=li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var qa=class qa{constructor(e,t,n,s,r,o,a,l,c,f,m,h,g,x,M,d){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,f,m,h,g,x,M,d)}set(e,t,n,s,r,o,a,l,c,f,m,h,g,x,M,d){let u=this.elements;return u[0]=e,u[4]=t,u[8]=n,u[12]=s,u[1]=r,u[5]=o,u[9]=a,u[13]=l,u[2]=c,u[6]=f,u[10]=m,u[14]=h,u[3]=g,u[7]=x,u[11]=M,u[15]=d,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new qa().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Vs.setFromMatrixColumn(e,0).length(),r=1/Vs.setFromMatrixColumn(e,1).length(),o=1/Vs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),f=Math.cos(r),m=Math.sin(r);if(e.order==="XYZ"){let h=o*f,g=o*m,x=a*f,M=a*m;t[0]=l*f,t[4]=-l*m,t[8]=c,t[1]=g+x*c,t[5]=h-M*c,t[9]=-a*l,t[2]=M-h*c,t[6]=x+g*c,t[10]=o*l}else if(e.order==="YXZ"){let h=l*f,g=l*m,x=c*f,M=c*m;t[0]=h+M*a,t[4]=x*a-g,t[8]=o*c,t[1]=o*m,t[5]=o*f,t[9]=-a,t[2]=g*a-x,t[6]=M+h*a,t[10]=o*l}else if(e.order==="ZXY"){let h=l*f,g=l*m,x=c*f,M=c*m;t[0]=h-M*a,t[4]=-o*m,t[8]=x+g*a,t[1]=g+x*a,t[5]=o*f,t[9]=M-h*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let h=o*f,g=o*m,x=a*f,M=a*m;t[0]=l*f,t[4]=x*c-g,t[8]=h*c+M,t[1]=l*m,t[5]=M*c+h,t[9]=g*c-x,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let h=o*l,g=o*c,x=a*l,M=a*c;t[0]=l*f,t[4]=M-h*m,t[8]=x*m+g,t[1]=m,t[5]=o*f,t[9]=-a*f,t[2]=-c*f,t[6]=g*m+x,t[10]=h-M*m}else if(e.order==="XZY"){let h=o*l,g=o*c,x=a*l,M=a*c;t[0]=l*f,t[4]=-m,t[8]=c*f,t[1]=h*m+M,t[5]=o*f,t[9]=g*m-x,t[2]=x*m-g,t[6]=a*f,t[10]=M*m+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(np,e,ip)}lookAt(e,t,n){let s=this.elements;return An.subVectors(e,t),An.lengthSq()===0&&(An.z=1),An.normalize(),Wi.crossVectors(n,An),Wi.lengthSq()===0&&(Math.abs(n.z)===1?An.x+=1e-4:An.z+=1e-4,An.normalize(),Wi.crossVectors(n,An)),Wi.normalize(),ko.crossVectors(An,Wi),s[0]=Wi.x,s[4]=ko.x,s[8]=An.x,s[1]=Wi.y,s[5]=ko.y,s[9]=An.y,s[2]=Wi.z,s[6]=ko.z,s[10]=An.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],f=n[1],m=n[5],h=n[9],g=n[13],x=n[2],M=n[6],d=n[10],u=n[14],b=n[3],R=n[7],y=n[11],C=n[15],S=s[0],p=s[4],T=s[8],D=s[12],I=s[1],L=s[5],N=s[9],U=s[13],V=s[2],Z=s[6],ie=s[10],G=s[14],Q=s[3],$=s[7],he=s[11],ye=s[15];return r[0]=o*S+a*I+l*V+c*Q,r[4]=o*p+a*L+l*Z+c*$,r[8]=o*T+a*N+l*ie+c*he,r[12]=o*D+a*U+l*G+c*ye,r[1]=f*S+m*I+h*V+g*Q,r[5]=f*p+m*L+h*Z+g*$,r[9]=f*T+m*N+h*ie+g*he,r[13]=f*D+m*U+h*G+g*ye,r[2]=x*S+M*I+d*V+u*Q,r[6]=x*p+M*L+d*Z+u*$,r[10]=x*T+M*N+d*ie+u*he,r[14]=x*D+M*U+d*G+u*ye,r[3]=b*S+R*I+y*V+C*Q,r[7]=b*p+R*L+y*Z+C*$,r[11]=b*T+R*N+y*ie+C*he,r[15]=b*D+R*U+y*G+C*ye,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],f=e[2],m=e[6],h=e[10],g=e[14],x=e[3],M=e[7],d=e[11],u=e[15],b=l*g-c*h,R=a*g-c*m,y=a*h-l*m,C=o*g-c*f,S=o*h-l*f,p=o*m-a*f;return t*(M*b-d*R+u*y)-n*(x*b-d*C+u*S)+s*(x*R-M*C+u*p)-r*(x*y-M*S+d*p)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],f=e[10];return t*(o*f-a*c)-n*(r*f-a*l)+s*(r*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],f=e[8],m=e[9],h=e[10],g=e[11],x=e[12],M=e[13],d=e[14],u=e[15],b=t*a-n*o,R=t*l-s*o,y=t*c-r*o,C=n*l-s*a,S=n*c-r*a,p=s*c-r*l,T=f*M-m*x,D=f*d-h*x,I=f*u-g*x,L=m*d-h*M,N=m*u-g*M,U=h*u-g*d,V=b*U-R*N+y*L+C*I-S*D+p*T;if(V===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let Z=1/V;return e[0]=(a*U-l*N+c*L)*Z,e[1]=(s*N-n*U-r*L)*Z,e[2]=(M*p-d*S+u*C)*Z,e[3]=(h*S-m*p-g*C)*Z,e[4]=(l*I-o*U-c*D)*Z,e[5]=(t*U-s*I+r*D)*Z,e[6]=(d*y-x*p-u*R)*Z,e[7]=(f*p-h*y+g*R)*Z,e[8]=(o*N-a*I+c*T)*Z,e[9]=(n*I-t*N-r*T)*Z,e[10]=(x*S-M*y+u*b)*Z,e[11]=(m*y-f*S-g*b)*Z,e[12]=(a*D-o*L-l*T)*Z,e[13]=(t*L-n*D+s*T)*Z,e[14]=(M*R-x*C-d*b)*Z,e[15]=(f*C-m*R+h*b)*Z,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,f=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,f*a+n,f*l-s*o,0,c*l-s*a,f*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,f=o+o,m=a+a,h=r*c,g=r*f,x=r*m,M=o*f,d=o*m,u=a*m,b=l*c,R=l*f,y=l*m,C=n.x,S=n.y,p=n.z;return s[0]=(1-(M+u))*C,s[1]=(g+y)*C,s[2]=(x-R)*C,s[3]=0,s[4]=(g-y)*S,s[5]=(1-(h+u))*S,s[6]=(d+b)*S,s[7]=0,s[8]=(x+R)*p,s[9]=(d-b)*p,s[10]=(1-(h+M))*p,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=Vs.set(s[0],s[1],s[2]).length(),a=Vs.set(s[4],s[5],s[6]).length(),l=Vs.set(s[8],s[9],s[10]).length();r<0&&(o=-o),qn.copy(this);let c=1/o,f=1/a,m=1/l;return qn.elements[0]*=c,qn.elements[1]*=c,qn.elements[2]*=c,qn.elements[4]*=f,qn.elements[5]*=f,qn.elements[6]*=f,qn.elements[8]*=m,qn.elements[9]*=m,qn.elements[10]*=m,t.setFromRotationMatrix(qn),n.x=o,n.y=a,n.z=l,this}makePerspective(e,t,n,s,r,o,a=On,l=!1){let c=this.elements,f=2*r/(t-e),m=2*r/(n-s),h=(t+e)/(t-e),g=(n+s)/(n-s),x,M;if(l)x=r/(o-r),M=o*r/(o-r);else if(a===On)x=-(o+r)/(o-r),M=-2*o*r/(o-r);else if(a===Wr)x=-o/(o-r),M=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=f,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=m,c[9]=g,c[13]=0,c[2]=0,c[6]=0,c[10]=x,c[14]=M,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=On,l=!1){let c=this.elements,f=2/(t-e),m=2/(n-s),h=-(t+e)/(t-e),g=-(n+s)/(n-s),x,M;if(l)x=1/(o-r),M=o/(o-r);else if(a===On)x=-2/(o-r),M=-(o+r)/(o-r);else if(a===Wr)x=-1/(o-r),M=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=f,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=m,c[9]=0,c[13]=g,c[2]=0,c[6]=0,c[10]=x,c[14]=M,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};qa.prototype.isMatrix4=!0;var wt=qa,Vs=new J,qn=new wt,np=new J(0,0,0),ip=new J(1,1,1),Wi=new J,ko=new J,An=new J,_u=new wt,vu=new on,Bn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],f=s[9],m=s[2],h=s[6],g=s[10];switch(t){case"XYZ":this._y=Math.asin(dt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-f,g),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-dt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(a,g),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-m,r),this._z=0);break;case"ZXY":this._x=Math.asin(dt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-m,g),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-dt(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(h,g),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(dt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,c),this._y=Math.atan2(-m,r)):(this._x=0,this._y=Math.atan2(a,g));break;case"XZY":this._z=Math.asin(-dt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-f,g),this._y=0);break;default:Xe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return _u.makeRotationFromQuaternion(e),this.setFromRotationMatrix(_u,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return vu.setFromEuler(this),this.setFromQuaternion(vu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Bn.DEFAULT_ORDER="XYZ";var qr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},sp=0,yu=new J,Gs=new on,Ri=new wt,Ho=new J,Fr=new J,rp=new J,op=new on,Mu=new J(1,0,0),Su=new J(0,1,0),bu=new J(0,0,1),wu={type:"added"},ap={type:"removed"},Ws={type:"childadded",child:null},_c={type:"childremoved",child:null},vc=!0,yc=!0,di=class i extends ui{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:sp++}),this.uuid=mo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new J,t=new Bn,n=new on,s=new J(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new wt},normalMatrix:{value:new $e}}),this.matrix=new wt,this.matrixWorld=new wt,this.matrixAutoUpdate=vc,this.matrixWorldAutoUpdate=yc,this.matrixWorldNeedsUpdate=!1,this.layers=new qr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Gs.setFromAxisAngle(e,t),this.quaternion.multiply(Gs),this}rotateOnWorldAxis(e,t){return Gs.setFromAxisAngle(e,t),this.quaternion.premultiply(Gs),this}rotateX(e){return this.rotateOnAxis(Mu,e)}rotateY(e){return this.rotateOnAxis(Su,e)}rotateZ(e){return this.rotateOnAxis(bu,e)}translateOnAxis(e,t){return yu.copy(e).applyQuaternion(this.quaternion),this.position.add(yu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Mu,e)}translateY(e){return this.translateOnAxis(Su,e)}translateZ(e){return this.translateOnAxis(bu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ri.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ho.copy(e):Ho.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Fr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ri.lookAt(Fr,Ho,this.up):Ri.lookAt(Ho,Fr,this.up),this.quaternion.setFromRotationMatrix(Ri),s&&(Ri.extractRotation(s.matrixWorld),Gs.setFromRotationMatrix(Ri),this.quaternion.premultiply(Gs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(We("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(wu),Ws.child=e,this.dispatchEvent(Ws),Ws.child=null):We("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ap),_c.child=e,this.dispatchEvent(_c),_c.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ri.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ri.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ri),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(wu),Ws.child=e,this.dispatchEvent(Ws),Ws.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fr,e,rp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fr,op,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,f=l.length;c<f;c++){let m=l[c];r(e.shapes,m)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),f=o(e.images),m=o(e.shapes),h=o(e.skeletons),g=o(e.animations),x=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),f.length>0&&(n.images=f),m.length>0&&(n.shapes=m),h.length>0&&(n.skeletons=h),g.length>0&&(n.animations=g),x.length>0&&(n.nodes=x)}return n.object=s,n;function o(a){let l=[];for(let c in a){let f=a[c];delete f.metadata,l.push(f)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ci('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),vc}static set DEFAULT_MATRIX_AUTO_UPDATE(e){ci('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),vc=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ci('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),yc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){ci('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),yc=e}};di.DEFAULT_UP=new J(0,1,0);var Mt=class extends di{constructor(){super(),this.isGroup=!0,this.type="Group"}},lp={type:"move"},ar=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Mt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Mt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new J,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new J),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Mt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new J,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new J,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let M of e.hand.values()){let d=t.getJointPose(M,n),u=this._getHandJoint(c,M);d!==null&&(u.matrix.fromArray(d.transform.matrix),u.matrix.decompose(u.position,u.quaternion,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=d.radius),u.visible=d!==null}let f=c.joints["index-finger-tip"],m=c.joints["thumb-tip"],h=f.position.distanceTo(m.position),g=.02,x=.005;c.inputState.pinching&&h>g+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=g-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(lp)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Mt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},yd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Yn={h:0,s:0,l:0},cs={h:0,s:0,l:0};function Mc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var gt=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Cn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ut.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=ut.workingColorSpace){return this.r=e,this.g=t,this.b=n,ut.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=ut.workingColorSpace){if(e=$f(e,1),t=dt(t,0,1),n=dt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Mc(o,r,e+1/3),this.g=Mc(o,r,e),this.b=Mc(o,r,e-1/3)}return ut.colorSpaceToWorking(this,s),this}setStyle(e,t=Cn){function n(r){r!==void 0&&parseFloat(r)<1&&Xe("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Xe("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);Xe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Cn){let n=yd[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Xe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Di(e.r),this.g=Di(e.g),this.b=Di(e.b),this}copyLinearToSRGB(e){return this.r=nr(e.r),this.g=nr(e.g),this.b=nr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Cn){return ut.workingToColorSpace(un.copy(this),e),Math.round(dt(un.r*255,0,255))*65536+Math.round(dt(un.g*255,0,255))*256+Math.round(dt(un.b*255,0,255))}getHexString(e=Cn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ut.workingColorSpace){ut.workingToColorSpace(un.copy(this),t);let n=un.r,s=un.g,r=un.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,f=(a+o)/2;if(a===o)l=0,c=0;else{let m=o-a;switch(c=f<=.5?m/(o+a):m/(2-o-a),o){case n:l=(s-r)/m+(s<r?6:0);break;case s:l=(r-n)/m+2;break;case r:l=(n-s)/m+4;break}l/=6}return e.h=l,e.s=c,e.l=f,e}getRGB(e,t=ut.workingColorSpace){return ut.workingToColorSpace(un.copy(this),t),e.r=un.r,e.g=un.g,e.b=un.b,e}getStyle(e=Cn){ut.workingToColorSpace(un.copy(this),e);let t=un.r,n=un.g,s=un.b;return e!==Cn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Yn),this.setHSL(Yn.h+e,Yn.s+t,Yn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Yn),e.getHSL(cs),Yn.s===0&&(Yn.h=cs.h),cs.s===0&&(cs.h=Yn.h);let n=fc(Yn.h,cs.h,t),s=fc(Yn.s,cs.s,t),r=fc(Yn.l,cs.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},un=new gt;gt.NAMES=yd;var ms=class extends di{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Bn,this.environmentIntensity=1,this.environmentRotation=new Bn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Zn=new J,Ci=new J,Sc=new J,Ii=new J,Xs=new J,qs=new J,Eu=new J,bc=new J,wc=new J,Ec=new J,Tc=new Dt,Ac=new Dt,Rc=new Dt,Yr=class i{constructor(e=new J,t=new J,n=new J){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Zn.subVectors(e,t),s.cross(Zn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Zn.subVectors(s,t),Ci.subVectors(n,t),Sc.subVectors(e,t);let o=Zn.dot(Zn),a=Zn.dot(Ci),l=Zn.dot(Sc),c=Ci.dot(Ci),f=Ci.dot(Sc),m=o*c-a*a;if(m===0)return r.set(0,0,0),null;let h=1/m,g=(c*l-a*f)*h,x=(o*f-a*l)*h;return r.set(1-g-x,x,g)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Ii)===null?!1:Ii.x>=0&&Ii.y>=0&&Ii.x+Ii.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,Ii)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ii.x),l.addScaledVector(o,Ii.y),l.addScaledVector(a,Ii.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return Tc.setScalar(0),Ac.setScalar(0),Rc.setScalar(0),Tc.fromBufferAttribute(e,t),Ac.fromBufferAttribute(e,n),Rc.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Tc,r.x),o.addScaledVector(Ac,r.y),o.addScaledVector(Rc,r.z),o}static isFrontFacing(e,t,n,s){return Zn.subVectors(n,t),Ci.subVectors(e,t),Zn.cross(Ci).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Zn.subVectors(this.c,this.b),Ci.subVectors(this.a,this.b),Zn.cross(Ci).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;Xs.subVectors(s,n),qs.subVectors(r,n),bc.subVectors(e,n);let l=Xs.dot(bc),c=qs.dot(bc);if(l<=0&&c<=0)return t.copy(n);wc.subVectors(e,s);let f=Xs.dot(wc),m=qs.dot(wc);if(f>=0&&m<=f)return t.copy(s);let h=l*m-f*c;if(h<=0&&l>=0&&f<=0&&l-f>0)return o=l/(l-f),t.copy(n).addScaledVector(Xs,o);Ec.subVectors(e,r);let g=Xs.dot(Ec),x=qs.dot(Ec);if(x>=0&&g<=x)return t.copy(r);let M=g*c-l*x;if(M<=0&&c>=0&&x<=0)return a=c/(c-x),t.copy(n).addScaledVector(qs,a);let d=f*x-g*m;if(d<=0&&m-f>=0&&g-x>=0)return Eu.subVectors(r,s),a=(m-f)/(m-f+(g-x)),t.copy(s).addScaledVector(Eu,a);let u=1/(d+M+h);return o=M*u,a=h*u,t.copy(n).addScaledVector(Xs,o).addScaledVector(qs,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},fi=class{constructor(e=new J(1/0,1/0,1/0),t=new J(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Jn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Jn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Jn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Jn):Jn.fromBufferAttribute(r,o),Jn.applyMatrix4(e.matrixWorld),this.expandByPoint(Jn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Vo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Vo.copy(n.boundingBox)),Vo.applyMatrix4(e.matrixWorld),this.union(Vo)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Jn),Jn.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Or),Go.subVectors(this.max,Or),Ys.subVectors(e.a,Or),Zs.subVectors(e.b,Or),Js.subVectors(e.c,Or),!Cc(cp,Ys,Zs,Js,Go)))return!1;Xi.subVectors(Zs,Ys),qi.subVectors(Js,Zs),hs.subVectors(Ys,Js);let t=[0,-Xi.z,Xi.y,0,-qi.z,qi.y,0,-hs.z,hs.y,Xi.z,0,-Xi.x,qi.z,0,-qi.x,hs.z,0,-hs.x,-Xi.y,Xi.x,0,-qi.y,qi.x,0,-hs.y,hs.x,0];return Cc(t,Ys,Zs,Js,Go)?(Wo.crossVectors(Xi,qi),t=[Wo.x,Wo.y,Wo.z],Cc(t,Ys,Zs,Js,Go)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Jn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Jn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Pi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Pi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Pi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Pi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Pi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Pi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Pi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Pi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Pi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Pi=[new J,new J,new J,new J,new J,new J,new J,new J],Jn=new J,Vo=new fi,Ys=new J,Zs=new J,Js=new J,Xi=new J,qi=new J,hs=new J,Or=new J,Go=new J,Wo=new J,us=new J,cp=[1,0,0,0,1,0,0,0,1];function Cc(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){us.fromArray(i,r);let a=s.x*Math.abs(us.x)+s.y*Math.abs(us.y)+s.z*Math.abs(us.z),l=e.dot(us),c=t.dot(us),f=n.dot(us);if(Math.max(-Math.max(l,c,f),Math.min(l,c,f))>a)return!1}return!0}var $t=new J,Xo=new pt,hp=0,Vt=class extends ui{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:hp++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=md,this.updateRanges=[],this.gpuType=Ln,this.version=0,this._normalizationScale=e!==void 0?gh(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Xo.fromBufferAttribute(this,t),Xo.applyMatrix3(e),this.setXY(t,Xo.x,Xo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)$t.fromBufferAttribute(this,t),$t.applyMatrix3(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)$t.fromBufferAttribute(this,t),$t.applyMatrix4(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)$t.fromBufferAttribute(this,t),$t.applyNormalMatrix(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)$t.fromBufferAttribute(this,t),$t.transformDirection(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Kf(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Qf(e,this.array)}};var Zr=class extends Vt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Jr=class extends Vt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var xn=class extends Vt{constructor(e,t,n){super(new Float32Array(e),t,n)}},up=new fi,Br=new J,Ic=new J,Ji=class{constructor(e=new J,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):up.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Br.subVectors(e,this.center);let t=Br.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Br,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ic.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Br.copy(e.center).add(Ic)),this.expandByPoint(Br.copy(e.center).sub(Ic))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},dp=0,Fn=new wt,Pc=new di,$s=new J,Rn=new fi,zr=new fi,oi=new J,qo=new J,Yo=new J,an=class i extends ui{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:dp++}),this.uuid=mo(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Yf(e)?Jr:Zr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new $e().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Fn.makeRotationFromQuaternion(e),this.applyMatrix4(Fn),this}rotateX(e){return Fn.makeRotationX(e),this.applyMatrix4(Fn),this}rotateY(e){return Fn.makeRotationY(e),this.applyMatrix4(Fn),this}rotateZ(e){return Fn.makeRotationZ(e),this.applyMatrix4(Fn),this}translate(e,t,n){return Fn.makeTranslation(e,t,n),this.applyMatrix4(Fn),this}scale(e,t,n){return Fn.makeScale(e,t,n),this.applyMatrix4(Fn),this}lookAt(e){return Pc.lookAt(e),Pc.updateMatrix(),this.applyMatrix4(Pc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter($s).negate(),this.translate($s.x,$s.y,$s.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new xn(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Xe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new fi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){We("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new J(-1/0,-1/0,-1/0),new J(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Rn.setFromBufferAttribute(r),this.morphTargetsRelative?(qo.addVectors(this.boundingBox.min,Rn.min),Yo.addVectors(this.boundingBox.max,Rn.max),this.boundingBox.expandByPoint(qo),this.boundingBox.expandByPoint(Yo)):(this.boundingBox.expandByPoint(Rn.min),this.boundingBox.expandByPoint(Rn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&We('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ji);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){We("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new J,1/0);return}if(e){let n=this.boundingSphere.center;if(Rn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];zr.setFromBufferAttribute(a),this.morphTargetsRelative?(qo.addVectors(Rn.min,zr.min),Yo.addVectors(Rn.max,zr.max),Rn.expandByPoint(qo),Rn.expandByPoint(Yo)):(Rn.expandByPoint(zr.min),Rn.expandByPoint(zr.max))}Rn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)oi.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(oi));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,f=a.count;c<f;c++)oi.fromBufferAttribute(a,c),l&&($s.fromBufferAttribute(e,c),oi.add($s)),s=Math.max(s,n.distanceToSquared(oi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&We('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){We("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Vt(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let D=0;D<n.count;D++)a[D]=new J,l[D]=new J;let f=new J,m=new J,h=new J,g=new pt,x=new pt,M=new pt,d=new J,u=new J;function b(D,I,L){c[D]=c[I]=c[L]=1,f.fromBufferAttribute(n,D),m.fromBufferAttribute(n,I),h.fromBufferAttribute(n,L),g.fromBufferAttribute(r,D),x.fromBufferAttribute(r,I),M.fromBufferAttribute(r,L),m.sub(f),h.sub(f),x.sub(g),M.sub(g);let N=1/(x.x*M.y-M.x*x.y);isFinite(N)&&(d.copy(m).multiplyScalar(M.y).addScaledVector(h,-x.y).multiplyScalar(N),u.copy(h).multiplyScalar(x.x).addScaledVector(m,-M.x).multiplyScalar(N),a[D].add(d),a[I].add(d),a[L].add(d),l[D].add(u),l[I].add(u),l[L].add(u))}let R=this.groups;R.length===0&&(R=[{start:0,count:e.count}]);for(let D=0,I=R.length;D<I;++D){let L=R[D],N=L.start,U=L.count;for(let V=N,Z=Math.min(e.count,N+U);V<Z;V+=3)b(e.getX(V+0),e.getX(V+1),e.getX(V+2))}let y=new J,C=new J,S=new J,p=new J;function T(D){S.fromBufferAttribute(s,D),p.copy(S);let I=a[D];y.copy(I),y.sub(S.multiplyScalar(S.dot(I))).normalize(),y.lengthSq()===0&&(Math.abs(p.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(p,y).normalize()),C.crossVectors(p,I);let N=C.dot(l[D])<0?-1:1;o.setXYZW(D,y.x,y.y,y.z,N)}for(let D=0,I=n.count;D<I;++D)c[D]&&T(D);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Vt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,g=n.count;h<g;h++)n.setXYZ(h,0,0,0);let s=new J,r=new J,o=new J,a=new J,l=new J,c=new J,f=new J,m=new J;if(e)for(let h=0,g=e.count;h<g;h+=3){let x=e.getX(h+0),M=e.getX(h+1),d=e.getX(h+2);s.fromBufferAttribute(t,x),r.fromBufferAttribute(t,M),o.fromBufferAttribute(t,d),f.subVectors(o,r),m.subVectors(s,r),f.cross(m),a.fromBufferAttribute(n,x),l.fromBufferAttribute(n,M),c.fromBufferAttribute(n,d),a.add(f),l.add(f),c.add(f),n.setXYZ(x,a.x,a.y,a.z),n.setXYZ(M,l.x,l.y,l.z),n.setXYZ(d,c.x,c.y,c.z)}else for(let h=0,g=t.count;h<g;h+=3)s.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),o.fromBufferAttribute(t,h+2),f.subVectors(o,r),m.subVectors(s,r),f.cross(m),n.setXYZ(h+0,f.x,f.y,f.z),n.setXYZ(h+1,f.x,f.y,f.z),n.setXYZ(h+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)oi.fromBufferAttribute(e,t),oi.normalize(),e.setXYZ(t,oi.x,oi.y,oi.z)}toNonIndexed(){function e(a,l){let c=a.array,f=a.itemSize,m=a.normalized,h=new c.constructor(l.length*f),g=0,x=0;for(let M=0,d=l.length;M<d;M++){a.isInterleavedBufferAttribute?g=l[M]*a.data.stride+a.offset:g=l[M]*f;for(let u=0;u<f;u++)h[x++]=c[g++]}return new Vt(h,f,m)}if(this.index===null)return Xe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let f=0,m=c.length;f<m;f++){let h=c[f],g=e(h,n);l.push(g)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],f=[];for(let m=0,h=c.length;m<h;m++){let g=c[m];f.push(g.toJSON(e.data))}f.length>0&&(s[l]=f,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let f=s[c];this.setAttribute(c,f.clone(t))}let r=e.morphAttributes;for(let c in r){let f=[],m=r[c];for(let h=0,g=m.length;h<g;h++)f.push(m[h].clone(t));this.morphAttributes[c]=f}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,f=o.length;c<f;c++){let m=o[c];this.addGroup(m.start,m.count,m.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Lc=new J,fp=new J,pp=new $e,$n=class{constructor(e=new J(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Lc.subVectors(n,t).cross(fp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Lc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||pp.getNormalMatrix(e),s=this.coplanarPoint(Lc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},mp=0,gs=class extends ui{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:mp++}),this.uuid=mo(),this.name="",this.type="Material",this.blending=dr,this.side=ji,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Xc,this.blendDst=qc,this.blendEquation=Ms,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new gt(0,0,0),this.blendAlpha=0,this.depthFunc=ir,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=cd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=fa,this.stencilZFail=fa,this.stencilZPass=fa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Xe(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Xe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new gt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new $n().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new pt().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new pt().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Li=new J,Dc=new J,Zo=new J,Jo=new J,Ra=class{constructor(e=new J,t=new J(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Li)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Li.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Li.copy(this.origin).addScaledVector(this.direction,t),Li.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Dc.copy(e).add(t).multiplyScalar(.5),Zo.copy(t).sub(e).normalize(),Jo.copy(this.origin).sub(Dc);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Zo),a=Jo.dot(this.direction),l=-Jo.dot(Zo),c=Jo.lengthSq(),f=Math.abs(1-o*o),m,h,g,x;if(f>0)if(m=o*l-a,h=o*a-l,x=r*f,m>=0)if(h>=-x)if(h<=x){let M=1/f;m*=M,h*=M,g=m*(m+o*h+2*a)+h*(o*m+h+2*l)+c}else h=r,m=Math.max(0,-(o*h+a)),g=-m*m+h*(h+2*l)+c;else h=-r,m=Math.max(0,-(o*h+a)),g=-m*m+h*(h+2*l)+c;else h<=-x?(m=Math.max(0,-(-o*r+a)),h=m>0?-r:Math.min(Math.max(-r,-l),r),g=-m*m+h*(h+2*l)+c):h<=x?(m=0,h=Math.min(Math.max(-r,-l),r),g=h*(h+2*l)+c):(m=Math.max(0,-(o*r+a)),h=m>0?r:Math.min(Math.max(-r,-l),r),g=-m*m+h*(h+2*l)+c);else h=o>0?-r:r,m=Math.max(0,-(o*h+a)),g=-m*m+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,m),s&&s.copy(Dc).addScaledVector(Zo,h),g}intersectSphere(e,t){if(e.radius<0)return null;Li.subVectors(e.center,this.origin);let n=Li.dot(this.direction),s=Li.dot(Li)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,f=1/this.direction.y,m=1/this.direction.z,h=this.origin;return c>=0?(n=(e.min.x-h.x)*c,s=(e.max.x-h.x)*c):(n=(e.max.x-h.x)*c,s=(e.min.x-h.x)*c),f>=0?(r=(e.min.y-h.y)*f,o=(e.max.y-h.y)*f):(r=(e.max.y-h.y)*f,o=(e.min.y-h.y)*f),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),m>=0?(a=(e.min.z-h.z)*m,l=(e.max.z-h.z)*m):(a=(e.max.z-h.z)*m,l=(e.min.z-h.z)*m),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Li)!==null}intersectTriangle(e,t,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,f=a.z,m=e.x-o.x,h=e.y-o.y,g=e.z-o.z,x=t.x-o.x,M=t.y-o.y,d=t.z-o.z,u=n.x-o.x,b=n.y-o.y,R=n.z-o.z,y=Math.abs(l),C=Math.abs(c),S=Math.abs(f),p,T,D,I,L,N,U,V,Z,ie,G,Q;if(y>=C&&y>=S?(D=l,N=m,Z=x,Q=u,l>=0?(p=c,T=f,I=h,L=g,U=M,V=d,ie=b,G=R):(p=f,T=c,I=g,L=h,U=d,V=M,ie=R,G=b)):C>=S?(D=c,N=h,Z=M,Q=b,c>=0?(p=f,T=l,I=g,L=m,U=d,V=x,ie=R,G=u):(p=l,T=f,I=m,L=g,U=x,V=d,ie=u,G=R)):(D=f,N=g,Z=d,Q=R,f>=0?(p=l,T=c,I=m,L=h,U=x,V=M,ie=u,G=b):(p=c,T=l,I=h,L=m,U=M,V=x,ie=b,G=u)),D===0)return null;let $=p/D,he=T/D,ye=1/D,Ce=I-$*N,pe=L-he*N,B=U-$*Z,te=V-he*Z,oe=ie-$*Q,re=G-he*Q,ge=oe*te-re*B,Ee=Ce*re-pe*oe,Oe=B*pe-te*Ce;if(s){if(ge<0||Ee<0||Oe<0)return null}else if((ge<0||Ee<0||Oe<0)&&(ge>0||Ee>0||Oe>0))return null;let Ie=ge+Ee+Oe;if(Ie===0)return null;let He=ye*(ge*N+Ee*Z+Oe*Q);return(Ie>0?He<0:He>0)?null:this.at(He/Ie,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ca=class extends gs{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new gt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bn,this.combine=Yc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Tu=new wt,ds=new Ra,$o=new Ji,Au=new J,Ko=new J,Qo=new J,jo=new J,Ru=new J,Cu=new J,Iu=new J,ea=new pt,ta=new pt,na=new pt,Nc=new Dt,ia=new Dt,Pu=new J,sa=new J,Ke=class extends di{constructor(e=new an,t=new Ca){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],o=s.morphAttributes[e],a=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(o&&l){ia.setScalar(0);for(let c=0,f=o.length;c<f;c++){let m=l[c];m!==0&&(Nc.fromBufferAttribute(o[c],t),a?ia.addScaledVector(Nc,m):ia.addScaledVector(Nc.sub(n),m))}n.add(ia)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),$o.copy(n.boundingSphere),$o.applyMatrix4(r),ds.copy(e.ray).recast(e.near),!($o.containsPoint(ds.origin)===!1&&(ds.intersectSphere($o,Au)===null||ds.origin.distanceToSquared(Au)>(e.far-e.near)**2))&&(Tu.copy(r).invert(),ds.copy(e.ray).applyMatrix4(Tu),!(n.boundingBox!==null&&ds.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ds)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,f=r.attributes.uv1,m=r.attributes.normal,h=r.groups,g=r.drawRange;if(a!==null)if(Array.isArray(o))for(let x=0,M=h.length;x<M;x++){let d=h[x],u=o[d.materialIndex],b=Math.max(d.start,g.start),R=Math.min(a.count,Math.min(d.start+d.count,g.start+g.count));for(let y=b,C=R;y<C;y+=3){let S=a.getX(y),p=a.getX(y+1),T=a.getX(y+2);s=ra(this,u,e,n,c,f,m,S,p,T),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=d.materialIndex,t.push(s))}}else{let x=Math.max(0,g.start),M=Math.min(a.count,g.start+g.count);for(let d=x,u=M;d<u;d+=3){let b=a.getX(d),R=a.getX(d+1),y=a.getX(d+2);s=ra(this,o,e,n,c,f,m,b,R,y),s&&(s.faceIndex=Math.floor(d/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let x=0,M=h.length;x<M;x++){let d=h[x],u=o[d.materialIndex],b=Math.max(d.start,g.start),R=Math.min(l.count,Math.min(d.start+d.count,g.start+g.count));for(let y=b,C=R;y<C;y+=3){let S=y,p=y+1,T=y+2;s=ra(this,u,e,n,c,f,m,S,p,T),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=d.materialIndex,t.push(s))}}else{let x=Math.max(0,g.start),M=Math.min(l.count,g.start+g.count);for(let d=x,u=M;d<u;d+=3){let b=d,R=d+1,y=d+2;s=ra(this,o,e,n,c,f,m,b,R,y),s&&(s.faceIndex=Math.floor(d/3),t.push(s))}}}};function gp(i,e,t,n,s,r,o,a){let l;if(e.side===ln?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===ji,a),l===null)return null;sa.copy(a),sa.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(sa);return c<t.near||c>t.far?null:{distance:c,point:sa.clone(),object:i}}function ra(i,e,t,n,s,r,o,a,l,c){i.getVertexAttribute("position",a,Ko),i.getVertexAttribute("position",l,Qo),i.getVertexAttribute("position",c,jo);let f=gp(i,e,t,n,Ko,Qo,jo,Pu);if(f){let m=new J;Yr.getBarycoord(Pu,Ko,Qo,jo,m),s&&(i.getVertexAttribute("uv",a,ea),i.getVertexAttribute("uv",l,ta),i.getVertexAttribute("uv",c,na),f.uv=new pt().addScaledVector(ea,m.x).addScaledVector(ta,m.y).addScaledVector(na,m.z)),r&&(i.getVertexAttribute("uv1",a,ea),i.getVertexAttribute("uv1",l,ta),i.getVertexAttribute("uv1",c,na),f.uv1=new pt().addScaledVector(ea,m.x).addScaledVector(ta,m.y).addScaledVector(na,m.z)),o&&(i.getVertexAttribute("normal",a,Ru),i.getVertexAttribute("normal",l,Cu),i.getVertexAttribute("normal",c,Iu),f.normal=new J().addScaledVector(Ru,m.x).addScaledVector(Cu,m.y).addScaledVector(Iu,m.z),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));let h={a,b:l,c,normal:new J,materialIndex:0};Yr.getNormal(Ko,Qo,jo,h.normal),f.face=h,f.barycoord=m}return f}var Kn=class extends _n{constructor(e=null,t=1,n=1,s,r,o,a,l,c=Ct,f=Ct,m,h){super(null,o,a,l,c,f,s,r,m,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var xs=class extends Vt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ks=new wt,Lu=new wt,oa=[],Du=new fi,xp=new wt,kr=new Ke,Hr=new Ji,_s=class extends Ke{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new xs(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,xp)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new fi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ks),Du.copy(e.boundingBox).applyMatrix4(Ks),this.boundingBox.union(Du)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ji),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ks),Hr.copy(e.boundingSphere).applyMatrix4(Ks),this.boundingSphere.union(Hr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(kr.geometry=this.geometry,kr.material=this.material,kr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Hr.copy(this.boundingSphere),Hr.applyMatrix4(n),e.ray.intersectsSphere(Hr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ks),Lu.multiplyMatrices(n,Ks),kr.matrixWorld=Lu,kr.raycast(e,oa);for(let o=0,a=oa.length;o<a;o++){let l=oa[o];l.instanceId=r,l.object=this,t.push(l)}oa.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new xs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Kn(new Float32Array(s*this.count),s,this.count,el,Ln));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},fs=new Ji,_p=new pt(.5,.5),aa=new J,vs=class{constructor(e=new $n,t=new $n,n=new $n,s=new $n,r=new $n,o=new $n){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=On,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],f=r[4],m=r[5],h=r[6],g=r[7],x=r[8],M=r[9],d=r[10],u=r[11],b=r[12],R=r[13],y=r[14],C=r[15];if(s[0].setComponents(c-o,g-f,u-x,C-b).normalize(),s[1].setComponents(c+o,g+f,u+x,C+b).normalize(),s[2].setComponents(c+a,g+m,u+M,C+R).normalize(),s[3].setComponents(c-a,g-m,u-M,C-R).normalize(),n)s[4].setComponents(l,h,d,y).normalize(),s[5].setComponents(c-l,g-h,u-d,C-y).normalize();else if(s[4].setComponents(c-l,g-h,u-d,C-y).normalize(),t===On)s[5].setComponents(c+l,g+h,u+d,C+y).normalize();else if(t===Wr)s[5].setComponents(l,h,d,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),fs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),fs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(fs)}intersectsSprite(e){fs.center.set(0,0,0);let t=_p.distanceTo(e.center);return fs.radius=.7071067811865476+t,fs.applyMatrix4(e.matrixWorld),this.intersectsSphere(fs)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(aa.x=s.normal.x>0?e.max.x:e.min.x,aa.y=s.normal.y>0?e.max.y:e.min.y,aa.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(aa)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Nu=new wt,Ia=class i{constructor(){this.coordinateSystem=On,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Nu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new vs),n[s].setFromProjectionMatrix(Nu,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new vs),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var $r=class extends _n{constructor(e=[],t=Ui,n,s,r,o,a,l,c,f){super(e,t,n,s,r,o,a,l,c,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};var Ni=class extends _n{constructor(e,t,n=Qn,s,r,o,a=Ct,l=Ct,c,f=hi,m=1){if(f!==hi&&f!==xi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:m};super(h,s,r,o,a,l,f,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new or(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Kr=class extends Ni{constructor(e,t=Qn,n=Ui,s,r,o=Ct,a=Ct,l,c=hi){let f={width:e,height:e,depth:1},m=[f,f,f,f,f,f];super(e,e,t,n,s,r,o,a,l,c),this.image=m,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Qr=class extends _n{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},lr=class i extends an{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],f=[],m=[],h=0,g=0;x("z","y","x",-1,-1,n,t,e,o,r,0),x("z","y","x",1,-1,n,t,-e,o,r,1),x("x","z","y",1,1,e,n,t,s,o,2),x("x","z","y",1,-1,e,n,-t,s,o,3),x("x","y","z",1,-1,e,t,n,s,r,4),x("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new xn(c,3)),this.setAttribute("normal",new xn(f,3)),this.setAttribute("uv",new xn(m,2));function x(M,d,u,b,R,y,C,S,p,T,D){let I=y/p,L=C/T,N=y/2,U=C/2,V=S/2,Z=p+1,ie=T+1,G=0,Q=0,$=new J;for(let he=0;he<ie;he++){let ye=he*L-U;for(let Ce=0;Ce<Z;Ce++){let pe=Ce*I-N;$[M]=pe*b,$[d]=ye*R,$[u]=V,c.push($.x,$.y,$.z),$[M]=0,$[d]=0,$[u]=S>0?1:-1,f.push($.x,$.y,$.z),m.push(Ce/p),m.push(1-he/T),G+=1}}for(let he=0;he<T;he++)for(let ye=0;ye<p;ye++){let Ce=h+ye+Z*he,pe=h+ye+Z*(he+1),B=h+(ye+1)+Z*(he+1),te=h+(ye+1)+Z*he;l.push(Ce,pe,te),l.push(pe,B,te),Q+=6}a.addGroup(g,Q,D),g+=Q,h+=G}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var yn=class i extends an{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,f=l+1,m=e/a,h=t/l,g=[],x=[],M=[],d=[];for(let u=0;u<f;u++){let b=u*h-o;for(let R=0;R<c;R++){let y=R*m-r;x.push(y,-b,0),M.push(0,0,1),d.push(R/a),d.push(1-u/l)}}for(let u=0;u<l;u++)for(let b=0;b<a;b++){let R=b+c*u,y=b+c*(u+1),C=b+1+c*(u+1),S=b+1+c*u;g.push(R,y,S),g.push(y,C,S)}this.setIndex(g),this.setAttribute("position",new xn(x,3)),this.setAttribute("normal",new xn(M,3)),this.setAttribute("uv",new xn(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var jr=class i extends an{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,f=[],m=new J,h=new J,g=[],x=[],M=[],d=[];for(let u=0;u<=n;u++){let b=[],R=u/n,y=o+R*a,C=e*Math.cos(y),S=Math.sqrt(e*e-C*C),p=0;u===0&&o===0?p=.5/t:u===n&&l===Math.PI&&(p=-.5/t);for(let T=0;T<=t;T++){let D=T/t,I=s+D*r;m.x=-S*Math.cos(I),m.y=C,m.z=S*Math.sin(I),x.push(m.x,m.y,m.z),h.copy(m).normalize(),M.push(h.x,h.y,h.z),d.push(D+p,1-R),b.push(c++)}f.push(b)}for(let u=0;u<n;u++)for(let b=0;b<t;b++){let R=f[u][b+1],y=f[u][b],C=f[u+1][b],S=f[u+1][b+1];(u!==0||o>0)&&g.push(R,y,S),(u!==n-1||l<Math.PI)&&g.push(y,C,S)}this.setIndex(g),this.setAttribute("position",new xn(x,3)),this.setAttribute("normal",new xn(M,3)),this.setAttribute("uv",new xn(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};function bs(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Uu(s))s.isRenderTargetTexture?(Xe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Uu(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function dn(i){let e={};for(let t=0;t<i.length;t++){let n=bs(i[t]);for(let s in n)e[s]=n[s]}return e}function Uu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function vp(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function xh(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ut.workingColorSpace}var Md={clone:bs,merge:dn},yp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Mp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Zt=class extends gs{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=yp,this.fragmentShader=Mp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=bs(e.uniforms),this.uniformsGroups=vp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new gt().setHex(s.value);break;case"v2":this.uniforms[n].value=new pt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new J().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Dt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new $e().fromArray(s.value);break;case"m4":this.uniforms[n].value=new wt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Pa=class extends Zt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var La=class extends gs{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ad,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Da=class extends gs{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Qs(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function la(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var $i=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Na=class extends $i{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Fc,endingEnd:Fc}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Oc:r=e,a=2*t-n;break;case Bc:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Oc:o=e,l=2*n-t;break;case Bc:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,f=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*f,this._offsetNext=o*f}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,f=this._offsetPrev,m=this._offsetNext,h=this._weightPrev,g=this._weightNext,x=(n-t)/(s-t),M=x*x,d=M*x,u=-h*d+2*h*M-h*x,b=(1+h)*d+(-1.5-2*h)*M+(-.5+h)*x+1,R=(-1-g)*d+(1.5+g)*M+.5*x,y=g*d-g*M;for(let C=0;C!==a;++C)r[C]=u*o[f+C]+b*o[c+C]+R*o[l+C]+y*o[m+C];return r}},Ua=class extends $i{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,f=(n-t)/(s-t),m=1-f;for(let h=0;h!==a;++h)r[h]=o[c+h]*m+o[l+h]*f;return r}},Fa=class extends $i{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Oa=class extends $i{interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,f=this.inTangents,m=this.outTangents;if(!f||!m){let x=(n-t)/(s-t),M=1-x;for(let d=0;d!==a;++d)r[d]=o[c+d]*M+o[l+d]*x;return r}let h=a*2,g=e-1;for(let x=0;x!==a;++x){let M=o[c+x],d=o[l+x],u=g*h+x*2,b=m[u],R=m[u+1],y=e*h+x*2,C=f[y],S=f[y+1],p=bp(n,t,b,C,s);r[x]=Sd(p,M,R,S,d)}return r}};function Sd(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function Sp(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function bp(i,e,t,n,s){let r=(i-e)/(s-e);for(let o=0;o<8;o++){let a=Sd(r,e,t,n,s)-i;if(Math.abs(a)<1e-10)break;let l=Sp(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var In=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Qs(t,this.TimeBufferType),this.values=Qs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Qs(e.times,Array),values:Qs(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),la(e.settings)&&(n.settings={inTangents:Qs(e.settings.inTangents,Array),outTangents:Qs(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Fa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ua(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Na(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Oa(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Vr:t=this.InterpolantFactoryMethodDiscrete;break;case ba:t=this.InterpolantFactoryMethodLinear;break;case da:t=this.InterpolantFactoryMethodSmooth;break;case Uc:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Xe("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Vr;case this.InterpolantFactoryMethodLinear:return ba;case this.InterpolantFactoryMethodSmooth:return da;case this.InterpolantFactoryMethodBezier:return Uc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;la(this.settings)&&(Fu(this.settings.inTangents,e),Fu(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;la(this.settings)&&(Ou(this.settings.inTangents,e),Ou(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(We("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(We("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){We("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){We("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&Jf(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){We("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===da,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],f=e[a+1];if(c!==f&&(a!==1||c!==e[0]))if(s)l=!0;else{let m=a*n,h=m-n,g=m+n;for(let x=0;x!==n;++x){let M=t[m+x];if(M!==t[h+x]||M!==t[g+x]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let m=a*n,h=o*n;for(let g=0;g!==n;++g)t[h+g]=t[m+g]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,la(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Fu(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Ou(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}In.prototype.ValueTypeName="";In.prototype.TimeBufferType=Float32Array;In.prototype.ValueBufferType=Float32Array;In.prototype.DefaultInterpolation=ba;var Ki=class extends In{constructor(e,t,n){super(e,t,n)}};Ki.prototype.ValueTypeName="bool";Ki.prototype.ValueBufferType=Array;Ki.prototype.DefaultInterpolation=Vr;Ki.prototype.InterpolantFactoryMethodLinear=void 0;Ki.prototype.InterpolantFactoryMethodSmooth=void 0;var Ba=class extends In{constructor(e,t,n,s){super(e,t,n,s)}};Ba.prototype.ValueTypeName="color";var za=class extends In{constructor(e,t,n,s){super(e,t,n,s)}};za.prototype.ValueTypeName="number";var ka=class extends $i{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let f=c+a;c!==f;c+=4)on.slerpFlat(r,0,o,c-a,o,c,l);return r}},eo=class extends In{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new ka(this.times,this.values,this.getValueSize(),e)}};eo.prototype.ValueTypeName="quaternion";eo.prototype.InterpolantFactoryMethodSmooth=void 0;var Qi=class extends In{constructor(e,t,n){super(e,t,n)}};Qi.prototype.ValueTypeName="string";Qi.prototype.ValueBufferType=Array;Qi.prototype.DefaultInterpolation=Vr;Qi.prototype.InterpolantFactoryMethodLinear=void 0;Qi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ha=class extends In{constructor(e,t,n,s){super(e,t,n,s)}};Ha.prototype.ValueTypeName="vector";var pa={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(Bu(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!Bu(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Bu(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Va=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(f){a++,r===!1&&s.onStart!==void 0&&s.onStart(f,o,a),r=!0},this.itemEnd=function(f){o++,s.onProgress!==void 0&&s.onProgress(f,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(f){s.onError!==void 0&&s.onError(f)},this.resolveURL=function(f){return f=f.normalize("NFC"),l?l(f):f},this.setURLModifier=function(f){return l=f,this},this.addHandler=function(f,m){return c.push(f,m),this},this.removeHandler=function(f){let m=c.indexOf(f);return m!==-1&&c.splice(m,2),this},this.getHandler=function(f){for(let m=0,h=c.length;m<h;m+=2){let g=c[m],x=c[m+1];if(g.global&&(g.lastIndex=0),g.test(f))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},bd=new Va,cr=class{constructor(e){this.manager=e!==void 0?e:bd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};cr.DEFAULT_MATERIAL_NAME="__DEFAULT";var js=new WeakMap,Ga=class extends cr{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=pa.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let m=js.get(o);m===void 0&&(m=[],js.set(o,m)),m.push({onLoad:t,onError:s})}return o}let a=sr("img");function l(){f(),t&&t(this);let m=js.get(this)||[];for(let h=0;h<m.length;h++){let g=m[h];g.onLoad&&g.onLoad(this)}js.delete(this),r.manager.itemEnd(e)}function c(m){f(),s&&s(m),pa.remove(`image:${e}`);let h=js.get(this)||[];for(let g=0;g<h.length;g++){let x=h[g];x.onError&&x.onError(m)}js.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function f(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),pa.add(`image:${e}`,a),r.manager.itemStart(e),a.fetchPriority=this.priority,a.src=e,a}};var to=class extends cr{constructor(e){super(e)}load(e,t,n,s){let r=new _n,o=new Ga(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}};var ca=new J,ha=new on,ai=new J,no=class extends di{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new wt,this.projectionMatrix=new wt,this.projectionMatrixInverse=new wt,this.coordinateSystem=On,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ca,ha,ai),ai.x===1&&ai.y===1&&ai.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ca,ha,ai.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(ca,ha,ai),ai.x===1&&ai.y===1&&ai.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ca,ha,ai.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Yi=new J,zu=new pt,ku=new pt,rn=class extends no{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=wa*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(dc*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return wa*2*Math.atan(Math.tan(dc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Yi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Yi.x,Yi.y).multiplyScalar(-e/Yi.z),Yi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Yi.x,Yi.y).multiplyScalar(-e/Yi.z)}getViewSize(e,t){return this.getViewBounds(e,zu,ku),t.subVectors(ku,zu)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(dc*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Wa=class extends no{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=f*this.view.offsetY,l=a-f*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var io=class extends an{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var er=-90,tr=1,hr=class extends di{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new rn(er,tr,e,t);s.layers=this.layers,this.add(s);let r=new rn(er,tr,e,t);r.layers=this.layers,this.add(r);let o=new rn(er,tr,e,t);o.layers=this.layers,this.add(o);let a=new rn(er,tr,e,t);a.layers=this.layers,this.add(a);let l=new rn(er,tr,e,t);l.layers=this.layers,this.add(l);let c=new rn(er,tr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===On)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Wr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,f]=this.children,m=e.getRenderTarget(),h=e.getActiveCubeFace(),g=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;let M=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let d=!1;e.isWebGLRenderer===!0?d=e.state.buffers.depth.getReversed():d=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=M,e.setRenderTarget(n,5,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,f),e.setRenderTarget(m,h,g),e.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},Xa=class extends rn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var _h="\\[\\]\\.:\\/",wp=new RegExp("["+_h+"]","g"),vh="[^"+_h+"]",Ep="[^"+_h.replace("\\.","")+"]",Tp=/((?:WC+[\/:])*)/.source.replace("WC",vh),Ap=/(WCOD+)?/.source.replace("WCOD",Ep),Rp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",vh),Cp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",vh),Ip=new RegExp("^"+Tp+Ap+Rp+Cp+"$"),Pp=["material","materials","bones","map"],ua=["__proto__","constructor","prototype"],zc=class{constructor(e,t,n){let s=n||Lt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Lt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(wp,"")}static parseTrackName(e){let t=Ip.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Pp.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Xe("PropertyBinding: No target node found for track: "+this.path+".");return}if(ua.includes(n)||ua.includes(t.objectIndex)||ua.includes(s)||ua.includes(r)){We("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){We("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){We("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){We("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let f=0;f<e.length;f++)if(e[f].name===c){c=f;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){We("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){We("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){We("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){We("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;We("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){We("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){We("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(o[r]===void 0){We("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Lt.Composite=zc;Lt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Lt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Lt.prototype.GetterByBindingType=[Lt.prototype._getValue_direct,Lt.prototype._getValue_array,Lt.prototype._getValue_arrayElement,Lt.prototype._getValue_toArray];Lt.prototype.SetterByBindingTypeAndVersioning=[[Lt.prototype._setValue_direct,Lt.prototype._setValue_direct_setNeedsUpdate,Lt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Lt.prototype._setValue_array,Lt.prototype._setValue_array_setNeedsUpdate,Lt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Lt.prototype._setValue_arrayElement,Lt.prototype._setValue_arrayElement_setNeedsUpdate,Lt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Lt.prototype._setValue_fromArray,Lt.prototype._setValue_fromArray_setNeedsUpdate,Lt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var q_=new Float32Array(1);var Eh=class Eh{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};Eh.prototype.isMatrix2=!0;var kc=Eh;function yh(i,e,t,n){let s=Lp(n);switch(t){case ah:return i*e;case el:return i*e/s.components*s.byteLength;case tl:return i*e/s.components*s.byteLength;case ts:return i*e*2/s.components*s.byteLength;case nl:return i*e*2/s.components*s.byteLength;case lh:return i*e*3/s.components*s.byteLength;case Mn:return i*e*4/s.components*s.byteLength;case il:return i*e*4/s.components*s.byteLength;case lo:case co:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ho:case uo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case rl:case al:return Math.max(i,16)*Math.max(e,8)/4;case sl:case ol:return Math.max(i,8)*Math.max(e,8)/2;case ll:case cl:case ul:case dl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case hl:case fo:case fl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case pl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ml:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case gl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case xl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case _l:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case vl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case yl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Ml:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Sl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case bl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case wl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case El:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Tl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Al:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Rl:case Cl:case Il:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Pl:case Ll:return Math.ceil(i/4)*Math.ceil(e/4)*8;case po:case Dl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Lp(i){switch(i){case Pn:case ih:return{byteLength:1,components:1};case fr:case sh:case jn:return{byteLength:2,components:1};case Qa:case ja:return{byteLength:2,components:4};case Qn:case Ka:case Ln:return{byteLength:4,components:1};case rh:case oh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Xe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Xd(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Np(i){let e=new WeakMap;function t(l,c){let f=l.array,m=l.usage,h=f.byteLength,g=i.createBuffer();i.bindBuffer(c,g),i.bufferData(c,f,m),l.onUploadCallback();let x;if(f instanceof Float32Array)x=i.FLOAT;else if(typeof Float16Array<"u"&&f instanceof Float16Array)x=i.HALF_FLOAT;else if(f instanceof Uint16Array)x=i.UNSIGNED_SHORT;else if(f instanceof Int16Array)x=i.SHORT;else if(f instanceof Uint32Array)x=i.UNSIGNED_INT;else if(f instanceof Int32Array)x=i.INT;else if(f instanceof Int8Array)x=i.BYTE;else if(f instanceof Uint8Array)x=i.UNSIGNED_BYTE;else if(f instanceof Uint8ClampedArray)x=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:g,type:x,bytesPerElement:f.BYTES_PER_ELEMENT,version:l.version,size:h}}function n(l,c,f){let m=c.array,h=c.updateRanges;if(i.bindBuffer(f,l),h.length===0)i.bufferSubData(f,0,m);else{h.sort(s);let g=0;for(let x=1;x<h.length;x++){let M=h[g],d=h[x];d.start<=M.start+M.count+1?M.count=Math.max(M.count,d.start+d.count-M.start):(++g,h[g]=d)}h.length=g+1;for(let x=0,M=h.length;x<M;x++){let d=h[x];i.bufferSubData(f,d.start*m.BYTES_PER_ELEMENT,m,d.start,d.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let m=e.get(l);(!m||m.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let f=e.get(l);if(f===void 0)e.set(l,t(l,c));else if(f.version<l.version){if(f.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(f.buffer,l,c),f.version=l.version}}return{get:r,remove:o,update:a}}var Up=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Fp=`#ifdef USE_ALPHAHASH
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
#endif`,Op=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Bp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,zp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,kp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Hp=`#ifdef USE_AOMAP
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
#endif`,Vp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Gp=`#ifdef USE_BATCHING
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
#endif`,Wp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Xp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,qp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Yp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Zp=`#ifdef USE_IRIDESCENCE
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
#endif`,Jp=`#ifdef USE_BUMPMAP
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
#endif`,$p=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Kp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Qp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,jp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,em=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,tm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,nm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,im=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,sm=`#define PI 3.141592653589793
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
} // validated`,rm=`vec3 transformedNormal = objectNormal;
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
#endif`,om=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,am=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,lm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,cm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,hm="gl_FragColor = linearToOutputTexel( gl_FragColor );",um=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,dm=`#ifdef USE_ENVMAP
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
#endif`,fm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,pm=`#ifdef USE_ENVMAP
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
#endif`,mm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,gm=`#ifdef USE_ENVMAP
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
#endif`,xm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,_m=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,vm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ym=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Mm=`#ifdef USE_GRADIENTMAP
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
}`,Sm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,bm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,wm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Em=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Tm=`#ifdef USE_ANISOTROPY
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
#endif`,Am=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Rm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Cm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Im=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Pm=`PhysicalMaterial material;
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
#endif`,Lm=`uniform sampler2D dfgLUT;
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
}`,Dm=`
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
#endif`,Nm=`#if defined( RE_IndirectDiffuse )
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
#endif`,Um=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Fm=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Om=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Bm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,zm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,km=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Hm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Vm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Gm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Wm=`#if defined( USE_POINTS_UV )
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
#endif`,Xm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,qm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ym=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Zm=`#if defined( USE_MORPHCOLORS )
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
#endif`,Jm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$m=`#ifdef USE_MORPHTARGETS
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
#endif`,Km=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Qm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,jm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,e0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,t0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,n0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,i0=`#ifdef USE_NORMALMAP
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
#endif`,s0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,r0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,o0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,a0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,l0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,c0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,h0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,u0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,d0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,f0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,p0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,m0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,g0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,x0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,_0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,v0=`float getShadowMask() {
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
}`,y0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,M0=`#ifdef USE_SKINNING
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
#endif`,S0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,b0=`#ifdef USE_SKINNING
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
#endif`,w0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,E0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,T0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,A0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,R0=`#ifdef USE_TRANSMISSION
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
#endif`,C0=`#ifdef USE_TRANSMISSION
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
#endif`,I0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,P0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,L0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,D0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,N0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,U0=`uniform sampler2D t2D;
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
}`,F0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,O0=`uniform float backgroundBlurriness;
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
}`,B0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,z0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,k0=`#include <common>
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
}`,H0=`#if DEPTH_PACKING == 3200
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
}`,V0=`#define DISTANCE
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
}`,G0=`#define DISTANCE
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
}`,W0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,X0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,q0=`uniform float scale;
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
}`,Y0=`uniform vec3 diffuse;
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
}`,Z0=`#include <common>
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
}`,J0=`uniform vec3 diffuse;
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
}`,$0=`#define LAMBERT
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
}`,K0=`#define LAMBERT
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
}`,Q0=`#define MATCAP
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
}`,j0=`#define MATCAP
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
}`,eg=`#define NORMAL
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
}`,tg=`#define NORMAL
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
}`,ng=`#define PHONG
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
}`,ig=`#define PHONG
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
}`,sg=`#define STANDARD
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
}`,rg=`#define STANDARD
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
}`,og=`#define TOON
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
}`,ag=`#define TOON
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
}`,lg=`uniform float size;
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
}`,cg=`uniform vec3 diffuse;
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
}`,hg=`#include <common>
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
}`,ug=`uniform vec3 color;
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
}`,dg=`uniform float rotation;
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
}`,fg=`uniform vec3 diffuse;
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
}`,et={alphahash_fragment:Up,alphahash_pars_fragment:Fp,alphamap_fragment:Op,alphamap_pars_fragment:Bp,alphatest_fragment:zp,alphatest_pars_fragment:kp,aomap_fragment:Hp,aomap_pars_fragment:Vp,batching_pars_vertex:Gp,batching_vertex:Wp,begin_vertex:Xp,beginnormal_vertex:qp,bsdfs:Yp,iridescence_fragment:Zp,bumpmap_pars_fragment:Jp,clipping_planes_fragment:$p,clipping_planes_pars_fragment:Kp,clipping_planes_pars_vertex:Qp,clipping_planes_vertex:jp,color_fragment:em,color_pars_fragment:tm,color_pars_vertex:nm,color_vertex:im,common:sm,defaultnormal_vertex:rm,displacementmap_pars_vertex:om,displacementmap_vertex:am,emissivemap_fragment:lm,emissivemap_pars_fragment:cm,colorspace_fragment:hm,colorspace_pars_fragment:um,envmap_fragment:dm,envmap_common_pars_fragment:fm,envmap_pars_fragment:pm,envmap_pars_vertex:mm,envmap_physical_pars_fragment:Tm,envmap_vertex:gm,fog_vertex:xm,fog_pars_vertex:_m,fog_fragment:vm,fog_pars_fragment:ym,gradientmap_pars_fragment:Mm,lightmap_pars_fragment:Sm,lights_lambert_fragment:bm,lights_lambert_pars_fragment:wm,lights_pars_begin:Em,lights_toon_fragment:Am,lights_toon_pars_fragment:Rm,lights_phong_fragment:Cm,lights_phong_pars_fragment:Im,lights_physical_fragment:Pm,lights_physical_pars_fragment:Lm,lights_fragment_begin:Dm,lights_fragment_maps:Nm,lights_fragment_end:Um,lightprobes_pars_fragment:Fm,logdepthbuf_fragment:Om,logdepthbuf_pars_fragment:Bm,logdepthbuf_pars_vertex:zm,logdepthbuf_vertex:km,map_fragment:Hm,map_pars_fragment:Vm,map_particle_fragment:Gm,map_particle_pars_fragment:Wm,metalnessmap_fragment:Xm,metalnessmap_pars_fragment:qm,morphinstance_vertex:Ym,morphcolor_vertex:Zm,morphnormal_vertex:Jm,morphtarget_pars_vertex:$m,morphtarget_vertex:Km,normal_fragment_begin:Qm,normal_fragment_maps:jm,normal_pars_fragment:e0,normal_pars_vertex:t0,normal_vertex:n0,normalmap_pars_fragment:i0,clearcoat_normal_fragment_begin:s0,clearcoat_normal_fragment_maps:r0,clearcoat_pars_fragment:o0,iridescence_pars_fragment:a0,opaque_fragment:l0,packing:c0,premultiplied_alpha_fragment:h0,project_vertex:u0,dithering_fragment:d0,dithering_pars_fragment:f0,roughnessmap_fragment:p0,roughnessmap_pars_fragment:m0,shadowmap_pars_fragment:g0,shadowmap_pars_vertex:x0,shadowmap_vertex:_0,shadowmask_pars_fragment:v0,skinbase_vertex:y0,skinning_pars_vertex:M0,skinning_vertex:S0,skinnormal_vertex:b0,specularmap_fragment:w0,specularmap_pars_fragment:E0,tonemapping_fragment:T0,tonemapping_pars_fragment:A0,transmission_fragment:R0,transmission_pars_fragment:C0,uv_pars_fragment:I0,uv_pars_vertex:P0,uv_vertex:L0,worldpos_vertex:D0,background_vert:N0,background_frag:U0,backgroundCube_vert:F0,backgroundCube_frag:O0,cube_vert:B0,cube_frag:z0,depth_vert:k0,depth_frag:H0,distance_vert:V0,distance_frag:G0,equirect_vert:W0,equirect_frag:X0,linedashed_vert:q0,linedashed_frag:Y0,meshbasic_vert:Z0,meshbasic_frag:J0,meshlambert_vert:$0,meshlambert_frag:K0,meshmatcap_vert:Q0,meshmatcap_frag:j0,meshnormal_vert:eg,meshnormal_frag:tg,meshphong_vert:ng,meshphong_frag:ig,meshphysical_vert:sg,meshphysical_frag:rg,meshtoon_vert:og,meshtoon_frag:ag,points_vert:lg,points_frag:cg,shadow_vert:hg,shadow_frag:ug,sprite_vert:dg,sprite_frag:fg},_o=class extends vn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new $r(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new lr(5,5,5),r=new Zt({name:"CubemapFromEquirect",uniforms:bs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:ln,blending:ys});r.uniforms.tEquirect.value=t;let o=new Ke(s,r),a=t.minFilter;return t.minFilter===gi&&(t.minFilter=Yt),new hr(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},Ol=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new hr(1,10,null),this._boxMesh=new Ke(new lr(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===Ui||e.mapping===es?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ed(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=wd(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ed(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=wd(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Bl(i,e,t){return new _o(i,{minFilter:gi,generateMipmaps:e,type:jn,colorSpace:ps,depthBuffer:t})}function mr(i,e,t){return new Zt({name:i,uniforms:e,vertexShader:et.cube_vert,fragmentShader:t,side:ln,blending:ys,depthTest:!1,depthWrite:!1})}function wd(i){return mr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Ed(i){return mr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var pg=256,Td=256,mg=512,Rh=class{constructor(e){this._cubeMapGenerator=new Ol(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(Nl(6/r),16),pg),a=Math.min(2*o,Td),l=2/a,c=2/o,f=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=Bl(o,!1,!1),n.texture.minFilter=Yt);let m=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=gg());let h=this._blurMaterial.uniforms;return h.envMap.value=m.texture,h.falloff.value=-.5/(f*f),h.level.value=Math.log2(m.width/a),h.sourceSize.value=a,h.radius.value=o>16?Math.ceil(4*f/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===Ui||e.mapping===es?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Nl(s),Td),mg);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Bl(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function gg(){return mr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Ne={common:{diffuse:{value:new gt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $e}},envmap:{envMap:{value:null},envMapRotation:{value:new $e},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $e}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $e}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $e},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $e},normalScale:{value:new pt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $e},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $e}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $e}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $e}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new gt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new gt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0},uvTransform:{value:new $e}},sprite:{diffuse:{value:new gt(16777215)},opacity:{value:1},center:{value:new pt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}}},vi={basic:{uniforms:dn([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.fog]),vertexShader:et.meshbasic_vert,fragmentShader:et.meshbasic_frag},lambert:{uniforms:dn([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,Ne.lights,{emissive:{value:new gt(0)},envMapIntensity:{value:1}}]),vertexShader:et.meshlambert_vert,fragmentShader:et.meshlambert_frag},phong:{uniforms:dn([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,Ne.lights,{emissive:{value:new gt(0)},specular:{value:new gt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:et.meshphong_vert,fragmentShader:et.meshphong_frag},standard:{uniforms:dn([Ne.common,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.roughnessmap,Ne.metalnessmap,Ne.fog,Ne.lights,{emissive:{value:new gt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:et.meshphysical_vert,fragmentShader:et.meshphysical_frag},toon:{uniforms:dn([Ne.common,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.gradientmap,Ne.fog,Ne.lights,{emissive:{value:new gt(0)}}]),vertexShader:et.meshtoon_vert,fragmentShader:et.meshtoon_frag},matcap:{uniforms:dn([Ne.common,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,{matcap:{value:null}}]),vertexShader:et.meshmatcap_vert,fragmentShader:et.meshmatcap_frag},points:{uniforms:dn([Ne.points,Ne.fog]),vertexShader:et.points_vert,fragmentShader:et.points_frag},dashed:{uniforms:dn([Ne.common,Ne.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:et.linedashed_vert,fragmentShader:et.linedashed_frag},depth:{uniforms:dn([Ne.common,Ne.displacementmap]),vertexShader:et.depth_vert,fragmentShader:et.depth_frag},normal:{uniforms:dn([Ne.common,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,{opacity:{value:1}}]),vertexShader:et.meshnormal_vert,fragmentShader:et.meshnormal_frag},sprite:{uniforms:dn([Ne.sprite,Ne.fog]),vertexShader:et.sprite_vert,fragmentShader:et.sprite_frag},background:{uniforms:{uvTransform:{value:new $e},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:et.background_vert,fragmentShader:et.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new $e}},vertexShader:et.backgroundCube_vert,fragmentShader:et.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:et.cube_vert,fragmentShader:et.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:et.equirect_vert,fragmentShader:et.equirect_frag},distance:{uniforms:dn([Ne.common,Ne.displacementmap,{referencePosition:{value:new J},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:et.distance_vert,fragmentShader:et.distance_frag},shadow:{uniforms:dn([Ne.lights,Ne.fog,{color:{value:new gt(0)},opacity:{value:1}}]),vertexShader:et.shadow_vert,fragmentShader:et.shadow_frag}};vi.physical={uniforms:dn([vi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $e},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $e},clearcoatNormalScale:{value:new pt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $e},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new $e},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $e},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $e},sheen:{value:0},sheenColor:{value:new gt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $e},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $e},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $e},transmissionSamplerSize:{value:new pt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $e},attenuationDistance:{value:0},attenuationColor:{value:new gt(0)},specularColor:{value:new gt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $e},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $e},anisotropyVector:{value:new pt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $e}}]),vertexShader:et.meshphysical_vert,fragmentShader:et.meshphysical_frag};var Ul={r:0,b:0,g:0},xg=new wt,qd=new $e;qd.set(-1,0,0,0,1,0,0,0,1);function _g(i,e,t,n,s,r){let o=new gt(0),a=s===!0?0:1,l,c,f=null,m=0,h=null,g=new WeakMap,x=null;function M(C){let S=C.isScene===!0?C.background:null;if(S&&S.isTexture){let p=S.mapping;(p===Ui||p===es||p===oo||p===ao)&&C.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=d(C):S=e.get(S)}return S}function d(C){let S=C.background,p=g.get(C);p===void 0&&(p={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){p.texture.removeEventListener("dispose",p.onTextureDispose),p.texture=null,p.renderTarget.dispose(),p.renderTarget=null}},g.set(C,p));let T=C.backgroundBlurriness;if(p.texture!==S||p.version!==S.pmremVersion||p.blurriness!==T){let D=S.image;if(!(D&&(S.isCubeTexture===!0?D.length===6&&D.includes(void 0)===!1:D.height>0)))return null;x===null&&(x=new Rh(i)),p.renderTarget=x.fromTexture(S,T,p.renderTarget),p.texture!==S&&(p.texture!==null&&p.texture.removeEventListener("dispose",p.onTextureDispose),S.addEventListener("dispose",p.onTextureDispose),p.texture=S),p.version=S.pmremVersion,p.blurriness=T}return p.renderTarget.texture}function u(C){let S=!1,p=M(C);p===null?R(o,a):p&&p.isColor&&(R(p,1),S=!0);let T=i.xr.getEnvironmentBlendMode();T==="additive"?t.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||S)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function b(C,S){let p=M(S);p&&p.isCubeTexture?(c===void 0&&(c=new Ke(new lr(1,1,1),new Zt({name:"BackgroundCubeMaterial",uniforms:bs(vi.backgroundCube.uniforms),vertexShader:vi.backgroundCube.vertexShader,fragmentShader:vi.backgroundCube.fragmentShader,side:ln,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,D,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=p,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(xg.makeRotationFromEuler(S.backgroundRotation)).transpose(),p.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(qd),c.material.toneMapped=ut.getTransfer(p.colorSpace)!==St,(f!==p||m!==p.version||h!==i.toneMapping)&&(c.material.needsUpdate=!0,f=p,m=p.version,h=i.toneMapping),c.layers.enableAll(),C.unshift(c,c.geometry,c.material,0,0,null)):p&&p.isTexture&&(l===void 0&&(l=new Ke(new yn(2,2),new Zt({name:"BackgroundMaterial",uniforms:bs(vi.background.uniforms),vertexShader:vi.background.vertexShader,fragmentShader:vi.background.fragmentShader,side:ji,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=p,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=ut.getTransfer(p.colorSpace)!==St,p.matrixAutoUpdate===!0&&p.updateMatrix(),l.material.uniforms.uvTransform.value.copy(p.matrix),(f!==p||m!==p.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,f=p,m=p.version,h=i.toneMapping),l.layers.enableAll(),C.unshift(l,l.geometry,l.material,0,0,null))}function R(C,S){C.getRGB(Ul,xh(i)),t.buffers.color.setClear(Ul.r,Ul.g,Ul.b,S,r)}function y(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),g=new WeakMap,x!==null&&(x.dispose(),x=null)}return{getClearColor:function(){return o},setClearColor:function(C,S=1){o.set(C),a=S,R(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(C){a=C,R(o,a)},render:u,addToRenderList:b,dispose:y}}function vg(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null),r=s,o=!1;function a(L,N,U,V,Z){let ie=!1,G=m(L,V,U,N);r!==G&&(r=G,c(r.object)),ie=g(L,V,U,Z),ie&&x(L,V,U,Z),Z!==null&&e.update(Z,i.ELEMENT_ARRAY_BUFFER),(ie||o)&&(o=!1,y(L,N,U,V),Z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(Z).buffer))}function l(){return i.createVertexArray()}function c(L){return i.bindVertexArray(L)}function f(L){return i.deleteVertexArray(L)}function m(L,N,U,V){let Z=V.wireframe===!0,ie=n[N.id];ie===void 0&&(ie={},n[N.id]=ie);let G=L.isInstancedMesh===!0?L.id:0,Q=ie[G];Q===void 0&&(Q={},ie[G]=Q);let $=Q[U.id];$===void 0&&($={},Q[U.id]=$);let he=$[Z];return he===void 0&&(he=h(l()),$[Z]=he),he}function h(L){let N=[],U=[],V=[];for(let Z=0;Z<t;Z++)N[Z]=0,U[Z]=0,V[Z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:U,attributeDivisors:V,object:L,attributes:{},index:null}}function g(L,N,U,V){let Z=r.attributes,ie=N.attributes,G=0,Q=U.getAttributes();for(let $ in Q)if(Q[$].location>=0){let ye=Z[$],Ce=ie[$];if(Ce===void 0&&($==="instanceMatrix"&&L.instanceMatrix&&(Ce=L.instanceMatrix),$==="instanceColor"&&L.instanceColor&&(Ce=L.instanceColor)),ye===void 0||ye.attribute!==Ce||Ce&&ye.data!==Ce.data)return!0;G++}return r.attributesNum!==G||r.index!==V}function x(L,N,U,V){let Z={},ie=N.attributes,G=0,Q=U.getAttributes();for(let $ in Q)if(Q[$].location>=0){let ye=ie[$];ye===void 0&&($==="instanceMatrix"&&L.instanceMatrix&&(ye=L.instanceMatrix),$==="instanceColor"&&L.instanceColor&&(ye=L.instanceColor));let Ce={};Ce.attribute=ye,ye&&ye.data&&(Ce.data=ye.data),Z[$]=Ce,G++}r.attributes=Z,r.attributesNum=G,r.index=V}function M(){let L=r.newAttributes;for(let N=0,U=L.length;N<U;N++)L[N]=0}function d(L){u(L,0)}function u(L,N){let U=r.newAttributes,V=r.enabledAttributes,Z=r.attributeDivisors;U[L]=1,V[L]===0&&(i.enableVertexAttribArray(L),V[L]=1),Z[L]!==N&&(i.vertexAttribDivisor(L,N),Z[L]=N)}function b(){let L=r.newAttributes,N=r.enabledAttributes;for(let U=0,V=N.length;U<V;U++)N[U]!==L[U]&&(i.disableVertexAttribArray(U),N[U]=0)}function R(L,N,U,V,Z,ie,G){G===!0?i.vertexAttribIPointer(L,N,U,Z,ie):i.vertexAttribPointer(L,N,U,V,Z,ie)}function y(L,N,U,V){M();let Z=V.attributes,ie=U.getAttributes(),G=N.defaultAttributeValues;for(let Q in ie){let $=ie[Q];if($.location>=0){let he=Z[Q];if(he===void 0&&(Q==="instanceMatrix"&&L.instanceMatrix&&(he=L.instanceMatrix),Q==="instanceColor"&&L.instanceColor&&(he=L.instanceColor)),he!==void 0){let ye=he.normalized,Ce=he.itemSize,pe=e.get(he);if(pe===void 0)continue;let B=pe.buffer,te=pe.type,oe=pe.bytesPerElement,re=te===i.INT||te===i.UNSIGNED_INT||he.gpuType===Ka;if(he.isInterleavedBufferAttribute){let ge=he.data,Ee=ge.isInterleavedBuffer===!0?ge.stride:ge.itemSize,Oe=he.offset;if(ge.isInstancedInterleavedBuffer||ge.isInstancedBufferAttribute){for(let Ie=0;Ie<$.locationSize;Ie++)u($.location+Ie,ge.meshPerAttribute);L.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=ge.meshPerAttribute*ge.count)}else for(let Ie=0;Ie<$.locationSize;Ie++)d($.location+Ie);i.bindBuffer(i.ARRAY_BUFFER,B);for(let Ie=0;Ie<$.locationSize;Ie++)R($.location+Ie,Ce/$.locationSize,te,ye,Ee*oe,(Oe+Ce/$.locationSize*Ie)*oe,re)}else{if(he.isInstancedBufferAttribute){for(let ge=0;ge<$.locationSize;ge++)u($.location+ge,he.meshPerAttribute);L.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=he.meshPerAttribute*he.count)}else for(let ge=0;ge<$.locationSize;ge++)d($.location+ge);i.bindBuffer(i.ARRAY_BUFFER,B);for(let ge=0;ge<$.locationSize;ge++)R($.location+ge,Ce/$.locationSize,te,ye,Ce*oe,Ce/$.locationSize*ge*oe,re)}}else if(G!==void 0){let ye=G[Q];if(ye!==void 0)switch(ye.length){case 2:i.vertexAttrib2fv($.location,ye);break;case 3:i.vertexAttrib3fv($.location,ye);break;case 4:i.vertexAttrib4fv($.location,ye);break;default:i.vertexAttrib1fv($.location,ye)}}}}b()}function C(){D();for(let L in n){let N=n[L];for(let U in N){let V=N[U];for(let Z in V){let ie=V[Z];for(let G in ie)f(ie[G].object),delete ie[G];delete V[Z]}}delete n[L]}}function S(L){if(n[L.id]===void 0)return;let N=n[L.id];for(let U in N){let V=N[U];for(let Z in V){let ie=V[Z];for(let G in ie)f(ie[G].object),delete ie[G];delete V[Z]}}delete n[L.id]}function p(L){for(let N in n){let U=n[N];for(let V in U){let Z=U[V];if(Z[L.id]===void 0)continue;let ie=Z[L.id];for(let G in ie)f(ie[G].object),delete ie[G];delete Z[L.id]}}}function T(L){for(let N in n){let U=n[N],V=L.isInstancedMesh===!0?L.id:0,Z=U[V];if(Z!==void 0){for(let ie in Z){let G=Z[ie];for(let Q in G)f(G[Q].object),delete G[Q];delete Z[ie]}delete U[V],Object.keys(U).length===0&&delete n[N]}}}function D(){I(),o=!0,r!==s&&(r=s,c(r.object))}function I(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:D,resetDefaultState:I,dispose:C,releaseStatesOfGeometry:S,releaseStatesOfObject:T,releaseStatesOfProgram:p,initAttributes:M,enableAttribute:d,disableUnusedAttributes:b}}function yg(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function o(l,c,f){f!==0&&(i.drawArraysInstanced(n,l,c,f),t.update(c,n,f))}function a(l,c,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,f);let h=0;for(let g=0;g<f;g++)h+=c[g];t.update(h,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Mg(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let p=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(p.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(p){return!(p!==Mn&&n.convert(p)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(p){let T=p===jn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(p!==Pn&&p!==Ln&&!T&&n.convert(p)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(p){if(p==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";p="mediump"}return p==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",f=l(c);f!==c&&(Xe("WebGLRenderer:",c,"not supported, using",f,"instead."),c=f);let m=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&m===!1;t.reversedDepthBuffer===!0&&m===!1&&Xe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&m===!0&&Xe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let g=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=i.getParameter(i.MAX_TEXTURE_SIZE),d=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),u=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),R=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),C=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:m,maxTextures:g,maxVertexTextures:x,maxTextureSize:M,maxCubemapSize:d,maxAttributes:u,maxVertexUniforms:b,maxVaryings:R,maxFragmentUniforms:y,maxSamples:C,samples:S}}function Sg(i){let e=this,t=null,n=0,s=!1,r=!1,o=new $n,a=new $e,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(m,h){let g=m.length!==0||h||n!==0||s;return s=h,n=m.length,g},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(m,h){t=f(m,h,0)},this.setState=function(m,h,g){let x=m.clippingPlanes,M=m.clipIntersection,d=m.clipShadows,u=i.get(m);if(!s||x===null||x.length===0||r&&!d)r?f(null):c();else{let b=r?0:n,R=b*4,y=u.clippingState||null;l.value=y,y=f(x,h,R,g);for(let C=0;C!==R;++C)y[C]=t[C];u.clippingState=y,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function f(m,h,g,x){let M=m!==null?m.length:0,d=null;if(M!==0){if(d=l.value,x!==!0||d===null){let u=g+M*4,b=h.matrixWorldInverse;a.getNormalMatrix(b),(d===null||d.length<u)&&(d=new Float32Array(u));for(let R=0,y=g;R!==M;++R,y+=4)o.copy(m[R]).applyMatrix4(b,a),o.normal.toArray(d,y),d[y+3]=o.constant}l.value=d,l.needsUpdate=!0}return e.numPlanes=M,e.numIntersection=0,d}}var Ad=256,bg=3,wg=20,Yd=256,Zd=16,Eg=3,Tg=new J,Ag=new gt,zl=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Ol(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=Tg}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),f=this._getSourceTarget(!0);t>0&&(f.texture.mipmapsAutoUpdate=!1);let m=l.autoClear,h=l.autoClearColor,g=l.autoClearDepth,x=l.autoClearStencil,M=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,M===null&&(e.background=l.getClearColor(Ag));let d=new hr(n,s,f);return d.position.copy(a),d.update(l,e),l.autoClear=m,l.autoClearColor=h,l.autoClearDepth=g,l.autoClearStencil=x,e.background=M,t>0&&(f.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Ad,Nl(e))}_fromTexture(e,t){e.mapping===Ui||e.mapping===es?this._setSize(e.image.length===0?Ad:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Bl(e,!1,!1),n=Math.log2(e)-bg;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Bl(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Rg(),this._integrationMaterial=Cg());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Zd);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-Eg)r.roughness.value=a,this._cubeMapGenerator.render(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(Yd*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Ig());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function Rg(){return mr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Yd}u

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
	`)}function Cg(){return mr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Zd}},`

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
	`)}function Ig(){return mr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${wg}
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
	`)}function Pg(i){let e=new WeakMap,t=new WeakMap,n=null;function s(h,g=!1){return h==null?null:g?o(h):r(h)}function r(h){if(h&&h.isTexture){let g=h.mapping;if(g===oo||g===ao)if(e.has(h)){let x=e.get(h).texture;return a(x,h.mapping)}else{let x=h.image;if(x&&x.height>0){let M=new _o(x.height);return M.fromEquirectangularTexture(i,h),e.set(h,M),h.addEventListener("dispose",c),a(M.texture,h.mapping)}else return null}}return h}function o(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let g=h.mapping,x=g===oo||g===ao,M=g===Ui||g===es;if(x||M){let d=t.get(h),u=d!==void 0?d.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==u)return n===null&&(n=new zl(i)),d=x?n.fromEquirectangular(h,d):n.fromCubemap(h,d),d.texture.pmremVersion=h.pmremVersion,t.set(h,d),d.texture;if(d!==void 0)return d.texture;{let b=h.image;return x&&b&&b.height>0||M&&b&&l(b)?(n===null&&(n=new zl(i)),d=x?n.fromEquirectangular(h):n.fromCubemap(h),d.texture.pmremVersion=h.pmremVersion,t.set(h,d),h.addEventListener("dispose",f),d.texture):null}}}return h}function a(h,g){return g===oo?h.mapping=Ui:g===ao&&(h.mapping=es),h}function l(h){let g=0,x=6;for(let M=0;M<x;M++)h[M]!==void 0&&g++;return g===x}function c(h){let g=h.target;g.removeEventListener("dispose",c);let x=e.get(g);x!==void 0&&(e.delete(g),x.dispose())}function f(h){let g=h.target;g.removeEventListener("dispose",f);let x=t.get(g);x!==void 0&&(t.delete(g),x.dispose())}function m(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:m}}function Lg(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&ci("WebGLRenderer: "+n+" extension not supported."),s}}}function Dg(i,e,t,n){let s={},r=new WeakMap,o=new FinalizationRegistry(x=>delete s[x]);function a(x){l(x.target)}function l(x){x.index!==null&&e.remove(x.index);for(let d in x.attributes)e.remove(x.attributes[d]);x.removeEventListener("dispose",a),delete s[x.id],o.unregister(x);let M=r.get(x);M&&(e.remove(M),r.delete(x)),n.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,t.memory.geometries--}function c(x,M){return s[M.id]!==void 0||(M.addEventListener("dispose",a),s[M.id]=new WeakRef(M),o.register(M,M.id,M),t.memory.geometries++),M}function f(x){let M=x.attributes;for(let d in M)e.update(M[d],i.ARRAY_BUFFER)}function m(x){let M=x.index,d=x.attributes.position,u=0;if(d===void 0)return;let b=M!==null?M.count:d.count-1,R=d.count>=65535?Jr:Zr,y=new R(Math.ceil(b/3)*6,1),C=y.array;if(M!==null){let p=M.array;u=M.version;for(let T=0,D=0;T<b;T+=3){let I=p[T+0],L=p[T+1],N=p[T+2];C[D++]=I,C[D++]=L,C[D++]=L,C[D++]=N,C[D++]=N,C[D++]=I}}else{u=d.version;for(let p=0,T=0;p<b;p+=3){let D=p+0,I=p+1,L=p+2;C[T++]=D,C[T++]=I,C[T++]=I,C[T++]=L,C[T++]=L,C[T++]=D}}y.version=u;let S=r.get(x);S&&e.remove(S),r.set(x,y)}function h(x){let M=r.get(x);if(M){let d=x.index;d!==null&&M.version<d.version&&m(x)}else m(x);return r.get(x)}function g(){for(let x in s){let M=s[x].deref();M!==void 0&&l(M)}}return{get:c,update:f,getWireframeAttribute:h,dispose:g}}function Ng(i,e,t){let n;function s(m){n=m}let r,o;function a(m){r=m.type,o=m.bytesPerElement}function l(m,h){i.drawElements(n,h,r,m*o),t.update(h,n,1)}function c(m,h,g){g!==0&&(i.drawElementsInstanced(n,h,r,m*o,g),t.update(h,n,g))}function f(m,h,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,m,0,g);let M=0;for(let d=0;d<g;d++)M+=h[d];t.update(M,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=f}function Ug(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:We("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Fg(i,e,t){let n=new WeakMap,s=new Dt;function r(o,a,l){let c=o.morphTargetInfluences,f=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,m=f!==void 0?f.length:0,h=n.get(a);if(h===void 0||h.count!==m){let D=function(){p.dispose(),n.delete(a),a.removeEventListener("dispose",D)};h!==void 0&&h.texture.dispose();let g=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,M=a.morphAttributes.color!==void 0,d=a.morphAttributes.position||[],u=a.morphAttributes.normal||[],b=a.morphAttributes.color||[],R=0;g===!0&&(R=1),x===!0&&(R=2),M===!0&&(R=3);let y=a.attributes.position.count*R,C=1;y>e.maxTextureSize&&(C=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let S=new Float32Array(y*C*4*m),p=new Xr(S,y,C,m);p.type=Ln,p.needsUpdate=!0;let T=R*4;for(let I=0;I<m;I++){let L=d[I],N=u[I],U=b[I],V=y*C*4*I;for(let Z=0;Z<L.count;Z++){let ie=Z*T;g===!0&&(s.fromBufferAttribute(L,Z),S[V+ie+0]=s.x,S[V+ie+1]=s.y,S[V+ie+2]=s.z,S[V+ie+3]=0),x===!0&&(s.fromBufferAttribute(N,Z),S[V+ie+4]=s.x,S[V+ie+5]=s.y,S[V+ie+6]=s.z,S[V+ie+7]=0),M===!0&&(s.fromBufferAttribute(U,Z),S[V+ie+8]=s.x,S[V+ie+9]=s.y,S[V+ie+10]=s.z,S[V+ie+11]=U.itemSize===4?s.w:1)}}h={count:m,texture:p,size:new pt(y,C)},n.set(a,h),a.addEventListener("dispose",D)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let g=0;for(let M=0;M<c.length;M++)g+=c[M];let x=a.morphTargetsRelative?1:1-g;l.getUniforms().setValue(i,"morphTargetBaseInfluence",x),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function Og(i,e,t,n,s){let r=new WeakMap;function o(c){let f=s.render.frame,m=c.geometry,h=e.get(c,m);if(r.get(h)!==f&&(e.update(h),r.set(h,f)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==f&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,f))),c.isSkinnedMesh){let g=c.skeleton;r.get(g)!==f&&(g.update(),r.set(g,f))}return h}function a(){r=new WeakMap}function l(c){let f=c.target;f.removeEventListener("dispose",l),n.releaseStatesOfObject(f),t.remove(f.instanceMatrix),f.instanceColor!==null&&t.remove(f.instanceColor)}return{update:o,dispose:a}}var Bg={[Zc]:"LINEAR_TONE_MAPPING",[Jc]:"REINHARD_TONE_MAPPING",[$c]:"CINEON_TONE_MAPPING",[Kc]:"ACES_FILMIC_TONE_MAPPING",[jc]:"AGX_TONE_MAPPING",[eh]:"NEUTRAL_TONE_MAPPING",[Qc]:"CUSTOM_TONE_MAPPING"};function zg(i,e,t,n,s,r){let o=new vn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,f=new an;f.setAttribute("position",new xn([-1,3,0,-1,-1,0,3,-1,0],3)),f.setAttribute("uv",new xn([0,2,0,0,2,0],2));let m=new Pa({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new Ke(f,m),g=new Wa(-1,1,1,-1,0,1),x=null,M=null,d=!1,u,b=null,R=[],y=!1,C=performance.now();this.setSize=function(S,p){o.setSize(S,p),a!==null&&a.setSize(S,p),l!==null&&l.setSize(S,p);for(let T=0;T<R.length;T++){let D=R[T];D.setSize&&D.setSize(S,p)}},this.setEffects=function(S){R=S,y=R.length>0&&R[0].isRenderPass===!0;let p=o.width,T=o.height;R.length>0&&a===null&&(a=new vn(p,T,{type:jn,depthBuffer:!1,stencilBuffer:!1}),l=new vn(p,T,{type:jn,depthBuffer:!1,stencilBuffer:!1}));let D=s===!0&&R.some(I=>I.needsDepthTexture===!0);D!==(o.depthTexture!==null)&&(D===!0&&c===null&&(c=new Ni(p,T),r===!0&&(c.format=xi,c.type=Ss)),o.dispose(),o.depthTexture=D?c:null,o.resolveDepthBuffer=D,o.storeMultisampledDepthBuffer=D);for(let I=0;I<R.length;I++){let L=R[I];L.setSize&&L.setSize(p,T),D&&L.needsDepthTexture===!0&&L.setDepthTexture&&L.setDepthTexture(c)}},this.begin=function(S,p){if(d||S.toneMapping===mi&&R.length===0)return!1;if(b=p,p!==null){let T=p.width,D=p.height;(o.width!==T||o.height!==D)&&this.setSize(T,D)}return y===!1&&S.setRenderTarget(o),u=S.toneMapping,S.toneMapping=mi,!0},this.hasRenderPass=function(){return y},this.end=function(S){S.toneMapping=u,d=!0;let p=performance.now(),T=(p-C)/1e3;C=p;let D=o,I=a;for(let L=0;L<R.length;L++){let N=R[L];N.enabled!==!1&&(N.render(S,I,D,T),N.needsSwap!==!1&&(D=I,I=I===a?l:a))}if(x!==S.outputColorSpace||M!==S.toneMapping){x=S.outputColorSpace,M=S.toneMapping,m.defines={},ut.getTransfer(x)===St&&(m.defines.SRGB_TRANSFER="");let L=Bg[M];L&&(m.defines[L]=""),m.needsUpdate=!0}m.uniforms.tDiffuse.value=D.texture,S.setRenderTarget(b),S.render(h,g),b=null,d=!1},this.isCompositing=function(){return d},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),f.dispose(),m.dispose()}}var Jd=new _n,$d=new Ni(1,1),Kd=new Kr(1),Qd=new Xr,jd=new Aa,ef=new $r,Rd=[],Cd=[],Id=new Float32Array(16),Pd=new Float32Array(9),Ld=new Float32Array(4);function gr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Rd[s];if(r===void 0&&(r=new Float32Array(s),Rd[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Kt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Qt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Hl(i,e){let t=Cd[e];t===void 0&&(t=new Int32Array(e),Cd[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function kg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Hg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Kt(t,e))return;i.uniform2fv(this.addr,e),Qt(t,e)}}function Vg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Kt(t,e))return;i.uniform3fv(this.addr,e),Qt(t,e)}}function Gg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Kt(t,e))return;i.uniform4fv(this.addr,e),Qt(t,e)}}function Wg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Kt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Qt(t,e)}else{if(Kt(t,n))return;Ld.set(n),i.uniformMatrix2fv(this.addr,!1,Ld),Qt(t,n)}}function Xg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Kt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Qt(t,e)}else{if(Kt(t,n))return;Pd.set(n),i.uniformMatrix3fv(this.addr,!1,Pd),Qt(t,n)}}function qg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Kt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Qt(t,e)}else{if(Kt(t,n))return;Id.set(n),i.uniformMatrix4fv(this.addr,!1,Id),Qt(t,n)}}function Yg(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Zg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Kt(t,e))return;i.uniform2iv(this.addr,e),Qt(t,e)}}function Jg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Kt(t,e))return;i.uniform3iv(this.addr,e),Qt(t,e)}}function $g(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Kt(t,e))return;i.uniform4iv(this.addr,e),Qt(t,e)}}function Kg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Qg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Kt(t,e))return;i.uniform2uiv(this.addr,e),Qt(t,e)}}function jg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Kt(t,e))return;i.uniform3uiv(this.addr,e),Qt(t,e)}}function ex(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Kt(t,e))return;i.uniform4uiv(this.addr,e),Qt(t,e)}}function Vl(i){return i.version===0&&(i.compareFunction=dh,i.needsUpdate=!0),i}function tx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Vl($d):r=Jd,t.setTexture2D(e||r,s)}function nx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||jd,s)}function ix(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Vl(Kd):r=ef,t.setTextureCube(e||r,s)}function sx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Qd,s)}function rx(i){switch(i){case 5126:return kg;case 35664:return Hg;case 35665:return Vg;case 35666:return Gg;case 35674:return Wg;case 35675:return Xg;case 35676:return qg;case 5124:case 35670:return Yg;case 35667:case 35671:return Zg;case 35668:case 35672:return Jg;case 35669:case 35673:return $g;case 5125:return Kg;case 36294:return Qg;case 36295:return jg;case 36296:return ex;case 35678:case 36198:case 36298:case 36306:case 35682:return tx;case 35679:case 36299:case 36307:return nx;case 35680:case 36300:case 36308:case 36293:return ix;case 36289:case 36303:case 36311:case 36292:return sx}}function ox(i,e){i.uniform1fv(this.addr,e)}function ax(i,e){let t=gr(e,this.size,2);i.uniform2fv(this.addr,t)}function lx(i,e){let t=gr(e,this.size,3);i.uniform3fv(this.addr,t)}function cx(i,e){let t=gr(e,this.size,4);i.uniform4fv(this.addr,t)}function hx(i,e){let t=gr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function ux(i,e){let t=gr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function dx(i,e){let t=gr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function fx(i,e){i.uniform1iv(this.addr,e)}function px(i,e){i.uniform2iv(this.addr,e)}function mx(i,e){i.uniform3iv(this.addr,e)}function gx(i,e){i.uniform4iv(this.addr,e)}function xx(i,e){i.uniform1uiv(this.addr,e)}function _x(i,e){i.uniform2uiv(this.addr,e)}function vx(i,e){i.uniform3uiv(this.addr,e)}function yx(i,e){i.uniform4uiv(this.addr,e)}function Mx(i,e,t){let n=this.cache,s=e.length,r=Hl(t,s);Kt(n,r)||(i.uniform1iv(this.addr,r),Qt(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Vl($d):o=Jd;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function Sx(i,e,t){let n=this.cache,s=e.length,r=Hl(t,s);Kt(n,r)||(i.uniform1iv(this.addr,r),Qt(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||jd,r[o])}function bx(i,e,t){let n=this.cache,s=e.length,r=Hl(t,s);Kt(n,r)||(i.uniform1iv(this.addr,r),Qt(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Vl(Kd):o=ef;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function wx(i,e,t){let n=this.cache,s=e.length,r=Hl(t,s);Kt(n,r)||(i.uniform1iv(this.addr,r),Qt(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Qd,r[o])}function Ex(i){switch(i){case 5126:return ox;case 35664:return ax;case 35665:return lx;case 35666:return cx;case 35674:return hx;case 35675:return ux;case 35676:return dx;case 5124:case 35670:return fx;case 35667:case 35671:return px;case 35668:case 35672:return mx;case 35669:case 35673:return gx;case 5125:return xx;case 36294:return _x;case 36295:return vx;case 36296:return yx;case 35678:case 36198:case 36298:case 36306:case 35682:return Mx;case 35679:case 36299:case 36307:return Sx;case 35680:case 36300:case 36308:case 36293:return bx;case 36289:case 36303:case 36311:case 36292:return wx}}var Ch=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=rx(t.type)}},Ih=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Ex(t.type)}},Ph=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},Th=/(\w+)(\])?(\[|\.)?/g;function Dd(i,e){i.seq.push(e),i.map[e.id]=e}function Tx(i,e,t){let n=i.name,s=n.length;for(Th.lastIndex=0;;){let r=Th.exec(n),o=Th.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Dd(t,c===void 0?new Ch(a,i,e):new Ih(a,i,e));break}else{let m=t.map[a];m===void 0&&(m=new Ph(a),Dd(t,m)),t=m}}}var pr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);Tx(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function Nd(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Ax=37297,Rx=0;function Cx(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Ud=new $e;function Ix(i){ut._getMatrix(Ud,ut.workingColorSpace,i);let e=`mat3( ${Ud.elements.map(t=>t.toFixed(4))} )`;switch(ut.getTransfer(i)){case Gr:return[e,"LinearTransferOETF"];case St:return[e,"sRGBTransferOETF"];default:return Xe("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Fd(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+Cx(i.getShaderSource(e),a)}else return r}function Px(i,e){let t=Ix(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Lx={[Zc]:"Linear",[Jc]:"Reinhard",[$c]:"Cineon",[Kc]:"ACESFilmic",[jc]:"AgX",[eh]:"Neutral",[Qc]:"Custom"};function Dx(i,e){let t=Lx[e];return t===void 0?(Xe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Fl=new J;function Nx(){ut.getLuminanceCoefficients(Fl);let i=Fl.x.toFixed(4),e=Fl.y.toFixed(4),t=Fl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ux(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(xo).join(`
`)}function Fx(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Ox(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function xo(i){return i!==""}function Od(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Bd(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Bx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Lh(i){return i.replace(Bx,zx)}function zx(i,e){let t=et[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Lh(t)}var kx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function zd(i){return i.replace(kx,Hx)}function Hx(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function kd(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var Vx={[so]:"SHADOWMAP_TYPE_PCF",[ur]:"SHADOWMAP_TYPE_VSM"};function Gx(i){return Vx[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Wx={[es]:"ENVMAP_MODE_REFRACTION"};function Xx(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Wx[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var qx={[Yc]:"ENVMAP_BLENDING_MULTIPLY",[sd]:"ENVMAP_BLENDING_MIX",[rd]:"ENVMAP_BLENDING_ADD"};function Yx(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":qx[i.combine]||"ENVMAP_BLENDING_NONE"}function Zx(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=Gx(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",f=Xx(t),m=Yx(t),h=Ux(t),g=Fx(r),x=s.createProgram(),M,d,u=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(M=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(xo).join(`
`),M.length>0&&(M+=`
`),d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(xo).join(`
`),d.length>0&&(d+=`
`)):(M=[kd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(xo).join(`
`),d=[kd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+f:"",t.envMap?"#define "+m:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==mi?"#define TONE_MAPPING":"",t.toneMapping!==mi?et.tonemapping_pars_fragment:"",t.toneMapping!==mi?Dx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",et.colorspace_pars_fragment,Px("linearToOutputTexel",t.outputColorSpace),Nx(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(xo).join(`
`)),o=Lh(o),o=Od(o,t),o=Bd(o,t),a=Lh(a),a=Od(a,t),a=Bd(a,t),o=zd(o),a=zd(a),t.isRawShaderMaterial!==!0&&(u=`#version 300 es
`,M=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,d=["#define varying in",t.glslVersion===ph?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ph?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let b=u+M+o,R=u+d+a,y=Nd(s,s.VERTEX_SHADER,b),C=Nd(s,s.FRAGMENT_SHADER,R);s.attachShader(x,y),s.attachShader(x,C),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function S(I){if(i.debug.checkShaderErrors){let L=s.getProgramInfoLog(x)||"",N=s.getShaderInfoLog(y)||"",U=s.getShaderInfoLog(C)||"",V=L.trim(),Z=N.trim(),ie=U.trim(),G=!0,Q=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(G=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,y,C);else{let $=Fd(s,y,"vertex"),he=Fd(s,C,"fragment");We("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+V+`
`+$+`
`+he)}else V!==""?Xe("WebGLProgram: Program Info Log:",V):(Z===""||ie==="")&&(Q=!1);Q&&(I.diagnostics={runnable:G,programLog:V,vertexShader:{log:Z,prefix:M},fragmentShader:{log:ie,prefix:d}})}s.deleteShader(y),s.deleteShader(C),p=new pr(s,x),T=Ox(s,x)}let p;this.getUniforms=function(){return p===void 0&&S(this),p};let T;this.getAttributes=function(){return T===void 0&&S(this),T};let D=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=s.getProgramParameter(x,Ax)),D},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Rx++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=y,this.fragmentShader=C,this}var Jx=0,Dh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Nh(e),t.set(e,n)),n}},Nh=class{constructor(e){this.id=Jx++,this.code=e,this.usedTimes=0}};function $x(i){return i===ts||i===fo||i===po}function Kx(i,e,t,n,s,r){let o=new qr,a=new Dh,l=new Set,c=[],f=new Map,m=n.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(p){return l.add(p),p===0?"uv":`uv${p}`}function x(p,T,D,I,L,N){let U=I.fog,V=L.geometry,Z=p.isMeshStandardMaterial||p.isMeshLambertMaterial||p.isMeshPhongMaterial?I.environment:null,ie=p.isMeshStandardMaterial||p.isMeshLambertMaterial&&!p.envMap||p.isMeshPhongMaterial&&!p.envMap,G=e.get(p.envMap||Z,ie),Q=h[p.type],$=n.precision;p.precision!==null&&($=n.getMaxPrecision(p.precision),$!==p.precision&&Xe("WebGLProgram.getParameters:",p.precision,"not supported, using",$,"instead."));let he=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,ye=he!==void 0?he.length:0,Ce=0;V.morphAttributes.position!==void 0&&(Ce=1),V.morphAttributes.normal!==void 0&&(Ce=2),V.morphAttributes.color!==void 0&&(Ce=3);let pe,B,te,oe;if(Q){let Se=vi[Q];pe=Se.vertexShader,B=Se.fragmentShader}else{pe=p.vertexShader,B=p.fragmentShader;let Se=a.getVertexShaderStage(p),Ye=a.getFragmentShaderStage(p);a.update(p,Se,Ye),te=Se.id,oe=Ye.id}let re=i.getRenderTarget(),ge=i.state.buffers.depth.getReversed(),Ee=L.isInstancedMesh===!0,Oe=L.isBatchedMesh===!0,Ie=!!p.map,He=!!p.matcap,qe=!!G,Ve=qe&&G.isPMREMTexture===!0,mt=!!p.aoMap,A=!!p.lightMap,Je=!!p.bumpMap&&p.wireframe===!1,Ge=!!p.normalMap,Tt=!!p.displacementMap,nt=!!p.emissiveMap,ke=!!p.metalnessMap,Wt=!!p.roughnessMap,Nt=p.anisotropy>0,z=p.clearcoat>0,Jt=p.diffuseRoughness>0,xt=p.dispersion>0,yt=p.retroreflectivity>0,Ae=p.iridescence>0,me=p.sheen>0,le=p.transmission>0,_e=Nt&&!!p.anisotropyMap,E=z&&!!p.clearcoatMap,v=z&&!!p.clearcoatNormalMap,k=z&&!!p.clearcoatRoughnessMap,ce=Jt&&!!p.diffuseRoughnessMap,H=Ae&&!!p.iridescenceMap,ue=Ae&&!!p.iridescenceThicknessMap,ee=me&&!!p.sheenColorMap,j=me&&!!p.sheenRoughnessMap,W=!!p.specularMap,xe=!!p.specularColorMap,Re=!!p.specularIntensityMap,P=le&&!!p.transmissionMap,se=le&&!!p.thicknessMap,fe=!!p.gradientMap,ve=!!p.alphaMap,be=p.alphaTest>0,we=!!p.alphaHash,Fe=!!p.extensions,de=mi;p.toneMapped&&(re===null||re.isXRRenderTarget===!0)&&(de=i.toneMapping);let De=Ve?G.isCompressedCubeTexture?G.image[0].mipmaps:G.mipmaps:null,Me={shaderID:Q,shaderType:p.type,shaderName:p.name,vertexShader:pe,fragmentShader:B,defines:p.defines,customVertexShaderID:te,customFragmentShaderID:oe,isRawShaderMaterial:p.isRawShaderMaterial===!0,glslVersion:p.glslVersion,precision:$,batching:Oe,batchingColor:Oe&&L._colorsTexture!==null,instancing:Ee,instancingColor:Ee&&L.instanceColor!==null,instancingMorph:Ee&&L.morphTexture!==null,outputColorSpace:re===null?i.outputColorSpace:re.isXRRenderTarget===!0?re.texture.colorSpace:ut.workingColorSpace,alphaToCoverage:!!p.alphaToCoverage,map:Ie,matcap:He,envMap:qe,envMapMode:qe&&G.mapping,envMapPMREM:Ve,envMapMaxLod:Ve?De.length-1:null,envMapSize:Ve?De[0].width:null,aoMap:mt,lightMap:A,bumpMap:Je,normalMap:Ge,displacementMap:Tt,emissiveMap:nt,normalMapObjectSpace:Ge&&p.normalMapType===ld,normalMapTangentSpace:Ge&&p.normalMapType===ch,packedNormalMap:Ge&&p.normalMapType===ch&&$x(p.normalMap.format),metalnessMap:ke,roughnessMap:Wt,anisotropy:Nt,anisotropyMap:_e,clearcoat:z,clearcoatMap:E,clearcoatNormalMap:v,clearcoatRoughnessMap:k,diffuseRoughness:Jt,diffuseRoughnessMap:ce,dispersion:xt,retroreflection:yt,iridescence:Ae,iridescenceMap:H,iridescenceThicknessMap:ue,sheen:me,sheenColorMap:ee,sheenRoughnessMap:j,specularMap:W,specularColorMap:xe,specularIntensityMap:Re,transmission:le,transmissionMap:P,thicknessMap:se,gradientMap:fe,opaque:p.transparent===!1&&p.blending===dr&&p.alphaToCoverage===!1,alphaMap:ve,alphaTest:be,alphaHash:we,combine:p.combine,mapUv:Ie&&g(p.map.channel),aoMapUv:mt&&g(p.aoMap.channel),lightMapUv:A&&g(p.lightMap.channel),bumpMapUv:Je&&g(p.bumpMap.channel),normalMapUv:Ge&&g(p.normalMap.channel),displacementMapUv:Tt&&g(p.displacementMap.channel),emissiveMapUv:nt&&g(p.emissiveMap.channel),metalnessMapUv:ke&&g(p.metalnessMap.channel),roughnessMapUv:Wt&&g(p.roughnessMap.channel),anisotropyMapUv:_e&&g(p.anisotropyMap.channel),clearcoatMapUv:E&&g(p.clearcoatMap.channel),clearcoatNormalMapUv:v&&g(p.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:k&&g(p.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ce&&g(p.diffuseRoughnessMap.channel),iridescenceMapUv:H&&g(p.iridescenceMap.channel),iridescenceThicknessMapUv:ue&&g(p.iridescenceThicknessMap.channel),sheenColorMapUv:ee&&g(p.sheenColorMap.channel),sheenRoughnessMapUv:j&&g(p.sheenRoughnessMap.channel),specularMapUv:W&&g(p.specularMap.channel),specularColorMapUv:xe&&g(p.specularColorMap.channel),specularIntensityMapUv:Re&&g(p.specularIntensityMap.channel),transmissionMapUv:P&&g(p.transmissionMap.channel),thicknessMapUv:se&&g(p.thicknessMap.channel),alphaMapUv:ve&&g(p.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(Ge||Nt),vertexNormals:!!V.attributes.normal,vertexColors:p.vertexColors,vertexAlphas:p.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!V.attributes.uv&&(Ie||ve),fog:!!U,useFog:p.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:p.wireframe===!1&&(p.flatShading===!0||V.attributes.normal===void 0&&Ge===!1&&(p.isMeshLambertMaterial||p.isMeshPhongMaterial||p.isMeshStandardMaterial||p.isMeshPhysicalMaterial)),sizeAttenuation:p.sizeAttenuation===!0,logarithmicDepthBuffer:m,reversedDepthBuffer:ge,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:V.attributes.position!==void 0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:ye,morphTextureStride:Ce,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbeGrids:N.filter(Se=>Se.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:p.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:de,decodeVideoTexture:Ie&&p.map.isVideoTexture===!0&&ut.getTransfer(p.map.colorSpace)===St,decodeVideoTextureEmissive:nt&&p.emissiveMap.isVideoTexture===!0&&ut.getTransfer(p.emissiveMap.colorSpace)===St,premultipliedAlpha:p.premultipliedAlpha,doubleSided:p.side===pi,flipSided:p.side===ln,useDepthPacking:p.depthPacking>=0,depthPacking:p.depthPacking||0,index0AttributeName:p.index0AttributeName,extensionClipCullDistance:Fe&&p.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Fe&&p.extensions.multiDraw===!0||Oe)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:p.customProgramCacheKey()};return Me.vertexUv1s=l.has(1),Me.vertexUv2s=l.has(2),Me.vertexUv3s=l.has(3),l.clear(),Me}function M(p){let T=[];if(p.shaderID?T.push(p.shaderID):(T.push(p.customVertexShaderID),T.push(p.customFragmentShaderID)),p.defines!==void 0)for(let D in p.defines)T.push(D),T.push(p.defines[D]);return p.isRawShaderMaterial===!1&&(d(T,p),u(T,p)),T.push(p.customProgramCacheKey),T.join()}function d(p,T){p.push(T.precision),p.push(T.outputColorSpace),p.push(T.envMapMode),p.push(T.envMapPMREM),p.push(T.envMapMaxLod),p.push(T.envMapSize),p.push(T.mapUv),p.push(T.alphaMapUv),p.push(T.lightMapUv),p.push(T.aoMapUv),p.push(T.bumpMapUv),p.push(T.normalMapUv),p.push(T.displacementMapUv),p.push(T.emissiveMapUv),p.push(T.metalnessMapUv),p.push(T.roughnessMapUv),p.push(T.anisotropyMapUv),p.push(T.clearcoatMapUv),p.push(T.clearcoatNormalMapUv),p.push(T.clearcoatRoughnessMapUv),p.push(T.diffuseRoughnessMapUv),p.push(T.iridescenceMapUv),p.push(T.iridescenceThicknessMapUv),p.push(T.sheenColorMapUv),p.push(T.sheenRoughnessMapUv),p.push(T.specularMapUv),p.push(T.specularColorMapUv),p.push(T.specularIntensityMapUv),p.push(T.transmissionMapUv),p.push(T.thicknessMapUv),p.push(T.combine),p.push(T.fogExp2),p.push(T.sizeAttenuation),p.push(T.morphTargetsCount),p.push(T.numSunLights),p.push(T.numDirLights),p.push(T.numPointLights),p.push(T.numSpotLights),p.push(T.numSpotLightMaps),p.push(T.numHemiLights),p.push(T.numRectAreaLights),p.push(T.numSunLightShadows),p.push(T.numDirLightShadows),p.push(T.numPointLightShadows),p.push(T.numSpotLightShadows),p.push(T.numSpotLightShadowsWithMaps),p.push(T.numLightProbeGrids),p.push(T.shadowMapType),p.push(T.toneMapping),p.push(T.numClippingPlanes),p.push(T.numClipIntersection),p.push(T.depthPacking)}function u(p,T){o.disableAll(),T.instancing&&o.enable(0),T.instancingColor&&o.enable(1),T.instancingMorph&&o.enable(2),T.matcap&&o.enable(3),T.envMap&&o.enable(4),T.normalMapObjectSpace&&o.enable(5),T.normalMapTangentSpace&&o.enable(6),T.clearcoat&&o.enable(7),T.iridescence&&o.enable(8),T.alphaTest&&o.enable(9),T.vertexColors&&o.enable(10),T.vertexAlphas&&o.enable(11),T.vertexUv1s&&o.enable(12),T.vertexUv2s&&o.enable(13),T.vertexUv3s&&o.enable(14),T.vertexTangents&&o.enable(15),T.anisotropy&&o.enable(16),T.alphaHash&&o.enable(17),T.batching&&o.enable(18),T.dispersion&&o.enable(19),T.retroreflection&&o.enable(24),T.diffuseRoughness&&o.enable(25),T.batchingColor&&o.enable(20),T.gradientMap&&o.enable(21),T.packedNormalMap&&o.enable(22),T.vertexNormals&&o.enable(23),p.push(o.mask),o.disableAll(),T.fog&&o.enable(0),T.useFog&&o.enable(1),T.flatShading&&o.enable(2),T.logarithmicDepthBuffer&&o.enable(3),T.reversedDepthBuffer&&o.enable(4),T.skinning&&o.enable(5),T.morphTargets&&o.enable(6),T.morphNormals&&o.enable(7),T.morphColors&&o.enable(8),T.premultipliedAlpha&&o.enable(9),T.shadowMapEnabled&&o.enable(10),T.doubleSided&&o.enable(11),T.flipSided&&o.enable(12),T.useDepthPacking&&o.enable(13),T.dithering&&o.enable(14),T.transmission&&o.enable(15),T.sheen&&o.enable(16),T.opaque&&o.enable(17),T.pointsUvs&&o.enable(18),T.decodeVideoTexture&&o.enable(19),T.decodeVideoTextureEmissive&&o.enable(20),T.alphaToCoverage&&o.enable(21),T.numLightProbeGrids>0&&o.enable(22),T.hasPositionAttribute&&o.enable(23),p.push(o.mask)}function b(p){let T=h[p.type],D;if(T){let I=vi[T];D=Md.clone(I.uniforms)}else D=p.uniforms;return D}function R(p,T){let D=f.get(T);return D!==void 0?++D.usedTimes:(D=new Zx(i,T,p,s),c.push(D),f.set(T,D)),D}function y(p){if(--p.usedTimes===0){let T=c.indexOf(p);c[T]=c[c.length-1],c.pop(),f.delete(p.cacheKey),p.destroy()}}function C(p){a.remove(p)}function S(){a.dispose()}return{getParameters:x,getProgramCacheKey:M,getUniforms:b,acquireProgram:R,releaseProgram:y,releaseShaderCache:C,programs:c,dispose:S}}function Qx(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function jx(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Hd(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Vd(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(h){let g=0;return h.isInstancedMesh&&(g+=2),h.isSkinnedMesh&&(g+=1),g}function a(h,g,x,M,d,u){let b=i[e];return b===void 0?(b={id:h.id,object:h,geometry:g,material:x,materialVariant:o(h),groupOrder:M,renderOrder:h.renderOrder,z:d,group:u},i[e]=b):(b.id=h.id,b.object=h,b.geometry=g,b.material=x,b.materialVariant=o(h),b.groupOrder=M,b.renderOrder=h.renderOrder,b.z=d,b.group=u),e++,b}function l(h,g,x,M,d,u,b){b.reversedDepth===!0&&(d=-d);let R=a(h,g,x,M,d,u);x.transmission>0?n.push(R):x.transparent===!0?s.push(R):t.push(R)}function c(h,g,x,M,d,u){let b=a(h,g,x,M,d,u);x.transmission>0?n.unshift(b):x.transparent===!0?s.unshift(b):t.unshift(b)}function f(h,g){t.length>1&&t.sort(h||jx),n.length>1&&n.sort(g||Hd),s.length>1&&s.sort(g||Hd)}function m(){for(let h=e,g=i.length;h<g;h++){let x=i[h];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:m,sort:f}}function e_(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new Vd,i.set(n,[o])):s>=r.length?(o=new Vd,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function t_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new J,color:new gt};break;case"SpotLight":t={position:new J,direction:new J,color:new gt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new J,color:new gt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new J,skyColor:new gt,groundColor:new gt};break;case"RectAreaLight":t={color:new gt,position:new J,halfWidth:new J,halfHeight:new J};break}return i[e.id]=t,t}}}function n_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var i_=0;function s_(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function r_(i){let e=new t_,t=n_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new J,r=new wt,o=new wt;function a(c){let f=0,m=0,h=0,g=0,x=0,M=0,d=0,u=0,b=0,R=0,y=0,C=0,S=0,p=0,T=0,D=0;c.sort(s_);for(let L=0,N=c.length;L<N;L++){let U=c[L],V=U.color,Z=U.intensity,ie=U.distance,G=null;if(U.shadow&&U.shadow.map&&(U.shadow.map.texture.format===ts?G=U.shadow.map.texture:G=U.shadow.map.depthTexture||U.shadow.map.texture),U.isAmbientLight)f+=V.r*Z,m+=V.g*Z,h+=V.b*Z;else if(U.isSunLight){let Q=e.get(U);if(Q.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let $=U.shadow,he=t.get(U);he.shadowIntensity=$.intensity,he.shadowBias=$.bias,he.shadowNormalBias=$.normalBias,he.shadowRadius=$.radius,he.shadowMapSize.copy($.mapSize).multiply($.getFrameExtents()),n.sunShadow[x]=he,n.sunShadowMap[x]=G;let ye=$.getViewportCount();for(let Ce=0;Ce<ye;Ce++)n.sunShadowMatrix[M+Ce]=$.getMatrix(Ce),n.sunShadowCascade[M+Ce]=$._cascadeData[Ce];M+=ye,x++}n.sun[g]=Q,g++}else if(U.isDirectionalLight){let Q=e.get(U);if(Q.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let $=U.shadow,he=t.get(U);he.shadowIntensity=$.intensity,he.shadowBias=$.bias,he.shadowNormalBias=$.normalBias,he.shadowRadius=$.radius,he.shadowMapSize=$.mapSize,n.directionalShadow[d]=he,n.directionalShadowMap[d]=G,n.directionalShadowMatrix[d]=U.shadow.matrix,C++}n.directional[d]=Q,d++}else if(U.isSpotLight){let Q=e.get(U);Q.position.setFromMatrixPosition(U.matrixWorld),Q.color.copy(V).multiplyScalar(Z),Q.distance=ie,Q.coneCos=Math.cos(U.angle),Q.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),Q.decay=U.decay,n.spot[b]=Q;let $=U.shadow;if(U.map&&(n.spotLightMap[T]=U.map,T++,$.updateMatrices(U),U.castShadow&&D++),n.spotLightMatrix[b]=$.matrix,U.castShadow){let he=t.get(U);he.shadowIntensity=$.intensity,he.shadowBias=$.bias,he.shadowNormalBias=$.normalBias,he.shadowRadius=$.radius,he.shadowMapSize=$.mapSize,n.spotShadow[b]=he,n.spotShadowMap[b]=G,p++}b++}else if(U.isRectAreaLight){let Q=e.get(U);Q.color.copy(V).multiplyScalar(Z),Q.halfWidth.set(U.width*.5,0,0),Q.halfHeight.set(0,U.height*.5,0),n.rectArea[R]=Q,R++}else if(U.isPointLight){let Q=e.get(U);if(Q.color.copy(U.color).multiplyScalar(U.intensity),Q.distance=U.distance,Q.decay=U.decay,U.castShadow){let $=U.shadow,he=t.get(U);he.shadowIntensity=$.intensity,he.shadowBias=$.bias,he.shadowNormalBias=$.normalBias,he.shadowRadius=$.radius,he.shadowMapSize=$.mapSize,he.shadowCameraNear=$.camera.near,he.shadowCameraFar=$.camera.far,n.pointShadow[u]=he,n.pointShadowMap[u]=G,n.pointShadowMatrix[u]=U.shadow.matrix,S++}n.point[u]=Q,u++}else if(U.isHemisphereLight){let Q=e.get(U);Q.skyColor.copy(U.color).multiplyScalar(Z),Q.groundColor.copy(U.groundColor).multiplyScalar(Z),n.hemi[y]=Q,y++}}R>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ne.LTC_FLOAT_1,n.rectAreaLTC2=Ne.LTC_FLOAT_2):(n.rectAreaLTC1=Ne.LTC_HALF_1,n.rectAreaLTC2=Ne.LTC_HALF_2)),n.ambient[0]=f,n.ambient[1]=m,n.ambient[2]=h;let I=n.hash;(I.sunLength!==g||I.directionalLength!==d||I.pointLength!==u||I.spotLength!==b||I.rectAreaLength!==R||I.hemiLength!==y||I.numSunShadows!==x||I.numDirectionalShadows!==C||I.numPointShadows!==S||I.numSpotShadows!==p||I.numSpotMaps!==T)&&(n.sun.length=g,n.directional.length=d,n.spot.length=b,n.rectArea.length=R,n.point.length=u,n.hemi.length=y,n.sunShadow.length=x,n.sunShadowMap.length=x,n.sunShadowMatrix.length=M,n.sunShadowCascade.length=M,n.directionalShadow.length=C,n.directionalShadowMap.length=C,n.directionalShadowMatrix.length=C,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=p,n.spotShadowMap.length=p,n.spotLightMatrix.length=p+T-D,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=D,I.sunLength=g,I.directionalLength=d,I.pointLength=u,I.spotLength=b,I.rectAreaLength=R,I.hemiLength=y,I.numSunShadows=x,I.numDirectionalShadows=C,I.numPointShadows=S,I.numSpotShadows=p,I.numSpotMaps=T,n.version=i_++)}function l(c,f){let m=0,h=0,g=0,x=0,M=0,d=0,u=f.matrixWorldInverse;for(let b=0,R=c.length;b<R;b++){let y=c[b];if(y.isSunLight){let C=n.sun[m];C.direction.setFromMatrixPosition(y.matrixWorld),C.direction.transformDirection(u),m++}else if(y.isDirectionalLight){let C=n.directional[h];C.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(u),h++}else if(y.isSpotLight){let C=n.spot[x];C.position.setFromMatrixPosition(y.matrixWorld),C.position.applyMatrix4(u),C.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(u),x++}else if(y.isRectAreaLight){let C=n.rectArea[M];C.position.setFromMatrixPosition(y.matrixWorld),C.position.applyMatrix4(u),o.identity(),r.copy(y.matrixWorld),r.premultiply(u),o.extractRotation(r),C.halfWidth.set(y.width*.5,0,0),C.halfHeight.set(0,y.height*.5,0),C.halfWidth.applyMatrix4(o),C.halfHeight.applyMatrix4(o),M++}else if(y.isPointLight){let C=n.point[g];C.position.setFromMatrixPosition(y.matrixWorld),C.position.applyMatrix4(u),g++}else if(y.isHemisphereLight){let C=n.hemi[d];C.direction.setFromMatrixPosition(y.matrixWorld),C.direction.transformDirection(u),d++}}}return{setup:a,setupView:l,state:n}}function Gd(i){let e=new r_(i),t=[],n=[],s=[];function r(m){f.camera=m,t.length=0,n.length=0,s.length=0}function o(m){m.isLightProbeGrid?s.push(m):t.push(m)}function a(m){n.push(m)}function l(){e.setup(t),s.sort((m,h)=>m.priority-h.priority||m.id-h.id)}function c(m){e.setupView(t,m)}let f={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:f,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function o_(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Gd(i),e.set(s,[a])):r>=o.length?(a=new Gd(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var a_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,l_=`uniform sampler2D shadow_pass;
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
}`,c_=[new J(1,0,0),new J(-1,0,0),new J(0,1,0),new J(0,-1,0),new J(0,0,1),new J(0,0,-1)],h_=[new J(0,-1,0),new J(0,-1,0),new J(0,0,1),new J(0,0,-1),new J(0,-1,0),new J(0,-1,0)],Wd=new wt,go=new J,Ah=new J;function u_(i,e,t){let n=new vs,s=new pt,r=new pt,o=new Dt,a=new La,l=new Da,c={},f=t.maxTextureSize,m={[ji]:ln,[ln]:ji,[pi]:pi},h=new Zt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new pt},radius:{value:4}},vertexShader:a_,fragmentShader:l_}),g=h.clone();g.defines.HORIZONTAL_PASS=1;let x=new an;x.setAttribute("position",new Vt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let M=new Ke(x,h),d=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=so;let u=this.type;this.render=function(S,p,T){if(d.enabled===!1||d.autoUpdate===!1&&d.needsUpdate===!1||S.length===0)return;this.type===Gu&&(Xe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=so);let D=i.getRenderTarget(),I=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),N=i.state;N.setBlending(ys),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let U=u!==this.type;U&&p.traverse(function(V){V.material&&(Array.isArray(V.material)?V.material.forEach(Z=>Z.needsUpdate=!0):V.material.needsUpdate=!0)});for(let V=0,Z=S.length;V<Z;V++){let ie=S[V],G=ie.shadow;if(G===void 0){Xe("WebGLShadowMap:",ie,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);let Q=G.getFrameExtents();s.multiply(Q),r.copy(G.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(r.x=Math.floor(f/Q.x),s.x=r.x*Q.x,G.mapSize.x=r.x),s.y>f&&(r.y=Math.floor(f/Q.y),s.y=r.y*Q.y,G.mapSize.y=r.y));let $=i.state.buffers.depth.getReversed();if(G.camera._reversedDepth=$,G.map===null||U===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===ur){if(ie.isPointLight){Xe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new vn(s.x,s.y,{format:ts,type:jn,minFilter:Yt,magFilter:Yt,generateMipmaps:!1}),G.map.texture.name=ie.name+".shadowMap",G.map.depthTexture=new Ni(s.x,s.y,Ln),G.map.depthTexture.name=ie.name+".shadowMapDepth",G.map.depthTexture.format=hi,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=Ct,G.map.depthTexture.magFilter=Ct}else ie.isPointLight?(G.map=new _o(s.x),G.map.depthTexture=new Kr(s.x,Qn)):(G.map=new vn(s.x,s.y),G.map.depthTexture=new Ni(s.x,s.y,Qn)),G.map.depthTexture.name=ie.name+".shadowMap",G.map.depthTexture.format=hi,this.type===so?(G.map.depthTexture.compareFunction=$?uh:hh,G.map.depthTexture.minFilter=Yt,G.map.depthTexture.magFilter=Yt):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=Ct,G.map.depthTexture.magFilter=Ct);G.camera.updateProjectionMatrix()}G.map.isWebGLCubeRenderTarget!==!0&&(G.map.width!==s.x||G.map.height!==s.y)&&G.map.setSize(s.x,s.y);let he=G.map.isWebGLCubeRenderTarget?6:G.getViewportCount();ie.isPointLight!==!0&&G.updateMatrices(ie,T);let ye=(G.camera.layers.mask&4294967294)!==0?G.camera.layers:T.layers;for(let Ce=0;Ce<he;Ce++){let pe=G.getCamera(Ce);if(ie.isPointLight){let B=G.camera,te=G.matrix,oe=ie.distance||B.far;oe!==B.far&&(B.far=oe,B.updateProjectionMatrix()),go.setFromMatrixPosition(ie.matrixWorld),B.position.copy(go),Ah.copy(B.position),Ah.add(c_[Ce]),B.up.copy(h_[Ce]),B.lookAt(Ah),B.updateMatrixWorld(),te.makeTranslation(-go.x,-go.y,-go.z),Wd.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),G._frustum.setFromProjectionMatrix(Wd,B.coordinateSystem,B.reversedDepth)}if(G.map.isWebGLCubeRenderTarget)i.setRenderTarget(G.map,Ce),i.clear();else{Ce===0&&(i.setRenderTarget(G.map),i.clear());let B=G.getViewport(Ce);o.set(r.x*B.x,r.y*B.y,r.x*B.z,r.y*B.w),N.viewport(o)}n=G.getFrustum(Ce),y(p,T,pe,ie,ye,this.type)}G.isPointLightShadow!==!0&&this.type===ur&&b(G,T),G.needsUpdate=!1}u=this.type,d.needsUpdate=!1,i.setRenderTarget(D,I,L)};function b(S,p){let T=e.update(M);h.defines.VSM_SAMPLES!==S.blurSamples&&(h.defines.VSM_SAMPLES=S.blurSamples,g.defines.VSM_SAMPLES=S.blurSamples,h.needsUpdate=!0,g.needsUpdate=!0),S.mapPass===null?S.mapPass=new vn(s.x,s.y,{format:ts,type:jn}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),h.uniforms.shadow_pass.value=S.map.depthTexture,h.uniforms.resolution.value.set(S.map.width,S.map.height),h.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(p,null,T,h,M,null),g.uniforms.shadow_pass.value=S.mapPass.texture,g.uniforms.resolution.value.set(S.map.width,S.map.height),g.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(p,null,T,g,M,null)}function R(S,p,T,D){let I=null,L=T.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(L!==void 0)I=L;else if(I=T.isPointLight===!0?l:a,i.localClippingEnabled&&p.clipShadows===!0&&Array.isArray(p.clippingPlanes)&&p.clippingPlanes.length!==0||p.displacementMap&&p.displacementScale!==0||p.alphaMap&&p.alphaTest>0||p.map&&p.alphaTest>0||p.alphaToCoverage===!0){let N=I.uuid,U=p.uuid,V=c[N];V===void 0&&(V={},c[N]=V);let Z=V[U];Z===void 0&&(Z=I.clone(),V[U]=Z,p.addEventListener("dispose",C)),I=Z}if(I.visible=p.visible,I.wireframe=p.wireframe,D===ur?I.side=p.shadowSide!==null?p.shadowSide:p.side:I.side=p.shadowSide!==null?p.shadowSide:m[p.side],I.alphaMap=p.alphaMap,I.alphaTest=p.alphaToCoverage===!0?.5:p.alphaTest,I.map=p.map,I.clipShadows=p.clipShadows,I.clippingPlanes=p.clippingPlanes,I.clipIntersection=p.clipIntersection,I.displacementMap=p.displacementMap,I.displacementScale=p.displacementScale,I.displacementBias=p.displacementBias,I.wireframeLinewidth=p.wireframeLinewidth,I.linewidth=p.linewidth,T.isPointLight===!0&&I.isMeshDistanceMaterial===!0){let N=i.properties.get(I);N.light=T}return I}function y(S,p,T,D,I,L){if(S.visible===!1)return;if(S.layers.test(I)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&L===ur)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,S.matrixWorld);let V=e.update(S),Z=S.material;if(Array.isArray(Z)){let ie=V.groups;for(let G=0,Q=ie.length;G<Q;G++){let $=ie[G],he=Z[$.materialIndex];if(he&&he.visible){let ye=R(S,he,D,L);S.onBeforeShadow(i,S,p,T,V,ye,$),i.renderBufferDirect(T,null,V,ye,S,$),S.onAfterShadow(i,S,p,T,V,ye,$)}}}else if(Z.visible){let ie=R(S,Z,D,L);S.onBeforeShadow(i,S,p,T,V,ie,null),i.renderBufferDirect(T,null,V,ie,S,null),S.onAfterShadow(i,S,p,T,V,ie,null)}}let U=S.children;for(let V=0,Z=U.length;V<Z;V++)y(U[V],p,T,D,I,L)}function C(S){S.target.removeEventListener("dispose",C);for(let T in c){let D=c[T],I=S.target.uuid;I in D&&(D[I].dispose(),delete D[I])}}}function d_(i,e){function t(){let P=!1,se=new Dt,fe=null,ve=new Dt(0,0,0,0);return{setMask:function(be){fe!==be&&!P&&(i.colorMask(be,be,be,be),fe=be)},setLocked:function(be){P=be},setClear:function(be,we,Fe,de,De){De===!0&&(be*=de,we*=de,Fe*=de),se.set(be,we,Fe,de),ve.equals(se)===!1&&(i.clearColor(be,we,Fe,de),ve.copy(se))},reset:function(){P=!1,fe=null,ve.set(-1,0,0,0)}}}function n(){let P=!1,se=!1,fe=null,ve=null,be=null;return{setReversed:function(we){if(se!==we){let Fe=e.get("EXT_clip_control");we?Fe.clipControlEXT(Fe.LOWER_LEFT_EXT,Fe.ZERO_TO_ONE_EXT):Fe.clipControlEXT(Fe.LOWER_LEFT_EXT,Fe.NEGATIVE_ONE_TO_ONE_EXT),se=we;let de=be;be=null,this.setClear(de)}},getReversed:function(){return se},setTest:function(we){we?ge(i.DEPTH_TEST):Ee(i.DEPTH_TEST)},setMask:function(we){fe!==we&&!P&&(i.depthMask(we),fe=we)},setFunc:function(we){if(se&&(we=vd[we]),ve!==we){switch(we){case ma:i.depthFunc(i.NEVER);break;case ga:i.depthFunc(i.ALWAYS);break;case xa:i.depthFunc(i.LESS);break;case ir:i.depthFunc(i.LEQUAL);break;case _a:i.depthFunc(i.EQUAL);break;case va:i.depthFunc(i.GEQUAL);break;case ya:i.depthFunc(i.GREATER);break;case Ma:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ve=we}},setLocked:function(we){P=we},setClear:function(we){be!==we&&(be=we,se&&(we=1-we),i.clearDepth(we))},reset:function(){P=!1,fe=null,ve=null,be=null,se=!1}}}function s(){let P=!1,se=null,fe=null,ve=null,be=null,we=null,Fe=null,de=null,De=null;return{setTest:function(Me){P||(Me?ge(i.STENCIL_TEST):Ee(i.STENCIL_TEST))},setMask:function(Me){se!==Me&&!P&&(i.stencilMask(Me),se=Me)},setFunc:function(Me,Se,Ye){(fe!==Me||ve!==Se||be!==Ye)&&(i.stencilFunc(Me,Se,Ye),fe=Me,ve=Se,be=Ye)},setOp:function(Me,Se,Ye){(we!==Me||Fe!==Se||de!==Ye)&&(i.stencilOp(Me,Se,Ye),we=Me,Fe=Se,de=Ye)},setLocked:function(Me){P=Me},setClear:function(Me){De!==Me&&(i.clearStencil(Me),De=Me)},reset:function(){P=!1,se=null,fe=null,ve=null,be=null,we=null,Fe=null,de=null,De=null}}}let r=new t,o=new n,a=new s,l={},c=new WeakMap,f={},m={},h={},g=new WeakMap,x=[],M=null,d=!1,u=null,b=null,R=null,y=null,C=null,S=null,p=null,T=new gt(0,0,0),D=0,I=!1,L=null,N=null,U=null,V=null,Z=null,ie=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,Q=0,$=i.getParameter(i.VERSION);$.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec($)[1]),G=Q>=1):$.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec($)[1]),G=Q>=2);let he=null,ye={},Ce=i.getParameter(i.SCISSOR_BOX),pe=i.getParameter(i.VIEWPORT),B=new Dt().fromArray(Ce),te=new Dt().fromArray(pe);function oe(P,se,fe,ve){let be=new Uint8Array(4),we=i.createTexture();i.bindTexture(P,we),i.texParameteri(P,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(P,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Fe=0;Fe<fe;Fe++)P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY?i.texImage3D(se,0,i.RGBA,1,1,ve,0,i.RGBA,i.UNSIGNED_BYTE,be):i.texImage2D(se+Fe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,be);return we}let re={};re[i.TEXTURE_2D]=oe(i.TEXTURE_2D,i.TEXTURE_2D,1),re[i.TEXTURE_CUBE_MAP]=oe(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),re[i.TEXTURE_2D_ARRAY]=oe(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),re[i.TEXTURE_3D]=oe(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ge(i.DEPTH_TEST),o.setFunc(ir),Ge(!1),Tt(Hc),ge(i.CULL_FACE),A(ys);function ge(P){f[P]!==!0&&(i.enable(P),f[P]=!0)}function Ee(P){f[P]!==!1&&(i.disable(P),f[P]=!1)}function Oe(P,se){return P===i.FRAMEBUFFER?h[i.DRAW_FRAMEBUFFER]===se&&h[i.READ_FRAMEBUFFER]===se?!1:(i.bindFramebuffer(i.FRAMEBUFFER,se),h[i.DRAW_FRAMEBUFFER]=se,h[i.READ_FRAMEBUFFER]=se,!0):h[P]===se?!1:(i.bindFramebuffer(P,se),h[P]=se,!0)}function Ie(P){return P===i.FRAMEBUFFER&&(P=i.DRAW_FRAMEBUFFER),h[P]||null}function He(P,se){let fe=x,ve=!1;if(P){fe=g.get(se),fe===void 0&&(fe=[],g.set(se,fe));let be=P.textures;if(fe.length!==be.length||fe[0]!==i.COLOR_ATTACHMENT0){for(let we=0,Fe=be.length;we<Fe;we++)fe[we]=i.COLOR_ATTACHMENT0+we;fe.length=be.length,ve=!0}}else fe[0]!==i.BACK&&(fe[0]=i.BACK,ve=!0);ve&&i.drawBuffers(fe)}function qe(P){return M!==P?(i.useProgram(P),M=P,!0):!1}let Ve={[Ms]:i.FUNC_ADD,[Wu]:i.FUNC_SUBTRACT,[Xu]:i.FUNC_REVERSE_SUBTRACT};Ve[qu]=i.MIN,Ve[Yu]=i.MAX;let mt={[ro]:i.ZERO,[Za]:i.ONE,[Ja]:i.SRC_COLOR,[Xc]:i.SRC_ALPHA,[ju]:i.SRC_ALPHA_SATURATE,[Ku]:i.DST_COLOR,[Ju]:i.DST_ALPHA,[Zu]:i.ONE_MINUS_SRC_COLOR,[qc]:i.ONE_MINUS_SRC_ALPHA,[Qu]:i.ONE_MINUS_DST_COLOR,[$u]:i.ONE_MINUS_DST_ALPHA,[ed]:i.CONSTANT_COLOR,[td]:i.ONE_MINUS_CONSTANT_COLOR,[nd]:i.CONSTANT_ALPHA,[id]:i.ONE_MINUS_CONSTANT_ALPHA};function A(P,se,fe,ve,be,we,Fe,de,De,Me){if(P===ys){d===!0&&(Ee(i.BLEND),d=!1);return}if(d===!1&&(ge(i.BLEND),d=!0),P!==Ya){if(P!==u||Me!==I){if((b!==Ms||C!==Ms)&&(i.blendEquation(i.FUNC_ADD),b=Ms,C=Ms),Me)switch(P){case dr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Vc:i.blendFunc(i.ONE,i.ONE);break;case Gc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Wc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:We("WebGLState: Invalid blending: ",P);break}else switch(P){case dr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Vc:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Gc:We("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Wc:We("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:We("WebGLState: Invalid blending: ",P);break}R=null,y=null,S=null,p=null,T.set(0,0,0),D=0,u=P,I=Me}return}be=be||se,we=we||fe,Fe=Fe||ve,(se!==b||be!==C)&&(i.blendEquationSeparate(Ve[se],Ve[be]),b=se,C=be),(fe!==R||ve!==y||we!==S||Fe!==p)&&(i.blendFuncSeparate(mt[fe],mt[ve],mt[we],mt[Fe]),R=fe,y=ve,S=we,p=Fe),(de.equals(T)===!1||De!==D)&&(i.blendColor(de.r,de.g,de.b,De),T.copy(de),D=De),u=P,I=!1}function Je(P,se){P.side===pi?Ee(i.CULL_FACE):ge(i.CULL_FACE);let fe=P.side===ln;se&&(fe=!fe),Ge(fe),P.blending===dr&&P.transparent===!1?A(ys):A(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),o.setFunc(P.depthFunc),o.setTest(P.depthTest),o.setMask(P.depthWrite),r.setMask(P.colorWrite);let ve=P.stencilWrite;a.setTest(ve),ve&&(a.setMask(P.stencilWriteMask),a.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),a.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),ke(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?ge(i.SAMPLE_ALPHA_TO_COVERAGE):Ee(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ge(P){L!==P&&(P?i.frontFace(i.CW):i.frontFace(i.CCW),L=P)}function Tt(P){P!==Hu?(ge(i.CULL_FACE),P!==N&&(P===Hc?i.cullFace(i.BACK):P===Vu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ee(i.CULL_FACE),N=P}function nt(P){P!==U&&(G&&i.lineWidth(P),U=P)}function ke(P,se,fe){P?(ge(i.POLYGON_OFFSET_FILL),(V!==se||Z!==fe)&&(V=se,Z=fe,o.getReversed()&&(se=-se,fe=-fe),i.polygonOffset(se,fe))):Ee(i.POLYGON_OFFSET_FILL)}function Wt(P){P?ge(i.SCISSOR_TEST):Ee(i.SCISSOR_TEST)}function Nt(P){P===void 0&&(P=i.TEXTURE0+ie-1),he!==P&&(i.activeTexture(P),he=P)}function z(P,se,fe){fe===void 0&&(he===null?fe=i.TEXTURE0+ie-1:fe=he);let ve=ye[fe];ve===void 0&&(ve={type:void 0,texture:void 0},ye[fe]=ve),(ve.type!==P||ve.texture!==se)&&(he!==fe&&(i.activeTexture(fe),he=fe),i.bindTexture(P,se||re[P]),ve.type=P,ve.texture=se)}function Jt(){let P=ye[he];P!==void 0&&P.type!==void 0&&(i.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function xt(){try{i.compressedTexImage2D(...arguments)}catch(P){We("WebGLState:",P)}}function yt(){try{i.compressedTexImage3D(...arguments)}catch(P){We("WebGLState:",P)}}function Ae(){try{i.texSubImage2D(...arguments)}catch(P){We("WebGLState:",P)}}function me(){try{i.texSubImage3D(...arguments)}catch(P){We("WebGLState:",P)}}function le(){try{i.compressedTexSubImage2D(...arguments)}catch(P){We("WebGLState:",P)}}function _e(){try{i.compressedTexSubImage3D(...arguments)}catch(P){We("WebGLState:",P)}}function E(){try{i.texStorage2D(...arguments)}catch(P){We("WebGLState:",P)}}function v(){try{i.texStorage3D(...arguments)}catch(P){We("WebGLState:",P)}}function k(){try{i.texImage2D(...arguments)}catch(P){We("WebGLState:",P)}}function ce(){try{i.texImage3D(...arguments)}catch(P){We("WebGLState:",P)}}function H(P){return m[P]!==void 0?m[P]:i.getParameter(P)}function ue(P,se){m[P]!==se&&(i.pixelStorei(P,se),m[P]=se)}function ee(P){B.equals(P)===!1&&(i.scissor(P.x,P.y,P.z,P.w),B.copy(P))}function j(P){te.equals(P)===!1&&(i.viewport(P.x,P.y,P.z,P.w),te.copy(P))}function W(P,se){let fe=c.get(se);fe===void 0&&(fe=new WeakMap,c.set(se,fe));let ve=fe.get(P);ve===void 0&&(ve=i.getUniformBlockIndex(se,P.name),i.uniformBlockBinding(se,ve,ve),fe.set(P,ve))}function xe(P,se,fe){let be=c.get(se).get(P);l[be]!==fe&&(i.bindBufferBase(i.UNIFORM_BUFFER,be,fe),l[be]=fe)}function Re(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),f={},m={},he=null,ye={},h={},l={},g=new WeakMap,x=[],M=null,d=!1,u=null,b=null,R=null,y=null,C=null,S=null,p=null,T=new gt(0,0,0),D=0,I=!1,L=null,N=null,U=null,V=null,Z=null,B.set(0,0,i.canvas.width,i.canvas.height),te.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ge,disable:Ee,bindFramebuffer:Oe,getBoundFramebuffer:Ie,drawBuffers:He,useProgram:qe,setBlending:A,setMaterial:Je,setFlipSided:Ge,setCullFace:Tt,setLineWidth:nt,setPolygonOffset:ke,setScissorTest:Wt,activeTexture:Nt,bindTexture:z,unbindTexture:Jt,compressedTexImage2D:xt,compressedTexImage3D:yt,texImage2D:k,texImage3D:ce,pixelStorei:ue,getParameter:H,updateUBOMapping:W,uniformBlockBinding:xe,texStorage2D:E,texStorage3D:v,texSubImage2D:Ae,texSubImage3D:me,compressedTexSubImage2D:le,compressedTexSubImage3D:_e,scissor:ee,viewport:j,reset:Re}}function f_(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new pt,f=new WeakMap,m=new Set,h,g=new WeakMap,x=new Set,M=new FinalizationRegistry(E=>x.delete(E)),d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function u(E,v){return d?new OffscreenCanvas(E,v):sr("canvas")}function b(E,v,k){let ce=1,H=_e(E);if((H.width>k||H.height>k)&&(ce=k/Math.max(H.width,H.height)),ce<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let ue=Math.floor(ce*H.width),ee=Math.floor(ce*H.height);h===void 0&&(h=u(ue,ee));let j=v?u(ue,ee):h;return j.width=ue,j.height=ee,j.getContext("2d").drawImage(E,0,0,ue,ee),Xe("WebGLRenderer: Texture has been resized from ("+H.width+"x"+H.height+") to ("+ue+"x"+ee+")."),j}else return"data"in E&&Xe("WebGLRenderer: Image in DataTexture is too big ("+H.width+"x"+H.height+")."),E;return E}function R(E){return E.type===Ln&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:E.generateMipmaps}function y(E){i.generateMipmap(E)}function C(E){return E.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?i.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(E,v,k,ce,H,ue=!1){if(E!==null){if(i[E]!==void 0)return i[E];Xe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let ee;ce&&(ee=e.get("EXT_texture_norm16"),ee||Xe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let j=v;if(v===i.RED&&(k===i.FLOAT&&(j=i.R32F),k===i.HALF_FLOAT&&(j=i.R16F),k===i.UNSIGNED_BYTE&&(j=i.R8),k===i.UNSIGNED_SHORT&&ee&&(j=ee.R16_EXT),k===i.SHORT&&ee&&(j=ee.R16_SNORM_EXT)),v===i.RED_INTEGER&&(k===i.UNSIGNED_BYTE&&(j=i.R8UI),k===i.UNSIGNED_SHORT&&(j=i.R16UI),k===i.UNSIGNED_INT&&(j=i.R32UI),k===i.BYTE&&(j=i.R8I),k===i.SHORT&&(j=i.R16I),k===i.INT&&(j=i.R32I)),v===i.RG&&(k===i.FLOAT&&(j=i.RG32F),k===i.HALF_FLOAT&&(j=i.RG16F),k===i.UNSIGNED_BYTE&&(j=i.RG8),k===i.UNSIGNED_SHORT&&ee&&(j=ee.RG16_EXT),k===i.SHORT&&ee&&(j=ee.RG16_SNORM_EXT)),v===i.RG_INTEGER&&(k===i.UNSIGNED_BYTE&&(j=i.RG8UI),k===i.UNSIGNED_SHORT&&(j=i.RG16UI),k===i.UNSIGNED_INT&&(j=i.RG32UI),k===i.BYTE&&(j=i.RG8I),k===i.SHORT&&(j=i.RG16I),k===i.INT&&(j=i.RG32I)),v===i.RGB_INTEGER&&(k===i.UNSIGNED_BYTE&&(j=i.RGB8UI),k===i.UNSIGNED_SHORT&&(j=i.RGB16UI),k===i.UNSIGNED_INT&&(j=i.RGB32UI),k===i.BYTE&&(j=i.RGB8I),k===i.SHORT&&(j=i.RGB16I),k===i.INT&&(j=i.RGB32I)),v===i.RGBA_INTEGER&&(k===i.UNSIGNED_BYTE&&(j=i.RGBA8UI),k===i.UNSIGNED_SHORT&&(j=i.RGBA16UI),k===i.UNSIGNED_INT&&(j=i.RGBA32UI),k===i.BYTE&&(j=i.RGBA8I),k===i.SHORT&&(j=i.RGBA16I),k===i.INT&&(j=i.RGBA32I)),v===i.RGB&&(k===i.UNSIGNED_SHORT&&ee&&(j=ee.RGB16_EXT),k===i.SHORT&&ee&&(j=ee.RGB16_SNORM_EXT),k===i.UNSIGNED_INT_5_9_9_9_REV&&(j=i.RGB9_E5),k===i.UNSIGNED_INT_10F_11F_11F_REV&&(j=i.R11F_G11F_B10F)),v===i.RGBA){let W=ue?Gr:ut.getTransfer(H);k===i.FLOAT&&(j=i.RGBA32F),k===i.HALF_FLOAT&&(j=i.RGBA16F),k===i.UNSIGNED_BYTE&&(j=W===St?i.SRGB8_ALPHA8:i.RGBA8),k===i.UNSIGNED_SHORT&&ee&&(j=ee.RGBA16_EXT),k===i.SHORT&&ee&&(j=ee.RGBA16_SNORM_EXT),k===i.UNSIGNED_SHORT_4_4_4_4&&(j=i.RGBA4),k===i.UNSIGNED_SHORT_5_5_5_1&&(j=i.RGB5_A1)}return(j===i.R16F||j===i.R32F||j===i.RG16F||j===i.RG32F||j===i.RGBA16F||j===i.RGBA32F)&&e.get("EXT_color_buffer_float"),j}function p(E,v){let k;return E?v===null||v===Qn||v===Ss?k=i.DEPTH24_STENCIL8:v===Ln?k=i.DEPTH32F_STENCIL8:v===fr&&(k=i.DEPTH24_STENCIL8,Xe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===Qn||v===Ss?k=i.DEPTH_COMPONENT24:v===Ln?k=i.DEPTH_COMPONENT32F:v===fr&&(k=i.DEPTH_COMPONENT16),k}function T(E,v){return R(E)===!0||E.isFramebufferTexture&&E.minFilter!==Ct&&E.minFilter!==Yt?Math.log2(Math.max(v.width,v.height))+1:E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?v.mipmaps.length:1}function D(E){let v=new WeakRef(E);n.get(E).__ref=v,x.add(v),M.register(E,v,v)}function I(E){let v=n.get(E).__ref;v!==void 0&&(x.delete(v),M.unregister(v))}function L(E){U(E.target)}function N(E){V(E.target)}function U(E){E.removeEventListener("dispose",L),I(E),ie(E),E.isVideoTexture&&f.delete(E),E.isHTMLTexture&&m.delete(E)}function V(E){E.removeEventListener("dispose",N),I(E),Q(E)}function Z(){for(let E of x){let v=E.deref();v!==void 0&&(v.isRenderTarget===!0?V(v):U(v))}x.clear(),m.clear()}function ie(E){let v=n.get(E);if(v.__webglInit===void 0)return;let k=E.source,ce=g.get(k);if(ce){let H=ce[v.__cacheKey];H.usedTimes--,H.usedTimes===0&&G(E),Object.keys(ce).length===0&&g.delete(k)}n.remove(E)}function G(E){let v=n.get(E);i.deleteTexture(v.__webglTexture);let k=E.source,ce=g.get(k);delete ce[v.__cacheKey],o.memory.textures--}function Q(E){let v=n.get(E);v.__depthDisposeCallback&&v.__depthDisposeCallback();let k=E.depthTexture;if(k&&k.renderTarget===E&&U(k),E.isWebGLCubeRenderTarget)for(let H=0;H<6;H++){if(Array.isArray(v.__webglFramebuffer[H]))for(let ue=0;ue<v.__webglFramebuffer[H].length;ue++)i.deleteFramebuffer(v.__webglFramebuffer[H][ue]);else i.deleteFramebuffer(v.__webglFramebuffer[H]);v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer[H])}else{if(Array.isArray(v.__webglFramebuffer))for(let H=0;H<v.__webglFramebuffer.length;H++)i.deleteFramebuffer(v.__webglFramebuffer[H]);else i.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&i.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let H=0;H<v.__webglColorRenderbuffer.length;H++)v.__webglColorRenderbuffer[H]&&i.deleteRenderbuffer(v.__webglColorRenderbuffer[H]);v.__webglDepthRenderbuffer&&i.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let ce=E.textures;for(let H=0,ue=ce.length;H<ue;H++){let ee=n.get(ce[H]);ee.__webglTexture&&(i.deleteTexture(ee.__webglTexture),o.memory.textures--),n.remove(ce[H])}n.remove(E)}let $=0;function he(){$=0}function ye(){return $}function Ce(E){$=E}function pe(){let E=$;return E>=s.maxTextures&&Xe("WebGLTextures: Trying to use "+(E+1)+" texture units while this GPU supports only "+s.maxTextures),$+=1,E}function B(E){let v=[];return v.push(E.wrapS),v.push(E.wrapT),v.push(E.wrapR||0),v.push(E.magFilter),v.push(E.minFilter),v.push(E.anisotropy),v.push(E.internalFormat),v.push(E.format),v.push(E.type),v.push(E.generateMipmaps),v.push(E.mipmapsAutoUpdate),v.push(E.premultiplyAlpha),v.push(E.flipY),v.push(E.unpackAlignment),v.push(E.colorSpace),v.join()}function te(E,v){let k=n.get(E);if(E.isVideoTexture&&me(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&k.__version!==E.version){let ce=E.image;if(ce===null)Xe("WebGLRenderer: Texture marked for update but no image data found.");else if(ce.complete===!1)Xe("WebGLRenderer: Texture marked for update but image is incomplete");else{A(k,E,v);return}}else E.isExternalTexture&&(k.__webglTexture=E.sourceTexture?E.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,k.__webglTexture,i.TEXTURE0+v)}function oe(E,v){let k=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&k.__version!==E.version){A(k,E,v);return}else E.isExternalTexture&&(k.__webglTexture=E.sourceTexture?E.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,k.__webglTexture,i.TEXTURE0+v)}function re(E,v){let k=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&k.__version!==E.version){A(k,E,v);return}t.bindTexture(i.TEXTURE_3D,k.__webglTexture,i.TEXTURE0+v)}function ge(E,v){let k=n.get(E);if(E.version>0&&k.__version!==E.version){Je(k,E,v);return}t.bindTexture(i.TEXTURE_CUBE_MAP,k.__webglTexture,i.TEXTURE0+v)}let Ee={[Zi]:i.REPEAT,[li]:i.CLAMP_TO_EDGE,[Sa]:i.MIRRORED_REPEAT},Oe={[Ct]:i.NEAREST,[$a]:i.NEAREST_MIPMAP_NEAREST,[nh]:i.NEAREST_MIPMAP_LINEAR,[Yt]:i.LINEAR,[od]:i.LINEAR_MIPMAP_NEAREST,[gi]:i.LINEAR_MIPMAP_LINEAR},Ie={[hd]:i.NEVER,[dh]:i.ALWAYS,[ud]:i.LESS,[hh]:i.LEQUAL,[dd]:i.EQUAL,[uh]:i.GEQUAL,[fd]:i.GREATER,[pd]:i.NOTEQUAL};function He(E,v){let k=v.magFilter,ce=v.minFilter;if(v.type===Ln&&v.format!==hi&&v.format!==xi&&e.has("OES_texture_float_linear")===!1&&((k!==Ct||ce!==Ct&&ce!==$a)&&ci("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),k=Ct,ce=ce!==Ct&&ce!==Yt&&v.mipmaps.length>0?$a:Ct),i.texParameteri(E,i.TEXTURE_WRAP_S,Ee[v.wrapS]),i.texParameteri(E,i.TEXTURE_WRAP_T,Ee[v.wrapT]),(E===i.TEXTURE_3D||E===i.TEXTURE_2D_ARRAY)&&i.texParameteri(E,i.TEXTURE_WRAP_R,Ee[v.wrapR]),i.texParameteri(E,i.TEXTURE_MAG_FILTER,Oe[k]),i.texParameteri(E,i.TEXTURE_MIN_FILTER,Oe[ce]),v.compareFunction&&(i.texParameteri(E,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(E,i.TEXTURE_COMPARE_FUNC,Ie[v.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===Ct||v.minFilter!==nh&&v.minFilter!==gi||v.type===Ln&&e.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){let H=e.get("EXT_texture_filter_anisotropic");i.texParameterf(E,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function qe(E,v){let k=!1;E.__webglInit===void 0&&(E.__webglInit=!0,v.addEventListener("dispose",L),D(v));let ce=v.source,H=g.get(ce);H===void 0&&(H={},g.set(ce,H));let ue=B(v);if(ue!==E.__cacheKey){H[ue]===void 0&&(H[ue]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,k=!0),H[ue].usedTimes++;let ee=H[E.__cacheKey];ee!==void 0&&(H[E.__cacheKey].usedTimes--,ee.usedTimes===0&&G(v)),E.__cacheKey=ue,E.__webglTexture=H[ue].texture}return k}function Ve(E,v,k){return Math.floor(Math.floor(E/k)/v)}function mt(E,v,k,ce){let ue=E.updateRanges;if(ue.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,v.width,v.height,k,ce,v.data);else{ue.sort((Re,P)=>Re.start-P.start);let ee=0;for(let Re=1;Re<ue.length;Re++){let P=ue[ee],se=ue[Re],fe=P.start+P.count,ve=Ve(se.start,v.width,4),be=Ve(P.start,v.width,4);se.start<=fe+1&&ve===be&&Ve(se.start+se.count-1,v.width,4)===ve?P.count=Math.max(P.count,se.start+se.count-P.start):(++ee,ue[ee]=se)}ue.length=ee+1;let j=t.getParameter(i.UNPACK_ROW_LENGTH),W=t.getParameter(i.UNPACK_SKIP_PIXELS),xe=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,v.width);for(let Re=0,P=ue.length;Re<P;Re++){let se=ue[Re],fe=Math.floor(se.start/4),ve=Math.ceil(se.count/4),be=fe%v.width,we=Math.floor(fe/v.width),Fe=ve,de=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,be),t.pixelStorei(i.UNPACK_SKIP_ROWS,we),t.texSubImage2D(i.TEXTURE_2D,0,be,we,Fe,de,k,ce,v.data)}E.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,j),t.pixelStorei(i.UNPACK_SKIP_PIXELS,W),t.pixelStorei(i.UNPACK_SKIP_ROWS,xe)}}function A(E,v,k){let ce=i.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(ce=i.TEXTURE_2D_ARRAY),v.isData3DTexture&&(ce=i.TEXTURE_3D);let H=qe(E,v),ue=v.source;t.bindTexture(ce,E.__webglTexture,i.TEXTURE0+k);let ee=n.get(ue);if(ue.version!==ee.__version||H===!0){if(t.activeTexture(i.TEXTURE0+k),(typeof ImageBitmap<"u"&&v.image instanceof ImageBitmap)===!1){let de=ut.getPrimaries(ut.workingColorSpace),De=v.colorSpace===Fi?null:ut.getPrimaries(v.colorSpace),Me=v.colorSpace===Fi||de===De?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Me)}t.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment);let W=b(v.image,!1,s.maxTextureSize);W=le(v,W);let xe=r.convert(v.format,v.colorSpace),Re=r.convert(v.type),P=S(v.internalFormat,xe,Re,v.normalized,v.colorSpace,v.isVideoTexture);He(ce,v);let se,fe=v.mipmaps,ve=v.isVideoTexture!==!0,be=ee.__version===void 0||H===!0,we=ue.dataReady,Fe=T(v,W);if(v.isDepthTexture)P=p(v.format===xi,v.type),be&&(ve?t.texStorage2D(i.TEXTURE_2D,1,P,W.width,W.height):t.texImage2D(i.TEXTURE_2D,0,P,W.width,W.height,0,xe,Re,null));else if(v.isDataTexture)if(fe.length>0){ve&&be&&t.texStorage2D(i.TEXTURE_2D,Fe,P,fe[0].width,fe[0].height);for(let de=0,De=fe.length;de<De;de++)se=fe[de],ve?we&&t.texSubImage2D(i.TEXTURE_2D,de,0,0,se.width,se.height,xe,Re,se.data):t.texImage2D(i.TEXTURE_2D,de,P,se.width,se.height,0,xe,Re,se.data);v.generateMipmaps=!1}else ve?(be&&t.texStorage2D(i.TEXTURE_2D,Fe,P,W.width,W.height),we&&mt(v,W,xe,Re)):t.texImage2D(i.TEXTURE_2D,0,P,W.width,W.height,0,xe,Re,W.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){ve&&be&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Fe,P,fe[0].width,fe[0].height,W.depth);for(let de=0,De=fe.length;de<De;de++)if(se=fe[de],v.format!==Mn)if(xe!==null)if(ve){if(we)if(v.layerUpdates.size>0){let Me=yh(se.width,se.height,v.format,v.type);for(let Se of v.layerUpdates){let Ye=se.data.subarray(Se*Me/se.data.BYTES_PER_ELEMENT,(Se+1)*Me/se.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,de,0,0,Se,se.width,se.height,1,xe,Ye)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,de,0,0,0,se.width,se.height,W.depth,xe,se.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,de,P,se.width,se.height,W.depth,0,se.data,0,0);else Xe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ve?we&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,de,0,0,0,se.width,se.height,W.depth,xe,Re,se.data):t.texImage3D(i.TEXTURE_2D_ARRAY,de,P,se.width,se.height,W.depth,0,xe,Re,se.data);v.layerUpdates.size>0&&v.clearLayerUpdates()}else{ve&&be&&t.texStorage2D(i.TEXTURE_2D,Fe,P,fe[0].width,fe[0].height);for(let de=0,De=fe.length;de<De;de++)se=fe[de],v.format!==Mn?xe!==null?ve?we&&t.compressedTexSubImage2D(i.TEXTURE_2D,de,0,0,se.width,se.height,xe,se.data):t.compressedTexImage2D(i.TEXTURE_2D,de,P,se.width,se.height,0,se.data):Xe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ve?we&&t.texSubImage2D(i.TEXTURE_2D,de,0,0,se.width,se.height,xe,Re,se.data):t.texImage2D(i.TEXTURE_2D,de,P,se.width,se.height,0,xe,Re,se.data)}else if(v.isDataArrayTexture)if(ve){if(be&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Fe,P,W.width,W.height,W.depth),we)if(v.layerUpdates.size>0){let de=yh(W.width,W.height,v.format,v.type);for(let De of v.layerUpdates){let Me=W.data.subarray(De*de/W.data.BYTES_PER_ELEMENT,(De+1)*de/W.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,De,W.width,W.height,1,xe,Re,Me)}v.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,W.width,W.height,W.depth,xe,Re,W.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,P,W.width,W.height,W.depth,0,xe,Re,W.data);else if(v.isData3DTexture)ve?(be&&t.texStorage3D(i.TEXTURE_3D,Fe,P,W.width,W.height,W.depth),we&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,W.width,W.height,W.depth,xe,Re,W.data)):t.texImage3D(i.TEXTURE_3D,0,P,W.width,W.height,W.depth,0,xe,Re,W.data);else if(v.isFramebufferTexture){if(be)if(ve)t.texStorage2D(i.TEXTURE_2D,Fe,P,W.width,W.height);else{let de=W.width,De=W.height;for(let Me=0;Me<Fe;Me++)t.texImage2D(i.TEXTURE_2D,Me,P,de,De,0,xe,Re,null),de>>=1,De>>=1}}else if(v.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let de=i.canvas;if(de.getAttribute("content")!=="drawable"&&de.setAttribute("content","drawable"),W.hasAttribute("drawable")||W.setAttribute("drawable",""),W.parentNode!==de){de.appendChild(W),m.add(v),de.onpaint=Ye=>{let kt=Ye.changedElements;for(let ht of m)kt.includes(ht.image)&&(ht.needsUpdate=!0)},de.requestPaint();return}let De;try{De=de.getElementImageDefaultSize(W)}catch(Ye){if(Ye.name!=="InvalidStateError")throw Ye;de.requestPaint();return}let Me=Math.ceil(De.width),Se=Math.ceil(De.height);if(Me===0||Se===0)return;(be||E.__width!==Me||E.__height!==Se)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Me,Se,0,i.RGBA,i.UNSIGNED_BYTE,null),E.__width=Me,E.__height=Se),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,W,{width:Me,height:Se}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(fe.length>0){if(ve&&be){let de=_e(fe[0]);t.texStorage2D(i.TEXTURE_2D,Fe,P,de.width,de.height)}for(let de=0,De=fe.length;de<De;de++)se=fe[de],ve?we&&t.texSubImage2D(i.TEXTURE_2D,de,0,0,xe,Re,se):t.texImage2D(i.TEXTURE_2D,de,P,xe,Re,se);v.generateMipmaps=!1}else if(ve){if(be){let de=_e(W);t.texStorage2D(i.TEXTURE_2D,Fe,P,de.width,de.height)}we&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,xe,Re,W)}else t.texImage2D(i.TEXTURE_2D,0,P,xe,Re,W);R(v)&&v.mipmapsAutoUpdate===!0&&y(ce),ee.__version=ue.version,v.onUpdate&&v.onUpdate(v)}E.__version=v.version}function Je(E,v,k){if(v.image.length!==6)return;let ce=qe(E,v),H=v.source;t.bindTexture(i.TEXTURE_CUBE_MAP,E.__webglTexture,i.TEXTURE0+k);let ue=n.get(H);if(H.version!==ue.__version||ce===!0){t.activeTexture(i.TEXTURE0+k);let ee=ut.getPrimaries(ut.workingColorSpace),j=v.colorSpace===Fi?null:ut.getPrimaries(v.colorSpace),W=v.colorSpace===Fi||ee===j?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,W);let xe=v.isCompressedTexture||v.image[0].isCompressedTexture,Re=v.image[0]&&v.image[0].isDataTexture,P=[];for(let Se=0;Se<6;Se++)!xe&&!Re?P[Se]=b(v.image[Se],!0,s.maxCubemapSize):P[Se]=Re?v.image[Se].image:v.image[Se],P[Se]=le(v,P[Se]);let se=P[0],fe=r.convert(v.format,v.colorSpace),ve=r.convert(v.type),be=S(v.internalFormat,fe,ve,v.normalized,v.colorSpace),we=v.isVideoTexture!==!0,Fe=ue.__version===void 0||ce===!0,de=H.dataReady,De=T(v,se);He(i.TEXTURE_CUBE_MAP,v);let Me;if(v.isDepthTexture){if(be=p(v.format===xi,v.type),Fe)if(we)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,be,se.width,se.height);else for(let Se=0;Se<6;Se++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,be,se.width,se.height,0,fe,ve,null)}else if(xe){we&&Fe&&t.texStorage2D(i.TEXTURE_CUBE_MAP,De,be,se.width,se.height);for(let Se=0;Se<6;Se++){Me=P[Se].mipmaps;for(let Ye=0;Ye<Me.length;Ye++){let kt=Me[Ye];v.format!==Mn?fe!==null?we?de&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Ye,0,0,kt.width,kt.height,fe,kt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Ye,be,kt.width,kt.height,0,kt.data):Xe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):we?de&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Ye,0,0,kt.width,kt.height,fe,ve,kt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Ye,be,kt.width,kt.height,0,fe,ve,kt.data)}}}else{if(Me=v.mipmaps,we&&Fe){Me.length>0&&De++;let Se=_e(P[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,De,be,Se.width,Se.height)}for(let Se=0;Se<6;Se++)if(Re){we?de&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,0,0,P[Se].width,P[Se].height,fe,ve,P[Se].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,be,P[Se].width,P[Se].height,0,fe,ve,P[Se].data);for(let Ye=0;Ye<Me.length;Ye++){let ht=Me[Ye].image[Se].image;we?de&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Ye+1,0,0,ht.width,ht.height,fe,ve,ht.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Ye+1,be,ht.width,ht.height,0,fe,ve,ht.data)}}else{we?de&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,0,0,fe,ve,P[Se]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,be,fe,ve,P[Se]);for(let Ye=0;Ye<Me.length;Ye++){let kt=Me[Ye];we?de&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Ye+1,0,0,fe,ve,kt.image[Se]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Ye+1,be,fe,ve,kt.image[Se])}}}R(v)&&v.mipmapsAutoUpdate===!0&&y(i.TEXTURE_CUBE_MAP),ue.__version=H.version,v.onUpdate&&v.onUpdate(v)}E.__version=v.version}function Ge(E,v,k,ce,H,ue){let ee=r.convert(k.format,k.colorSpace),j=r.convert(k.type),W=S(k.internalFormat,ee,j,k.normalized,k.colorSpace),xe=n.get(v),Re=n.get(k);if(Re.__renderTarget=v,!xe.__hasExternalTextures){let P=Math.max(1,v.width>>ue),se=Math.max(1,v.height>>ue);H===i.TEXTURE_3D||H===i.TEXTURE_2D_ARRAY?t.texImage3D(H,ue,W,P,se,v.depth,0,ee,j,null):t.texImage2D(H,ue,W,P,se,0,ee,j,null)}t.bindFramebuffer(i.FRAMEBUFFER,E),Ae(v)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ce,H,Re.__webglTexture,0,yt(v)):(H===i.TEXTURE_2D||H>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&H<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ce,H,Re.__webglTexture,ue),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Tt(E,v,k){if(i.bindRenderbuffer(i.RENDERBUFFER,E),v.depthBuffer){let ce=v.depthTexture,H=ce&&ce.isDepthTexture?ce.type:null,ue=p(v.stencilBuffer,H),ee=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Ae(v)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,yt(v),ue,v.width,v.height):k?i.renderbufferStorageMultisample(i.RENDERBUFFER,yt(v),ue,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,ue,v.width,v.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ee,i.RENDERBUFFER,E)}else{let ce=v.textures;for(let H=0;H<ce.length;H++){let ue=ce[H],ee=r.convert(ue.format,ue.colorSpace),j=r.convert(ue.type),W=S(ue.internalFormat,ee,j,ue.normalized,ue.colorSpace);Ae(v)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,yt(v),W,v.width,v.height):k?i.renderbufferStorageMultisample(i.RENDERBUFFER,yt(v),W,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,W,v.width,v.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function nt(E,v,k){let ce=v.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,E),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let H=n.get(v.depthTexture);H.__renderTarget=v;let ue=ce?v.depthTexture.image[0]:v.depthTexture.image;(!H.__webglTexture||ue.width!==v.width||ue.height!==v.height)&&(ue.width=v.width,ue.height=v.height,v.depthTexture.needsUpdate=!0),ce?ge(v.depthTexture,0):te(v.depthTexture,0);let ee=H.__webglTexture,j=yt(v),W=ce?i.TEXTURE_CUBE_MAP_POSITIVE_X+k:i.TEXTURE_2D,xe=v.depthTexture.format===xi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(v.depthTexture.format===hi)Ae(v)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,xe,W,ee,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,xe,W,ee,0);else if(v.depthTexture.format===xi)Ae(v)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,xe,W,ee,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,xe,W,ee,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ke(E){let v=n.get(E),k=E.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==E.depthTexture){let ce=E.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),ce){let H=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,ce.removeEventListener("dispose",H)};ce.addEventListener("dispose",H),v.__depthDisposeCallback=H}v.__boundDepthTexture=ce}if(E.depthTexture&&!v.__autoAllocateDepthBuffer)if(k)for(let ce=0;ce<6;ce++)nt(v.__webglFramebuffer[ce],E,ce);else E.texture.mipmaps.length>0?nt(v.__webglFramebuffer[0],E,0):nt(v.__webglFramebuffer,E,0);else if(k){v.__webglDepthbuffer=[];for(let ce=0;ce<6;ce++)if(t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[ce]),v.__webglDepthbuffer[ce]===void 0)v.__webglDepthbuffer[ce]=i.createRenderbuffer(),Tt(v.__webglDepthbuffer[ce],E,!1);else{let H=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ue=v.__webglDepthbuffer[ce];i.bindRenderbuffer(i.RENDERBUFFER,ue),i.framebufferRenderbuffer(i.FRAMEBUFFER,H,i.RENDERBUFFER,ue)}}else if(E.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=i.createRenderbuffer(),Tt(v.__webglDepthbuffer,E,!1);else{let H=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ue=v.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ue),i.framebufferRenderbuffer(i.FRAMEBUFFER,H,i.RENDERBUFFER,ue)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Wt(E,v,k){let ce=n.get(E);v!==void 0&&Ge(ce.__webglFramebuffer,E,E.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),k!==void 0&&ke(E)}function Nt(E){let v=E.texture,k=n.get(E),ce=n.get(v);E.addEventListener("dispose",N),D(E);let H=E.textures,ue=E.isWebGLCubeRenderTarget===!0,ee=H.length>1;if(ee||(ce.__webglTexture===void 0&&(ce.__webglTexture=i.createTexture()),ce.__version=v.version,o.memory.textures++),ue){k.__webglFramebuffer=[];for(let j=0;j<6;j++)if(v.mipmaps.length>0){k.__webglFramebuffer[j]=[];for(let W=0;W<v.mipmaps.length;W++)k.__webglFramebuffer[j][W]=i.createFramebuffer()}else k.__webglFramebuffer[j]=i.createFramebuffer()}else{if(v.mipmaps.length>0){k.__webglFramebuffer=[];for(let j=0;j<v.mipmaps.length;j++)k.__webglFramebuffer[j]=i.createFramebuffer()}else k.__webglFramebuffer=i.createFramebuffer();if(ee)for(let j=0,W=H.length;j<W;j++){let xe=n.get(H[j]);xe.__webglTexture===void 0&&(xe.__webglTexture=i.createTexture(),o.memory.textures++)}if(E.samples>0&&Ae(E)===!1){k.__webglMultisampledFramebuffer=i.createFramebuffer(),k.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let j=0;j<H.length;j++){let W=H[j];k.__webglColorRenderbuffer[j]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,k.__webglColorRenderbuffer[j]);let xe=r.convert(W.format,W.colorSpace),Re=r.convert(W.type),P=S(W.internalFormat,xe,Re,W.normalized,W.colorSpace,E.isXRRenderTarget===!0),se=yt(E);i.renderbufferStorageMultisample(i.RENDERBUFFER,se,P,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+j,i.RENDERBUFFER,k.__webglColorRenderbuffer[j])}i.bindRenderbuffer(i.RENDERBUFFER,null),E.depthBuffer&&(k.__webglDepthRenderbuffer=i.createRenderbuffer(),Tt(k.__webglDepthRenderbuffer,E,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ue){t.bindTexture(i.TEXTURE_CUBE_MAP,ce.__webglTexture),He(i.TEXTURE_CUBE_MAP,v);for(let j=0;j<6;j++)if(v.mipmaps.length>0)for(let W=0;W<v.mipmaps.length;W++)Ge(k.__webglFramebuffer[j][W],E,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+j,W);else Ge(k.__webglFramebuffer[j],E,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0);R(v)?y(i.TEXTURE_CUBE_MAP):v.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),t.unbindTexture()}else if(ee){for(let j=0,W=H.length;j<W;j++){let xe=H[j],Re=n.get(xe),P=i.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(P=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(P,Re.__webglTexture),He(P,xe),Ge(k.__webglFramebuffer,E,xe,i.COLOR_ATTACHMENT0+j,P,0),R(xe)&&y(P)}t.unbindTexture()}else{let j=i.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(j=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(j,ce.__webglTexture),He(j,v),v.mipmaps.length>0)for(let W=0;W<v.mipmaps.length;W++)Ge(k.__webglFramebuffer[W],E,v,i.COLOR_ATTACHMENT0,j,W);else Ge(k.__webglFramebuffer,E,v,i.COLOR_ATTACHMENT0,j,0);R(v)?y(j):v.mipmaps.length>0&&i.texParameteri(j,i.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),t.unbindTexture()}E.depthBuffer&&ke(E)}function z(E){let v=E.textures;for(let k=0,ce=v.length;k<ce;k++){let H=v[k];if(R(H)&&H.mipmapsAutoUpdate===!0){let ue=C(E),ee=n.get(H).__webglTexture;t.bindTexture(ue,ee),y(ue),t.unbindTexture()}}}let Jt=[];function xt(E){if(E.samples>0){if(Ae(E)===!1){let v=E.textures,k=E.width,ce=E.height,H=i.COLOR_BUFFER_BIT,ue=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ee=n.get(E),j=v.length>1;if(j)for(let xe=0;xe<v.length;xe++)t.bindFramebuffer(i.FRAMEBUFFER,ee.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ee.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+xe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ee.__webglMultisampledFramebuffer),E.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ee.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ee.__webglFramebuffer);for(let xe=0;xe<v.length;xe++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(H|=i.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(H|=i.STENCIL_BUFFER_BIT)),j){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ee.__webglColorRenderbuffer[xe]);let Re=n.get(v[xe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Re,0)}i.blitFramebuffer(0,0,k,ce,0,0,k,ce,H,i.NEAREST),l===!0&&(Jt.length=0,Jt.push(i.COLOR_ATTACHMENT0+xe),E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&Jt.push(ue),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Jt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),j)for(let xe=0;xe<v.length;xe++){t.bindFramebuffer(i.FRAMEBUFFER,ee.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xe,i.RENDERBUFFER,ee.__webglColorRenderbuffer[xe]);let Re=n.get(v[xe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ee.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+xe,i.TEXTURE_2D,Re,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ee.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&l){let v=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[v])}}}function yt(E){return Math.min(s.maxSamples,E.samples)}function Ae(E){let v=n.get(E);return E.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function me(E){let v=o.render.frame;f.get(E)!==v&&(f.set(E,v),E.update())}function le(E,v){let k=E.colorSpace,ce=E.format,H=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||k!==ps&&k!==Fi&&(ut.getTransfer(k)===St?(ce!==Mn||H!==Pn)&&Xe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):We("WebGLTextures: Unsupported texture color space:",k)),v}function _e(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(c.width=E.displayWidth,c.height=E.displayHeight):(c.width=E.width,c.height=E.height),c}this.allocateTextureUnit=pe,this.resetTextureUnits=he,this.getTextureUnits=ye,this.setTextureUnits=Ce,this.setTexture2D=te,this.setTexture2DArray=oe,this.setTexture3D=re,this.setTextureCube=ge,this.rebindTextures=Wt,this.setupRenderTarget=Nt,this.updateRenderTargetMipmap=z,this.updateMultisampleRenderTarget=xt,this.setupDepthRenderbuffer=ke,this.setupFrameBufferTexture=Ge,this.useMultisampledRTT=Ae,this.dispose=Z}function p_(i,e){function t(n,s=Fi){let r,o=ut.getTransfer(s);if(n===Pn)return i.UNSIGNED_BYTE;if(n===Qa)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ja)return i.UNSIGNED_SHORT_5_5_5_1;if(n===rh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===oh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===ih)return i.BYTE;if(n===sh)return i.SHORT;if(n===fr)return i.UNSIGNED_SHORT;if(n===Ka)return i.INT;if(n===Qn)return i.UNSIGNED_INT;if(n===Ln)return i.FLOAT;if(n===jn)return i.HALF_FLOAT;if(n===ah)return i.ALPHA;if(n===lh)return i.RGB;if(n===Mn)return i.RGBA;if(n===hi)return i.DEPTH_COMPONENT;if(n===xi)return i.DEPTH_STENCIL;if(n===el)return i.RED;if(n===tl)return i.RED_INTEGER;if(n===ts)return i.RG;if(n===nl)return i.RG_INTEGER;if(n===il)return i.RGBA_INTEGER;if(n===lo||n===co||n===ho||n===uo)if(o===St)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===lo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===co)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ho)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===uo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===lo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===co)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ho)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===uo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===sl||n===rl||n===ol||n===al)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===sl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===rl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ol)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===al)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ll||n===cl||n===hl||n===ul||n===dl||n===fo||n===fl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ll||n===cl)return o===St?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===hl)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===ul)return r.COMPRESSED_R11_EAC;if(n===dl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===fo)return r.COMPRESSED_RG11_EAC;if(n===fl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===pl||n===ml||n===gl||n===xl||n===_l||n===vl||n===yl||n===Ml||n===Sl||n===bl||n===wl||n===El||n===Tl||n===Al)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===pl)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ml)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===gl)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===xl)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===_l)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===vl)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===yl)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ml)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Sl)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===bl)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===wl)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===El)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Tl)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Al)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Rl||n===Cl||n===Il)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Rl)return o===St?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Cl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Il)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Pl||n===Ll||n===po||n===Dl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Pl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ll)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===po)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Dl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ss?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var m_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,g_=`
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

}`,Uh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Qr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Zt({vertexShader:m_,fragmentShader:g_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ke(new yn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Fh=class extends ui{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,f=null,m=null,h=null,g=null,x=null,M=typeof XRWebGLBinding<"u",d=new Uh,u={},b=t.getContextAttributes(),R=null,y=null,C=[],S=[],p=new pt,T=null,D=null,I=new rn;I.viewport=new Dt;let L=new rn;L.viewport=new Dt;let N=[I,L],U=new Xa,V=null,Z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(B){let te=C[B];return te===void 0&&(te=new ar,C[B]=te),te.getTargetRaySpace()},this.getControllerGrip=function(B){let te=C[B];return te===void 0&&(te=new ar,C[B]=te),te.getGripSpace()},this.getHand=function(B){let te=C[B];return te===void 0&&(te=new ar,C[B]=te),te.getHandSpace()};function ie(B){let te=S.indexOf(B.inputSource);if(te===-1)return;let oe=C[te];oe!==void 0&&(oe.update(B.inputSource,B.frame,c||o),oe.dispatchEvent({type:B.type,data:B.inputSource}))}function G(){s.removeEventListener("select",ie),s.removeEventListener("selectstart",ie),s.removeEventListener("selectend",ie),s.removeEventListener("squeeze",ie),s.removeEventListener("squeezestart",ie),s.removeEventListener("squeezeend",ie),s.removeEventListener("end",G),s.removeEventListener("inputsourceschange",Q);for(let B=0;B<C.length;B++){let te=S[B];te!==null&&(S[B]=null,C[B].disconnect(te))}V=null,Z=null,d.reset();for(let B in u)delete u[B];if(e.setRenderTarget(R),g=null,h=null,m=null,s=null,y=null,pe.stop(),n.isPresenting=!1,e.setPixelRatio(T),e.setSize(p.width,p.height,!1),D!==null){let B=D.camera;B.fov=D.fov,B.zoom=D.zoom,B.updateProjectionMatrix(),D=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(B){r=B,n.isPresenting===!0&&Xe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(B){a=B,n.isPresenting===!0&&Xe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(B){c=B},this.getBaseLayer=function(){return h!==null?h:g},this.getBinding=function(){return m===null&&M&&(m=new XRWebGLBinding(s,t)),m},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(B){if(s=B,s!==null){if(R=e.getRenderTarget(),s.addEventListener("select",ie),s.addEventListener("selectstart",ie),s.addEventListener("selectend",ie),s.addEventListener("squeeze",ie),s.addEventListener("squeezestart",ie),s.addEventListener("squeezeend",ie),s.addEventListener("end",G),s.addEventListener("inputsourceschange",Q),b.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(p),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let oe=null,re=null,ge=null;b.depth&&(ge=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,oe=b.stencil?xi:hi,re=b.stencil?Ss:Qn);let Ee={colorFormat:t.RGBA8,depthFormat:ge,scaleFactor:r};m=this.getBinding(),h=m.createProjectionLayer(Ee),s.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),y=new vn(h.textureWidth,h.textureHeight,{format:Mn,type:Pn,depthTexture:new Ni(h.textureWidth,h.textureHeight,re,void 0,void 0,void 0,void 0,void 0,void 0,oe),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let oe={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};g=new XRWebGLLayer(s,t,oe),s.updateRenderState({baseLayer:g}),e.setPixelRatio(1),e.setSize(g.framebufferWidth,g.framebufferHeight,!1),y=new vn(g.framebufferWidth,g.framebufferHeight,{format:Mn,type:Pn,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1,storeMultisampledDepthBuffer:g.ignoreDepthValues===!1,storeMultisampledStencilBuffer:g.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),pe.setContext(s),pe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return d.getDepthTexture()};function Q(B){for(let te=0;te<B.removed.length;te++){let oe=B.removed[te],re=S.indexOf(oe);re>=0&&(S[re]=null,C[re].disconnect(oe))}for(let te=0;te<B.added.length;te++){let oe=B.added[te],re=S.indexOf(oe);if(re===-1){for(let Ee=0;Ee<C.length;Ee++)if(Ee>=S.length){S.push(oe),re=Ee;break}else if(S[Ee]===null){S[Ee]=oe,re=Ee;break}if(re===-1)break}let ge=C[re];ge&&ge.connect(oe)}}function $(B,te){te===null?B.matrixWorld.copy(B.matrix):B.matrixWorld.multiplyMatrices(te.matrixWorld,B.matrix),B.matrixWorldInverse.copy(B.matrixWorld).invert()}this.updateCamera=function(B){if(s===null)return;let te=B.near,oe=B.far;d.texture!==null&&(d.depthNear>0&&(te=d.depthNear),d.depthFar>0&&(oe=d.depthFar)),U.near=L.near=I.near=te,U.far=L.far=I.far=oe,(V!==U.near||Z!==U.far)&&(s.updateRenderState({depthNear:U.near,depthFar:U.far}),V=U.near,Z=U.far),U.layers.mask=B.layers.mask|6,I.layers.mask=U.layers.mask&-5,L.layers.mask=U.layers.mask&-3;let re=B.parent,ge=U.cameras;$(U,re);for(let Ee=0;Ee<ge.length;Ee++)$(ge[Ee],re);U.projectionMatrix.copy(I.projectionMatrix),U.projectionMatrixInverse.copy(I.projectionMatrixInverse),D===null&&B.isPerspectiveCamera&&(D={camera:B,fov:B.fov,zoom:B.zoom}),he(B,U,re)};function he(B,te,oe){oe===null?B.matrix.copy(te.matrixWorld):(B.matrix.copy(oe.matrixWorld),B.matrix.invert(),B.matrix.multiply(te.matrixWorld)),B.matrix.decompose(B.position,B.quaternion,B.scale),B.updateMatrixWorld(!0),B.projectionMatrix.copy(te.projectionMatrix),B.projectionMatrixInverse.copy(te.projectionMatrixInverse),B.isPerspectiveCamera&&(B.fov=wa*2*Math.atan(1/B.projectionMatrix.elements[5]),B.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(h===null&&g===null))return l},this.setFoveation=function(B){l=B,h!==null&&(h.fixedFoveation=B),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=B)},this.hasDepthSensing=function(){return d.texture!==null},this.getDepthSensingMesh=function(){return d.getMesh(U)},this.getCameraTexture=function(B){return u[B]};let ye=null;function Ce(B,te){if(f=te.getViewerPose(c||o),x=te,f!==null){let oe=f.views;g!==null&&(e.setRenderTargetFramebuffer(y,g.framebuffer),e.setRenderTarget(y));let re=!1;oe.length!==U.cameras.length&&(U.cameras.length=0,re=!0);for(let Ie=0;Ie<oe.length;Ie++){let He=oe[Ie],qe=null;if(g!==null)qe=g.getViewport(He);else{let mt=m.getViewSubImage(h,He);qe=mt.viewport,Ie===0&&(e.setRenderTargetTextures(y,mt.colorTexture,mt.depthStencilTexture),e.setRenderTarget(y))}let Ve=N[Ie];Ve===void 0&&(Ve=new rn,Ve.layers.enable(Ie),Ve.viewport=new Dt,N[Ie]=Ve),Ve.matrix.fromArray(He.transform.matrix),Ve.matrix.decompose(Ve.position,Ve.quaternion,Ve.scale),Ve.projectionMatrix.fromArray(He.projectionMatrix),Ve.projectionMatrixInverse.copy(Ve.projectionMatrix).invert(),Ve.viewport.set(qe.x,qe.y,qe.width,qe.height),Ie===0&&(U.matrix.copy(Ve.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),re===!0&&U.cameras.push(Ve)}let ge=s.enabledFeatures;if(ge&&ge.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&M){m=n.getBinding();let Ie=m.getDepthInformation(oe[0]);Ie&&Ie.isValid&&Ie.texture&&d.init(Ie,s.renderState)}if(ge&&ge.includes("camera-access")&&M){e.state.unbindTexture(),m=n.getBinding();for(let Ie=0;Ie<oe.length;Ie++){let He=oe[Ie].camera;if(He){let qe=u[He];qe||(qe=new Qr,u[He]=qe);let Ve=m.getCameraImage(He);qe.sourceTexture=Ve}}}}for(let oe=0;oe<C.length;oe++){let re=S[oe],ge=C[oe];re!==null&&ge!==void 0&&ge.update(re,te,c||o)}ye&&ye(B,te),te.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:te}),x=null}let pe=new Xd;pe.setAnimationLoop(Ce),this.setAnimationLoop=function(B){ye=B},this.dispose=function(){}}},x_=new wt,tf=new $e;tf.set(-1,0,0,0,1,0,0,0,1);function __(i,e){function t(d,u){d.matrixAutoUpdate===!0&&d.updateMatrix(),u.value.copy(d.matrix)}function n(d,u){u.color.getRGB(d.fogColor.value,xh(i)),u.isFog?(d.fogNear.value=u.near,d.fogFar.value=u.far):u.isFogExp2&&(d.fogDensity.value=u.density)}function s(d,u,b,R,y){u.isNodeMaterial?u.uniformsNeedUpdate=!1:u.isMeshBasicMaterial?r(d,u):u.isMeshLambertMaterial?(r(d,u),u.envMap&&(d.envMapIntensity.value=u.envMapIntensity)):u.isMeshToonMaterial?(r(d,u),m(d,u)):u.isMeshPhongMaterial?(r(d,u),f(d,u),u.envMap&&(d.envMapIntensity.value=u.envMapIntensity)):u.isMeshStandardMaterial?(r(d,u),h(d,u),u.isMeshPhysicalMaterial&&g(d,u,y)):u.isMeshMatcapMaterial?(r(d,u),x(d,u)):u.isMeshDepthMaterial?r(d,u):u.isMeshDistanceMaterial?(r(d,u),M(d,u)):u.isMeshNormalMaterial?r(d,u):u.isLineBasicMaterial?(o(d,u),u.isLineDashedMaterial&&a(d,u)):u.isPointsMaterial?l(d,u,b,R):u.isSpriteMaterial?c(d,u):u.isShadowMaterial?(d.color.value.copy(u.color),d.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function r(d,u){d.opacity.value=u.opacity,u.color&&d.diffuse.value.copy(u.color),u.emissive&&d.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(d.map.value=u.map,t(u.map,d.mapTransform)),u.alphaMap&&(d.alphaMap.value=u.alphaMap,t(u.alphaMap,d.alphaMapTransform)),u.bumpMap&&(d.bumpMap.value=u.bumpMap,t(u.bumpMap,d.bumpMapTransform),d.bumpScale.value=u.bumpScale,u.side===ln&&(d.bumpScale.value*=-1)),u.normalMap&&(d.normalMap.value=u.normalMap,t(u.normalMap,d.normalMapTransform),d.normalScale.value.copy(u.normalScale),u.side===ln&&d.normalScale.value.negate()),u.displacementMap&&(d.displacementMap.value=u.displacementMap,t(u.displacementMap,d.displacementMapTransform),d.displacementScale.value=u.displacementScale,d.displacementBias.value=u.displacementBias),u.emissiveMap&&(d.emissiveMap.value=u.emissiveMap,t(u.emissiveMap,d.emissiveMapTransform)),u.specularMap&&(d.specularMap.value=u.specularMap,t(u.specularMap,d.specularMapTransform)),u.alphaTest>0&&(d.alphaTest.value=u.alphaTest);let b=e.get(u),R=b.envMap,y=b.envMapRotation;R&&(d.envMap.value=R,d.envMapRotation.value.setFromMatrix4(x_.makeRotationFromEuler(y)).transpose(),R.isCubeTexture&&R.isRenderTargetTexture===!1&&d.envMapRotation.value.premultiply(tf),d.reflectivity.value=u.reflectivity,d.ior.value=u.ior,d.refractionRatio.value=u.refractionRatio),u.lightMap&&(d.lightMap.value=u.lightMap,d.lightMapIntensity.value=u.lightMapIntensity,t(u.lightMap,d.lightMapTransform)),u.aoMap&&(d.aoMap.value=u.aoMap,d.aoMapIntensity.value=u.aoMapIntensity,t(u.aoMap,d.aoMapTransform))}function o(d,u){d.diffuse.value.copy(u.color),d.opacity.value=u.opacity,u.map&&(d.map.value=u.map,t(u.map,d.mapTransform))}function a(d,u){d.dashSize.value=u.dashSize,d.totalSize.value=u.dashSize+u.gapSize,d.scale.value=u.scale}function l(d,u,b,R){d.diffuse.value.copy(u.color),d.opacity.value=u.opacity,d.size.value=u.size*b,d.scale.value=R*.5,u.map&&(d.map.value=u.map,t(u.map,d.uvTransform)),u.alphaMap&&(d.alphaMap.value=u.alphaMap,t(u.alphaMap,d.alphaMapTransform)),u.alphaTest>0&&(d.alphaTest.value=u.alphaTest)}function c(d,u){d.diffuse.value.copy(u.color),d.opacity.value=u.opacity,d.rotation.value=u.rotation,u.map&&(d.map.value=u.map,t(u.map,d.mapTransform)),u.alphaMap&&(d.alphaMap.value=u.alphaMap,t(u.alphaMap,d.alphaMapTransform)),u.alphaTest>0&&(d.alphaTest.value=u.alphaTest)}function f(d,u){d.specular.value.copy(u.specular),d.shininess.value=Math.max(u.shininess,1e-4)}function m(d,u){u.gradientMap&&(d.gradientMap.value=u.gradientMap)}function h(d,u){d.metalness.value=u.metalness,u.metalnessMap&&(d.metalnessMap.value=u.metalnessMap,t(u.metalnessMap,d.metalnessMapTransform)),d.roughness.value=u.roughness,u.roughnessMap&&(d.roughnessMap.value=u.roughnessMap,t(u.roughnessMap,d.roughnessMapTransform)),u.envMap&&(d.envMapIntensity.value=u.envMapIntensity)}function g(d,u,b){d.ior.value=u.ior,u.diffuseRoughness>0&&(d.diffuseRoughness.value=u.diffuseRoughness,u.diffuseRoughnessMap&&(d.diffuseRoughnessMap.value=u.diffuseRoughnessMap,t(u.diffuseRoughnessMap,d.diffuseRoughnessMapTransform))),u.sheen>0&&(d.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),d.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(d.sheenColorMap.value=u.sheenColorMap,t(u.sheenColorMap,d.sheenColorMapTransform)),u.sheenRoughnessMap&&(d.sheenRoughnessMap.value=u.sheenRoughnessMap,t(u.sheenRoughnessMap,d.sheenRoughnessMapTransform))),u.clearcoat>0&&(d.clearcoat.value=u.clearcoat,d.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(d.clearcoatMap.value=u.clearcoatMap,t(u.clearcoatMap,d.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(d.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,t(u.clearcoatRoughnessMap,d.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(d.clearcoatNormalMap.value=u.clearcoatNormalMap,t(u.clearcoatNormalMap,d.clearcoatNormalMapTransform),d.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===ln&&d.clearcoatNormalScale.value.negate())),u.dispersion>0&&(d.dispersion.value=u.dispersion),u.retroreflectivity>0&&(d.retroreflectivity.value=u.retroreflectivity),u.iridescence>0&&(d.iridescence.value=u.iridescence,d.iridescenceIOR.value=u.iridescenceIOR,d.iridescenceThicknessMinimum.value=u.iridescenceThicknessMinimum,d.iridescenceThicknessMaximum.value=u.iridescenceThicknessMaximum,u.iridescenceMap&&(d.iridescenceMap.value=u.iridescenceMap,t(u.iridescenceMap,d.iridescenceMapTransform)),u.iridescenceThicknessMap&&(d.iridescenceThicknessMap.value=u.iridescenceThicknessMap,t(u.iridescenceThicknessMap,d.iridescenceThicknessMapTransform))),u.transmission>0&&(d.transmission.value=u.transmission,d.transmissionSamplerMap.value=b.texture,d.transmissionSamplerSize.value.set(b.width,b.height),u.transmissionMap&&(d.transmissionMap.value=u.transmissionMap,t(u.transmissionMap,d.transmissionMapTransform)),d.thickness.value=u.thickness,u.thicknessMap&&(d.thicknessMap.value=u.thicknessMap,t(u.thicknessMap,d.thicknessMapTransform)),d.attenuationDistance.value=u.attenuationDistance,d.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(d.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(d.anisotropyMap.value=u.anisotropyMap,t(u.anisotropyMap,d.anisotropyMapTransform))),d.specularIntensity.value=u.specularIntensity,d.specularColor.value.copy(u.specularColor),u.specularColorMap&&(d.specularColorMap.value=u.specularColorMap,t(u.specularColorMap,d.specularColorMapTransform)),u.specularIntensityMap&&(d.specularIntensityMap.value=u.specularIntensityMap,t(u.specularIntensityMap,d.specularIntensityMapTransform))}function x(d,u){u.matcap&&(d.matcap.value=u.matcap)}function M(d,u){let b=e.get(u).light;d.referencePosition.value.setFromMatrixPosition(b.matrixWorld),d.nearDistance.value=b.shadow.camera.near,d.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function v_(i,e,t,n){let s={},r={};function o(b,R){let y=R.program;n.uniformBlockBinding(b,y,s[b.id])}function a(b,R){let y=s[b.id];y===void 0&&(x(b),y=l(b),s[b.id]=y,b.addEventListener("dispose",d));let C=R.program;n.updateUBOMapping(b,C);let S=e.render.frame;r[b.id]!==S&&(c(b),r[b.id]=S)}function l(b){let R=i.createBuffer(),y=b.__size,C=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,R),i.bufferData(i.UNIFORM_BUFFER,y,C),i.bindBuffer(i.UNIFORM_BUFFER,null),R}function c(b){let R=s[b.id],y=b.uniforms,C=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,R);for(let S=0,p=y.length;S<p;S++){let T=y[S];if(Array.isArray(T))for(let D=0,I=T.length;D<I;D++)f(T[D],S,D,C);else f(T,S,0,C)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(b,R,y,C){if(h(b,R,y,C)===!0){let S=b.__offset,p=b.value;if(Array.isArray(p)){let T=0;for(let D=0;D<p.length;D++){let I=p[D],L=M(I,!0);m(I,b.__data,T),T+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else m(p,b.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,S,b.__data)}}function m(b,R,y){typeof b=="number"||typeof b=="boolean"?R[y]=b:b.isMatrix3?(R[y]=b.elements[0],R[y+1]=b.elements[1],R[y+2]=b.elements[2],R[y+3]=0,R[y+4]=b.elements[3],R[y+5]=b.elements[4],R[y+6]=b.elements[5],R[y+7]=0,R[y+8]=b.elements[6],R[y+9]=b.elements[7],R[y+10]=b.elements[8],R[y+11]=0):ArrayBuffer.isView(b)?R.set(b.subarray(0,R.length-y),y):b.toArray(R,y)}function h(b,R,y,C){let S=b.value,p=R+"_"+y;if(Array.isArray(S)){C[p]===void 0&&(C[p]=[]);let T=C[p],D=!1;for(let I=0;I<S.length;I++)g(S[I],T,I)===!0&&(D=!0);return D}return g(S,C,p)}function g(b,R,y){if(R[y]===void 0)return typeof b=="number"||typeof b=="boolean"?R[y]=b:ArrayBuffer.isView(b)?R[y]=b.slice():R[y]=b.clone(),!0;{let C=R[y];if(typeof b=="number"||typeof b=="boolean"){if(C!==b)return R[y]=b,!0}else{if(ArrayBuffer.isView(b))return!0;if(C.equals(b)===!1)return C.copy(b),!0}}return!1}function x(b){let R=b.uniforms,y=0,C=16;for(let p=0,T=R.length;p<T;p++){let D=Array.isArray(R[p])?R[p]:[R[p]];for(let I=0,L=D.length;I<L;I++){let N=D[I],U=Array.isArray(N.value)?N.value:[N.value],V=Array.isArray(R[p])||Array.isArray(N.value),Z=y;for(let G=0,Q=U.length;G<Q;G++){let $=U[G],he=M($,V),ye=y%C,Ce=ye%he.boundary,pe=ye+Ce;y+=Ce,pe!==0&&C-pe<he.storage&&(y+=C-pe),G===0&&(Z=y),y+=he.storage}let ie=N.type==="int"?Int32Array:N.type==="uint"?Uint32Array:Float32Array;N.__data=new ie((y-Z)/Float32Array.BYTES_PER_ELEMENT),N.__offset=Z}}let S=y%C;return S>0&&(y+=C-S),b.__size=y,b.__cache={},this}function M(b,R){let y={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(y.boundary=4,y.storage=4):b.isVector2?(y.boundary=8,y.storage=8):b.isVector3||b.isColor?(y.boundary=16,y.storage=12):b.isVector4?(y.boundary=16,y.storage=16):b.isMatrix3?(y.boundary=16,y.storage=48):b.isMatrix4?(y.boundary=16,y.storage=64):b.isTexture?Xe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(b)?(y.boundary=16,y.storage=b.byteLength):Xe("WebGLRenderer: Unsupported uniform value type.",b),R===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function d(b){let R=b.target;R.removeEventListener("dispose",d),i.deleteBuffer(s[R.id]),delete s[R.id],delete r[R.id]}function u(){for(let b in s)i.deleteBuffer(s[b]);s={},r={}}return{bind:o,update:a,dispose:u}}var y_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),_i=null;function M_(){return _i===null&&(_i=new Kn(y_,16,16,ts,jn),_i.name="DFG_LUT",_i.minFilter=Yt,_i.magFilter=Yt,_i.wrapS=li,_i.wrapT=li,_i.generateMipmaps=!1,_i.needsUpdate=!0),_i}var kl=class{constructor(e={}){let{canvas:t=gd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:m=!1,reversedDepthBuffer:h=!1,outputBufferType:g=Pn}=e;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=n.getContextAttributes().alpha}else x=o;let M=g,d=new Set([il,nl,tl]),u=new Set([Pn,Qn,fr,Ss,Qa,ja]),b=new Uint32Array(4),R=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},C=null,S=null,p=[],T=[],D=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=mi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let I=this,L=!1,N=null,U=null,V=null,Z=null;this._outputColorSpace=Cn;let ie=0,G=0,Q=null,$=-1,he=null,ye=new Dt,Ce=new Dt,pe=null,B=new gt(0),te=0,oe=t.width,re=t.height,ge=1,Ee=null,Oe=null,Ie=new Dt(0,0,oe,re),He=new Dt(0,0,oe,re),qe=!1,Ve=new vs,mt=new Ia,A=!1,Je=!1,Ge=new wt,Tt=new J,nt=new Dt,ke={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Wt=!1;function Nt(){return Q===null?ge:1}let z=n;function Jt(w,O){return t.getContext(w,O)}let xt,yt,Ae,me,le,_e,E,v,k,ce,H,ue,ee,j,W,xe,Re,P,se,fe,ve,be,we;try{let w={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:f,failIfMajorPerformanceCaveat:m};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",De,!1),t.addEventListener("webglcontextrestored",Me,!1),t.addEventListener("webglcontextcreationerror",Se,!1),z===null){let O="webgl2";if(z=Jt(O,w),z===null)throw Jt(O)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Fe()}catch(w){throw t.removeEventListener("webglcontextlost",De,!1),t.removeEventListener("webglcontextrestored",Me,!1),t.removeEventListener("webglcontextcreationerror",Se,!1),We("WebGLRenderer: "+w.message),w}function Fe(){xt=new Lg(z),xt.init(),ve=new p_(z,xt),yt=new Mg(z,xt,e,ve),Ae=new d_(z,xt),yt.reversedDepthBuffer&&h&&Ae.buffers.depth.setReversed(!0),U=z.createFramebuffer(),V=z.createFramebuffer(),Z=z.createFramebuffer(),me=new Ug(z),le=new Qx,_e=new f_(z,xt,Ae,le,yt,ve,me),E=new Pg(I),v=new Np(z),be=new vg(z,v),k=new Dg(z,v,me,be),ce=new Og(z,k,v,be,me),P=new Fg(z,yt,_e),W=new Sg(le),H=new Kx(I,E,xt,yt,be,W),ue=new __(I,le),ee=new e_,j=new o_(xt),Re=new _g(I,E,Ae,ce,x,l),xe=new u_(I,ce,yt),we=new v_(z,me,yt,Ae),se=new yg(z,xt,me),fe=new Ng(z,xt,me),me.programs=H.programs,I.capabilities=yt,I.extensions=xt,I.properties=le,I.renderLists=ee,I.shadowMap=xe,I.state=Ae,I.info=me}M!==Pn&&(D=new zg(M,t.width,t.height,a,s,r));let de=new Fh(I,z);this.xr=de,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let w=xt.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=xt.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return ge},this.setPixelRatio=function(w){w===void 0||w===ge||(ge=w,this.setSize(oe,re,!1))},this.getSize=function(w){return w.set(oe,re)},this.setSize=function(w,O,ne=!0){if(de.isPresenting){Xe("WebGLRenderer: Can't change size while VR device is presenting.");return}oe=w,re=O,t.width=Math.floor(w*ge),t.height=Math.floor(O*ge),ne===!0&&(t.style.width=w+"px",t.style.height=O+"px"),D!==null&&D.setSize(t.width,t.height),this.setViewport(0,0,w,O)},this.getDrawingBufferSize=function(w){return w.set(oe*ge,re*ge).floor()},this.setDrawingBufferSize=function(w,O,ne){oe=w,re=O,ge=ne,t.width=Math.floor(w*ne),t.height=Math.floor(O*ne),D!==null&&D.setSize(t.width,t.height),this.setViewport(0,0,w,O)},this.setEffects=function(w){if(M===Pn){We("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let O=0;O<w.length;O++)if(w[O].isOutputPass===!0){Xe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}D.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(ye)},this.getViewport=function(w){return w.copy(Ie)},this.setViewport=function(w,O,ne,X){w.isVector4?Ie.set(w.x,w.y,w.z,w.w):Ie.set(w,O,ne,X),Ae.viewport(ye.copy(Ie).multiplyScalar(Nt()).round())},this.getScissor=function(w){return w.copy(He)},this.setScissor=function(w,O,ne,X){w.isVector4?He.set(w.x,w.y,w.z,w.w):He.set(w,O,ne,X),Ae.scissor(Ce.copy(He).multiplyScalar(Nt()).round())},this.getScissorTest=function(){return qe},this.setScissorTest=function(w){Ae.setScissorTest(qe=w)},this.setOpaqueSort=function(w){Ee=w},this.setTransparentSort=function(w){Oe=w},this.getClearColor=function(w){return w.copy(Re.getClearColor())},this.setClearColor=function(){Re.setClearColor(...arguments)},this.getClearAlpha=function(){return Re.getClearAlpha()},this.setClearAlpha=function(){Re.setClearAlpha(...arguments)},this.clear=function(w=!0,O=!0,ne=!0){let X=0;if(w){let _=!1;if(Q!==null){let F=Q.texture.format;_=d.has(F)}if(_){let F=Q.texture.type,q=u.has(F),Y=Re.getClearColor(),ae=Re.getClearAlpha(),Te=Y.r,Le=Y.g,Be=Y.b;q?(b[0]=Te,b[1]=Le,b[2]=Be,b[3]=ae,z.clearBufferuiv(z.COLOR,0,b)):(R[0]=Te,R[1]=Le,R[2]=Be,R[3]=ae,z.clearBufferiv(z.COLOR,0,R))}else X|=z.COLOR_BUFFER_BIT}O&&(X|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ne&&(X|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),X!==0&&z.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),N=w},this.dispose=function(){t.removeEventListener("webglcontextlost",De,!1),t.removeEventListener("webglcontextrestored",Me,!1),t.removeEventListener("webglcontextcreationerror",Se,!1),D!==null&&D.dispose(),Re.dispose(),ee.dispose(),j.dispose(),_e.dispose(),le.dispose(),E.dispose(),ce.dispose(),k.dispose(),be.dispose(),we.dispose(),H.dispose(),de.dispose(),de.removeEventListener("sessionstart",Po),de.removeEventListener("sessionend",Hi),Ti.stop()};function De(w){w.preventDefault(),mh("WebGLRenderer: Context Lost."),L=!0}function Me(){mh("WebGLRenderer: Context Restored."),L=!1;let w=me.autoReset,O=xe.enabled,ne=xe.autoUpdate,X=xe.needsUpdate,_=xe.type;Fe(),me.autoReset=w,xe.enabled=O,xe.autoUpdate=ne,xe.needsUpdate=X,xe.type=_}function Se(w){We("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Ye(w){let O=w.target;O.removeEventListener("dispose",Ye),kt(O)}function kt(w){ht(w),le.remove(w)}function ht(w){let O=le.get(w).programs;O!==void 0&&(O.forEach(function(ne){H.releaseProgram(ne)}),(w.isShaderMaterial||w.isNodeMaterial)&&H.releaseShaderCache(w))}this.renderBufferDirect=function(w,O,ne,X,_,F){O===null&&(O=ke);let q=_.isMesh&&_.matrixWorld.determinantAffine()<0,Y=No(w,O,ne,X,_);Ae.setMaterial(X,q);let ae=ne.index,Te=1;if(X.wireframe===!0){if(ae=k.getWireframeAttribute(ne),ae===void 0)return;Te=2}let Le=ne.drawRange,Be=ne.attributes.position,Pe=Le.start*Te,ze=(Le.start+Le.count)*Te;F!==null&&(Pe=Math.max(Pe,F.start*Te),ze=Math.min(ze,(F.start+F.count)*Te)),ae!==null?(Pe=Math.max(Pe,0),ze=Math.min(ze,ae.count)):Be!=null&&(Pe=Math.max(Pe,0),ze=Math.min(ze,Be.count));let je=ze-Pe;if(je<0||je===1/0)return;be.setup(_,X,Y,ne,ae);let Ze,Qe=se;if(ae!==null&&(Ze=v.get(ae),Qe=fe,Qe.setIndex(Ze)),_.isMesh)X.wireframe===!0?(Ae.setLineWidth(X.wireframeLinewidth*Nt()),Qe.setMode(z.LINES)):Qe.setMode(z.TRIANGLES);else if(_.isLine){let Pt=X.linewidth;Pt===void 0&&(Pt=1),Ae.setLineWidth(Pt*Nt()),_.isLineSegments?Qe.setMode(z.LINES):_.isLineLoop?Qe.setMode(z.LINE_LOOP):Qe.setMode(z.LINE_STRIP)}else _.isPoints?Qe.setMode(z.POINTS):_.isSprite&&Qe.setMode(z.TRIANGLES);if(_.isBatchedMesh)if(xt.get("WEBGL_multi_draw"))Qe.renderMultiDraw(_._multiDrawStarts,_._multiDrawCounts,_._multiDrawCount);else{let Pt=_._multiDrawStarts,Ue=_._multiDrawCounts,Xt=_._multiDrawCount,rt=ae?v.get(ae).bytesPerElement:1,gn=le.get(X).currentProgram.getUniforms();for(let en=0;en<Xt;en++)gn.setValue(z,"_gl_DrawID",en),Qe.render(Pt[en]/rt,Ue[en])}else if(_.isInstancedMesh)Qe.renderInstances(Pe,je,_.count);else if(ne.isInstancedBufferGeometry){let Pt=ne._maxInstanceCount!==void 0?ne._maxInstanceCount:1/0,Ue=Math.min(ne.instanceCount,Pt);Qe.renderInstances(Pe,je,Ue)}else Qe.render(Pe,je)};function Co(w,O,ne,X){N!==null&&w.isNodeMaterial&&N.setObject(X,w),A===!0&&W.setState(w,ne,!1),w.transparent===!0&&w.side===pi&&w.forceSinglePass===!1?(w.side=ln,w.needsUpdate=!0,Tn(w,O,X),w.side=ji,w.needsUpdate=!0,Tn(w,O,X),w.side=pi):Tn(w,O,X)}this.compile=function(w,O,ne=null){ne===null&&(ne=w),N!==null&&N.renderStart(w,O,ne),S=j.get(ne),S.init(O),T.push(S),ne.traverseVisible(function(_){_.isLight&&_.layers.test(O.layers)&&(S.pushLight(_),_.castShadow&&S.pushShadow(_))}),w!==ne&&w.traverseVisible(function(_){_.isLight&&_.layers.test(O.layers)&&(S.pushLight(_),_.castShadow&&S.pushShadow(_))}),S.setupLights(),N!==null&&N.updateLights(S.state.lightsArray),Je=this.localClippingEnabled,A=W.init(this.clippingPlanes,Je),A===!0&&W.setGlobalState(this.clippingPlanes,O),N!==null&&xe.render(S.state.shadowsArray,ne,O);let X=new Set;return w.traverse(function(_){if(!(_.isMesh||_.isPoints||_.isLine||_.isSprite))return;let F=_.material;if(F)if(Array.isArray(F))for(let q=0;q<F.length;q++){let Y=F[q];Co(Y,ne,O,_),X.add(Y)}else Co(F,ne,O,_),X.add(F)}),S=T.pop(),N!==null&&N.renderEnd(),X},this.compileAsync=function(w,O,ne=null){let X=this.compile(w,O,ne);return new Promise(_=>{function F(){if(X.forEach(function(q){let ae=le.get(q).currentProgram;(ae===void 0||ae.isReady())&&X.delete(q)}),X.size===0){_(w);return}setTimeout(F,10)}xt.get("KHR_parallel_shader_compile")!==null?F():setTimeout(F,10)})};let Cr=null;function Io(w){Cr&&Cr(w)}function Po(){Ti.stop()}function Hi(){Ti.start()}let Ti=new Xd;Ti.setAnimationLoop(Io),typeof self<"u"&&Ti.setContext(self),this.setAnimationLoop=function(w){Cr=w,de.setAnimationLoop(w),w===null?Ti.stop():Ti.start()},de.addEventListener("sessionstart",Po),de.addEventListener("sessionend",Hi),this.render=function(w,O){if(O!==void 0&&O.isCamera!==!0){We("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;N!==null&&N.renderStart(w,O);let ne=de.enabled===!0&&de.isPresenting===!0,X=D!==null&&(Q===null||ne)&&D.begin(I,Q);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),de.enabled===!0&&de.isPresenting===!0&&(D===null||D.isCompositing()===!1)&&(de.cameraAutoUpdate===!0&&de.updateCamera(O),O=de.getCamera()),w.isScene===!0&&w.onBeforeRender(I,w,O,Q),S=j.get(w,T.length),S.init(O),S.state.textureUnits=_e.getTextureUnits(),T.push(S),Ge.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),O.isArrayCamera?mt.setFromArrayCamera(O):Ve.setFromProjectionMatrix(Ge,On,O.reversedDepth),Je=this.localClippingEnabled,A=W.init(this.clippingPlanes,Je),C=ee.get(w,p.length),C.init(),p.push(C),this.info.render.frame++,de.enabled===!0&&de.isPresenting===!0){let q=I.xr.getDepthSensingMesh();q!==null&&si(q,O,-1/0,I.sortObjects)}si(w,O,0,I.sortObjects),C.finish(),N!==null&&N.updateLights(S.state.lightsArray),I.sortObjects===!0&&C.sort(Ee,Oe),Wt=de.enabled===!1||de.isPresenting===!1||de.hasDepthSensing()===!1,Wt&&Re.addToRenderList(C,w),this.info.autoReset===!0&&this.info.reset(),A===!0&&W.beginShadows();let _=S.state.shadowsArray;if(xe.render(_,w,O),A===!0&&W.endShadows(),(X&&D.hasRenderPass())===!1){let q=C.opaque,Y=C.transmissive;if(S.setupLights(),O.isArrayCamera){let ae=O.cameras;if(Y.length>0)for(let Te=0,Le=ae.length;Te<Le;Te++){let Be=ae[Te];Lo(q,Y,w,Be)}Wt&&Re.render(w);for(let Te=0,Le=ae.length;Te<Le;Te++){let Be=ae[Te];cn(C,w,Be,Be.viewport)}}else Y.length>0&&Lo(q,Y,w,O),Wt&&Re.render(w),cn(C,w,O)}Q!==null&&G===0&&(_e.updateMultisampleRenderTarget(Q),_e.updateRenderTargetMipmap(Q)),X&&D.end(I),w.isScene===!0&&w.onAfterRender(I,w,O),be.resetDefaultState(),$=-1,he=null,T.pop(),T.length>0?(S=T[T.length-1],_e.setTextureUnits(S.state.textureUnits),A===!0&&W.setGlobalState(I.clippingPlanes,S.state.camera)):S=null,p.pop(),p.length>0?C=p[p.length-1]:C=null,N!==null&&N.renderEnd()};function si(w,O,ne,X){if(w.visible===!1)return;if(w.layers.test(O.layers)){if(w.isGroup)ne=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(O);else if(w.isLight)S.pushLight(w),w.castShadow&&S.pushShadow(w);else if(w.isSprite){let q=O.isArrayCamera?mt:Ve;if(!w.frustumCulled||w.intersectsFrustum(q)){X&&nt.setFromMatrixPosition(w.matrixWorld).applyMatrix4(Ge);let Y=ce.update(w),ae=w.material;ae.visible&&C.push(w,Y,ae,ne,nt.z,null,O)}}else if(w.isMesh||w.isLine||w.isPoints){let q=O.isArrayCamera?mt:Ve;if(!w.frustumCulled||w.intersectsFrustum(q)){let Y=ce.update(w),ae=w.material;if(X&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),nt.copy(w.boundingSphere.center)):(Y.boundingSphere===null&&Y.computeBoundingSphere(),nt.copy(Y.boundingSphere.center)),nt.applyMatrix4(w.matrixWorld).applyMatrix4(Ge)),Array.isArray(ae)){let Te=Y.groups;for(let Le=0,Be=Te.length;Le<Be;Le++){let Pe=Te[Le],ze=ae[Pe.materialIndex];ze&&ze.visible&&C.push(w,Y,ze,ne,nt.z,Pe,O)}}else ae.visible&&C.push(w,Y,ae,ne,nt.z,null,O)}}}let F=w.children;for(let q=0,Y=F.length;q<Y;q++)si(F[q],O,ne,X)}function cn(w,O,ne,X){let{opaque:_,transmissive:F,transparent:q}=w;S.setupLightsView(ne),A===!0&&W.setGlobalState(I.clippingPlanes,ne),X&&Ae.viewport(ye.copy(X)),_.length>0&&Ai(_,O,ne),F.length>0&&Ai(F,O,ne),q.length>0&&Ai(q,O,ne),Ae.buffers.depth.setTest(!0),Ae.buffers.depth.setMask(!0),Ae.buffers.color.setMask(!0),Ae.setPolygonOffset(!1)}function Lo(w,O,ne,X){if((ne.isScene===!0?ne.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[X.id]===void 0){let Pe=xt.has("EXT_color_buffer_half_float")||xt.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[X.id]=new vn(1,1,{generateMipmaps:!0,type:Pe?jn:Pn,minFilter:gi,samples:Math.max(4,yt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ut.workingColorSpace})}let F=S.state.transmissionRenderTarget[X.id],q=X.viewport||ye;F.setSize(q.z*I.transmissionResolutionScale,q.w*I.transmissionResolutionScale);let Y=I.getRenderTarget(),ae=I.getActiveCubeFace(),Te=I.getActiveMipmapLevel();I.setRenderTarget(F),I.getClearColor(B),te=I.getClearAlpha(),te<1&&I.setClearColor(16777215,.5),I.clear(),Wt&&Re.render(ne);let Le=I.toneMapping;I.toneMapping=mi;let Be=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),S.setupLightsView(X),A===!0&&W.setGlobalState(I.clippingPlanes,X),Ai(w,ne,X),_e.updateMultisampleRenderTarget(F),_e.updateRenderTargetMipmap(F),xt.has("WEBGL_multisampled_render_to_texture")===!1){let Pe=!1;for(let ze=0,je=O.length;ze<je;ze++){let Ze=O[ze],{object:Qe,geometry:Pt,material:Ue,group:Xt}=Ze;if(Ue.side===pi&&Qe.layers.test(X.layers)){let rt=Ue.side;Ue.side=ln,Ue.needsUpdate=!0,Ir(Qe,ne,X,Pt,Ue,Xt),Ue.side=rt,Ue.needsUpdate=!0,Pe=!0}}Pe===!0&&(_e.updateMultisampleRenderTarget(F),_e.updateRenderTargetMipmap(F))}I.setRenderTarget(Y,ae,Te),I.setClearColor(B,te),Be!==void 0&&(X.viewport=Be),I.toneMapping=Le}function Ai(w,O,ne){let X=O.isScene===!0?O.overrideMaterial:null;for(let _=0,F=w.length;_<F;_++){let q=w[_],{object:Y,geometry:ae,group:Te}=q,Le=q.material;Le.allowOverride===!0&&X!==null&&(Le=X),Y.layers.test(ne.layers)&&Ir(Y,O,ne,ae,Le,Te)}}function Ir(w,O,ne,X,_,F){N!==null&&_.isNodeMaterial&&N.setObject(w,_),w.onBeforeRender(I,O,ne,X,_,F),w.modelViewMatrix.multiplyMatrices(ne.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),_.onBeforeRender(I,O,ne,X,w,F),_.transparent===!0&&_.side===pi&&_.forceSinglePass===!1?(_.side=ln,_.needsUpdate=!0,I.renderBufferDirect(ne,O,X,_,w,F),_.side=ji,_.needsUpdate=!0,I.renderBufferDirect(ne,O,X,_,w,F),_.side=pi):I.renderBufferDirect(ne,O,X,_,w,F),w.onAfterRender(I,O,ne,X,_,F)}function Pr(w){let O=0;for(let ne of w)ne.texture!==null&&O++;return O}function Tn(w,O,ne){O.isScene!==!0&&(O=ke);let X=le.get(w),_=S.state.lights,F=S.state.shadowsArray,q=_.state.version,Y=H.getParameters(w,_.state,F,O,ne,S.state.lightProbeGridArray),ae=H.getProgramCacheKey(Y),Te=X.programs;X.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?O.environment:null,X.fog=O.fog;let Le=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;X.envMap=E.get(w.envMap||X.environment,Le),X.envMapRotation=X.environment!==null&&w.envMap===null?O.environmentRotation:w.envMapRotation,Te===void 0&&(w.addEventListener("dispose",Ye),Te=new Map,X.programs=Te,X.programVariants=new Map);let Be=Te.get(ae);if(Be!==void 0){if(X.currentProgram===Be&&X.lightsStateVersion===q)return Do(w,Y),Be}else Y.uniforms=H.getUniforms(w),N!==null&&w.isNodeMaterial&&N.build(w,ne,Y),w.onBeforeCompile(Y,I),Be=H.acquireProgram(Y,ae),Te.set(ae,Be),X.uniforms=Y.uniforms;let Pe=X.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Pe.clippingPlanes=W.uniform),Do(w,Y),X.needsLights=Lr(w),X.lightsStateVersion=q,X.needsLights&&(Pe.ambientLightColor.value=_.state.ambient,Pe.sunLights.value=_.state.sun,Pe.sunLightShadows.value=_.state.sunShadow,Pe.directionalLights.value=_.state.directional,Pe.directionalLightShadows.value=_.state.directionalShadow,Pe.spotLights.value=_.state.spot,Pe.spotLightShadows.value=_.state.spotShadow,Pe.rectAreaLights.value=_.state.rectArea,Pe.ltc_1.value=_.state.rectAreaLTC1,Pe.ltc_2.value=_.state.rectAreaLTC2,Pe.pointLights.value=_.state.point,Pe.pointLightShadows.value=_.state.pointShadow,Pe.hemisphereLights.value=_.state.hemi,Pe.sunShadowMatrix.value=_.state.sunShadowMatrix,Pe.sunShadowCascade.value=_.state.sunShadowCascade,Pe.directionalShadowMatrix.value=_.state.directionalShadowMatrix,Pe.spotLightMatrix.value=_.state.spotLightMatrix,Pe.spotLightMap.value=_.state.spotLightMap,Pe.pointShadowMatrix.value=_.state.pointShadowMatrix),X.numLightProbeGrids=Pr(S.state.lightProbeGridArray),X.currentProgram=Be,X.uniformsList=null,Be}function Vi(w,O,ne,X,_){let F=le.get(w),q=F.currentProgram.id+","+X+","+_,Y=F.programVariants.get(q);return Y===void 0?(Y=Tn(w,O,ne),F.programVariants.set(q,Y)):(F.currentProgram=Y,F.uniformsList=null,F.outputColorSpace=X,F.toneMapping=_),Y}function Bs(w){if(w.uniformsList===null){let O=w.currentProgram.getUniforms();w.uniformsList=pr.seqWithValue(O.seq,w.uniforms)}return w.uniformsList}function Do(w,O){let ne=le.get(w);ne.outputColorSpace=O.outputColorSpace,ne.batching=O.batching,ne.batchingColor=O.batchingColor,ne.instancing=O.instancing,ne.instancingColor=O.instancingColor,ne.instancingMorph=O.instancingMorph,ne.skinning=O.skinning,ne.morphTargets=O.morphTargets,ne.morphNormals=O.morphNormals,ne.morphColors=O.morphColors,ne.morphTargetsCount=O.morphTargetsCount,ne.numClippingPlanes=O.numClippingPlanes,ne.numIntersection=O.numClipIntersection,ne.vertexAlphas=O.vertexAlphas,ne.vertexTangents=O.vertexTangents,ne.toneMapping=O.toneMapping}function No(w,O,ne,X,_){O.isScene!==!0&&(O=ke),_e.resetTextureUnits();let F=O.fog,q=X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial?O.environment:null,Y=Q===null?I.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:ut.workingColorSpace,ae=X.isMeshStandardMaterial||X.isMeshLambertMaterial&&!X.envMap||X.isMeshPhongMaterial&&!X.envMap,Te=E.get(X.envMap||q,ae),Le=X.vertexColors===!0&&!!ne.attributes.color&&ne.attributes.color.itemSize===4,Be=!!ne.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Pe=!!ne.morphAttributes.position,ze=!!ne.morphAttributes.normal,je=!!ne.morphAttributes.color,Ze=mi;X.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(Ze=I.toneMapping);let Qe=ne.morphAttributes.position||ne.morphAttributes.normal||ne.morphAttributes.color,Pt=Qe!==void 0?Qe.length:0,Ue=le.get(X),Xt=S.state.lights;if(A===!0&&(Je===!0||w!==he)){let bt=w===he&&X.id===$;W.setState(X,w,bt)}let rt=!1,gn=!1;X.version===Ue.__version?Ue.needsLights&&Ue.lightsStateVersion!==Xt.state.version||_.isBatchedMesh&&Ue.batching===!1||!_.isBatchedMesh&&Ue.batching===!0||_.isBatchedMesh&&Ue.batchingColor===!0&&_._colorsTexture===null||_.isBatchedMesh&&Ue.batchingColor===!1&&_._colorsTexture!==null||_.isInstancedMesh&&Ue.instancing===!1||!_.isInstancedMesh&&Ue.instancing===!0||_.isSkinnedMesh&&Ue.skinning===!1||!_.isSkinnedMesh&&Ue.skinning===!0||_.isInstancedMesh&&Ue.instancingColor===!0&&_.instanceColor===null||_.isInstancedMesh&&Ue.instancingColor===!1&&_.instanceColor!==null||_.isInstancedMesh&&Ue.instancingMorph===!0&&_.morphTexture===null||_.isInstancedMesh&&Ue.instancingMorph===!1&&_.morphTexture!==null||Ue.envMap!==Te||X.fog===!0&&Ue.fog!==F||Ue.numClippingPlanes!==void 0&&(Ue.numClippingPlanes!==W.numPlanes||Ue.numIntersection!==W.numIntersection)||Ue.vertexAlphas!==Le||Ue.vertexTangents!==Be||Ue.morphTargets!==Pe||Ue.morphNormals!==ze||Ue.morphColors!==je||Ue.morphTargetsCount!==Pt||Ue.numLightProbeGrids!==Pr(S.state.lightProbeGridArray)?rt=!0:(Ue.outputColorSpace!==Y||Ue.toneMapping!==Ze)&&(gn=!0):(rt=!0,Ue.__version=X.version);let en=Ue.currentProgram;(rt===!0||gn===!0)&&(en=gn===!0?Vi(X,O,_,Y,Ze):Tn(X,O,_),N&&X.isNodeMaterial&&N.onUpdateProgram(X,en,Ue));let as=!1,Nn=!1,At=!1,ot=en.getUniforms(),qt=Ue.uniforms;if(Ae.useProgram(en.program)&&(as=!0,Nn=!0,At=!0),X.id!==$&&($=X.id,Nn=!0),as||he!==w){Ae.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),ot.setValue(z,"projectionMatrix",w.projectionMatrix),ot.setValue(z,"viewMatrix",w.matrixWorldInverse);let Ht=ot.map.cameraPosition;Ht!==void 0&&Ht.setValue(z,Tt.setFromMatrixPosition(w.matrixWorld)),yt.logarithmicDepthBuffer&&ot.setValue(z,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&ot.setValue(z,"isOrthographic",w.isOrthographicCamera===!0),he!==w&&(he=w,Nn=!0,At=!0)}if(Ue.needsLights&&(Xt.state.sunShadowMap.length>0&&ot.setValue(z,"sunShadowMap",Xt.state.sunShadowMap,_e),Xt.state.directionalShadowMap.length>0&&ot.setValue(z,"directionalShadowMap",Xt.state.directionalShadowMap,_e),Xt.state.spotShadowMap.length>0&&ot.setValue(z,"spotShadowMap",Xt.state.spotShadowMap,_e),Xt.state.pointShadowMap.length>0&&ot.setValue(z,"pointShadowMap",Xt.state.pointShadowMap,_e)),_.isSkinnedMesh){ot.setOptional(z,_,"bindMatrix"),ot.setOptional(z,_,"bindMatrixInverse");let bt=_.skeleton;bt&&(bt.boneTexture===null&&bt.computeBoneTexture(),ot.setValue(z,"boneTexture",bt.boneTexture,_e))}_.isBatchedMesh&&(ot.setOptional(z,_,"batchingTexture"),ot.setValue(z,"batchingTexture",_._matricesTexture,_e),ot.setOptional(z,_,"batchingIdTexture"),ot.setValue(z,"batchingIdTexture",_._indirectTexture,_e),ot.setOptional(z,_,"batchingColorTexture"),_._colorsTexture!==null&&ot.setValue(z,"batchingColorTexture",_._colorsTexture,_e));let wn=ne.morphAttributes;if((wn.position!==void 0||wn.normal!==void 0||wn.color!==void 0)&&P.update(_,ne,en),(Nn||Ue.receiveShadow!==_.receiveShadow)&&(Ue.receiveShadow=_.receiveShadow,ot.setValue(z,"receiveShadow",_.receiveShadow)),(X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial)&&X.envMap===null&&O.environment!==null&&(qt.envMapIntensity.value=O.environmentIntensity),qt.dfgLUT!==void 0&&(qt.dfgLUT.value=M_()),Nn){if(ot.setValue(z,"toneMappingExposure",I.toneMappingExposure),Ue.needsLights&&zs(qt,At),F&&X.fog===!0&&ue.refreshFogUniforms(qt,F),ue.refreshMaterialUniforms(qt,X,ge,re,S.state.transmissionRenderTarget[w.id]),Ue.needsLights&&Ue.numLightProbeGrids>0){let bt=y,Ht=0;for(let Un of S.state.lightProbeGridArray)Un.texture!==null&&(bt.textures[Ht]=Un.texture,bt.min[Ht]=Un.boundingBox.min,bt.max[Ht]=Un.boundingBox.max,bt.resolution[Ht]=Un.resolution,bt.intensity[Ht]=Un.intensity,Ht++);for(let Un in bt)bt[Un].length=Ht;qt.probesSH.value=bt.textures,qt.probesMin.value=bt.min,qt.probesMax.value=bt.max,qt.probesResolution.value=bt.resolution,qt.probesIntensity.value=bt.intensity}pr.upload(z,Bs(Ue),qt,_e)}if(X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(pr.upload(z,Bs(Ue),qt,_e),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&ot.setValue(z,"center",_.center),ot.setValue(z,"modelViewMatrix",_.modelViewMatrix),ot.setValue(z,"normalMatrix",_.normalMatrix),ot.setValue(z,"modelMatrix",_.matrixWorld),X.uniformsGroups!==void 0){let bt=X.uniformsGroups;for(let Ht=0,Un=bt.length;Ht<Un;Ht++){let ri=bt[Ht];we.update(ri,en),we.bind(ri,en)}}return en}function zs(w,O){w.ambientLightColor.needsUpdate=O,w.sunLights.needsUpdate=O,w.sunLightShadows.needsUpdate=O,w.directionalLights.needsUpdate=O,w.directionalLightShadows.needsUpdate=O,w.pointLights.needsUpdate=O,w.pointLightShadows.needsUpdate=O,w.spotLights.needsUpdate=O,w.spotLightShadows.needsUpdate=O,w.rectAreaLights.needsUpdate=O,w.hemisphereLights.needsUpdate=O}function Lr(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return ie},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return Q},this.setRenderTargetTextures=function(w,O,ne){let X=le.get(w);X.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),le.get(w.texture).__webglTexture=O,le.get(w.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:ne,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,O){let ne=le.get(w);ne.__webglFramebuffer=O,ne.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(w,O=0,ne=0){Q=w,ie=O,G=ne;let X=null,_=!1,F=!1;if(w){let Y=le.get(w);if(Y.__useDefaultFramebuffer!==void 0){Ae.bindFramebuffer(z.FRAMEBUFFER,Y.__webglFramebuffer),ye.copy(w.viewport),Ce.copy(w.scissor),pe=w.scissorTest,Ae.viewport(ye),Ae.scissor(Ce),Ae.setScissorTest(pe),$=-1;return}else if(Y.__webglFramebuffer===void 0)_e.setupRenderTarget(w);else if(Y.__hasExternalTextures)_e.rebindTextures(w,le.get(w.texture).__webglTexture,le.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let Le=w.depthTexture;if(Y.__boundDepthTexture!==Le){if(Le!==null&&le.has(Le)&&(w.width!==Le.image.width||w.height!==Le.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");_e.setupDepthRenderbuffer(w)}}let ae=w.texture;(ae.isData3DTexture||ae.isDataArrayTexture||ae.isCompressedArrayTexture)&&(F=!0);let Te=le.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Te[O])?X=Te[O][ne]:X=Te[O],_=!0):w.samples>0&&_e.useMultisampledRTT(w)===!1?X=le.get(w).__webglMultisampledFramebuffer:Array.isArray(Te)?X=Te[ne]:X=Te,ye.copy(w.viewport),Ce.copy(w.scissor),pe=w.scissorTest}else ye.copy(Ie).multiplyScalar(ge).round(),Ce.copy(He).multiplyScalar(ge).round(),pe=qe;if(ne!==0&&(X=U),Ae.bindFramebuffer(z.FRAMEBUFFER,X)&&Ae.drawBuffers(w,X),Ae.viewport(ye),Ae.scissor(Ce),Ae.setScissorTest(pe),_){let Y=le.get(w.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+O,Y.__webglTexture,ne)}else if(F){let Y=O;for(let ae=0;ae<w.textures.length;ae++){let Te=le.get(w.textures[ae]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+ae,Te.__webglTexture,ne,Y)}}else if(w!==null&&ne!==0){let Y=le.get(w.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Y.__webglTexture,ne)}$=-1};function Dr(w){let O=le.get(w);return(O.__readFormat!==w.format||O.__readType!==w.type)&&(O.__readFormat=w.format,O.__readType=w.type,O.__formatReadable=yt.textureFormatReadable(w.format),O.__typeReadable=yt.textureTypeReadable(w.type)),O}this.readRenderTargetPixels=function(w,O,ne,X,_,F,q,Y=0){if(!(w&&w.isWebGLRenderTarget)){We("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ae=le.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&q!==void 0&&(ae=ae[q]),Array.isArray(ae)&&(ae=ae[0]),ae){let Te=Ae.getBoundFramebuffer(z.READ_FRAMEBUFFER);Ae.bindFramebuffer(z.READ_FRAMEBUFFER,ae);try{let Le=w.textures[Y],Be=Le.format,Pe=Le.type;w.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+Y);let ze=Dr(Le);if(ze.__formatReadable===!1){We("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ze.__typeReadable===!1){We("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=w.width-X&&ne>=0&&ne<=w.height-_&&z.readPixels(O,ne,X,_,ve.convert(Be),ve.convert(Pe),F)}finally{Ae.bindFramebuffer(z.READ_FRAMEBUFFER,Te)}}},this.readRenderTargetPixelsAsync=async function(w,O,ne,X,_,F,q,Y=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ae=le.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&q!==void 0&&(ae=ae[q]),Array.isArray(ae)&&(ae=ae[0]),ae)if(O>=0&&O<=w.width-X&&ne>=0&&ne<=w.height-_){let Te=Ae.getBoundFramebuffer(z.READ_FRAMEBUFFER);Ae.bindFramebuffer(z.READ_FRAMEBUFFER,ae);let Le=w.textures[Y],Be=Le.format,Pe=Le.type;w.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+Y);let ze=Dr(Le);if(ze.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ze.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let je=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,je),z.bufferData(z.PIXEL_PACK_BUFFER,F.byteLength,z.STREAM_READ),z.readPixels(O,ne,X,_,ve.convert(Be),ve.convert(Pe),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),Ae.bindFramebuffer(z.READ_FRAMEBUFFER,Te);let Ze=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await _d(z,Ze,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,je),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,F),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(je),z.deleteSync(Ze),F}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,O=null,ne=0){let X=Math.pow(2,-ne),_=Math.floor(w.image.width*X),F=Math.floor(w.image.height*X),q=O!==null?O.x:0,Y=O!==null?O.y:0;_e.setTexture2D(w,0),Ae.activeTexture(z.TEXTURE0),z.copyTexSubImage2D(z.TEXTURE_2D,ne,0,0,q,Y,_,F),Ae.unbindTexture()},this.copyTextureToTexture=function(w,O,ne=null,X=null,_=0,F=0){let q,Y,ae,Te,Le,Be,Pe,ze,je,Ze=w.isCompressedTexture?w.mipmaps[F]:w.image;if(ne!==null)q=ne.max.x-ne.min.x,Y=ne.max.y-ne.min.y,ae=ne.isBox3?ne.max.z-ne.min.z:1,Te=ne.min.x,Le=ne.min.y,Be=ne.isBox3?ne.min.z:0;else{let ot=Math.pow(2,-_);q=Math.floor(w.width*ot),Y=Math.floor(w.height*ot),w.isDataArrayTexture?ae=Ze.depth:w.isData3DTexture?ae=Math.floor(Ze.depth*ot):ae=1,Te=0,Le=0,Be=0}X!==null?(Pe=X.x,ze=X.y,je=X.z):(Pe=0,ze=0,je=0);let Qe=ve.convert(O.format),Pt=ve.convert(O.type),Ue;O.isData3DTexture?(_e.setTexture3D(O,0),Ue=z.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(_e.setTexture2DArray(O,0),Ue=z.TEXTURE_2D_ARRAY):(_e.setTexture2D(O,0),Ue=z.TEXTURE_2D),Ae.activeTexture(z.TEXTURE0),Ae.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,O.flipY),Ae.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),Ae.pixelStorei(z.UNPACK_ALIGNMENT,O.unpackAlignment);let Xt=Ae.getParameter(z.UNPACK_ROW_LENGTH),rt=Ae.getParameter(z.UNPACK_IMAGE_HEIGHT),gn=Ae.getParameter(z.UNPACK_SKIP_PIXELS),en=Ae.getParameter(z.UNPACK_SKIP_ROWS),as=Ae.getParameter(z.UNPACK_SKIP_IMAGES);Ae.pixelStorei(z.UNPACK_ROW_LENGTH,Ze.width),Ae.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Ze.height),Ae.pixelStorei(z.UNPACK_SKIP_PIXELS,Te),Ae.pixelStorei(z.UNPACK_SKIP_ROWS,Le),Ae.pixelStorei(z.UNPACK_SKIP_IMAGES,Be);let Nn=w.isDataArrayTexture||w.isData3DTexture,At=O.isDataArrayTexture||O.isData3DTexture;if(w.isDepthTexture){let ot=le.get(w),qt=le.get(O),wn=le.get(ot.__renderTarget),bt=le.get(qt.__renderTarget);Ae.bindFramebuffer(z.READ_FRAMEBUFFER,wn.__webglFramebuffer),Ae.bindFramebuffer(z.DRAW_FRAMEBUFFER,bt.__webglFramebuffer);for(let Ht=0;Ht<ae;Ht++)Nn&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,le.get(w).__webglTexture,_,Be+Ht),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,le.get(O).__webglTexture,F,je+Ht)),z.blitFramebuffer(Te,Le,Te+q,Le+Y,Pe,ze,Pe+q,ze+Y,z.DEPTH_BUFFER_BIT,z.NEAREST);Ae.bindFramebuffer(z.READ_FRAMEBUFFER,null),Ae.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(_!==0||w.isRenderTargetTexture||le.has(w)){let ot=le.get(w),qt=le.get(O);Ae.bindFramebuffer(z.READ_FRAMEBUFFER,V),Ae.bindFramebuffer(z.DRAW_FRAMEBUFFER,Z);for(let wn=0;wn<ae;wn++)Nn?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,ot.__webglTexture,_,Be+wn):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,ot.__webglTexture,_),At?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,qt.__webglTexture,F,je+wn):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,qt.__webglTexture,F),_!==0?z.blitFramebuffer(Te,Le,Te+q,Le+Y,Pe,ze,Pe+q,ze+Y,z.COLOR_BUFFER_BIT,z.NEAREST):At?z.copyTexSubImage3D(Ue,F,Pe,ze,je+wn,Te,Le,q,Y):z.copyTexSubImage2D(Ue,F,Pe,ze,Te,Le,q,Y);Ae.bindFramebuffer(z.READ_FRAMEBUFFER,null),Ae.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else At?w.isDataTexture||w.isData3DTexture?z.texSubImage3D(Ue,F,Pe,ze,je,q,Y,ae,Qe,Pt,Ze.data):O.isCompressedArrayTexture?z.compressedTexSubImage3D(Ue,F,Pe,ze,je,Ze.width,Ze.height,ae,Qe,Ze.data):z.texSubImage3D(Ue,F,Pe,ze,je,q,Y,ae,Qe,Pt,Ze):w.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,F,Pe,ze,q,Y,Qe,Pt,Ze.data):w.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,F,Pe,ze,Ze.width,Ze.height,Qe,Ze.data):z.texSubImage2D(z.TEXTURE_2D,F,Pe,ze,q,Y,Qe,Pt,Ze);Ae.pixelStorei(z.UNPACK_ROW_LENGTH,Xt),Ae.pixelStorei(z.UNPACK_IMAGE_HEIGHT,rt),Ae.pixelStorei(z.UNPACK_SKIP_PIXELS,gn),Ae.pixelStorei(z.UNPACK_SKIP_ROWS,en),Ae.pixelStorei(z.UNPACK_SKIP_IMAGES,as),F===0&&O.generateMipmaps===!0&&O.mipmapsAutoUpdate===!0&&z.generateMipmap(Ue),Ae.unbindTexture()},this.initRenderTarget=function(w){le.get(w).__webglFramebuffer===void 0&&_e.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?_e.setTextureCube(w,0):w.isData3DTexture?_e.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?_e.setTexture2DArray(w,0):_e.setTexture2D(w,0),Ae.unbindTexture()},this.resetState=function(){ie=0,G=0,Q=null,Ae.reset(),be.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return On}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ut._getDrawingBufferColorSpace(e),t.unpackColorSpace=ut._getUnpackColorSpace()}};var zn=[.6101936608636911,.7086119932610606,.3543059966305303],nf=[[-.93,.52,-1.78],[.93,.52,-1.78],[-.93,.52,1.28],[.93,.52,1.28]],Oh=[-.42,1.06,1.3],Es={ute:5.2,gum1:11,gum2:11,gum3:8,spinifex:1.7,rock1:1.9,rock2:1.9,mound:3.4,dune:14},Bh={dinoRight:12,dinoLeft:12,stall:6,chest:4},sf=[2.073639537722758,-2.073639537722758],rf={dino:[0,.44,.2],pack:[0,.74,.2],cape:[0,.96,.17],roo:[0,.42,.18],cat:[0,.42,.2],shark:[0,.52,.18]},ns={teal:"#189a93",alloy:"#c3c3d2",dark:"#2f2a48",tyre:"#37303a",hub:"#e9e4ec",red:"#ea2a20",cream:"#f6ecdd",seat:"#8a5a3c",shirt:"#dd2f26",navy:"#2c2f5c",skin:"#f3b48e",cheek:"#ee8a76",hair:"#5d3520",hat:"#a96a35",band:"#4a2c1c",yellow:"#f4bd1e",gold:"#f7bb1c",goldDeep:"#d98f0c",black:"#1d1820",bark:"#f0dcc0",barkPink:"#d9a583",leaf:"#7f9f4c",leafCool:"#8aa86a",dino:"#6fae45",dinoDark:"#4f8f38",dinoBelly:"#a9cf6d",shark:"#74808f",wood:"#9a5a2c",woodDark:"#7c4522",pink:"#f27fb2",purple:"#9b6bd3",blue:"#4b9be0",tongue:"#ec7f8c",spin:"#cdb552",spinTip:"#e6d58a",rock:"#efb888",rockRed:"#cf6a43",mound:"#c9592f",hill:"#e0704a",hillFar:"#df7f58",hillPale:"#ec8d5e",sand:"#ff9d5c",sandDeep:"#f58c4e",cloud:"#fbe0cc",orange:"#f58a1f",cape:"#ff9a1c",tray:"#c3c3d1",suitWhite:"#eceef3",steel:"#b4bece",steelDark:"#8490a6",hero:"#7b4fc6",heroTrim:"#ffb21e",roo:"#b87a45",rooLight:"#eccb9c",cowHat:"#d8a05a",felt:"#c39d72",plait:"#5a3a26",vest:"#7a4526",denim:"#4a78b8",fire:"#e2a52a",fireBand:"#f1f4d8",helmet:"#df3324",robe:"#5546b4",cat:"#f486b8",catTrim:"#a472dc",sharkSkin:"#75869a",sharkBelly:"#eaf0f5",spike:"#f7c52c",pirate:"#342c44",stripe:"#d8342c",boot:"#5b3a24",cuff:"#8a5a34",skirt:"#f58cc0",shoe:"#8e63cf",tie:"#ff6fae",sock:"#fbf3e4",leather:"#6b4128",kerchief:"#d93a2c",panel:"#8d98ab",button:"#3d8fe0"};var Gl=i=>{let e=[1,3,5].map(t=>parseInt(i.slice(t,t+2),16)/255);return new J(e[0]*e[0],e[1]*e[1],e[2]*e[2])};var vo=new J(Math.sin(.42),.17,-Math.cos(.42)).normalize(),kh="#f2b067",_t={uL:{value:new J(...zn)},uSunDir:{value:vo},uSunC:{value:new J(1.12,.9,.66)},uSkyC:{value:new J(.4,.42,.56)},uGndC:{value:new J(.46,.24,.16)},uRimC:{value:new J(1,.55,.22)},uFogC:{value:Gl(kh)},uTex:{value:null},uDent:{value:null},uSoft:{value:null},uTime:{value:0},uStorm:{value:0},uFlash:{value:0},uShade:{value:1},uWet:{value:0}};function of(){let e=new Uint8Array(262144),t=[[8,.55],[21,.3],[47,.15]],n=new Float32Array(4096),s=7;for(let l=0;l<4096;l++)s=s*16807%2147483647,n[l]=s/2147483647;let r=(l,c,f)=>n[l*57+c*911+f*1733+l*c%13*71&4095],o=new Float32Array(256*256*4);for(let[l,c]of t)for(let f=0;f<256;f++){let m=f/256*l,h=Math.floor(m),g=(h+1)%l,x=m-h;x=x*x*(3-2*x);for(let M=0;M<256;M++){let d=M/256*l,u=Math.floor(d),b=(u+1)%l,R=d-u;R=R*R*(3-2*R);for(let y=0;y<4;y++){let C=r(u,h,y+l),S=r(b,h,y+l),p=r(u,g,y+l),T=r(b,g,y+l),D=C+(S-C)*R;o[(f*256+M)*4+y]+=c*(D+(p+(T-p)*R-D)*x)}}}for(let l=0;l<o.length;l++)e[l]=Math.max(0,Math.min(255,o[l]*255));let a=new Kn(e,256,256,Mn);return a.wrapS=a.wrapT=Zi,a.magFilter=Yt,a.minFilter=gi,a.generateMipmaps=!0,a.anisotropy=2,a.needsUpdate=!0,a}var zh=i=>i<0?0:i>1?1:i*i*(3-2*i);function af(){let t=new Float32Array(262144),n=new Float32Array(512*512),s=new Uint8Array(512*512*4),r=11,o=()=>(r=r*16807%2147483647)/2147483647,a=(M,d,u)=>{let b=Float32Array.from({length:d*d},o);for(let R=0;R<512;R++){let y=R/512*d,C=y|0,S=(C+1)%d,p=y-C;p=p*p*(3-2*p);for(let T=0;T<512;T++){let D=T/512*d,I=D|0,L=(I+1)%d,N=D-I;N=N*N*(3-2*N);let U=b[C*d+I],V=b[C*d+L],Z=b[S*d+I],ie=b[S*d+L],G=U+(V-U)*N;M[R*512+T]+=u*(G+(Z+(ie-Z)*N-G)*p-.5)}}};a(n,5,.75),a(n,13,.45),a(t,7,9),a(t,19,2.2);let l=Array.from({length:6},()=>o()*9);for(let M=0;M<120;M++){let d=o()*6.283,u=Math.cos(d),b=Math.sin(d),R=M%9===2,y=R?48+o()*30:24+o()*30,C=R?19+o()*9:y*(.6+o()*.3),S=Math.floor(o()*512),p=Math.floor(o()*512),T=2.3+o()*2.4,D=(o()-.5)*2.6,I=o()*9,L=M%11===3,N=Math.ceil(y*1.35),U=t[p*512+S];for(let V=-N;V<=N;V++)for(let Z=-N;Z<=N;Z++){let ie=(Z*u+V*b)/y,G=(V*u-Z*b)/C,Q=1+.1*Math.sin(Math.atan2(G,ie)*2+I)+.06*Math.sin(Math.atan2(G,ie)*3+I*2),$=Math.sqrt(ie*ie+G*G)/Q;if($>1.34)continue;let he=(p+V&511)*512+(S+Z&511),ye=zh((1.12-$)/.62)*.82,Ce=Math.exp(-($-1.06)*($-1.06)*26);t[he]+=(U-T*(1-$*$*.8)+D*ie-t[he])*ye+.42*Ce,L&&$<.7&&(t[he]+=.17*zh((.7-$)/.4)*Math.sin(V*1.15+5*Math.exp(-Z*Z/160)+Math.sin(Z*.2+l[M%6])*1.4)*zh(.5+.7*Math.sin(Z*.31+I)+.6*Math.sin(V*.23+I*2)))}}for(let M=0;M<16;M++){let d=o()*512,u=o()*512,b=o()*6.283,R=(o()-.5)*.12,y=7+o()*16;for(let C=0;C<y;C++){b+=R,d+=Math.cos(b),u+=Math.sin(b);let S=Math.sin((C+.5)/y*Math.PI);for(let p=-4;p<=4;p++)for(let T=-4;T<=4;T++){let D=Math.round(d)+T-d,I=Math.round(u)+p-u,L=D*D+I*I;t[(Math.round(u)+p&511)*512+(Math.round(d)+T&511)]-=.16*S*Math.exp(-L/2.6)}}}a(t,59,.4),a(t,101,.16);let c=M=>M/(1+Math.abs(M)*1.7),f=M=>Math.max(0,Math.min(255,Math.round(M*255)));for(let M=0;M<512;M++)for(let d=0;d<512;d++){let u=M*512+d,b=t[M*512+(d+1&511)]-t[M*512+(d-1&511)],R=t[(M+1&511)*512+d]-t[(M-1&511)*512+d];s[u*4]=f(.5+c(b*.44)),s[u*4+1]=f(.5+c(R*.44)),s[u*4+2]=f(.55+t[u]*.045),s[u*4+3]=f(.5+n[u])}let m=new Kn(s,512,512,Mn);m.wrapS=m.wrapT=Zi,m.magFilter=Yt,m.minFilter=gi,m.generateMipmaps=!0,m.anisotropy=2,m.needsUpdate=!0;let h=512/4,g=new Uint8Array(h*h*4);for(let M=0;M<h;M++)for(let d=0;d<h;d++)for(let u=0;u<4;u++){let b=0;for(let R=-2;R<6;R++)for(let y=-2;y<6;y++)b+=s[((M*4+R&511)*512+(d*4+y&511))*4+u];g[(M*h+d)*4+u]=Math.round(b/64)}let x=new Kn(g,h,h,Mn);return x.wrapS=x.wrapT=Zi,x.magFilter=x.minFilter=Yt,x.needsUpdate=!0,_t.uSoft.value=x,m}var S_=`
attribute vec4 nrm; attribute vec4 col;
uniform vec3 uTint; uniform float uFreq, uHaze, uTime;
invariant gl_Position; // so pieces drawn in different ways still meet exactly, with no pinholes between them
centroid varying vec3 vN; centroid varying vec3 vC; centroid varying vec3 vS; varying vec3 vV; varying vec2 vUv;
#ifdef ROUND
varying vec3 vO; varying vec3 vM;
#endif
#ifdef NECK
uniform vec3 uP[4];
#endif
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
  vV = cameraPosition - w.xyz;
  #ifdef BACKDROP
    float fog = uHaze;
  #else
    float fog = smoothstep(70.0, 270.0, length(vV)); fog = fog * 0.92;
  #endif
  vS = vec3(col.a, nrm.w, fog);
  #ifdef GROUND
    vUv = w.xz * 0.05;
  #else
    vUv = vec2(position.x - position.z * 0.3, position.y - position.z * 0.9) * uFreq; // laid on from above and behind, where it is seen from, so dents stay round
  #endif
  #ifdef ROUND
    vO = position; vM = nrm.xyz;
  #endif
  gl_Position = projectionMatrix * viewMatrix * w;
}`,b_=`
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
}`;function lt({tint:i=[1,1,1],lump:e=.5,freq:t=.62,glow:n=0,ground:s=!1,water:r=!1,neck:o=null,paint:a=!1,round:l=a,backdrop:c=!1,haze:f=.3,tracks:m=!1,foam:h=!1}={}){let g=new Zt({vertexShader:S_,fragmentShader:b_,defines:{},uniforms:{..._t,uTint:{value:new J(...i)},uLump:{value:e},uFreq:{value:t},uGlow:{value:n},uHaze:{value:f}}});return(s||r)&&(g.defines.GROUND=1),r&&(g.defines.WATER=1),o&&(g.defines.NECK=1,g.uniforms.uP={value:o}),a&&(g.defines.PAINT=1,g.uniforms.uKind={value:0}),l&&(g.defines.ROUND=1),c&&(g.defines.BACKDROP=1),m&&(g.defines.TRACKS=1),h&&(g.defines.FOAM=1),g}function yi(i,e=.62){return new Zt({blending:Ya,blendSrc:ro,blendDst:Ja,blendSrcAlpha:ro,blendDstAlpha:Za,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3,uniforms:{map:{value:i},k:{value:e},uShade:_t.uShade},vertexShader:`varying vec3 vT; void main(){ mat4 m = modelMatrix;
      #ifdef USE_INSTANCING
        m = m * instanceMatrix;
      #endif
      vec4 w = m * vec4(position,1.0); vT = vec3(uv, 1.0 - smoothstep(60.0, 200.0, length(cameraPosition - w.xyz))); gl_Position = projectionMatrix * viewMatrix * w; }`,fragmentShader:"uniform sampler2D map; uniform float k, uShade; varying vec3 vT; void main(){ gl_FragColor = vec4(mix(vec3(1.0), vec3(0.36, 0.15, 0.27), texture2D(map, vT.xy).r * k * uShade * vT.z), 1.0); }"})}function lf(){let i=new Ke(new jr(1,48,18,0,Math.PI*2,0,Math.PI*.53),new Zt({side:ln,depthWrite:!1,uniforms:{uSoft:_t.uSoft,uSunDir:_t.uSunDir,uFogC:_t.uFogC,uStorm:_t.uStorm,uFlash:_t.uFlash},vertexShader:`varying vec3 vD; varying vec2 vT; void main(){ vD = position; float across = atan(position.x, abs(position.z) + 1e-4); vT = vec2(across * 0.55 + position.y * 0.5, position.y * 1.35 + 0.42); // mirrored behind you, so there's no join
      vec4 p = projectionMatrix * mat4(mat3(viewMatrix)) * vec4(position, 1.0); gl_Position = p.xyww; }`,fragmentShader:`varying vec3 vD; varying vec2 vT; uniform vec3 uSunDir, uFogC; uniform float uStorm, uFlash; uniform sampler2D uSoft;
      void main(){
        vec3 d = vD; vec4 t = texture2D(uSoft, vT);
        float y = max(d.y + (t.a - 0.5) * 0.026 + (t.z - 0.55) * 0.012, 0.0);
        vec3 c = mix(vec3(0.957,0.694,0.396), vec3(0.892,0.700,0.462), smoothstep(0.0, 0.07, y));
        c = mix(c, vec3(0.725,0.690,0.625), smoothstep(0.05, 0.14, y));
        c = mix(c, vec3(0.440,0.655,0.735), smoothstep(0.115, 0.215, y));
        c = mix(c, vec3(0.285,0.615,0.755), smoothstep(0.20, 0.40, y));
        float s = max(dot(d, uSunDir), 0.0); s *= s; s *= s; s *= s; c += vec3(0.13, 0.075, 0.01) * s * s; // paler clay around the sun
        c = mix(c, mix(sqrt(uFogC), vec3(0.36, 0.39, 0.49), smoothstep(0.0, 0.30, y)), uStorm * 0.94) + uFlash * vec3(0.20, 0.19, 0.24); // clouds over; lightning glows softly
        c *= 1.0 + dot(vec2(0.5) - t.xy, vec2(-0.5, 0.86)) * 0.11 + (t.z - 0.55) * 0.05;
        gl_FragColor = vec4(c, 1.0);
      }`}));return i.frustumCulled=!1,i.renderOrder=-10,i}function Hh(i){let e=new Uint32Array(i,0,1)[0],t=JSON.parse(new TextDecoder().decode(new Uint8Array(i,4,e))),n=4+e,s={};for(let r in t){let o=t[r],a=new Int16Array(i,n+o.p,o.n*4),l=new Float32Array(o.n*3),c=o.s/32767;for(let f=0;f<o.n;f++)l[f*3]=a[f*4]*c,l[f*3+1]=a[f*4+1]*c,l[f*3+2]=a[f*4+2]*c;s[r]={n:o.n,pos:l,nrm:new Int8Array(i,n+o.r,o.n*4),col:new Uint8Array(i,n+o.c,o.n*4),idx:new Uint16Array(i,n+o.i,o.t)}}return s}function Ut(i){let e=new an;return e.setAttribute("position",new Vt(i.pos,3)),e.setAttribute("nrm",new Vt(i.nrm,4,!0)),e.setAttribute("col",new Vt(i.col,4,!0)),e.setIndex(new Vt(i.idx,1)),e.computeBoundingSphere(),e}function Mi(i){let e=0,t=0;for(let o of i)e+=o.m.n,t+=o.m.idx.length;let n={n:e,pos:new Float32Array(e*3),nrm:new Int8Array(e*4),col:new Uint8Array(e*4),idx:e>65535?new Uint32Array(t):new Uint16Array(t)},s=0,r=0;for(let{m:o,x:a=0,y:l=0,z:c=0,s:f=1,r:m=0,tint:h=1}of i){let g=Math.cos(m)*f,x=Math.sin(m)*f,M=Math.cos(m),d=Math.sin(m);for(let u=0;u<o.n;u++){let b=s+u,R=o.pos[u*3],y=o.pos[u*3+2],C=o.nrm[u*4],S=o.nrm[u*4+2];n.pos[b*3]=R*g+y*x+a,n.pos[b*3+1]=o.pos[u*3+1]*f+l,n.pos[b*3+2]=y*g-R*x+c,n.nrm[b*4]=C*M+S*d,n.nrm[b*4+1]=o.nrm[u*4+1],n.nrm[b*4+2]=S*M-C*d,n.nrm[b*4+3]=o.nrm[u*4+3];for(let p=0;p<3;p++)n.col[b*4+p]=Math.min(255,o.col[u*4+p]*h);n.col[b*4+3]=o.col[u*4+3]}for(let u=0;u<o.idx.length;u++)n.idx[r+u]=o.idx[u]+s;s+=o.n,r+=o.idx.length}return n}var vt=480,jt=60,It=4.7,En=450,uf=8,Mo=205,ql=275,Xh=160,cf=(i,e)=>(i=(i%vt+vt)%vt,Math.abs(i-En)<17||Math.abs(i-Mo)<17&&Math.abs(e)<24||Math.abs(i-ql)<14&&e>2&&e<15||Math.abs(i-Xh)<14&&Math.abs(e)<9),Oi=Math.PI*2/vt,Ft=i=>15*Math.sin(Oi*i)+6*Math.sin(3*Oi*i+1),Ts=i=>15*Oi*Math.cos(Oi*i)+18*Oi*Math.cos(3*Oi*i+1),yo=i=>()=>(i=i*16807%2147483647,i/2147483647),qh=(i,e)=>.22*Math.sin(Oi*17*i+e)+.14*Math.sin(Oi*41*i+e*2.3)+.075*Math.sin(Oi*97*i+e*5.1),Hn=i=>[1,3,5].map(e=>parseInt(i.slice(e,e+2),16)),kn=Hn("#ff9d5c"),Sn=Hn("#c45f40"),Wl=Hn("#ad4f36"),Xl=Hn("#db7a50");function w_(i,e){let t=[[-75,0,0,kn],[-32,0,0,kn],[-14,0,0,kn],[-It-.16,0,.15,kn,1],[-It-.03,.02,1.1,kn,1],[-It,.05,1.5,Xl,1],[-It+.14,.13,.55,Xl,1],[-It+.36,.15,-.1,Sn,1],[-It+.68,.07,-.32,Sn,1],[-It+1.15,0,-.04,Sn,1],[-1.62,.02,.1,Sn],[-1.42,.02,-.55,Sn,0,.3],[-1.28,0,-.2,Wl,0,1],[-.68,0,.2,Wl,0,1],[-.54,.02,.55,Sn,0,.3],[-.34,.02,-.1,Sn],[.34,.02,.1,Sn],[.54,.02,-.55,Sn,0,.3],[.68,0,-.2,Wl,0,1],[1.28,0,.2,Wl,0,1],[1.42,.02,.55,Sn,0,.3],[1.62,.02,-.1,Sn],[It-1.15,0,.04,Sn,2],[It-.68,.07,.32,Sn,2],[It-.36,.15,.1,Sn,2],[It-.14,.13,-.55,Xl,2],[It,.05,-1.5,Xl,2],[It+.03,.02,-1.1,kn,2],[It+.16,0,-.15,kn,2],[14,0,0,kn],[32,0,0,kn],[75,0,0,kn]],n=(e+1)*t.length,s=new Float32Array(n*3),r=new Int8Array(n*4),o=new Uint8Array(n*4),a=[],l=0;for(let c=0;c<=e;c++)for(let f=0;f<t.length;f++,l++){let m=i*jt+c/e*jt,[h,g,x,M,d,u=0]=t[f],b=Math.min(1,Math.max(0,(Math.abs((m%vt+vt)%vt-En)-9.6)/3)),R=g*b,y=x*b;s.set([Ft(m)+h+(d?qh(m,d):0),R,-c/e*jt],l*3);let C=Math.hypot(y,1);if(r.set([-y/C*127,127/C,0,127-32*u],l*4),o.set([M[0],M[1],M[2],255],l*4),c<e&&f<t.length-1){let S=l,p=l+t.length;a.push(S,S+1,p,p,S+1,p+1)}}return{n,pos:s,nrm:r,col:o,idx:new Uint16Array(a)}}var Vh=i=>En+6*Math.sin(i*.03)*Math.min(1,Math.abs(i)/14),Gh=i=>uf+1.4*Math.sin(i*.06+1)*Math.min(1,Math.abs(i)/10);function E_(i){let e=[230,185,145,115,92,75,60,52,45,39,34,29,25,21,18,15,12.5,10,8,6,It+.01,It,3,1.5],t=[...e.map(d=>-d),0,...e.slice().reverse()],n=Hn("#c98350"),s=Hn("#9c4a30"),r=Hn("#3f9fd8"),o=Hn("#2f86c6"),a=Vh,l=Gh,c=[],f=[],m=[],h=[],g=(d,u,b,R,y)=>{let C=Math.abs(u)<It+.1&&Math.abs(u)>It-.1;c.push(Ft(d)+u+(C?qh(d,u<0?1:2):0),b,-(d-420));let S=Math.hypot(1,R);f.push(0,127/S,R/S*127,127),m.push(...y,255)},x=d=>{let u=c.length/3;d.forEach((b,R)=>t.forEach((y,C)=>{if(b(y),R&&C){let S=u+R*t.length+C,p=S-t.length,T=c[S*3+2]<c[p*3+2];h.push(...T?[p-1,p,S-1,p,S,S-1]:[p-1,S-1,p,p,S-1,S])}}))},M=d=>Math.abs(d)<=It;if(i)x([-1,-.6,0,.6,1].map(d=>u=>g(a(u)+d*(l(u)-.1),u,.075,0,Math.abs(d)===1?r:o)));else for(let d of[-1,1])x([[3.6,-.03,0],[2.2,.1,-.1],[1.1,.2,0],[.3,.13,.35],[-.5,-.06,.3]].map(([u,b,R],y)=>C=>g(a(C)+d*(l(C)+u),C,b<0?b:b*(M(C)?.45:1),R*d*(M(C)?.5:1),M(C)?y>2?s:Sn:y>2?n:kn)));return{n:c.length/3,pos:new Float32Array(c),nrm:new Int8Array(f),col:new Uint8Array(m),idx:new Uint16Array(h)}}function Wh(i,e,t,n,s,r){let o=(t+1)*n,a={n:o,pos:new Float32Array(o*3),nrm:new Int8Array(o*4),col:new Uint8Array(o*4),idx:new Uint16Array(t*(n-1)*6)},l=Hn(s),c=Hn(r),f=(m,h)=>{let g=Math.min(1,Math.max(0,m/t)),x=i(g),M=i(Math.min(1,g+.01)),d=i(Math.max(0,g-.01)),u=M[0]-d[0],b=M[1]-d[1],R=Math.hypot(u,b)||1,y=-.25+h/(n-1)*(Math.PI+.5),C=e(g,y);return[x[0]-b/R*Math.cos(y)*C,Math.sin(y)*C*.82,x[1]+u/R*Math.cos(y)*C]};for(let m=0,h=0,g=0;m<=t;m++)for(let x=0;x<n;x++,h++){let M=f(m,x),d=f(Math.max(0,m-.3),x),u=f(Math.min(t,m+.3),x),b=f(m,x-.3),R=f(m,x+.3),y=u.map((D,I)=>D-d[I]),C=R.map((D,I)=>D-b[I]),S=[y[1]*C[2]-y[2]*C[1],y[2]*C[0]-y[0]*C[2],y[0]*C[1]-y[1]*C[0]],p=Math.hypot(...S)||1;S=S.map(D=>D/p),S[1]<0&&x>0&&x<n-1&&(S=S.map(D=>-D));let T=Math.min(1,Math.max(0,1.15-M[1]/(e(.5,1.5)*.6)));a.pos.set(M,h*3),a.nrm.set([S[0]*127,S[1]*127,S[2]*127,127-T*45],h*4),a.col.set([...l.map((D,I)=>D+(c[I]-D)*T),255-T*105],h*4),m&&x&&(a.idx.set([h-n-1,h-1,h-n,h-n,h-1,h],g),g+=6)}return a}function T_(){let i=yo(77),e=[];for(let t=0;t<4;t++)for(let n=-64+i()*5;n<64;n+=6.4+i()*3.6){let s=Vh(n)+((t-1.5)/1.9+(i()-.5)*.12)*(Gh(n)-.6),r=1.5+i()*1.5,o=i()*9,a=(i()-.5)*.22,l=.2+i()*.1,c=Math.abs(n)<36,f=m=>.3*Math.sin((m*2-1)*2.4+o);for(let m of[0,1]){let h=r*(m?.78:1),g=m?-.3-l*.5:0;e.push({m:Wh(x=>[-Math.cos(x*Math.PI)*h+g*.7,f(.5-.5*Math.cos(x*Math.PI))+g],(x,M)=>l*(m?1.05:1)*Math.sqrt(Math.sin(x*Math.PI))*(1-.25*Math.cos(x*Math.PI)**2)*(1+.13*Math.sin(x*9+o)+.08*Math.sin(x*17+M*2+o))+.004,c?11:7,c?6:5,m?"#4fa3d8":"#a3d3ea","#2f7fbd"),x:Ft(s)+n,y:.075,z:-(s-420),r:a})}}for(let t of[-1,1])e.push({m:Wh(n=>{let s=-66+n*132,r=Vh(s)+t*(Gh(s)+.04+.07*Math.sin(s*1.7+t));return[Ft(r)+s,-(r-420)]},(n,s)=>{let r=-66+n*132;return .25*(1+.16*Math.sin(r*2.1+t)+.12*Math.sin(r*3.3+t*2+s)+.06*Math.sin(r*.7))*Math.min(1,(66.3-Math.abs(r))/6)},180,5,"#9fd0e8","#4a92c4"),y:.045});return Mi(e)}function A_(){let i=[];for(let e of[-1,1])for(let t of[-1,1]){let n=uf+.35,s=15,r=Wh(o=>{let a=En+t*R_(n,s,o);return[Ft(a)+e*(It-.3)+qh(a,e<0?1:2),-(a-420)]},o=>.36*Math.min(1,o*7+.35,(1-o)*2.2+.1)*(1+.07*Math.sin(o*11+e+t)),18,7,"#cd6847","#c86244");for(let o=3;o<r.nrm.length;o+=4)r.nrm[o]=127,r.col[o]=255;i.push({m:r,y:-.13})}return i}var R_=(i,e,t)=>i+(e-i)*t;function hf(i,e,t,n=e){let s=yo(i*7919+13),r=[2,3,5].map(x=>[x,s()*6.283,.13/Math.sqrt(x)*(.6+.8*s())]),o=18,a=[[1,-.02,1.4],[.975,.7,.8],[.9,1,.08]],l=[],c=[],f=[],m=[];a.forEach(([x,M,d],u)=>{for(let b=0;b<=o;b++){let R=b/o*Math.PI*2,y=x*r.reduce((S,[p,T,D])=>S+D*Math.sin(p*R+T),1),C=Math.hypot(1,d);if(l.push(Math.cos(R)*y,M*t,Math.sin(R)*y*.8),c.push(Math.cos(R)*d/C*127,127/C,Math.sin(R)*d/C*127,127),f.push(...u<2?n:e,u?255:190),u&&b<o){let S=u*(o+1)+b,p=S-o-1;m.push(p,S,p+1,p+1,S,S+1)}}});let h=l.length/3,g=(a.length-1)*(o+1);l.push(0,t*.92,0),c.push(0,127,0,127),f.push(...e,255);for(let x=0;x<o;x++)m.push(g+x,h,g+x+1);return{n:h+1,pos:new Float32Array(l),nrm:new Int8Array(c),col:new Uint8Array(f),idx:new Uint16Array(m)}}function C_(i,e){let t=i.length,n=new Float32Array(t*12),s=new Float32Array(t*8),r=new Uint16Array(t*6);i.forEach(({name:a,x:l,z:c,s:f},m)=>{let h=Es[a]*f,g=e.indexOf(a),x=g%4/4,M=1-(g>>2)/4;[[-1,-1],[1,-1],[1,1],[-1,1]].forEach(([d,u],b)=>{n.set([l+d*h,.02,c+u*h],(m*4+b)*3),s.set([x+(d+1)/8,M-(u+1)/8],(m*4+b)*2)}),r.set([0,2,1,0,3,2].map(d=>d+m*4),m*6)});let o=new an;return o.setAttribute("position",new Vt(n,3)),o.setAttribute("uv",new Vt(s,2)),o.setIndex(new Vt(r,1)),o.computeBoundingSphere(),o}function df(i,e,t){let n={ground:lt({ground:!0,lump:.5}),floor:lt({ground:!0,tracks:!0,lump:.5}),dunes:lt({round:!0,lump:.55,freq:.085}),stuff:lt({lump:.5,freq:.24}),back:lt({backdrop:!0,round:!0,lump:.6,freq:.014,haze:.3}),foam:lt({foam:!0,round:!0,lump:.6,freq:.3}),shade:yi(t,.6)};n.shade.depthTest=!1,n.dunes.uniforms.uTint=n.floor.uniforms.uTint=n.ground.uniforms.uTint;let s=lt({water:!0,lump:.5}),r=lt({ground:!0,lump:.4}),o=Object.keys(Es),a=[],l=[],c=null,f=Hn("#3f97cc"),m=Hn("#7cc3e6");for(let L=0;L<vt/jt;L++){let N=yo(1e3+L*77),U=[],V=[],Z=[],ie=[],G=[],Q=yo(500+L*131),$=(oe,re,ge,Ee,Oe,Ie,He=.25)=>{for(let qe=0;qe<12;qe++){let Ve=N()*jt,mt=L*jt+Ve,A=re*(ge+(Ee-ge)*Math.pow(N(),1.4)),Je=Oe+(Ie-Oe)*N(),Ge=Ft(mt)+A,Tt=-Ve,nt=(oe.startsWith("gum")?5.5:1.6)*Je;if(!(cf(mt,A)||Math.abs(A)-Math.abs(Ts(mt))*2<ge-.5||U.some(ke=>Math.hypot(ke.x-Ge,ke.z-Tt)<nt+ke.room))){U.push({n:oe,x:Ge,z:Tt,s:Je,r:(N()-.5)*He*2,tint:.94+N()*.1,room:nt*.6}),Es[oe]&&V.push({name:oe,x:Ge,z:Tt,s:Je});return}}},he=()=>N()<.5?-1:1,ye=oe=>oe[Math.floor(N()*oe.length)];for(let oe of[-1,1])if(Q()<.75){let re=Q()*jt,ge=L*jt+re,Ee=oe*(34+Q()*22),Oe=.8+Q()*.6;if(Math.abs((ge%vt+vt)%vt-En)<32)continue;let Ie=Ft(ge)+Ee;U.push({x:Ie,z:-re,room:11*Oe}),ie.push({x:Ie,z:-re,s:Oe,r:(Q()-.5)*.9}),V.push({name:"dune",x:Ie,z:-re,s:Oe})}for(let oe=0;oe<13;oe++){let re=Q()*jt,ge=L*jt+re,Ee=1.6+Q()*Q()*5,Oe=Q()<.5?-1:1,Ie=Oe*(It+3.6+Ee*1.3+Q()*34);if(Math.abs((ge%vt+vt)%vt-En)<14+Ee*1.3||Math.abs(Ie)-Math.abs(Ts(ge))*Ee<It+Ee*1.3)continue;let He=[[238,124,68],[255,184,122],[226,112,62],[255,172,104]][Math.floor(Q()*4)];Z.push({m:hf(L*20+oe,He,.15/Ee),x:Ft(ge)+Ie,z:-re,s:Ee,r:Q()*6})}for(let oe=0;oe<5;oe++){let re=(oe+.2+Q()*.6)*jt/5,ge=L*jt+re,Ee=.7+Q()*.9,Oe=(Q()-.5)*2*(oe%2?9:3.6);cf(ge,Oe)||(G.push({m:hf(L*9+oe+700,f,.06/Ee,m),x:Ft(ge)+Oe,z:-re,s:Ee,r:Q()*6,y:.012}),l.push({s:ge,o:Oe,r:Ee}))}for(let oe=0;oe<6;oe++)$(ye(["gum1","gum2","gum3"]),oe%2?1:-1,12,52,.85,1.2);for(let oe=0;oe<13;oe++)$("spinifex",he(),11,34,.8,1.45,3);for(let oe=0;oe<4;oe++)$(ye(["rock1","rock2"]),oe%2?1:-1,12.8,28,.7,1.7);$("mound",he(),13,26,.9,1.3);for(let oe=0;oe<26;oe++){let re=N()*jt,ge=L*jt+re,Ee=he(),Oe=Ee*(It+.5+N()*N()*6.5),Ie=.12+N()*.24,He=N()<.5?[205,98,62]:[240,188,138];Math.abs(ge-En)<13||U.push({n:"crumb",c:He,x:Ft(ge)+Oe,y:Ie*.25,z:-re,s:Ie,r:N()*6,room:0})}let Ce=new Mt,pe=["","Far"].map(oe=>{let re=new Mt,ge=new Ke(Ut(Mi([{m:w_(L,oe?24:60)},...Z,...L===Math.floor(En/jt)?A_():[]])),n.floor);if(ge.renderOrder=-7,re.add(ge,new Ke(Ut(Mi(U.filter(Ee=>Ee.n).map(({n:Ee,c:Oe,...Ie})=>{let He=e[Ee+oe];return{...Ie,m:Oe?{...He,col:He.col.map((qe,Ve)=>(Ve&3)===3?qe:Oe[Ve&3])}:He}}))),n.stuff)),ie.length){let Ee=new Ke(Ut(Mi(ie.map(Oe=>({...Oe,m:e["dune"+oe]})))),n.dunes);Ee.renderOrder=-1,re.add(Ee)}return Ce.add(re),re}),B=new Ke(C_(V,o),n.shade);if(B.renderOrder=-4,Ce.add(B),L===Math.floor(En/jt)&&(c=new Ke(Ut(T_()),n.foam),c.frustumCulled=!1,Ce.add(c)),L===Math.floor(En/jt))for(let oe of[!1,!0]){let re=new Ke(Ut(E_(oe)),oe?s:n.ground);re.renderOrder=oe?-5:-6,Ce.add(re)}let te=new Ke(Ut(Mi(G)),r);te.renderOrder=-5,te.visible=!1,Ce.add(te),i.add(Ce),a.push({g:Ce,detail:pe,pool:te})}let h=yo(5),g=[];[[-.75,1,1],[-.2,2,.9],[.3,1,1.25],[.62,2,1.25],[1.25,1,.9],[1.9,2,1.1],[2.5,1,1.05],[3.1,2,1],[3.7,1,1.1],[4.35,2,1.2],[4.95,1,.8]].forEach(([L,N,U])=>g.push({m:e["hill"+N],x:Math.sin(L)*265,z:-Math.cos(L)*265,y:-1,s:U,r:-L}));let x=new Ke(Ut(Mi(g)),n.back);x.frustumCulled=!1;let M=[];for(let L=0;L<11;L++){let N=L/11*6.283+h()*.3-.2,U=42+h()*34;M.push({m:e[L%2?"cloud1":"cloud2"],x:Math.sin(N)*270,y:U,z:-Math.cos(N)*270,s:1.5+h()*1,r:-N})}let d=new Ke(Ut(Mi(M)),lt({backdrop:!0,round:!0,lump:.7,freq:.05,haze:.12,glow:.1}));d.frustumCulled=!1;let u=40,b=[],R=[],y=[],C=[],S=[30,70,130,200,320];S.forEach((L,N)=>{for(let U=0;U<=u;U++){let V=U/u*Math.PI*2;if(b.push(Math.sin(V)*L,-.14,-Math.cos(V)*L),R.push(0,127,0,127),y.push(...kn,255),N<S.length-1&&U<u){let Z=N*(u+1)+U,ie=Z+u+1;C.push(Z,Z+1,ie,ie,Z+1,ie+1)}}});let p=new Ke(Ut({pos:new Float32Array(b),nrm:new Int8Array(R),col:new Uint8Array(y),idx:new Uint16Array(C)}),n.ground);p.frustumCulled=!1,p.renderOrder=-8;let T=lf(),D=new Ke(Ut(e.sun),lt({backdrop:!0,round:!0,lump:.07,freq:.07,haze:0,glow:.42,tint:[1.02,1.02,1.15]}));D.frustumCulled=!1,D.renderOrder=-9.5,D.scale.setScalar(37),D.rotation.y=Math.atan2(-vo.x,-vo.z);let I=!1;return x.renderOrder=d.renderOrder=-9,i.add(x,d,p,T,D),{ground:n.ground,clouds:d.material,pools:l,sun:D,rainy(L){for(let N of a)N.pool.visible=I||L},update(L,N,U,V=!1){let Z=V?380:200,ie=V?-240:-jt-40;for(let Q=0;Q<a.length;Q++){let $=Q*jt-L;$-=Math.floor(($+Z)/vt)*vt;let he=a[Q],ye=$>62||$<ie;he.g.position.z=-(L+$),he.detail[0].visible=I||!ye,he.detail[1].visible=I||ye}let G=c.parent.position.z-N.z;c.visible=I||(V?G>-62&&G<220:G>-220&&G<62),D.position.copy(N).addScaledVector(vo,290),x.position.set(N.x*.85,0,N.z),p.position.set(N.x,0,N.z),d.position.copy(x.position),d.rotation.y=U*.002},showAll(L){I=L;for(let N of a)N.pool.visible=L;for(let N of a)N.g.traverse(U=>{U.frustumCulled=!L})}}}var it,is,xr;function So(){if(it){it.state==="suspended"&&it.resume();return}let i=window.AudioContext||window.webkitAudioContext;if(!i)return;it=new i,is=it.createGain(),is.gain.value=.5,is.connect(it.destination);let e=it.createOscillator(),t=it.createOscillator(),n=it.createBiquadFilter(),s=it.createGain(),r=it.createOscillator(),o=it.createGain();e.type="sawtooth",e.frequency.value=52,t.type="triangle",t.frequency.value=104,n.type="lowpass",n.frequency.value=260,s.gain.value=0,r.frequency.value=13,o.gain.value=.02,r.connect(o),o.connect(s.gain),e.connect(n),t.connect(n),n.connect(s),s.connect(is),e.start(),t.start(),r.start(),xr={o1:e,o2:t,g:s,putt:r,pg:o}}function Zl(i,e){if(!it)return;let t=it.currentTime;xr.g.gain.setTargetAtTime(i?.075:0,t,.2),xr.pg.gain.setTargetAtTime(i?.025:0,t,.2),xr.o1.frequency.setTargetAtTime(50+e*16,t,.12),xr.o2.frequency.setTargetAtTime(100+e*32,t,.12),xr.putt.frequency.setTargetAtTime(12+e*5,t,.12)}function Ot(i,e,t,n,s="sine",r=1){if(!it)return;let o=it.currentTime+e,a=it.createOscillator(),l=it.createGain();a.type=s,a.frequency.setValueAtTime(i,o),r!==1&&a.frequency.exponentialRampToValueAtTime(i*r,o+t),l.gain.setValueAtTime(1e-4,o),l.gain.exponentialRampToValueAtTime(n,o+.008),l.gain.exponentialRampToValueAtTime(1e-4,o+t),a.connect(l),l.connect(is),a.start(o),a.stop(o+t+.02)}var I_=[523,587,659,784,880,1047,1175,1319,1568,1760],Jl=i=>{let e=I_[i%10];Ot(e,0,.12,.3,"triangle"),Ot(e*1.5,.07,.35,.28,"triangle"),Ot(e*3,.07,.25,.06)},Rs=()=>Ot(260,0,.12,.16,"sine",2.2),_r=()=>Ot(150,0,.12,.2,"sine",.6),vr=()=>{Ot(420,0,.09,.3,"triangle",1.5),Ot(840,.06,.16,.2,"triangle")},Cs=()=>[523,659,784,1047,784,1047,1319].forEach((i,e)=>{Ot(i,.18+e*.1,e===6?.6:.16,.24,"triangle"),Ot(i/2,.18+e*.1,.16,.12,"square")}),ff=i=>{it&&(i?it.suspend():it.resume())},Yl,As,Yh=()=>{if(!Yl){Yl=it.createBuffer(1,it.sampleRate,it.sampleRate);let e=Yl.getChannelData(0);for(let t=0;t<e.length;t++)e[t]=Math.random()*2-1}let i=it.createBufferSource();return i.buffer=Yl,i.loop=!0,i};function bo(i){if(!(!it||!As&&i<.01)){if(!As){let e=Yh(),t=it.createBiquadFilter(),n=it.createBiquadFilter(),s=it.createGain();n.type="highpass",n.frequency.value=700,t.type="lowpass",t.frequency.value=4200,s.gain.value=0,e.connect(n),n.connect(t),t.connect(s),s.connect(is),e.start(),As={g:s,v:0}}Math.abs(i-As.v)<.02&&(i>0||As.v===0)||(As.v=i,As.g.gain.setTargetAtTime(i*.13,it.currentTime,.25))}}function pf(i=1){if(!it)return;let e=it.currentTime,t=Yh(),n=it.createBiquadFilter(),s=it.createGain();t.playbackRate.value=.5,n.type="lowpass",n.frequency.setValueAtTime(260,e),n.frequency.exponentialRampToValueAtTime(90,e+3),s.gain.setValueAtTime(1e-4,e),[[.18,.75],[.42,.4],[.75,.62],[1.15,.3],[1.5,.42],[2.2,.14],[3.3,1e-4]].forEach(([r,o])=>s.gain.exponentialRampToValueAtTime(Math.max(1e-4,o*i),e+r)),t.connect(n),n.connect(s),s.connect(is),t.start(e,Math.random()*.5),t.stop(e+3.4)}function ss(i,e,t,n,s,r=1){if(!it)return;let o=it.currentTime+i,a=Yh(),l=it.createBiquadFilter(),c=it.createGain();l.type="bandpass",l.Q.value=r,l.frequency.setValueAtTime(n,o),l.frequency.exponentialRampToValueAtTime(s,o+e),c.gain.setValueAtTime(1e-4,o),c.gain.exponentialRampToValueAtTime(t,o+.015),c.gain.exponentialRampToValueAtTime(1e-4,o+e),a.connect(l),l.connect(c),c.connect(is),a.start(o,Math.random()*.5),a.stop(o+e+.02)}var mf=()=>{ss(0,.7,.5,1800,500,.7),ss(.08,.5,.25,3500,1200,.8)},gf=()=>{Ot(150,0,.55,.3,"sawtooth",.7),Ot(226,.02,.5,.14,"triangle",.7)},xf=()=>{ss(0,.12,.7,900,300,2),Ot(120,0,.14,.4,"triangle",.5),ss(.14,.08,.4,700,300,2)},_f=()=>{for(let i=0;i<4;i++)ss(.45+i*.32,.12,.35,650,350,2)},Zh=()=>{for(let i=0;i<6;i++)ss(i*.07,.07,.35,i%2?2600:1700,i%2?1800:2600,5)},yr=()=>{ss(0,.25,.4,400,1500,3),Ot(180,.02,.2,.35,"sine",2.6),Ot(520,.2,.12,.25,"triangle",1.5)},wo=()=>{Ot(440,0,.16,.22,"triangle",.8),Ot(330,.15,.3,.22,"triangle",.7)},vf=i=>{for(let e=0;e<i;e++)Ot(1500+e*379%900,.06+e*.07,.14,.12,"triangle")},$l=i=>{for(let e=0;e<i;e++)Ot(1100-e*60,e*.11,.12,.2,"triangle");Ot(1320,i*.11+.05,.4,.25,"triangle"),Ot(1980,i*.11+.05,.35,.12)},yf=()=>{Ot(190,0,.6,.12,"sawtooth",1.7),ss(0,.5,.12,500,900,6)},Kl=()=>[1047,1319,1568,2093,2637,3136].forEach((i,e)=>Ot(i,.35+e*.07,.5,.13)),Mf=()=>{Ot(300,0,1.1,.25,"triangle",4),Ot(303,0,1.1,.15,"sine",4)};var fn=vt*2+Xh,Ps=[{at:Mo,side:-1},{at:Mo+vt,side:1}],rs=[{at:En,sharks:1},{at:En+vt,sharks:2}],Sr=[{at:ql},{at:ql+vt}],P_=["hatBush","hatCap","hatPink"],Sf=fn-8.5,jl=1.7,bf=1,L_=8.5,Eo=2.5,wf=5,{min:Mr,max:Si,abs:ei,sin:ft,cos:ec,exp:D_,atan2:N_,asin:U_,floor:F_,PI:Vn,random:bi,sign:O_}=Math,bn=(i,e,t)=>i<e?e:i>t?t:i,Is=(i,e,t)=>i+(e-i)*t,Bi=(i,e)=>1-D_(-i*e),Gn=i=>(i=bn(i,0,1),i*i*(3-2*i)),wi=(i=0,e=0,t=0)=>new J(i,e,t),Ef=[[Ps[0],{...Ps[0],at:Mo-vt}],[rs[0],{...rs[0],at:En-vt}]],Tf=(i,e,t)=>i<e&&i>-t,tc=275;function Af({scene:i,M:e,geo:t,bigShadow:n,blob:s,G:r,ptr:o,camera:a,act:l}){let c=(me,le,_e)=>{let E=new Ke(t[me]||(t[me]=Ut(e[me])),le);return E.frustumCulled=!1,_e.add(E),E},f=(me,le=1)=>{let _e=Bh[me]*le,E=new yn(_e*2,_e*2),v=Object.keys(Bh).indexOf(me),k=E.attributes.uv;E.rotateX(-Vn/2);for(let H=0;H<4;H++)k.setXY(H,(v+k.getX(H))/4,k.getY(H));let ce=new Ke(E,yi(n,.66));return ce.position.y=.06,ce.renderOrder=-4,ce.frustumCulled=!1,i.add(ce),ce},m=me=>Ft(r.s+me-r.run),h=me=>-(r.s+me-r.run),g=lt({lump:.5,freq:.2,round:!0}),x=lt({lump:.4,freq:.6,round:!0}),M=[wi(),wi(),wi(),wi()],d=new Mt;i.add(d),c("dinoBody",g,d),c("dinoNeck",lt({lump:.5,freq:.2,round:!0,neck:M}),d);let u=new Mt;u.rotation.order="YXZ",d.add(u),c("dinoHead",x,u);let b=c("dinoJaw",x,u);b.position.set(0,-.08,0);let R=c("hatBush",x,u);R.visible=!1;let y=[f("dinoLeft"),f("dinoRight")],C=new yn(1,1);C.rotateX(-Vn/2);let S=new Ke(C,yi(s,.85));S.renderOrder=-3,S.frustumCulled=!1,i.add(S);let p=wi(),T=wi(),D=wi(),I=wi(),L=wi(),N=null;function U(me,le){let _e=r.mode==="title",E=_e?Ef[0].find(De=>Tf(De.at-r.run,80,tc)):Ps.find(De=>r.run<De.at+34);if(d.visible=!!E&&E.at-r.run<tc,y.forEach((De,Me)=>{De.visible=d.visible&&(E.side<0?Me===0:Me===1)}),S.visible=d.visible,!d.visible){N=null;return}let v=E.side,k=m(E.at)+v*10.6,ce=h(E.at+2.6),H=m(E.at);(!N||N.d!==E)&&(N={d:E,t:99,how:null,lock:null},p.set(H+v*6.5,7.2,h(E.at-1)),R.visible=!1),d.position.set(k,.06*ft(le*1.7),ce),d.rotation.y=sf[v>0?0:1],y.forEach(De=>{De.position.x=k,De.position.z=ce});let ue=(E.at+1.3-r.run)/Si(r.speed,4);l.mateHead(L);let ee=3,j=.08+.05*ft(le*2),W=0;if(T.set(H+v*(6.2+.7*ft(le*.9)),7.1+.35*ft(le*1.3),h(E.at-1)),D.copy(L),!_e&&!N.how){let De=Me=>v*bn(v*Me,0,4.5);if(ue<2.7&&ue>.72)N.said||(N.said=!0,gf()),T.set(H+De(r.o)+v*.5,5.3+.2*ft(le*6),h(E.at-.6)),ee=4.5,j=.35+.15*ft(le*7);else if(ue<=.72){N.lock===null&&(N.lock=De(r.o+r.vo*.12),N.rear=0),N.rear+=me,j=.85;let Me=ei(r.o-N.lock),Se=Me<1.3?"hit":Me<2.9?"hat":"miss";ue>.42?(T.set(H+N.lock+v*.8,6.4,h(E.at-.2)),ee=9):(ee=13,ue>.14||Se==="miss"?T.set(H+N.lock,Se==="miss"?1.9:4.6,h(E.at)-.5):(T.copy(L),T.x+=v*.5,T.y+=Se==="hat"?1.75:2,T.z-=.7),D.set(T.x,T.y-3,T.z+1.2)),ue<=0&&V(E,Se==="hat"&&!r.hat?"miss":Se)}}if(N.how){N.t+=me;let De=N.t;if(N.how==="hat"&&De<2.3){T.set(H+v*Is(1.5,3.2,Gn(De)),Is(4.2,5.4,Gn(De*1.4)),h(Mr(E.at+5.5,r.run+1.5+De*1.6))),ee=6,D.copy(a.position),j=De<.35?.1:.25+.25*ft(De*20),W=.12*ft(De*10);let Me=De<1.6?1-F_(Si(0,De-.4)/.32)*.16:Si(0,1-(De-1.6)*5);R.visible=Me>.02,R.scale.setScalar(Si(Me,.01));let Se=-1.15+.2*ft(De*20),Ye=.8*Me;R.position.set(0,-.2-Ye*ec(Se),-1.75-.35*Me-Ye*ft(Se)),R.rotation.set(Se,0,0)}else N.how==="miss"&&De<1.2?(T.set(H+N.lock+v*.4*Gn(De*2),De<.45?1.8:3.4,h(E.at)-.5),ee=8,D.set(T.x,De<.45?-1.5:1.5,T.z+2),W=De>.45?.5*ft(De*24):0,j=.05+(De>.45?.2:0)):N.how==="hit"&&De<1.2?(T.set(H+v*3,5.6,h(E.at+2)),ee=7,j=.2+.2*ei(ft(De*14))):R.visible=!1}p.lerp(T,Bi(ee,me)),p.y=Si(p.y,.7),d.updateMatrixWorld(),I.copy(p),d.worldToLocal(I),u.position.copy(I);let xe=I.x,Re=I.y,P=I.z;I.copy(D),d.worldToLocal(I),I.x-=xe,I.y-=Re,I.z-=P,I.normalize();let se=bn(N_(-I.x,-I.z),-1.5,1.5)*.8,fe=bn(U_(bn(I.y,-1,1)),-1.2,.4),ve=Bi(10,me);u.rotation.y+=(se+W-u.rotation.y)*ve,u.rotation.x+=(fe-u.rotation.x)*ve,u.rotation.z=W*.6,b.rotation.x+=(-j-b.rotation.x)*Bi(22,me),M[0].set(0,3.55,.1),M[3].set(xe,Re,P);let be=u.rotation.y,we=u.rotation.x;M[2].set(xe+ft(be)*2.2*ec(we),Re+Si(.5,-ft(we)*2.4+.5),P+ec(be)*2.2*ec(we)),M[1].set(xe*.12,Si(6.6,Is(6.6,Re+.6,.35)),-2.9);let Fe=p.y/zn[1]*.6,de=bn(3.8-p.y*.2,1.8,3.6);S.position.set(p.x-zn[0]*Fe,.07,p.z-zn[2]*Fe),S.scale.set(de,1,de)}function V(me,le){N.how=le,N.t=0,xf(),le==="hat"?(R.geometry=t[r.hat],r.hat=null,r.lost=!0,r.shock=2,l.slow(2.6,1.9),_f(),l.count("hat")):le==="hit"?(l.hop(5),r.shock=1.2,l.slow(6,.7),l.spill(),l.count("hit")):(l.puffs(I.set(m(me.at)+N.lock,.3,h(me.at)),9),_r(),l.count("miss"))}let Z=lt({lump:.6,freq:.5,round:!0}),ie=lt({lump:.5,freq:.35,round:!0}),G=[0,1].map(()=>{let me=new Mt;c("shark",ie,me),i.add(me);let le=c("foam",Z,i);return{g:me,f:le,o:4,dir:1,y:-3,v:0,dip:0}}),Q=1.95,$=1.75,he=.02,ye=null,Ce=new Set;function pe(me,le){let _e=r.mode==="title",E=_e?Ef[1].find(H=>Tf(H.at-r.run,100,170)):rs.find(H=>r.run<H.at+26),v=rs.indexOf(E),k=E&&E.at-r.run<100,ce=!1;if(G.forEach((H,ue)=>{if(H.g.visible=!!k&&ue<E.sharks,H.f.visible=H.g.visible,!H.g.visible){H.y=-3;return}let ee=E.sharks>1?ue?1.7:-5.6:-5.2,j=E.sharks>1?ue?5.6:-1.7:5.2,W=E.at-r.run,xe=ye&&ye.k===H,Re=Is(ee,j,.5+.5*ft(le*.8+ue*2.2)),P=3.4;W<-3&&(Re=bn(Re,ee,j)),!_e&&W<40&&W>-1&&(r.mode==="collect"?Re=r.plan.cut===v&&ue===0?bn(r.o,ee,j):E.sharks>1?ue?j:ee:r.dodge>0?ee+1:j-1:(Re=bn(r.o,ee,j),P=E.sharks>1?2:2.4));let se=bn((Re-H.o)*3,-P,P);H.v+=(se-H.v)*Bi(5,me),xe||(H.o+=H.v*me),ei(H.v)>.3&&(H.dir=O_(H.v)),H.dip=Si(0,H.dip-me);let fe=-.95+.75*ft(le*4.2+ue*2.6),ve=E.at,be=!_e&&W<7&&W>-5&&ei(H.o-r.o)<3.2;if((H.dip>0||be)&&(fe=-3.4),xe){let de=ye.t,De=Gn((de-.2)/.2)*(1-Gn((de-1.5)/.22));fe=Is(-3.4,-.52+.26*ft(de*21),De),ve=r.run+he,H.dir=1,H.v=0,H.o=r.o-.2+.45*ft(de*10.5)}H.y=xe?fe:H.y+(fe-H.y)*Bi(be?18:9,me),H.g.position.set(m(ve)+H.o,H.y,h(ve));let we=H.dir>0?-Vn/2:Vn/2;H.turn=xe?we:(H.turn??we)+(we-(H.turn??we))*Bi(8,me),H.g.rotation.set(0,H.turn+(xe?0:.12*ft(le*7+ue)),xe?0:.08*ft(le*3.1));let Fe=Gn((H.y+2.5)/1.1);if(H.f.visible=Fe>.02,H.f.position.set(H.g.position.x,.06,H.g.position.z),H.f.rotation.y=H.turn,H.f.scale.set(Fe*(1+.08*ft(le*9)),Fe*(1+.25*ft(le*7+ue)),Fe*(1+.05*ft(le*8+1))),H.drip=(H.drip||0)-me,H.drip<0&&H.y>-1.3&&(H.drip=.07,l.drops(I.set(H.g.position.x+(bi()-.5)*1.4,.15,H.g.position.z+(bi()-.5)*.5),1,1.6,!0)),!_e&&!ye&&!Ce.has(v)&&r.run>=E.at-.25&&ue===E.sharks-1){Ce.add(v);let de=G.slice(0,E.sharks).find(De=>ei(De.o-r.o)<1.65);de?(ye={k:de,t:0},Zh(),l.slow(1.3,2.1),r.shock=2.3,l.count("cut")):l.count("swim")}}),E&&ei(E.at-r.run)<10&&(ce=!0),ye){let H=ye.t;ye.t+=me;let ue=ye.t;for(let ee of[.5,1,1.5])H<ee&&ue>=ee&&Zh();H<.7&&ue>=.7&&l.spill(),H<Q&&ue>=Q&&yr(),r.gap=ue<Q?$*Gn((ue-.02)/.3)+.03*ft(ue*40):$*(1-Gn((ue-Q)/.16))-.14*ft(bn((ue-Q-.16)/.3,0,1)*Vn),H<Q+.16&&ue>=Q+.16&&(ye.k.dip=2.5,l.hop(3.6),l.drops(I.set(m(r.run)+r.o,.3,h(r.run)),14,4)),ue>Q+.6&&(ye=null,r.gap=0)}return ce}let B=new Mt;i.add(B),c("stall",lt({lump:.45,freq:.4,round:!0}),B).scale.setScalar(bf);let te=f("stall",bf),oe=P_.map((me,le)=>{let _e=c(me,x,B);return{n:me,m:_e,up:0,x:(le-1)*1.42}}),re=null,ge=c("hatBush",x,i);ge.visible=!1;function Ee(me,le){let _e=Sr.find(v=>r.run<v.at+30);if(B.visible=te.visible=r.mode!=="title"&&!!_e&&_e.at-r.run<tc,!B.visible)return;B.position.set(m(_e.at)+L_,0,h(_e.at)),te.position.x=B.position.x,te.position.z=B.position.z,r.stage==="go"&&r.lost&&!re&&_e.at+1-r.run<.4&&_e.at+1-r.run>-3&&(re={q:_e,t:0,pick:1,done:-1},r.stage="shop",document.body.classList.add("shop"),l.price(Mr(wf,r.count)));let E=re&&re.done<0;if(re&&(re.t+=me),E&&o.seen){let v=Oe();v>=0&&(re.pick=v)}if(oe.forEach((v,k)=>{let ce=E&&re.pick===k;v.up+=((ce?1:0)-v.up)*Bi(12,me),v.m.geometry=t[v.n],v.m.visible=!(re&&re.done>=0&&re.pick===k),v.m.position.set(v.x,.91+v.up*(.3+.14*ei(ft(le*5))),.12),v.m.rotation.set(-.16,Vn+Is(.2*ft(le+k),.55*ft(le*3),v.up),0)}),re&&re.done>=0){let v=re.done;re.done+=me;let k=bn((re.done-.35)/.7,0,1);l.mateHead(L,!0);let ce=oe[re.pick];k<1?(ge.visible=!0,I.set(B.position.x+ce.x,1.3,B.position.z+.12).lerp(L,Gn(k)),I.y+=ft(k*Vn)*2.6,ge.position.copy(I),ge.rotation.set(0,Vn+Gn(k)*Vn*5,0)):(ge.visible=!1,r.hat||(r.hat=ce.n,r.lost=!1,l.party(1.4),Jl(6))),re.done>1.9&&(re=null,r.stage="go",document.body.classList.remove("shop"))}}let Oe=()=>{let me=-1,le=.34;return oe.forEach((_e,E)=>{_e.m.getWorldPosition(I),I.y+=.62,I.project(a);let v=Math.hypot((I.x-o.x)*a.aspect,I.y-o.y);v<le&&(le=v,me=E)}),me},Ie=new Mt,He=new Mt;i.add(Ie),Ie.scale.setScalar(jl),Ie.add(He),He.position.set(0,1.4,-1);let qe=c("chestBase",lt({lump:.45,freq:.5,round:!0}),Ie);qe.geometry.computeBoundingBox();let Ve=qe.geometry.boundingBox.max.x*jl,mt=qe.geometry.boundingBox.max.z*jl;c("chestLid",lt({lump:.45,freq:.5,round:!0}),He);let A=f("chest",jl),Je=c("rays",lt({lump:.5,freq:.5,glow:.16,round:!0}),i),Ge=9,Tt=["flowerPink","flowerPurple","flowerBlue"].map(me=>{t[me]=Ut(e[me]);let le=new _s(t[me],lt({lump:.4,freq:.8,glow:.05}),Ge);return le.frustumCulled=!1,i.add(le),le}),nt=[],ke={t:0,lid:0,vl:0,hopT:9},Wt=new wt,Nt=new on,z=new Bn,Jt=wi();function xt(me,le){for(let _e=0;_e<me;_e++)nt.push({x:(bi()-.5)*2.6,y:2.4,z:(bi()-.5)*1.2,vx:(bi()-.5)*8,vy:le+bi()*4.5,vz:(bi()-.35)*6,r:bi()*6,w:(bi()-.5)*9,k:.55+bi()*.45,t:0});for(;nt.length>Ge*3;)nt.shift()}function yt(me,le){let _e=r.mode!=="title"&&fn-r.run<tc;if(Ie.visible=A.visible=_e,Je.visible=_e&&ke.lid>.05,Tt.forEach(ee=>{ee.visible=_e&&nt.length>0}),!_e)return;let E=m(fn),v=h(fn);ke.t+=me,ke.hopT+=me,r.stage==="go"&&r.run>=Sf-.4&&(r.stage="chest",ke.t=0,document.body.classList.add("chest"),Kl());let k=0,ce=0,H=0;if(r.stage==="chest"){let ee=ke.t%1.5;ce=ee<.5?.45*ft(ee/.5*Vn):0,H=ee<.5?.05*ft(ee*38):0,k=ee<.5?.12*ft(ee/.5*Vn):0}r.stage==="open"&&(k=1.95,ke.t>1.7&&(r.stage="leap",ke.t=0,Mf())),r.stage==="leap"&&(k=ke.t>Eo+.05?0:1.95,ke.t>Eo*.6&&!ke.stuck&&(ke.stuck=!0,yr(),l.party(.9)),ke.t>Eo+.05&&!ke.shut&&(ke.shut=!0,ke.hopT=0,_r(),Kl(),xt(12,5)),ke.t>Eo+1.4&&(r.stage="end",document.body.classList.remove("chest"),document.body.classList.add("end"),Cs())),ke.hopT<.45&&(ce=.7*ft(ke.hopT/.45*Vn),H=.07*ft(ke.hopT*40)),ke.vl+=((k-ke.lid)*160-ke.vl*13)*me,ke.lid=Si(0,ke.lid+ke.vl*me),He.rotation.x=-ke.lid,Ie.position.set(E,ce,v),Ie.rotation.z=H,A.position.x=E,A.position.z=v;let ue=Gn((ke.lid-.3)/1.2)*(1+.05*ft(le*6));Je.visible=_e&&ue>.02,Je.position.set(E,1.3,v-4.4),Je.rotation.z=.07*ft(le*2.2),Je.scale.set(6.4*ue,6.4*ue,5),nt.forEach(ee=>{ee.t+=me;let j=.16;(ee.y>j||ee.vy>0)&&(ee.vy-=12*me,ee.x+=ee.vx*me,ee.y+=ee.vy*me,ee.z+=ee.vz*me,ee.r+=ee.w*me,ee.y<j&&(ee.y=j,ee.vy=ee.vy<-3?-ee.vy*.35:0,ee.vx*=.5,ee.vz*=.5,ee.vy||(ee.vx=ee.vz=0)))}),nt.forEach((ee,j)=>{if(ee.vy>0)return;let W=.8*ee.k,xe=Bi(7,me);for(let se=0;se<j;se++){let fe=nt[se];if(fe.vy>0)continue;let ve=ee.x-fe.x,be=ee.z-fe.z,we=W+.8*fe.k,Fe=Math.hypot(ve,be)||.01;if(Fe>=we)continue;let de=(we-Fe)/Fe*.5*xe;ve=(ve||.01)*de,be*=de,ee.x+=ve,ee.z+=be,fe.x-=ve,fe.z-=be}let Re=Ve+W-ei(ee.x),P=mt+W-ei(ee.z);Re>0&&P>0&&(Re<P?ee.x+=(ee.x<0?-Re:Re)*xe*1.6:ee.z+=(ee.z<0?-P:P)*xe*1.6)}),Tt.forEach((ee,j)=>{for(let W=0;W<Ge;W++){let xe=nt[W*3+j];if(!xe)Wt.makeScale(0,0,0);else{let Re=xe.y<=.17?1:0;xe.flat=(xe.flat||0)+(Re-(xe.flat||0))*Bi(8,me),Wt.compose(I.set(E+xe.x,xe.y,v+xe.z),Nt.setFromEuler(z.set(-1.35*xe.flat,0,xe.r)),Jt.setScalar(xe.k*Mr(1,xe.t*6)))}ee.setMatrixAt(W,Wt)}ee.instanceMatrix.needsUpdate=!0})}function Ae(me){if(r.stage==="shop"&&re&&re.done<0&&re.t>.5){if(me){let _e=Oe();if(_e<0)return!0;re.pick=_e}let le=Mr(wf,r.count);return re.done=0,ge.geometry=t[oe[re.pick].n],l.pay(le,I.set(B.position.x,2.4,B.position.z)),$l(le),l.price(0),!0}return r.stage==="chest"&&ke.t>.4?(r.stage="open",ke.t=0,ke.vl=6,yf(),Kl(),Cs(),xt(Ge*3,6),l.burst(I.set(m(fn),2.6,h(fn)),26,6),l.party(2),!0):r.stage!=="go"}return{press:Ae,skipShop(){re&&re.done<0&&(re=null,r.stage="go",document.body.classList.remove("shop"),l.price(0))},pick(me){re&&re.done<0&&(o.seen=!1,re.pick=bn(re.pick+me,0,2),Rs())},fresh(){N=null,ye=null,Ce.clear(),re=null,ge.visible=R.visible=!1,nt.length=0,ke={t:0,lid:0,vl:0,hopT:9};for(let me of G)me.o=4,me.dip=0,me.y=-3;r.gap=0},speed(me){if(r.stage!=="go")return 0;let le=_e=>{let E=_e-r.run;E>-3&&(me=Mr(me,Si(E*1.5,.8)))};if(r.lost)for(let _e of Sr)r.run<_e.at+1.5&&le(_e.at+1.2);return r.run>fn-60&&le(Sf+.2),me},edge(me){let le=8.8,_e=(E,v,k)=>{let ce=ei(E-r.run)-v;ce<28&&(le=Mr(le,Is(k,8.8,Gn(bn(ce/28,0,1)))))};for(let E of Sr)me>0&&_e(E.at,5,5);for(let E of Ps)E.side===me&&_e(E.at,9,7.2);for(let E of rs)_e(E.at,9,7.2);return le},drift(me){if(r.run>fn-45)return 0;if(r.lost){for(let le of Sr)if(ei(le.at-6-r.run)<16)return 3.3}return r.mode!=="collect"||(Ps.forEach((le,_e)=>{le.at-r.run<36&&r.run<le.at+3&&(me=-le.side*(r.plan.hat===_e?2:3.5))}),rs.forEach((le,_e)=>{let E=le.at-r.run;E<40&&E>-4&&(E>38&&(r.dodge=G[0].o>0?-1:1),me=r.plan.cut===_e?G[0].o:le.sharks>1?0:3.3*r.dodge)})),me},get lookAtStall(){return!!re},get cutting(){return!!ye},step(me,le){U(me,le);let _e=pe(me,le);return Ee(me,le),yt(me,le),_e},leap(){return r.stage==="leap"?bn(ke.t/Eo,0,1):r.stage==="end"?1:-1},camera(me,le){if(re)return me.set(m(re.q.at)+5.9,3.1,h(re.q.at)+7.6),le.set(m(re.q.at)+6.5,1.95,h(re.q.at)),!0;if(ye&&ye.t<Q+.15)return me.set(m(r.run)+r.o+8.2,4.2,h(r.run)+6.2),le.set(m(r.run)+r.o-.3,1.2,h(r.run)+.2),!0;if(r.stage!=="go"&&r.stage!=="shop"){let _e=m(fn),E=h(fn);return me.set(_e+9.6,5,E+16.2),le.set(_e-1.2,r.stage==="end"?4.2:2.3,E+3),!0}return!1},hint(me){return r.stage==="chest"&&ke.t>1?(me.set(m(fn)+.4,1.2,h(fn)+1.6),!0):re&&re.done<0&&re.t>2.5&&!o.seen?(oe[re.pick].m.getWorldPosition(me),me.y+=.4,!0):!1},showAll(me){for(let le of[d,S,...y,...G.flatMap(_e=>[_e.g,_e.f]),B,te,ge,R,Ie,A,Je,...Tt])le.visible=me;me&&nt.push({x:0,y:1,z:0,vx:0,vy:0,vz:0,r:0,w:0,k:1,t:1})},test:{sharks:G,get bite(){return N},get shop(){return re},get chest(){return ke},petals:nt,hats:oe}}}var Er=["#f3b48e","#fbd3b6","#dc9c70","#bb7a4b","#8d5836","#633f29"],Ls=["#5d3520","#2b2226","#ecbd55","#cf6a2f","#9a6533","#e9e2d8","#f27fb2","#5a8fe0","#8d5fd0"],Ns=[null,"#ea3a2c","#f58a1f","#f7c325","#5fb04a","#1fa39b","#3f86dd","#8a5fd0","#f27fb2","#3a3446","#f4eee4"],zi={none:{},bush:{m:"hatBush",over:"top",dye:{hat:1,band:.45}},felt:{m:"hatFelt",over:"top",dye:{felt:1,plait:.45}},cap:{m:"hatCap",over:"top"},pink:{m:"hatPink",over:"top",dye:{pink:1}},dino:{m:"hatDino",over:"all",dye:{dino:1,dinoDark:.7}},astro:{m:"hatAstro",over:"all",dye:{suitWhite:1}},pirate:{m:"hatPirate",over:"top",dye:{pirate:1}},hero:{m:"hatHero",dye:{heroTrim:1}},cow:{m:"hatCow",over:"top",dye:{cowHat:1}},roo:{m:"hatRoo",over:"all",dye:{roo:1,rooLight:1.5}},fire:{m:"hatFire",over:"top",dye:{helmet:1}},cat:{m:"hatCat",over:"all",dye:{cat:1}},shark:{m:"hatShark",over:"all",dye:{sharkSkin:1}},knight:{m:"hatKnight",over:"all",dye:{stripe:1}},wizard:{m:"hatWizard",over:"top",dye:{robe:1}}},br={short:"hairShort",long:"hairLong",curly:"hairCurly",pigs:"hairPigs",spiky:"hairSpiky",bun:"hairBun",pony:"hairPony",bob:"hairBob",mohawk:"hairMohawk",bald:null},Ds={tee:{m:"body",arm:["shirt"],dye:{shirt:1}},stripes:{m:"bodyStripes",arm:["shirt"],dye:{shirt:1}},overalls:{m:"bodyOveralls",arm:["shirt"],dye:{shirt:1}},dino:{m:"bodyDino",back:"dino",arm:["dino","dino"],dye:{dino:1,dinoBelly:1.5}},astro:{m:"bodyAstro",back:"pack",arm:["suitWhite","button"],dye:{suitWhite:1}},pirate:{m:"bodyPirate",arm:["stripe"],dye:{stripe:1}},hero:{m:"bodyHero",back:"cape",arm:["hero","heroTrim"],dye:{hero:1}},cow:{m:"bodyCow",arm:["denim"],dye:{denim:1}},roo:{m:"bodyRoo",back:"roo",arm:["roo","roo"],dye:{roo:1,rooLight:1.5}},fire:{m:"bodyFire",arm:["fire","leather"],dye:{fire:1}},cat:{m:"bodyCat",back:"cat",arm:["cat","cat"],dye:{cat:1}},shark:{m:"bodyShark",back:"shark",arm:["sharkSkin","sharkSkin"],dye:{sharkSkin:1}},knight:{m:"bodyKnight",arm:["steel","steelDark"],dye:{button:1}},wizard:{m:"bodyWizard",arm:["robe"],dye:{robe:1}}},wr={pants:{m:"legs"},shorts:{m:"legsShorts",bare:!0},skirt:{m:"legsSkirt",bare:!0,dye:{skirt:1}},dino:{m:"legsPaws",dye:{dino:1}},astro:{m:"legsBoots",paint:{navy:"suitWhite",boot:"panel",cuff:"button"},dye:{navy:1}},pirate:{m:"legsBoots",paint:{navy:"pirate",boot:"boot",cuff:"leather"}},hero:{m:"legsBoots",paint:{navy:"hero",boot:"heroTrim",cuff:"heroTrim"},dye:{navy:1}},cow:{m:"legsBoots",paint:{navy:"denim"},dye:{}},roo:{m:"legsPaws",paint:{dino:"roo"},dye:{dino:1}},fire:{m:"legsBoots",paint:{navy:"fire",boot:"pirate",cuff:"fireBand"},dye:{navy:1}},cat:{m:"legsPaws",paint:{dino:"cat"},dye:{dino:1}},shark:{m:"legsPaws",paint:{dino:"sharkSkin"},dye:{dino:1}},knight:{m:"legsBoots",paint:{navy:"steel",boot:"steelDark",cuff:"steel"}},wizard:{m:"legsRobe",dye:{robe:1}}},Tr=[{id:"plain",wear:{hat:"bush",top:"tee",legs:"pants"}},{id:"dino"},{id:"astro"},{id:"pirate"},{id:"hero"},{id:"cow"},{id:"fire"},{id:"roo"},{id:"cat"},{id:"shark",price:30},{id:"knight",price:40},{id:"wizard",price:50}].map(i=>({...i,wear:i.wear||{hat:i.id,top:i.id,legs:i.id}})),$h=[{hat:"bush",hair:"short",top:"tee",legs:"pants",skin:0,tint:0,dye:0},{hat:"bush",hair:"short",top:"tee",legs:"pants",skin:0,tint:0,dye:3}],Ei=i=>[1,3,5].map(e=>parseInt(i.slice(e,e+2),16)),Jh=i=>i[0]<<16|i[1]<<8|i[2],B_=(i,e)=>Ei(i).map(t=>Math.round(e>1?t+(255-t)*(e-1):t*e));function Kh(i){let e={},t=new Map,n=s=>e[s]||(e[s]=Ut(i[s]));return{get(s,r){let o=r?Object.keys(r):[];if(!o.length)return n(s);let a=s+JSON.stringify(r),l=t.get(a);if(l)return l;let c=n(s),f=new Map(o.map(h=>[Jh(Ei(ns[h])),r[h]])),m=new Uint8Array(i[s].col);for(let h=0;h<m.length;h+=4){let g=f.get(m[h]<<16|m[h+1]<<8|m[h+2]);g&&(m[h]=g[0],m[h+1]=g[1],m[h+2]=g[2])}return l=new an,l.setAttribute("position",c.attributes.position),l.setAttribute("nrm",c.attributes.nrm),l.setAttribute("col",new Vt(m,4,!0)),l.setIndex(c.index),l.boundingSphere=c.boundingSphere,t.set(a,l),l}}}var nc=(i,e)=>{let t={};for(let n in i.paint||{})t[n]=Ei(ns[i.paint[n]]);if(e)for(let n in i.dye||{})t[n]=B_(e,i.dye[n]);return t},ic=(i,e)=>{let t=zi[e.hat];return t&&t.m?i.get(t.m,nc(t,Ns[e.dye])):null};function To(i,e,{seated:t=!1}={}){let n=new Mt,s=new Mt,r=new Mt,o=new Mt,a=d=>{let u=new Ke(i.get("face"),e);return u.frustumCulled=!1,d.add(u),u},l=a(n);n.add(s);let c=a(s);s.add(r,o),r.position.y=.98;let f=a(r),m=a(r),h=a(r),g=a(o),x=[-1,1].map(d=>{let u=a(s);return u.position.set(d*.27,.9,0),u});l.visible=!t,m.scale.set(1.015,1,1.015);let M={root:n,chest:s,head:r,legs:l,arms:x,back:o,hat:h,look:null,kind:null,wear(d,u){M.look=d;let b=Ds[d.top]||Ds.tee,R=wr[d.legs]||wr.pants,y=Ns[d.dye],C=nc(b,y),S=Ei(Er[d.skin]);c.geometry=i.get(b.m,C),l.geometry=i.get(R.m,R.bare?{...nc(R,y),skin:S}:nc(R,y));let[p,T]=b.arm,D=I=>C[I]||Ei(ns[I]);x.forEach(I=>{I.geometry=i.get("arm",{shirt:D(p),skin:T?D(T):S})}),f.geometry=i.get("face",{skin:S,cheek:S.map((I,L)=>Math.round(I*[.98,.76,.83][L]))}),M.kind=b.back||null,g.visible=!!b.back&&!t,g.visible&&(g.geometry=i.get("back"+b.back[0].toUpperCase()+b.back.slice(1),b.back==="cape"?{}:C),o.position.set(...rf[b.back])),M.setHat(u?null:ic(i,d),(zi[d.hat]||{}).over)},air(d,u){if(!h.visible)return;let b=d>.02;if(h.position.y=.66*d+(b?.025*Math.sin(u*3)*d:0),h.rotation.set(.1*d,0,.1*d*Math.sin(u*2.1)),b===M.up)return;M.up=b;let R=br[M.look.hair],y=b?null:(zi[M.look.hat]||{}).over;m.visible=!!R&&y!=="all",m.visible&&(m.geometry=i.get(y==="top"?R+"Hat":R,{hair:Ei(Ls[M.look.tint])}))},setHat(d,u){M.up=!1,h.visible=!!d,d&&(h.geometry=d);let b=br[M.look.hair],R=d?u:null;if(m.visible=!!b&&R!=="all",m.visible&&(m.geometry=i.get(R==="top"?b+"Hat":b,{hair:Ei(Ls[M.look.tint])})),t&&d){let y=d.boundingBox||(d.computeBoundingBox(),d.boundingBox),C=y.max.y>.76?.31/(y.max.y-.45):1;h.scale.y=C,h.position.y=.45*(1-C)}},sway(d,u){g.visible&&(M.kind==="cape"?o.rotation.set(-.02-u*.022-.05*Math.sin(d*9),0,.03*Math.sin(d*5)):M.kind!=="pack"?o.rotation.set(.05*Math.sin(d*7),.28*Math.sin(d*5),0):o.rotation.set(0,0,0))}};return M}var ki=[{id:"teal",c:"#189a93"},{id:"red",c:"#e23a2c"},{id:"yellow",c:"#f6b91d"},{id:"green",c:"#5aa83f"},{id:"blue",c:"#3a7fd8"},{id:"purple",c:"#8a5fd0"},{id:"pink",c:"#f07db0"},{id:"white",c:"#efe8dc"},{id:"flames",c:"#33293f",kind:2},{id:"spots",c:"#7cb944",kind:3},{id:"rainbow",c:"#ffffff",kind:1,price:30},{id:"gold",c:"#f7b91a",kind:4,price:60}];function Rf(i,e){let t=(a,l)=>{let c=i.get(a),f=Jh(Ei(ns[l])),m=e[a].col,h=[],g=[],x=c.index.array;for(let M=0;M<x.length;M+=3){let d=x[M]*4;(Jh([m[d],m[d+1],m[d+2]])===f?h:g).push(x[M],x[M+1],x[M+2])}return[h,g].map(M=>{let d=new an;for(let u of["position","nrm","col"])d.setAttribute(u,c.attributes[u]);return d.setIndex(M),d})},[n,s]=t("uteFront","teal"),[r,o]=t("uteBack","tray");return{panels:n,front:s,tray:r,back:o}}function Cf(){let i=["teal","tray"].map(t=>{let n=lt({lump:.45,freq:.36,paint:!0});return n.userData.own=Ei(ns[t]).map(s=>s/255),n}),e=t=>{let n=ki.find(r=>r.id===t)||ki[0],s=Ei(n.c).map(r=>r/255);i.forEach((r,o)=>{let a=o===1&&!n.kind,l=a?r.userData.own:s;r.uniforms.uTint.value.set(...l.map((c,f)=>(c/r.userData.own[f])**2)),r.uniforms.uKind.value=a?0:n.kind||0})};return e("teal"),{mats:i,set:e}}var If="outback-treasure-hunt",tt={coins:0,owned:[],looks:$h.map(i=>({...i})),ute:"teal",dry:4},sc=(i,e)=>Number.isInteger(i)&&i>=0&&i<e?i:0,z_=(i,e)=>{i=i&&typeof i=="object"?i:{};let t=(n,s)=>Object.prototype.hasOwnProperty.call(s,i[n])?i[n]:e[n];return{hat:t("hat",zi),hair:t("hair",br),top:t("top",Ds),legs:t("legs",wr),skin:sc(i.skin,Er.length),tint:sc(i.tint,Ls.length),dye:i.dye===void 0?e.dye:sc(i.dye,Ns.length)}};try{let i=JSON.parse(localStorage.getItem(If));if(i&&typeof i=="object"){tt.coins=Number.isInteger(i.coins)&&i.coins>=0?Math.min(i.coins,99999):0;let e=[...Tr,...ki].filter(t=>t.price).map(t=>t.id);tt.owned=Array.isArray(i.owned)?e.filter(t=>i.owned.includes(t)):[],i.dry!==void 0&&(tt.dry=sc(i.dry,6)),tt.looks=$h.map((t,n)=>z_(Array.isArray(i.looks)?i.looks[n]:null,t)),ki.some(t=>t.id===i.ute&&(!t.price||tt.owned.includes(t.id)))&&(tt.ute=i.ute)}}catch{}var rc=0,Ar=()=>{clearTimeout(rc),rc=0;try{localStorage.setItem(If,JSON.stringify(tt))}catch{}},Ao=()=>{rc||(rc=setTimeout(Ar,1500))};addEventListener("pagehide",Ar);document.addEventListener("visibilitychange",()=>{document.hidden&&Ar()});var k_=[.88,.604,.852,.8,.904,.768,.855,.788,.809,.843],Us=(i,e)=>{let t=String(e);i.dataset.n!==t&&(i.dataset.n=t,i.setAttribute("aria-label",t),i.setAttribute("role","img"),i.replaceChildren(...[...t].map(n=>{let s=document.createElement("i"),r=k_[n];return s.className="digit",s.style.backgroundPosition=`${n*100/9}% 0`,s.style.margin=`-.1em ${((r-1.2)/2).toFixed(3)}em`,s})))};var Wn=i=>document.getElementById(i),{sin:pn,cos:oc,PI:Rr,min:Qh,max:Pf,exp:Nf,abs:Lf}=Math,Df=(i,e)=>1-Nf(-i*e),ac=["hat","hair","top","legs"],H_={hat:zi,hair:br,top:Ds,legs:wr};function Uf({kit:i,near:e,blob:t,ute:n,paint:s,onDone:r,onCoins:o}){let a=new ms,l=new rn(17,16/9,1,200),c=Wn("builder"),f=new Ke(new yn(2,2),new Zt({depthWrite:!1,depthTest:!1,uniforms:{a:{value:1.78},uDent:_t.uDent},vertexShader:"varying vec2 p; void main(){ p = position.xy; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:`uniform float a; uniform sampler2D uDent; varying vec2 p; void main(){ vec2 q = vec2(p.x * a, p.y); vec4 t = texture2D(uDent, q * 0.42 + 0.2), s = texture2D(uDent, q * vec2(0.10, 0.25) + 0.6); // rolled flat and patted down by hand, paler where the light falls
      float d = length((p - vec2(-0.49, 0.05)) * vec2(a, 1.15)) + (s.a - 0.5) * 0.5; vec3 c = mix(vec3(0.99, 0.87, 0.62), vec3(0.94, 0.65, 0.40), smoothstep(0.1, 1.5, d)); c = mix(c, vec3(0.86, 0.50, 0.33), smoothstep(-0.55, -1.25, p.y + (s.z - 0.55) * 0.3) * 0.8);
      gl_FragColor = vec4(c * (1.0 + dot(vec2(0.5) - t.xy, vec2(-0.6, 0.8)) * 0.62 + (t.z - 0.55) * 0.20), 1.0); }`}));f.renderOrder=-10,f.frustumCulled=!1,a.add(f);let m=lt({lump:.4,freq:.7,round:!0}),h=To(e,m),g=new Ke(i.get("stand"),lt({lump:.4,freq:.4,round:!0}));a.add(h.root,g);let x=new yn(1,1);x.rotateX(-Rr/2);let M=new Ke(x,yi(t,.8));M.position.y=.012,M.renderOrder=-4,g.renderOrder=-8,a.add(M);let d=new J(0,-1,0),u=new J,b=new on,R=new J,y={on:!1,who:0,t:0,air:0,up:0,pop:9,party:0,home:null,look:null,before:null,ute:"teal",turn:0},C=(pe,B)=>{let te=document.createElement("div");te.innerHTML=pe;let oe=te.firstElementChild;return B.appendChild(oe),oe},S=ac.flatMap((pe,B)=>[-1,1].map(te=>{let oe=C(`<button class="arr r${B} ${te<0?"l":""}" aria-label="${te<0?"previous":"next"} ${pe}"><img src="${c.dataset.arrow}" alt=""></button>`,c);return oe.onclick=()=>$(pe,te),oe}));ac.forEach((pe,B)=>{let te=C(`<img class="what r${B}" src="${c.dataset[pe]}" alt="">`,c);te.onclick=()=>$(pe,1)});let p=Array.from({length:12},(pe,B)=>{let te=C('<button class="tile"><i></i><span></span></button>',Wn("shelf"));return te.onclick=()=>he(B),te}),D=["skin","tint","dye"].map(pe=>{let B=Wn("pot-"+pe);return B.onclick=()=>ye(pe),B}).map(pe=>{let B=pe.querySelector("canvas"),te=B.getContext("2d"),oe=new Image,re="#fff",ge=()=>{if(!oe.naturalWidth)return;let[Ee,Oe]=[B.width,B.height];te.globalCompositeOperation="source-over",te.clearRect(0,0,Ee,Oe),te.drawImage(oe,0,0,Ee,Oe),te.globalCompositeOperation="multiply",te.fillStyle=re,te.fillRect(0,0,Ee,Oe),te.globalCompositeOperation="destination-in",te.drawImage(oe,0,0,Ee,Oe)};return oe.onload=ge,oe.src=B.dataset.pot,Ee=>{Ee!==re&&(re=Ee,ge())}}),I=[0,1,2].map(pe=>{let B=Wn("who"+pe);return B.onclick=()=>{y.who!==pe&&(V(),ie(pe),vr())},B});Wn("done").onclick=()=>{V(),Z(),r()},Wn("buy").onclick=Ce;let L=pe=>!pe.price||tt.owned.includes(pe.id),N=pe=>Tr.find(B=>B.id===pe&&!L(B)),U=()=>y.who===2?ki.find(pe=>pe.id===y.ute&&!L(pe)):y.look&&["hat","top","legs"].map(pe=>N(y.look[pe])).find(Boolean);function V(){if(y.who===2)U()&&(y.ute=tt.ute),tt.ute=y.ute,s.set(y.ute);else if(y.look){for(let pe of["hat","top","legs"])N(y.look[pe])&&(y.look[pe]=y.before[pe]);tt.looks[y.who]=y.look}}let Z=()=>Ar();function ie(pe){y.who=pe,y.ute=tt.ute,pe<2?(y.look={...tt.looks[pe]},y.before={...y.look},h.wear(y.look)):y.look=null,h.root.visible=pe<2,n.visible=pe===2,y.pop=0,c.classList.toggle("car",pe===2),I.forEach((B,te)=>B.classList.toggle("on",te===pe)),G()}function G(){let pe=y.who===2?ki:Tr,B=U();if(p.forEach((te,oe)=>{let re=pe[oe],ge=oe+(y.who===2?12:0),Ee=y.who===2?y.ute===re.id:ac.every(Oe=>Oe==="hair"||y.look[Oe]===re.wear[Oe]);te.firstChild.style.backgroundPosition=`${ge%6*20}% ${Math.floor(ge/6)*100/3}%`,te.classList.toggle("on",Ee),L(re)?(te.lastChild.textContent="",delete te.lastChild.dataset.n):Us(te.lastChild,re.price),te.setAttribute("aria-label",re.id)}),y.look){let te=Ds[y.look.top],oe=ns[Object.keys(te.dye)[0]];[Er[y.look.skin],Ls[y.look.tint],Ns[y.look.dye]||oe].forEach((re,ge)=>D[ge](re))}Wn("buy").style.display=B?"":"none",B&&(Us(Wn("cost2"),B.price),Wn("buy").classList.toggle("poor",tt.coins<B.price)),Us(Wn("jar"),tt.coins)}let Q=()=>{y.look?h.wear(y.look):s.set(y.ute),y.pop=0,G()};function $(pe,B){{let te=Object.keys(H_[pe]).filter(re=>!N(re)),oe=te.indexOf(y.look[pe]);y.look[pe]=te[(oe+B+te.length)%te.length]}y.air=pe==="hair"?4:0,Rs(),Q()}function he(pe){if(y.who===2){let B=ki[pe];if(y.ute===B.id&&!L(B))return Ce();y.ute=B.id}else{let B=Tr[pe];if(!L(B)&&ac.every(te=>te==="hair"||y.look[te]===B.wear[te]))return Ce();Object.assign(y.look,B.wear,{dye:pe?0:y.look.dye})}y.air=0,yr(),Q()}function ye(pe){let B={skin:Er,tint:Ls,dye:Ns}[pe].length;y.air=pe==="tint"?4:0,pe==="tint"&&y.look.hair==="bald"?y.look.hair="short":y.look[pe]=(y.look[pe]+1)%B,yr(),Q()}function Ce(){let pe=U();if(!pe)return;let B=te=>{te.classList.remove("no"),te.offsetWidth,te.classList.add("no")};if(tt.coins<pe.price){wo(),B(Wn("buy")),B(Wn("jar").parentNode);return}tt.coins-=pe.price,tt.owned.push(pe.id),o(),$l(Qh(8,pe.price)),Cs(),y.party=2.2,y.pop=0,V(),Ar(),G()}return{S:y,scene:a,camera:l,redress(){y.look&&h.wear(y.look)},open(pe=0){y.on=!0,y.t=0,y.air=y.up=0,y.home=n.parent,a.add(n),n.position.set(0,0,0),n.rotation.set(0,0,0),n.scale.set(1,1,1);for(let B of n.children)B.position.z=0,B.rotation.x=0;document.body.classList.add("build"),ie(pe)},close(){y.on=!1,y.home.add(n),n.visible=!0,document.body.classList.remove("build")},step(pe){y.t+=pe,y.pop+=pe,y.party=Pf(0,y.party-pe);let B=y.t,te=y.who===2,oe=innerHeight,re=Qh(oe/100,innerWidth/178),ge=te?8.4:3.3,Ee=te?28.7:11.3;_t.uTime.value=B;let Oe=y.pop<.55?pn(y.pop/.55*Rr):0,Ie=y.pop<.9?.1*pn(y.pop*16)*Nf(-y.pop*4):0;if(te)n.position.y=.22*Oe+(y.party>0?.2*Lf(pn(B*9)):0),n.scale.set(1-Ie*.3,1+Ie*.7,1-Ie*.3);else{let ke=Qh(1,y.pop/.75),Wt=(1-(1-ke)*(1-ke))*Rr*2,Nt=y.party>0;h.root.rotation.y=Rr+.35+.42*pn(B*.6)+(y.pop<.75?Wt:0),h.root.position.y=.24*Oe+(Nt?.18*Lf(pn(B*9)):0),h.root.scale.set(1-Ie*.5,1+Ie,1-Ie*.5),h.head.rotation.set(0,.1*pn(B*.9),.05*pn(B*1.7)),h.legs.rotation.y=0,h.sway(B,3+4*Oe),y.air=Pf(0,y.air-pe),y.up+=((y.air>0?1:0)-y.up)*Df(y.air>0?9:12,pe),!y.air&&y.up<.02&&(y.up=0),h.air(y.up,B),h.arms.forEach((z,Jt)=>{let xt=Jt?1:-1;Nt||y.pop<.5?u.set(xt*(.6+.2*pn(B*16)),1,.1):Jt&&B%9<1.6?u.set(.7+.3*pn(B*9),1,-.15):u.set(xt*.62,-.8+.05*pn(B*2.2),-.05),b.setFromUnitVectors(d,u.normalize()),z.quaternion.slerp(b,Df(12,pe))})}let He=te?3.75:.86;g.scale.set(He,te?1.6:1,He),M.scale.set(te?4.6:1.35,1,te?7.6:1.35),M.position.y=te?.03:.014;let qe=te?Rr+.8+.55*pn(B*.45):.35,Ve=43.5/100*ge,mt=te?.3:.12,A=oc(qe),Je=te?pn(qe):-pn(qe),Ge=te?-pn(qe):pn(qe),Tt=oc(qe),nt=te?1.75:1.3;l.aspect=innerWidth/oe,l.fov=2*Math.atan(ge/2*(oe/(100*re))/Ee)*180/Rr,l.near=Ee*.7,l.far=Ee*1.5,l.updateProjectionMatrix(),f.material.uniforms.a.value=l.aspect,R.set(A*Ve,nt,Je*Ve),l.position.set(R.x+Ge*Ee*oc(mt),nt+pn(mt)*Ee,R.z+Tt*Ee*oc(mt)),l.lookAt(R)}}}var{min:e1,max:V_,sin:Ff,cos:Of,random:os}=Math,G_=i=>i<0?0:i>1?1:i,lc=i=>(i=G_(i),i*i*(3-2*i)),Ro=(...i)=>new J(...i),eu={uSunC:Ro(.56,.52,.54),uSkyC:Ro(.46,.48,.58),uGndC:Ro(.36,.25,.22),uRimC:Ro(.34,.33,.42),uFogC:Gl("#ad948f")},W_=Object.fromEntries(Object.keys(eu).map(i=>[i,i==="uFogC"?Gl(kh):_t[i].value.clone()])),Bf=40;function jh(i,e,t){let n=Ut(i),s=new io;s.index=n.index,s.setAttribute("position",n.attributes.position),s.setAttribute("nrm",n.attributes.nrm),s.instanceCount=e;let r=new Float32Array(e*4),o=11;for(let l=0;l<r.length;l++)o=o*16807%2147483647,r[l]=l%4===3?((l-3)/4+.5)/e:o/2147483647;s.setAttribute("seed",new xs(r,4));let a=new Ke(s,new Zt({uniforms:{uTime:_t.uTime,uL:_t.uL,uSunC:_t.uSunC,uSkyC:_t.uSkyC,uGndC:_t.uGndC,uFogC:_t.uFogC,uDent:_t.uDent,uRain:{value:0}},vertexShader:`attribute vec4 seed, nrm; uniform float uTime, uRain; varying vec3 vN, vC; varying vec2 vT; varying float vF;
      vec2 around(vec2 p){ return vec2(mod(p.x - cameraPosition.x, 40.0) - 20.0 + cameraPosition.x, mod(p.y - cameraPosition.z, ${Bf}.0) - 35.0 + cameraPosition.z); }
      mat2 turn(float a){ float c = cos(a), s = sin(a); return mat2(c, s, -s, c); }
      void main(){ vec3 w, N = nrm.xyz; ${t} vN = N; vT = (position.xy + position.zz * vec2(0.55, 0.45)) * 0.17 + seed.xz * 7.0; float shade = fract(seed.y * 23.0); vC = mix(vec3(0.055, 0.21, 0.44), vec3(0.13, 0.36, 0.58), shade); vF = smoothstep(70.0, 270.0, distance(w, cameraPosition)) * 0.92; gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.0); }`,fragmentShader:`uniform sampler2D uDent; uniform vec3 uL, uSunC, uSkyC, uGndC, uFogC; varying vec3 vN, vC; varying vec2 vT; varying float vF;
      void main(){ vec4 t = texture2D(uDent, vT); vec3 N = normalize(normalize(vN) + vec3(0.5 - t.x, 0.5 - t.y, t.x - 0.5) * 1.5); vec3 sun = clamp(dot(N, uL) * vec3(0.74, 0.80, 0.83) + vec3(0.26, 0.20, 0.17), 0.0, 1.0);
      vec3 c = vC * (0.80 + 0.4 * t.z) * (uSunC * sun * 1.25 + mix(uGndC, uSkyC, N.y * 0.5 + 0.5) + 0.07); gl_FragColor = vec4(sqrt(mix(c, uFogC, vF)), 1.0); }`}));return a.frustumCulled=!1,a.visible=!1,a}function zf({scene:i,M:e,world:t,camera:n}){let s=(S,p,T,D)=>`float big = fract(seed.x * 53.0); vec2 q = ${S===40?"around(seed.xz * 40.0)":`vec2(mod(seed.x * ${S}.0 - cameraPosition.x, ${S}.0) - ${S/2}.0 + cameraPosition.x, mod(seed.z * 120.0 - cameraPosition.z, 120.0) - 122.0 + cameraPosition.z)`}; float y = mod(seed.y * ${p}.0 - uTime * (14.0 + 5.0 * big), ${p}.0);
    float k = smoothstep(${T}, distance(q, cameraPosition.xz)) * step(seed.w, uRain) * (0.75 + 0.5 * big) * ${D}; vec3 p = position * vec3(0.15, 0.22 + 0.12 * fract(seed.z * 17.0), 0.15);
    mat2 spin = turn(seed.y * 40.0), tip = turn(-0.16 + (fract(seed.y * 37.0) - 0.5) * 1.1); p.xz = spin * p.xz; N.xz = spin * N.xz; p.xy = tip * p.xy; N.xy = tip * N.xy; w = vec3(q.x + y * 0.16, y, q.y) + p * k;`,r=jh(e.crumb,190,s(40,16,"2.5, 6.0","1.0")),o=jh(e.crumbFar,460,s(120,30,"28.0, 40.0","2.2")),a=jh(e.splat,90,`float t = uTime * 1.15 + seed.x * 7.0, id = floor(t), f = floor(fract(t) * 11.0) / 11.0; vec2 h = fract(sin(vec2(dot(vec2(id, seed.x), vec2(12.7, 311.7)), dot(vec2(id, seed.z), vec2(26.9, 183.3)))) * 4375.85), q = around(h * vec2(40.0, ${Bf}.0));
    float on = step(seed.w, uRain) * smoothstep(3.0, 6.0, distance(q, cameraPosition.xz)), out1 = f < 0.05 ? 0.45 : f < 0.14 ? 0.85 : 1.0, k = on * out1 * (1.0 - smoothstep(0.40, 0.88, f)) * (0.20 + 0.13 * fract(seed.y * 91.0)); float tall = f < 0.05 ? 2.6 : f < 0.14 ? 1.3 : 0.8;
    mat2 spin = turn(h.x * 40.0); vec3 p = position; p.xz = spin * p.xz; N.xz = spin * N.xz; w = vec3(q.x, 0.02, q.y) + vec3(p.x, p.y * tall, p.z) * k;`),l=new Mt,c=lt({backdrop:!0,round:!0,lump:.7,freq:.05,haze:.12,tint:[.33,.345,.43],glow:.03}),f=[],m=7,h=()=>(m=m*16807%2147483647)/2147483647;for(let[S,p,T,D]of[[215,33,1.75,.15],[170,32.5,1.6,.17],[128,31,1.35,.2]])for(let I=-1.75+h()*.1;I<1.75;I+=D*(.85+.3*h())){let L=S+h()*14,N=p+(h()-.5)*5;f.push({m:e[h()<.5?"cloud1Far":"cloud2Far"],x:Ff(I)*L,y:N,z:-Of(I)*L,s:T*(.85+.4*h()),r:-I+(h()-.5)*.5,tint:.8+h()*.2})}let g=new Ke(Ut(Mi(f)),c);g.frustumCulled=!1;let x={uDown:{value:0}},M=["bolt1","bolt2"].map(S=>new Ke(Ut(e[S]),new Zt({uniforms:x,vertexShader:"attribute vec4 nrm; varying vec3 vN; varying float vH; void main(){ vH = position.y; vN = normalize(mat3(modelViewMatrix) * nrm.xyz); vec4 p = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * p; }",fragmentShader:"uniform float uDown; varying vec3 vN; varying float vH; void main(){ if (vH < 1.0 - uDown) discard; vec3 N = normalize(vN); float l = clamp(dot(N, vec3(-0.55, 0.45, 0.70)) * 0.75 + 0.25, 0.0, 1.0); gl_FragColor = vec4(mix(vec3(0.93, 0.58, 0.16), vec3(1.0, 0.93, 0.56), l), 1.0); }"}))),d=[r,o,a],u=new Mt;u.add(...M),u.visible=!1,l.add(g,u),l.visible=!1,i.add(...d,l);for(let S of M)S.frustumCulled=!1;M.forEach(S=>{S.renderOrder=-8.4}),g.renderOrder=-8.3,a.renderOrder=-2,r.renderOrder=o.renderOrder=8;let b=Ro(),R={kind:"sun",cloud:0,wet:0,next:0,flash:9,boom:0},y=(S,p,T)=>{for(let L in eu)_t[L].value.lerpVectors(W_[L],eu[L],S);_t.uSkyC.value.addScalar(p*.3),_t.uSunC.value.addScalar(p*.16),_t.uStorm.value=S,_t.uFlash.value=p,_t.uShade.value=1-.55*S,_t.uWet.value=T,c.uniforms.uGlow.value=.03+.22*p;let D=1-.3*T;t.ground.uniforms.uTint.value.set(D,D*.99,1-.24*T);let I=1-.5*S;t.clouds.uniforms.uTint.value.set(I,I,I*1.04)},C=S=>{R.kind=S,R.cloud=S==="sun"?0:S==="storm"?1:.78,R.wet=S==="sun"?0:1,R.next=3,R.flash=9,R.boom=0,t.rainy(R.wet>0),t.sun.visible=R.wet===0};return{S:R,plan(S){if(!S)return C("sun");if(tt.dry>0)return tt.dry--,Ao(),C("sun");tt.dry=os()<.5?4:5,Ao(),C(os()<.55?"rain":"storm")},force:C,clear(){y(0,0,0),bo(0)},step(S){if(R.flash+=S,R.kind==="storm"&&(R.next-=S)<=0){R.next=8+os()*7,R.flash=0,R.boom=.9+os()*.9,n.getWorldDirection(b);let L=Math.atan2(b.x,-b.z)+(os()-.5)*.75,N=36,U=176,V=N*(1.15+os()*.3),Z=os()<.5;u.position.set(Ff(L)*U,-1,-Of(L)*U),u.rotation.y=-L,u.scale.set(os()<.5?-V:V,N,V),M.forEach((ie,G)=>{ie.visible=G===0===Z})}R.boom>0&&(R.boom-=S)<=0&&pf(.9);let p=R.flash,T=p<.12?lc(p/.12):Math.exp(-(p-.12)*4.2);x.uDown.value=lc(p/.13)*(p<.5?1.1:V_(0,1.1*(1-lc((p-.5)/.3)))),y(lc(R.cloud),p<2?T:0,R.wet);let D=R.kind!=="sun",I=R.kind==="storm"?1:D?.7:0;for(let L of d)L.visible=D,L.material.uniforms.uRain.value=I;bo(I),l.visible=D,D&&l.position.set(n.position.x,0,n.position.z),u.visible=p<1.6},get wet(){return R.wet},get rain(){return r},showAll(S){for(let p of[...d,l,u,...M])p.visible=S}}}var ct=i=>document.getElementById(i),tu=i=>window.ASSETS&&window.ASSETS[i]||`${i}?v=${12}`,{min:mn,max:ti,abs:Et,sin:st,cos:Fs,exp:iu,atan2:nu,floor:kf,PI:ni,hypot:cc,random:Bt}=Math,zt=(i,e,t)=>i<e?e:i>t?t:i,Gt=(i,e,t)=>i+(e-i)*t,ii=(i,e)=>1-iu(-i*e),Dn=(i=0,e=0,t=0)=>new J(i,e,t);window.addEventListener("error",i=>{ct("stats").textContent=`problem: ${i.message} \xB7 v${12}`});window.addEventListener("unhandledrejection",i=>{ct("stats").textContent=`problem: ${i.reason&&i.reason.message||i.reason} \xB7 v${12}`});async function X_(){let i=ct("view"),e;try{e=new kl({canvas:i,antialias:!0,powerPreference:"high-performance",stencil:!1})}catch{ct("loading").classList.add("no"),ct("stats").textContent=`no 3D \xB7 v${12} \xB7 ${navigator.userAgent}`;return}e.outputColorSpace=ps,e.setPixelRatio(1),e.setClearColor(15771752,1);let t=new ms,n=new rn(46,16/9,.5,700);_t.uTex.value=of(),_t.uDent.value=af();let s=_=>new Promise((F,q)=>new to().load(tu(_),F,void 0,()=>q(new Error(_)))),[r,o,a]=await Promise.all([window.ASSETS?Uint8Array.from(atob(window.ASSETS["models.bin"].split(",")[1]),_=>_.charCodeAt(0)).buffer:fetch(tu("models.bin")).then(_=>{if(!_.ok)throw new Error("models "+_.status);return _.arrayBuffer()}),s("shadows.png"),s("shadows2.png")]),l=Hh(r),c={};for(let _ of["coin","coinFar","puff"])c[_]=Ut(l[_]);let f=Kh(l);for(let _ of["hatBush","hatCap","hatPink"])c[_]=f.get(_);let m=df(t,l,o),h=zf({scene:t,M:l,world:m,camera:n}),g=lt({lump:.45,freq:.36,round:!0}),x=lt({lump:.4,freq:.7,round:!0}),M=new Mt;M.name="ute",t.add(M);let d=Rf(f,l),u=Cf();u.set(tt.ute);let b=[["panels","front"],["tray","back"]].map((_,F)=>{let q=new Mt,Y=new Mt;return Y.add(new Ke(d[_[0]],u.mats[F]),new Ke(d[_[1]],g)),q.add(Y),M.add(q),{g:q,shell:Y}}),R=b[1].shell,y=nf.map(([_,F,q],Y)=>{let ae=new Mt,Te=new Ke(f.get("wheel"),x);return ae.position.set(_,F,q),ae.add(Te),b[Y<2?0:1].g.add(ae),{hub:ae,w:Te}}),C=null,S=!1,p={get:(_,F)=>(S&&C?C:f).get(_,F)},T=To(p,x),{root:D,chest:I,head:L,arms:N}=T;D.position.set(...Oh),R.add(D);let U=To(f,lt({lump:.4,freq:.7,round:!0,tint:[.74,.7,.72]}),{seated:!0});U.root.position.set(.44,.85,-.5),U.root.scale.setScalar(.82),b[0].shell.add(U.root);let V,Z=_=>{if(_=_&&!!C,_!==S){S=_;for(let F of["hatBush","hatCap","hatPink"])c[F]=p.get(F);c.mine=ic(p,tt.looks[0]),T.wear(tt.looks[0]),V=void 0}},ie=()=>{c.mine=ic(p,tt.looks[0]),T.wear(tt.looks[0]),U.wear(tt.looks[1]),U.arms.forEach((_,F)=>{let q=F?1:-1;_.quaternion.setFromUnitVectors(Dn(0,-1,0),Dn(-q*.06,-.16,-1).normalize())}),u.set(tt.ute),V=void 0};ie();let G=(()=>{let _=new yn(Es.ute*2,Es.ute*2);_.rotateX(-ni/2);let F=_.attributes.uv;for(let Y=0;Y<4;Y++)F.setXY(Y,F.getX(Y)/4,.75+F.getY(Y)/4);let q=new Ke(_,yi(o,.66));return q.position.y=.055,q.renderOrder=-3,q.material.depthTest=!1,q.frustumCulled=!1,t.add(q),q})();for(let _ of[M])_.traverse(F=>{F.frustumCulled=!1});let Q=10,$=12,he=56,ye=40,Ce=56,pe=(_,F,q)=>{let Y=new _s(_,F,q);return Y.frustumCulled=!1,Y.instanceMatrix.setUsage(fh),t.add(Y),Y},B=pe(c.coin,lt({lump:.5,freq:.62,glow:.07}),Q+$),te=pe(c.coinFar,B.material,Q+$),oe=pe(c.puff,lt({tint:[.8,.29,.12],lump:.6,freq:.32,glow:.12}),he),re=pe(Ut(l.crumb),lt({tint:[.93,.5,.012],lump:.8,freq:.3,glow:.12}),ye),ge=(()=>{let F=new Uint8Array(4096);for(let Y=0;Y<1024;Y++){let ae=cc(Y%32-15.5,kf(Y/32)-15.5)/15.5;F[Y*4]=255*zt(1-ae,0,1)**1.3*1,F[Y*4+3]=255}let q=new Kn(F,32,32);return q.magFilter=q.minFilter=Yt,q.needsUpdate=!0,q})(),Ee=new yn(1,1);Ee.rotateX(-ni/2);let Oe=pe(Ee,yi(ge,.7),Q+$);Oe.position.y=.07,Oe.renderOrder=-3,Oe.material.depthTest=!1;let Ie=pe(Ut(l.crumb),lt({tint:[.1,.31,.54],lump:.8,freq:.3,glow:.12}),Ce),He=[],qe=[],Ve=[],mt=[];for(let _=0;_<Ce;_++)mt.push({t:9,life:1});for(let _=0;_<he;_++)qe.push({t:9,life:1});for(let _=0;_<ye;_++)Ve.push({t:9,life:1});let A={stage:"go",run:20,hat:c.mine?"mine":null,lost:!1,y:0,vy:0,gap:0,shock:0,slowT:0,slowV:0,peek:0,dodge:1,wet:!1,plan:{hat:0,cut:1},tally:{},mode:"title",s:20,o:0,vo:0,skid:0,drift:0,speed:8,wheel:0,steer:0,yaw:0,lean:0,count:0,nextCoin:0,nextS:0,grab:0,party:0,view:0,time:0,camYaw:Ts(20),puffT:0,face:.5},Je={x:0,y:0,seen:!1},Ge={l:0,r:0},Tt=1e6;function nt(_){if(_.fly=-1,_.big=1,_.drop=1,_.pay=-1,_.extra){_.s=Tt;return}let F=A.nextCoin++,q=A.mode==="drive"||A.mode==="both"&&F%2===0;_.i=F;let Y;if(A.mode!=="title")for(;;){if(Y=A.run+A.nextS-A.s,Y>fn-26){_.s=Tt;return}if(!(rs.find(Te=>Et(Y-Te.at)<13)||Sr.find(Te=>Et(Y-Te.at)<8)))break;A.nextS+=3}if(_.s=A.nextS,q){_.o=3.4*st(F*.95)+.9*st(F*2.3),_.y=1.35,A.nextS+=A.mode==="both"?12:17;let ae=Ps.find(Te=>Y>Te.at-30&&Y<Te.at+10);ae&&(_.o=-ae.side*3.3)}else{let ae=F%2?1:-1;_.o=ae*(3.3+2.9*Et(st(F*1.7)))*(A.mode==="both"&&F%4===1?-1:1),_.y=1.9+1.7*Et(st(F*2.9+1)),A.nextS+=12}}function ke(_){A.nextS=A.s+_,A.nextCoin=0,He.length=0;for(let F=0;F<Q+$;F++){let q={extra:F>=Q,i:F,o:0,y:1.35};nt(q),He.push(q)}}ke(40);function Wt(_){A.paused=!1,A.mode=_,A.stage="go",document.body.className=_;let F=_!=="title";Object.assign(A,{s:F?0:20,run:F?0:20,o:0,vo:0,skid:0,drift:0,yaw:0,y:0,vy:0,gap:0,shock:0,slowT:0,peek:0,party:0,grab:0,hat:c.mine?"mine":null,lost:!1,view:F?1:0,speed:F?2:8,tally:{},plan:{hat:Bt()<.6?0:1,cut:Bt()<.4?0:1}}),A.camYaw=Ts(A.s),h.plan(F);for(let q of[qe,Ve,mt])for(let Y of q)Y.t=9;ht&&ht.fresh(),z.price(0),Nt(tt.coins,!0),ke(34),Fe.fresh(),Je.x=0,Je.seen=!1,me=null,M.visible=!0}let Nt=(_,F)=>{A.count=tt.coins=_,F||Ao(),Us(ct("count"),_);let q=ct("counter");q.classList.remove("bump"),q.offsetWidth,_&&!F&&q.classList.add("bump")},z={mateHead(_,F){L.updateWorldMatrix(!0,!1),_.set(0,F?0:.3,0).applyMatrix4(L.matrixWorld)},slow(_,F){A.slowV=_,A.slowT=F},hop(_){A.vy=_,A.y=ti(A.y,.01)},party(_){A.party=_},count(_){A.tally[_]=(A.tally[_]||0)+1},price(_){ct("price").style.display=_?"":"none",Us(ct("cost"),_)},spill(){let _=mn(5,A.count);if(!_){wo();return}let F=0;z.mateHead(Hi);for(let q of He){if(F>=_)break;!q.extra||q.s!==Tt||q.pay>=0||(Object.assign(q,{s:A.s+14+F*5,o:zt(A.o*.5+(F%2?1:-1)*(.6+Bt()*2.4),-4,4),y:1.35,drop:0,wait:F*.05,from:Hi.clone()}),F++)}Nt(A.count-F),wo(),vf(F)},pay(_,F){let q=0;z.mateHead(Hi);for(let Y of He){if(q>=_)break;!Y.extra||Y.s!==Tt||Y.pay>=0||(Object.assign(Y,{pay:0,wait:q*.11,from:Hi.clone(),to:F.clone()}),q++)}Nt(A.count-_)},puffs(_,F){for(let q of qe){if(!F)break;if(q.t<q.life)continue;F--;let Y=Bt()*6.283;Object.assign(q,{t:0,life:.7+Bt()*.4,x:_.x+Fs(Y)*.4,y:.25,z:_.z+st(Y)*.4,vx:Fs(Y)*3,vy:.8+Bt(),vz:st(Y)*3,size:.45+Bt()*.4,r:Bt()*6})}},drops(_,F,q,Y){for(let ae of mt){if(!F)break;if(ae.t<ae.life)continue;F--;let Te=Bt()*6.283,Le=.4+Bt()*.6;Object.assign(ae,{t:0,life:Y?.45:.8,x:_.x,y:_.y,z:_.z,vx:Fs(Te)*q*Le,vz:st(Te)*q*Le,vy:(Y?1.6:3)+Bt()*q,size:(Y?.1:.16)+Bt()*.14})}},burst:(..._)=>yt(..._)};function Jt(_,F){_.fly>=0||_.drop<1||(_.fly=0,_.from=Dn(Ft(_.s)+_.o,_.y,-_.s),A.grab=.45,A.target=_,F||Rs())}function xt(_,F){Nt(A.count+1),Jl(A.count-1),yt(F,7,3),A.count%10===0&&(A.party=2.2,Cs(),yt(F,26,6)),nt(_)}function yt(_,F,q){for(let Y of Ve){if(!F)break;if(Y.t<Y.life)continue;F--;let ae=Bt()*6.283,Te=Bt();Y.t=0,Y.life=.6+Bt()*.5,Y.x=_.x,Y.y=_.y,Y.z=_.z,Y.vx=Fs(ae)*q*Te,Y.vz=st(ae)*q*Te-A.speed*.8,Y.vy=2+Bt()*q,Y.size=.12+Bt()*.14}}let Ae=()=>{let _=null,F=1,q=Dn(),Y=n.aspect;for(let ae of He){if(ae.fly>=0||ae.drop<1||ae.s-A.s>62||(q.set(Ft(ae.s)+ae.o,ae.y,-ae.s).project(n),q.z>1||Et(q.x)>1.1))continue;let Le=cc(n.position.x-Ft(ae.s)-ae.o,n.position.z+ae.s),Be=.6/(Le*.4245),Pe=cc((q.x-Je.x)*Y,q.y-Je.y)/ti(.17,Be*1.7);Pe<F&&(F=Pe,_=ae)}return _},me=null,le="remote",_e=_=>{le="remote",Je.x=_.clientX/innerWidth*2-1,Je.y=1-_.clientY/innerHeight*2,Je.seen=Je.steer=!0,Ge.l=Ge.r=0},E=window.PointerEvent?"pointer":"mouse";addEventListener(E+"move",_e,{passive:!0}),addEventListener(E+"down",_=>{if(_e(_),So(),Me.S.on||A.paused||_.target.closest&&_.target.closest("button")||ht.press(!0)||A.mode!=="collect"&&A.mode!=="both")return;let F=Ae();F?Jt(F):(_r(),A.grab=.25,A.target=null)});let v=!1,k=_=>{v||(v=!0,So(),vr(),_!=="title"&&ce(),ct("wipe").className="on",setTimeout(()=>{typeof _=="function"?_():Wt(_),setTimeout(()=>{ct("wipe").className="",v=!1},90)},230))},ce=()=>{try{if(!document.fullscreenElement){let _=document.documentElement.requestFullscreen();_&&_.catch(()=>{})}}catch{}};ct("drive").onclick=()=>k("drive"),ct("collect").onclick=()=>k("collect"),ct("both").onclick=()=>k("both"),ct("build").onclick=ct("me").onclick=()=>k(()=>Me.open(A.mode==="drive"?1:0)),ct("home").onclick=ct("home2").onclick=()=>k("title"),ct("again").onclick=()=>k(A.mode),ct("pads").onclick=()=>{So(),vr(),setTimeout(()=>{location.href=`pads.html?v=${12}`},150)};let H={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]},ue=()=>Me.S.on||A.paused||A.mode==="title"||A.stage==="end",ee=_=>{_===!!A.paused||_&&(v||Me.S.on||A.mode==="title"||A.stage==="end")||(A.paused=_,document.body.classList.toggle("paused",_),_?(Zl(!1,0),bo(0),Ge.l=Ge.r=0):(Je.seen=!1,document.activeElement&&document.activeElement.blur()),vr())};ct("onward").onclick=()=>ee(!1),ct("home3").onclick=()=>k("title"),addEventListener("keydown",_=>{let F=H[_.key];if(_.key==="Enter"&&!ue()&&!(document.activeElement&&document.activeElement.closest("button"))&&!_.repeat){_.preventDefault(),ht.press(!1);return}if(F){if(_.preventDefault(),ue()){le="pad",_.repeat||j(...F);return}F[0]&&(F[0]<0?Ge.l=1:Ge.r=1,_.repeat||ht.pick(F[0]))}});function j(_,F){let q=document.activeElement,Y=[...document.querySelectorAll("button")].filter(ze=>ze.offsetWidth&&getComputedStyle(ze).visibility!=="hidden"),ae=ze=>{let je=ze.getBoundingClientRect();return[je.left+je.width/2,je.top+je.height/2]};if(!Y.includes(q)){(Me.S.on?ct("shelf").firstChild:A.paused?ct("onward"):A.stage==="end"?ct("again"):_>0?ct("collect"):ct("drive")).focus({focusVisible:!0});return}let[Te,Le]=ae(q),Be=null,Pe=1e9;for(let ze of Y){if(ze===q)continue;let[je,Ze]=ae(ze),Qe=(je-Te)*_+(Ze-Le)*F,Pt=Et((je-Te)*F)+Et((Ze-Le)*_);if(Qe<8||Pt>Qe*2.2)continue;let Ue=Qe+Pt*1.8;Ue<Pe&&(Pe=Ue,Be=ze)}Be&&(Be.focus({focusVisible:!0}),Rs())}let W={x:0,tilt:0,on:!1,down:!1,side:0,wait:0,back:!1,wear:!1,again:0},xe=()=>{let _=document.activeElement&&document.activeElement.closest("button");return _&&_.offsetWidth&&getComputedStyle(_).visibility!=="hidden"?_:null},Re=!1,P=()=>{let _=le==="pad"&&ue();if(_!==Re&&(Re=_,document.documentElement.classList.toggle("steer",_)),_&&!v&&!xe()){let F=Me.S.on?ct("shelf").firstChild:A.paused?ct("onward"):A.stage==="end"?ct("again"):ct("drive");F&&F.focus({focusVisible:!0})}};function se(_){if(P(),(W.wait-=_)>0)return;let F=null,q=0,Y=0,ae=!1,Te=!1,Le=!1;try{for(let Ze of navigator.getGamepads?navigator.getGamepads():[])if(Ze&&Ze.connected&&Ze.axes.length>1&&Ze.buttons.length){let Qe=Xt=>!!(Ze.buttons[Xt]&&Ze.buttons[Xt].pressed),Pt=(Qe(15)?1:0)-(Qe(14)?1:0)||Ze.axes[0],Ue=(Qe(13)?1:0)-(Qe(12)?1:0)||Ze.axes[1];F=Ze,Et(Pt)>Et(q)&&(q=Pt),Et(Ue)>Et(Y)&&(Y=Ue),ae=ae||Qe(0)||Qe(1)||Qe(2)||Qe(3),Te=Te||Qe(9),Le=Le||Qe(8)}}catch{F=null}if(!!F!==W.on&&(W.on=!!F,document.documentElement.classList.toggle("pad",W.on)),!F){W.wait=.5,W.x=0;return}let Be=le==="pad";(ae||Te||Le||Et(q)>.5||Et(Y)>.5)&&(le="pad"),W.x=Et(q)<.15?0:(q-.15*Math.sign(q))/.85;let Pe=Et(Y)>Et(q)&&Et(Y)>.6?Math.sign(Y):0,ze=Pe?0:q>.6?1:q<-.6?-1:0,je=(ze||Pe)&&(ze!==W.side||Pe!==W.tilt);if(je?W.again=.45:(ze||Pe)&&ue()&&(W.again-=_)<=0&&(W.again=.17,je=!0),je&&(ue()?Be&&xe()&&j(ze,Pe):ze&&A.stage!=="go"&&ht.pick(ze)),W.side=ze,W.tilt=Pe,ae&&!W.down)if(So(),ue()){let Ze=xe();Ze&&Re&&Ze.click()}else ht.press(!1);W.down=ae,Te&&!W.back&&(Me.S.on?ct("done").click():A.stage==="end"?k("title"):ee(!A.paused)),W.back=Te,Le&&!W.wear&&!Me.S.on&&!A.paused&&A.stage!=="end"&&ct(A.mode==="title"?"build":"me").click(),W.wear=Le,P()}addEventListener("keyup",_=>{_.key==="ArrowLeft"&&(Ge.l=0),_.key==="ArrowRight"&&(Ge.r=0)}),addEventListener("contextmenu",_=>_.preventDefault());let fe=[720,810,900,1080],ve=[24,25,30,48,50,60,72,75,90,100,120,144,165],be=+new URLSearchParams(location.search).get("q")||0,we=!1,Fe={size:fe.length-1,good:0,need:4,wait:30,hold:0,slow:0,sum:0,trial:null,n:0,t0:0,last:0,low:0,skip:2,fps:0,hz:60,work:0,gaps:[],fresh(){this.low=0,this.skip=2,this.slow=this.sum=0,this.trial&&(this.size=this.trial.from,this.trial=null,de())},to(_){this.size=_,this.slow=this.sum=this.good=0,this.skip=1,de()},tick(_,F=0){if(!this.t0){this.t0=this.last=_;return}this.gaps.push(_-this.last),this.last=_,this.work+=F,this.n++;let q=_-this.t0;if(q<1e3)return;this.fps=this.n*1e3/q;let Y=this.work/this.n,ae=this.gaps.sort((Be,Pe)=>Be-Pe),Te=1e3/ae[kf(ae.length*.25)],Le=ve.find(Be=>Et(Be-Te)<Be*.03);this.hz=Le||Math.round(Te),this.n=0,this.t0=_,this.work=0,this.gaps.length=0,this.skip>0?this.skip--:((!this.low||this.fps<this.low)&&(this.low=this.fps),!be&&!we&&this.judge(this.fps)),ct("stats").textContent=`${Math.round(this.fps)} fps${this.low?` \xB7 lowest ${Math.round(this.low)}`:""} \xB7 ${i.height}p \xB7 screen ${this.hz} \xB7 work ${Y.toFixed(1)} \xB7 v${12}`},judge(_){this.hold--;let F=this.hz>=48&&this.hz<60?this.hz:60;if(this.trial){let q=this.trial;if(q.sum+=_,++q.n<2)return;this.trial=null,q.sum/2>q.before+2.5?(this.need=mn(90,this.need*4),this.good=0):(this.hold=this.wait,this.wait=mn(600,this.wait*4),this.to(q.from))}else _<F*.9?(this.good=0,this.sum+=_,++this.slow>=2&&this.size>0&&this.hold<=0&&(this.trial={from:this.size,before:this.sum/this.slow,n:0,sum:0},this.to(ti(0,this.size-(this.size===fe.length-1?2:1))))):(this.slow=this.sum=0,_>F*.95&&++this.good>=this.need&&this.size<fe.length-1&&this.to(this.size+1))}};function de(){let _=innerWidth/innerHeight,F=Math.round(innerHeight*(devicePixelRatio||1)),q=be||mn(we?1440:fe[Fe.size],F);e.setSize(Math.round(q*_),q,!1),n.aspect=_,n.fov=_<1.4?62:46,n.updateProjectionMatrix()}addEventListener("resize",de),de(),document.addEventListener("visibilitychange",()=>{ff(document.hidden),Fe.n=0,Fe.t0=0,Fe.work=0,Fe.gaps.length=0,Fe.skip=2});let Me=Uf({kit:f,near:{get:(_,F)=>(C||f).get(_,F)},blob:ge,ute:M,paint:u,onCoins:()=>Nt(tt.coins,!0),onDone:()=>k(()=>{let _=Me.S.hatWas,F=tt.looks[0];Me.close(),we=!1,Se&&(Se.dispose(),Se=null),Fe.fresh(),de(),ie();let q=F.hat+F.dye;((A.mode==="title"||!A.lost)&&(A.hat==="mine"||!A.hat)||q!==_)&&(A.hat=c.mine?"mine":null,A.lost=!1,ht.skipShop()),Nt(tt.coins,!0),Je.seen=!1,Ge.l=Ge.r=0,Lr=performance.now()})}),Se=null,Ye=new Ke(new yn(2,2),new Zt({depthTest:!1,depthWrite:!1,uniforms:{map:{value:null}},vertexShader:"varying vec2 p; void main(){ p = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:"uniform sampler2D map; varying vec2 p; void main(){ gl_FragColor = vec4(texture2D(map, p).rgb, 1.0); }"}));Ye.frustumCulled=!1,Me.paint=()=>{let _=i.width,F=i.height;Se?(Se.width!==_||Se.height!==F)&&Se.setSize(_,F):(Se=new vn(_,F,{samples:4,minFilter:Ct,magFilter:Ct}),e.properties.get(Se).__useRenderToTexture=!1),e.setRenderTarget(Se),e.render(Me.scene,Me.camera),e.setRenderTarget(null),Ye.material.uniforms.map.value=Se.texture,e.render(Ye,Me.camera)};let kt=Me.open;Me.open=_=>{Me.S.hatWas=tt.looks[0].hat+tt.looks[0].dye,Zl(!1,0),h.clear(),kt(_),we=!0,Fe.fresh(),de()};let ht=Af({scene:t,M:l,geo:c,bigShadow:a,blob:ge,G:A,ptr:Je,camera:n,act:z}),Co=new wt,Cr=new on,Io=new on,Po=new Bn,Hi=Dn(),Ti=Dn(),si=Dn(),cn=Dn(),Lo=Dn(0,-1,0),Ai=Dn(),Ir=Dn(),Pr=Dn(),Tn=Dn(),Vi=(_,F,q,Y,ae,Te,Le,Be,Pe=0,ze=0,je=0)=>{_.setMatrixAt(F,Co.compose(Hi.set(q,Y,ae),Cr.setFromEuler(Po.set(Pe,ze,je)),Ti.set(Te,Le,Be)))},Bs=_=>(_=zt(_,0,1),_*_*(3-2*_)),Do=_=>{let F=zt((_-.6)/.2,0,1),q=st(F*ni);return{along:Bs(_/.46),y:_<.3?5.7*st(_/.3*ni/2):_<.6?Gt(5.7,2.3,((_-.3)/.3)**2):_<.8?2.3+.1*st(F*38)*q:Gt(2.3,-5.2,((_-.8)/.2)**2),pitch:_<.14?.5*Bs(_/.14):Gt(.5,-ni/2,Bs((_-.14)/.38)),roll:.13*st(F*32)*q}},No=.5;function zs(_){A.time+=_,_t.uTime.value=A.time,se(_);let F=A.mode!=="title",q=A.mode==="drive"||A.mode==="both",Y=ht.leap(),ae=A.mode==="drive"?13:A.mode==="both"?10:A.mode==="collect"?8.5:8;A.slowT=ti(0,A.slowT-_),A.shock=ti(0,A.shock-_),A.wet&&(ae=mn(ae,8.5)),A.slowT>0&&(ae=mn(ae,A.slowV));let Te=ae;F&&(ae=ht.speed(ae)),A.speed+=(ae-A.speed)*ii(A.slowT>0||ae<Te?7:1.7,_),ae===0&&A.speed<.05&&(A.speed=0),Y>=0&&(A.speed=0);let Le=Y>=0?Do(Y):null;Le?A.from||(A.from={o:A.o,run:A.run}):A.from=null,Le&&(A.vo=0,A.o=Gt(A.from.o,0,Le.along));let Be=1.2*st(A.time*.5),Pe=null;q&&(A.mode==="drive"&&(Ge.l||Ge.r)&&A.stage==="go"&&(Je.x=zt(Je.x+(Ge.r-Ge.l)*_*1.4,-.75,.75),Je.seen=!0),W.x?(Pe=Math.sign(W.x)*Math.pow(Et(W.x),1.4),Be=A.o+Pe*3,Je.steer=!1):A.mode==="drive"&&Je.seen&&Je.steer!==!1?Be=Je.x*n.aspect*.4245*10.5/(1-No):(Be=W.on?A.o:0,W.on&&(Pe=0)),Be=zt(Be,-ht.edge(-1),ht.edge(1)));let ze=Be;F&&(Be=ht.drift(Be));let je=q&&A.stage==="go"&&Be===ze,Ze=Math.sign(A.vo),Qe=F&&je?h.wet:0,Pt=Ze&&A.o*Ze>ht.edge(Ze)-.6?1:1-.62*Qe,Ue;if(je&&Pe!==null){let K=zt(Pe*6.5,(-ht.edge(-1)-A.o)*3,(ht.edge(1)-A.o)*3);Ue=(K-A.vo)*(Et(K)<Et(A.vo)?8:5)*Pt,A.skid=K-A.vo}else{let K=je?4.4:q&&A.stage==="go"?6.5:2.4,at=(Be-A.o)*K/2;Ue=((je?zt(at,-7.5,7.5):at)-A.vo)*2*K*Pt,A.skid=zt(at,-7.5,7.5)-A.vo}if(A.drift+=(zt(A.skid*.055,-.26,.26)*Qe-A.drift)*ii(6,_),A.vo=zt(A.vo+Ue*_,-11,11),A.stage==="go"||Y>=0?A.o+=A.vo*_:A.vo=0,A.s+=A.speed*_,A.run+=A.speed*_,A.s>vt){A.s-=vt,F||(A.run-=vt),A.nextS-=vt;for(let K of He)K.s!==Tt&&(K.s-=vt),K.from&&(K.from.z+=vt);for(let K of[qe,Ve,mt])for(let at of K)at.z+=vt}(A.y>0||A.vy>0)&&(A.vy-=17*_,A.y+=A.vy*_,A.y<=0&&(A.y=0,A.vy<-2.4?(A.vy*=-.38,A.y=.01,_r(),Et(A.o)<It&&!A.wet&&z.puffs(Tn.set(Ft(A.s)+A.o,0,-A.s+1),5)):A.vy=0));let Xt=Ts(A.s),rt=Ft(A.s)+A.o,gn=-A.s,en=nu(Xt*ti(A.speed,1)+A.vo,ti(A.speed,1));A.yaw+=(en-A.yaw)*ii(16,_),A.steer+=(zt((Be-A.o)*.16+(Ts(A.s+6)-Xt)*1.2,-.55,.55)-A.steer)*ii(18,_),A.lean+=(zt(-Ue*.0016,-.09,.09)-A.lean)*ii(9,_);let as=Et(A.o)<It-.6,Nn=as?.012:.03,At=A.time,ot=Le?Le.y:A.y,qt=Le?gn-Le.along*(fn-1.5-A.from.run):gn,wn=Le?Gt(rt,Ft(A.s+fn-A.run),Le.along):rt;M.visible=Y<1;let bt=(-A.yaw-A.drift)*(Le?1-Le.along:1);M.position.set(wn,ot,qt),Le?M.rotation.set(Le.pitch,bt,Le.roll,"YXZ"):M.rotation.set(zt(A.vy*.02,-.12,.12),bt,0,"YXZ"),G.position.set(wn-zn[0]*ot*.6,.055,qt-zn[2]*ot*.6),G.rotation.y=bt,G.visible=Y<.36;let Ht=mn(1,A.speed/6),Un=Nn*(st(At*21)+st(At*33.7))*Ht+.006*st(At*40)+.012;for(let K of b)K.shell.position.y=Un,K.shell.rotation.set(Nn*.35*st(At*17)*Ht,0,-A.lean+Nn*.4*st(At*13.3)*Ht);b[0].g.position.z=-A.gap,b[1].g.position.z=A.gap*.85,b[0].g.rotation.x=zt(A.gap,-.2,1.3)*.14,b[1].g.rotation.x=-zt(A.gap,-.2,1.3)*.12,M.scale.z=A.gap<0?1+A.gap:1,A.wheel-=A.speed*_/.52,y.forEach((K,at)=>{K.w.rotation.x=A.wheel,K.hub.rotation.y=at<2?-A.steer:0});let ri=A.grab>0&&A.target?A.target:null,su=1e9;if(!ri)for(let K of He){let at=K.s-A.s;K.fly<0&&K.drop>=1&&at>-2&&at<26&&at<su&&(su=at,ri=K)}A.grab=ti(0,A.grab-_),A.party=ti(0,A.party-_),M.updateMatrixWorld();let ks=.35*st(At*.6),Uo=0,Nr=0,Hf=0;ri&&(cn.set(Ft(ri.s)+ri.o,ri.y,-ri.s),D.worldToLocal(cn),ks=zt(nu(cn.x,-cn.z+1.5)*1.15,-1.7,1.7),Nr=zt(1-(cc(cn.x,cn.z)-3)/14,.25,1),Uo=zt((cn.y-1)*.12,0,.5)),A.mode==="title"&&(ks=st(At*.7)*.5),ht.lookAtStall?(ks=1.25,Uo=.15,Nr=0):(A.stage==="chest"||A.stage==="open")&&(ks=0,Nr=0),A.party>0&&(ks=A.party>.5?ni-.35:0),Z(A.stage==="shop"),A.hat!==V&&(V=A.hat,T.setHat(A.hat?c[A.hat]:null,A.hat==="mine"?(zi[tt.looks[0].hat]||{}).over:"top")),T.sway(At,A.speed*.5),U.head.rotation.y=zt(-A.steer*.7,-.4,.4),A.face+=(ks-A.face)*ii(A.party?7:8,_),I.rotation.y=-A.face,L.rotation.set(-Uo*.6,0,.05*st(At*3)),T.legs.rotation.y=-A.face*.75,D.position.y=Oh[1]+(A.party>0?Et(st(At*9))*.28:0)+ti(0,R.position.y);let Fo=A.grab>0;N.forEach((K,at)=>{let Rt=at?1:-1,tn=at===1;Hf=tn,A.shock>0?cn.set(Rt*(.35+.1*st(At*30)),1,-.1):A.party>0?cn.set(Rt*(.55+.25*st(At*16)),1,.1):A.mode==="title"&&tn?cn.set(.75+.35*st(At*7),1,-.2):tn&&(Nr>0||Fo)?cn.set(.25,Gt(-.1,.75,Fo?1:Nr)+Uo,Fo?-1.1:-.75):cn.set(Rt*.85,-.75+.08*st(At*5),.15),Io.setFromUnitVectors(Lo,cn.normalize()),K.quaternion.slerp(Io,ii(Fo?26:9,_))}),N[1].updateWorldMatrix(!0,!1),si.set(0,-.55,0).applyMatrix4(N[1].matrixWorld),me=(A.mode==="collect"||A.mode==="both")&&Je.seen&&A.stage==="go"?Ae():null;let Xn=0,ru=0,ou=0;if(He.forEach(K=>{let at=Ft(K.s)+K.o,Rt=K.y+.12*st(At*2.6+K.i),tn=-K.s,nn=1,Gi=.55*st(At*2.1+K.i*.8);if(K.pay>=0){K.wait-=_,K.wait<0&&(K.pay+=_/.55);let sn=mn(1,K.pay);at=Gt(K.from.x,K.to.x,sn),Rt=Gt(K.from.y,K.to.y,sn)+st(sn*ni)*1.6,tn=Gt(K.from.z,K.to.z,sn),nn=K.pay>0?.75:0,Gi=sn*10,K.pay>=1&&(K.pay=-1,nn=0)}else if(K.drop<1){K.wait-=_,K.wait<0&&(K.drop=mn(1,K.drop+_/.75));let sn=K.drop;at=Gt(K.from.x,at,sn),tn=Gt(K.from.z,tn,sn),Rt=Gt(K.from.y,K.y,sn)+st(sn*ni)*3,nn=K.wait<0?mn(1,sn*8):0,Gi=sn*12}else if(K.fly<0){let sn=K.s-A.s-.6;q&&A.stage==="go"&&Et(sn)<2.3&&Et(K.o-A.o)<2.7?Jt(K,!0):sn<-10&&nt(K),K.big+=((K===me?1.4:A.mode==="collect"?1.12:1)-K.big)*ii(14,_),nn=A.mode==="title"?0:K.big*zt((95-sn)/15,0,1)}if(K.fly>=0){let sn=K.from.distanceTo(si);K.dur=K.dur&&K.fly>0?K.dur:zt(sn*.018,.2,.5),K.fly+=_/K.dur;let Ur=mn(1,K.fly),zo=Ur*Ur*(3-2*Ur);at=Gt(K.from.x,si.x,zo),Rt=Gt(K.from.y,si.y+.35,zo)+st(Ur*ni)*.8,tn=Gt(K.from.z,si.z,zo),nn=Gt(K.big,.55,zo),Gi=Ur*9,A.grab=ti(A.grab,.1),A.target=K,K.fly>=1&&(K.fly=-1,K.dur=0,xt(K,si),nn=0)}let uu=.22*st(K.i*2.3),du=1+.045*st(K.i*3.7);if(nn<.01)return;let qf=Xn++;K.fly<0&&K.s-A.s>24?Vi(te,ou++,at,Rt,tn,nn,nn*du,nn,0,-A.camYaw+Gi,uu):Vi(B,ru++,at,Rt,tn,nn,nn*du,nn,0,-A.camYaw+Gi,uu);let fu=Rt/zn[1];Vi(Oe,qf,at-zn[0]*fu,0,tn-zn[2]*fu,1.5*nn,1,1.15*nn)}),Oe.count=Xn,B.count=ru,te.count=ou,te.instanceMatrix.needsUpdate=B.instanceMatrix.needsUpdate=Oe.instanceMatrix.needsUpdate=!0,A.puffT-=_,A.puffT<=0&&h.wet>.35&&!A.wet&&A.speed>3&&A.y<.1&&Y<0){A.puffT=.11-.07*mn(1,Et(A.drift)*4),A.side=!A.side;let K=A.side?1:-1;z.drops(Tn.set(rt+K*1,.12,gn+1.7),1,.9,!0)}if(A.puffT<=0&&as&&!A.wet&&A.speed>1&&A.y<.1&&Y<0){A.puffT=.34/A.speed,A.side=!A.side;let K=qe.find(at=>at.t>=at.life);if(K){let at=A.side?1:-1,Rt=Fs(A.yaw),tn=st(A.yaw),nn=at*.98,Gi=1.75+Bt()*.3;Object.assign(K,{t:0,life:.75+Bt()*.5,x:rt+nn*Rt-Gi*tn,y:.16,z:gn+Gi*Rt+nn*tn,vx:at*(.9+Bt()*1.9)+A.vo*.4,vy:.5+Bt()*1,vz:-A.speed*.8,size:.3+Bt()*.32,r:Bt()*6})}}Xn=0,qe.forEach(K=>{if(K.t+=_,K.t>=K.life)return;let at=Xn++,Rt=K.t/K.life,tn=K.size*mn(1,Rt*5)*(.45+Rt*1.5)*mn(1,(1-Rt)*2.2);K.vz*=iu(-1.5*_),K.vx*=iu(-1.2*_),K.x+=K.vx*_,K.y+=K.vy*_,K.z+=K.vz*_,Vi(oe,at,K.x,K.y,K.z,tn,tn*.86,tn,K.r+Rt*1.5,K.r,Rt)}),oe.count=Xn,oe.instanceMatrix.needsUpdate=!0,Xn=0,Ve.forEach(K=>{if(K.t+=_,K.t>=K.life)return;let at=Xn++;K.vy-=9*_,K.x+=K.vx*_,K.y+=K.vy*_,K.z+=K.vz*_;let Rt=K.size*mn(1,(1-K.t/K.life)*3);Vi(re,at,K.x,K.y,K.z,Rt*1.25,Rt*(.75+at%3*.15),Rt,K.t*7,K.t*5,at)}),re.count=Xn,re.instanceMatrix.needsUpdate=!0,Xn=0,mt.forEach(K=>{if(K.t+=_,K.t>=K.life||K.y<0){K.t=9;return}let at=Xn++;K.vy-=12*_,K.x+=K.vx*_,K.y+=K.vy*_,K.z+=K.vz*_;let Rt=K.size*mn(1,(1-K.t/K.life)*3);Vi(Ie,at,K.x,K.y,K.z,Rt,Rt*1.25,Rt,K.t*4,0,0)}),Ie.count=Xn,Ie.instanceMatrix.needsUpdate=!0;let hc=ht.step(_,At);if(hc&&!A.wet&&F&&mf(),A.wet=hc,hc&&A.speed>1&&(A.sprayT=(A.sprayT||0)-_)<0){A.sprayT=.045,A.side=!A.side;let K=A.side?1:-1;z.drops(Tn.set(rt+K*1.05,.15,gn+(Bt()-.4)*3),1,1.8)}let Vf=nu(Ft(A.s+16)-Ft(A.s),16);A.camYaw+=(Vf-A.camYaw)*ii(3,_),A.view+=((F?1:0)-A.view)*ii(2.6,_),Et(A.view-(F?1:0))<.002&&(A.view=F?1:0);let ls=A.view,Gf=Gt(ni+.86+.1*st(At*.25),0,ls),au=Gt(10.4,9.3,ls)+st(ls*ni)*2.5,Wf=Gt(2.3,4.7,ls),Xf=Gt(1,No,ls),lu=Ft(A.s)+Xf*A.o,cu=A.camYaw+Gf;n.position.set(lu-st(cu)*au,Wf,gn+Fs(cu)*au);let hu=Gt(0,7,ls);Ai.set(lu+st(A.camYaw)*hu,Gt(.1,1.15,ls),gn-Fs(A.camYaw)*hu),n.lookAt(Ai);let uc=F&&ht.camera(Ir,Pr);if(A.peek+=((uc?1:0)-A.peek)*ii(ht.cutting?6:uc?2.6:3.2,_),!uc&&A.peek<.003&&(A.peek=0),A.peek>0){let K=A.peek*A.peek*(3-2*A.peek);n.position.lerp(Ir,K),Ai.lerp(Pr,K)}n.lookAt(Ai),n.updateMatrixWorld();let Oo=ct("hint"),Bo=F&&ht.hint(Tn);Bo&&(Tn.project(n),Oo.style.transform=`translate(${((Tn.x+1)/2*innerWidth).toFixed(1)}px, ${((1-Tn.y)/2*innerHeight).toFixed(1)}px)`),Bo!==Oo.on&&(Oo.on=Bo,Oo.style.display=Bo?"block":"none"),m.update(A.s,n.position,At,!F),h.step(_),Zl(F&&Y<0,zt(Et(A.vo)/8,0,1))}m.showAll(!0),zs(.016),ht.showAll(!0),h.showAll(!0);for(let _ of[B,te,Oe,oe,re,Ie])_.count=1;e.compile(t,n),e.render(t,n),kt(0),Me.step(.016),M.visible=!0,e.compile(Me.scene,Me.camera),Me.paint(),Me.close(),Se.dispose(),Se=null,h.showAll(!1),zs(.016),m.showAll(!1),ht.fresh(),document.body.className="title",ct("loading").remove();let Lr=performance.now(),Dr=0;window.ASSETS||fetch(tu("people.bin")).then(_=>_.ok?_.arrayBuffer():Promise.reject(_.status)).then(_=>{C=Kh(Hh(_)),Me.redress()}).catch(()=>{});function w(_){requestAnimationFrame(w);let F=zt((_-Lr)/1e3,.001,.05);Lr=_;let q=performance.now();Fe.tick(_,Dr),Me.S.on?(se(F),Me.step(F),Me.paint()):A.paused?(se(F),e.render(t,n)):(zs(F),e.render(t,n)),Dr=performance.now()-q}requestAnimationFrame(w);let O=e.getContext(),ne=O.getExtension("WEBGL_debug_renderer_info"),X=/Chrom(?:e|ium)\/(\d+)/.exec(navigator.userAgent);ct("about").textContent=`${X?"Chromium "+X[1]:"browser ?"} \xB7 ${ne?O.getParameter(ne.UNMASKED_RENDERER_WEBGL):"?"} \xB7 ${innerWidth}\xD7${innerHeight}`,window.__game={G:A,coins:He,renderer:e,stats:Fe,ptr:Je,camera:n,step:zs,scene:t,level:ht,go:Wt,act:z,choose:k,stick:W,builder:Me,saved:tt,dress:ie,buddy:T,driver:U,weather:h},window.ASSETS||fetch("version.json?t="+Date.now(),{cache:"no-store"}).then(_=>_.json()).then(({version:_})=>{_!==12&&new URLSearchParams(location.search).get("v")!==String(_)&&location.replace(`?v=${_}`)}).catch(()=>{})}X_();})();
