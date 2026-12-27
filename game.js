/* Includes three.js, MIT licence, https://threejs.org */
(()=>{var bu=0,Pc=1,wu=2;var io=1,Eu=2,ur=3,Ki=0,ln=1,ui=2,ys=0,dr=1,so=2,Lc=3,Dc=4,fr=5;var Ss=100,Tu=101,Au=102,Ru=103,Cu=104,Ms=200,bs=201,Ha=202,Iu=203,ro=204,oo=205,Pu=206,Lu=207,Du=208,Nu=209,Uu=210,Fu=211,Ou=212,Bu=213,zu=214,ca=0,ha=1,ua=2,ir=3,da=4,fa=5,pa=6,ma=7,Nc=0,ku=1,Hu=2,di=0,Uc=1,Fc=2,Oc=3,Bc=4,zc=5,kc=6,Hc=7;var Vc=300,Li=301,Qi=302,ao=303,lo=304,fs=1e3,si=1001,ga=1002,Rt=1003,Va=1004;var Gc=1005;var qt=1006,Vu=1007;var fi=1008;var Pn=1009,Wc=1010,Xc=1011,pr=1012,Ga=1013,Kn=1014,Ln=1015,Qn=1016,Wa=1017,Xa=1018,ws=1020,qc=35902,Yc=35899,Zc=1021,Jc=1022,Sn=1023,oi=1026,pi=1027,qa=1028,Ya=1029,ji=1030,Za=1031;var Ja=1033,co=33776,ho=33777,uo=33778,fo=33779,$a=35840,Ka=35841,Qa=35842,ja=35843,el=36196,tl=37492,nl=37496,il=37488,sl=37489,po=37490,rl=37491,ol=37808,al=37809,ll=37810,cl=37811,hl=37812,ul=37813,dl=37814,fl=37815,pl=37816,ml=37817,gl=37818,xl=37819,_l=37820,vl=37821,yl=36492,Sl=36494,Ml=36495,bl=36283,wl=36284,mo=36285,El=36286;var Hr=2300,xa=2301,oa=2302,Ec=2303,Tc=2400,Ac=2401,Rc=2402;var Gu=3200;var $c=0,Wu=1,Di="",Cn="srgb",ps="srgb-linear",Vr="linear",yt="srgb";var aa=7680;var Xu=519,qu=512,Yu=513,Zu=514,Kc=515,Ju=516,$u=517,Qc=518,jc=519,Ku=35044,eh=35048;var th="300 es",On=2e3,Gr=2001;function Cf(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var If={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(If.Float16Array=Float16Array);function Pf(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function sr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Qu(){let i=sr("canvas");return i.style.display="block",i}var $h={},rr=null;function nh(...i){let e="THREE."+i.shift();rr?rr("log",e,...i):console.log(e,...i)}function ju(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function We(...i){i=ju(i);let e="THREE."+i.shift();if(rr)rr("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Ge(...i){i=ju(i);let e="THREE."+i.shift();if(rr)rr("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function ri(...i){let e=i.join(" ");e in $h||($h[e]=!0,We(...i))}function ed(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var td={[ca]:ca,[ua]:pa,[da]:da,[ir]:fa,[ha]:ha,[pa]:ua,[ma]:ma,[fa]:ir},ai=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},un=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var nc=Math.PI/180,_a=180/Math.PI;function go(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(un[i&255]+un[i>>8&255]+un[i>>16&255]+un[i>>24&255]+"-"+un[e&255]+un[e>>8&255]+"-"+un[e>>16&15|64]+un[e>>24&255]+"-"+un[t&63|128]+un[t>>8&255]+"-"+un[t>>16&255]+un[t>>24&255]+un[n&255]+un[n>>8&255]+un[n>>16&255]+un[n>>24&255]).toLowerCase()}function rt(i,e,t){return Math.max(e,Math.min(t,i))}function Lf(i,e){return(i%e+e)%e}function ic(i,e,t){return(1-t)*i+t*e}function Tl(i){return Math.pow(2,Math.floor(Math.log2(i)))}function ih(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Df(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=ih(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Nf(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=ih(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var lh=class lh{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(rt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(rt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};lh.prototype.isVector2=!0;var ct=lh,on=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,l){let a=n[s+0],c=n[s+1],u=n[s+2],m=n[s+3],h=r[o+0],x=r[o+1],_=r[o+2],S=r[o+3];if(m!==S||a!==h||c!==x||u!==_){let d=a*h+c*x+u*_+m*S;d<0&&(h=-h,x=-x,_=-_,S=-S,d=-d);let f=1-l;if(d<.9995){let M=Math.acos(d),I=Math.sin(M);f=Math.sin(f*M)/I,l=Math.sin(l*M)/I,a=a*f+h*l,c=c*f+x*l,u=u*f+_*l,m=m*f+S*l}else{a=a*f+h*l,c=c*f+x*l,u=u*f+_*l,m=m*f+S*l;let M=1/Math.sqrt(a*a+c*c+u*u+m*m);a*=M,c*=M,u*=M,m*=M}}e[t]=a,e[t+1]=c,e[t+2]=u,e[t+3]=m}static multiplyQuaternionsFlat(e,t,n,s,r,o){let l=n[s],a=n[s+1],c=n[s+2],u=n[s+3],m=r[o],h=r[o+1],x=r[o+2],_=r[o+3];return e[t]=l*_+u*m+a*x-c*h,e[t+1]=a*_+u*h+c*m-l*x,e[t+2]=c*_+u*x+l*h-a*m,e[t+3]=u*_-l*m-a*h-c*x,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,l=Math.cos,a=Math.sin,c=l(n/2),u=l(s/2),m=l(r/2),h=a(n/2),x=a(s/2),_=a(r/2);switch(o){case"XYZ":this._x=h*u*m+c*x*_,this._y=c*x*m-h*u*_,this._z=c*u*_+h*x*m,this._w=c*u*m-h*x*_;break;case"YXZ":this._x=h*u*m+c*x*_,this._y=c*x*m-h*u*_,this._z=c*u*_-h*x*m,this._w=c*u*m+h*x*_;break;case"ZXY":this._x=h*u*m-c*x*_,this._y=c*x*m+h*u*_,this._z=c*u*_+h*x*m,this._w=c*u*m-h*x*_;break;case"ZYX":this._x=h*u*m-c*x*_,this._y=c*x*m+h*u*_,this._z=c*u*_-h*x*m,this._w=c*u*m+h*x*_;break;case"YZX":this._x=h*u*m+c*x*_,this._y=c*x*m+h*u*_,this._z=c*u*_-h*x*m,this._w=c*u*m-h*x*_;break;case"XZY":this._x=h*u*m-c*x*_,this._y=c*x*m-h*u*_,this._z=c*u*_+h*x*m,this._w=c*u*m+h*x*_;break;default:We("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],l=t[5],a=t[9],c=t[2],u=t[6],m=t[10],h=n+l+m;if(h>0){let x=.5/Math.sqrt(h+1);this._w=.25/x,this._x=(u-a)*x,this._y=(r-c)*x,this._z=(o-s)*x}else if(n>l&&n>m){let x=2*Math.sqrt(1+n-l-m);this._w=(u-a)/x,this._x=.25*x,this._y=(s+o)/x,this._z=(r+c)/x}else if(l>m){let x=2*Math.sqrt(1+l-n-m);this._w=(r-c)/x,this._x=(s+o)/x,this._y=.25*x,this._z=(a+u)/x}else{let x=2*Math.sqrt(1+m-n-l);this._w=(o-s)/x,this._x=(r+c)/x,this._y=(a+u)/x,this._z=.25*x}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(rt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,l=t._x,a=t._y,c=t._z,u=t._w;return this._x=n*u+o*l+s*c-r*a,this._y=s*u+o*a+r*l-n*c,this._z=r*u+o*c+n*a-s*l,this._w=o*u-n*l-s*a-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,l=this.dot(e);l<0&&(n=-n,s=-s,r=-r,o=-o,l=-l);let a=1-t;if(l<.9995){let c=Math.acos(l),u=Math.sin(c);a=Math.sin(a*c)/u,t=Math.sin(t*c)/u,this._x=this._x*a+n*t,this._y=this._y*a+s*t,this._z=this._z*a+r*t,this._w=this._w*a+o*t,this._onChangeCallback()}else this._x=this._x*a+n*t,this._y=this._y*a+s*t,this._z=this._z*a+r*t,this._w=this._w*a+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},ch=class ch{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Kh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Kh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,l=e.z,a=e.w,c=2*(o*s-l*n),u=2*(l*t-r*s),m=2*(r*n-o*t);return this.x=t+a*c+o*m-l*u,this.y=n+a*u+l*c-r*m,this.z=s+a*m+r*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this.z=rt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this.z=rt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(rt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,l=t.y,a=t.z;return this.x=s*a-r*l,this.y=r*o-n*a,this.z=n*l-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return sc.copy(this).projectOnVector(e),this.sub(sc)}reflect(e){return this.sub(sc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(rt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};ch.prototype.isVector3=!0;var Z=ch,sc=new Z,Kh=new on,hh=class hh{constructor(e,t,n,s,r,o,l,a,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,l,a,c)}set(e,t,n,s,r,o,l,a,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=l,u[3]=t,u[4]=r,u[5]=a,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],l=n[3],a=n[6],c=n[1],u=n[4],m=n[7],h=n[2],x=n[5],_=n[8],S=s[0],d=s[3],f=s[6],M=s[1],I=s[4],v=s[7],C=s[2],w=s[5],p=s[8];return r[0]=o*S+l*M+a*C,r[3]=o*d+l*I+a*w,r[6]=o*f+l*v+a*p,r[1]=c*S+u*M+m*C,r[4]=c*d+u*I+m*w,r[7]=c*f+u*v+m*p,r[2]=h*S+x*M+_*C,r[5]=h*d+x*I+_*w,r[8]=h*f+x*v+_*p,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],l=e[5],a=e[6],c=e[7],u=e[8];return t*o*u-t*l*c-n*r*u+n*l*a+s*r*c-s*o*a}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],l=e[5],a=e[6],c=e[7],u=e[8],m=u*o-l*c,h=l*a-u*r,x=c*r-o*a,_=t*m+n*h+s*x;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let S=1/_;return e[0]=m*S,e[1]=(s*c-u*n)*S,e[2]=(l*n-s*o)*S,e[3]=h*S,e[4]=(u*t-s*a)*S,e[5]=(s*r-l*t)*S,e[6]=x*S,e[7]=(n*a-c*t)*S,e[8]=(o*t-n*r)*S,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,l){let a=Math.cos(r),c=Math.sin(r);return this.set(n*a,n*c,-n*(a*o+c*l)+o+e,-s*c,s*a,-s*(-c*o+a*l)+l+t,0,0,1),this}scale(e,t){return ri("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(rc.makeScale(e,t)),this}rotate(e){return ri("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(rc.makeRotation(-e)),this}translate(e,t){return ri("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(rc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};hh.prototype.isMatrix3=!0;var Ye=hh,rc=new Ye,Qh=new Ye().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),jh=new Ye().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Uf(){let i={enabled:!0,workingColorSpace:ps,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===yt&&(s.r=Ii(s.r),s.g=Ii(s.g),s.b=Ii(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===yt&&(s.r=nr(s.r),s.g=nr(s.g),s.b=nr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Di?Vr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ps]:{primaries:e,whitePoint:n,transfer:Vr,toXYZ:Qh,fromXYZ:jh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Cn},outputColorSpaceConfig:{drawingBufferColorSpace:Cn}},[Cn]:{primaries:e,whitePoint:n,transfer:yt,toXYZ:Qh,fromXYZ:jh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Cn}}}),i}var st=Uf();function Ii(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function nr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Hs,va=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Hs===void 0&&(Hs=sr("canvas")),Hs.width=e.width,Hs.height=e.height;let s=Hs.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Hs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=sr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ii(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ii(t[n]/255)*255):t[n]=Ii(t[n]);return{data:t,width:e.width,height:e.height}}else return We("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Ff=0,or=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Ff++}),this.uuid=go(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,l=s.length;o<l;o++)s[o].isDataTexture?r.push(oc(s[o].image)):r.push(oc(s[o]))}else r=oc(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function oc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?va.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(We("Texture: Unable to serialize Texture."),{})}var Of=0,ac=new Z,xn=class i extends ai{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=si,s=si,r=qt,o=fi,l=Sn,a=Pn,c=i.DEFAULT_ANISOTROPY,u=Di){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Of++}),this.uuid=go(),this.name="",this.source=new or(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=l,this.internalFormat=null,this.type=a,this.offset=new ct(0,0),this.repeat=new ct(1,1),this.center=new ct(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ye,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ac).x}get height(){return this.source.getSize(ac).y}get depth(){return this.source.getSize(ac).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){We(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){We(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Vc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case fs:e.x=e.x-Math.floor(e.x);break;case si:e.x=e.x<0?0:1;break;case ga:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case fs:e.y=e.y-Math.floor(e.y);break;case si:e.y=e.y<0?0:1;break;case ga:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};xn.DEFAULT_IMAGE=null;xn.DEFAULT_MAPPING=Vc;xn.DEFAULT_ANISOTROPY=1;var uh=class uh{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=rt(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,a=e.elements,c=a[0],u=a[4],m=a[8],h=a[1],x=a[5],_=a[9],S=a[2],d=a[6],f=a[10];if(Math.abs(u-h)<.01&&Math.abs(m-S)<.01&&Math.abs(_-d)<.01){if(Math.abs(u+h)<.1&&Math.abs(m+S)<.1&&Math.abs(_+d)<.1&&Math.abs(c+x+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let I=(c+1)/2,v=(x+1)/2,C=(f+1)/2,w=(u+h)/4,p=(m+S)/4,b=(_+d)/4;return I>v&&I>C?I<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(I),s=w/n,r=p/n):v>C?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=w/s,r=b/s):C<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),n=p/r,s=b/r),this.set(n,s,r,t),this}let M=Math.sqrt((d-_)*(d-_)+(m-S)*(m-S)+(h-u)*(h-u));return Math.abs(M)<.001&&(M=1),this.x=(d-_)/M,this.y=(m-S)/M,this.z=(h-u)/M,this.w=Math.acos((c+x+f-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this.z=rt(this.z,e.z,t.z),this.w=rt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this.z=rt(this.z,e,t),this.w=rt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(rt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};uh.prototype.isVector4=!0;var Pt=uh,ya=class extends ai{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:qt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Pt(0,0,e,t),this.scissorTest=!1,this.viewport=new Pt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new xn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:qt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let l=this.textures[r],a=l.images?l.images[0]:l.image;a.width=e,a.height=t,a.depth=n,l.isData3DTexture!==!0&&(l.isArrayTexture=a.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new or(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},_n=class extends ya{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Wr=class extends xn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Rt,this.minFilter=Rt,this.wrapR=si,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Sa=class extends xn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Rt,this.minFilter=Rt,this.wrapR=si,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var ka=class ka{constructor(e,t,n,s,r,o,l,a,c,u,m,h,x,_,S,d){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,l,a,c,u,m,h,x,_,S,d)}set(e,t,n,s,r,o,l,a,c,u,m,h,x,_,S,d){let f=this.elements;return f[0]=e,f[4]=t,f[8]=n,f[12]=s,f[1]=r,f[5]=o,f[9]=l,f[13]=a,f[2]=c,f[6]=u,f[10]=m,f[14]=h,f[3]=x,f[7]=_,f[11]=S,f[15]=d,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ka().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Vs.setFromMatrixColumn(e,0).length(),r=1/Vs.setFromMatrixColumn(e,1).length(),o=1/Vs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),l=Math.sin(n),a=Math.cos(s),c=Math.sin(s),u=Math.cos(r),m=Math.sin(r);if(e.order==="XYZ"){let h=o*u,x=o*m,_=l*u,S=l*m;t[0]=a*u,t[4]=-a*m,t[8]=c,t[1]=x+_*c,t[5]=h-S*c,t[9]=-l*a,t[2]=S-h*c,t[6]=_+x*c,t[10]=o*a}else if(e.order==="YXZ"){let h=a*u,x=a*m,_=c*u,S=c*m;t[0]=h+S*l,t[4]=_*l-x,t[8]=o*c,t[1]=o*m,t[5]=o*u,t[9]=-l,t[2]=x*l-_,t[6]=S+h*l,t[10]=o*a}else if(e.order==="ZXY"){let h=a*u,x=a*m,_=c*u,S=c*m;t[0]=h-S*l,t[4]=-o*m,t[8]=_+x*l,t[1]=x+_*l,t[5]=o*u,t[9]=S-h*l,t[2]=-o*c,t[6]=l,t[10]=o*a}else if(e.order==="ZYX"){let h=o*u,x=o*m,_=l*u,S=l*m;t[0]=a*u,t[4]=_*c-x,t[8]=h*c+S,t[1]=a*m,t[5]=S*c+h,t[9]=x*c-_,t[2]=-c,t[6]=l*a,t[10]=o*a}else if(e.order==="YZX"){let h=o*a,x=o*c,_=l*a,S=l*c;t[0]=a*u,t[4]=S-h*m,t[8]=_*m+x,t[1]=m,t[5]=o*u,t[9]=-l*u,t[2]=-c*u,t[6]=x*m+_,t[10]=h-S*m}else if(e.order==="XZY"){let h=o*a,x=o*c,_=l*a,S=l*c;t[0]=a*u,t[4]=-m,t[8]=c*u,t[1]=h*m+S,t[5]=o*u,t[9]=x*m-_,t[2]=_*m-x,t[6]=l*u,t[10]=S*m+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Bf,e,zf)}lookAt(e,t,n){let s=this.elements;return An.subVectors(e,t),An.lengthSq()===0&&(An.z=1),An.normalize(),Gi.crossVectors(n,An),Gi.lengthSq()===0&&(Math.abs(n.z)===1?An.x+=1e-4:An.z+=1e-4,An.normalize(),Gi.crossVectors(n,An)),Gi.normalize(),No.crossVectors(An,Gi),s[0]=Gi.x,s[4]=No.x,s[8]=An.x,s[1]=Gi.y,s[5]=No.y,s[9]=An.y,s[2]=Gi.z,s[6]=No.z,s[10]=An.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],l=n[4],a=n[8],c=n[12],u=n[1],m=n[5],h=n[9],x=n[13],_=n[2],S=n[6],d=n[10],f=n[14],M=n[3],I=n[7],v=n[11],C=n[15],w=s[0],p=s[4],b=s[8],L=s[12],A=s[1],U=s[5],O=s[9],F=s[13],X=s[2],te=s[6],ie=s[10],q=s[14],ce=s[3],se=s[7],re=s[11],Ee=s[15];return r[0]=o*w+l*A+a*X+c*ce,r[4]=o*p+l*U+a*te+c*se,r[8]=o*b+l*O+a*ie+c*re,r[12]=o*L+l*F+a*q+c*Ee,r[1]=u*w+m*A+h*X+x*ce,r[5]=u*p+m*U+h*te+x*se,r[9]=u*b+m*O+h*ie+x*re,r[13]=u*L+m*F+h*q+x*Ee,r[2]=_*w+S*A+d*X+f*ce,r[6]=_*p+S*U+d*te+f*se,r[10]=_*b+S*O+d*ie+f*re,r[14]=_*L+S*F+d*q+f*Ee,r[3]=M*w+I*A+v*X+C*ce,r[7]=M*p+I*U+v*te+C*se,r[11]=M*b+I*O+v*ie+C*re,r[15]=M*L+I*F+v*q+C*Ee,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],l=e[5],a=e[9],c=e[13],u=e[2],m=e[6],h=e[10],x=e[14],_=e[3],S=e[7],d=e[11],f=e[15],M=a*x-c*h,I=l*x-c*m,v=l*h-a*m,C=o*x-c*u,w=o*h-a*u,p=o*m-l*u;return t*(S*M-d*I+f*v)-n*(_*M-d*C+f*w)+s*(_*I-S*C+f*p)-r*(_*v-S*w+d*p)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],l=e[9],a=e[2],c=e[6],u=e[10];return t*(o*u-l*c)-n*(r*u-l*a)+s*(r*c-o*a)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],l=e[5],a=e[6],c=e[7],u=e[8],m=e[9],h=e[10],x=e[11],_=e[12],S=e[13],d=e[14],f=e[15],M=t*l-n*o,I=t*a-s*o,v=t*c-r*o,C=n*a-s*l,w=n*c-r*l,p=s*c-r*a,b=u*S-m*_,L=u*d-h*_,A=u*f-x*_,U=m*d-h*S,O=m*f-x*S,F=h*f-x*d,X=M*F-I*O+v*U+C*A-w*L+p*b;if(X===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let te=1/X;return e[0]=(l*F-a*O+c*U)*te,e[1]=(s*O-n*F-r*U)*te,e[2]=(S*p-d*w+f*C)*te,e[3]=(h*w-m*p-x*C)*te,e[4]=(a*A-o*F-c*L)*te,e[5]=(t*F-s*A+r*L)*te,e[6]=(d*v-_*p-f*I)*te,e[7]=(u*p-h*v+x*I)*te,e[8]=(o*O-l*A+c*b)*te,e[9]=(n*A-t*O-r*b)*te,e[10]=(_*w-S*v+f*M)*te,e[11]=(m*v-u*w-x*M)*te,e[12]=(l*L-o*U-a*b)*te,e[13]=(t*U-n*L+s*b)*te,e[14]=(S*I-_*C-d*M)*te,e[15]=(u*C-m*I+h*M)*te,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,l=e.y,a=e.z,c=r*o,u=r*l;return this.set(c*o+n,c*l-s*a,c*a+s*l,0,c*l+s*a,u*l+n,u*a-s*o,0,c*a-s*l,u*a+s*o,r*a*a+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,l=t._z,a=t._w,c=r+r,u=o+o,m=l+l,h=r*c,x=r*u,_=r*m,S=o*u,d=o*m,f=l*m,M=a*c,I=a*u,v=a*m,C=n.x,w=n.y,p=n.z;return s[0]=(1-(S+f))*C,s[1]=(x+v)*C,s[2]=(_-I)*C,s[3]=0,s[4]=(x-v)*w,s[5]=(1-(h+f))*w,s[6]=(d+M)*w,s[7]=0,s[8]=(_+I)*p,s[9]=(d-M)*p,s[10]=(1-(h+S))*p,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=Vs.set(s[0],s[1],s[2]).length(),l=Vs.set(s[4],s[5],s[6]).length(),a=Vs.set(s[8],s[9],s[10]).length();r<0&&(o=-o),qn.copy(this);let c=1/o,u=1/l,m=1/a;return qn.elements[0]*=c,qn.elements[1]*=c,qn.elements[2]*=c,qn.elements[4]*=u,qn.elements[5]*=u,qn.elements[6]*=u,qn.elements[8]*=m,qn.elements[9]*=m,qn.elements[10]*=m,t.setFromRotationMatrix(qn),n.x=o,n.y=l,n.z=a,this}makePerspective(e,t,n,s,r,o,l=On,a=!1){let c=this.elements,u=2*r/(t-e),m=2*r/(n-s),h=(t+e)/(t-e),x=(n+s)/(n-s),_,S;if(a)_=r/(o-r),S=o*r/(o-r);else if(l===On)_=-(o+r)/(o-r),S=-2*o*r/(o-r);else if(l===Gr)_=-o/(o-r),S=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=m,c[9]=x,c[13]=0,c[2]=0,c[6]=0,c[10]=_,c[14]=S,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,l=On,a=!1){let c=this.elements,u=2/(t-e),m=2/(n-s),h=-(t+e)/(t-e),x=-(n+s)/(n-s),_,S;if(a)_=1/(o-r),S=o/(o-r);else if(l===On)_=-2/(o-r),S=-(o+r)/(o-r);else if(l===Gr)_=-1/(o-r),S=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=m,c[9]=0,c[13]=x,c[2]=0,c[6]=0,c[10]=_,c[14]=S,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};ka.prototype.isMatrix4=!0;var Mt=ka,Vs=new Z,qn=new Mt,Bf=new Z(0,0,0),zf=new Z(1,1,1),Gi=new Z,No=new Z,An=new Z,eu=new Mt,tu=new on,Bn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],l=s[8],a=s[1],c=s[5],u=s[9],m=s[2],h=s[6],x=s[10];switch(t){case"XYZ":this._y=Math.asin(rt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,x),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-rt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(l,x),this._z=Math.atan2(a,c)):(this._y=Math.atan2(-m,r),this._z=0);break;case"ZXY":this._x=Math.asin(rt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-m,x),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(a,r));break;case"ZYX":this._y=Math.asin(-rt(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(h,x),this._z=Math.atan2(a,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(rt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-m,r)):(this._x=0,this._y=Math.atan2(l,x));break;case"XZY":this._z=Math.asin(-rt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(l,r)):(this._x=Math.atan2(-u,x),this._y=0);break;default:We("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return eu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(eu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return tu.setFromEuler(this),this.setFromQuaternion(tu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Bn.DEFAULT_ORDER="XYZ";var Xr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},kf=0,nu=new Z,Gs=new on,Ei=new Mt,Uo=new Z,Ur=new Z,Hf=new Z,Vf=new on,iu=new Z(1,0,0),su=new Z(0,1,0),ru=new Z(0,0,1),ou={type:"added"},Gf={type:"removed"},Ws={type:"childadded",child:null},lc={type:"childremoved",child:null},cc=!0,hc=!0,li=class i extends ai{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:kf++}),this.uuid=go(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new Z,t=new Bn,n=new on,s=new Z(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Mt},normalMatrix:{value:new Ye}}),this.matrix=new Mt,this.matrixWorld=new Mt,this.matrixAutoUpdate=cc,this.matrixWorldAutoUpdate=hc,this.matrixWorldNeedsUpdate=!1,this.layers=new Xr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Gs.setFromAxisAngle(e,t),this.quaternion.multiply(Gs),this}rotateOnWorldAxis(e,t){return Gs.setFromAxisAngle(e,t),this.quaternion.premultiply(Gs),this}rotateX(e){return this.rotateOnAxis(iu,e)}rotateY(e){return this.rotateOnAxis(su,e)}rotateZ(e){return this.rotateOnAxis(ru,e)}translateOnAxis(e,t){return nu.copy(e).applyQuaternion(this.quaternion),this.position.add(nu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(iu,e)}translateY(e){return this.translateOnAxis(su,e)}translateZ(e){return this.translateOnAxis(ru,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ei.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Uo.copy(e):Uo.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ur.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ei.lookAt(Ur,Uo,this.up):Ei.lookAt(Uo,Ur,this.up),this.quaternion.setFromRotationMatrix(Ei),s&&(Ei.extractRotation(s.matrixWorld),Gs.setFromRotationMatrix(Ei),this.quaternion.premultiply(Gs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ge("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ou),Ws.child=e,this.dispatchEvent(Ws),Ws.child=null):Ge("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Gf),lc.child=e,this.dispatchEvent(lc),lc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ei.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ei.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ei),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ou),Ws.child=e,this.dispatchEvent(Ws),Ws.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ur,e,Hf),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ur,Vf,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,l=r.length;o<l;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(l=>({...l})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(l,a){return l[a.uuid]===void 0&&(l[a.uuid]=a.toJSON(e)),a.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let a=l.shapes;if(Array.isArray(a))for(let c=0,u=a.length;c<u;c++){let m=a[c];r(e.shapes,m)}else r(e.shapes,a)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let a=0,c=this.material.length;a<c;a++)l.push(r(e.materials,this.material[a]));s.material=l}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let l=0;l<this.children.length;l++)s.children.push(this.children[l].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let l=0;l<this.animations.length;l++){let a=this.animations[l];s.animations.push(r(e.animations,a))}}if(t){let l=o(e.geometries),a=o(e.materials),c=o(e.textures),u=o(e.images),m=o(e.shapes),h=o(e.skeletons),x=o(e.animations),_=o(e.nodes);l.length>0&&(n.geometries=l),a.length>0&&(n.materials=a),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),m.length>0&&(n.shapes=m),h.length>0&&(n.skeletons=h),x.length>0&&(n.animations=x),_.length>0&&(n.nodes=_)}return n.object=s,n;function o(l){let a=[];for(let c in l){let u=l[c];delete u.metadata,a.push(u)}return a}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ri('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),cc}static set DEFAULT_MATRIX_AUTO_UPDATE(e){ri('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),cc=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ri('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),hc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){ri('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),hc=e}};li.DEFAULT_UP=new Z(0,1,0);var vt=class extends li{constructor(){super(),this.isGroup=!0,this.type="Group"}},Wf={type:"move"},ar=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new vt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new vt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new vt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Z,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,l=this._targetRay,a=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let S of e.hand.values()){let d=t.getJointPose(S,n),f=this._getHandJoint(c,S);d!==null&&(f.matrix.fromArray(d.transform.matrix),f.matrix.decompose(f.position,f.quaternion,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=d.radius),f.visible=d!==null}let u=c.joints["index-finger-tip"],m=c.joints["thumb-tip"],h=u.position.distanceTo(m.position),x=.02,_=.005;c.inputState.pinching&&h>x+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=x-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else a!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,a.eventsEnabled&&a.dispatchEvent({type:"gripUpdated",data:e,target:this})));l!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(Wf)))}return l!==null&&(l.visible=s!==null),a!==null&&(a.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new vt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},nd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Yn={h:0,s:0,l:0},ls={h:0,s:0,l:0};function uc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var ht=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Cn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,st.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=st.workingColorSpace){return this.r=e,this.g=t,this.b=n,st.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=st.workingColorSpace){if(e=Lf(e,1),t=rt(t,0,1),n=rt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=uc(o,r,e+1/3),this.g=uc(o,r,e),this.b=uc(o,r,e-1/3)}return st.colorSpaceToWorking(this,s),this}setStyle(e,t=Cn){function n(r){r!==void 0&&parseFloat(r)<1&&We("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],l=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:We("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);We("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Cn){let n=nd[e.toLowerCase()];return n!==void 0?this.setHex(n,t):We("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ii(e.r),this.g=Ii(e.g),this.b=Ii(e.b),this}copyLinearToSRGB(e){return this.r=nr(e.r),this.g=nr(e.g),this.b=nr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Cn){return st.workingToColorSpace(dn.copy(this),e),Math.round(rt(dn.r*255,0,255))*65536+Math.round(rt(dn.g*255,0,255))*256+Math.round(rt(dn.b*255,0,255))}getHexString(e=Cn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=st.workingColorSpace){st.workingToColorSpace(dn.copy(this),t);let n=dn.r,s=dn.g,r=dn.b,o=Math.max(n,s,r),l=Math.min(n,s,r),a,c,u=(l+o)/2;if(l===o)a=0,c=0;else{let m=o-l;switch(c=u<=.5?m/(o+l):m/(2-o-l),o){case n:a=(s-r)/m+(s<r?6:0);break;case s:a=(r-n)/m+2;break;case r:a=(n-s)/m+4;break}a/=6}return e.h=a,e.s=c,e.l=u,e}getRGB(e,t=st.workingColorSpace){return st.workingToColorSpace(dn.copy(this),t),e.r=dn.r,e.g=dn.g,e.b=dn.b,e}getStyle(e=Cn){st.workingToColorSpace(dn.copy(this),e);let t=dn.r,n=dn.g,s=dn.b;return e!==Cn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Yn),this.setHSL(Yn.h+e,Yn.s+t,Yn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Yn),e.getHSL(ls),Yn.s===0&&(Yn.h=ls.h),ls.s===0&&(ls.h=Yn.h);let n=ic(Yn.h,ls.h,t),s=ic(Yn.s,ls.s,t),r=ic(Yn.l,ls.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},dn=new ht;ht.NAMES=nd;var ms=class extends li{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Bn,this.environmentIntensity=1,this.environmentRotation=new Bn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Zn=new Z,Ti=new Z,dc=new Z,Ai=new Z,Xs=new Z,qs=new Z,au=new Z,fc=new Z,pc=new Z,mc=new Z,gc=new Pt,xc=new Pt,_c=new Pt,qr=class i{constructor(e=new Z,t=new Z,n=new Z){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Zn.subVectors(e,t),s.cross(Zn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Zn.subVectors(s,t),Ti.subVectors(n,t),dc.subVectors(e,t);let o=Zn.dot(Zn),l=Zn.dot(Ti),a=Zn.dot(dc),c=Ti.dot(Ti),u=Ti.dot(dc),m=o*c-l*l;if(m===0)return r.set(0,0,0),null;let h=1/m,x=(c*a-l*u)*h,_=(o*u-l*a)*h;return r.set(1-x-_,_,x)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Ai)===null?!1:Ai.x>=0&&Ai.y>=0&&Ai.x+Ai.y<=1}static getInterpolation(e,t,n,s,r,o,l,a){return this.getBarycoord(e,t,n,s,Ai)===null?(a.x=0,a.y=0,"z"in a&&(a.z=0),"w"in a&&(a.w=0),null):(a.setScalar(0),a.addScaledVector(r,Ai.x),a.addScaledVector(o,Ai.y),a.addScaledVector(l,Ai.z),a)}static getInterpolatedAttribute(e,t,n,s,r,o){return gc.setScalar(0),xc.setScalar(0),_c.setScalar(0),gc.fromBufferAttribute(e,t),xc.fromBufferAttribute(e,n),_c.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(gc,r.x),o.addScaledVector(xc,r.y),o.addScaledVector(_c,r.z),o}static isFrontFacing(e,t,n,s){return Zn.subVectors(n,t),Ti.subVectors(e,t),Zn.cross(Ti).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Zn.subVectors(this.c,this.b),Ti.subVectors(this.a,this.b),Zn.cross(Ti).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,l;Xs.subVectors(s,n),qs.subVectors(r,n),fc.subVectors(e,n);let a=Xs.dot(fc),c=qs.dot(fc);if(a<=0&&c<=0)return t.copy(n);pc.subVectors(e,s);let u=Xs.dot(pc),m=qs.dot(pc);if(u>=0&&m<=u)return t.copy(s);let h=a*m-u*c;if(h<=0&&a>=0&&u<=0&&a-u>0)return o=a/(a-u),t.copy(n).addScaledVector(Xs,o);mc.subVectors(e,r);let x=Xs.dot(mc),_=qs.dot(mc);if(_>=0&&x<=_)return t.copy(r);let S=x*c-a*_;if(S<=0&&c>=0&&_<=0)return l=c/(c-_),t.copy(n).addScaledVector(qs,l);let d=u*_-x*m;if(d<=0&&m-u>=0&&x-_>=0)return au.subVectors(r,s),l=(m-u)/(m-u+(x-_)),t.copy(s).addScaledVector(au,l);let f=1/(d+S+h);return o=S*f,l=h*f,t.copy(n).addScaledVector(Xs,o).addScaledVector(qs,l)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ci=class{constructor(e=new Z(1/0,1/0,1/0),t=new Z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Jn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Jn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Jn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,l=r.count;o<l;o++)e.isMesh===!0?e.getVertexPosition(o,Jn):Jn.fromBufferAttribute(r,o),Jn.applyMatrix4(e.matrixWorld),this.expandByPoint(Jn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Fo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Fo.copy(n.boundingBox)),Fo.applyMatrix4(e.matrixWorld),this.union(Fo)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Jn),Jn.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Fr),Oo.subVectors(this.max,Fr),Ys.subVectors(e.a,Fr),Zs.subVectors(e.b,Fr),Js.subVectors(e.c,Fr),!vc(Xf,Ys,Zs,Js,Oo)))return!1;Wi.subVectors(Zs,Ys),Xi.subVectors(Js,Zs),cs.subVectors(Ys,Js);let t=[0,-Wi.z,Wi.y,0,-Xi.z,Xi.y,0,-cs.z,cs.y,Wi.z,0,-Wi.x,Xi.z,0,-Xi.x,cs.z,0,-cs.x,-Wi.y,Wi.x,0,-Xi.y,Xi.x,0,-cs.y,cs.x,0];return vc(t,Ys,Zs,Js,Oo)?(Bo.crossVectors(Wi,Xi),t=[Bo.x,Bo.y,Bo.z],vc(t,Ys,Zs,Js,Oo)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Jn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Jn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ri[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ri[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ri[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ri[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ri[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ri[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ri[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ri[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ri),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ri=[new Z,new Z,new Z,new Z,new Z,new Z,new Z,new Z],Jn=new Z,Fo=new ci,Ys=new Z,Zs=new Z,Js=new Z,Wi=new Z,Xi=new Z,cs=new Z,Fr=new Z,Oo=new Z,Bo=new Z,hs=new Z,Xf=[1,0,0,0,1,0,0,0,1];function vc(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){hs.fromArray(i,r);let l=s.x*Math.abs(hs.x)+s.y*Math.abs(hs.y)+s.z*Math.abs(hs.z),a=e.dot(hs),c=t.dot(hs),u=n.dot(hs);if(Math.max(-Math.max(a,c,u),Math.min(a,c,u))>l)return!1}return!0}var Xt=new Z,zo=new ct,qf=0,Ht=class extends ai{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:qf++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Ku,this.updateRanges=[],this.gpuType=Ln,this.version=0,this._normalizationScale=e!==void 0?ih(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)zo.fromBufferAttribute(this,t),zo.applyMatrix3(e),this.setXY(t,zo.x,zo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Xt.fromBufferAttribute(this,t),Xt.applyMatrix3(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Xt.fromBufferAttribute(this,t),Xt.applyMatrix4(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Xt.fromBufferAttribute(this,t),Xt.applyNormalMatrix(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Xt.fromBufferAttribute(this,t),Xt.transformDirection(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Df(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Nf(e,this.array)}};var Yr=class extends Ht{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Zr=class extends Ht{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var gn=class extends Ht{constructor(e,t,n){super(new Float32Array(e),t,n)}},Yf=new ci,Or=new Z,yc=new Z,Yi=class{constructor(e=new Z,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Yf.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Or.subVectors(e,this.center);let t=Or.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Or,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(yc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Or.copy(e.center).add(yc)),this.expandByPoint(Or.copy(e.center).sub(yc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Zf=0,Fn=new Mt,Sc=new li,$s=new Z,Rn=new ci,Br=new ci,ni=new Z,ko=new Z,Ho=new Z,an=class i extends ai{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Zf++}),this.uuid=go(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Cf(e)?Zr:Yr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ye().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Fn.makeRotationFromQuaternion(e),this.applyMatrix4(Fn),this}rotateX(e){return Fn.makeRotationX(e),this.applyMatrix4(Fn),this}rotateY(e){return Fn.makeRotationY(e),this.applyMatrix4(Fn),this}rotateZ(e){return Fn.makeRotationZ(e),this.applyMatrix4(Fn),this}translate(e,t,n){return Fn.makeTranslation(e,t,n),this.applyMatrix4(Fn),this}scale(e,t,n){return Fn.makeScale(e,t,n),this.applyMatrix4(Fn),this}lookAt(e){return Sc.lookAt(e),Sc.updateMatrix(),this.applyMatrix4(Sc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter($s).negate(),this.translate($s.x,$s.y,$s.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new gn(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&We("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ci);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ge("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Z(-1/0,-1/0,-1/0),new Z(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Rn.setFromBufferAttribute(r),this.morphTargetsRelative?(ko.addVectors(this.boundingBox.min,Rn.min),Ho.addVectors(this.boundingBox.max,Rn.max),this.boundingBox.expandByPoint(ko),this.boundingBox.expandByPoint(Ho)):(this.boundingBox.expandByPoint(Rn.min),this.boundingBox.expandByPoint(Rn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ge('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Yi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ge("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Z,1/0);return}if(e){let n=this.boundingSphere.center;if(Rn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let l=t[r];Br.setFromBufferAttribute(l),this.morphTargetsRelative?(ko.addVectors(Rn.min,Br.min),Ho.addVectors(Rn.max,Br.max),Rn.expandByPoint(ko),Rn.expandByPoint(Ho)):(Rn.expandByPoint(Br.min),Rn.expandByPoint(Br.max))}Rn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)ni.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(ni));if(t)for(let r=0,o=t.length;r<o;r++){let l=t[r],a=this.morphTargetsRelative;for(let c=0,u=l.count;c<u;c++)ni.fromBufferAttribute(l,c),a&&($s.fromBufferAttribute(e,c),ni.add($s)),s=Math.max(s,n.distanceToSquared(ni))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ge('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ge("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Ht(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let l=[],a=[],c=new Uint8Array(n.count);for(let L=0;L<n.count;L++)l[L]=new Z,a[L]=new Z;let u=new Z,m=new Z,h=new Z,x=new ct,_=new ct,S=new ct,d=new Z,f=new Z;function M(L,A,U){c[L]=c[A]=c[U]=1,u.fromBufferAttribute(n,L),m.fromBufferAttribute(n,A),h.fromBufferAttribute(n,U),x.fromBufferAttribute(r,L),_.fromBufferAttribute(r,A),S.fromBufferAttribute(r,U),m.sub(u),h.sub(u),_.sub(x),S.sub(x);let O=1/(_.x*S.y-S.x*_.y);isFinite(O)&&(d.copy(m).multiplyScalar(S.y).addScaledVector(h,-_.y).multiplyScalar(O),f.copy(h).multiplyScalar(_.x).addScaledVector(m,-S.x).multiplyScalar(O),l[L].add(d),l[A].add(d),l[U].add(d),a[L].add(f),a[A].add(f),a[U].add(f))}let I=this.groups;I.length===0&&(I=[{start:0,count:e.count}]);for(let L=0,A=I.length;L<A;++L){let U=I[L],O=U.start,F=U.count;for(let X=O,te=Math.min(e.count,O+F);X<te;X+=3)M(e.getX(X+0),e.getX(X+1),e.getX(X+2))}let v=new Z,C=new Z,w=new Z,p=new Z;function b(L){w.fromBufferAttribute(s,L),p.copy(w);let A=l[L];v.copy(A),v.sub(w.multiplyScalar(w.dot(A))).normalize(),v.lengthSq()===0&&(Math.abs(p.x)<.9?v.set(1,0,0):v.set(0,1,0),v.crossVectors(p,v).normalize()),C.crossVectors(p,A);let O=C.dot(a[L])<0?-1:1;o.setXYZW(L,v.x,v.y,v.z,O)}for(let L=0,A=n.count;L<A;++L)c[L]&&b(L);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Ht(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,x=n.count;h<x;h++)n.setXYZ(h,0,0,0);let s=new Z,r=new Z,o=new Z,l=new Z,a=new Z,c=new Z,u=new Z,m=new Z;if(e)for(let h=0,x=e.count;h<x;h+=3){let _=e.getX(h+0),S=e.getX(h+1),d=e.getX(h+2);s.fromBufferAttribute(t,_),r.fromBufferAttribute(t,S),o.fromBufferAttribute(t,d),u.subVectors(o,r),m.subVectors(s,r),u.cross(m),l.fromBufferAttribute(n,_),a.fromBufferAttribute(n,S),c.fromBufferAttribute(n,d),l.add(u),a.add(u),c.add(u),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(S,a.x,a.y,a.z),n.setXYZ(d,c.x,c.y,c.z)}else for(let h=0,x=t.count;h<x;h+=3)s.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),o.fromBufferAttribute(t,h+2),u.subVectors(o,r),m.subVectors(s,r),u.cross(m),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)ni.fromBufferAttribute(e,t),ni.normalize(),e.setXYZ(t,ni.x,ni.y,ni.z)}toNonIndexed(){function e(l,a){let c=l.array,u=l.itemSize,m=l.normalized,h=new c.constructor(a.length*u),x=0,_=0;for(let S=0,d=a.length;S<d;S++){l.isInterleavedBufferAttribute?x=a[S]*l.data.stride+l.offset:x=a[S]*u;for(let f=0;f<u;f++)h[_++]=c[x++]}return new Ht(h,u,m)}if(this.index===null)return We("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let l in s){let a=s[l],c=e(a,n);t.setAttribute(l,c)}let r=this.morphAttributes;for(let l in r){let a=[],c=r[l];for(let u=0,m=c.length;u<m;u++){let h=c[u],x=e(h,n);a.push(x)}t.morphAttributes[l]=a}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let l=0,a=o.length;l<a;l++){let c=o[l];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let a=this.parameters;for(let c in a)a[c]!==void 0&&(e[c]=a[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let a in n){let c=n[a];e.data.attributes[a]=c.toJSON(e.data)}let s={},r=!1;for(let a in this.morphAttributes){let c=this.morphAttributes[a],u=[];for(let m=0,h=c.length;m<h;m++){let x=c[m];u.push(x.toJSON(e.data))}u.length>0&&(s[a]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let l=this.boundingSphere;return l!==null&&(e.data.boundingSphere=l.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],m=r[c];for(let h=0,x=m.length;h<x;h++)u.push(m[h].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let m=o[c];this.addGroup(m.start,m.count,m.materialIndex)}let l=e.boundingBox;l!==null&&(this.boundingBox=l.clone());let a=e.boundingSphere;return a!==null&&(this.boundingSphere=a.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Mc=new Z,Jf=new Z,$f=new Ye,$n=class{constructor(e=new Z(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Mc.subVectors(n,t).cross(Jf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Mc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||$f.getNormalMatrix(e),s=this.coplanarPoint(Mc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Kf=0,gs=class extends ai{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Kf++}),this.uuid=go(),this.name="",this.type="Material",this.blending=dr,this.side=Ki,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ro,this.blendDst=oo,this.blendEquation=Ss,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ht(0,0,0),this.blendAlpha=0,this.depthFunc=ir,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Xu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=aa,this.stencilZFail=aa,this.stencilZPass=aa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){We(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){We(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let l in r){let a=r[l];delete a.metadata,o.push(a)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new ht().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new $n().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ct().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ct().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Ci=new Z,bc=new Z,Vo=new Z,Go=new Z,Ma=class{constructor(e=new Z,t=new Z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ci)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ci.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ci.copy(this.origin).addScaledVector(this.direction,t),Ci.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){bc.copy(e).add(t).multiplyScalar(.5),Vo.copy(t).sub(e).normalize(),Go.copy(this.origin).sub(bc);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Vo),l=Go.dot(this.direction),a=-Go.dot(Vo),c=Go.lengthSq(),u=Math.abs(1-o*o),m,h,x,_;if(u>0)if(m=o*a-l,h=o*l-a,_=r*u,m>=0)if(h>=-_)if(h<=_){let S=1/u;m*=S,h*=S,x=m*(m+o*h+2*l)+h*(o*m+h+2*a)+c}else h=r,m=Math.max(0,-(o*h+l)),x=-m*m+h*(h+2*a)+c;else h=-r,m=Math.max(0,-(o*h+l)),x=-m*m+h*(h+2*a)+c;else h<=-_?(m=Math.max(0,-(-o*r+l)),h=m>0?-r:Math.min(Math.max(-r,-a),r),x=-m*m+h*(h+2*a)+c):h<=_?(m=0,h=Math.min(Math.max(-r,-a),r),x=h*(h+2*a)+c):(m=Math.max(0,-(o*r+l)),h=m>0?r:Math.min(Math.max(-r,-a),r),x=-m*m+h*(h+2*a)+c);else h=o>0?-r:r,m=Math.max(0,-(o*h+l)),x=-m*m+h*(h+2*a)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,m),s&&s.copy(bc).addScaledVector(Vo,h),x}intersectSphere(e,t){if(e.radius<0)return null;Ci.subVectors(e.center,this.origin);let n=Ci.dot(this.direction),s=Ci.dot(Ci)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),l=n-o,a=n+o;return a<0?null:l<0?this.at(a,t):this.at(l,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,l,a,c=1/this.direction.x,u=1/this.direction.y,m=1/this.direction.z,h=this.origin;return c>=0?(n=(e.min.x-h.x)*c,s=(e.max.x-h.x)*c):(n=(e.max.x-h.x)*c,s=(e.min.x-h.x)*c),u>=0?(r=(e.min.y-h.y)*u,o=(e.max.y-h.y)*u):(r=(e.max.y-h.y)*u,o=(e.min.y-h.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),m>=0?(l=(e.min.z-h.z)*m,a=(e.max.z-h.z)*m):(l=(e.max.z-h.z)*m,a=(e.min.z-h.z)*m),n>a||l>s)||((l>n||n!==n)&&(n=l),(a<s||s!==s)&&(s=a),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Ci)!==null}intersectTriangle(e,t,n,s,r){let o=this.origin,l=this.direction,a=l.x,c=l.y,u=l.z,m=e.x-o.x,h=e.y-o.y,x=e.z-o.z,_=t.x-o.x,S=t.y-o.y,d=t.z-o.z,f=n.x-o.x,M=n.y-o.y,I=n.z-o.z,v=Math.abs(a),C=Math.abs(c),w=Math.abs(u),p,b,L,A,U,O,F,X,te,ie,q,ce;if(v>=C&&v>=w?(L=a,O=m,te=_,ce=f,a>=0?(p=c,b=u,A=h,U=x,F=S,X=d,ie=M,q=I):(p=u,b=c,A=x,U=h,F=d,X=S,ie=I,q=M)):C>=w?(L=c,O=h,te=S,ce=M,c>=0?(p=u,b=a,A=x,U=m,F=d,X=_,ie=I,q=f):(p=a,b=u,A=m,U=x,F=_,X=d,ie=f,q=I)):(L=u,O=x,te=d,ce=I,u>=0?(p=a,b=c,A=m,U=h,F=_,X=S,ie=f,q=M):(p=c,b=a,A=h,U=m,F=S,X=_,ie=M,q=f)),L===0)return null;let se=p/L,re=b/L,Ee=1/L,Pe=A-se*O,ae=U-re*O,N=F-se*te,Y=X-re*te,$=ie-se*ce,me=q-re*ce,fe=$*Y-me*N,Te=Pe*me-ae*$,ke=N*ae-Y*Pe;if(s){if(fe<0||Te<0||ke<0)return null}else if((fe<0||Te<0||ke<0)&&(fe>0||Te>0||ke>0))return null;let Ue=fe+Te+ke;if(Ue===0)return null;let T=Ee*(fe*O+Te*te+ke*ce);return(Ue>0?T<0:T>0)?null:this.at(T/Ue,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ba=class extends gs{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ht(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bn,this.combine=Nc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},lu=new Mt,us=new Ma,Wo=new Yi,cu=new Z,Xo=new Z,qo=new Z,Yo=new Z,hu=new Z,uu=new Z,du=new Z,Zo=new ct,Jo=new ct,$o=new ct,wc=new Pt,Ko=new Pt,fu=new Z,Qo=new Z,Ze=class extends li{constructor(e=new an,t=new ba){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],o=s.morphAttributes[e],l=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let a=this.morphTargetInfluences;if(o&&a){Ko.setScalar(0);for(let c=0,u=o.length;c<u;c++){let m=a[c];m!==0&&(wc.fromBufferAttribute(o[c],t),l?Ko.addScaledVector(wc,m):Ko.addScaledVector(wc.sub(n),m))}n.add(Ko)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Wo.copy(n.boundingSphere),Wo.applyMatrix4(r),us.copy(e.ray).recast(e.near),!(Wo.containsPoint(us.origin)===!1&&(us.intersectSphere(Wo,cu)===null||us.origin.distanceToSquared(cu)>(e.far-e.near)**2))&&(lu.copy(r).invert(),us.copy(e.ray).applyMatrix4(lu),!(n.boundingBox!==null&&us.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,us)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,l=r.index,a=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,m=r.attributes.normal,h=r.groups,x=r.drawRange;if(l!==null)if(Array.isArray(o))for(let _=0,S=h.length;_<S;_++){let d=h[_],f=o[d.materialIndex],M=Math.max(d.start,x.start),I=Math.min(l.count,Math.min(d.start+d.count,x.start+x.count));for(let v=M,C=I;v<C;v+=3){let w=l.getX(v),p=l.getX(v+1),b=l.getX(v+2);s=jo(this,f,e,n,c,u,m,w,p,b),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=d.materialIndex,t.push(s))}}else{let _=Math.max(0,x.start),S=Math.min(l.count,x.start+x.count);for(let d=_,f=S;d<f;d+=3){let M=l.getX(d),I=l.getX(d+1),v=l.getX(d+2);s=jo(this,o,e,n,c,u,m,M,I,v),s&&(s.faceIndex=Math.floor(d/3),t.push(s))}}else if(a!==void 0)if(Array.isArray(o))for(let _=0,S=h.length;_<S;_++){let d=h[_],f=o[d.materialIndex],M=Math.max(d.start,x.start),I=Math.min(a.count,Math.min(d.start+d.count,x.start+x.count));for(let v=M,C=I;v<C;v+=3){let w=v,p=v+1,b=v+2;s=jo(this,f,e,n,c,u,m,w,p,b),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=d.materialIndex,t.push(s))}}else{let _=Math.max(0,x.start),S=Math.min(a.count,x.start+x.count);for(let d=_,f=S;d<f;d+=3){let M=d,I=d+1,v=d+2;s=jo(this,o,e,n,c,u,m,M,I,v),s&&(s.faceIndex=Math.floor(d/3),t.push(s))}}}};function Qf(i,e,t,n,s,r,o,l){let a;if(e.side===ln?a=n.intersectTriangle(o,r,s,!0,l):a=n.intersectTriangle(s,r,o,e.side===Ki,l),a===null)return null;Qo.copy(l),Qo.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Qo);return c<t.near||c>t.far?null:{distance:c,point:Qo.clone(),object:i}}function jo(i,e,t,n,s,r,o,l,a,c){i.getVertexAttribute("position",l,Xo),i.getVertexAttribute("position",a,qo),i.getVertexAttribute("position",c,Yo);let u=Qf(i,e,t,n,Xo,qo,Yo,fu);if(u){let m=new Z;qr.getBarycoord(fu,Xo,qo,Yo,m),s&&(i.getVertexAttribute("uv",l,Zo),i.getVertexAttribute("uv",a,Jo),i.getVertexAttribute("uv",c,$o),u.uv=new ct().addScaledVector(Zo,m.x).addScaledVector(Jo,m.y).addScaledVector($o,m.z)),r&&(i.getVertexAttribute("uv1",l,Zo),i.getVertexAttribute("uv1",a,Jo),i.getVertexAttribute("uv1",c,$o),u.uv1=new ct().addScaledVector(Zo,m.x).addScaledVector(Jo,m.y).addScaledVector($o,m.z)),o&&(i.getVertexAttribute("normal",l,hu),i.getVertexAttribute("normal",a,uu),i.getVertexAttribute("normal",c,du),u.normal=new Z().addScaledVector(hu,m.x).addScaledVector(uu,m.y).addScaledVector(du,m.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let h={a:l,b:a,c,normal:new Z,materialIndex:0};qr.getNormal(Xo,qo,Yo,h.normal),u.face=h,u.barycoord=m}return u}var hi=class extends xn{constructor(e=null,t=1,n=1,s,r,o,l,a,c=Rt,u=Rt,m,h){super(null,o,l,a,c,u,s,r,m,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var xs=class extends Ht{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ks=new Mt,pu=new Mt,ea=[],mu=new ci,jf=new Mt,zr=new Ze,kr=new Yi,_s=class extends Ze{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new xs(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,jf)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ci),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ks),mu.copy(e.boundingBox).applyMatrix4(Ks),this.boundingBox.union(mu)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Yi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ks),kr.copy(e.boundingSphere).applyMatrix4(Ks),this.boundingSphere.union(kr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let l=0;l<n.length;l++)n[l]=s[o+l]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(zr.geometry=this.geometry,zr.material=this.material,zr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),kr.copy(this.boundingSphere),kr.applyMatrix4(n),e.ray.intersectsSphere(kr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ks),pu.multiplyMatrices(n,Ks),zr.matrixWorld=pu,zr.raycast(e,ea);for(let o=0,l=ea.length;o<l;o++){let a=ea[o];a.instanceId=r,a.object=this,t.push(a)}ea.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new xs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new hi(new Float32Array(s*this.count),s,this.count,qa,Ln));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let l=this.geometry.morphTargetsRelative?1:1-o,a=s*e;return r[a]=l,r.set(n,a+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},ds=new Yi,ep=new ct(.5,.5),ta=new Z,vs=class{constructor(e=new $n,t=new $n,n=new $n,s=new $n,r=new $n,o=new $n){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let l=this.planes;return l[0].copy(e),l[1].copy(t),l[2].copy(n),l[3].copy(s),l[4].copy(r),l[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=On,n=!1){let s=this.planes,r=e.elements,o=r[0],l=r[1],a=r[2],c=r[3],u=r[4],m=r[5],h=r[6],x=r[7],_=r[8],S=r[9],d=r[10],f=r[11],M=r[12],I=r[13],v=r[14],C=r[15];if(s[0].setComponents(c-o,x-u,f-_,C-M).normalize(),s[1].setComponents(c+o,x+u,f+_,C+M).normalize(),s[2].setComponents(c+l,x+m,f+S,C+I).normalize(),s[3].setComponents(c-l,x-m,f-S,C-I).normalize(),n)s[4].setComponents(a,h,d,v).normalize(),s[5].setComponents(c-a,x-h,f-d,C-v).normalize();else if(s[4].setComponents(c-a,x-h,f-d,C-v).normalize(),t===On)s[5].setComponents(c+a,x+h,f+d,C+v).normalize();else if(t===Gr)s[5].setComponents(a,h,d,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ds.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ds.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ds)}intersectsSprite(e){ds.center.set(0,0,0);let t=ep.distanceTo(e.center);return ds.radius=.7071067811865476+t,ds.applyMatrix4(e.matrixWorld),this.intersectsSphere(ds)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(ta.x=s.normal.x>0?e.max.x:e.min.x,ta.y=s.normal.y>0?e.max.y:e.min.y,ta.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ta)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},gu=new Mt,wa=class i{constructor(){this.coordinateSystem=On,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];gu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new vs),n[s].setFromProjectionMatrix(gu,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new vs),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Jr=class extends xn{constructor(e=[],t=Li,n,s,r,o,l,a,c,u){super(e,t,n,s,r,o,l,a,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};var Pi=class extends xn{constructor(e,t,n=Kn,s,r,o,l=Rt,a=Rt,c,u=oi,m=1){if(u!==oi&&u!==pi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:m};super(h,s,r,o,l,a,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new or(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},$r=class extends Pi{constructor(e,t=Kn,n=Li,s,r,o=Rt,l=Rt,a,c=oi){let u={width:e,height:e,depth:1},m=[u,u,u,u,u,u];super(e,e,t,n,s,r,o,l,a,c),this.image=m,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Kr=class extends xn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},lr=class i extends an{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let l=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let a=[],c=[],u=[],m=[],h=0,x=0;_("z","y","x",-1,-1,n,t,e,o,r,0),_("z","y","x",1,-1,n,t,-e,o,r,1),_("x","z","y",1,1,e,n,t,s,o,2),_("x","z","y",1,-1,e,n,-t,s,o,3),_("x","y","z",1,-1,e,t,n,s,r,4),_("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(a),this.setAttribute("position",new gn(c,3)),this.setAttribute("normal",new gn(u,3)),this.setAttribute("uv",new gn(m,2));function _(S,d,f,M,I,v,C,w,p,b,L){let A=v/p,U=C/b,O=v/2,F=C/2,X=w/2,te=p+1,ie=b+1,q=0,ce=0,se=new Z;for(let re=0;re<ie;re++){let Ee=re*U-F;for(let Pe=0;Pe<te;Pe++){let ae=Pe*A-O;se[S]=ae*M,se[d]=Ee*I,se[f]=X,c.push(se.x,se.y,se.z),se[S]=0,se[d]=0,se[f]=w>0?1:-1,u.push(se.x,se.y,se.z),m.push(Pe/p),m.push(1-re/b),q+=1}}for(let re=0;re<b;re++)for(let Ee=0;Ee<p;Ee++){let Pe=h+Ee+te*re,ae=h+Ee+te*(re+1),N=h+(Ee+1)+te*(re+1),Y=h+(Ee+1)+te*re;a.push(Pe,ae,Y),a.push(ae,N,Y),ce+=6}l.addGroup(x,ce,L),x+=ce,h+=q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var sn=class i extends an{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,l=Math.floor(n),a=Math.floor(s),c=l+1,u=a+1,m=e/l,h=t/a,x=[],_=[],S=[],d=[];for(let f=0;f<u;f++){let M=f*h-o;for(let I=0;I<c;I++){let v=I*m-r;_.push(v,-M,0),S.push(0,0,1),d.push(I/l),d.push(1-f/a)}}for(let f=0;f<a;f++)for(let M=0;M<l;M++){let I=M+c*f,v=M+c*(f+1),C=M+1+c*(f+1),w=M+1+c*f;x.push(I,v,w),x.push(v,C,w)}this.setIndex(x),this.setAttribute("position",new gn(_,3)),this.setAttribute("normal",new gn(S,3)),this.setAttribute("uv",new gn(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Qr=class i extends an{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:l},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let a=Math.min(o+l,Math.PI),c=0,u=[],m=new Z,h=new Z,x=[],_=[],S=[],d=[];for(let f=0;f<=n;f++){let M=[],I=f/n,v=o+I*l,C=e*Math.cos(v),w=Math.sqrt(e*e-C*C),p=0;f===0&&o===0?p=.5/t:f===n&&a===Math.PI&&(p=-.5/t);for(let b=0;b<=t;b++){let L=b/t,A=s+L*r;m.x=-w*Math.cos(A),m.y=C,m.z=w*Math.sin(A),_.push(m.x,m.y,m.z),h.copy(m).normalize(),S.push(h.x,h.y,h.z),d.push(L+p,1-I),M.push(c++)}u.push(M)}for(let f=0;f<n;f++)for(let M=0;M<t;M++){let I=u[f][M+1],v=u[f][M],C=u[f+1][M],w=u[f+1][M+1];(f!==0||o>0)&&x.push(I,v,w),(f!==n-1||a<Math.PI)&&x.push(v,C,w)}this.setIndex(x),this.setAttribute("position",new gn(_,3)),this.setAttribute("normal",new gn(S,3)),this.setAttribute("uv",new gn(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};function Es(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(xu(s))s.isRenderTargetTexture?(We("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(xu(s[0])){let r=[];for(let o=0,l=s.length;o<l;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function fn(i){let e={};for(let t=0;t<i.length;t++){let n=Es(i[t]);for(let s in n)e[s]=n[s]}return e}function xu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function tp(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function sh(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:st.workingColorSpace}var id={clone:Es,merge:fn},np=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ip=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Dt=class extends gs{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=np,this.fragmentShader=ip,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Es(e.uniforms),this.uniformsGroups=tp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new ht().setHex(s.value);break;case"v2":this.uniforms[n].value=new ct().fromArray(s.value);break;case"v3":this.uniforms[n].value=new Z().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Pt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Ye().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Mt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Ea=class extends Dt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Ta=class extends gs{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Gu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Aa=class extends gs{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Qs(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function na(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Zi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let l=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===l)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let l=t[1];e<l&&(n=2,r=l);for(let a=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let l=n+o>>>1;e<t[l]?o=l:n=l+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ra=class extends Zi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Tc,endingEnd:Tc}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,l=s[r],a=s[o];if(l===void 0)switch(this.getSettings_().endingStart){case Ac:r=e,l=2*t-n;break;case Rc:r=s.length-2,l=t+s[r]-s[r+1];break;default:r=e,l=n}if(a===void 0)switch(this.getSettings_().endingEnd){case Ac:o=e,a=2*n-t;break;case Rc:o=1,a=n+s[1]-s[0];break;default:o=e-1,a=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-l),this._weightNext=c/(a-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,a=e*l,c=a-l,u=this._offsetPrev,m=this._offsetNext,h=this._weightPrev,x=this._weightNext,_=(n-t)/(s-t),S=_*_,d=S*_,f=-h*d+2*h*S-h*_,M=(1+h)*d+(-1.5-2*h)*S+(-.5+h)*_+1,I=(-1-x)*d+(1.5+x)*S+.5*_,v=x*d-x*S;for(let C=0;C!==l;++C)r[C]=f*o[u+C]+M*o[c+C]+I*o[a+C]+v*o[m+C];return r}},Ca=class extends Zi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,a=e*l,c=a-l,u=(n-t)/(s-t),m=1-u;for(let h=0;h!==l;++h)r[h]=o[c+h]*m+o[a+h]*u;return r}},Ia=class extends Zi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Pa=class extends Zi{interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,a=e*l,c=a-l,u=this.inTangents,m=this.outTangents;if(!u||!m){let _=(n-t)/(s-t),S=1-_;for(let d=0;d!==l;++d)r[d]=o[c+d]*S+o[a+d]*_;return r}let h=l*2,x=e-1;for(let _=0;_!==l;++_){let S=o[c+_],d=o[a+_],f=x*h+_*2,M=m[f],I=m[f+1],v=e*h+_*2,C=u[v],w=u[v+1],p=rp(n,t,M,C,s);r[_]=sd(p,S,I,w,d)}return r}};function sd(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function sp(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function rp(i,e,t,n,s){let r=(i-e)/(s-e);for(let o=0;o<8;o++){let l=sd(r,e,t,n,s)-i;if(Math.abs(l)<1e-10)break;let a=sp(r,e,t,n,s);if(Math.abs(a)<1e-10)break;r=Math.max(0,Math.min(1,r-l/a))}return r}var In=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Qs(t,this.TimeBufferType),this.values=Qs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Qs(e.times,Array),values:Qs(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),na(e.settings)&&(n.settings={inTangents:Qs(e.settings.inTangents,Array),outTangents:Qs(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Ia(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ca(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ra(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Pa(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Hr:t=this.InterpolantFactoryMethodDiscrete;break;case xa:t=this.InterpolantFactoryMethodLinear;break;case oa:t=this.InterpolantFactoryMethodSmooth;break;case Ec:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return We("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Hr;case this.InterpolantFactoryMethodLinear:return xa;case this.InterpolantFactoryMethodSmooth:return oa;case this.InterpolantFactoryMethodBezier:return Ec}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;na(this.settings)&&(_u(this.settings.inTangents,e),_u(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;na(this.settings)&&(vu(this.settings.inTangents,e),vu(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let l=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*l,o*l)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ge("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Ge("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let l=0;l!==r;l++){let a=n[l];if(typeof a=="number"&&isNaN(a)){Ge("KeyframeTrack: Time is not a valid number.",this,l,a),e=!1;break}if(o!==null&&o>a){Ge("KeyframeTrack: Out of order keys.",this,l,a,o),e=!1;break}o=a}if(s!==void 0&&Pf(s))for(let l=0,a=s.length;l!==a;++l){let c=s[l];if(isNaN(c)){Ge("KeyframeTrack: Value is not a valid number.",this,l,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===oa,r=e.length-1,o=1;for(let l=1;l<r;++l){let a=!1,c=e[l],u=e[l+1];if(c!==u&&(l!==1||c!==e[0]))if(s)a=!0;else{let m=l*n,h=m-n,x=m+n;for(let _=0;_!==n;++_){let S=t[m+_];if(S!==t[h+_]||S!==t[x+_]){a=!0;break}}}if(a){if(l!==o){e[o]=e[l];let m=l*n,h=o*n;for(let x=0;x!==n;++x)t[h+x]=t[m+x]}++o}}if(r>0){e[o]=e[r];for(let l=r*n,a=o*n,c=0;c!==n;++c)t[a+c]=t[l+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,na(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function _u(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function vu(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}In.prototype.ValueTypeName="";In.prototype.TimeBufferType=Float32Array;In.prototype.ValueBufferType=Float32Array;In.prototype.DefaultInterpolation=xa;var Ji=class extends In{constructor(e,t,n){super(e,t,n)}};Ji.prototype.ValueTypeName="bool";Ji.prototype.ValueBufferType=Array;Ji.prototype.DefaultInterpolation=Hr;Ji.prototype.InterpolantFactoryMethodLinear=void 0;Ji.prototype.InterpolantFactoryMethodSmooth=void 0;var La=class extends In{constructor(e,t,n,s){super(e,t,n,s)}};La.prototype.ValueTypeName="color";var Da=class extends In{constructor(e,t,n,s){super(e,t,n,s)}};Da.prototype.ValueTypeName="number";var Na=class extends Zi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,a=(n-t)/(s-t),c=e*l;for(let u=c+l;c!==u;c+=4)on.slerpFlat(r,0,o,c-l,o,c,a);return r}},jr=class extends In{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Na(this.times,this.values,this.getValueSize(),e)}};jr.prototype.ValueTypeName="quaternion";jr.prototype.InterpolantFactoryMethodSmooth=void 0;var $i=class extends In{constructor(e,t,n){super(e,t,n)}};$i.prototype.ValueTypeName="string";$i.prototype.ValueBufferType=Array;$i.prototype.DefaultInterpolation=Hr;$i.prototype.InterpolantFactoryMethodLinear=void 0;$i.prototype.InterpolantFactoryMethodSmooth=void 0;var Ua=class extends In{constructor(e,t,n,s){super(e,t,n,s)}};Ua.prototype.ValueTypeName="vector";var la={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(yu(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!yu(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function yu(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Fa=class{constructor(e,t,n){let s=this,r=!1,o=0,l=0,a,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){l++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,l),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,l),o===l&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),a?a(u):u},this.setURLModifier=function(u){return a=u,this},this.addHandler=function(u,m){return c.push(u,m),this},this.removeHandler=function(u){let m=c.indexOf(u);return m!==-1&&c.splice(m,2),this},this.getHandler=function(u){for(let m=0,h=c.length;m<h;m+=2){let x=c[m],_=c[m+1];if(x.global&&(x.lastIndex=0),x.test(u))return _}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},rd=new Fa,cr=class{constructor(e){this.manager=e!==void 0?e:rd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};cr.DEFAULT_MATERIAL_NAME="__DEFAULT";var js=new WeakMap,Oa=class extends cr{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=la.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let m=js.get(o);m===void 0&&(m=[],js.set(o,m)),m.push({onLoad:t,onError:s})}return o}let l=sr("img");function a(){u(),t&&t(this);let m=js.get(this)||[];for(let h=0;h<m.length;h++){let x=m[h];x.onLoad&&x.onLoad(this)}js.delete(this),r.manager.itemEnd(e)}function c(m){u(),s&&s(m),la.remove(`image:${e}`);let h=js.get(this)||[];for(let x=0;x<h.length;x++){let _=h[x];_.onError&&_.onError(m)}js.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){l.removeEventListener("load",a,!1),l.removeEventListener("error",c,!1)}return l.addEventListener("load",a,!1),l.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(l.crossOrigin=this.crossOrigin),la.add(`image:${e}`,l),r.manager.itemStart(e),l.fetchPriority=this.priority,l.src=e,l}};var eo=class extends cr{constructor(e){super(e)}load(e,t,n,s){let r=new xn,o=new Oa(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(l){r.image=l,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}};var ia=new Z,sa=new on,ii=new Z,to=class extends li{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Mt,this.projectionMatrix=new Mt,this.projectionMatrixInverse=new Mt,this.coordinateSystem=On,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ia,sa,ii),ii.x===1&&ii.y===1&&ii.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ia,sa,ii.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(ia,sa,ii),ii.x===1&&ii.y===1&&ii.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ia,sa,ii.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},qi=new Z,Su=new ct,Mu=new ct,rn=class extends to{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=_a*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(nc*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return _a*2*Math.atan(Math.tan(nc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){qi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(qi.x,qi.y).multiplyScalar(-e/qi.z),qi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(qi.x,qi.y).multiplyScalar(-e/qi.z)}getViewSize(e,t){return this.getViewBounds(e,Su,Mu),t.subVectors(Mu,Su)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(nc*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let a=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/a,t-=o.offsetY*n/c,s*=o.width/a,n*=o.height/c}let l=this.filmOffset;l!==0&&(r+=e*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Ba=class extends to{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,l=s+t,a=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,l-=u*this.view.offsetY,a=l-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,l,a,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var no=class extends an{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var er=-90,tr=1,hr=class extends li{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new rn(er,tr,e,t);s.layers=this.layers,this.add(s);let r=new rn(er,tr,e,t);r.layers=this.layers,this.add(r);let o=new rn(er,tr,e,t);o.layers=this.layers,this.add(o);let l=new rn(er,tr,e,t);l.layers=this.layers,this.add(l);let a=new rn(er,tr,e,t);a.layers=this.layers,this.add(a);let c=new rn(er,tr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,l,a]=t;for(let c of t)this.remove(c);if(e===On)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),a.up.set(0,1,0),a.lookAt(0,0,-1);else if(e===Gr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),a.up.set(0,-1,0),a.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,l,a,c,u]=this.children,m=e.getRenderTarget(),h=e.getActiveCubeFace(),x=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;let S=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let d=!1;e.isWebGLRenderer===!0?d=e.state.buffers.depth.getReversed():d=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,3,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,4,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=S,e.setRenderTarget(n,5,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(m,h,x),e.xr.enabled=_,n.texture.needsPMREMUpdate=!0}},za=class extends rn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var rh="\\[\\]\\.:\\/",op=new RegExp("["+rh+"]","g"),oh="[^"+rh+"]",ap="[^"+rh.replace("\\.","")+"]",lp=/((?:WC+[\/:])*)/.source.replace("WC",oh),cp=/(WCOD+)?/.source.replace("WCOD",ap),hp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",oh),up=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",oh),dp=new RegExp("^"+lp+cp+hp+up+"$"),fp=["material","materials","bones","map"],ra=["__proto__","constructor","prototype"],Cc=class{constructor(e,t,n){let s=n||It.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},It=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(op,"")}static parseTrackName(e){let t=dp.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);fp.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let l=r[o];if(l.name===t||l.uuid===t)return l;let a=n(l.children);if(a)return a}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){We("PropertyBinding: No target node found for track: "+this.path+".");return}if(ra.includes(n)||ra.includes(t.objectIndex)||ra.includes(s)||ra.includes(r)){Ge("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){Ge("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ge("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ge("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ge("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ge("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Ge("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){Ge("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;Ge("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let l=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?l=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let a=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Ge("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ge("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(o[r]===void 0){Ge("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}a=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(a=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(a=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[a],this.setValue=this.SetterByBindingTypeAndVersioning[a][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};It.Composite=Cc;It.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};It.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};It.prototype.GetterByBindingType=[It.prototype._getValue_direct,It.prototype._getValue_array,It.prototype._getValue_arrayElement,It.prototype._getValue_toArray];It.prototype.SetterByBindingTypeAndVersioning=[[It.prototype._setValue_direct,It.prototype._setValue_direct_setNeedsUpdate,It.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[It.prototype._setValue_array,It.prototype._setValue_array_setNeedsUpdate,It.prototype._setValue_array_setMatrixWorldNeedsUpdate],[It.prototype._setValue_arrayElement,It.prototype._setValue_arrayElement_setNeedsUpdate,It.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[It.prototype._setValue_fromArray,It.prototype._setValue_fromArray_setNeedsUpdate,It.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var A_=new Float32Array(1);var dh=class dh{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};dh.prototype.isMatrix2=!0;var Ic=dh;function ah(i,e,t,n){let s=pp(n);switch(t){case Zc:return i*e;case qa:return i*e/s.components*s.byteLength;case Ya:return i*e/s.components*s.byteLength;case ji:return i*e*2/s.components*s.byteLength;case Za:return i*e*2/s.components*s.byteLength;case Jc:return i*e*3/s.components*s.byteLength;case Sn:return i*e*4/s.components*s.byteLength;case Ja:return i*e*4/s.components*s.byteLength;case co:case ho:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case uo:case fo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ka:case ja:return Math.max(i,16)*Math.max(e,8)/4;case $a:case Qa:return Math.max(i,8)*Math.max(e,8)/2;case el:case tl:case il:case sl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case nl:case po:case rl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ol:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case al:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case ll:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case cl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case hl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case ul:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case dl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case fl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case pl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case ml:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case gl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case xl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case _l:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case vl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case yl:case Sl:case Ml:return Math.ceil(i/4)*Math.ceil(e/4)*16;case bl:case wl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case mo:case El:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function pp(i){switch(i){case Pn:case Wc:return{byteLength:1,components:1};case pr:case Xc:case Qn:return{byteLength:2,components:1};case Wa:case Xa:return{byteLength:2,components:4};case Kn:case Ga:case Ln:return{byteLength:4,components:1};case qc:case Yc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?We("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Ad(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function gp(i){let e=new WeakMap;function t(a,c){let u=a.array,m=a.usage,h=u.byteLength,x=i.createBuffer();i.bindBuffer(c,x),i.bufferData(c,u,m),a.onUploadCallback();let _;if(u instanceof Float32Array)_=i.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)_=i.HALF_FLOAT;else if(u instanceof Uint16Array)_=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)_=i.SHORT;else if(u instanceof Uint32Array)_=i.UNSIGNED_INT;else if(u instanceof Int32Array)_=i.INT;else if(u instanceof Int8Array)_=i.BYTE;else if(u instanceof Uint8Array)_=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)_=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:x,type:_,bytesPerElement:u.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,c,u){let m=c.array,h=c.updateRanges;if(i.bindBuffer(u,a),h.length===0)i.bufferSubData(u,0,m);else{h.sort(s);let x=0;for(let _=1;_<h.length;_++){let S=h[x],d=h[_];d.start<=S.start+S.count+1?S.count=Math.max(S.count,d.start+d.count-S.start):(++x,h[x]=d)}h.length=x+1;for(let _=0,S=h.length;_<S;_++){let d=h[_];i.bufferSubData(u,d.start*m.BYTES_PER_ELEMENT,m,d.start,d.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a,c){return a.start-c.start}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function o(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(i.deleteBuffer(c.buffer),e.delete(a))}function l(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let m=e.get(a);(!m||m.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let u=e.get(a);if(u===void 0)e.set(a,t(a,c));else if(u.version<a.version){if(u.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,a,c),u.version=a.version}}return{get:r,remove:o,update:l}}var xp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,_p=`#ifdef USE_ALPHAHASH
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
#endif`,vp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,yp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Sp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Mp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,bp=`#ifdef USE_AOMAP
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
#endif`,wp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ep=`#ifdef USE_BATCHING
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
#endif`,Tp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ap=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Rp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Cp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ip=`#ifdef USE_IRIDESCENCE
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
#endif`,Pp=`#ifdef USE_BUMPMAP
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
#endif`,Lp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Dp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Np=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Up=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Fp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Op=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Bp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,zp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,kp=`#define PI 3.141592653589793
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
} // validated`,Hp=`vec3 transformedNormal = objectNormal;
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
#endif`,Vp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Gp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Wp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Xp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,qp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Yp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Zp=`#ifdef USE_ENVMAP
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
#endif`,Jp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,$p=`#ifdef USE_ENVMAP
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
#endif`,Kp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Qp=`#ifdef USE_ENVMAP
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
#endif`,jp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,em=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,tm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,nm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,im=`#ifdef USE_GRADIENTMAP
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
}`,sm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,rm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,om=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,am=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,lm=`#ifdef USE_ANISOTROPY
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
#endif`,cm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,hm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,um=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,dm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,fm=`PhysicalMaterial material;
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
#endif`,pm=`uniform sampler2D dfgLUT;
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
}`,mm=`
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
#endif`,gm=`#if defined( RE_IndirectDiffuse )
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
#endif`,xm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,_m=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,vm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ym=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Sm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Mm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,bm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,wm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Em=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Tm=`#if defined( USE_POINTS_UV )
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
#endif`,Am=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Rm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Cm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Im=`#if defined( USE_MORPHCOLORS )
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
#endif`,Pm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Lm=`#ifdef USE_MORPHTARGETS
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
#endif`,Dm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Nm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Um=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Fm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Om=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Bm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,zm=`#ifdef USE_NORMALMAP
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
#endif`,km=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Hm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Vm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Gm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Wm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Xm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,qm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ym=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Zm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Jm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,$m=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Km=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Qm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,jm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,e0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,t0=`float getShadowMask() {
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
}`,n0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,i0=`#ifdef USE_SKINNING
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
#endif`,s0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,r0=`#ifdef USE_SKINNING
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
#endif`,o0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,a0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,l0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,c0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,h0=`#ifdef USE_TRANSMISSION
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
#endif`,u0=`#ifdef USE_TRANSMISSION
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
#endif`,d0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,f0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,p0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,m0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,g0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,x0=`uniform sampler2D t2D;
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
}`,_0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,v0=`uniform float backgroundBlurriness;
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
}`,y0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,S0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,M0=`#include <common>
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
}`,b0=`#if DEPTH_PACKING == 3200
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
}`,w0=`#define DISTANCE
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
}`,E0=`#define DISTANCE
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
}`,T0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,A0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,R0=`uniform float scale;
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
}`,C0=`uniform vec3 diffuse;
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
}`,I0=`#include <common>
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
}`,P0=`uniform vec3 diffuse;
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
}`,L0=`#define LAMBERT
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
}`,D0=`#define LAMBERT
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
}`,N0=`#define MATCAP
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
}`,U0=`#define MATCAP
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
}`,F0=`#define NORMAL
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
}`,O0=`#define NORMAL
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
}`,B0=`#define PHONG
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
}`,z0=`#define PHONG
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
}`,k0=`#define STANDARD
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
}`,H0=`#define STANDARD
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
}`,V0=`#define TOON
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
}`,G0=`#define TOON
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
}`,W0=`uniform float size;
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
}`,X0=`uniform vec3 diffuse;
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
}`,q0=`#include <common>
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
}`,Y0=`uniform vec3 color;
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
}`,Z0=`uniform float rotation;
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
}`,J0=`uniform vec3 diffuse;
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
}`,Ke={alphahash_fragment:xp,alphahash_pars_fragment:_p,alphamap_fragment:vp,alphamap_pars_fragment:yp,alphatest_fragment:Sp,alphatest_pars_fragment:Mp,aomap_fragment:bp,aomap_pars_fragment:wp,batching_pars_vertex:Ep,batching_vertex:Tp,begin_vertex:Ap,beginnormal_vertex:Rp,bsdfs:Cp,iridescence_fragment:Ip,bumpmap_pars_fragment:Pp,clipping_planes_fragment:Lp,clipping_planes_pars_fragment:Dp,clipping_planes_pars_vertex:Np,clipping_planes_vertex:Up,color_fragment:Fp,color_pars_fragment:Op,color_pars_vertex:Bp,color_vertex:zp,common:kp,defaultnormal_vertex:Hp,displacementmap_pars_vertex:Vp,displacementmap_vertex:Gp,emissivemap_fragment:Wp,emissivemap_pars_fragment:Xp,colorspace_fragment:qp,colorspace_pars_fragment:Yp,envmap_fragment:Zp,envmap_common_pars_fragment:Jp,envmap_pars_fragment:$p,envmap_pars_vertex:Kp,envmap_physical_pars_fragment:lm,envmap_vertex:Qp,fog_vertex:jp,fog_pars_vertex:em,fog_fragment:tm,fog_pars_fragment:nm,gradientmap_pars_fragment:im,lightmap_pars_fragment:sm,lights_lambert_fragment:rm,lights_lambert_pars_fragment:om,lights_pars_begin:am,lights_toon_fragment:cm,lights_toon_pars_fragment:hm,lights_phong_fragment:um,lights_phong_pars_fragment:dm,lights_physical_fragment:fm,lights_physical_pars_fragment:pm,lights_fragment_begin:mm,lights_fragment_maps:gm,lights_fragment_end:xm,lightprobes_pars_fragment:_m,logdepthbuf_fragment:vm,logdepthbuf_pars_fragment:ym,logdepthbuf_pars_vertex:Sm,logdepthbuf_vertex:Mm,map_fragment:bm,map_pars_fragment:wm,map_particle_fragment:Em,map_particle_pars_fragment:Tm,metalnessmap_fragment:Am,metalnessmap_pars_fragment:Rm,morphinstance_vertex:Cm,morphcolor_vertex:Im,morphnormal_vertex:Pm,morphtarget_pars_vertex:Lm,morphtarget_vertex:Dm,normal_fragment_begin:Nm,normal_fragment_maps:Um,normal_pars_fragment:Fm,normal_pars_vertex:Om,normal_vertex:Bm,normalmap_pars_fragment:zm,clearcoat_normal_fragment_begin:km,clearcoat_normal_fragment_maps:Hm,clearcoat_pars_fragment:Vm,iridescence_pars_fragment:Gm,opaque_fragment:Wm,packing:Xm,premultiplied_alpha_fragment:qm,project_vertex:Ym,dithering_fragment:Zm,dithering_pars_fragment:Jm,roughnessmap_fragment:$m,roughnessmap_pars_fragment:Km,shadowmap_pars_fragment:Qm,shadowmap_pars_vertex:jm,shadowmap_vertex:e0,shadowmask_pars_fragment:t0,skinbase_vertex:n0,skinning_pars_vertex:i0,skinning_vertex:s0,skinnormal_vertex:r0,specularmap_fragment:o0,specularmap_pars_fragment:a0,tonemapping_fragment:l0,tonemapping_pars_fragment:c0,transmission_fragment:h0,transmission_pars_fragment:u0,uv_pars_fragment:d0,uv_pars_vertex:f0,uv_vertex:p0,worldpos_vertex:m0,background_vert:g0,background_frag:x0,backgroundCube_vert:_0,backgroundCube_frag:v0,cube_vert:y0,cube_frag:S0,depth_vert:M0,depth_frag:b0,distance_vert:w0,distance_frag:E0,equirect_vert:T0,equirect_frag:A0,linedashed_vert:R0,linedashed_frag:C0,meshbasic_vert:I0,meshbasic_frag:P0,meshlambert_vert:L0,meshlambert_frag:D0,meshmatcap_vert:N0,meshmatcap_frag:U0,meshnormal_vert:F0,meshnormal_frag:O0,meshphong_vert:B0,meshphong_frag:z0,meshphysical_vert:k0,meshphysical_frag:H0,meshtoon_vert:V0,meshtoon_frag:G0,points_vert:W0,points_frag:X0,shadow_vert:q0,shadow_frag:Y0,sprite_vert:Z0,sprite_frag:J0},vo=class extends _n{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Jr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new lr(5,5,5),r=new Dt({name:"CubemapFromEquirect",uniforms:Es(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:ln,blending:ys});r.uniforms.tEquirect.value=t;let o=new Ze(s,r),l=t.minFilter;return t.minFilter===fi&&(t.minFilter=qt),new hr(1,10,this).update(e,o),t.minFilter=l,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},Cl=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new hr(1,10,null),this._boxMesh=new Ze(new lr(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===Li||e.mapping===Qi?(this._cubemapMaterial===null&&(this._cubemapMaterial=ad(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=od(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ad(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=od(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Il(i,e,t){return new vo(i,{minFilter:fi,generateMipmaps:e,type:Qn,colorSpace:ps,depthBuffer:t})}function gr(i,e,t){return new Dt({name:i,uniforms:e,vertexShader:Ke.cube_vert,fragmentShader:t,side:ln,blending:ys,depthTest:!1,depthWrite:!1})}function od(i){return gr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function ad(i){return gr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var $0=256,ld=256,K0=512,mh=class{constructor(e){this._cubeMapGenerator=new Cl(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(Tl(6/r),16),$0),l=Math.min(2*o,ld),a=2/l,c=2/o,u=Math.max(Math.sqrt(Math.max(r*r-c*c/3-a*a/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=Il(o,!1,!1),n.texture.minFilter=qt);let m=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Q0());let h=this._blurMaterial.uniforms;return h.envMap.value=m.texture,h.falloff.value=-.5/(u*u),h.level.value=Math.log2(m.width/l),h.sourceSize.value=l,h.radius.value=o>16?Math.ceil(4*u/a):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===Li||e.mapping===Qi?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Tl(s),ld),K0);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Il(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function Q0(){return gr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Le={common:{diffuse:{value:new ht(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ye}},envmap:{envMap:{value:null},envMapRotation:{value:new Ye},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ye}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ye}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ye},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ye},normalScale:{value:new ct(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ye},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ye}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ye}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ye}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ht(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ht(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0},uvTransform:{value:new Ye}},sprite:{diffuse:{value:new ht(16777215)},opacity:{value:1},center:{value:new ct(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}}},gi={basic:{uniforms:fn([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.fog]),vertexShader:Ke.meshbasic_vert,fragmentShader:Ke.meshbasic_frag},lambert:{uniforms:fn([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,Le.lights,{emissive:{value:new ht(0)},envMapIntensity:{value:1}}]),vertexShader:Ke.meshlambert_vert,fragmentShader:Ke.meshlambert_frag},phong:{uniforms:fn([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,Le.lights,{emissive:{value:new ht(0)},specular:{value:new ht(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ke.meshphong_vert,fragmentShader:Ke.meshphong_frag},standard:{uniforms:fn([Le.common,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.roughnessmap,Le.metalnessmap,Le.fog,Le.lights,{emissive:{value:new ht(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag},toon:{uniforms:fn([Le.common,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.gradientmap,Le.fog,Le.lights,{emissive:{value:new ht(0)}}]),vertexShader:Ke.meshtoon_vert,fragmentShader:Ke.meshtoon_frag},matcap:{uniforms:fn([Le.common,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,{matcap:{value:null}}]),vertexShader:Ke.meshmatcap_vert,fragmentShader:Ke.meshmatcap_frag},points:{uniforms:fn([Le.points,Le.fog]),vertexShader:Ke.points_vert,fragmentShader:Ke.points_frag},dashed:{uniforms:fn([Le.common,Le.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ke.linedashed_vert,fragmentShader:Ke.linedashed_frag},depth:{uniforms:fn([Le.common,Le.displacementmap]),vertexShader:Ke.depth_vert,fragmentShader:Ke.depth_frag},normal:{uniforms:fn([Le.common,Le.bumpmap,Le.normalmap,Le.displacementmap,{opacity:{value:1}}]),vertexShader:Ke.meshnormal_vert,fragmentShader:Ke.meshnormal_frag},sprite:{uniforms:fn([Le.sprite,Le.fog]),vertexShader:Ke.sprite_vert,fragmentShader:Ke.sprite_frag},background:{uniforms:{uvTransform:{value:new Ye},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ke.background_vert,fragmentShader:Ke.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ye}},vertexShader:Ke.backgroundCube_vert,fragmentShader:Ke.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ke.cube_vert,fragmentShader:Ke.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ke.equirect_vert,fragmentShader:Ke.equirect_frag},distance:{uniforms:fn([Le.common,Le.displacementmap,{referencePosition:{value:new Z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ke.distance_vert,fragmentShader:Ke.distance_frag},shadow:{uniforms:fn([Le.lights,Le.fog,{color:{value:new ht(0)},opacity:{value:1}}]),vertexShader:Ke.shadow_vert,fragmentShader:Ke.shadow_frag}};gi.physical={uniforms:fn([gi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ye},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ye},clearcoatNormalScale:{value:new ct(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ye},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ye},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ye},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ye},sheen:{value:0},sheenColor:{value:new ht(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ye},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ye},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ye},transmissionSamplerSize:{value:new ct},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ye},attenuationDistance:{value:0},attenuationColor:{value:new ht(0)},specularColor:{value:new ht(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ye},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ye},anisotropyVector:{value:new ct},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ye}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag};var Al={r:0,b:0,g:0},j0=new Mt,Rd=new Ye;Rd.set(-1,0,0,0,1,0,0,0,1);function eg(i,e,t,n,s,r){let o=new ht(0),l=s===!0?0:1,a,c,u=null,m=0,h=null,x=new WeakMap,_=null;function S(C){let w=C.isScene===!0?C.background:null;if(w&&w.isTexture){let p=w.mapping;(p===Li||p===Qi||p===ao||p===lo)&&C.backgroundBlurriness>0&&w.isPMREMTexture===!1?w=d(C):w=e.get(w)}return w}function d(C){let w=C.background,p=x.get(C);p===void 0&&(p={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){p.texture.removeEventListener("dispose",p.onTextureDispose),p.texture=null,p.renderTarget.dispose(),p.renderTarget=null}},x.set(C,p));let b=C.backgroundBlurriness;if(p.texture!==w||p.version!==w.pmremVersion||p.blurriness!==b){let L=w.image;if(!(L&&(w.isCubeTexture===!0?L.length===6&&L.includes(void 0)===!1:L.height>0)))return null;_===null&&(_=new mh(i)),p.renderTarget=_.fromTexture(w,b,p.renderTarget),p.texture!==w&&(p.texture!==null&&p.texture.removeEventListener("dispose",p.onTextureDispose),w.addEventListener("dispose",p.onTextureDispose),p.texture=w),p.version=w.pmremVersion,p.blurriness=b}return p.renderTarget.texture}function f(C){let w=!1,p=S(C);p===null?I(o,l):p&&p.isColor&&(I(p,1),w=!0);let b=i.xr.getEnvironmentBlendMode();b==="additive"?t.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||w)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function M(C,w){let p=S(w);p&&p.isCubeTexture?(c===void 0&&(c=new Ze(new lr(1,1,1),new Dt({name:"BackgroundCubeMaterial",uniforms:Es(gi.backgroundCube.uniforms),vertexShader:gi.backgroundCube.vertexShader,fragmentShader:gi.backgroundCube.fragmentShader,side:ln,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,L,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=p,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(j0.makeRotationFromEuler(w.backgroundRotation)).transpose(),p.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Rd),c.material.toneMapped=st.getTransfer(p.colorSpace)!==yt,(u!==p||m!==p.version||h!==i.toneMapping)&&(c.material.needsUpdate=!0,u=p,m=p.version,h=i.toneMapping),c.layers.enableAll(),C.unshift(c,c.geometry,c.material,0,0,null)):p&&p.isTexture&&(a===void 0&&(a=new Ze(new sn(2,2),new Dt({name:"BackgroundMaterial",uniforms:Es(gi.background.uniforms),vertexShader:gi.background.vertexShader,fragmentShader:gi.background.fragmentShader,side:Ki,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),a.geometry.deleteAttribute("normal"),Object.defineProperty(a.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(a)),a.material.uniforms.t2D.value=p,a.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,a.material.toneMapped=st.getTransfer(p.colorSpace)!==yt,p.matrixAutoUpdate===!0&&p.updateMatrix(),a.material.uniforms.uvTransform.value.copy(p.matrix),(u!==p||m!==p.version||h!==i.toneMapping)&&(a.material.needsUpdate=!0,u=p,m=p.version,h=i.toneMapping),a.layers.enableAll(),C.unshift(a,a.geometry,a.material,0,0,null))}function I(C,w){C.getRGB(Al,sh(i)),t.buffers.color.setClear(Al.r,Al.g,Al.b,w,r)}function v(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),a!==void 0&&(a.geometry.dispose(),a.material.dispose(),a=void 0),x=new WeakMap,_!==null&&(_.dispose(),_=null)}return{getClearColor:function(){return o},setClearColor:function(C,w=1){o.set(C),l=w,I(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(C){l=C,I(o,l)},render:f,addToRenderList:M,dispose:v}}function tg(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null),r=s,o=!1;function l(U,O,F,X,te){let ie=!1,q=m(U,X,F,O);r!==q&&(r=q,c(r.object)),ie=x(U,X,F,te),ie&&_(U,X,F,te),te!==null&&e.update(te,i.ELEMENT_ARRAY_BUFFER),(ie||o)&&(o=!1,v(U,O,F,X),te!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(te).buffer))}function a(){return i.createVertexArray()}function c(U){return i.bindVertexArray(U)}function u(U){return i.deleteVertexArray(U)}function m(U,O,F,X){let te=X.wireframe===!0,ie=n[O.id];ie===void 0&&(ie={},n[O.id]=ie);let q=U.isInstancedMesh===!0?U.id:0,ce=ie[q];ce===void 0&&(ce={},ie[q]=ce);let se=ce[F.id];se===void 0&&(se={},ce[F.id]=se);let re=se[te];return re===void 0&&(re=h(a()),se[te]=re),re}function h(U){let O=[],F=[],X=[];for(let te=0;te<t;te++)O[te]=0,F[te]=0,X[te]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:F,attributeDivisors:X,object:U,attributes:{},index:null}}function x(U,O,F,X){let te=r.attributes,ie=O.attributes,q=0,ce=F.getAttributes();for(let se in ce)if(ce[se].location>=0){let Ee=te[se],Pe=ie[se];if(Pe===void 0&&(se==="instanceMatrix"&&U.instanceMatrix&&(Pe=U.instanceMatrix),se==="instanceColor"&&U.instanceColor&&(Pe=U.instanceColor)),Ee===void 0||Ee.attribute!==Pe||Pe&&Ee.data!==Pe.data)return!0;q++}return r.attributesNum!==q||r.index!==X}function _(U,O,F,X){let te={},ie=O.attributes,q=0,ce=F.getAttributes();for(let se in ce)if(ce[se].location>=0){let Ee=ie[se];Ee===void 0&&(se==="instanceMatrix"&&U.instanceMatrix&&(Ee=U.instanceMatrix),se==="instanceColor"&&U.instanceColor&&(Ee=U.instanceColor));let Pe={};Pe.attribute=Ee,Ee&&Ee.data&&(Pe.data=Ee.data),te[se]=Pe,q++}r.attributes=te,r.attributesNum=q,r.index=X}function S(){let U=r.newAttributes;for(let O=0,F=U.length;O<F;O++)U[O]=0}function d(U){f(U,0)}function f(U,O){let F=r.newAttributes,X=r.enabledAttributes,te=r.attributeDivisors;F[U]=1,X[U]===0&&(i.enableVertexAttribArray(U),X[U]=1),te[U]!==O&&(i.vertexAttribDivisor(U,O),te[U]=O)}function M(){let U=r.newAttributes,O=r.enabledAttributes;for(let F=0,X=O.length;F<X;F++)O[F]!==U[F]&&(i.disableVertexAttribArray(F),O[F]=0)}function I(U,O,F,X,te,ie,q){q===!0?i.vertexAttribIPointer(U,O,F,te,ie):i.vertexAttribPointer(U,O,F,X,te,ie)}function v(U,O,F,X){S();let te=X.attributes,ie=F.getAttributes(),q=O.defaultAttributeValues;for(let ce in ie){let se=ie[ce];if(se.location>=0){let re=te[ce];if(re===void 0&&(ce==="instanceMatrix"&&U.instanceMatrix&&(re=U.instanceMatrix),ce==="instanceColor"&&U.instanceColor&&(re=U.instanceColor)),re!==void 0){let Ee=re.normalized,Pe=re.itemSize,ae=e.get(re);if(ae===void 0)continue;let N=ae.buffer,Y=ae.type,$=ae.bytesPerElement,me=Y===i.INT||Y===i.UNSIGNED_INT||re.gpuType===Ga;if(re.isInterleavedBufferAttribute){let fe=re.data,Te=fe.isInterleavedBuffer===!0?fe.stride:fe.itemSize,ke=re.offset;if(fe.isInstancedInterleavedBuffer||fe.isInstancedBufferAttribute){for(let Ue=0;Ue<se.locationSize;Ue++)f(se.location+Ue,fe.meshPerAttribute);U.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=fe.meshPerAttribute*fe.count)}else for(let Ue=0;Ue<se.locationSize;Ue++)d(se.location+Ue);i.bindBuffer(i.ARRAY_BUFFER,N);for(let Ue=0;Ue<se.locationSize;Ue++)I(se.location+Ue,Pe/se.locationSize,Y,Ee,Te*$,(ke+Pe/se.locationSize*Ue)*$,me)}else{if(re.isInstancedBufferAttribute){for(let fe=0;fe<se.locationSize;fe++)f(se.location+fe,re.meshPerAttribute);U.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=re.meshPerAttribute*re.count)}else for(let fe=0;fe<se.locationSize;fe++)d(se.location+fe);i.bindBuffer(i.ARRAY_BUFFER,N);for(let fe=0;fe<se.locationSize;fe++)I(se.location+fe,Pe/se.locationSize,Y,Ee,Pe*$,Pe/se.locationSize*fe*$,me)}}else if(q!==void 0){let Ee=q[ce];if(Ee!==void 0)switch(Ee.length){case 2:i.vertexAttrib2fv(se.location,Ee);break;case 3:i.vertexAttrib3fv(se.location,Ee);break;case 4:i.vertexAttrib4fv(se.location,Ee);break;default:i.vertexAttrib1fv(se.location,Ee)}}}}M()}function C(){L();for(let U in n){let O=n[U];for(let F in O){let X=O[F];for(let te in X){let ie=X[te];for(let q in ie)u(ie[q].object),delete ie[q];delete X[te]}}delete n[U]}}function w(U){if(n[U.id]===void 0)return;let O=n[U.id];for(let F in O){let X=O[F];for(let te in X){let ie=X[te];for(let q in ie)u(ie[q].object),delete ie[q];delete X[te]}}delete n[U.id]}function p(U){for(let O in n){let F=n[O];for(let X in F){let te=F[X];if(te[U.id]===void 0)continue;let ie=te[U.id];for(let q in ie)u(ie[q].object),delete ie[q];delete te[U.id]}}}function b(U){for(let O in n){let F=n[O],X=U.isInstancedMesh===!0?U.id:0,te=F[X];if(te!==void 0){for(let ie in te){let q=te[ie];for(let ce in q)u(q[ce].object),delete q[ce];delete te[ie]}delete F[X],Object.keys(F).length===0&&delete n[O]}}}function L(){A(),o=!0,r!==s&&(r=s,c(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:l,reset:L,resetDefaultState:A,dispose:C,releaseStatesOfGeometry:w,releaseStatesOfObject:b,releaseStatesOfProgram:p,initAttributes:S,enableAttribute:d,disableUnusedAttributes:M}}function ng(i,e,t){let n;function s(a){n=a}function r(a,c){i.drawArrays(n,a,c),t.update(c,n,1)}function o(a,c,u){u!==0&&(i.drawArraysInstanced(n,a,c,u),t.update(c,n,u))}function l(a,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,a,0,c,0,u);let h=0;for(let x=0;x<u;x++)h+=c[x];t.update(h,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=l}function ig(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let p=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(p.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(p){return!(p!==Sn&&n.convert(p)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(p){let b=p===Qn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(p!==Pn&&p!==Ln&&!b&&n.convert(p)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function a(p){if(p==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";p="mediump"}return p==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=a(c);u!==c&&(We("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let m=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&m===!1;t.reversedDepthBuffer===!0&&m===!1&&We("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&m===!0&&We("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let x=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),S=i.getParameter(i.MAX_TEXTURE_SIZE),d=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),I=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),C=i.getParameter(i.MAX_SAMPLES),w=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:a,textureFormatReadable:o,textureTypeReadable:l,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:m,maxTextures:x,maxVertexTextures:_,maxTextureSize:S,maxCubemapSize:d,maxAttributes:f,maxVertexUniforms:M,maxVaryings:I,maxFragmentUniforms:v,maxSamples:C,samples:w}}function sg(i){let e=this,t=null,n=0,s=!1,r=!1,o=new $n,l=new Ye,a={value:null,needsUpdate:!1};this.uniform=a,this.numPlanes=0,this.numIntersection=0,this.init=function(m,h){let x=m.length!==0||h||n!==0||s;return s=h,n=m.length,x},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(m,h){t=u(m,h,0)},this.setState=function(m,h,x){let _=m.clippingPlanes,S=m.clipIntersection,d=m.clipShadows,f=i.get(m);if(!s||_===null||_.length===0||r&&!d)r?u(null):c();else{let M=r?0:n,I=M*4,v=f.clippingState||null;a.value=v,v=u(_,h,I,x);for(let C=0;C!==I;++C)v[C]=t[C];f.clippingState=v,this.numIntersection=S?this.numPlanes:0,this.numPlanes+=M}};function c(){a.value!==t&&(a.value=t,a.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(m,h,x,_){let S=m!==null?m.length:0,d=null;if(S!==0){if(d=a.value,_!==!0||d===null){let f=x+S*4,M=h.matrixWorldInverse;l.getNormalMatrix(M),(d===null||d.length<f)&&(d=new Float32Array(f));for(let I=0,v=x;I!==S;++I,v+=4)o.copy(m[I]).applyMatrix4(M,l),o.normal.toArray(d,v),d[v+3]=o.constant}a.value=d,a.needsUpdate=!0}return e.numPlanes=S,e.numIntersection=0,d}}var cd=256,rg=3,og=20,Cd=256,Id=16,ag=3,lg=new Z,cg=new ht,Pl=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Cl(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:l=lg}=r,a=this._renderer;this._setSize(o);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let m=a.autoClear,h=a.autoClearColor,x=a.autoClearDepth,_=a.autoClearStencil,S=e.background;a.autoClear=!0,a.autoClearColor=!0,a.autoClearDepth=!0,a.autoClearStencil=!0,S===null&&(e.background=a.getClearColor(cg));let d=new hr(n,s,u);return d.position.copy(l),d.update(a,e),a.autoClear=m,a.autoClearColor=h,a.autoClearDepth=x,a.autoClearStencil=_,e.background=S,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(cd,Tl(e))}_fromTexture(e,t){e.mapping===Li||e.mapping===Qi?this._setSize(e.image.length===0?cd:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Il(e,!1,!1),n=Math.log2(e)-rg;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Il(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=hg(),this._integrationMaterial=ug());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Id);for(let o=0;o<=n;o++){let l=i.lodToRoughness(o,n);if(o>n-ag)r.roughness.value=l,this._cubeMapGenerator.render(e,o,this._integrationMaterial);else{let a=l>0?Math.log2(t)+.5*Math.log2(6/(Cd*Math.pow(l,4)))+.5:0;s.roughness.value=l,s.lodBias.value=a,this._cubeMapGenerator.render(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=dg());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function hg(){return gr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Cd}u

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
	`)}function ug(){return gr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Id}},`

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
	`)}function dg(){return gr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${og}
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
	`)}function fg(i){let e=new WeakMap,t=new WeakMap,n=null;function s(h,x=!1){return h==null?null:x?o(h):r(h)}function r(h){if(h&&h.isTexture){let x=h.mapping;if(x===ao||x===lo)if(e.has(h)){let _=e.get(h).texture;return l(_,h.mapping)}else{let _=h.image;if(_&&_.height>0){let S=new vo(_.height);return S.fromEquirectangularTexture(i,h),e.set(h,S),h.addEventListener("dispose",c),l(S.texture,h.mapping)}else return null}}return h}function o(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let x=h.mapping,_=x===ao||x===lo,S=x===Li||x===Qi;if(_||S){let d=t.get(h),f=d!==void 0?d.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==f)return n===null&&(n=new Pl(i)),d=_?n.fromEquirectangular(h,d):n.fromCubemap(h,d),d.texture.pmremVersion=h.pmremVersion,t.set(h,d),d.texture;if(d!==void 0)return d.texture;{let M=h.image;return _&&M&&M.height>0||S&&M&&a(M)?(n===null&&(n=new Pl(i)),d=_?n.fromEquirectangular(h):n.fromCubemap(h),d.texture.pmremVersion=h.pmremVersion,t.set(h,d),h.addEventListener("dispose",u),d.texture):null}}}return h}function l(h,x){return x===ao?h.mapping=Li:x===lo&&(h.mapping=Qi),h}function a(h){let x=0,_=6;for(let S=0;S<_;S++)h[S]!==void 0&&x++;return x===_}function c(h){let x=h.target;x.removeEventListener("dispose",c);let _=e.get(x);_!==void 0&&(e.delete(x),_.dispose())}function u(h){let x=h.target;x.removeEventListener("dispose",u);let _=t.get(x);_!==void 0&&(t.delete(x),_.dispose())}function m(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:m}}function pg(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&ri("WebGLRenderer: "+n+" extension not supported."),s}}}function mg(i,e,t,n){let s={},r=new WeakMap,o=new FinalizationRegistry(_=>delete s[_]);function l(_){a(_.target)}function a(_){_.index!==null&&e.remove(_.index);for(let d in _.attributes)e.remove(_.attributes[d]);_.removeEventListener("dispose",l),delete s[_.id],o.unregister(_);let S=r.get(_);S&&(e.remove(S),r.delete(_)),n.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,t.memory.geometries--}function c(_,S){return s[S.id]!==void 0||(S.addEventListener("dispose",l),s[S.id]=new WeakRef(S),o.register(S,S.id,S),t.memory.geometries++),S}function u(_){let S=_.attributes;for(let d in S)e.update(S[d],i.ARRAY_BUFFER)}function m(_){let S=_.index,d=_.attributes.position,f=0;if(d===void 0)return;let M=S!==null?S.count:d.count-1,I=d.count>=65535?Zr:Yr,v=new I(Math.ceil(M/3)*6,1),C=v.array;if(S!==null){let p=S.array;f=S.version;for(let b=0,L=0;b<M;b+=3){let A=p[b+0],U=p[b+1],O=p[b+2];C[L++]=A,C[L++]=U,C[L++]=U,C[L++]=O,C[L++]=O,C[L++]=A}}else{f=d.version;for(let p=0,b=0;p<M;p+=3){let L=p+0,A=p+1,U=p+2;C[b++]=L,C[b++]=A,C[b++]=A,C[b++]=U,C[b++]=U,C[b++]=L}}v.version=f;let w=r.get(_);w&&e.remove(w),r.set(_,v)}function h(_){let S=r.get(_);if(S){let d=_.index;d!==null&&S.version<d.version&&m(_)}else m(_);return r.get(_)}function x(){for(let _ in s){let S=s[_].deref();S!==void 0&&a(S)}}return{get:c,update:u,getWireframeAttribute:h,dispose:x}}function gg(i,e,t){let n;function s(m){n=m}let r,o;function l(m){r=m.type,o=m.bytesPerElement}function a(m,h){i.drawElements(n,h,r,m*o),t.update(h,n,1)}function c(m,h,x){x!==0&&(i.drawElementsInstanced(n,h,r,m*o,x),t.update(h,n,x))}function u(m,h,x){if(x===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,m,0,x);let S=0;for(let d=0;d<x;d++)S+=h[d];t.update(S,n,1)}this.setMode=s,this.setIndex=l,this.render=a,this.renderInstances=c,this.renderMultiDraw=u}function xg(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,l){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=l*(r/3);break;case i.LINES:t.lines+=l*(r/2);break;case i.LINE_STRIP:t.lines+=l*(r-1);break;case i.LINE_LOOP:t.lines+=l*r;break;case i.POINTS:t.points+=l*r;break;default:Ge("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function _g(i,e,t){let n=new WeakMap,s=new Pt;function r(o,l,a){let c=o.morphTargetInfluences,u=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,m=u!==void 0?u.length:0,h=n.get(l);if(h===void 0||h.count!==m){let L=function(){p.dispose(),n.delete(l),l.removeEventListener("dispose",L)};h!==void 0&&h.texture.dispose();let x=l.morphAttributes.position!==void 0,_=l.morphAttributes.normal!==void 0,S=l.morphAttributes.color!==void 0,d=l.morphAttributes.position||[],f=l.morphAttributes.normal||[],M=l.morphAttributes.color||[],I=0;x===!0&&(I=1),_===!0&&(I=2),S===!0&&(I=3);let v=l.attributes.position.count*I,C=1;v>e.maxTextureSize&&(C=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let w=new Float32Array(v*C*4*m),p=new Wr(w,v,C,m);p.type=Ln,p.needsUpdate=!0;let b=I*4;for(let A=0;A<m;A++){let U=d[A],O=f[A],F=M[A],X=v*C*4*A;for(let te=0;te<U.count;te++){let ie=te*b;x===!0&&(s.fromBufferAttribute(U,te),w[X+ie+0]=s.x,w[X+ie+1]=s.y,w[X+ie+2]=s.z,w[X+ie+3]=0),_===!0&&(s.fromBufferAttribute(O,te),w[X+ie+4]=s.x,w[X+ie+5]=s.y,w[X+ie+6]=s.z,w[X+ie+7]=0),S===!0&&(s.fromBufferAttribute(F,te),w[X+ie+8]=s.x,w[X+ie+9]=s.y,w[X+ie+10]=s.z,w[X+ie+11]=F.itemSize===4?s.w:1)}}h={count:m,texture:p,size:new ct(v,C)},n.set(l,h),l.addEventListener("dispose",L)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)a.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let x=0;for(let S=0;S<c.length;S++)x+=c[S];let _=l.morphTargetsRelative?1:1-x;a.getUniforms().setValue(i,"morphTargetBaseInfluence",_),a.getUniforms().setValue(i,"morphTargetInfluences",c)}a.getUniforms().setValue(i,"morphTargetsTexture",h.texture,t),a.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function vg(i,e,t,n,s){let r=new WeakMap;function o(c){let u=s.render.frame,m=c.geometry,h=e.get(c,m);if(r.get(h)!==u&&(e.update(h),r.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),r.get(c)!==u&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let x=c.skeleton;r.get(x)!==u&&(x.update(),r.set(x,u))}return h}function l(){r=new WeakMap}function a(c){let u=c.target;u.removeEventListener("dispose",a),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:o,dispose:l}}var yg={[Uc]:"LINEAR_TONE_MAPPING",[Fc]:"REINHARD_TONE_MAPPING",[Oc]:"CINEON_TONE_MAPPING",[Bc]:"ACES_FILMIC_TONE_MAPPING",[kc]:"AGX_TONE_MAPPING",[Hc]:"NEUTRAL_TONE_MAPPING",[zc]:"CUSTOM_TONE_MAPPING"};function Sg(i,e,t,n,s,r){let o=new _n(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,a=null,c=null,u=new an;u.setAttribute("position",new gn([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new gn([0,2,0,0,2,0],2));let m=new Ea({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new Ze(u,m),x=new Ba(-1,1,1,-1,0,1),_=null,S=null,d=!1,f,M=null,I=[],v=!1,C=performance.now();this.setSize=function(w,p){o.setSize(w,p),l!==null&&l.setSize(w,p),a!==null&&a.setSize(w,p);for(let b=0;b<I.length;b++){let L=I[b];L.setSize&&L.setSize(w,p)}},this.setEffects=function(w){I=w,v=I.length>0&&I[0].isRenderPass===!0;let p=o.width,b=o.height;I.length>0&&l===null&&(l=new _n(p,b,{type:Qn,depthBuffer:!1,stencilBuffer:!1}),a=new _n(p,b,{type:Qn,depthBuffer:!1,stencilBuffer:!1}));let L=s===!0&&I.some(A=>A.needsDepthTexture===!0);L!==(o.depthTexture!==null)&&(L===!0&&c===null&&(c=new Pi(p,b),r===!0&&(c.format=pi,c.type=ws)),o.dispose(),o.depthTexture=L?c:null,o.resolveDepthBuffer=L,o.storeMultisampledDepthBuffer=L);for(let A=0;A<I.length;A++){let U=I[A];U.setSize&&U.setSize(p,b),L&&U.needsDepthTexture===!0&&U.setDepthTexture&&U.setDepthTexture(c)}},this.begin=function(w,p){if(d||w.toneMapping===di&&I.length===0)return!1;if(M=p,p!==null){let b=p.width,L=p.height;(o.width!==b||o.height!==L)&&this.setSize(b,L)}return v===!1&&w.setRenderTarget(o),f=w.toneMapping,w.toneMapping=di,!0},this.hasRenderPass=function(){return v},this.end=function(w){w.toneMapping=f,d=!0;let p=performance.now(),b=(p-C)/1e3;C=p;let L=o,A=l;for(let U=0;U<I.length;U++){let O=I[U];O.enabled!==!1&&(O.render(w,A,L,b),O.needsSwap!==!1&&(L=A,A=A===l?a:l))}if(_!==w.outputColorSpace||S!==w.toneMapping){_=w.outputColorSpace,S=w.toneMapping,m.defines={},st.getTransfer(_)===yt&&(m.defines.SRGB_TRANSFER="");let U=yg[S];U&&(m.defines[U]=""),m.needsUpdate=!0}m.uniforms.tDiffuse.value=L.texture,w.setRenderTarget(M),w.render(h,x),M=null,d=!1},this.isCompositing=function(){return d},this.dispose=function(){o.dispose(),l!==null&&l.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),u.dispose(),m.dispose()}}var Pd=new xn,Ld=new Pi(1,1),Dd=new $r(1),Nd=new Wr,Ud=new Sa,Fd=new Jr,hd=[],ud=[],dd=new Float32Array(16),fd=new Float32Array(9),pd=new Float32Array(4);function xr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=hd[s];if(r===void 0&&(r=new Float32Array(s),hd[s]=r),e!==0){n.toArray(r,0);for(let o=1,l=0;o!==e;++o)l+=t,i[o].toArray(r,l)}return r}function Jt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function $t(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Dl(i,e){let t=ud[e];t===void 0&&(t=new Int32Array(e),ud[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Mg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function bg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Jt(t,e))return;i.uniform2fv(this.addr,e),$t(t,e)}}function wg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Jt(t,e))return;i.uniform3fv(this.addr,e),$t(t,e)}}function Eg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Jt(t,e))return;i.uniform4fv(this.addr,e),$t(t,e)}}function Tg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Jt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),$t(t,e)}else{if(Jt(t,n))return;pd.set(n),i.uniformMatrix2fv(this.addr,!1,pd),$t(t,n)}}function Ag(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Jt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),$t(t,e)}else{if(Jt(t,n))return;fd.set(n),i.uniformMatrix3fv(this.addr,!1,fd),$t(t,n)}}function Rg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Jt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),$t(t,e)}else{if(Jt(t,n))return;dd.set(n),i.uniformMatrix4fv(this.addr,!1,dd),$t(t,n)}}function Cg(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Ig(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Jt(t,e))return;i.uniform2iv(this.addr,e),$t(t,e)}}function Pg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Jt(t,e))return;i.uniform3iv(this.addr,e),$t(t,e)}}function Lg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Jt(t,e))return;i.uniform4iv(this.addr,e),$t(t,e)}}function Dg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Ng(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Jt(t,e))return;i.uniform2uiv(this.addr,e),$t(t,e)}}function Ug(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Jt(t,e))return;i.uniform3uiv(this.addr,e),$t(t,e)}}function Fg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Jt(t,e))return;i.uniform4uiv(this.addr,e),$t(t,e)}}function Nl(i){return i.version===0&&(i.compareFunction=jc,i.needsUpdate=!0),i}function Og(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Nl(Ld):r=Pd,t.setTexture2D(e||r,s)}function Bg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Ud,s)}function zg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Nl(Dd):r=Fd,t.setTextureCube(e||r,s)}function kg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Nd,s)}function Hg(i){switch(i){case 5126:return Mg;case 35664:return bg;case 35665:return wg;case 35666:return Eg;case 35674:return Tg;case 35675:return Ag;case 35676:return Rg;case 5124:case 35670:return Cg;case 35667:case 35671:return Ig;case 35668:case 35672:return Pg;case 35669:case 35673:return Lg;case 5125:return Dg;case 36294:return Ng;case 36295:return Ug;case 36296:return Fg;case 35678:case 36198:case 36298:case 36306:case 35682:return Og;case 35679:case 36299:case 36307:return Bg;case 35680:case 36300:case 36308:case 36293:return zg;case 36289:case 36303:case 36311:case 36292:return kg}}function Vg(i,e){i.uniform1fv(this.addr,e)}function Gg(i,e){let t=xr(e,this.size,2);i.uniform2fv(this.addr,t)}function Wg(i,e){let t=xr(e,this.size,3);i.uniform3fv(this.addr,t)}function Xg(i,e){let t=xr(e,this.size,4);i.uniform4fv(this.addr,t)}function qg(i,e){let t=xr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Yg(i,e){let t=xr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Zg(i,e){let t=xr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Jg(i,e){i.uniform1iv(this.addr,e)}function $g(i,e){i.uniform2iv(this.addr,e)}function Kg(i,e){i.uniform3iv(this.addr,e)}function Qg(i,e){i.uniform4iv(this.addr,e)}function jg(i,e){i.uniform1uiv(this.addr,e)}function ex(i,e){i.uniform2uiv(this.addr,e)}function tx(i,e){i.uniform3uiv(this.addr,e)}function nx(i,e){i.uniform4uiv(this.addr,e)}function ix(i,e,t){let n=this.cache,s=e.length,r=Dl(t,s);Jt(n,r)||(i.uniform1iv(this.addr,r),$t(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Nl(Ld):o=Pd;for(let l=0;l!==s;++l)t.setTexture2D(e[l]||o,r[l])}function sx(i,e,t){let n=this.cache,s=e.length,r=Dl(t,s);Jt(n,r)||(i.uniform1iv(this.addr,r),$t(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Ud,r[o])}function rx(i,e,t){let n=this.cache,s=e.length,r=Dl(t,s);Jt(n,r)||(i.uniform1iv(this.addr,r),$t(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Nl(Dd):o=Fd;for(let l=0;l!==s;++l)t.setTextureCube(e[l]||o,r[l])}function ox(i,e,t){let n=this.cache,s=e.length,r=Dl(t,s);Jt(n,r)||(i.uniform1iv(this.addr,r),$t(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Nd,r[o])}function ax(i){switch(i){case 5126:return Vg;case 35664:return Gg;case 35665:return Wg;case 35666:return Xg;case 35674:return qg;case 35675:return Yg;case 35676:return Zg;case 5124:case 35670:return Jg;case 35667:case 35671:return $g;case 35668:case 35672:return Kg;case 35669:case 35673:return Qg;case 5125:return jg;case 36294:return ex;case 36295:return tx;case 36296:return nx;case 35678:case 36198:case 36298:case 36306:case 35682:return ix;case 35679:case 36299:case 36307:return sx;case 35680:case 36300:case 36308:case 36293:return rx;case 36289:case 36303:case 36311:case 36292:return ox}}var gh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Hg(t.type)}},xh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=ax(t.type)}},_h=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let l=s[r];l.setValue(e,t[l.id],n)}}},fh=/(\w+)(\])?(\[|\.)?/g;function md(i,e){i.seq.push(e),i.map[e.id]=e}function lx(i,e,t){let n=i.name,s=n.length;for(fh.lastIndex=0;;){let r=fh.exec(n),o=fh.lastIndex,l=r[1],a=r[2]==="]",c=r[3];if(a&&(l=l|0),c===void 0||c==="["&&o+2===s){md(t,c===void 0?new gh(l,i,e):new xh(l,i,e));break}else{let m=t.map[l];m===void 0&&(m=new _h(l),md(t,m)),t=m}}}var mr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let l=e.getActiveUniform(t,o),a=e.getUniformLocation(t,l.name);lx(l,a,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let l=t[r],a=n[l.id];a.needsUpdate!==!1&&l.setValue(e,a.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function gd(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var cx=37297,hx=0;function ux(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let l=o+1;n.push(`${l===e?">":" "} ${l}: ${t[o]}`)}return n.join(`
`)}var xd=new Ye;function dx(i){st._getMatrix(xd,st.workingColorSpace,i);let e=`mat3( ${xd.elements.map(t=>t.toFixed(4))} )`;switch(st.getTransfer(i)){case Vr:return[e,"LinearTransferOETF"];case yt:return[e,"sRGBTransferOETF"];default:return We("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function _d(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let l=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+ux(i.getShaderSource(e),l)}else return r}function fx(i,e){let t=dx(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var px={[Uc]:"Linear",[Fc]:"Reinhard",[Oc]:"Cineon",[Bc]:"ACESFilmic",[kc]:"AgX",[Hc]:"Neutral",[zc]:"Custom"};function mx(i,e){let t=px[e];return t===void 0?(We("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Rl=new Z;function gx(){st.getLuminanceCoefficients(Rl);let i=Rl.x.toFixed(4),e=Rl.y.toFixed(4),t=Rl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function xx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(_o).join(`
`)}function _x(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function vx(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,l=1;r.type===i.FLOAT_MAT2&&(l=2),r.type===i.FLOAT_MAT3&&(l=3),r.type===i.FLOAT_MAT4&&(l=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:l}}return t}function _o(i){return i!==""}function vd(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function yd(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var yx=/^[ \t]*#include +<([\w\d./]+)>/gm;function vh(i){return i.replace(yx,Sx)}function Sx(i,e){let t=Ke[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return vh(t)}var Mx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Sd(i){return i.replace(Mx,bx)}function bx(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Md(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var wx={[io]:"SHADOWMAP_TYPE_PCF",[ur]:"SHADOWMAP_TYPE_VSM"};function Ex(i){return wx[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Tx={[Qi]:"ENVMAP_MODE_REFRACTION"};function Ax(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Tx[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Rx={[Nc]:"ENVMAP_BLENDING_MULTIPLY",[ku]:"ENVMAP_BLENDING_MIX",[Hu]:"ENVMAP_BLENDING_ADD"};function Cx(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Rx[i.combine]||"ENVMAP_BLENDING_NONE"}function Ix(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,l=t.fragmentShader,a=Ex(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=Ax(t),m=Cx(t),h=xx(t),x=_x(r),_=s.createProgram(),S,d,f=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(S=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(_o).join(`
`),S.length>0&&(S+=`
`),d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(_o).join(`
`),d.length>0&&(d+=`
`)):(S=[Md(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+a:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(_o).join(`
`),d=[Md(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+m:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+a:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==di?"#define TONE_MAPPING":"",t.toneMapping!==di?Ke.tonemapping_pars_fragment:"",t.toneMapping!==di?mx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ke.colorspace_pars_fragment,fx("linearToOutputTexel",t.outputColorSpace),gx(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(_o).join(`
`)),o=vh(o),o=vd(o,t),o=yd(o,t),l=vh(l),l=vd(l,t),l=yd(l,t),o=Sd(o),l=Sd(l),t.isRawShaderMaterial!==!0&&(f=`#version 300 es
`,S=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,d=["#define varying in",t.glslVersion===th?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===th?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let M=f+S+o,I=f+d+l,v=gd(s,s.VERTEX_SHADER,M),C=gd(s,s.FRAGMENT_SHADER,I);s.attachShader(_,v),s.attachShader(_,C),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function w(A){if(i.debug.checkShaderErrors){let U=s.getProgramInfoLog(_)||"",O=s.getShaderInfoLog(v)||"",F=s.getShaderInfoLog(C)||"",X=U.trim(),te=O.trim(),ie=F.trim(),q=!0,ce=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(q=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,v,C);else{let se=_d(s,v,"vertex"),re=_d(s,C,"fragment");Ge("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+X+`
`+se+`
`+re)}else X!==""?We("WebGLProgram: Program Info Log:",X):(te===""||ie==="")&&(ce=!1);ce&&(A.diagnostics={runnable:q,programLog:X,vertexShader:{log:te,prefix:S},fragmentShader:{log:ie,prefix:d}})}s.deleteShader(v),s.deleteShader(C),p=new mr(s,_),b=vx(s,_)}let p;this.getUniforms=function(){return p===void 0&&w(this),p};let b;this.getAttributes=function(){return b===void 0&&w(this),b};let L=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=s.getProgramParameter(_,cx)),L},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=hx++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=v,this.fragmentShader=C,this}var Px=0,yh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Sh(e),t.set(e,n)),n}},Sh=class{constructor(e){this.id=Px++,this.code=e,this.usedTimes=0}};function Lx(i){return i===ji||i===po||i===mo}function Dx(i,e,t,n,s,r){let o=new Xr,l=new yh,a=new Set,c=[],u=new Map,m=n.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(p){return a.add(p),p===0?"uv":`uv${p}`}function _(p,b,L,A,U,O){let F=A.fog,X=U.geometry,te=p.isMeshStandardMaterial||p.isMeshLambertMaterial||p.isMeshPhongMaterial?A.environment:null,ie=p.isMeshStandardMaterial||p.isMeshLambertMaterial&&!p.envMap||p.isMeshPhongMaterial&&!p.envMap,q=e.get(p.envMap||te,ie),ce=h[p.type],se=n.precision;p.precision!==null&&(se=n.getMaxPrecision(p.precision),se!==p.precision&&We("WebGLProgram.getParameters:",p.precision,"not supported, using",se,"instead."));let re=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,Ee=re!==void 0?re.length:0,Pe=0;X.morphAttributes.position!==void 0&&(Pe=1),X.morphAttributes.normal!==void 0&&(Pe=2),X.morphAttributes.color!==void 0&&(Pe=3);let ae,N,Y,$;if(ce){let Ce=gi[ce];ae=Ce.vertexShader,N=Ce.fragmentShader}else{ae=p.vertexShader,N=p.fragmentShader;let Ce=l.getVertexShaderStage(p),$e=l.getFragmentShaderStage(p);l.update(p,Ce,$e),Y=Ce.id,$=$e.id}let me=i.getRenderTarget(),fe=i.state.buffers.depth.getReversed(),Te=U.isInstancedMesh===!0,ke=U.isBatchedMesh===!0,Ue=!!p.map,T=!!p.matcap,Ve=!!q,He=Ve&&q.isPMREMTexture===!0,tt=!!p.aoMap,Je=!!p.lightMap,At=!!p.bumpMap&&p.wireframe===!1,nt=!!p.normalMap,it=!!p.displacementMap,Be=!!p.emissiveMap,Ft=!!p.metalnessMap,Qt=!!p.roughnessMap,Vt=p.anisotropy>0,z=p.clearcoat>0,kt=p.diffuseRoughness>0,ot=p.dispersion>0,St=p.retroreflectivity>0,W=p.iridescence>0,be=p.sheen>0,pe=p.transmission>0,ue=Vt&&!!p.anisotropyMap,E=z&&!!p.clearcoatMap,y=z&&!!p.clearcoatNormalMap,V=z&&!!p.clearcoatRoughnessMap,k=kt&&!!p.diffuseRoughnessMap,j=W&&!!p.iridescenceMap,ee=W&&!!p.iridescenceThicknessMap,ge=be&&!!p.sheenColorMap,ne=be&&!!p.sheenRoughnessMap,J=!!p.specularMap,_e=!!p.specularColorMap,Ie=!!p.specularIntensityMap,D=pe&&!!p.transmissionMap,K=pe&&!!p.thicknessMap,he=!!p.gradientMap,ve=!!p.alphaMap,Me=p.alphaTest>0,de=!!p.alphaHash,Ne=!!p.extensions,oe=di;p.toneMapped&&(me===null||me.isXRRenderTarget===!0)&&(oe=i.toneMapping);let ze=He?q.isCompressedCubeTexture?q.image[0].mipmaps:q.mipmaps:null,Se={shaderID:ce,shaderType:p.type,shaderName:p.name,vertexShader:ae,fragmentShader:N,defines:p.defines,customVertexShaderID:Y,customFragmentShaderID:$,isRawShaderMaterial:p.isRawShaderMaterial===!0,glslVersion:p.glslVersion,precision:se,batching:ke,batchingColor:ke&&U._colorsTexture!==null,instancing:Te,instancingColor:Te&&U.instanceColor!==null,instancingMorph:Te&&U.morphTexture!==null,outputColorSpace:me===null?i.outputColorSpace:me.isXRRenderTarget===!0?me.texture.colorSpace:st.workingColorSpace,alphaToCoverage:!!p.alphaToCoverage,map:Ue,matcap:T,envMap:Ve,envMapMode:Ve&&q.mapping,envMapPMREM:He,envMapMaxLod:He?ze.length-1:null,envMapSize:He?ze[0].width:null,aoMap:tt,lightMap:Je,bumpMap:At,normalMap:nt,displacementMap:it,emissiveMap:Be,normalMapObjectSpace:nt&&p.normalMapType===Wu,normalMapTangentSpace:nt&&p.normalMapType===$c,packedNormalMap:nt&&p.normalMapType===$c&&Lx(p.normalMap.format),metalnessMap:Ft,roughnessMap:Qt,anisotropy:Vt,anisotropyMap:ue,clearcoat:z,clearcoatMap:E,clearcoatNormalMap:y,clearcoatRoughnessMap:V,diffuseRoughness:kt,diffuseRoughnessMap:k,dispersion:ot,retroreflection:St,iridescence:W,iridescenceMap:j,iridescenceThicknessMap:ee,sheen:be,sheenColorMap:ge,sheenRoughnessMap:ne,specularMap:J,specularColorMap:_e,specularIntensityMap:Ie,transmission:pe,transmissionMap:D,thicknessMap:K,gradientMap:he,opaque:p.transparent===!1&&p.blending===dr&&p.alphaToCoverage===!1,alphaMap:ve,alphaTest:Me,alphaHash:de,combine:p.combine,mapUv:Ue&&x(p.map.channel),aoMapUv:tt&&x(p.aoMap.channel),lightMapUv:Je&&x(p.lightMap.channel),bumpMapUv:At&&x(p.bumpMap.channel),normalMapUv:nt&&x(p.normalMap.channel),displacementMapUv:it&&x(p.displacementMap.channel),emissiveMapUv:Be&&x(p.emissiveMap.channel),metalnessMapUv:Ft&&x(p.metalnessMap.channel),roughnessMapUv:Qt&&x(p.roughnessMap.channel),anisotropyMapUv:ue&&x(p.anisotropyMap.channel),clearcoatMapUv:E&&x(p.clearcoatMap.channel),clearcoatNormalMapUv:y&&x(p.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:V&&x(p.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:k&&x(p.diffuseRoughnessMap.channel),iridescenceMapUv:j&&x(p.iridescenceMap.channel),iridescenceThicknessMapUv:ee&&x(p.iridescenceThicknessMap.channel),sheenColorMapUv:ge&&x(p.sheenColorMap.channel),sheenRoughnessMapUv:ne&&x(p.sheenRoughnessMap.channel),specularMapUv:J&&x(p.specularMap.channel),specularColorMapUv:_e&&x(p.specularColorMap.channel),specularIntensityMapUv:Ie&&x(p.specularIntensityMap.channel),transmissionMapUv:D&&x(p.transmissionMap.channel),thicknessMapUv:K&&x(p.thicknessMap.channel),alphaMapUv:ve&&x(p.alphaMap.channel),vertexTangents:!!X.attributes.tangent&&(nt||Vt),vertexNormals:!!X.attributes.normal,vertexColors:p.vertexColors,vertexAlphas:p.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!X.attributes.uv&&(Ue||ve),fog:!!F,useFog:p.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:p.wireframe===!1&&(p.flatShading===!0||X.attributes.normal===void 0&&nt===!1&&(p.isMeshLambertMaterial||p.isMeshPhongMaterial||p.isMeshStandardMaterial||p.isMeshPhysicalMaterial)),sizeAttenuation:p.sizeAttenuation===!0,logarithmicDepthBuffer:m,reversedDepthBuffer:fe,skinning:U.isSkinnedMesh===!0,hasPositionAttribute:X.attributes.position!==void 0,morphTargets:X.morphAttributes.position!==void 0,morphNormals:X.morphAttributes.normal!==void 0,morphColors:X.morphAttributes.color!==void 0,morphTargetsCount:Ee,morphTextureStride:Pe,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:O.filter(Ce=>Ce.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:p.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:oe,decodeVideoTexture:Ue&&p.map.isVideoTexture===!0&&st.getTransfer(p.map.colorSpace)===yt,decodeVideoTextureEmissive:Be&&p.emissiveMap.isVideoTexture===!0&&st.getTransfer(p.emissiveMap.colorSpace)===yt,premultipliedAlpha:p.premultipliedAlpha,doubleSided:p.side===ui,flipSided:p.side===ln,useDepthPacking:p.depthPacking>=0,depthPacking:p.depthPacking||0,index0AttributeName:p.index0AttributeName,extensionClipCullDistance:Ne&&p.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ne&&p.extensions.multiDraw===!0||ke)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:p.customProgramCacheKey()};return Se.vertexUv1s=a.has(1),Se.vertexUv2s=a.has(2),Se.vertexUv3s=a.has(3),a.clear(),Se}function S(p){let b=[];if(p.shaderID?b.push(p.shaderID):(b.push(p.customVertexShaderID),b.push(p.customFragmentShaderID)),p.defines!==void 0)for(let L in p.defines)b.push(L),b.push(p.defines[L]);return p.isRawShaderMaterial===!1&&(d(b,p),f(b,p)),b.push(p.customProgramCacheKey),b.join()}function d(p,b){p.push(b.precision),p.push(b.outputColorSpace),p.push(b.envMapMode),p.push(b.envMapPMREM),p.push(b.envMapMaxLod),p.push(b.envMapSize),p.push(b.mapUv),p.push(b.alphaMapUv),p.push(b.lightMapUv),p.push(b.aoMapUv),p.push(b.bumpMapUv),p.push(b.normalMapUv),p.push(b.displacementMapUv),p.push(b.emissiveMapUv),p.push(b.metalnessMapUv),p.push(b.roughnessMapUv),p.push(b.anisotropyMapUv),p.push(b.clearcoatMapUv),p.push(b.clearcoatNormalMapUv),p.push(b.clearcoatRoughnessMapUv),p.push(b.diffuseRoughnessMapUv),p.push(b.iridescenceMapUv),p.push(b.iridescenceThicknessMapUv),p.push(b.sheenColorMapUv),p.push(b.sheenRoughnessMapUv),p.push(b.specularMapUv),p.push(b.specularColorMapUv),p.push(b.specularIntensityMapUv),p.push(b.transmissionMapUv),p.push(b.thicknessMapUv),p.push(b.combine),p.push(b.fogExp2),p.push(b.sizeAttenuation),p.push(b.morphTargetsCount),p.push(b.numSunLights),p.push(b.numDirLights),p.push(b.numPointLights),p.push(b.numSpotLights),p.push(b.numSpotLightMaps),p.push(b.numHemiLights),p.push(b.numRectAreaLights),p.push(b.numSunLightShadows),p.push(b.numDirLightShadows),p.push(b.numPointLightShadows),p.push(b.numSpotLightShadows),p.push(b.numSpotLightShadowsWithMaps),p.push(b.numLightProbeGrids),p.push(b.shadowMapType),p.push(b.toneMapping),p.push(b.numClippingPlanes),p.push(b.numClipIntersection),p.push(b.depthPacking)}function f(p,b){o.disableAll(),b.instancing&&o.enable(0),b.instancingColor&&o.enable(1),b.instancingMorph&&o.enable(2),b.matcap&&o.enable(3),b.envMap&&o.enable(4),b.normalMapObjectSpace&&o.enable(5),b.normalMapTangentSpace&&o.enable(6),b.clearcoat&&o.enable(7),b.iridescence&&o.enable(8),b.alphaTest&&o.enable(9),b.vertexColors&&o.enable(10),b.vertexAlphas&&o.enable(11),b.vertexUv1s&&o.enable(12),b.vertexUv2s&&o.enable(13),b.vertexUv3s&&o.enable(14),b.vertexTangents&&o.enable(15),b.anisotropy&&o.enable(16),b.alphaHash&&o.enable(17),b.batching&&o.enable(18),b.dispersion&&o.enable(19),b.retroreflection&&o.enable(24),b.diffuseRoughness&&o.enable(25),b.batchingColor&&o.enable(20),b.gradientMap&&o.enable(21),b.packedNormalMap&&o.enable(22),b.vertexNormals&&o.enable(23),p.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reversedDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),b.numLightProbeGrids>0&&o.enable(22),b.hasPositionAttribute&&o.enable(23),p.push(o.mask)}function M(p){let b=h[p.type],L;if(b){let A=gi[b];L=id.clone(A.uniforms)}else L=p.uniforms;return L}function I(p,b){let L=u.get(b);return L!==void 0?++L.usedTimes:(L=new Ix(i,b,p,s),c.push(L),u.set(b,L)),L}function v(p){if(--p.usedTimes===0){let b=c.indexOf(p);c[b]=c[c.length-1],c.pop(),u.delete(p.cacheKey),p.destroy()}}function C(p){l.remove(p)}function w(){l.dispose()}return{getParameters:_,getProgramCacheKey:S,getUniforms:M,acquireProgram:I,releaseProgram:v,releaseShaderCache:C,programs:c,dispose:w}}function Nx(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let l=i.get(o);return l===void 0&&(l={},i.set(o,l)),l}function n(o){i.delete(o)}function s(o,l,a){i.get(o)[l]=a}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Ux(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function bd(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function wd(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(h){let x=0;return h.isInstancedMesh&&(x+=2),h.isSkinnedMesh&&(x+=1),x}function l(h,x,_,S,d,f){let M=i[e];return M===void 0?(M={id:h.id,object:h,geometry:x,material:_,materialVariant:o(h),groupOrder:S,renderOrder:h.renderOrder,z:d,group:f},i[e]=M):(M.id=h.id,M.object=h,M.geometry=x,M.material=_,M.materialVariant=o(h),M.groupOrder=S,M.renderOrder=h.renderOrder,M.z=d,M.group=f),e++,M}function a(h,x,_,S,d,f,M){M.reversedDepth===!0&&(d=-d);let I=l(h,x,_,S,d,f);_.transmission>0?n.push(I):_.transparent===!0?s.push(I):t.push(I)}function c(h,x,_,S,d,f){let M=l(h,x,_,S,d,f);_.transmission>0?n.unshift(M):_.transparent===!0?s.unshift(M):t.unshift(M)}function u(h,x){t.length>1&&t.sort(h||Ux),n.length>1&&n.sort(x||bd),s.length>1&&s.sort(x||bd)}function m(){for(let h=e,x=i.length;h<x;h++){let _=i[h];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:m,sort:u}}function Fx(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new wd,i.set(n,[o])):s>=r.length?(o=new wd,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function Ox(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new Z,color:new ht};break;case"SpotLight":t={position:new Z,direction:new Z,color:new ht,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new Z,color:new ht,distance:0,decay:0};break;case"HemisphereLight":t={direction:new Z,skyColor:new ht,groundColor:new ht};break;case"RectAreaLight":t={color:new ht,position:new Z,halfWidth:new Z,halfHeight:new Z};break}return i[e.id]=t,t}}}function Bx(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var zx=0;function kx(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Hx(i){let e=new Ox,t=Bx(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new Z,r=new Mt,o=new Mt;function l(c){let u=0,m=0,h=0,x=0,_=0,S=0,d=0,f=0,M=0,I=0,v=0,C=0,w=0,p=0,b=0,L=0;c.sort(kx);for(let U=0,O=c.length;U<O;U++){let F=c[U],X=F.color,te=F.intensity,ie=F.distance,q=null;if(F.shadow&&F.shadow.map&&(F.shadow.map.texture.format===ji?q=F.shadow.map.texture:q=F.shadow.map.depthTexture||F.shadow.map.texture),F.isAmbientLight)u+=X.r*te,m+=X.g*te,h+=X.b*te;else if(F.isSunLight){let ce=e.get(F);if(ce.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){let se=F.shadow,re=t.get(F);re.shadowIntensity=se.intensity,re.shadowBias=se.bias,re.shadowNormalBias=se.normalBias,re.shadowRadius=se.radius,re.shadowMapSize.copy(se.mapSize).multiply(se.getFrameExtents()),n.sunShadow[_]=re,n.sunShadowMap[_]=q;let Ee=se.getViewportCount();for(let Pe=0;Pe<Ee;Pe++)n.sunShadowMatrix[S+Pe]=se.getMatrix(Pe),n.sunShadowCascade[S+Pe]=se._cascadeData[Pe];S+=Ee,_++}n.sun[x]=ce,x++}else if(F.isDirectionalLight){let ce=e.get(F);if(ce.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){let se=F.shadow,re=t.get(F);re.shadowIntensity=se.intensity,re.shadowBias=se.bias,re.shadowNormalBias=se.normalBias,re.shadowRadius=se.radius,re.shadowMapSize=se.mapSize,n.directionalShadow[d]=re,n.directionalShadowMap[d]=q,n.directionalShadowMatrix[d]=F.shadow.matrix,C++}n.directional[d]=ce,d++}else if(F.isSpotLight){let ce=e.get(F);ce.position.setFromMatrixPosition(F.matrixWorld),ce.color.copy(X).multiplyScalar(te),ce.distance=ie,ce.coneCos=Math.cos(F.angle),ce.penumbraCos=Math.cos(F.angle*(1-F.penumbra)),ce.decay=F.decay,n.spot[M]=ce;let se=F.shadow;if(F.map&&(n.spotLightMap[b]=F.map,b++,se.updateMatrices(F),F.castShadow&&L++),n.spotLightMatrix[M]=se.matrix,F.castShadow){let re=t.get(F);re.shadowIntensity=se.intensity,re.shadowBias=se.bias,re.shadowNormalBias=se.normalBias,re.shadowRadius=se.radius,re.shadowMapSize=se.mapSize,n.spotShadow[M]=re,n.spotShadowMap[M]=q,p++}M++}else if(F.isRectAreaLight){let ce=e.get(F);ce.color.copy(X).multiplyScalar(te),ce.halfWidth.set(F.width*.5,0,0),ce.halfHeight.set(0,F.height*.5,0),n.rectArea[I]=ce,I++}else if(F.isPointLight){let ce=e.get(F);if(ce.color.copy(F.color).multiplyScalar(F.intensity),ce.distance=F.distance,ce.decay=F.decay,F.castShadow){let se=F.shadow,re=t.get(F);re.shadowIntensity=se.intensity,re.shadowBias=se.bias,re.shadowNormalBias=se.normalBias,re.shadowRadius=se.radius,re.shadowMapSize=se.mapSize,re.shadowCameraNear=se.camera.near,re.shadowCameraFar=se.camera.far,n.pointShadow[f]=re,n.pointShadowMap[f]=q,n.pointShadowMatrix[f]=F.shadow.matrix,w++}n.point[f]=ce,f++}else if(F.isHemisphereLight){let ce=e.get(F);ce.skyColor.copy(F.color).multiplyScalar(te),ce.groundColor.copy(F.groundColor).multiplyScalar(te),n.hemi[v]=ce,v++}}I>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Le.LTC_FLOAT_1,n.rectAreaLTC2=Le.LTC_FLOAT_2):(n.rectAreaLTC1=Le.LTC_HALF_1,n.rectAreaLTC2=Le.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=m,n.ambient[2]=h;let A=n.hash;(A.sunLength!==x||A.directionalLength!==d||A.pointLength!==f||A.spotLength!==M||A.rectAreaLength!==I||A.hemiLength!==v||A.numSunShadows!==_||A.numDirectionalShadows!==C||A.numPointShadows!==w||A.numSpotShadows!==p||A.numSpotMaps!==b)&&(n.sun.length=x,n.directional.length=d,n.spot.length=M,n.rectArea.length=I,n.point.length=f,n.hemi.length=v,n.sunShadow.length=_,n.sunShadowMap.length=_,n.sunShadowMatrix.length=S,n.sunShadowCascade.length=S,n.directionalShadow.length=C,n.directionalShadowMap.length=C,n.directionalShadowMatrix.length=C,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=p,n.spotShadowMap.length=p,n.spotLightMatrix.length=p+b-L,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=L,A.sunLength=x,A.directionalLength=d,A.pointLength=f,A.spotLength=M,A.rectAreaLength=I,A.hemiLength=v,A.numSunShadows=_,A.numDirectionalShadows=C,A.numPointShadows=w,A.numSpotShadows=p,A.numSpotMaps=b,n.version=zx++)}function a(c,u){let m=0,h=0,x=0,_=0,S=0,d=0,f=u.matrixWorldInverse;for(let M=0,I=c.length;M<I;M++){let v=c[M];if(v.isSunLight){let C=n.sun[m];C.direction.setFromMatrixPosition(v.matrixWorld),C.direction.transformDirection(f),m++}else if(v.isDirectionalLight){let C=n.directional[h];C.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(f),h++}else if(v.isSpotLight){let C=n.spot[_];C.position.setFromMatrixPosition(v.matrixWorld),C.position.applyMatrix4(f),C.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(f),_++}else if(v.isRectAreaLight){let C=n.rectArea[S];C.position.setFromMatrixPosition(v.matrixWorld),C.position.applyMatrix4(f),o.identity(),r.copy(v.matrixWorld),r.premultiply(f),o.extractRotation(r),C.halfWidth.set(v.width*.5,0,0),C.halfHeight.set(0,v.height*.5,0),C.halfWidth.applyMatrix4(o),C.halfHeight.applyMatrix4(o),S++}else if(v.isPointLight){let C=n.point[x];C.position.setFromMatrixPosition(v.matrixWorld),C.position.applyMatrix4(f),x++}else if(v.isHemisphereLight){let C=n.hemi[d];C.direction.setFromMatrixPosition(v.matrixWorld),C.direction.transformDirection(f),d++}}}return{setup:l,setupView:a,state:n}}function Ed(i){let e=new Hx(i),t=[],n=[],s=[];function r(m){u.camera=m,t.length=0,n.length=0,s.length=0}function o(m){m.isLightProbeGrid?s.push(m):t.push(m)}function l(m){n.push(m)}function a(){e.setup(t),s.sort((m,h)=>m.priority-h.priority||m.id-h.id)}function c(m){e.setupView(t,m)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:a,setupLightsView:c,pushLight:o,pushShadow:l}}function Vx(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),l;return o===void 0?(l=new Ed(i),e.set(s,[l])):r>=o.length?(l=new Ed(i),o.push(l)):l=o[r],l}function n(){e=new WeakMap}return{get:t,dispose:n}}var Gx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Wx=`uniform sampler2D shadow_pass;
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
}`,Xx=[new Z(1,0,0),new Z(-1,0,0),new Z(0,1,0),new Z(0,-1,0),new Z(0,0,1),new Z(0,0,-1)],qx=[new Z(0,-1,0),new Z(0,-1,0),new Z(0,0,1),new Z(0,0,-1),new Z(0,-1,0),new Z(0,-1,0)],Td=new Mt,xo=new Z,ph=new Z;function Yx(i,e,t){let n=new vs,s=new ct,r=new ct,o=new Pt,l=new Ta,a=new Aa,c={},u=t.maxTextureSize,m={[Ki]:ln,[ln]:Ki,[ui]:ui},h=new Dt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ct},radius:{value:4}},vertexShader:Gx,fragmentShader:Wx}),x=h.clone();x.defines.HORIZONTAL_PASS=1;let _=new an;_.setAttribute("position",new Ht(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let S=new Ze(_,h),d=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=io;let f=this.type;this.render=function(w,p,b){if(d.enabled===!1||d.autoUpdate===!1&&d.needsUpdate===!1||w.length===0)return;this.type===Eu&&(We("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=io);let L=i.getRenderTarget(),A=i.getActiveCubeFace(),U=i.getActiveMipmapLevel(),O=i.state;O.setBlending(ys),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let F=f!==this.type;F&&p.traverse(function(X){X.material&&(Array.isArray(X.material)?X.material.forEach(te=>te.needsUpdate=!0):X.material.needsUpdate=!0)});for(let X=0,te=w.length;X<te;X++){let ie=w[X],q=ie.shadow;if(q===void 0){We("WebGLShadowMap:",ie,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;s.copy(q.mapSize);let ce=q.getFrameExtents();s.multiply(ce),r.copy(q.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/ce.x),s.x=r.x*ce.x,q.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/ce.y),s.y=r.y*ce.y,q.mapSize.y=r.y));let se=i.state.buffers.depth.getReversed();if(q.camera._reversedDepth=se,q.map===null||F===!0){if(q.map!==null&&(q.map.depthTexture!==null&&(q.map.depthTexture.dispose(),q.map.depthTexture=null),q.map.dispose()),this.type===ur){if(ie.isPointLight){We("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}q.map=new _n(s.x,s.y,{format:ji,type:Qn,minFilter:qt,magFilter:qt,generateMipmaps:!1}),q.map.texture.name=ie.name+".shadowMap",q.map.depthTexture=new Pi(s.x,s.y,Ln),q.map.depthTexture.name=ie.name+".shadowMapDepth",q.map.depthTexture.format=oi,q.map.depthTexture.compareFunction=null,q.map.depthTexture.minFilter=Rt,q.map.depthTexture.magFilter=Rt}else ie.isPointLight?(q.map=new vo(s.x),q.map.depthTexture=new $r(s.x,Kn)):(q.map=new _n(s.x,s.y),q.map.depthTexture=new Pi(s.x,s.y,Kn)),q.map.depthTexture.name=ie.name+".shadowMap",q.map.depthTexture.format=oi,this.type===io?(q.map.depthTexture.compareFunction=se?Qc:Kc,q.map.depthTexture.minFilter=qt,q.map.depthTexture.magFilter=qt):(q.map.depthTexture.compareFunction=null,q.map.depthTexture.minFilter=Rt,q.map.depthTexture.magFilter=Rt);q.camera.updateProjectionMatrix()}q.map.isWebGLCubeRenderTarget!==!0&&(q.map.width!==s.x||q.map.height!==s.y)&&q.map.setSize(s.x,s.y);let re=q.map.isWebGLCubeRenderTarget?6:q.getViewportCount();ie.isPointLight!==!0&&q.updateMatrices(ie,b);let Ee=(q.camera.layers.mask&4294967294)!==0?q.camera.layers:b.layers;for(let Pe=0;Pe<re;Pe++){let ae=q.getCamera(Pe);if(ie.isPointLight){let N=q.camera,Y=q.matrix,$=ie.distance||N.far;$!==N.far&&(N.far=$,N.updateProjectionMatrix()),xo.setFromMatrixPosition(ie.matrixWorld),N.position.copy(xo),ph.copy(N.position),ph.add(Xx[Pe]),N.up.copy(qx[Pe]),N.lookAt(ph),N.updateMatrixWorld(),Y.makeTranslation(-xo.x,-xo.y,-xo.z),Td.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),q._frustum.setFromProjectionMatrix(Td,N.coordinateSystem,N.reversedDepth)}if(q.map.isWebGLCubeRenderTarget)i.setRenderTarget(q.map,Pe),i.clear();else{Pe===0&&(i.setRenderTarget(q.map),i.clear());let N=q.getViewport(Pe);o.set(r.x*N.x,r.y*N.y,r.x*N.z,r.y*N.w),O.viewport(o)}n=q.getFrustum(Pe),v(p,b,ae,ie,Ee,this.type)}q.isPointLightShadow!==!0&&this.type===ur&&M(q,b),q.needsUpdate=!1}f=this.type,d.needsUpdate=!1,i.setRenderTarget(L,A,U)};function M(w,p){let b=e.update(S);h.defines.VSM_SAMPLES!==w.blurSamples&&(h.defines.VSM_SAMPLES=w.blurSamples,x.defines.VSM_SAMPLES=w.blurSamples,h.needsUpdate=!0,x.needsUpdate=!0),w.mapPass===null?w.mapPass=new _n(s.x,s.y,{format:ji,type:Qn}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),h.uniforms.shadow_pass.value=w.map.depthTexture,h.uniforms.resolution.value.set(w.map.width,w.map.height),h.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(p,null,b,h,S,null),x.uniforms.shadow_pass.value=w.mapPass.texture,x.uniforms.resolution.value.set(w.map.width,w.map.height),x.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(p,null,b,x,S,null)}function I(w,p,b,L){let A=null,U=b.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(U!==void 0)A=U;else if(A=b.isPointLight===!0?a:l,i.localClippingEnabled&&p.clipShadows===!0&&Array.isArray(p.clippingPlanes)&&p.clippingPlanes.length!==0||p.displacementMap&&p.displacementScale!==0||p.alphaMap&&p.alphaTest>0||p.map&&p.alphaTest>0||p.alphaToCoverage===!0){let O=A.uuid,F=p.uuid,X=c[O];X===void 0&&(X={},c[O]=X);let te=X[F];te===void 0&&(te=A.clone(),X[F]=te,p.addEventListener("dispose",C)),A=te}if(A.visible=p.visible,A.wireframe=p.wireframe,L===ur?A.side=p.shadowSide!==null?p.shadowSide:p.side:A.side=p.shadowSide!==null?p.shadowSide:m[p.side],A.alphaMap=p.alphaMap,A.alphaTest=p.alphaToCoverage===!0?.5:p.alphaTest,A.map=p.map,A.clipShadows=p.clipShadows,A.clippingPlanes=p.clippingPlanes,A.clipIntersection=p.clipIntersection,A.displacementMap=p.displacementMap,A.displacementScale=p.displacementScale,A.displacementBias=p.displacementBias,A.wireframeLinewidth=p.wireframeLinewidth,A.linewidth=p.linewidth,b.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let O=i.properties.get(A);O.light=b}return A}function v(w,p,b,L,A,U){if(w.visible===!1)return;if(w.layers.test(A)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&U===ur)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,w.matrixWorld);let X=e.update(w),te=w.material;if(Array.isArray(te)){let ie=X.groups;for(let q=0,ce=ie.length;q<ce;q++){let se=ie[q],re=te[se.materialIndex];if(re&&re.visible){let Ee=I(w,re,L,U);w.onBeforeShadow(i,w,p,b,X,Ee,se),i.renderBufferDirect(b,null,X,Ee,w,se),w.onAfterShadow(i,w,p,b,X,Ee,se)}}}else if(te.visible){let ie=I(w,te,L,U);w.onBeforeShadow(i,w,p,b,X,ie,null),i.renderBufferDirect(b,null,X,ie,w,null),w.onAfterShadow(i,w,p,b,X,ie,null)}}let F=w.children;for(let X=0,te=F.length;X<te;X++)v(F[X],p,b,L,A,U)}function C(w){w.target.removeEventListener("dispose",C);for(let b in c){let L=c[b],A=w.target.uuid;A in L&&(L[A].dispose(),delete L[A])}}}function Zx(i,e){function t(){let D=!1,K=new Pt,he=null,ve=new Pt(0,0,0,0);return{setMask:function(Me){he!==Me&&!D&&(i.colorMask(Me,Me,Me,Me),he=Me)},setLocked:function(Me){D=Me},setClear:function(Me,de,Ne,oe,ze){ze===!0&&(Me*=oe,de*=oe,Ne*=oe),K.set(Me,de,Ne,oe),ve.equals(K)===!1&&(i.clearColor(Me,de,Ne,oe),ve.copy(K))},reset:function(){D=!1,he=null,ve.set(-1,0,0,0)}}}function n(){let D=!1,K=!1,he=null,ve=null,Me=null;return{setReversed:function(de){if(K!==de){let Ne=e.get("EXT_clip_control");de?Ne.clipControlEXT(Ne.LOWER_LEFT_EXT,Ne.ZERO_TO_ONE_EXT):Ne.clipControlEXT(Ne.LOWER_LEFT_EXT,Ne.NEGATIVE_ONE_TO_ONE_EXT),K=de;let oe=Me;Me=null,this.setClear(oe)}},getReversed:function(){return K},setTest:function(de){de?fe(i.DEPTH_TEST):Te(i.DEPTH_TEST)},setMask:function(de){he!==de&&!D&&(i.depthMask(de),he=de)},setFunc:function(de){if(K&&(de=td[de]),ve!==de){switch(de){case ca:i.depthFunc(i.NEVER);break;case ha:i.depthFunc(i.ALWAYS);break;case ua:i.depthFunc(i.LESS);break;case ir:i.depthFunc(i.LEQUAL);break;case da:i.depthFunc(i.EQUAL);break;case fa:i.depthFunc(i.GEQUAL);break;case pa:i.depthFunc(i.GREATER);break;case ma:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ve=de}},setLocked:function(de){D=de},setClear:function(de){Me!==de&&(Me=de,K&&(de=1-de),i.clearDepth(de))},reset:function(){D=!1,he=null,ve=null,Me=null,K=!1}}}function s(){let D=!1,K=null,he=null,ve=null,Me=null,de=null,Ne=null,oe=null,ze=null;return{setTest:function(Se){D||(Se?fe(i.STENCIL_TEST):Te(i.STENCIL_TEST))},setMask:function(Se){K!==Se&&!D&&(i.stencilMask(Se),K=Se)},setFunc:function(Se,Ce,$e){(he!==Se||ve!==Ce||Me!==$e)&&(i.stencilFunc(Se,Ce,$e),he=Se,ve=Ce,Me=$e)},setOp:function(Se,Ce,$e){(de!==Se||Ne!==Ce||oe!==$e)&&(i.stencilOp(Se,Ce,$e),de=Se,Ne=Ce,oe=$e)},setLocked:function(Se){D=Se},setClear:function(Se){ze!==Se&&(i.clearStencil(Se),ze=Se)},reset:function(){D=!1,K=null,he=null,ve=null,Me=null,de=null,Ne=null,oe=null,ze=null}}}let r=new t,o=new n,l=new s,a={},c=new WeakMap,u={},m={},h={},x=new WeakMap,_=[],S=null,d=!1,f=null,M=null,I=null,v=null,C=null,w=null,p=null,b=new ht(0,0,0),L=0,A=!1,U=null,O=null,F=null,X=null,te=null,ie=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),q=!1,ce=0,se=i.getParameter(i.VERSION);se.indexOf("WebGL")!==-1?(ce=parseFloat(/^WebGL (\d)/.exec(se)[1]),q=ce>=1):se.indexOf("OpenGL ES")!==-1&&(ce=parseFloat(/^OpenGL ES (\d)/.exec(se)[1]),q=ce>=2);let re=null,Ee={},Pe=i.getParameter(i.SCISSOR_BOX),ae=i.getParameter(i.VIEWPORT),N=new Pt().fromArray(Pe),Y=new Pt().fromArray(ae);function $(D,K,he,ve){let Me=new Uint8Array(4),de=i.createTexture();i.bindTexture(D,de),i.texParameteri(D,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(D,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ne=0;Ne<he;Ne++)D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY?i.texImage3D(K,0,i.RGBA,1,1,ve,0,i.RGBA,i.UNSIGNED_BYTE,Me):i.texImage2D(K+Ne,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Me);return de}let me={};me[i.TEXTURE_2D]=$(i.TEXTURE_2D,i.TEXTURE_2D,1),me[i.TEXTURE_CUBE_MAP]=$(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),me[i.TEXTURE_2D_ARRAY]=$(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),me[i.TEXTURE_3D]=$(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),l.setClear(0),fe(i.DEPTH_TEST),o.setFunc(ir),nt(!1),it(Pc),fe(i.CULL_FACE),Je(ys);function fe(D){u[D]!==!0&&(i.enable(D),u[D]=!0)}function Te(D){u[D]!==!1&&(i.disable(D),u[D]=!1)}function ke(D,K){return D===i.FRAMEBUFFER?h[i.DRAW_FRAMEBUFFER]===K&&h[i.READ_FRAMEBUFFER]===K?!1:(i.bindFramebuffer(i.FRAMEBUFFER,K),h[i.DRAW_FRAMEBUFFER]=K,h[i.READ_FRAMEBUFFER]=K,!0):h[D]===K?!1:(i.bindFramebuffer(D,K),h[D]=K,!0)}function Ue(D){return D===i.FRAMEBUFFER&&(D=i.DRAW_FRAMEBUFFER),h[D]||null}function T(D,K){let he=_,ve=!1;if(D){he=x.get(K),he===void 0&&(he=[],x.set(K,he));let Me=D.textures;if(he.length!==Me.length||he[0]!==i.COLOR_ATTACHMENT0){for(let de=0,Ne=Me.length;de<Ne;de++)he[de]=i.COLOR_ATTACHMENT0+de;he.length=Me.length,ve=!0}}else he[0]!==i.BACK&&(he[0]=i.BACK,ve=!0);ve&&i.drawBuffers(he)}function Ve(D){return S!==D?(i.useProgram(D),S=D,!0):!1}let He={[Ss]:i.FUNC_ADD,[Tu]:i.FUNC_SUBTRACT,[Au]:i.FUNC_REVERSE_SUBTRACT};He[Ru]=i.MIN,He[Cu]=i.MAX;let tt={[Ms]:i.ZERO,[bs]:i.ONE,[Ha]:i.SRC_COLOR,[ro]:i.SRC_ALPHA,[Uu]:i.SRC_ALPHA_SATURATE,[Du]:i.DST_COLOR,[Pu]:i.DST_ALPHA,[Iu]:i.ONE_MINUS_SRC_COLOR,[oo]:i.ONE_MINUS_SRC_ALPHA,[Nu]:i.ONE_MINUS_DST_COLOR,[Lu]:i.ONE_MINUS_DST_ALPHA,[Fu]:i.CONSTANT_COLOR,[Ou]:i.ONE_MINUS_CONSTANT_COLOR,[Bu]:i.CONSTANT_ALPHA,[zu]:i.ONE_MINUS_CONSTANT_ALPHA};function Je(D,K,he,ve,Me,de,Ne,oe,ze,Se){if(D===ys){d===!0&&(Te(i.BLEND),d=!1);return}if(d===!1&&(fe(i.BLEND),d=!0),D!==fr){if(D!==f||Se!==A){if((M!==Ss||C!==Ss)&&(i.blendEquation(i.FUNC_ADD),M=Ss,C=Ss),Se)switch(D){case dr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case so:i.blendFunc(i.ONE,i.ONE);break;case Lc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Dc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ge("WebGLState: Invalid blending: ",D);break}else switch(D){case dr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case so:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Lc:Ge("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Dc:Ge("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ge("WebGLState: Invalid blending: ",D);break}I=null,v=null,w=null,p=null,b.set(0,0,0),L=0,f=D,A=Se}return}Me=Me||K,de=de||he,Ne=Ne||ve,(K!==M||Me!==C)&&(i.blendEquationSeparate(He[K],He[Me]),M=K,C=Me),(he!==I||ve!==v||de!==w||Ne!==p)&&(i.blendFuncSeparate(tt[he],tt[ve],tt[de],tt[Ne]),I=he,v=ve,w=de,p=Ne),(oe.equals(b)===!1||ze!==L)&&(i.blendColor(oe.r,oe.g,oe.b,ze),b.copy(oe),L=ze),f=D,A=!1}function At(D,K){D.side===ui?Te(i.CULL_FACE):fe(i.CULL_FACE);let he=D.side===ln;K&&(he=!he),nt(he),D.blending===dr&&D.transparent===!1?Je(ys):Je(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),o.setFunc(D.depthFunc),o.setTest(D.depthTest),o.setMask(D.depthWrite),r.setMask(D.colorWrite);let ve=D.stencilWrite;l.setTest(ve),ve&&(l.setMask(D.stencilWriteMask),l.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),l.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),Ft(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?fe(i.SAMPLE_ALPHA_TO_COVERAGE):Te(i.SAMPLE_ALPHA_TO_COVERAGE)}function nt(D){U!==D&&(D?i.frontFace(i.CW):i.frontFace(i.CCW),U=D)}function it(D){D!==bu?(fe(i.CULL_FACE),D!==O&&(D===Pc?i.cullFace(i.BACK):D===wu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Te(i.CULL_FACE),O=D}function Be(D){D!==F&&(q&&i.lineWidth(D),F=D)}function Ft(D,K,he){D?(fe(i.POLYGON_OFFSET_FILL),(X!==K||te!==he)&&(X=K,te=he,o.getReversed()&&(K=-K,he=-he),i.polygonOffset(K,he))):Te(i.POLYGON_OFFSET_FILL)}function Qt(D){D?fe(i.SCISSOR_TEST):Te(i.SCISSOR_TEST)}function Vt(D){D===void 0&&(D=i.TEXTURE0+ie-1),re!==D&&(i.activeTexture(D),re=D)}function z(D,K,he){he===void 0&&(re===null?he=i.TEXTURE0+ie-1:he=re);let ve=Ee[he];ve===void 0&&(ve={type:void 0,texture:void 0},Ee[he]=ve),(ve.type!==D||ve.texture!==K)&&(re!==he&&(i.activeTexture(he),re=he),i.bindTexture(D,K||me[D]),ve.type=D,ve.texture=K)}function kt(){let D=Ee[re];D!==void 0&&D.type!==void 0&&(i.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function ot(){try{i.compressedTexImage2D(...arguments)}catch(D){Ge("WebGLState:",D)}}function St(){try{i.compressedTexImage3D(...arguments)}catch(D){Ge("WebGLState:",D)}}function W(){try{i.texSubImage2D(...arguments)}catch(D){Ge("WebGLState:",D)}}function be(){try{i.texSubImage3D(...arguments)}catch(D){Ge("WebGLState:",D)}}function pe(){try{i.compressedTexSubImage2D(...arguments)}catch(D){Ge("WebGLState:",D)}}function ue(){try{i.compressedTexSubImage3D(...arguments)}catch(D){Ge("WebGLState:",D)}}function E(){try{i.texStorage2D(...arguments)}catch(D){Ge("WebGLState:",D)}}function y(){try{i.texStorage3D(...arguments)}catch(D){Ge("WebGLState:",D)}}function V(){try{i.texImage2D(...arguments)}catch(D){Ge("WebGLState:",D)}}function k(){try{i.texImage3D(...arguments)}catch(D){Ge("WebGLState:",D)}}function j(D){return m[D]!==void 0?m[D]:i.getParameter(D)}function ee(D,K){m[D]!==K&&(i.pixelStorei(D,K),m[D]=K)}function ge(D){N.equals(D)===!1&&(i.scissor(D.x,D.y,D.z,D.w),N.copy(D))}function ne(D){Y.equals(D)===!1&&(i.viewport(D.x,D.y,D.z,D.w),Y.copy(D))}function J(D,K){let he=c.get(K);he===void 0&&(he=new WeakMap,c.set(K,he));let ve=he.get(D);ve===void 0&&(ve=i.getUniformBlockIndex(K,D.name),i.uniformBlockBinding(K,ve,ve),he.set(D,ve))}function _e(D,K,he){let Me=c.get(K).get(D);a[Me]!==he&&(i.bindBufferBase(i.UNIFORM_BUFFER,Me,he),a[Me]=he)}function Ie(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},m={},re=null,Ee={},h={},a={},x=new WeakMap,_=[],S=null,d=!1,f=null,M=null,I=null,v=null,C=null,w=null,p=null,b=new ht(0,0,0),L=0,A=!1,U=null,O=null,F=null,X=null,te=null,N.set(0,0,i.canvas.width,i.canvas.height),Y.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),l.reset()}return{buffers:{color:r,depth:o,stencil:l},enable:fe,disable:Te,bindFramebuffer:ke,getBoundFramebuffer:Ue,drawBuffers:T,useProgram:Ve,setBlending:Je,setMaterial:At,setFlipSided:nt,setCullFace:it,setLineWidth:Be,setPolygonOffset:Ft,setScissorTest:Qt,activeTexture:Vt,bindTexture:z,unbindTexture:kt,compressedTexImage2D:ot,compressedTexImage3D:St,texImage2D:V,texImage3D:k,pixelStorei:ee,getParameter:j,updateUBOMapping:J,uniformBlockBinding:_e,texStorage2D:E,texStorage3D:y,texSubImage2D:W,texSubImage3D:be,compressedTexSubImage2D:pe,compressedTexSubImage3D:ue,scissor:ge,viewport:ne,reset:Ie}}function Jx(i,e,t,n,s,r,o){let l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,a=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ct,u=new WeakMap,m=new Set,h,x=new WeakMap,_=new Set,S=new FinalizationRegistry(E=>_.delete(E)),d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(E,y){return d?new OffscreenCanvas(E,y):sr("canvas")}function M(E,y,V){let k=1,j=ue(E);if((j.width>V||j.height>V)&&(k=V/Math.max(j.width,j.height)),k<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let ee=Math.floor(k*j.width),ge=Math.floor(k*j.height);h===void 0&&(h=f(ee,ge));let ne=y?f(ee,ge):h;return ne.width=ee,ne.height=ge,ne.getContext("2d").drawImage(E,0,0,ee,ge),We("WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+ee+"x"+ge+")."),ne}else return"data"in E&&We("WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),E;return E}function I(E){return E.type===Ln&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:E.generateMipmaps}function v(E){i.generateMipmap(E)}function C(E){return E.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?i.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(E,y,V,k,j,ee=!1){if(E!==null){if(i[E]!==void 0)return i[E];We("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let ge;k&&(ge=e.get("EXT_texture_norm16"),ge||We("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ne=y;if(y===i.RED&&(V===i.FLOAT&&(ne=i.R32F),V===i.HALF_FLOAT&&(ne=i.R16F),V===i.UNSIGNED_BYTE&&(ne=i.R8),V===i.UNSIGNED_SHORT&&ge&&(ne=ge.R16_EXT),V===i.SHORT&&ge&&(ne=ge.R16_SNORM_EXT)),y===i.RED_INTEGER&&(V===i.UNSIGNED_BYTE&&(ne=i.R8UI),V===i.UNSIGNED_SHORT&&(ne=i.R16UI),V===i.UNSIGNED_INT&&(ne=i.R32UI),V===i.BYTE&&(ne=i.R8I),V===i.SHORT&&(ne=i.R16I),V===i.INT&&(ne=i.R32I)),y===i.RG&&(V===i.FLOAT&&(ne=i.RG32F),V===i.HALF_FLOAT&&(ne=i.RG16F),V===i.UNSIGNED_BYTE&&(ne=i.RG8),V===i.UNSIGNED_SHORT&&ge&&(ne=ge.RG16_EXT),V===i.SHORT&&ge&&(ne=ge.RG16_SNORM_EXT)),y===i.RG_INTEGER&&(V===i.UNSIGNED_BYTE&&(ne=i.RG8UI),V===i.UNSIGNED_SHORT&&(ne=i.RG16UI),V===i.UNSIGNED_INT&&(ne=i.RG32UI),V===i.BYTE&&(ne=i.RG8I),V===i.SHORT&&(ne=i.RG16I),V===i.INT&&(ne=i.RG32I)),y===i.RGB_INTEGER&&(V===i.UNSIGNED_BYTE&&(ne=i.RGB8UI),V===i.UNSIGNED_SHORT&&(ne=i.RGB16UI),V===i.UNSIGNED_INT&&(ne=i.RGB32UI),V===i.BYTE&&(ne=i.RGB8I),V===i.SHORT&&(ne=i.RGB16I),V===i.INT&&(ne=i.RGB32I)),y===i.RGBA_INTEGER&&(V===i.UNSIGNED_BYTE&&(ne=i.RGBA8UI),V===i.UNSIGNED_SHORT&&(ne=i.RGBA16UI),V===i.UNSIGNED_INT&&(ne=i.RGBA32UI),V===i.BYTE&&(ne=i.RGBA8I),V===i.SHORT&&(ne=i.RGBA16I),V===i.INT&&(ne=i.RGBA32I)),y===i.RGB&&(V===i.UNSIGNED_SHORT&&ge&&(ne=ge.RGB16_EXT),V===i.SHORT&&ge&&(ne=ge.RGB16_SNORM_EXT),V===i.UNSIGNED_INT_5_9_9_9_REV&&(ne=i.RGB9_E5),V===i.UNSIGNED_INT_10F_11F_11F_REV&&(ne=i.R11F_G11F_B10F)),y===i.RGBA){let J=ee?Vr:st.getTransfer(j);V===i.FLOAT&&(ne=i.RGBA32F),V===i.HALF_FLOAT&&(ne=i.RGBA16F),V===i.UNSIGNED_BYTE&&(ne=J===yt?i.SRGB8_ALPHA8:i.RGBA8),V===i.UNSIGNED_SHORT&&ge&&(ne=ge.RGBA16_EXT),V===i.SHORT&&ge&&(ne=ge.RGBA16_SNORM_EXT),V===i.UNSIGNED_SHORT_4_4_4_4&&(ne=i.RGBA4),V===i.UNSIGNED_SHORT_5_5_5_1&&(ne=i.RGB5_A1)}return(ne===i.R16F||ne===i.R32F||ne===i.RG16F||ne===i.RG32F||ne===i.RGBA16F||ne===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ne}function p(E,y){let V;return E?y===null||y===Kn||y===ws?V=i.DEPTH24_STENCIL8:y===Ln?V=i.DEPTH32F_STENCIL8:y===pr&&(V=i.DEPTH24_STENCIL8,We("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===Kn||y===ws?V=i.DEPTH_COMPONENT24:y===Ln?V=i.DEPTH_COMPONENT32F:y===pr&&(V=i.DEPTH_COMPONENT16),V}function b(E,y){return I(E)===!0||E.isFramebufferTexture&&E.minFilter!==Rt&&E.minFilter!==qt?Math.log2(Math.max(y.width,y.height))+1:E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?y.mipmaps.length:1}function L(E){let y=new WeakRef(E);n.get(E).__ref=y,_.add(y),S.register(E,y,y)}function A(E){let y=n.get(E).__ref;y!==void 0&&(_.delete(y),S.unregister(y))}function U(E){F(E.target)}function O(E){X(E.target)}function F(E){E.removeEventListener("dispose",U),A(E),ie(E),E.isVideoTexture&&u.delete(E),E.isHTMLTexture&&m.delete(E)}function X(E){E.removeEventListener("dispose",O),A(E),ce(E)}function te(){for(let E of _){let y=E.deref();y!==void 0&&(y.isRenderTarget===!0?X(y):F(y))}_.clear(),m.clear()}function ie(E){let y=n.get(E);if(y.__webglInit===void 0)return;let V=E.source,k=x.get(V);if(k){let j=k[y.__cacheKey];j.usedTimes--,j.usedTimes===0&&q(E),Object.keys(k).length===0&&x.delete(V)}n.remove(E)}function q(E){let y=n.get(E);i.deleteTexture(y.__webglTexture);let V=E.source,k=x.get(V);delete k[y.__cacheKey],o.memory.textures--}function ce(E){let y=n.get(E);y.__depthDisposeCallback&&y.__depthDisposeCallback();let V=E.depthTexture;if(V&&V.renderTarget===E&&F(V),E.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(y.__webglFramebuffer[j]))for(let ee=0;ee<y.__webglFramebuffer[j].length;ee++)i.deleteFramebuffer(y.__webglFramebuffer[j][ee]);else i.deleteFramebuffer(y.__webglFramebuffer[j]);y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer[j])}else{if(Array.isArray(y.__webglFramebuffer))for(let j=0;j<y.__webglFramebuffer.length;j++)i.deleteFramebuffer(y.__webglFramebuffer[j]);else i.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&i.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let j=0;j<y.__webglColorRenderbuffer.length;j++)y.__webglColorRenderbuffer[j]&&i.deleteRenderbuffer(y.__webglColorRenderbuffer[j]);y.__webglDepthRenderbuffer&&i.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let k=E.textures;for(let j=0,ee=k.length;j<ee;j++){let ge=n.get(k[j]);ge.__webglTexture&&(i.deleteTexture(ge.__webglTexture),o.memory.textures--),n.remove(k[j])}n.remove(E)}let se=0;function re(){se=0}function Ee(){return se}function Pe(E){se=E}function ae(){let E=se;return E>=s.maxTextures&&We("WebGLTextures: Trying to use "+(E+1)+" texture units while this GPU supports only "+s.maxTextures),se+=1,E}function N(E){let y=[];return y.push(E.wrapS),y.push(E.wrapT),y.push(E.wrapR||0),y.push(E.magFilter),y.push(E.minFilter),y.push(E.anisotropy),y.push(E.internalFormat),y.push(E.format),y.push(E.type),y.push(E.generateMipmaps),y.push(E.mipmapsAutoUpdate),y.push(E.premultiplyAlpha),y.push(E.flipY),y.push(E.unpackAlignment),y.push(E.colorSpace),y.join()}function Y(E,y){let V=n.get(E);if(E.isVideoTexture&&be(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&V.__version!==E.version){let k=E.image;if(k===null)We("WebGLRenderer: Texture marked for update but no image data found.");else if(k.complete===!1)We("WebGLRenderer: Texture marked for update but image is incomplete");else{Je(V,E,y);return}}else E.isExternalTexture&&(V.__webglTexture=E.sourceTexture?E.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,V.__webglTexture,i.TEXTURE0+y)}function $(E,y){let V=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&V.__version!==E.version){Je(V,E,y);return}else E.isExternalTexture&&(V.__webglTexture=E.sourceTexture?E.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,V.__webglTexture,i.TEXTURE0+y)}function me(E,y){let V=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&V.__version!==E.version){Je(V,E,y);return}t.bindTexture(i.TEXTURE_3D,V.__webglTexture,i.TEXTURE0+y)}function fe(E,y){let V=n.get(E);if(E.version>0&&V.__version!==E.version){At(V,E,y);return}t.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture,i.TEXTURE0+y)}let Te={[fs]:i.REPEAT,[si]:i.CLAMP_TO_EDGE,[ga]:i.MIRRORED_REPEAT},ke={[Rt]:i.NEAREST,[Va]:i.NEAREST_MIPMAP_NEAREST,[Gc]:i.NEAREST_MIPMAP_LINEAR,[qt]:i.LINEAR,[Vu]:i.LINEAR_MIPMAP_NEAREST,[fi]:i.LINEAR_MIPMAP_LINEAR},Ue={[qu]:i.NEVER,[jc]:i.ALWAYS,[Yu]:i.LESS,[Kc]:i.LEQUAL,[Zu]:i.EQUAL,[Qc]:i.GEQUAL,[Ju]:i.GREATER,[$u]:i.NOTEQUAL};function T(E,y){let V=y.magFilter,k=y.minFilter;if(y.type===Ln&&y.format!==oi&&y.format!==pi&&e.has("OES_texture_float_linear")===!1&&((V!==Rt||k!==Rt&&k!==Va)&&ri("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),V=Rt,k=k!==Rt&&k!==qt&&y.mipmaps.length>0?Va:Rt),i.texParameteri(E,i.TEXTURE_WRAP_S,Te[y.wrapS]),i.texParameteri(E,i.TEXTURE_WRAP_T,Te[y.wrapT]),(E===i.TEXTURE_3D||E===i.TEXTURE_2D_ARRAY)&&i.texParameteri(E,i.TEXTURE_WRAP_R,Te[y.wrapR]),i.texParameteri(E,i.TEXTURE_MAG_FILTER,ke[V]),i.texParameteri(E,i.TEXTURE_MIN_FILTER,ke[k]),y.compareFunction&&(i.texParameteri(E,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(E,i.TEXTURE_COMPARE_FUNC,Ue[y.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===Rt||y.minFilter!==Gc&&y.minFilter!==fi||y.type===Ln&&e.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){let j=e.get("EXT_texture_filter_anisotropic");i.texParameterf(E,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function Ve(E,y){let V=!1;E.__webglInit===void 0&&(E.__webglInit=!0,y.addEventListener("dispose",U),L(y));let k=y.source,j=x.get(k);j===void 0&&(j={},x.set(k,j));let ee=N(y);if(ee!==E.__cacheKey){j[ee]===void 0&&(j[ee]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,V=!0),j[ee].usedTimes++;let ge=j[E.__cacheKey];ge!==void 0&&(j[E.__cacheKey].usedTimes--,ge.usedTimes===0&&q(y)),E.__cacheKey=ee,E.__webglTexture=j[ee].texture}return V}function He(E,y,V){return Math.floor(Math.floor(E/V)/y)}function tt(E,y,V,k){let ee=E.updateRanges;if(ee.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,y.width,y.height,V,k,y.data);else{ee.sort((Ie,D)=>Ie.start-D.start);let ge=0;for(let Ie=1;Ie<ee.length;Ie++){let D=ee[ge],K=ee[Ie],he=D.start+D.count,ve=He(K.start,y.width,4),Me=He(D.start,y.width,4);K.start<=he+1&&ve===Me&&He(K.start+K.count-1,y.width,4)===ve?D.count=Math.max(D.count,K.start+K.count-D.start):(++ge,ee[ge]=K)}ee.length=ge+1;let ne=t.getParameter(i.UNPACK_ROW_LENGTH),J=t.getParameter(i.UNPACK_SKIP_PIXELS),_e=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,y.width);for(let Ie=0,D=ee.length;Ie<D;Ie++){let K=ee[Ie],he=Math.floor(K.start/4),ve=Math.ceil(K.count/4),Me=he%y.width,de=Math.floor(he/y.width),Ne=ve,oe=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Me),t.pixelStorei(i.UNPACK_SKIP_ROWS,de),t.texSubImage2D(i.TEXTURE_2D,0,Me,de,Ne,oe,V,k,y.data)}E.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,ne),t.pixelStorei(i.UNPACK_SKIP_PIXELS,J),t.pixelStorei(i.UNPACK_SKIP_ROWS,_e)}}function Je(E,y,V){let k=i.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(k=i.TEXTURE_2D_ARRAY),y.isData3DTexture&&(k=i.TEXTURE_3D);let j=Ve(E,y),ee=y.source;t.bindTexture(k,E.__webglTexture,i.TEXTURE0+V);let ge=n.get(ee);if(ee.version!==ge.__version||j===!0){if(t.activeTexture(i.TEXTURE0+V),(typeof ImageBitmap<"u"&&y.image instanceof ImageBitmap)===!1){let oe=st.getPrimaries(st.workingColorSpace),ze=y.colorSpace===Di?null:st.getPrimaries(y.colorSpace),Se=y.colorSpace===Di||oe===ze?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Se)}t.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment);let J=M(y.image,!1,s.maxTextureSize);J=pe(y,J);let _e=r.convert(y.format,y.colorSpace),Ie=r.convert(y.type),D=w(y.internalFormat,_e,Ie,y.normalized,y.colorSpace,y.isVideoTexture);T(k,y);let K,he=y.mipmaps,ve=y.isVideoTexture!==!0,Me=ge.__version===void 0||j===!0,de=ee.dataReady,Ne=b(y,J);if(y.isDepthTexture)D=p(y.format===pi,y.type),Me&&(ve?t.texStorage2D(i.TEXTURE_2D,1,D,J.width,J.height):t.texImage2D(i.TEXTURE_2D,0,D,J.width,J.height,0,_e,Ie,null));else if(y.isDataTexture)if(he.length>0){ve&&Me&&t.texStorage2D(i.TEXTURE_2D,Ne,D,he[0].width,he[0].height);for(let oe=0,ze=he.length;oe<ze;oe++)K=he[oe],ve?de&&t.texSubImage2D(i.TEXTURE_2D,oe,0,0,K.width,K.height,_e,Ie,K.data):t.texImage2D(i.TEXTURE_2D,oe,D,K.width,K.height,0,_e,Ie,K.data);y.generateMipmaps=!1}else ve?(Me&&t.texStorage2D(i.TEXTURE_2D,Ne,D,J.width,J.height),de&&tt(y,J,_e,Ie)):t.texImage2D(i.TEXTURE_2D,0,D,J.width,J.height,0,_e,Ie,J.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){ve&&Me&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ne,D,he[0].width,he[0].height,J.depth);for(let oe=0,ze=he.length;oe<ze;oe++)if(K=he[oe],y.format!==Sn)if(_e!==null)if(ve){if(de)if(y.layerUpdates.size>0){let Se=ah(K.width,K.height,y.format,y.type);for(let Ce of y.layerUpdates){let $e=K.data.subarray(Ce*Se/K.data.BYTES_PER_ELEMENT,(Ce+1)*Se/K.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,oe,0,0,Ce,K.width,K.height,1,_e,$e)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,oe,0,0,0,K.width,K.height,J.depth,_e,K.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,oe,D,K.width,K.height,J.depth,0,K.data,0,0);else We("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ve?de&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,oe,0,0,0,K.width,K.height,J.depth,_e,Ie,K.data):t.texImage3D(i.TEXTURE_2D_ARRAY,oe,D,K.width,K.height,J.depth,0,_e,Ie,K.data);y.layerUpdates.size>0&&y.clearLayerUpdates()}else{ve&&Me&&t.texStorage2D(i.TEXTURE_2D,Ne,D,he[0].width,he[0].height);for(let oe=0,ze=he.length;oe<ze;oe++)K=he[oe],y.format!==Sn?_e!==null?ve?de&&t.compressedTexSubImage2D(i.TEXTURE_2D,oe,0,0,K.width,K.height,_e,K.data):t.compressedTexImage2D(i.TEXTURE_2D,oe,D,K.width,K.height,0,K.data):We("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ve?de&&t.texSubImage2D(i.TEXTURE_2D,oe,0,0,K.width,K.height,_e,Ie,K.data):t.texImage2D(i.TEXTURE_2D,oe,D,K.width,K.height,0,_e,Ie,K.data)}else if(y.isDataArrayTexture)if(ve){if(Me&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ne,D,J.width,J.height,J.depth),de)if(y.layerUpdates.size>0){let oe=ah(J.width,J.height,y.format,y.type);for(let ze of y.layerUpdates){let Se=J.data.subarray(ze*oe/J.data.BYTES_PER_ELEMENT,(ze+1)*oe/J.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ze,J.width,J.height,1,_e,Ie,Se)}y.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,_e,Ie,J.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,D,J.width,J.height,J.depth,0,_e,Ie,J.data);else if(y.isData3DTexture)ve?(Me&&t.texStorage3D(i.TEXTURE_3D,Ne,D,J.width,J.height,J.depth),de&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,_e,Ie,J.data)):t.texImage3D(i.TEXTURE_3D,0,D,J.width,J.height,J.depth,0,_e,Ie,J.data);else if(y.isFramebufferTexture){if(Me)if(ve)t.texStorage2D(i.TEXTURE_2D,Ne,D,J.width,J.height);else{let oe=J.width,ze=J.height;for(let Se=0;Se<Ne;Se++)t.texImage2D(i.TEXTURE_2D,Se,D,oe,ze,0,_e,Ie,null),oe>>=1,ze>>=1}}else if(y.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let oe=i.canvas;if(oe.getAttribute("content")!=="drawable"&&oe.setAttribute("content","drawable"),J.hasAttribute("drawable")||J.setAttribute("drawable",""),J.parentNode!==oe){oe.appendChild(J),m.add(y),oe.onpaint=$e=>{let Ot=$e.changedElements;for(let wn of m)Ot.includes(wn.image)&&(wn.needsUpdate=!0)},oe.requestPaint();return}let ze;try{ze=oe.getElementImageDefaultSize(J)}catch($e){if($e.name!=="InvalidStateError")throw $e;oe.requestPaint();return}let Se=Math.ceil(ze.width),Ce=Math.ceil(ze.height);if(Se===0||Ce===0)return;(Me||E.__width!==Se||E.__height!==Ce)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Se,Ce,0,i.RGBA,i.UNSIGNED_BYTE,null),E.__width=Se,E.__height=Ce),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,J,{width:Se,height:Ce}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(he.length>0){if(ve&&Me){let oe=ue(he[0]);t.texStorage2D(i.TEXTURE_2D,Ne,D,oe.width,oe.height)}for(let oe=0,ze=he.length;oe<ze;oe++)K=he[oe],ve?de&&t.texSubImage2D(i.TEXTURE_2D,oe,0,0,_e,Ie,K):t.texImage2D(i.TEXTURE_2D,oe,D,_e,Ie,K);y.generateMipmaps=!1}else if(ve){if(Me){let oe=ue(J);t.texStorage2D(i.TEXTURE_2D,Ne,D,oe.width,oe.height)}de&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,_e,Ie,J)}else t.texImage2D(i.TEXTURE_2D,0,D,_e,Ie,J);I(y)&&y.mipmapsAutoUpdate===!0&&v(k),ge.__version=ee.version,y.onUpdate&&y.onUpdate(y)}E.__version=y.version}function At(E,y,V){if(y.image.length!==6)return;let k=Ve(E,y),j=y.source;t.bindTexture(i.TEXTURE_CUBE_MAP,E.__webglTexture,i.TEXTURE0+V);let ee=n.get(j);if(j.version!==ee.__version||k===!0){t.activeTexture(i.TEXTURE0+V);let ge=st.getPrimaries(st.workingColorSpace),ne=y.colorSpace===Di?null:st.getPrimaries(y.colorSpace),J=y.colorSpace===Di||ge===ne?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,J);let _e=y.isCompressedTexture||y.image[0].isCompressedTexture,Ie=y.image[0]&&y.image[0].isDataTexture,D=[];for(let Ce=0;Ce<6;Ce++)!_e&&!Ie?D[Ce]=M(y.image[Ce],!0,s.maxCubemapSize):D[Ce]=Ie?y.image[Ce].image:y.image[Ce],D[Ce]=pe(y,D[Ce]);let K=D[0],he=r.convert(y.format,y.colorSpace),ve=r.convert(y.type),Me=w(y.internalFormat,he,ve,y.normalized,y.colorSpace),de=y.isVideoTexture!==!0,Ne=ee.__version===void 0||k===!0,oe=j.dataReady,ze=b(y,K);T(i.TEXTURE_CUBE_MAP,y);let Se;if(y.isDepthTexture){if(Me=p(y.format===pi,y.type),Ne)if(de)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Me,K.width,K.height);else for(let Ce=0;Ce<6;Ce++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,Me,K.width,K.height,0,he,ve,null)}else if(_e){de&&Ne&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ze,Me,K.width,K.height);for(let Ce=0;Ce<6;Ce++){Se=D[Ce].mipmaps;for(let $e=0;$e<Se.length;$e++){let Ot=Se[$e];y.format!==Sn?he!==null?de?oe&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,$e,0,0,Ot.width,Ot.height,he,Ot.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,$e,Me,Ot.width,Ot.height,0,Ot.data):We("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):de?oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,$e,0,0,Ot.width,Ot.height,he,ve,Ot.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,$e,Me,Ot.width,Ot.height,0,he,ve,Ot.data)}}}else{if(Se=y.mipmaps,de&&Ne){Se.length>0&&ze++;let Ce=ue(D[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ze,Me,Ce.width,Ce.height)}for(let Ce=0;Ce<6;Ce++)if(Ie){de?oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,0,0,D[Ce].width,D[Ce].height,he,ve,D[Ce].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,Me,D[Ce].width,D[Ce].height,0,he,ve,D[Ce].data);for(let $e=0;$e<Se.length;$e++){let wn=Se[$e].image[Ce].image;de?oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,$e+1,0,0,wn.width,wn.height,he,ve,wn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,$e+1,Me,wn.width,wn.height,0,he,ve,wn.data)}}else{de?oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,0,0,he,ve,D[Ce]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,Me,he,ve,D[Ce]);for(let $e=0;$e<Se.length;$e++){let Ot=Se[$e];de?oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,$e+1,0,0,he,ve,Ot.image[Ce]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,$e+1,Me,he,ve,Ot.image[Ce])}}}I(y)&&y.mipmapsAutoUpdate===!0&&v(i.TEXTURE_CUBE_MAP),ee.__version=j.version,y.onUpdate&&y.onUpdate(y)}E.__version=y.version}function nt(E,y,V,k,j,ee){let ge=r.convert(V.format,V.colorSpace),ne=r.convert(V.type),J=w(V.internalFormat,ge,ne,V.normalized,V.colorSpace),_e=n.get(y),Ie=n.get(V);if(Ie.__renderTarget=y,!_e.__hasExternalTextures){let D=Math.max(1,y.width>>ee),K=Math.max(1,y.height>>ee);j===i.TEXTURE_3D||j===i.TEXTURE_2D_ARRAY?t.texImage3D(j,ee,J,D,K,y.depth,0,ge,ne,null):t.texImage2D(j,ee,J,D,K,0,ge,ne,null)}t.bindFramebuffer(i.FRAMEBUFFER,E),W(y)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,k,j,Ie.__webglTexture,0,St(y)):(j===i.TEXTURE_2D||j>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,k,j,Ie.__webglTexture,ee),t.bindFramebuffer(i.FRAMEBUFFER,null)}function it(E,y,V){if(i.bindRenderbuffer(i.RENDERBUFFER,E),y.depthBuffer){let k=y.depthTexture,j=k&&k.isDepthTexture?k.type:null,ee=p(y.stencilBuffer,j),ge=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;W(y)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,St(y),ee,y.width,y.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,St(y),ee,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,ee,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ge,i.RENDERBUFFER,E)}else{let k=y.textures;for(let j=0;j<k.length;j++){let ee=k[j],ge=r.convert(ee.format,ee.colorSpace),ne=r.convert(ee.type),J=w(ee.internalFormat,ge,ne,ee.normalized,ee.colorSpace);W(y)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,St(y),J,y.width,y.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,St(y),J,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,J,y.width,y.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Be(E,y,V){let k=y.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,E),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let j=n.get(y.depthTexture);j.__renderTarget=y;let ee=k?y.depthTexture.image[0]:y.depthTexture.image;(!j.__webglTexture||ee.width!==y.width||ee.height!==y.height)&&(ee.width=y.width,ee.height=y.height,y.depthTexture.needsUpdate=!0),k?fe(y.depthTexture,0):Y(y.depthTexture,0);let ge=j.__webglTexture,ne=St(y),J=k?i.TEXTURE_CUBE_MAP_POSITIVE_X+V:i.TEXTURE_2D,_e=y.depthTexture.format===pi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(y.depthTexture.format===oi)W(y)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,_e,J,ge,0,ne):i.framebufferTexture2D(i.FRAMEBUFFER,_e,J,ge,0);else if(y.depthTexture.format===pi)W(y)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,_e,J,ge,0,ne):i.framebufferTexture2D(i.FRAMEBUFFER,_e,J,ge,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ft(E){let y=n.get(E),V=E.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==E.depthTexture){let k=E.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),k){let j=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,k.removeEventListener("dispose",j)};k.addEventListener("dispose",j),y.__depthDisposeCallback=j}y.__boundDepthTexture=k}if(E.depthTexture&&!y.__autoAllocateDepthBuffer)if(V)for(let k=0;k<6;k++)Be(y.__webglFramebuffer[k],E,k);else E.texture.mipmaps.length>0?Be(y.__webglFramebuffer[0],E,0):Be(y.__webglFramebuffer,E,0);else if(V){y.__webglDepthbuffer=[];for(let k=0;k<6;k++)if(t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[k]),y.__webglDepthbuffer[k]===void 0)y.__webglDepthbuffer[k]=i.createRenderbuffer(),it(y.__webglDepthbuffer[k],E,!1);else{let j=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ee=y.__webglDepthbuffer[k];i.bindRenderbuffer(i.RENDERBUFFER,ee),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,ee)}}else if(E.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=i.createRenderbuffer(),it(y.__webglDepthbuffer,E,!1);else{let j=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ee=y.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ee),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,ee)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Qt(E,y,V){let k=n.get(E);y!==void 0&&nt(k.__webglFramebuffer,E,E.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),V!==void 0&&Ft(E)}function Vt(E){let y=E.texture,V=n.get(E),k=n.get(y);E.addEventListener("dispose",O),L(E);let j=E.textures,ee=E.isWebGLCubeRenderTarget===!0,ge=j.length>1;if(ge||(k.__webglTexture===void 0&&(k.__webglTexture=i.createTexture()),k.__version=y.version,o.memory.textures++),ee){V.__webglFramebuffer=[];for(let ne=0;ne<6;ne++)if(y.mipmaps.length>0){V.__webglFramebuffer[ne]=[];for(let J=0;J<y.mipmaps.length;J++)V.__webglFramebuffer[ne][J]=i.createFramebuffer()}else V.__webglFramebuffer[ne]=i.createFramebuffer()}else{if(y.mipmaps.length>0){V.__webglFramebuffer=[];for(let ne=0;ne<y.mipmaps.length;ne++)V.__webglFramebuffer[ne]=i.createFramebuffer()}else V.__webglFramebuffer=i.createFramebuffer();if(ge)for(let ne=0,J=j.length;ne<J;ne++){let _e=n.get(j[ne]);_e.__webglTexture===void 0&&(_e.__webglTexture=i.createTexture(),o.memory.textures++)}if(E.samples>0&&W(E)===!1){V.__webglMultisampledFramebuffer=i.createFramebuffer(),V.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let ne=0;ne<j.length;ne++){let J=j[ne];V.__webglColorRenderbuffer[ne]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,V.__webglColorRenderbuffer[ne]);let _e=r.convert(J.format,J.colorSpace),Ie=r.convert(J.type),D=w(J.internalFormat,_e,Ie,J.normalized,J.colorSpace,E.isXRRenderTarget===!0),K=St(E);i.renderbufferStorageMultisample(i.RENDERBUFFER,K,D,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ne,i.RENDERBUFFER,V.__webglColorRenderbuffer[ne])}i.bindRenderbuffer(i.RENDERBUFFER,null),E.depthBuffer&&(V.__webglDepthRenderbuffer=i.createRenderbuffer(),it(V.__webglDepthRenderbuffer,E,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ee){t.bindTexture(i.TEXTURE_CUBE_MAP,k.__webglTexture),T(i.TEXTURE_CUBE_MAP,y);for(let ne=0;ne<6;ne++)if(y.mipmaps.length>0)for(let J=0;J<y.mipmaps.length;J++)nt(V.__webglFramebuffer[ne][J],E,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,J);else nt(V.__webglFramebuffer[ne],E,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0);I(y)?v(i.TEXTURE_CUBE_MAP):y.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),t.unbindTexture()}else if(ge){for(let ne=0,J=j.length;ne<J;ne++){let _e=j[ne],Ie=n.get(_e),D=i.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(D=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(D,Ie.__webglTexture),T(D,_e),nt(V.__webglFramebuffer,E,_e,i.COLOR_ATTACHMENT0+ne,D,0),I(_e)&&v(D)}t.unbindTexture()}else{let ne=i.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(ne=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ne,k.__webglTexture),T(ne,y),y.mipmaps.length>0)for(let J=0;J<y.mipmaps.length;J++)nt(V.__webglFramebuffer[J],E,y,i.COLOR_ATTACHMENT0,ne,J);else nt(V.__webglFramebuffer,E,y,i.COLOR_ATTACHMENT0,ne,0);I(y)?v(ne):y.mipmaps.length>0&&i.texParameteri(ne,i.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),t.unbindTexture()}E.depthBuffer&&Ft(E)}function z(E){let y=E.textures;for(let V=0,k=y.length;V<k;V++){let j=y[V];if(I(j)&&j.mipmapsAutoUpdate===!0){let ee=C(E),ge=n.get(j).__webglTexture;t.bindTexture(ee,ge),v(ee),t.unbindTexture()}}}let kt=[];function ot(E){if(E.samples>0){if(W(E)===!1){let y=E.textures,V=E.width,k=E.height,j=i.COLOR_BUFFER_BIT,ee=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ge=n.get(E),ne=y.length>1;if(ne)for(let _e=0;_e<y.length;_e++)t.bindFramebuffer(i.FRAMEBUFFER,ge.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+_e,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ge.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+_e,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ge.__webglMultisampledFramebuffer),E.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ge.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ge.__webglFramebuffer);for(let _e=0;_e<y.length;_e++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(j|=i.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(j|=i.STENCIL_BUFFER_BIT)),ne){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ge.__webglColorRenderbuffer[_e]);let Ie=n.get(y[_e]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ie,0)}i.blitFramebuffer(0,0,V,k,0,0,V,k,j,i.NEAREST),a===!0&&(kt.length=0,kt.push(i.COLOR_ATTACHMENT0+_e),E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&kt.push(ee),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,kt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ne)for(let _e=0;_e<y.length;_e++){t.bindFramebuffer(i.FRAMEBUFFER,ge.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+_e,i.RENDERBUFFER,ge.__webglColorRenderbuffer[_e]);let Ie=n.get(y[_e]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ge.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+_e,i.TEXTURE_2D,Ie,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ge.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&a){let y=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[y])}}}function St(E){return Math.min(s.maxSamples,E.samples)}function W(E){let y=n.get(E);return E.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function be(E){let y=o.render.frame;u.get(E)!==y&&(u.set(E,y),E.update())}function pe(E,y){let V=E.colorSpace,k=E.format,j=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||V!==ps&&V!==Di&&(st.getTransfer(V)===yt?(k!==Sn||j!==Pn)&&We("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ge("WebGLTextures: Unsupported texture color space:",V)),y}function ue(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(c.width=E.displayWidth,c.height=E.displayHeight):(c.width=E.width,c.height=E.height),c}this.allocateTextureUnit=ae,this.resetTextureUnits=re,this.getTextureUnits=Ee,this.setTextureUnits=Pe,this.setTexture2D=Y,this.setTexture2DArray=$,this.setTexture3D=me,this.setTextureCube=fe,this.rebindTextures=Qt,this.setupRenderTarget=Vt,this.updateRenderTargetMipmap=z,this.updateMultisampleRenderTarget=ot,this.setupDepthRenderbuffer=Ft,this.setupFrameBufferTexture=nt,this.useMultisampledRTT=W,this.dispose=te}function $x(i,e){function t(n,s=Di){let r,o=st.getTransfer(s);if(n===Pn)return i.UNSIGNED_BYTE;if(n===Wa)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Xa)return i.UNSIGNED_SHORT_5_5_5_1;if(n===qc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Yc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Wc)return i.BYTE;if(n===Xc)return i.SHORT;if(n===pr)return i.UNSIGNED_SHORT;if(n===Ga)return i.INT;if(n===Kn)return i.UNSIGNED_INT;if(n===Ln)return i.FLOAT;if(n===Qn)return i.HALF_FLOAT;if(n===Zc)return i.ALPHA;if(n===Jc)return i.RGB;if(n===Sn)return i.RGBA;if(n===oi)return i.DEPTH_COMPONENT;if(n===pi)return i.DEPTH_STENCIL;if(n===qa)return i.RED;if(n===Ya)return i.RED_INTEGER;if(n===ji)return i.RG;if(n===Za)return i.RG_INTEGER;if(n===Ja)return i.RGBA_INTEGER;if(n===co||n===ho||n===uo||n===fo)if(o===yt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===co)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ho)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===uo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===fo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===co)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ho)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===uo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===fo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===$a||n===Ka||n===Qa||n===ja)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===$a)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ka)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Qa)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ja)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===el||n===tl||n===nl||n===il||n===sl||n===po||n===rl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===el||n===tl)return o===yt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===nl)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===il)return r.COMPRESSED_R11_EAC;if(n===sl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===po)return r.COMPRESSED_RG11_EAC;if(n===rl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===ol||n===al||n===ll||n===cl||n===hl||n===ul||n===dl||n===fl||n===pl||n===ml||n===gl||n===xl||n===_l||n===vl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ol)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===al)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ll)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===cl)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===hl)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ul)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===dl)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===fl)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===pl)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ml)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===gl)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===xl)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===_l)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===vl)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===yl||n===Sl||n===Ml)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===yl)return o===yt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Sl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ml)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===bl||n===wl||n===mo||n===El)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===bl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===wl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===mo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===El)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ws?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Kx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Qx=`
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

}`,Mh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Kr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Dt({vertexShader:Kx,fragmentShader:Qx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ze(new sn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},bh=class extends ai{constructor(e,t){super();let n=this,s=null,r=1,o=null,l="local-floor",a=1,c=null,u=null,m=null,h=null,x=null,_=null,S=typeof XRWebGLBinding<"u",d=new Mh,f={},M=t.getContextAttributes(),I=null,v=null,C=[],w=[],p=new ct,b=null,L=null,A=new rn;A.viewport=new Pt;let U=new rn;U.viewport=new Pt;let O=[A,U],F=new za,X=null,te=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(N){let Y=C[N];return Y===void 0&&(Y=new ar,C[N]=Y),Y.getTargetRaySpace()},this.getControllerGrip=function(N){let Y=C[N];return Y===void 0&&(Y=new ar,C[N]=Y),Y.getGripSpace()},this.getHand=function(N){let Y=C[N];return Y===void 0&&(Y=new ar,C[N]=Y),Y.getHandSpace()};function ie(N){let Y=w.indexOf(N.inputSource);if(Y===-1)return;let $=C[Y];$!==void 0&&($.update(N.inputSource,N.frame,c||o),$.dispatchEvent({type:N.type,data:N.inputSource}))}function q(){s.removeEventListener("select",ie),s.removeEventListener("selectstart",ie),s.removeEventListener("selectend",ie),s.removeEventListener("squeeze",ie),s.removeEventListener("squeezestart",ie),s.removeEventListener("squeezeend",ie),s.removeEventListener("end",q),s.removeEventListener("inputsourceschange",ce);for(let N=0;N<C.length;N++){let Y=w[N];Y!==null&&(w[N]=null,C[N].disconnect(Y))}X=null,te=null,d.reset();for(let N in f)delete f[N];if(e.setRenderTarget(I),x=null,h=null,m=null,s=null,v=null,ae.stop(),n.isPresenting=!1,e.setPixelRatio(b),e.setSize(p.width,p.height,!1),L!==null){let N=L.camera;N.fov=L.fov,N.zoom=L.zoom,N.updateProjectionMatrix(),L=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(N){r=N,n.isPresenting===!0&&We("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(N){l=N,n.isPresenting===!0&&We("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(N){c=N},this.getBaseLayer=function(){return h!==null?h:x},this.getBinding=function(){return m===null&&S&&(m=new XRWebGLBinding(s,t)),m},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(N){if(s=N,s!==null){if(I=e.getRenderTarget(),s.addEventListener("select",ie),s.addEventListener("selectstart",ie),s.addEventListener("selectend",ie),s.addEventListener("squeeze",ie),s.addEventListener("squeezestart",ie),s.addEventListener("squeezeend",ie),s.addEventListener("end",q),s.addEventListener("inputsourceschange",ce),M.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(p),S&&"createProjectionLayer"in XRWebGLBinding.prototype){let $=null,me=null,fe=null;M.depth&&(fe=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,$=M.stencil?pi:oi,me=M.stencil?ws:Kn);let Te={colorFormat:t.RGBA8,depthFormat:fe,scaleFactor:r};m=this.getBinding(),h=m.createProjectionLayer(Te),s.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),v=new _n(h.textureWidth,h.textureHeight,{format:Sn,type:Pn,depthTexture:new Pi(h.textureWidth,h.textureHeight,me,void 0,void 0,void 0,void 0,void 0,void 0,$),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let $={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};x=new XRWebGLLayer(s,t,$),s.updateRenderState({baseLayer:x}),e.setPixelRatio(1),e.setSize(x.framebufferWidth,x.framebufferHeight,!1),v=new _n(x.framebufferWidth,x.framebufferHeight,{format:Sn,type:Pn,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:x.ignoreDepthValues===!1,resolveStencilBuffer:x.ignoreDepthValues===!1,storeMultisampledDepthBuffer:x.ignoreDepthValues===!1,storeMultisampledStencilBuffer:x.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(a),c=null,o=await s.requestReferenceSpace(l),ae.setContext(s),ae.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return d.getDepthTexture()};function ce(N){for(let Y=0;Y<N.removed.length;Y++){let $=N.removed[Y],me=w.indexOf($);me>=0&&(w[me]=null,C[me].disconnect($))}for(let Y=0;Y<N.added.length;Y++){let $=N.added[Y],me=w.indexOf($);if(me===-1){for(let Te=0;Te<C.length;Te++)if(Te>=w.length){w.push($),me=Te;break}else if(w[Te]===null){w[Te]=$,me=Te;break}if(me===-1)break}let fe=C[me];fe&&fe.connect($)}}function se(N,Y){Y===null?N.matrixWorld.copy(N.matrix):N.matrixWorld.multiplyMatrices(Y.matrixWorld,N.matrix),N.matrixWorldInverse.copy(N.matrixWorld).invert()}this.updateCamera=function(N){if(s===null)return;let Y=N.near,$=N.far;d.texture!==null&&(d.depthNear>0&&(Y=d.depthNear),d.depthFar>0&&($=d.depthFar)),F.near=U.near=A.near=Y,F.far=U.far=A.far=$,(X!==F.near||te!==F.far)&&(s.updateRenderState({depthNear:F.near,depthFar:F.far}),X=F.near,te=F.far),F.layers.mask=N.layers.mask|6,A.layers.mask=F.layers.mask&-5,U.layers.mask=F.layers.mask&-3;let me=N.parent,fe=F.cameras;se(F,me);for(let Te=0;Te<fe.length;Te++)se(fe[Te],me);F.projectionMatrix.copy(A.projectionMatrix),F.projectionMatrixInverse.copy(A.projectionMatrixInverse),L===null&&N.isPerspectiveCamera&&(L={camera:N,fov:N.fov,zoom:N.zoom}),re(N,F,me)};function re(N,Y,$){$===null?N.matrix.copy(Y.matrixWorld):(N.matrix.copy($.matrixWorld),N.matrix.invert(),N.matrix.multiply(Y.matrixWorld)),N.matrix.decompose(N.position,N.quaternion,N.scale),N.updateMatrixWorld(!0),N.projectionMatrix.copy(Y.projectionMatrix),N.projectionMatrixInverse.copy(Y.projectionMatrixInverse),N.isPerspectiveCamera&&(N.fov=_a*2*Math.atan(1/N.projectionMatrix.elements[5]),N.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(h===null&&x===null))return a},this.setFoveation=function(N){a=N,h!==null&&(h.fixedFoveation=N),x!==null&&x.fixedFoveation!==void 0&&(x.fixedFoveation=N)},this.hasDepthSensing=function(){return d.texture!==null},this.getDepthSensingMesh=function(){return d.getMesh(F)},this.getCameraTexture=function(N){return f[N]};let Ee=null;function Pe(N,Y){if(u=Y.getViewerPose(c||o),_=Y,u!==null){let $=u.views;x!==null&&(e.setRenderTargetFramebuffer(v,x.framebuffer),e.setRenderTarget(v));let me=!1;$.length!==F.cameras.length&&(F.cameras.length=0,me=!0);for(let Ue=0;Ue<$.length;Ue++){let T=$[Ue],Ve=null;if(x!==null)Ve=x.getViewport(T);else{let tt=m.getViewSubImage(h,T);Ve=tt.viewport,Ue===0&&(e.setRenderTargetTextures(v,tt.colorTexture,tt.depthStencilTexture),e.setRenderTarget(v))}let He=O[Ue];He===void 0&&(He=new rn,He.layers.enable(Ue),He.viewport=new Pt,O[Ue]=He),He.matrix.fromArray(T.transform.matrix),He.matrix.decompose(He.position,He.quaternion,He.scale),He.projectionMatrix.fromArray(T.projectionMatrix),He.projectionMatrixInverse.copy(He.projectionMatrix).invert(),He.viewport.set(Ve.x,Ve.y,Ve.width,Ve.height),Ue===0&&(F.matrix.copy(He.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),me===!0&&F.cameras.push(He)}let fe=s.enabledFeatures;if(fe&&fe.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&S){m=n.getBinding();let Ue=m.getDepthInformation($[0]);Ue&&Ue.isValid&&Ue.texture&&d.init(Ue,s.renderState)}if(fe&&fe.includes("camera-access")&&S){e.state.unbindTexture(),m=n.getBinding();for(let Ue=0;Ue<$.length;Ue++){let T=$[Ue].camera;if(T){let Ve=f[T];Ve||(Ve=new Kr,f[T]=Ve);let He=m.getCameraImage(T);Ve.sourceTexture=He}}}}for(let $=0;$<C.length;$++){let me=w[$],fe=C[$];me!==null&&fe!==void 0&&fe.update(me,Y,c||o)}Ee&&Ee(N,Y),Y.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Y}),_=null}let ae=new Ad;ae.setAnimationLoop(Pe),this.setAnimationLoop=function(N){Ee=N},this.dispose=function(){}}},jx=new Mt,Od=new Ye;Od.set(-1,0,0,0,1,0,0,0,1);function e_(i,e){function t(d,f){d.matrixAutoUpdate===!0&&d.updateMatrix(),f.value.copy(d.matrix)}function n(d,f){f.color.getRGB(d.fogColor.value,sh(i)),f.isFog?(d.fogNear.value=f.near,d.fogFar.value=f.far):f.isFogExp2&&(d.fogDensity.value=f.density)}function s(d,f,M,I,v){f.isNodeMaterial?f.uniformsNeedUpdate=!1:f.isMeshBasicMaterial?r(d,f):f.isMeshLambertMaterial?(r(d,f),f.envMap&&(d.envMapIntensity.value=f.envMapIntensity)):f.isMeshToonMaterial?(r(d,f),m(d,f)):f.isMeshPhongMaterial?(r(d,f),u(d,f),f.envMap&&(d.envMapIntensity.value=f.envMapIntensity)):f.isMeshStandardMaterial?(r(d,f),h(d,f),f.isMeshPhysicalMaterial&&x(d,f,v)):f.isMeshMatcapMaterial?(r(d,f),_(d,f)):f.isMeshDepthMaterial?r(d,f):f.isMeshDistanceMaterial?(r(d,f),S(d,f)):f.isMeshNormalMaterial?r(d,f):f.isLineBasicMaterial?(o(d,f),f.isLineDashedMaterial&&l(d,f)):f.isPointsMaterial?a(d,f,M,I):f.isSpriteMaterial?c(d,f):f.isShadowMaterial?(d.color.value.copy(f.color),d.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(d,f){d.opacity.value=f.opacity,f.color&&d.diffuse.value.copy(f.color),f.emissive&&d.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(d.map.value=f.map,t(f.map,d.mapTransform)),f.alphaMap&&(d.alphaMap.value=f.alphaMap,t(f.alphaMap,d.alphaMapTransform)),f.bumpMap&&(d.bumpMap.value=f.bumpMap,t(f.bumpMap,d.bumpMapTransform),d.bumpScale.value=f.bumpScale,f.side===ln&&(d.bumpScale.value*=-1)),f.normalMap&&(d.normalMap.value=f.normalMap,t(f.normalMap,d.normalMapTransform),d.normalScale.value.copy(f.normalScale),f.side===ln&&d.normalScale.value.negate()),f.displacementMap&&(d.displacementMap.value=f.displacementMap,t(f.displacementMap,d.displacementMapTransform),d.displacementScale.value=f.displacementScale,d.displacementBias.value=f.displacementBias),f.emissiveMap&&(d.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,d.emissiveMapTransform)),f.specularMap&&(d.specularMap.value=f.specularMap,t(f.specularMap,d.specularMapTransform)),f.alphaTest>0&&(d.alphaTest.value=f.alphaTest);let M=e.get(f),I=M.envMap,v=M.envMapRotation;I&&(d.envMap.value=I,d.envMapRotation.value.setFromMatrix4(jx.makeRotationFromEuler(v)).transpose(),I.isCubeTexture&&I.isRenderTargetTexture===!1&&d.envMapRotation.value.premultiply(Od),d.reflectivity.value=f.reflectivity,d.ior.value=f.ior,d.refractionRatio.value=f.refractionRatio),f.lightMap&&(d.lightMap.value=f.lightMap,d.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,d.lightMapTransform)),f.aoMap&&(d.aoMap.value=f.aoMap,d.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,d.aoMapTransform))}function o(d,f){d.diffuse.value.copy(f.color),d.opacity.value=f.opacity,f.map&&(d.map.value=f.map,t(f.map,d.mapTransform))}function l(d,f){d.dashSize.value=f.dashSize,d.totalSize.value=f.dashSize+f.gapSize,d.scale.value=f.scale}function a(d,f,M,I){d.diffuse.value.copy(f.color),d.opacity.value=f.opacity,d.size.value=f.size*M,d.scale.value=I*.5,f.map&&(d.map.value=f.map,t(f.map,d.uvTransform)),f.alphaMap&&(d.alphaMap.value=f.alphaMap,t(f.alphaMap,d.alphaMapTransform)),f.alphaTest>0&&(d.alphaTest.value=f.alphaTest)}function c(d,f){d.diffuse.value.copy(f.color),d.opacity.value=f.opacity,d.rotation.value=f.rotation,f.map&&(d.map.value=f.map,t(f.map,d.mapTransform)),f.alphaMap&&(d.alphaMap.value=f.alphaMap,t(f.alphaMap,d.alphaMapTransform)),f.alphaTest>0&&(d.alphaTest.value=f.alphaTest)}function u(d,f){d.specular.value.copy(f.specular),d.shininess.value=Math.max(f.shininess,1e-4)}function m(d,f){f.gradientMap&&(d.gradientMap.value=f.gradientMap)}function h(d,f){d.metalness.value=f.metalness,f.metalnessMap&&(d.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,d.metalnessMapTransform)),d.roughness.value=f.roughness,f.roughnessMap&&(d.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,d.roughnessMapTransform)),f.envMap&&(d.envMapIntensity.value=f.envMapIntensity)}function x(d,f,M){d.ior.value=f.ior,f.diffuseRoughness>0&&(d.diffuseRoughness.value=f.diffuseRoughness,f.diffuseRoughnessMap&&(d.diffuseRoughnessMap.value=f.diffuseRoughnessMap,t(f.diffuseRoughnessMap,d.diffuseRoughnessMapTransform))),f.sheen>0&&(d.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),d.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(d.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,d.sheenColorMapTransform)),f.sheenRoughnessMap&&(d.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,d.sheenRoughnessMapTransform))),f.clearcoat>0&&(d.clearcoat.value=f.clearcoat,d.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(d.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,d.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(d.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,d.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(d.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,d.clearcoatNormalMapTransform),d.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===ln&&d.clearcoatNormalScale.value.negate())),f.dispersion>0&&(d.dispersion.value=f.dispersion),f.retroreflectivity>0&&(d.retroreflectivity.value=f.retroreflectivity),f.iridescence>0&&(d.iridescence.value=f.iridescence,d.iridescenceIOR.value=f.iridescenceIOR,d.iridescenceThicknessMinimum.value=f.iridescenceThicknessMinimum,d.iridescenceThicknessMaximum.value=f.iridescenceThicknessMaximum,f.iridescenceMap&&(d.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,d.iridescenceMapTransform)),f.iridescenceThicknessMap&&(d.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,d.iridescenceThicknessMapTransform))),f.transmission>0&&(d.transmission.value=f.transmission,d.transmissionSamplerMap.value=M.texture,d.transmissionSamplerSize.value.set(M.width,M.height),f.transmissionMap&&(d.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,d.transmissionMapTransform)),d.thickness.value=f.thickness,f.thicknessMap&&(d.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,d.thicknessMapTransform)),d.attenuationDistance.value=f.attenuationDistance,d.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(d.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(d.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,d.anisotropyMapTransform))),d.specularIntensity.value=f.specularIntensity,d.specularColor.value.copy(f.specularColor),f.specularColorMap&&(d.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,d.specularColorMapTransform)),f.specularIntensityMap&&(d.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,d.specularIntensityMapTransform))}function _(d,f){f.matcap&&(d.matcap.value=f.matcap)}function S(d,f){let M=e.get(f).light;d.referencePosition.value.setFromMatrixPosition(M.matrixWorld),d.nearDistance.value=M.shadow.camera.near,d.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function t_(i,e,t,n){let s={},r={};function o(M,I){let v=I.program;n.uniformBlockBinding(M,v,s[M.id])}function l(M,I){let v=s[M.id];v===void 0&&(_(M),v=a(M),s[M.id]=v,M.addEventListener("dispose",d));let C=I.program;n.updateUBOMapping(M,C);let w=e.render.frame;r[M.id]!==w&&(c(M),r[M.id]=w)}function a(M){let I=i.createBuffer(),v=M.__size,C=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,I),i.bufferData(i.UNIFORM_BUFFER,v,C),i.bindBuffer(i.UNIFORM_BUFFER,null),I}function c(M){let I=s[M.id],v=M.uniforms,C=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,I);for(let w=0,p=v.length;w<p;w++){let b=v[w];if(Array.isArray(b))for(let L=0,A=b.length;L<A;L++)u(b[L],w,L,C);else u(b,w,0,C)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(M,I,v,C){if(h(M,I,v,C)===!0){let w=M.__offset,p=M.value;if(Array.isArray(p)){let b=0;for(let L=0;L<p.length;L++){let A=p[L],U=S(A,!0);m(A,M.__data,b),b+=U.storage/Float32Array.BYTES_PER_ELEMENT}}else m(p,M.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,w,M.__data)}}function m(M,I,v){typeof M=="number"||typeof M=="boolean"?I[v]=M:M.isMatrix3?(I[v]=M.elements[0],I[v+1]=M.elements[1],I[v+2]=M.elements[2],I[v+3]=0,I[v+4]=M.elements[3],I[v+5]=M.elements[4],I[v+6]=M.elements[5],I[v+7]=0,I[v+8]=M.elements[6],I[v+9]=M.elements[7],I[v+10]=M.elements[8],I[v+11]=0):ArrayBuffer.isView(M)?I.set(M.subarray(0,I.length-v),v):M.toArray(I,v)}function h(M,I,v,C){let w=M.value,p=I+"_"+v;if(Array.isArray(w)){C[p]===void 0&&(C[p]=[]);let b=C[p],L=!1;for(let A=0;A<w.length;A++)x(w[A],b,A)===!0&&(L=!0);return L}return x(w,C,p)}function x(M,I,v){if(I[v]===void 0)return typeof M=="number"||typeof M=="boolean"?I[v]=M:ArrayBuffer.isView(M)?I[v]=M.slice():I[v]=M.clone(),!0;{let C=I[v];if(typeof M=="number"||typeof M=="boolean"){if(C!==M)return I[v]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(C.equals(M)===!1)return C.copy(M),!0}}return!1}function _(M){let I=M.uniforms,v=0,C=16;for(let p=0,b=I.length;p<b;p++){let L=Array.isArray(I[p])?I[p]:[I[p]];for(let A=0,U=L.length;A<U;A++){let O=L[A],F=Array.isArray(O.value)?O.value:[O.value],X=Array.isArray(I[p])||Array.isArray(O.value),te=v;for(let q=0,ce=F.length;q<ce;q++){let se=F[q],re=S(se,X),Ee=v%C,Pe=Ee%re.boundary,ae=Ee+Pe;v+=Pe,ae!==0&&C-ae<re.storage&&(v+=C-ae),q===0&&(te=v),v+=re.storage}let ie=O.type==="int"?Int32Array:O.type==="uint"?Uint32Array:Float32Array;O.__data=new ie((v-te)/Float32Array.BYTES_PER_ELEMENT),O.__offset=te}}let w=v%C;return w>0&&(v+=C-w),M.__size=v,M.__cache={},this}function S(M,I){let v={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(v.boundary=4,v.storage=4):M.isVector2?(v.boundary=8,v.storage=8):M.isVector3||M.isColor?(v.boundary=16,v.storage=12):M.isVector4?(v.boundary=16,v.storage=16):M.isMatrix3?(v.boundary=16,v.storage=48):M.isMatrix4?(v.boundary=16,v.storage=64):M.isTexture?We("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(v.boundary=16,v.storage=M.byteLength):We("WebGLRenderer: Unsupported uniform value type.",M),I===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function d(M){let I=M.target;I.removeEventListener("dispose",d),i.deleteBuffer(s[I.id]),delete s[I.id],delete r[I.id]}function f(){for(let M in s)i.deleteBuffer(s[M]);s={},r={}}return{bind:o,update:l,dispose:f}}var n_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),mi=null;function i_(){return mi===null&&(mi=new hi(n_,16,16,ji,Qn),mi.name="DFG_LUT",mi.minFilter=qt,mi.magFilter=qt,mi.wrapS=si,mi.wrapT=si,mi.generateMipmaps=!1,mi.needsUpdate=!0),mi}var Ll=class{constructor(e={}){let{canvas:t=Qu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:l=!1,premultipliedAlpha:a=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:m=!1,reversedDepthBuffer:h=!1,outputBufferType:x=Pn}=e;this.isWebGLRenderer=!0;let _;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=n.getContextAttributes().alpha}else _=o;let S=x,d=new Set([Ja,Za,Ya]),f=new Set([Pn,Kn,pr,ws,Wa,Xa]),M=new Uint32Array(4),I=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[],intensity:[]},C=null,w=null,p=[],b=[],L=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=di,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,U=!1,O=null,F=null,X=null,te=null;this._outputColorSpace=Cn;let ie=0,q=0,ce=null,se=-1,re=null,Ee=new Pt,Pe=new Pt,ae=null,N=new ht(0),Y=0,$=t.width,me=t.height,fe=1,Te=null,ke=null,Ue=new Pt(0,0,$,me),T=new Pt(0,0,$,me),Ve=!1,He=new vs,tt=new wa,Je=!1,At=!1,nt=new Mt,it=new Z,Be=new Pt,Ft={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Qt=!1;function Vt(){return ce===null?fe:1}let z=n;function kt(g,R){return t.getContext(g,R)}let ot,St,W,be,pe,ue,E,y,V,k,j,ee,ge,ne,J,_e,Ie,D,K,he,ve,Me,de;try{let g={alpha:!0,depth:s,stencil:r,antialias:l,premultipliedAlpha:a,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:m};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",ze,!1),t.addEventListener("webglcontextrestored",Se,!1),t.addEventListener("webglcontextcreationerror",Ce,!1),z===null){let R="webgl2";if(z=kt(R,g),z===null)throw kt(R)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ne()}catch(g){throw t.removeEventListener("webglcontextlost",ze,!1),t.removeEventListener("webglcontextrestored",Se,!1),t.removeEventListener("webglcontextcreationerror",Ce,!1),Ge("WebGLRenderer: "+g.message),g}function Ne(){ot=new pg(z),ot.init(),ve=new $x(z,ot),St=new ig(z,ot,e,ve),W=new Zx(z,ot),St.reversedDepthBuffer&&h&&W.buffers.depth.setReversed(!0),F=z.createFramebuffer(),X=z.createFramebuffer(),te=z.createFramebuffer(),be=new xg(z),pe=new Nx,ue=new Jx(z,ot,W,pe,St,ve,be),E=new fg(A),y=new gp(z),Me=new tg(z,y),V=new mg(z,y,be,Me),k=new vg(z,V,y,Me,be),D=new _g(z,St,ue),J=new sg(pe),j=new Dx(A,E,ot,St,Me,J),ee=new e_(A,pe),ge=new Fx,ne=new Vx(ot),Ie=new eg(A,E,W,k,_,a),_e=new Yx(A,k,St),de=new t_(z,be,St,W),K=new ng(z,ot,be),he=new gg(z,ot,be),be.programs=j.programs,A.capabilities=St,A.extensions=ot,A.properties=pe,A.renderLists=ge,A.shadowMap=_e,A.state=W,A.info=be}S!==Pn&&(L=new Sg(S,t.width,t.height,l,s,r));let oe=new bh(A,z);this.xr=oe,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let g=ot.get("WEBGL_lose_context");g&&g.loseContext()},this.forceContextRestore=function(){let g=ot.get("WEBGL_lose_context");g&&g.restoreContext()},this.getPixelRatio=function(){return fe},this.setPixelRatio=function(g){g===void 0||g===fe||(fe=g,this.setSize($,me,!1))},this.getSize=function(g){return g.set($,me)},this.setSize=function(g,R,B=!0){if(oe.isPresenting){We("WebGLRenderer: Can't change size while VR device is presenting.");return}$=g,me=R,t.width=Math.floor(g*fe),t.height=Math.floor(R*fe),B===!0&&(t.style.width=g+"px",t.style.height=R+"px"),L!==null&&L.setSize(t.width,t.height),this.setViewport(0,0,g,R)},this.getDrawingBufferSize=function(g){return g.set($*fe,me*fe).floor()},this.setDrawingBufferSize=function(g,R,B){$=g,me=R,fe=B,t.width=Math.floor(g*B),t.height=Math.floor(R*B),L!==null&&L.setSize(t.width,t.height),this.setViewport(0,0,g,R)},this.setEffects=function(g){if(S===Pn){Ge("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(g){for(let R=0;R<g.length;R++)if(g[R].isOutputPass===!0){We("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(g||[])},this.getCurrentViewport=function(g){return g.copy(Ee)},this.getViewport=function(g){return g.copy(Ue)},this.setViewport=function(g,R,B,H){g.isVector4?Ue.set(g.x,g.y,g.z,g.w):Ue.set(g,R,B,H),W.viewport(Ee.copy(Ue).multiplyScalar(Vt()).round())},this.getScissor=function(g){return g.copy(T)},this.setScissor=function(g,R,B,H){g.isVector4?T.set(g.x,g.y,g.z,g.w):T.set(g,R,B,H),W.scissor(Pe.copy(T).multiplyScalar(Vt()).round())},this.getScissorTest=function(){return Ve},this.setScissorTest=function(g){W.setScissorTest(Ve=g)},this.setOpaqueSort=function(g){Te=g},this.setTransparentSort=function(g){ke=g},this.getClearColor=function(g){return g.copy(Ie.getClearColor())},this.setClearColor=function(){Ie.setClearColor(...arguments)},this.getClearAlpha=function(){return Ie.getClearAlpha()},this.setClearAlpha=function(){Ie.setClearAlpha(...arguments)},this.clear=function(g=!0,R=!0,B=!0){let H=0;if(g){let G=!1;if(ce!==null){let ye=ce.texture.format;G=d.has(ye)}if(G){let ye=ce.texture.type,Re=f.has(ye),xe=Ie.getClearColor(),we=Ie.getClearAlpha(),De=xe.r,Oe=xe.g,Xe=xe.b;Re?(M[0]=De,M[1]=Oe,M[2]=Xe,M[3]=we,z.clearBufferuiv(z.COLOR,0,M)):(I[0]=De,I[1]=Oe,I[2]=Xe,I[3]=we,z.clearBufferiv(z.COLOR,0,I))}else H|=z.COLOR_BUFFER_BIT}R&&(H|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),B&&(H|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H!==0&&z.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(g){g.setRenderer(this),O=g},this.dispose=function(){t.removeEventListener("webglcontextlost",ze,!1),t.removeEventListener("webglcontextrestored",Se,!1),t.removeEventListener("webglcontextcreationerror",Ce,!1),L!==null&&L.dispose(),Ie.dispose(),ge.dispose(),ne.dispose(),ue.dispose(),pe.dispose(),E.dispose(),k.dispose(),V.dispose(),Me.dispose(),de.dispose(),j.dispose(),oe.dispose(),oe.removeEventListener("sessionstart",hn),oe.removeEventListener("sessionend",Ao),Nn.stop()};function ze(g){g.preventDefault(),nh("WebGLRenderer: Context Lost."),U=!0}function Se(){nh("WebGLRenderer: Context Restored."),U=!1;let g=be.autoReset,R=_e.enabled,B=_e.autoUpdate,H=_e.needsUpdate,G=_e.type;Ne(),be.autoReset=g,_e.enabled=R,_e.autoUpdate=B,_e.needsUpdate=H,_e.type=G}function Ce(g){Ge("WebGLRenderer: A WebGL context could not be created. Reason: ",g.statusMessage)}function $e(g){let R=g.target;R.removeEventListener("dispose",$e),Ot(R)}function Ot(g){wn(g),pe.remove(g)}function wn(g){let R=pe.get(g).programs;R!==void 0&&(R.forEach(function(B){j.releaseProgram(B)}),(g.isShaderMaterial||g.isNodeMaterial)&&j.releaseShaderCache(g))}this.renderBufferDirect=function(g,R,B,H,G,ye){R===null&&(R=Ft);let Re=G.isMesh&&G.matrixWorld.determinantAffine()<0,xe=Co(g,R,B,H,G);W.setMaterial(H,Re);let we=B.index,De=1;if(H.wireframe===!0){if(we=V.getWireframeAttribute(B),we===void 0)return;De=2}let Oe=B.drawRange,Xe=B.attributes.position,Fe=Oe.start*De,qe=(Oe.start+Oe.count)*De;ye!==null&&(Fe=Math.max(Fe,ye.start*De),qe=Math.min(qe,(ye.start+ye.count)*De)),we!==null?(Fe=Math.max(Fe,0),qe=Math.min(qe,we.count)):Xe!=null&&(Fe=Math.max(Fe,0),qe=Math.min(qe,Xe.count));let gt=qe-Fe;if(gt<0||gt===1/0)return;Me.setup(G,H,xe,B,we);let Et,xt=K;if(we!==null&&(Et=y.get(we),xt=he,xt.setIndex(Et)),G.isMesh)H.wireframe===!0?(W.setLineWidth(H.wireframeLinewidth*Vt()),xt.setMode(z.LINES)):xt.setMode(z.TRIANGLES);else if(G.isLine){let Wt=H.linewidth;Wt===void 0&&(Wt=1),W.setLineWidth(Wt*Vt()),G.isLineSegments?xt.setMode(z.LINES):G.isLineLoop?xt.setMode(z.LINE_LOOP):xt.setMode(z.LINE_STRIP)}else G.isPoints?xt.setMode(z.POINTS):G.isSprite&&xt.setMode(z.TRIANGLES);if(G.isBatchedMesh)if(ot.get("WEBGL_multi_draw"))xt.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{let Wt=G._multiDrawStarts,Ae=G._multiDrawCounts,Zt=G._multiDrawCount,at=we?y.get(we).bytesPerElement:1,Wn=pe.get(H).currentProgram.getUniforms();for(let jt=0;jt<Zt;jt++)Wn.setValue(z,"_gl_DrawID",jt),xt.render(Wt[jt]/at,Ae[jt])}else if(G.isInstancedMesh)xt.renderInstances(Fe,gt,G.count);else if(B.isInstancedBufferGeometry){let Wt=B._maxInstanceCount!==void 0?B._maxInstanceCount:1/0,Ae=Math.min(B.instanceCount,Wt);xt.renderInstances(Fe,gt,Ae)}else xt.render(Fe,gt)};function ki(g,R,B,H){O!==null&&g.isNodeMaterial&&O.setObject(H,g),Je===!0&&J.setState(g,B,!1),g.transparent===!0&&g.side===ui&&g.forceSinglePass===!1?(g.side=ln,g.needsUpdate=!0,wi(g,R,H),g.side=Ki,g.needsUpdate=!0,wi(g,R,H),g.side=ui):wi(g,R,H)}this.compile=function(g,R,B=null){B===null&&(B=g),O!==null&&O.renderStart(g,R,B),w=ne.get(B),w.init(R),b.push(w),B.traverseVisible(function(G){G.isLight&&G.layers.test(R.layers)&&(w.pushLight(G),G.castShadow&&w.pushShadow(G))}),g!==B&&g.traverseVisible(function(G){G.isLight&&G.layers.test(R.layers)&&(w.pushLight(G),G.castShadow&&w.pushShadow(G))}),w.setupLights(),O!==null&&O.updateLights(w.state.lightsArray),At=this.localClippingEnabled,Je=J.init(this.clippingPlanes,At),Je===!0&&J.setGlobalState(this.clippingPlanes,R),O!==null&&_e.render(w.state.shadowsArray,B,R);let H=new Set;return g.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;let ye=G.material;if(ye)if(Array.isArray(ye))for(let Re=0;Re<ye.length;Re++){let xe=ye[Re];ki(xe,B,R,G),H.add(xe)}else ki(ye,B,R,G),H.add(ye)}),w=b.pop(),O!==null&&O.renderEnd(),H},this.compileAsync=function(g,R,B=null){let H=this.compile(g,R,B);return new Promise(G=>{function ye(){if(H.forEach(function(Re){let we=pe.get(Re).currentProgram;(we===void 0||we.isReady())&&H.delete(Re)}),H.size===0){G(g);return}setTimeout(ye,10)}ot.get("KHR_parallel_shader_compile")!==null?ye():setTimeout(ye,10)})};let Rr=null;function Hi(g){Rr&&Rr(g)}function hn(){Nn.stop()}function Ao(){Nn.start()}let Nn=new Ad;Nn.setAnimationLoop(Hi),typeof self<"u"&&Nn.setContext(self),this.setAnimationLoop=function(g){Rr=g,oe.setAnimationLoop(g),g===null?Nn.stop():Nn.start()},oe.addEventListener("sessionstart",hn),oe.addEventListener("sessionend",Ao),this.render=function(g,R){if(R!==void 0&&R.isCamera!==!0){Ge("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;O!==null&&O.renderStart(g,R);let B=oe.enabled===!0&&oe.isPresenting===!0,H=L!==null&&(ce===null||B)&&L.begin(A,ce);if(g.matrixWorldAutoUpdate===!0&&g.updateMatrixWorld(),R.parent===null&&R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),oe.enabled===!0&&oe.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(oe.cameraAutoUpdate===!0&&oe.updateCamera(R),R=oe.getCamera()),g.isScene===!0&&g.onBeforeRender(A,g,R,ce),w=ne.get(g,b.length),w.init(R),w.state.textureUnits=ue.getTextureUnits(),b.push(w),nt.multiplyMatrices(R.projectionMatrix,R.matrixWorldInverse),R.isArrayCamera?tt.setFromArrayCamera(R):He.setFromProjectionMatrix(nt,On,R.reversedDepth),At=this.localClippingEnabled,Je=J.init(this.clippingPlanes,At),C=ge.get(g,p.length),C.init(),p.push(C),this.info.render.frame++,oe.enabled===!0&&oe.isPresenting===!0){let Re=A.xr.getDepthSensingMesh();Re!==null&&ks(Re,R,-1/0,A.sortObjects)}ks(g,R,0,A.sortObjects),C.finish(),O!==null&&O.updateLights(w.state.lightsArray),A.sortObjects===!0&&C.sort(Te,ke),Qt=oe.enabled===!1||oe.isPresenting===!1||oe.hasDepthSensing()===!1,Qt&&Ie.addToRenderList(C,g),this.info.autoReset===!0&&this.info.reset(),Je===!0&&J.beginShadows();let G=w.state.shadowsArray;if(_e.render(G,g,R),Je===!0&&J.endShadows(),(H&&L.hasRenderPass())===!1){let Re=C.opaque,xe=C.transmissive;if(w.setupLights(),R.isArrayCamera){let we=R.cameras;if(xe.length>0)for(let De=0,Oe=we.length;De<Oe;De++){let Xe=we[De];ti(Re,xe,g,Xe)}Qt&&Ie.render(g);for(let De=0,Oe=we.length;De<Oe;De++){let Xe=we[De];Cr(C,g,Xe,Xe.viewport)}}else xe.length>0&&ti(Re,xe,g,R),Qt&&Ie.render(g),Cr(C,g,R)}ce!==null&&q===0&&(ue.updateMultisampleRenderTarget(ce),ue.updateRenderTargetMipmap(ce)),H&&L.end(A),g.isScene===!0&&g.onAfterRender(A,g,R),Me.resetDefaultState(),se=-1,re=null,b.pop(),b.length>0?(w=b[b.length-1],ue.setTextureUnits(w.state.textureUnits),Je===!0&&J.setGlobalState(A.clippingPlanes,w.state.camera)):w=null,p.pop(),p.length>0?C=p[p.length-1]:C=null,O!==null&&O.renderEnd()};function ks(g,R,B,H){if(g.visible===!1)return;if(g.layers.test(R.layers)){if(g.isGroup)B=g.renderOrder;else if(g.isLOD)g.autoUpdate===!0&&g.update(R);else if(g.isLight)w.pushLight(g),g.castShadow&&w.pushShadow(g);else if(g.isSprite){let Re=R.isArrayCamera?tt:He;if(!g.frustumCulled||g.intersectsFrustum(Re)){H&&Be.setFromMatrixPosition(g.matrixWorld).applyMatrix4(nt);let xe=k.update(g),we=g.material;we.visible&&C.push(g,xe,we,B,Be.z,null,R)}}else if(g.isMesh||g.isLine||g.isPoints){let Re=R.isArrayCamera?tt:He;if(!g.frustumCulled||g.intersectsFrustum(Re)){let xe=k.update(g),we=g.material;if(H&&(g.boundingSphere!==void 0?(g.boundingSphere===null&&g.computeBoundingSphere(),Be.copy(g.boundingSphere.center)):(xe.boundingSphere===null&&xe.computeBoundingSphere(),Be.copy(xe.boundingSphere.center)),Be.applyMatrix4(g.matrixWorld).applyMatrix4(nt)),Array.isArray(we)){let De=xe.groups;for(let Oe=0,Xe=De.length;Oe<Xe;Oe++){let Fe=De[Oe],qe=we[Fe.materialIndex];qe&&qe.visible&&C.push(g,xe,qe,B,Be.z,Fe,R)}}else we.visible&&C.push(g,xe,we,B,Be.z,null,R)}}}let ye=g.children;for(let Re=0,xe=ye.length;Re<xe;Re++)ks(ye[Re],R,B,H)}function Cr(g,R,B,H){let{opaque:G,transmissive:ye,transparent:Re}=g;w.setupLightsView(B),Je===!0&&J.setGlobalState(A.clippingPlanes,B),H&&W.viewport(Ee.copy(H)),G.length>0&&Gn(G,R,B),ye.length>0&&Gn(ye,R,B),Re.length>0&&Gn(Re,R,B),W.buffers.depth.setTest(!0),W.buffers.depth.setMask(!0),W.buffers.color.setMask(!0),W.setPolygonOffset(!1)}function ti(g,R,B,H){if((B.isScene===!0?B.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[H.id]===void 0){let Fe=ot.has("EXT_color_buffer_half_float")||ot.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[H.id]=new _n(1,1,{generateMipmaps:!0,type:Fe?Qn:Pn,minFilter:fi,samples:Math.max(4,St.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:st.workingColorSpace})}let ye=w.state.transmissionRenderTarget[H.id],Re=H.viewport||Ee;ye.setSize(Re.z*A.transmissionResolutionScale,Re.w*A.transmissionResolutionScale);let xe=A.getRenderTarget(),we=A.getActiveCubeFace(),De=A.getActiveMipmapLevel();A.setRenderTarget(ye),A.getClearColor(N),Y=A.getClearAlpha(),Y<1&&A.setClearColor(16777215,.5),A.clear(),Qt&&Ie.render(B);let Oe=A.toneMapping;A.toneMapping=di;let Xe=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),w.setupLightsView(H),Je===!0&&J.setGlobalState(A.clippingPlanes,H),Gn(g,B,H),ue.updateMultisampleRenderTarget(ye),ue.updateRenderTargetMipmap(ye),ot.has("WEBGL_multisampled_render_to_texture")===!1){let Fe=!1;for(let qe=0,gt=R.length;qe<gt;qe++){let Et=R[qe],{object:xt,geometry:Wt,material:Ae,group:Zt}=Et;if(Ae.side===ui&&xt.layers.test(H.layers)){let at=Ae.side;Ae.side=ln,Ae.needsUpdate=!0,Ir(xt,B,H,Wt,Ae,Zt),Ae.side=at,Ae.needsUpdate=!0,Fe=!0}}Fe===!0&&(ue.updateMultisampleRenderTarget(ye),ue.updateRenderTargetMipmap(ye))}A.setRenderTarget(xe,we,De),A.setClearColor(N,Y),Xe!==void 0&&(H.viewport=Xe),A.toneMapping=Oe}function Gn(g,R,B){let H=R.isScene===!0?R.overrideMaterial:null;for(let G=0,ye=g.length;G<ye;G++){let Re=g[G],{object:xe,geometry:we,group:De}=Re,Oe=Re.material;Oe.allowOverride===!0&&H!==null&&(Oe=H),xe.layers.test(B.layers)&&Ir(xe,R,B,we,Oe,De)}}function Ir(g,R,B,H,G,ye){O!==null&&G.isNodeMaterial&&O.setObject(g,G),g.onBeforeRender(A,R,B,H,G,ye),g.modelViewMatrix.multiplyMatrices(B.matrixWorldInverse,g.matrixWorld),g.normalMatrix.getNormalMatrix(g.modelViewMatrix),G.onBeforeRender(A,R,B,H,g,ye),G.transparent===!0&&G.side===ui&&G.forceSinglePass===!1?(G.side=ln,G.needsUpdate=!0,A.renderBufferDirect(B,R,H,G,g,ye),G.side=Ki,G.needsUpdate=!0,A.renderBufferDirect(B,R,H,G,g,ye),G.side=ui):A.renderBufferDirect(B,R,H,G,g,ye),g.onAfterRender(A,R,B,H,G,ye)}function os(g){let R=0;for(let B of g)B.texture!==null&&R++;return R}function wi(g,R,B){R.isScene!==!0&&(R=Ft);let H=pe.get(g),G=w.state.lights,ye=w.state.shadowsArray,Re=G.state.version,xe=j.getParameters(g,G.state,ye,R,B,w.state.lightProbeGridArray),we=j.getProgramCacheKey(xe),De=H.programs;H.environment=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?R.environment:null,H.fog=R.fog;let Oe=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap;H.envMap=E.get(g.envMap||H.environment,Oe),H.envMapRotation=H.environment!==null&&g.envMap===null?R.environmentRotation:g.envMapRotation,De===void 0&&(g.addEventListener("dispose",$e),De=new Map,H.programs=De,H.programVariants=new Map);let Xe=De.get(we);if(Xe!==void 0){if(H.currentProgram===Xe&&H.lightsStateVersion===Re)return Lr(g,xe),Xe}else xe.uniforms=j.getUniforms(g),O!==null&&g.isNodeMaterial&&O.build(g,B,xe),g.onBeforeCompile(xe,A),Xe=j.acquireProgram(xe,we),De.set(we,Xe),H.uniforms=xe.uniforms;let Fe=H.uniforms;return(!g.isShaderMaterial&&!g.isRawShaderMaterial||g.clipping===!0)&&(Fe.clippingPlanes=J.uniform),Lr(g,xe),H.needsLights=P(g),H.lightsStateVersion=Re,H.needsLights&&(Fe.ambientLightColor.value=G.state.ambient,Fe.sunLights.value=G.state.sun,Fe.sunLightShadows.value=G.state.sunShadow,Fe.directionalLights.value=G.state.directional,Fe.directionalLightShadows.value=G.state.directionalShadow,Fe.spotLights.value=G.state.spot,Fe.spotLightShadows.value=G.state.spotShadow,Fe.rectAreaLights.value=G.state.rectArea,Fe.ltc_1.value=G.state.rectAreaLTC1,Fe.ltc_2.value=G.state.rectAreaLTC2,Fe.pointLights.value=G.state.point,Fe.pointLightShadows.value=G.state.pointShadow,Fe.hemisphereLights.value=G.state.hemi,Fe.sunShadowMatrix.value=G.state.sunShadowMatrix,Fe.sunShadowCascade.value=G.state.sunShadowCascade,Fe.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Fe.spotLightMatrix.value=G.state.spotLightMatrix,Fe.spotLightMap.value=G.state.spotLightMap,Fe.pointShadowMatrix.value=G.state.pointShadowMatrix),H.numLightProbeGrids=os(w.state.lightProbeGridArray),H.currentProgram=Xe,H.uniformsList=null,Xe}function Ro(g,R,B,H,G){let ye=pe.get(g),Re=ye.currentProgram.id+","+H+","+G,xe=ye.programVariants.get(Re);return xe===void 0?(xe=wi(g,R,B),ye.programVariants.set(Re,xe)):(ye.currentProgram=xe,ye.uniformsList=null,ye.outputColorSpace=H,ye.toneMapping=G),xe}function Pr(g){if(g.uniformsList===null){let R=g.currentProgram.getUniforms();g.uniformsList=mr.seqWithValue(R.seq,g.uniforms)}return g.uniformsList}function Lr(g,R){let B=pe.get(g);B.outputColorSpace=R.outputColorSpace,B.batching=R.batching,B.batchingColor=R.batchingColor,B.instancing=R.instancing,B.instancingColor=R.instancingColor,B.instancingMorph=R.instancingMorph,B.skinning=R.skinning,B.morphTargets=R.morphTargets,B.morphNormals=R.morphNormals,B.morphColors=R.morphColors,B.morphTargetsCount=R.morphTargetsCount,B.numClippingPlanes=R.numClippingPlanes,B.numIntersection=R.numClipIntersection,B.vertexAlphas=R.vertexAlphas,B.vertexTangents=R.vertexTangents,B.toneMapping=R.toneMapping}function Co(g,R,B,H,G){R.isScene!==!0&&(R=Ft),ue.resetTextureUnits();let ye=R.fog,Re=H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial?R.environment:null,xe=ce===null?A.outputColorSpace:ce.isXRRenderTarget===!0?ce.texture.colorSpace:st.workingColorSpace,we=H.isMeshStandardMaterial||H.isMeshLambertMaterial&&!H.envMap||H.isMeshPhongMaterial&&!H.envMap,De=E.get(H.envMap||Re,we),Oe=H.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,Xe=!!B.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Fe=!!B.morphAttributes.position,qe=!!B.morphAttributes.normal,gt=!!B.morphAttributes.color,Et=di;H.toneMapped&&(ce===null||ce.isXRRenderTarget===!0)&&(Et=A.toneMapping);let xt=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,Wt=xt!==void 0?xt.length:0,Ae=pe.get(H),Zt=w.state.lights;if(Je===!0&&(At===!0||g!==re)){let _t=g===re&&H.id===se;J.setState(H,g,_t)}let at=!1,Wn=!1;H.version===Ae.__version?Ae.needsLights&&Ae.lightsStateVersion!==Zt.state.version||G.isBatchedMesh&&Ae.batching===!1||!G.isBatchedMesh&&Ae.batching===!0||G.isBatchedMesh&&Ae.batchingColor===!0&&G._colorsTexture===null||G.isBatchedMesh&&Ae.batchingColor===!1&&G._colorsTexture!==null||G.isInstancedMesh&&Ae.instancing===!1||!G.isInstancedMesh&&Ae.instancing===!0||G.isSkinnedMesh&&Ae.skinning===!1||!G.isSkinnedMesh&&Ae.skinning===!0||G.isInstancedMesh&&Ae.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&Ae.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&Ae.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&Ae.instancingMorph===!1&&G.morphTexture!==null||Ae.envMap!==De||H.fog===!0&&Ae.fog!==ye||Ae.numClippingPlanes!==void 0&&(Ae.numClippingPlanes!==J.numPlanes||Ae.numIntersection!==J.numIntersection)||Ae.vertexAlphas!==Oe||Ae.vertexTangents!==Xe||Ae.morphTargets!==Fe||Ae.morphNormals!==qe||Ae.morphColors!==gt||Ae.morphTargetsCount!==Wt||Ae.numLightProbeGrids!==os(w.state.lightProbeGridArray)?at=!0:(Ae.outputColorSpace!==xe||Ae.toneMapping!==Et)&&(Wn=!0):(at=!0,Ae.__version=H.version);let jt=Ae.currentProgram;(at===!0||Wn===!0)&&(jt=Wn===!0?Ro(H,R,G,xe,Et):wi(H,R,G),O&&H.isNodeMaterial&&O.onUpdateProgram(H,jt,Ae));let Un=!1,Xn=!1,yn=!1,Qe=jt.getUniforms(),Lt=Ae.uniforms;if(W.useProgram(jt.program)&&(Un=!0,Xn=!0,yn=!0),H.id!==se&&(se=H.id,Xn=!0),Un||re!==g){W.buffers.depth.getReversed()&&g.reversedDepth!==!0&&(g._reversedDepth=!0,g.updateProjectionMatrix()),Qe.setValue(z,"projectionMatrix",g.projectionMatrix),Qe.setValue(z,"viewMatrix",g.matrixWorldInverse);let pt=Qe.map.cameraPosition;pt!==void 0&&pt.setValue(z,it.setFromMatrixPosition(g.matrixWorld)),St.logarithmicDepthBuffer&&Qe.setValue(z,"logDepthBufFC",2/(Math.log(g.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&Qe.setValue(z,"isOrthographic",g.isOrthographicCamera===!0),re!==g&&(re=g,Xn=!0,yn=!0)}if(Ae.needsLights&&(Zt.state.sunShadowMap.length>0&&Qe.setValue(z,"sunShadowMap",Zt.state.sunShadowMap,ue),Zt.state.directionalShadowMap.length>0&&Qe.setValue(z,"directionalShadowMap",Zt.state.directionalShadowMap,ue),Zt.state.spotShadowMap.length>0&&Qe.setValue(z,"spotShadowMap",Zt.state.spotShadowMap,ue),Zt.state.pointShadowMap.length>0&&Qe.setValue(z,"pointShadowMap",Zt.state.pointShadowMap,ue)),G.isSkinnedMesh){Qe.setOptional(z,G,"bindMatrix"),Qe.setOptional(z,G,"bindMatrixInverse");let _t=G.skeleton;_t&&(_t.boneTexture===null&&_t.computeBoneTexture(),Qe.setValue(z,"boneTexture",_t.boneTexture,ue))}G.isBatchedMesh&&(Qe.setOptional(z,G,"batchingTexture"),Qe.setValue(z,"batchingTexture",G._matricesTexture,ue),Qe.setOptional(z,G,"batchingIdTexture"),Qe.setValue(z,"batchingIdTexture",G._indirectTexture,ue),Qe.setOptional(z,G,"batchingColorTexture"),G._colorsTexture!==null&&Qe.setValue(z,"batchingColorTexture",G._colorsTexture,ue));let En=B.morphAttributes;if((En.position!==void 0||En.normal!==void 0||En.color!==void 0)&&D.update(G,B,jt),(Xn||Ae.receiveShadow!==G.receiveShadow)&&(Ae.receiveShadow=G.receiveShadow,Qe.setValue(z,"receiveShadow",G.receiveShadow)),(H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial)&&H.envMap===null&&R.environment!==null&&(Lt.envMapIntensity.value=R.environmentIntensity),Lt.dfgLUT!==void 0&&(Lt.dfgLUT.value=i_()),Xn){if(Qe.setValue(z,"toneMappingExposure",A.toneMappingExposure),Ae.needsLights&&Io(Lt,yn),ye&&H.fog===!0&&ee.refreshFogUniforms(Lt,ye),ee.refreshMaterialUniforms(Lt,H,fe,me,w.state.transmissionRenderTarget[g.id]),Ae.needsLights&&Ae.numLightProbeGrids>0){let _t=v,pt=0;for(let Tn of w.state.lightProbeGridArray)Tn.texture!==null&&(_t.textures[pt]=Tn.texture,_t.min[pt]=Tn.boundingBox.min,_t.max[pt]=Tn.boundingBox.max,_t.resolution[pt]=Tn.resolution,_t.intensity[pt]=Tn.intensity,pt++);for(let Tn in _t)_t[Tn].length=pt;Lt.probesSH.value=_t.textures,Lt.probesMin.value=_t.min,Lt.probesMax.value=_t.max,Lt.probesResolution.value=_t.resolution,Lt.probesIntensity.value=_t.intensity}mr.upload(z,Pr(Ae),Lt,ue)}if(H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(mr.upload(z,Pr(Ae),Lt,ue),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&Qe.setValue(z,"center",G.center),Qe.setValue(z,"modelViewMatrix",G.modelViewMatrix),Qe.setValue(z,"normalMatrix",G.normalMatrix),Qe.setValue(z,"modelMatrix",G.matrixWorld),H.uniformsGroups!==void 0){let _t=H.uniformsGroups;for(let pt=0,Tn=_t.length;pt<Tn;pt++){let Dr=_t[pt];de.update(Dr,jt),de.bind(Dr,jt)}}return jt}function Io(g,R){g.ambientLightColor.needsUpdate=R,g.sunLights.needsUpdate=R,g.sunLightShadows.needsUpdate=R,g.directionalLights.needsUpdate=R,g.directionalLightShadows.needsUpdate=R,g.pointLights.needsUpdate=R,g.pointLightShadows.needsUpdate=R,g.spotLights.needsUpdate=R,g.spotLightShadows.needsUpdate=R,g.rectAreaLights.needsUpdate=R,g.hemisphereLights.needsUpdate=R}function P(g){return g.isMeshLambertMaterial||g.isMeshToonMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isShadowMaterial||g.isShaderMaterial&&g.lights===!0}this.getActiveCubeFace=function(){return ie},this.getActiveMipmapLevel=function(){return q},this.getRenderTarget=function(){return ce},this.setRenderTargetTextures=function(g,R,B){let H=pe.get(g);H.__autoAllocateDepthBuffer=g.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),pe.get(g.texture).__webglTexture=R,pe.get(g.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:B,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(g,R){let B=pe.get(g);B.__webglFramebuffer=R,B.__useDefaultFramebuffer=R===void 0},this.setRenderTarget=function(g,R=0,B=0){ce=g,ie=R,q=B;let H=null,G=!1,ye=!1;if(g){let xe=pe.get(g);if(xe.__useDefaultFramebuffer!==void 0){W.bindFramebuffer(z.FRAMEBUFFER,xe.__webglFramebuffer),Ee.copy(g.viewport),Pe.copy(g.scissor),ae=g.scissorTest,W.viewport(Ee),W.scissor(Pe),W.setScissorTest(ae),se=-1;return}else if(xe.__webglFramebuffer===void 0)ue.setupRenderTarget(g);else if(xe.__hasExternalTextures)ue.rebindTextures(g,pe.get(g.texture).__webglTexture,pe.get(g.depthTexture).__webglTexture);else if(g.depthBuffer){let Oe=g.depthTexture;if(xe.__boundDepthTexture!==Oe){if(Oe!==null&&pe.has(Oe)&&(g.width!==Oe.image.width||g.height!==Oe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ue.setupDepthRenderbuffer(g)}}let we=g.texture;(we.isData3DTexture||we.isDataArrayTexture||we.isCompressedArrayTexture)&&(ye=!0);let De=pe.get(g).__webglFramebuffer;g.isWebGLCubeRenderTarget?(Array.isArray(De[R])?H=De[R][B]:H=De[R],G=!0):g.samples>0&&ue.useMultisampledRTT(g)===!1?H=pe.get(g).__webglMultisampledFramebuffer:Array.isArray(De)?H=De[B]:H=De,Ee.copy(g.viewport),Pe.copy(g.scissor),ae=g.scissorTest}else Ee.copy(Ue).multiplyScalar(fe).round(),Pe.copy(T).multiplyScalar(fe).round(),ae=Ve;if(B!==0&&(H=F),W.bindFramebuffer(z.FRAMEBUFFER,H)&&W.drawBuffers(g,H),W.viewport(Ee),W.scissor(Pe),W.setScissorTest(ae),G){let xe=pe.get(g.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+R,xe.__webglTexture,B)}else if(ye){let xe=R;for(let we=0;we<g.textures.length;we++){let De=pe.get(g.textures[we]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+we,De.__webglTexture,B,xe)}}else if(g!==null&&B!==0){let xe=pe.get(g.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,xe.__webglTexture,B)}se=-1};function le(g){let R=pe.get(g);return(R.__readFormat!==g.format||R.__readType!==g.type)&&(R.__readFormat=g.format,R.__readType=g.type,R.__formatReadable=St.textureFormatReadable(g.format),R.__typeReadable=St.textureTypeReadable(g.type)),R}this.readRenderTargetPixels=function(g,R,B,H,G,ye,Re,xe=0){if(!(g&&g.isWebGLRenderTarget)){Ge("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let we=pe.get(g).__webglFramebuffer;if(g.isWebGLCubeRenderTarget&&Re!==void 0&&(we=we[Re]),Array.isArray(we)&&(we=we[0]),we){let De=W.getBoundFramebuffer(z.READ_FRAMEBUFFER);W.bindFramebuffer(z.READ_FRAMEBUFFER,we);try{let Oe=g.textures[xe],Xe=Oe.format,Fe=Oe.type;g.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+xe);let qe=le(Oe);if(qe.__formatReadable===!1){Ge("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(qe.__typeReadable===!1){Ge("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}R>=0&&R<=g.width-H&&B>=0&&B<=g.height-G&&z.readPixels(R,B,H,G,ve.convert(Xe),ve.convert(Fe),ye)}finally{W.bindFramebuffer(z.READ_FRAMEBUFFER,De)}}},this.readRenderTargetPixelsAsync=async function(g,R,B,H,G,ye,Re,xe=0){if(!(g&&g.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let we=pe.get(g).__webglFramebuffer;if(g.isWebGLCubeRenderTarget&&Re!==void 0&&(we=we[Re]),Array.isArray(we)&&(we=we[0]),we)if(R>=0&&R<=g.width-H&&B>=0&&B<=g.height-G){let De=W.getBoundFramebuffer(z.READ_FRAMEBUFFER);W.bindFramebuffer(z.READ_FRAMEBUFFER,we);let Oe=g.textures[xe],Xe=Oe.format,Fe=Oe.type;g.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+xe);let qe=le(Oe);if(qe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(qe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let gt=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,gt),z.bufferData(z.PIXEL_PACK_BUFFER,ye.byteLength,z.STREAM_READ),z.readPixels(R,B,H,G,ve.convert(Xe),ve.convert(Fe),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),W.bindFramebuffer(z.READ_FRAMEBUFFER,De);let Et=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await ed(z,Et,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,gt),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,ye),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(gt),z.deleteSync(Et),ye}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(g,R=null,B=0){let H=Math.pow(2,-B),G=Math.floor(g.image.width*H),ye=Math.floor(g.image.height*H),Re=R!==null?R.x:0,xe=R!==null?R.y:0;ue.setTexture2D(g,0),W.activeTexture(z.TEXTURE0),z.copyTexSubImage2D(z.TEXTURE_2D,B,0,0,Re,xe,G,ye),W.unbindTexture()},this.copyTextureToTexture=function(g,R,B=null,H=null,G=0,ye=0){let Re,xe,we,De,Oe,Xe,Fe,qe,gt,Et=g.isCompressedTexture?g.mipmaps[ye]:g.image;if(B!==null)Re=B.max.x-B.min.x,xe=B.max.y-B.min.y,we=B.isBox3?B.max.z-B.min.z:1,De=B.min.x,Oe=B.min.y,Xe=B.isBox3?B.min.z:0;else{let Qe=Math.pow(2,-G);Re=Math.floor(g.width*Qe),xe=Math.floor(g.height*Qe),g.isDataArrayTexture?we=Et.depth:g.isData3DTexture?we=Math.floor(Et.depth*Qe):we=1,De=0,Oe=0,Xe=0}H!==null?(Fe=H.x,qe=H.y,gt=H.z):(Fe=0,qe=0,gt=0);let xt=ve.convert(R.format),Wt=ve.convert(R.type),Ae;R.isData3DTexture?(ue.setTexture3D(R,0),Ae=z.TEXTURE_3D):R.isDataArrayTexture||R.isCompressedArrayTexture?(ue.setTexture2DArray(R,0),Ae=z.TEXTURE_2D_ARRAY):(ue.setTexture2D(R,0),Ae=z.TEXTURE_2D),W.activeTexture(z.TEXTURE0),W.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,R.flipY),W.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),W.pixelStorei(z.UNPACK_ALIGNMENT,R.unpackAlignment);let Zt=W.getParameter(z.UNPACK_ROW_LENGTH),at=W.getParameter(z.UNPACK_IMAGE_HEIGHT),Wn=W.getParameter(z.UNPACK_SKIP_PIXELS),jt=W.getParameter(z.UNPACK_SKIP_ROWS),Un=W.getParameter(z.UNPACK_SKIP_IMAGES);W.pixelStorei(z.UNPACK_ROW_LENGTH,Et.width),W.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Et.height),W.pixelStorei(z.UNPACK_SKIP_PIXELS,De),W.pixelStorei(z.UNPACK_SKIP_ROWS,Oe),W.pixelStorei(z.UNPACK_SKIP_IMAGES,Xe);let Xn=g.isDataArrayTexture||g.isData3DTexture,yn=R.isDataArrayTexture||R.isData3DTexture;if(g.isDepthTexture){let Qe=pe.get(g),Lt=pe.get(R),En=pe.get(Qe.__renderTarget),_t=pe.get(Lt.__renderTarget);W.bindFramebuffer(z.READ_FRAMEBUFFER,En.__webglFramebuffer),W.bindFramebuffer(z.DRAW_FRAMEBUFFER,_t.__webglFramebuffer);for(let pt=0;pt<we;pt++)Xn&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,pe.get(g).__webglTexture,G,Xe+pt),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,pe.get(R).__webglTexture,ye,gt+pt)),z.blitFramebuffer(De,Oe,De+Re,Oe+xe,Fe,qe,Fe+Re,qe+xe,z.DEPTH_BUFFER_BIT,z.NEAREST);W.bindFramebuffer(z.READ_FRAMEBUFFER,null),W.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(G!==0||g.isRenderTargetTexture||pe.has(g)){let Qe=pe.get(g),Lt=pe.get(R);W.bindFramebuffer(z.READ_FRAMEBUFFER,X),W.bindFramebuffer(z.DRAW_FRAMEBUFFER,te);for(let En=0;En<we;En++)Xn?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Qe.__webglTexture,G,Xe+En):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Qe.__webglTexture,G),yn?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Lt.__webglTexture,ye,gt+En):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Lt.__webglTexture,ye),G!==0?z.blitFramebuffer(De,Oe,De+Re,Oe+xe,Fe,qe,Fe+Re,qe+xe,z.COLOR_BUFFER_BIT,z.NEAREST):yn?z.copyTexSubImage3D(Ae,ye,Fe,qe,gt+En,De,Oe,Re,xe):z.copyTexSubImage2D(Ae,ye,Fe,qe,De,Oe,Re,xe);W.bindFramebuffer(z.READ_FRAMEBUFFER,null),W.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else yn?g.isDataTexture||g.isData3DTexture?z.texSubImage3D(Ae,ye,Fe,qe,gt,Re,xe,we,xt,Wt,Et.data):R.isCompressedArrayTexture?z.compressedTexSubImage3D(Ae,ye,Fe,qe,gt,Et.width,Et.height,we,xt,Et.data):z.texSubImage3D(Ae,ye,Fe,qe,gt,Re,xe,we,xt,Wt,Et):g.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,ye,Fe,qe,Re,xe,xt,Wt,Et.data):g.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,ye,Fe,qe,Et.width,Et.height,xt,Et.data):z.texSubImage2D(z.TEXTURE_2D,ye,Fe,qe,Re,xe,xt,Wt,Et);W.pixelStorei(z.UNPACK_ROW_LENGTH,Zt),W.pixelStorei(z.UNPACK_IMAGE_HEIGHT,at),W.pixelStorei(z.UNPACK_SKIP_PIXELS,Wn),W.pixelStorei(z.UNPACK_SKIP_ROWS,jt),W.pixelStorei(z.UNPACK_SKIP_IMAGES,Un),ye===0&&R.generateMipmaps===!0&&R.mipmapsAutoUpdate===!0&&z.generateMipmap(Ae),W.unbindTexture()},this.initRenderTarget=function(g){pe.get(g).__webglFramebuffer===void 0&&ue.setupRenderTarget(g)},this.initTexture=function(g){g.isCubeTexture?ue.setTextureCube(g,0):g.isData3DTexture?ue.setTexture3D(g,0):g.isDataArrayTexture||g.isCompressedArrayTexture?ue.setTexture2DArray(g,0):ue.setTexture2D(g,0),W.unbindTexture()},this.resetState=function(){ie=0,q=0,ce=null,W.reset(),Me.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return On}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=st._getDrawingBufferColorSpace(e),t.unpackColorSpace=st._getUnpackColorSpace()}};var zn=[.6101936608636911,.7086119932610606,.3543059966305303],Bd=[[-.93,.52,-1.78],[.93,.52,-1.78],[-.93,.52,1.28],[.93,.52,1.28]],wh=[-.42,1.06,1.3],As={ute:5.2,gum1:11,gum2:11,gum3:8,spinifex:1.7,rock1:1.9,rock2:1.9,mound:3.4,dune:14},Eh={dinoRight:12,dinoLeft:12,stall:6,chest:4},zd=[2.073639537722758,-2.073639537722758],kd={dino:[0,.44,.2],pack:[0,.74,.2],cape:[0,.96,.17],roo:[0,.42,.18],cat:[0,.42,.2],shark:[0,.52,.18]},es={teal:"#189a93",alloy:"#c3c3d2",dark:"#2f2a48",tyre:"#37303a",hub:"#e9e4ec",red:"#ea2a20",cream:"#f6ecdd",seat:"#8a5a3c",shirt:"#dd2f26",navy:"#2c2f5c",skin:"#f3b48e",cheek:"#ee8a76",hair:"#5d3520",hat:"#a96a35",band:"#4a2c1c",yellow:"#f4bd1e",gold:"#f7bb1c",goldDeep:"#d98f0c",black:"#1d1820",bark:"#f0dcc0",barkPink:"#d9a583",leaf:"#7f9f4c",leafCool:"#8aa86a",dino:"#6fae45",dinoDark:"#4f8f38",dinoBelly:"#a9cf6d",shark:"#74808f",wood:"#9a5a2c",woodDark:"#7c4522",pink:"#f27fb2",purple:"#9b6bd3",blue:"#4b9be0",tongue:"#ec7f8c",spin:"#cdb552",spinTip:"#e6d58a",rock:"#efb888",rockRed:"#cf6a43",mound:"#c9592f",hill:"#e0704a",hillFar:"#df7f58",hillPale:"#ec8d5e",sand:"#ff9d5c",sandDeep:"#f58c4e",cloud:"#fbe0cc",orange:"#f58a1f",cape:"#ff9a1c",tray:"#c3c3d1",suitWhite:"#eceef3",steel:"#b4bece",steelDark:"#8490a6",hero:"#7b4fc6",heroTrim:"#ffb21e",roo:"#b87a45",rooLight:"#eccb9c",cowHat:"#d8a05a",felt:"#c39d72",plait:"#5a3a26",vest:"#7a4526",denim:"#4a78b8",fire:"#e2a52a",fireBand:"#f1f4d8",helmet:"#df3324",robe:"#5546b4",cat:"#f486b8",catTrim:"#a472dc",sharkSkin:"#75869a",sharkBelly:"#eaf0f5",spike:"#f7c52c",pirate:"#342c44",stripe:"#d8342c",boot:"#5b3a24",cuff:"#8a5a34",skirt:"#f58cc0",shoe:"#8e63cf",tie:"#ff6fae",sock:"#fbf3e4",leather:"#6b4128",kerchief:"#d93a2c",panel:"#8d98ab",button:"#3d8fe0"};var Ul=i=>{let e=[1,3,5].map(t=>parseInt(i.slice(t,t+2),16)/255);return new Z(e[0]*e[0],e[1]*e[1],e[2]*e[2])};var s_=new Z(Math.sin(.42),.17,-Math.cos(.42)).normalize(),Th="#f2b067",bt={uL:{value:new Z(...zn)},uSunDir:{value:s_},uSunC:{value:new Z(1.12,.9,.66)},uSkyC:{value:new Z(.4,.42,.56)},uGndC:{value:new Z(.46,.24,.16)},uRimC:{value:new Z(1,.55,.22)},uFogC:{value:Ul(Th)},uTex:{value:null},uDent:{value:null},uTime:{value:0},uStorm:{value:0},uFlash:{value:0},uShade:{value:1},uWet:{value:0}};function Hd(){let e=new Uint8Array(262144),t=[[8,.55],[21,.3],[47,.15]],n=new Float32Array(4096),s=7;for(let a=0;a<4096;a++)s=s*16807%2147483647,n[a]=s/2147483647;let r=(a,c,u)=>n[a*57+c*911+u*1733+a*c%13*71&4095],o=new Float32Array(256*256*4);for(let[a,c]of t)for(let u=0;u<256;u++){let m=u/256*a,h=Math.floor(m),x=(h+1)%a,_=m-h;_=_*_*(3-2*_);for(let S=0;S<256;S++){let d=S/256*a,f=Math.floor(d),M=(f+1)%a,I=d-f;I=I*I*(3-2*I);for(let v=0;v<4;v++){let C=r(f,h,v+a),w=r(M,h,v+a),p=r(f,x,v+a),b=r(M,x,v+a),L=C+(w-C)*I;o[(u*256+S)*4+v]+=c*(L+(p+(b-p)*I-L)*_)}}}for(let a=0;a<o.length;a++)e[a]=Math.max(0,Math.min(255,o[a]*255));let l=new hi(e,256,256,Sn);return l.wrapS=l.wrapT=fs,l.magFilter=qt,l.minFilter=fi,l.generateMipmaps=!0,l.anisotropy=2,l.needsUpdate=!0,l}function Vd(){let t=new Float32Array(262144),n=new Float32Array(512*512),s=new Uint8Array(512*512*4),r=11,o=()=>(r=r*16807%2147483647)/2147483647,l=(u,m,h)=>{let x=Float32Array.from({length:m*m},o);for(let _=0;_<512;_++){let S=_/512*m,d=S|0,f=(d+1)%m,M=S-d;M=M*M*(3-2*M);for(let I=0;I<512;I++){let v=I/512*m,C=v|0,w=(C+1)%m,p=v-C;p=p*p*(3-2*p);let b=x[d*m+C],L=x[d*m+w],A=x[f*m+C],U=x[f*m+w],O=b+(L-b)*p;u[_*512+I]+=h*(O+(A+(U-A)*p-O)*M-.5)}}};l(n,5,.75),l(n,13,.45),l(t,7,9),l(t,19,1.9),l(t,53,.3);for(let u=0;u<95;u++){let m=o()*6.283,h=Math.cos(m),x=Math.sin(m),_=24+o()*o()*36,S=_*(.62+o()*.25),d=Math.floor(o()*512),f=Math.floor(o()*512),M=_*(.1+o()*.09),I=u%3===0,v=Math.ceil(_*1.4);for(let C=-v;C<=v;C++)for(let w=-v;w<=v;w++){let p=(w*h+C*x)/_,b=(C*h-w*x)/S,L=p*p+b*b;if(L>1.9)continue;let A=(f+C&511)*512+(d+w&511),U=Math.sqrt(L),O=L<1?(1-L)*(1-L):0,F=Math.exp(-(U-1.02)*(U-1.02)*42);t[A]+=M*(.15*F-O),I&&L<.8&&(t[A]+=.26*(.8-L)*Math.sin(Math.hypot(p*_+.25*_,b*S*1.25)*1.25+.6*Math.sin(p*3)))}}let a=u=>Math.max(0,Math.min(255,Math.round(u*255)));for(let u=0;u<512;u++)for(let m=0;m<512;m++){let h=u*512+m,x=t[u*512+(m+1&511)]-t[u*512+(m-1&511)],_=t[(u+1&511)*512+m]-t[(u-1&511)*512+m];s[h*4]=a(.5+x*.42),s[h*4+1]=a(.5+_*.42),s[h*4+2]=a(.55+t[h]*.045),s[h*4+3]=a(.5+n[h])}let c=new hi(s,512,512,Sn);return c.wrapS=c.wrapT=fs,c.magFilter=qt,c.minFilter=fi,c.generateMipmaps=!0,c.anisotropy=2,c.needsUpdate=!0,c}var r_=`
attribute vec4 nrm; attribute vec4 col;
uniform vec3 uTint; uniform float uFreq; uniform float uHaze;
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
}`,Gd=`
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
    #ifdef WATER // ripples like long rolls of pale clay, drifting along the river
      vec2 p = vUv * 20.0; vec4 slow = texture2D(uTex, vUv * 0.35 + vec2(uTime * 0.004, 0.0), 3.0);
      float h = p.y * 2.5 + 1.1 * sin(p.x * 0.42 + uTime * 0.5) + 7.0 * (slow.r - 0.5), row = floor((h + 1.5708) / 6.2832);
      float seg = sin(p.x * 0.62 + row * 2.3 + uTime * 0.4 * (mod(row, 2.0) * 2.0 - 1.0)), d = (1.0 - sin(h)) * 1.25 + max(0.0, 0.35 - seg) * 1.5, aa = max(fwidth(d), 0.02);
      float roll = 1.0 - smoothstep(0.3 - aa, 0.3 + aa, d), shade = 1.0 - smoothstep(0.3, 0.75, d);
      float fine = 1.0 - smoothstep(0.35, 1.3, max(fwidth(h), fwidth(p.x) * 0.62)); roll = mix(0.10, roll, fine); shade = mix(0.16, shade, fine); // far away the ripples are thinner than a dot and would flicker, so they melt into the blue
      base = mix(base * (1.0 - 0.22 * shade), vec3(0.40, 0.72, 0.92), roll * 0.85); b *= 0.7; b.z -= cos(h) * roll * 1.6 * fine;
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
}`;function mt({tint:i=[1,1,1],lump:e=.5,freq:t=.62,glow:n=0,ground:s=!1,water:r=!1,neck:o=null,paint:l=!1,round:a=l,backdrop:c=!1,haze:u=.3}={}){let m=new Dt({vertexShader:r_,fragmentShader:Gd,defines:{},uniforms:{...bt,uTint:{value:new Z(...i)},uLump:{value:e},uFreq:{value:t},uGlow:{value:n},uHaze:{value:u}}});return(s||r)&&(m.defines.GROUND=1),r&&(m.defines.WATER=1),o&&(m.defines.NECK=1,m.uniforms.uP={value:o}),l&&(m.defines.PAINT=1,m.uniforms.uKind={value:0}),a&&(m.defines.ROUND=1),c&&(m.defines.BACKDROP=1),m}function Wd(i,e=.8){let t=mt({tint:i,lump:.25,freq:.4,glow:.42});return t.transparent=!0,t.depthWrite=!1,t.uniforms.uK={value:e},t.fragmentShader=Gd.replace("uniform float uLump","uniform float uK; uniform float uLump").replace("sqrt(max(c, 0.0)), 1.0","sqrt(max(c, 0.0)), smoothstep(0.05, 0.75, dot(normalize(vN), V)) * uK"),t}function xi(i,e=.62){return new Dt({blending:fr,blendSrc:Ms,blendDst:Ha,blendSrcAlpha:Ms,blendDstAlpha:bs,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3,uniforms:{map:{value:i},k:{value:e},uShade:bt.uShade},vertexShader:`varying vec3 vT; void main(){ mat4 m = modelMatrix;
      #ifdef USE_INSTANCING
        m = m * instanceMatrix;
      #endif
      vec4 w = m * vec4(position,1.0); vT = vec3(uv, 1.0 - smoothstep(60.0, 200.0, length(cameraPosition - w.xyz))); gl_Position = projectionMatrix * viewMatrix * w; }`,fragmentShader:"uniform sampler2D map; uniform float k, uShade; varying vec3 vT; void main(){ gl_FragColor = vec4(mix(vec3(1.0), vec3(0.36, 0.15, 0.27), texture2D(map, vT.xy).r * k * uShade * vT.z), 1.0); }"})}function Xd(){let i=new Ze(new Qr(1,32,24),new Dt({side:ln,depthWrite:!1,uniforms:{uTex:bt.uTex,uSunDir:bt.uSunDir,uFogC:bt.uFogC,uStorm:bt.uStorm,uFlash:bt.uFlash},vertexShader:"varying vec3 vD; void main(){ vD = position; vec4 p = projectionMatrix * mat4(mat3(viewMatrix)) * vec4(position, 1.0); gl_Position = p.xyww; }",fragmentShader:`varying vec3 vD; uniform vec3 uSunDir, uFogC; uniform float uStorm, uFlash; uniform sampler2D uTex;
      void main(){
        vec3 d = normalize(vD); float y = max(d.y, 0.0);
        vec3 c = mix(vec3(0.949,0.690,0.404), vec3(0.878,0.690,0.450), smoothstep(0.0, 0.10, y));
        c = mix(c, vec3(0.700,0.678,0.640), smoothstep(0.07, 0.20, y));
        c = mix(c, vec3(0.440,0.655,0.730), smoothstep(0.17, 0.30, y));
        c = mix(c, vec3(0.300,0.630,0.745), smoothstep(0.28, 0.48, y));
        float s = max(dot(d, uSunDir), 0.0);
        c += vec3(0.30, 0.16, 0.02) * pow(s, 14.0) * 0.55;
        float a = atan(d.y - uSunDir.y, d.x - uSunDir.x);
        float edge = 0.9918 + 0.00035 * sin(a * 3.0 + 1.0) + 0.0002 * sin(a * 7.0);
        c = mix(c, vec3(1.0, 0.925, 0.640) - (1.0 - s) * 4.0 * vec3(0.0, 0.8, 2.0), smoothstep(edge, edge + 0.0006, s));
        c = mix(c, mix(sqrt(uFogC), vec3(0.36, 0.39, 0.49), smoothstep(0.0, 0.30, y)), uStorm * 0.94) + uFlash * vec3(0.20, 0.19, 0.24); // clouds over; lightning glows softly
        c += (fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715)))) - 0.5) / 160.0;
        gl_FragColor = vec4(c, 1.0);
      }`}));return i.frustumCulled=!1,i.renderOrder=-10,i}function Ah(i){let e=new Uint32Array(i,0,1)[0],t=JSON.parse(new TextDecoder().decode(new Uint8Array(i,4,e))),n=4+e,s={};for(let r in t){let o=t[r],l=new Int16Array(i,n+o.p,o.n*4),a=new Float32Array(o.n*3),c=o.s/32767;for(let u=0;u<o.n;u++)a[u*3]=l[u*4]*c,a[u*3+1]=l[u*4+1]*c,a[u*3+2]=l[u*4+2]*c;s[r]={n:o.n,pos:a,nrm:new Int8Array(i,n+o.r,o.n*4),col:new Uint8Array(i,n+o.c,o.n*4),idx:new Uint16Array(i,n+o.i,o.t)}}return s}function Gt(i){let e=new an;return e.setAttribute("position",new Ht(i.pos,3)),e.setAttribute("nrm",new Ht(i.nrm,4,!0)),e.setAttribute("col",new Ht(i.col,4,!0)),e.setIndex(new Ht(i.idx,1)),e.computeBoundingSphere(),e}function Ni(i){let e=0,t=0;for(let o of i)e+=o.m.n,t+=o.m.idx.length;let n={n:e,pos:new Float32Array(e*3),nrm:new Int8Array(e*4),col:new Uint8Array(e*4),idx:e>65535?new Uint32Array(t):new Uint16Array(t)},s=0,r=0;for(let{m:o,x:l=0,y:a=0,z:c=0,s:u=1,r:m=0,tint:h=1}of i){let x=Math.cos(m)*u,_=Math.sin(m)*u,S=Math.cos(m),d=Math.sin(m);for(let f=0;f<o.n;f++){let M=s+f,I=o.pos[f*3],v=o.pos[f*3+2],C=o.nrm[f*4],w=o.nrm[f*4+2];n.pos[M*3]=I*x+v*_+l,n.pos[M*3+1]=o.pos[f*3+1]*u+a,n.pos[M*3+2]=v*x-I*_+c,n.nrm[M*4]=C*S+w*d,n.nrm[M*4+1]=o.nrm[f*4+1],n.nrm[M*4+2]=w*S-C*d,n.nrm[M*4+3]=o.nrm[f*4+3];for(let p=0;p<3;p++)n.col[M*4+p]=Math.min(255,o.col[f*4+p]*h);n.col[M*4+3]=o.col[f*4+3]}for(let f=0;f<o.idx.length;f++)n.idx[r+f]=o.idx[f]+s;s+=o.n,r+=o.idx.length}return n}var Ct=480,cn=60,Bt=4.7,Fi=450,o_=8,Bl=205,zl=275,Rh=160,qd=(i,e)=>(i=(i%Ct+Ct)%Ct,Math.abs(i-Fi)<17||Math.abs(i-Bl)<17&&Math.abs(e)<24||Math.abs(i-zl)<14&&e>2&&e<15||Math.abs(i-Rh)<14&&Math.abs(e)<9),ts=Math.PI*2/Ct,Yt=i=>15*Math.sin(ts*i)+6*Math.sin(3*ts*i+1),Rs=i=>15*ts*Math.cos(ts*i)+18*ts*Math.cos(3*ts*i+1),Ol=i=>()=>(i=i*16807%2147483647,i/2147483647),Jd=(i,e)=>.22*Math.sin(ts*17*i+e)+.14*Math.sin(ts*41*i+e*2.3),_i=i=>[1,3,5].map(e=>parseInt(i.slice(e,e+2),16)),Mn=_i("#ff9d5c"),Ui=_i("#c45f40"),Fl=_i("#ad4f36"),Yd=_i("#db7a50");function a_(i,e){let t=[[-75,0,0,Mn],[-32,0,0,Mn],[-14,0,0,Mn],[-Bt-.45,0,0,Mn,1],[-Bt-.2,.03,.3,Mn,1],[-Bt,.05,0,Mn,1],[-Bt+.03,.05,0,Yd,1],[-Bt+.22,.02,-.35,Ui,1],[-Bt+.5,0,0,Ui,1],[-1.55,0,0,Ui],[-1.25,0,-.1,Fl],[-.7,0,.1,Fl],[-.4,0,0,Ui],[.4,0,0,Ui],[.7,0,-.1,Fl],[1.25,0,.1,Fl],[1.55,0,0,Ui],[Bt-.5,0,0,Ui,2],[Bt-.22,.02,.35,Ui,2],[Bt-.03,.05,0,Yd,2],[Bt,.05,0,Mn,2],[Bt+.2,.03,-.3,Mn,2],[Bt+.45,0,0,Mn,2],[14,0,0,Mn],[32,0,0,Mn],[75,0,0,Mn]],n=(e+1)*t.length,s=new Float32Array(n*3),r=new Int8Array(n*4),o=new Uint8Array(n*4),l=[],a=0;for(let c=0;c<=e;c++)for(let u=0;u<t.length;u++,a++){let m=i*cn+c/e*cn,[h,x,_,S,d]=t[u];s.set([Yt(m)+h+(d?Jd(m,d):0),x,-c/e*cn],a*3);let f=Math.hypot(_,1);if(r.set([-_/f*127,127/f,0,127],a*4),o.set([S[0],S[1],S[2],255],a*4),c<e&&u<t.length-1){let M=a,I=a+t.length;l.push(M,M+1,I,I,M+1,I+1)}}return{n,pos:s,nrm:r,col:o,idx:new Uint16Array(l)}}function l_(i){let e=[230,185,145,115,92,75,60,48,38,30,24,18,14,11,8,6,Bt+.01,Bt,3,1.5],t=[...e.map(d=>-d),0,...e.slice().reverse()],n=_i("#c98350"),s=_i("#9c4a30"),r=_i("#3f9fd8"),o=_i("#2f86c6"),l=d=>Fi+6*Math.sin(d*.03)*Math.min(1,Math.abs(d)/14),a=d=>o_+1.4*Math.sin(d*.06+1)*Math.min(1,Math.abs(d)/10),c=[],u=[],m=[],h=[],x=(d,f,M,I,v)=>{let C=Math.abs(f)<Bt+.1&&Math.abs(f)>Bt-.1;c.push(Yt(d)+f+(C?Jd(d,f<0?1:2):0),M,-(d-420));let w=Math.hypot(1,I);u.push(0,127/w,I/w*127,127),m.push(...v,255)},_=d=>{let f=c.length/3;d.forEach((M,I)=>t.forEach((v,C)=>{if(M(v),I&&C){let w=f+I*t.length+C,p=w-t.length,b=c[w*3+2]<c[p*3+2];h.push(...b?[p-1,p,w-1,p,w,w-1]:[p-1,w-1,p,p,w-1,w])}}))},S=d=>Math.abs(d)<=Bt;if(i)_([-1,-.6,0,.6,1].map(d=>f=>x(l(f)+d*(a(f)-.1),f,.075,0,Math.abs(d)===1?r:o)));else for(let d of[-1,1])_([[3.6,-.03,0],[2.2,.1,-.1],[1.1,.2,0],[.3,.13,.35],[-.5,-.06,.3]].map(([f,M,I],v)=>C=>x(l(C)+d*(a(C)+f),C,M<0?M:M*(S(C)?.45:1),I*d*(S(C)?.5:1),S(C)?v>2?s:Ui:v>2?n:Mn)));return{n:c.length/3,pos:new Float32Array(c),nrm:new Int8Array(u),col:new Uint8Array(m),idx:new Uint16Array(h)}}function Zd(i,e,t,n=e){let s=Ol(i*7919+13),r=[2,3,5].map(_=>[_,s()*6.283,.13/Math.sqrt(_)*(.6+.8*s())]),o=18,l=[[1,-.02,1.4],[.975,.7,.8],[.9,1,.08]],a=[],c=[],u=[],m=[];l.forEach(([_,S,d],f)=>{for(let M=0;M<=o;M++){let I=M/o*Math.PI*2,v=_*r.reduce((w,[p,b,L])=>w+L*Math.sin(p*I+b),1),C=Math.hypot(1,d);if(a.push(Math.cos(I)*v,S*t,Math.sin(I)*v*.8),c.push(Math.cos(I)*d/C*127,127/C,Math.sin(I)*d/C*127,127),u.push(...f<2?n:e,f?255:190),f&&M<o){let w=f*(o+1)+M,p=w-o-1;m.push(p,w,p+1,p+1,w,w+1)}}});let h=a.length/3,x=(l.length-1)*(o+1);a.push(0,t*.92,0),c.push(0,127,0,127),u.push(...e,255);for(let _=0;_<o;_++)m.push(x+_,h,x+_+1);return{n:h+1,pos:new Float32Array(a),nrm:new Int8Array(c),col:new Uint8Array(u),idx:new Uint16Array(m)}}function c_(i,e){let t=i.length,n=new Float32Array(t*12),s=new Float32Array(t*8),r=new Uint16Array(t*6);i.forEach(({name:l,x:a,z:c,s:u},m)=>{let h=As[l]*u,x=e.indexOf(l),_=x%4/4,S=1-(x>>2)/4;[[-1,-1],[1,-1],[1,1],[-1,1]].forEach(([d,f],M)=>{n.set([a+d*h,.02,c+f*h],(m*4+M)*3),s.set([_+(d+1)/8,S-(f+1)/8],(m*4+M)*2)}),r.set([0,2,1,0,3,2].map(d=>d+m*4),m*6)});let o=new an;return o.setAttribute("position",new Ht(n,3)),o.setAttribute("uv",new Ht(s,2)),o.setIndex(new Ht(r,1)),o.computeBoundingSphere(),o}function $d(i,e,t){let n={ground:mt({ground:!0,lump:.42}),stuff:mt({lump:.5,freq:.24}),back:mt({backdrop:!0,lump:.5,freq:.011,haze:.3}),shade:xi(t,.6)};n.shade.depthTest=!1;let s=mt({water:!0,lump:.5}),r=mt({ground:!0,lump:.4}),o=Object.keys(As),l=[],a=[],c=_i("#3f97cc"),u=_i("#7cc3e6");for(let L=0;L<Ct/cn;L++){let A=Ol(1e3+L*77),U=[],O=[],F=[],X=[],te=[],ie=Ol(500+L*131),q=(N,Y,$,me,fe,Te,ke=.25)=>{for(let Ue=0;Ue<12;Ue++){let T=A()*cn,Ve=L*cn+T,He=Y*($+(me-$)*Math.pow(A(),1.4)),tt=fe+(Te-fe)*A(),Je=Yt(Ve)+He,At=-T,nt=(N.startsWith("gum")?5.5:1.6)*tt;if(!(qd(Ve,He)||Math.abs(He)-Math.abs(Rs(Ve))*2<$-.5||U.some(it=>Math.hypot(it.x-Je,it.z-At)<nt+it.room))){U.push({n:N,x:Je,z:At,s:tt,r:(A()-.5)*ke*2,tint:.94+A()*.1,room:nt*.6}),As[N]&&O.push({name:N,x:Je,z:At,s:tt});return}}},ce=()=>A()<.5?-1:1,se=N=>N[Math.floor(A()*N.length)];for(let N of[-1,1])if(ie()<.75){let Y=ie()*cn,$=L*cn+Y,me=N*(34+ie()*22),fe=.8+ie()*.6;if(Math.abs(($%Ct+Ct)%Ct-Fi)<32)continue;let Te=Yt($)+me;U.push({x:Te,z:-Y,room:11*fe}),X.push({x:Te,z:-Y,s:fe,r:(ie()-.5)*.9}),O.push({name:"dune",x:Te,z:-Y,s:fe})}for(let N=0;N<13;N++){let Y=ie()*cn,$=L*cn+Y,me=1.6+ie()*ie()*5,fe=ie()<.5?-1:1,Te=fe*(Bt+3.6+me*1.3+ie()*34);if(Math.abs(($%Ct+Ct)%Ct-Fi)<14+me*1.3||Math.abs(Te)-Math.abs(Rs($))*me<Bt+me*1.3)continue;let ke=[[238,124,68],[255,184,122],[226,112,62],[255,172,104]][Math.floor(ie()*4)];F.push({m:Zd(L*20+N,ke,.15/me),x:Yt($)+Te,z:-Y,s:me,r:ie()*6})}for(let N=0;N<5;N++){let Y=(N+.2+ie()*.6)*cn/5,$=L*cn+Y,me=.7+ie()*.9,fe=(ie()-.5)*2*(N%2?9:3.6);qd($,fe)||(te.push({m:Zd(L*9+N+700,c,.06/me,u),x:Yt($)+fe,z:-Y,s:me,r:ie()*6,y:.012}),a.push({s:$,o:fe,r:me}))}for(let N=0;N<6;N++)q(se(["gum1","gum2","gum3"]),N%2?1:-1,12,52,.85,1.2);for(let N=0;N<13;N++)q("spinifex",ce(),11,34,.8,1.45,3);for(let N=0;N<4;N++)q(se(["rock1","rock2"]),N%2?1:-1,12.8,28,.7,1.7);q("mound",ce(),13,26,.9,1.3);for(let N=0;N<26;N++){let Y=A()*cn,$=L*cn+Y,me=ce(),fe=me*(Bt+.5+A()*A()*6.5),Te=.12+A()*.24,ke=A()<.5?[205,98,62]:[240,188,138];Math.abs($-Fi)<13||U.push({n:"crumb",c:ke,x:Yt($)+fe,y:Te*.25,z:-Y,s:Te,r:A()*6,room:0})}let re=new vt,Ee=["","Far"].map(N=>{let Y=new vt,$=new Ze(Gt(Ni([{m:a_(L,N?24:60)},...F])),n.ground);if($.renderOrder=-7,Y.add($,new Ze(Gt(Ni(U.filter(me=>me.n).map(({n:me,c:fe,...Te})=>{let ke=e[me+N];return{...Te,m:fe?{...ke,col:ke.col.map((Ue,T)=>(T&3)===3?Ue:fe[T&3])}:ke}}))),n.stuff)),X.length){let me=new Ze(Gt(Ni(X.map(fe=>({...fe,m:e["dune"+N]})))),n.ground);me.renderOrder=-1,Y.add(me)}return re.add(Y),Y}),Pe=new Ze(c_(O,o),n.shade);if(Pe.renderOrder=-4,re.add(Pe),L===Math.floor(Fi/cn))for(let N of[!1,!0]){let Y=new Ze(Gt(l_(N)),N?s:n.ground);Y.renderOrder=N?-5:-6,re.add(Y)}let ae=new Ze(Gt(Ni(te)),r);ae.renderOrder=-5,ae.visible=!1,re.add(ae),i.add(re),l.push({g:re,detail:Ee,pool:ae})}let m=Ol(5),h=[];[[-.75,1,1],[-.2,2,.9],[.3,1,1.25],[.62,2,1.25],[1.25,1,.9],[1.9,2,1.1],[2.5,1,1.05],[3.1,2,1],[3.7,1,1.1],[4.35,2,1.2],[4.95,1,.8]].forEach(([L,A,U])=>h.push({m:e["hill"+A],x:Math.sin(L)*265,z:-Math.cos(L)*265,y:-1,s:U,r:-L}));let x=new Ze(Gt(Ni(h)),n.back);x.frustumCulled=!1;let _=[];for(let L=0;L<11;L++){let A=L/11*6.283+m()*.3-.2,U=42+m()*34;_.push({m:e[L%2?"cloud1":"cloud2"],x:Math.sin(A)*270,y:U,z:-Math.cos(A)*270,s:1.5+m()*1,r:-A})}let S=new Ze(Gt(Ni(_)),mt({backdrop:!0,lump:.6,freq:.09,haze:.12,glow:.1}));S.frustumCulled=!1;let d=40,f=[],M=[],I=[],v=[],C=[30,70,130,200,320];C.forEach((L,A)=>{for(let U=0;U<=d;U++){let O=U/d*Math.PI*2;if(f.push(Math.sin(O)*L,-.14,-Math.cos(O)*L),M.push(0,127,0,127),I.push(...Mn,255),A<C.length-1&&U<d){let F=A*(d+1)+U,X=F+d+1;v.push(F,F+1,X,X,F+1,X+1)}}});let w=new Ze(Gt({pos:new Float32Array(f),nrm:new Int8Array(M),col:new Uint8Array(I),idx:new Uint16Array(v)}),n.ground);w.frustumCulled=!1,w.renderOrder=-8;let p=Xd(),b=!1;return x.renderOrder=S.renderOrder=-9,i.add(x,S,w,p),{ground:n.ground,clouds:S.material,pools:a,rainy(L){for(let A of l)A.pool.visible=b||L},update(L,A,U){for(let O=0;O<l.length;O++){let F=O*cn-L;F-=Math.floor((F+200)/Ct)*Ct;let X=l[O],te=F>62||F<-cn-40;X.g.position.z=-(L+F),X.detail[0].visible=b||!te,X.detail[1].visible=b||te}x.position.set(A.x*.85,0,A.z),w.position.set(A.x,0,A.z),S.position.copy(x.position),S.rotation.y=U*.002},showAll(L){b=L;for(let A of l)A.pool.visible=L;for(let A of l)A.g.traverse(U=>{U.frustumCulled=!L})}}}var je,ns,_r;function yo(){if(je){je.state==="suspended"&&je.resume();return}let i=window.AudioContext||window.webkitAudioContext;if(!i)return;je=new i,ns=je.createGain(),ns.gain.value=.5,ns.connect(je.destination);let e=je.createOscillator(),t=je.createOscillator(),n=je.createBiquadFilter(),s=je.createGain(),r=je.createOscillator(),o=je.createGain();e.type="sawtooth",e.frequency.value=52,t.type="triangle",t.frequency.value=104,n.type="lowpass",n.frequency.value=260,s.gain.value=0,r.frequency.value=13,o.gain.value=.02,r.connect(o),o.connect(s.gain),e.connect(n),t.connect(n),n.connect(s),s.connect(ns),e.start(),t.start(),r.start(),_r={o1:e,o2:t,g:s,putt:r,pg:o}}function Ch(i,e){if(!je)return;let t=je.currentTime;_r.g.gain.setTargetAtTime(i?.075:0,t,.2),_r.pg.gain.setTargetAtTime(i?.025:0,t,.2),_r.o1.frequency.setTargetAtTime(50+e*16,t,.12),_r.o2.frequency.setTargetAtTime(100+e*32,t,.12),_r.putt.frequency.setTargetAtTime(12+e*5,t,.12)}function Nt(i,e,t,n,s="sine",r=1){if(!je)return;let o=je.currentTime+e,l=je.createOscillator(),a=je.createGain();l.type=s,l.frequency.setValueAtTime(i,o),r!==1&&l.frequency.exponentialRampToValueAtTime(i*r,o+t),a.gain.setValueAtTime(1e-4,o),a.gain.exponentialRampToValueAtTime(n,o+.008),a.gain.exponentialRampToValueAtTime(1e-4,o+t),l.connect(a),a.connect(ns),l.start(o),l.stop(o+t+.02)}var h_=[523,587,659,784,880,1047,1175,1319,1568,1760],Hl=i=>{let e=h_[i%10];Nt(e,0,.12,.3,"triangle"),Nt(e*1.5,.07,.35,.28,"triangle"),Nt(e*3,.07,.25,.06)},Is=()=>Nt(260,0,.12,.16,"sine",2.2),vr=()=>Nt(150,0,.12,.2,"sine",.6),So=()=>{Nt(420,0,.09,.3,"triangle",1.5),Nt(840,.06,.16,.2,"triangle")},Ps=()=>[523,659,784,1047,784,1047,1319].forEach((i,e)=>{Nt(i,.18+e*.1,e===6?.6:.16,.24,"triangle"),Nt(i/2,.18+e*.1,.16,.12,"square")}),Kd=i=>{je&&(i?je.suspend():je.resume())},kl,Cs,Ih=()=>{if(!kl){kl=je.createBuffer(1,je.sampleRate,je.sampleRate);let e=kl.getChannelData(0);for(let t=0;t<e.length;t++)e[t]=Math.random()*2-1}let i=je.createBufferSource();return i.buffer=kl,i.loop=!0,i};function Ph(i){if(!(!je||!Cs&&i<.01)){if(!Cs){let e=Ih(),t=je.createBiquadFilter(),n=je.createBiquadFilter(),s=je.createGain();n.type="highpass",n.frequency.value=700,t.type="lowpass",t.frequency.value=4200,s.gain.value=0,e.connect(n),n.connect(t),t.connect(s),s.connect(ns),e.start(),Cs={g:s,v:0}}Math.abs(i-Cs.v)<.02&&(i>0||Cs.v===0)||(Cs.v=i,Cs.g.gain.setTargetAtTime(i*.13,je.currentTime,.25))}}function Qd(i=1){if(!je)return;let e=je.currentTime,t=Ih(),n=je.createBiquadFilter(),s=je.createGain();t.playbackRate.value=.5,n.type="lowpass",n.frequency.setValueAtTime(260,e),n.frequency.exponentialRampToValueAtTime(90,e+3),s.gain.setValueAtTime(1e-4,e),[[.18,.75],[.42,.4],[.75,.62],[1.15,.3],[1.5,.42],[2.2,.14],[3.3,1e-4]].forEach(([r,o])=>s.gain.exponentialRampToValueAtTime(Math.max(1e-4,o*i),e+r)),t.connect(n),n.connect(s),s.connect(ns),t.start(e,Math.random()*.5),t.stop(e+3.4)}function is(i,e,t,n,s,r=1){if(!je)return;let o=je.currentTime+i,l=Ih(),a=je.createBiquadFilter(),c=je.createGain();a.type="bandpass",a.Q.value=r,a.frequency.setValueAtTime(n,o),a.frequency.exponentialRampToValueAtTime(s,o+e),c.gain.setValueAtTime(1e-4,o),c.gain.exponentialRampToValueAtTime(t,o+.015),c.gain.exponentialRampToValueAtTime(1e-4,o+e),l.connect(a),a.connect(c),c.connect(ns),l.start(o,Math.random()*.5),l.stop(o+e+.02)}var jd=()=>{is(0,.7,.5,1800,500,.7),is(.08,.5,.25,3500,1200,.8)},ef=()=>{Nt(150,0,.55,.3,"sawtooth",.7),Nt(226,.02,.5,.14,"triangle",.7)},tf=()=>{is(0,.12,.7,900,300,2),Nt(120,0,.14,.4,"triangle",.5),is(.14,.08,.4,700,300,2)},nf=()=>{for(let i=0;i<4;i++)is(.45+i*.32,.12,.35,650,350,2)},Lh=()=>{for(let i=0;i<6;i++)is(i*.07,.07,.35,i%2?2600:1700,i%2?1800:2600,5)},Mo=()=>{is(0,.25,.4,400,1500,3),Nt(180,.02,.2,.35,"sine",2.6),Nt(520,.2,.12,.25,"triangle",1.5)},bo=()=>{Nt(440,0,.16,.22,"triangle",.8),Nt(330,.15,.3,.22,"triangle",.7)},sf=i=>{for(let e=0;e<i;e++)Nt(1500+e*379%900,.06+e*.07,.14,.12,"triangle")},Vl=i=>{for(let e=0;e<i;e++)Nt(1100-e*60,e*.11,.12,.2,"triangle");Nt(1320,i*.11+.05,.4,.25,"triangle"),Nt(1980,i*.11+.05,.35,.12)},rf=()=>{Nt(190,0,.6,.12,"sawtooth",1.7),is(0,.5,.12,500,900,6)},Gl=()=>[1047,1319,1568,2093,2637,3136].forEach((i,e)=>Nt(i,.35+e*.07,.5,.13)),of=()=>{Nt(300,0,1.1,.25,"triangle",4),Nt(303,0,1.1,.15,"sine",4)};var bn=Ct*2+Rh,wo=[{at:Bl,side:-1},{at:Bl+Ct,side:1}],yr=[{at:Fi,sharks:1},{at:Fi+Ct,sharks:2}],Sr=[{at:zl},{at:zl+Ct}],u_=["hatBush","hatCap","hatPink"],af=bn-8.5,Xl=1.5,lf=1.5,d_=9.6,cf=5,{min:ss,max:vi,abs:kn,sin:dt,cos:ql,exp:f_,atan2:p_,asin:m_,floor:g_,PI:Hn,random:yi,sign:x_}=Math,vn=(i,e,t)=>i<e?e:i>t?t:i,Ls=(i,e,t)=>i+(e-i)*t,Oi=(i,e)=>1-f_(-i*e),Si=i=>(i=vn(i,0,1),i*i*(3-2*i)),Mi=(i=0,e=0,t=0)=>new Z(i,e,t),Dh=275;function hf({scene:i,M:e,geo:t,bigShadow:n,blob:s,G:r,ptr:o,camera:l,act:a}){let c=(W,be,pe)=>{let ue=new Ze(t[W]||(t[W]=Gt(e[W])),be);return ue.frustumCulled=!1,pe.add(ue),ue},u=(W,be=1)=>{let pe=Eh[W]*be,ue=new sn(pe*2,pe*2),E=Object.keys(Eh).indexOf(W),y=ue.attributes.uv;ue.rotateX(-Hn/2);for(let k=0;k<4;k++)y.setXY(k,(E+y.getX(k))/4,y.getY(k));let V=new Ze(ue,xi(n,.66));return V.position.y=.06,V.renderOrder=-4,V.frustumCulled=!1,i.add(V),V},m=W=>Yt(r.s+W-r.run),h=W=>-(r.s+W-r.run),x=mt({lump:.5,freq:.2,round:!0}),_=mt({lump:.4,freq:.6,round:!0}),S=[Mi(),Mi(),Mi(),Mi()],d=new vt;i.add(d),c("dinoBody",x,d),c("dinoNeck",mt({lump:.5,freq:.2,round:!0,neck:S}),d);let f=new vt;f.rotation.order="YXZ",d.add(f),c("dinoHead",_,f);let M=c("dinoJaw",_,f);M.position.set(0,-.08,0);let I=c("hatBush",_,f);I.visible=!1;let v=[u("dinoLeft"),u("dinoRight")],C=new sn(1,1);C.rotateX(-Hn/2);let w=new Ze(C,xi(s,.85));w.renderOrder=-3,w.frustumCulled=!1,i.add(w);let p=Mi(),b=Mi(),L=Mi(),A=Mi(),U=Mi(),O=null;function F(W,be){let pe=r.mode==="title",ue=wo.find((oe,ze)=>r.run<oe.at+34&&!(pe&&ze));if(d.visible=!!ue&&ue.at-r.run<Dh&&(!pe||kn(ue.at-r.run)<120),v.forEach((oe,ze)=>{oe.visible=d.visible&&(ue.side<0?ze===0:ze===1)}),w.visible=d.visible,!d.visible){O=null;return}let E=ue.side,y=m(ue.at)+E*10.6,V=h(ue.at+2.6),k=m(ue.at);(!O||O.d!==ue)&&(O={d:ue,t:99,how:null,lock:null},p.set(k+E*6.5,7.2,h(ue.at-1)),I.visible=!1),d.position.set(y,.06*dt(be*1.7),V),d.rotation.y=zd[E>0?0:1],v.forEach(oe=>{oe.position.x=y,oe.position.z=V});let j=(ue.at+1.3-r.run)/vi(r.speed,4);a.mateHead(U);let ee=3,ge=.08+.05*dt(be*2),ne=0;if(b.set(k+E*(6.2+.7*dt(be*.9)),7.1+.35*dt(be*1.3),h(ue.at-1)),L.copy(U),!pe&&!O.how){let oe=ze=>E*vn(E*ze,0,4.5);if(j<2.7&&j>.72)O.said||(O.said=!0,ef()),b.set(k+oe(r.o)+E*.5,5.3+.2*dt(be*6),h(ue.at-.6)),ee=4.5,ge=.35+.15*dt(be*7);else if(j<=.72){O.lock===null&&(O.lock=oe(r.o+r.vo*.12),O.rear=0),O.rear+=W,ge=.85;let ze=kn(r.o-O.lock),Se=ze<1.3?"hit":ze<2.9?"hat":"miss";j>.42?(b.set(k+O.lock+E*.8,6.4,h(ue.at-.2)),ee=9):(ee=13,j>.14||Se==="miss"?b.set(k+O.lock,Se==="miss"?1.9:4.6,h(ue.at)-.5):(b.copy(U),b.x+=E*.5,b.y+=Se==="hat"?1.75:2,b.z-=.7),L.set(b.x,b.y-3,b.z+1.2)),j<=0&&X(ue,Se==="hat"&&!r.hat?"miss":Se)}}if(O.how){O.t+=W;let oe=O.t;if(O.how==="hat"&&oe<2.3){b.set(k+E*Ls(1.5,3.2,Si(oe)),Ls(4.2,5.4,Si(oe*1.4)),h(ss(ue.at+5.5,r.run+1.5+oe*1.6))),ee=6,L.copy(l.position),ge=oe<.35?.1:.25+.25*dt(oe*20),ne=.12*dt(oe*10);let ze=oe<1.6?1-g_(vi(0,oe-.4)/.32)*.16:vi(0,1-(oe-1.6)*5);I.visible=ze>.02,I.scale.setScalar(1.5*vi(ze,.01));let Se=-1.15+.2*dt(oe*20),Ce=.8*ze;I.position.set(0,-.2-Ce*ql(Se),-1.75-.35*ze-Ce*dt(Se)),I.rotation.set(Se,0,0)}else O.how==="miss"&&oe<1.2?(b.set(k+O.lock+E*.4*Si(oe*2),oe<.45?1.8:3.4,h(ue.at)-.5),ee=8,L.set(b.x,oe<.45?-1.5:1.5,b.z+2),ne=oe>.45?.5*dt(oe*24):0,ge=.05+(oe>.45?.2:0)):O.how==="hit"&&oe<1.2?(b.set(k+E*3,5.6,h(ue.at+2)),ee=7,ge=.2+.2*kn(dt(oe*14))):I.visible=!1}p.lerp(b,Oi(ee,W)),p.y=vi(p.y,.7),d.updateMatrixWorld(),A.copy(p),d.worldToLocal(A),f.position.copy(A);let J=A.x,_e=A.y,Ie=A.z;A.copy(L),d.worldToLocal(A),A.x-=J,A.y-=_e,A.z-=Ie,A.normalize();let D=vn(p_(-A.x,-A.z),-1.5,1.5)*.8,K=vn(m_(vn(A.y,-1,1)),-1.2,.4),he=Oi(10,W);f.rotation.y+=(D+ne-f.rotation.y)*he,f.rotation.x+=(K-f.rotation.x)*he,f.rotation.z=ne*.6,M.rotation.x+=(-ge-M.rotation.x)*Oi(22,W),S[0].set(0,3.55,.1),S[3].set(J,_e,Ie);let ve=f.rotation.y,Me=f.rotation.x;S[2].set(J+dt(ve)*2.2*ql(Me),_e+vi(.5,-dt(Me)*2.4+.5),Ie+ql(ve)*2.2*ql(Me)),S[1].set(J*.12,vi(6.6,Ls(6.6,_e+.6,.35)),-2.9);let de=p.y/zn[1]*.6,Ne=vn(3.8-p.y*.2,1.8,3.6);w.position.set(p.x-zn[0]*de,.07,p.z-zn[2]*de),w.scale.set(Ne,1,Ne)}function X(W,be){O.how=be,O.t=0,tf(),be==="hat"?(I.geometry=t[r.hat],r.hat=null,r.lost=!0,r.shock=2,a.slow(2.6,1.9),nf(),a.count("hat")):be==="hit"?(a.hop(5),r.shock=1.2,a.slow(6,.7),a.spill(),a.count("hit")):(a.puffs(A.set(m(W.at)+O.lock,.3,h(W.at)),9),vr(),a.count("miss"))}let te=mt({lump:.45,freq:.35,round:!0}),ie=[0,1].map(()=>{let W=new vt;return c("shark",te,W),i.add(W),{g:W,o:4,dir:1,y:-3,v:0,dip:0}}),q=1.95,ce=1.75,se=.02,re=null,Ee=new Set;function Pe(W,be){let pe=r.mode==="title",ue=yr.find(k=>r.run<k.at+26),E=yr.indexOf(ue),y=ue&&ue.at-r.run<100,V=!1;if(ie.forEach((k,j)=>{if(k.g.visible=!!y&&j<ue.sharks,!k.g.visible){k.y=-3;return}let ee=ue.sharks>1?j?1.7:-5.6:-5.2,ge=ue.sharks>1?j?5.6:-1.7:5.2,ne=ue.at-r.run,J=re&&re.k===k,_e=Ls(ee,ge,.5+.5*dt(be*.8+j*2.2)),Ie=3.4;ne<-3&&(_e=vn(_e,ee,ge)),!pe&&ne<40&&ne>-1&&(r.mode==="collect"?_e=r.plan.cut===E&&j===0?vn(r.o,ee,ge):ue.sharks>1?j?ge:ee:r.dodge>0?ee+1:ge-1:(_e=vn(r.o,ee,ge),Ie=ue.sharks>1?2:2.4));let D=vn((_e-k.o)*3,-Ie,Ie);k.v+=(D-k.v)*Oi(5,W),J||(k.o+=k.v*W),kn(k.v)>.3&&(k.dir=x_(k.v)),k.dip=vi(0,k.dip-W);let K=-.95+.75*dt(be*4.2+j*2.6),he=ue.at,ve=!pe&&ne<7&&ne>-5&&kn(k.o-r.o)<3.2;if((k.dip>0||ve)&&(K=-3.4),J){let de=re.t,Ne=Si((de-.2)/.2)*(1-Si((de-1.5)/.22));K=Ls(-3.4,-.52+.26*dt(de*21),Ne),he=r.run+se,k.dir=1,k.v=0,k.o=r.o-.2+.45*dt(de*10.5)}k.y=J?K:k.y+(K-k.y)*Oi(ve?18:9,W),k.g.position.set(m(he)+k.o,k.y,h(he));let Me=k.dir>0?-Hn/2:Hn/2;if(k.turn=J?Me:(k.turn??Me)+(Me-(k.turn??Me))*Oi(8,W),k.g.rotation.set(0,k.turn+(J?0:.12*dt(be*7+j)),J?0:.08*dt(be*3.1)),k.drip=(k.drip||0)-W,k.drip<0&&k.y>-1.3&&(k.drip=.07,a.drops(A.set(k.g.position.x+(yi()-.5)*1.4,.15,k.g.position.z+(yi()-.5)*.5),1,1.6,!0)),!pe&&!re&&!Ee.has(E)&&r.run>=ue.at-.25&&j===ue.sharks-1){Ee.add(E);let de=ie.slice(0,ue.sharks).find(Ne=>kn(Ne.o-r.o)<1.65);de?(re={k:de,t:0},Lh(),a.slow(1.3,2.1),r.shock=2.3,a.count("cut")):a.count("swim")}}),ue&&kn(ue.at-r.run)<10&&(V=!0),re){let k=re.t;re.t+=W;let j=re.t;for(let ee of[.5,1,1.5])k<ee&&j>=ee&&Lh();k<.7&&j>=.7&&a.spill(),k<q&&j>=q&&Mo(),r.gap=j<q?ce*Si((j-.02)/.3)+.03*dt(j*40):ce*(1-Si((j-q)/.16))-.14*dt(vn((j-q-.16)/.3,0,1)*Hn),k<q+.16&&j>=q+.16&&(re.k.dip=2.5,a.hop(3.6),a.drops(A.set(m(r.run)+r.o,.3,h(r.run)),14,4)),j>q+.6&&(re=null,r.gap=0)}return V}let ae=new vt;i.add(ae),c("stall",mt({lump:.45,freq:.4,round:!0}),ae).scale.setScalar(lf);let N=u("stall",lf),Y=u_.map((W,be)=>{let pe=c(W,_,ae);return{n:W,m:pe,k:1.8,x:(be-1)*2.05}}),$=null,me=c("hatBush",_,i);me.visible=!1;function fe(W,be){let pe=Sr.find(E=>r.run<E.at+30);if(ae.visible=N.visible=r.mode!=="title"&&!!pe&&pe.at-r.run<Dh,!ae.visible)return;ae.position.set(m(pe.at)+d_,0,h(pe.at)),N.position.x=ae.position.x,N.position.z=ae.position.z,r.stage==="go"&&r.lost&&!$&&pe.at+1-r.run<.4&&pe.at+1-r.run>-3&&($={q:pe,t:0,pick:1,done:-1},r.stage="shop",document.body.classList.add("shop"),a.price(ss(cf,r.count)));let ue=$&&$.done<0;if($&&($.t+=W),ue&&o.seen){let E=Te();E>=0&&($.pick=E)}if(Y.forEach((E,y)=>{let V=ue&&$.pick===y,k=V?2.35:1.8;E.k+=(k-E.k)*Oi(12,W),E.m.visible=!($&&$.done>=0&&$.pick===y),E.m.scale.setScalar(E.k),E.m.position.set(E.x,2.03-.44*E.k+(V?.28+.12*kn(dt(be*5)):.03),.35),E.m.rotation.y=Hn+(V?.5*dt(be*3):.2*dt(be+y))}),$&&$.done>=0){let E=$.done;$.done+=W;let y=vn(($.done-.35)/.7,0,1);a.mateHead(U,!0);let V=Y[$.pick];y<1?(me.visible=!0,A.set(ae.position.x+V.x,1.3,ae.position.z+.35).lerp(U,Si(y)),A.y+=dt(y*Hn)*2.6,me.position.copy(A),me.scale.setScalar(Ls(2.2,1,y)),me.rotation.set(0,Hn+Si(y)*Hn*5,0)):(me.visible=!1,r.hat||(r.hat=V.n,r.lost=!1,a.party(1.4),Hl(6))),$.done>1.9&&($=null,r.stage="go",document.body.classList.remove("shop"))}}let Te=()=>{let W=-1,be=.34;return Y.forEach((pe,ue)=>{pe.m.getWorldPosition(A),A.y+=.5*pe.k,A.project(l);let E=Math.hypot((A.x-o.x)*l.aspect,A.y-o.y);E<be&&(be=E,W=ue)}),W},ke=new vt,Ue=new vt;i.add(ke),ke.scale.setScalar(Xl),ke.add(Ue),Ue.position.set(0,1.4,-1);let T=c("chestBase",mt({lump:.45,freq:.5,round:!0}),ke);T.geometry.computeBoundingBox();let Ve=T.geometry.boundingBox.max.x*Xl,He=T.geometry.boundingBox.max.z*Xl;c("chestLid",mt({lump:.45,freq:.5,round:!0}),Ue);let tt=u("chest",Xl),Je=new Ze(new sn(1,1),new Dt({transparent:!0,depthWrite:!1,blending:so,uniforms:{map:{value:s},k:{value:0}},vertexShader:"varying vec3 vT; void main(){ vec4 w = modelMatrix * vec4(position, 1.0); vT = vec3(uv, w.y); gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:"uniform sampler2D map; uniform float k; varying vec3 vT; void main(){ gl_FragColor = vec4(vec3(1.0, 0.8, 0.4) * texture2D(map, vT.xy).r * k * smoothstep(0.1, 1.5, vT.z), 1.0); }"}));Je.renderOrder=9,Je.frustumCulled=!1,i.add(Je);let At=9,nt=["flowerPink","flowerPurple","flowerBlue"].map(W=>{t[W]=Gt(e[W]);let be=new _s(t[W],mt({lump:.4,freq:.8,glow:.05}),At);return be.frustumCulled=!1,i.add(be),be}),it=[],Be={t:0,lid:0,vl:0,hopT:9},Ft=new Mt,Qt=new on,Vt=new Bn,z=Mi();function kt(W,be){for(let pe=0;pe<W;pe++)it.push({x:(yi()-.5)*2.6,y:2.4,z:(yi()-.5)*1.2,vx:(yi()-.5)*8,vy:be+yi()*4.5,vz:(yi()-.35)*6,r:yi()*6,w:(yi()-.5)*9,k:.55+yi()*.45,t:0});for(;it.length>At*3;)it.shift()}function ot(W,be){let pe=r.mode!=="title"&&bn-r.run<Dh;if(ke.visible=tt.visible=pe,Je.visible=pe&&Be.lid>.05,nt.forEach(ee=>{ee.visible=pe&&it.length>0}),!pe)return;let ue=m(bn),E=h(bn);Be.t+=W,Be.hopT+=W,r.stage==="go"&&r.run>=af-.4&&(r.stage="chest",Be.t=0,document.body.classList.add("chest"),Gl());let y=0,V=0,k=0;if(r.stage==="chest"){let ee=Be.t%1.5;V=ee<.5?.45*dt(ee/.5*Hn):0,k=ee<.5?.05*dt(ee*38):0,y=ee<.5?.12*dt(ee/.5*Hn):0}r.stage==="open"&&(y=1.95,Be.t>1.7&&(r.stage="leap",Be.t=0,of())),r.stage==="leap"&&(y=Be.t>1.32?0:1.95,Be.t>1.32&&!Be.shut&&(Be.shut=!0,Be.hopT=0,vr(),Gl(),kt(12,5)),Be.t>2.7&&(r.stage="end",document.body.classList.remove("chest"),document.body.classList.add("end"),Ps())),Be.hopT<.45&&(V=.7*dt(Be.hopT/.45*Hn),k=.07*dt(Be.hopT*40)),Be.vl+=((y-Be.lid)*160-Be.vl*13)*W,Be.lid=vi(0,Be.lid+Be.vl*W),Ue.rotation.x=-Be.lid,ke.position.set(ue,V,E),ke.rotation.z=k,tt.position.x=ue,tt.position.z=E,Je.position.set(ue,2.4,E-.2),Je.quaternion.copy(l.quaternion);let j=ss(1,Be.lid)*(1+.08*dt(be*9));Je.scale.set(9*j,9*j,1),Je.material.uniforms.k.value=.75*ss(1,Be.lid),it.forEach(ee=>{ee.t+=W;let ge=.16;(ee.y>ge||ee.vy>0)&&(ee.vy-=12*W,ee.x+=ee.vx*W,ee.y+=ee.vy*W,ee.z+=ee.vz*W,ee.r+=ee.w*W,ee.y<ge&&(ee.y=ge,ee.vy=ee.vy<-3?-ee.vy*.35:0,ee.vx*=.5,ee.vz*=.5,ee.vy||(ee.vx=ee.vz=0)))}),it.forEach((ee,ge)=>{if(ee.vy>0)return;let ne=.8*ee.k,J=Oi(7,W);for(let D=0;D<ge;D++){let K=it[D];if(K.vy>0)continue;let he=ee.x-K.x,ve=ee.z-K.z,Me=ne+.8*K.k,de=Math.hypot(he,ve)||.01;if(de>=Me)continue;let Ne=(Me-de)/de*.5*J;he=(he||.01)*Ne,ve*=Ne,ee.x+=he,ee.z+=ve,K.x-=he,K.z-=ve}let _e=Ve+ne-kn(ee.x),Ie=He+ne-kn(ee.z);_e>0&&Ie>0&&(_e<Ie?ee.x+=(ee.x<0?-_e:_e)*J*1.6:ee.z+=(ee.z<0?-Ie:Ie)*J*1.6)}),nt.forEach((ee,ge)=>{for(let ne=0;ne<At;ne++){let J=it[ne*3+ge];if(!J)Ft.makeScale(0,0,0);else{let _e=J.y<=.17?1:0;J.flat=(J.flat||0)+(_e-(J.flat||0))*Oi(8,W),Ft.compose(A.set(ue+J.x,J.y,E+J.z),Qt.setFromEuler(Vt.set(-1.35*J.flat,0,J.r)),z.setScalar(J.k*ss(1,J.t*6)))}ee.setMatrixAt(ne,Ft)}ee.instanceMatrix.needsUpdate=!0})}function St(W){if(r.stage==="shop"&&$&&$.done<0&&$.t>.5){if(W){let pe=Te();if(pe<0)return!0;$.pick=pe}let be=ss(cf,r.count);return $.done=0,me.geometry=t[Y[$.pick].n],a.pay(be,A.set(ae.position.x,2.4,ae.position.z)),Vl(be),a.price(0),!0}return r.stage==="chest"&&Be.t>.4?(r.stage="open",Be.t=0,Be.vl=6,rf(),Gl(),Ps(),kt(At*3,6),a.burst(A.set(m(bn),2.6,h(bn)),26,6),a.party(2),!0):r.stage!=="go"}return{press:St,skipShop(){$&&$.done<0&&($=null,r.stage="go",document.body.classList.remove("shop"),a.price(0))},pick(W){$&&$.done<0&&(o.seen=!1,$.pick=vn($.pick+W,0,2),Is())},fresh(){O=null,re=null,Ee.clear(),$=null,me.visible=I.visible=!1,it.length=0,Be={t:0,lid:0,vl:0,hopT:9};for(let W of ie)W.o=4,W.dip=0,W.y=-3;r.gap=0},speed(W){if(r.stage!=="go")return 0;let be=pe=>{let ue=pe-r.run;ue>-3&&(W=ss(W,vi(ue*1.5,.8)))};if(r.lost)for(let pe of Sr)r.run<pe.at+1.5&&be(pe.at+1.2);return r.run>bn-60&&be(af+.2),W},edge(W){let be=8.8,pe=(ue,E,y)=>{let V=kn(ue-r.run)-E;V<28&&(be=ss(be,Ls(y,8.8,Si(vn(V/28,0,1)))))};for(let ue of Sr)W>0&&pe(ue.at,5,5);for(let ue of wo)ue.side===W&&pe(ue.at,9,7.2);for(let ue of yr)pe(ue.at,9,7.2);return be},drift(W){if(r.run>bn-45)return 0;if(r.lost){for(let be of Sr)if(kn(be.at-6-r.run)<16)return 1.2}return r.mode!=="collect"||(wo.forEach((be,pe)=>{be.at-r.run<36&&r.run<be.at+3&&(W=-be.side*(r.plan.hat===pe?2:3.5))}),yr.forEach((be,pe)=>{let ue=be.at-r.run;ue<40&&ue>-4&&(ue>38&&(r.dodge=ie[0].o>0?-1:1),W=r.plan.cut===pe?ie[0].o:be.sharks>1?0:3.3*r.dodge)})),W},get lookAtStall(){return!!$},get cutting(){return!!re},step(W,be){F(W,be);let pe=Pe(W,be);return fe(W,be),ot(W,be),pe},leap(){return r.stage==="leap"?vn(Be.t/1.25,0,1):r.stage==="end"?1:-1},camera(W,be){if($)return W.set(m($.q.at)+4.9,4,h($.q.at)+12.4),be.set(m($.q.at)+6.4,2.35,h($.q.at)),!0;if(re&&re.t<q+.15)return W.set(m(r.run)+r.o+8.2,4.2,h(r.run)+6.2),be.set(m(r.run)+r.o-.3,1.2,h(r.run)+.2),!0;if(r.stage!=="go"&&r.stage!=="shop"){let pe=m(bn),ue=h(bn);return W.set(pe+9.6,5,ue+16.2),be.set(pe-1.2,r.stage==="end"?4.2:2.3,ue+3),!0}return!1},hint(W){return r.stage==="chest"&&Be.t>1?(W.set(m(bn)+.4,1.2,h(bn)+1.6),!0):$&&$.done<0&&$.t>2.5&&!o.seen?(Y[$.pick].m.getWorldPosition(W),W.y+=.4,!0):!1},showAll(W){for(let be of[d,w,...v,...ie.map(pe=>pe.g),ae,N,me,I,ke,tt,Je,...nt])be.visible=W;W&&it.push({x:0,y:1,z:0,vx:0,vy:0,vz:0,r:0,w:0,k:1,t:1})},test:{sharks:ie,get bite(){return O},get shop(){return $},get chest(){return Be},petals:it,hats:Y}}}var wr=["#f3b48e","#fbd3b6","#dc9c70","#bb7a4b","#8d5836","#633f29"],Ds=["#5d3520","#2b2226","#ecbd55","#cf6a2f","#9a6533","#e9e2d8","#f27fb2","#5a8fe0","#8d5fd0"],Us=[null,"#ea3a2c","#f58a1f","#f7c325","#5fb04a","#1fa39b","#3f86dd","#8a5fd0","#f27fb2","#3a3446","#f4eee4"],Bi={none:{},bush:{m:"hatBush",over:"top",dye:{hat:1,band:.45}},felt:{m:"hatFelt",over:"top",dye:{felt:1,plait:.45}},cap:{m:"hatCap",over:"top"},pink:{m:"hatPink",over:"top",dye:{pink:1}},dino:{m:"hatDino",over:"all",dye:{dino:1,dinoDark:.7}},astro:{m:"hatAstro",over:"all",dye:{suitWhite:1}},pirate:{m:"hatPirate",over:"top",dye:{pirate:1}},hero:{m:"hatHero",dye:{heroTrim:1}},cow:{m:"hatCow",over:"top",dye:{cowHat:1}},roo:{m:"hatRoo",over:"all",dye:{roo:1,rooLight:1.5}},fire:{m:"hatFire",over:"top",dye:{helmet:1}},cat:{m:"hatCat",over:"all",dye:{cat:1}},shark:{m:"hatShark",over:"all",dye:{sharkSkin:1}},knight:{m:"hatKnight",over:"all",dye:{stripe:1}},wizard:{m:"hatWizard",over:"top",dye:{robe:1}}},Mr={short:"hairShort",long:"hairLong",curly:"hairCurly",pigs:"hairPigs",spiky:"hairSpiky",bun:"hairBun",pony:"hairPony",bob:"hairBob",mohawk:"hairMohawk",bald:null},Ns={tee:{m:"body",arm:["shirt"],dye:{shirt:1}},stripes:{m:"bodyStripes",arm:["shirt"],dye:{shirt:1}},overalls:{m:"bodyOveralls",arm:["shirt"],dye:{shirt:1}},dino:{m:"bodyDino",back:"dino",arm:["dino","dino"],dye:{dino:1,dinoBelly:1.5}},astro:{m:"bodyAstro",back:"pack",arm:["suitWhite","button"],dye:{suitWhite:1}},pirate:{m:"bodyPirate",arm:["stripe"],dye:{stripe:1}},hero:{m:"bodyHero",back:"cape",arm:["hero","heroTrim"],dye:{hero:1}},cow:{m:"bodyCow",arm:["denim"],dye:{denim:1}},roo:{m:"bodyRoo",back:"roo",arm:["roo","roo"],dye:{roo:1,rooLight:1.5}},fire:{m:"bodyFire",arm:["fire","leather"],dye:{fire:1}},cat:{m:"bodyCat",back:"cat",arm:["cat","cat"],dye:{cat:1}},shark:{m:"bodyShark",back:"shark",arm:["sharkSkin","sharkSkin"],dye:{sharkSkin:1}},knight:{m:"bodyKnight",arm:["steel","steelDark"],dye:{button:1}},wizard:{m:"bodyWizard",arm:["robe"],dye:{robe:1}}},br={pants:{m:"legs"},shorts:{m:"legsShorts",bare:!0},skirt:{m:"legsSkirt",bare:!0,dye:{skirt:1}},dino:{m:"legsPaws",dye:{dino:1}},astro:{m:"legsBoots",paint:{navy:"suitWhite",boot:"panel",cuff:"button"},dye:{navy:1}},pirate:{m:"legsBoots",paint:{navy:"pirate",boot:"boot",cuff:"leather"}},hero:{m:"legsBoots",paint:{navy:"hero",boot:"heroTrim",cuff:"heroTrim"},dye:{navy:1}},cow:{m:"legsBoots",paint:{navy:"denim"},dye:{}},roo:{m:"legsPaws",paint:{dino:"roo"},dye:{dino:1}},fire:{m:"legsBoots",paint:{navy:"fire",boot:"pirate",cuff:"fireBand"},dye:{navy:1}},cat:{m:"legsPaws",paint:{dino:"cat"},dye:{dino:1}},shark:{m:"legsPaws",paint:{dino:"sharkSkin"},dye:{dino:1}},knight:{m:"legsBoots",paint:{navy:"steel",boot:"steelDark",cuff:"steel"}},wizard:{m:"legsRobe",dye:{robe:1}}},Er=[{id:"plain",wear:{hat:"bush",top:"tee",legs:"pants"}},{id:"dino"},{id:"astro"},{id:"pirate"},{id:"hero"},{id:"cow"},{id:"fire"},{id:"roo"},{id:"cat"},{id:"shark",price:30},{id:"knight",price:40},{id:"wizard",price:50}].map(i=>({...i,wear:i.wear||{hat:i.id,top:i.id,legs:i.id}})),Uh=[{hat:"bush",hair:"short",top:"tee",legs:"pants",skin:0,tint:0,dye:0},{hat:"bush",hair:"short",top:"tee",legs:"pants",skin:0,tint:0,dye:3}],bi=i=>[1,3,5].map(e=>parseInt(i.slice(e,e+2),16)),Nh=i=>i[0]<<16|i[1]<<8|i[2],__=(i,e)=>bi(i).map(t=>Math.round(e>1?t+(255-t)*(e-1):t*e));function Fh(i){let e={},t=new Map,n=s=>e[s]||(e[s]=Gt(i[s]));return{get(s,r){let o=r?Object.keys(r):[];if(!o.length)return n(s);let l=s+JSON.stringify(r),a=t.get(l);if(a)return a;let c=n(s),u=new Map(o.map(h=>[Nh(bi(es[h])),r[h]])),m=new Uint8Array(i[s].col);for(let h=0;h<m.length;h+=4){let x=u.get(m[h]<<16|m[h+1]<<8|m[h+2]);x&&(m[h]=x[0],m[h+1]=x[1],m[h+2]=x[2])}return a=new an,a.setAttribute("position",c.attributes.position),a.setAttribute("nrm",c.attributes.nrm),a.setAttribute("col",new Ht(m,4,!0)),a.setIndex(c.index),a.boundingSphere=c.boundingSphere,t.set(l,a),a}}}var Yl=(i,e)=>{let t={};for(let n in i.paint||{})t[n]=bi(es[i.paint[n]]);if(e)for(let n in i.dye||{})t[n]=__(e,i.dye[n]);return t},Oh=(i,e)=>{let t=Bi[e.hat];return t&&t.m?i.get(t.m,Yl(t,Us[e.dye])):null};function Eo(i,e,{seated:t=!1}={}){let n=new vt,s=new vt,r=new vt,o=new vt,l=d=>{let f=new Ze(i.get("face"),e);return f.frustumCulled=!1,d.add(f),f},a=l(n);n.add(s);let c=l(s);s.add(r,o),r.position.y=.98;let u=l(r),m=l(r),h=l(r),x=l(o),_=[-1,1].map(d=>{let f=l(s);return f.position.set(d*.27,.9,0),f});a.visible=!t,m.scale.set(1.015,1,1.015);let S={root:n,chest:s,head:r,legs:a,arms:_,back:o,hat:h,look:null,kind:null,wear(d,f){S.look=d;let M=Ns[d.top]||Ns.tee,I=br[d.legs]||br.pants,v=Us[d.dye],C=Yl(M,v),w=bi(wr[d.skin]);c.geometry=i.get(M.m,C),a.geometry=i.get(I.m,I.bare?{...Yl(I,v),skin:w}:Yl(I,v));let[p,b]=M.arm,L=A=>C[A]||bi(es[A]);_.forEach(A=>{A.geometry=i.get("arm",{shirt:L(p),skin:b?L(b):w})}),u.geometry=i.get("face",{skin:w,cheek:w.map((A,U)=>Math.round(A*[.98,.76,.83][U]))}),S.kind=M.back||null,x.visible=!!M.back&&!t,x.visible&&(x.geometry=i.get("back"+M.back[0].toUpperCase()+M.back.slice(1),M.back==="cape"?{}:C),o.position.set(...kd[M.back])),S.setHat(f?null:Oh(i,d),(Bi[d.hat]||{}).over)},air(d,f){if(!h.visible)return;let M=d>.02;if(h.position.y=.66*d+(M?.025*Math.sin(f*3)*d:0),h.rotation.set(.1*d,0,.1*d*Math.sin(f*2.1)),M===S.up)return;S.up=M;let I=Mr[S.look.hair],v=M?null:(Bi[S.look.hat]||{}).over;m.visible=!!I&&v!=="all",m.visible&&(m.geometry=i.get(v==="top"?I+"Hat":I,{hair:bi(Ds[S.look.tint])}))},setHat(d,f){S.up=!1,h.visible=!!d,d&&(h.geometry=d);let M=Mr[S.look.hair],I=d?f:null;if(m.visible=!!M&&I!=="all",m.visible&&(m.geometry=i.get(I==="top"?M+"Hat":M,{hair:bi(Ds[S.look.tint])})),t&&d){let v=d.boundingBox||(d.computeBoundingBox(),d.boundingBox),C=v.max.y>.76?.31/(v.max.y-.45):1;h.scale.y=C,h.position.y=.45*(1-C)}},sway(d,f){x.visible&&(S.kind==="cape"?o.rotation.set(-.02-f*.022-.05*Math.sin(d*9),0,.03*Math.sin(d*5)):S.kind!=="pack"?o.rotation.set(.05*Math.sin(d*7),.28*Math.sin(d*5),0):o.rotation.set(0,0,0))}};return S}var zi=[{id:"teal",c:"#189a93"},{id:"red",c:"#e23a2c"},{id:"yellow",c:"#f6b91d"},{id:"green",c:"#5aa83f"},{id:"blue",c:"#3a7fd8"},{id:"purple",c:"#8a5fd0"},{id:"pink",c:"#f07db0"},{id:"white",c:"#efe8dc"},{id:"flames",c:"#33293f",kind:2},{id:"spots",c:"#7cb944",kind:3},{id:"rainbow",c:"#ffffff",kind:1,price:30},{id:"gold",c:"#f7b91a",kind:4,price:60}];function uf(i,e){let t=(l,a)=>{let c=i.get(l),u=Nh(bi(es[a])),m=e[l].col,h=[],x=[],_=c.index.array;for(let S=0;S<_.length;S+=3){let d=_[S]*4;(Nh([m[d],m[d+1],m[d+2]])===u?h:x).push(_[S],_[S+1],_[S+2])}return[h,x].map(S=>{let d=new an;for(let f of["position","nrm","col"])d.setAttribute(f,c.attributes[f]);return d.setIndex(S),d})},[n,s]=t("uteFront","teal"),[r,o]=t("uteBack","tray");return{panels:n,front:s,tray:r,back:o}}function df(){let i=["teal","tray"].map(t=>{let n=mt({lump:.45,freq:.36,paint:!0});return n.userData.own=bi(es[t]).map(s=>s/255),n}),e=t=>{let n=zi.find(r=>r.id===t)||zi[0],s=bi(n.c).map(r=>r/255);i.forEach((r,o)=>{let l=o===1&&!n.kind,a=l?r.userData.own:s;r.uniforms.uTint.value.set(...a.map((c,u)=>(c/r.userData.own[u])**2)),r.uniforms.uKind.value=l?0:n.kind||0})};return e("teal"),{mats:i,set:e}}var ff="outback-treasure-hunt",et={coins:0,owned:[],looks:Uh.map(i=>({...i})),ute:"teal",storm:!1},Bh=(i,e)=>Number.isInteger(i)&&i>=0&&i<e?i:0,v_=(i,e)=>{i=i&&typeof i=="object"?i:{};let t=(n,s)=>Object.prototype.hasOwnProperty.call(s,i[n])?i[n]:e[n];return{hat:t("hat",Bi),hair:t("hair",Mr),top:t("top",Ns),legs:t("legs",br),skin:Bh(i.skin,wr.length),tint:Bh(i.tint,Ds.length),dye:i.dye===void 0?e.dye:Bh(i.dye,Us.length)}};try{let i=JSON.parse(localStorage.getItem(ff));if(i&&typeof i=="object"){et.coins=Number.isInteger(i.coins)&&i.coins>=0?Math.min(i.coins,99999):0;let e=[...Er,...zi].filter(t=>t.price).map(t=>t.id);et.owned=Array.isArray(i.owned)?e.filter(t=>i.owned.includes(t)):[],et.storm=i.storm===!0,et.looks=Uh.map((t,n)=>v_(Array.isArray(i.looks)?i.looks[n]:null,t)),zi.some(t=>t.id===i.ute&&(!t.price||et.owned.includes(t.id)))&&(et.ute=i.ute)}}catch{}var Zl=0,Tr=()=>{clearTimeout(Zl),Zl=0;try{localStorage.setItem(ff,JSON.stringify(et))}catch{}},Jl=()=>{Zl||(Zl=setTimeout(Tr,1500))};addEventListener("pagehide",Tr);document.addEventListener("visibilitychange",()=>{document.hidden&&Tr()});var y_=[.88,.604,.852,.8,.904,.768,.855,.788,.809,.843],Fs=(i,e)=>{let t=String(e);i.dataset.n!==t&&(i.dataset.n=t,i.setAttribute("aria-label",t),i.setAttribute("role","img"),i.replaceChildren(...[...t].map(n=>{let s=document.createElement("i"),r=y_[n];return s.className="digit",s.style.backgroundPosition=`${n*100/9}% 0`,s.style.margin=`-.1em ${((r-1.2)/2).toFixed(3)}em`,s})))};var Vn=i=>document.getElementById(i),{sin:pn,cos:$l,PI:Ar,min:zh,max:pf,exp:xf,abs:mf}=Math,gf=(i,e)=>1-xf(-i*e),Kl=["hat","hair","top","legs"],S_={hat:Bi,hair:Mr,top:Ns,legs:br};function _f({kit:i,near:e,blob:t,ute:n,paint:s,onDone:r,onCoins:o}){let l=new ms,a=new rn(17,16/9,1,200),c=Vn("builder"),u=new Ze(new sn(2,2),new Dt({depthWrite:!1,depthTest:!1,uniforms:{a:{value:1.78}},vertexShader:"varying vec2 p; void main(){ p = position.xy; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:`uniform float a; varying vec2 p; void main(){ float d = length((p - vec2(-0.49, 0.05)) * vec2(a, 1.15)); vec3 c = mix(vec3(1.0, 0.90, 0.66), vec3(0.95, 0.66, 0.40), smoothstep(0.1, 1.5, d)); c = mix(c, vec3(0.86, 0.50, 0.33), smoothstep(-0.55, -1.25, p.y) * 0.8);
      c += (fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715)))) - 0.5) / 160.0; gl_FragColor = vec4(c, 1.0); }`}));u.renderOrder=-10,u.frustumCulled=!1,l.add(u);let m=mt({lump:.4,freq:.7,round:!0}),h=Eo(e,m),x=new Ze(i.get("stand"),mt({lump:.4,freq:.4,round:!0}));l.add(h.root,x);let _=new sn(1,1);_.rotateX(-Ar/2);let S=new Ze(_,xi(t,.8));S.position.y=.012,S.renderOrder=-4,x.renderOrder=-8,l.add(S);let d=new Z(0,-1,0),f=new Z,M=new on,I=new Z,v={on:!1,who:0,t:0,air:0,up:0,pop:9,party:0,home:null,look:null,before:null,ute:"teal",turn:0},C=(ae,N)=>{let Y=document.createElement("div");Y.innerHTML=ae;let $=Y.firstElementChild;return N.appendChild($),$},w=Kl.flatMap((ae,N)=>[-1,1].map(Y=>{let $=C(`<button class="arr r${N} ${Y<0?"l":""}" aria-label="${Y<0?"previous":"next"} ${ae}"><img src="${c.dataset.arrow}" alt=""></button>`,c);return $.onclick=()=>se(ae,Y),$}));Kl.forEach((ae,N)=>{let Y=C(`<img class="what r${N}" src="${c.dataset[ae]}" alt="">`,c);Y.onclick=()=>se(ae,1)});let p=Array.from({length:12},(ae,N)=>{let Y=C('<button class="tile"><i></i><span></span></button>',Vn("shelf"));return Y.onclick=()=>re(N),Y}),L=["skin","tint","dye"].map(ae=>{let N=Vn("pot-"+ae);return N.onclick=()=>Ee(ae),N}).map(ae=>{let N=ae.querySelector("canvas"),Y=N.getContext("2d"),$=new Image,me="#fff",fe=()=>{if(!$.naturalWidth)return;let[Te,ke]=[N.width,N.height];Y.globalCompositeOperation="source-over",Y.clearRect(0,0,Te,ke),Y.drawImage($,0,0,Te,ke),Y.globalCompositeOperation="multiply",Y.fillStyle=me,Y.fillRect(0,0,Te,ke),Y.globalCompositeOperation="destination-in",Y.drawImage($,0,0,Te,ke)};return $.onload=fe,$.src=N.dataset.pot,Te=>{Te!==me&&(me=Te,fe())}}),A=[0,1,2].map(ae=>{let N=Vn("who"+ae);return N.onclick=()=>{v.who!==ae&&(X(),ie(ae),So())},N});Vn("done").onclick=()=>{X(),te(),r()},Vn("buy").onclick=Pe;let U=ae=>!ae.price||et.owned.includes(ae.id),O=ae=>Er.find(N=>N.id===ae&&!U(N)),F=()=>v.who===2?zi.find(ae=>ae.id===v.ute&&!U(ae)):v.look&&["hat","top","legs"].map(ae=>O(v.look[ae])).find(Boolean);function X(){if(v.who===2)F()&&(v.ute=et.ute),et.ute=v.ute,s.set(v.ute);else if(v.look){for(let ae of["hat","top","legs"])O(v.look[ae])&&(v.look[ae]=v.before[ae]);et.looks[v.who]=v.look}}let te=()=>Tr();function ie(ae){v.who=ae,v.ute=et.ute,ae<2?(v.look={...et.looks[ae]},v.before={...v.look},h.wear(v.look)):v.look=null,h.root.visible=ae<2,n.visible=ae===2,v.pop=0,c.classList.toggle("car",ae===2),A.forEach((N,Y)=>N.classList.toggle("on",Y===ae)),q()}function q(){let ae=v.who===2?zi:Er,N=F();if(p.forEach((Y,$)=>{let me=ae[$],fe=$+(v.who===2?12:0),Te=v.who===2?v.ute===me.id:Kl.every(ke=>ke==="hair"||v.look[ke]===me.wear[ke]);Y.firstChild.style.backgroundPosition=`${fe%6*20}% ${Math.floor(fe/6)*100/3}%`,Y.classList.toggle("on",Te),U(me)?(Y.lastChild.textContent="",delete Y.lastChild.dataset.n):Fs(Y.lastChild,me.price),Y.setAttribute("aria-label",me.id)}),v.look){let Y=Ns[v.look.top],$=es[Object.keys(Y.dye)[0]];[wr[v.look.skin],Ds[v.look.tint],Us[v.look.dye]||$].forEach((me,fe)=>L[fe](me))}Vn("buy").style.display=N?"":"none",N&&(Fs(Vn("cost2"),N.price),Vn("buy").classList.toggle("poor",et.coins<N.price)),Fs(Vn("jar"),et.coins)}let ce=()=>{v.look?h.wear(v.look):s.set(v.ute),v.pop=0,q()};function se(ae,N){{let Y=Object.keys(S_[ae]).filter(me=>!O(me)),$=Y.indexOf(v.look[ae]);v.look[ae]=Y[($+N+Y.length)%Y.length]}v.air=ae==="hair"?4:0,Is(),ce()}function re(ae){if(v.who===2){let N=zi[ae];if(v.ute===N.id&&!U(N))return Pe();v.ute=N.id}else{let N=Er[ae];if(!U(N)&&Kl.every(Y=>Y==="hair"||v.look[Y]===N.wear[Y]))return Pe();Object.assign(v.look,N.wear,{dye:ae?0:v.look.dye})}v.air=0,Mo(),ce()}function Ee(ae){let N={skin:wr,tint:Ds,dye:Us}[ae].length;v.air=ae==="tint"?4:0,ae==="tint"&&v.look.hair==="bald"?v.look.hair="short":v.look[ae]=(v.look[ae]+1)%N,Mo(),ce()}function Pe(){let ae=F();if(!ae)return;let N=Y=>{Y.classList.remove("no"),Y.offsetWidth,Y.classList.add("no")};if(et.coins<ae.price){bo(),N(Vn("buy")),N(Vn("jar").parentNode);return}et.coins-=ae.price,et.owned.push(ae.id),o(),Vl(zh(8,ae.price)),Ps(),v.party=2.2,v.pop=0,X(),Tr(),q()}return{S:v,scene:l,camera:a,redress(){v.look&&h.wear(v.look)},open(ae=0){v.on=!0,v.t=0,v.air=v.up=0,v.home=n.parent,l.add(n),n.position.set(0,0,0),n.rotation.set(0,0,0),n.scale.set(1,1,1);for(let N of n.children)N.position.z=0,N.rotation.x=0;document.body.classList.add("build"),ie(ae)},close(){v.on=!1,v.home.add(n),n.visible=!0,document.body.classList.remove("build")},step(ae){v.t+=ae,v.pop+=ae,v.party=pf(0,v.party-ae);let N=v.t,Y=v.who===2,$=innerHeight,me=zh($/100,innerWidth/178),fe=Y?8.4:3.3,Te=Y?28.7:11.3;bt.uTime.value=N;let ke=v.pop<.55?pn(v.pop/.55*Ar):0,Ue=v.pop<.9?.1*pn(v.pop*16)*xf(-v.pop*4):0;if(Y)n.position.y=.22*ke+(v.party>0?.2*mf(pn(N*9)):0),n.scale.set(1-Ue*.3,1+Ue*.7,1-Ue*.3);else{let Ft=zh(1,v.pop/.75),Qt=(1-(1-Ft)*(1-Ft))*Ar*2,Vt=v.party>0;h.root.rotation.y=Ar+.35+.42*pn(N*.6)+(v.pop<.75?Qt:0),h.root.position.y=.24*ke+(Vt?.18*mf(pn(N*9)):0),h.root.scale.set(1-Ue*.5,1+Ue,1-Ue*.5),h.head.rotation.set(0,.1*pn(N*.9),.05*pn(N*1.7)),h.legs.rotation.y=0,h.sway(N,3+4*ke),v.air=pf(0,v.air-ae),v.up+=((v.air>0?1:0)-v.up)*gf(v.air>0?9:12,ae),!v.air&&v.up<.02&&(v.up=0),h.air(v.up,N),h.arms.forEach((z,kt)=>{let ot=kt?1:-1;Vt||v.pop<.5?f.set(ot*(.6+.2*pn(N*16)),1,.1):kt&&N%9<1.6?f.set(.7+.3*pn(N*9),1,-.15):f.set(ot*.62,-.8+.05*pn(N*2.2),-.05),M.setFromUnitVectors(d,f.normalize()),z.quaternion.slerp(M,gf(12,ae))})}let T=Y?3.75:.86;x.scale.set(T,Y?1.6:1,T),S.scale.set(Y?4.6:1.35,1,Y?7.6:1.35),S.position.y=Y?.03:.014;let Ve=Y?Ar+.8+.55*pn(N*.45):.35,He=43.5/100*fe,tt=Y?.3:.12,Je=$l(Ve),At=Y?pn(Ve):-pn(Ve),nt=Y?-pn(Ve):pn(Ve),it=$l(Ve),Be=Y?1.75:1.3;a.aspect=innerWidth/$,a.fov=2*Math.atan(fe/2*($/(100*me))/Te)*180/Ar,a.near=Te*.7,a.far=Te*1.5,a.updateProjectionMatrix(),u.material.uniforms.a.value=a.aspect,I.set(Je*He,Be,At*He),a.position.set(I.x+nt*Te*$l(tt),Be+pn(tt)*Te,I.z+it*Te*$l(tt)),a.lookAt(I)}}}var{min:UM,max:M_,sin:vf,cos:yf,random:Os}=Math,b_=i=>i<0?0:i>1?1:i,Ql=i=>(i=b_(i),i*i*(3-2*i)),To=(...i)=>new Z(...i),Hh={uSunC:To(.56,.52,.54),uSkyC:To(.46,.48,.58),uGndC:To(.36,.25,.22),uRimC:To(.34,.33,.42),uFogC:Ul("#ad948f")},w_=Object.fromEntries(Object.keys(Hh).map(i=>[i,i==="uFogC"?Ul(Th):bt[i].value.clone()])),Sf=40;function kh(i,e,t){let n=Gt(i),s=new no;s.index=n.index,s.setAttribute("position",n.attributes.position),s.setAttribute("nrm",n.attributes.nrm),s.instanceCount=e;let r=new Float32Array(e*4),o=11;for(let a=0;a<r.length;a++)o=o*16807%2147483647,r[a]=a%4===3?((a-3)/4+.5)/e:o/2147483647;s.setAttribute("seed",new xs(r,4));let l=new Ze(s,new Dt({uniforms:{uTime:bt.uTime,uL:bt.uL,uSunC:bt.uSunC,uSkyC:bt.uSkyC,uGndC:bt.uGndC,uFogC:bt.uFogC,uDent:bt.uDent,uRain:{value:0}},vertexShader:`attribute vec4 seed, nrm; uniform float uTime, uRain; varying vec3 vN, vC; varying vec2 vT; varying float vF;
      vec2 around(vec2 p){ return vec2(mod(p.x - cameraPosition.x, 40.0) - 20.0 + cameraPosition.x, mod(p.y - cameraPosition.z, ${Sf}.0) - 35.0 + cameraPosition.z); }
      mat2 turn(float a){ float c = cos(a), s = sin(a); return mat2(c, s, -s, c); }
      void main(){ vec3 w, N = nrm.xyz; ${t} vN = N; vT = (position.xy + position.zz * vec2(0.55, 0.45)) * 0.17 + seed.xz * 7.0; float shade = fract(seed.y * 23.0); vC = mix(vec3(0.055, 0.21, 0.44), vec3(0.13, 0.36, 0.58), shade); vF = smoothstep(70.0, 270.0, distance(w, cameraPosition)) * 0.92; gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.0); }`,fragmentShader:`uniform sampler2D uDent; uniform vec3 uL, uSunC, uSkyC, uGndC, uFogC; varying vec3 vN, vC; varying vec2 vT; varying float vF;
      void main(){ vec4 t = texture2D(uDent, vT); vec3 N = normalize(normalize(vN) + vec3(0.5 - t.x, 0.5 - t.y, t.x - 0.5) * 1.5); vec3 sun = clamp(dot(N, uL) * vec3(0.74, 0.80, 0.83) + vec3(0.26, 0.20, 0.17), 0.0, 1.0);
      vec3 c = vC * (0.80 + 0.4 * t.z) * (uSunC * sun * 1.25 + mix(uGndC, uSkyC, N.y * 0.5 + 0.5) + 0.07); gl_FragColor = vec4(sqrt(mix(c, uFogC, vF)), 1.0); }`}));return l.frustumCulled=!1,l.visible=!1,l}var E_={blending:fr,blendSrc:ro,blendDst:oo,blendSrcAlpha:Ms,blendDstAlpha:bs,depthWrite:!1};function Mf({scene:i,M:e,world:t,camera:n}){let s=(p,b,L,A)=>`float big = fract(seed.x * 53.0); vec2 q = ${p===40?"around(seed.xz * 40.0)":`vec2(mod(seed.x * ${p}.0 - cameraPosition.x, ${p}.0) - ${p/2}.0 + cameraPosition.x, mod(seed.z * 120.0 - cameraPosition.z, 120.0) - 122.0 + cameraPosition.z)`}; float y = mod(seed.y * ${b}.0 - uTime * (14.0 + 5.0 * big), ${b}.0);
    float k = smoothstep(${L}, distance(q, cameraPosition.xz)) * step(seed.w, uRain) * (0.75 + 0.5 * big) * ${A}; vec3 p = position * vec3(0.15, 0.22 + 0.12 * fract(seed.z * 17.0), 0.15);
    mat2 spin = turn(seed.y * 40.0), tip = turn(-0.16 + (fract(seed.y * 37.0) - 0.5) * 1.1); p.xz = spin * p.xz; N.xz = spin * N.xz; p.xy = tip * p.xy; N.xy = tip * N.xy; w = vec3(q.x + y * 0.16, y, q.y) + p * k;`,r=kh(e.crumb,190,s(40,16,"2.5, 6.0","1.0")),o=kh(e.crumbFar,460,s(120,30,"28.0, 40.0","2.2")),l=kh(e.splat,90,`float t = uTime * 1.15 + seed.x * 7.0, id = floor(t), f = floor(fract(t) * 11.0) / 11.0; vec2 h = fract(sin(vec2(dot(vec2(id, seed.x), vec2(12.7, 311.7)), dot(vec2(id, seed.z), vec2(26.9, 183.3)))) * 4375.85), q = around(h * vec2(40.0, ${Sf}.0));
    float on = step(seed.w, uRain) * smoothstep(3.0, 6.0, distance(q, cameraPosition.xz)), out1 = f < 0.05 ? 0.45 : f < 0.14 ? 0.85 : 1.0, k = on * out1 * (1.0 - smoothstep(0.40, 0.88, f)) * (0.20 + 0.13 * fract(seed.y * 91.0)); float tall = f < 0.05 ? 2.6 : f < 0.14 ? 1.3 : 0.8;
    mat2 spin = turn(h.x * 40.0); vec3 p = position; p.xz = spin * p.xz; N.xz = spin * N.xz; w = vec3(q.x, 0.02, q.y) + vec3(p.x, p.y * tall, p.z) * k;`),a=new vt,c=mt({backdrop:!0,lump:.6,freq:.05,haze:.12,tint:[.33,.345,.43],glow:.03}),u=[],m=7,h=()=>(m=m*16807%2147483647)/2147483647;for(let[p,b,L,A]of[[215,33,1.75,.15],[170,32.5,1.6,.17],[128,31,1.35,.2]])for(let U=-1.75+h()*.1;U<1.75;U+=A*(.85+.3*h())){let O=p+h()*14,F=b+(h()-.5)*5;u.push({m:e[h()<.5?"cloud1Far":"cloud2Far"],x:vf(U)*O,y:F,z:-yf(U)*O,s:L*(.85+.4*h()),r:-U+(h()-.5)*.5,tint:.8+h()*.2})}let x=new Ze(Gt(Ni(u)),c);x.frustumCulled=!1;let _={uDown:{value:0},uFade:{value:0}},S=["bolt1","bolt2"].map(p=>new Ze(Gt(e[p]),new Dt({uniforms:_,vertexShader:"attribute vec4 nrm; uniform float uFade; varying vec3 vN; varying float vH; void main(){ vH = position.y; vN = normalize(mat3(modelViewMatrix) * nrm.xyz); vec4 p = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * p; }",fragmentShader:"uniform float uDown; varying vec3 vN; varying float vH; void main(){ if (vH < 1.0 - uDown) discard; vec3 N = normalize(vN); float l = clamp(dot(N, vec3(-0.55, 0.45, 0.70)) * 0.75 + 0.25, 0.0, 1.0); gl_FragColor = vec4(mix(vec3(0.93, 0.58, 0.16), vec3(1.0, 0.93, 0.56), l), 1.0); }"}))),d=new Ze(new sn(1.5,1.25).translate(0,.52,0),new Dt({...E_,blendDst:bs,uniforms:_,vertexShader:"varying vec2 vP; void main(){ vP = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:"uniform float uFade; varying vec2 vP; void main(){ float x = abs(vP.x), d = x / 0.75; d = max(0.0, 1.0 - d); float a = (0.20 * exp(-x * x * 60.0) + 0.30 * d * d) * smoothstep(-0.10, 0.12, vP.y) * smoothstep(1.14, 0.86, vP.y); gl_FragColor = vec4(1.0, 0.86, 0.62, a * uFade); }"})),f=[r,o,l],M=new vt;M.add(d,...S),M.visible=!1,a.add(x,M),a.visible=!1,i.add(...f,a);for(let p of[d,...S])p.frustumCulled=!1;S.forEach(p=>{p.renderOrder=-8.4}),d.renderOrder=-8.5,x.renderOrder=-8.3,l.renderOrder=-2,r.renderOrder=o.renderOrder=8;let I=To(),v={kind:"sun",cloud:0,wet:0,next:0,flash:9,boom:0,last:"sun"},C=(p,b,L)=>{for(let O in Hh)bt[O].value.lerpVectors(w_[O],Hh[O],p);bt.uSkyC.value.addScalar(b*.3),bt.uSunC.value.addScalar(b*.16),bt.uStorm.value=p,bt.uFlash.value=b,bt.uShade.value=1-.55*p,bt.uWet.value=L,c.uniforms.uGlow.value=.03+.22*b;let A=1-.3*L;t.ground.uniforms.uTint.value.set(A,A*.99,1-.24*L);let U=1-.5*p;t.clouds.uniforms.uTint.value.set(U,U,U*1.04)},w=p=>{v.kind=p,v.cloud=p==="sun"?0:p==="storm"?1:.78,v.wet=p==="sun"?0:1,v.next=3,v.flash=9,v.boom=0,t.rainy(v.wet>0)};return{S:v,plan(p){if(!p)return w("sun");if(!et.storm)return w("storm");let b=Os(),L=b<.6?"sun":b<.82?"rain":"storm";L===v.last&&L!=="sun"&&(L="sun"),v.last=L,w(L)},force:w,clear(){C(0,0,0),Ph(0)},step(p){if(v.flash+=p,v.kind==="storm"&&(v.next-=p)<=0){et.storm||(et.storm=!0,Jl()),v.next=8+Os()*7,v.flash=0,v.boom=.9+Os()*.9,n.getWorldDirection(I);let O=Math.atan2(I.x,-I.z)+(Os()-.5)*.75,F=36,X=176,te=F*(1.15+Os()*.3),ie=Os()<.5;M.position.set(vf(O)*X,-1,-yf(O)*X),M.rotation.y=-O,M.scale.set(Os()<.5?-te:te,F,te),S.forEach((q,ce)=>{q.visible=ce===0===ie})}v.boom>0&&(v.boom-=p)<=0&&Qd(.9);let b=v.flash,L=b<.12?Ql(b/.12):Math.exp(-(b-.12)*4.2);_.uDown.value=Ql(b/.13)*(b<.5?1.1:M_(0,1.1*(1-Ql((b-.5)/.3)))),_.uFade.value=L,C(Ql(v.cloud),b<2?L:0,v.wet);let A=v.kind!=="sun",U=v.kind==="storm"?1:A?.7:0;for(let O of f)O.visible=A,O.material.uniforms.uRain.value=U;Ph(U),a.visible=A,A&&a.position.set(n.position.x,0,n.position.z),M.visible=b<1.6},get wet(){return v.wet},get rain(){return r},showAll(p){for(let b of[...f,a,M,...S])b.visible=p}}}var ut=i=>document.getElementById(i),Vh=i=>window.ASSETS&&window.ASSETS[i]||`${i}?v=${10}`,{min:mn,max:jn,abs:wt,sin:ft,cos:Bs,exp:Wh,atan2:Gh,floor:bf,PI:rs,hypot:jl,random:Ut}=Math,zt=(i,e,t)=>i<e?e:i>t?t:i,Kt=(i,e,t)=>i+(e-i)*t,ei=(i,e)=>1-Wh(-i*e),Dn=(i=0,e=0,t=0)=>new Z(i,e,t);window.addEventListener("error",i=>{ut("stats").textContent=`problem: ${i.message} \xB7 v${10}`});window.addEventListener("unhandledrejection",i=>{ut("stats").textContent=`problem: ${i.reason&&i.reason.message||i.reason} \xB7 v${10}`});async function T_(){let i=ut("view"),e;try{e=new Ll({canvas:i,antialias:!0,powerPreference:"high-performance",stencil:!1})}catch{ut("loading").innerHTML="This browser can\u2019t draw 3D pictures.",ut("stats").textContent=`no 3D \xB7 v${10} \xB7 ${navigator.userAgent}`;return}e.outputColorSpace=ps,e.setPixelRatio(1),e.setClearColor(15771752,1);let t=new ms,n=new rn(46,16/9,.5,700);bt.uTex.value=Hd(),bt.uDent.value=Vd();let s=P=>new Promise((le,g)=>new eo().load(Vh(P),le,void 0,()=>g(new Error(P)))),[r,o,l]=await Promise.all([window.ASSETS?Uint8Array.from(atob(window.ASSETS["models.bin"].split(",")[1]),P=>P.charCodeAt(0)).buffer:fetch(Vh("models.bin")).then(P=>{if(!P.ok)throw new Error("models "+P.status);return P.arrayBuffer()}),s("shadows.png"),s("shadows2.png")]),a=Ah(r),c={};for(let P of["coin","coinFar","puff","bead"])c[P]=Gt(a[P]);let u=Fh(a);for(let P of["hatBush","hatCap","hatPink"])c[P]=u.get(P);let m=$d(t,a,o),h=Mf({scene:t,M:a,world:m,camera:n}),x=mt({lump:.45,freq:.36,round:!0}),_=mt({lump:.4,freq:.7,round:!0}),S=new vt;S.name="ute",t.add(S);let d=uf(u,a),f=df();f.set(et.ute);let M=[["panels","front"],["tray","back"]].map((P,le)=>{let g=new vt,R=new vt;return R.add(new Ze(d[P[0]],f.mats[le]),new Ze(d[P[1]],x)),g.add(R),S.add(g),{g,shell:R}}),I=M[1].shell,v=Bd.map(([P,le,g],R)=>{let B=new vt,H=new Ze(u.get("wheel"),_);return B.position.set(P,le,g),B.add(H),M[R<2?0:1].g.add(B),{hub:B,w:H}}),C=Eo(u,_),{root:w,chest:p,head:b,arms:L}=C;w.position.set(...wh),I.add(w);let A=Eo(u,mt({lump:.4,freq:.7,round:!0,tint:[.74,.7,.72]}),{seated:!0});A.root.position.set(.44,.85,-.5),A.root.scale.setScalar(.82),M[0].shell.add(A.root);let U,O=()=>{c.mine=Oh(u,et.looks[0]),C.wear(et.looks[0]),A.wear(et.looks[1]),A.arms.forEach((P,le)=>{let g=le?1:-1;P.quaternion.setFromUnitVectors(Dn(0,-1,0),Dn(-g*.06,-.16,-1).normalize())}),f.set(et.ute),U=void 0};O();let F=(()=>{let P=new sn(As.ute*2,As.ute*2);P.rotateX(-rs/2);let le=P.attributes.uv;for(let R=0;R<4;R++)le.setXY(R,le.getX(R)/4,.75+le.getY(R)/4);let g=new Ze(P,xi(o,.66));return g.position.y=.055,g.renderOrder=-3,g.material.polygonOffsetFactor=-5,g.frustumCulled=!1,t.add(g),g})();for(let P of[S])P.traverse(le=>{le.frustumCulled=!1});let X=10,te=12,ie=56,q=40,ce=56,se=(P,le,g)=>{let R=new _s(P,le,g);return R.frustumCulled=!1,R.instanceMatrix.setUsage(eh),t.add(R),R},re=se(c.coin,mt({lump:.16,freq:.55,glow:.07}),X+te),Ee=se(c.coinFar,re.material,X+te),Pe=se(c.puff,Wd([.86,.4,.22],.62),ie);Pe.renderOrder=8;let ae=se(c.bead,mt({tint:[1,.62,.05],lump:.4,glow:.25}),q),N=(()=>{let le=new Uint8Array(4096);for(let R=0;R<1024;R++){let B=jl(R%32-15.5,bf(R/32)-15.5)/15.5;le[R*4]=255*zt(1-B,0,1)**1.3*1,le[R*4+3]=255}let g=new hi(le,32,32);return g.magFilter=g.minFilter=qt,g.needsUpdate=!0,g})(),Y=new sn(1,1);Y.rotateX(-rs/2);let $=se(Y,xi(N,.7),X+te);$.position.y=.07,$.renderOrder=-3;let me=se(Gt(a.crumb),mt({tint:[.1,.31,.54],lump:.8,freq:.3,glow:.12}),ce),fe=[],Te=[],ke=[],Ue=[];for(let P=0;P<ce;P++)Ue.push({t:9,life:1});for(let P=0;P<ie;P++)Te.push({t:9,life:1});for(let P=0;P<q;P++)ke.push({t:9,life:1});let T={stage:"go",run:20,hat:c.mine?"mine":null,lost:!1,y:0,vy:0,gap:0,shock:0,slowT:0,slowV:0,peek:0,dodge:1,wet:!1,plan:{hat:0,cut:1},tally:{},mode:"title",s:20,o:0,vo:0,skid:0,drift:0,speed:8,wheel:0,steer:0,yaw:0,lean:0,count:0,nextCoin:0,nextS:0,grab:0,party:0,view:0,time:0,camYaw:Rs(20),puffT:0,face:.5},Ve={x:0,y:0,seen:!1},He={l:0,r:0},tt=1e6;function Je(P){if(P.fly=-1,P.big=1,P.drop=1,P.pay=-1,P.extra){P.s=tt;return}let le=T.nextCoin++,g=T.mode==="drive"||T.mode==="both"&&le%2===0;P.i=le;let R;if(T.mode!=="title")for(;;){if(R=T.run+T.nextS-T.s,R>bn-26){P.s=tt;return}if(!(yr.find(H=>wt(R-H.at)<13)||Sr.find(H=>wt(R-H.at)<8)))break;T.nextS+=3}if(P.s=T.nextS,g){P.o=3.4*ft(le*.95)+.9*ft(le*2.3),P.y=1.35,T.nextS+=T.mode==="both"?12:17;let B=wo.find(H=>R>H.at-30&&R<H.at+10);B&&(P.o=-B.side*3.3)}else{let B=le%2?1:-1;P.o=B*(3.3+2.9*wt(ft(le*1.7)))*(T.mode==="both"&&le%4===1?-1:1),P.y=1.9+1.7*wt(ft(le*2.9+1)),T.nextS+=12}}function At(P){T.nextS=T.s+P,T.nextCoin=0,fe.length=0;for(let le=0;le<X+te;le++){let g={extra:le>=X,i:le,o:0,y:1.35};Je(g),fe.push(g)}}At(40);function nt(P){T.mode=P,T.stage="go",document.body.className=P;let le=P!=="title";Object.assign(T,{s:le?0:20,run:le?0:20,o:0,vo:0,skid:0,drift:0,yaw:0,y:0,vy:0,gap:0,shock:0,slowT:0,peek:0,party:0,grab:0,hat:c.mine?"mine":null,lost:!1,view:le?1:0,speed:le?2:8,tally:{},plan:{hat:Ut()<.6?0:1,cut:Ut()<.4?0:1}}),T.camYaw=Rs(T.s),h.plan(le);for(let g of[Te,ke,Ue])for(let R of g)R.t=9;Se&&Se.fresh(),Be.price(0),it(et.coins,!0),At(34),K.fresh(),Ve.x=0,Ve.seen=!1,kt=null,S.visible=!0}let it=(P,le)=>{T.count=et.coins=P,le||Jl(),Fs(ut("count"),P);let g=ut("counter");g.classList.remove("bump"),g.offsetWidth,P&&!le&&g.classList.add("bump")},Be={mateHead(P,le){b.updateWorldMatrix(!0,!1),P.set(0,le?0:.3,0).applyMatrix4(b.matrixWorld)},slow(P,le){T.slowV=P,T.slowT=le},hop(P){T.vy=P,T.y=jn(T.y,.01)},party(P){T.party=P},count(P){T.tally[P]=(T.tally[P]||0)+1},price(P){ut("price").style.display=P?"":"none",Fs(ut("cost"),P)},spill(){let P=mn(5,T.count);if(!P){bo();return}let le=0;Be.mateHead(ki);for(let g of fe){if(le>=P)break;!g.extra||g.s!==tt||g.pay>=0||(Object.assign(g,{s:T.s+14+le*5,o:zt(T.o*.5+(le%2?1:-1)*(.6+Ut()*2.4),-4,4),y:1.35,drop:0,wait:le*.05,from:ki.clone()}),le++)}it(T.count-le),bo(),sf(le)},pay(P,le){let g=0;Be.mateHead(ki);for(let R of fe){if(g>=P)break;!R.extra||R.s!==tt||R.pay>=0||(Object.assign(R,{pay:0,wait:g*.11,from:ki.clone(),to:le.clone()}),g++)}it(T.count-P)},puffs(P,le){for(let g of Te){if(!le)break;if(g.t<g.life)continue;le--;let R=Ut()*6.283;Object.assign(g,{t:0,life:.7+Ut()*.4,x:P.x+Bs(R)*.4,y:.25,z:P.z+ft(R)*.4,vx:Bs(R)*3,vy:.8+Ut(),vz:ft(R)*3,size:.45+Ut()*.4,r:Ut()*6})}},drops(P,le,g,R){for(let B of Ue){if(!le)break;if(B.t<B.life)continue;le--;let H=Ut()*6.283,G=.4+Ut()*.6;Object.assign(B,{t:0,life:R?.45:.8,x:P.x,y:P.y,z:P.z,vx:Bs(H)*g*G,vz:ft(H)*g*G,vy:(R?1.6:3)+Ut()*g,size:(R?.1:.16)+Ut()*.14})}},burst:(...P)=>Vt(...P)};function Ft(P,le){P.fly>=0||P.drop<1||(P.fly=0,P.from=Dn(Yt(P.s)+P.o,P.y,-P.s),T.grab=.45,T.target=P,le||Is())}function Qt(P,le){it(T.count+1),Hl(T.count-1),Vt(le,7,3),T.count%10===0&&(T.party=2.2,Ps(),Vt(le,26,6)),Je(P)}function Vt(P,le,g){for(let R of ke){if(!le)break;if(R.t<R.life)continue;le--;let B=Ut()*6.283,H=Ut();R.t=0,R.life=.6+Ut()*.5,R.x=P.x,R.y=P.y,R.z=P.z,R.vx=Bs(B)*g*H,R.vz=ft(B)*g*H-T.speed*.8,R.vy=2+Ut()*g,R.size=.12+Ut()*.14}}let z=()=>{let P=null,le=1,g=Dn(),R=n.aspect;for(let B of fe){if(B.fly>=0||B.drop<1||B.s-T.s>62||(g.set(Yt(B.s)+B.o,B.y,-B.s).project(n),g.z>1||wt(g.x)>1.1))continue;let G=jl(n.position.x-Yt(B.s)-B.o,n.position.z+B.s),ye=.6/(G*.4245),Re=jl((g.x-Ve.x)*R,g.y-Ve.y)/jn(.17,ye*1.7);Re<le&&(le=Re,P=B)}return P},kt=null,ot="remote",St=P=>{ot="remote",Ve.x=P.clientX/innerWidth*2-1,Ve.y=1-P.clientY/innerHeight*2,Ve.seen=Ve.steer=!0,He.l=He.r=0},W=window.PointerEvent?"pointer":"mouse";addEventListener(W+"move",St,{passive:!0}),addEventListener(W+"down",P=>{if(St(P),yo(),de.S.on||P.target.closest&&P.target.closest("button")||Se.press(!0)||T.mode!=="collect"&&T.mode!=="both")return;let le=z();le?Ft(le):(vr(),T.grab=.25,T.target=null)});let be=!1,pe=P=>{be||(be=!0,yo(),So(),P!=="title"&&ue(),ut("wipe").className="on",setTimeout(()=>{typeof P=="function"?P():nt(P),setTimeout(()=>{ut("wipe").className="",be=!1},90)},230))},ue=()=>{try{if(!document.fullscreenElement){let P=document.documentElement.requestFullscreen();P&&P.catch(()=>{})}}catch{}};ut("drive").onclick=()=>pe("drive"),ut("collect").onclick=()=>pe("collect"),ut("both").onclick=()=>pe("both"),ut("build").onclick=ut("me").onclick=()=>pe(()=>de.open(T.mode==="drive"?1:0)),ut("home").onclick=ut("home2").onclick=()=>pe("title"),ut("again").onclick=()=>pe(T.mode),ut("pads").onclick=()=>{yo(),So(),setTimeout(()=>{location.href=`pads.html?v=${10}`},150)};let E={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]},y=()=>de.S.on||T.mode==="title"||T.stage==="end";addEventListener("keydown",P=>{let le=E[P.key];if(P.key==="Enter"&&!y()&&!(document.activeElement&&document.activeElement.closest("button"))&&!P.repeat){P.preventDefault(),Se.press(!1);return}if(le){if(P.preventDefault(),y()){ot="pad",P.repeat||V(...le);return}le[0]&&(le[0]<0?He.l=1:He.r=1,P.repeat||Se.pick(le[0]))}});function V(P,le){let g=document.activeElement,R=[...document.querySelectorAll("button")].filter(xe=>xe.offsetWidth&&getComputedStyle(xe).visibility!=="hidden"),B=xe=>{let we=xe.getBoundingClientRect();return[we.left+we.width/2,we.top+we.height/2]};if(!R.includes(g)){(de.S.on?ut("shelf").firstChild:T.stage==="end"?ut("again"):P>0?ut("collect"):ut("drive")).focus({focusVisible:!0});return}let[H,G]=B(g),ye=null,Re=1e9;for(let xe of R){if(xe===g)continue;let[we,De]=B(xe),Oe=(we-H)*P+(De-G)*le,Xe=wt((we-H)*le)+wt((De-G)*P);if(Oe<8||Xe>Oe*2.2)continue;let Fe=Oe+Xe*1.8;Fe<Re&&(Re=Fe,ye=xe)}ye&&(ye.focus({focusVisible:!0}),Is())}let k={x:0,tilt:0,on:!1,down:!1,side:0,wait:0,back:!1,wear:!1,again:0},j=()=>{let P=document.activeElement&&document.activeElement.closest("button");return P&&P.offsetWidth&&getComputedStyle(P).visibility!=="hidden"?P:null},ee=!1,ge=()=>{let P=ot==="pad"&&y();if(P!==ee&&(ee=P,document.documentElement.classList.toggle("steer",P)),P&&!be&&!j()){let le=de.S.on?ut("shelf").firstChild:T.stage==="end"?ut("again"):ut("drive");le&&le.focus({focusVisible:!0})}};function ne(P){if(ge(),(k.wait-=P)>0)return;let le=null,g=0,R=0,B=!1,H=!1,G=!1;try{for(let De of navigator.getGamepads?navigator.getGamepads():[])if(De&&De.connected&&De.axes.length>1&&De.buttons.length){let Oe=qe=>!!(De.buttons[qe]&&De.buttons[qe].pressed),Xe=(Oe(15)?1:0)-(Oe(14)?1:0)||De.axes[0],Fe=(Oe(13)?1:0)-(Oe(12)?1:0)||De.axes[1];le=De,wt(Xe)>wt(g)&&(g=Xe),wt(Fe)>wt(R)&&(R=Fe),B=B||Oe(0)||Oe(1)||Oe(2)||Oe(3),H=H||Oe(9),G=G||Oe(8)}}catch{le=null}if(!!le!==k.on&&(k.on=!!le,document.documentElement.classList.toggle("pad",k.on)),!le){k.wait=.5,k.x=0;return}let ye=ot==="pad";(B||H||G||wt(g)>.5||wt(R)>.5)&&(ot="pad"),k.x=wt(g)<.15?0:(g-.15*Math.sign(g))/.85;let Re=wt(R)>wt(g)&&wt(R)>.6?Math.sign(R):0,xe=Re?0:g>.6?1:g<-.6?-1:0,we=(xe||Re)&&(xe!==k.side||Re!==k.tilt);if(we?k.again=.45:(xe||Re)&&y()&&(k.again-=P)<=0&&(k.again=.17,we=!0),we&&(y()?ye&&j()&&V(xe,Re):xe&&T.stage!=="go"&&Se.pick(xe)),k.side=xe,k.tilt=Re,B&&!k.down)if(yo(),y()){let De=j();De&&ee&&De.click()}else Se.press(!1);k.down=B,H&&!k.back&&(de.S.on?ut("done").click():T.mode!=="title"&&pe("title")),k.back=H,G&&!k.wear&&!de.S.on&&T.stage!=="end"&&ut(T.mode==="title"?"build":"me").click(),k.wear=G,ge()}addEventListener("keyup",P=>{P.key==="ArrowLeft"&&(He.l=0),P.key==="ArrowRight"&&(He.r=0)}),addEventListener("contextmenu",P=>P.preventDefault());let J=[720,810,900,1080],_e=[24,25,30,48,50,60,72,75,90,100,120,144,165],Ie=+new URLSearchParams(location.search).get("q")||0,D=!1,K={size:J.length-1,good:0,need:4,wait:30,hold:0,slow:0,sum:0,trial:null,n:0,t0:0,last:0,low:0,skip:2,fps:0,hz:60,work:0,gaps:[],fresh(){this.low=0,this.skip=2,this.slow=this.sum=0,this.trial&&(this.size=this.trial.from,this.trial=null,he())},to(P){this.size=P,this.slow=this.sum=this.good=0,this.skip=1,he()},tick(P,le=0){if(!this.t0){this.t0=this.last=P;return}this.gaps.push(P-this.last),this.last=P,this.work+=le,this.n++;let g=P-this.t0;if(g<1e3)return;this.fps=this.n*1e3/g;let R=this.work/this.n,B=this.gaps.sort((ye,Re)=>ye-Re),H=1e3/B[bf(B.length*.25)],G=_e.find(ye=>wt(ye-H)<ye*.03);this.hz=G||Math.round(H),this.n=0,this.t0=P,this.work=0,this.gaps.length=0,this.skip>0?this.skip--:((!this.low||this.fps<this.low)&&(this.low=this.fps),!Ie&&!D&&this.judge(this.fps)),ut("stats").textContent=`${Math.round(this.fps)} fps${this.low?` \xB7 lowest ${Math.round(this.low)}`:""} \xB7 ${i.height}p \xB7 screen ${this.hz} \xB7 work ${R.toFixed(1)} \xB7 v${10}`},judge(P){this.hold--;let le=this.hz>=48&&this.hz<60?this.hz:60;if(this.trial){let g=this.trial;if(g.sum+=P,++g.n<2)return;this.trial=null,g.sum/2>g.before+2.5?(this.need=mn(90,this.need*4),this.good=0):(this.hold=this.wait,this.wait=mn(600,this.wait*4),this.to(g.from))}else P<le*.9?(this.good=0,this.sum+=P,++this.slow>=2&&this.size>0&&this.hold<=0&&(this.trial={from:this.size,before:this.sum/this.slow,n:0,sum:0},this.to(jn(0,this.size-(this.size===J.length-1?2:1))))):(this.slow=this.sum=0,P>le*.95&&++this.good>=this.need&&this.size<J.length-1&&this.to(this.size+1))}};function he(){let P=innerWidth/innerHeight,le=Math.round(innerHeight*(devicePixelRatio||1)),g=Ie||mn(D?1440:J[K.size],le);e.setSize(Math.round(g*P),g,!1),n.aspect=P,n.fov=P<1.4?62:46,n.updateProjectionMatrix()}addEventListener("resize",he),he(),document.addEventListener("visibilitychange",()=>{Kd(document.hidden),K.n=0,K.t0=0,K.work=0,K.gaps.length=0,K.skip=2});let ve=null,de=_f({kit:u,near:{get:(P,le)=>(ve||u).get(P,le)},blob:N,ute:S,paint:f,onCoins:()=>it(et.coins,!0),onDone:()=>pe(()=>{let P=de.S.hatWas,le=et.looks[0];de.close(),D=!1,Ne&&(Ne.dispose(),Ne=null),K.fresh(),he(),O();let g=le.hat+le.dye;((T.mode==="title"||!T.lost)&&(T.hat==="mine"||!T.hat)||g!==P)&&(T.hat=c.mine?"mine":null,T.lost=!1,Se.skipShop()),it(et.coins,!0),Ve.seen=!1,He.l=He.r=0,wi=performance.now()})}),Ne=null,oe=new Ze(new sn(2,2),new Dt({depthTest:!1,depthWrite:!1,uniforms:{map:{value:null}},vertexShader:"varying vec2 p; void main(){ p = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:"uniform sampler2D map; varying vec2 p; void main(){ gl_FragColor = vec4(texture2D(map, p).rgb, 1.0); }"}));oe.frustumCulled=!1,de.paint=()=>{let P=i.width,le=i.height;Ne?(Ne.width!==P||Ne.height!==le)&&Ne.setSize(P,le):(Ne=new _n(P,le,{samples:4,minFilter:Rt,magFilter:Rt}),e.properties.get(Ne).__useRenderToTexture=!1),e.setRenderTarget(Ne),e.render(de.scene,de.camera),e.setRenderTarget(null),oe.material.uniforms.map.value=Ne.texture,e.render(oe,de.camera)};let ze=de.open;de.open=P=>{de.S.hatWas=et.looks[0].hat+et.looks[0].dye,Ch(!1,0),h.clear(),ze(P),D=!0,K.fresh(),he()};let Se=hf({scene:t,M:a,geo:c,bigShadow:l,blob:N,G:T,ptr:Ve,camera:n,act:Be}),Ce=new Mt,$e=new on,Ot=new on,wn=new Bn,ki=Dn(),Rr=Dn(),Hi=Dn(),hn=Dn(),Ao=Dn(0,-1,0),Nn=Dn(),ks=Dn(),Cr=Dn(),ti=Dn(),Gn=(P,le,g,R,B,H,G,ye,Re=0,xe=0,we=0)=>{P.setMatrixAt(le,Ce.compose(ki.set(g,R,B),$e.setFromEuler(wn.set(Re,xe,we)),Rr.set(H,G,ye)))},Ir=.5;function os(P){T.time+=P,bt.uTime.value=T.time,ne(P);let le=T.mode!=="title",g=T.mode==="drive"||T.mode==="both",R=Se.leap(),B=T.mode==="drive"?13:T.mode==="both"?10:T.mode==="collect"?8.5:8;T.slowT=jn(0,T.slowT-P),T.shock=jn(0,T.shock-P),T.wet&&(B=mn(B,8.5)),T.slowT>0&&(B=mn(B,T.slowV));let H=B;le&&(B=Se.speed(B)),T.speed+=(B-T.speed)*ei(T.slowT>0||B<H?7:1.7,P),B===0&&T.speed<.05&&(T.speed=0),R>=0&&(T.speed=R<1?7:0);let G=1.2*ft(T.time*.5),ye=null;g&&(T.mode==="drive"&&(He.l||He.r)&&T.stage==="go"&&(Ve.x=zt(Ve.x+(He.r-He.l)*P*1.4,-.75,.75),Ve.seen=!0),k.x?(ye=Math.sign(k.x)*Math.pow(wt(k.x),1.4),G=T.o+ye*3,Ve.steer=!1):T.mode==="drive"&&Ve.seen&&Ve.steer!==!1?G=Ve.x*n.aspect*.4245*10.5/(1-Ir):(G=k.on?T.o:0,k.on&&(ye=0)),G=zt(G,-Se.edge(-1),Se.edge(1)));let Re=G;le&&(G=Se.drift(G));let xe=g&&T.stage==="go"&&G===Re,we=Math.sign(T.vo),De=le&&xe?h.wet:0,Oe=we&&T.o*we>Se.edge(we)-.6?1:1-.62*De,Xe;if(xe&&ye!==null){let Q=zt(ye*6.5,(-Se.edge(-1)-T.o)*3,(Se.edge(1)-T.o)*3);Xe=(Q-T.vo)*(wt(Q)<wt(T.vo)?8:5)*Oe,T.skid=Q-T.vo}else{let Q=xe?4.4:g&&T.stage==="go"?6.5:2.4,lt=(G-T.o)*Q/2;Xe=((xe?zt(lt,-7.5,7.5):lt)-T.vo)*2*Q*Oe,T.skid=zt(lt,-7.5,7.5)-T.vo}if(T.drift+=(zt(T.skid*.055,-.26,.26)*De-T.drift)*ei(6,P),T.vo=zt(T.vo+Xe*P,-11,11),T.stage==="go"||R>=0?T.o+=T.vo*P:T.vo=0,T.s+=T.speed*P,T.run+=T.speed*P,T.s>Ct){T.s-=Ct,le||(T.run-=Ct),T.nextS-=Ct;for(let Q of fe)Q.s!==tt&&(Q.s-=Ct),Q.from&&(Q.from.z+=Ct);for(let Q of[Te,ke,Ue])for(let lt of Q)lt.z+=Ct}(T.y>0||T.vy>0)&&(T.vy-=17*P,T.y+=T.vy*P,T.y<=0&&(T.y=0,T.vy<-2.4?(T.vy*=-.38,T.y=.01,vr(),wt(T.o)<Bt&&!T.wet&&Be.puffs(ti.set(Yt(T.s)+T.o,0,-T.s+1),5)):T.vy=0));let Fe=Rs(T.s),qe=Yt(T.s)+T.o,gt=-T.s,Et=Gh(Fe*jn(T.speed,1)+T.vo,jn(T.speed,1));T.yaw+=(Et-T.yaw)*ei(16,P),T.steer+=(zt((G-T.o)*.16+(Rs(T.s+6)-Fe)*1.2,-.55,.55)-T.steer)*ei(18,P),T.lean+=(zt(-Xe*.0016,-.09,.09)-T.lean)*ei(9,P);let xt=wt(T.o)<Bt-.6,Wt=xt?.012:.03,Ae=T.time,Zt=R>=0?13*R*(1-R)+R*1.7:T.y,at=R>=0?Kt(1,.2,zt((R-.3)/.7,0,1)):1;S.visible=R<1,S.position.set(qe,Zt,gt),S.rotation.set(R>=0?Kt(.55,-.8,R):zt(T.vy*.02,-.12,.12),-T.yaw-T.drift,0,"YXZ"),S.scale.setScalar(at),F.position.set(qe-zn[0]*Zt*.6,.055,gt-zn[2]*Zt*.6),F.rotation.y=-T.yaw-T.drift,F.scale.setScalar(at),F.visible=R<1;let Wn=mn(1,T.speed/6),jt=Wt*(ft(Ae*21)+ft(Ae*33.7))*Wn+.006*ft(Ae*40)+.012;for(let Q of M)Q.shell.position.y=jt,Q.shell.rotation.set(Wt*.35*ft(Ae*17)*Wn,0,-T.lean+Wt*.4*ft(Ae*13.3)*Wn);M[0].g.position.z=-T.gap,M[1].g.position.z=T.gap*.85,M[0].g.rotation.x=zt(T.gap,-.2,1.3)*.14,M[1].g.rotation.x=-zt(T.gap,-.2,1.3)*.12,S.scale.z=at*(T.gap<0?1+T.gap:1),T.wheel-=T.speed*P/.52,v.forEach((Q,lt)=>{Q.w.rotation.x=T.wheel,Q.hub.rotation.y=lt<2?-T.steer:0});let Un=T.grab>0&&T.target?T.target:null,Xn=1e9;if(!Un)for(let Q of fe){let lt=Q.s-T.s;Q.fly<0&&Q.drop>=1&&lt>-2&&lt<26&&lt<Xn&&(Xn=lt,Un=Q)}T.grab=jn(0,T.grab-P),T.party=jn(0,T.party-P),S.updateMatrixWorld();let yn=.35*ft(Ae*.6),Qe=0,Lt=0,En=0;Un&&(hn.set(Yt(Un.s)+Un.o,Un.y,-Un.s),w.worldToLocal(hn),yn=zt(Gh(hn.x,-hn.z+1.5)*1.15,-1.7,1.7),Lt=zt(1-(jl(hn.x,hn.z)-3)/14,.25,1),Qe=zt((hn.y-1)*.12,0,.5)),T.mode==="title"&&(yn=ft(Ae*.7)*.5),Se.lookAtStall?(yn=1.25,Qe=.15,Lt=0):(T.stage==="chest"||T.stage==="open")&&(yn=0,Lt=0),T.party>0&&(yn=T.party>.5?rs-.35:0),T.hat!==U&&(U=T.hat,C.setHat(T.hat?c[T.hat]:null,T.hat==="mine"?(Bi[et.looks[0].hat]||{}).over:"top")),C.sway(Ae,T.speed*.5),A.head.rotation.y=zt(-T.steer*.7,-.4,.4),T.face+=(yn-T.face)*ei(T.party?7:8,P),p.rotation.y=-T.face,b.rotation.set(-Qe*.6,0,.05*ft(Ae*3)),C.legs.rotation.y=-T.face*.75,w.position.y=wh[1]+(T.party>0?wt(ft(Ae*9))*.28:0)+jn(0,I.position.y);let _t=T.grab>0;L.forEach((Q,lt)=>{let Tt=lt?1:-1,en=lt===1;En=en,T.shock>0?hn.set(Tt*(.35+.1*ft(Ae*30)),1,-.1):T.party>0?hn.set(Tt*(.55+.25*ft(Ae*16)),1,.1):T.mode==="title"&&en?hn.set(.75+.35*ft(Ae*7),1,-.2):en&&(Lt>0||_t)?hn.set(.25,Kt(-.1,.75,_t?1:Lt)+Qe,_t?-1.1:-.75):hn.set(Tt*.85,-.75+.08*ft(Ae*5),.15),Ot.setFromUnitVectors(Ao,hn.normalize()),Q.quaternion.slerp(Ot,ei(_t?26:9,P))}),L[1].updateWorldMatrix(!0,!1),Hi.set(0,-.55,0).applyMatrix4(L[1].matrixWorld),kt=(T.mode==="collect"||T.mode==="both")&&Ve.seen&&T.stage==="go"?z():null;let pt=0,Tn=0,Dr=0;if(fe.forEach(Q=>{let lt=Yt(Q.s)+Q.o,Tt=Q.y+.12*ft(Ae*2.6+Q.i),en=-Q.s,tn=1,Vi=.55*ft(Ae*2.1+Q.i*.8);if(Q.pay>=0){Q.wait-=P,Q.wait<0&&(Q.pay+=P/.55);let nn=mn(1,Q.pay);lt=Kt(Q.from.x,Q.to.x,nn),Tt=Kt(Q.from.y,Q.to.y,nn)+ft(nn*rs)*1.6,en=Kt(Q.from.z,Q.to.z,nn),tn=Q.pay>0?.75:0,Vi=nn*10,Q.pay>=1&&(Q.pay=-1,tn=0)}else if(Q.drop<1){Q.wait-=P,Q.wait<0&&(Q.drop=mn(1,Q.drop+P/.75));let nn=Q.drop;lt=Kt(Q.from.x,lt,nn),en=Kt(Q.from.z,en,nn),Tt=Kt(Q.from.y,Q.y,nn)+ft(nn*rs)*3,tn=Q.wait<0?mn(1,nn*8):0,Vi=nn*12}else if(Q.fly<0){let nn=Q.s-T.s-.6;g&&T.stage==="go"&&wt(nn)<2.3&&wt(Q.o-T.o)<2.7?Ft(Q,!0):nn<-10&&Je(Q),Q.big+=((Q===kt?1.4:T.mode==="collect"?1.12:1)-Q.big)*ei(14,P),tn=T.mode==="title"?0:Q.big*zt((95-nn)/15,0,1)}if(Q.fly>=0){let nn=Q.from.distanceTo(Hi);Q.dur=Q.dur&&Q.fly>0?Q.dur:zt(nn*.018,.2,.5),Q.fly+=P/Q.dur;let Nr=mn(1,Q.fly),Do=Nr*Nr*(3-2*Nr);lt=Kt(Q.from.x,Hi.x,Do),Tt=Kt(Q.from.y,Hi.y+.35,Do)+ft(Nr*rs)*.8,en=Kt(Q.from.z,Hi.z,Do),tn=Kt(Q.big,.55,Do),Vi=Nr*9,T.grab=jn(T.grab,.1),T.target=Q,Q.fly>=1&&(Q.fly=-1,Q.dur=0,Qt(Q,Hi),tn=0)}if(tn<.01)return;let Rf=pt++;Q.fly<0&&Q.s-T.s>24?Gn(Ee,Dr++,lt,Tt,en,tn,tn,tn,0,-T.camYaw+Vi,0):Gn(re,Tn++,lt,Tt,en,tn,tn,tn,0,-T.camYaw+Vi,0);let Jh=Tt/zn[1];Gn($,Rf,lt-zn[0]*Jh,0,en-zn[2]*Jh,1.5*tn,1,1.15*tn)}),$.count=pt,re.count=Tn,Ee.count=Dr,Ee.instanceMatrix.needsUpdate=re.instanceMatrix.needsUpdate=$.instanceMatrix.needsUpdate=!0,T.puffT-=P,T.puffT<=0&&h.wet>.35&&!T.wet&&T.speed>3&&T.y<.1&&R<0){T.puffT=.11-.07*mn(1,wt(T.drift)*4),T.side=!T.side;let Q=T.side?1:-1;Be.drops(ti.set(qe+Q*1,.12,gt+1.7),1,.9,!0)}if(T.puffT<=0&&xt&&!T.wet&&T.speed>1&&T.y<.1&&R<0){T.puffT=.34/T.speed,T.side=!T.side;let Q=Te.find(lt=>lt.t>=lt.life);if(Q){let lt=T.side?1:-1,Tt=Bs(T.yaw),en=ft(T.yaw),tn=lt*.98,Vi=1.75+Ut()*.3;Object.assign(Q,{t:0,life:.75+Ut()*.5,x:qe+tn*Tt-Vi*en,y:.16,z:gt+Vi*Tt+tn*en,vx:lt*(.9+Ut()*1.9)+T.vo*.4,vy:.5+Ut()*1,vz:-T.speed*.8,size:.3+Ut()*.32,r:Ut()*6})}}pt=0,Te.forEach(Q=>{if(Q.t+=P,Q.t>=Q.life)return;let lt=pt++,Tt=Q.t/Q.life,en=Q.size*mn(1,Tt*5)*(.45+Tt*1.5)*mn(1,(1-Tt)*2.2);Q.vz*=Wh(-1.5*P),Q.vx*=Wh(-1.2*P),Q.x+=Q.vx*P,Q.y+=Q.vy*P,Q.z+=Q.vz*P,Gn(Pe,lt,Q.x,Q.y,Q.z,en,en*.86,en,Q.r+Tt*1.5,Q.r,Tt)}),Pe.count=pt,Pe.instanceMatrix.needsUpdate=!0,pt=0,ke.forEach(Q=>{if(Q.t+=P,Q.t>=Q.life)return;let lt=pt++;Q.vy-=9*P,Q.x+=Q.vx*P,Q.y+=Q.vy*P,Q.z+=Q.vz*P;let Tt=Q.size*mn(1,(1-Q.t/Q.life)*3);Gn(ae,lt,Q.x,Q.y,Q.z,Tt,Tt,Tt,Q.t*7,Q.t*5,0)}),ae.count=pt,ae.instanceMatrix.needsUpdate=!0,pt=0,Ue.forEach(Q=>{if(Q.t+=P,Q.t>=Q.life||Q.y<0){Q.t=9;return}let lt=pt++;Q.vy-=12*P,Q.x+=Q.vx*P,Q.y+=Q.vy*P,Q.z+=Q.vz*P;let Tt=Q.size*mn(1,(1-Q.t/Q.life)*3);Gn(me,lt,Q.x,Q.y,Q.z,Tt,Tt*1.25,Tt,Q.t*4,0,0)}),me.count=pt,me.instanceMatrix.needsUpdate=!0;let ec=Se.step(P,Ae);if(ec&&!T.wet&&le&&jd(),T.wet=ec,ec&&T.speed>1&&(T.sprayT=(T.sprayT||0)-P)<0){T.sprayT=.045,T.side=!T.side;let Q=T.side?1:-1;Be.drops(ti.set(qe+Q*1.05,.15,gt+(Ut()-.4)*3),1,1.8)}let wf=Gh(Yt(T.s+16)-Yt(T.s),16);T.camYaw+=(wf-T.camYaw)*ei(3,P),T.view+=((le?1:0)-T.view)*ei(2.6,P),wt(T.view-(le?1:0))<.002&&(T.view=le?1:0);let as=T.view,Ef=Kt(rs+.86+.1*ft(Ae*.25),0,as),Xh=Kt(10.4,9.3,as)+ft(as*rs)*2.5,Tf=Kt(2.3,4.7,as),Af=Kt(1,Ir,as),qh=Yt(T.s)+Af*T.o,Yh=T.camYaw+Ef;n.position.set(qh-ft(Yh)*Xh,Tf,gt+Bs(Yh)*Xh);let Zh=Kt(0,7,as);Nn.set(qh+ft(T.camYaw)*Zh,Kt(.1,1.15,as),gt-Bs(T.camYaw)*Zh),n.lookAt(Nn);let tc=le&&Se.camera(ks,Cr);if(T.peek+=((tc?1:0)-T.peek)*ei(Se.cutting?6:tc?2.6:3.2,P),!tc&&T.peek<.003&&(T.peek=0),T.peek>0){let Q=T.peek*T.peek*(3-2*T.peek);n.position.lerp(ks,Q),Nn.lerp(Cr,Q)}n.lookAt(Nn),n.updateMatrixWorld();let Po=ut("hint"),Lo=le&&Se.hint(ti);Lo&&(ti.project(n),Po.style.transform=`translate(${((ti.x+1)/2*innerWidth).toFixed(1)}px, ${((1-ti.y)/2*innerHeight).toFixed(1)}px)`),Lo!==Po.on&&(Po.on=Lo,Po.style.display=Lo?"block":"none"),m.update(T.s,n.position,Ae),h.step(P),Ch(le&&R<0,zt(wt(T.vo)/8,0,1))}m.showAll(!0),os(.016),Se.showAll(!0),h.showAll(!0);for(let P of[re,Ee,$,Pe,ae,me])P.count=1;e.compile(t,n),e.render(t,n),ze(0),de.step(.016),S.visible=!0,e.compile(de.scene,de.camera),de.paint(),de.close(),Ne.dispose(),Ne=null,h.showAll(!1),os(.016),m.showAll(!1),Se.fresh(),document.body.className="title",ut("loading").remove();let wi=performance.now(),Ro=0;window.ASSETS||fetch(Vh("people.bin")).then(P=>P.ok?P.arrayBuffer():Promise.reject(P.status)).then(P=>{ve=Fh(Ah(P)),de.redress()}).catch(()=>{});function Pr(P){requestAnimationFrame(Pr);let le=zt((P-wi)/1e3,.001,.05);wi=P;let g=performance.now();K.tick(P,Ro),de.S.on?(ne(le),de.step(le),de.paint()):(os(le),e.render(t,n)),Ro=performance.now()-g}requestAnimationFrame(Pr);let Lr=e.getContext(),Co=Lr.getExtension("WEBGL_debug_renderer_info"),Io=/Chrom(?:e|ium)\/(\d+)/.exec(navigator.userAgent);ut("about").textContent=`${Io?"Chromium "+Io[1]:"browser ?"} \xB7 ${Co?Lr.getParameter(Co.UNMASKED_RENDERER_WEBGL):"?"} \xB7 ${innerWidth}\xD7${innerHeight}`,window.__game={G:T,coins:fe,renderer:e,stats:K,ptr:Ve,camera:n,step:os,scene:t,level:Se,go:nt,act:Be,choose:pe,stick:k,builder:de,saved:et,dress:O,buddy:C,driver:A,weather:h},window.ASSETS||fetch("version.json?t="+Date.now(),{cache:"no-store"}).then(P=>P.json()).then(({version:P})=>{P!==10&&new URLSearchParams(location.search).get("v")!==String(P)&&location.replace(`?v=${P}`)}).catch(()=>{})}T_();})();
