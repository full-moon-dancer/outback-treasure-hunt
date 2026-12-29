/* Includes three.js, MIT licence, https://threejs.org */
(()=>{var ob=Object.defineProperty;var ab=(n,e)=>{for(var t in e)ob(n,t,{get:e[t],enumerable:!0})};var gx=0,Km=1,yx=2;var Mh=1,xx=2,ru=3,Qa=0,Ws=1,to=2,zl=0,ou=1,jm=2,Qm=3,eg=4,o0=5;var Bl=100,vx=101,_x=102,bx=103,wx=104,Eh=200,a0=201,l0=202,Sx=203,tg=204,ng=205,Mx=206,Ex=207,Tx=208,Ax=209,Rx=210,Cx=211,Ix=212,Px=213,Lx=214,Ad=0,Rd=1,Cd=2,Kc=3,Id=4,Pd=5,Ld=6,Dd=7,ig=0,Dx=1,Nx=2,Bo=0,sg=1,rg=2,og=3,ag=4,lg=5,cg=6,ug=7;var hg=300,ya=301,el=302,Th=303,Ah=304,$a=1e3,Uo=1001,Nd=1002,Oi=1003,c0=1004;var fg=1005;var ns=1006,kx=1007;var no=1008;var Or=1009,dg=1010,pg=1011,au=1012,u0=1013,vo=1014,Fr=1015,_o=1016,h0=1017,f0=1018,Hl=1020,mg=35902,gg=35899,yg=1021,xg=1022,hr=1023,Fo=1026,Ho=1027,lu=1028,d0=1029,tl=1030,p0=1031;var m0=1033,Rh=33776,Ch=33777,Ih=33778,Ph=33779,g0=35840,y0=35841,x0=35842,v0=35843,_0=36196,b0=37492,w0=37496,S0=37488,M0=37489,Lh=37490,E0=37491,T0=37808,A0=37809,R0=37810,C0=37811,I0=37812,P0=37813,L0=37814,D0=37815,N0=37816,k0=37817,U0=37818,O0=37819,F0=37820,z0=37821,B0=36492,H0=36494,V0=36495,W0=36283,q0=36284,Dh=36285,G0=36286;var oh=2300,kd=2301,Md=2302,Gm=2303,Xm=2400,Ym=2401,$m=2402;var Ux=3200;var vg=0,Ox=1,xa="",Nr="srgb",kl="srgb-linear",ah="linear",ki="srgb";var Ed=7680;var Fx=519,zx=512,Bx=513,Hx=514,_g=515,Vx=516,Wx=517,bg=518,wg=519,qx=35044,Vl=35048;var Sg="300 es",jr=2e3,lh=2001;function lb(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}var cb={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(cb.Float16Array=Float16Array);function ub(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function jc(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Gx(){let n=jc("canvas");return n.style.display="block",n}var Wy={},Qc=null;function Mg(...n){let e="THREE."+n.shift();Qc?Qc("log",e,...n):console.log(e,...n)}function Xx(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Wn(...n){n=Xx(n);let e="THREE."+n.shift();if(Qc)Qc("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function zn(...n){n=Xx(n);let e="THREE."+n.shift();if(Qc)Qc("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function Oo(...n){let e=n.join(" ");e in Wy||(Wy[e]=!0,Wn(...n))}function Yx(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var $x={[Ad]:Ad,[Cd]:Ld,[Id]:Id,[Kc]:Pd,[Rd]:Rd,[Ld]:Cd,[Dd]:Dd,[Pd]:Kc},zo=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},$s=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var wm=Math.PI/180,Ud=180/Math.PI;function Nh(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return($s[n&255]+$s[n>>8&255]+$s[n>>16&255]+$s[n>>24&255]+"-"+$s[e&255]+$s[e>>8&255]+"-"+$s[e>>16&15|64]+$s[e>>24&255]+"-"+$s[t&63|128]+$s[t>>8&255]+"-"+$s[t>>16&255]+$s[t>>24&255]+$s[i&255]+$s[i>>8&255]+$s[i>>16&255]+$s[i>>24&255]).toLowerCase()}function hi(n,e,t){return Math.max(e,Math.min(t,n))}function hb(n,e){return(n%e+e)%e}function Sm(n,e,t){return(1-t)*n+t*e}function X0(n){return Math.pow(2,Math.floor(Math.log2(n)))}function Eg(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function fb(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=Eg(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function db(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=Eg(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var Ig=class Ig{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=hi(this.x,e.x,t.x),this.y=hi(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=hi(this.x,e,t),this.y=hi(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(hi(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(hi(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Ig.prototype.isVector2=!0;var ni=Ig,oi=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,l){let a=i[s+0],h=i[s+1],y=i[s+2],g=i[s+3],p=r[o+0],x=r[o+1],_=r[o+2],T=r[o+3];if(g!==T||a!==p||h!==x||y!==_){let f=a*p+h*x+y*_+g*T;f<0&&(p=-p,x=-x,_=-_,T=-T,f=-f);let m=1-l;if(f<.9995){let w=Math.acos(f),E=Math.sin(w);m=Math.sin(m*w)/E,l=Math.sin(l*w)/E,a=a*m+p*l,h=h*m+x*l,y=y*m+_*l,g=g*m+T*l}else{a=a*m+p*l,h=h*m+x*l,y=y*m+_*l,g=g*m+T*l;let w=1/Math.sqrt(a*a+h*h+y*y+g*g);a*=w,h*=w,y*=w,g*=w}}e[t]=a,e[t+1]=h,e[t+2]=y,e[t+3]=g}static multiplyQuaternionsFlat(e,t,i,s,r,o){let l=i[s],a=i[s+1],h=i[s+2],y=i[s+3],g=r[o],p=r[o+1],x=r[o+2],_=r[o+3];return e[t]=l*_+y*g+a*x-h*p,e[t+1]=a*_+y*p+h*g-l*x,e[t+2]=h*_+y*x+l*p-a*g,e[t+3]=y*_-l*g-a*p-h*x,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,o=e._order,l=Math.cos,a=Math.sin,h=l(i/2),y=l(s/2),g=l(r/2),p=a(i/2),x=a(s/2),_=a(r/2);switch(o){case"XYZ":this._x=p*y*g+h*x*_,this._y=h*x*g-p*y*_,this._z=h*y*_+p*x*g,this._w=h*y*g-p*x*_;break;case"YXZ":this._x=p*y*g+h*x*_,this._y=h*x*g-p*y*_,this._z=h*y*_-p*x*g,this._w=h*y*g+p*x*_;break;case"ZXY":this._x=p*y*g-h*x*_,this._y=h*x*g+p*y*_,this._z=h*y*_+p*x*g,this._w=h*y*g-p*x*_;break;case"ZYX":this._x=p*y*g-h*x*_,this._y=h*x*g+p*y*_,this._z=h*y*_-p*x*g,this._w=h*y*g+p*x*_;break;case"YZX":this._x=p*y*g+h*x*_,this._y=h*x*g+p*y*_,this._z=h*y*_-p*x*g,this._w=h*y*g-p*x*_;break;case"XZY":this._x=p*y*g-h*x*_,this._y=h*x*g-p*y*_,this._z=h*y*_+p*x*g,this._w=h*y*g+p*x*_;break;default:Wn("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],l=t[5],a=t[9],h=t[2],y=t[6],g=t[10],p=i+l+g;if(p>0){let x=.5/Math.sqrt(p+1);this._w=.25/x,this._x=(y-a)*x,this._y=(r-h)*x,this._z=(o-s)*x}else if(i>l&&i>g){let x=2*Math.sqrt(1+i-l-g);this._w=(y-a)/x,this._x=.25*x,this._y=(s+o)/x,this._z=(r+h)/x}else if(l>g){let x=2*Math.sqrt(1+l-i-g);this._w=(r-h)/x,this._x=(s+o)/x,this._y=.25*x,this._z=(a+y)/x}else{let x=2*Math.sqrt(1+g-i-l);this._w=(o-s)/x,this._x=(r+h)/x,this._y=(a+y)/x,this._z=.25*x}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(hi(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,l=t._x,a=t._y,h=t._z,y=t._w;return this._x=i*y+o*l+s*h-r*a,this._y=s*y+o*a+r*l-i*h,this._z=r*y+o*h+i*a-s*l,this._w=o*y-i*l-s*a-r*h,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,l=this.dot(e);l<0&&(i=-i,s=-s,r=-r,o=-o,l=-l);let a=1-t;if(l<.9995){let h=Math.acos(l),y=Math.sin(h);a=Math.sin(a*h)/y,t=Math.sin(t*h)/y,this._x=this._x*a+i*t,this._y=this._y*a+s*t,this._z=this._z*a+r*t,this._w=this._w*a+o*t,this._onChangeCallback()}else this._x=this._x*a+i*t,this._y=this._y*a+s*t,this._z=this._z*a+r*t,this._w=this._w*a+o*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Pg=class Pg{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(qy.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(qy.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,l=e.z,a=e.w,h=2*(o*s-l*i),y=2*(l*t-r*s),g=2*(r*i-o*t);return this.x=t+a*h+o*g-l*y,this.y=i+a*y+l*h-r*g,this.z=s+a*g+r*y-o*h,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=hi(this.x,e.x,t.x),this.y=hi(this.y,e.y,t.y),this.z=hi(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=hi(this.x,e,t),this.y=hi(this.y,e,t),this.z=hi(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(hi(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,o=t.x,l=t.y,a=t.z;return this.x=s*a-r*l,this.y=r*o-i*a,this.z=i*l-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Mm.copy(this).projectOnVector(e),this.sub(Mm)}reflect(e){return this.sub(Mm.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(hi(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Pg.prototype.isVector3=!0;var me=Pg,Mm=new me,qy=new oi,Lg=class Lg{constructor(e,t,i,s,r,o,l,a,h){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,l,a,h)}set(e,t,i,s,r,o,l,a,h){let y=this.elements;return y[0]=e,y[1]=s,y[2]=l,y[3]=t,y[4]=r,y[5]=a,y[6]=i,y[7]=o,y[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],l=i[3],a=i[6],h=i[1],y=i[4],g=i[7],p=i[2],x=i[5],_=i[8],T=s[0],f=s[3],m=s[6],w=s[1],E=s[4],M=s[7],A=s[2],S=s[5],d=s[8];return r[0]=o*T+l*w+a*A,r[3]=o*f+l*E+a*S,r[6]=o*m+l*M+a*d,r[1]=h*T+y*w+g*A,r[4]=h*f+y*E+g*S,r[7]=h*m+y*M+g*d,r[2]=p*T+x*w+_*A,r[5]=p*f+x*E+_*S,r[8]=p*m+x*M+_*d,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],l=e[5],a=e[6],h=e[7],y=e[8];return t*o*y-t*l*h-i*r*y+i*l*a+s*r*h-s*o*a}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],l=e[5],a=e[6],h=e[7],y=e[8],g=y*o-l*h,p=l*a-y*r,x=h*r-o*a,_=t*g+i*p+s*x;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let T=1/_;return e[0]=g*T,e[1]=(s*h-y*i)*T,e[2]=(l*i-s*o)*T,e[3]=p*T,e[4]=(y*t-s*a)*T,e[5]=(s*r-l*t)*T,e[6]=x*T,e[7]=(i*a-h*t)*T,e[8]=(o*t-i*r)*T,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,l){let a=Math.cos(r),h=Math.sin(r);return this.set(i*a,i*h,-i*(a*o+h*l)+o+e,-s*h,s*a,-s*(-h*o+a*l)+l+t,0,0,1),this}scale(e,t){return Oo("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Em.makeScale(e,t)),this}rotate(e){return Oo("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Em.makeRotation(-e)),this}translate(e,t){return Oo("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Em.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Lg.prototype.isMatrix3=!0;var Yn=Lg,Em=new Yn,Gy=new Yn().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Xy=new Yn().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function pb(){let n={enabled:!0,workingColorSpace:kl,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ki&&(s.r=pa(s.r),s.g=pa(s.g),s.b=pa(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ki&&(s.r=Zc(s.r),s.g=Zc(s.g),s.b=Zc(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===xa?ah:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[kl]:{primaries:e,whitePoint:i,transfer:ah,toXYZ:Gy,fromXYZ:Xy,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Nr},outputColorSpaceConfig:{drawingBufferColorSpace:Nr}},[Nr]:{primaries:e,whitePoint:i,transfer:ki,toXYZ:Gy,fromXYZ:Xy,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Nr}}}),n}var ui=pb();function pa(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Zc(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var kc,Od=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{kc===void 0&&(kc=jc("canvas")),kc.width=e.width,kc.height=e.height;let s=kc.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=kc}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=jc("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=pa(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(pa(t[i]/255)*255):t[i]=pa(t[i]);return{data:t,width:e.width,height:e.height}}else return Wn("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},mb=0,eu=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:mb++}),this.uuid=Nh(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,l=s.length;o<l;o++)s[o].isDataTexture?r.push(Tm(s[o].image)):r.push(Tm(s[o]))}else r=Tm(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function Tm(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Od.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Wn("Texture: Unable to serialize Texture."),{})}var gb=0,Am=new me,ur=class n extends zo{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Uo,s=Uo,r=ns,o=no,l=hr,a=Or,h=n.DEFAULT_ANISOTROPY,y=xa){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:gb++}),this.uuid=Nh(),this.name="",this.source=new eu(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=h,this.format=l,this.internalFormat=null,this.type=a,this.offset=new ni(0,0),this.repeat=new ni(1,1),this.center=new ni(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Yn,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=y,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Am).x}get height(){return this.source.getSize(Am).y}get depth(){return this.source.getSize(Am).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){Wn(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Wn(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==hg)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case $a:e.x=e.x-Math.floor(e.x);break;case Uo:e.x=e.x<0?0:1;break;case Nd:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case $a:e.y=e.y-Math.floor(e.y);break;case Uo:e.y=e.y<0?0:1;break;case Nd:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};ur.DEFAULT_IMAGE=null;ur.DEFAULT_MAPPING=hg;ur.DEFAULT_ANISOTROPY=1;var Dg=class Dg{constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=hi(e.w,-1,1);this.w=2*Math.acos(t);let i=Math.sqrt(1-t*t);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,a=e.elements,h=a[0],y=a[4],g=a[8],p=a[1],x=a[5],_=a[9],T=a[2],f=a[6],m=a[10];if(Math.abs(y-p)<.01&&Math.abs(g-T)<.01&&Math.abs(_-f)<.01){if(Math.abs(y+p)<.1&&Math.abs(g+T)<.1&&Math.abs(_+f)<.1&&Math.abs(h+x+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let E=(h+1)/2,M=(x+1)/2,A=(m+1)/2,S=(y+p)/4,d=(g+T)/4,b=(_+f)/4;return E>M&&E>A?E<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(E),s=S/i,r=d/i):M>A?M<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),i=S/s,r=b/s):A<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),i=d/r,s=b/r),this.set(i,s,r,t),this}let w=Math.sqrt((f-_)*(f-_)+(g-T)*(g-T)+(p-y)*(p-y));return Math.abs(w)<.001&&(w=1),this.x=(f-_)/w,this.y=(g-T)/w,this.z=(p-y)/w,this.w=Math.acos((h+x+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=hi(this.x,e.x,t.x),this.y=hi(this.y,e.y,t.y),this.z=hi(this.z,e.z,t.z),this.w=hi(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=hi(this.x,e,t),this.y=hi(this.y,e,t),this.z=hi(this.z,e,t),this.w=hi(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(hi(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Dg.prototype.isVector4=!0;var Li=Dg,Fd=class extends zo{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ns,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Li(0,0,e,t),this.scissorTest=!1,this.viewport=new Li(0,0,e,t),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new ur({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:ns,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,o=this.textures.length;r<o;r++){let l=this.textures[r],a=l.images?l.images[0]:l.image;a.width=e,a.height=t,a.depth=i,l.isData3DTexture!==!0&&(l.isArrayTexture=a.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=i),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new eu(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Vs=class extends Fd{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},ch=class extends ur{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Oi,this.minFilter=Oi,this.wrapR=Uo,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var zd=class extends ur{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Oi,this.minFilter=Oi,this.wrapR=Uo,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var r0=class r0{constructor(e,t,i,s,r,o,l,a,h,y,g,p,x,_,T,f){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,l,a,h,y,g,p,x,_,T,f)}set(e,t,i,s,r,o,l,a,h,y,g,p,x,_,T,f){let m=this.elements;return m[0]=e,m[4]=t,m[8]=i,m[12]=s,m[1]=r,m[5]=o,m[9]=l,m[13]=a,m[2]=h,m[6]=y,m[10]=g,m[14]=p,m[3]=x,m[7]=_,m[11]=T,m[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new r0().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/Uc.setFromMatrixColumn(e,0).length(),r=1/Uc.setFromMatrixColumn(e,1).length(),o=1/Uc.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),l=Math.sin(i),a=Math.cos(s),h=Math.sin(s),y=Math.cos(r),g=Math.sin(r);if(e.order==="XYZ"){let p=o*y,x=o*g,_=l*y,T=l*g;t[0]=a*y,t[4]=-a*g,t[8]=h,t[1]=x+_*h,t[5]=p-T*h,t[9]=-l*a,t[2]=T-p*h,t[6]=_+x*h,t[10]=o*a}else if(e.order==="YXZ"){let p=a*y,x=a*g,_=h*y,T=h*g;t[0]=p+T*l,t[4]=_*l-x,t[8]=o*h,t[1]=o*g,t[5]=o*y,t[9]=-l,t[2]=x*l-_,t[6]=T+p*l,t[10]=o*a}else if(e.order==="ZXY"){let p=a*y,x=a*g,_=h*y,T=h*g;t[0]=p-T*l,t[4]=-o*g,t[8]=_+x*l,t[1]=x+_*l,t[5]=o*y,t[9]=T-p*l,t[2]=-o*h,t[6]=l,t[10]=o*a}else if(e.order==="ZYX"){let p=o*y,x=o*g,_=l*y,T=l*g;t[0]=a*y,t[4]=_*h-x,t[8]=p*h+T,t[1]=a*g,t[5]=T*h+p,t[9]=x*h-_,t[2]=-h,t[6]=l*a,t[10]=o*a}else if(e.order==="YZX"){let p=o*a,x=o*h,_=l*a,T=l*h;t[0]=a*y,t[4]=T-p*g,t[8]=_*g+x,t[1]=g,t[5]=o*y,t[9]=-l*y,t[2]=-h*y,t[6]=x*g+_,t[10]=p-T*g}else if(e.order==="XZY"){let p=o*a,x=o*h,_=l*a,T=l*h;t[0]=a*y,t[4]=-g,t[8]=h*y,t[1]=p*g+T,t[5]=o*y,t[9]=x*g-_,t[2]=_*g-x,t[6]=l*y,t[10]=T*g+p}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(yb,e,xb)}lookAt(e,t,i){let s=this.elements;return Lr.subVectors(e,t),Lr.lengthSq()===0&&(Lr.z=1),Lr.normalize(),qa.crossVectors(i,Lr),qa.lengthSq()===0&&(Math.abs(i.z)===1?Lr.x+=1e-4:Lr.z+=1e-4,Lr.normalize(),qa.crossVectors(i,Lr)),qa.normalize(),jf.crossVectors(Lr,qa),s[0]=qa.x,s[4]=jf.x,s[8]=Lr.x,s[1]=qa.y,s[5]=jf.y,s[9]=Lr.y,s[2]=qa.z,s[6]=jf.z,s[10]=Lr.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],l=i[4],a=i[8],h=i[12],y=i[1],g=i[5],p=i[9],x=i[13],_=i[2],T=i[6],f=i[10],m=i[14],w=i[3],E=i[7],M=i[11],A=i[15],S=s[0],d=s[4],b=s[8],N=s[12],R=s[1],C=s[5],O=s[9],D=s[13],I=s[2],z=s[6],G=s[10],B=s[14],j=s[3],H=s[7],k=s[11],J=s[15];return r[0]=o*S+l*R+a*I+h*j,r[4]=o*d+l*C+a*z+h*H,r[8]=o*b+l*O+a*G+h*k,r[12]=o*N+l*D+a*B+h*J,r[1]=y*S+g*R+p*I+x*j,r[5]=y*d+g*C+p*z+x*H,r[9]=y*b+g*O+p*G+x*k,r[13]=y*N+g*D+p*B+x*J,r[2]=_*S+T*R+f*I+m*j,r[6]=_*d+T*C+f*z+m*H,r[10]=_*b+T*O+f*G+m*k,r[14]=_*N+T*D+f*B+m*J,r[3]=w*S+E*R+M*I+A*j,r[7]=w*d+E*C+M*z+A*H,r[11]=w*b+E*O+M*G+A*k,r[15]=w*N+E*D+M*B+A*J,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],l=e[5],a=e[9],h=e[13],y=e[2],g=e[6],p=e[10],x=e[14],_=e[3],T=e[7],f=e[11],m=e[15],w=a*x-h*p,E=l*x-h*g,M=l*p-a*g,A=o*x-h*y,S=o*p-a*y,d=o*g-l*y;return t*(T*w-f*E+m*M)-i*(_*w-f*A+m*S)+s*(_*E-T*A+m*d)-r*(_*M-T*S+f*d)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],o=e[5],l=e[9],a=e[2],h=e[6],y=e[10];return t*(o*y-l*h)-i*(r*y-l*a)+s*(r*h-o*a)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],l=e[5],a=e[6],h=e[7],y=e[8],g=e[9],p=e[10],x=e[11],_=e[12],T=e[13],f=e[14],m=e[15],w=t*l-i*o,E=t*a-s*o,M=t*h-r*o,A=i*a-s*l,S=i*h-r*l,d=s*h-r*a,b=y*T-g*_,N=y*f-p*_,R=y*m-x*_,C=g*f-p*T,O=g*m-x*T,D=p*m-x*f,I=w*D-E*O+M*C+A*R-S*N+d*b;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let z=1/I;return e[0]=(l*D-a*O+h*C)*z,e[1]=(s*O-i*D-r*C)*z,e[2]=(T*d-f*S+m*A)*z,e[3]=(p*S-g*d-x*A)*z,e[4]=(a*R-o*D-h*N)*z,e[5]=(t*D-s*R+r*N)*z,e[6]=(f*M-_*d-m*E)*z,e[7]=(y*d-p*M+x*E)*z,e[8]=(o*O-l*R+h*b)*z,e[9]=(i*R-t*O-r*b)*z,e[10]=(_*S-T*M+m*w)*z,e[11]=(g*M-y*S-x*w)*z,e[12]=(l*N-o*C-a*b)*z,e[13]=(t*C-i*N+s*b)*z,e[14]=(T*E-_*A-f*w)*z,e[15]=(y*A-g*E+p*w)*z,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,l=e.y,a=e.z,h=r*o,y=r*l;return this.set(h*o+i,h*l-s*a,h*a+s*l,0,h*l+s*a,y*l+i,y*a-s*o,0,h*a-s*l,y*a+s*o,r*a*a+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,o=t._y,l=t._z,a=t._w,h=r+r,y=o+o,g=l+l,p=r*h,x=r*y,_=r*g,T=o*y,f=o*g,m=l*g,w=a*h,E=a*y,M=a*g,A=i.x,S=i.y,d=i.z;return s[0]=(1-(T+m))*A,s[1]=(x+M)*A,s[2]=(_-E)*A,s[3]=0,s[4]=(x-M)*S,s[5]=(1-(p+m))*S,s[6]=(f+w)*S,s[7]=0,s[8]=(_+E)*d,s[9]=(f-w)*d,s[10]=(1-(p+T))*d,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let o=Uc.set(s[0],s[1],s[2]).length(),l=Uc.set(s[4],s[5],s[6]).length(),a=Uc.set(s[8],s[9],s[10]).length();r<0&&(o=-o),po.copy(this);let h=1/o,y=1/l,g=1/a;return po.elements[0]*=h,po.elements[1]*=h,po.elements[2]*=h,po.elements[4]*=y,po.elements[5]*=y,po.elements[6]*=y,po.elements[8]*=g,po.elements[9]*=g,po.elements[10]*=g,t.setFromRotationMatrix(po),i.x=o,i.y=l,i.z=a,this}makePerspective(e,t,i,s,r,o,l=jr,a=!1){let h=this.elements,y=2*r/(t-e),g=2*r/(i-s),p=(t+e)/(t-e),x=(i+s)/(i-s),_,T;if(a)_=r/(o-r),T=o*r/(o-r);else if(l===jr)_=-(o+r)/(o-r),T=-2*o*r/(o-r);else if(l===lh)_=-o/(o-r),T=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return h[0]=y,h[4]=0,h[8]=p,h[12]=0,h[1]=0,h[5]=g,h[9]=x,h[13]=0,h[2]=0,h[6]=0,h[10]=_,h[14]=T,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(e,t,i,s,r,o,l=jr,a=!1){let h=this.elements,y=2/(t-e),g=2/(i-s),p=-(t+e)/(t-e),x=-(i+s)/(i-s),_,T;if(a)_=1/(o-r),T=o/(o-r);else if(l===jr)_=-2/(o-r),T=-(o+r)/(o-r);else if(l===lh)_=-1/(o-r),T=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return h[0]=y,h[4]=0,h[8]=0,h[12]=p,h[1]=0,h[5]=g,h[9]=0,h[13]=x,h[2]=0,h[6]=0,h[10]=_,h[14]=T,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};r0.prototype.isMatrix4=!0;var Jn=r0,Uc=new me,po=new Jn,yb=new me(0,0,0),xb=new me(1,1,1),qa=new me,jf=new me,Lr=new me,Yy=new Jn,$y=new oi,Ms=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],o=s[4],l=s[8],a=s[1],h=s[5],y=s[9],g=s[2],p=s[6],x=s[10];switch(t){case"XYZ":this._y=Math.asin(hi(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-y,x),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(p,h),this._z=0);break;case"YXZ":this._x=Math.asin(-hi(y,-1,1)),Math.abs(y)<.9999999?(this._y=Math.atan2(l,x),this._z=Math.atan2(a,h)):(this._y=Math.atan2(-g,r),this._z=0);break;case"ZXY":this._x=Math.asin(hi(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-g,x),this._z=Math.atan2(-o,h)):(this._y=0,this._z=Math.atan2(a,r));break;case"ZYX":this._y=Math.asin(-hi(g,-1,1)),Math.abs(g)<.9999999?(this._x=Math.atan2(p,x),this._z=Math.atan2(a,r)):(this._x=0,this._z=Math.atan2(-o,h));break;case"YZX":this._z=Math.asin(hi(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-y,h),this._y=Math.atan2(-g,r)):(this._x=0,this._y=Math.atan2(l,x));break;case"XZY":this._z=Math.asin(-hi(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(p,h),this._y=Math.atan2(l,r)):(this._x=Math.atan2(-y,x),this._y=0);break;default:Wn("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Yy.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Yy,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return $y.setFromEuler(this),this.setFromQuaternion($y,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ms.DEFAULT_ORDER="XYZ";var uh=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},vb=0,Jy=new me,Oc=new oi,ca=new Jn,Qf=new me,eh=new me,_b=new me,bb=new oi,Zy=new me(1,0,0),Ky=new me(0,1,0),jy=new me(0,0,1),Qy={type:"added"},wb={type:"removed"},Fc={type:"childadded",child:null},Rm={type:"childremoved",child:null},Cm=!0,Im=!0,Qr=class n extends zo{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:vb++}),this.uuid=Nh(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new me,t=new Ms,i=new oi,s=new me(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Jn},normalMatrix:{value:new Yn}}),this.matrix=new Jn,this.matrixWorld=new Jn,this.matrixAutoUpdate=Cm,this.matrixWorldAutoUpdate=Im,this.matrixWorldNeedsUpdate=!1,this.layers=new uh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Oc.setFromAxisAngle(e,t),this.quaternion.multiply(Oc),this}rotateOnWorldAxis(e,t){return Oc.setFromAxisAngle(e,t),this.quaternion.premultiply(Oc),this}rotateX(e){return this.rotateOnAxis(Zy,e)}rotateY(e){return this.rotateOnAxis(Ky,e)}rotateZ(e){return this.rotateOnAxis(jy,e)}translateOnAxis(e,t){return Jy.copy(e).applyQuaternion(this.quaternion),this.position.add(Jy.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Zy,e)}translateY(e){return this.translateOnAxis(Ky,e)}translateZ(e){return this.translateOnAxis(jy,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ca.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Qf.copy(e):Qf.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),eh.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ca.lookAt(eh,Qf,this.up):ca.lookAt(Qf,eh,this.up),this.quaternion.setFromRotationMatrix(ca),s&&(ca.extractRotation(s.matrixWorld),Oc.setFromRotationMatrix(ca),this.quaternion.premultiply(Oc.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(zn("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Qy),Fc.child=e,this.dispatchEvent(Fc),Fc.child=null):zn("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(wb),Rm.child=e,this.dispatchEvent(Rm),Rm.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ca.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ca.multiply(e.parent.matrixWorld)),e.applyMatrix4(ca),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Qy),Fc.child=e,this.dispatchEvent(Fc),Fc.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(eh,e,_b),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(eh,bb,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let o=0,l=r.length;o<l;o++)r[o].updateWorldMatrix(!1,!0,i)}return i}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(l=>({...l})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(l,a){return l[a.uuid]===void 0&&(l[a.uuid]=a.toJSON(e)),a.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let a=l.shapes;if(Array.isArray(a))for(let h=0,y=a.length;h<y;h++){let g=a[h];r(e.shapes,g)}else r(e.shapes,a)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let a=0,h=this.material.length;a<h;a++)l.push(r(e.materials,this.material[a]));s.material=l}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let l=0;l<this.children.length;l++)s.children.push(this.children[l].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let l=0;l<this.animations.length;l++){let a=this.animations[l];s.animations.push(r(e.animations,a))}}if(t){let l=o(e.geometries),a=o(e.materials),h=o(e.textures),y=o(e.images),g=o(e.shapes),p=o(e.skeletons),x=o(e.animations),_=o(e.nodes);l.length>0&&(i.geometries=l),a.length>0&&(i.materials=a),h.length>0&&(i.textures=h),y.length>0&&(i.images=y),g.length>0&&(i.shapes=g),p.length>0&&(i.skeletons=p),x.length>0&&(i.animations=x),_.length>0&&(i.nodes=_)}return i.object=s,i;function o(l){let a=[];for(let h in l){let y=l[h];delete y.metadata,a.push(y)}return a}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Oo('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Cm}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Oo('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Cm=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Oo('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Im}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Oo('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Im=e}};Qr.DEFAULT_UP=new me(0,1,0);var Ct=class extends Qr{constructor(){super(),this.isGroup=!0,this.type="Group"}},Sb={type:"move"},tu=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ct,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ct,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new me,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new me),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ct,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new me,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new me,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null,l=this._targetRay,a=this._grip,h=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(h&&e.hand){o=!0;for(let T of e.hand.values()){let f=t.getJointPose(T,i),m=this._getHandJoint(h,T);f!==null&&(m.matrix.fromArray(f.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=f.radius),m.visible=f!==null}let y=h.joints["index-finger-tip"],g=h.joints["thumb-tip"],p=y.position.distanceTo(g.position),x=.02,_=.005;h.inputState.pinching&&p>x+_?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!h.inputState.pinching&&p<=x-_&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else a!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,a.eventsEnabled&&a.dispatchEvent({type:"gripUpdated",data:e,target:this})));l!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(Sb)))}return l!==null&&(l.visible=s!==null),a!==null&&(a.visible=r!==null),h!==null&&(h.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Ct;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Jx={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},mo={h:0,s:0,l:0},Il={h:0,s:0,l:0};function Pm(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var gi=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Nr){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ui.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=ui.workingColorSpace){return this.r=e,this.g=t,this.b=i,ui.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=ui.workingColorSpace){if(e=hb(e,1),t=hi(t,0,1),i=hi(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=Pm(o,r,e+1/3),this.g=Pm(o,r,e),this.b=Pm(o,r,e-1/3)}return ui.colorSpaceToWorking(this,s),this}setStyle(e,t=Nr){function i(r){r!==void 0&&parseFloat(r)<1&&Wn("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],l=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Wn("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);Wn("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Nr){let i=Jx[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Wn("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=pa(e.r),this.g=pa(e.g),this.b=pa(e.b),this}copyLinearToSRGB(e){return this.r=Zc(e.r),this.g=Zc(e.g),this.b=Zc(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Nr){return ui.workingToColorSpace(Js.copy(this),e),Math.round(hi(Js.r*255,0,255))*65536+Math.round(hi(Js.g*255,0,255))*256+Math.round(hi(Js.b*255,0,255))}getHexString(e=Nr){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ui.workingColorSpace){ui.workingToColorSpace(Js.copy(this),t);let i=Js.r,s=Js.g,r=Js.b,o=Math.max(i,s,r),l=Math.min(i,s,r),a,h,y=(l+o)/2;if(l===o)a=0,h=0;else{let g=o-l;switch(h=y<=.5?g/(o+l):g/(2-o-l),o){case i:a=(s-r)/g+(s<r?6:0);break;case s:a=(r-i)/g+2;break;case r:a=(i-s)/g+4;break}a/=6}return e.h=a,e.s=h,e.l=y,e}getRGB(e,t=ui.workingColorSpace){return ui.workingToColorSpace(Js.copy(this),t),e.r=Js.r,e.g=Js.g,e.b=Js.b,e}getStyle(e=Nr){ui.workingToColorSpace(Js.copy(this),e);let t=Js.r,i=Js.g,s=Js.b;return e!==Nr?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(mo),this.setHSL(mo.h+e,mo.s+t,mo.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(mo),e.getHSL(Il),mo.s===0&&(mo.h=Il.h),Il.s===0&&(Il.h=mo.h);let i=Sm(mo.h,Il.h,t),s=Sm(mo.s,Il.s,t),r=Sm(mo.l,Il.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Js=new gi;gi.NAMES=Jx;var ma=class extends Qr{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ms,this.environmentIntensity=1,this.environmentRotation=new Ms,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},go=new me,ua=new me,Lm=new me,ha=new me,zc=new me,Bc=new me,ex=new me,Dm=new me,Nm=new me,km=new me,Um=new Li,Om=new Li,Fm=new Li,hh=class n{constructor(e=new me,t=new me,i=new me){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),go.subVectors(e,t),s.cross(go);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){go.subVectors(s,t),ua.subVectors(i,t),Lm.subVectors(e,t);let o=go.dot(go),l=go.dot(ua),a=go.dot(Lm),h=ua.dot(ua),y=ua.dot(Lm),g=o*h-l*l;if(g===0)return r.set(0,0,0),null;let p=1/g,x=(h*a-l*y)*p,_=(o*y-l*a)*p;return r.set(1-x-_,_,x)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,ha)===null?!1:ha.x>=0&&ha.y>=0&&ha.x+ha.y<=1}static getInterpolation(e,t,i,s,r,o,l,a){return this.getBarycoord(e,t,i,s,ha)===null?(a.x=0,a.y=0,"z"in a&&(a.z=0),"w"in a&&(a.w=0),null):(a.setScalar(0),a.addScaledVector(r,ha.x),a.addScaledVector(o,ha.y),a.addScaledVector(l,ha.z),a)}static getInterpolatedAttribute(e,t,i,s,r,o){return Um.setScalar(0),Om.setScalar(0),Fm.setScalar(0),Um.fromBufferAttribute(e,t),Om.fromBufferAttribute(e,i),Fm.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Um,r.x),o.addScaledVector(Om,r.y),o.addScaledVector(Fm,r.z),o}static isFrontFacing(e,t,i,s){return go.subVectors(i,t),ua.subVectors(e,t),go.cross(ua).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return go.subVectors(this.c,this.b),ua.subVectors(this.a,this.b),go.cross(ua).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,o,l;zc.subVectors(s,i),Bc.subVectors(r,i),Dm.subVectors(e,i);let a=zc.dot(Dm),h=Bc.dot(Dm);if(a<=0&&h<=0)return t.copy(i);Nm.subVectors(e,s);let y=zc.dot(Nm),g=Bc.dot(Nm);if(y>=0&&g<=y)return t.copy(s);let p=a*g-y*h;if(p<=0&&a>=0&&y<=0&&a-y>0)return o=a/(a-y),t.copy(i).addScaledVector(zc,o);km.subVectors(e,r);let x=zc.dot(km),_=Bc.dot(km);if(_>=0&&x<=_)return t.copy(r);let T=x*h-a*_;if(T<=0&&h>=0&&_<=0)return l=h/(h-_),t.copy(i).addScaledVector(Bc,l);let f=y*_-x*g;if(f<=0&&g-y>=0&&x-_>=0)return ex.subVectors(r,s),l=(g-y)/(g-y+(x-_)),t.copy(s).addScaledVector(ex,l);let m=1/(f+T+p);return o=T*m,l=p*m,t.copy(i).addScaledVector(zc,o).addScaledVector(Bc,l)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},eo=class{constructor(e=new me(1/0,1/0,1/0),t=new me(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(yo.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(yo.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=yo.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,l=r.count;o<l;o++)e.isMesh===!0?e.getVertexPosition(o,yo):yo.fromBufferAttribute(r,o),yo.applyMatrix4(e.matrixWorld),this.expandByPoint(yo);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ed.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ed.copy(i.boundingBox)),ed.applyMatrix4(e.matrixWorld),this.union(ed)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,yo),yo.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(th),td.subVectors(this.max,th),Hc.subVectors(e.a,th),Vc.subVectors(e.b,th),Wc.subVectors(e.c,th),!zm(Mb,Hc,Vc,Wc,td)))return!1;Ga.subVectors(Vc,Hc),Xa.subVectors(Wc,Vc),Pl.subVectors(Hc,Wc);let t=[0,-Ga.z,Ga.y,0,-Xa.z,Xa.y,0,-Pl.z,Pl.y,Ga.z,0,-Ga.x,Xa.z,0,-Xa.x,Pl.z,0,-Pl.x,-Ga.y,Ga.x,0,-Xa.y,Xa.x,0,-Pl.y,Pl.x,0];return zm(t,Hc,Vc,Wc,td)?(nd.crossVectors(Ga,Xa),t=[nd.x,nd.y,nd.z],zm(t,Hc,Vc,Wc,td)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,yo).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(yo).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(fa[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),fa[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),fa[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),fa[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),fa[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),fa[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),fa[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),fa[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(fa),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},fa=[new me,new me,new me,new me,new me,new me,new me,new me],yo=new me,ed=new eo,Hc=new me,Vc=new me,Wc=new me,Ga=new me,Xa=new me,Pl=new me,th=new me,td=new me,nd=new me,Ll=new me,Mb=[1,0,0,0,1,0,0,0,1];function zm(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Ll.fromArray(n,r);let l=s.x*Math.abs(Ll.x)+s.y*Math.abs(Ll.y)+s.z*Math.abs(Ll.z),a=e.dot(Ll),h=t.dot(Ll),y=i.dot(Ll);if(Math.max(-Math.max(a,h,y),Math.min(a,h,y))>l)return!1}return!0}var ys=new me,id=new ni,Eb=0,bi=class extends zo{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Eb++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=qx,this.updateRanges=[],this.gpuType=Fr,this.version=0,this._normalizationScale=e!==void 0?Eg(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)id.fromBufferAttribute(this,t),id.applyMatrix3(e),this.setXY(t,id.x,id.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)ys.fromBufferAttribute(this,t),ys.applyMatrix3(e),this.setXYZ(t,ys.x,ys.y,ys.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)ys.fromBufferAttribute(this,t),ys.applyMatrix4(e),this.setXYZ(t,ys.x,ys.y,ys.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)ys.fromBufferAttribute(this,t),ys.applyNormalMatrix(e),this.setXYZ(t,ys.x,ys.y,ys.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)ys.fromBufferAttribute(this,t),ys.transformDirection(e),this.setXYZ(t,ys.x,ys.y,ys.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):fb(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):db(e,this.array)}};var fh=class extends bi{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var dh=class extends bi{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var us=class extends bi{constructor(e,t,i){super(new Float32Array(e),t,i)}},Tb=new eo,nh=new me,Bm=new me,Ja=class{constructor(e=new me,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Tb.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;nh.subVectors(e,this.center);let t=nh.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(nh,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Bm.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(nh.copy(e.center).add(Bm)),this.expandByPoint(nh.copy(e.center).sub(Bm))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Ab=0,Kr=new Jn,Hm=new Qr,qc=new me,Dr=new eo,ih=new eo,No=new me,sd=new me,rd=new me,Zi=class n extends zo{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ab++}),this.uuid=Nh(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(lb(e)?dh:fh)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Yn().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Kr.makeRotationFromQuaternion(e),this.applyMatrix4(Kr),this}rotateX(e){return Kr.makeRotationX(e),this.applyMatrix4(Kr),this}rotateY(e){return Kr.makeRotationY(e),this.applyMatrix4(Kr),this}rotateZ(e){return Kr.makeRotationZ(e),this.applyMatrix4(Kr),this}translate(e,t,i){return Kr.makeTranslation(e,t,i),this.applyMatrix4(Kr),this}scale(e,t,i){return Kr.makeScale(e,t,i),this.applyMatrix4(Kr),this}lookAt(e){return Hm.lookAt(e),Hm.updateMatrix(),this.applyMatrix4(Hm.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(qc).negate(),this.translate(qc.x,qc.y,qc.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new us(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Wn("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new eo);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){zn("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new me(-1/0,-1/0,-1/0),new me(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];Dr.setFromBufferAttribute(r),this.morphTargetsRelative?(sd.addVectors(this.boundingBox.min,Dr.min),rd.addVectors(this.boundingBox.max,Dr.max),this.boundingBox.expandByPoint(sd),this.boundingBox.expandByPoint(rd)):(this.boundingBox.expandByPoint(Dr.min),this.boundingBox.expandByPoint(Dr.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&zn('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ja);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){zn("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new me,1/0);return}if(e){let i=this.boundingSphere.center;if(Dr.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let l=t[r];ih.setFromBufferAttribute(l),this.morphTargetsRelative?(sd.addVectors(Dr.min,ih.min),rd.addVectors(Dr.max,ih.max),Dr.expandByPoint(sd),Dr.expandByPoint(rd)):(Dr.expandByPoint(ih.min),Dr.expandByPoint(ih.max))}Dr.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)No.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(No));if(t)for(let r=0,o=t.length;r<o;r++){let l=t[r],a=this.morphTargetsRelative;for(let h=0,y=l.count;h<y;h++)No.fromBufferAttribute(l,h),a&&(qc.fromBufferAttribute(e,h),No.add(qc)),s=Math.max(s,i.distanceToSquared(No))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&zn('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){zn("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new bi(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let l=[],a=[],h=new Uint8Array(i.count);for(let N=0;N<i.count;N++)l[N]=new me,a[N]=new me;let y=new me,g=new me,p=new me,x=new ni,_=new ni,T=new ni,f=new me,m=new me;function w(N,R,C){h[N]=h[R]=h[C]=1,y.fromBufferAttribute(i,N),g.fromBufferAttribute(i,R),p.fromBufferAttribute(i,C),x.fromBufferAttribute(r,N),_.fromBufferAttribute(r,R),T.fromBufferAttribute(r,C),g.sub(y),p.sub(y),_.sub(x),T.sub(x);let O=1/(_.x*T.y-T.x*_.y);isFinite(O)&&(f.copy(g).multiplyScalar(T.y).addScaledVector(p,-_.y).multiplyScalar(O),m.copy(p).multiplyScalar(_.x).addScaledVector(g,-T.x).multiplyScalar(O),l[N].add(f),l[R].add(f),l[C].add(f),a[N].add(m),a[R].add(m),a[C].add(m))}let E=this.groups;E.length===0&&(E=[{start:0,count:e.count}]);for(let N=0,R=E.length;N<R;++N){let C=E[N],O=C.start,D=C.count;for(let I=O,z=Math.min(e.count,O+D);I<z;I+=3)w(e.getX(I+0),e.getX(I+1),e.getX(I+2))}let M=new me,A=new me,S=new me,d=new me;function b(N){S.fromBufferAttribute(s,N),d.copy(S);let R=l[N];M.copy(R),M.sub(S.multiplyScalar(S.dot(R))).normalize(),M.lengthSq()===0&&(Math.abs(d.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(d,M).normalize()),A.crossVectors(d,R);let O=A.dot(a[N])<0?-1:1;o.setXYZW(N,M.x,M.y,M.z,O)}for(let N=0,R=i.count;N<R;++N)h[N]&&b(N);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new bi(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let p=0,x=i.count;p<x;p++)i.setXYZ(p,0,0,0);let s=new me,r=new me,o=new me,l=new me,a=new me,h=new me,y=new me,g=new me;if(e)for(let p=0,x=e.count;p<x;p+=3){let _=e.getX(p+0),T=e.getX(p+1),f=e.getX(p+2);s.fromBufferAttribute(t,_),r.fromBufferAttribute(t,T),o.fromBufferAttribute(t,f),y.subVectors(o,r),g.subVectors(s,r),y.cross(g),l.fromBufferAttribute(i,_),a.fromBufferAttribute(i,T),h.fromBufferAttribute(i,f),l.add(y),a.add(y),h.add(y),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(T,a.x,a.y,a.z),i.setXYZ(f,h.x,h.y,h.z)}else for(let p=0,x=t.count;p<x;p+=3)s.fromBufferAttribute(t,p+0),r.fromBufferAttribute(t,p+1),o.fromBufferAttribute(t,p+2),y.subVectors(o,r),g.subVectors(s,r),y.cross(g),i.setXYZ(p+0,y.x,y.y,y.z),i.setXYZ(p+1,y.x,y.y,y.z),i.setXYZ(p+2,y.x,y.y,y.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)No.fromBufferAttribute(e,t),No.normalize(),e.setXYZ(t,No.x,No.y,No.z)}toNonIndexed(){function e(l,a){let h=l.array,y=l.itemSize,g=l.normalized,p=new h.constructor(a.length*y),x=0,_=0;for(let T=0,f=a.length;T<f;T++){l.isInterleavedBufferAttribute?x=a[T]*l.data.stride+l.offset:x=a[T]*y;for(let m=0;m<y;m++)p[_++]=h[x++]}return new bi(p,y,g)}if(this.index===null)return Wn("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let l in s){let a=s[l],h=e(a,i);t.setAttribute(l,h)}let r=this.morphAttributes;for(let l in r){let a=[],h=r[l];for(let y=0,g=h.length;y<g;y++){let p=h[y],x=e(p,i);a.push(x)}t.morphAttributes[l]=a}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let l=0,a=o.length;l<a;l++){let h=o[l];t.addGroup(h.start,h.count,h.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let a=this.parameters;for(let h in a)a[h]!==void 0&&(e[h]=a[h]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let a in i){let h=i[a];e.data.attributes[a]=h.toJSON(e.data)}let s={},r=!1;for(let a in this.morphAttributes){let h=this.morphAttributes[a],y=[];for(let g=0,p=h.length;g<p;g++){let x=h[g];y.push(x.toJSON(e.data))}y.length>0&&(s[a]=y,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let l=this.boundingSphere;return l!==null&&(e.data.boundingSphere=l.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let h in s){let y=s[h];this.setAttribute(h,y.clone(t))}let r=e.morphAttributes;for(let h in r){let y=[],g=r[h];for(let p=0,x=g.length;p<x;p++)y.push(g[p].clone(t));this.morphAttributes[h]=y}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let h=0,y=o.length;h<y;h++){let g=o[h];this.addGroup(g.start,g.count,g.materialIndex)}let l=e.boundingBox;l!==null&&(this.boundingBox=l.clone());let a=e.boundingSphere;return a!==null&&(this.boundingSphere=a.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Vm=new me,Rb=new me,Cb=new Yn,xo=class{constructor(e=new me(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Vm.subVectors(i,t).cross(Rb.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(Vm),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Cb.getNormalMatrix(e),s=this.coplanarPoint(Vm).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Ib=0,Ul=class extends zo{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ib++}),this.uuid=Nh(),this.name="",this.type="Material",this.blending=ou,this.side=Qa,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=tg,this.blendDst=ng,this.blendEquation=Bl,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new gi(0,0,0),this.blendAlpha=0,this.depthFunc=Kc,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Fx,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ed,this.stencilZFail=Ed,this.stencilZPass=Ed,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){Wn(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Wn(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let l in r){let a=r[l];delete a.metadata,o.push(a)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new gi().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new xo().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new ni().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ni().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var da=new me,Wm=new me,od=new me,ad=new me,Bd=class{constructor(e=new me,t=new me(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,da)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=da.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(da.copy(this.origin).addScaledVector(this.direction,t),da.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Wm.copy(e).add(t).multiplyScalar(.5),od.copy(t).sub(e).normalize(),ad.copy(this.origin).sub(Wm);let r=e.distanceTo(t)*.5,o=-this.direction.dot(od),l=ad.dot(this.direction),a=-ad.dot(od),h=ad.lengthSq(),y=Math.abs(1-o*o),g,p,x,_;if(y>0)if(g=o*a-l,p=o*l-a,_=r*y,g>=0)if(p>=-_)if(p<=_){let T=1/y;g*=T,p*=T,x=g*(g+o*p+2*l)+p*(o*g+p+2*a)+h}else p=r,g=Math.max(0,-(o*p+l)),x=-g*g+p*(p+2*a)+h;else p=-r,g=Math.max(0,-(o*p+l)),x=-g*g+p*(p+2*a)+h;else p<=-_?(g=Math.max(0,-(-o*r+l)),p=g>0?-r:Math.min(Math.max(-r,-a),r),x=-g*g+p*(p+2*a)+h):p<=_?(g=0,p=Math.min(Math.max(-r,-a),r),x=p*(p+2*a)+h):(g=Math.max(0,-(o*r+l)),p=g>0?r:Math.min(Math.max(-r,-a),r),x=-g*g+p*(p+2*a)+h);else p=o>0?-r:r,g=Math.max(0,-(o*p+l)),x=-g*g+p*(p+2*a)+h;return i&&i.copy(this.origin).addScaledVector(this.direction,g),s&&s.copy(Wm).addScaledVector(od,p),x}intersectSphere(e,t){if(e.radius<0)return null;da.subVectors(e.center,this.origin);let i=da.dot(this.direction),s=da.dot(da)-i*i,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),l=i-o,a=i+o;return a<0?null:l<0?this.at(a,t):this.at(l,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,l,a,h=1/this.direction.x,y=1/this.direction.y,g=1/this.direction.z,p=this.origin;return h>=0?(i=(e.min.x-p.x)*h,s=(e.max.x-p.x)*h):(i=(e.max.x-p.x)*h,s=(e.min.x-p.x)*h),y>=0?(r=(e.min.y-p.y)*y,o=(e.max.y-p.y)*y):(r=(e.max.y-p.y)*y,o=(e.min.y-p.y)*y),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),g>=0?(l=(e.min.z-p.z)*g,a=(e.max.z-p.z)*g):(l=(e.max.z-p.z)*g,a=(e.min.z-p.z)*g),i>a||l>s)||((l>i||i!==i)&&(i=l),(a<s||s!==s)&&(s=a),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,da)!==null}intersectTriangle(e,t,i,s,r){let o=this.origin,l=this.direction,a=l.x,h=l.y,y=l.z,g=e.x-o.x,p=e.y-o.y,x=e.z-o.z,_=t.x-o.x,T=t.y-o.y,f=t.z-o.z,m=i.x-o.x,w=i.y-o.y,E=i.z-o.z,M=Math.abs(a),A=Math.abs(h),S=Math.abs(y),d,b,N,R,C,O,D,I,z,G,B,j;if(M>=A&&M>=S?(N=a,O=g,z=_,j=m,a>=0?(d=h,b=y,R=p,C=x,D=T,I=f,G=w,B=E):(d=y,b=h,R=x,C=p,D=f,I=T,G=E,B=w)):A>=S?(N=h,O=p,z=T,j=w,h>=0?(d=y,b=a,R=x,C=g,D=f,I=_,G=E,B=m):(d=a,b=y,R=g,C=x,D=_,I=f,G=m,B=E)):(N=y,O=x,z=f,j=E,y>=0?(d=a,b=h,R=g,C=p,D=_,I=T,G=m,B=w):(d=h,b=a,R=p,C=g,D=T,I=_,G=w,B=m)),N===0)return null;let H=d/N,k=b/N,J=1/N,V=R-H*O,q=C-k*O,X=D-H*z,ce=I-k*z,fe=G-H*j,u=B-k*j,se=fe*ce-u*X,qe=V*u-q*fe,Ke=X*q-ce*V;if(s){if(se<0||qe<0||Ke<0)return null}else if((se<0||qe<0||Ke<0)&&(se>0||qe>0||Ke>0))return null;let je=se+qe+Ke;if(je===0)return null;let Et=J*(se*O+qe*z+Ke*j);return(je>0?Et<0:Et>0)?null:this.at(Et/je,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Hd=class extends Ul{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new gi(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ms,this.combine=ig,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},tx=new Jn,Dl=new Bd,ld=new Ja,nx=new me,cd=new me,ud=new me,hd=new me,ix=new me,sx=new me,rx=new me,fd=new ni,dd=new ni,pd=new ni,qm=new Li,md=new Li,ox=new me,gd=new me,mt=class extends Qr{constructor(e=new Zi,t=new Hd){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,i){let s=this.geometry,r=s.attributes[e],o=s.morphAttributes[e],l=s.morphTargetsRelative;i.fromBufferAttribute(r,t);let a=this.morphTargetInfluences;if(o&&a){md.setScalar(0);for(let h=0,y=o.length;h<y;h++){let g=a[h];g!==0&&(qm.fromBufferAttribute(o[h],t),l?md.addScaledVector(qm,g):md.addScaledVector(qm.sub(i),g))}i.add(md)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ld.copy(i.boundingSphere),ld.applyMatrix4(r),Dl.copy(e.ray).recast(e.near),!(ld.containsPoint(Dl.origin)===!1&&(Dl.intersectSphere(ld,nx)===null||Dl.origin.distanceToSquared(nx)>(e.far-e.near)**2))&&(tx.copy(r).invert(),Dl.copy(e.ray).applyMatrix4(tx),!(i.boundingBox!==null&&Dl.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Dl)))}_computeIntersections(e,t,i){let s,r=this.geometry,o=this.material,l=r.index,a=r.attributes.position,h=r.attributes.uv,y=r.attributes.uv1,g=r.attributes.normal,p=r.groups,x=r.drawRange;if(l!==null)if(Array.isArray(o))for(let _=0,T=p.length;_<T;_++){let f=p[_],m=o[f.materialIndex],w=Math.max(f.start,x.start),E=Math.min(l.count,Math.min(f.start+f.count,x.start+x.count));for(let M=w,A=E;M<A;M+=3){let S=l.getX(M),d=l.getX(M+1),b=l.getX(M+2);s=yd(this,m,e,i,h,y,g,S,d,b),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=f.materialIndex,t.push(s))}}else{let _=Math.max(0,x.start),T=Math.min(l.count,x.start+x.count);for(let f=_,m=T;f<m;f+=3){let w=l.getX(f),E=l.getX(f+1),M=l.getX(f+2);s=yd(this,o,e,i,h,y,g,w,E,M),s&&(s.faceIndex=Math.floor(f/3),t.push(s))}}else if(a!==void 0)if(Array.isArray(o))for(let _=0,T=p.length;_<T;_++){let f=p[_],m=o[f.materialIndex],w=Math.max(f.start,x.start),E=Math.min(a.count,Math.min(f.start+f.count,x.start+x.count));for(let M=w,A=E;M<A;M+=3){let S=M,d=M+1,b=M+2;s=yd(this,m,e,i,h,y,g,S,d,b),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=f.materialIndex,t.push(s))}}else{let _=Math.max(0,x.start),T=Math.min(a.count,x.start+x.count);for(let f=_,m=T;f<m;f+=3){let w=f,E=f+1,M=f+2;s=yd(this,o,e,i,h,y,g,w,E,M),s&&(s.faceIndex=Math.floor(f/3),t.push(s))}}}};function Pb(n,e,t,i,s,r,o,l){let a;if(e.side===Ws?a=i.intersectTriangle(o,r,s,!0,l):a=i.intersectTriangle(s,r,o,e.side===Qa,l),a===null)return null;gd.copy(l),gd.applyMatrix4(n.matrixWorld);let h=t.ray.origin.distanceTo(gd);return h<t.near||h>t.far?null:{distance:h,point:gd.clone(),object:n}}function yd(n,e,t,i,s,r,o,l,a,h){n.getVertexAttribute("position",l,cd),n.getVertexAttribute("position",a,ud),n.getVertexAttribute("position",h,hd);let y=Pb(n,e,t,i,cd,ud,hd,ox);if(y){let g=new me;hh.getBarycoord(ox,cd,ud,hd,g),s&&(n.getVertexAttribute("uv",l,fd),n.getVertexAttribute("uv",a,dd),n.getVertexAttribute("uv",h,pd),y.uv=new ni().addScaledVector(fd,g.x).addScaledVector(dd,g.y).addScaledVector(pd,g.z)),r&&(n.getVertexAttribute("uv1",l,fd),n.getVertexAttribute("uv1",a,dd),n.getVertexAttribute("uv1",h,pd),y.uv1=new ni().addScaledVector(fd,g.x).addScaledVector(dd,g.y).addScaledVector(pd,g.z)),o&&(n.getVertexAttribute("normal",l,ix),n.getVertexAttribute("normal",a,sx),n.getVertexAttribute("normal",h,rx),y.normal=new me().addScaledVector(ix,g.x).addScaledVector(sx,g.y).addScaledVector(rx,g.z),y.normal.dot(i.direction)>0&&y.normal.multiplyScalar(-1));let p={a:l,b:a,c:h,normal:new me,materialIndex:0};hh.getNormal(cd,ud,hd,p.normal),y.face=p,y.barycoord=g}return y}var kr=class extends ur{constructor(e=null,t=1,i=1,s,r,o,l,a,h=Oi,y=Oi,g,p){super(null,o,l,a,h,y,s,r,g,p),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ol=class extends bi{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Gc=new Jn,ax=new Jn,xd=[],lx=new eo,Lb=new Jn,sh=new mt,rh=new Ja,xs=class extends mt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ol(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Lb)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new eo),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Gc),lx.copy(e.boundingBox).applyMatrix4(Gc),this.boundingBox.union(lx)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ja),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Gc),rh.copy(e.boundingSphere).applyMatrix4(Gc),this.boundingSphere.union(rh)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=e*r+1;for(let l=0;l<i.length;l++)i[l]=s[o+l]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(sh.geometry=this.geometry,sh.material=this.material,sh.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),rh.copy(this.boundingSphere),rh.applyMatrix4(i),e.ray.intersectsSphere(rh)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Gc),ax.multiplyMatrices(i,Gc),sh.matrixWorld=ax,sh.raycast(e,xd);for(let o=0,l=xd.length;o<l;o++){let a=xd[o];a.instanceId=r,a.object=this,t.push(a)}xd.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Ol(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new kr(new Float32Array(s*this.count),s,this.count,lu,Fr));let r=this.morphTexture.source.data.data,o=0;for(let h=0;h<i.length;h++)o+=i[h];let l=this.geometry.morphTargetsRelative?1:1-o,a=s*e;return r[a]=l,r.set(i,a+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Nl=new Ja,Db=new ni(.5,.5),vd=new me,Fl=class{constructor(e=new xo,t=new xo,i=new xo,s=new xo,r=new xo,o=new xo){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){let l=this.planes;return l[0].copy(e),l[1].copy(t),l[2].copy(i),l[3].copy(s),l[4].copy(r),l[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=jr,i=!1){let s=this.planes,r=e.elements,o=r[0],l=r[1],a=r[2],h=r[3],y=r[4],g=r[5],p=r[6],x=r[7],_=r[8],T=r[9],f=r[10],m=r[11],w=r[12],E=r[13],M=r[14],A=r[15];if(s[0].setComponents(h-o,x-y,m-_,A-w).normalize(),s[1].setComponents(h+o,x+y,m+_,A+w).normalize(),s[2].setComponents(h+l,x+g,m+T,A+E).normalize(),s[3].setComponents(h-l,x-g,m-T,A-E).normalize(),i)s[4].setComponents(a,p,f,M).normalize(),s[5].setComponents(h-a,x-p,m-f,A-M).normalize();else if(s[4].setComponents(h-a,x-p,m-f,A-M).normalize(),t===jr)s[5].setComponents(h+a,x+p,m+f,A+M).normalize();else if(t===lh)s[5].setComponents(a,p,f,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Nl.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Nl.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Nl)}intersectsSprite(e){Nl.center.set(0,0,0);let t=Db.distanceTo(e.center);return Nl.radius=.7071067811865476+t,Nl.applyMatrix4(e.matrixWorld),this.intersectsSphere(Nl)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(vd.x=s.normal.x>0?e.max.x:e.min.x,vd.y=s.normal.y>0?e.max.y:e.min.y,vd.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(vd)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},cx=new Jn,Vd=class n{constructor(){this.coordinateSystem=jr,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];cx.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Fl),i[s].setFromProjectionMatrix(cx,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Fl),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new n().copy(this)}};var ph=class extends ur{constructor(e=[],t=ya,i,s,r,o,l,a,h,y){super(e,t,i,s,r,o,l,a,h,y),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};var ga=class extends ur{constructor(e,t,i=vo,s,r,o,l=Oi,a=Oi,h,y=Fo,g=1){if(y!==Fo&&y!==Ho)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let p={width:e,height:t,depth:g};super(p,s,r,o,l,a,y,i,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new eu(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},mh=class extends ga{constructor(e,t=vo,i=ya,s,r,o=Oi,l=Oi,a,h=Fo){let y={width:e,height:e,depth:1},g=[y,y,y,y,y,y];super(e,e,t,i,s,r,o,l,a,h),this.image=g,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},gh=class extends ur{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},nu=class n extends Zi{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let l=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let a=[],h=[],y=[],g=[],p=0,x=0;_("z","y","x",-1,-1,i,t,e,o,r,0),_("z","y","x",1,-1,i,t,-e,o,r,1),_("x","z","y",1,1,e,i,t,s,o,2),_("x","z","y",1,-1,e,i,-t,s,o,3),_("x","y","z",1,-1,e,t,i,s,r,4),_("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(a),this.setAttribute("position",new us(h,3)),this.setAttribute("normal",new us(y,3)),this.setAttribute("uv",new us(g,2));function _(T,f,m,w,E,M,A,S,d,b,N){let R=M/d,C=A/b,O=M/2,D=A/2,I=S/2,z=d+1,G=b+1,B=0,j=0,H=new me;for(let k=0;k<G;k++){let J=k*C-D;for(let V=0;V<z;V++){let q=V*R-O;H[T]=q*w,H[f]=J*E,H[m]=I,h.push(H.x,H.y,H.z),H[T]=0,H[f]=0,H[m]=S>0?1:-1,y.push(H.x,H.y,H.z),g.push(V/d),g.push(1-k/b),B+=1}}for(let k=0;k<b;k++)for(let J=0;J<d;J++){let V=p+J+z*k,q=p+J+z*(k+1),X=p+(J+1)+z*(k+1),ce=p+(J+1)+z*k;a.push(V,q,ce),a.push(q,X,ce),j+=6}l.addGroup(x,j,N),x+=j,p+=B}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var yh=class n extends Zi{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let r=[],o=[],l=[],a=[],h=new me,y=new ni;o.push(0,0,0),l.push(0,0,1),a.push(.5,.5);for(let g=0,p=3;g<=t;g++,p+=3){let x=i+g/t*s;h.x=e*Math.cos(x),h.y=e*Math.sin(x),o.push(h.x,h.y,h.z),l.push(0,0,1),y.x=(o[p]/e+1)/2,y.y=(o[p+1]/e+1)/2,a.push(y.x,y.y)}for(let g=1;g<=t;g++)r.push(g,g+1,0);this.setIndex(r),this.setAttribute("position",new us(o,3)),this.setAttribute("normal",new us(l,3)),this.setAttribute("uv",new us(a,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}};var Wd=class n extends Zi{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],o=[];l(s),h(i),y(),this.setAttribute("position",new us(r,3)),this.setAttribute("normal",new us(r.slice(),3)),this.setAttribute("uv",new us(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function l(w){let E=new me,M=new me,A=new me;for(let S=0;S<t.length;S+=3)x(t[S+0],E),x(t[S+1],M),x(t[S+2],A),a(E,M,A,w)}function a(w,E,M,A){let S=A+1,d=[];for(let b=0;b<=S;b++){d[b]=[];let N=w.clone().lerp(M,b/S),R=E.clone().lerp(M,b/S),C=S-b;for(let O=0;O<=C;O++)O===0&&b===S?d[b][O]=N:d[b][O]=N.clone().lerp(R,O/C)}for(let b=0;b<S;b++)for(let N=0;N<2*(S-b)-1;N++){let R=Math.floor(N/2);N%2===0?(p(d[b][R+1]),p(d[b+1][R]),p(d[b][R])):(p(d[b][R+1]),p(d[b+1][R+1]),p(d[b+1][R]))}}function h(w){let E=new me;for(let M=0;M<r.length;M+=3)E.x=r[M+0],E.y=r[M+1],E.z=r[M+2],E.normalize().multiplyScalar(w),r[M+0]=E.x,r[M+1]=E.y,r[M+2]=E.z}function y(){let w=new me;for(let E=0;E<r.length;E+=3){w.x=r[E+0],w.y=r[E+1],w.z=r[E+2];let M=f(w)/2/Math.PI+.5,A=m(w)/Math.PI+.5;o.push(M,1-A)}_(),g()}function g(){for(let w=0;w<o.length;w+=6){let E=o[w+0],M=o[w+2],A=o[w+4],S=Math.max(E,M,A),d=Math.min(E,M,A);S>.9&&d<.1&&(E<.2&&(o[w+0]+=1),M<.2&&(o[w+2]+=1),A<.2&&(o[w+4]+=1))}}function p(w){r.push(w.x,w.y,w.z)}function x(w,E){let M=w*3;E.x=e[M+0],E.y=e[M+1],E.z=e[M+2]}function _(){let w=new me,E=new me,M=new me,A=new me,S=new ni,d=new ni,b=new ni;for(let N=0,R=0;N<r.length;N+=9,R+=6){w.set(r[N+0],r[N+1],r[N+2]),E.set(r[N+3],r[N+4],r[N+5]),M.set(r[N+6],r[N+7],r[N+8]),S.set(o[R+0],o[R+1]),d.set(o[R+2],o[R+3]),b.set(o[R+4],o[R+5]),A.copy(w).add(E).add(M).divideScalar(3);let C=f(A);T(S,R+0,w,C),T(d,R+2,E,C),T(b,R+4,M,C)}}function T(w,E,M,A){A<0&&w.x===1&&(o[E]=w.x-1),M.x===0&&M.z===0&&(o[E]=A/2/Math.PI+.5)}function f(w){return Math.atan2(w.z,-w.x)}function m(w){return Math.atan2(-w.y,Math.sqrt(w.x*w.x+w.z*w.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.detail)}};var xh=class n extends Wd{constructor(e=1,t=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},Yi=class n extends Zi{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,o=t/2,l=Math.floor(i),a=Math.floor(s),h=l+1,y=a+1,g=e/l,p=t/a,x=[],_=[],T=[],f=[];for(let m=0;m<y;m++){let w=m*p-o;for(let E=0;E<h;E++){let M=E*g-r;_.push(M,-w,0),T.push(0,0,1),f.push(E/l),f.push(1-m/a)}}for(let m=0;m<a;m++)for(let w=0;w<l;w++){let E=w+h*m,M=w+h*(m+1),A=w+1+h*(m+1),S=w+1+h*m;x.push(E,M,S),x.push(M,A,S)}this.setIndex(x),this.setAttribute("position",new us(_,3)),this.setAttribute("normal",new us(T,3)),this.setAttribute("uv",new us(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var vh=class n extends Zi{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,o=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:l},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let a=Math.min(o+l,Math.PI),h=0,y=[],g=new me,p=new me,x=[],_=[],T=[],f=[];for(let m=0;m<=i;m++){let w=[],E=m/i,M=o+E*l,A=e*Math.cos(M),S=Math.sqrt(e*e-A*A),d=0;m===0&&o===0?d=.5/t:m===i&&a===Math.PI&&(d=-.5/t);for(let b=0;b<=t;b++){let N=b/t,R=s+N*r;g.x=-S*Math.cos(R),g.y=A,g.z=S*Math.sin(R),_.push(g.x,g.y,g.z),p.copy(g).normalize(),T.push(p.x,p.y,p.z),f.push(N+d,1-E),w.push(h++)}y.push(w)}for(let m=0;m<i;m++)for(let w=0;w<t;w++){let E=y[m][w+1],M=y[m][w],A=y[m+1][w],S=y[m+1][w+1];(m!==0||o>0)&&x.push(E,M,S),(m!==i-1||a<Math.PI)&&x.push(M,A,S)}this.setIndex(x),this.setAttribute("position",new us(_,3)),this.setAttribute("normal",new us(T,3)),this.setAttribute("uv",new us(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};function Wl(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(ux(s))s.isRenderTargetTexture?(Wn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(ux(s[0])){let r=[];for(let o=0,l=s.length;o<l;o++)r[o]=s[o].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function Zs(n){let e={};for(let t=0;t<n.length;t++){let i=Wl(n[t]);for(let s in i)e[s]=i[s]}return e}function ux(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Nb(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Tg(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ui.workingColorSpace}var Zx={clone:Wl,merge:Zs},kb=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ub=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,hs=class extends Ul{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=kb,this.fragmentShader=Ub,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Wl(e.uniforms),this.uniformsGroups=Nb(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new gi().setHex(s.value);break;case"v2":this.uniforms[i].value=new ni().fromArray(s.value);break;case"v3":this.uniforms[i].value=new me().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Li().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Yn().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Jn().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},qd=class extends hs{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Gd=class extends Ul{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ux,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Xd=class extends Ul{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Xc(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function _d(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Za=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let o;t:{i:if(!(e<s)){for(let l=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===l)break;if(r=s,s=t[++i],e<s)break e}o=t.length;break t}if(!(e>=r)){let l=t[1];e<l&&(i=2,r=l);for(let a=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===a)break;if(s=r,r=t[--i-1],e>=r)break e}o=i,i=0;break t}break n}for(;i<o;){let l=i+o>>>1;e<t[l]?o=l:i=l+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=i[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Yd=class extends Za{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Xm,endingEnd:Xm}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,o=e+1,l=s[r],a=s[o];if(l===void 0)switch(this.getSettings_().endingStart){case Ym:r=e,l=2*t-i;break;case $m:r=s.length-2,l=t+s[r]-s[r+1];break;default:r=e,l=i}if(a===void 0)switch(this.getSettings_().endingEnd){case Ym:o=e,a=2*i-t;break;case $m:o=1,a=i+s[1]-s[0];break;default:o=e-1,a=t}let h=(i-t)*.5,y=this.valueSize;this._weightPrev=h/(t-l),this._weightNext=h/(a-i),this._offsetPrev=r*y,this._offsetNext=o*y}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,a=e*l,h=a-l,y=this._offsetPrev,g=this._offsetNext,p=this._weightPrev,x=this._weightNext,_=(i-t)/(s-t),T=_*_,f=T*_,m=-p*f+2*p*T-p*_,w=(1+p)*f+(-1.5-2*p)*T+(-.5+p)*_+1,E=(-1-x)*f+(1.5+x)*T+.5*_,M=x*f-x*T;for(let A=0;A!==l;++A)r[A]=m*o[y+A]+w*o[h+A]+E*o[a+A]+M*o[g+A];return r}},$d=class extends Za{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,a=e*l,h=a-l,y=(i-t)/(s-t),g=1-y;for(let p=0;p!==l;++p)r[p]=o[h+p]*g+o[a+p]*y;return r}},Jd=class extends Za{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Zd=class extends Za{interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,a=e*l,h=a-l,y=this.inTangents,g=this.outTangents;if(!y||!g){let _=(i-t)/(s-t),T=1-_;for(let f=0;f!==l;++f)r[f]=o[h+f]*T+o[a+f]*_;return r}let p=l*2,x=e-1;for(let _=0;_!==l;++_){let T=o[h+_],f=o[a+_],m=x*p+_*2,w=g[m],E=g[m+1],M=e*p+_*2,A=y[M],S=y[M+1],d=Fb(i,t,w,A,s);r[_]=Kx(d,T,E,S,f)}return r}};function Kx(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function Ob(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function Fb(n,e,t,i,s){let r=(n-e)/(s-e);for(let o=0;o<8;o++){let l=Kx(r,e,t,i,s)-n;if(Math.abs(l)<1e-10)break;let a=Ob(r,e,t,i,s);if(Math.abs(a)<1e-10)break;r=Math.max(0,Math.min(1,r-l/a))}return r}var Ur=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Xc(t,this.TimeBufferType),this.values=Xc(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Xc(e.times,Array),values:Xc(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),_d(e.settings)&&(i.settings={inTangents:Xc(e.settings.inTangents,Array),outTangents:Xc(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Jd(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new $d(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Yd(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Zd(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case oh:t=this.InterpolantFactoryMethodDiscrete;break;case kd:t=this.InterpolantFactoryMethodLinear;break;case Md:t=this.InterpolantFactoryMethodSmooth;break;case Gm:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Wn("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return oh;case this.InterpolantFactoryMethodLinear:return kd;case this.InterpolantFactoryMethodSmooth:return Md;case this.InterpolantFactoryMethodBezier:return Gm}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;_d(this.settings)&&(hx(this.settings.inTangents,e),hx(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;_d(this.settings)&&(fx(this.settings.inTangents,e),fx(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<e;)++r;for(;o!==-1&&i[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let l=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*l,o*l)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(zn("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(zn("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let l=0;l!==r;l++){let a=i[l];if(typeof a=="number"&&isNaN(a)){zn("KeyframeTrack: Time is not a valid number.",this,l,a),e=!1;break}if(o!==null&&o>a){zn("KeyframeTrack: Out of order keys.",this,l,a,o),e=!1;break}o=a}if(s!==void 0&&ub(s))for(let l=0,a=s.length;l!==a;++l){let h=s[l];if(isNaN(h)){zn("KeyframeTrack: Value is not a valid number.",this,l,h),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Md,r=e.length-1,o=1;for(let l=1;l<r;++l){let a=!1,h=e[l],y=e[l+1];if(h!==y&&(l!==1||h!==e[0]))if(s)a=!0;else{let g=l*i,p=g-i,x=g+i;for(let _=0;_!==i;++_){let T=t[g+_];if(T!==t[p+_]||T!==t[x+_]){a=!0;break}}}if(a){if(l!==o){e[o]=e[l];let g=l*i,p=o*i;for(let x=0;x!==i;++x)t[p+x]=t[g+x]}++o}}if(r>0){e[o]=e[r];for(let l=r*i,a=o*i,h=0;h!==i;++h)t[a+h]=t[l+h];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,_d(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function hx(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function fx(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}Ur.prototype.ValueTypeName="";Ur.prototype.TimeBufferType=Float32Array;Ur.prototype.ValueBufferType=Float32Array;Ur.prototype.DefaultInterpolation=kd;var Ka=class extends Ur{constructor(e,t,i){super(e,t,i)}};Ka.prototype.ValueTypeName="bool";Ka.prototype.ValueBufferType=Array;Ka.prototype.DefaultInterpolation=oh;Ka.prototype.InterpolantFactoryMethodLinear=void 0;Ka.prototype.InterpolantFactoryMethodSmooth=void 0;var Kd=class extends Ur{constructor(e,t,i,s){super(e,t,i,s)}};Kd.prototype.ValueTypeName="color";var jd=class extends Ur{constructor(e,t,i,s){super(e,t,i,s)}};jd.prototype.ValueTypeName="number";var Qd=class extends Za{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,a=(i-t)/(s-t),h=e*l;for(let y=h+l;h!==y;h+=4)oi.slerpFlat(r,0,o,h-l,o,h,a);return r}},_h=class extends Ur{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new Qd(this.times,this.values,this.getValueSize(),e)}};_h.prototype.ValueTypeName="quaternion";_h.prototype.InterpolantFactoryMethodSmooth=void 0;var ja=class extends Ur{constructor(e,t,i){super(e,t,i)}};ja.prototype.ValueTypeName="string";ja.prototype.ValueBufferType=Array;ja.prototype.DefaultInterpolation=oh;ja.prototype.InterpolantFactoryMethodLinear=void 0;ja.prototype.InterpolantFactoryMethodSmooth=void 0;var e0=class extends Ur{constructor(e,t,i,s){super(e,t,i,s)}};e0.prototype.ValueTypeName="vector";var Td={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(dx(n)||(this.files[n]=e))},get:function(n){if(this.enabled!==!1&&!dx(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};function dx(n){try{let e=n.slice(n.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var t0=class{constructor(e,t,i){let s=this,r=!1,o=0,l=0,a,h=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(y){l++,r===!1&&s.onStart!==void 0&&s.onStart(y,o,l),r=!0},this.itemEnd=function(y){o++,s.onProgress!==void 0&&s.onProgress(y,o,l),o===l&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(y){s.onError!==void 0&&s.onError(y)},this.resolveURL=function(y){return y=y.normalize("NFC"),a?a(y):y},this.setURLModifier=function(y){return a=y,this},this.addHandler=function(y,g){return h.push(y,g),this},this.removeHandler=function(y){let g=h.indexOf(y);return g!==-1&&h.splice(g,2),this},this.getHandler=function(y){for(let g=0,p=h.length;g<p;g+=2){let x=h[g],_=h[g+1];if(x.global&&(x.lastIndex=0),x.test(y))return _}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},jx=new t0,iu=class{constructor(e){this.manager=e!==void 0?e:jx,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};iu.DEFAULT_MATERIAL_NAME="__DEFAULT";var Yc=new WeakMap,n0=class extends iu{constructor(e){super(e)}load(e,t,i,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Td.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let g=Yc.get(o);g===void 0&&(g=[],Yc.set(o,g)),g.push({onLoad:t,onError:s})}return o}let l=jc("img");function a(){y(),t&&t(this);let g=Yc.get(this)||[];for(let p=0;p<g.length;p++){let x=g[p];x.onLoad&&x.onLoad(this)}Yc.delete(this),r.manager.itemEnd(e)}function h(g){y(),s&&s(g),Td.remove(`image:${e}`);let p=Yc.get(this)||[];for(let x=0;x<p.length;x++){let _=p[x];_.onError&&_.onError(g)}Yc.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function y(){l.removeEventListener("load",a,!1),l.removeEventListener("error",h,!1)}return l.addEventListener("load",a,!1),l.addEventListener("error",h,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(l.crossOrigin=this.crossOrigin),Td.add(`image:${e}`,l),r.manager.itemStart(e),l.fetchPriority=this.priority,l.src=e,l}};var bh=class extends iu{constructor(e){super(e)}load(e,t,i,s){let r=new ur,o=new n0(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(l){r.image=l,r.needsUpdate=!0,t!==void 0&&t(r)},i,s),r}};var bd=new me,wd=new oi,ko=new me,wh=class extends Qr{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Jn,this.projectionMatrix=new Jn,this.projectionMatrixInverse=new Jn,this.coordinateSystem=jr,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(bd,wd,ko),ko.x===1&&ko.y===1&&ko.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(bd,wd,ko.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){let s=super.updateWorldMatrix(e,t,i);return this.matrixWorld.decompose(bd,wd,ko),ko.x===1&&ko.y===1&&ko.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(bd,wd,ko.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Ya=new me,px=new ni,mx=new ni,Ss=class extends wh{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ud*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(wm*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ud*2*Math.atan(Math.tan(wm*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Ya.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ya.x,Ya.y).multiplyScalar(-e/Ya.z),Ya.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ya.x,Ya.y).multiplyScalar(-e/Ya.z)}getViewSize(e,t){return this.getViewBounds(e,px,mx),t.subVectors(mx,px)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(wm*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let a=o.fullWidth,h=o.fullHeight;r+=o.offsetX*s/a,t-=o.offsetY*i/h,s*=o.width/a,i*=o.height/h}let l=this.filmOffset;l!==0&&(r+=e*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var i0=class extends wh{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,o=i+e,l=s+t,a=s-t;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,y=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,o=r+h*this.view.width,l-=y*this.view.offsetY,a=l-y*this.view.height}this.projectionMatrix.makeOrthographic(r,o,l,a,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var Sh=class extends Zi{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var $c=-90,Jc=1,su=class extends Qr{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ss($c,Jc,e,t);s.layers=this.layers,this.add(s);let r=new Ss($c,Jc,e,t);r.layers=this.layers,this.add(r);let o=new Ss($c,Jc,e,t);o.layers=this.layers,this.add(o);let l=new Ss($c,Jc,e,t);l.layers=this.layers,this.add(l);let a=new Ss($c,Jc,e,t);a.layers=this.layers,this.add(a);let h=new Ss($c,Jc,e,t);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,l,a]=t;for(let h of t)this.remove(h);if(e===jr)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),a.up.set(0,1,0),a.lookAt(0,0,-1);else if(e===lh)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),a.up.set(0,-1,0),a.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let h of t)this.add(h),h.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,l,a,h,y]=this.children,g=e.getRenderTarget(),p=e.getActiveCubeFace(),x=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;let T=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let f=!1;e.isWebGLRenderer===!0?f=e.state.buffers.depth.getReversed():f=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,2,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,3,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,4,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),i.texture.mipmapsAutoUpdate=T,e.setRenderTarget(i,5,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,y),e.setRenderTarget(g,p,x),e.xr.enabled=_,i.texture.needsPMREMUpdate=!0}},s0=class extends Ss{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Ag="\\[\\]\\.:\\/",zb=new RegExp("["+Ag+"]","g"),Rg="[^"+Ag+"]",Bb="[^"+Ag.replace("\\.","")+"]",Hb=/((?:WC+[\/:])*)/.source.replace("WC",Rg),Vb=/(WCOD+)?/.source.replace("WCOD",Bb),Wb=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Rg),qb=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Rg),Gb=new RegExp("^"+Hb+Vb+Wb+qb+"$"),Xb=["material","materials","bones","map"],Sd=["__proto__","constructor","prototype"],Jm=class{constructor(e,t,i){let s=i||Ji.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Ji=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(zb,"")}static parseTrackName(e){let t=Gb.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Xb.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let l=r[o];if(l.name===t||l.uuid===t)return l;let a=i(l.children);if(a)return a}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Wn("PropertyBinding: No target node found for track: "+this.path+".");return}if(Sd.includes(i)||Sd.includes(t.objectIndex)||Sd.includes(s)||Sd.includes(r)){zn("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let h=t.objectIndex;switch(i){case"materials":if(!e.material){zn("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){zn("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){zn("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let y=0;y<e.length;y++)if(e[y].name===h){h=y;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){zn("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){zn("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){zn("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(h!==void 0){if(e[h]===void 0){zn("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[h]}}let o=e[s];if(o===void 0){let h=t.nodeName;zn("PropertyBinding: Trying to update property for track: "+h+"."+s+" but it wasn't found.",e);return}let l=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?l=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let a=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){zn("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){zn("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(o[r]===void 0){zn("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}a=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(a=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(a=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[a],this.setValue=this.SetterByBindingTypeAndVersioning[a][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ji.Composite=Jm;Ji.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ji.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ji.prototype.GetterByBindingType=[Ji.prototype._getValue_direct,Ji.prototype._getValue_array,Ji.prototype._getValue_arrayElement,Ji.prototype._getValue_toArray];Ji.prototype.SetterByBindingTypeAndVersioning=[[Ji.prototype._setValue_direct,Ji.prototype._setValue_direct_setNeedsUpdate,Ji.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ji.prototype._setValue_array,Ji.prototype._setValue_array_setNeedsUpdate,Ji.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ji.prototype._setValue_arrayElement,Ji.prototype._setValue_arrayElement_setNeedsUpdate,Ji.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ji.prototype._setValue_fromArray,Ji.prototype._setValue_fromArray_setNeedsUpdate,Ji.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var AA=new Float32Array(1);var Ng=class Ng{constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};Ng.prototype.isMatrix2=!0;var Zm=Ng;function Cg(n,e,t,i){let s=Yb(i);switch(t){case yg:return n*e;case lu:return n*e/s.components*s.byteLength;case d0:return n*e/s.components*s.byteLength;case tl:return n*e*2/s.components*s.byteLength;case p0:return n*e*2/s.components*s.byteLength;case xg:return n*e*3/s.components*s.byteLength;case hr:return n*e*4/s.components*s.byteLength;case m0:return n*e*4/s.components*s.byteLength;case Rh:case Ch:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Ih:case Ph:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case y0:case v0:return Math.max(n,16)*Math.max(e,8)/4;case g0:case x0:return Math.max(n,8)*Math.max(e,8)/2;case _0:case b0:case S0:case M0:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case w0:case Lh:case E0:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case T0:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case A0:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case R0:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case C0:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case I0:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case P0:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case L0:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case D0:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case N0:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case k0:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case U0:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case O0:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case F0:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case z0:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case B0:case H0:case V0:return Math.ceil(n/4)*Math.ceil(e/4)*16;case W0:case q0:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Dh:case G0:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Yb(n){switch(n){case Or:case dg:return{byteLength:1,components:1};case au:case pg:case _o:return{byteLength:2,components:1};case h0:case f0:return{byteLength:2,components:4};case vo:case u0:case Fr:return{byteLength:4,components:1};case mg:case gg:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Wn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function _v(){let n=null,e=!1,t=null,i=null;function s(r,o){i=n.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function Jb(n){let e=new WeakMap;function t(a,h){let y=a.array,g=a.usage,p=y.byteLength,x=n.createBuffer();n.bindBuffer(h,x),n.bufferData(h,y,g),a.onUploadCallback();let _;if(y instanceof Float32Array)_=n.FLOAT;else if(typeof Float16Array<"u"&&y instanceof Float16Array)_=n.HALF_FLOAT;else if(y instanceof Uint16Array)_=n.UNSIGNED_SHORT;else if(y instanceof Int16Array)_=n.SHORT;else if(y instanceof Uint32Array)_=n.UNSIGNED_INT;else if(y instanceof Int32Array)_=n.INT;else if(y instanceof Int8Array)_=n.BYTE;else if(y instanceof Uint8Array)_=n.UNSIGNED_BYTE;else if(y instanceof Uint8ClampedArray)_=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+y);return{buffer:x,type:_,bytesPerElement:y.BYTES_PER_ELEMENT,version:a.version,size:p}}function i(a,h,y){let g=h.array,p=h.updateRanges;if(n.bindBuffer(y,a),p.length===0)n.bufferSubData(y,0,g);else{p.sort(s);let x=0;for(let _=1;_<p.length;_++){let T=p[x],f=p[_];f.start<=T.start+T.count+1?T.count=Math.max(T.count,f.start+f.count-T.start):(++x,p[x]=f)}p.length=x+1;for(let _=0,T=p.length;_<T;_++){let f=p[_];n.bufferSubData(y,f.start*g.BYTES_PER_ELEMENT,g,f.start,f.count)}h.clearUpdateRanges()}h.onUploadCallback()}function s(a,h){return a.start-h.start}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function o(a){a.isInterleavedBufferAttribute&&(a=a.data);let h=e.get(a);h&&(n.deleteBuffer(h.buffer),e.delete(a))}function l(a,h){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let g=e.get(a);(!g||g.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let y=e.get(a);if(y===void 0)e.set(a,t(a,h));else if(y.version<a.version){if(y.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(y.buffer,a,h),y.version=a.version}}return{get:r,remove:o,update:l}}var Zb=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Kb=`#ifdef USE_ALPHAHASH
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
#endif`,jb=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Qb=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ew=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,tw=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,nw=`#ifdef USE_AOMAP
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
#endif`,iw=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,sw=`#ifdef USE_BATCHING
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
#endif`,rw=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ow=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,aw=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,lw=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,cw=`#ifdef USE_IRIDESCENCE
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
#endif`,uw=`#ifdef USE_BUMPMAP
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
#endif`,hw=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,fw=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,dw=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,pw=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,mw=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,gw=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,yw=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,xw=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,vw=`#define PI 3.141592653589793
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
} // validated`,_w=`vec3 transformedNormal = objectNormal;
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
#endif`,bw=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ww=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Sw=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Mw=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ew="gl_FragColor = linearToOutputTexel( gl_FragColor );",Tw=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Aw=`#ifdef USE_ENVMAP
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
#endif`,Rw=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Cw=`#ifdef USE_ENVMAP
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
#endif`,Iw=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Pw=`#ifdef USE_ENVMAP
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
#endif`,Lw=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Dw=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Nw=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,kw=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Uw=`#ifdef USE_GRADIENTMAP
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
}`,Ow=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Fw=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,zw=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Bw=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Hw=`#ifdef USE_ANISOTROPY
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
#endif`,Vw=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ww=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,qw=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Gw=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Xw=`PhysicalMaterial material;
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
#endif`,Yw=`uniform sampler2D dfgLUT;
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
}`,$w=`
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
#endif`,Jw=`#if defined( RE_IndirectDiffuse )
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
#endif`,Zw=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Kw=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,jw=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Qw=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,eS=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,tS=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,nS=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,iS=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,sS=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,rS=`#if defined( USE_POINTS_UV )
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
#endif`,oS=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,aS=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,lS=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,cS=`#if defined( USE_MORPHCOLORS )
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
#endif`,uS=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,hS=`#ifdef USE_MORPHTARGETS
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
#endif`,fS=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,dS=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,pS=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,mS=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,gS=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,yS=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,xS=`#ifdef USE_NORMALMAP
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
#endif`,vS=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,_S=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,bS=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,wS=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,SS=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,MS=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,ES=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,TS=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,AS=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,RS=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,CS=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,IS=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,PS=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,LS=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,DS=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,NS=`float getShadowMask() {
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
}`,kS=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,US=`#ifdef USE_SKINNING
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
#endif`,OS=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,FS=`#ifdef USE_SKINNING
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
#endif`,zS=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,BS=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,HS=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,VS=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,WS=`#ifdef USE_TRANSMISSION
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
#endif`,qS=`#ifdef USE_TRANSMISSION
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
#endif`,GS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,XS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,YS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$S=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,JS=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ZS=`uniform sampler2D t2D;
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
}`,KS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,jS=`uniform float backgroundBlurriness;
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
}`,QS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,eM=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,tM=`#include <common>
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
}`,nM=`#if DEPTH_PACKING == 3200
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
}`,iM=`#define DISTANCE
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
}`,sM=`#define DISTANCE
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
}`,rM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,oM=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,aM=`uniform float scale;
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
}`,lM=`uniform vec3 diffuse;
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
}`,cM=`#include <common>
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
}`,uM=`uniform vec3 diffuse;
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
}`,hM=`#define LAMBERT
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
}`,fM=`#define LAMBERT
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
}`,dM=`#define MATCAP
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
}`,pM=`#define MATCAP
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
}`,mM=`#define NORMAL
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
}`,gM=`#define NORMAL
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
}`,yM=`#define PHONG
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
}`,xM=`#define PHONG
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
}`,vM=`#define STANDARD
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
}`,_M=`#define STANDARD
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
}`,bM=`#define TOON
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
}`,wM=`#define TOON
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
}`,SM=`uniform float size;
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
}`,MM=`uniform vec3 diffuse;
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
}`,EM=`#include <common>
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
}`,TM=`uniform vec3 color;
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
}`,AM=`uniform float rotation;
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
}`,RM=`uniform vec3 diffuse;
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
}`,ii={alphahash_fragment:Zb,alphahash_pars_fragment:Kb,alphamap_fragment:jb,alphamap_pars_fragment:Qb,alphatest_fragment:ew,alphatest_pars_fragment:tw,aomap_fragment:nw,aomap_pars_fragment:iw,batching_pars_vertex:sw,batching_vertex:rw,begin_vertex:ow,beginnormal_vertex:aw,bsdfs:lw,iridescence_fragment:cw,bumpmap_pars_fragment:uw,clipping_planes_fragment:hw,clipping_planes_pars_fragment:fw,clipping_planes_pars_vertex:dw,clipping_planes_vertex:pw,color_fragment:mw,color_pars_fragment:gw,color_pars_vertex:yw,color_vertex:xw,common:vw,defaultnormal_vertex:_w,displacementmap_pars_vertex:bw,displacementmap_vertex:ww,emissivemap_fragment:Sw,emissivemap_pars_fragment:Mw,colorspace_fragment:Ew,colorspace_pars_fragment:Tw,envmap_fragment:Aw,envmap_common_pars_fragment:Rw,envmap_pars_fragment:Cw,envmap_pars_vertex:Iw,envmap_physical_pars_fragment:Hw,envmap_vertex:Pw,fog_vertex:Lw,fog_pars_vertex:Dw,fog_fragment:Nw,fog_pars_fragment:kw,gradientmap_pars_fragment:Uw,lightmap_pars_fragment:Ow,lights_lambert_fragment:Fw,lights_lambert_pars_fragment:zw,lights_pars_begin:Bw,lights_toon_fragment:Vw,lights_toon_pars_fragment:Ww,lights_phong_fragment:qw,lights_phong_pars_fragment:Gw,lights_physical_fragment:Xw,lights_physical_pars_fragment:Yw,lights_fragment_begin:$w,lights_fragment_maps:Jw,lights_fragment_end:Zw,lightprobes_pars_fragment:Kw,logdepthbuf_fragment:jw,logdepthbuf_pars_fragment:Qw,logdepthbuf_pars_vertex:eS,logdepthbuf_vertex:tS,map_fragment:nS,map_pars_fragment:iS,map_particle_fragment:sS,map_particle_pars_fragment:rS,metalnessmap_fragment:oS,metalnessmap_pars_fragment:aS,morphinstance_vertex:lS,morphcolor_vertex:cS,morphnormal_vertex:uS,morphtarget_pars_vertex:hS,morphtarget_vertex:fS,normal_fragment_begin:dS,normal_fragment_maps:pS,normal_pars_fragment:mS,normal_pars_vertex:gS,normal_vertex:yS,normalmap_pars_fragment:xS,clearcoat_normal_fragment_begin:vS,clearcoat_normal_fragment_maps:_S,clearcoat_pars_fragment:bS,iridescence_pars_fragment:wS,opaque_fragment:SS,packing:MS,premultiplied_alpha_fragment:ES,project_vertex:TS,dithering_fragment:AS,dithering_pars_fragment:RS,roughnessmap_fragment:CS,roughnessmap_pars_fragment:IS,shadowmap_pars_fragment:PS,shadowmap_pars_vertex:LS,shadowmap_vertex:DS,shadowmask_pars_fragment:NS,skinbase_vertex:kS,skinning_pars_vertex:US,skinning_vertex:OS,skinnormal_vertex:FS,specularmap_fragment:zS,specularmap_pars_fragment:BS,tonemapping_fragment:HS,tonemapping_pars_fragment:VS,transmission_fragment:WS,transmission_pars_fragment:qS,uv_pars_fragment:GS,uv_pars_vertex:XS,uv_vertex:YS,worldpos_vertex:$S,background_vert:JS,background_frag:ZS,backgroundCube_vert:KS,backgroundCube_frag:jS,cube_vert:QS,cube_frag:eM,depth_vert:tM,depth_frag:nM,distance_vert:iM,distance_frag:sM,equirect_vert:rM,equirect_frag:oM,linedashed_vert:aM,linedashed_frag:lM,meshbasic_vert:cM,meshbasic_frag:uM,meshlambert_vert:hM,meshlambert_frag:fM,meshmatcap_vert:dM,meshmatcap_frag:pM,meshnormal_vert:mM,meshnormal_frag:gM,meshphong_vert:yM,meshphong_frag:xM,meshphysical_vert:vM,meshphysical_frag:_M,meshtoon_vert:bM,meshtoon_frag:wM,points_vert:SM,points_frag:MM,shadow_vert:EM,shadow_frag:TM,sprite_vert:AM,sprite_frag:RM},Oh=class extends Vs{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new ph(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new nu(5,5,5),r=new hs({name:"CubemapFromEquirect",uniforms:Wl(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Ws,blending:zl});r.uniforms.tEquirect.value=t;let o=new mt(s,r),l=t.minFilter;return t.minFilter===no&&(t.minFilter=ns),new su(1,10,this).update(e,o),t.minFilter=l,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}},J0=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new su(1,10,null),this._boxMesh=new mt(new nu(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let i;return e.mapping===ya||e.mapping===el?(this._cubemapMaterial===null&&(this._cubemapMaterial=ev(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Qx(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(t,0,i),t}render(e,t,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ev(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Qx(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Z0(n,e,t){return new Oh(n,{minFilter:no,generateMipmaps:e,type:_o,colorSpace:kl,depthBuffer:t})}function uu(n,e,t){return new hs({name:n,uniforms:e,vertexShader:ii.cube_vert,fragmentShader:t,side:Ws,blending:zl,depthTest:!1,depthWrite:!1})}function Qx(n){return uu(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function ev(n){return uu(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var CM=256,tv=256,IM=512,Og=class{constructor(e){this._cubeMapGenerator=new J0(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,i=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(X0(6/r),16),CM),l=Math.min(2*o,tv),a=2/l,h=2/o,y=Math.max(Math.sqrt(Math.max(r*r-h*h/3-a*a/6,0)),.25*h);i!==null&&i.width!==o&&(i.dispose(),i=null),i===null&&(i=Z0(o,!1,!1),i.texture.minFilter=ns);let g=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=PM());let p=this._blurMaterial.uniforms;return p.envMap.value=g.texture,p.falloff.value=-.5/(y*y),p.level.value=Math.log2(g.width/l),p.sourceSize.value=l,p.radius.value=o>16?Math.ceil(4*y/a):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===ya||e.mapping===el?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(X0(s),tv),IM);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Z0(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function PM(){return uu("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var tn={common:{diffuse:{value:new gi(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Yn},alphaMap:{value:null},alphaMapTransform:{value:new Yn},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Yn}},envmap:{envMap:{value:null},envMapRotation:{value:new Yn},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Yn}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Yn}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Yn},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Yn},normalScale:{value:new ni(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Yn},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Yn}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Yn}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Yn}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new gi(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new gi(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Yn},alphaTest:{value:0},uvTransform:{value:new Yn}},sprite:{diffuse:{value:new gi(16777215)},opacity:{value:1},center:{value:new ni(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Yn},alphaMap:{value:null},alphaMapTransform:{value:new Yn},alphaTest:{value:0}}},Wo={basic:{uniforms:Zs([tn.common,tn.specularmap,tn.envmap,tn.aomap,tn.lightmap,tn.fog]),vertexShader:ii.meshbasic_vert,fragmentShader:ii.meshbasic_frag},lambert:{uniforms:Zs([tn.common,tn.specularmap,tn.envmap,tn.aomap,tn.lightmap,tn.emissivemap,tn.bumpmap,tn.normalmap,tn.displacementmap,tn.fog,tn.lights,{emissive:{value:new gi(0)},envMapIntensity:{value:1}}]),vertexShader:ii.meshlambert_vert,fragmentShader:ii.meshlambert_frag},phong:{uniforms:Zs([tn.common,tn.specularmap,tn.envmap,tn.aomap,tn.lightmap,tn.emissivemap,tn.bumpmap,tn.normalmap,tn.displacementmap,tn.fog,tn.lights,{emissive:{value:new gi(0)},specular:{value:new gi(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ii.meshphong_vert,fragmentShader:ii.meshphong_frag},standard:{uniforms:Zs([tn.common,tn.envmap,tn.aomap,tn.lightmap,tn.emissivemap,tn.bumpmap,tn.normalmap,tn.displacementmap,tn.roughnessmap,tn.metalnessmap,tn.fog,tn.lights,{emissive:{value:new gi(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ii.meshphysical_vert,fragmentShader:ii.meshphysical_frag},toon:{uniforms:Zs([tn.common,tn.aomap,tn.lightmap,tn.emissivemap,tn.bumpmap,tn.normalmap,tn.displacementmap,tn.gradientmap,tn.fog,tn.lights,{emissive:{value:new gi(0)}}]),vertexShader:ii.meshtoon_vert,fragmentShader:ii.meshtoon_frag},matcap:{uniforms:Zs([tn.common,tn.bumpmap,tn.normalmap,tn.displacementmap,tn.fog,{matcap:{value:null}}]),vertexShader:ii.meshmatcap_vert,fragmentShader:ii.meshmatcap_frag},points:{uniforms:Zs([tn.points,tn.fog]),vertexShader:ii.points_vert,fragmentShader:ii.points_frag},dashed:{uniforms:Zs([tn.common,tn.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ii.linedashed_vert,fragmentShader:ii.linedashed_frag},depth:{uniforms:Zs([tn.common,tn.displacementmap]),vertexShader:ii.depth_vert,fragmentShader:ii.depth_frag},normal:{uniforms:Zs([tn.common,tn.bumpmap,tn.normalmap,tn.displacementmap,{opacity:{value:1}}]),vertexShader:ii.meshnormal_vert,fragmentShader:ii.meshnormal_frag},sprite:{uniforms:Zs([tn.sprite,tn.fog]),vertexShader:ii.sprite_vert,fragmentShader:ii.sprite_frag},background:{uniforms:{uvTransform:{value:new Yn},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ii.background_vert,fragmentShader:ii.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Yn}},vertexShader:ii.backgroundCube_vert,fragmentShader:ii.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ii.cube_vert,fragmentShader:ii.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ii.equirect_vert,fragmentShader:ii.equirect_frag},distance:{uniforms:Zs([tn.common,tn.displacementmap,{referencePosition:{value:new me},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ii.distance_vert,fragmentShader:ii.distance_frag},shadow:{uniforms:Zs([tn.lights,tn.fog,{color:{value:new gi(0)},opacity:{value:1}}]),vertexShader:ii.shadow_vert,fragmentShader:ii.shadow_frag}};Wo.physical={uniforms:Zs([Wo.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Yn},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Yn},clearcoatNormalScale:{value:new ni(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Yn},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Yn},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Yn},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Yn},sheen:{value:0},sheenColor:{value:new gi(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Yn},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Yn},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Yn},transmissionSamplerSize:{value:new ni},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Yn},attenuationDistance:{value:0},attenuationColor:{value:new gi(0)},specularColor:{value:new gi(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Yn},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Yn},anisotropyVector:{value:new ni},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Yn}}]),vertexShader:ii.meshphysical_vert,fragmentShader:ii.meshphysical_frag};var Y0={r:0,b:0,g:0},LM=new Jn,bv=new Yn;bv.set(-1,0,0,0,1,0,0,0,1);function DM(n,e,t,i,s,r){let o=new gi(0),l=s===!0?0:1,a,h,y=null,g=0,p=null,x=new WeakMap,_=null;function T(A){let S=A.isScene===!0?A.background:null;if(S&&S.isTexture){let d=S.mapping;(d===ya||d===el||d===Th||d===Ah)&&A.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=f(A):S=e.get(S)}return S}function f(A){let S=A.background,d=x.get(A);d===void 0&&(d={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){d.texture.removeEventListener("dispose",d.onTextureDispose),d.texture=null,d.renderTarget.dispose(),d.renderTarget=null}},x.set(A,d));let b=A.backgroundBlurriness;if(d.texture!==S||d.version!==S.pmremVersion||d.blurriness!==b){let N=S.image;if(!(N&&(S.isCubeTexture===!0?N.length===6&&N.includes(void 0)===!1:N.height>0)))return null;_===null&&(_=new Og(n)),d.renderTarget=_.fromTexture(S,b,d.renderTarget),d.texture!==S&&(d.texture!==null&&d.texture.removeEventListener("dispose",d.onTextureDispose),S.addEventListener("dispose",d.onTextureDispose),d.texture=S),d.version=S.pmremVersion,d.blurriness=b}return d.renderTarget.texture}function m(A){let S=!1,d=T(A);d===null?E(o,l):d&&d.isColor&&(E(d,1),S=!0);let b=n.xr.getEnvironmentBlendMode();b==="additive"?t.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||S)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function w(A,S){let d=T(S);d&&d.isCubeTexture?(h===void 0&&(h=new mt(new nu(1,1,1),new hs({name:"BackgroundCubeMaterial",uniforms:Wl(Wo.backgroundCube.uniforms),vertexShader:Wo.backgroundCube.vertexShader,fragmentShader:Wo.backgroundCube.fragmentShader,side:Ws,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(b,N,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),h.material.uniforms.envMap.value=d,h.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(LM.makeRotationFromEuler(S.backgroundRotation)).transpose(),d.isRenderTargetTexture===!1&&h.material.uniforms.backgroundRotation.value.premultiply(bv),h.material.toneMapped=ui.getTransfer(d.colorSpace)!==ki,(y!==d||g!==d.version||p!==n.toneMapping)&&(h.material.needsUpdate=!0,y=d,g=d.version,p=n.toneMapping),h.layers.enableAll(),A.unshift(h,h.geometry,h.material,0,0,null)):d&&d.isTexture&&(a===void 0&&(a=new mt(new Yi(2,2),new hs({name:"BackgroundMaterial",uniforms:Wl(Wo.background.uniforms),vertexShader:Wo.background.vertexShader,fragmentShader:Wo.background.fragmentShader,side:Qa,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),a.geometry.deleteAttribute("normal"),Object.defineProperty(a.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(a)),a.material.uniforms.t2D.value=d,a.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,a.material.toneMapped=ui.getTransfer(d.colorSpace)!==ki,d.matrixAutoUpdate===!0&&d.updateMatrix(),a.material.uniforms.uvTransform.value.copy(d.matrix),(y!==d||g!==d.version||p!==n.toneMapping)&&(a.material.needsUpdate=!0,y=d,g=d.version,p=n.toneMapping),a.layers.enableAll(),A.unshift(a,a.geometry,a.material,0,0,null))}function E(A,S){A.getRGB(Y0,Tg(n)),t.buffers.color.setClear(Y0.r,Y0.g,Y0.b,S,r)}function M(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),a!==void 0&&(a.geometry.dispose(),a.material.dispose(),a=void 0),x=new WeakMap,_!==null&&(_.dispose(),_=null)}return{getClearColor:function(){return o},setClearColor:function(A,S=1){o.set(A),l=S,E(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(A){l=A,E(o,l)},render:m,addToRenderList:w,dispose:M}}function NM(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=p(null),r=s,o=!1;function l(C,O,D,I,z){let G=!1,B=g(C,I,D,O);r!==B&&(r=B,h(r.object)),G=x(C,I,D,z),G&&_(C,I,D,z),z!==null&&e.update(z,n.ELEMENT_ARRAY_BUFFER),(G||o)&&(o=!1,M(C,O,D,I),z!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(z).buffer))}function a(){return n.createVertexArray()}function h(C){return n.bindVertexArray(C)}function y(C){return n.deleteVertexArray(C)}function g(C,O,D,I){let z=I.wireframe===!0,G=i[O.id];G===void 0&&(G={},i[O.id]=G);let B=C.isInstancedMesh===!0?C.id:0,j=G[B];j===void 0&&(j={},G[B]=j);let H=j[D.id];H===void 0&&(H={},j[D.id]=H);let k=H[z];return k===void 0&&(k=p(a()),H[z]=k),k}function p(C){let O=[],D=[],I=[];for(let z=0;z<t;z++)O[z]=0,D[z]=0,I[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:D,attributeDivisors:I,object:C,attributes:{},index:null}}function x(C,O,D,I){let z=r.attributes,G=O.attributes,B=0,j=D.getAttributes();for(let H in j)if(j[H].location>=0){let J=z[H],V=G[H];if(V===void 0&&(H==="instanceMatrix"&&C.instanceMatrix&&(V=C.instanceMatrix),H==="instanceColor"&&C.instanceColor&&(V=C.instanceColor)),J===void 0||J.attribute!==V||V&&J.data!==V.data)return!0;B++}return r.attributesNum!==B||r.index!==I}function _(C,O,D,I){let z={},G=O.attributes,B=0,j=D.getAttributes();for(let H in j)if(j[H].location>=0){let J=G[H];J===void 0&&(H==="instanceMatrix"&&C.instanceMatrix&&(J=C.instanceMatrix),H==="instanceColor"&&C.instanceColor&&(J=C.instanceColor));let V={};V.attribute=J,J&&J.data&&(V.data=J.data),z[H]=V,B++}r.attributes=z,r.attributesNum=B,r.index=I}function T(){let C=r.newAttributes;for(let O=0,D=C.length;O<D;O++)C[O]=0}function f(C){m(C,0)}function m(C,O){let D=r.newAttributes,I=r.enabledAttributes,z=r.attributeDivisors;D[C]=1,I[C]===0&&(n.enableVertexAttribArray(C),I[C]=1),z[C]!==O&&(n.vertexAttribDivisor(C,O),z[C]=O)}function w(){let C=r.newAttributes,O=r.enabledAttributes;for(let D=0,I=O.length;D<I;D++)O[D]!==C[D]&&(n.disableVertexAttribArray(D),O[D]=0)}function E(C,O,D,I,z,G,B){B===!0?n.vertexAttribIPointer(C,O,D,z,G):n.vertexAttribPointer(C,O,D,I,z,G)}function M(C,O,D,I){T();let z=I.attributes,G=D.getAttributes(),B=O.defaultAttributeValues;for(let j in G){let H=G[j];if(H.location>=0){let k=z[j];if(k===void 0&&(j==="instanceMatrix"&&C.instanceMatrix&&(k=C.instanceMatrix),j==="instanceColor"&&C.instanceColor&&(k=C.instanceColor)),k!==void 0){let J=k.normalized,V=k.itemSize,q=e.get(k);if(q===void 0)continue;let X=q.buffer,ce=q.type,fe=q.bytesPerElement,u=ce===n.INT||ce===n.UNSIGNED_INT||k.gpuType===u0;if(k.isInterleavedBufferAttribute){let se=k.data,qe=se.isInterleavedBuffer===!0?se.stride:se.itemSize,Ke=k.offset;if(se.isInstancedInterleavedBuffer||se.isInstancedBufferAttribute){for(let je=0;je<H.locationSize;je++)m(H.location+je,se.meshPerAttribute);C.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let je=0;je<H.locationSize;je++)f(H.location+je);n.bindBuffer(n.ARRAY_BUFFER,X);for(let je=0;je<H.locationSize;je++)E(H.location+je,V/H.locationSize,ce,J,qe*fe,(Ke+V/H.locationSize*je)*fe,u)}else{if(k.isInstancedBufferAttribute){for(let se=0;se<H.locationSize;se++)m(H.location+se,k.meshPerAttribute);C.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=k.meshPerAttribute*k.count)}else for(let se=0;se<H.locationSize;se++)f(H.location+se);n.bindBuffer(n.ARRAY_BUFFER,X);for(let se=0;se<H.locationSize;se++)E(H.location+se,V/H.locationSize,ce,J,V*fe,V/H.locationSize*se*fe,u)}}else if(B!==void 0){let J=B[j];if(J!==void 0)switch(J.length){case 2:n.vertexAttrib2fv(H.location,J);break;case 3:n.vertexAttrib3fv(H.location,J);break;case 4:n.vertexAttrib4fv(H.location,J);break;default:n.vertexAttrib1fv(H.location,J)}}}}w()}function A(){N();for(let C in i){let O=i[C];for(let D in O){let I=O[D];for(let z in I){let G=I[z];for(let B in G)y(G[B].object),delete G[B];delete I[z]}}delete i[C]}}function S(C){if(i[C.id]===void 0)return;let O=i[C.id];for(let D in O){let I=O[D];for(let z in I){let G=I[z];for(let B in G)y(G[B].object),delete G[B];delete I[z]}}delete i[C.id]}function d(C){for(let O in i){let D=i[O];for(let I in D){let z=D[I];if(z[C.id]===void 0)continue;let G=z[C.id];for(let B in G)y(G[B].object),delete G[B];delete z[C.id]}}}function b(C){for(let O in i){let D=i[O],I=C.isInstancedMesh===!0?C.id:0,z=D[I];if(z!==void 0){for(let G in z){let B=z[G];for(let j in B)y(B[j].object),delete B[j];delete z[G]}delete D[I],Object.keys(D).length===0&&delete i[O]}}}function N(){R(),o=!0,r!==s&&(r=s,h(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:l,reset:N,resetDefaultState:R,dispose:A,releaseStatesOfGeometry:S,releaseStatesOfObject:b,releaseStatesOfProgram:d,initAttributes:T,enableAttribute:f,disableUnusedAttributes:w}}function kM(n,e,t){let i;function s(a){i=a}function r(a,h){n.drawArrays(i,a,h),t.update(h,i,1)}function o(a,h,y){y!==0&&(n.drawArraysInstanced(i,a,h,y),t.update(h,i,y))}function l(a,h,y){if(y===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,a,0,h,0,y);let p=0;for(let x=0;x<y;x++)p+=h[x];t.update(p,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=l}function UM(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let d=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(d.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(d){return!(d!==hr&&i.convert(d)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(d){let b=d===_o&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(d!==Or&&d!==Fr&&!b&&i.convert(d)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function a(d){if(d==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";d="mediump"}return d==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=t.precision!==void 0?t.precision:"highp",y=a(h);y!==h&&(Wn("WebGLRenderer:",h,"not supported, using",y,"instead."),h=y);let g=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),p=t.logarithmicDepthBuffer===!0&&g===!1;t.reversedDepthBuffer===!0&&g===!1&&Wn("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&g===!0&&Wn("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let x=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),T=n.getParameter(n.MAX_TEXTURE_SIZE),f=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),w=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),E=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),A=n.getParameter(n.MAX_SAMPLES),S=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:a,textureFormatReadable:o,textureTypeReadable:l,precision:h,logarithmicDepthBuffer:p,reversedDepthBuffer:g,maxTextures:x,maxVertexTextures:_,maxTextureSize:T,maxCubemapSize:f,maxAttributes:m,maxVertexUniforms:w,maxVaryings:E,maxFragmentUniforms:M,maxSamples:A,samples:S}}function OM(n){let e=this,t=null,i=0,s=!1,r=!1,o=new xo,l=new Yn,a={value:null,needsUpdate:!1};this.uniform=a,this.numPlanes=0,this.numIntersection=0,this.init=function(g,p){let x=g.length!==0||p||i!==0||s;return s=p,i=g.length,x},this.beginShadows=function(){r=!0,y(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(g,p){t=y(g,p,0)},this.setState=function(g,p,x){let _=g.clippingPlanes,T=g.clipIntersection,f=g.clipShadows,m=n.get(g);if(!s||_===null||_.length===0||r&&!f)r?y(null):h();else{let w=r?0:i,E=w*4,M=m.clippingState||null;a.value=M,M=y(_,p,E,x);for(let A=0;A!==E;++A)M[A]=t[A];m.clippingState=M,this.numIntersection=T?this.numPlanes:0,this.numPlanes+=w}};function h(){a.value!==t&&(a.value=t,a.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function y(g,p,x,_){let T=g!==null?g.length:0,f=null;if(T!==0){if(f=a.value,_!==!0||f===null){let m=x+T*4,w=p.matrixWorldInverse;l.getNormalMatrix(w),(f===null||f.length<m)&&(f=new Float32Array(m));for(let E=0,M=x;E!==T;++E,M+=4)o.copy(g[E]).applyMatrix4(w,l),o.normal.toArray(f,M),f[M+3]=o.constant}a.value=f,a.needsUpdate=!0}return e.numPlanes=T,e.numIntersection=0,f}}var nv=256,FM=3,zM=20,wv=256,Sv=16,BM=3,HM=new me,VM=new gi,K0=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new J0(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:o=256,position:l=HM}=r,a=this._renderer;this._setSize(o);let h=this._allocateTarget(),y=this._getSourceTarget(!0);t>0&&(y.texture.mipmapsAutoUpdate=!1);let g=a.autoClear,p=a.autoClearColor,x=a.autoClearDepth,_=a.autoClearStencil,T=e.background;a.autoClear=!0,a.autoClearColor=!0,a.autoClearDepth=!0,a.autoClearStencil=!0,T===null&&(e.background=a.getClearColor(VM));let f=new su(i,s,y);return f.position.copy(l),f.update(a,e),a.autoClear=g,a.autoClearColor=p,a.autoClearDepth=x,a.autoClearStencil=_,e.background=T,t>0&&(y.texture.mipmapsAutoUpdate=!0,this._blur(h,t)),this._applyPMREM(h),h}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(nv,X0(e))}_fromTexture(e,t){e.mapping===ya||e.mapping===el?this._setSize(e.image.length===0?nv:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=Z0(e,!1,!1),i=Math.log2(e)-FM;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Z0(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=WM(),this._integrationMaterial=qM());let t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Sv);for(let o=0;o<=i;o++){let l=n.lodToRoughness(o,i);if(o>i-BM)r.roughness.value=l,this._cubeMapGenerator.render(e,o,this._integrationMaterial);else{let a=l>0?Math.log2(t)+.5*Math.log2(6/(wv*Math.pow(l,4)))+.5:0;s.roughness.value=l,s.lodBias.value=a,this._cubeMapGenerator.render(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=GM());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,i),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,i)}};function WM(){return uu("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${wv}u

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
	`)}function qM(){return uu("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Sv}},`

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
	`)}function GM(){return uu("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${zM}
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
	`)}function XM(n){let e=new WeakMap,t=new WeakMap,i=null;function s(p,x=!1){return p==null?null:x?o(p):r(p)}function r(p){if(p&&p.isTexture){let x=p.mapping;if(x===Th||x===Ah)if(e.has(p)){let _=e.get(p).texture;return l(_,p.mapping)}else{let _=p.image;if(_&&_.height>0){let T=new Oh(_.height);return T.fromEquirectangularTexture(n,p),e.set(p,T),p.addEventListener("dispose",h),l(T.texture,p.mapping)}else return null}}return p}function o(p){if(p&&p.isTexture&&p.isPMREMTexture!==!0){let x=p.mapping,_=x===Th||x===Ah,T=x===ya||x===el;if(_||T){let f=t.get(p),m=f!==void 0?f.texture.pmremVersion:0;if(p.isRenderTargetTexture&&p.pmremVersion!==m)return i===null&&(i=new K0(n)),f=_?i.fromEquirectangular(p,f):i.fromCubemap(p,f),f.texture.pmremVersion=p.pmremVersion,t.set(p,f),f.texture;if(f!==void 0)return f.texture;{let w=p.image;return _&&w&&w.height>0||T&&w&&a(w)?(i===null&&(i=new K0(n)),f=_?i.fromEquirectangular(p):i.fromCubemap(p),f.texture.pmremVersion=p.pmremVersion,t.set(p,f),p.addEventListener("dispose",y),f.texture):null}}}return p}function l(p,x){return x===Th?p.mapping=ya:x===Ah&&(p.mapping=el),p}function a(p){let x=0,_=6;for(let T=0;T<_;T++)p[T]!==void 0&&x++;return x===_}function h(p){let x=p.target;x.removeEventListener("dispose",h);let _=e.get(x);_!==void 0&&(e.delete(x),_.dispose())}function y(p){let x=p.target;x.removeEventListener("dispose",y);let _=t.get(x);_!==void 0&&(t.delete(x),_.dispose())}function g(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:g}}function YM(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&Oo("WebGLRenderer: "+i+" extension not supported."),s}}}function $M(n,e,t,i){let s={},r=new WeakMap,o=new FinalizationRegistry(_=>delete s[_]);function l(_){a(_.target)}function a(_){_.index!==null&&e.remove(_.index);for(let f in _.attributes)e.remove(_.attributes[f]);_.removeEventListener("dispose",l),delete s[_.id],o.unregister(_);let T=r.get(_);T&&(e.remove(T),r.delete(_)),i.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,t.memory.geometries--}function h(_,T){return s[T.id]!==void 0||(T.addEventListener("dispose",l),s[T.id]=new WeakRef(T),o.register(T,T.id,T),t.memory.geometries++),T}function y(_){let T=_.attributes;for(let f in T)e.update(T[f],n.ARRAY_BUFFER)}function g(_){let T=_.index,f=_.attributes.position,m=0;if(f===void 0)return;let w=T!==null?T.count:f.count-1,E=f.count>=65535?dh:fh,M=new E(Math.ceil(w/3)*6,1),A=M.array;if(T!==null){let d=T.array;m=T.version;for(let b=0,N=0;b<w;b+=3){let R=d[b+0],C=d[b+1],O=d[b+2];A[N++]=R,A[N++]=C,A[N++]=C,A[N++]=O,A[N++]=O,A[N++]=R}}else{m=f.version;for(let d=0,b=0;d<w;d+=3){let N=d+0,R=d+1,C=d+2;A[b++]=N,A[b++]=R,A[b++]=R,A[b++]=C,A[b++]=C,A[b++]=N}}M.version=m;let S=r.get(_);S&&e.remove(S),r.set(_,M)}function p(_){let T=r.get(_);if(T){let f=_.index;f!==null&&T.version<f.version&&g(_)}else g(_);return r.get(_)}function x(){for(let _ in s){let T=s[_].deref();T!==void 0&&a(T)}}return{get:h,update:y,getWireframeAttribute:p,dispose:x}}function JM(n,e,t){let i;function s(g){i=g}let r,o;function l(g){r=g.type,o=g.bytesPerElement}function a(g,p){n.drawElements(i,p,r,g*o),t.update(p,i,1)}function h(g,p,x){x!==0&&(n.drawElementsInstanced(i,p,r,g*o,x),t.update(p,i,x))}function y(g,p,x){if(x===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,r,g,0,x);let T=0;for(let f=0;f<x;f++)T+=p[f];t.update(T,i,1)}this.setMode=s,this.setIndex=l,this.render=a,this.renderInstances=h,this.renderMultiDraw=y}function ZM(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,l){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=l*(r/3);break;case n.LINES:t.lines+=l*(r/2);break;case n.LINE_STRIP:t.lines+=l*(r-1);break;case n.LINE_LOOP:t.lines+=l*r;break;case n.POINTS:t.points+=l*r;break;default:zn("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function KM(n,e,t){let i=new WeakMap,s=new Li;function r(o,l,a){let h=o.morphTargetInfluences,y=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,g=y!==void 0?y.length:0,p=i.get(l);if(p===void 0||p.count!==g){let N=function(){d.dispose(),i.delete(l),l.removeEventListener("dispose",N)};p!==void 0&&p.texture.dispose();let x=l.morphAttributes.position!==void 0,_=l.morphAttributes.normal!==void 0,T=l.morphAttributes.color!==void 0,f=l.morphAttributes.position||[],m=l.morphAttributes.normal||[],w=l.morphAttributes.color||[],E=0;x===!0&&(E=1),_===!0&&(E=2),T===!0&&(E=3);let M=l.attributes.position.count*E,A=1;M>e.maxTextureSize&&(A=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let S=new Float32Array(M*A*4*g),d=new ch(S,M,A,g);d.type=Fr,d.needsUpdate=!0;let b=E*4;for(let R=0;R<g;R++){let C=f[R],O=m[R],D=w[R],I=M*A*4*R;for(let z=0;z<C.count;z++){let G=z*b;x===!0&&(s.fromBufferAttribute(C,z),S[I+G+0]=s.x,S[I+G+1]=s.y,S[I+G+2]=s.z,S[I+G+3]=0),_===!0&&(s.fromBufferAttribute(O,z),S[I+G+4]=s.x,S[I+G+5]=s.y,S[I+G+6]=s.z,S[I+G+7]=0),T===!0&&(s.fromBufferAttribute(D,z),S[I+G+8]=s.x,S[I+G+9]=s.y,S[I+G+10]=s.z,S[I+G+11]=D.itemSize===4?s.w:1)}}p={count:g,texture:d,size:new ni(M,A)},i.set(l,p),l.addEventListener("dispose",N)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)a.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let x=0;for(let T=0;T<h.length;T++)x+=h[T];let _=l.morphTargetsRelative?1:1-x;a.getUniforms().setValue(n,"morphTargetBaseInfluence",_),a.getUniforms().setValue(n,"morphTargetInfluences",h)}a.getUniforms().setValue(n,"morphTargetsTexture",p.texture,t),a.getUniforms().setValue(n,"morphTargetsTextureSize",p.size)}return{update:r}}function jM(n,e,t,i,s){let r=new WeakMap;function o(h){let y=s.render.frame,g=h.geometry,p=e.get(h,g);if(r.get(p)!==y&&(e.update(p),r.set(p,y)),h.isInstancedMesh&&(h.hasEventListener("dispose",a)===!1&&h.addEventListener("dispose",a),r.get(h)!==y&&(t.update(h.instanceMatrix,n.ARRAY_BUFFER),h.instanceColor!==null&&t.update(h.instanceColor,n.ARRAY_BUFFER),r.set(h,y))),h.isSkinnedMesh){let x=h.skeleton;r.get(x)!==y&&(x.update(),r.set(x,y))}return p}function l(){r=new WeakMap}function a(h){let y=h.target;y.removeEventListener("dispose",a),i.releaseStatesOfObject(y),t.remove(y.instanceMatrix),y.instanceColor!==null&&t.remove(y.instanceColor)}return{update:o,dispose:l}}var QM={[sg]:"LINEAR_TONE_MAPPING",[rg]:"REINHARD_TONE_MAPPING",[og]:"CINEON_TONE_MAPPING",[ag]:"ACES_FILMIC_TONE_MAPPING",[cg]:"AGX_TONE_MAPPING",[ug]:"NEUTRAL_TONE_MAPPING",[lg]:"CUSTOM_TONE_MAPPING"};function e3(n,e,t,i,s,r){let o=new Vs(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,a=null,h=null,y=new Zi;y.setAttribute("position",new us([-1,3,0,-1,-1,0,3,-1,0],3)),y.setAttribute("uv",new us([0,2,0,0,2,0],2));let g=new qd({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),p=new mt(y,g),x=new i0(-1,1,1,-1,0,1),_=null,T=null,f=!1,m,w=null,E=[],M=!1,A=performance.now();this.setSize=function(S,d){o.setSize(S,d),l!==null&&l.setSize(S,d),a!==null&&a.setSize(S,d);for(let b=0;b<E.length;b++){let N=E[b];N.setSize&&N.setSize(S,d)}},this.setEffects=function(S){E=S,M=E.length>0&&E[0].isRenderPass===!0;let d=o.width,b=o.height;E.length>0&&l===null&&(l=new Vs(d,b,{type:_o,depthBuffer:!1,stencilBuffer:!1}),a=new Vs(d,b,{type:_o,depthBuffer:!1,stencilBuffer:!1}));let N=s===!0&&E.some(R=>R.needsDepthTexture===!0);N!==(o.depthTexture!==null)&&(N===!0&&h===null&&(h=new ga(d,b),r===!0&&(h.format=Ho,h.type=Hl)),o.dispose(),o.depthTexture=N?h:null,o.resolveDepthBuffer=N,o.storeMultisampledDepthBuffer=N);for(let R=0;R<E.length;R++){let C=E[R];C.setSize&&C.setSize(d,b),N&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(h)}},this.begin=function(S,d){if(f||S.toneMapping===Bo&&E.length===0)return!1;if(w=d,d!==null){let b=d.width,N=d.height;(o.width!==b||o.height!==N)&&this.setSize(b,N)}return M===!1&&S.setRenderTarget(o),m=S.toneMapping,S.toneMapping=Bo,!0},this.hasRenderPass=function(){return M},this.end=function(S){S.toneMapping=m,f=!0;let d=performance.now(),b=(d-A)/1e3;A=d;let N=o,R=l;for(let C=0;C<E.length;C++){let O=E[C];O.enabled!==!1&&(O.render(S,R,N,b),O.needsSwap!==!1&&(N=R,R=R===l?a:l))}if(_!==S.outputColorSpace||T!==S.toneMapping){_=S.outputColorSpace,T=S.toneMapping,g.defines={},ui.getTransfer(_)===ki&&(g.defines.SRGB_TRANSFER="");let C=QM[T];C&&(g.defines[C]=""),g.needsUpdate=!0}g.uniforms.tDiffuse.value=N.texture,S.setRenderTarget(w),S.render(p,x),w=null,f=!1},this.isCompositing=function(){return f},this.dispose=function(){o.dispose(),l!==null&&l.dispose(),a!==null&&a.dispose(),h!==null&&h.dispose(),y.dispose(),g.dispose()}}var Mv=new ur,Ev=new ga(1,1),Tv=new mh(1),Av=new ch,Rv=new zd,Cv=new ph,iv=[],sv=[],rv=new Float32Array(16),ov=new Float32Array(9),av=new Float32Array(4);function hu(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=iv[s];if(r===void 0&&(r=new Float32Array(s),iv[s]=r),e!==0){i.toArray(r,0);for(let o=1,l=0;o!==e;++o)l+=t,n[o].toArray(r,l)}return r}function Es(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Ts(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Q0(n,e){let t=sv[e];t===void 0&&(t=new Int32Array(e),sv[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function t3(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function n3(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Es(t,e))return;n.uniform2fv(this.addr,e),Ts(t,e)}}function i3(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Es(t,e))return;n.uniform3fv(this.addr,e),Ts(t,e)}}function s3(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Es(t,e))return;n.uniform4fv(this.addr,e),Ts(t,e)}}function r3(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Es(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Ts(t,e)}else{if(Es(t,i))return;av.set(i),n.uniformMatrix2fv(this.addr,!1,av),Ts(t,i)}}function o3(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Es(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Ts(t,e)}else{if(Es(t,i))return;ov.set(i),n.uniformMatrix3fv(this.addr,!1,ov),Ts(t,i)}}function a3(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Es(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Ts(t,e)}else{if(Es(t,i))return;rv.set(i),n.uniformMatrix4fv(this.addr,!1,rv),Ts(t,i)}}function l3(n,e){let t=this.cache;e=Number(e),t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function c3(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Es(t,e))return;n.uniform2iv(this.addr,e),Ts(t,e)}}function u3(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Es(t,e))return;n.uniform3iv(this.addr,e),Ts(t,e)}}function h3(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Es(t,e))return;n.uniform4iv(this.addr,e),Ts(t,e)}}function f3(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function d3(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Es(t,e))return;n.uniform2uiv(this.addr,e),Ts(t,e)}}function p3(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Es(t,e))return;n.uniform3uiv(this.addr,e),Ts(t,e)}}function m3(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Es(t,e))return;n.uniform4uiv(this.addr,e),Ts(t,e)}}function ep(n){return n.version===0&&(n.compareFunction=wg,n.needsUpdate=!0),n}function g3(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=ep(Ev):r=Mv,t.setTexture2D(e||r,s)}function y3(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Rv,s)}function x3(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=ep(Tv):r=Cv,t.setTextureCube(e||r,s)}function v3(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Av,s)}function _3(n){switch(n){case 5126:return t3;case 35664:return n3;case 35665:return i3;case 35666:return s3;case 35674:return r3;case 35675:return o3;case 35676:return a3;case 5124:case 35670:return l3;case 35667:case 35671:return c3;case 35668:case 35672:return u3;case 35669:case 35673:return h3;case 5125:return f3;case 36294:return d3;case 36295:return p3;case 36296:return m3;case 35678:case 36198:case 36298:case 36306:case 35682:return g3;case 35679:case 36299:case 36307:return y3;case 35680:case 36300:case 36308:case 36293:return x3;case 36289:case 36303:case 36311:case 36292:return v3}}function b3(n,e){n.uniform1fv(this.addr,e)}function w3(n,e){let t=hu(e,this.size,2);n.uniform2fv(this.addr,t)}function S3(n,e){let t=hu(e,this.size,3);n.uniform3fv(this.addr,t)}function M3(n,e){let t=hu(e,this.size,4);n.uniform4fv(this.addr,t)}function E3(n,e){let t=hu(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function T3(n,e){let t=hu(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function A3(n,e){let t=hu(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function R3(n,e){n.uniform1iv(this.addr,e)}function C3(n,e){n.uniform2iv(this.addr,e)}function I3(n,e){n.uniform3iv(this.addr,e)}function P3(n,e){n.uniform4iv(this.addr,e)}function L3(n,e){n.uniform1uiv(this.addr,e)}function D3(n,e){n.uniform2uiv(this.addr,e)}function N3(n,e){n.uniform3uiv(this.addr,e)}function k3(n,e){n.uniform4uiv(this.addr,e)}function U3(n,e,t){let i=this.cache,s=e.length,r=Q0(t,s);Es(i,r)||(n.uniform1iv(this.addr,r),Ts(i,r));let o;this.type===n.SAMPLER_2D_SHADOW?o=ep(Ev):o=Mv;for(let l=0;l!==s;++l)t.setTexture2D(e[l]||o,r[l])}function O3(n,e,t){let i=this.cache,s=e.length,r=Q0(t,s);Es(i,r)||(n.uniform1iv(this.addr,r),Ts(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Rv,r[o])}function F3(n,e,t){let i=this.cache,s=e.length,r=Q0(t,s);Es(i,r)||(n.uniform1iv(this.addr,r),Ts(i,r));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=ep(Tv):o=Cv;for(let l=0;l!==s;++l)t.setTextureCube(e[l]||o,r[l])}function z3(n,e,t){let i=this.cache,s=e.length,r=Q0(t,s);Es(i,r)||(n.uniform1iv(this.addr,r),Ts(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Av,r[o])}function B3(n){switch(n){case 5126:return b3;case 35664:return w3;case 35665:return S3;case 35666:return M3;case 35674:return E3;case 35675:return T3;case 35676:return A3;case 5124:case 35670:return R3;case 35667:case 35671:return C3;case 35668:case 35672:return I3;case 35669:case 35673:return P3;case 5125:return L3;case 36294:return D3;case 36295:return N3;case 36296:return k3;case 35678:case 36198:case 36298:case 36306:case 35682:return U3;case 35679:case 36299:case 36307:return O3;case 35680:case 36300:case 36308:case 36293:return F3;case 36289:case 36303:case 36311:case 36292:return z3}}var Fg=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=_3(t.type)}},zg=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=B3(t.type)}},Bg=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let l=s[r];l.setValue(e,t[l.id],i)}}},kg=/(\w+)(\])?(\[|\.)?/g;function lv(n,e){n.seq.push(e),n.map[e.id]=e}function H3(n,e,t){let i=n.name,s=i.length;for(kg.lastIndex=0;;){let r=kg.exec(i),o=kg.lastIndex,l=r[1],a=r[2]==="]",h=r[3];if(a&&(l=l|0),h===void 0||h==="["&&o+2===s){lv(t,h===void 0?new Fg(l,n,e):new zg(l,n,e));break}else{let g=t.map[l];g===void 0&&(g=new Bg(l),lv(t,g)),t=g}}}var cu=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let l=e.getActiveUniform(t,o),a=e.getUniformLocation(t,l.name);H3(l,a,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){let l=t[r],a=i[l.id];a.needsUpdate!==!1&&l.setValue(e,a.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&i.push(o)}return i}};function cv(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var V3=37297,W3=0;function q3(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let l=o+1;i.push(`${l===e?">":" "} ${l}: ${t[o]}`)}return i.join(`
`)}var uv=new Yn;function G3(n){ui._getMatrix(uv,ui.workingColorSpace,n);let e=`mat3( ${uv.elements.map(t=>t.toFixed(4))} )`;switch(ui.getTransfer(n)){case ah:return[e,"LinearTransferOETF"];case ki:return[e,"sRGBTransferOETF"];default:return Wn("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function hv(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let l=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+q3(n.getShaderSource(e),l)}else return r}function X3(n,e){let t=G3(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Y3={[sg]:"Linear",[rg]:"Reinhard",[og]:"Cineon",[ag]:"ACESFilmic",[cg]:"AgX",[ug]:"Neutral",[lg]:"Custom"};function $3(n,e){let t=Y3[e];return t===void 0?(Wn("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var $0=new me;function J3(){ui.getLuminanceCoefficients($0);let n=$0.x.toFixed(4),e=$0.y.toFixed(4),t=$0.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Z3(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Uh).join(`
`)}function K3(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function j3(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),o=r.name,l=1;r.type===n.FLOAT_MAT2&&(l=2),r.type===n.FLOAT_MAT3&&(l=3),r.type===n.FLOAT_MAT4&&(l=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:l}}return t}function Uh(n){return n!==""}function fv(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function dv(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Q3=/^[ \t]*#include +<([\w\d./]+)>/gm;function Hg(n){return n.replace(Q3,eE)}function eE(n,e){let t=ii[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Hg(t)}var tE=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function pv(n){return n.replace(tE,nE)}function nE(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function mv(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var iE={[Mh]:"SHADOWMAP_TYPE_PCF",[ru]:"SHADOWMAP_TYPE_VSM"};function sE(n){return iE[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var rE={[el]:"ENVMAP_MODE_REFRACTION"};function oE(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":rE[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var aE={[ig]:"ENVMAP_BLENDING_MULTIPLY",[Dx]:"ENVMAP_BLENDING_MIX",[Nx]:"ENVMAP_BLENDING_ADD"};function lE(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":aE[n.combine]||"ENVMAP_BLENDING_NONE"}function cE(n,e,t,i){let s=n.getContext(),r=t.defines,o=t.vertexShader,l=t.fragmentShader,a=sE(t),h=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",y=oE(t),g=lE(t),p=Z3(t),x=K3(r),_=s.createProgram(),T,f,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(T=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(Uh).join(`
`),T.length>0&&(T+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(Uh).join(`
`),f.length>0&&(f+=`
`)):(T=[mv(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+y:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+a:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Uh).join(`
`),f=[mv(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.envMap?"#define "+y:"",t.envMap?"#define "+g:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+a:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Bo?"#define TONE_MAPPING":"",t.toneMapping!==Bo?ii.tonemapping_pars_fragment:"",t.toneMapping!==Bo?$3("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ii.colorspace_pars_fragment,X3("linearToOutputTexel",t.outputColorSpace),J3(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Uh).join(`
`)),o=Hg(o),o=fv(o,t),o=dv(o,t),l=Hg(l),l=fv(l,t),l=dv(l,t),o=pv(o),l=pv(l),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,T=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+T,f=["#define varying in",t.glslVersion===Sg?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Sg?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let w=m+T+o,E=m+f+l,M=cv(s,s.VERTEX_SHADER,w),A=cv(s,s.FRAGMENT_SHADER,E);s.attachShader(_,M),s.attachShader(_,A),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function S(R){if(n.debug.checkShaderErrors){let C=s.getProgramInfoLog(_)||"",O=s.getShaderInfoLog(M)||"",D=s.getShaderInfoLog(A)||"",I=C.trim(),z=O.trim(),G=D.trim(),B=!0,j=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(B=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,_,M,A);else{let H=hv(s,M,"vertex"),k=hv(s,A,"fragment");zn("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+I+`
`+H+`
`+k)}else I!==""?Wn("WebGLProgram: Program Info Log:",I):(z===""||G==="")&&(j=!1);j&&(R.diagnostics={runnable:B,programLog:I,vertexShader:{log:z,prefix:T},fragmentShader:{log:G,prefix:f}})}s.deleteShader(M),s.deleteShader(A),d=new cu(s,_),b=j3(s,_)}let d;this.getUniforms=function(){return d===void 0&&S(this),d};let b;this.getAttributes=function(){return b===void 0&&S(this),b};let N=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return N===!1&&(N=s.getProgramParameter(_,V3)),N},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=W3++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=M,this.fragmentShader=A,this}var uE=0,Vg=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Wg(e),t.set(e,i)),i}},Wg=class{constructor(e){this.id=uE++,this.code=e,this.usedTimes=0}};function hE(n){return n===tl||n===Lh||n===Dh}function fE(n,e,t,i,s,r){let o=new uh,l=new Vg,a=new Set,h=[],y=new Map,g=i.logarithmicDepthBuffer,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(d){return a.add(d),d===0?"uv":`uv${d}`}function _(d,b,N,R,C,O){let D=R.fog,I=C.geometry,z=d.isMeshStandardMaterial||d.isMeshLambertMaterial||d.isMeshPhongMaterial?R.environment:null,G=d.isMeshStandardMaterial||d.isMeshLambertMaterial&&!d.envMap||d.isMeshPhongMaterial&&!d.envMap,B=e.get(d.envMap||z,G),j=p[d.type],H=i.precision;d.precision!==null&&(H=i.getMaxPrecision(d.precision),H!==d.precision&&Wn("WebGLProgram.getParameters:",d.precision,"not supported, using",H,"instead."));let k=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,J=k!==void 0?k.length:0,V=0;I.morphAttributes.position!==void 0&&(V=1),I.morphAttributes.normal!==void 0&&(V=2),I.morphAttributes.color!==void 0&&(V=3);let q,X,ce,fe;if(j){let at=Wo[j];q=at.vertexShader,X=at.fragmentShader}else{q=d.vertexShader,X=d.fragmentShader;let at=l.getVertexShaderStage(d),$t=l.getFragmentShaderStage(d);l.update(d,at,$t),ce=at.id,fe=$t.id}let u=n.getRenderTarget(),se=n.state.buffers.depth.getReversed(),qe=C.isInstancedMesh===!0,Ke=C.isBatchedMesh===!0,je=!!d.map,Et=!!d.matcap,Pt=!!B,bt=Pt&&B.isPMREMTexture===!0,Rt=!!d.aoMap,Xe=!!d.lightMap,we=!!d.bumpMap&&d.wireframe===!1,Ce=!!d.normalMap,ot=!!d.displacementMap,Ne=!!d.emissiveMap,Re=!!d.metalnessMap,Ue=!!d.roughnessMap,rt=d.anisotropy>0,ne=d.clearcoat>0,Ot=d.diffuseRoughness>0,qt=d.dispersion>0,nn=d.retroreflectivity>0,Ye=d.iridescence>0,He=d.sheen>0,Ee=d.transmission>0,c=rt&&!!d.anisotropyMap,U=ne&&!!d.clearcoatMap,P=ne&&!!d.clearcoatNormalMap,L=ne&&!!d.clearcoatRoughnessMap,te=Ot&&!!d.diffuseRoughnessMap,ae=Ye&&!!d.iridescenceMap,pe=Ye&&!!d.iridescenceThicknessMap,re=He&&!!d.sheenColorMap,Z=He&&!!d.sheenRoughnessMap,ue=!!d.specularMap,ee=!!d.specularColorMap,ze=!!d.specularIntensityMap,Y=Ee&&!!d.transmissionMap,Se=Ee&&!!d.thicknessMap,Le=!!d.gradientMap,Oe=!!d.alphaMap,Qe=d.alphaTest>0,nt=!!d.alphaHash,_t=!!d.extensions,Ve=Bo;d.toneMapped&&(u===null||u.isXRRenderTarget===!0)&&(Ve=n.toneMapping);let Ft=bt?B.isCompressedCubeTexture?B.image[0].mipmaps:B.mipmaps:null,gt={shaderID:j,shaderType:d.type,shaderName:d.name,vertexShader:q,fragmentShader:X,defines:d.defines,customVertexShaderID:ce,customFragmentShaderID:fe,isRawShaderMaterial:d.isRawShaderMaterial===!0,glslVersion:d.glslVersion,precision:H,batching:Ke,batchingColor:Ke&&C._colorsTexture!==null,instancing:qe,instancingColor:qe&&C.instanceColor!==null,instancingMorph:qe&&C.morphTexture!==null,outputColorSpace:u===null?n.outputColorSpace:u.isXRRenderTarget===!0?u.texture.colorSpace:ui.workingColorSpace,alphaToCoverage:!!d.alphaToCoverage,map:je,matcap:Et,envMap:Pt,envMapMode:Pt&&B.mapping,envMapPMREM:bt,envMapMaxLod:bt?Ft.length-1:null,envMapSize:bt?Ft[0].width:null,aoMap:Rt,lightMap:Xe,bumpMap:we,normalMap:Ce,displacementMap:ot,emissiveMap:Ne,normalMapObjectSpace:Ce&&d.normalMapType===Ox,normalMapTangentSpace:Ce&&d.normalMapType===vg,packedNormalMap:Ce&&d.normalMapType===vg&&hE(d.normalMap.format),metalnessMap:Re,roughnessMap:Ue,anisotropy:rt,anisotropyMap:c,clearcoat:ne,clearcoatMap:U,clearcoatNormalMap:P,clearcoatRoughnessMap:L,diffuseRoughness:Ot,diffuseRoughnessMap:te,dispersion:qt,retroreflection:nn,iridescence:Ye,iridescenceMap:ae,iridescenceThicknessMap:pe,sheen:He,sheenColorMap:re,sheenRoughnessMap:Z,specularMap:ue,specularColorMap:ee,specularIntensityMap:ze,transmission:Ee,transmissionMap:Y,thicknessMap:Se,gradientMap:Le,opaque:d.transparent===!1&&d.blending===ou&&d.alphaToCoverage===!1,alphaMap:Oe,alphaTest:Qe,alphaHash:nt,combine:d.combine,mapUv:je&&x(d.map.channel),aoMapUv:Rt&&x(d.aoMap.channel),lightMapUv:Xe&&x(d.lightMap.channel),bumpMapUv:we&&x(d.bumpMap.channel),normalMapUv:Ce&&x(d.normalMap.channel),displacementMapUv:ot&&x(d.displacementMap.channel),emissiveMapUv:Ne&&x(d.emissiveMap.channel),metalnessMapUv:Re&&x(d.metalnessMap.channel),roughnessMapUv:Ue&&x(d.roughnessMap.channel),anisotropyMapUv:c&&x(d.anisotropyMap.channel),clearcoatMapUv:U&&x(d.clearcoatMap.channel),clearcoatNormalMapUv:P&&x(d.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:L&&x(d.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:te&&x(d.diffuseRoughnessMap.channel),iridescenceMapUv:ae&&x(d.iridescenceMap.channel),iridescenceThicknessMapUv:pe&&x(d.iridescenceThicknessMap.channel),sheenColorMapUv:re&&x(d.sheenColorMap.channel),sheenRoughnessMapUv:Z&&x(d.sheenRoughnessMap.channel),specularMapUv:ue&&x(d.specularMap.channel),specularColorMapUv:ee&&x(d.specularColorMap.channel),specularIntensityMapUv:ze&&x(d.specularIntensityMap.channel),transmissionMapUv:Y&&x(d.transmissionMap.channel),thicknessMapUv:Se&&x(d.thicknessMap.channel),alphaMapUv:Oe&&x(d.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(Ce||rt),vertexNormals:!!I.attributes.normal,vertexColors:d.vertexColors,vertexAlphas:d.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!I.attributes.uv&&(je||Oe),fog:!!D,useFog:d.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:d.wireframe===!1&&(d.flatShading===!0||I.attributes.normal===void 0&&Ce===!1&&(d.isMeshLambertMaterial||d.isMeshPhongMaterial||d.isMeshStandardMaterial||d.isMeshPhysicalMaterial)),sizeAttenuation:d.sizeAttenuation===!0,logarithmicDepthBuffer:g,reversedDepthBuffer:se,skinning:C.isSkinnedMesh===!0,hasPositionAttribute:I.attributes.position!==void 0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:J,morphTextureStride:V,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:O.filter(at=>at.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:d.dithering,shadowMapEnabled:n.shadowMap.enabled&&N.length>0,shadowMapType:n.shadowMap.type,toneMapping:Ve,decodeVideoTexture:je&&d.map.isVideoTexture===!0&&ui.getTransfer(d.map.colorSpace)===ki,decodeVideoTextureEmissive:Ne&&d.emissiveMap.isVideoTexture===!0&&ui.getTransfer(d.emissiveMap.colorSpace)===ki,premultipliedAlpha:d.premultipliedAlpha,doubleSided:d.side===to,flipSided:d.side===Ws,useDepthPacking:d.depthPacking>=0,depthPacking:d.depthPacking||0,index0AttributeName:d.index0AttributeName,extensionClipCullDistance:_t&&d.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(_t&&d.extensions.multiDraw===!0||Ke)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:d.customProgramCacheKey()};return gt.vertexUv1s=a.has(1),gt.vertexUv2s=a.has(2),gt.vertexUv3s=a.has(3),a.clear(),gt}function T(d){let b=[];if(d.shaderID?b.push(d.shaderID):(b.push(d.customVertexShaderID),b.push(d.customFragmentShaderID)),d.defines!==void 0)for(let N in d.defines)b.push(N),b.push(d.defines[N]);return d.isRawShaderMaterial===!1&&(f(b,d),m(b,d)),b.push(d.customProgramCacheKey),b.join()}function f(d,b){d.push(b.precision),d.push(b.outputColorSpace),d.push(b.envMapMode),d.push(b.envMapPMREM),d.push(b.envMapMaxLod),d.push(b.envMapSize),d.push(b.mapUv),d.push(b.alphaMapUv),d.push(b.lightMapUv),d.push(b.aoMapUv),d.push(b.bumpMapUv),d.push(b.normalMapUv),d.push(b.displacementMapUv),d.push(b.emissiveMapUv),d.push(b.metalnessMapUv),d.push(b.roughnessMapUv),d.push(b.anisotropyMapUv),d.push(b.clearcoatMapUv),d.push(b.clearcoatNormalMapUv),d.push(b.clearcoatRoughnessMapUv),d.push(b.diffuseRoughnessMapUv),d.push(b.iridescenceMapUv),d.push(b.iridescenceThicknessMapUv),d.push(b.sheenColorMapUv),d.push(b.sheenRoughnessMapUv),d.push(b.specularMapUv),d.push(b.specularColorMapUv),d.push(b.specularIntensityMapUv),d.push(b.transmissionMapUv),d.push(b.thicknessMapUv),d.push(b.combine),d.push(b.fogExp2),d.push(b.sizeAttenuation),d.push(b.morphTargetsCount),d.push(b.numSunLights),d.push(b.numDirLights),d.push(b.numPointLights),d.push(b.numSpotLights),d.push(b.numSpotLightMaps),d.push(b.numHemiLights),d.push(b.numRectAreaLights),d.push(b.numSunLightShadows),d.push(b.numDirLightShadows),d.push(b.numPointLightShadows),d.push(b.numSpotLightShadows),d.push(b.numSpotLightShadowsWithMaps),d.push(b.numLightProbeGrids),d.push(b.shadowMapType),d.push(b.toneMapping),d.push(b.numClippingPlanes),d.push(b.numClipIntersection),d.push(b.depthPacking)}function m(d,b){o.disableAll(),b.instancing&&o.enable(0),b.instancingColor&&o.enable(1),b.instancingMorph&&o.enable(2),b.matcap&&o.enable(3),b.envMap&&o.enable(4),b.normalMapObjectSpace&&o.enable(5),b.normalMapTangentSpace&&o.enable(6),b.clearcoat&&o.enable(7),b.iridescence&&o.enable(8),b.alphaTest&&o.enable(9),b.vertexColors&&o.enable(10),b.vertexAlphas&&o.enable(11),b.vertexUv1s&&o.enable(12),b.vertexUv2s&&o.enable(13),b.vertexUv3s&&o.enable(14),b.vertexTangents&&o.enable(15),b.anisotropy&&o.enable(16),b.alphaHash&&o.enable(17),b.batching&&o.enable(18),b.dispersion&&o.enable(19),b.retroreflection&&o.enable(24),b.diffuseRoughness&&o.enable(25),b.batchingColor&&o.enable(20),b.gradientMap&&o.enable(21),b.packedNormalMap&&o.enable(22),b.vertexNormals&&o.enable(23),d.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reversedDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),b.numLightProbeGrids>0&&o.enable(22),b.hasPositionAttribute&&o.enable(23),d.push(o.mask)}function w(d){let b=p[d.type],N;if(b){let R=Wo[b];N=Zx.clone(R.uniforms)}else N=d.uniforms;return N}function E(d,b){let N=y.get(b);return N!==void 0?++N.usedTimes:(N=new cE(n,b,d,s),h.push(N),y.set(b,N)),N}function M(d){if(--d.usedTimes===0){let b=h.indexOf(d);h[b]=h[h.length-1],h.pop(),y.delete(d.cacheKey),d.destroy()}}function A(d){l.remove(d)}function S(){l.dispose()}return{getParameters:_,getProgramCacheKey:T,getUniforms:w,acquireProgram:E,releaseProgram:M,releaseShaderCache:A,programs:h,dispose:S}}function dE(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let l=n.get(o);return l===void 0&&(l={},n.set(o,l)),l}function i(o){n.delete(o)}function s(o,l,a){n.get(o)[l]=a}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function pE(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function gv(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function yv(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(p){let x=0;return p.isInstancedMesh&&(x+=2),p.isSkinnedMesh&&(x+=1),x}function l(p,x,_,T,f,m){let w=n[e];return w===void 0?(w={id:p.id,object:p,geometry:x,material:_,materialVariant:o(p),groupOrder:T,renderOrder:p.renderOrder,z:f,group:m},n[e]=w):(w.id=p.id,w.object=p,w.geometry=x,w.material=_,w.materialVariant=o(p),w.groupOrder=T,w.renderOrder=p.renderOrder,w.z=f,w.group=m),e++,w}function a(p,x,_,T,f,m,w){w.reversedDepth===!0&&(f=-f);let E=l(p,x,_,T,f,m);_.transmission>0?i.push(E):_.transparent===!0?s.push(E):t.push(E)}function h(p,x,_,T,f,m){let w=l(p,x,_,T,f,m);_.transmission>0?i.unshift(w):_.transparent===!0?s.unshift(w):t.unshift(w)}function y(p,x){t.length>1&&t.sort(p||pE),i.length>1&&i.sort(x||gv),s.length>1&&s.sort(x||gv)}function g(){for(let p=e,x=n.length;p<x;p++){let _=n[p];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:a,unshift:h,finish:g,sort:y}}function mE(){let n=new WeakMap;function e(i,s){let r=n.get(i),o;return r===void 0?(o=new yv,n.set(i,[o])):s>=r.length?(o=new yv,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function gE(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new me,color:new gi};break;case"SpotLight":t={position:new me,direction:new me,color:new gi,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new me,color:new gi,distance:0,decay:0};break;case"HemisphereLight":t={direction:new me,skyColor:new gi,groundColor:new gi};break;case"RectAreaLight":t={color:new gi,position:new me,halfWidth:new me,halfHeight:new me};break}return n[e.id]=t,t}}}function yE(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ni};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ni};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ni,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var xE=0;function vE(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function _E(n){let e=new gE,t=yE(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new me,r=new Jn,o=new Jn;function l(h){let y=0,g=0,p=0,x=0,_=0,T=0,f=0,m=0,w=0,E=0,M=0,A=0,S=0,d=0,b=0,N=0;h.sort(vE);for(let C=0,O=h.length;C<O;C++){let D=h[C],I=D.color,z=D.intensity,G=D.distance,B=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===tl?B=D.shadow.map.texture:B=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)y+=I.r*z,g+=I.g*z,p+=I.b*z;else if(D.isSunLight){let j=e.get(D);if(j.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let H=D.shadow,k=t.get(D);k.shadowIntensity=H.intensity,k.shadowBias=H.bias,k.shadowNormalBias=H.normalBias,k.shadowRadius=H.radius,k.shadowMapSize.copy(H.mapSize).multiply(H.getFrameExtents()),i.sunShadow[_]=k,i.sunShadowMap[_]=B;let J=H.getViewportCount();for(let V=0;V<J;V++)i.sunShadowMatrix[T+V]=H.getMatrix(V),i.sunShadowCascade[T+V]=H._cascadeData[V];T+=J,_++}i.sun[x]=j,x++}else if(D.isDirectionalLight){let j=e.get(D);if(j.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let H=D.shadow,k=t.get(D);k.shadowIntensity=H.intensity,k.shadowBias=H.bias,k.shadowNormalBias=H.normalBias,k.shadowRadius=H.radius,k.shadowMapSize=H.mapSize,i.directionalShadow[f]=k,i.directionalShadowMap[f]=B,i.directionalShadowMatrix[f]=D.shadow.matrix,A++}i.directional[f]=j,f++}else if(D.isSpotLight){let j=e.get(D);j.position.setFromMatrixPosition(D.matrixWorld),j.color.copy(I).multiplyScalar(z),j.distance=G,j.coneCos=Math.cos(D.angle),j.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),j.decay=D.decay,i.spot[w]=j;let H=D.shadow;if(D.map&&(i.spotLightMap[b]=D.map,b++,H.updateMatrices(D),D.castShadow&&N++),i.spotLightMatrix[w]=H.matrix,D.castShadow){let k=t.get(D);k.shadowIntensity=H.intensity,k.shadowBias=H.bias,k.shadowNormalBias=H.normalBias,k.shadowRadius=H.radius,k.shadowMapSize=H.mapSize,i.spotShadow[w]=k,i.spotShadowMap[w]=B,d++}w++}else if(D.isRectAreaLight){let j=e.get(D);j.color.copy(I).multiplyScalar(z),j.halfWidth.set(D.width*.5,0,0),j.halfHeight.set(0,D.height*.5,0),i.rectArea[E]=j,E++}else if(D.isPointLight){let j=e.get(D);if(j.color.copy(D.color).multiplyScalar(D.intensity),j.distance=D.distance,j.decay=D.decay,D.castShadow){let H=D.shadow,k=t.get(D);k.shadowIntensity=H.intensity,k.shadowBias=H.bias,k.shadowNormalBias=H.normalBias,k.shadowRadius=H.radius,k.shadowMapSize=H.mapSize,k.shadowCameraNear=H.camera.near,k.shadowCameraFar=H.camera.far,i.pointShadow[m]=k,i.pointShadowMap[m]=B,i.pointShadowMatrix[m]=D.shadow.matrix,S++}i.point[m]=j,m++}else if(D.isHemisphereLight){let j=e.get(D);j.skyColor.copy(D.color).multiplyScalar(z),j.groundColor.copy(D.groundColor).multiplyScalar(z),i.hemi[M]=j,M++}}E>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=tn.LTC_FLOAT_1,i.rectAreaLTC2=tn.LTC_FLOAT_2):(i.rectAreaLTC1=tn.LTC_HALF_1,i.rectAreaLTC2=tn.LTC_HALF_2)),i.ambient[0]=y,i.ambient[1]=g,i.ambient[2]=p;let R=i.hash;(R.sunLength!==x||R.directionalLength!==f||R.pointLength!==m||R.spotLength!==w||R.rectAreaLength!==E||R.hemiLength!==M||R.numSunShadows!==_||R.numDirectionalShadows!==A||R.numPointShadows!==S||R.numSpotShadows!==d||R.numSpotMaps!==b)&&(i.sun.length=x,i.directional.length=f,i.spot.length=w,i.rectArea.length=E,i.point.length=m,i.hemi.length=M,i.sunShadow.length=_,i.sunShadowMap.length=_,i.sunShadowMatrix.length=T,i.sunShadowCascade.length=T,i.directionalShadow.length=A,i.directionalShadowMap.length=A,i.directionalShadowMatrix.length=A,i.pointShadow.length=S,i.pointShadowMap.length=S,i.pointShadowMatrix.length=S,i.spotShadow.length=d,i.spotShadowMap.length=d,i.spotLightMatrix.length=d+b-N,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=N,R.sunLength=x,R.directionalLength=f,R.pointLength=m,R.spotLength=w,R.rectAreaLength=E,R.hemiLength=M,R.numSunShadows=_,R.numDirectionalShadows=A,R.numPointShadows=S,R.numSpotShadows=d,R.numSpotMaps=b,i.version=xE++)}function a(h,y){let g=0,p=0,x=0,_=0,T=0,f=0,m=y.matrixWorldInverse;for(let w=0,E=h.length;w<E;w++){let M=h[w];if(M.isSunLight){let A=i.sun[g];A.direction.setFromMatrixPosition(M.matrixWorld),A.direction.transformDirection(m),g++}else if(M.isDirectionalLight){let A=i.directional[p];A.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(m),p++}else if(M.isSpotLight){let A=i.spot[_];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(m),A.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(m),_++}else if(M.isRectAreaLight){let A=i.rectArea[T];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(m),o.identity(),r.copy(M.matrixWorld),r.premultiply(m),o.extractRotation(r),A.halfWidth.set(M.width*.5,0,0),A.halfHeight.set(0,M.height*.5,0),A.halfWidth.applyMatrix4(o),A.halfHeight.applyMatrix4(o),T++}else if(M.isPointLight){let A=i.point[x];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(m),x++}else if(M.isHemisphereLight){let A=i.hemi[f];A.direction.setFromMatrixPosition(M.matrixWorld),A.direction.transformDirection(m),f++}}}return{setup:l,setupView:a,state:i}}function xv(n){let e=new _E(n),t=[],i=[],s=[];function r(g){y.camera=g,t.length=0,i.length=0,s.length=0}function o(g){g.isLightProbeGrid?s.push(g):t.push(g)}function l(g){i.push(g)}function a(){e.setup(t),s.sort((g,p)=>g.priority-p.priority||g.id-p.id)}function h(g){e.setupView(t,g)}let y={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:y,setupLights:a,setupLightsView:h,pushLight:o,pushShadow:l}}function bE(n){let e=new WeakMap;function t(s,r=0){let o=e.get(s),l;return o===void 0?(l=new xv(n),e.set(s,[l])):r>=o.length?(l=new xv(n),o.push(l)):l=o[r],l}function i(){e=new WeakMap}return{get:t,dispose:i}}var wE=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,SE=`uniform sampler2D shadow_pass;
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
}`,ME=[new me(1,0,0),new me(-1,0,0),new me(0,1,0),new me(0,-1,0),new me(0,0,1),new me(0,0,-1)],EE=[new me(0,-1,0),new me(0,-1,0),new me(0,0,1),new me(0,0,-1),new me(0,-1,0),new me(0,-1,0)],vv=new Jn,kh=new me,Ug=new me;function TE(n,e,t){let i=new Fl,s=new ni,r=new ni,o=new Li,l=new Gd,a=new Xd,h={},y=t.maxTextureSize,g={[Qa]:Ws,[Ws]:Qa,[to]:to},p=new hs({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ni},radius:{value:4}},vertexShader:wE,fragmentShader:SE}),x=p.clone();x.defines.HORIZONTAL_PASS=1;let _=new Zi;_.setAttribute("position",new bi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let T=new mt(_,p),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Mh;let m=this.type;this.render=function(S,d,b){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||S.length===0)return;this.type===xx&&(Wn("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Mh);let N=n.getRenderTarget(),R=n.getActiveCubeFace(),C=n.getActiveMipmapLevel(),O=n.state;O.setBlending(zl),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let D=m!==this.type;D&&d.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(z=>z.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,z=S.length;I<z;I++){let G=S[I],B=G.shadow;if(B===void 0){Wn("WebGLShadowMap:",G,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);let j=B.getFrameExtents();s.multiply(j),r.copy(B.mapSize),(s.x>y||s.y>y)&&(s.x>y&&(r.x=Math.floor(y/j.x),s.x=r.x*j.x,B.mapSize.x=r.x),s.y>y&&(r.y=Math.floor(y/j.y),s.y=r.y*j.y,B.mapSize.y=r.y));let H=n.state.buffers.depth.getReversed();if(B.camera._reversedDepth=H,B.map===null||D===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===ru){if(G.isPointLight){Wn("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new Vs(s.x,s.y,{format:tl,type:_o,minFilter:ns,magFilter:ns,generateMipmaps:!1}),B.map.texture.name=G.name+".shadowMap",B.map.depthTexture=new ga(s.x,s.y,Fr),B.map.depthTexture.name=G.name+".shadowMapDepth",B.map.depthTexture.format=Fo,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=Oi,B.map.depthTexture.magFilter=Oi}else G.isPointLight?(B.map=new Oh(s.x),B.map.depthTexture=new mh(s.x,vo)):(B.map=new Vs(s.x,s.y),B.map.depthTexture=new ga(s.x,s.y,vo)),B.map.depthTexture.name=G.name+".shadowMap",B.map.depthTexture.format=Fo,this.type===Mh?(B.map.depthTexture.compareFunction=H?bg:_g,B.map.depthTexture.minFilter=ns,B.map.depthTexture.magFilter=ns):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=Oi,B.map.depthTexture.magFilter=Oi);B.camera.updateProjectionMatrix()}B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==s.x||B.map.height!==s.y)&&B.map.setSize(s.x,s.y);let k=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();G.isPointLight!==!0&&B.updateMatrices(G,b);let J=(B.camera.layers.mask&4294967294)!==0?B.camera.layers:b.layers;for(let V=0;V<k;V++){let q=B.getCamera(V);if(G.isPointLight){let X=B.camera,ce=B.matrix,fe=G.distance||X.far;fe!==X.far&&(X.far=fe,X.updateProjectionMatrix()),kh.setFromMatrixPosition(G.matrixWorld),X.position.copy(kh),Ug.copy(X.position),Ug.add(ME[V]),X.up.copy(EE[V]),X.lookAt(Ug),X.updateMatrixWorld(),ce.makeTranslation(-kh.x,-kh.y,-kh.z),vv.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),B._frustum.setFromProjectionMatrix(vv,X.coordinateSystem,X.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)n.setRenderTarget(B.map,V),n.clear();else{V===0&&(n.setRenderTarget(B.map),n.clear());let X=B.getViewport(V);o.set(r.x*X.x,r.y*X.y,r.x*X.z,r.y*X.w),O.viewport(o)}i=B.getFrustum(V),M(d,b,q,G,J,this.type)}B.isPointLightShadow!==!0&&this.type===ru&&w(B,b),B.needsUpdate=!1}m=this.type,f.needsUpdate=!1,n.setRenderTarget(N,R,C)};function w(S,d){let b=e.update(T);p.defines.VSM_SAMPLES!==S.blurSamples&&(p.defines.VSM_SAMPLES=S.blurSamples,x.defines.VSM_SAMPLES=S.blurSamples,p.needsUpdate=!0,x.needsUpdate=!0),S.mapPass===null?S.mapPass=new Vs(s.x,s.y,{format:tl,type:_o}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),p.uniforms.shadow_pass.value=S.map.depthTexture,p.uniforms.resolution.value.set(S.map.width,S.map.height),p.uniforms.radius.value=S.radius,n.setRenderTarget(S.mapPass),n.clear(),n.renderBufferDirect(d,null,b,p,T,null),x.uniforms.shadow_pass.value=S.mapPass.texture,x.uniforms.resolution.value.set(S.map.width,S.map.height),x.uniforms.radius.value=S.radius,n.setRenderTarget(S.map),n.clear(),n.renderBufferDirect(d,null,b,x,T,null)}function E(S,d,b,N){let R=null,C=b.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(C!==void 0)R=C;else if(R=b.isPointLight===!0?a:l,n.localClippingEnabled&&d.clipShadows===!0&&Array.isArray(d.clippingPlanes)&&d.clippingPlanes.length!==0||d.displacementMap&&d.displacementScale!==0||d.alphaMap&&d.alphaTest>0||d.map&&d.alphaTest>0||d.alphaToCoverage===!0){let O=R.uuid,D=d.uuid,I=h[O];I===void 0&&(I={},h[O]=I);let z=I[D];z===void 0&&(z=R.clone(),I[D]=z,d.addEventListener("dispose",A)),R=z}if(R.visible=d.visible,R.wireframe=d.wireframe,N===ru?R.side=d.shadowSide!==null?d.shadowSide:d.side:R.side=d.shadowSide!==null?d.shadowSide:g[d.side],R.alphaMap=d.alphaMap,R.alphaTest=d.alphaToCoverage===!0?.5:d.alphaTest,R.map=d.map,R.clipShadows=d.clipShadows,R.clippingPlanes=d.clippingPlanes,R.clipIntersection=d.clipIntersection,R.displacementMap=d.displacementMap,R.displacementScale=d.displacementScale,R.displacementBias=d.displacementBias,R.wireframeLinewidth=d.wireframeLinewidth,R.linewidth=d.linewidth,b.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let O=n.properties.get(R);O.light=b}return R}function M(S,d,b,N,R,C){if(S.visible===!1)return;if(S.layers.test(R)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&C===ru)&&(!S.frustumCulled||S.intersectsFrustum(i))){S.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,S.matrixWorld);let I=e.update(S),z=S.material;if(Array.isArray(z)){let G=I.groups;for(let B=0,j=G.length;B<j;B++){let H=G[B],k=z[H.materialIndex];if(k&&k.visible){let J=E(S,k,N,C);S.onBeforeShadow(n,S,d,b,I,J,H),n.renderBufferDirect(b,null,I,J,S,H),S.onAfterShadow(n,S,d,b,I,J,H)}}}else if(z.visible){let G=E(S,z,N,C);S.onBeforeShadow(n,S,d,b,I,G,null),n.renderBufferDirect(b,null,I,G,S,null),S.onAfterShadow(n,S,d,b,I,G,null)}}let D=S.children;for(let I=0,z=D.length;I<z;I++)M(D[I],d,b,N,R,C)}function A(S){S.target.removeEventListener("dispose",A);for(let b in h){let N=h[b],R=S.target.uuid;R in N&&(N[R].dispose(),delete N[R])}}}function AE(n,e){function t(){let Y=!1,Se=new Li,Le=null,Oe=new Li(0,0,0,0);return{setMask:function(Qe){Le!==Qe&&!Y&&(n.colorMask(Qe,Qe,Qe,Qe),Le=Qe)},setLocked:function(Qe){Y=Qe},setClear:function(Qe,nt,_t,Ve,Ft){Ft===!0&&(Qe*=Ve,nt*=Ve,_t*=Ve),Se.set(Qe,nt,_t,Ve),Oe.equals(Se)===!1&&(n.clearColor(Qe,nt,_t,Ve),Oe.copy(Se))},reset:function(){Y=!1,Le=null,Oe.set(-1,0,0,0)}}}function i(){let Y=!1,Se=!1,Le=null,Oe=null,Qe=null;return{setReversed:function(nt){if(Se!==nt){let _t=e.get("EXT_clip_control");nt?_t.clipControlEXT(_t.LOWER_LEFT_EXT,_t.ZERO_TO_ONE_EXT):_t.clipControlEXT(_t.LOWER_LEFT_EXT,_t.NEGATIVE_ONE_TO_ONE_EXT),Se=nt;let Ve=Qe;Qe=null,this.setClear(Ve)}},getReversed:function(){return Se},setTest:function(nt){nt?se(n.DEPTH_TEST):qe(n.DEPTH_TEST)},setMask:function(nt){Le!==nt&&!Y&&(n.depthMask(nt),Le=nt)},setFunc:function(nt){if(Se&&(nt=$x[nt]),Oe!==nt){switch(nt){case Ad:n.depthFunc(n.NEVER);break;case Rd:n.depthFunc(n.ALWAYS);break;case Cd:n.depthFunc(n.LESS);break;case Kc:n.depthFunc(n.LEQUAL);break;case Id:n.depthFunc(n.EQUAL);break;case Pd:n.depthFunc(n.GEQUAL);break;case Ld:n.depthFunc(n.GREATER);break;case Dd:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Oe=nt}},setLocked:function(nt){Y=nt},setClear:function(nt){Qe!==nt&&(Qe=nt,Se&&(nt=1-nt),n.clearDepth(nt))},reset:function(){Y=!1,Le=null,Oe=null,Qe=null,Se=!1}}}function s(){let Y=!1,Se=null,Le=null,Oe=null,Qe=null,nt=null,_t=null,Ve=null,Ft=null;return{setTest:function(gt){Y||(gt?se(n.STENCIL_TEST):qe(n.STENCIL_TEST))},setMask:function(gt){Se!==gt&&!Y&&(n.stencilMask(gt),Se=gt)},setFunc:function(gt,at,$t){(Le!==gt||Oe!==at||Qe!==$t)&&(n.stencilFunc(gt,at,$t),Le=gt,Oe=at,Qe=$t)},setOp:function(gt,at,$t){(nt!==gt||_t!==at||Ve!==$t)&&(n.stencilOp(gt,at,$t),nt=gt,_t=at,Ve=$t)},setLocked:function(gt){Y=gt},setClear:function(gt){Ft!==gt&&(n.clearStencil(gt),Ft=gt)},reset:function(){Y=!1,Se=null,Le=null,Oe=null,Qe=null,nt=null,_t=null,Ve=null,Ft=null}}}let r=new t,o=new i,l=new s,a={},h=new WeakMap,y={},g={},p={},x=new WeakMap,_=[],T=null,f=!1,m=null,w=null,E=null,M=null,A=null,S=null,d=null,b=new gi(0,0,0),N=0,R=!1,C=null,O=null,D=null,I=null,z=null,G=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,j=0,H=n.getParameter(n.VERSION);H.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(H)[1]),B=j>=1):H.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),B=j>=2);let k=null,J={},V=n.getParameter(n.SCISSOR_BOX),q=n.getParameter(n.VIEWPORT),X=new Li().fromArray(V),ce=new Li().fromArray(q);function fe(Y,Se,Le,Oe){let Qe=new Uint8Array(4),nt=n.createTexture();n.bindTexture(Y,nt),n.texParameteri(Y,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(Y,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let _t=0;_t<Le;_t++)Y===n.TEXTURE_3D||Y===n.TEXTURE_2D_ARRAY?n.texImage3D(Se,0,n.RGBA,1,1,Oe,0,n.RGBA,n.UNSIGNED_BYTE,Qe):n.texImage2D(Se+_t,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Qe);return nt}let u={};u[n.TEXTURE_2D]=fe(n.TEXTURE_2D,n.TEXTURE_2D,1),u[n.TEXTURE_CUBE_MAP]=fe(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),u[n.TEXTURE_2D_ARRAY]=fe(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),u[n.TEXTURE_3D]=fe(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),l.setClear(0),se(n.DEPTH_TEST),o.setFunc(Kc),Ce(!1),ot(Km),se(n.CULL_FACE),Xe(zl);function se(Y){y[Y]!==!0&&(n.enable(Y),y[Y]=!0)}function qe(Y){y[Y]!==!1&&(n.disable(Y),y[Y]=!1)}function Ke(Y,Se){return Y===n.FRAMEBUFFER?p[n.DRAW_FRAMEBUFFER]===Se&&p[n.READ_FRAMEBUFFER]===Se?!1:(n.bindFramebuffer(n.FRAMEBUFFER,Se),p[n.DRAW_FRAMEBUFFER]=Se,p[n.READ_FRAMEBUFFER]=Se,!0):p[Y]===Se?!1:(n.bindFramebuffer(Y,Se),p[Y]=Se,!0)}function je(Y){return Y===n.FRAMEBUFFER&&(Y=n.DRAW_FRAMEBUFFER),p[Y]||null}function Et(Y,Se){let Le=_,Oe=!1;if(Y){Le=x.get(Se),Le===void 0&&(Le=[],x.set(Se,Le));let Qe=Y.textures;if(Le.length!==Qe.length||Le[0]!==n.COLOR_ATTACHMENT0){for(let nt=0,_t=Qe.length;nt<_t;nt++)Le[nt]=n.COLOR_ATTACHMENT0+nt;Le.length=Qe.length,Oe=!0}}else Le[0]!==n.BACK&&(Le[0]=n.BACK,Oe=!0);Oe&&n.drawBuffers(Le)}function Pt(Y){return T!==Y?(n.useProgram(Y),T=Y,!0):!1}let bt={[Bl]:n.FUNC_ADD,[vx]:n.FUNC_SUBTRACT,[_x]:n.FUNC_REVERSE_SUBTRACT};bt[bx]=n.MIN,bt[wx]=n.MAX;let Rt={[Eh]:n.ZERO,[a0]:n.ONE,[l0]:n.SRC_COLOR,[tg]:n.SRC_ALPHA,[Rx]:n.SRC_ALPHA_SATURATE,[Tx]:n.DST_COLOR,[Mx]:n.DST_ALPHA,[Sx]:n.ONE_MINUS_SRC_COLOR,[ng]:n.ONE_MINUS_SRC_ALPHA,[Ax]:n.ONE_MINUS_DST_COLOR,[Ex]:n.ONE_MINUS_DST_ALPHA,[Cx]:n.CONSTANT_COLOR,[Ix]:n.ONE_MINUS_CONSTANT_COLOR,[Px]:n.CONSTANT_ALPHA,[Lx]:n.ONE_MINUS_CONSTANT_ALPHA};function Xe(Y,Se,Le,Oe,Qe,nt,_t,Ve,Ft,gt){if(Y===zl){f===!0&&(qe(n.BLEND),f=!1);return}if(f===!1&&(se(n.BLEND),f=!0),Y!==o0){if(Y!==m||gt!==R){if((w!==Bl||A!==Bl)&&(n.blendEquation(n.FUNC_ADD),w=Bl,A=Bl),gt)switch(Y){case ou:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case jm:n.blendFunc(n.ONE,n.ONE);break;case Qm:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case eg:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:zn("WebGLState: Invalid blending: ",Y);break}else switch(Y){case ou:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case jm:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Qm:zn("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case eg:zn("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:zn("WebGLState: Invalid blending: ",Y);break}E=null,M=null,S=null,d=null,b.set(0,0,0),N=0,m=Y,R=gt}return}Qe=Qe||Se,nt=nt||Le,_t=_t||Oe,(Se!==w||Qe!==A)&&(n.blendEquationSeparate(bt[Se],bt[Qe]),w=Se,A=Qe),(Le!==E||Oe!==M||nt!==S||_t!==d)&&(n.blendFuncSeparate(Rt[Le],Rt[Oe],Rt[nt],Rt[_t]),E=Le,M=Oe,S=nt,d=_t),(Ve.equals(b)===!1||Ft!==N)&&(n.blendColor(Ve.r,Ve.g,Ve.b,Ft),b.copy(Ve),N=Ft),m=Y,R=!1}function we(Y,Se){Y.side===to?qe(n.CULL_FACE):se(n.CULL_FACE);let Le=Y.side===Ws;Se&&(Le=!Le),Ce(Le),Y.blending===ou&&Y.transparent===!1?Xe(zl):Xe(Y.blending,Y.blendEquation,Y.blendSrc,Y.blendDst,Y.blendEquationAlpha,Y.blendSrcAlpha,Y.blendDstAlpha,Y.blendColor,Y.blendAlpha,Y.premultipliedAlpha),o.setFunc(Y.depthFunc),o.setTest(Y.depthTest),o.setMask(Y.depthWrite),r.setMask(Y.colorWrite);let Oe=Y.stencilWrite;l.setTest(Oe),Oe&&(l.setMask(Y.stencilWriteMask),l.setFunc(Y.stencilFunc,Y.stencilRef,Y.stencilFuncMask),l.setOp(Y.stencilFail,Y.stencilZFail,Y.stencilZPass)),Re(Y.polygonOffset,Y.polygonOffsetFactor,Y.polygonOffsetUnits),Y.alphaToCoverage===!0?se(n.SAMPLE_ALPHA_TO_COVERAGE):qe(n.SAMPLE_ALPHA_TO_COVERAGE)}function Ce(Y){C!==Y&&(Y?n.frontFace(n.CW):n.frontFace(n.CCW),C=Y)}function ot(Y){Y!==gx?(se(n.CULL_FACE),Y!==O&&(Y===Km?n.cullFace(n.BACK):Y===yx?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):qe(n.CULL_FACE),O=Y}function Ne(Y){Y!==D&&(B&&n.lineWidth(Y),D=Y)}function Re(Y,Se,Le){Y?(se(n.POLYGON_OFFSET_FILL),(I!==Se||z!==Le)&&(I=Se,z=Le,o.getReversed()&&(Se=-Se,Le=-Le),n.polygonOffset(Se,Le))):qe(n.POLYGON_OFFSET_FILL)}function Ue(Y){Y?se(n.SCISSOR_TEST):qe(n.SCISSOR_TEST)}function rt(Y){Y===void 0&&(Y=n.TEXTURE0+G-1),k!==Y&&(n.activeTexture(Y),k=Y)}function ne(Y,Se,Le){Le===void 0&&(k===null?Le=n.TEXTURE0+G-1:Le=k);let Oe=J[Le];Oe===void 0&&(Oe={type:void 0,texture:void 0},J[Le]=Oe),(Oe.type!==Y||Oe.texture!==Se)&&(k!==Le&&(n.activeTexture(Le),k=Le),n.bindTexture(Y,Se||u[Y]),Oe.type=Y,Oe.texture=Se)}function Ot(){let Y=J[k];Y!==void 0&&Y.type!==void 0&&(n.bindTexture(Y.type,null),Y.type=void 0,Y.texture=void 0)}function qt(){try{n.compressedTexImage2D(...arguments)}catch(Y){zn("WebGLState:",Y)}}function nn(){try{n.compressedTexImage3D(...arguments)}catch(Y){zn("WebGLState:",Y)}}function Ye(){try{n.texSubImage2D(...arguments)}catch(Y){zn("WebGLState:",Y)}}function He(){try{n.texSubImage3D(...arguments)}catch(Y){zn("WebGLState:",Y)}}function Ee(){try{n.compressedTexSubImage2D(...arguments)}catch(Y){zn("WebGLState:",Y)}}function c(){try{n.compressedTexSubImage3D(...arguments)}catch(Y){zn("WebGLState:",Y)}}function U(){try{n.texStorage2D(...arguments)}catch(Y){zn("WebGLState:",Y)}}function P(){try{n.texStorage3D(...arguments)}catch(Y){zn("WebGLState:",Y)}}function L(){try{n.texImage2D(...arguments)}catch(Y){zn("WebGLState:",Y)}}function te(){try{n.texImage3D(...arguments)}catch(Y){zn("WebGLState:",Y)}}function ae(Y){return g[Y]!==void 0?g[Y]:n.getParameter(Y)}function pe(Y,Se){g[Y]!==Se&&(n.pixelStorei(Y,Se),g[Y]=Se)}function re(Y){X.equals(Y)===!1&&(n.scissor(Y.x,Y.y,Y.z,Y.w),X.copy(Y))}function Z(Y){ce.equals(Y)===!1&&(n.viewport(Y.x,Y.y,Y.z,Y.w),ce.copy(Y))}function ue(Y,Se){let Le=h.get(Se);Le===void 0&&(Le=new WeakMap,h.set(Se,Le));let Oe=Le.get(Y);Oe===void 0&&(Oe=n.getUniformBlockIndex(Se,Y.name),n.uniformBlockBinding(Se,Oe,Oe),Le.set(Y,Oe))}function ee(Y,Se,Le){let Qe=h.get(Se).get(Y);a[Qe]!==Le&&(n.bindBufferBase(n.UNIFORM_BUFFER,Qe,Le),a[Qe]=Le)}function ze(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),y={},g={},k=null,J={},p={},a={},x=new WeakMap,_=[],T=null,f=!1,m=null,w=null,E=null,M=null,A=null,S=null,d=null,b=new gi(0,0,0),N=0,R=!1,C=null,O=null,D=null,I=null,z=null,X.set(0,0,n.canvas.width,n.canvas.height),ce.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),l.reset()}return{buffers:{color:r,depth:o,stencil:l},enable:se,disable:qe,bindFramebuffer:Ke,getBoundFramebuffer:je,drawBuffers:Et,useProgram:Pt,setBlending:Xe,setMaterial:we,setFlipSided:Ce,setCullFace:ot,setLineWidth:Ne,setPolygonOffset:Re,setScissorTest:Ue,activeTexture:rt,bindTexture:ne,unbindTexture:Ot,compressedTexImage2D:qt,compressedTexImage3D:nn,texImage2D:L,texImage3D:te,pixelStorei:pe,getParameter:ae,updateUBOMapping:ue,uniformBlockBinding:ee,texStorage2D:U,texStorage3D:P,texSubImage2D:Ye,texSubImage3D:He,compressedTexSubImage2D:Ee,compressedTexSubImage3D:c,scissor:re,viewport:Z,reset:ze}}function RE(n,e,t,i,s,r,o){let l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,a=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new ni,y=new WeakMap,g=new Set,p,x=new WeakMap,_=new Set,T=new FinalizationRegistry(U=>_.delete(U)),f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(U,P){return f?new OffscreenCanvas(U,P):jc("canvas")}function w(U,P,L){let te=1,ae=c(U);if((ae.width>L||ae.height>L)&&(te=L/Math.max(ae.width,ae.height)),te<1)if(typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&U instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&U instanceof ImageBitmap||typeof VideoFrame<"u"&&U instanceof VideoFrame){let pe=Math.floor(te*ae.width),re=Math.floor(te*ae.height);p===void 0&&(p=m(pe,re));let Z=P?m(pe,re):p;return Z.width=pe,Z.height=re,Z.getContext("2d").drawImage(U,0,0,pe,re),Wn("WebGLRenderer: Texture has been resized from ("+ae.width+"x"+ae.height+") to ("+pe+"x"+re+")."),Z}else return"data"in U&&Wn("WebGLRenderer: Image in DataTexture is too big ("+ae.width+"x"+ae.height+")."),U;return U}function E(U){return U.type===Fr&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:U.generateMipmaps}function M(U){n.generateMipmap(U)}function A(U){return U.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:U.isWebGL3DRenderTarget?n.TEXTURE_3D:U.isWebGLArrayRenderTarget||U.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function S(U,P,L,te,ae,pe=!1){if(U!==null){if(n[U]!==void 0)return n[U];Wn("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+U+"'")}let re;te&&(re=e.get("EXT_texture_norm16"),re||Wn("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Z=P;if(P===n.RED&&(L===n.FLOAT&&(Z=n.R32F),L===n.HALF_FLOAT&&(Z=n.R16F),L===n.UNSIGNED_BYTE&&(Z=n.R8),L===n.UNSIGNED_SHORT&&re&&(Z=re.R16_EXT),L===n.SHORT&&re&&(Z=re.R16_SNORM_EXT)),P===n.RED_INTEGER&&(L===n.UNSIGNED_BYTE&&(Z=n.R8UI),L===n.UNSIGNED_SHORT&&(Z=n.R16UI),L===n.UNSIGNED_INT&&(Z=n.R32UI),L===n.BYTE&&(Z=n.R8I),L===n.SHORT&&(Z=n.R16I),L===n.INT&&(Z=n.R32I)),P===n.RG&&(L===n.FLOAT&&(Z=n.RG32F),L===n.HALF_FLOAT&&(Z=n.RG16F),L===n.UNSIGNED_BYTE&&(Z=n.RG8),L===n.UNSIGNED_SHORT&&re&&(Z=re.RG16_EXT),L===n.SHORT&&re&&(Z=re.RG16_SNORM_EXT)),P===n.RG_INTEGER&&(L===n.UNSIGNED_BYTE&&(Z=n.RG8UI),L===n.UNSIGNED_SHORT&&(Z=n.RG16UI),L===n.UNSIGNED_INT&&(Z=n.RG32UI),L===n.BYTE&&(Z=n.RG8I),L===n.SHORT&&(Z=n.RG16I),L===n.INT&&(Z=n.RG32I)),P===n.RGB_INTEGER&&(L===n.UNSIGNED_BYTE&&(Z=n.RGB8UI),L===n.UNSIGNED_SHORT&&(Z=n.RGB16UI),L===n.UNSIGNED_INT&&(Z=n.RGB32UI),L===n.BYTE&&(Z=n.RGB8I),L===n.SHORT&&(Z=n.RGB16I),L===n.INT&&(Z=n.RGB32I)),P===n.RGBA_INTEGER&&(L===n.UNSIGNED_BYTE&&(Z=n.RGBA8UI),L===n.UNSIGNED_SHORT&&(Z=n.RGBA16UI),L===n.UNSIGNED_INT&&(Z=n.RGBA32UI),L===n.BYTE&&(Z=n.RGBA8I),L===n.SHORT&&(Z=n.RGBA16I),L===n.INT&&(Z=n.RGBA32I)),P===n.RGB&&(L===n.UNSIGNED_SHORT&&re&&(Z=re.RGB16_EXT),L===n.SHORT&&re&&(Z=re.RGB16_SNORM_EXT),L===n.UNSIGNED_INT_5_9_9_9_REV&&(Z=n.RGB9_E5),L===n.UNSIGNED_INT_10F_11F_11F_REV&&(Z=n.R11F_G11F_B10F)),P===n.RGBA){let ue=pe?ah:ui.getTransfer(ae);L===n.FLOAT&&(Z=n.RGBA32F),L===n.HALF_FLOAT&&(Z=n.RGBA16F),L===n.UNSIGNED_BYTE&&(Z=ue===ki?n.SRGB8_ALPHA8:n.RGBA8),L===n.UNSIGNED_SHORT&&re&&(Z=re.RGBA16_EXT),L===n.SHORT&&re&&(Z=re.RGBA16_SNORM_EXT),L===n.UNSIGNED_SHORT_4_4_4_4&&(Z=n.RGBA4),L===n.UNSIGNED_SHORT_5_5_5_1&&(Z=n.RGB5_A1)}return(Z===n.R16F||Z===n.R32F||Z===n.RG16F||Z===n.RG32F||Z===n.RGBA16F||Z===n.RGBA32F)&&e.get("EXT_color_buffer_float"),Z}function d(U,P){let L;return U?P===null||P===vo||P===Hl?L=n.DEPTH24_STENCIL8:P===Fr?L=n.DEPTH32F_STENCIL8:P===au&&(L=n.DEPTH24_STENCIL8,Wn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):P===null||P===vo||P===Hl?L=n.DEPTH_COMPONENT24:P===Fr?L=n.DEPTH_COMPONENT32F:P===au&&(L=n.DEPTH_COMPONENT16),L}function b(U,P){return E(U)===!0||U.isFramebufferTexture&&U.minFilter!==Oi&&U.minFilter!==ns?Math.log2(Math.max(P.width,P.height))+1:U.mipmaps.length>0?U.mipmaps.length:U.isCompressedTexture&&Array.isArray(U.image)?P.mipmaps.length:1}function N(U){let P=new WeakRef(U);i.get(U).__ref=P,_.add(P),T.register(U,P,P)}function R(U){let P=i.get(U).__ref;P!==void 0&&(_.delete(P),T.unregister(P))}function C(U){D(U.target)}function O(U){I(U.target)}function D(U){U.removeEventListener("dispose",C),R(U),G(U),U.isVideoTexture&&y.delete(U),U.isHTMLTexture&&g.delete(U)}function I(U){U.removeEventListener("dispose",O),R(U),j(U)}function z(){for(let U of _){let P=U.deref();P!==void 0&&(P.isRenderTarget===!0?I(P):D(P))}_.clear(),g.clear()}function G(U){let P=i.get(U);if(P.__webglInit===void 0)return;let L=U.source,te=x.get(L);if(te){let ae=te[P.__cacheKey];ae.usedTimes--,ae.usedTimes===0&&B(U),Object.keys(te).length===0&&x.delete(L)}i.remove(U)}function B(U){let P=i.get(U);n.deleteTexture(P.__webglTexture);let L=U.source,te=x.get(L);delete te[P.__cacheKey],o.memory.textures--}function j(U){let P=i.get(U);P.__depthDisposeCallback&&P.__depthDisposeCallback();let L=U.depthTexture;if(L&&L.renderTarget===U&&D(L),U.isWebGLCubeRenderTarget)for(let ae=0;ae<6;ae++){if(Array.isArray(P.__webglFramebuffer[ae]))for(let pe=0;pe<P.__webglFramebuffer[ae].length;pe++)n.deleteFramebuffer(P.__webglFramebuffer[ae][pe]);else n.deleteFramebuffer(P.__webglFramebuffer[ae]);P.__webglDepthbuffer&&n.deleteRenderbuffer(P.__webglDepthbuffer[ae])}else{if(Array.isArray(P.__webglFramebuffer))for(let ae=0;ae<P.__webglFramebuffer.length;ae++)n.deleteFramebuffer(P.__webglFramebuffer[ae]);else n.deleteFramebuffer(P.__webglFramebuffer);if(P.__webglDepthbuffer&&n.deleteRenderbuffer(P.__webglDepthbuffer),P.__webglMultisampledFramebuffer&&n.deleteFramebuffer(P.__webglMultisampledFramebuffer),P.__webglColorRenderbuffer)for(let ae=0;ae<P.__webglColorRenderbuffer.length;ae++)P.__webglColorRenderbuffer[ae]&&n.deleteRenderbuffer(P.__webglColorRenderbuffer[ae]);P.__webglDepthRenderbuffer&&n.deleteRenderbuffer(P.__webglDepthRenderbuffer)}let te=U.textures;for(let ae=0,pe=te.length;ae<pe;ae++){let re=i.get(te[ae]);re.__webglTexture&&(n.deleteTexture(re.__webglTexture),o.memory.textures--),i.remove(te[ae])}i.remove(U)}let H=0;function k(){H=0}function J(){return H}function V(U){H=U}function q(){let U=H;return U>=s.maxTextures&&Wn("WebGLTextures: Trying to use "+(U+1)+" texture units while this GPU supports only "+s.maxTextures),H+=1,U}function X(U){let P=[];return P.push(U.wrapS),P.push(U.wrapT),P.push(U.wrapR||0),P.push(U.magFilter),P.push(U.minFilter),P.push(U.anisotropy),P.push(U.internalFormat),P.push(U.format),P.push(U.type),P.push(U.generateMipmaps),P.push(U.mipmapsAutoUpdate),P.push(U.premultiplyAlpha),P.push(U.flipY),P.push(U.unpackAlignment),P.push(U.colorSpace),P.join()}function ce(U,P){let L=i.get(U);if(U.isVideoTexture&&He(U),U.isRenderTargetTexture===!1&&U.isExternalTexture!==!0&&U.version>0&&L.__version!==U.version){let te=U.image;if(te===null)Wn("WebGLRenderer: Texture marked for update but no image data found.");else if(te.complete===!1)Wn("WebGLRenderer: Texture marked for update but image is incomplete");else{Xe(L,U,P);return}}else U.isExternalTexture&&(L.__webglTexture=U.sourceTexture?U.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,L.__webglTexture,n.TEXTURE0+P)}function fe(U,P){let L=i.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&L.__version!==U.version){Xe(L,U,P);return}else U.isExternalTexture&&(L.__webglTexture=U.sourceTexture?U.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,L.__webglTexture,n.TEXTURE0+P)}function u(U,P){let L=i.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&L.__version!==U.version){Xe(L,U,P);return}t.bindTexture(n.TEXTURE_3D,L.__webglTexture,n.TEXTURE0+P)}function se(U,P){let L=i.get(U);if(U.version>0&&L.__version!==U.version){we(L,U,P);return}t.bindTexture(n.TEXTURE_CUBE_MAP,L.__webglTexture,n.TEXTURE0+P)}let qe={[$a]:n.REPEAT,[Uo]:n.CLAMP_TO_EDGE,[Nd]:n.MIRRORED_REPEAT},Ke={[Oi]:n.NEAREST,[c0]:n.NEAREST_MIPMAP_NEAREST,[fg]:n.NEAREST_MIPMAP_LINEAR,[ns]:n.LINEAR,[kx]:n.LINEAR_MIPMAP_NEAREST,[no]:n.LINEAR_MIPMAP_LINEAR},je={[zx]:n.NEVER,[wg]:n.ALWAYS,[Bx]:n.LESS,[_g]:n.LEQUAL,[Hx]:n.EQUAL,[bg]:n.GEQUAL,[Vx]:n.GREATER,[Wx]:n.NOTEQUAL};function Et(U,P){let L=P.magFilter,te=P.minFilter;if(P.type===Fr&&P.format!==Fo&&P.format!==Ho&&e.has("OES_texture_float_linear")===!1&&((L!==Oi||te!==Oi&&te!==c0)&&Oo("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),L=Oi,te=te!==Oi&&te!==ns&&P.mipmaps.length>0?c0:Oi),n.texParameteri(U,n.TEXTURE_WRAP_S,qe[P.wrapS]),n.texParameteri(U,n.TEXTURE_WRAP_T,qe[P.wrapT]),(U===n.TEXTURE_3D||U===n.TEXTURE_2D_ARRAY)&&n.texParameteri(U,n.TEXTURE_WRAP_R,qe[P.wrapR]),n.texParameteri(U,n.TEXTURE_MAG_FILTER,Ke[L]),n.texParameteri(U,n.TEXTURE_MIN_FILTER,Ke[te]),P.compareFunction&&(n.texParameteri(U,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(U,n.TEXTURE_COMPARE_FUNC,je[P.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(P.magFilter===Oi||P.minFilter!==fg&&P.minFilter!==no||P.type===Fr&&e.has("OES_texture_float_linear")===!1)return;if(P.anisotropy>1||i.get(P).__currentAnisotropy){let ae=e.get("EXT_texture_filter_anisotropic");n.texParameterf(U,ae.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(P.anisotropy,s.getMaxAnisotropy())),i.get(P).__currentAnisotropy=P.anisotropy}}}function Pt(U,P){let L=!1;U.__webglInit===void 0&&(U.__webglInit=!0,P.addEventListener("dispose",C),N(P));let te=P.source,ae=x.get(te);ae===void 0&&(ae={},x.set(te,ae));let pe=X(P);if(pe!==U.__cacheKey){ae[pe]===void 0&&(ae[pe]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,L=!0),ae[pe].usedTimes++;let re=ae[U.__cacheKey];re!==void 0&&(ae[U.__cacheKey].usedTimes--,re.usedTimes===0&&B(P)),U.__cacheKey=pe,U.__webglTexture=ae[pe].texture}return L}function bt(U,P,L){return Math.floor(Math.floor(U/L)/P)}function Rt(U,P,L,te){let pe=U.updateRanges;if(pe.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,P.width,P.height,L,te,P.data);else{pe.sort((ze,Y)=>ze.start-Y.start);let re=0;for(let ze=1;ze<pe.length;ze++){let Y=pe[re],Se=pe[ze],Le=Y.start+Y.count,Oe=bt(Se.start,P.width,4),Qe=bt(Y.start,P.width,4);Se.start<=Le+1&&Oe===Qe&&bt(Se.start+Se.count-1,P.width,4)===Oe?Y.count=Math.max(Y.count,Se.start+Se.count-Y.start):(++re,pe[re]=Se)}pe.length=re+1;let Z=t.getParameter(n.UNPACK_ROW_LENGTH),ue=t.getParameter(n.UNPACK_SKIP_PIXELS),ee=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,P.width);for(let ze=0,Y=pe.length;ze<Y;ze++){let Se=pe[ze],Le=Math.floor(Se.start/4),Oe=Math.ceil(Se.count/4),Qe=Le%P.width,nt=Math.floor(Le/P.width),_t=Oe,Ve=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,Qe),t.pixelStorei(n.UNPACK_SKIP_ROWS,nt),t.texSubImage2D(n.TEXTURE_2D,0,Qe,nt,_t,Ve,L,te,P.data)}U.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,Z),t.pixelStorei(n.UNPACK_SKIP_PIXELS,ue),t.pixelStorei(n.UNPACK_SKIP_ROWS,ee)}}function Xe(U,P,L){let te=n.TEXTURE_2D;(P.isDataArrayTexture||P.isCompressedArrayTexture)&&(te=n.TEXTURE_2D_ARRAY),P.isData3DTexture&&(te=n.TEXTURE_3D);let ae=Pt(U,P),pe=P.source;t.bindTexture(te,U.__webglTexture,n.TEXTURE0+L);let re=i.get(pe);if(pe.version!==re.__version||ae===!0){if(t.activeTexture(n.TEXTURE0+L),(typeof ImageBitmap<"u"&&P.image instanceof ImageBitmap)===!1){let Ve=ui.getPrimaries(ui.workingColorSpace),Ft=P.colorSpace===xa?null:ui.getPrimaries(P.colorSpace),gt=P.colorSpace===xa||Ve===Ft?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,P.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,gt)}t.pixelStorei(n.UNPACK_ALIGNMENT,P.unpackAlignment);let ue=w(P.image,!1,s.maxTextureSize);ue=Ee(P,ue);let ee=r.convert(P.format,P.colorSpace),ze=r.convert(P.type),Y=S(P.internalFormat,ee,ze,P.normalized,P.colorSpace,P.isVideoTexture);Et(te,P);let Se,Le=P.mipmaps,Oe=P.isVideoTexture!==!0,Qe=re.__version===void 0||ae===!0,nt=pe.dataReady,_t=b(P,ue);if(P.isDepthTexture)Y=d(P.format===Ho,P.type),Qe&&(Oe?t.texStorage2D(n.TEXTURE_2D,1,Y,ue.width,ue.height):t.texImage2D(n.TEXTURE_2D,0,Y,ue.width,ue.height,0,ee,ze,null));else if(P.isDataTexture)if(Le.length>0){Oe&&Qe&&t.texStorage2D(n.TEXTURE_2D,_t,Y,Le[0].width,Le[0].height);for(let Ve=0,Ft=Le.length;Ve<Ft;Ve++)Se=Le[Ve],Oe?nt&&t.texSubImage2D(n.TEXTURE_2D,Ve,0,0,Se.width,Se.height,ee,ze,Se.data):t.texImage2D(n.TEXTURE_2D,Ve,Y,Se.width,Se.height,0,ee,ze,Se.data);P.generateMipmaps=!1}else Oe?(Qe&&t.texStorage2D(n.TEXTURE_2D,_t,Y,ue.width,ue.height),nt&&Rt(P,ue,ee,ze)):t.texImage2D(n.TEXTURE_2D,0,Y,ue.width,ue.height,0,ee,ze,ue.data);else if(P.isCompressedTexture)if(P.isCompressedArrayTexture){Oe&&Qe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,_t,Y,Le[0].width,Le[0].height,ue.depth);for(let Ve=0,Ft=Le.length;Ve<Ft;Ve++)if(Se=Le[Ve],P.format!==hr)if(ee!==null)if(Oe){if(nt)if(P.layerUpdates.size>0){let gt=Cg(Se.width,Se.height,P.format,P.type);for(let at of P.layerUpdates){let $t=Se.data.subarray(at*gt/Se.data.BYTES_PER_ELEMENT,(at+1)*gt/Se.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Ve,0,0,at,Se.width,Se.height,1,ee,$t)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Ve,0,0,0,Se.width,Se.height,ue.depth,ee,Se.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Ve,Y,Se.width,Se.height,ue.depth,0,Se.data,0,0);else Wn("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Oe?nt&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,Ve,0,0,0,Se.width,Se.height,ue.depth,ee,ze,Se.data):t.texImage3D(n.TEXTURE_2D_ARRAY,Ve,Y,Se.width,Se.height,ue.depth,0,ee,ze,Se.data);P.layerUpdates.size>0&&P.clearLayerUpdates()}else{Oe&&Qe&&t.texStorage2D(n.TEXTURE_2D,_t,Y,Le[0].width,Le[0].height);for(let Ve=0,Ft=Le.length;Ve<Ft;Ve++)Se=Le[Ve],P.format!==hr?ee!==null?Oe?nt&&t.compressedTexSubImage2D(n.TEXTURE_2D,Ve,0,0,Se.width,Se.height,ee,Se.data):t.compressedTexImage2D(n.TEXTURE_2D,Ve,Y,Se.width,Se.height,0,Se.data):Wn("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Oe?nt&&t.texSubImage2D(n.TEXTURE_2D,Ve,0,0,Se.width,Se.height,ee,ze,Se.data):t.texImage2D(n.TEXTURE_2D,Ve,Y,Se.width,Se.height,0,ee,ze,Se.data)}else if(P.isDataArrayTexture)if(Oe){if(Qe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,_t,Y,ue.width,ue.height,ue.depth),nt)if(P.layerUpdates.size>0){let Ve=Cg(ue.width,ue.height,P.format,P.type);for(let Ft of P.layerUpdates){let gt=ue.data.subarray(Ft*Ve/ue.data.BYTES_PER_ELEMENT,(Ft+1)*Ve/ue.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Ft,ue.width,ue.height,1,ee,ze,gt)}P.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ue.width,ue.height,ue.depth,ee,ze,ue.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Y,ue.width,ue.height,ue.depth,0,ee,ze,ue.data);else if(P.isData3DTexture)Oe?(Qe&&t.texStorage3D(n.TEXTURE_3D,_t,Y,ue.width,ue.height,ue.depth),nt&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ue.width,ue.height,ue.depth,ee,ze,ue.data)):t.texImage3D(n.TEXTURE_3D,0,Y,ue.width,ue.height,ue.depth,0,ee,ze,ue.data);else if(P.isFramebufferTexture){if(Qe)if(Oe)t.texStorage2D(n.TEXTURE_2D,_t,Y,ue.width,ue.height);else{let Ve=ue.width,Ft=ue.height;for(let gt=0;gt<_t;gt++)t.texImage2D(n.TEXTURE_2D,gt,Y,Ve,Ft,0,ee,ze,null),Ve>>=1,Ft>>=1}}else if(P.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let Ve=n.canvas;if(Ve.getAttribute("content")!=="drawable"&&Ve.setAttribute("content","drawable"),ue.hasAttribute("drawable")||ue.setAttribute("drawable",""),ue.parentNode!==Ve){Ve.appendChild(ue),g.add(P),Ve.onpaint=$t=>{let En=$t.changedElements;for(let qn of g)En.includes(qn.image)&&(qn.needsUpdate=!0)},Ve.requestPaint();return}let Ft;try{Ft=Ve.getElementImageDefaultSize(ue)}catch($t){if($t.name!=="InvalidStateError")throw $t;Ve.requestPaint();return}let gt=Math.ceil(Ft.width),at=Math.ceil(Ft.height);if(gt===0||at===0)return;(Qe||U.__width!==gt||U.__height!==at)&&(t.texImage2D(n.TEXTURE_2D,0,n.RGBA8,gt,at,0,n.RGBA,n.UNSIGNED_BYTE,null),U.__width=gt,U.__height=at),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,ue,{width:gt,height:at}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(Le.length>0){if(Oe&&Qe){let Ve=c(Le[0]);t.texStorage2D(n.TEXTURE_2D,_t,Y,Ve.width,Ve.height)}for(let Ve=0,Ft=Le.length;Ve<Ft;Ve++)Se=Le[Ve],Oe?nt&&t.texSubImage2D(n.TEXTURE_2D,Ve,0,0,ee,ze,Se):t.texImage2D(n.TEXTURE_2D,Ve,Y,ee,ze,Se);P.generateMipmaps=!1}else if(Oe){if(Qe){let Ve=c(ue);t.texStorage2D(n.TEXTURE_2D,_t,Y,Ve.width,Ve.height)}nt&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ee,ze,ue)}else t.texImage2D(n.TEXTURE_2D,0,Y,ee,ze,ue);E(P)&&P.mipmapsAutoUpdate===!0&&M(te),re.__version=pe.version,P.onUpdate&&P.onUpdate(P)}U.__version=P.version}function we(U,P,L){if(P.image.length!==6)return;let te=Pt(U,P),ae=P.source;t.bindTexture(n.TEXTURE_CUBE_MAP,U.__webglTexture,n.TEXTURE0+L);let pe=i.get(ae);if(ae.version!==pe.__version||te===!0){t.activeTexture(n.TEXTURE0+L);let re=ui.getPrimaries(ui.workingColorSpace),Z=P.colorSpace===xa?null:ui.getPrimaries(P.colorSpace),ue=P.colorSpace===xa||re===Z?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,P.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,P.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ue);let ee=P.isCompressedTexture||P.image[0].isCompressedTexture,ze=P.image[0]&&P.image[0].isDataTexture,Y=[];for(let at=0;at<6;at++)!ee&&!ze?Y[at]=w(P.image[at],!0,s.maxCubemapSize):Y[at]=ze?P.image[at].image:P.image[at],Y[at]=Ee(P,Y[at]);let Se=Y[0],Le=r.convert(P.format,P.colorSpace),Oe=r.convert(P.type),Qe=S(P.internalFormat,Le,Oe,P.normalized,P.colorSpace),nt=P.isVideoTexture!==!0,_t=pe.__version===void 0||te===!0,Ve=ae.dataReady,Ft=b(P,Se);Et(n.TEXTURE_CUBE_MAP,P);let gt;if(P.isDepthTexture){if(Qe=d(P.format===Ho,P.type),_t)if(nt)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,Qe,Se.width,Se.height);else for(let at=0;at<6;at++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,Qe,Se.width,Se.height,0,Le,Oe,null)}else if(ee){nt&&_t&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Ft,Qe,Se.width,Se.height);for(let at=0;at<6;at++){gt=Y[at].mipmaps;for(let $t=0;$t<gt.length;$t++){let En=gt[$t];P.format!==hr?Le!==null?nt?Ve&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,$t,0,0,En.width,En.height,Le,En.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,$t,Qe,En.width,En.height,0,En.data):Wn("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):nt?Ve&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,$t,0,0,En.width,En.height,Le,Oe,En.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,$t,Qe,En.width,En.height,0,Le,Oe,En.data)}}}else{if(gt=P.mipmaps,nt&&_t){gt.length>0&&Ft++;let at=c(Y[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Ft,Qe,at.width,at.height)}for(let at=0;at<6;at++)if(ze){nt?Ve&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,0,0,Y[at].width,Y[at].height,Le,Oe,Y[at].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,Qe,Y[at].width,Y[at].height,0,Le,Oe,Y[at].data);for(let $t=0;$t<gt.length;$t++){let qn=gt[$t].image[at].image;nt?Ve&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,$t+1,0,0,qn.width,qn.height,Le,Oe,qn.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,$t+1,Qe,qn.width,qn.height,0,Le,Oe,qn.data)}}else{nt?Ve&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,0,0,Le,Oe,Y[at]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,Qe,Le,Oe,Y[at]);for(let $t=0;$t<gt.length;$t++){let En=gt[$t];nt?Ve&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,$t+1,0,0,Le,Oe,En.image[at]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,$t+1,Qe,Le,Oe,En.image[at])}}}E(P)&&P.mipmapsAutoUpdate===!0&&M(n.TEXTURE_CUBE_MAP),pe.__version=ae.version,P.onUpdate&&P.onUpdate(P)}U.__version=P.version}function Ce(U,P,L,te,ae,pe){let re=r.convert(L.format,L.colorSpace),Z=r.convert(L.type),ue=S(L.internalFormat,re,Z,L.normalized,L.colorSpace),ee=i.get(P),ze=i.get(L);if(ze.__renderTarget=P,!ee.__hasExternalTextures){let Y=Math.max(1,P.width>>pe),Se=Math.max(1,P.height>>pe);ae===n.TEXTURE_3D||ae===n.TEXTURE_2D_ARRAY?t.texImage3D(ae,pe,ue,Y,Se,P.depth,0,re,Z,null):t.texImage2D(ae,pe,ue,Y,Se,0,re,Z,null)}t.bindFramebuffer(n.FRAMEBUFFER,U),Ye(P)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,te,ae,ze.__webglTexture,0,nn(P)):(ae===n.TEXTURE_2D||ae>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ae<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,te,ae,ze.__webglTexture,pe),t.bindFramebuffer(n.FRAMEBUFFER,null)}function ot(U,P,L){if(n.bindRenderbuffer(n.RENDERBUFFER,U),P.depthBuffer){let te=P.depthTexture,ae=te&&te.isDepthTexture?te.type:null,pe=d(P.stencilBuffer,ae),re=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Ye(P)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,nn(P),pe,P.width,P.height):L?n.renderbufferStorageMultisample(n.RENDERBUFFER,nn(P),pe,P.width,P.height):n.renderbufferStorage(n.RENDERBUFFER,pe,P.width,P.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,re,n.RENDERBUFFER,U)}else{let te=P.textures;for(let ae=0;ae<te.length;ae++){let pe=te[ae],re=r.convert(pe.format,pe.colorSpace),Z=r.convert(pe.type),ue=S(pe.internalFormat,re,Z,pe.normalized,pe.colorSpace);Ye(P)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,nn(P),ue,P.width,P.height):L?n.renderbufferStorageMultisample(n.RENDERBUFFER,nn(P),ue,P.width,P.height):n.renderbufferStorage(n.RENDERBUFFER,ue,P.width,P.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ne(U,P,L){let te=P.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,U),!(P.depthTexture&&P.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ae=i.get(P.depthTexture);ae.__renderTarget=P;let pe=te?P.depthTexture.image[0]:P.depthTexture.image;(!ae.__webglTexture||pe.width!==P.width||pe.height!==P.height)&&(pe.width=P.width,pe.height=P.height,P.depthTexture.needsUpdate=!0),te?se(P.depthTexture,0):ce(P.depthTexture,0);let re=ae.__webglTexture,Z=nn(P),ue=te?n.TEXTURE_CUBE_MAP_POSITIVE_X+L:n.TEXTURE_2D,ee=P.depthTexture.format===Ho?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(P.depthTexture.format===Fo)Ye(P)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ee,ue,re,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,ee,ue,re,0);else if(P.depthTexture.format===Ho)Ye(P)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ee,ue,re,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,ee,ue,re,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Re(U){let P=i.get(U),L=U.isWebGLCubeRenderTarget===!0;if(P.__boundDepthTexture!==U.depthTexture){let te=U.depthTexture;if(P.__depthDisposeCallback&&P.__depthDisposeCallback(),te){let ae=()=>{delete P.__boundDepthTexture,delete P.__depthDisposeCallback,te.removeEventListener("dispose",ae)};te.addEventListener("dispose",ae),P.__depthDisposeCallback=ae}P.__boundDepthTexture=te}if(U.depthTexture&&!P.__autoAllocateDepthBuffer)if(L)for(let te=0;te<6;te++)Ne(P.__webglFramebuffer[te],U,te);else U.texture.mipmaps.length>0?Ne(P.__webglFramebuffer[0],U,0):Ne(P.__webglFramebuffer,U,0);else if(L){P.__webglDepthbuffer=[];for(let te=0;te<6;te++)if(t.bindFramebuffer(n.FRAMEBUFFER,P.__webglFramebuffer[te]),P.__webglDepthbuffer[te]===void 0)P.__webglDepthbuffer[te]=n.createRenderbuffer(),ot(P.__webglDepthbuffer[te],U,!1);else{let ae=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,pe=P.__webglDepthbuffer[te];n.bindRenderbuffer(n.RENDERBUFFER,pe),n.framebufferRenderbuffer(n.FRAMEBUFFER,ae,n.RENDERBUFFER,pe)}}else if(U.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,P.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,P.__webglFramebuffer),P.__webglDepthbuffer===void 0)P.__webglDepthbuffer=n.createRenderbuffer(),ot(P.__webglDepthbuffer,U,!1);else{let ae=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,pe=P.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,pe),n.framebufferRenderbuffer(n.FRAMEBUFFER,ae,n.RENDERBUFFER,pe)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ue(U,P,L){let te=i.get(U);P!==void 0&&Ce(te.__webglFramebuffer,U,U.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),L!==void 0&&Re(U)}function rt(U){let P=U.texture,L=i.get(U),te=i.get(P);U.addEventListener("dispose",O),N(U);let ae=U.textures,pe=U.isWebGLCubeRenderTarget===!0,re=ae.length>1;if(re||(te.__webglTexture===void 0&&(te.__webglTexture=n.createTexture()),te.__version=P.version,o.memory.textures++),pe){L.__webglFramebuffer=[];for(let Z=0;Z<6;Z++)if(P.mipmaps.length>0){L.__webglFramebuffer[Z]=[];for(let ue=0;ue<P.mipmaps.length;ue++)L.__webglFramebuffer[Z][ue]=n.createFramebuffer()}else L.__webglFramebuffer[Z]=n.createFramebuffer()}else{if(P.mipmaps.length>0){L.__webglFramebuffer=[];for(let Z=0;Z<P.mipmaps.length;Z++)L.__webglFramebuffer[Z]=n.createFramebuffer()}else L.__webglFramebuffer=n.createFramebuffer();if(re)for(let Z=0,ue=ae.length;Z<ue;Z++){let ee=i.get(ae[Z]);ee.__webglTexture===void 0&&(ee.__webglTexture=n.createTexture(),o.memory.textures++)}if(U.samples>0&&Ye(U)===!1){L.__webglMultisampledFramebuffer=n.createFramebuffer(),L.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,L.__webglMultisampledFramebuffer);for(let Z=0;Z<ae.length;Z++){let ue=ae[Z];L.__webglColorRenderbuffer[Z]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,L.__webglColorRenderbuffer[Z]);let ee=r.convert(ue.format,ue.colorSpace),ze=r.convert(ue.type),Y=S(ue.internalFormat,ee,ze,ue.normalized,ue.colorSpace,U.isXRRenderTarget===!0),Se=nn(U);n.renderbufferStorageMultisample(n.RENDERBUFFER,Se,Y,U.width,U.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Z,n.RENDERBUFFER,L.__webglColorRenderbuffer[Z])}n.bindRenderbuffer(n.RENDERBUFFER,null),U.depthBuffer&&(L.__webglDepthRenderbuffer=n.createRenderbuffer(),ot(L.__webglDepthRenderbuffer,U,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(pe){t.bindTexture(n.TEXTURE_CUBE_MAP,te.__webglTexture),Et(n.TEXTURE_CUBE_MAP,P);for(let Z=0;Z<6;Z++)if(P.mipmaps.length>0)for(let ue=0;ue<P.mipmaps.length;ue++)Ce(L.__webglFramebuffer[Z][ue],U,P,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ue);else Ce(L.__webglFramebuffer[Z],U,P,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0);E(P)?M(n.TEXTURE_CUBE_MAP):P.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,P.mipmaps.length-1),t.unbindTexture()}else if(re){for(let Z=0,ue=ae.length;Z<ue;Z++){let ee=ae[Z],ze=i.get(ee),Y=n.TEXTURE_2D;(U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(Y=U.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Y,ze.__webglTexture),Et(Y,ee),Ce(L.__webglFramebuffer,U,ee,n.COLOR_ATTACHMENT0+Z,Y,0),E(ee)&&M(Y)}t.unbindTexture()}else{let Z=n.TEXTURE_2D;if((U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(Z=U.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Z,te.__webglTexture),Et(Z,P),P.mipmaps.length>0)for(let ue=0;ue<P.mipmaps.length;ue++)Ce(L.__webglFramebuffer[ue],U,P,n.COLOR_ATTACHMENT0,Z,ue);else Ce(L.__webglFramebuffer,U,P,n.COLOR_ATTACHMENT0,Z,0);E(P)?M(Z):P.mipmaps.length>0&&n.texParameteri(Z,n.TEXTURE_MAX_LEVEL,P.mipmaps.length-1),t.unbindTexture()}U.depthBuffer&&Re(U)}function ne(U){let P=U.textures;for(let L=0,te=P.length;L<te;L++){let ae=P[L];if(E(ae)&&ae.mipmapsAutoUpdate===!0){let pe=A(U),re=i.get(ae).__webglTexture;t.bindTexture(pe,re),M(pe),t.unbindTexture()}}}let Ot=[];function qt(U){if(U.samples>0){if(Ye(U)===!1){let P=U.textures,L=U.width,te=U.height,ae=n.COLOR_BUFFER_BIT,pe=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,re=i.get(U),Z=P.length>1;if(Z)for(let ee=0;ee<P.length;ee++)t.bindFramebuffer(n.FRAMEBUFFER,re.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ee,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,re.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ee,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,re.__webglMultisampledFramebuffer),U.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,re.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,re.__webglFramebuffer);for(let ee=0;ee<P.length;ee++){if(U.resolveDepthBuffer&&(U.depthBuffer&&(ae|=n.DEPTH_BUFFER_BIT),U.stencilBuffer&&U.resolveStencilBuffer&&(ae|=n.STENCIL_BUFFER_BIT)),Z){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,re.__webglColorRenderbuffer[ee]);let ze=i.get(P[ee]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ze,0)}n.blitFramebuffer(0,0,L,te,0,0,L,te,ae,n.NEAREST),a===!0&&(Ot.length=0,Ot.push(n.COLOR_ATTACHMENT0+ee),U.depthBuffer&&U.storeMultisampledDepthBuffer===!1&&Ot.push(pe),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Ot))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Z)for(let ee=0;ee<P.length;ee++){t.bindFramebuffer(n.FRAMEBUFFER,re.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ee,n.RENDERBUFFER,re.__webglColorRenderbuffer[ee]);let ze=i.get(P[ee]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,re.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ee,n.TEXTURE_2D,ze,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,re.__webglMultisampledFramebuffer)}else if(U.depthBuffer&&U.storeMultisampledDepthBuffer===!1&&a){let P=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[P])}}}function nn(U){return Math.min(s.maxSamples,U.samples)}function Ye(U){let P=i.get(U);return U.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&P.__useRenderToTexture!==!1}function He(U){let P=o.render.frame;y.get(U)!==P&&(y.set(U,P),U.update())}function Ee(U,P){let L=U.colorSpace,te=U.format,ae=U.type;return U.isCompressedTexture===!0||U.isVideoTexture===!0||L!==kl&&L!==xa&&(ui.getTransfer(L)===ki?(te!==hr||ae!==Or)&&Wn("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):zn("WebGLTextures: Unsupported texture color space:",L)),P}function c(U){return typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement?(h.width=U.naturalWidth||U.width,h.height=U.naturalHeight||U.height):typeof VideoFrame<"u"&&U instanceof VideoFrame?(h.width=U.displayWidth,h.height=U.displayHeight):(h.width=U.width,h.height=U.height),h}this.allocateTextureUnit=q,this.resetTextureUnits=k,this.getTextureUnits=J,this.setTextureUnits=V,this.setTexture2D=ce,this.setTexture2DArray=fe,this.setTexture3D=u,this.setTextureCube=se,this.rebindTextures=Ue,this.setupRenderTarget=rt,this.updateRenderTargetMipmap=ne,this.updateMultisampleRenderTarget=qt,this.setupDepthRenderbuffer=Re,this.setupFrameBufferTexture=Ce,this.useMultisampledRTT=Ye,this.dispose=z}function CE(n,e){function t(i,s=xa){let r,o=ui.getTransfer(s);if(i===Or)return n.UNSIGNED_BYTE;if(i===h0)return n.UNSIGNED_SHORT_4_4_4_4;if(i===f0)return n.UNSIGNED_SHORT_5_5_5_1;if(i===mg)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===gg)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===dg)return n.BYTE;if(i===pg)return n.SHORT;if(i===au)return n.UNSIGNED_SHORT;if(i===u0)return n.INT;if(i===vo)return n.UNSIGNED_INT;if(i===Fr)return n.FLOAT;if(i===_o)return n.HALF_FLOAT;if(i===yg)return n.ALPHA;if(i===xg)return n.RGB;if(i===hr)return n.RGBA;if(i===Fo)return n.DEPTH_COMPONENT;if(i===Ho)return n.DEPTH_STENCIL;if(i===lu)return n.RED;if(i===d0)return n.RED_INTEGER;if(i===tl)return n.RG;if(i===p0)return n.RG_INTEGER;if(i===m0)return n.RGBA_INTEGER;if(i===Rh||i===Ch||i===Ih||i===Ph)if(o===ki)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Rh)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ch)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ih)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ph)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Rh)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ch)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ih)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ph)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===g0||i===y0||i===x0||i===v0)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===g0)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===y0)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===x0)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===v0)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===_0||i===b0||i===w0||i===S0||i===M0||i===Lh||i===E0)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===_0||i===b0)return o===ki?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===w0)return o===ki?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===S0)return r.COMPRESSED_R11_EAC;if(i===M0)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Lh)return r.COMPRESSED_RG11_EAC;if(i===E0)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===T0||i===A0||i===R0||i===C0||i===I0||i===P0||i===L0||i===D0||i===N0||i===k0||i===U0||i===O0||i===F0||i===z0)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===T0)return o===ki?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===A0)return o===ki?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===R0)return o===ki?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===C0)return o===ki?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===I0)return o===ki?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===P0)return o===ki?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===L0)return o===ki?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===D0)return o===ki?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===N0)return o===ki?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===k0)return o===ki?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===U0)return o===ki?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===O0)return o===ki?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===F0)return o===ki?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===z0)return o===ki?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===B0||i===H0||i===V0)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===B0)return o===ki?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===H0)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===V0)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===W0||i===q0||i===Dh||i===G0)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===W0)return r.COMPRESSED_RED_RGTC1_EXT;if(i===q0)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Dh)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===G0)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Hl?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var IE=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,PE=`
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

}`,qg=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new gh(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new hs({vertexShader:IE,fragmentShader:PE,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new mt(new Yi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Gg=class extends zo{constructor(e,t){super();let i=this,s=null,r=1,o=null,l="local-floor",a=1,h=null,y=null,g=null,p=null,x=null,_=null,T=typeof XRWebGLBinding<"u",f=new qg,m={},w=t.getContextAttributes(),E=null,M=null,A=[],S=[],d=new ni,b=null,N=null,R=new Ss;R.viewport=new Li;let C=new Ss;C.viewport=new Li;let O=[R,C],D=new s0,I=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let ce=A[X];return ce===void 0&&(ce=new tu,A[X]=ce),ce.getTargetRaySpace()},this.getControllerGrip=function(X){let ce=A[X];return ce===void 0&&(ce=new tu,A[X]=ce),ce.getGripSpace()},this.getHand=function(X){let ce=A[X];return ce===void 0&&(ce=new tu,A[X]=ce),ce.getHandSpace()};function G(X){let ce=S.indexOf(X.inputSource);if(ce===-1)return;let fe=A[ce];fe!==void 0&&(fe.update(X.inputSource,X.frame,h||o),fe.dispatchEvent({type:X.type,data:X.inputSource}))}function B(){s.removeEventListener("select",G),s.removeEventListener("selectstart",G),s.removeEventListener("selectend",G),s.removeEventListener("squeeze",G),s.removeEventListener("squeezestart",G),s.removeEventListener("squeezeend",G),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",j);for(let X=0;X<A.length;X++){let ce=S[X];ce!==null&&(S[X]=null,A[X].disconnect(ce))}I=null,z=null,f.reset();for(let X in m)delete m[X];if(e.setRenderTarget(E),x=null,p=null,g=null,s=null,M=null,q.stop(),i.isPresenting=!1,e.setPixelRatio(b),e.setSize(d.width,d.height,!1),N!==null){let X=N.camera;X.fov=N.fov,X.zoom=N.zoom,X.updateProjectionMatrix(),N=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,i.isPresenting===!0&&Wn("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){l=X,i.isPresenting===!0&&Wn("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||o},this.setReferenceSpace=function(X){h=X},this.getBaseLayer=function(){return p!==null?p:x},this.getBinding=function(){return g===null&&T&&(g=new XRWebGLBinding(s,t)),g},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(X){if(s=X,s!==null){if(E=e.getRenderTarget(),s.addEventListener("select",G),s.addEventListener("selectstart",G),s.addEventListener("selectend",G),s.addEventListener("squeeze",G),s.addEventListener("squeezestart",G),s.addEventListener("squeezeend",G),s.addEventListener("end",B),s.addEventListener("inputsourceschange",j),w.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(d),T&&"createProjectionLayer"in XRWebGLBinding.prototype){let fe=null,u=null,se=null;w.depth&&(se=w.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,fe=w.stencil?Ho:Fo,u=w.stencil?Hl:vo);let qe={colorFormat:t.RGBA8,depthFormat:se,scaleFactor:r};g=this.getBinding(),p=g.createProjectionLayer(qe),s.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),M=new Vs(p.textureWidth,p.textureHeight,{format:hr,type:Or,depthTexture:new ga(p.textureWidth,p.textureHeight,u,void 0,void 0,void 0,void 0,void 0,void 0,fe),stencilBuffer:w.stencil,colorSpace:e.outputColorSpace,samples:w.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}else{let fe={antialias:w.antialias,alpha:!0,depth:w.depth,stencil:w.stencil,framebufferScaleFactor:r};x=new XRWebGLLayer(s,t,fe),s.updateRenderState({baseLayer:x}),e.setPixelRatio(1),e.setSize(x.framebufferWidth,x.framebufferHeight,!1),M=new Vs(x.framebufferWidth,x.framebufferHeight,{format:hr,type:Or,colorSpace:e.outputColorSpace,stencilBuffer:w.stencil,resolveDepthBuffer:x.ignoreDepthValues===!1,resolveStencilBuffer:x.ignoreDepthValues===!1,storeMultisampledDepthBuffer:x.ignoreDepthValues===!1,storeMultisampledStencilBuffer:x.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(a),h=null,o=await s.requestReferenceSpace(l),q.setContext(s),q.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return f.getDepthTexture()};function j(X){for(let ce=0;ce<X.removed.length;ce++){let fe=X.removed[ce],u=S.indexOf(fe);u>=0&&(S[u]=null,A[u].disconnect(fe))}for(let ce=0;ce<X.added.length;ce++){let fe=X.added[ce],u=S.indexOf(fe);if(u===-1){for(let qe=0;qe<A.length;qe++)if(qe>=S.length){S.push(fe),u=qe;break}else if(S[qe]===null){S[qe]=fe,u=qe;break}if(u===-1)break}let se=A[u];se&&se.connect(fe)}}function H(X,ce){ce===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(ce.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(s===null)return;let ce=X.near,fe=X.far;f.texture!==null&&(f.depthNear>0&&(ce=f.depthNear),f.depthFar>0&&(fe=f.depthFar)),D.near=C.near=R.near=ce,D.far=C.far=R.far=fe,(I!==D.near||z!==D.far)&&(s.updateRenderState({depthNear:D.near,depthFar:D.far}),I=D.near,z=D.far),D.layers.mask=X.layers.mask|6,R.layers.mask=D.layers.mask&-5,C.layers.mask=D.layers.mask&-3;let u=X.parent,se=D.cameras;H(D,u);for(let qe=0;qe<se.length;qe++)H(se[qe],u);D.projectionMatrix.copy(R.projectionMatrix),D.projectionMatrixInverse.copy(R.projectionMatrixInverse),N===null&&X.isPerspectiveCamera&&(N={camera:X,fov:X.fov,zoom:X.zoom}),k(X,D,u)};function k(X,ce,fe){fe===null?X.matrix.copy(ce.matrixWorld):(X.matrix.copy(fe.matrixWorld),X.matrix.invert(),X.matrix.multiply(ce.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(ce.projectionMatrix),X.projectionMatrixInverse.copy(ce.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=Ud*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(p===null&&x===null))return a},this.setFoveation=function(X){a=X,p!==null&&(p.fixedFoveation=X),x!==null&&x.fixedFoveation!==void 0&&(x.fixedFoveation=X)},this.hasDepthSensing=function(){return f.texture!==null},this.getDepthSensingMesh=function(){return f.getMesh(D)},this.getCameraTexture=function(X){return m[X]};let J=null;function V(X,ce){if(y=ce.getViewerPose(h||o),_=ce,y!==null){let fe=y.views;x!==null&&(e.setRenderTargetFramebuffer(M,x.framebuffer),e.setRenderTarget(M));let u=!1;fe.length!==D.cameras.length&&(D.cameras.length=0,u=!0);for(let je=0;je<fe.length;je++){let Et=fe[je],Pt=null;if(x!==null)Pt=x.getViewport(Et);else{let Rt=g.getViewSubImage(p,Et);Pt=Rt.viewport,je===0&&(e.setRenderTargetTextures(M,Rt.colorTexture,Rt.depthStencilTexture),e.setRenderTarget(M))}let bt=O[je];bt===void 0&&(bt=new Ss,bt.layers.enable(je),bt.viewport=new Li,O[je]=bt),bt.matrix.fromArray(Et.transform.matrix),bt.matrix.decompose(bt.position,bt.quaternion,bt.scale),bt.projectionMatrix.fromArray(Et.projectionMatrix),bt.projectionMatrixInverse.copy(bt.projectionMatrix).invert(),bt.viewport.set(Pt.x,Pt.y,Pt.width,Pt.height),je===0&&(D.matrix.copy(bt.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),u===!0&&D.cameras.push(bt)}let se=s.enabledFeatures;if(se&&se.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&T){g=i.getBinding();let je=g.getDepthInformation(fe[0]);je&&je.isValid&&je.texture&&f.init(je,s.renderState)}if(se&&se.includes("camera-access")&&T){e.state.unbindTexture(),g=i.getBinding();for(let je=0;je<fe.length;je++){let Et=fe[je].camera;if(Et){let Pt=m[Et];Pt||(Pt=new gh,m[Et]=Pt);let bt=g.getCameraImage(Et);Pt.sourceTexture=bt}}}}for(let fe=0;fe<A.length;fe++){let u=S[fe],se=A[fe];u!==null&&se!==void 0&&se.update(u,ce,h||o)}J&&J(X,ce),ce.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ce}),_=null}let q=new _v;q.setAnimationLoop(V),this.setAnimationLoop=function(X){J=X},this.dispose=function(){}}},LE=new Jn,Iv=new Yn;Iv.set(-1,0,0,0,1,0,0,0,1);function DE(n,e){function t(f,m){f.matrixAutoUpdate===!0&&f.updateMatrix(),m.value.copy(f.matrix)}function i(f,m){m.color.getRGB(f.fogColor.value,Tg(n)),m.isFog?(f.fogNear.value=m.near,f.fogFar.value=m.far):m.isFogExp2&&(f.fogDensity.value=m.density)}function s(f,m,w,E,M){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(f,m):m.isMeshLambertMaterial?(r(f,m),m.envMap&&(f.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(f,m),g(f,m)):m.isMeshPhongMaterial?(r(f,m),y(f,m),m.envMap&&(f.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(f,m),p(f,m),m.isMeshPhysicalMaterial&&x(f,m,M)):m.isMeshMatcapMaterial?(r(f,m),_(f,m)):m.isMeshDepthMaterial?r(f,m):m.isMeshDistanceMaterial?(r(f,m),T(f,m)):m.isMeshNormalMaterial?r(f,m):m.isLineBasicMaterial?(o(f,m),m.isLineDashedMaterial&&l(f,m)):m.isPointsMaterial?a(f,m,w,E):m.isSpriteMaterial?h(f,m):m.isShadowMaterial?(f.color.value.copy(m.color),f.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(f,m){f.opacity.value=m.opacity,m.color&&f.diffuse.value.copy(m.color),m.emissive&&f.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(f.map.value=m.map,t(m.map,f.mapTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,t(m.alphaMap,f.alphaMapTransform)),m.bumpMap&&(f.bumpMap.value=m.bumpMap,t(m.bumpMap,f.bumpMapTransform),f.bumpScale.value=m.bumpScale,m.side===Ws&&(f.bumpScale.value*=-1)),m.normalMap&&(f.normalMap.value=m.normalMap,t(m.normalMap,f.normalMapTransform),f.normalScale.value.copy(m.normalScale),m.side===Ws&&f.normalScale.value.negate()),m.displacementMap&&(f.displacementMap.value=m.displacementMap,t(m.displacementMap,f.displacementMapTransform),f.displacementScale.value=m.displacementScale,f.displacementBias.value=m.displacementBias),m.emissiveMap&&(f.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,f.emissiveMapTransform)),m.specularMap&&(f.specularMap.value=m.specularMap,t(m.specularMap,f.specularMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest);let w=e.get(m),E=w.envMap,M=w.envMapRotation;E&&(f.envMap.value=E,f.envMapRotation.value.setFromMatrix4(LE.makeRotationFromEuler(M)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&f.envMapRotation.value.premultiply(Iv),f.reflectivity.value=m.reflectivity,f.ior.value=m.ior,f.refractionRatio.value=m.refractionRatio),m.lightMap&&(f.lightMap.value=m.lightMap,f.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,f.lightMapTransform)),m.aoMap&&(f.aoMap.value=m.aoMap,f.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,f.aoMapTransform))}function o(f,m){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,m.map&&(f.map.value=m.map,t(m.map,f.mapTransform))}function l(f,m){f.dashSize.value=m.dashSize,f.totalSize.value=m.dashSize+m.gapSize,f.scale.value=m.scale}function a(f,m,w,E){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,f.size.value=m.size*w,f.scale.value=E*.5,m.map&&(f.map.value=m.map,t(m.map,f.uvTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,t(m.alphaMap,f.alphaMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest)}function h(f,m){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,f.rotation.value=m.rotation,m.map&&(f.map.value=m.map,t(m.map,f.mapTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,t(m.alphaMap,f.alphaMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest)}function y(f,m){f.specular.value.copy(m.specular),f.shininess.value=Math.max(m.shininess,1e-4)}function g(f,m){m.gradientMap&&(f.gradientMap.value=m.gradientMap)}function p(f,m){f.metalness.value=m.metalness,m.metalnessMap&&(f.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,f.metalnessMapTransform)),f.roughness.value=m.roughness,m.roughnessMap&&(f.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,f.roughnessMapTransform)),m.envMap&&(f.envMapIntensity.value=m.envMapIntensity)}function x(f,m,w){f.ior.value=m.ior,m.diffuseRoughness>0&&(f.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(f.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,f.diffuseRoughnessMapTransform))),m.sheen>0&&(f.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),f.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(f.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,f.sheenColorMapTransform)),m.sheenRoughnessMap&&(f.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,f.sheenRoughnessMapTransform))),m.clearcoat>0&&(f.clearcoat.value=m.clearcoat,f.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(f.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,f.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(f.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Ws&&f.clearcoatNormalScale.value.negate())),m.dispersion>0&&(f.dispersion.value=m.dispersion),m.retroreflectivity>0&&(f.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(f.iridescence.value=m.iridescence,f.iridescenceIOR.value=m.iridescenceIOR,f.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,f.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(f.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,f.iridescenceMapTransform)),m.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),m.transmission>0&&(f.transmission.value=m.transmission,f.transmissionSamplerMap.value=w.texture,f.transmissionSamplerSize.value.set(w.width,w.height),m.transmissionMap&&(f.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,f.transmissionMapTransform)),f.thickness.value=m.thickness,m.thicknessMap&&(f.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=m.attenuationDistance,f.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(f.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(f.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=m.specularIntensity,f.specularColor.value.copy(m.specularColor),m.specularColorMap&&(f.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,f.specularColorMapTransform)),m.specularIntensityMap&&(f.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,f.specularIntensityMapTransform))}function _(f,m){m.matcap&&(f.matcap.value=m.matcap)}function T(f,m){let w=e.get(m).light;f.referencePosition.value.setFromMatrixPosition(w.matrixWorld),f.nearDistance.value=w.shadow.camera.near,f.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function NE(n,e,t,i){let s={},r={};function o(w,E){let M=E.program;i.uniformBlockBinding(w,M,s[w.id])}function l(w,E){let M=s[w.id];M===void 0&&(_(w),M=a(w),s[w.id]=M,w.addEventListener("dispose",f));let A=E.program;i.updateUBOMapping(w,A);let S=e.render.frame;r[w.id]!==S&&(h(w),r[w.id]=S)}function a(w){let E=n.createBuffer(),M=w.__size,A=w.usage;return n.bindBuffer(n.UNIFORM_BUFFER,E),n.bufferData(n.UNIFORM_BUFFER,M,A),n.bindBuffer(n.UNIFORM_BUFFER,null),E}function h(w){let E=s[w.id],M=w.uniforms,A=w.__cache;n.bindBuffer(n.UNIFORM_BUFFER,E);for(let S=0,d=M.length;S<d;S++){let b=M[S];if(Array.isArray(b))for(let N=0,R=b.length;N<R;N++)y(b[N],S,N,A);else y(b,S,0,A)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function y(w,E,M,A){if(p(w,E,M,A)===!0){let S=w.__offset,d=w.value;if(Array.isArray(d)){let b=0;for(let N=0;N<d.length;N++){let R=d[N],C=T(R,!0);g(R,w.__data,b),b+=C.storage/Float32Array.BYTES_PER_ELEMENT}}else g(d,w.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,S,w.__data)}}function g(w,E,M){typeof w=="number"||typeof w=="boolean"?E[M]=w:w.isMatrix3?(E[M]=w.elements[0],E[M+1]=w.elements[1],E[M+2]=w.elements[2],E[M+3]=0,E[M+4]=w.elements[3],E[M+5]=w.elements[4],E[M+6]=w.elements[5],E[M+7]=0,E[M+8]=w.elements[6],E[M+9]=w.elements[7],E[M+10]=w.elements[8],E[M+11]=0):ArrayBuffer.isView(w)?E.set(w.subarray(0,E.length-M),M):w.toArray(E,M)}function p(w,E,M,A){let S=w.value,d=E+"_"+M;if(Array.isArray(S)){A[d]===void 0&&(A[d]=[]);let b=A[d],N=!1;for(let R=0;R<S.length;R++)x(S[R],b,R)===!0&&(N=!0);return N}return x(S,A,d)}function x(w,E,M){if(E[M]===void 0)return typeof w=="number"||typeof w=="boolean"?E[M]=w:ArrayBuffer.isView(w)?E[M]=w.slice():E[M]=w.clone(),!0;{let A=E[M];if(typeof w=="number"||typeof w=="boolean"){if(A!==w)return E[M]=w,!0}else{if(ArrayBuffer.isView(w))return!0;if(A.equals(w)===!1)return A.copy(w),!0}}return!1}function _(w){let E=w.uniforms,M=0,A=16;for(let d=0,b=E.length;d<b;d++){let N=Array.isArray(E[d])?E[d]:[E[d]];for(let R=0,C=N.length;R<C;R++){let O=N[R],D=Array.isArray(O.value)?O.value:[O.value],I=Array.isArray(E[d])||Array.isArray(O.value),z=M;for(let B=0,j=D.length;B<j;B++){let H=D[B],k=T(H,I),J=M%A,V=J%k.boundary,q=J+V;M+=V,q!==0&&A-q<k.storage&&(M+=A-q),B===0&&(z=M),M+=k.storage}let G=O.type==="int"?Int32Array:O.type==="uint"?Uint32Array:Float32Array;O.__data=new G((M-z)/Float32Array.BYTES_PER_ELEMENT),O.__offset=z}}let S=M%A;return S>0&&(M+=A-S),w.__size=M,w.__cache={},this}function T(w,E){let M={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(M.boundary=4,M.storage=4):w.isVector2?(M.boundary=8,M.storage=8):w.isVector3||w.isColor?(M.boundary=16,M.storage=12):w.isVector4?(M.boundary=16,M.storage=16):w.isMatrix3?(M.boundary=16,M.storage=48):w.isMatrix4?(M.boundary=16,M.storage=64):w.isTexture?Wn("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(w)?(M.boundary=16,M.storage=w.byteLength):Wn("WebGLRenderer: Unsupported uniform value type.",w),E===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function f(w){let E=w.target;E.removeEventListener("dispose",f),n.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function m(){for(let w in s)n.deleteBuffer(s[w]);s={},r={}}return{bind:o,update:l,dispose:m}}var kE=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Vo=null;function UE(){return Vo===null&&(Vo=new kr(kE,16,16,tl,_o),Vo.name="DFG_LUT",Vo.minFilter=ns,Vo.magFilter=ns,Vo.wrapS=Uo,Vo.wrapT=Uo,Vo.generateMipmaps=!1,Vo.needsUpdate=!0),Vo}var j0=class{constructor(e={}){let{canvas:t=Gx(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:l=!1,premultipliedAlpha:a=!0,preserveDrawingBuffer:h=!1,powerPreference:y="default",failIfMajorPerformanceCaveat:g=!1,reversedDepthBuffer:p=!1,outputBufferType:x=Or}=e;this.isWebGLRenderer=!0;let _;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=i.getContextAttributes().alpha}else _=o;let T=x,f=new Set([m0,p0,d0]),m=new Set([Or,vo,au,Hl,h0,f0]),w=new Uint32Array(4),E=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},A=null,S=null,d=[],b=[],N=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Bo,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,C=!1,O=null,D=null,I=null,z=null;this._outputColorSpace=Nr;let G=0,B=0,j=null,H=-1,k=null,J=new Li,V=new Li,q=null,X=new gi(0),ce=0,fe=t.width,u=t.height,se=1,qe=null,Ke=null,je=new Li(0,0,fe,u),Et=new Li(0,0,fe,u),Pt=!1,bt=new Fl,Rt=new Vd,Xe=!1,we=!1,Ce=new Jn,ot=new me,Ne=new Li,Re={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ue=!1;function rt(){return j===null?se:1}let ne=i;function Ot(F,le){return t.getContext(F,le)}let qt,nn,Ye,He,Ee,c,U,P,L,te,ae,pe,re,Z,ue,ee,ze,Y,Se,Le,Oe,Qe,nt;try{let F={alpha:!0,depth:s,stencil:r,antialias:l,premultipliedAlpha:a,preserveDrawingBuffer:h,powerPreference:y,failIfMajorPerformanceCaveat:g};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",Ft,!1),t.addEventListener("webglcontextrestored",gt,!1),t.addEventListener("webglcontextcreationerror",at,!1),ne===null){let le="webgl2";if(ne=Ot(le,F),ne===null)throw Ot(le)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}_t()}catch(F){throw t.removeEventListener("webglcontextlost",Ft,!1),t.removeEventListener("webglcontextrestored",gt,!1),t.removeEventListener("webglcontextcreationerror",at,!1),zn("WebGLRenderer: "+F.message),F}function _t(){qt=new YM(ne),qt.init(),Oe=new CE(ne,qt),nn=new UM(ne,qt,e,Oe),Ye=new AE(ne,qt),nn.reversedDepthBuffer&&p&&Ye.buffers.depth.setReversed(!0),D=ne.createFramebuffer(),I=ne.createFramebuffer(),z=ne.createFramebuffer(),He=new ZM(ne),Ee=new dE,c=new RE(ne,qt,Ye,Ee,nn,Oe,He),U=new XM(R),P=new Jb(ne),Qe=new NM(ne,P),L=new $M(ne,P,He,Qe),te=new jM(ne,L,P,Qe,He),Y=new KM(ne,nn,c),ue=new OM(Ee),ae=new fE(R,U,qt,nn,Qe,ue),pe=new DE(R,Ee),re=new mE,Z=new bE(qt),ze=new DM(R,U,Ye,te,_,a),ee=new TE(R,te,nn),nt=new NE(ne,He,nn,Ye),Se=new kM(ne,qt,He),Le=new JM(ne,qt,He),He.programs=ae.programs,R.capabilities=nn,R.extensions=qt,R.properties=Ee,R.renderLists=re,R.shadowMap=ee,R.state=Ye,R.info=He}T!==Or&&(N=new e3(T,t.width,t.height,l,s,r));let Ve=new Gg(R,ne);this.xr=Ve,this.getContext=function(){return ne},this.getContextAttributes=function(){return ne.getContextAttributes()},this.forceContextLoss=function(){let F=qt.get("WEBGL_lose_context");F&&F.loseContext()},this.forceContextRestore=function(){let F=qt.get("WEBGL_lose_context");F&&F.restoreContext()},this.getPixelRatio=function(){return se},this.setPixelRatio=function(F){F===void 0||F===se||(se=F,this.setSize(fe,u,!1))},this.getSize=function(F){return F.set(fe,u)},this.setSize=function(F,le,Te=!0){if(Ve.isPresenting){Wn("WebGLRenderer: Can't change size while VR device is presenting.");return}fe=F,u=le,t.width=Math.floor(F*se),t.height=Math.floor(le*se),Te===!0&&(t.style.width=F+"px",t.style.height=le+"px"),N!==null&&N.setSize(t.width,t.height),this.setViewport(0,0,F,le)},this.getDrawingBufferSize=function(F){return F.set(fe*se,u*se).floor()},this.setDrawingBufferSize=function(F,le,Te){fe=F,u=le,se=Te,t.width=Math.floor(F*Te),t.height=Math.floor(le*Te),N!==null&&N.setSize(t.width,t.height),this.setViewport(0,0,F,le)},this.setEffects=function(F){if(T===Or){zn("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(F){for(let le=0;le<F.length;le++)if(F[le].isOutputPass===!0){Wn("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}N.setEffects(F||[])},this.getCurrentViewport=function(F){return F.copy(J)},this.getViewport=function(F){return F.copy(je)},this.setViewport=function(F,le,Te,Ie){F.isVector4?je.set(F.x,F.y,F.z,F.w):je.set(F,le,Te,Ie),Ye.viewport(J.copy(je).multiplyScalar(rt()).round())},this.getScissor=function(F){return F.copy(Et)},this.setScissor=function(F,le,Te,Ie){F.isVector4?Et.set(F.x,F.y,F.z,F.w):Et.set(F,le,Te,Ie),Ye.scissor(V.copy(Et).multiplyScalar(rt()).round())},this.getScissorTest=function(){return Pt},this.setScissorTest=function(F){Ye.setScissorTest(Pt=F)},this.setOpaqueSort=function(F){qe=F},this.setTransparentSort=function(F){Ke=F},this.getClearColor=function(F){return F.copy(ze.getClearColor())},this.setClearColor=function(){ze.setClearColor(...arguments)},this.getClearAlpha=function(){return ze.getClearAlpha()},this.setClearAlpha=function(){ze.setClearAlpha(...arguments)},this.clear=function(F=!0,le=!0,Te=!0){let Ie=0;if(F){let Pe=!1;if(j!==null){let At=j.texture.format;Pe=f.has(At)}if(Pe){let At=j.texture.type,zt=m.has(At),Nt=ze.getClearColor(),kt=ze.getClearAlpha(),sn=Nt.r,wt=Nt.g,On=Nt.b;zt?(w[0]=sn,w[1]=wt,w[2]=On,w[3]=kt,ne.clearBufferuiv(ne.COLOR,0,w)):(E[0]=sn,E[1]=wt,E[2]=On,E[3]=kt,ne.clearBufferiv(ne.COLOR,0,E))}else Ie|=ne.COLOR_BUFFER_BIT}le&&(Ie|=ne.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Te&&(Ie|=ne.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Ie!==0&&ne.clear(Ie)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(F){F.setRenderer(this),O=F},this.dispose=function(){t.removeEventListener("webglcontextlost",Ft,!1),t.removeEventListener("webglcontextrestored",gt,!1),t.removeEventListener("webglcontextcreationerror",at,!1),N!==null&&N.dispose(),ze.dispose(),re.dispose(),Z.dispose(),c.dispose(),Ee.dispose(),U.dispose(),te.dispose(),L.dispose(),Qe.dispose(),nt.dispose(),ae.dispose(),Ve.dispose(),Ve.removeEventListener("sessionstart",Ae),Ve.removeEventListener("sessionend",xt),ut.stop()};function Ft(F){F.preventDefault(),Mg("WebGLRenderer: Context Lost."),C=!0}function gt(){Mg("WebGLRenderer: Context Restored."),C=!1;let F=He.autoReset,le=ee.enabled,Te=ee.autoUpdate,Ie=ee.needsUpdate,Pe=ee.type;_t(),He.autoReset=F,ee.enabled=le,ee.autoUpdate=Te,ee.needsUpdate=Ie,ee.type=Pe}function at(F){zn("WebGLRenderer: A WebGL context could not be created. Reason: ",F.statusMessage)}function $t(F){let le=F.target;le.removeEventListener("dispose",$t),En(le)}function En(F){qn(F),Ee.remove(F)}function qn(F){let le=Ee.get(F).programs;le!==void 0&&(le.forEach(function(Te){ae.releaseProgram(Te)}),(F.isShaderMaterial||F.isNodeMaterial)&&ae.releaseShaderCache(F))}this.renderBufferDirect=function(F,le,Te,Ie,Pe,At){le===null&&(le=Re);let zt=Pe.isMesh&&Pe.matrixWorld.determinantAffine()<0,Nt=Dt(F,le,Te,Ie,Pe);Ye.setMaterial(Ie,zt);let kt=Te.index,sn=1;if(Ie.wireframe===!0){if(kt=L.getWireframeAttribute(Te),kt===void 0)return;sn=2}let wt=Te.drawRange,On=Te.attributes.position,Ge=wt.start*sn,Bn=(wt.start+wt.count)*sn;At!==null&&(Ge=Math.max(Ge,At.start*sn),Bn=Math.min(Bn,(At.start+At.count)*sn)),kt!==null?(Ge=Math.max(Ge,0),Bn=Math.min(Bn,kt.count)):On!=null&&(Ge=Math.max(Ge,0),Bn=Math.min(Bn,On.count));let Q=Bn-Ge;if(Q<0||Q===1/0)return;Qe.setup(Pe,Ie,Nt,Te,kt);let be,Fe=Se;if(kt!==null&&(be=P.get(kt),Fe=Le,Fe.setIndex(be)),Pe.isMesh)Ie.wireframe===!0?(Ye.setLineWidth(Ie.wireframeLinewidth*rt()),Fe.setMode(ne.LINES)):Fe.setMode(ne.TRIANGLES);else if(Pe.isLine){let tt=Ie.linewidth;tt===void 0&&(tt=1),Ye.setLineWidth(tt*rt()),Pe.isLineSegments?Fe.setMode(ne.LINES):Pe.isLineLoop?Fe.setMode(ne.LINE_LOOP):Fe.setMode(ne.LINE_STRIP)}else Pe.isPoints?Fe.setMode(ne.POINTS):Pe.isSprite&&Fe.setMode(ne.TRIANGLES);if(Pe.isBatchedMesh)if(qt.get("WEBGL_multi_draw"))Fe.renderMultiDraw(Pe._multiDrawStarts,Pe._multiDrawCounts,Pe._multiDrawCount);else{let tt=Pe._multiDrawStarts,ke=Pe._multiDrawCounts,lt=Pe._multiDrawCount,Be=kt?P.get(kt).bytesPerElement:1,Zt=Ee.get(Ie).currentProgram.getUniforms();for(let jt=0;jt<lt;jt++)Zt.setValue(ne,"_gl_DrawID",jt),Fe.render(tt[jt]/Be,ke[jt])}else if(Pe.isInstancedMesh)Fe.renderInstances(Ge,Q,Pe.count);else if(Te.isInstancedBufferGeometry){let tt=Te._maxInstanceCount!==void 0?Te._maxInstanceCount:1/0,ke=Math.min(Te.instanceCount,tt);Fe.renderInstances(Ge,Q,ke)}else Fe.render(Ge,Q)};function xe(F,le,Te,Ie){O!==null&&F.isNodeMaterial&&O.setObject(Ie,F),Xe===!0&&ue.setState(F,Te,!1),F.transparent===!0&&F.side===to&&F.forceSinglePass===!1?(F.side=Ws,F.needsUpdate=!0,wn(F,le,Ie),F.side=Qa,F.needsUpdate=!0,wn(F,le,Ie),F.side=to):wn(F,le,Ie)}this.compile=function(F,le,Te=null){Te===null&&(Te=F),O!==null&&O.renderStart(F,le,Te),S=Z.get(Te),S.init(le),b.push(S),Te.traverseVisible(function(Pe){Pe.isLight&&Pe.layers.test(le.layers)&&(S.pushLight(Pe),Pe.castShadow&&S.pushShadow(Pe))}),F!==Te&&F.traverseVisible(function(Pe){Pe.isLight&&Pe.layers.test(le.layers)&&(S.pushLight(Pe),Pe.castShadow&&S.pushShadow(Pe))}),S.setupLights(),O!==null&&O.updateLights(S.state.lightsArray),we=this.localClippingEnabled,Xe=ue.init(this.clippingPlanes,we),Xe===!0&&ue.setGlobalState(this.clippingPlanes,le),O!==null&&ee.render(S.state.shadowsArray,Te,le);let Ie=new Set;return F.traverse(function(Pe){if(!(Pe.isMesh||Pe.isPoints||Pe.isLine||Pe.isSprite))return;let At=Pe.material;if(At)if(Array.isArray(At))for(let zt=0;zt<At.length;zt++){let Nt=At[zt];xe(Nt,Te,le,Pe),Ie.add(Nt)}else xe(At,Te,le,Pe),Ie.add(At)}),S=b.pop(),O!==null&&O.renderEnd(),Ie},this.compileAsync=function(F,le,Te=null){let Ie=this.compile(F,le,Te);return new Promise(Pe=>{function At(){if(Ie.forEach(function(zt){let kt=Ee.get(zt).currentProgram;(kt===void 0||kt.isReady())&&Ie.delete(zt)}),Ie.size===0){Pe(F);return}setTimeout(At,10)}qt.get("KHR_parallel_shader_compile")!==null?At():setTimeout(At,10)})};let We=null;function Me(F){We&&We(F)}function Ae(){ut.stop()}function xt(){ut.start()}let ut=new _v;ut.setAnimationLoop(Me),typeof self<"u"&&ut.setContext(self),this.setAnimationLoop=function(F){We=F,Ve.setAnimationLoop(F),F===null?ut.stop():ut.start()},Ve.addEventListener("sessionstart",Ae),Ve.addEventListener("sessionend",xt),this.render=function(F,le){if(le!==void 0&&le.isCamera!==!0){zn("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;O!==null&&O.renderStart(F,le);let Te=Ve.enabled===!0&&Ve.isPresenting===!0,Ie=N!==null&&(j===null||Te)&&N.begin(R,j);if(F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),le.parent===null&&le.matrixWorldAutoUpdate===!0&&le.updateMatrixWorld(),Ve.enabled===!0&&Ve.isPresenting===!0&&(N===null||N.isCompositing()===!1)&&(Ve.cameraAutoUpdate===!0&&Ve.updateCamera(le),le=Ve.getCamera()),F.isScene===!0&&F.onBeforeRender(R,F,le,j),S=Z.get(F,b.length),S.init(le),S.state.textureUnits=c.getTextureUnits(),b.push(S),Ce.multiplyMatrices(le.projectionMatrix,le.matrixWorldInverse),le.isArrayCamera?Rt.setFromArrayCamera(le):bt.setFromProjectionMatrix(Ce,jr,le.reversedDepth),we=this.localClippingEnabled,Xe=ue.init(this.clippingPlanes,we),A=re.get(F,d.length),A.init(),d.push(A),this.info.render.frame++,Ve.enabled===!0&&Ve.isPresenting===!0){let zt=R.xr.getDepthSensingMesh();zt!==null&&et(zt,le,-1/0,R.sortObjects)}et(F,le,0,R.sortObjects),A.finish(),O!==null&&O.updateLights(S.state.lightsArray),R.sortObjects===!0&&A.sort(qe,Ke),Ue=Ve.enabled===!1||Ve.isPresenting===!1||Ve.hasDepthSensing()===!1,Ue&&ze.addToRenderList(A,F),this.info.autoReset===!0&&this.info.reset(),Xe===!0&&ue.beginShadows();let Pe=S.state.shadowsArray;if(ee.render(Pe,F,le),Xe===!0&&ue.endShadows(),(Ie&&N.hasRenderPass())===!1){let zt=A.opaque,Nt=A.transmissive;if(S.setupLights(),le.isArrayCamera){let kt=le.cameras;if(Nt.length>0)for(let sn=0,wt=kt.length;sn<wt;sn++){let On=kt[sn];an(zt,Nt,F,On)}Ue&&ze.render(F);for(let sn=0,wt=kt.length;sn<wt;sn++){let On=kt[sn];Tt(A,F,On,On.viewport)}}else Nt.length>0&&an(zt,Nt,F,le),Ue&&ze.render(F),Tt(A,F,le)}j!==null&&B===0&&(c.updateMultisampleRenderTarget(j),c.updateRenderTargetMipmap(j)),Ie&&N.end(R),F.isScene===!0&&F.onAfterRender(R,F,le),Qe.resetDefaultState(),H=-1,k=null,b.pop(),b.length>0?(S=b[b.length-1],c.setTextureUnits(S.state.textureUnits),Xe===!0&&ue.setGlobalState(R.clippingPlanes,S.state.camera)):S=null,d.pop(),d.length>0?A=d[d.length-1]:A=null,O!==null&&O.renderEnd()};function et(F,le,Te,Ie){if(F.visible===!1)return;if(F.layers.test(le.layers)){if(F.isGroup)Te=F.renderOrder;else if(F.isLOD)F.autoUpdate===!0&&F.update(le);else if(F.isLight)S.pushLight(F),F.castShadow&&S.pushShadow(F);else if(F.isSprite){let zt=le.isArrayCamera?Rt:bt;if(!F.frustumCulled||F.intersectsFrustum(zt)){Ie&&Ne.setFromMatrixPosition(F.matrixWorld).applyMatrix4(Ce);let Nt=te.update(F),kt=F.material;kt.visible&&A.push(F,Nt,kt,Te,Ne.z,null,le)}}else if(F.isMesh||F.isLine||F.isPoints){let zt=le.isArrayCamera?Rt:bt;if(!F.frustumCulled||F.intersectsFrustum(zt)){let Nt=te.update(F),kt=F.material;if(Ie&&(F.boundingSphere!==void 0?(F.boundingSphere===null&&F.computeBoundingSphere(),Ne.copy(F.boundingSphere.center)):(Nt.boundingSphere===null&&Nt.computeBoundingSphere(),Ne.copy(Nt.boundingSphere.center)),Ne.applyMatrix4(F.matrixWorld).applyMatrix4(Ce)),Array.isArray(kt)){let sn=Nt.groups;for(let wt=0,On=sn.length;wt<On;wt++){let Ge=sn[wt],Bn=kt[Ge.materialIndex];Bn&&Bn.visible&&A.push(F,Nt,Bn,Te,Ne.z,Ge,le)}}else kt.visible&&A.push(F,Nt,kt,Te,Ne.z,null,le)}}}let At=F.children;for(let zt=0,Nt=At.length;zt<Nt;zt++)et(At[zt],le,Te,Ie)}function Tt(F,le,Te,Ie){let{opaque:Pe,transmissive:At,transparent:zt}=F;S.setupLightsView(Te),Xe===!0&&ue.setGlobalState(R.clippingPlanes,Te),Ie&&Ye.viewport(J.copy(Ie)),Pe.length>0&&St(Pe,le,Te),At.length>0&&St(At,le,Te),zt.length>0&&St(zt,le,Te),Ye.buffers.depth.setTest(!0),Ye.buffers.depth.setMask(!0),Ye.buffers.color.setMask(!0),Ye.setPolygonOffset(!1)}function an(F,le,Te,Ie){if((Te.isScene===!0?Te.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[Ie.id]===void 0){let Ge=qt.has("EXT_color_buffer_half_float")||qt.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[Ie.id]=new Vs(1,1,{generateMipmaps:!0,type:Ge?_o:Or,minFilter:no,samples:Math.max(4,nn.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ui.workingColorSpace})}let At=S.state.transmissionRenderTarget[Ie.id],zt=Ie.viewport||J;At.setSize(zt.z*R.transmissionResolutionScale,zt.w*R.transmissionResolutionScale);let Nt=R.getRenderTarget(),kt=R.getActiveCubeFace(),sn=R.getActiveMipmapLevel();R.setRenderTarget(At),R.getClearColor(X),ce=R.getClearAlpha(),ce<1&&R.setClearColor(16777215,.5),R.clear(),Ue&&ze.render(Te);let wt=R.toneMapping;R.toneMapping=Bo;let On=Ie.viewport;if(Ie.viewport!==void 0&&(Ie.viewport=void 0),S.setupLightsView(Ie),Xe===!0&&ue.setGlobalState(R.clippingPlanes,Ie),St(F,Te,Ie),c.updateMultisampleRenderTarget(At),c.updateRenderTargetMipmap(At),qt.has("WEBGL_multisampled_render_to_texture")===!1){let Ge=!1;for(let Bn=0,Q=le.length;Bn<Q;Bn++){let be=le[Bn],{object:Fe,geometry:tt,material:ke,group:lt}=be;if(ke.side===to&&Fe.layers.test(Ie.layers)){let Be=ke.side;ke.side=Ws,ke.needsUpdate=!0,rn(Fe,Te,Ie,tt,ke,lt),ke.side=Be,ke.needsUpdate=!0,Ge=!0}}Ge===!0&&(c.updateMultisampleRenderTarget(At),c.updateRenderTargetMipmap(At))}R.setRenderTarget(Nt,kt,sn),R.setClearColor(X,ce),On!==void 0&&(Ie.viewport=On),R.toneMapping=wt}function St(F,le,Te){let Ie=le.isScene===!0?le.overrideMaterial:null;for(let Pe=0,At=F.length;Pe<At;Pe++){let zt=F[Pe],{object:Nt,geometry:kt,group:sn}=zt,wt=zt.material;wt.allowOverride===!0&&Ie!==null&&(wt=Ie),Nt.layers.test(Te.layers)&&rn(Nt,le,Te,kt,wt,sn)}}function rn(F,le,Te,Ie,Pe,At){O!==null&&Pe.isNodeMaterial&&O.setObject(F,Pe),F.onBeforeRender(R,le,Te,Ie,Pe,At),F.modelViewMatrix.multiplyMatrices(Te.matrixWorldInverse,F.matrixWorld),F.normalMatrix.getNormalMatrix(F.modelViewMatrix),Pe.onBeforeRender(R,le,Te,Ie,F,At),Pe.transparent===!0&&Pe.side===to&&Pe.forceSinglePass===!1?(Pe.side=Ws,Pe.needsUpdate=!0,R.renderBufferDirect(Te,le,Ie,Pe,F,At),Pe.side=Qa,Pe.needsUpdate=!0,R.renderBufferDirect(Te,le,Ie,Pe,F,At),Pe.side=to):R.renderBufferDirect(Te,le,Ie,Pe,F,At),F.onAfterRender(R,le,Te,Ie,Pe,At)}function fn(F){let le=0;for(let Te of F)Te.texture!==null&&le++;return le}function wn(F,le,Te){le.isScene!==!0&&(le=Re);let Ie=Ee.get(F),Pe=S.state.lights,At=S.state.shadowsArray,zt=Pe.state.version,Nt=ae.getParameters(F,Pe.state,At,le,Te,S.state.lightProbeGridArray),kt=ae.getProgramCacheKey(Nt),sn=Ie.programs;Ie.environment=F.isMeshStandardMaterial||F.isMeshLambertMaterial||F.isMeshPhongMaterial?le.environment:null,Ie.fog=le.fog;let wt=F.isMeshStandardMaterial||F.isMeshLambertMaterial&&!F.envMap||F.isMeshPhongMaterial&&!F.envMap;Ie.envMap=U.get(F.envMap||Ie.environment,wt),Ie.envMapRotation=Ie.environment!==null&&F.envMap===null?le.environmentRotation:F.envMapRotation,sn===void 0&&(F.addEventListener("dispose",$t),sn=new Map,Ie.programs=sn,Ie.programVariants=new Map);let On=sn.get(kt);if(On!==void 0){if(Ie.currentProgram===On&&Ie.lightsStateVersion===zt)return Gt(F,Nt),On}else Nt.uniforms=ae.getUniforms(F),O!==null&&F.isNodeMaterial&&O.build(F,Te,Nt),F.onBeforeCompile(Nt,R),On=ae.acquireProgram(Nt,kt),sn.set(kt,On),Ie.uniforms=Nt.uniforms;let Ge=Ie.uniforms;return(!F.isShaderMaterial&&!F.isRawShaderMaterial||F.clipping===!0)&&(Ge.clippingPlanes=ue.uniform),Gt(F,Nt),Ie.needsLights=xn(F),Ie.lightsStateVersion=zt,Ie.needsLights&&(Ge.ambientLightColor.value=Pe.state.ambient,Ge.sunLights.value=Pe.state.sun,Ge.sunLightShadows.value=Pe.state.sunShadow,Ge.directionalLights.value=Pe.state.directional,Ge.directionalLightShadows.value=Pe.state.directionalShadow,Ge.spotLights.value=Pe.state.spot,Ge.spotLightShadows.value=Pe.state.spotShadow,Ge.rectAreaLights.value=Pe.state.rectArea,Ge.ltc_1.value=Pe.state.rectAreaLTC1,Ge.ltc_2.value=Pe.state.rectAreaLTC2,Ge.pointLights.value=Pe.state.point,Ge.pointLightShadows.value=Pe.state.pointShadow,Ge.hemisphereLights.value=Pe.state.hemi,Ge.sunShadowMatrix.value=Pe.state.sunShadowMatrix,Ge.sunShadowCascade.value=Pe.state.sunShadowCascade,Ge.directionalShadowMatrix.value=Pe.state.directionalShadowMatrix,Ge.spotLightMatrix.value=Pe.state.spotLightMatrix,Ge.spotLightMap.value=Pe.state.spotLightMap,Ge.pointShadowMatrix.value=Pe.state.pointShadowMatrix),Ie.numLightProbeGrids=fn(S.state.lightProbeGridArray),Ie.currentProgram=On,Ie.uniformsList=null,On}function Un(F,le,Te,Ie,Pe){let At=Ee.get(F),zt=At.currentProgram.id+","+Ie+","+Pe,Nt=At.programVariants.get(zt);return Nt===void 0?(Nt=wn(F,le,Te),At.programVariants.set(zt,Nt)):(At.currentProgram=Nt,At.uniformsList=null,At.outputColorSpace=Ie,At.toneMapping=Pe),Nt}function ln(F){if(F.uniformsList===null){let le=F.currentProgram.getUniforms();F.uniformsList=cu.seqWithValue(le.seq,F.uniforms)}return F.uniformsList}function Gt(F,le){let Te=Ee.get(F);Te.outputColorSpace=le.outputColorSpace,Te.batching=le.batching,Te.batchingColor=le.batchingColor,Te.instancing=le.instancing,Te.instancingColor=le.instancingColor,Te.instancingMorph=le.instancingMorph,Te.skinning=le.skinning,Te.morphTargets=le.morphTargets,Te.morphNormals=le.morphNormals,Te.morphColors=le.morphColors,Te.morphTargetsCount=le.morphTargetsCount,Te.numClippingPlanes=le.numClippingPlanes,Te.numIntersection=le.numClipIntersection,Te.vertexAlphas=le.vertexAlphas,Te.vertexTangents=le.vertexTangents,Te.toneMapping=le.toneMapping}function Dt(F,le,Te,Ie,Pe){le.isScene!==!0&&(le=Re),c.resetTextureUnits();let At=le.fog,zt=Ie.isMeshStandardMaterial||Ie.isMeshLambertMaterial||Ie.isMeshPhongMaterial?le.environment:null,Nt=j===null?R.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:ui.workingColorSpace,kt=Ie.isMeshStandardMaterial||Ie.isMeshLambertMaterial&&!Ie.envMap||Ie.isMeshPhongMaterial&&!Ie.envMap,sn=U.get(Ie.envMap||zt,kt),wt=Ie.vertexColors===!0&&!!Te.attributes.color&&Te.attributes.color.itemSize===4,On=!!Te.attributes.tangent&&(!!Ie.normalMap||Ie.anisotropy>0),Ge=!!Te.morphAttributes.position,Bn=!!Te.morphAttributes.normal,Q=!!Te.morphAttributes.color,be=Bo;Ie.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(be=R.toneMapping);let Fe=Te.morphAttributes.position||Te.morphAttributes.normal||Te.morphAttributes.color,tt=Fe!==void 0?Fe.length:0,ke=Ee.get(Ie),lt=S.state.lights;if(Xe===!0&&(we===!0||F!==k)){let pn=F===k&&Ie.id===H;ue.setState(Ie,F,pn)}let Be=!1,Zt=!1;Ie.version===ke.__version?ke.needsLights&&ke.lightsStateVersion!==lt.state.version||Pe.isBatchedMesh&&ke.batching===!1||!Pe.isBatchedMesh&&ke.batching===!0||Pe.isBatchedMesh&&ke.batchingColor===!0&&Pe._colorsTexture===null||Pe.isBatchedMesh&&ke.batchingColor===!1&&Pe._colorsTexture!==null||Pe.isInstancedMesh&&ke.instancing===!1||!Pe.isInstancedMesh&&ke.instancing===!0||Pe.isSkinnedMesh&&ke.skinning===!1||!Pe.isSkinnedMesh&&ke.skinning===!0||Pe.isInstancedMesh&&ke.instancingColor===!0&&Pe.instanceColor===null||Pe.isInstancedMesh&&ke.instancingColor===!1&&Pe.instanceColor!==null||Pe.isInstancedMesh&&ke.instancingMorph===!0&&Pe.morphTexture===null||Pe.isInstancedMesh&&ke.instancingMorph===!1&&Pe.morphTexture!==null||ke.envMap!==sn||Ie.fog===!0&&ke.fog!==At||ke.numClippingPlanes!==void 0&&(ke.numClippingPlanes!==ue.numPlanes||ke.numIntersection!==ue.numIntersection)||ke.vertexAlphas!==wt||ke.vertexTangents!==On||ke.morphTargets!==Ge||ke.morphNormals!==Bn||ke.morphColors!==Q||ke.morphTargetsCount!==tt||ke.numLightProbeGrids!==fn(S.state.lightProbeGridArray)?Be=!0:(ke.outputColorSpace!==Nt||ke.toneMapping!==be)&&(Zt=!0):(Be=!0,ke.__version=Ie.version);let jt=ke.currentProgram;(Be===!0||Zt===!0)&&(jt=Zt===!0?Un(Ie,le,Pe,Nt,be):wn(Ie,le,Pe),O&&Ie.isNodeMaterial&&O.onUpdateProgram(Ie,jt,ke));let it=!1,un=!1,De=!1,Qt=jt.getUniforms(),on=ke.uniforms;if(Ye.useProgram(jt.program)&&(it=!0,un=!0,De=!0),Ie.id!==H&&(H=Ie.id,un=!0),it||k!==F){Ye.buffers.depth.getReversed()&&F.reversedDepth!==!0&&(F._reversedDepth=!0,F.updateProjectionMatrix()),Qt.setValue(ne,"projectionMatrix",F.projectionMatrix),Qt.setValue(ne,"viewMatrix",F.matrixWorldInverse);let Tn=Qt.map.cameraPosition;Tn!==void 0&&Tn.setValue(ne,ot.setFromMatrixPosition(F.matrixWorld)),nn.logarithmicDepthBuffer&&Qt.setValue(ne,"logDepthBufFC",2/(Math.log(F.far+1)/Math.LN2)),(Ie.isMeshPhongMaterial||Ie.isMeshToonMaterial||Ie.isMeshLambertMaterial||Ie.isMeshBasicMaterial||Ie.isMeshStandardMaterial||Ie.isShaderMaterial)&&Qt.setValue(ne,"isOrthographic",F.isOrthographicCamera===!0),k!==F&&(k=F,un=!0,De=!0)}if(ke.needsLights&&(lt.state.sunShadowMap.length>0&&Qt.setValue(ne,"sunShadowMap",lt.state.sunShadowMap,c),lt.state.directionalShadowMap.length>0&&Qt.setValue(ne,"directionalShadowMap",lt.state.directionalShadowMap,c),lt.state.spotShadowMap.length>0&&Qt.setValue(ne,"spotShadowMap",lt.state.spotShadowMap,c),lt.state.pointShadowMap.length>0&&Qt.setValue(ne,"pointShadowMap",lt.state.pointShadowMap,c)),Pe.isSkinnedMesh){Qt.setOptional(ne,Pe,"bindMatrix"),Qt.setOptional(ne,Pe,"bindMatrixInverse");let pn=Pe.skeleton;pn&&(pn.boneTexture===null&&pn.computeBoneTexture(),Qt.setValue(ne,"boneTexture",pn.boneTexture,c))}Pe.isBatchedMesh&&(Qt.setOptional(ne,Pe,"batchingTexture"),Qt.setValue(ne,"batchingTexture",Pe._matricesTexture,c),Qt.setOptional(ne,Pe,"batchingIdTexture"),Qt.setValue(ne,"batchingIdTexture",Pe._indirectTexture,c),Qt.setOptional(ne,Pe,"batchingColorTexture"),Pe._colorsTexture!==null&&Qt.setValue(ne,"batchingColorTexture",Pe._colorsTexture,c));let Xt=Te.morphAttributes;if((Xt.position!==void 0||Xt.normal!==void 0||Xt.color!==void 0)&&Y.update(Pe,Te,jt),(un||ke.receiveShadow!==Pe.receiveShadow)&&(ke.receiveShadow=Pe.receiveShadow,Qt.setValue(ne,"receiveShadow",Pe.receiveShadow)),(Ie.isMeshStandardMaterial||Ie.isMeshLambertMaterial||Ie.isMeshPhongMaterial)&&Ie.envMap===null&&le.environment!==null&&(on.envMapIntensity.value=le.environmentIntensity),on.dfgLUT!==void 0&&(on.dfgLUT.value=UE()),un){if(Qt.setValue(ne,"toneMappingExposure",R.toneMappingExposure),ke.needsLights&&Dn(on,De),At&&Ie.fog===!0&&pe.refreshFogUniforms(on,At),pe.refreshMaterialUniforms(on,Ie,se,u,S.state.transmissionRenderTarget[F.id]),ke.needsLights&&ke.numLightProbeGrids>0){let pn=M,Tn=0;for(let ri of S.state.lightProbeGridArray)ri.texture!==null&&(pn.textures[Tn]=ri.texture,pn.min[Tn]=ri.boundingBox.min,pn.max[Tn]=ri.boundingBox.max,pn.resolution[Tn]=ri.resolution,pn.intensity[Tn]=ri.intensity,Tn++);for(let ri in pn)pn[ri].length=Tn;on.probesSH.value=pn.textures,on.probesMin.value=pn.min,on.probesMax.value=pn.max,on.probesResolution.value=pn.resolution,on.probesIntensity.value=pn.intensity}cu.upload(ne,ln(ke),on,c)}if(Ie.isShaderMaterial&&Ie.uniformsNeedUpdate===!0&&(cu.upload(ne,ln(ke),on,c),Ie.uniformsNeedUpdate=!1),Ie.isSpriteMaterial&&Qt.setValue(ne,"center",Pe.center),Qt.setValue(ne,"modelViewMatrix",Pe.modelViewMatrix),Qt.setValue(ne,"normalMatrix",Pe.normalMatrix),Qt.setValue(ne,"modelMatrix",Pe.matrixWorld),Ie.uniformsGroups!==void 0){let pn=Ie.uniformsGroups;for(let Tn=0,ri=pn.length;Tn<ri;Tn++){let pi=pn[Tn];nt.update(pi,jt),nt.bind(pi,jt)}}return jt}function Dn(F,le){F.ambientLightColor.needsUpdate=le,F.sunLights.needsUpdate=le,F.sunLightShadows.needsUpdate=le,F.directionalLights.needsUpdate=le,F.directionalLightShadows.needsUpdate=le,F.pointLights.needsUpdate=le,F.pointLightShadows.needsUpdate=le,F.spotLights.needsUpdate=le,F.spotLightShadows.needsUpdate=le,F.rectAreaLights.needsUpdate=le,F.hemisphereLights.needsUpdate=le}function xn(F){return F.isMeshLambertMaterial||F.isMeshToonMaterial||F.isMeshPhongMaterial||F.isMeshStandardMaterial||F.isShadowMaterial||F.isShaderMaterial&&F.lights===!0}this.getActiveCubeFace=function(){return G},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return j},this.setRenderTargetTextures=function(F,le,Te){let Ie=Ee.get(F);Ie.__autoAllocateDepthBuffer=F.resolveDepthBuffer===!1,Ie.__autoAllocateDepthBuffer===!1&&(Ie.__useRenderToTexture=!1),Ee.get(F.texture).__webglTexture=le,Ee.get(F.depthTexture).__webglTexture=Ie.__autoAllocateDepthBuffer?void 0:Te,Ie.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(F,le){let Te=Ee.get(F);Te.__webglFramebuffer=le,Te.__useDefaultFramebuffer=le===void 0},this.setRenderTarget=function(F,le=0,Te=0){j=F,G=le,B=Te;let Ie=null,Pe=!1,At=!1;if(F){let Nt=Ee.get(F);if(Nt.__useDefaultFramebuffer!==void 0){Ye.bindFramebuffer(ne.FRAMEBUFFER,Nt.__webglFramebuffer),J.copy(F.viewport),V.copy(F.scissor),q=F.scissorTest,Ye.viewport(J),Ye.scissor(V),Ye.setScissorTest(q),H=-1;return}else if(Nt.__webglFramebuffer===void 0)c.setupRenderTarget(F);else if(Nt.__hasExternalTextures)c.rebindTextures(F,Ee.get(F.texture).__webglTexture,Ee.get(F.depthTexture).__webglTexture);else if(F.depthBuffer){let wt=F.depthTexture;if(Nt.__boundDepthTexture!==wt){if(wt!==null&&Ee.has(wt)&&(F.width!==wt.image.width||F.height!==wt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");c.setupDepthRenderbuffer(F)}}let kt=F.texture;(kt.isData3DTexture||kt.isDataArrayTexture||kt.isCompressedArrayTexture)&&(At=!0);let sn=Ee.get(F).__webglFramebuffer;F.isWebGLCubeRenderTarget?(Array.isArray(sn[le])?Ie=sn[le][Te]:Ie=sn[le],Pe=!0):F.samples>0&&c.useMultisampledRTT(F)===!1?Ie=Ee.get(F).__webglMultisampledFramebuffer:Array.isArray(sn)?Ie=sn[Te]:Ie=sn,J.copy(F.viewport),V.copy(F.scissor),q=F.scissorTest}else J.copy(je).multiplyScalar(se).round(),V.copy(Et).multiplyScalar(se).round(),q=Pt;if(Te!==0&&(Ie=D),Ye.bindFramebuffer(ne.FRAMEBUFFER,Ie)&&Ye.drawBuffers(F,Ie),Ye.viewport(J),Ye.scissor(V),Ye.setScissorTest(q),Pe){let Nt=Ee.get(F.texture);ne.framebufferTexture2D(ne.FRAMEBUFFER,ne.COLOR_ATTACHMENT0,ne.TEXTURE_CUBE_MAP_POSITIVE_X+le,Nt.__webglTexture,Te)}else if(At){let Nt=le;for(let kt=0;kt<F.textures.length;kt++){let sn=Ee.get(F.textures[kt]);ne.framebufferTextureLayer(ne.FRAMEBUFFER,ne.COLOR_ATTACHMENT0+kt,sn.__webglTexture,Te,Nt)}}else if(F!==null&&Te!==0){let Nt=Ee.get(F.texture);ne.framebufferTexture2D(ne.FRAMEBUFFER,ne.COLOR_ATTACHMENT0,ne.TEXTURE_2D,Nt.__webglTexture,Te)}H=-1};function Bt(F){let le=Ee.get(F);return(le.__readFormat!==F.format||le.__readType!==F.type)&&(le.__readFormat=F.format,le.__readType=F.type,le.__formatReadable=nn.textureFormatReadable(F.format),le.__typeReadable=nn.textureTypeReadable(F.type)),le}this.readRenderTargetPixels=function(F,le,Te,Ie,Pe,At,zt,Nt=0){if(!(F&&F.isWebGLRenderTarget)){zn("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let kt=Ee.get(F).__webglFramebuffer;if(F.isWebGLCubeRenderTarget&&zt!==void 0&&(kt=kt[zt]),Array.isArray(kt)&&(kt=kt[0]),kt){let sn=Ye.getBoundFramebuffer(ne.READ_FRAMEBUFFER);Ye.bindFramebuffer(ne.READ_FRAMEBUFFER,kt);try{let wt=F.textures[Nt],On=wt.format,Ge=wt.type;F.textures.length>1&&ne.readBuffer(ne.COLOR_ATTACHMENT0+Nt);let Bn=Bt(wt);if(Bn.__formatReadable===!1){zn("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Bn.__typeReadable===!1){zn("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}le>=0&&le<=F.width-Ie&&Te>=0&&Te<=F.height-Pe&&ne.readPixels(le,Te,Ie,Pe,Oe.convert(On),Oe.convert(Ge),At)}finally{Ye.bindFramebuffer(ne.READ_FRAMEBUFFER,sn)}}},this.readRenderTargetPixelsAsync=async function(F,le,Te,Ie,Pe,At,zt,Nt=0){if(!(F&&F.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let kt=Ee.get(F).__webglFramebuffer;if(F.isWebGLCubeRenderTarget&&zt!==void 0&&(kt=kt[zt]),Array.isArray(kt)&&(kt=kt[0]),kt)if(le>=0&&le<=F.width-Ie&&Te>=0&&Te<=F.height-Pe){let sn=Ye.getBoundFramebuffer(ne.READ_FRAMEBUFFER);Ye.bindFramebuffer(ne.READ_FRAMEBUFFER,kt);let wt=F.textures[Nt],On=wt.format,Ge=wt.type;F.textures.length>1&&ne.readBuffer(ne.COLOR_ATTACHMENT0+Nt);let Bn=Bt(wt);if(Bn.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Bn.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Q=ne.createBuffer();ne.bindBuffer(ne.PIXEL_PACK_BUFFER,Q),ne.bufferData(ne.PIXEL_PACK_BUFFER,At.byteLength,ne.STREAM_READ),ne.readPixels(le,Te,Ie,Pe,Oe.convert(On),Oe.convert(Ge),0),ne.bindBuffer(ne.PIXEL_PACK_BUFFER,null),Ye.bindFramebuffer(ne.READ_FRAMEBUFFER,sn);let be=ne.fenceSync(ne.SYNC_GPU_COMMANDS_COMPLETE,0);return ne.flush(),await Yx(ne,be,4),ne.bindBuffer(ne.PIXEL_PACK_BUFFER,Q),ne.getBufferSubData(ne.PIXEL_PACK_BUFFER,0,At),ne.bindBuffer(ne.PIXEL_PACK_BUFFER,null),ne.deleteBuffer(Q),ne.deleteSync(be),At}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(F,le=null,Te=0){let Ie=Math.pow(2,-Te),Pe=Math.floor(F.image.width*Ie),At=Math.floor(F.image.height*Ie),zt=le!==null?le.x:0,Nt=le!==null?le.y:0;c.setTexture2D(F,0),Ye.activeTexture(ne.TEXTURE0),ne.copyTexSubImage2D(ne.TEXTURE_2D,Te,0,0,zt,Nt,Pe,At),Ye.unbindTexture()},this.copyTextureToTexture=function(F,le,Te=null,Ie=null,Pe=0,At=0){let zt,Nt,kt,sn,wt,On,Ge,Bn,Q,be=F.isCompressedTexture?F.mipmaps[At]:F.image;if(Te!==null)zt=Te.max.x-Te.min.x,Nt=Te.max.y-Te.min.y,kt=Te.isBox3?Te.max.z-Te.min.z:1,sn=Te.min.x,wt=Te.min.y,On=Te.isBox3?Te.min.z:0;else{let Qt=Math.pow(2,-Pe);zt=Math.floor(F.width*Qt),Nt=Math.floor(F.height*Qt),F.isDataArrayTexture?kt=be.depth:F.isData3DTexture?kt=Math.floor(be.depth*Qt):kt=1,sn=0,wt=0,On=0}Ie!==null?(Ge=Ie.x,Bn=Ie.y,Q=Ie.z):(Ge=0,Bn=0,Q=0);let Fe=Oe.convert(le.format),tt=Oe.convert(le.type),ke;le.isData3DTexture?(c.setTexture3D(le,0),ke=ne.TEXTURE_3D):le.isDataArrayTexture||le.isCompressedArrayTexture?(c.setTexture2DArray(le,0),ke=ne.TEXTURE_2D_ARRAY):(c.setTexture2D(le,0),ke=ne.TEXTURE_2D),Ye.activeTexture(ne.TEXTURE0),Ye.pixelStorei(ne.UNPACK_FLIP_Y_WEBGL,le.flipY),Ye.pixelStorei(ne.UNPACK_PREMULTIPLY_ALPHA_WEBGL,le.premultiplyAlpha),Ye.pixelStorei(ne.UNPACK_ALIGNMENT,le.unpackAlignment);let lt=Ye.getParameter(ne.UNPACK_ROW_LENGTH),Be=Ye.getParameter(ne.UNPACK_IMAGE_HEIGHT),Zt=Ye.getParameter(ne.UNPACK_SKIP_PIXELS),jt=Ye.getParameter(ne.UNPACK_SKIP_ROWS),it=Ye.getParameter(ne.UNPACK_SKIP_IMAGES);Ye.pixelStorei(ne.UNPACK_ROW_LENGTH,be.width),Ye.pixelStorei(ne.UNPACK_IMAGE_HEIGHT,be.height),Ye.pixelStorei(ne.UNPACK_SKIP_PIXELS,sn),Ye.pixelStorei(ne.UNPACK_SKIP_ROWS,wt),Ye.pixelStorei(ne.UNPACK_SKIP_IMAGES,On);let un=F.isDataArrayTexture||F.isData3DTexture,De=le.isDataArrayTexture||le.isData3DTexture;if(F.isDepthTexture){let Qt=Ee.get(F),on=Ee.get(le),Xt=Ee.get(Qt.__renderTarget),pn=Ee.get(on.__renderTarget);Ye.bindFramebuffer(ne.READ_FRAMEBUFFER,Xt.__webglFramebuffer),Ye.bindFramebuffer(ne.DRAW_FRAMEBUFFER,pn.__webglFramebuffer);for(let Tn=0;Tn<kt;Tn++)un&&(ne.framebufferTextureLayer(ne.READ_FRAMEBUFFER,ne.COLOR_ATTACHMENT0,Ee.get(F).__webglTexture,Pe,On+Tn),ne.framebufferTextureLayer(ne.DRAW_FRAMEBUFFER,ne.COLOR_ATTACHMENT0,Ee.get(le).__webglTexture,At,Q+Tn)),ne.blitFramebuffer(sn,wt,sn+zt,wt+Nt,Ge,Bn,Ge+zt,Bn+Nt,ne.DEPTH_BUFFER_BIT,ne.NEAREST);Ye.bindFramebuffer(ne.READ_FRAMEBUFFER,null),Ye.bindFramebuffer(ne.DRAW_FRAMEBUFFER,null)}else if(Pe!==0||F.isRenderTargetTexture||Ee.has(F)){let Qt=Ee.get(F),on=Ee.get(le);Ye.bindFramebuffer(ne.READ_FRAMEBUFFER,I),Ye.bindFramebuffer(ne.DRAW_FRAMEBUFFER,z);for(let Xt=0;Xt<kt;Xt++)un?ne.framebufferTextureLayer(ne.READ_FRAMEBUFFER,ne.COLOR_ATTACHMENT0,Qt.__webglTexture,Pe,On+Xt):ne.framebufferTexture2D(ne.READ_FRAMEBUFFER,ne.COLOR_ATTACHMENT0,ne.TEXTURE_2D,Qt.__webglTexture,Pe),De?ne.framebufferTextureLayer(ne.DRAW_FRAMEBUFFER,ne.COLOR_ATTACHMENT0,on.__webglTexture,At,Q+Xt):ne.framebufferTexture2D(ne.DRAW_FRAMEBUFFER,ne.COLOR_ATTACHMENT0,ne.TEXTURE_2D,on.__webglTexture,At),Pe!==0?ne.blitFramebuffer(sn,wt,sn+zt,wt+Nt,Ge,Bn,Ge+zt,Bn+Nt,ne.COLOR_BUFFER_BIT,ne.NEAREST):De?ne.copyTexSubImage3D(ke,At,Ge,Bn,Q+Xt,sn,wt,zt,Nt):ne.copyTexSubImage2D(ke,At,Ge,Bn,sn,wt,zt,Nt);Ye.bindFramebuffer(ne.READ_FRAMEBUFFER,null),Ye.bindFramebuffer(ne.DRAW_FRAMEBUFFER,null)}else De?F.isDataTexture||F.isData3DTexture?ne.texSubImage3D(ke,At,Ge,Bn,Q,zt,Nt,kt,Fe,tt,be.data):le.isCompressedArrayTexture?ne.compressedTexSubImage3D(ke,At,Ge,Bn,Q,be.width,be.height,kt,Fe,be.data):ne.texSubImage3D(ke,At,Ge,Bn,Q,zt,Nt,kt,Fe,tt,be):F.isDataTexture?ne.texSubImage2D(ne.TEXTURE_2D,At,Ge,Bn,zt,Nt,Fe,tt,be.data):F.isCompressedTexture?ne.compressedTexSubImage2D(ne.TEXTURE_2D,At,Ge,Bn,be.width,be.height,Fe,be.data):ne.texSubImage2D(ne.TEXTURE_2D,At,Ge,Bn,zt,Nt,Fe,tt,be);Ye.pixelStorei(ne.UNPACK_ROW_LENGTH,lt),Ye.pixelStorei(ne.UNPACK_IMAGE_HEIGHT,Be),Ye.pixelStorei(ne.UNPACK_SKIP_PIXELS,Zt),Ye.pixelStorei(ne.UNPACK_SKIP_ROWS,jt),Ye.pixelStorei(ne.UNPACK_SKIP_IMAGES,it),At===0&&le.generateMipmaps===!0&&le.mipmapsAutoUpdate===!0&&ne.generateMipmap(ke),Ye.unbindTexture()},this.initRenderTarget=function(F){Ee.get(F).__webglFramebuffer===void 0&&c.setupRenderTarget(F)},this.initTexture=function(F){F.isCubeTexture?c.setTextureCube(F,0):F.isData3DTexture?c.setTexture3D(F,0):F.isDataArrayTexture||F.isCompressedArrayTexture?c.setTexture2DArray(F,0):c.setTexture2D(F,0),Ye.unbindTexture()},this.resetState=function(){G=0,B=0,j=null,Ye.reset(),Qe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return jr}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ui._getDrawingBufferColorSpace(e),t.unpackColorSpace=ui._getUnpackColorSpace()}};var $n=[.6101936608636911,.7086119932610606,.3543059966305303],tp=[[-.93,.52,-1.78],[.93,.52,-1.78],[-.93,.52,1.28],[.93,.52,1.28]],qo=[-.42,1.06,1.3],nl={ute:5.2,gum1:11,gum2:11,gum3:8,spinifex:1.7,rock1:1.9,rock2:1.9,mound:3.4,dune:14},il={dinoRight:12,dinoLeft:12,stall:6,chest:4,ride:5.2,robot:7.5,baby:2.6,signDino:17},Fh={daisy:12.5,bloom:10.5,tulip:10,wattle:12,brush:12,toadstool:6,tuft:5,clover:3.2,ladybird:2,can:9,snapPot:8.5,signBee:17},ql={fig:14,fanpalm:12,treefern:8.5,bigleaf:5,fern:2.6,hibiscus:4,scute:2.8,walker:9,crocFace:24,thicket:8,banana:6.5,signCroc:17},Gl={sheep:2.4,graze:2.4,doze:2,turbine:20,shed:15,fence:4.6,bale:2.8,pine:12,homestead:10,signpost:9,bigBody:26,swing:20,posy:1.7,spike:1.8,snowman:4.6,welcome:13,gum1:11,gum2:11,gum3:8,rock1:1.9,cow:3.8,cowGraze:3.8},zh={ute:[-.766,-.828,.453,.719],gum1:[-.938,-.68,.195,.195],gum2:[-.992,-.688,.203,.203],gum3:[-.961,-.664,.273,.273],spinifex:[-.992,-.984,.992,.977],rock1:[-.945,-.953,.992,.945],rock2:[-.984,-.93,1,.953],mound:[-.695,-.57,.656,.563],dune:[-.93,-.492,.945,.531],daisy:[-1,-.797,.195,.172],bloom:[-1,-.797,.328,.203],tulip:[-.977,-.906,.289,.367],wattle:[-.977,-.867,.211,.18],brush:[-1,-.836,.203,.18],toadstool:[-.914,-.703,.422,.359],tuft:[-.891,-.594,.43,.438],clover:[-.93,-.711,.93,.82],ladybird:[-.977,-.977,.977,.984],can:[-.852,-.57,.398,.398],snapPot:[-.938,-.75,.352,.344],signBee:[-1,-.906,.578,.148],fig:[-.938,-.68,.313,.336],fanpalm:[-.922,-.664,.227,.211],treefern:[-.93,-.672,.305,.297],bigleaf:[-1,-.852,.594,.633],fern:[-1,-.992,1,1],hibiscus:[-.992,-.82,.828,.766],scute:[-.867,-.961,.883,.953],walker:[-.992,-.742,.297,.289],crocFace:[-.75,-.75,.5,.813],thicket:[-1,-.727,.875,.578],banana:[-1,-1,.344,.406],signCroc:[-1,-.703,.625,.172],sheep:[-.875,-.914,.766,.859],graze:[-.859,-.977,.859,.859],doze:[-.938,-.992,.938,.977],turbine:[-.969,-.711,.188,.188],shed:[-.906,-.961,.531,.547],fence:[-1,-.352,.938,.344],bale:[-1,-.797,.781,.789],pine:[-.961,-.672,.195,.195],homestead:[-.813,-.586,.852,.477],signpost:[-1,-.602,.273,.25],bigBody:[-1,-.672,.375,.211],swing:[-.969,-.711,.188,.188],posy:[-.992,-.992,1,1],spike:[-1,-.969,.969,.961],snowman:[-1,-.797,.617,.594],welcome:[-1,-.719,.742,.188],cow:[-1,-1,.516,.68],cowGraze:[-.789,-.953,.594,.813]},Pv=[2.073639537722758,-2.073639537722758],Lv={dino:[0,.44,.2],pack:[0,.74,.2],cape:[0,.96,.17],roo:[0,.42,.18],cat:[0,.42,.2],shark:[0,.52,.18]},fr={teal:"#189a93",alloy:"#c3c3d2",dark:"#2f2a48",tyre:"#37303a",hub:"#e9e4ec",red:"#ea2a20",cream:"#f6ecdd",seat:"#8a5a3c",shirt:"#dd2f26",navy:"#2c2f5c",skin:"#f3b48e",cheek:"#ee8a76",hair:"#5d3520",hat:"#a96a35",band:"#4a2c1c",yellow:"#f4bd1e",gold:"#f7bb1c",goldDeep:"#d98f0c",black:"#1d1820",bark:"#f0dcc0",barkPink:"#d9a583",leaf:"#7f9f4c",leafCool:"#8aa86a",dino:"#6fae45",dinoDark:"#4b8f3a",dinoBelly:"#a9cf6d",shark:"#74808f",wood:"#9a5a2c",woodDark:"#7c4522",pink:"#f27fb2",purple:"#9b6bd3",blue:"#4b9be0",tongue:"#ec7f8c",spin:"#cdb552",spinTip:"#e6d58a",rock:"#efb888",rockRed:"#cf6a43",mound:"#c9592f",hill:"#e0704a",hillFar:"#df7f58",hillPale:"#ec8d5e",sand:"#ff9d5c",sandDeep:"#f58c4e",cloud:"#fbe0cc",orange:"#f58a1f",cape:"#ff9a1c",tray:"#c3c3d1",suitWhite:"#eceef3",steel:"#b4bece",steelDark:"#8490a6",hero:"#7b4fc6",heroTrim:"#ffb21e",roo:"#c4875a",rooLight:"#eccb9c",cowHat:"#d8a05a",felt:"#c39d72",plait:"#5a3a26",vest:"#7a4526",denim:"#4a78b8",fire:"#e2a52a",fireBand:"#f1f4d8",helmet:"#df3324",robe:"#5546b4",cat:"#f486b8",catTrim:"#a472dc",sharkSkin:"#75869a",sharkBelly:"#eaf0f5",spike:"#f7c52c",pirate:"#342c44",stripe:"#d8342c",boot:"#5b3a24",cuff:"#8a5a34",skirt:"#f58cc0",shoe:"#8e63cf",tie:"#ff6fae",sock:"#fbf3e4",leather:"#6b4128",kerchief:"#d93a2c",panel:"#8d98ab",button:"#3d8fe0",wicker:"#d9a04e",wickerDark:"#a96a2e",blanket:"#189a94",rope:"#6b4129",tan:"#c98647",tanLight:"#f0cfa0",nose:"#e58f8a",bandana:"#dd3226",duck:"#ffcb1f",beak:"#f5821e",surf:"#fbeedb",surfPink:"#f27fb3",surfBlue:"#4b9be1",teddy:"#a8713f",teddyLight:"#dfb27c",horn:"#cfa56c",hornTip:"#5b4436",tabby:"#ee9238",tabbyDark:"#b85f1c",rocket:"#e23a2d",flameOut:"#ff8a1c",flameIn:"#ffd23c",frame:"#f27fb4",lens:"#241c2c",gift:"#8f5fd6",ribbon:"#ffc928",jar:"#a9d8e6",jarRim:"#6fb4cc",bread:"#f6dfb2",crust:"#c9843f",snag:"#a4502b",sauce:"#d92b20",fish:"#ff8f3a",fishFin:"#f4682a",stem:"#5a9c3c",stemDark:"#4f8c34",leafy:"#86bf48",petalWhite:"#fbf3e8",petal:"#f37fb4",tulip:"#ea4a5e",wattle:"#fbd02a",wattleLeaf:"#7ea25a",brush:"#df2a3b",brushTip:"#ffb84a",toad:"#e2382d",stalk:"#f3e4cc",blade:"#6fb23f",bladeTip:"#b7dc66",tin:"#c9523a",tinRim:"#9ad4e8",terra:"#c9683c",terraRim:"#dc8150",soil:"#5b3b2b",snap:"#64b53d",snapDark:"#3f8e37",snapPink:"#f0638e",bee:"#ffc41f",beeDark:"#3b2a31",wing:"#e2f1f6",grub:"#9ad14d",grubFoot:"#f5a42d",jungle:"#46a04a",jungleVein:"#8fcf62",picket:"#f8efe1",flutter:"#f58cc2",croc:"#6fa552",crocDark:"#3f7d49",crocPale:"#b9d27e",bark2:"#94604f",bark2Pale:"#bd8465",canopy:"#2f9d62",canopyLight:"#6cc258",palm:"#3fb163",palmDark:"#1f8157",frond:"#7ccb52",frondDark:"#2f9455",vine:"#4c9b45",hib:"#ff7fbe",hibDeep:"#d8488f",moon:"#fbe7ae",moonDent:"#c9a570",moonPink:"#ff9db6",ink:"#3b2a4a",star:"#ffe27a",eyeGold:"#ffc936",iris:"#58c27a",wool:"#fbf4e6",woolDark:"#4a3a44",gust:"#e4eefb",zed:"#f2ecff",fleece:"#fbf3e2",fleeceShade:"#e9dcc4",face:"#e8bd9c",faceLight:"#f4d6bd",hoof:"#6b4a3c",horn2:"#a87a48",skyBoard:"#6fb7e6",grassBoard:"#69ab3c",white2:"#f7f5f0",steel2:"#cfd8e2",tinPale:"#dc6f50",timber:"#b98250",timberDark:"#8c5a35",rail:"#cfa878",railDark:"#a67c50",straw:"#eac25a",strawDark:"#cf9e3c",pine:"#2f7d4d",pinePale:"#4fa35f",down:"#7dbb45",downPale:"#a5d160",downGold:"#dccb5a",downDark:"#5da041",creamWall:"#f4e6c8",tray2:"#f2efe6",posy:"#f48fc0",snow:"#f4f7fc",snowBlue:"#dbe6f5",carrot:"#f2852e",scarf:"#e2453a",cowWhite:"#f8f1e4",cowBlack:"#3b3436",cowBrown:"#a4552f",cowBrown2:"#8a4426",muzzle:"#eda79c",roo2:"#a86d44",rooBelly:"#ecd0ab",rooDark:"#5f4232",joey:"#d69c6c",wombat:"#8f6b53",wombat2:"#6f513e",wombatPale:"#c9a88a",wombatNose:"#3d2c2b",wagonBody:"#dfc08c",wagonRoof:"#f6f1e6",swag:"#5f7f4a",jerry:"#d8402c",taxiBody:"#f8c51f",taxiSign:"#ff9d2e",limoBody:"#f7f3ee",limoRoof:"#ece5da",busTop:"#f7f4ec",busBlue:"#2f7fd0",busGold:"#f9c32b",signRed:"#dd3127",farmRed:"#d92f22",dumpYellow:"#f2a713",dumpDark:"#c47f0c",ore:"#b8482a",oreLight:"#cf6238",digOrange:"#f0781c",digDark:"#4a4453",postRed:"#dc2c22",crate:"#3b8fd8",crateDark:"#2c74b8",whip:"#ff8a1e",hoverRed:"#e23222",hoverYellow:"#fccb22",skirting:"#3a3548",hull:"#6fa8dc",hullPale:"#dfe9f2",shipRed:"#e8402e",starGold:"#ffd23c",hideWhite:"#f8f3e8",hideBlack:"#36303a",cowPink:"#f0a79a",horsey:"#fbf7f2",horseyShade:"#eadff0",maneBlue:"#7cc4ee",manePurple:"#b48be6",manePink:"#f79cc8",maneGold:"#ffd76a",hornGold:"#f8bf2c",camelTan:"#d49a5a",camelLight:"#e8bd84",camelTuft:"#a56a36",rugBlue:"#3a7fc4",rugRed:"#cf3b2c",rugCream:"#f4e2bf",lash:"#4a3226",dodgemPink:"#ef4a95",dodgemGold:"#ffc928",dodgemSeat:"#3f9fd8",totBlue:"#2f9fe0",raceGreen:"#1f8f4c",raceGold:"#ffc61a",quadBlue:"#2f80dc",monsterPurple:"#8a4fd0",monsterLime:"#a6dc2c",spring:"#ffcf2a",vanRed:"#e2281f",parcel:"#cf9d62",parcelBlue:"#6fb6e8",string:"#f3e6cf",engineRed:"#d9241c",checkYellow:"#fbd02a",checkWhite:"#fbf6ea",hose:"#ffd23c",amboWhite:"#fbf7f0",amboOrange:"#f2672a",heart:"#e8303a",plaster:"#eeb98d",plasterPad:"#f8dcc0",lampBlue:"#2f8df2",bullHide:"#9c4a28",bullDark:"#6d2f1c",bullNose:"#5a3430",bullHorn:"#f4e6c6",bullRope:"#f4d9a0",policeWhite:"#fbf8f4",policeBlue:"#2152c4",craneBlue:"#22a6d6",craneGold:"#ffbe1e",hookRed:"#e6382c",jetWhite:"#fbf8f2",jetGreen:"#1f8a5b",jetGold:"#ffc528",jetGrey:"#cfd9e0",jetWindow:"#33506c",jetFan:"#e9eef2",jetInk:"#3a4350",boatOrange:"#ff7420",boatCream:"#fff6e2",boatNavy:"#24457c",boatGlass:"#8fd3ea",teak:"#c98a4e",teakDark:"#8f5a30",motorInk:"#39414f",eskyRed:"#e5402c",donutTan:"#eeb071",donutPink:"#ff86bd",donutWhite:"#fff8ee",donutBlue:"#48b4ea",donutGreen:"#79c94c",donutRed:"#ee4636",handleGold:"#ffcd2e"};var{sin:np,cos:Dv,abs:OE,PI:Vh}=Math,va=(n,e,t)=>{let i=t<=n?0:t>=e?1:(t-n)/(e-n);return i*i*(3-2*i)},FE=480,sl=2*Vh/FE,_r=[[8,1,.9],[2.6,3,2.2]],Nv=34,Bh=[180,330],Hh=[870,1020],ip=204;var kv=5.6,Qn=n=>n<=Bh[0]||n>=Hh[1]?0:Nv*(va(Bh[0],Bh[1],n)-va(Hh[0],Hh[1],n)),li=n=>_r[0][0]*np(_r[0][1]*sl*n+_r[0][2])+_r[1][0]*np(_r[1][1]*sl*n+_r[1][2]),Xl=(n,e)=>li(n)+e*Qn(n),pt={on:!1,shift:0,m:0,lane:0};function br(n,e){let t=pt.on&&n>330&&n<870,i=pt.on?Qn(n):0,s=OE(e)-i,r=0;if(t&&(r=va(0,.9,.5+.5*Dv((n-375)/90*2*Vh))*kv*(1-va(-22,-3,e))*(1-va(34,106,s))+(.5-.5*Dv((n-330)/60*2*Vh))*.9*va(3,22,e)*(1-va(30,70,s))),s>15&&s<104){let o=e<0?0:2.1;r+=va(15,58,s)*(1-va(62,104,s))*(5.2+3.1*np(n*sl*3+o)+1.5*np(n*sl*7+o*2.3))}return r}var js=(n,e)=>{let t=pt.shift-e;return br(t,n-li(t))},Ks=n=>{let e=n.toFixed(9).replace(/0+$/,"");return e.endsWith(".")?e+"0":e},Uv=`
uniform vec2 uHills; /* 0: no hills here. 1: a farm road without the split. 2: with it. And how far run is ahead of the loop */
float hillMid(float s) { return ${Ks(_r[0][0])} * sin(${Ks(_r[0][1]*sl)} * s + ${Ks(_r[0][2])}) + ${Ks(_r[1][0])} * sin(${Ks(_r[1][1]*sl)} * s + ${Ks(_r[1][2])}); }
float hill(vec2 p) {
  float run = uHills.y - p.y, u = p.x - hillMid(run), on = uHills.x > 1.5 ? 1.0 : 0.0, g = on * ${Ks(Nv)} * (smoothstep(${Ks(Bh[0])}, ${Ks(Bh[1])}, run) - smoothstep(${Ks(Hh[0])}, ${Ks(Hh[1])}, run)), inside = on * step(330.0, run) * step(run, 870.0), e = abs(u) - g, side = u < 0.0 ? 0.0 : 2.1;
  float big = smoothstep(0.0, 0.9, 0.5 + 0.5 * cos((run - 375.0) * ${Ks(2*Vh/90)})), low = 0.5 - 0.5 * cos((run - 330.0) * ${Ks(2*Vh/60)});
  return inside * (big * ${Ks(kv)} * (1.0 - smoothstep(-22.0, -3.0, u)) * (1.0 - smoothstep(34.0, 106.0, e)) + low * 0.9 * smoothstep(3.0, 22.0, u) * (1.0 - smoothstep(30.0, 70.0, e))) + smoothstep(15.0, 58.0, e) * (1.0 - smoothstep(62.0, 104.0, e)) * (5.2 + 3.1 * sin(run * ${Ks(sl*3)} + side) + 1.5 * sin(run * ${Ks(sl*7)} + side * 2.3));
}
`;var _a=n=>{let e=[1,3,5].map(t=>parseInt(n.slice(t,t+2),16)/255);return new me(e[0]*e[0],e[1]*e[1],e[2]*e[2])};var Yl=new me(Math.sin(1.08),.1,-Math.cos(1.08)).normalize(),zE="#f2b067",Gn=(...n)=>new me(...n),Qs=[{sky:[Gn(.957,.694,.396),Gn(.892,.7,.462),Gn(.725,.69,.625),Gn(.44,.655,.735),Gn(.285,.615,.755),Gn(1,.885,.63)],light:{uSunC:Gn(1.12,.9,.66),uSkyC:Gn(.4,.42,.56),uGndC:Gn(.46,.24,.16),uRimC:Gn(1,.55,.22),uFogC:_a(zE)},dust:[.8,.29,.12]},{sky:[Gn(.985,.8,.765),Gn(.955,.795,.8),Gn(.825,.79,.86),Gn(.555,.745,.9),Gn(.36,.665,.88),Gn(1,.945,.84)],light:{uSunC:Gn(1.1,.97,.8),uSkyC:Gn(.44,.47,.6),uGndC:Gn(.3,.34,.17),uRimC:Gn(.95,.66,.46),uFogC:_a("#f3cbbd")},dust:[.5,.25,.12]},{sky:[Gn(.975,.62,.66),Gn(.83,.525,.73),Gn(.56,.415,.76),Gn(.34,.335,.69),Gn(.185,.215,.53),Gn(.9,.7,.86)],light:{uSunC:Gn(1,.93,.98),uSkyC:Gn(.46,.46,.76),uGndC:Gn(.27,.27,.34),uRimC:Gn(.85,.66,1),uFogC:_a("#c08fc4")},mist:_a("#d3bfdb"),dust:[.42,.21,.17]},{sky:[Gn(.975,.93,.815),Gn(.9,.915,.87),Gn(.745,.865,.92),Gn(.455,.725,.925),Gn(.255,.59,.88),Gn(1,.965,.84)],light:{uSunC:Gn(1.13,1.02,.82),uSkyC:Gn(.43,.5,.62),uGndC:Gn(.31,.36,.18),uRimC:Gn(.95,.8,.54),uFogC:_a("#dfe5d6")},dust:[.56,.33,.16],dusk:[.36,.26,.34],snow:[Gn(.93,.925,.945),Gn(.89,.905,.94),Gn(.825,.865,.93),Gn(.69,.775,.89),Gn(.56,.675,.84),Gn(.985,.96,.945)]}],ft={uL:{value:new me(...$n)},uSunDir:{value:Yl.clone()},uSunC:{value:Qs[0].light.uSunC.clone()},uSkyC:{value:Qs[0].light.uSkyC.clone()},uGndC:{value:Qs[0].light.uGndC.clone()},uRimC:{value:Qs[0].light.uRimC.clone()},uFogC:{value:Qs[0].light.uFogC.clone()},uTex:{value:null},uDent:{value:null},uBend:{value:0},uHeave:{value:new Li},uHills:{value:new ni},uSnow:{value:0},uSoft:{value:null},uTime:{value:0},uAloft:{value:0},uHigh:{value:0},uUnder:{value:0},uStorm:{value:0},uFlash:{value:0},uShade:{value:1},uDusk:{value:Gn(.36,.15,.27)},uMoon:{value:0},uWet:{value:0},uMist:{value:0},uSky:{value:Qs[0].sky}};function Fv(){let e=new Uint8Array(262144),t=[[8,.55],[21,.3],[47,.15]],i=new Float32Array(4096),s=7;for(let a=0;a<4096;a++)s=s*16807%2147483647,i[a]=s/2147483647;let r=(a,h,y)=>i[a*57+h*911+y*1733+a*h%13*71&4095],o=new Float32Array(256*256*4);for(let[a,h]of t)for(let y=0;y<256;y++){let g=y/256*a,p=Math.floor(g),x=(p+1)%a,_=g-p;_=_*_*(3-2*_);for(let T=0;T<256;T++){let f=T/256*a,m=Math.floor(f),w=(m+1)%a,E=f-m;E=E*E*(3-2*E);for(let M=0;M<4;M++){let A=r(m,p,M+a),S=r(w,p,M+a),d=r(m,x,M+a),b=r(w,x,M+a),N=A+(S-A)*E;o[(y*256+T)*4+M]+=h*(N+(d+(b-d)*E-N)*_)}}}for(let a=0;a<o.length;a++)e[a]=Math.max(0,Math.min(255,o[a]*255));let l=new kr(e,256,256,hr);return l.wrapS=l.wrapT=$a,l.magFilter=ns,l.minFilter=no,l.generateMipmaps=!0,l.anisotropy=2,l.needsUpdate=!0,l}var Xg=n=>n<0?0:n>1?1:n*n*(3-2*n);function zv(){let t=new Float32Array(262144),i=new Float32Array(512*512),s=new Uint8Array(512*512*4),r=11,o=()=>(r=r*16807%2147483647)/2147483647,l=(T,f,m)=>{let w=Float32Array.from({length:f*f},o);for(let E=0;E<512;E++){let M=E/512*f,A=M|0,S=(A+1)%f,d=M-A;d=d*d*(3-2*d);for(let b=0;b<512;b++){let N=b/512*f,R=N|0,C=(R+1)%f,O=N-R;O=O*O*(3-2*O);let D=w[A*f+R],I=w[A*f+C],z=w[S*f+R],G=w[S*f+C],B=D+(I-D)*O;T[E*512+b]+=m*(B+(z+(G-z)*O-B)*d-.5)}}};l(i,5,.75),l(i,13,.45),l(t,7,9),l(t,19,2.2);let a=Array.from({length:6},()=>o()*9);for(let T=0;T<120;T++){let f=o()*6.283,m=Math.cos(f),w=Math.sin(f),E=T%9===2,M=E?48+o()*30:24+o()*30,A=E?19+o()*9:M*(.6+o()*.3),S=Math.floor(o()*512),d=Math.floor(o()*512),b=2.3+o()*2.4,N=(o()-.5)*2.6,R=o()*9,C=T%11===3,O=Math.ceil(M*1.35),D=t[d*512+S];for(let I=-O;I<=O;I++)for(let z=-O;z<=O;z++){let G=(z*m+I*w)/M,B=(I*m-z*w)/A,j=1+.1*Math.sin(Math.atan2(B,G)*2+R)+.06*Math.sin(Math.atan2(B,G)*3+R*2),H=Math.sqrt(G*G+B*B)/j;if(H>1.34)continue;let k=(d+I&511)*512+(S+z&511),J=Xg((1.12-H)/.62)*.82,V=Math.exp(-(H-1.06)*(H-1.06)*26);t[k]+=(D-b*(1-H*H*.8)+N*G-t[k])*J+.42*V,C&&H<.7&&(t[k]+=.17*Xg((.7-H)/.4)*Math.sin(I*1.15+5*Math.exp(-z*z/160)+Math.sin(z*.2+a[T%6])*1.4)*Xg(.5+.7*Math.sin(z*.31+R)+.6*Math.sin(I*.23+R*2)))}}for(let T=0;T<16;T++){let f=o()*512,m=o()*512,w=o()*6.283,E=(o()-.5)*.12,M=7+o()*16;for(let A=0;A<M;A++){w+=E,f+=Math.cos(w),m+=Math.sin(w);let S=Math.sin((A+.5)/M*Math.PI);for(let d=-4;d<=4;d++)for(let b=-4;b<=4;b++){let N=Math.round(f)+b-f,R=Math.round(m)+d-m,C=N*N+R*R;t[(Math.round(m)+d&511)*512+(Math.round(f)+b&511)]-=.16*S*Math.exp(-C/2.6)}}}l(t,59,.4),l(t,101,.16);let h=T=>T/(1+Math.abs(T)*1.7),y=T=>Math.max(0,Math.min(255,Math.round(T*255)));for(let T=0;T<512;T++)for(let f=0;f<512;f++){let m=T*512+f,w=t[T*512+(f+1&511)]-t[T*512+(f-1&511)],E=t[(T+1&511)*512+f]-t[(T-1&511)*512+f];s[m*4]=y(.5+h(w*.44)),s[m*4+1]=y(.5+h(E*.44)),s[m*4+2]=y(.55+t[m]*.045),s[m*4+3]=y(.5+i[m])}let g=new kr(s,512,512,hr);g.wrapS=g.wrapT=$a,g.magFilter=ns,g.minFilter=no,g.generateMipmaps=!0,g.anisotropy=2,g.needsUpdate=!0;let p=512/4,x=new Uint8Array(p*p*4);for(let T=0;T<p;T++)for(let f=0;f<p;f++)for(let m=0;m<4;m++){let w=0;for(let E=-2;E<6;E++)for(let M=-2;M<6;M++)w+=s[((T*4+E&511)*512+(f*4+M&511))*4+m];x[(T*p+f)*4+m]=Math.round(w/64)}let _=new kr(x,p,p,hr);return _.wrapS=_.wrapT=$a,_.magFilter=_.minFilter=ns,_.needsUpdate=!0,ft.uSoft.value=_,g}var Bv=25,rp=36e-5,Hv=n=>ft.uAloft.value?2*Math.sqrt(Math.max(1,n)*ft.uBend.value):0,Yg=(n,e,t)=>ft.uBend.value*Math.max(0,Math.hypot(n-t.x,e-t.z)-Bv)**2,rl=44,Vv=`uniform float uMist; float murk(float d) { return uMist * (0.10 + 0.90 * smoothstep(7.0, ${rl}.0, d)); }`,Wv=12*Math.PI/480,qh=n=>{let e=ft.uHeave.value;return e.x*(.5-.5*Math.cos(n*Wv+e.y))},$g=(n,e,t)=>qh(e)+(ft.uHills.value.x?js(n,e):0)-ft.uHeave.value.z*Math.min(50,Math.max(0,Math.abs(n-t.x)-14))**2,Gh=(n,e,t)=>$g(n,e,t)-Yg(n,e,t),op=`uniform float uBend, uAloft; uniform vec4 uHeave; ${Uv}
#ifdef HIGH
attribute float high;
#endif
vec3 bend(vec3 w, float hang) {
  vec2 q = w.xz - cameraPosition.xz; float r = length(q), d = max(r - ${Bv}.0, 0.0), e = clamp(abs(q.x) - 14.0, 0.0, 50.0);
  #ifndef STIFF
    float up = hang > 0.5 ? 8.4 : clamp(w.y - 1.2, 0.0, 9.0);
    if (uHills.x > 0.5) { if (uHeave.w != 0.0) {
      #ifdef HIGH
        float y = high * 16.0; /* worked out beforehand: summing the hills again for every dot of every flower was most of the farm's work */
      #elif defined(BAKED)
        float y = w.y - hill(w.xz);
      #else
        float y = w.y;
      #endif
      up = clamp(y - 0.25, 0.0, 9.0); up += min(up, 1.1) * 1.3; } } /* flowers nod as well */
    w.z += uHeave.w * 0.11 * (up + hang * 1.5 * max(9.4 - w.y, 0.0)); w.y -= abs(uHeave.w) * up * 0.03;
  #endif
  #ifndef BAKED
    if (uHills.x > 0.5 && uAloft < 0.5) w.y += hill(w.xz);
  #endif
  w.y += (1.0 - uAloft) * uHeave.x * (0.5 - 0.5 * cos(w.z * ${Wv.toFixed(8)} + uHeave.y)) * (1.0 - smoothstep(170.0, 235.0, r)) - uBend * d * d - (1.0 - uAloft) * uHeave.z * e * e; return w;
}
vec3 bend(vec3 w) { return bend(w, 0.0); }
`,BE=`
attribute vec4 nrm; attribute vec4 col;
uniform vec3 uTint; uniform float uFreq, uHaze, uTime, uStorm;
${Vv}
invariant gl_Position; // so pieces drawn in different ways still meet exactly, with no pinholes between them
centroid varying vec3 vN; centroid varying vec3 vC; centroid varying vec3 vS; varying vec3 vV; varying vec2 vUv;
#ifdef ROUND
varying vec3 vO; varying vec3 vM;
#endif
#ifdef COAT
attribute vec2 coat; varying vec2 vW;
#endif
#ifdef NECK
uniform vec3 uP[4];
#endif
${op}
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
  #ifdef COAT
    vW = coat;
  #endif
  gl_Position = projectionMatrix * viewMatrix * w;
}`,HE=`
uniform sampler2D uTex, uDent; uniform vec3 uL, uSunDir, uSunC, uSkyC, uGndC, uRimC, uFogC; uniform float uLump, uGlow, uTime, uFreq, uWet, uSnow; uniform mat4 modelMatrix;
centroid varying vec3 vN; centroid varying vec3 vC; centroid varying vec3 vS; varying vec3 vV; varying vec2 vUv;
#ifdef ROUND
varying vec3 vO; varying vec3 vM;
#endif
#ifdef COAT // a ride with a coat that can be painted, see coat.js
uniform vec3 uCoat, uClimb, uWrap; uniform float uBare, uTrim; uniform vec4 uShape, uAt, uRows; varying vec2 vW;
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
  #ifdef COAT
    p = vO * uAt.w + uAt.xyz;
  #endif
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
    #ifdef COAT
      h = mix((p.z - uShape.x) / uShape.y, (p.y - uShape.z) / uShape.w, side);
      if (uRows.z > 0.0) { v = p.y - abs(p.x); h = p.z < uRows.x ? (p.z - uShape.x) / uRows.z : p.z < uRows.y ? (p.z - uRows.x) / uRows.z : (p.z - uRows.y) / uRows.w; } // a few rows of them, one behind the other, over the top and down the sides without a break
      if (uClimb.y > 0.0) { h = (p.y - uClimb.x) / uClimb.y; v = uWrap.z > 0.0 ? (atan(vO.x, uWrap.x + uWrap.y * vO.y - vO.z) * 0.159155 * uClimb.z - 0.3) / 3.6 : (p.z - abs(p.x) * 0.6) * uClimb.z; } // up from the ground instead, and all the way round, for something with legs
    #endif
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
uniform vec3 uMelt; // how far from the camera the change begins and ends, and 1 for the copy that's going, 0 for the one that's coming
#endif
void main() {
  #ifdef MELT
  float melt = fract(52.9829189 * fract(dot(floor(gl_FragCoord.xy), vec2(0.06711056, 0.00583715)))); // one shape melts into another: this one shows in some dots, the other in the rest
  if ((melt < (abs(vV.z) - uMelt.x) / (uMelt.y - uMelt.x)) == (uMelt.z > 0.5)) discard;
  #endif
  vec3 base = clamp(vC, 0.0, 1.2), lit = clamp(vS, 0.0, 1.0); // (and centroid, above) at the edge of a triangle the chip would otherwise guess past its end, which made white specks
  #ifdef PAINT
    #ifdef COAT
      if (uBare < 0.5) { vec3 fresh = pattern(uCoat) * seam.x * (vW.y * 2.0); base = mix(base, clamp(fresh, 0.0, 1.2), uTrim < 0.5 ? vW.x : uKind > 1.5 && uKind < 2.5 ? smoothstep(0.0, 0.4, vW.x) : smoothstep(0.5, 1.0, vW.x)); }
    #else
    base = pattern(base) * seam.x;
    #endif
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
      vec2 p = vUv * 20.0;
      #ifdef ALONG
        p = p.yx * vec2(12.5 / 13.0, 1.0); // (so that it meets itself again after one time round the loop)
      #endif
      vec4 s1 = texture2D(uDent, vec2(p.x * 0.013 + uTime * 0.004, p.y * 0.075)); float swirl = smoothstep(0.30, 0.72, s1.a + (t2.a - 0.5) * 0.35);
      base = mix(vec3(0.020, 0.165, 0.43), vec3(0.075, 0.37, 0.66), swirl) * (0.80 + 0.40 * s1.z); vec3 rip = vec3(0.5 - s1.x, 0.0, 0.5 - s1.y) * vec3(2.0, 0.0, 5.0);
      #ifdef ALONG // this one runs along the road, not across it
        rip = rip.zyx;
      #endif
      b += rip;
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
  if (uSnow > 0.0) {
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
  }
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
      #ifdef COAT
      if (uKind > 3.5 && vW.x > 0.5) {
      #else
      if (uKind > 3.5) {
      #endif
 float g = max(dot(N, normalize(uL + V)), 0.0); g *= g; g *= g; c = c * 0.92 + vec3(1.0, 0.72, 0.25) * (0.22 * g * lit.y + 0.16 * smoothstep(0.35, 0.95, N.y) + 0.30 * f * f * lit.x); }
    #endif
  #endif
  #ifdef GROUND
    c += (uSkyC + uFogC * 0.5) * (uWet * lit.x * (0.01 + 0.13 * f * f * f * f) * smoothstep(0.35, 0.85, t1.z)); // wet ground catches the sky, mostly on its high spots
  #endif
  c = mix(c, uFogC, lit.z);
  gl_FragColor = vec4(sqrt(max(c, 0.0)), 1.0);
}`,VE={value:0};function vt({tint:n=[1,1,1],lump:e=.5,freq:t=.62,glow:i=0,ground:s=!1,water:r=!1,neck:o=null,paint:l=!1,coat:a=!1,round:h=l,backdrop:y=!1,up:g=!1,haze:p=.3,tracks:x=!1,foam:_=!1,melt:T=!1,baked:f=!1,stiff:m=!1,snowy:w=!1,high:E=!1,rider:M=!1,along:A=!1}={}){let S=new hs({vertexShader:BE,fragmentShader:HE,defines:{},uniforms:{...ft,uAloft:M?ft.uAloft:VE,uTint:{value:new me(...n)},uLump:{value:e},uFreq:{value:t},uGlow:{value:i},uHaze:{value:p}}});return(s||r)&&(S.defines.GROUND=1),r&&(S.defines.WATER=1),A&&(S.defines.ALONG=1),o&&(S.defines.NECK=1,S.uniforms.uP={value:o}),(l||a)&&(S.defines.PAINT=1,S.uniforms.uKind={value:0}),a&&(S.defines.COAT=1),h&&(S.defines.ROUND=1),y&&(S.defines.BACKDROP=1),g&&(S.defines.UP=1),x&&(S.defines.TRACKS=1),_&&(S.defines.FOAM=1),f&&(S.defines.BAKED=1),m&&(S.defines.STIFF=1),w&&(S.defines.SNOWY=1),E&&(S.defines.HIGH=1),T&&(S.defines.MELT=1,S.uniforms.uMelt={value:new me(...T)}),S}function yi(n,e=.62,t=!1){return new hs({defines:t?{BAKED:1,STIFF:1}:{},blending:o0,blendSrc:Eh,blendDst:l0,blendSrcAlpha:Eh,blendDstAlpha:a0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3,uniforms:{map:{value:n},k:{value:e},uShade:ft.uShade,uDusk:ft.uDusk,uBend:ft.uBend,uHeave:ft.uHeave,uHills:ft.uHills,uMist:ft.uMist},vertexShader:`varying vec3 vT; ${op} ${Vv}
    void main(){ mat4 m = modelMatrix;
      #ifdef USE_INSTANCING
        m = m * instanceMatrix;
      #endif
      vec4 w = m * vec4(position,1.0); float edge = sqrt(max(cameraPosition.y, 1.0) / max(uBend, 1e-5) + 625.0); vT = vec3(uv, 1.0 - smoothstep(0.7, 0.97, length(cameraPosition.xz - w.xz) / edge)); vT.z *= 1.0 - murk(distance(cameraPosition, w.xyz)); w.xyz = bend(w.xyz); if (uHills.x > 0.5) { vec3 c = cameraPosition - w.xyz; float l = length(c); w.xyz += c * min(0.5, (0.25 + 0.035 * l) / l); } /* among hills a shadow can be hidden behind one, so its depth counts, but it's held a little towards you, clear of the grass */ gl_Position = projectionMatrix * viewMatrix * w; }`,fragmentShader:"uniform sampler2D map; uniform float k, uShade; uniform vec3 uDusk; varying vec3 vT; void main(){ gl_FragColor = vec4(mix(vec3(1.0), uDusk, texture2D(map, vT.xy).r * k * uShade * vT.z), 1.0); }"})}function qv(){let n=new mt(new vh(1,48,24,0,Math.PI*2,0,Math.PI*.72),new hs({side:Ws,depthWrite:!1,uniforms:{uSoft:ft.uSoft,uSunDir:ft.uSunDir,uFogC:ft.uFogC,uStorm:ft.uStorm,uFlash:ft.uFlash,uMist:ft.uMist,uSky:ft.uSky,uMoon:ft.uMoon,uUnder:ft.uUnder},vertexShader:`varying vec3 vD; varying vec2 vT; void main(){ vD = position; float across = atan(position.x, abs(position.z) + 1e-4); vT = vec2(across * 0.55 + position.y * 0.5, position.y * 1.35 + 0.42); // mirrored behind you, so there's no join
      vec4 p = projectionMatrix * mat4(mat3(viewMatrix)) * vec4(position, 1.0); gl_Position = p.xyww; }`,fragmentShader:`varying vec3 vD; varying vec2 vT; uniform vec3 uSunDir, uFogC; uniform float uStorm, uFlash, uMist, uMoon, uUnder; uniform vec3 uSky[6]; uniform sampler2D uSoft;
      void main(){
        vec3 d = vD; vec4 t = texture2D(uSoft, vT);
        float y = max(d.y + uUnder + (t.a - 0.5) * 0.026 + (t.z - 0.55) * 0.012, 0.0);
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
      }`}));return n.frustumCulled=!1,n.renderOrder=-10,n}function Xh(n){let e=new Uint32Array(n,0,1)[0],t=JSON.parse(new TextDecoder().decode(new Uint8Array(n,4,e))),i=4+e,s={};for(let r in t){if(r==="_spots")continue;let o=t[r],l=new Int16Array(n,i+o.p,o.n*4),a=new Float32Array(o.n*3),h=o.s/32767;for(let y=0;y<o.n;y++)a[y*3]=l[y*4]*h,a[y*3+1]=l[y*4+1]*h,a[y*3+2]=l[y*4+2]*h;s[r]={n:o.n,pos:a,nrm:new Int8Array(n,i+o.r,o.n*4),col:new Uint8Array(n,i+o.c,o.n*4),idx:new Uint16Array(n,i+o.i,o.t)}}return s}function Wt(n){let e=new Zi;return e.setAttribute("position",new bi(n.pos,3)),e.setAttribute("nrm",new bi(n.nrm,4,!0)),e.setAttribute("col",new bi(n.col,4,!0)),n.high&&e.setAttribute("high",new bi(n.high,1,!0)),e.setIndex(new bi(n.idx,1)),e.computeBoundingSphere(),e}function Ri(n){let e=0,t=0;for(let o of n)e+=o.m.n,t+=o.m.idx.length;let i={n:e,pos:new Float32Array(e*3),nrm:new Int8Array(e*4),col:new Uint8Array(e*4),idx:e>65535?new Uint32Array(t):new Uint16Array(t)};n.some(o=>o.foot!==void 0)&&(i.high=new Uint16Array(e));let s=0,r=0;for(let{m:o,x:l=0,y:a=0,z:h=0,s:y=1,r:g=0,tint:p=1,foot:x=0}of n){let _=Math.cos(g)*y,T=Math.sin(g)*y,f=Math.cos(g),m=Math.sin(g);for(let w=0;w<o.n;w++){let E=s+w,M=o.pos[w*3],A=o.pos[w*3+2],S=o.nrm[w*4],d=o.nrm[w*4+2];i.pos[E*3]=M*_+A*T+l,i.pos[E*3+1]=o.pos[w*3+1]*y+a,i.pos[E*3+2]=A*_-M*T+h,i.high&&(i.high[E]=Math.max(0,Math.min(1,(i.pos[E*3+1]-x)/16))*65535),i.nrm[E*4]=S*f+d*m,i.nrm[E*4+1]=o.nrm[w*4+1],i.nrm[E*4+2]=d*f-S*m,i.nrm[E*4+3]=o.nrm[w*4+3];for(let b=0;b<3;b++)i.col[E*4+b]=Math.min(255,o.col[w*4+b]*p);i.col[E*4+3]=o.col[w*4+3]}for(let w=0;w<o.idx.length;w++)i.idx[r+w]=o.idx[w]+s;s+=o.n,r+=o.idx.length}return i}function ap(n){let e=n.slice().sort((a,h)=>(h.key??h.z??0)-(a.key??a.z??0)),t=Ri(e),i=e.length,s={z0:new Float32Array(i),z1:new Float32Array(i),x0:new Float32Array(i),x1:new Float32Array(i),at:new Uint32Array(i+1)},r=0,o=0;e.forEach(({m:a},h)=>{let y=1e9,g=-1e9,p=1e9,x=-1e9;for(let _=r;_<r+a.n;_++){let T=t.pos[_*3],f=t.pos[_*3+2];f<y&&(y=f),f>g&&(g=f),T<p&&(p=T),T>x&&(x=T)}s.x0[h]=p,s.x1[h]=x,s.z0[h]=y,s.z1[h]=g,r+=a.n,s.at[h+1]=o+=a.idx.length});let l=Wt(t);return l.marks=s,l}function lp(n,e=3){let t=n.idx.length/3,i=new Int16Array(t),s=new Float32Array(t),r=1e9,o=-1e9;for(let p=0;p<t;p++){let[x,_,T]=[0,1,2].map(f=>n.pos[n.idx[p*3+f]*3+2]);s[p]=Math.min(x,_,T),i[p]=Math.floor(-Math.max(x,_,T)/e),r=Math.min(r,i[p]),o=Math.max(o,i[p])}let l=o-r+1,a={z0:new Float32Array(l).fill(1e9),z1:new Float32Array(l),at:new Uint32Array(l+1)},h=new n.idx.constructor(n.idx.length);for(let p=0;p<t;p++)a.at[i[p]-r+1]+=3;for(let p=0;p<l;p++)a.at[p+1]+=a.at[p];let y=a.at.slice();for(let p=0;p<t;p++){let x=i[p]-r;h.set(n.idx.subarray(p*3,p*3+3),y[x]),y[x]+=3,a.z0[x]=Math.min(a.z0[x],s[p])}for(let p=0;p<l;p++)a.z1[p]=-(p+r)*e;let g=Wt({...n,idx:h});return g.marks=a,g}var bo=[0,0],Wh=({z0:n,z1:e},t,i,s=0,r=n.length)=>{for(;s<r&&(n[s]>i||e[s]<t);)s++;for(;r>s&&(n[r-1]>i||e[r-1]<t);)r--;return bo[0]=s,bo[1]=r,r>s},Ov=({x0:n,x1:e,z0:t,z1:i},s,r,o)=>{for(let[l,a,h]of o)if(l*(l>0?e[s]:n[s])+a*((a>0?i[s]:t[s])+r)+h<-2.5)return!1;return!0},WE=(n,e,{sides:t})=>{let[i,s]=bo;for(;i<s&&!Ov(n,i,e,t);)i++;for(;s>i&&!Ov(n,s-1,e,t);)s--;return bo[0]=i,bo[1]=s,s>i},Go=new me,sp=new me;function Gv(n,e,t){let i=n.position.z,s=i,r=i;n.updateMatrixWorld(),n.getWorldDirection(sp);for(let a of[-1,1])for(let h of[-1,1]){Go.set(a,h,.5).unproject(n).sub(n.position);let y=i+Go.z*e/Go.dot(sp);s=Math.min(s,y),r=Math.max(r,y)}t.lo=s-3,t.hi=r+3,t.z=i;let{x:o,y:l}=n.position;for(let a of[0,1]){let h=0,y=0,g=-1e9;for(let x of[-1,1]){Go.set(a?1:-1,x,.5).unproject(n).sub(n.position);let _=Math.hypot(Go.x,Go.z),T=(a?Go.z:-Go.z)/_,f=(a?-Go.x:Go.x)/_,m=T*sp.x+f*sp.z;m>g&&(g=m,h=T,y=f)}let p=t.sides[a];p[0]=h,p[1]=y,p[2]=-(h*o+y*i)}return t}function Xv(n,e,{lo:t,hi:i}){if(Wh(n.geometry.marks,t-e,i-e)){let{at:s}=n.geometry.marks;n.geometry.setDrawRange(s[bo[0]],s[bo[1]]-s[bo[0]]),n.visible=!0}else n.visible=!1}function cp(n,e,t,i,s,r,o,l){let a=n.geometry,h=a.marks,y=t.z-e,g=Math.max(t.lo-e,s&&!i?y+s:y-r),p=Math.min(t.hi-e,s&&i?y-s:y+r);if(!Wh(h,g,p)||!WE(h,e,t)){n.visible=!1;return}let[x,_]=bo,T=_,f=_,m=_,w=_;o&&Wh(h,i?y-o[1]:-1e9,i?1e9:y+o[1],x,_)&&([T,f]=bo),l&&(i?Wh(h,-1e9,y-l[0],x,_):Wh(h,y+l[0],1e9,x,_))&&([m,w]=bo);let E=n.pool||=Array.from({length:5},()=>({start:0,count:0,materialIndex:0})),M=a.groups,A=0,S=x;for(M.length=0;S<_&&A<5;){let d=S>=T&&S<f,b=!d&&S>=m&&S<w,N=d?1:b?n.material.length>2?2:1:0,R=_;for(let O of[T,f,m,w])O>S&&O<R&&(R=O);let C=E[A];A&&E[A-1].materialIndex===N?E[A-1].count+=h.at[R]-h.at[S]:(C.start=h.at[S],C.count=h.at[R]-h.at[S],C.materialIndex=N,M.push(C),A++),S=R}n.visible=!0}var gn=480,Ht=60,fi=4.7,er=450,$v=8,$l=205,$o=275,zr=160,dr=62,Yv=(n,e)=>(n=(n%gn+gn)%gn,Math.abs(n-er)<17||Math.abs(n-dr)<5&&Math.abs(e)<17||Math.abs(n-$l)<17&&Math.abs(e)<24||Math.abs(n-$o)<14&&e>2&&e<15||Math.abs(n-zr)<14&&Math.abs(e)<9),ba=Math.PI*2/gn,Jv=[[[15,1,0],[6,3,1]],[[9,2,.6],[4.5,3,2.4]],[[12,2,.5236],[4,5,.5236]],_r],[ol,al]=Jv[0],wo=n=>{[ol,al]=Jv[n]},vn=n=>ol[0]*Math.sin(ol[1]*ba*n+ol[2])+al[0]*Math.sin(al[1]*ba*n+al[2])+(pt.m?pt.m*Qn(n+pt.shift):0),ks=n=>ol[0]*ol[1]*ba*Math.cos(ol[1]*ba*n+ol[2])+al[0]*al[1]*ba*Math.cos(al[1]*ba*n+al[2])+(pt.m?pt.m*(Qn(n+pt.shift+.5)-Qn(n+pt.shift-.5)):0),os=n=>()=>(n=n*16807%2147483647,n/2147483647),fu=(n,e)=>.22*Math.sin(ba*17*n+e)+.14*Math.sin(ba*41*n+e*2.3)+.075*Math.sin(ba*97*n+e*5.1),ei=n=>[1,3,5].map(e=>parseInt(n.slice(e,e+2),16)),Jg=ei("#ff9d5c"),Zv=ei("#c45f40"),qE=ei("#ad4f36"),GE=ei("#db7a50"),XE=[Jg,Zv,qE,GE],Zg=([n,e,t,i])=>[[-fi-.16,0,.15,n,1],[-fi-.03,.02,1.1,n,1],[-fi,.05,1.5,i,1],[-fi+.14,.13,.55,i,1],[-fi+.36,.15,-.1,e,1],[-fi+.68,.07,-.32,e,1],[-fi+1.15,0,-.04,e,1],[-1.62,.02,.1,e],[-1.42,.02,-.55,e,0,.3],[-1.28,0,-.2,t,0,1],[-.68,0,.2,t,0,1],[-.54,.02,.55,e,0,.3],[-.34,.02,-.1,e],[.34,.02,.1,e],[.54,.02,-.55,e,0,.3],[.68,0,-.2,t,0,1],[1.28,0,.2,t,0,1],[1.42,.02,.55,e,0,.3],[1.62,.02,-.1,e],[fi-1.15,0,.04,e,2],[fi-.68,.07,.32,e,2],[fi-.36,.15,.1,e,2],[fi-.14,.13,-.55,i,2],[fi,.05,-1.5,i,2],[fi+.03,.02,-1.1,n,2],[fi+.16,0,-.15,n,2]];function Yh(n,e,t=XE,i=!0,s=[75,52,32,14]){let r=t[0],o=[...s.map(x=>[-x,0,0,r]),...Zg(t),...s.slice().reverse().map(x=>[x,0,0,r])],l=(e+1)*o.length,a=new Float32Array(l*3),h=new Int8Array(l*4),y=new Uint8Array(l*4),g=[],p=0;for(let x=0;x<=e;x++)for(let _=0;_<o.length;_++,p++){let T=n*Ht+x/e*Ht,[f,m,w,E,M,A=0]=o[_],S=i?Math.min(1,Math.max(0,(Math.abs((T%gn+gn)%gn-er)-9.6)/3)):1,d=m*S,b=w*S;a.set([vn(T)+f+(M?fu(T,M):0),d,-x/e*Ht],p*3);let N=Math.hypot(b,1);if(h.set([-b/N*127,127/N,0,127-32*A],p*4),y.set([E[0],E[1],E[2],255],p*4),x<e&&_<o.length-1){let R=p,C=p+o.length;g.push(R,R+1,C,C,R+1,C+1)}}return{n:l,pos:a,nrm:h,col:y,idx:new Uint16Array(g)}}function $h(){let i=gn/.25,s=new Uint8Array(93*i),r=(o,l)=>l<-46||l>46?0:s[(o%i+i)%i*93+l+46];return{press(o,l){let a=o.attributes.position.array,h=o.index.array;for(let y=0;y<h.length;y+=3){let g=h[y]*3,p=h[y+1]*3,x=h[y+2]*3,_=a[g+1],T=a[p+1],f=a[x+1];if(Math.max(_,T,f)<.012)continue;let m=a[g],w=a[p],E=a[x],M=-a[g+2],A=-a[p+2],S=-a[x+2],d=(A-S)*(m-E)+(E-w)*(M-S);if(!(Math.abs(d)<1e-9))for(let b=Math.ceil(Math.min(M,A,S)/.25);b<=Math.max(M,A,S)/.25;b++){let N=b*.25,R=vn(l*Ht+N);for(let C=Math.max(-46,Math.ceil((Math.min(m,w,E)-R)/.25));C<=Math.min(46,(Math.max(m,w,E)-R)/.25);C++){let O=R+C*.25,D=((A-S)*(O-E)+(E-w)*(N-S))/d,I=((S-M)*(O-E)+(m-E)*(N-S))/d;if(D<-.001||I<-.001||D+I>1.001)continue;let z=Math.round((D*_+I*T+(1-D-I)*f)*500),G=((b+l*Ht/.25)%i+i)%i*93+C+46;z>s[G]&&(s[G]=Math.min(255,z))}}}},at(o,l){let a=o/.25,h=l/.25,y=Math.floor(a),g=Math.floor(h),p=a-y,x=h-g;return((r(y,g)*(1-x)+r(y,g+1)*x)*(1-p)+(r(y+1,g)*(1-x)+r(y+1,g+1)*x)*p)/500}}}var up=n=>er+6*Math.sin(n*.03)*Math.min(1,Math.abs(n)/14),hp=n=>$v+1.4*Math.sin(n*.06+1)*Math.min(1,Math.abs(n)/10);function YE(n){let e=[230,185,145,115,92,75,60,52,45,39,34,29,25,21,18,15,12.5,10,8,6,fi+.01,fi,3,1.5],t=[...e.map(f=>-f),0,...e.slice().reverse()],i=ei("#c98350"),s=ei("#9c4a30"),r=ei("#3f9fd8"),o=ei("#2f86c6"),l=up,a=hp,h=[],y=[],g=[],p=[],x=(f,m,w,E,M)=>{let A=Math.abs(m)<fi+.1&&Math.abs(m)>fi-.1;h.push(vn(f)+m+(A?fu(f,m<0?1:2):0),w,-(f-420));let S=Math.hypot(1,E);y.push(0,127/S,E/S*127,127),g.push(...M,255)},_=f=>{let m=h.length/3;f.forEach((w,E)=>t.forEach((M,A)=>{if(w(M),E&&A){let S=m+E*t.length+A,d=S-t.length,b=h[S*3+2]<h[d*3+2];p.push(...b?[d-1,d,S-1,d,S,S-1]:[d-1,S-1,d,d,S-1,S])}}))},T=f=>Math.abs(f)<=fi;if(n)_([-1,-.6,0,.6,1].map(f=>m=>x(l(m)+f*(a(m)-.1),m,.075,0,Math.abs(f)===1?r:o)));else for(let f of[-1,1])_([[3.6,-.03,0],[2.2,.1,-.1],[1.1,.2,0],[.3,.13,.35],[-.5,-.06,.3]].map(([m,w,E],M)=>A=>x(l(A)+f*(a(A)+m),A,w<0?w:w*(T(A)?.45:1),E*f*(T(A)?.5:1),T(A)?M>2?s:Zv:M>2?i:Jg)));return{n:h.length/3,pos:new Float32Array(h),nrm:new Int8Array(y),col:new Uint8Array(g),idx:new Uint16Array(p)}}function Xo(n,e,t,i,s,r){let o=(t+1)*i,l={n:o,pos:new Float32Array(o*3),nrm:new Int8Array(o*4),col:new Uint8Array(o*4),idx:new Uint16Array(t*(i-1)*6)},a=ei(s),h=ei(r),y=(g,p)=>{let x=Math.min(1,Math.max(0,g/t)),_=n(x),T=n(Math.min(1,x+.01)),f=n(Math.max(0,x-.01)),m=T[0]-f[0],w=T[1]-f[1],E=Math.hypot(m,w)||1,M=-.25+p/(i-1)*(Math.PI+.5),A=e(x,M);return[_[0]-w/E*Math.cos(M)*A,Math.sin(M)*A*.82,_[1]+m/E*Math.cos(M)*A]};for(let g=0,p=0,x=0;g<=t;g++)for(let _=0;_<i;_++,p++){let T=y(g,_),f=y(Math.max(0,g-.3),_),m=y(Math.min(t,g+.3),_),w=y(g,_-.3),E=y(g,_+.3),M=m.map((N,R)=>N-f[R]),A=E.map((N,R)=>N-w[R]),S=[M[1]*A[2]-M[2]*A[1],M[2]*A[0]-M[0]*A[2],M[0]*A[1]-M[1]*A[0]],d=Math.hypot(...S)||1;S=S.map(N=>N/d),S[1]<0&&_>0&&_<i-1&&(S=S.map(N=>-N));let b=Math.min(1,Math.max(0,1.15-T[1]/(e(.5,1.5)*.6)));l.pos.set(T,p*3),l.nrm.set([S[0]*127,S[1]*127,S[2]*127,127-b*45],p*4),l.col.set([...a.map((N,R)=>N+(h[R]-N)*b),255-b*105],p*4),g&&_&&(l.idx.set([p-i-1,p-1,p-i,p-i,p-1,p],x),x+=6)}return l}function Kg(n=0){let e=os(77),t=[];for(let i=0;i<4;i++)for(let s=-64+e()*5;s<64;s+=6.4+e()*3.6){let r=up(s)+((i-1.5)/1.9+(e()-.5)*.12)*(hp(s)-.6),o=1.5+e()*1.5,l=e()*9,a=(e()-.5)*.22,h=.2+e()*.1,y=Math.abs(s)<36,g=p=>.3*Math.sin((p*2-1)*2.4+l);for(let p of[0,1]){let x=o*(p?.78:1),_=p?-.3-h*.5:0;t.push({m:Xo(T=>[-Math.cos(T*Math.PI)*x+_*.7,g(.5-.5*Math.cos(T*Math.PI))+_],(T,f)=>h*(p?1.05:1)*Math.sqrt(Math.sin(T*Math.PI))*(1-.25*Math.cos(T*Math.PI)**2)*(1+.13*Math.sin(T*9+l)+.08*Math.sin(T*17+f*2+l))+.004,y?11:7,y?6:5,p?"#4fa3d8":"#a3d3ea","#2f7fbd"),x:vn(r)+s,y:.075,z:-(r-420),r:a})}}if(n){for(let i=t.length;i--;)Math.abs(t[i].x-vn(420-t[i].z))<n+2.2&&t.splice(i,1);for(let i of[-1,1])for(let s of[-1,1])t.push({m:Xo(r=>{let o=s*(n+r*(66-n)),l=up(o)+i*(hp(o)+.04+.07*Math.sin(o*1.7+i));return[vn(l)+o,-(l-420)]},(r,o)=>{let l=s*(n+r*(66-n));return .27*(1+.16*Math.sin(l*2.1+i)+.12*Math.sin(l*3.3+i*2+o))*Math.min(1,(66.3-Math.abs(l))/6,r*14+.05)},80,5,"#9fd0e8","#4a92c4"),y:.045})}else for(let i of[-1,1])t.push({m:Xo(s=>{let r=-66+s*132,o=up(r)+i*(hp(r)+.04+.07*Math.sin(r*1.7+i));return[vn(o)+r,-(o-420)]},(s,r)=>{let o=-66+s*132;return .25*(1+.16*Math.sin(o*2.1+i)+.12*Math.sin(o*3.3+i*2+r)+.06*Math.sin(o*.7))*Math.min(1,(66.3-Math.abs(o))/6)},180,5,"#9fd0e8","#4a92c4"),y:.045});return Ri(t)}function $E(){let n=[];for(let e of[-1,1])for(let t of[-1,1]){let i=$v+.35,s=15,r=Xo(o=>{let l=er+t*JE(i,s,o);return[vn(l)+e*(fi-.3)+fu(l,e<0?1:2),-(l-420)]},o=>.36*Math.min(1,o*7+.35,(1-o)*2.2+.1)*(1+.07*Math.sin(o*11+e+t)),18,7,"#cd6847","#c86244");for(let o=3;o<r.nrm.length;o+=4)r.nrm[o]=127,r.col[o]=255;n.push({m:r,y:-.13})}return n}var JE=(n,e,t)=>n+(e-n)*t;function Yo(n,e,t,i=e,s=!1){let r=os(n*7919+13),o=[2,3,5].map(T=>[T,r()*6.283,.13/Math.sqrt(T)*(.6+.8*r())]),l=s?9:18,a=s?[[1,.2,.5]]:[[1,-.02,1.4],[.975,.7,.8],[.9,1,.08]],h=[],y=[],g=[],p=[];a.forEach(([T,f,m],w)=>{for(let E=0;E<=l;E++){let M=E/l*Math.PI*2,A=T*o.reduce((d,[b,N,R])=>d+R*Math.sin(b*M+N),1),S=Math.hypot(1,m);if(h.push(Math.cos(M)*A,f*t,Math.sin(M)*A*.8),y.push(Math.cos(M)*m/S*127,127/S,Math.sin(M)*m/S*127,127),g.push(...w<2?i:e,w?255:190),w&&E<l){let d=w*(l+1)+E,b=d-l-1;p.push(b,d,b+1,b+1,d,d+1)}}});let x=h.length/3,_=(a.length-1)*(l+1);h.push(0,t*.92,0),y.push(0,127,0,127),g.push(...e,255);for(let T=0;T<l;T++)p.push(_+T,x,_+T+1);return{n:x+1,pos:new Float32Array(h),nrm:new Int8Array(y),col:new Uint8Array(g),idx:new Uint16Array(p)}}function jg(n,e,t=nl,i=1){if(i>1)return ZE(n,e,t,i);let s=n.length,r=new Float32Array(s*12),o=new Float32Array(s*8),l=new Uint16Array(s*6);n.forEach(({name:h,x:y,z:g,s:p},x)=>{let _=t[h]*p,T=e.indexOf(h),f=T%4/4,m=1-(T>>2)/4,[w,E,M,A]=zh[h];[[w,E],[M,E],[M,A],[w,A]].forEach(([S,d],b)=>{r.set([y+S*_,.02,g+d*_],(x*4+b)*3),o.set([f+(S+1)/8,m-(d+1)/8],(x*4+b)*2)}),l.set([0,2,1,0,3,2].map(S=>S+x*4),x*6)});let a=new Zi;return a.setAttribute("position",new bi(r,3)),a.setAttribute("uv",new bi(o,2)),a.setIndex(new bi(l,1)),a.computeBoundingSphere(),a}function ZE(n,e,t,i){let s=[],r=[],o=[];for(let{name:a,x:h,z:y,s:g}of n){let p=t[a]*g,x=e.indexOf(a),_=s.length/3,[T,f,m,w]=zh[a],E=p*(m-T)>7?i:p>4?2:1;for(let M=0;M<=E;M++)for(let A=0;A<=E;A++){let S=T+A/E*(m-T),d=f+M/E*(w-f);if(s.push(h+S*p,.02,y+d*p),r.push(x%4/4+(S+1)/8,1-(x>>2)/4-(d+1)/8),A<E&&M<E){let b=_+M*(E+1)+A,N=b+E+1;o.push(b,N,b+1,b+1,N,N+1)}}}let l=new Zi;return l.setAttribute("position",new bi(new Float32Array(s),3)),l.setAttribute("uv",new bi(new Float32Array(r),2)),l.setIndex(s.length/3>65535?new bi(new Uint32Array(o),1):new bi(new Uint16Array(o),1)),l.computeBoundingSphere(),l}function Jl(n,e){let i=[],s=[],r=[],o=[],l=[30,50,70,90,110,130,155,190,240,320];l.forEach((h,y)=>{for(let g=0;g<=40;g++){let p=g/40*Math.PI*2;if(i.push(Math.sin(p)*h,-.3,-Math.cos(p)*h),s.push(0,127,0,127),r.push(...n,255),y<l.length-1&&g<40){let x=y*41+g,_=x+40+1;o.push(x,x+1,_,_,x+1,_+1)}}});let a=new mt(Wt({pos:new Float32Array(i),nrm:new Int8Array(s),col:new Uint8Array(r),idx:new Uint16Array(o)}),e);return a.frustumCulled=!1,a.renderOrder=-8,a}function Kv(n,e,t){let i=$h(),s={ground:vt({ground:!0,lump:.5}),floor:vt({ground:!0,tracks:!0,lump:.5}),dunes:vt({round:!0,lump:.55,freq:.085}),stuff:vt({lump:.5,freq:.24}),back:vt({backdrop:!0,round:!0,lump:.6,freq:.014,haze:.06}),foam:vt({foam:!0,round:!0,lump:.6,freq:.3}),shade:yi(t,.6)};s.shade.depthTest=!1,s.dunes.uniforms.uTint=s.floor.uniforms.uTint=s.ground.uniforms.uTint;let r=new Ct;n.add(r);let o=vt({water:!0,lump:.5}),l=vt({ground:!0,lump:.4}),a=Object.keys(nl),h=[],y=[],g=null,p=null,x=ei("#3f97cc"),_=ei("#7cc3e6");for(let d=0;d<gn/Ht;d++){let b=os(1e3+d*77),N=[],R=[],C=[],O=[],D=[],I=os(500+d*131),z=(V,q,X,ce,fe,u,se=.25)=>{for(let qe=0;qe<12;qe++){let Ke=b()*Ht,je=d*Ht+Ke,Et=q*(X+(ce-X)*Math.pow(b(),1.4)),Pt=fe+(u-fe)*b(),bt=vn(je)+Et,Rt=-Ke,Xe=(V.startsWith("gum")?5.5:1.6)*Pt;if(!(Yv(je,Et)||Math.abs(Et)-Math.abs(ks(je))*2<X-.5||N.some(we=>Math.hypot(we.x-bt,we.z-Rt)<Xe+we.room))){N.push({n:V,x:bt,z:Rt,s:Pt,r:(b()-.5)*se*2,tint:.94+b()*.1,room:Xe*.6}),nl[V]&&R.push({name:V,x:bt,z:Rt,s:Pt});return}}},G=()=>b()<.5?-1:1,B=V=>V[Math.floor(b()*V.length)];for(let V of[-1,1])if(I()<.75){let q=I()*Ht,X=d*Ht+q,ce=V*(34+I()*22),fe=.8+I()*.6;if(Math.abs((X%gn+gn)%gn-er)<32)continue;let u=vn(X)+ce;N.push({x:u,z:-q,room:11*fe}),O.push({x:u,z:-q,s:fe,r:(I()-.5)*.9}),R.push({name:"dune",x:u,z:-q,s:fe})}for(let V=0;V<13;V++){let q=I()*Ht,X=d*Ht+q,ce=1.6+I()*I()*5,fe=I()<.5?-1:1,u=fe*(fi+3.6+ce*1.3+I()*34);if(Math.abs((X%gn+gn)%gn-er)<14+ce*1.3||Math.abs(u)-Math.abs(ks(X))*ce<fi+ce*1.3)continue;let se=[[238,124,68],[255,184,122],[226,112,62],[255,172,104]][Math.floor(I()*4)];C.push({m:Yo(d*20+V,se,.15/ce),x:vn(X)+u,z:-q,s:ce,r:I()*6})}for(let V=0;V<5;V++){let q=(V+.2+I()*.6)*Ht/5,X=d*Ht+q,ce=.7+I()*.9,fe=(I()-.5)*2*(V%2?9:3.6);Yv(X,fe)||(D.push({m:Yo(d*9+V+700,x,.06/ce,_),x:vn(X)+fe,z:-q,s:ce,r:I()*6,y:.012}),y.push({s:X,o:fe,r:ce}))}for(let V=0;V<6;V++)z(B(["gum1","gum2","gum3"]),V%2?1:-1,12,52,.85,1.2);for(let V=0;V<13;V++)z("spinifex",G(),11,34,.8,1.45,3);for(let V=0;V<4;V++)z(B(["rock1","rock2"]),V%2?1:-1,12.8,28,.7,1.7);z("mound",G(),13,26,.9,1.3);for(let V=0;V<26;V++){let q=b()*Ht,X=d*Ht+q,ce=G(),fe=ce*(fi+.5+b()*b()*6.5),u=.12+b()*.24,se=b()<.5?[205,98,62]:[240,188,138];Math.abs(X-er)<13||N.push({n:"crumb",c:se,x:vn(X)+fe,y:u*.25,z:-q,s:u,r:b()*6,room:0})}let j=new Ct,H=["","Far"].map(V=>{let q=new Ct,X=new mt(Wt(Ri([{m:Yh(d,V?24:60)},...C,...d===Math.floor(er/Ht)?$E():[]])),s.floor);if(X.renderOrder=-7,V||i.press(X.geometry,d),q.add(X,new mt(Wt(Ri(N.filter(ce=>ce.n).map(({n:ce,c:fe,...u})=>{let se=e[ce+V];return{...u,m:fe?{...se,col:se.col.map((qe,Ke)=>(Ke&3)===3?qe:fe[Ke&3])}:se}}))),s.stuff)),O.length){let ce=new mt(Wt(Ri(O.map(fe=>({...fe,m:e["dune"+V]})))),s.dunes);ce.renderOrder=-1,q.add(ce)}return j.add(q),q}),k=new mt(jg(R,a),s.shade);if(k.renderOrder=-4,j.add(k),d===Math.floor(er/Ht)&&(g=new mt(Wt(Kg()),s.foam),g.frustumCulled=!1,j.add(g)),d===Math.floor(er/Ht))for(let V of[!1,!0]){let q=new mt(Wt(YE(V)),V?o:s.ground);q.renderOrder=V?-5:-6,j.add(q),V&&(p=q)}let J=new mt(Wt(Ri(D)),l);J.renderOrder=-5,J.visible=!1,j.add(J),r.add(j),h.push({g:j,detail:H,pool:J})}let T=os(5),f=[];[[-.75,1,1],[-.2,2,.9],[.3,1,1.25],[.62,2,1.25],[1.25,1,.9],[1.9,2,1.1],[2.5,1,1.05],[3.1,2,1],[3.7,1,1.1],[4.35,2,1.2],[4.95,1,.8]].forEach(([d,b,N])=>f.push({m:e["hill"+b],x:Math.sin(d)*265,z:-Math.cos(d)*265,y:5,s:N,r:-d}));let m=new Ct;for(let d of f){let b=new mt(Wt(Ri([d])),s.back);b.renderOrder=-9,m.add(b)}let w=[];for(let d=0;d<11;d++){let b=d/11*6.283+T()*.3-.2,N=(d%3?30:48)+T()*20;w.push({m:e[d%2?"cloud1":"cloud2"],x:Math.sin(b)*270,y:N,z:-Math.cos(b)*270,s:1.5+T()*1,r:-b})}let E=new mt(Wt(Ri(w)),vt({backdrop:!0,up:!0,round:!0,lump:.7,freq:.05,haze:.05,glow:.1}));E.frustumCulled=!1;let M=Jl(Jg,s.ground),A=!1,S=!1;return E.renderOrder=-9,r.add(m,E,M),{root:r,ground:s.ground,clouds:E.material,pools:y,under:i,chunks:h,cross:{water:p,foam:g},foggy(d){S=d,m.visible=E.visible=!d},rainy(d){for(let b of h)b.pool.visible=A||d},update(d,b,N,R=!1,C=!1){let O=R?380:130,D=R?-240:-Ht-40,I=R?-360:-Ht-18;for(let G=0;G<h.length;G++){let B=C?d-(G+1)*Ht:G*Ht-d;B-=Math.floor((B+O)/gn)*gn;let j=h[G],H=B>62||B<D;j.g.position.z=C?B+Ht-d:-(d+B),j.g.visible=A||(S?B<rl+8&&B>I:B<(b.y>14?345:300)&&B>I),j.detail[0].visible=A||!H,j.detail[1].visible=A||H}let z=g.parent.position.z-b.z;g.visible=A||(R||C?z>-62&&z<220:z>-220&&z<62),m.position.set(b.x*.85,0,b.z),M.position.set(b.x,0,b.z),E.position.copy(m.position),E.rotation.y=N*.002},showAll(d){A=d,d&&(m.visible=E.visible=!0);for(let b of h)b.pool.visible=d;for(let b of h)b.g.traverse(N=>{N.frustumCulled=!d})}}}var jv=[250,244,250,246,244,234,250,245,251,247,249,235,252,243,247,245],Qv=[293,289,243,278,291,311,258,272,267,298,284,258,271,293,261,271],e2=[999,999,339,307,295,308,282,370,321,372,299,370,312,274,341,999,195,225,255,285,243,293,339,265,290,263,339,291,300,284,340,302,290,238,340,313,328,259,320,371,297,306,258,371];var{sin:Jh,cos:Zh,abs:wr,min:wC,max:SC,floor:fp,PI:Qg,hypot:t2}=Math;var s2=ei("#8cc04c"),KE=[s2,ei("#a86d47"),ei("#93593a"),ei("#c18a5c")],r2=[[120,178,66],[160,207,92],[110,168,62],[172,214,104]],Zl=[{at:120,side:1},{at:475,side:-1},{at:860,side:1}],wa=[{at:370,dir:1},{at:590,dir:-1},{at:950,dir:1}],du=(n,e)=>{let t=wr(((n-e)%gn+gn)%gn);return Math.min(t,gn-t)},n2=(n,e)=>du(n,dr)<5&&wr(e)<13||du(n,$l)<17&&wr(e)<24||du(n,$o)<14&&e>2&&e<15||du(n,zr)<14&&wr(e)<9||wa.some(t=>du(n,t.at)<5&&wr(e)<19)||Zl.some(t=>du(n,t.at)<7&&wr(e)<14),Br=(n,e,t)=>{let i=ei(fr[e]),s=ei(t),r=n.col.slice();for(let o=0;o<r.length;o+=4)wr(r[o]-i[0])+wr(r[o+1]-i[1])+wr(r[o+2]-i[2])<24&&(r[o]=s[0],r[o+1]=s[1],r[o+2]=s[2]);return{...n,col:r}},jE="#f37fb4",QE="#a67be2",eT="#5ea9ee",tT=24,nT={bloom:["petal",jE,QE,eT,"#ff9d4d"],tulip:["tulip","#ea4a5e","#ffca3c","#f58cc2","#8f6fe0"],toadstool:["toad","#e2382d","#9b62d2","#f08a3c"],daisy:["petalWhite","#fbf3e8","#ffd9ea"]},i2=(n,e)=>({...n,col:n.col.map((t,i)=>(i&3)===3?t:e[i&3])});function e1(n,{k:e,under:t,mats:i,models:s,kinds:r,shadows:o,blue:l,items:a,dark:h,pads:y,humps:g=[],wet:p,ground:x,cut:_}){let T=new Ct,f=["","Far","Dot"].map(M=>{let A=M&&"Far",S=new Ct,d=new mt(lp(Ri([{m:x(M?24:60)},...typeof y=="function"?y(M):y])),i.floor);if(d.renderOrder=-7,M||t.press(d.geometry,e),S.add(d),g.length){let b=new mt(Wt(Ri(g.map(N=>({...N,m:i2(s["dune"+A],r2[1])})))),i.dunes);b.renderOrder=-1,S.add(b)}return T.add(S),S}),m=[0,1].map(M=>["","Far","Dot"].map(A=>{let S=new mt(ap(a.filter(d=>d.n&&-d.z>=Ht/2==!!M).map(({n:d,c:b,v:N,away:R,...C})=>({...C,m:b?i2(s[d+(A&&"Far")],b):r[d+(A||(R?"Far":""))][N]}))),i.stuff);return T.add(S),S})),w=new mt(jg(h,Object.keys(o),o,_),i.shade);w.renderOrder=-4,T.add(w);let E=new mt(Wt(Ri(p)),l);return E.renderOrder=-5,E.visible=!1,T.add(E),n.add(T),{g:T,detail:f,halves:m,pool:E}}function o2(n,e,t){wo(1);let i=$h(),s=new Ct;n.add(s);let r={ground:vt({ground:!0,lump:.5}),floor:vt({ground:!0,tracks:!0,lump:.5}),dunes:vt({round:!0,lump:.55,freq:.085}),stuff:vt({lump:.5,freq:.24}),back:vt({backdrop:!0,lump:.6,freq:.02,haze:.1}),shade:yi(t,.6),melt:[0,1,2,3].map(()=>vt({lump:.5,freq:.24,melt:[0,1,1]}))};r.shade.depthTest=!1,r.dunes.uniforms.uTint=r.floor.uniforms.uTint=r.ground.uniforms.uTint;let o=vt({ground:!0,lump:.4}),l=[],a=[],h=ei("#3f97cc"),y=ei("#7cc3e6"),g={};for(let M of["daisy","bloom","tulip","wattle","brush","toadstool","tuft","clover","ladybird","can"])for(let A of["","Far","Dot"]){let S=nT[M];g[M+A]=S?S.slice(1).map(d=>Br(e[M+A],S[0],d)):[e[M+A]]}for(let M=0;M<gn/Ht;M++){let A=os(3100+M*91),S=os(900+M*137),d=[],b=[],N=[],R=[],C=[],O=()=>A()<.5?-1:1,D=(z,G,B,j,H,k,J,V)=>{for(let q=0;q<14;q++){let X=A()*Ht,ce=M*Ht+X,fe=G*(B+(j-B)*Math.pow(A(),1.35)),u=H+(k-H)*A(),se=vn(ce)+fe,qe=-X,Ke=J*u;if(!(n2(ce,fe)||wr(fe)-wr(ks(ce))*2<B-.5||d.some(je=>t2(je.x-se,je.z-qe)<Ke+je.room))){d.push({n:z,away:wr(fe)>tT,v:fp(A()*g[z].length),x:se,z:qe,s:u,r:V===void 0?A()*6.28:(A()-.5)*V+(A()<.3?Qg:0),tint:.95+A()*.08,room:Ke*.6}),b.push({name:z,x:se,z:qe,s:u});return}}};if(M===5){let z=M*Ht+26,G=-23,B=vn(z)+G;d.push({n:"can",v:0,x:B,z:-26,s:1.5,r:.5,tint:1,room:8}),b.push({name:"can",x:B,z:-26,s:1.5})}for(let z of[-1,1])if(S()<.8){let G=S()*Ht,B=M*Ht+G,j=z*(36+S()*22),H=.8+S()*.6,k=vn(B)+j;if(d.some(J=>t2(J.x-k,J.z+G)<18))continue;R.push({x:k,z:-G,s:H,r:(S()-.5)*.9,tint:.97+S()*.06}),d.push({x:k,z:-G,room:10*H})}for(let z=0;z<13;z++){let G=S()*Ht,B=M*Ht+G,j=1.6+S()*S()*5,H=(S()<.5?-1:1)*(fi+3.6+j*1.3+S()*34);wr(H)-wr(ks(B))*j<fi+j*1.3||N.push({m:Yo(M*20+z+400,r2[fp(S()*4)],.15/j),x:vn(B)+H,z:-G,s:j,r:S()*6})}for(let z=0;z<5;z++){let G=(z+.2+S()*.6)*Ht/5,B=M*Ht+G,j=.7+S()*.9,H=(S()-.5)*2*(z%2?9:3.6);n2(B,H)||(C.push({m:Yo(M*9+z+900,h,.06/j,y),x:vn(B)+H,z:-G,s:j,r:S()*6,y:.012}),a.push({s:B,o:H,r:j}))}let I=["daisy","bloom","tulip","bloom","wattle","daisy","brush","tulip"];for(let z=0;z<14;z++)D(I[(z*3+M)%8],z%2?1:-1,z<9?12:24,z<9?24:56,.88,1.2,z<9?2.9:3.6,1);for(let z=0;z<2;z++)D("toadstool",z%2?1:-1,13.5,30,.6,1.25,3);for(let z=0;z<8;z++)D("tuft",O(),12.2,38,.8,1.4,1.5);for(let z=0;z<5;z++)D("clover",O(),11.5,24,.75,1.25,1.4,1.4);M%2&&D("ladybird",O(),12,15.5,1.1,1.5,1.4);for(let z=0;z<16;z++){let G=A()*Ht,B=M*Ht+G,j=O()*(fi+.5+A()*A()*5.5),H=.14+A()*.26;d.push({n:"crumb",c:[[214,200,184],[186,170,160],[236,222,200]][fp(A()*3)],x:vn(B)+j,y:H*.25,z:-G,s:H,r:A()*6,room:0})}l.push(e1(s,{k:M,under:i,mats:r,models:e,kinds:g,shadows:Fh,blue:o,items:d,dark:b,pads:N,humps:R,wet:C,ground:z=>Yh(M,z,KE,!1)}))}wo(0);let p=os(8),x=new Ct,_=18,T=2*Qg,f=(M,A,S)=>{let d=[],b=[],N=[],R=[];for(let D=0;D<=4;D++){let I=M+(A-M)*D/4;[[S-2,.2],[S-1.4,0],[S+1.4,0],[S+2,-.6]].forEach(([z,G],B)=>{if(d.push(Jh(I)*268,z,-Zh(I)*268),b.push(-Jh(I)*120,-G*127,Zh(I)*120,90),N.push(248,239,225,B?235:190),D&&B){let j=D*4+B,H=j-4;R.push(H-1,j-1,H,H,j-1,j)}})}return{n:d.length/3,pos:new Float32Array(d),nrm:new Int8Array(b),col:new Uint8Array(N),idx:new Uint16Array(R)}};for(let M=0;M<_;M++){let A=T/_,S=-A/2,d=A/2,b=[{m:f(S,d,13)},{m:f(S,d,27)}];for(let R=0;R<6;R++){let C=S+(R+.5)/6*(d-S);b.push({m:e.picket,x:Jh(C)*266,z:-Zh(C)*266,y:-4+p()*1.2,s:1.95+p()*.1,r:-C+(p()-.5)*.06})}for(let R=0;R<2;R++){let C=S+(R+.5)/2*(d-S),O=238+R%2*11,D=1.85+p()*.45;b.push({m:e.hedge,x:Jh(C)*O,z:-Zh(C)*O,y:1+p()*2,s:D,r:-C+(p()<.5?Qg:0)+(p()-.5)*.12,tint:.92+p()*.1})}let N=new mt(Wt(Ri(b)),r.back);N.renderOrder=-9,N.rotation.y=-(M+.5)*A,x.add(N)}let m=[];for(let M=0;M<11;M++){let A=M/11*6.283+p()*.3,S=(M%3?36:54)+p()*20;m.push({m:e[M%2?"cloud1":"cloud2"],x:Jh(A)*275,y:S,z:-Zh(A)*275,s:1.5+p()*1,r:-A})}let w=new mt(Wt(Ri(m)),vt({backdrop:!0,up:!0,round:!0,lump:.7,freq:.05,haze:.05,glow:.12}));w.frustumCulled=!1,w.renderOrder=-8.9;let E=Jl(s2,r.ground);return s.add(x,w,E),Kh({root:s,under:i,mats:r,chunks:l,pools:a,back:x,clouds:w,plain:E,seen:jv})}function Kh({root:n,under:e,mats:t,chunks:i,pools:s,back:r,clouds:o,plain:l,at:a=null,aside:h=null,sky:y=null,snug:g=!1,height:p=S=>S.y,bands:[x,_,T,f]=[30,32,78,81],lod:[m,w,E]=[330,-240,-370],seen:M=[],low:A=6}){let S=!1,d=!1,b=!1,N=!1,R={lo:0,hi:0,z:0,sides:[[0,0,0],[0,0,0]]},C=[x,_],O=[T,f],D=t.melt;D[0].uniforms.uMelt.value.set(x,_,1),D[1].uniforms.uMelt.value.set(x,_,0),D[2].uniforms.uMelt.value.set(T,f,1),D[3].uniforms.uMelt.value.set(T,f,0);for(let I of i)I.halves.forEach(z=>{z[0].material=[t.stuff,D[0]],z[1].material=[t.stuff,D[1],D[2]],z[2].material=[t.dots||t.stuff,D[3]]}),I.strips=I.detail.map(z=>z.children.filter(G=>G.geometry.marks));return{chunks:i,root:n,ground:t.ground,clouds:o.material,pools:s,under:e,foggy(I){d=I,r.visible=o.visible=!I,y&&I&&(y.visible=!1)},rainy(I){for(let z of i)z.pool.visible=S||I;y&&(y.visible=S||!I)},update(I,z,G,B=!1,j=!1){b=B||j||p(z)>A;let H=B?380:130,k=B?w:-Ht-40,J=B?E:-Ht-18;for(let V=0;V<i.length;V++){let q=i[V],X=j?I-(V+1)*Ht:V*Ht-I;X-=fp((X+H)/gn)*gn,a&&(X=a(q,I,j,X));let ce=X>140||X<k-60?2:X>50||X<k?1:0;q.g.position.z=j?X+Ht-I:-(I+X),q.g.visible=S||(d?X<rl+8&&X>J:X<(p(z)>14?345:m)&&X>J),q.detail.forEach((fe,u)=>{fe.visible=S||u===ce})}r.position.set(z.x*.85,0,z.z),l.visible=S||!g||z.y>12,l.position.x=z.x,l.position.z=z.z,o.position.copy(r.position),o.rotation.y=G*.002,y&&y.position.copy(r.position)},focus(I,z){if(S||!n.visible)return;if(Gv(I,(p(I)>14?345:m)+40,R),z){R.lo=-1e6,R.hi=1e6;for(let B of R.sides)B.fill(0)}let G=d?rl+20:1e9;for(let B=0;B<i.length;B++){let j=i[B];if(!j.g.visible)continue;let H=j.g.position.z;j.strips.forEach((k,J)=>{if(j.detail[J].visible)for(let V of k)Xv(V,H,R)}),j.halves.forEach((k,J)=>{let V=H-Ht*((J&1)+.5)/2<R.z,q=!!h&&h(j,J);q?k[0].visible=!1:cp(k[0],H,R,V,0,_,null,C),cp(k[1],H,R,V,q?0:x,f,q?null:C,O),V&&!b&&!N&&!z&&R.z-(H-(J&1)*Ht/2)>(M[B*2+(J&1)]??1e9)?k[2].visible=!1:cp(k[2],H,R,V,T,G,O,null)})}},beyond(I){N=I},showAll(I){if(S=I,I)for(let z of i){for(let G of z.halves)for(let B of G){let j=B.geometry;j.groups.length=0,(z===i[0]?B.material:[0]).forEach((H,k)=>j.addGroup(0,1e9,k)),B.visible=!0}for(let G of z.strips)for(let B of G)B.geometry.setDrawRange(0,1/0)}I&&(r.visible=o.visible=!0),y&&I&&(y.visible=!0);for(let z of i)z.pool.visible=I;for(let z of[...i.map(G=>G.g),r])z.traverse(G=>{G.frustumCulled=!I})}}}var{sin:pr,cos:Kl,abs:Sa,max:iT,floor:dp,PI:a2,hypot:l2}=Math,sT=ei("#4d8a5c"),rT=[sT,ei("#b0705f"),ei("#965a50"),ei("#c98b74")],oT=["#6cab61","#7cb863","#5c9d5d","#8ac26b","#66a874"].map(ei),aT=[75,62,52,44,37,31,25,20,15,10.5],jl=[{at:120,dir:1},{at:370,dir:-1},{at:590,dir:1},{at:880,dir:-1}],Qh=[{at:205},{at:685}],Ql=[{at:450,side:1},{at:812,side:-1},{at:985,side:1}],n1=13.8,i1=[84,104,146,228,318,408,432],jh=(n,e)=>{let t=Sa(((n-e)%gn+gn)%gn);return Math.min(t,gn-t)},lT=zr+n1+3,t1=(n,e)=>jh(n,dr)<6&&Sa(e)<14||jh(n,$o)<14&&e>2&&e<15||jh(n,lT)<25&&Sa(e)<14||jl.some(t=>jh(n,t.at)<6&&Sa(e)<20)||Ql.some(t=>jh(n,t.at)<7&&e*t.side>0&&Sa(e)<26),cT={hibiscus:["hib","#ff7fbe","#a77bf2","#62aef8","#ff7fbe"]};function uT(n,e,t,i){let s=os(n*6151+7),r=[2,3].map(_=>[_,s()*6.283,.05]),o=t>9?[[1,-.02,1.5],[.93,.8,.7]]:[[1,.1,.9]],l=[],a=[],h=[],y=[],g=e.map(_=>_*.86);o.forEach(([_,T,f],m)=>{for(let w=0;w<=t;w++){let E=w/t*a2*2,M=_*(1+.05*Kl(6*E)+r.reduce((S,[d,b,N])=>S+N*pr(d*E+b),0)),A=l2(1,f);if(l.push(Kl(E)*M,T*i,pr(E)*M*.87),a.push(Kl(E)*f/A*127,127/A,pr(E)*f/A*127,127),h.push(...m||t<10?e:g,m||t<10?255:170),m&&w<t){let S=m*(t+1)+w,d=S-t-1;y.push(d,S,d+1,d+1,S,S+1)}}});let p=l.length/3,x=(o.length-1)*(t+1);l.push(0,i*1.25,0),a.push(0,127,0,127),h.push(...e,255);for(let _=0;_<t;_++)y.push(x+_,p,x+_+1);return{n:p+1,pos:new Float32Array(l),nrm:new Int8Array(a),col:new Uint8Array(h),idx:new Uint16Array(y)}}function c2(n,e,t){wo(2);let i=$h(),s=new Ct;n.add(s);let r={ground:vt({ground:!0,lump:.5}),floor:vt({ground:!0,tracks:!0,lump:.5}),dunes:vt({round:!0,lump:.55,freq:.085}),stuff:vt({lump:.5,freq:.24}),shade:yi(t,.6),melt:[0,1,2,3].map(()=>vt({lump:.5,freq:.24,melt:[0,1,1]}))};r.shade.depthTest=!1,r.floor.uniforms.uTint=r.ground.uniforms.uTint;let o=vt({ground:!0,lump:.4}),l=[],a=[],h=ei("#3f7fcc"),y=ei("#86a8ea"),g={};for(let E of["fig","fanpalm","treefern","bigleaf","fern","hibiscus","scute","thicket","garland","banana"])for(let M of["","Far","Dot"]){let A=cT[E];g[E+M]=A?A.slice(1).map(S=>Br(e[E+M],A[0],S)):[e[E+M]]}for(let E of["","Far","Dot"])g["garland"+E]=g["garland"+E].map(M=>{let A=M.nrm.slice();for(let S=3;S<A.length;S+=4)A[S]=-iT(1,A[S]);return{...M,nrm:A}});for(let E=0;E<gn/Ht;E++){let M=os(5200+E*97),A=os(1700+E*149),S=[],d=[],b=[],N=()=>M()<.5?-1:1,R=(z,G,B,j,H,k,J,V)=>{for(let q=0;q<14;q++){let X=M()*Ht,ce=E*Ht+X,fe=G*(B+(j-B)*Math.pow(M(),1.3)),u=H+(k-H)*M(),se=vn(ce)+fe,qe=-X,Ke=J*u;if(!(t1(ce,fe)||Sa(fe)-Sa(ks(ce))*2<B-.5||S.some(je=>l2(je.x-se,je.z-qe)<Ke+je.room))){S.push({n:z,away:Sa(fe)>24,v:dp(M()*g[z].length),x:se,z:qe,s:u,r:V===void 0?M()*6.28:(M()-.5)*V,tint:.95+M()*.08,room:Ke*.6}),Sa(fe)<22&&d.push({name:z,x:se,z:qe,s:u});return}}};for(let z of[-1,1])for(let G=0;G<12;G++){let B=(G+.5+(z>0?.25:-.1))*5,j=E*Ht+B,H=z*(11.6+.25*pr(G*2.1+E)),k=.98+.26*pr(G*1.9+E*2+z);t1(j,H)||(S.push({n:"scute",v:0,x:vn(j)+H,z:-B,s:k,r:-Math.atan(ks(j))+.1*pr(G*3.3),tint:.96+.06*pr(G*2.7),room:.7}),d.push({name:"scute",x:vn(j)+H,z:-B,s:k}))}let C=z=>{let G=[],B=z==="Dot"?2:z?3:5,j=z==="Dot"?5:z?6:10;for(let H=0;H<18;H++)for(let k of[-1,1])for(let J=0;J<B;J++){let V=os(E*5e3+H*40+J*2+(k>0?1:0)+3),q=(H+.25+J%2*.5)*Ht/18,X=E*Ht+q,ce=1.72+.2*V(),fe=k*(7.5+J*3.15+.2*V());G.push({m:uT(H*31+J*7+E,oT[dp(V()*5)],j,.17/ce),x:vn(X)+fe,z:-q,s:ce,r:(V()-.5)*.3})}return G};for(let z=0;z<5;z++){let G=(z+.2+A()*.6)*Ht/5,B=E*Ht+G,j=.7+A()*.9,H=(A()-.5)*2*3.6;t1(B,H)||(b.push({m:Yo(E*9+z+1100,h,.06/j,y),x:vn(B)+H,z:-G,s:j,r:A()*6,y:.012}),a.push({s:B,o:H,r:j}))}let O=(z,G,B,j,H,k=0,J=!0)=>{let V=vn(G)+B,q=-(G-E*Ht);S.push({n:z,away:!1,v:0,x:V,z:q,s:j,r:H-Math.atan(ks(G)),tint:.95+M()*.08,room:k}),J&&d.push({name:z,x:V,z:q,s:j})},D=i1.filter(z=>dp(z/Ht)===E);for(let z of D){O("garland",z,0,1,0,0,!1);for(let G of[-1,1])O("fig",z,G*(15.4+.4*pr(z)),1.12+.08*pr(z*G),G+z,2.6)}for(let z of[-1,1])for(let G=0;G<7;G++){let B=E*Ht+(G+.5)*Ht/7;O("thicket",B,z*(21.8+.9*pr(G*2.4+E+z)),1.04+.16*pr(G*1.7+E*3+z),-z*a2/2+.12*pr(G*3.1),0)}let I=["fig","fanpalm","treefern","banana","fanpalm","treefern","banana"];for(let z=0;z<12-D.length*2;z++)R(I[(z*2+E)%7],z%2?1:-1,13.9,18.2,.95,1.25,2.3,1.2);for(let z=0;z<4;z++)R(["fig","fanpalm","fig"][z%3],z%2?1:-1,25,33,1.1,1.4,2.6,1.2);for(let z=0;z<6;z++)R("bigleaf",z%2?1:-1,13.2,18.6,.9,1.35,1.5,1);for(let z=0;z<4;z++)R("hibiscus",z%2?1:-1,13.2,17,.8,1.15,1.5,.9);for(let z=0;z<8;z++)R("fern",N(),13,18.5,.8,1.35,1.1);for(let z=0;z<14;z++){let G=M()*Ht,B=E*Ht+G,j=N()*(fi+.4+M()*M()*4.5),H=.14+M()*.22;S.push({n:"crumb",c:[[214,176,200],[170,140,180],[232,205,214]][dp(M()*3)],x:vn(B)+j,y:H*.25,z:-G,s:H,r:M()*6,room:0})}l.push(e1(s,{k:E,under:i,mats:r,models:e,kinds:g,shadows:ql,blue:o,items:S,dark:d,pads:C,wet:b,cut:4,ground:z=>Yh(E,z,rT,!1,aT)}))}wo(0);let p=os(15),x=new Ct,_=[],T=[];for(let E=0;E<9;E++){let M=E/9*6.283+p()*.3,A=(E%3?34:56)+p()*18;_.push({m:e[E%2?"cloud1":"cloud2"],x:pr(M)*285,y:A,z:-Kl(M)*285,s:1.2+p()*.8,r:-M,tint:1})}for(let E of _)E.m={...E.m,col:E.m.col.map((M,A)=>M*[.93,.7,.9,1][A&3])};for(let E=0;E<64;E++){let M=E*2.39996,A=.055+.62*Math.pow(p(),1.5),S=330;T.push({m:e.star,x:pr(M)*Kl(A)*S,y:pr(A)*S,z:-Kl(M)*Kl(A)*S,s:1.5+p()*1.7,r:-M})}let f=new mt(Wt(Ri(_)),vt({backdrop:!0,up:!0,round:!0,lump:.7,freq:.05,haze:.05,glow:.1}));f.frustumCulled=!1,f.renderOrder=-8.9;let m=new mt(Wt(Ri(T)),vt({backdrop:!0,up:!0,round:!0,lump:.4,freq:.3,haze:0,glow:.42}));m.frustumCulled=!1,m.renderOrder=-9.6;let w=Jl(ei("#3f7d63"),r.ground);return w.position.y=-2.4,s.add(x,f,m,w),Kh({root:s,under:i,mats:r,chunks:l,pools:a,back:x,clouds:f,plain:w,sky:m,snug:!0,bands:[21,23,54,57],seen:Qv,low:8.4,lod:[262,-70,-262]})}var{sin:Jo,cos:pu,abs:As,min:gp,max:rf,floor:Hr,ceil:r1,PI:hT,hypot:tf}=Math,Ma=2*hT,nf=(n,e,t)=>n+(e-n)*t,So=44,Rs=122,tc=232,is={at:570,lane:1},nc=[{at:412,lane:1},{at:846,lane:1}],ll=[{at:465,lane:-1},{at:825,lane:-1}],l1=[{at:555,lane:-1},{at:655,lane:1}],cl=[{at:76},{at:735,lane:-1},{at:748,lane:1}],h2=[{at:172},{at:512,lane:-1},{at:690,lane:-1},{at:482,lane:1},{at:800,lane:1},{at:1042}],f2=[{at:205},{at:345,lane:-1},{at:600,lane:-1},{at:775,lane:-1},{at:345,lane:1},{at:610,lane:1},{at:1076}],c1=[],Ea=300,mu=698,ul={from:886,to:1030,off:7.6},d2=[375,645],xp=ei("#83b84a"),fT=[xp,ei("#b3835a"),ei("#9a6c48"),ei("#c99c6e")],o1=["#83b84a","#9cc957","#74a944","#adcf62","#8fbf4e"].map(ei),u2=[112,96,80,66,54,44,35,27,20,14,8.5],sf=fi+.16,pp=7,ec=Zg(fT),a1=n=>{if(n<=ec[0][0]||n>=ec[ec.length-1][0])return[0,0,xp,0];let e=1;for(;ec[e][0]<n;)e++;let t=ec[e-1],i=ec[e],s=(n-t[0])/(i[0]-t[0]);return[nf(t[1],i[1],s),nf(t[2],i[2],s),t[3].map((r,o)=>nf(r,i[3][o],s)),nf(t[5]||0,i[5]||0,s)]},dT=(n,e)=>{let t=.5+.3*Jo(n*Ma/480*9+e*.055)+.26*Jo(n*Ma/480*23-e*.09+1)+.14*Jo(e*.21+n*Ma/480*5),i=rf(0,gp(3.999,t*4)),s=Hr(i);return o1[s].map((r,o)=>nf(r,o1[s+1][o],i-s))};function pT(n,e){let i=[],s=[],r=[],[o,l,a]=[1,2,4].map(g=>Array.from({length:40/g},()=>[]));for(let g of e?[-1,1]:[0]){let p=[...g<=0?u2.map(f=>({out:-f})):[],...g>0?Array.from({length:pp},(f,m)=>({f:1-m/pp})):[],...ec.map(f=>({p:f})),...g<0?Array.from({length:pp},(f,m)=>({f:(m+1)/pp})):[],...g>=0?u2.slice().reverse().map(f=>({out:f})):[]],x=p.length,_=i.length/3;for(let f=0;f<=40;f++){let m=n+f/40*Ht,w=e?Qn(m):0,E=li(m),M=li(m+.5);for(let A of p){let S,d=0,b=0,N=null,R=0;if(A.out)S=g*w+A.out;else if(A.p){let[B,,,,j]=A.p,H=B+(j?fu(m,j):0);S=g*w+H,[,d,b,N,,R=0]=A.p,g&&S*g<0&&(S=0,[d,b,N,R]=a1(-g*w))}else{let B=gp(sf+A.f*rf(0,w-sf),w);S=g*(w-B),w<=sf&&([d,b,N,R]=a1(-g*w))}let C=br(m,S),O=E+S,D=(br(m,S+.5)-C)*2,I=(br(m+.5,O-M)-C)*2,z=b+D,G=tf(z,1,I);(!N||N===xp)&&(N=dT(m,S)),i.push(O,C+d,-(m-n)),s.push(-z/G*127,127/G,I/G*127,127-32*R),r.push(N[0],N[1],N[2],255)}}let T=(f,m)=>{for(let w=40-m;w>=0;w-=m)for(let E=0;E<x-1;E++){let M=_+w*x+E,A=M+m*x;f[40/m-1-w/m].push(M,M+1,A,A,M+1,A+1)}};T(o,1),T(l,2),T(a,4)}let h=Wt({pos:new Float32Array(i),nrm:new Int8Array(s),col:new Uint8Array(r),idx:new Uint16Array(o.flat())}),y=g=>{let p=new Zi;for(let x of["position","nrm","col"])p.setAttribute(x,h.attributes[x]);return p.setIndex(new bi(new Uint16Array(g.flat()),1)),p.boundingSphere=h.boundingSphere,p};return[h,y(l),y(a)].map((g,p)=>{let x=[o,l,a][p],_=x.length,T=Ht/_,f=new Uint32Array(_+1);return x.forEach((m,w)=>{f[w+1]=f[w]+m.length}),g.marks={z0:Float32Array.from({length:_},(m,w)=>-(_-w)*T),z1:Float32Array.from({length:_},(m,w)=>-(_-w-1)*T),at:f},g})}var s1=({m:n,x:e,z:t,s:i=1,r:s=0,tint:r},o)=>{let l=pu(s)*i,a=Jo(s)*i,h=new Float32Array(n.n*3),y=n.nrm.slice(),g=pu(s),p=Jo(s);for(let x=0;x<n.n;x++){let _=n.pos[x*3],T=n.pos[x*3+2],f=_*l+T*a+e,m=T*l-_*a+t,w=o-m;h[x*3]=f,h[x*3+1]=n.pos[x*3+1]*i+br(w,f-li(w)),h[x*3+2]=m;let E=n.nrm[x*4],M=n.nrm[x*4+2];y[x*4]=E*g+M*p,y[x*4+2]=M*g-E*p}return{m:{...n,pos:h,nrm:y},tint:r}},p2=Object.keys(Gl),mT=r1(p2.length/4);function gT(n,e){let t=[],i=[],s=[];for(let{name:o,x:l,z:a,s:h}of n){let y=Gl[o]*h,g=p2.indexOf(o),[p,x,_,T]=zh[o],f=rf(1,r1(y*(_-p)/3.6)),m=rf(1,r1(y*(T-x)/3.6)),w=t.length/3;for(let E=0;E<=m;E++)for(let M=0;M<=f;M++){let A=p+M/f*(_-p),S=x+E/m*(T-x),d=l+A*y,b=a+S*y,N=e-b;if(t.push(d,.04+br(N,d-li(N)),b),i.push((g%4+(A+1)/2)/4,1-(Hr(g/4)+(S+1)/2)/mT),M<f&&E<m){let R=w+E*(f+1)+M,C=R+f+1;s.push(R,C,R+1,R+1,C,C+1)}}}let r=new Zi;return r.setAttribute("position",new bi(new Float32Array(t),3)),r.setAttribute("uv",new bi(new Float32Array(i),2)),r.setIndex(new bi(t.length/3>65535?new Uint32Array(s):new Uint16Array(s),1)),r.computeBoundingSphere(),r}var mp=(n,e,t)=>t-(n.lane||0)*Qn(e),yp=(n,e)=>As(n-So)<5&&As(e)<10.5||cl.some(t=>{let i=mp(t,n,e);return As(n-t.at)<14&&i>2&&i<15.5})||As(n-Rs)<13&&As(e)<13||As(n-tc)<7&&As(e)<9||nc.some(t=>As(n-t.at)<21&&As(mp(t,n,e))<15)||As(n-is.at)<15&&As(mp(is,n,e))<18||ll.some(t=>{let i=mp(t,n,e);return As(n-t.at)<20&&i>-14&&i<7.5})||As(n-(gn*2+zr))<15&&As(e)<11,ef={posy:["posy","#ff7fb8","#ffd23f","#fff4ea","#a987ee","#ff8f5a","#6fb2f5"],spike:["posy","#8a6fe8","#e85fa6","#5a9df0","#f7f0ff"]};function m2(n,e,t){wo(3);let i=new Ct;n.add(i);let s={baked:!0,snowy:!0},r={...s,stiff:!0},o={lump:.5,freq:.24,...s},l={ground:vt({ground:!0,lump:.5,...r}),floor:vt({ground:!0,tracks:!0,lump:.5,...r}),stuff:vt({...o,high:!0}),stiff:vt({...o,stiff:!0}),back:vt({backdrop:!0,round:!0,lump:.6,freq:.03,haze:.14,...r}),shade:yi(t,.6,!0),melt:[0,1,2,3].map(H=>vt({...o,high:H<3,stiff:H>2,melt:[0,1,1]}))};l.dots=l.stiff,l.floor.uniforms.uTint=l.ground.uniforms.uTint;let a=vt({ground:!0,lump:.4,...r}),h=[],y=[],g=ei("#3f97cc"),p=ei("#7cc3e6"),x={},_=[],T=(H,k)=>e[H+k]||e[H+"Far"]||e[H];for(let H of["posy","spike","sheep","graze","doze","cow","cowGraze","fence","bale","pine","homestead","turbine","gum1","gum2","gum3","rock1","snowman"])for(let k of["","Far","Dot",...ef[H]?["Low"]:[]]){let J=ef[H],V=T(H,k);x[H+k]=J?J.slice(1).map(q=>Br(V,J[0],q)):[V]}let f=["turbine","homestead","rock1","bale","fence"],m=[...Array.from({length:gn/Ht},(H,k)=>({k,base:k*Ht,split:!1})),...Array.from({length:14},(H,k)=>({k:k%8,base:180+k*Ht,split:!0}))];for(let{k:H,base:k,split:J}of m){pt.on=J;let V=k+(J?7e3:0),q=os(5100+V*13),X=os(2300+V*7),ce=[],fe=[],u=[],se=[],qe=[],Ke=[],je=J?[-1,1]:[0],Et=(He,Ee)=>{let c=J?Qn(He):0;return gp(As(Ee+c),As(Ee-c))},Pt=(He,Ee)=>yp(He,Ee)||!J&&yp(He+gn*2,Ee),bt=(He,Ee,c,U,P,L=0,te=0,ae={})=>{let pe=li(Ee)+c,re=-(Ee-k);return ce.push({n:He,v:te,x:pe,z:re,s:U,r:P,tint:.95+q()*.08,room:L,away:Et(Ee,c)>21,...ae}),Gl[He]&&fe.push({name:He,x:pe,z:re,s:U}),ce[ce.length-1]},Rt=(He,Ee,c)=>{for(let U=0;U<12;U++){let P=k+q()*Ht,L=je[Hr(q()*je.length)],te=J?Qn(P):0,ae=He+(Ee-He)*Math.pow(q(),1.25),pe=L?q()<.42?-L:L:q()<.5?-1:1,re=L*te+pe*ae;if(Et(P,re)<He-.1||Pt(P,re))continue;let Z=li(P)+re,ue=-(P-k);if(!ce.some(ee=>tf(ee.x-Z,ee.z-ue)<c+ee.room))return{run:P,u:re,e:Et(P,re)}}return null};for(let He of je)for(let Ee of[-1,1])for(let c=0;c<10;c++){let U=k+(c+.5)*6,P=te=>li(te)+He*(J?Qn(te):0)+Ee*12.3,L=P(U)-li(U);Et(U,L)<12||Pt(U,L)||ce.push({n:"fence",v:0,x:P(U),z:-(U-k),s:1,r:Math.atan2(1,(P(U+3)-P(U-3))/6),tint:.94+q()*.1,room:1.4,away:!1,drape:!0})}let Xe=J?[...k>=300&&k<840?[[-1,27+6*q(),1.15]]:[],[H%2?1:-1,56+6*q(),1.5]]:[[H%2?1:-1,55+7*q(),1.5],...H%3===1?[[H%2?-1:1,60,1.35]]:[]];for(let[He,Ee,c]of Xe){let U=k+12+q()*36,P=He*((J?Qn(U):0)+Ee);if(Pt(U,P))continue;let L=-He*.25+(q()-.5)*.5,te=bt("turbine",U,P,c,L,5*c);te.away=Ee>40,_.push({c:h.length,x:te.x,y:br(U,P)+15*c,z:te.z,s:c,yaw:L,turn:q()*Ma,pace:.8+q()*.4})}if(k===600&&J){bt("homestead",622,2,1.5,.4,13);for(let[He,Ee]of[[606,-6],[602,4],[640,9],[643,-2]])bt("pine",He,Ee,1+.2*q(),q()*6,2.4)}!J&&H===5&&bt("homestead",k+30,-33,1.4,.5,13);for(let He=0;He<5;He++){let Ee=Rt(16,52,3.4);Ee&&bt("gum"+(1+Hr(q()*3)),Ee.run,Ee.u,.95+q()*.45,(q()-.5)*1.2,2.4)}if(X()<.7){let He=Rt(24,46,5);if(He)for(let Ee=-2;Ee<=2;Ee++){let c=He.run+Ee*4.4,U=He.u+Ee*1.1;c>k&&c<k+Ht&&Et(c,U)>17&&!Pt(c,U)&&bt("pine",c,U,.85+q()*.3,q()*6,1.8)}}for(let He=0;He<4;He++){let Ee=Rt(15.5,40,3.2);if(!Ee)continue;let c=3+Hr(q()*4);for(let U=0;U<c;U++){let P=U*2.4+He,L=1.5+.9*U**.7,te=Ee.run+L*pu(P),ae=Ee.u+L*Jo(P);te<k+.5||te>k+Ht-.5||Et(te,ae)<14||Pt(te,ae)||bt(["graze","sheep","graze","doze"][Hr(q()*4)],te,ae,.95+q()*.25,q()*Ma,.6)}}if(J?H%2===0||H===5:H%3!==2){let He=Rt(18,34,5);if(He)for(let Ee=0,c=2+Hr(X()*3);Ee<c;Ee++){let U=Ee*2.1+X(),P=Ee?3.4+X():0,L=He.run+P*pu(U),te=He.u+P*Jo(U);L<k+2||L>k+Ht-2||Et(L,te)<15.5||Pt(L,te)||bt(Ee%2?"cowGraze":"cow",L,te,1+X()*.15,X()*Ma,1.8,0,{away:!0})}}if(X()<.6){let He=Rt(15.5,30,3);if(He)for(let Ee=0;Ee<3;Ee++)bt("bale",He.run+Ee*2.3,He.u+.5*Jo(Ee*2),1,.3+Ee*.2,1.1)}let we=(He,Ee,c,U,P,L,te,ae)=>{for(let pe=0;pe<P;pe++){let re=c+(q()+q()-1)*te,Z=U+(q()+q()-1)*L,ue=Et(re,Z);re<k+.3||re>k+Ht-.3||ue<9.7||As(ue-12.3)<.75||Pt(re,Z)||bt(He,re,Z,.62+q()*.5,q()*Ma,ae,Ee,{away:ue>21?2:ue>14?1:0})}};for(let He of je)for(let Ee of[-1,1])for(let c=0;c<(J?3:4);c++){let U=k+(c+.2+.6*q())*Ht/(J?3:4),P=q()<.62?"posy":"spike";we(P,Hr(q()*x[P].length),U,He*(J?Qn(U):0)+Ee*10.6,5,1,5.5,0)}for(let He=0;He<(J?9:7);He++){let Ee=Rt(16,46,1.4),c=q()<.7?"posy":"spike";Ee&&we(c,Hr(q()*x[c].length),Ee.run,Ee.u,8,3.6,3.6,0)}for(let He=0;He<2;He++){let Ee=Rt(14.5,34,2);Ee&&bt("rock1",Ee.run,Ee.u,1+q(),q()*6,1)}for(let He of je)for(let Ee=0;Ee<12;Ee++){let c=k+q()*Ht,U=He*(J?Qn(c):0)+(q()<.5?-1:1)*(fi+.5+q()*q()*4),P=.13+q()*.2;Et(c,U)<fi+.4||ce.push({n:"crumb",c:[[222,204,176],[178,158,134],[240,228,206]][Hr(q()*3)],x:li(c)+U,y:P*.25,z:-(c-k),s:P,r:q()*6,room:0})}if(J?H%3===1:H%4===1){let He=Rt(10.2,11,1.2)||Rt(14,17,1.2);if(He){let Ee=li(He.run)+He.u,c=J?Math.sign(He.u)||1:0,U=He.u-c*(J?Qn(He.run):0);Ke.push({m:e.snowman,x:Ee,y:br(He.run,He.u),z:-(He.run-k),s:1.05,r:-Math.sign(U)*.5}),ce.push({x:Ee,z:-(He.run-k),room:2})}}for(let He=0;He<16;He++){let Ee=k+X()*Ht,c=1.8+X()*X()*5,U=je[Hr(X()*je.length)],P=U*(J?Qn(Ee):0)+(X()<.5?-1:1)*(11+c+X()*38);if(Et(Ee,P)<10+c||Ee-k<c||k+Ht-Ee<c)continue;let L=o1[Hr(X()*5)],te={x:li(Ee)+P,z:-(Ee-k),s:c,r:X()*6};[se,qe].forEach((ae,pe)=>ae.push(s1({...te,m:Yo(V+He+40,L,.14/c,L,!!pe)},k)))}for(let He of je)for(let Ee=0;Ee<4;Ee++){let c=k+(Ee+.2+X()*.6)*Ht/4,U=.7+X()*.8,P=(X()-.5)*6.8,L=He*(J?Qn(c):0)+P;Pt(c,L)||J&&Qn(c)<9||u.push(s1({m:Yo(V+Ee+900+He*9,g,.06/U,p),x:li(c)+L,z:-(c-k),s:U,r:X()*6},k))}{let He=os(900+V*3);for(let Ee=0,c=0;Ee<90&&c<2;Ee++){let U=k+5+He()*(Ht-10),P=je[Hr(He()*je.length)],L=P*(J?Qn(U):0)+(P?He()<.25?-P:P:He()<.5?-1:1)*(15.6+He()*3.4),te=li(U)+L,ae=-(U-k),pe=Math.sign(L-P*(J?Qn(U):0));if(!(Et(U,L)<15.4||Pt(U,L)||ce.some(re=>re.n!=="crumb"&&re.n!=="fence"&&(tf(re.x-te,re.z-ae)<2.9+re.room||tf(re.x-te-pe*3.3,re.z-ae+.4)<1.6+re.room)))){c++;for(let re of J?[U]:[U,U+gn*2])(J||re>25&&re<205||re>1045&&re<1100)&&c1.push({at:re,u:L,split:J})}}}let Ce=new Ct,ot=pT(k,J).map(He=>{let Ee=new mt(He,l.floor);return Ee.renderOrder=-7,Ee}),Ne=se.length?[se,qe].map(He=>lp(Ri(He))):null,Re=({x:He,z:Ee,y:c=0})=>c+br(k-Ee,He-li(k-Ee))-.03,Ue=({n:He,c:Ee,v:c,away:U,room:P,drape:L,...te},ae)=>{let pe=Ee?{...T(He,ae&&"Far"),col:T(He,ae&&"Far").col.map((re,Z)=>(Z&3)===3?re:Ee[Z&3])}:x[He+(ae||(U?ef[He]&&U<2?"Low":"Far":""))][c];return L?{...s1({...te,m:pe},k),key:te.z,foot:1e6}:{...te,m:pe,y:Re(te),foot:f.includes(He)?1e6:Re(te)-(te.y||0)+.03}},rt=["","Far","Dot"].map((He,Ee)=>{let c=new Ct;if(c.add(ot[Ee]),c.children[0].renderOrder=-7,Ne){let U=new mt(Ne[Ee?1:0],l.floor);U.renderOrder=-6.8,c.add(U)}return Ce.add(c),c}),ne=He=>He.x<li(k-He.z),Ot=(J?[0,1,2,3]:[0,1]).map(He=>{let Ee=ce.filter(c=>c.n&&-c.z>=Ht/2==!!(He&1)&&(!J||ne(c)===He<2));return["","Far","Dot"].map(c=>{let U=new mt(ap(Ee.filter((P,L)=>c!=="Dot"||P.n!=="crumb"&&!(ef[P.n]&&L%2)).map(P=>Ue(c==="Dot"&&ef[P.n]?{...P,s:P.s*1.3}:P,c))),l.stuff);return Ce.add(U),U})}),qt=new mt(gT(fe,k),l.shade);qt.renderOrder=-4,Ce.add(qt);let nn=new mt(Wt(Ri(u)),a);nn.renderOrder=-5,nn.visible=!1,Ce.add(nn);let Ye=Ke.length?new mt(Wt(Ri(Ke)),l.stiff):null;Ye&&(Ye.visible=!1,Ce.add(Ye)),i.add(Ce),h.push({g:Ce,detail:rt,halves:Ot,pool:nn,snow:Ye,run:J?k:void 0,base:k})}wo(0),pt.on=!1;let w=[["rotor",6],["rotorFar",14],["rotorDot",26]].map(([H,k])=>{let J=new xs(Wt(e[H]),vt({lump:.5,freq:.24,baked:!0,stiff:!0}),k);return J.frustumCulled=!1,i.add(J),J}),E=new Jn,M=new Jn,A=new Jn,S=new me,d=os(27),b=new Ct;for(let H=0;H<11;H++){let k=H/11*Ma+d()*.2-.2,J=1.55+d()*.5,V=new mt(Wt(e[H%2?"down1":"down2"]),l.back);V.position.set(Jo(k)*268,-6,-pu(k)*268),V.rotation.y=-k,V.scale.setScalar(J),V.renderOrder=-9,b.add(V)}let N=[];for(let H=0;H<12;H++){let k=H/12*Ma+d()*.3,J=(H%3?40:62)+d()*22;N.push({m:e[H%2?"cloud1":"cloud2"],x:Jo(k)*285,y:J,z:-pu(k)*285,s:1.4+d()*1.1,r:-k})}let R=new mt(Wt(Ri(N)),vt({backdrop:!0,up:!0,round:!0,lump:.7,freq:.05,haze:.05,glow:.16,stiff:!0}));R.frustumCulled=!1,R.renderOrder=-8.9;let C=Jl(xp,l.ground);i.add(b,R,C);let I=Kh({root:i,under:{at(H,k){let J=0,V=0,q=H;if(pt.on){q=H+pt.shift,V=Qn(q);let ce=pt.m*V+k;J=ce<0?-1:1,k=ce-J*V,V<sf&&k*J<-V&&(k=-J*V)}let X=As(k);return X>sf+.5?0:a1(X>3.4?k-fu(q,k<0?1:2):k)[0]}},mats:l,chunks:h,pools:y,back:b,clouds:R,plain:C,at:(H,k,J,V)=>{if(!pt.on)return H.run===void 0?V:999;let q=k+pt.shift,X=ce=>J?q-ce-Ht:ce-q;if(H.run!==void 0)return X(H.run);for(let ce of[-1,0,2,3]){let fe=H.base+ce*gn;if(fe>=180&&fe<1020)continue;let u=X(fe);if(u>-150&&u<345)return u}return 999},snug:!0,aside:(H,k)=>H.run!==void 0&&k<2!=pt.m<0&&Qn(H.run+(k&1?45:15))>9,bands:[21,23,54,57],height:H=>H.y-js(H.x,H.z),seen:e2,lod:[318,-70,-330]}),z=0,G=.7,B=!1,j=!1;return{...I,ground:l.ground,windy(H){G=.7+2.1*H},snowy(H){B=H;for(let k of h)k.snow&&(k.snow.visible=j||H)},update(H,k,J,V,q){I.update(H,k,J,V,q);let X=[0,0,0],ce=gp(.1,rf(0,J-z));z=J;for(let fe of h)if(fe.g.visible){let u=As(fe.g.position.z-Ht/2+H);for(let se of fe.detail)se.children[0].renderOrder=-7-u*4e-4,se.children[1]&&se.children[1].renderOrder<-6&&(se.children[1].renderOrder=-6.8-u*4e-4)}for(let fe of _){fe.turn-=ce*G*fe.pace;let u=h[fe.c];if(!u.g.visible)continue;let se=fe.z+u.g.position.z,qe=tf(fe.x-k.x,se-k.z),Ke=qe>130?2:qe>50?1:0,je=w[Ke];X[Ke]>=[6,14,26][Ke]||(E.makeTranslation(fe.x,fe.y,se).multiply(M.makeRotationY(fe.yaw)).multiply(A.makeRotationZ(fe.turn)).scale(S.setScalar(fe.s)),E.multiply(A.makeTranslation(0,0,2.6)),je.setMatrixAt(X[Ke]++,E))}w.forEach((fe,u)=>{fe.count=j?1:X[u],fe.instanceMatrix.needsUpdate=!0})},showAll(H){j=H,I.showAll(H);for(let k of w)k.count=1,k.visible=!0;for(let k of h)k.snow&&(k.snow.visible=H||B)}}}var{sin:qi,cos:gu,abs:vp,min:of,max:yu,hypot:h1,atan:yT,PI:Ko,sign:u1}=Math,xT=(n,e,t)=>yu(e,of(t,n)),_p=(n,e,t)=>n+(e-n)*t,hl=n=>(n=xT(n,0,1),n*n*(3-2*n)),Fi=.22,f1=.62,y2=8,vT=["#ff9d5c","#8cc04c","#4d8a5c","#83b84a"].map(ei),_T=["#b9683f","#93643c","#7a5a4c","#96693f"].map(ei),bT=ei("#f7d28c"),wT=ei("#d9a45e"),Zo=[[-.9,-.12],[-.35,.1],[.1,.3],[.5,.45],[.95,.5],[1.5,.4],[2.2,.16],[2.9,-.05]],ST=n=>{if(n<=Zo[0][0])return Zo[0][1];for(let e=1;e<Zo.length;e++)if(n<=Zo[e][0]){let[t,i]=Zo[e-1],[s,r]=Zo[e];return _p(i,r,hl((n-t)/(s-t))*.35+(n-t)/(s-t)*.65)}return Zo[Zo.length-1][1]},g2=n=>vp(((n-er)%gn+gn*1.5)%gn-gn/2),MT=(n,e)=>.24*qi(2*Ko/gn*17*n+e)+.13*qi(2*Ko/gn*41*n+e*2.3),Ta=(n,e,t,i)=>{let s=y2+1.4*MT(e,i<0?3:4);if(i>0){let r=n===3?cl.filter(o=>!o.lane||o.lane===t).map(o=>vp(e-o.at)):[vp(((e-$o)%gn+gn*1.5)%gn-gn/2)];for(let o of r)s=of(s,_p(5.7,9,hl((o-3.4)/9)))}return s},ic=(n,e)=>{let t=h1(n,e*1.04)+.22*qi(Math.atan2(n,e)*3+1)+.12*qi(Math.atan2(n,e)*5);return f1*(1-hl((t-3.6)/2.5))-.1*hl((t-5)/1.4)};function ET(n,e,t,i){let s=e.base??t*Ht,r=e.run!==void 0,o=n===3,l=r?[-1,1]:[0],a=o?li:vn,h=o?br:()=>0,y=vT[n],g=_T[n],p=pt.on;o&&(pt.on=r);let x=(C,O,D)=>C&&C*D<0?0:D,_=(C,O,D,I)=>{let z=[],G=[],B=[],j=[],H=O(s,l[0],0).length,k=0;for(let J of l)for(let V=0;V<=C;V++){let q=s+V/C*Ht,X=J?Qn(q):0,ce=O(q,J,X),fe=a(q);ce.forEach((u,se)=>{let qe=x(J,X,J*X+u),Ke=qe-J*X,je=D(Ke,q,J),Et=.12,Pt=(D(Ke+Et,q,J)-D(Ke-Et,q,J))/(2*Et),bt=h1(1,Pt);if(z.push(fe+qe,je+h(q,qe),-(q-s)),G.push(-Pt/bt*127,127/bt,0,127),B.push(...I(Ke,q,J),255),V&&se){let Rt=k,Xe=k-H;j.push(Xe-1,Xe,Rt-1,Xe,Rt,Rt-1)}k++})}return{n:k,pos:new Float32Array(z),nrm:new Int8Array(G),col:new Uint8Array(B),idx:new Uint16Array(j)}},T=(C,O,D)=>vp(D)-Ta(n,C,O,D<0?-1:1),f=C=>n?1:hl((g2(C)-9)/4.5),m=(C,O)=>1+.16*qi(C*.71+u1(O))+.1*qi(C*1.63+O),w=(C,O,D)=>{let I=T(O,D,C),z=ST(I),G=f(O);return(z>0?z*m(O,u1(C)*2):z)*G-.45*(1-G)},E=(C,O,D)=>{let I=T(O,D,C),z=hl((I+.1)/.75);return y.map((G,B)=>_p(g[B],G,z))},M=C=>_(C,(O,D)=>[...Zo.map(([I])=>-Ta(n,O,D,-1)-I).reverse(),...Zo.map(([I])=>Ta(n,O,D,1)+I)],w,E),A=C=>_(C,(O,D)=>{let I=Ta(n,O,D,-1)+.45,z=Ta(n,O,D,1)+.45;return[-I,-I*.5,0,z*.5,z]},()=>Fi,()=>[80,160,220]),S=C=>{let O=[],D=C?20:100;for(let I of l)for(let z of[-1,1]){let G=I&&z!==I,B=H=>{let k=s+H*Ht,J=I?Qn(k):0;return[a(k)+I*J+z*(Ta(n,k,I,z)-.05+.05*qi(k*1.3+z)),-(k-s)]},j=H=>{let k=s+H*Ht;return(G?hl((Qn(k)-Ta(n,k,I,z)-.2)/1.5):1)*yu(f(k),.62+.34*qi(k*.95+z))};O.push({m:Xo(B,(H,k)=>{let J=s+H*Ht;return .004+.25*j(H)*(1+.15*qi(J*1.5+z)+.1*qi(J*2.6+z*2+k)+.08*qi(J*.7))},D,C?4:8,"#a9d8f0","#4a92c4"),y:Fi-.05})}return d(Ri(O))},d=C=>{if(o)for(let O=0;O<C.n;O++){let D=s-C.pos[O*3+2];C.pos[O*3+1]+=h(D,C.pos[O*3]-li(D))}return C},b=C=>{let O=[],D=os(300+s*7+t);for(let I of l)for(let z=0,G=s+3+D()*4;G<s+Ht-2;z++,G+=5.2+D()*3.8){let B=I?Qn(G):0,j=((z*.618+D()*.25)%1-.5)*2*6.2,H=I*B+j,k=1.05+D()*1,J=.21+D()*.09,V=D()*9,q=(D()-.5)*.4+yT(o?0:ks(G)),X=D();if(!(I&&I*H<.6||T(G,I,j+k*u1(j))>-.7||!n&&g2(G)<14)&&!(C&&X<.45))for(let ce of[0,1]){let fe=k*(ce?.76:1),u=ce?-.28-J*.5:0;O.push({m:Xo(se=>[-gu(se*Ko)*fe+u*.6,.34*qi((.5-.5*gu(se*Ko))*4.8-2.4+V)+u],(se,qe)=>J*(ce?1.05:1)*Math.sqrt(yu(0,qi(se*Ko)))*(1+.13*qi(se*9+V)+.08*qi(se*17+qe*2+V))+.004,C?6:11,C?4:6,ce?"#4fa3d8":"#a3d3ea","#2f7fbd"),x:a(G)+H,y:Fi-.02,z:-(G-s),r:q})}}return Wt(d(Ri(O)))},N=new Ct,R=[[100,0],[20,1]].map(([C,O])=>{let D=new Ct,I=[new mt(Wt(Ri([{m:M(C)},{m:S(O)}])),i.dry),new mt(Wt(A(C)),i.water),new mt(b(O),i.lap)];I[0].renderOrder=-6,I[1].renderOrder=-5;for(let z of I)z.geometry.boundingSphere&&(z.geometry.boundingSphere.radius+=12);return D.add(...I),N.add(D),D});return pt.on=p,N.visible=!1,e.g.add(N),{g:N,detail:R,base:s}}function x2(n,e,{X:t,Z:i}){let s=[],r=new Ct,o=new Ct,l=!1,a=0,h=null;n.add(r,o),r.visible=o.visible=!1;let y=e.map((p,x)=>{let _=x===3?{baked:!0,stiff:!0}:{},T=vt({water:!0,along:!0,lump:.55,..._});return Object.assign(T,{polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2}),{dry:p.ground,water:T,lap:vt({foam:!0,round:!0,lump:.6,freq:.3,...x===3?{baked:!0}:{}})}});function g(p){if(s[p])return!1;if(s[p]=e[p].chunks.map((x,_)=>ET(p,x,_,y[p])),p||(h=new mt(Wt(Kg(y2+.8)),e[0].cross.foam.material),h.frustumCulled=!1,h.position.y=Fi-.075,e[0].cross.foam.parent.add(h)),!r.children.length){let _=[0,1.4,2.6,3.5,4,4.4,4.8,5.2,5.7,6.4],T=[],f=[],m=[],w=[];_.forEach((R,C)=>{for(let O=0;O<=40;O++){let D=O/40*2*Ko,I=R*qi(D),z=R*gu(D),G=ic(I,z),B=.08,j=(ic(I+B,z)-ic(I-B,z))/(2*B),H=(ic(I,z+B)-ic(I,z-B))/(2*B),k=h1(j,1,H),J=hl((G-Fi+.05)/.22);if(T.push(I,G,z),m.push(-j/k*127,127/k,-H/k*127,127),f.push(...bT.map((V,q)=>_p(wT[q],V,J)),255),C&&O){let V=C*41+O,q=V-40-1;w.push(q-1,V-1,q,q,V-1,V)}}});let E=new mt(Wt({pos:new Float32Array(T),nrm:new Int8Array(m),col:new Uint8Array(f),idx:new Uint16Array(w)}),vt({ground:!0,lump:.5}));E.renderOrder=-4.5,E.frustumCulled=!1;let M=R=>{let C=R*2*Ko,O=4.4;for(;O<6.4&&ic(O*qi(C),O*gu(C))>Fi-.02;O+=.03);return[(O+.03)*qi(C),(O+.03)*gu(C)]},A=new mt(Wt(Ri([{m:Xo(R=>M(R%1),(R,C)=>.15*(1+.16*qi(R*25)+.12*qi(R*57+C)),56,5,"#b4def2","#4a92c4"),y:Fi-.05}])),vt({round:!0,lump:.6,freq:.3}));A.frustumCulled=!1,r.add(E,A);let S=vt({round:!0,lump:.7,freq:.4}),d=(R,C,O,D,I)=>({m:Xo(z=>[R*(C+D*z**.85)+.1*qi(z*14+R),-O+z*8.4],(z,G)=>I*Math.sqrt(yu(0,qi(of(1,z*8)*Ko/2)))*(1-z)**.6*(1+.22*qi(z*31+R)+.15*qi(z*53+G*2))+.004,38,6,"#cbe8f7","#5fabd9"),y:0}),b=new mt(Wt(Ri([d(-1,.98,1.9,2.3,.36),d(1,.98,1.9,2.3,.36),d(-1,.24,-2.5,.8,.3),d(1,.24,-2.5,.8,.3)])),S);b.frustumCulled=!1,o.add(b);let N=new mt(Wt(Ri([-1,1].map(R=>({m:Xo(C=>[R*(1.2*qi(of(1,C*2.2)*Ko/2)+1*C),-1.36*gu(of(1,C*2.2)*Ko/2)+3.4*yu(0,C-.3)],(C,O)=>.27*(1-C)**.6*(1+.2*qi(C*23+R)+.14*qi(C*41+O*2))+.004,26,6,"#cbe8f7","#5fabd9")})))),S);N.frustumCulled=!1,N.visible=!1,n.add(N),o.ring=N}return!0}return{TIDE:Fi,isle:r,wake:o,get ring(){return o.ring},show(p,x){let _=x&&g(p);if(l=x,a=p,s.forEach((T,f)=>T&&T.forEach(m=>{m.g.visible=x&&f===p})),e[0].cross){let{water:T}=e[0].cross;T.position.y=x?Fi-.075:0,h&&(h.visible=x)}return x||(r.visible=o.visible=!1,o.ring&&(o.ring.visible=!1)),_},step(p,x,_){l&&(s[a].forEach((T,f)=>{let m=e[a].chunks[f],w=m.detail[0].visible;if(T.detail[0].visible=w,T.detail[1].visible=!w,a===3&&m.g.visible)for(let E of T.detail){let M=m.detail[0].children[0].renderOrder;E.children[0].renderOrder=M+.004,E.children[1].renderOrder=M+.008}}),a||(e[0].cross.foam.visible=!1),r.visible=x&&_&&a!==2,r.visible&&r.position.set(t(p),0,i(p)))},floor:(p,x)=>yu(Fi,a===2?0:ic(p,x)),all(p){for(let x of s)if(x)for(let _ of x)_.g.visible=p}}}var{PI:io}=Math,Mo=(n,e,t,i,s=1,r="wheelRoad",o)=>[[-n,e,i,s,r,1,o],[n,e,i,s,r,1,o],[-n,t,i,s,r,0,o],[n,t,i,s,r,0,o]],Eo=[{id:"ute",name:"The ute",cut:0,engine:"ute",voice:"toot"},{id:"wagon",name:"A four-wheel drive",coat:["wagonBody"],like:"teal",mate:[-.34,2.36,.95],driver:[.44,.72,-.42],small:.8,dim:!0,wheels:Mo(.92,-1.62,1.42,.52,1,"wheel"),cut:.02,shade:5.4,tall:.55,engine:"ute",voice:"toot",perch:[0,null,-2.1],toys:{surf:[.46,2.73,.45],duck:[0,null,-1.95],teddy:[0,1.12,-2.94],horns:[0,1.52,-2.86],cat:[-.14,null,-.46,{turn:io/2,size:.85,level:!0,sink:.05}],sunnies:[0,1.74,-1.3,{tip:.12}],dog:[-.4,null,1.72],flag:[-.84,2.48,-.9],pinwheel:[.84,2.48,-.58],balloons:[-.84,2.48,2.08],rockets:[1.3,1.15,0],flowers:{y:1.3,side:[-.72,-.05,.62,1.3,1.98],back:[[.44,1.3],[.74,1.3],[-.74,1.3]],size:.85}}},{id:"taxi",name:"A taxi",coat:["taxiBody"],like:"yellow",mate:[-.4,1.3,.78],driver:[.42,.42,-.02],small:.8,dim:!0,wheels:Mo(.88,-1.62,1.52,.46),cut:.28,shade:5,tall:0,engine:"car",voice:"beep",perch:[0,null,-1.9],toys:{surf:[.6,2.16,.55,{tip:.2}],duck:[-.46,null,-1.78],teddy:[0,.98,-2.7],horns:[0,1.1,-2.44],cat:[.52,null,-1.62],sunnies:[0,1.55,-.98,{tip:.15}],dog:[.3,null,2.28],flag:[-.78,1.93,-.18],pinwheel:[.88,1.06,2.56],balloons:[-.88,1.06,2.36],rockets:[1.28,.74,-.04],flowers:{y:1,side:[-.74,-.08,.58],top:[[-.55,2.44],[-.1,2.62],[.62,2.62]],size:.8}}},{id:"limo",name:"A limousine",zoom:1.08,coat:["limoBody"],like:"white",mate:[-.36,1.3,1.45],driver:[.42,.42,-.92],small:.8,dim:!0,wheels:Mo(.88,-2.52,2.42,.46),cut:.3,shade:6.2,tall:.25,engine:"car",voice:"posh",perch:[0,null,-2.6],toys:{surf:[.44,.85,{}],duck:[0,null,-2.72],teddy:[0,.98,-3.58],horns:[0,1.12,-3.34],cat:[-.36,null,-.42],sunnies:[0,1.55,-1.88,{tip:.15}],dog:[.42,null,3.04],flag:[-.78,1.93,-1.08],pinwheel:[.78,1.93,-1.08],balloons:[-.88,1.06,3.22],rockets:[1.28,.74,-.05],flowers:{y:.98,side:[-1.5,-.75,0,.75,1.5],top:[[-.55,3.3],[-.1,3.32],[.35,3.3]],size:.8}}},{id:"bus",name:"A school bus",zoom:1.1,coat:["busBlue"],like:"blue",mate:[-.3,2.5,.55],driver:[.5,.98,-1.95],small:.8,dim:!0,wheels:Mo(.9,-1.85,1.85,.5),cut:.1,shade:6,tall:.75,engine:"bus",voice:"bus",perch:[0,null,-1.9],toys:{surf:[.46,.4,{}],duck:[.36,null,-2.18],teddy:[0,.78,-3.18],horns:[0,2.5,-2.9],cat:[-.46,null,-1.36],sunnies:[0,1.8,-3.12,{size:1.05}],dog:[.4,null,2.42],flag:[-.92,2.54,-.95],pinwheel:[.92,2.54,-.6],balloons:[-.92,2.54,1.9],rockets:[1.36,.92,0],flowers:{y:1.06,side:[-.9,-.3,.3,.9,2.76],back:[[.02,1.14],[.44,1.14]],size:.9}}},{id:"van",name:"A post van",coat:["vanRed"],like:"red",mate:[-.38,1.46,.92],driver:[.42,.62,-.42],small:.8,dim:!0,wheels:Mo(.84,-1.42,1.38,.44),cut:.24,shade:5,tall:.2,engine:"van",voice:"ding",perch:[0,null,-1.75],toys:{surf:[.52,1.62,2.32,{tip:io/2-.04,size:.82}],duck:[.34,null,-.44,{size:.8}],teddy:[0,.86,-2.3,{size:.85}],horns:[0,1.1,-2.1,{size:.8}],cat:[-.36,null,-.3,{size:.85}],sunnies:[0,1.74,-1.2,{size:.9}],dog:[-.4,null,1.76,{size:.8}],flag:[-.8,2.24,.24],pinwheel:[.8,2.24,.66],balloons:[-.84,2.2,1.7],rockets:[1.28,.86,-.1],flowers:{y:.92,side:[-.7,-.16,.38],back:[[-.4,1.1],[.36,1.1]],size:.8}}},{id:"fire",name:"A fire engine",zoom:1.12,coat:["engineRed"],like:"red",mate:[-.42,2.04,.62],driver:[.5,.98,-1.98],small:.8,dim:!0,wheels:Mo(.92,-1.9,1.75,.54,1.1),cut:-.92,shade:6,tall:.75,engine:"truck",voice:"siren",perch:[0,null,-1.5],toys:{surf:[0,-1.42,{turn:io/2,size:.9}],duck:[0,null,-2.4,{size:.8}],teddy:[0,.72,-3.12],horns:[0,2.44,-2.76],cat:[-.42,null,1.86],sunnies:[0,1.8,-3.06,{size:1}],dog:[-.42,null,2.4,{size:.9}],flag:[-.98,2.4,-.4],pinwheel:[.98,2.4,-.4],balloons:[-.98,2.4,2.6],rockets:[1.28,1.86,.9],flowers:{y:1.36,wave:0,side:[-1.16,.94,1.38,1.82],back:[[-.62,.86],[.02,.86]],size:.85}}},{id:"ambo",name:"An ambulance",zoom:1.06,coat:["amboWhite"],like:"white",mate:[-.38,1.64,1.05],driver:[.42,.74,-.72],small:.8,dim:!0,wheels:Mo(.9,-1.72,1.66,.48),cut:.16,shade:5.6,tall:.4,engine:"car",voice:"yelp",perch:[0,null,-2.1],toys:{surf:[.5,.9,{}],duck:[.36,null,-2.06,{size:.8}],teddy:[0,.8,-2.78],horns:[0,1.2,-2.48],cat:[-.36,null,.04,{size:.78}],sunnies:[0,1.88,-1.46,{size:.95}],dog:[-.42,null,2.02,{size:.85}],flag:[-.92,2.46,.26],pinwheel:[.92,2.46,-.3],balloons:[-.92,2.46,2.1],rockets:[1.36,.92,-.1],flowers:{y:1,side:[-.86,-.28,.3,.88],back:[[-.5,1.48],[0,1.48],[.5,1.48]],size:.8}}},{id:"police",name:"A police car",coat:["policeWhite"],like:"white",mate:[-.4,1.3,.78],driver:[.42,.42,-.02],small:.8,dim:!0,wheels:Mo(.88,-1.62,1.52,.46),cut:.28,shade:5.2,tall:0,engine:"car",voice:"whoop",perch:[0,null,-1.9],toys:{surf:[.2,1.92,2.1,{tip:io/2-.12,size:.85}],duck:[-.46,null,-1.78],teddy:[0,1.06,-2.88,{size:.9}],horns:[0,1.1,-2.44],cat:[.52,null,-1.62],sunnies:[0,1.55,-.9,{tip:.15}],dog:[.42,null,.72,{size:.8}],flag:[-.78,1.93,.02],pinwheel:[.88,1.06,2.4],balloons:[-.88,1.06,2.36],rockets:[1.28,.74,-.04],flowers:{y:1.1,side:[-.7,.86],back:[[-.62,.72],[.62,.72]],size:.8}}},{id:"racer",name:"A racing car",coat:["raceGreen"],like:"green",trim:"raceGold",rows:[-.62,1.98,1.95,.95],mate:[0,1.01,1.28],driver:[0,.4,-.16],small:.8,wheels:[[-1.02,-1.72,.46,1.6,"wheelRoad",1],[1.02,-1.72,.46,1.6,"wheelRoad",1],[-1.02,1.55,.54,2,"wheelRoad",0],[1.02,1.55,.54,2,"wheelRoad",0]],cut:.58,shade:5.2,tall:0,engine:"racer",voice:"vroom",fast:1.95,perch:[0,null,-1.5],toys:{surf:[.6,.1,{size:.8}],duck:[0,null,-1.7,{size:.55}],teddy:[0,.62,-2.62,{size:.7}],horns:[0,.78,-1.98,{size:.55}],cat:[-.62,null,.16,{size:.6}],sunnies:[0,.98,-.92,{size:.5}],dog:[0,null,2.3,{size:.7}],flag:[-.83,1.52,2.2],pinwheel:[.83,1.52,2.2],balloons:[-.83,1.52,2.56],rockets:[1.1,.62,.3,{size:.8}],flowers:{y:.62,wave:0,side:[-.3,.2,.7],top:[[-.22,.78],[.22,.78],[-.6,-2.58],[.6,-2.58]],size:.7}}},{id:"monster",name:"A monster truck",zoom:1.12,coat:["monsterPurple"],like:"purple",mate:[-.36,1.7,1.46],driver:[.42,1.3,-.04],small:.8,dim:!0,wheels:Mo(1.02,-1.55,1.5,.92,1.2,"wheel","monsterLime"),rims:[166,220,44],cut:.74,shade:6,tall:.75,engine:"monster",voice:"roar",perch:[0,null,-1.6],toys:{surf:[.5,2.86,2,{tip:io/2-.1,size:.88}],duck:[0,null,-1.74,{size:.85}],teddy:[0,1.56,-2.56],horns:[0,2.86,-.42],cat:[-.26,null,.2,{size:.8}],sunnies:[0,2.4,-.9,{size:.95}],dog:[.4,1.68,1.36,{size:.85}],flag:[-.92,2.02,1],pinwheel:[.92,2.02,1],balloons:[-.9,2.02,2.1],rockets:[1.2,2.18,.1],flowers:{y:1.86,side:[-.5,.05,.6,1.15],back:[[-.4,1.8],[0,1.8],[.4,1.8]],size:.9}}},{id:"dodgem",name:"A dodgem car",coat:["dodgemPink"],like:"pink",mate:[-.42,1.18,1.1],driver:[.38,.52,.22],small:.9,legs:"sit",wheels:[],cut:.72,shade:4.6,tall:0,engine:"dodgem",voice:"boing",loose:1,perch:[0,null,-1.1],toys:{surf:[.4,1.62,1.64,{tip:io/2-.1,size:.8}],duck:[.4,null,-1.1,{size:.7}],teddy:[0,.72,-1.92,{size:.85}],horns:[0,1.02,-1.52,{size:.75}],cat:[-.36,null,-1.02,{size:.7}],sunnies:[0,1.12,-1.28,{size:.7}],dog:[.44,null,1.12,{size:.75}],flag:[-.62,1.52,1.46],pinwheel:[.86,.88,.66,{size:.9}],balloons:[-.62,1.5,1.46],rockets:[1.4,.66,.5,{size:.85}],flowers:{y:.46,wave:0,side:[-1,-.4,.2,.8],back:[[-.5,.46],[0,.46],[.5,.46]],size:.8}}},{id:"quad",name:"A quad bike",coat:["quadBlue"],like:"blue",mate:[0,1.26,1.16],driver:[0,.98,.1],small:.92,legs:"ride",wheels:[[-.8,-1.02,.46,1.45,"wheel",1],[.8,-1.02,.46,1.45,"wheel",1],[-.8,1.02,.48,1.6,"wheel",0],[.8,1.02,.48,1.6,"wheel",0]],cut:.62,shade:4.4,tall:0,engine:"quad",voice:"rev",bank:1.2,perch:[0,null,-1.1],toys:{surf:[0,.1,{side:1,y:1.24,size:.8,flat:!0,out:.1}],duck:[0,1.3,-1.12,{size:.6}],teddy:[0,1.02,-1.66,{size:.7}],horns:[0,1.52,-.6,{size:.5}],cat:[-.3,1.3,-1.1,{size:.55}],sunnies:[0,1.1,-1.46,{size:.55}],dog:[.32,1.28,-1.1,{size:.5}],flag:[.56,1.6,1.6],pinwheel:[-.56,1.5,-.34,{size:.7}],balloons:[-.56,1.6,1.6],rockets:[.82,1.3,1.12,{size:.62}],flowers:{y:.98,wave:0,side:[-1.2,-.8,.8,1.2],back:[[-.2,1],[.2,1]],size:.75}}},{id:"bike",name:"A motorbike",coat:["postRed"],like:"red",mate:[0,1.12,.98],driver:[0,1,-.02],small:.92,legs:"ride",wheels:[[0,-1.42,.52,1,"wheelBike",1],[0,1.18,.52,1,"wheelBike",0]],cut:.52,shade:4.2,tall:0,engine:"bike",voice:"meep",bank:4.5,perch:[0,null,-1.5],toys:{surf:[0,.52,{side:1,y:1.2,size:.8,flat:!0,out:.12}],duck:[0,1.32,-.8,{size:.5}],teddy:[0,1.36,1.47,{turn:io,size:.7}],horns:[0,1.44,-1.16,{size:.5}],cat:[-.366,null,1,{size:.45,level:!0,sink:.08}],sunnies:[0,1.28,-1.32,{size:.42}],dog:[0,1.16,-1.62,{size:.6}],flag:[.42,1.55,1.42],pinwheel:[-.56,1.4,-.68,{size:.7}],balloons:[-.42,1.55,1.42],rockets:[.36,.66,1.18,{size:.65}],flowers:{y:1.34,wave:0,side:[.75,1.23],back:[[-.27,1.34],[.27,1.34]],size:.75}}},{id:"tractor",name:"A tractor",coat:["farmRed"],like:"red",mate:[-.36,.98,2.26],driver:[0,1.18,.52],small:.9,legs:"sit",wheels:[[-.72,-1.72,.52,.9,"wheel",1,"cream"],[.72,-1.72,.52,.9,"wheel",1,"cream"],[-.98,.62,.98,1.35,"wheel",0,"cream"],[.98,.62,.98,1.35,"wheel",0,"cream"]],cut:-.3,shade:5.2,tall:.2,engine:"tractor",voice:"putt",perch:[0,null,-1.5],toys:{surf:[.6,2.2,1.4,{tip:io/2-.36,size:.85}],duck:[0,null,-1.5,{size:.75}],teddy:[0,1.06,-2.44,{size:.8}],horns:[0,1.74,-2.12,{size:.8}],cat:[-.08,null,-.86,{size:.85}],sunnies:[0,1.44,-2.42,{size:.72}],dog:[.42,null,2.42],flag:[-.54,2.74,1.12],pinwheel:[-.96,1.22,1.96],balloons:[-.9,1.22,2.82],rockets:[.7,1.34,-.95,{size:.9}],flowers:{y:1.2,wave:0,side:[1.9,2.3,2.7],back:[[-.6,.92],[0,.92],[.6,.92]],size:.8}}},{id:"dumper",name:"A dump truck",coat:["dumpYellow"],like:"yellow",mate:[-.38,2.1,1.1],driver:[.62,1.52,-1.35],small:.82,dim:!0,wheels:Mo(.94,-1.45,1.35,.8,1.35,"wheel","dumpYellow"),cut:-.55,shade:5.6,tall:.6,rims:[242,167,19],engine:"truck",voice:"airhorn",perch:[-.44,null,-1.6],toys:{surf:[.62,.8,{}],duck:[.6,3.02,-1.1,{size:.8}],teddy:[0,1.1,-2.56],horns:[0,1.52,-2.36],cat:[-.46,null,-1.55],sunnies:[.6,2.42,-2.04,{size:.55}],dog:[-.36,null,2.02],flag:[1.16,2.68,-.7],pinwheel:[-1.16,2.68,-.7],balloons:[-1.16,2.66,2.4],rockets:[1.44,1.88,.7],flowers:{y:2.4,side:[-.22,.42,1.08,1.72],size:.95}}},{id:"digger",name:"An excavator",nose:1.9,coat:["digOrange"],like:"teal",mate:[-.4,1.86,.88],driver:[-.5,1.02,-.42],small:.8,dim:!0,wheels:[],cut:.3,shade:5.6,tall:.45,engine:"truck",voice:"backing",perch:[-.5,null,-.6],toys:{surf:[0,1.46,{turn:io/2}],duck:[.44,null,-.12,{size:.65}],teddy:[-.5,1.24,-1.28,{size:.75}],horns:[-.5,2.5,-1,{size:.6}],cat:[-.52,null,-.46,{turn:-io/2,size:.72,level:!0}],sunnies:[-.5,1.92,-1.2,{size:.46}],dog:[.36,null,.66,{size:.85}],flag:[.92,2.04,.42],pinwheel:[.92,2.04,1.04],balloons:[-.9,2.4,-.8],rockets:[1.28,1.04,.9],flowers:{y:1.38,side:[.55,1,1.45],back:[[-.66,1.52],[-.16,1.62],[.8,1.56]],size:.95}}},{id:"crane",name:"A crane",nose:.35,coat:["craneBlue"],like:"blue",mate:[.4,1.22,.72],driver:[.48,1.06,-1.08],small:.8,dim:!0,wheels:Mo(.92,-1.42,1.36,.62,1.25,"wheel","craneGold"),rims:[255,190,30],cut:.02,shade:6,tall:.6,engine:"truck",voice:"winch",perch:[-.46,null,-.9],toys:{surf:[0,.4,{side:1,y:1.36,size:.8,flat:!0,out:.08}],duck:[.26,null,1.88,{size:.7}],teddy:[.36,.94,-2.62,{size:.85}],horns:[.48,2.5,-1.62,{size:.6}],cat:[.48,null,-1.06,{size:.72}],sunnies:[.48,1.94,-1.98,{size:.48}],dog:[-.5,null,.3,{size:.7}],flag:[.92,1.62,1.34],pinwheel:[.92,1.62,-.16,{size:.9}],balloons:[-.62,1.98,2.1],rockets:[1.36,1.14,.1],flowers:{y:1.06,wave:0,side:[-.66,-.22,.22,.66],back:[[-.1,1.16],[.36,1.12]],size:.85}}},{id:"hover",name:"A hovercraft",coat:["hoverRed"],like:"red",mate:[-.4,.82,.55],driver:[.42,.88,-.34],small:.9,legs:"sit",wheels:[],shade:5,tall:0,engine:"fan",voice:"whoosh",float:.1,slip:.35,bank:-.6,perch:[-.3,null,-1.5],toys:{surf:[-1.1,-.4,{}],duck:[-.32,null,-1.5,{size:.7}],teddy:[.86,.98,-2.3],horns:[0,1.06,-1.8],cat:[.48,null,.8],sunnies:[0,1.04,-2.46,{size:.8}],dog:[-.42,null,-.4],flag:[.98,.98,1.5],pinwheel:[.98,.98,-1.5],balloons:[-.98,.98,1.5],rockets:[1.44,.72,.5],flowers:{y:.86,wave:0,side:[-1.8,-.85,.2,1.3],back:[[-.5,.86],[0,.86],[.5,.86]],size:.9}}},{id:"ship",name:"A space ship",coat:["hull","hullPale"],like:"teal",mate:[0,1.48,1.1],driver:[0,.92,-.55],small:.9,wheels:[],shade:5.2,tall:.3,engine:"ship",voice:"zap",float:.42,bank:2.2,perch:[0,null,-1.5],toys:{surf:[0,2.06,{turn:io/2}],duck:[-.92,null,.95,{size:.7}],teddy:[0,.95,-2.4,{size:.75}],horns:[0,1.3,-1.72,{size:.6}],cat:[.09,null,-1.56,{size:.72,level:!0,lean:.3}],sunnies:[0,1.1,-2.14,{size:.42}],dog:[0,null,.3,{size:.7}],flag:[.56,1.84,1.7],pinwheel:[-.92,1.16,.2],balloons:[-.56,1.84,1.7],rockets:[1.52,.55,.9,{size:.8}],flowers:{y:.7,wave:0,side:[.55,1,1.45],back:[[0,1.24],[-.34,.95],[.34,.95],[0,.66]],size:.85}}},{id:"plane",name:"A jumbo jet",zoom:2.05,coat:["jetWhite"],like:"white",mate:[-.24,2.3,-3.52],driver:[.38,1.02,-5.36],small:.86,dim:!0,wheels:[],shade:9,tall:0,engine:"jet",voice:"chime",float:0,bank:3.2,fast:1.7,sky:{k:2.6,wide:2.4,high:[13,15,15,18],climb:14,back:42,up:23,stop:38,chest:4.6,tot:3},perch:[0,null,0],toys:{surf:[0,.2,{size:.95}],duck:[0,null,-4.72,{size:.8,sink:.07}],teddy:[0,1.5,-7.36],horns:[0,2.72,-6.42],cat:[0,null,-2.52,{size:.9}],sunnies:[0,2.24,-7.06,{size:1.05}],dog:[0,null,2.52,{size:.9}],flag:[.34,null,3.3,{size:1.1}],pinwheel:[0,5.06,7.3,{size:1.1}],balloons:[-.34,null,3.72,{size:1.15}],rockets:[1.42,1.62,3,{size:1.15}],flowers:{y:1.98,side:[-3.4,-2.4,-1.4,-.4,.6,1.6,2.6],size:.85}}},{id:"boat",name:"A speedboat",zoom:1.12,coat:["boatOrange"],like:"teal",mate:[-.4,.5,1.02],driver:[.42,.64,.16],small:.88,legs:"sit",wheels:[],shade:6,tall:1,engine:"boat",voice:"ahoy",float:0,bank:2.6,loose:.35,fast:1.2,river:{sit:.36,pole:[0,2,2.36],line:4.3,back:5.4,up:.9},perch:[0,null,-2.2],toys:{surf:[.7,1.02,1.3,{tip:io/2-.2,size:.85}],duck:[-.42,null,-1.62,{size:.8}],teddy:[0,1.2,-3.42,{size:.8}],horns:[0,null,-2.6,{size:.7}],cat:[.42,null,-1.66,{size:.8}],sunnies:[0,1.32,-1.62,{size:.9}],dog:[.4,null,1.9,{size:.7}],flag:[-.98,1.04,2.3],pinwheel:[.98,1.04,2.3],balloons:[-.98,1.04,.1],rockets:[1.4,.92,1,{size:.9}],flowers:{y:.92,side:[-1.1,-.45,.2,1,1.8],back:[[-.5,.8],[.5,.8]],size:.85}}},{id:"cow",name:"A cow",coat:["hideWhite"],like:"white",mate:[0,2.04,.58],driver:[0,1.82,-.38],small:.9,legs:"ride",wheels:[],shade:4.4,tall:.3,voice:"moo",walks:!0,perch:[0,null,1.1],toys:{surf:[0,.34,{side:1,y:1.64,size:.8}],duck:[0,null,-1.44,{on:"head",size:.36}],teddy:[0,1.18,-1.12,{size:.8}],horns:[0,null,-.66,{on:"head",size:.6}],cat:[.05,null,-1.06,{on:"head",size:.45,level:!0,sink:.08,lean:.35}],sunnies:[0,.76,-1.2,{on:"head",size:.44}],dog:[0,null,1.26,{size:.7}],flag:[.46,null,.98,{size:.9}],pinwheel:[.4,null,1.5,{size:.8}],balloons:[-.42,null,1.42],rockets:[.83,1.24,.34,{size:.8,board:!0}],flowers:{y:1.52,side:[-.62,.02,.46,.9],back:[[-.3,1.5],[.3,1.5]],size:.8}}},{id:"bull",name:"A bucking bull",coat:["bullHide"],like:"red",mate:[0,2.04,.88],driver:[0,1.82,.02],small:.9,legs:"ride",wheels:[],shade:4.6,tall:.35,voice:"snort",walks:!0,perch:[0,null,1.2],toys:{surf:[0,.6,{side:1,y:1.6,size:.8}],duck:[0,null,-1.5,{on:"head",size:.36}],teddy:[0,1.16,-1.2,{size:.8}],horns:[0,.98,-.72,{on:"head",size:.55}],cat:[.05,null,-.8,{on:"head",size:.45,level:!0,sink:.08,lean:.35}],sunnies:[0,.6,-1.24,{on:"head",size:.46}],dog:[0,null,1.32,{size:.65}],flag:[.46,null,.98,{size:.9}],pinwheel:[.4,null,1.46,{size:.8}],balloons:[-.42,null,1.42],rockets:[.84,1.24,.46,{size:.8,board:!0}],flowers:{y:1.52,side:[.42,.78,1.1],back:[[-.3,1.5],[.3,1.5]],size:.8}}},{id:"unicorn",name:"A unicorn",coat:["horsey"],like:"white",mate:[0,2.04,.58],driver:[0,1.82,-.38],small:.9,legs:"ride",wheels:[],shade:4.4,tall:.3,voice:"neigh",walks:!0,perch:[0,null,1],toys:{surf:[0,.3,{side:1,y:1.66,size:.8}],duck:[0,null,-1.02,{on:"head",size:.34}],teddy:[0,1.22,-1.06,{size:.75}],horns:[0,1.3,-.52,{on:"head",size:.5}],cat:[.045,null,-.32,{on:"head",size:.37,level:!0,sink:.12}],sunnies:[0,1.04,-.78,{on:"head",size:.44}],dog:[.04,null,1.16,{size:.62}],flag:[.38,null,.92,{size:.9}],pinwheel:[.32,null,1.38,{size:.8}],balloons:[-.4,null,1.3],rockets:[.74,1.32,.26,{size:.76,board:!0}],flowers:{y:1.56,side:[-.52,.08,.5,.9],back:[[-.25,1.5],[.25,1.5]],size:.8}}},{id:"camel",name:"A camel",coat:["camelTan","camelLight","camelTuft"],like:"teal",climb:{"":[1.1,.95,.75],Leg:[.24,1.1,4,0,0],Head:[1.52,1.15,6,-.34,-.95],Tail:[1.14,.62,2,.08,0]},mate:[0,2.12,1.02],driver:[0,1.8,-.72],small:.9,legs:"ride",wheels:[],shade:5,tall:.45,voice:"grumble",walks:!0,perch:[0,null,.2],toys:{surf:[0,.26,{side:1,y:1.78,size:.8}],duck:[0,null,-1.56,{on:"head",size:.34}],teddy:[0,1.32,-1.14,{size:.7}],horns:[0,2.36,-1.04,{size:.55}],cat:[.06,null,-1.1,{on:"head",size:.46,level:!0,sink:.34,lean:.12}],sunnies:[0,1.17,-1.4,{on:"head",size:.38}],dog:[0,null,.16,{size:.8}],flag:[.42,2,1.36,{size:.9}],pinwheel:[.44,1.7,1.62,{size:.8}],balloons:[-.5,2,1.62],rockets:[.8,1.36,.28,{size:.8,board:!0}],flowers:{y:1.68,side:[.62,1,1.36],size:.85}}},{id:"dino",name:"A dinosaur",zoom:1.12,coat:["dino","dinoDark"],like:"green",voice:"rumble",tall:1,walks:!0,toys:{surf:[0,.5,{side:1,y:2.88}],duck:[0,null,-1.5,{on:"head",size:.7}],teddy:[0,2.35,-1.15],horns:[0,.8,-.2,{on:"head",size:.95}],cat:[0,null,-.5,{on:"head",size:.55}],sunnies:[0,.42,-.95,{on:"head",size:.95}],dog:[0,null,1.98],flag:[.62,null,1.5],pinwheel:[-.62,null,1.5],balloons:[-.3,null,2.5],rockets:[null,1.6,.7],flowers:{y:2.02,side:[-.4,.2,.8,1.4],back:[],size:1}}}],fl=n=>Eo.find(e=>e.id===n)||Eo[0];var bu=["#f3b48e","#fbd3b6","#dc9c70","#bb7a4b","#8d5836","#633f29"],sc=["#5d3520","#2b2226","#ecbd55","#cf6a2f","#9a6533","#e9e2d8","#f27fb2","#5a8fe0","#8d5fd0"],oc=[null,"#ea3a2c","#f58a1f","#f7c325","#5fb04a","#1fa39b","#3f86dd","#8a5fd0","#f27fb2","#3a3446","#f4eee4"],Sr={none:{},bush:{m:"hatBush",over:"top",dye:{hat:1,band:.45}},felt:{m:"hatFelt",over:"top",dye:{felt:1,plait:.45}},cap:{m:"hatCap",over:"top"},pink:{m:"hatPink",over:"top",dye:{pink:1}},dino:{m:"hatDino",over:"all",dye:{dino:1,dinoDark:.7}},astro:{m:"hatAstro",over:"all",dye:{suitWhite:1}},pirate:{m:"hatPirate",over:"top",dye:{pirate:1}},hero:{m:"hatHero",dye:{heroTrim:1}},cow:{m:"hatCow",over:"top",dye:{cowHat:1}},roo:{m:"hatRoo",over:"all",dye:{roo:1,rooLight:1.5}},fire:{m:"hatFire",over:"top",dye:{helmet:1}},cat:{m:"hatCat",over:"all",dye:{cat:1}},shark:{m:"hatShark",over:"all",dye:{sharkSkin:1}},knight:{m:"hatKnight",over:"all",dye:{stripe:1}},wizard:{m:"hatWizard",over:"top",dye:{robe:1}}},ac=Object.values(Sr).filter(n=>n.m).map(n=>n.m),v2=n=>Object.values(Sr).find(e=>e.m===n)||{},xu={short:"hairShort",long:"hairLong",curly:"hairCurly",pigs:"hairPigs",spiky:"hairSpiky",bun:"hairBun",pony:"hairPony",bob:"hairBob",mohawk:"hairMohawk",bald:null},rc={tee:{m:"body",arm:["shirt"],dye:{shirt:1}},stripes:{m:"bodyStripes",arm:["shirt"],dye:{shirt:1}},overalls:{m:"bodyOveralls",arm:["shirt"],dye:{shirt:1}},dino:{m:"bodyDino",back:"dino",arm:["dino","dino"],dye:{dino:1,dinoBelly:1.5}},astro:{m:"bodyAstro",back:"pack",arm:["suitWhite","button"],dye:{suitWhite:1}},pirate:{m:"bodyPirate",arm:["stripe"],dye:{stripe:1}},hero:{m:"bodyHero",back:"cape",arm:["hero","heroTrim"],dye:{hero:1}},cow:{m:"bodyCow",arm:["denim"],dye:{denim:1}},roo:{m:"bodyRoo",back:"roo",arm:["roo","roo"],dye:{roo:1,rooLight:1.5}},fire:{m:"bodyFire",arm:["fire","leather"],dye:{fire:1}},cat:{m:"bodyCat",back:"cat",arm:["cat","cat"],dye:{cat:1}},shark:{m:"bodyShark",back:"shark",arm:["sharkSkin","sharkSkin"],dye:{sharkSkin:1}},knight:{m:"bodyKnight",arm:["steel","steelDark"],dye:{button:1}},wizard:{m:"bodyWizard",arm:["robe"],dye:{robe:1}}},vu={pants:{m:"legs"},shorts:{m:"legsShorts",bare:!0},skirt:{m:"legsSkirt",bare:!0,dye:{skirt:1}},dino:{m:"legsPaws",dye:{dino:1}},astro:{m:"legsBoots",paint:{navy:"suitWhite",boot:"panel",cuff:"button"},dye:{navy:1}},pirate:{m:"legsBoots",paint:{navy:"pirate",boot:"boot",cuff:"leather"}},hero:{m:"legsBoots",paint:{navy:"hero",boot:"heroTrim",cuff:"heroTrim"},dye:{navy:1}},cow:{m:"legsBoots",paint:{navy:"denim"},dye:{}},roo:{m:"legsPaws",paint:{dino:"roo"},dye:{dino:1}},fire:{m:"legsBoots",paint:{navy:"fire",boot:"pirate",cuff:"fireBand"},dye:{navy:1}},cat:{m:"legsPaws",paint:{dino:"cat"},dye:{dino:1}},shark:{m:"legsPaws",paint:{dino:"sharkSkin"},dye:{dino:1}},knight:{m:"legsBoots",paint:{navy:"steel",boot:"steelDark",cuff:"steel"}},wizard:{m:"legsRobe",dye:{robe:1}}},wu=[{id:"plain",wear:{hat:"bush",top:"tee",legs:"pants"}},{id:"dino"},{id:"astro"},{id:"pirate"},{id:"hero"},{id:"cow"},{id:"fire"},{id:"roo"},{id:"cat"},{id:"shark",price:30},{id:"knight",price:40},{id:"wizard",price:50}].map(n=>({...n,wear:n.wear||{hat:n.id,top:n.id,legs:n.id}})),p1=[{hat:"bush",hair:"short",top:"tee",legs:"pants",skin:0,tint:0,dye:0},{hat:"bush",hair:"short",top:"tee",legs:"pants",skin:0,tint:0,dye:3}],tr=n=>[1,3,5].map(e=>parseInt(n.slice(e,e+2),16)),d1=n=>n[0]<<16|n[1]<<8|n[2],TT=(n,e)=>tr(n).map(t=>Math.round(e>1?t+(255-t)*(e-1):t*e));function m1(n){for(let x in n)if(x.startsWith("hat")){let _=n[x];if(!_.lit){_.lit=!0;for(let T=3;T<_.col.length;T+=4)_.col[T]=Math.max(_.col[T],118),_.nrm[T]=Math.sign(_.nrm[T]||1)*Math.max(Math.abs(_.nrm[T]),34)}}let e={},t=new Map,i=x=>e[x]||(e[x]=Wt(n[x])),s={},r=56,o=.76,l=x=>Math.floor((x/o+1)*r/2),a=x=>{if(s[x])return s[x];let{pos:_,idx:T}=n[x],f=s[x]=new Float32Array(r*r).fill(9);for(let m=0;m<T.length;m+=3){let[w,E,M]=[T[m]*3,T[m+1]*3,T[m+2]*3],A=(d,b)=>Math.hypot(_[d]-_[b],_[d+2]-_[b+2]),S=Math.min(24,Math.ceil(Math.max(A(w,E),A(E,M),A(M,w))/(o/r)));for(let d=0;d<=S;d++)for(let b=0;b<=S-d;b++){let N=d/S,R=b/S,C=1-N-R,O=l(_[w]*C+_[E]*N+_[M]*R),D=l(_[w+2]*C+_[E+2]*N+_[M+2]*R);O>=0&&D>=0&&O<r&&D<r&&(f[D*r+O]=Math.min(f[D*r+O],_[w+1]*C+_[E+1]*N+_[M+1]*R))}}return f},h={hatCap:[.455,.47,.34],hatPirate:[.44,.44,.28]},y=(x,_)=>{let T=`${x}<${_}`;if(e[T])return e[T];let f=n[x.slice(0,-3)],m=f.pos.slice(),[w,E,M]=h[_],A=x==="hairBunHat"?1:x==="hairMohawkHat"?.56:E;for(let S=0;S<m.length;S+=3){let d=m[S+1],b=Math.hypot(m[S],m[S+2]);if(!(d<=w))if(b<A){let N=Math.min(1,M/b);m[S]*=N,m[S+2]*=N,m[S+1]=Math.min(d,w+.05)}else m[S+1]=w+.09*Math.tanh((d-w)/.09)}return e[T]=Wt({...f,pos:p(m,x)})},g=(x,_)=>{if(h[_])return y(x,_);let T=`${x}<${_}`;if(e[T])return e[T];let f=a(_),m=n[x].pos.slice();for(let w=0;w<m.length;w+=3){let E=l(m[w]*1.015),M=l(m[w+2]*1.015);if(E<0||M<0||E>=r||M>=r)continue;let A=9;for(let S=-1;S<2;S++)for(let d=-1;d<2;d++)E+S>=0&&M+d>=0&&E+S<r&&M+d<r&&(A=Math.min(A,f[(M+d)*r+E+S]));m[w+1]=Math.min(m[w+1],A-.012)}return e[T]=Wt({...n[x],pos:p(m,x)})},p=(x,_)=>{let T=_==="hairCurlyHat"?1.05:1.5;for(let f=0;f<x.length;f+=3){let m=x[f]/.34,w=(x[f+1]-.3)/.32,E=x[f+2]/.32,M=Math.hypot(m,w,E);if(M>T||M<.5||w<-.1||E>-.27*M)continue;let A=Math.min(1,.9/M);x[f]*=A,x[f+1]=.3+w*.32*A,x[f+2]*=A}return x};return{has:x=>!!n[x],get(x,_,T){let f=_?Object.keys(_):[];if(!f.length)return i(x);let m=x+JSON.stringify(_)+(T||""),w=t.get(m);if(w)return w;let E=T?g(x,T):i(x),M=new Map(f.map(S=>[d1(tr(fr[S])),_[S]])),A=new Uint8Array(n[h[T]?x.slice(0,-3):x].col);for(let S=0;S<A.length;S+=4){let d=M.get(A[S]<<16|A[S+1]<<8|A[S+2]);d&&(A[S]=d[0],A[S+1]=d[1],A[S+2]=d[2])}return w=new Zi,w.setAttribute("position",E.attributes.position),w.setAttribute("nrm",E.attributes.nrm),w.setAttribute("col",new bi(A,4,!0)),w.setIndex(E.index),w.boundingSphere=E.boundingSphere,t.set(m,w),w}}}var af=(n,e)=>{let t={};for(let i in n.paint||{})t[i]=tr(fr[n.paint[i]]);if(e)for(let i in n.dye||{})t[i]=TT(e,n.dye[i]);return t},bp=(n,e)=>{let t=Sr[e.hat];return t&&t.m?n.get(t.m,af(t,oc[e.dye])):null},AT=(n,e,t)=>{let i=af(n,e),s=(...o)=>{for(let l of o)if(i[l])return i[l]},r=s("navy","dino","skirt","robe")||tr(fr[n.m==="legsPaws"?"dino":n.m==="legsSkirt"?"skirt":n.m==="legsRobe"?"robe":"navy"]);return{navy:r,cuff:n.bare?t:r,boot:s("boot")||(n.m==="legsPaws"?r:tr(fr[n.m==="legsSkirt"?"shoe":"boot"]))}};function lf(n,e,{seated:t=!1}={}){let i=new Ct,s=new Ct,r=new Ct,o=new Ct,l=m=>{let w=new mt(n.get("face"),e);return w.frustumCulled=!1,m.add(w),w},a=l(i);i.add(s);let h=l(s);s.add(r,o),r.position.y=.98;let y=l(r),g=l(r),p=l(r),x=l(o),_=[-1,1].map(m=>{let w=l(s);return w.position.set(m*.27,.9,0),w});a.visible=!t,g.scale.set(1.015,1,1.015);let T=null,f={astride(m){T=m,a.visible=!t||!!m},root:i,chest:s,head:r,legs:a,arms:_,back:o,hat:p,look:null,kind:null,wear(m,w){f.look=m;let E=rc[m.top]||rc.tee,M=vu[m.legs]||vu.pants,A=oc[m.dye],S=af(E,A),d=tr(bu[m.skin]);h.geometry=n.get(E.m,S),a.geometry=T?n.get(T==="sit"?"legsSit":"legsRide",AT(M,A,d)):n.get(M.m,M.bare?{...af(M,A),skin:d}:af(M,A));let[b,N]=E.arm,R=C=>S[C]||tr(fr[C]);_.forEach(C=>{C.geometry=n.get("arm",{shirt:R(b),skin:N?R(N):d})}),y.geometry=n.get("face",{skin:d,cheek:d.map((C,O)=>Math.round(C*[.98,.76,.83][O]))}),f.kind=E.back||null,x.visible=!!E.back&&!t,x.visible&&(x.geometry=n.get("back"+E.back[0].toUpperCase()+E.back.slice(1),E.back==="cape"?{}:S),o.position.set(...Lv[E.back])),f.setHat(w?null:bp(n,m),(Sr[m.hat]||{}).over,(Sr[m.hat]||{}).m)},air(m,w){if(!p.visible)return;let E=m>.02;if(p.position.y=.66*m+(E?.025*Math.sin(w*3)*m:0),p.rotation.set(.1*m,0,.1*m*Math.sin(w*2.1)),E===f.up)return;f.up=E;let M=xu[f.look.hair],A=E?null:(Sr[f.look.hat]||{}).over;g.visible=!!M&&A!=="all",g.visible&&(g.geometry=n.get(A==="top"?M+"Hat":M,{hair:tr(sc[f.look.tint])},A==="top"&&Sr[f.look.hat].m))},setHat(m,w,E){f.up=!1,p.visible=!!m,m&&(p.geometry=m);let M=xu[f.look.hair],A=m?w:null;if(g.visible=!!M&&A!=="all",g.visible&&(g.geometry=n.get(A==="top"?M+"Hat":M,{hair:tr(sc[f.look.tint])},A==="top"&&E)),t&&m&&f.open)p.scale.y=1,p.position.y=0;else if(t&&m){let S=m.boundingBox||(m.computeBoundingBox(),m.boundingBox),d=S.max.y>.76?.31/(S.max.y-.45):1;p.scale.y=d,p.position.y=.45*(1-d)}},sway(m,w){x.visible&&(f.kind==="cape"?o.rotation.set(-.02-w*.022-.05*Math.sin(m*9),0,.03*Math.sin(m*5)):f.kind!=="pack"?o.rotation.set(.05*Math.sin(m*7),.28*Math.sin(m*5),0):o.rotation.set(0,0,0))}};return f}var Vr=["surf","dog","flag","cat","pinwheel","balloons","duck","flowers","horns","rockets","teddy","sunnies"].map(n=>({id:n})),lc=100,cf=20,mr=[{id:"teal",c:"#189a93"},{id:"red",c:"#e23a2c"},{id:"yellow",c:"#f6b91d"},{id:"green",c:"#5aa83f"},{id:"blue",c:"#3a7fd8"},{id:"purple",c:"#8a5fd0"},{id:"pink",c:"#f07db0"},{id:"white",c:"#efe8dc"},{id:"flames",c:"#33293f",kind:2},{id:"spots",c:"#7cb944",kind:3},{id:"rainbow",c:"#ffffff",kind:1,price:30},{id:"gold",c:"#f7b91a",kind:4,price:60}];function _u(n,e,t,i,s=n.get(t)){let r=d1(tr(fr[i])),o=e[t].col,l=[],a=[],h=s.index.array;for(let y=0;y<h.length;y+=3){let g=h[y]*4;(d1([o[g],o[g+1],o[g+2]])===r?l:a).push(h[y],h[y+1],h[y+2])}return[l,a].map(y=>{let g=new Zi;for(let p of["position","nrm","col"])g.setAttribute(p,s.attributes[p]);return g.setIndex(y),g})}function _2(n,e){let[t,i]=_u(n,e,"uteFront","teal"),[s,r]=_u(n,e,"uteBack","tray");return{panels:t,front:i,tray:s,back:r}}function b2(){let n=["teal","tray"].map(t=>{let i=vt({lump:.45,freq:.36,paint:!0,rider:!0});return i.userData.own=tr(fr[t]).map(s=>s/255),i}),e=t=>{let i=mr.find(r=>r.id===t)||mr[0],s=tr(i.c).map(r=>r/255);n.forEach((r,o)=>{let l=o===1&&!i.kind,a=l?r.userData.own:s;r.uniforms.uTint.value.set(...a.map((h,y)=>(h/r.userData.own[y])**2)),r.uniforms.uKind.value=l?0:i.kind||0})};return e("teal"),{mats:n,set:e}}var w2="outback-treasure-hunt",S2=()=>4+Math.floor(Math.random()*3),g1=()=>11+Math.floor(Math.random()*2),Mt={coins:0,owned:[],looks:p1.map(n=>({...n})),ute:"teal",dry:4,mist:g1(),snow:3,car:"ute",paints:{},won:[],toys:[],bare:1,found:0,place:0,robot:0},Aa=(n,e)=>Number.isInteger(n)&&n>=0&&n<e?n:0,RT=(n,e)=>{n=n&&typeof n=="object"?n:{};let t=(i,s)=>Object.prototype.hasOwnProperty.call(s,n[i])?n[i]:e[i];return{hat:t("hat",Sr),hair:t("hair",xu),top:t("top",rc),legs:t("legs",vu),skin:Aa(n.skin,bu.length),tint:Aa(n.tint,sc.length),dye:n.dye===void 0?e.dye:Aa(n.dye,oc.length)}};try{let n=JSON.parse(localStorage.getItem(w2));if(n&&typeof n=="object"){Mt.coins=Number.isInteger(n.coins)&&n.coins>=0?Math.min(n.coins,lc):0;let e=[...wu,...mr].filter(i=>i.price).map(i=>i.id);Mt.owned=Array.isArray(n.owned)?e.filter(i=>n.owned.includes(i)):[],Mt.found=Aa(n.found,4),Mt.place=Aa(n.place,Mt.found+1),Mt.robot=Aa(n.robot,3),n.dry!==void 0&&(Mt.dry=Aa(n.dry,6)),Number.isInteger(n.mist)&&(Mt.mist=Aa(n.mist,13)),Number.isInteger(n.snow)&&(Mt.snow=Aa(n.snow,7)),Eo.some(i=>i.id===n.car)&&(Mt.car=n.car);let t=i=>Array.isArray(i)?Vr.map(s=>s.id).filter(s=>i.includes(s)):[];if(Mt.won=t(n.won),Mt.toys=n.bare===1?t(n.toys).filter(i=>Mt.won.includes(i)):[],Mt.looks=p1.map((i,s)=>RT(Array.isArray(n.looks)?n.looks[s]:null,i)),mr.some(i=>i.id===n.ute&&(!i.price||Mt.owned.includes(i.id)))&&(Mt.ute=n.ute),n.paints&&typeof n.paints=="object")for(let{id:i}of Eo)i!=="ute"&&mr.some(s=>s.id===n.paints[i]&&(!s.price||Mt.owned.includes(s.id)))&&(Mt.paints[i]=n.paints[i])}}catch{}var Su=n=>n==="ute"?Mt.ute:Mt.paints[n]||"own",M2=(n,e)=>{n==="ute"?Mt.ute=e:e==="own"?delete Mt.paints[n]:Mt.paints[n]=e},wp=0,cc=()=>{clearTimeout(wp),wp=0;try{localStorage.setItem(w2,JSON.stringify(Mt))}catch{}},jo=()=>{wp||(wp=setTimeout(cc,1500))};addEventListener("pagehide",cc);document.addEventListener("visibilitychange",()=>{document.hidden&&cc()});var La={};ab(La,{ah:()=>P1,baa:()=>ir,beep:()=>U1,boing:()=>Us,bonk:()=>LT,buzz:()=>Tu,chomp:()=>Mp,choo:()=>L1,chug:()=>R1,clap:()=>bf,click:()=>oo,clonk:()=>V1,clop:()=>H1,cow:()=>uc,crack:()=>UT,creak:()=>fc,dig:()=>w1,ding:()=>Mu,drop:()=>A1,drum:()=>E1,flap:()=>OT,giggle:()=>Wr,gulp:()=>yl,gust:()=>Lp,hooray:()=>Qo,hop:()=>dc,horn:()=>wf,isSiren:()=>kp,jets:()=>mf,moo:()=>gf,motor:()=>Sp,munch:()=>Ep,nibble:()=>kT,oops:()=>ea,pat:()=>FT,patter:()=>B1,pay:()=>yf,pop:()=>Au,present:()=>xf,rain:()=>Eu,ratchet:()=>k1,saw:()=>Tp,scatter:()=>b1,servo:()=>S1,shears:()=>z1,shutter:()=>W1,siren:()=>Np,skate:()=>F1,skid:()=>C1,sleep:()=>v1,snore:()=>Rp,snuffle:()=>Dp,sparkle:()=>Ia,splash:()=>gl,squeak:()=>NT,squeal:()=>I1,squelch:()=>hc,step:()=>M1,stomp:()=>O1,stretch:()=>D1,swipe:()=>Ca,swoosh:()=>Cp,tend:()=>x1,thud:()=>Cs,thunder:()=>_1,toot:()=>Ap,toss:()=>vf,twang:()=>PT,unfold:()=>Pp,voice:()=>Up,wake:()=>ro,whee:()=>Pa,whistle:()=>N1,wind:()=>Ru,wink:()=>Ip,yum:()=>_f,zoom:()=>T1});var It,nr,ml;function ro(){if(It){It.state==="suspended"&&It.resume().catch(()=>{});return}let n=window.AudioContext||window.webkitAudioContext;if(!n)return;try{It=new n({latencyHint:.05})}catch{It=new n}nr=It.createGain(),nr.gain.value=.5,nr.connect(It.destination);let e=It.createOscillator(),t=It.createOscillator(),i=It.createBiquadFilter(),s=It.createGain(),r=It.createOscillator(),o=It.createGain();e.type="sawtooth",e.frequency.value=52,t.type="triangle",t.frequency.value=104,i.type="lowpass",i.frequency.value=260,s.gain.value=0,r.frequency.value=13,o.gain.value=.02,r.connect(o),o.connect(s.gain),e.connect(i),t.connect(i),i.connect(s),s.connect(nr),e.start(),t.start(),r.start(),ml={o1:e,o2:t,g:s,putt:r,pg:o,f:i}}var E2={ute:[50,16,260,12,.075,.025],car:[62,20,230,19,.06,.012],bus:[38,9,210,9,.09,.03],truck:[33,8,240,8,.095,.034],tractor:[44,7,330,6.2,.08,.052],bike:[74,40,420,21,.055,.026],fan:[118,26,520,33,.04,.016],ship:[146,60,620,5,.03,.012],van:[66,20,300,15,.055,.02],racer:[104,96,640,36,.042,.01],quad:[68,34,400,18,.055,.028],monster:[30,12,300,7,.1,.046],dodgem:[88,40,560,44,.036,.018],jet:[92,26,380,27,.034,.008],boat:[56,26,300,17,.052,.022]};function Sp(n,e,t="ute"){if(!It)return;let i=It.currentTime,[s,r,o,l,a,h]=E2[t]||E2.ute;ml.g.gain.setTargetAtTime(n?a:0,i,.2),ml.pg.gain.setTargetAtTime(n?h:0,i,.2),ml.f.frequency.setTargetAtTime(o,i,.2),ml.o1.frequency.setTargetAtTime(s+e*r,i,.12),ml.o2.frequency.setTargetAtTime((s+e*r)*2,i,.12),ml.putt.frequency.setTargetAtTime(l*(1+e*.42),i,.12)}var gr={t:0,was:-1,stuck:0,again:0};function x1(n){if(!It||document.hidden||(gr.t+=n)<.5)return gr.again;let e=It.state==="running"&&It.currentTime>gr.was;if(gr.was=It.currentTime,gr.stuck=e?0:gr.stuck+gr.t,gr.t=0,gr.stuck>.9&&It.state!=="running"&&It.resume().catch(()=>{}),gr.stuck>2.4){let t=It;It=nr=ml=hf=dl=Ra=pl=so=void 0,ff=0,gr.stuck=gr.again<5?-2:-40,gr.was=-1,gr.again++,t.close().catch(()=>{}),ro()}return gr.again}var ff=0,CT=26,A2=n=>ff<CT||n>.25,df=n=>{ff++,n.onended=()=>{ff=Math.max(0,ff-1)}};function Je(n,e,t,i,s="sine",r=1){if(!It||!A2(i))return;let o=It.currentTime+e,l=It.createOscillator(),a=It.createGain();l.type=s,l.frequency.setValueAtTime(n,o),r!==1&&l.frequency.exponentialRampToValueAtTime(n*r,o+t),a.gain.setValueAtTime(1e-4,o),a.gain.exponentialRampToValueAtTime(i,o+.008),a.gain.exponentialRampToValueAtTime(1e-4,o+t),l.connect(a),a.connect(nr),l.start(o),l.stop(o+t+.02),df(l)}var IT=[523,587,659,784,880,1047,1175,1319,1568,1760],Mu=n=>{let e=IT[n%10];Je(e,0,.12,.3,"triangle"),Je(e*1.5,.07,.35,.28,"triangle"),Je(e*3,.07,.25,.06)},Ca=()=>Je(260,0,.12,.16,"sine",2.2),Cs=()=>Je(150,0,.12,.2,"sine",.6),oo=()=>{Je(420,0,.09,.3,"triangle",1.5),Je(840,.06,.16,.2,"triangle")},Qo=()=>[523,659,784,1047,784,1047,1319].forEach((n,e)=>{Je(n,.18+e*.1,e===6?.6:.16,.24,"triangle"),Je(n/2,.18+e*.1,.16,.12,"square")}),v1=n=>{It&&(n?It.suspend():It.resume()).catch(()=>{})},hf,dl,pf=()=>{if(!hf){hf=It.createBuffer(1,It.sampleRate,It.sampleRate);let e=hf.getChannelData(0);for(let t=0;t<e.length;t++)e[t]=Math.random()*2-1}let n=It.createBufferSource();return n.buffer=hf,n.loop=!0,n};function Eu(n){if(!It||!dl&&n<.01)return;if(!dl){let i=pf(),s=It.createBiquadFilter(),r=It.createBiquadFilter(),o=It.createGain();r.type="highpass",r.frequency.value=260,s.type="lowpass",s.frequency.value=1500,s.Q.value=.2,o.gain.value=0,i.connect(r),r.connect(s),s.connect(o),o.connect(nr),i.start(),dl={g:o,v:0}}if(Math.abs(n-dl.v)<.02&&(n>0||dl.v===0))return;dl.v=n;let e=dl.g.gain,t=It.currentTime;e.cancelScheduledValues(t),e.setTargetAtTime(n*.055,t,.4),n>0&&e.setTargetAtTime(n*.016,t+4,2.5)}function _1(n=1){if(!It)return;let e=It.currentTime,t=pf(),i=It.createBiquadFilter(),s=It.createGain();t.playbackRate.value=.5,i.type="lowpass",i.frequency.setValueAtTime(260,e),i.frequency.exponentialRampToValueAtTime(90,e+3),s.gain.setValueAtTime(1e-4,e),[[.18,.75],[.42,.4],[.75,.62],[1.15,.3],[1.5,.42],[2.2,.14],[3.3,1e-4]].forEach(([r,o])=>s.gain.exponentialRampToValueAtTime(Math.max(1e-4,o*n),e+r)),t.connect(i),i.connect(s),s.connect(nr),t.start(e,Math.random()*.5),t.stop(e+3.4)}function An(n,e,t,i,s,r=1){if(!It||!A2(t))return;let o=It.currentTime+n,l=pf(),a=It.createBiquadFilter(),h=It.createGain();a.type="bandpass",a.Q.value=r,a.frequency.setValueAtTime(i,o),a.frequency.exponentialRampToValueAtTime(s,o+e),h.gain.setValueAtTime(1e-4,o),h.gain.exponentialRampToValueAtTime(t,o+.015),h.gain.exponentialRampToValueAtTime(1e-4,o+e),l.connect(a),a.connect(h),h.connect(nr),l.start(o,Math.random()*.5),l.stop(o+e+.02),df(l)}var uf=null;function mf(n){if(!It)return;let e=It.currentTime;if(uf&&(uf.gain.cancelScheduledValues(e),uf.gain.setTargetAtTime(1e-4,e,.12),uf=null),!n)return;let t=pf(),i=It.createBiquadFilter(),s=It.createGain();i.type="lowpass",i.Q.value=.8,i.frequency.setValueAtTime(300,e),i.frequency.exponentialRampToValueAtTime(1500,e+.5),i.frequency.exponentialRampToValueAtTime(420,e+n),s.gain.setValueAtTime(1e-4,e),s.gain.exponentialRampToValueAtTime(.3,e+.18),s.gain.setTargetAtTime(.17,e+.5,.4),s.gain.setTargetAtTime(1e-4,e+n-.3,.25),t.connect(i),i.connect(s),s.connect(nr),t.start(e,Math.random()*.5),t.stop(e+n+1.4),df(t),uf=s,Je(130,0,.7,.14,"sawtooth",2.6),Je(392,.05,.5,.1,"triangle",2)}var gl=()=>{An(0,.7,.5,1800,500,.7),An(.08,.5,.25,3500,1200,.8)},gf=()=>{Je(150,0,.55,.3,"sawtooth",.7),Je(226,.02,.5,.14,"triangle",.7)},Mp=()=>{An(0,.12,.7,900,300,2),Je(120,0,.14,.4,"triangle",.5),An(.14,.08,.4,700,300,2)},Ep=()=>{for(let n=0;n<4;n++)An(.45+n*.32,.12,.35,650,350,2)},Tp=()=>{for(let n=0;n<6;n++)An(n*.07,.07,.35,n%2?2600:1700,n%2?1800:2600,5)},hc=()=>{An(0,.25,.4,400,1500,3),Je(180,.02,.2,.35,"sine",2.6),Je(520,.2,.12,.25,"triangle",1.5)},ea=()=>{Je(440,0,.16,.22,"triangle",.8),Je(330,.15,.3,.22,"triangle",.7)},b1=n=>{for(let e=0;e<n;e++)Je(1500+e*379%900,.06+e*.07,.14,.12,"triangle")},yf=n=>{for(let e=0;e<n;e++)Je(1100-e*60,e*.11,.12,.2,"triangle");Je(1320,n*.11+.05,.4,.25,"triangle"),Je(1980,n*.11+.05,.35,.12)},w1=()=>{An(0,.28,.42,260,900,1.2),Je(92,0,.18,.28,"sine",.6),An(.34,.34,.2,1300,500,1)},S1=n=>{Je(n?150:210,0,.42,.05,"sawtooth",n?1.5:.66),An(0,.4,.05,500,700,4)},fc=()=>{Je(190,0,.6,.12,"sawtooth",1.7),An(0,.5,.12,500,900,6)},Ia=()=>[1047,1319,1568,2093,2637,3136].forEach((n,e)=>Je(n,.35+e*.07,.5,.13)),Pa=()=>{Je(300,0,1.1,.25,"triangle",4),Je(303,0,1.1,.15,"sine",4)},M1=n=>{Je(n?74:86,0,.13,.42,"sine",.55),An(0,.06,.1,420,200,1)},E1=()=>{for(let n=0;n<11;n++)Je(170+n*9,n*.085,.07,.1+n*.018,"triangle",.7)},xf=()=>{An(0,.18,.5,700,2600,1.5),[784,988,1175,1568,1976,2349].forEach((n,e)=>Je(n,.04+e*.055,.5,.15,"triangle"))},Ra;function Tu(n){if(!(!It||!Ra&&n<.02)){if(!Ra){let e=It.createOscillator(),t=It.createOscillator(),i=It.createGain(),s=It.createBiquadFilter(),r=It.createGain();e.type="sawtooth",e.frequency.value=128,t.frequency.value=7,i.gain.value=9,t.connect(i),i.connect(e.frequency),s.type="lowpass",s.frequency.value=620,r.gain.value=0,e.connect(s),s.connect(r),r.connect(nr),e.start(),t.start(),Ra={o:e,g:r,v:0}}Math.abs(n-Ra.v)<.015&&(n>0||Ra.v===0)||(Ra.v=n,Ra.g.gain.setTargetAtTime(n*.075,It.currentTime,.08),Ra.o.frequency.setTargetAtTime(118+n*52,It.currentTime,.1))}}var T1=()=>{Je(190,0,.5,.16,"sawtooth",1.9),Je(196,.02,.5,.12,"triangle",1.9)},Wr=()=>[620,740,660,800,700,900].forEach((n,e)=>Je(n,.18+e*.075,.09,.14,"triangle",1.25)),yl=()=>{Je(120,0,.4,.26,"sawtooth",1.8),Je(300,.3,.22,.2,"triangle",.6),Je(180,.46,.25,.22,"triangle",1.7)},A1=()=>Je(900,0,.75,.2,"triangle",.3),R1=n=>{Je(n%2?74:66,0,.09,.2,"square",.7),An(0,.05,.1,500,260,1.5)},Ap=()=>{Je(440,0,.12,.2,"square"),Je(554,0,.12,.14,"square"),Je(440,.18,.28,.2,"square"),Je(554,.18,.28,.14,"square")},dc=()=>Je(330,0,.22,.24,"triangle",2.1),Au=()=>{An(0,.07,.6,1600,500,1),Je(700,0,.09,.3,"triangle",.4)},vf=()=>{Je(380,0,.35,.2,"sine",1.9),An(0,.2,.12,900,2200,1)},_f=()=>{Ep(),Je(294,.5,.28,.22,"triangle",1.25),Je(392,.85,.5,.24,"triangle",.85)},C1=()=>{An(0,.9,.35,1500,420,1.6),Je(250,0,.6,.12,"sawtooth",.6)},PT=(n=1)=>{Je(190*n,0,.17,.16,"triangle",2.3),Je(300*n,.05,.12,.06,"sine",1.7)},LT=(n=1)=>{Je(120,0,.16,.3*n,"sine",.55),Je(260,.01,.22,.2*n,"triangle",1.9),An(0,.09,.22*n,1800,500,1.2)},I1=()=>{An(0,.42,.11,2100,1300,5),Je(760,0,.36,.035,"sawtooth",.82)},Us=()=>{Je(210,0,.32,.3,"triangle",2.4),Je(330,.16,.22,.2,"sine",1.7)};function DT(n){if(!It)return;let e=It.currentTime+.15,t=It.createOscillator(),i=It.createGain();t.type="sawtooth",i.gain.setValueAtTime(1e-4,It.currentTime);for(let s=0;s<12;s++){let r=e+s*.17,o=50+s*1.2;t.frequency.setValueAtTime(o,r),t.frequency.exponentialRampToValueAtTime(o*.85,r+.15),i.gain.setValueAtTime(1e-4,r),i.gain.exponentialRampToValueAtTime(.15*n,r+.008),i.gain.exponentialRampToValueAtTime(1e-4,r+.15)}t.connect(i),i.connect(nr),t.start(e),t.stop(e+2.1),df(t)}var Rp=(n,e)=>{n?(An(0,2.5,.2*e,130,240,2.5),DT(e)):(An(0,1.7,.14*e,640,230,1.2),Je(420,.1,1.2,.025*e,"sine",.6))},P1=n=>{An(0,.5+.1*n,.1+.07*n,380+90*n,800+260*n,2.2),Je(130+26*n,0,.45+.1*n,.07+.035*n,"sawtooth",1.45)},L1=()=>{An(0,.1,.45,2600,3800,1.5),An(.1,1.5,.75,1500,210,.7),Je(210,.1,.55,.3,"sawtooth",.4),Je(105,.12,.7,.3,"triangle",.45)},Cp=n=>An(0,.45,.34*n,300,1500,1.1),bf=()=>{An(0,.07,.7,1500,900,.9),Je(520,.05,.12,.2,"triangle",1.6)},D1=()=>{Je(150,0,.7,.13,"sawtooth",1.9),Je(230,.55,.3,.16,"triangle",1.5)},Ip=()=>{Je(880,0,.12,.2,"triangle",1.3),Je(1320,.11,.4,.22,"triangle")};function ir(n=1,e=1,t=0){if(!It)return;let i=It.currentTime+t,s=.5+.35/n*.5,r=It.createOscillator(),o=It.createBiquadFilter(),l=It.createGain(),a=It.createOscillator(),h=It.createGain(),y=It.createGain();r.type="sawtooth",r.frequency.setValueAtTime(330*n,i),r.frequency.linearRampToValueAtTime(385*n,i+.09),r.frequency.linearRampToValueAtTime(290*n,i+s),o.type="bandpass",o.Q.value=1.1,o.frequency.value=950*Math.sqrt(n),a.frequency.value=8.5*Math.sqrt(n),h.gain.value=.42,y.gain.value=.58,a.connect(h),h.connect(y.gain),l.gain.setValueAtTime(1e-4,i),l.gain.exponentialRampToValueAtTime(.42*e,i+.05),l.gain.setValueAtTime(.42*e,i+s*.6),l.gain.exponentialRampToValueAtTime(1e-4,i+s),r.connect(o),o.connect(y),y.connect(l),l.connect(nr),r.start(i),a.start(i),r.stop(i+s+.03),a.stop(i+s+.03)}var N1=()=>{Je(1500,0,.16,.2,"sine",1.5),Je(2250,.17,.12,.16,"sine",.72),Je(1500,.32,.34,.22,"sine",1.75)},k1=(n=0)=>{An(0,.05,.5,2600,1300,3),Je(300+n*34,0,.09,.26,"triangle",.8),Je(620+n*60,.05,.08,.12,"square",.9)},Pp=n=>{(n?[196,247,294,370,440,587]:[587,440,370,294,247,196]).forEach((t,i)=>{Je(t,i*.13,.15,.16,"square",n?1.25:.8),Je(t/2,i*.13,.16,.24,"triangle",n?1.3:.75),An(i*.13,.08,.35,n?500+i*260:1800-i*220,n?1400+i*300:700,2)})},U1=()=>[[880,0],[1175,.13],[988,.26],[1568,.42]].forEach(([n,e],t)=>Je(n,e,t===3?.3:.1,.13,"square",t===3?1.2:1)),O1=()=>{Je(92,0,.32,.6,"sine",.45),An(0,.16,.4,420,120,1)},F1=n=>An(0,.34,.13,n?900:1050,n?1700:1500,1.2),wf=()=>{for(let n of[0,.24])Je(392,n,.17,.14,"square"),Je(494,n,.17,.12,"square")},z1=()=>{for(let n=0;n<9;n++)An(n*.1,.05,.2,3200,5200,4),An(n*.1+.05,.04,.16,5200,3e3,4)},Lp=(n,e)=>{An(0,e,.34*n,260,900,1.4),An(e*.3,e,.26*n,700,240,1.2)},pl;function Ru(n){if(!(!It||!pl&&n<.01)){if(!pl){let e=pf(),t=It.createBiquadFilter(),i=It.createGain(),s=It.createOscillator(),r=It.createGain();t.type="bandpass",t.frequency.value=420,t.Q.value=.9,s.frequency.value=.23,r.gain.value=170,s.connect(r),r.connect(t.frequency),i.gain.value=0,e.connect(t),t.connect(i),i.connect(nr),e.start(),s.start(),pl={g:i,v:0}}Math.abs(n-pl.v)<.03&&(n>0||pl.v===0)||(pl.v=n,pl.g.gain.setTargetAtTime(n*.1,It.currentTime,.4))}}function uc(n=1,e=1){if(!It)return;let t=It.currentTime,i=1.25,s=It.createOscillator(),r=It.createBiquadFilter(),o=It.createGain();s.type="sawtooth",s.frequency.setValueAtTime(128*n,t),s.frequency.linearRampToValueAtTime(172*n,t+.35),s.frequency.linearRampToValueAtTime(140*n,t+i),r.type="lowpass",r.Q.value=3,r.frequency.setValueAtTime(260,t),r.frequency.linearRampToValueAtTime(760,t+.4),r.frequency.linearRampToValueAtTime(420,t+i),o.gain.setValueAtTime(1e-4,t),o.gain.exponentialRampToValueAtTime(.22*e,t+.14),o.gain.setValueAtTime(.22*e,t+i*.6),o.gain.exponentialRampToValueAtTime(1e-4,t+i),s.connect(r),r.connect(o),o.connect(nr),s.start(t),s.stop(t+i+.05)}var NT=(n=0)=>{let e=[620,760,560,880][n%4];Je(e,0,.11,.17,"triangle",1.7),Je(e*1.55,.09,.16,.15,"triangle",n%4===2?1.35:.72),Je(e*.5,0,.13,.08,"sawtooth",1.5)},kT=()=>{Je(300,0,.09,.2,"sine",1.9),Je(190,.08,.1,.2,"sine",.6)},UT=()=>{An(0,.05,.6,2600,1500,3),An(.07,.05,.5,3e3,1700,3),An(.13,.16,.6,2200,700,1.4)},OT=()=>{An(0,.16,.1,500,180,1)},FT=()=>{Je(210,0,.09,.2,"sine",.6)},Dp=(n=1)=>{for(let[e,t]of[[0,130],[.17,112],[.4,148]])Je(t*n,e,.12,.2,"sawtooth",.72),An(e,.1,.12,620,300,1.6)},B1=n=>{Je(n?250:285,0,.045,.05,"sine",.6)},H1=n=>{Je(n?330:392,0,.05,.16,"triangle",.6),An(0,.035,.12,900,500,2)},R2={siren:[690,760,.3,"sine"],yelp:[830,260,.92,"square"],whoop:[800,640,2.3,"sawtooth"]},so;function C2(n){let[e,t,i,s]=R2[n],r=It.createOscillator(),o=It.createOscillator(),l=It.createBiquadFilter(),a=It.createGain(),h=It.createOscillator(),y=It.createGain(),g=It.createGain();r.type="triangle",o.type="sawtooth",r.frequency.value=o.frequency.value=e,g.gain.value=.16,l.type="lowpass",l.frequency.value=1500,a.gain.value=0,h.type=s,h.frequency.value=i,y.gain.value=t,h.connect(y),y.connect(r.detune),y.connect(o.detune),r.connect(l),o.connect(g),g.connect(l),l.connect(a),a.connect(nr);for(let p of[r,o,h])p.start();return{kind:n,g:a,v:0,end(p){for(let x of[r,o,h])x.stop(p);df(r)}}}function Np(n,e){if(!It||!so&&e<.01)return;let t=It.currentTime;so&&(e<.01||so.kind!==n)&&(so.g.gain.setTargetAtTime(0,t,.12),so.end(t+.8),so=null,e<.01)||(so||(so=C2(n)),Math.abs(e-so.v)>.02&&(so.v=e,so.g.gain.setTargetAtTime(.075*e,t,.1)))}var y1=(n,e)=>{if(!It)return;let t=It.currentTime,i=C2(n);i.g.gain.setTargetAtTime(.1,t,.05),i.g.gain.setTargetAtTime(0,t+e,.14),i.end(t+e+.9)},T2={toot(){for(let n of[0,.22])Je(349,n,.16,.15,"square"),Je(440,n,.16,.11,"square")},beep(){for(let n of[0,.13,.26])Je(587,n,.08,.13,"square"),Je(740,n,.08,.1,"square")},posh(){[784,988,1175,1568].forEach((n,e)=>{Je(n,e*.15,.9,.16,"triangle"),Je(n*2.76,e*.15,.5,.03),Je(n/2,e*.15,.5,.08)})},bus(){An(0,.55,.34,5200,2400,.8);for(let n of[233,294])Je(n,.34,.42,.14,"square")},meep(){for(let n of[0,.15])Je(880,n,.09,.12,"square"),Je(1109,n,.09,.06,"square")},putt(){for(let n=0;n<7;n++)Je(88,n*.1,.08,.34,"sawtooth",.6),An(n*.1,.05,.22,700,200,1);Je(262,.72,.3,.14,"square"),Je(330,.72,.3,.1,"square")},airhorn(){for(let n of[139,175,208])Je(n,0,.32,.15,"sawtooth"),Je(n,.36,.7,.15,"sawtooth")},backing(){for(let n of[0,.42,.84])Je(1245,n,.22,.09,"square");An(0,1.1,.1,240,520,2)},whoosh(){An(0,1.1,.42,300,2100,.9),Je(120,0,.9,.12,"sawtooth",2.1)},zap(){Je(220,0,.55,.13,"sawtooth",5.2),Je(1760,.16,.5,.1,"triangle",.28),[1319,1568,2093,2637].forEach((n,e)=>Je(n,.5+e*.07,.16,.09,"triangle"))},ahoy(){[233,294].forEach(n=>{Je(n,0,.75,.13,"sawtooth"),Je(n/2,0,.75,.1,"triangle")}),An(.1,.9,.14,500,1800,.8)},chime(){[659,523].forEach((n,e)=>{Je(n,e*.42,1.1,.2,"triangle"),Je(n*2,e*.42,.7,.06),Je(n*3.01,e*.42,.35,.025)}),An(.75,1.3,.12,260,1100,.8)},moo(){uc(.95,1.1)},ding(){for(let n of[0,.16,.32,.48])Je(2093,n,.24,.1,"triangle"),Je(2637,n,.2,.05,"triangle");for(let n of[.8,1])Je(392,n,.14,.12,"square"),Je(494,n,.14,.08,"square")},siren(){y1("siren",3.2)},yelp(){y1("yelp",2.2)},whoop(){y1("whoop",1.8)},winch(){for(let n=0;n<8;n++)Je(150+n*9,n*.075,.06,.13,"square",1.1),An(n*.075,.035,.16,2200,1200,3);Je(120,0,.62,.1,"sawtooth",1.5),An(.66,.06,.5,2600,1400,3),Je(1180,.66,.42,.1,"triangle",.98),Je(1770,.66,.26,.05,"triangle",.98)},vroom(){let n=0;for(let[e,t]of[[130,.42],[165,.42],[196,.75]])Je(e,n,t,.13,"sawtooth",1.9),Je(e*2,n,t,.05,"square",1.9),An(n,t,.08,700,2200,1),n+=t},rev(){for(let[n,e]of[[0,.32],[.36,.32],[.72,.62]])Je(84,n,e,.24,"sawtooth",1.7),Je(168,n,e,.07,"square",1.7)},roar(){for(let n=0;n<12;n++)Je(58+22*Math.sin(n*.5),n*.085,.1,.28,"sawtooth",n%2?.8:1.2);An(0,1,.24,240,800,.8),Je(110,.95,.5,.16,"sawtooth",.6)},boing(){Je(220,0,.3,.24,"triangle",2.4),Je(520,.22,.34,.14,"triangle",.45);for(let n=0;n<5;n++)An(.55+n*.07,.04,.16,5200,3600,3);[523,659,784].forEach((n,e)=>Je(n,.6+e*.12,.16,.09,"square"))},snort(){An(0,.24,.34,520,260,1.4),An(.32,.3,.38,560,240,1.4),uc(.7,1)},neigh(){for(let n=0;n<9;n++)Je(980-n*62+n%2*90,n*.075,.1,.11,"sawtooth",.86);An(.62,.35,.2,900,420,1.2),[1568,1976,2349,3136].forEach((n,e)=>Je(n,.25+e*.09,.3,.06,"triangle"))},grumble(){for(let n=0;n<13;n++)Je(96+26*Math.sin(n*.55),n*.075,.085,.24,"sawtooth",n%2?.8:1.15);Je(210,.2,.7,.1,"triangle",.55)},rumble(){gf()}},kp=n=>n in R2,V1=()=>{Je(620,0,.3,.16,"triangle",.97),Je(1130,0,.2,.09,"triangle",.97),Je(150,0,.12,.3,"sine",.6)},Up=n=>(T2[n]||T2.toot)(),W1=()=>{for(let n=0;n<9;n++)An(n*.055,.05,.2,1500+n*130,700,2.2),Je(150+n*14,n*.055,.04,.09,"square");Je(420,.52,.12,.14,"triangle",1.5)};var{min:I2,max:Mr,abs:qr,sin:wi,cos:q1,exp:X1,floor:P2,atan2:zT,PI:Os}=Math,ao=(n,e,t)=>n<e?e:n>t?t:n,Cu=(n,e,t)=>n+(e-n)*t,G1=(n,e)=>1-X1(-n*e),ta=n=>(n=ao(n,0,1),n*n*(3-2*n)),pc=(n=0,e=0,t=0)=>new me(n,e,t);function L2({scene:n,M:e,blob:t,G:i,act:s,X:r,Z:o,seen:l,camera:a,next:h,onward:y,met:g}){let p=new Ct;n.add(p);let x=vt({lump:.55,freq:.45,round:!0}),_=vt({lump:.4,freq:.6,round:!0}),T=(Ne,Re,Ue)=>{let rt=new mt(Ne,Re);return rt.frustumCulled=!1,Ue.add(rt),rt},f=new Yi(1,1);f.rotateX(-Os/2);let m=Ne=>{let Re=T(f,yi(t,Ne),p);return Re.renderOrder=-3,Re.position.y=.07,Re},w=1.3,E=4.5,M=new Ct;M.rotation.order="YXZ",M.scale.setScalar(w),p.add(M),T(Wt(e.beeBody),x,M).name="bee";let A=Wt(e.beeWing),S=[0,1].map(Ne=>{let Re=T(A,_,M);return Re.position.set(Ne?-.42:.42,.74,0),Re}),d=m(.95),b=pc(),N=pc(),R=pc(),C=pc(),O=pc(),D=null;function I(Ne){let Re=r(i.run)+i.o,Ue=o(i.run)+.3,rt=b.x-Re,ne=b.z-Ue,Ot=Math.hypot(rt,ne)||1,qt=3.9,nn=i.y+8.4;Ot>qt||b.y>nn||b.y<i.y-1||(b.x=Re+rt/Ot*qt,b.z=Ue+ne/Ot*qt,D.how||(g.add(Ne),Object.assign(D,{how:"bonk",t:0,lock:rt<0?-1:1,high:ao(b.y,3.5,6.5)}),Us(),Wr(.2),s.count("beebonk")))}function z(Ne,Re){let Ue=i.mode==="title",rt=Ue?Zl[0]:h(Zl,30);if(M.visible=d.visible=!!rt&&(Ue||qr(rt.at-i.run)<l()),!M.visible)return D=null,0;(!D||D.b!==rt)&&(D={b:rt,lock:null,how:null,t:0,said:!1},b.set(r(rt.at)+rt.side*7,5,o(rt.at+1))),R.copy(b);let ne=rt.side,Ot=rt.at-i.run,qt=(Ot-E)/Mr(i.speed,4),nn=3.5,Ye=Os,He=0,Ee=0;if(Ue)C.set(.64+.03*wi(Re*.7),.36+.05*wi(Re*1.9),.5).unproject(a).sub(a.position).normalize().multiplyScalar(17).add(a.position),C.distanceTo(b)>8&&b.copy(C),nn=7,Ye=zT(b.x-a.position.x,b.z-a.position.z)+.35*wi(Re*.8),He=.14*wi(Re*2.6);else if(D.how){let pe=D.t+=Ne;if(D.how==="bonk"&&pe<1.7){let re=ta(pe/.5);C.set(r(i.run+5*re)+i.o+D.lock*(4.2+2.6*re),D.high+1.6*wi(I2(1,pe/.7)*Os)-1*re,o(i.run+3+6*re)),nn=12,Ye=Os+pe*11*(1-.5*re),He=.9*wi(pe*15)*(1-pe/1.7),Ee=.4*wi(pe*12)}else if(D.how==="fed"&&pe<2.6){let re=pe-D.wait,Z=Mr(i.run+9,rt.at-14);C.set(r(Z)+ne*3.2+(re>0?1.7*wi(re*5.2):0),4.4+(re>0?1.4*(1-q1(re*5.2)):0),o(Z)),nn=re>0?9:6,He=re>0?.4*wi(re*11):0}else if(D.how==="hit"&&pe<1.9){let re=ta(pe/.7),Z=i.run+E+.2+8.3*re;C.set(r(Z)+Cu(D.lock,i.o*.4+3.4*wi(pe*4.4),re),2+2.8*ta(pe/.45)+.6*re*wi(pe*8),o(Z+1.5*re*q1(pe*4.4))),nn=60,He=.55*wi(pe*4.4+1.5)}else if(D.how==="miss"&&pe<.8){let re=D.lock-i.o;C.set(r(rt.at)+D.lock+(re<0?-1:1)*Mr(0,2.75-qr(re)),1.15,o(rt.at)),nn=14,Ye=Os+pe*9,He=.4*wi(pe*20)}else C.set(r(Mr(rt.at,i.run+16))+ne*26,15,o(Mr(rt.at,i.run+16))),nn=1.7,Ye=ne>0?-Os/2:Os/2}else if(i.tall||!y()||g.has(rt)){D.lock=null,D.said=!1;let pe=ta((26-Ot)/14);C.set(r(rt.at)+ne*Cu(6.6,4.6,pe)+.6*wi(Re*3),5+.5*pe+.4*wi(Re*2.3),o(rt.at+1)),He=.3*pe*wi(Re*7)}else if(qt>2.5)C.set(r(rt.at)+ne*(6.4+.9*wi(Re*.9)),5+.45*wi(Re*2),o(rt.at+1));else if(qt>.95){D.said||(D.said=!0,T1());let pe=ta((2.5-qt)/.9);C.set(r(rt.at)+Cu(ne*6.4,i.o*.7+ne*1.6,pe),5.2+1.7*pe+.25*wi(Re*9),o(rt.at+1)),nn=5,He=.28*pe*wi(Re*13),Ee=-.25*pe}else{D.lock===null&&(D.lock=ao(i.o+i.vo*.12,-6.5,6.5),O.copy(b),O.z-=o(rt.at));let pe=ao((.95-qt)/.95,0,1),re=pe*pe*(2.2-1.2*pe);if(C.set(Cu(O.x,r(rt.at)+D.lock,ta(pe*1.15)),Cu(O.y,2,re),o(rt.at)+Cu(O.z,0,pe)),nn=60,Ee=-.75*wi(I2(1,pe*1.2)*Os),Ot<E+.1){let Z=qr(i.o-D.lock)<2.3?"hit":"miss";g.add(rt),D.how=Z,D.t=0,Z==="hit"?(s.spill(),s.hop(3),i.shock=.9,s.slow(8,.4),s.count("bee")):(s.puffs(C.set(r(rt.at)+D.lock,.3,o(rt.at)),7),Cs(),s.count("beemiss")),C.copy(b)}}b.lerp(C,G1(nn,Ne)),i.tall&&!Ue&&I(rt);let c=ao((b.x-R.x)/Mr(Ne,.001)*.05,-.6,.6);M.position.copy(b);let U=(Ye-M.rotation.y)%(2*Os);U>Os&&(U-=2*Os),U<-Os&&(U+=2*Os);let P=G1(8,Ne);M.rotation.y+=U*P,M.rotation.z+=(He+c-M.rotation.z)*P,M.rotation.x+=(Ee-M.rotation.x)*P;let L=.3+.62*wi(Re*47);S[0].rotation.z=L,S[1].rotation.z=Os-L;let te=b.y/$n[1],ae=ao(4.4-b.y*.3,1.6,3.8);return d.position.x=b.x-$n[0]*te*.5,d.position.z=b.z-$n[2]*te*.5,d.scale.set(ae,1,ae),Ue?0:ao(1.15-qr(Ot)/34,0,1)*(D.lock!==null&&!D.how?1.4:1)}let G=8,B=1.16,j=1.12,H=new Ct;p.add(H);let k=["#f58cc2","#a67be2","#5ea9ee"].map(Ne=>Wt(Br(e.grubSeg,"grub",Ne))),J=Object.assign(T(Wt(Br(e.grubHead,"grub","#f58cc2")),_,H),{name:"grubHead"}),V=(Ne,Re,Ue)=>{let rt=new xs(Ne,Re,Ue);return rt.frustumCulled=!1,H.add(rt),rt};J.rotation.order="YXZ";let q=k.map(Ne=>Object.assign(V(Ne,_,3),{name:"grubSeg"})),X=V(f,yi(t,.8),G+1),ce=Array.from({length:G+1},(Ne,Re)=>({row:Re?q[Re%3]:null,at:P2((Re-1)/3),sq:0,v:0,x:0,y:0})),fe=new Jn,u=new oi,se=pc(),qe=pc(0,1,0);X.renderOrder=-3,q.forEach((Ne,Re)=>{Ne.count=ce.filter(Ue=>Ue.row===Ne).length});let Ke=null,je=.7,Et=Ne=>{Ne.v+=11,Ke&&!Ke.t&&(Ke.t=.001)};function Pt(Ne,Re){let Ue=i.mode==="title",rt=Ue?null:h(wa,24);if(H.visible=!!rt&&qr(rt.at-i.run)<l(),!H.visible){Ke=null;return}if(!Ke||Ke.g!==rt){Ke={g:rt,o:-8.5,over:null,t:0,shy:0,f:i.f};for(let ae of ce)ae.sq=ae.v=0}let ne=rt.dir,Ot=(i.run-rt.at)*i.f,qt=-Ot/Mr(i.speed,4);Ke.f!==i.f&&!(i.turn>0)&&(Ke.f=i.f,qr(Ot)>5&&(Ke.over=null,Ke.t=0));let nn=wa.indexOf(rt),Ye=0;i.f<0?Ye=Ot>8||Ke.o>je+.4?1.6:0:Ot<-9?Ye=ao((je-Ke.o)/Mr(qt-.7,.15),0,2.4):Ot>8&&(Ye=1.6),Ke.o+=Ye*Ne,Ke.over===null&&Ot>-4.6&&(Ke.over=!i.tall&&!i.sky&&ne*i.o<Ke.o+2&&ne*i.o>Ke.o-11,Ke.over||s.count("dodge")),Ke.over&&Ke.t===0?Ot<-2.2?(i.y=Mr(i.y,.75*ta((Ot+4.6)/2.4)),i.vy=0,i.nose=.42):(Ke.t=.001,i.y=Mr(i.y,.75),i.vy=6.6,i.nose=0,s.party(1.1),Us(),Wr(),s.count("bounce")):Ke.t>0&&(Ke.t+=Ne);let He=Ke.over===!1&&Ot>-8&&Ot<5?Mr(0,Ke.o+2.1-ne*i.o):0;Ke.shy+=(He-Ke.shy)*G1(14,Ne);let Ee=Re*5.2,c=ao(Ye,0,1),U=Ke.t>0?X1(-Ke.t*1.6):0,P=o(rt.at),L=r(rt.at);ce.forEach((ae,pe)=>{let re=Ke.o-Ke.shy*X1(-pe*.5)-(pe?1.36+(pe-1)*B:0)-.1*wi(Ee-pe*.8)*c,Z=L+ne*re,ue=i.tall&&qr(Ot)<3.6&&qr(ne*re-i.o)<2.8?.36*ta((3.6-qr(Ot))/1.2):Ke.over&&Ot>-3.4&&Ot<2.8&&qr(ne*re-i.o)<1.7?.42*ta((Ot+3.4)/1.6):0;ae.v+=((ue-ae.sq)*260-ae.v*11)*Ne,ae.sq+=ae.v*Ne;let ee=ao(ae.sq,-.25,.5),ze=P+.45*wi(pe*.75+.6)*(pe?1:0),Y=.16*Mr(0,wi(Ee-pe*.8))*c+U*.3*qr(wi(Ke.t*13-pe*.7));ae.x=Z,ae.y=Y,ae.z=ze,se.set(j*(1+ee*.55),j*(1-ee),j*(1+ee*.55)),ae.row?ae.row.setMatrixAt(ae.at,fe.compose(N.set(Z,Y,ze),u.setFromAxisAngle(qe,-ne*Os/2),se)):(J.position.set(Z,Y,ze),J.scale.copy(se)),X.setMatrixAt(pe,fe.compose(N.set(Z-.35,.07,ze-.2),u.identity(),se.set(pe?2.5:2.9,1,pe?2.4:2.8)))});for(let ae of[...q,X])ae.instanceMatrix.needsUpdate=!0;let te=ta((Ot+24)/12)*(Ot<6?1:0);J.rotation.y=-ne*Os/2*(1-te)+-ne*Os*.92*te,J.rotation.x=.1*wi(Re*2.3)*c,J.rotation.z=U*.25*wi(Ke.t*12),!(!i.tall||Ot<-3||Ot>3||Ke.t)&&(Ke.t=.001,Wr())}let bt=58,Rt=["#f58cc2","#5ea9ee","#ffb04a"].map(Ne=>Wt(Br(e.flutter,"flutter",Ne))),Xe=Wt(e.flutterBody),we=[0,1,2].map(Ne=>{let Re=new Ct,Ue=[0,1].map(()=>T(Rt[Ne%3],_,Re));return T(Xe,_,Re),Re.rotation.order="YXZ",p.add(Re),Ue[0].position.x=.05,Ue[1].position.x=-.05,{g:Re,w:Ue,shade:m(.6)}}),Ce=(Ne,Re)=>{let Ue=wi(Ne*91.7+Re*47.3)*9301.7;return Ue-P2(Ue)};function ot(Ne,Re){let Ue=i.mode==="title"||i.back?130:8,rt=Math.ceil((i.s-Ue)/bt),ne=ft.uWet.value>0;we.forEach((Ot,qt)=>{let nn=rt+((qt-rt)%3+3)%3,Ye=(nn%11+11)%11,He=nn*bt;if(Ot.g.visible=Ot.shade.visible=!ne&&qr(He-i.s)<l(),!Ot.g.visible)return;let Ee=Re*.7+Ye*2,c=nn%2?1:-1,U=vn(He)+c*(8.6+1.2*Ce(Ye,1))+1.7*wi(Ee),P=3.4+1.6*Ce(Ye,2)+.7*wi(Ee*2.1)+.12*wi(Re*15+qt),L=-He+1.7*q1(Ee*.8),te=.95*qr(wi(Re*8.5+qt*1.3))+.12;Ot.g.position.set(U,P,L),Ot.g.rotation.set(.5,Ee*.6+Ye,.2*wi(Ee)),Ot.g.scale.setScalar(1.15),Ot.w[0].rotation.z=te,Ot.w[1].rotation.z=Os-te,Ot.shade.position.set(U-$n[0]*P*.6,.07,L-$n[2]*P*.6),Ot.shade.scale.set(1.5,1,1.5)})}return{root:p,step(Ne,Re){let Ue=z(Ne,Re);Pt(Ne,Re),ot(Ne,Re),Tu(Ue)},fresh(){D=Ke=null,Tu(0)},solids(Ne){M.visible&&D&&i.mode!=="title"&&Ne(b.x,b.z,1.6,b.y-1.1,b.y+1.1,()=>{b.y=Mr(1.2,b.y-.7)},null),H.visible&&ce.forEach((Re,Ue)=>Ne(Re.x,Re.z,Ue?.9:1.02,Re.y,Re.y+(Ue?1.66:2.32)*(1-ao(Re.sq,-.2,.4)),Et,Re))},hungry(Ne){let Re=D&&!D.how&&!g.has(D.b)&&M.visible?D.b:null,Ue=Re?(Re.at-i.run-E)/Mr(i.speed,4):9;return Ue<Ne&&Ue>.12?Re:null},feed(Ne){D.how="fed",D.t=0,D.wait=Ne},mouth(Ne){return Ne.set(b.x,b.y-.5,b.z)},shift(Ne){b.z+=Ne},drift(Ne){return wa.forEach((Re,Ue)=>{let rt=Re.at-i.run;rt<34&&rt>-5&&(Ne=i.plan.grub===Ue?ao(Ne,-1,0)*Re.dir:Re.dir*5.6)}),Zl.forEach(Re=>{let Ue=Re.at-i.run;Ue<24&&Ue>-3&&(Ne=0)}),Ne},showAll(Ne){for(let Re of p.children)Re.visible=Ne},test:{get fly(){return D},get walk(){return Ke},bee:M,parts:ce,p:b}}}var{min:mc,max:yr,abs:sr,sin:Ei,cos:na,exp:$1,floor:Y1,atan2:D2,PI:xl,random:vs,hypot:N2}=Math,gc=gn*2+zr,sa=(n,e,t)=>n<e?e:n>t?t:n,ia=(n,e,t)=>n+(e-n)*t,To=(n,e)=>1-$1(-n*e),Ao=n=>(n=sa(n,0,1),n*n*(3-2*n)),vl=(n=0,e=0,t=0)=>new me(n,e,t),J1=2.1;function k2({scene:n,M:e,blob:t,sheet:i,geo:s,G:r,act:o,X:l,Z:a,seen:h,camera:y,next:g,onward:p,met:x}){let _=new Ct;n.add(_);let T=vt({lump:.42,freq:.55,round:!0}),f=vt({lump:.5,freq:.13,round:!0}),m=(xe,We,Me)=>{let Ae=new mt(typeof xe=="string"?Wt(e[xe]):xe,We);return typeof xe=="string"&&(Ae.name=xe),Ae.frustumCulled=!1,Me.add(Ae),Ae},w=new Yi(1,1);w.rotateX(-xl/2);let E=(xe,We,Me,Ae=_)=>{let xt=new xs(xe,We,Me);return xt.frustumCulled=!1,Ae.add(xt),xt},M=xe=>{let We=ql[xe],Me=12,Ae=new Yi(We*2,We*2,Me,Me),xt=Object.keys(ql).indexOf(xe),ut=Ae.attributes.uv;Ae.rotateX(-xl/2);for(let Tt=0;Tt<ut.count;Tt++)ut.setXY(Tt,(xt%4+ut.getX(Tt))/4,(3-Y1(xt/4)+ut.getY(Tt))/4);let et=m(Ae,yi(i,.6),_);return et.position.y=.06,et.renderOrder=-4,et},A=new Jn,S=new oi,d=new Ms,b=vl(),N=vl(),R=vl(),C=()=>r.mode==="collect",O=(xe,We)=>{let Me=Ei(xe*91.7+We*47.3)*9301.7;return Me-Y1(Me)},D=(xe,We,Me,Ae,xt,ut,et=0,Tt=0,an=0)=>xe.setMatrixAt(We,A.compose(N.set(Me,Ae,xt),S.setFromEuler(d.set(et,Tt,an)),b.set(ut,ut,ut))),I=44,z=["#46a04a","#7dc84c"].map(xe=>E(Wt(Br(e.jungleLeafFar,"jungle",xe)),T,I/2)),G=Array.from({length:I},()=>({t:9,life:1}));function B(xe,We,Me,Ae,xt,ut,et=0){for(let Tt of G){if(!xe)break;if(Tt.t<Tt.life)continue;xe--;let an=vs()*6.283;Object.assign(Tt,{t:0,life:1.1+vs()*.8,x:We+(vs()-.5)*xt,y:Me+(vs()-.5)*xt*.6,z:Ae+(vs()-.5)*2,vx:na(an)*ut,vy:ut*(.3+vs()*.7),vz:Ei(an)*ut+et,r:vs()*6,w:(vs()-.5)*12,k:.32+vs()*.3,fall:et?1.5:7})}}function j(xe){let We=[0,0];G.forEach((Me,Ae)=>{if(Me.t+=xe,Me.t>=Me.life)return;Me.vy-=Me.fall*xe,Me.vx*=$1(-.8*xe),Me.x+=Me.vx*xe,Me.y=yr(.1,Me.y+Me.vy*xe),Me.z+=Me.vz*xe,Me.r+=Me.w*xe;let xt=Ae%2;D(z[xt],We[xt]++,Me.x,Me.y,Me.z,Me.k*mc(1,Me.t*8,(Me.life-Me.t)*4),Me.r,Me.r*.7,Me.r*.4)}),z.forEach((Me,Ae)=>{Me.count=We[Ae],Me.visible=We[Ae]>0,Me.instanceMatrix.needsUpdate=!0})}let H={p:0,swell:0,wind:0},k=null;function J(xe){let We=H.p%1;H.p+=xe/6.8;let Me=H.p%1,Ae=Me<.42?Ao(Me/.42):1-Ao((Me-.5)/.42),xt=gc-r.run,ut=r.mode==="title"?.35:Ao((170-xt)/95),et=r.mode==="title"?.35:.35+.65*Ao((190-xt)/150);!(k&&k.big>0)&&Ee.wake<.2&&(Me<We&&Rp(!0,et),We<.5&&Me>=.5&&Rp(!1,et));let Tt=k?k.big:0;H.swell+=(Tt-H.swell)*To(Tt>H.swell?3:9,xe),H.wind+=((k?k.wind:0)-H.wind)*To(k&&k.wind>0?14:3,xe),ft.uHeave.value.set((.75+1.75*Ae)*(1-.8*ut)+1.5*H.swell,0,.0028,H.wind*(1+.13*Ei(ft.uTime.value*11)))}let V=1.12,q=-1.7,X=(xe,We)=>{let Me=new Ct,Ae=new Ct;_.add(Me),Me.scale.setScalar(xe),Me.add(Ae);let xt=(Un,ln)=>m(Wt(We?We(e[Un]):e[Un]),T,ln),ut=[xt("walker",Ae)],et=[xt("walkerFar",Ae)],Tt=new Ct;Tt.position.set(0,2.9,.93),Ae.add(Tt);let an=m("walkerEyes",T,Tt),St=m("walkerLids",T,Tt),rn=m("walkerLidsFar",T,Tt),fn=[-.5,.5].map(Un=>{let ln=m("walkerLeg",T,Me);return ln.position.x=Un,ln}),wn=[-1,1].map(Un=>{let ln=new Ct;return Ae.add(ln),ut.push(xt("walkerArm",ln)),et.push(xt("walkerArmFar",ln)),ln.position.set(Un*.82,2.95,.15),ln.rotation.y=Un<0?xl:0,ln});return{g:Me,body:Ae,eyes:an,lids:St,lids2:rn,legs:fn,arms:wn,whole:ut,rough:et,size:xe,shade:M("walker"),up:0,vu:0,eye:0,raise:[0,0]}},ce=xe=>{let We=xe.col.slice();for(let Me=0;Me<We.length;Me+=4){let[Ae,xt,ut]=[We[Me],We[Me+1],We[Me+2]];if(xt>Ae*1.15&&xt>110){let et=sa((Ae-40)/75,0,1);We[Me]=ia(214,255,et),We[Me+1]=ia(96,146,et),We[Me+2]=ia(190,214,et)}}return{...xe,col:We}},fe=X(V,null),u=X(.52,ce),se=null,qe=new Ct,Ke=vt({lump:.5,freq:.62,glow:.1});_.add(qe),[[0,.52,0],[-.52,.12,.16],[.52,.12,.1]].forEach(([xe,We,Me],Ae)=>{let xt=m(s.coin,Ke,qe);xt.position.set(xe,We,Me),xt.rotation.z=[0,.35,-.35][Ae]});let je=0;function Et(xe,We,Me,Ae,xt,ut,et,Tt,an,St,rn){xe.vu+=(((Tt?1:0)-xe.up)*150-xe.vu*11)*an,xe.up+=xe.vu*an,xe.eye+=((Tt?1:0)-xe.eye)*To(11,an);let fn=sa(xe.vu*.035,-.12,.12),wn=Ei(St*.9+xe.size*9)>.988;xe.g.position.set(We,Ae,Me),xe.g.rotation.y=xt,xe.body.position.y=xe.up+.1*sr(Ei(et))*ut,xe.body.rotation.z=.09*Ei(et)*ut+.02*Ei(St*1.1),xe.body.scale.set(1-fn*.5,1+fn,1-fn*.5),xe.eyes.visible=xe.eye>.15&&!wn,xe.eyes.scale.set(1,yr(.12,xe.eye),1),xe.lids2.visible=!xe.eyes.visible&&xe.far,xe.lids.visible=!xe.eyes.visible&&!xe.far;for(let Un of xe.whole)Un.visible=!xe.far;for(let Un of xe.rough)Un.visible=xe.far;xe.legs.forEach((Un,ln)=>{let Gt=et+ln*xl;Un.position.y=xe.up+yr(0,na(Gt))*.22*ut,Un.rotation.x=Ei(Gt)*.55*ut,Un.visible=xe.up>.05}),xe.arms.forEach((Un,ln)=>{let Gt=rn&&rn[0]===(ln?1:-1)?rn[1]:0;xe.raise[ln]+=(Gt-xe.raise[ln])*To(12,an),Un.rotation.z=-1.25+.25*Ei(et+ln*xl)*ut+xe.raise[ln]}),xe.shade.position.set(We,.06,Me),xe.shade.scale.setScalar(xe.size*(1-mc(.5,Ae*.08)))}function Pt(xe,We){let Me=r.mode==="title"?null:g(jl,26),Ae=!!Me&&sr(Me.at-r.run)<h();for(let Te of[fe,u])Te.g.visible=Te.shade.visible=Ae;if(!Ae){se=null,je=0,qe.visible=!1;return}if(!se||se.g!==Me){se={g:Me,o:-11,y:0,vy:0,how:null,five:!1,said:!1,stride:0,f:r.f,calm:0,aside:0};for(let Te of[fe,u])Te.up=Te.vu=Te.eye=0}let xt=Me.dir,ut=(r.run-Me.at)*r.f,et=-ut/yr(r.speed,4),Tt=ut>-54||se.said;Tt&&!se.said&&(se.said=!0,D1()),se.f!==r.f&&!(r.turn>0)&&(se.f=r.f,sr(ut)>7&&(se.how=null,se.five=!1));let an=0;se.how==="bump"?an=sa((se.aside-se.o)*9,-15,15):fe.up>.8&&(an=r.f<0||ut>6?se.o<12.5?2.4:0:ut<-6.5?sa((q-se.o)/yr(et-.6,.15),0,3.6):0),se.o+=an*xe,se.stride+=(2+mc(9,sr(an))*2.2)*xe*(sr(an)>.05?1:0);let St=xt*r.o,rn=St>se.o+2.3||St<se.o-5.6,fn=p()&&!r.tall&&(!x.has(Me)||se.five);se.calm=yr(0,(se.calm||0)-xe),!se.how&&ut>-5&&(se.how="pass",rn&&fn&&!se.five&&o.count("dodge")),!C()&&se.how==="pass"&&rn&&fn&&!se.five&&ut<-1&&(se.five=!0,x.add(Me)),Tt&&!r.sky&&[[0,0,r.tall?2.7:2.15],[-3.5,1.1,r.tall?2.3:1.7]].forEach(([Te,Ie,Pe])=>{let At=St-(se.o+Te),zt=-3.6-Ie*r.f-(r.tall?.6:0),Nt=At<0?-1:1;if(!(sr(At)>=Pe||se.y>2||ut<zt||ut>2.4)){if(ut>-1.6){r.o+=xt*Nt*(Pe-sr(At))*To(16,xe),r.vo*xt*Nt<0&&(r.vo=0);return}se.calm>0||(se.calm=.7,se.how="bump",se.five=!1,se.aside=r.f<0?yr(se.o,St+8):mc(se.o-2,St-4.6),se.vy=7.5,fe.vu-=7,u.vu-=7,o.bump(),B(16,l(Me.at)+xt*se.o,4.6,a(Me.at)+1.5*r.f,4,4),x.has(Me)||o.spill(),x.add(Me),Wr(),o.count("bump"))}}),(se.vy||se.y>0)&&(se.vy-=25*xe,se.y+=se.vy*xe,se.y<=0&&(se.y=se.vy=0,fe.vu-=5,u.vu-=5,Cs())),se.five&&!se.done&&ut>-.8&&(se.done=!0,o.hand(R),B(9,R.x,R.y,R.z,.8,3.4),bf(),o.treat(qe.position,3),o.party(1.1),o.count("five"),fe.vu+=6,u.vu+=7),fe.far=u.far=sr(ut)>58;let wn=sa(sr(an),0,1),Un=Ao((ut+26)/16)*(ut<5?1:0),ln=xt*ia(.95,.12,Un)*(wn||Un?1:.3),Gt=Tt&&fe.up>.6&&ut<1.6&&!r.tall&&p()&&se.how!=="bump",Dt=Gt?[xt,se.five&&ut>-3.4?.36:1.15+.12*Ei(We*8)]:ut>0&&ut<14?[xt,1.7+.35*Ei(We*9)]:null,Dn=l(Me.at)+xt*se.o,xn=a(Me.at);Et(fe,Dn,xn,se.y,ln,wn,se.stride,Tt,xe,We,Dt);let Bt=Gt&&!se.done&&(se.five||!x.has(Me));if(je+=((Bt?1:0)-je)*To(Bt?9:30,xe),qe.visible=je>.03,qe.visible){let Te=fe.arms[xt>0?1:0];Te.updateWorldMatrix(!0,!1),Te.localToWorld(qe.position.set(2,1.25,0)),qe.position.y+=.35,qe.position.z+=.65,qe.rotation.set(0,.5*Ei(We*2.2),.05*Ei(We*3)),qe.scale.setScalar(1.5*je)}let F=se.o-3.5,le=se.o>-10.9?wn:0;Et(u,l(Me.at)+xt*F,xn+1.1,se.y*.8+.22*sr(Ei(se.stride*1.9))*le,ln,le,se.stride*1.9,Tt&&ut>-48,xe,We+1,ut>-20&&ut<14?[xt,1.6+.4*Ei(We*11)]:null)}let bt=xe=>{xe.vu-=7,B(5,xe.g.position.x,4.6*xe.size,xe.g.position.z+1,3*xe.size,3)},Rt=Array.from({length:9},()=>({x:0,y:0,z:0})),Xe=[vl(),vl(),vl(),vl()],we=new Ct;_.add(we),m("crocTail",vt({lump:.5,freq:.3,round:!0,neck:Xe}),we);let Ce=9,ot=E(w,yi(t,.62),Ce);ot.renderOrder=-3;let Ne=17.5,Re=null,Ue=vl();function rt(xe,We){let Me=r.mode==="title"?null:g(Ql,26),Ae=!!Me&&sr(Me.at-r.run)<h();if(we.visible=ot.visible=Ae,!Ae){Re=null;return}(!Re||Re.q!==Me)&&(Re={q:Me,how:null,phi:1.1,h:1.2,jump:!1,n:0});let xt=Me.side,ut=(r.run-Me.at)*r.f,et=-ut/yr(r.speed,4),Tt=p()&&!Re.how&&!x.has(Me),an=.55,St=17.8;Re.jump&&Tt&&o.hang(et);let rn=(Re.how?-1:1)*(1.1+.1*Ei(We*1.3)),fn=1.1+.45*Ei(We*1.9),wn=4,Un=3.2,ln=xt*r.o>-1.7;if(Tt&&et<3.6&&et>an){let xn=(3.6-et)*2.75;rn=1-.42*(.5-.5*na(xn)),fn=5+.5*Ei(xn),Un=6.4,wn=7;let Bt=Y1(xn/xl);Bt>Re.n&&(Re.n=Bt,Bt%2&&Cp(.5))}else if((Tt||Re.how)&&et<=an&&et>-an){Re.sung||(Re.sung=!0,Cp(1));let xn=(an-et)/(2*an);rn=ia(1,-1,Ao(xn)),fn=ia(4.4,r.tall?.9:C()&&(ln||Re.jump)?2.75:1.35,Ao(xn*2.6)),Un=4.6,wn=40}Tt&&r.tall&&et<.36&&(Re.leap||(Re.leap=!0,o.hop(6.6))),Tt&&et<.03&&(x.add(Me),r.tall?Re.how="over":Re.jump?(Re.how="over",o.mateHead(R),o.treat(R.setY(R.y-1),3),o.party(1.2),o.count("over")):ln?(Re.how="swish",r.whirl=1.5,o.spill(),o.hop(4.6),o.slow(5,1),r.shock=1.3,Us(),Pa(),o.count("swish")):(Re.how="miss",o.count("missed")));let Gt=To(wn,xe);Re.phi+=(rn-Re.phi)*Gt,Re.h+=(fn-Re.h)*Gt,Re.arch=(Re.arch??Un)+(Un-(Re.arch??Un))*To(wn,xe);let Dt=Re.phi,Dn=.1*Ei(We*2.1);we.position.set(l(Me.at)+xt*Ne,0,a(Me.at)),we.rotation.y=xt*xl/2,Xe[0].set(0,-.2,0),Xe[1].set(xt*Ei(Dt*.35)*St*.3,Re.arch,-na(Dt*.35)*St*.3),Xe[2].set(xt*Ei(Dt*.75+Dn)*St*.72,Re.arch*.75+Re.h*.4,-na(Dt*.75+Dn)*St*.72),Xe[3].set(xt*Ei(Dt)*St,Re.h,-na(Dt)*St);for(let xn=0;xn<Ce;xn++){let Bt=(xn+.5)/Ce,F=1-Bt,le=Rt[xn];Ue.set(0,0,0).addScaledVector(Xe[0],F*F*F).addScaledVector(Xe[1],3*F*F*Bt).addScaledVector(Xe[2],3*F*Bt*Bt).addScaledVector(Xe[3],Bt*Bt*Bt);let Te=we.position.x+xt*Ue.z,Ie=we.position.z-xt*Ue.x,Pe=Ue.y/$n[1],At=ia(4.2,2,Bt)*(1+Ue.y*.05);le.x=Te,le.y=Ue.y,le.z=Ie,ot.setMatrixAt(xn,A.compose(N.set(Te-$n[0]*Pe*.6,.075,Ie-$n[2]*Pe*.6),S.identity(),b.set(At,1,At)))}ot.instanceMatrix.needsUpdate=!0}let ne=new Ct;_.add(ne);let Ot=[[-1.1,.9,1],[1.2,.5,.85],[.1,-.6,1.1],[.2,1.9,.7]].map(([xe,We,Me])=>{let Ae=m("curl",vt({lump:.4,freq:.6,round:!0,glow:.16}),ne);return Ae.position.set(xe,We,0),Ae.scale.setScalar(Me),Ae}),qt=m(w,yi(t,.7),_);qt.renderOrder=-3,qt.position.y=.07;let nn=m(s.hatBush,T,_),Ye={t:9};function He(xe,We){let Me=r.mode==="title"?null:g(Qh,24);if(nn.visible=Ye.t<2,nn.visible){let St=Ye.t+=xe,rn=mc(1,St/1.7);nn.position.set(Ye.x+Ye.s*4.5*rn,Ye.y+5.5*St-2.2*St*St,Ye.z+(4+9*St)*St),nn.rotation.set(St*5,St*7,St*3),nn.scale.setScalar(mc(1,(2-St)*4))}if(!Me||sr(Me.at-r.run)>110){k=null,ne.visible=qt.visible=!1;return}(!k||k.q!==Me)&&(k={q:Me,n:0,big:0,wind:0,how:null,held:!1,lock:null,t:0});let Ae=k,xt=(Me.at-r.run)/yr(r.speed,4);if(p()&&!Ae.how&&!x.has(Me)){for(let[St,rn,fn]of[[1,5,.35],[2,3.9,.65],[3,2.8,1]])xt<rn&&Ae.n<St&&(Ae.n=St,Ae.big=fn,Ae.wind=-.35*St,P1(St));xt<1.55&&Ae.n===3&&(Ae.n=4,Ae.big=0,Ae.wind=1.5,Ae.t=0,r.quake=1,L1(),ze.wake=3,Ae.lock=sa(r.o+r.vo*.15,-6,6)),Ae.n<4&&Ae.n>1&&vs()<xe*9*Ae.n&&B(1,l(r.run+8)+(vs()-.5)*22,2+vs()*4,a(r.run+4+vs()*16),1,.6,-13),Ae.n===4&&xt<.02&&(Ae.how=r.tall?"pass":sr(r.o-Ae.lock)>2.7?"miss":Ae.held?"held":"blown",x.add(Me),Ae.how==="held"?(o.mateHead(R),o.treat(R.setY(R.y+.8),3),o.party(1.2),Wr(),o.count("held")):Ae.how==="blown"?(o.mateHead(R),r.shock=1.4,o.slow(5,.9),B(8,R.x,R.y,R.z,2,3),ea(),r.hat?(nn.geometry=s[r.hat],Object.assign(Ye,{t:0,x:R.x,y:R.y,z:R.z,s:r.o>0?-1:1}),r.hat=null,r.lost=!0,o.count("hat")):o.count("blown")):o.count("miss"))}else!Ae.how&&Ae.n<4&&(Ae.n=0,Ae.big=Ae.wind=0);if(Ae.n===4&&(Ae.t+=xe,Ae.wind=1.5*$1(-yr(0,Ae.t-.9)*2.4),Ae.t<1.5)){for(let St=0;St<2;St++)if(vs()<.55){let rn=34+vs()*14;B(1,l(r.run+rn)+(vs()-.5)*26,1+vs()*5,a(r.run+rn),1,1.2,30+vs()*10)}}let et=Ae.n===4?Ae.how?Ae.t0=(Ae.t0??0)-xe*34:xt*(yr(r.speed,4)+24):99;if(ne.visible=qt.visible=Ae.n===4&&et>-22&&et<60&&Ae.lock!==null,!ne.visible)return;let Tt=r.run+et,an=mc(1,Ae.t*5);ne.position.set(l(Tt)+Ae.lock,1.75+.15*Ei(We*17),a(Tt)),ne.scale.setScalar(1.25*an),Ot.forEach((St,rn)=>{St.rotation.z=-We*(9+rn*2)+rn}),qt.position.x=ne.position.x,qt.position.z=ne.position.z,qt.scale.set(5*an,1,3.4*an),vs()<xe*26&&B(1,ne.position.x,1.6,ne.position.z,3,2,20)}let Ee={wake:0,look:[0,0],lids:[.42,.42]},c=new Ct;_.add(c);let U=m("crocFace",f,c),P=m("crocFaceFar",f,c),L=M("crocFace"),te=.46,ae=vt({lump:.18,freq:.3,round:!0,glow:.06}),pe=["crocEye","crocLid","crocEyeFar","crocLidFar"].map(xe=>Wt(e[xe])),re=[-5.1,5.1].map(xe=>{let We=new Ct;We.position.set(xe,6.7,-4.6),c.add(We);let Me=m("crocEye",ae,We),Ae=m("crocLid",f,We);return Me.rotation.order="YXZ",{g:We,ball:Me,lid:Ae,open:0,v:0}}),Z=E(Wt(e.zed),vt({lump:.4,freq:.6,round:!0,glow:.22}),3);function ue(xe,We){let Me=gc-r.run,Ae=r.mode!=="title"&&Me<h();if(c.visible=L.visible=Z.visible=Ae,!Ae){Ee.wake=0;return}let xt=l(gc),ut=a(gc)-n1,et=r.chestT||0,Tt=r.stage;U.visible=Me<90,P.visible=!U.visible;for(let fn of re)fn.ball.geometry=pe[U.visible?0:2],fn.lid.geometry=pe[U.visible?1:3];c.position.set(xt,0,ut),L.position.set(xt,.06,ut),c.scale.set(1,1+.018*Ei(H.p*2*xl-.6),1);let an=0,St=0;if(Tt==="go")an=Me<46&&Me>27?.34:0;else if(Tt==="chest")an=et>2&&et%4>2.9?.3:0;else if(Tt==="open")an=et<.8?0:1,et>2.05&&et<2.4&&(an=0),et>.8&&et<.8+xe*1.5&&fc(),et>2.05&&et<2.05+xe*1.5&&Ip();else if(Tt==="end"){let fn=(et+.6)%5;an=fn>4.4&&fn<4.7?0:.85,fn>4.4&&fn-xe<=4.4&&Ip()}else Tt==="leap"&&(an=et<2.7?1:0,St=et<2.6?1:0);let rn=Tt==="open"?et>.7:Tt==="end"||Tt==="leap"&&et<2.7;Ee.wake+=((rn?1:0)-Ee.wake)*To(5,xe),Tt==="open"&&et>.6&&!Ee.told&&(Ee.told=!0,ze.wake=6),Tt==="go"&&(Ee.told=!1),R.set(l(r.run)+r.o,1.6,a(r.run)),re.forEach((fn,wn)=>{let Un=wn?an:St;fn.v+=((Un-fn.open)*190-fn.v*22)*xe,fn.open+=fn.v*xe,fn.lid.rotation.x=ia(te,-.72,sa(fn.open,0,1.1));let ln=R.x-(xt+fn.g.position.x),Gt=R.y-6.7,Dt=R.z-(ut-4.6),Dn=sa(D2(ln,Dt),-.45,.45),xn=sa(-D2(Gt,N2(ln,Dt)),-.2,.26),Bt=To(6,xe);fn.ball.rotation.y+=(Dn-fn.ball.rotation.y)*Bt,fn.ball.rotation.x+=(xn-fn.ball.rotation.x)*Bt});for(let fn=0;fn<3;fn++){let wn=(We/5.4+fn/3)%1,Un=Ao(wn*5)*Ao((1-wn)*4)*(1-Ee.wake)*(.8+1.7*wn);D(Z,fn,xt+8.6+3.2*wn+.7*Ei(wn*9+fn),9.4+9*wn,ut-3+2*wn,Un,0,.25*Ei(We+fn),.22*Ei(We*1.4+fn*2))}Z.instanceMatrix.needsUpdate=!0}let ee=vt({backdrop:!0,up:!0,round:!0,lump:.07,freq:.3,haze:0,glow:.13}),ze={wake:0,next:9,flick:0},Y=new Ct;_.add(Y);let Se=["moonCat","moonShut","moonOpen","moonTail"].map(xe=>{let We=m(xe,ee,Y);return We.renderOrder=-9.5,We}),[,Le,Oe,Qe]=Se;Qe.position.set(2.7,-4,-.6);let nt=[.05,.088,4.9],_t=[-1.925,.034,3.3];Y.rotation.order="YXZ";function Ve(xe,We){Y.visible=ft.uStorm.value<.3&&!ft.uMist.value,ft.uMoon.value=Y.visible?1:0;let[Me,Ae,xt]=r.mode==="title"?_t:nt;R.set(Ei(Me)*na(Ae),Ei(Ae),-na(Me)*na(Ae)),ft.uSunDir.value.copy(R),Y.position.copy(y.position).addScaledVector(R,300),Y.rotation.set(Ae,-Me,0),Y.scale.setScalar(xt),ze.wake=yr(0,ze.wake-xe),(ze.next-=xe)<0&&(ze.next=13+vs()*10,ze.wake=yr(ze.wake,1.8));let ut=ze.wake>0;ze.flick+=((ut?1:0)-ze.flick)*To(4,xe),Oe.visible=ut,Le.visible=!ut,Qe.rotation.z=.16*ze.flick*Ei(We*2.6)}let Ft=24,gt=3.4,at=E(Wt(e.crumbFar),vt({lump:.4,freq:.6,round:!0,glow:.62,tint:[1,.8,.3]}),Ft);function $t(xe){if(at.visible=ft.uWet.value===0,!at.visible)return;let We=Math.ceil((r.s-(r.mode==="title"||r.back?72:8))/gt);for(let Me=0;Me<Ft;Me++){let Ae=We+((Me-We)%Ft+Ft)%Ft,xt=(Ae%141+141)%141,ut=Ae*gt,et=xe*(.5+.3*O(xt,3))+xt,Tt=vn(ut)+(xt%2?1:-1)*(6.4+5*O(xt,1))+1.3*Ei(et),an=Ao((sr(ut-r.s)<72?72-sr(ut-r.s):0)/14)*Ao((N2(Tt-y.position.x,-ut-y.position.z)-4)/4);D(at,Me,Tt,1.2+2.6*O(xt,2)+.6*Ei(et*1.7),-ut+1.2*na(et*.9),(.2+.09*Ei(xe*2.2+xt*2))*an)}at.instanceMatrix.needsUpdate=!0}function En(){if(!p()||r.stage!=="go"||!C()||r.tall)return null;let xe=yr(r.speed,4);if(Re&&!Re.how&&!Re.jump&&!x.has(Re.q)&&we.visible){let We=(Re.q.at-r.run)/xe;if(We<1.7&&We>.08&&Re.q.side*r.o>-2.4)return{kind:"jump",tb:We}}if(k&&!k.how&&!k.held&&!x.has(k.q)&&k.n>2)return{kind:"hold"};if(se&&!se.how&&!se.five&&!x.has(se.g)){let We=r.run-se.g.at,Me=-We/xe;if(Me<2.2&&Me>.1&&se.g.dir*r.o>se.o+2.3)return{kind:"five"}}return null}function qn(){let xe=En();return xe?(o.count("fed"),xe.kind==="jump"?(Re.jump=!0,o.leap(yr(0,xe.tb-.45)),"jump"):xe.kind==="hold"?(k.held=!0,yl(),"hold"):(se.five=!0,x.add(se.g),vf(),"five")):!1}return{root:_,step(xe,We){J(xe),Pt(xe,We),rt(xe,We),He(xe,We),ue(xe,We),Ve(xe,We),$t(We),j(xe)},fresh(){se=Re=k=null,Ye.t=9,nn.visible=!1;for(let xe of G)xe.t=9;for(let xe of re)xe.open=xe.v=0;Ee.wake=0,ze.wake=0,H.swell=H.wind=0,_.visible=r.place===2,r.place!==2&&(ft.uHeave.value.set(0,0,0,0),ft.uSunDir.value.copy(Yl),ft.uMoon.value=0)},solids(xe){if(se)for(let We of[fe,u])We.up>.3&&xe(We.g.position.x,We.g.position.z,We===fe?1.28:.72,We.g.position.y,We.g.position.y+5.6*We.size,bt,We,!0);if(c.visible&&gc-r.run<40)for(let We of[-5,-2.5,0,2.5,5])xe(l(gc-1.3)+We,a(gc-1.3),2.2,0,3.2,null,null,!0)},whip(xe){if(!Re||Re.how&&sr(Re.phi)>.98)return null;for(let We=1;We<Ce;We++){let Me=Rt[We-1],Ae=Rt[We];if((Me.x-xe)*(Ae.x-xe)>0)continue;let xt=(xe-Me.x)/(Ae.x-Me.x||1);return{z:ia(Me.z,Ae.z,xt),y:ia(Me.y,Ae.y,xt)}}return null},shift(xe){for(let We of G)We.z+=xe;Ye.z+=xe},meal:En,press:qn,get five(){let xe=En();return xe&&xe.kind==="five"||se&&se.five&&r.run-se.g.at<.8?-se.g.dir:0},get holding(){return!!k&&k.held&&!k.how},drift(xe){return jl.forEach(We=>{let Me=We.at-r.run;Me<36&&Me>-5&&(xe=We.dir*1.5)}),Ql.forEach(We=>{let Me=We.at-r.run;Me<32&&Me>-4&&(xe=We.side*1.2)}),Qh.forEach(We=>{let Me=We.at-r.run;Me<30&&Me>-4&&(xe=0)}),xe},coinAt(xe){let We=jl.find(Ae=>xe>Ae.at-28&&xe<Ae.at+10);if(We)return We.dir*3.6;let Me=Ql.find(Ae=>xe>Ae.at-28&&xe<Ae.at+9);return Me?-Me.side*3.6:0},showAll(xe){for(let We of _.children)We.visible=xe;xe&&(_.visible=Oe.visible=Le.visible=!0)},test:{get walk(){return se},get lash(){return Re},get blow(){return k},face:Ee,moon:ze,mum:fe,kid:u,tail:we,head:c,eyes:re,cat:Y,lungs:H,leaves:G,puff:ne,hat:nn}}}var{min:Is,max:Er,abs:yn,sin:hn,cos:Vi,exp:ka,floor:Iu,atan2:Ro,PI:Ci,random:di,hypot:Op}=Math,Da=2*Ci,BT=gn*2+zr,Gr=(n,e,t)=>n<e?e:n>t?t:n,Z1=(n,e,t)=>n+(e-n)*t,Co=(n,e)=>1-ka(-n*e),Na=n=>(n=Gr(n,0,1),n*n*(3-2*n)),Pu=(n=0,e=0,t=0)=>new me(n,e,t),U2=1.12;function O2({scene:n,M:e,blob:t,sheet:i,geo:s,G:r,act:o,X:l,Z:a,seen:h,camera:y,onward:g,met:p}){let x=new Ct;n.add(x),x.visible=!1;let _=vt({lump:.42,freq:.55,round:!0}),T=vt({lump:.45,freq:.3,round:!0,snowy:!0,stiff:!0}),f=vt({lump:.5,freq:.13,round:!0,snowy:!0,stiff:!0}),m=vt({lump:.5,freq:.24,round:!0,snowy:!0,stiff:!0,baked:!0}),w=vt({lump:.5,freq:.62,glow:.1,baked:!0,stiff:!0}),E=(K,ge,ie=x)=>{let $e=new mt(typeof K=="string"?Wt(e[K]):K,ge);return typeof K=="string"&&($e.name=K),$e.frustumCulled=!1,ie.add($e),$e},M=[],A=K=>(K.geometry.boundingSphere.radius+=18,M.push(K),K),S=(K=x)=>{let ge=new Ct;return K.add(ge),ge},d=new Yi(1,1);d.rotateX(-Ci/2);let b=(K,ge,ie)=>{let $e=new xs(typeof K=="string"?Wt(e[K]):K,ge,ie);return $e.frustumCulled=!1,$e.instanceMatrix.setUsage(Vl),x.add($e),$e},N=Object.keys(Gl),R=Math.max(4,Math.ceil(N.length/4)),C=(K,ge=1)=>{let ie=Gl[K]*ge,$e=12,de=new Yi(ie*2,ie*2,$e,$e),dt=N.indexOf(K),ht=de.attributes.uv;de.rotateX(-Ci/2);for(let Lt=0;Lt<ht.count;Lt++)ht.setXY(Lt,(dt%4+ht.getX(Lt))/4,(R-1-Iu(dt/4)+ht.getY(Lt))/R);let _e=E(de,yi(i,.6));return _e.position.y=.06,_e.renderOrder=-4,_e},O=new Jn,D=new oi,I=new Ms(0,0,0,"YXZ"),z=Pu(),G=Pu(),B=Pu(),j=()=>r.mode==="collect",H=(K,ge)=>{let ie=hn(K*91.7+ge*47.3)*9301.7;return ie-Iu(ie)},k=(K,ge,ie,$e,de,dt,ht=dt,_e=dt,Lt=0,Kt=0,dn=0)=>K.setMatrixAt(ge,O.compose(G.set(ie,$e,de),D.setFromEuler(I.set(Lt,Kt,dn)),z.set(dt,ht,_e))),J=K=>K.lane&&pt.on?Xl(K.at,K.lane):l(K.at),V=K=>!K.lane||K.lane===pt.lane,q=()=>r.mode!=="title",X=()=>r.tall&&r.car!=="dino",ce=(K,ge)=>{let ie=K.filter(V);return r.back?ie.findLast($e=>$e.at<r.run+ge):ie.find($e=>r.run<$e.at+ge)},fe=K=>K.reduce((ge,ie)=>!ge||yn(ie.at-r.run)<yn(ge.at-r.run)?ie:ge,null),u=()=>Er(r.speed,4),se=K=>q()&&yn(K-r.run)<h(),qe=60,Ke=b("woolTuft",_,qe),je=Array.from({length:qe},()=>({t:9,life:1}));function Et(K,ge,ie,$e,de,dt,ht=0){for(let _e of je){if(!K)break;if(_e.t<_e.life)continue;K--;let Lt=di()*Da;Object.assign(_e,{t:0,life:1.3+di()*1,x:ge+(di()-.5)*de,y:ie+(di()-.5)*de*.5,z:$e+(di()-.5)*de,vx:Vi(Lt)*dt,vy:dt*(.3+di()*.7),vz:hn(Lt)*dt+ht,r:di()*6,w:(di()-.5)*7,k:.5+di()*.55})}}function Pt(K){let ge=0;for(let ie of je)ie.t+=K,!(ie.t>=ie.life)&&(ie.vy-=5*K,ie.vx*=ka(-.9*K),ie.x+=ie.vx*K,ie.y=Er(.15,ie.y+ie.vy*K),ie.z+=ie.vz*K,ie.r+=ie.w*K,k(Ke,ge++,ie.x,ie.y,ie.z,ie.k*Is(1,ie.t*8,(ie.life-ie.t)*4,Er(0,Op(ie.x-y.position.x,ie.z-y.position.z)-1.5)/4),void 0,void 0,ie.r,ie.r*.7,ie.r*.4));Ke.count=ge,Ke.visible=ge>0,Ke.instanceMatrix.needsUpdate=!0}let bt=[["sheepFine",10],["sheep",22],["sheepFar",26],["sheepDot",26]].map(([K,ge])=>Object.assign(b(K,_,ge),{name:"sheep"})),Rt=b(d,yi(t,.62),60),Xe=[0,0,0,0],we=0;Rt.renderOrder=-3;let Ce=(K,ge,ie,$e,{pitch:de=0,k:dt=1,squash:ht=0,fine:_e=!1,top:Lt=0}={})=>{let Kt=Op(K-y.position.x,ie-y.position.z),dn=_e?0:Kt<36?1:Kt<105?2:3,Hn=bt[dn];if(Xe[dn]<Hn.instanceMatrix.count&&k(Hn,Xe[dn]++,K,ge,ie,dt*(1+ht*.5),dt*(1-ht),dt*(1+ht*.5),de,$e),Lt||we>=60||Kt>170)return;let Nn=Er(0,ge)/$n[1]*.7,vi=(2.5+ge*.12)*dt;k(Rt,we++,K-$n[0]*Nn,.05,ie-$n[2]*Nn,vi,1,vi)},ot=19,Ne={said:0,next:0,moo:8};function Re(K,ge){Ne.next-=K,Ne.moo-=K,Ne.moo<0&&q()&&(Ne.moo=14+di()*14,uc(.9+di()*.25,.35+di()*.3));let ie=q()?r.run:r.s,$e=q()&&!r.back?24:150,de=Math.ceil((ie-(r.back?280:$e))/ot),dt=Iu((ie+(r.back?24:q()?285:60))/ot);for(let ht=de;ht<=dt&&ht<de+24;ht++){let _e=ht*ot+6*H(ht,1),Lt=pt.on?Qn(_e):0,Kt=Lt?ht%2?1:-1:0,dn=Kt&&Lt<26?Kt:H(ht,2)<.5?-1:1,Hn=Kt*Lt+dn*(10.3+.7*H(ht,3));if(H(ht,5)<.22||yp(_e,Hn)||q()&&_e>BT-20)continue;let Nn=li(_e)+Hn,vi=q()?a(_e):-_e,Fn=_e-ie,Ln=yn(Fn)<24&&(!Kt||Kt===pt.lane||!pt.lane),Zn=Ln?Na((24-yn(Fn))/8):0,Pn=ge*8.5+ht*2,Ai=yn(hn(Pn))*Zn*.95,Ze=Ro(-(l(r.run)+r.o-Nn),-(-r.s-vi)),ms=H(ht,4)*Da;Ce(Nn,Ai,vi,ms+Ro(hn(Ze-ms),Vi(Ze-ms))*Zn,{k:1.08,pitch:.16*Vi(Pn)*Zn,squash:.1*Zn*(yn(hn(Pn))<.25?1:-.4)}),Ln&&Ne.said!==ht&&Ne.next<0&&Fn<16&&q()&&(Ne.said=ht,Ne.next=6+di()*6,ir(.9+.35*H(ht,6),.5))}}let Ue=[["lamb",6],["lambFar",8],["lambDot",10]].map(([K,ge])=>Object.assign(b(K,_,ge),{name:"lamb"})),rt=[0,0,0],ne=[],Ot=0,qt=()=>{let K=[];for(let ge of c1)di()<.22&&!K.some(ie=>yn(ie.at-ge.at)<18&&yn(ie.u-ge.u)<14)&&K.push(ge);ne=K.map((ge,ie)=>({q:ge,a:di()*Da,v:0,k:di()*7,kids:[0,1].map($e=>({j:$e,x:0,z:0,yaw:0,step:di(),hop:0}))}))};function nn(K,ge){if(rt.fill(0),Ot-=K,q())for(let ie of ne){let{q:$e}=ie,de=$e.at-r.run;if(!se($e.at)||!!$e.split!==pt.on)continue;let dt=li($e.at)+$e.u,ht=a($e.at),_e=Math.sign($e.u-($e.split?Math.sign($e.u)*Qn($e.at):0))||1,Lt=yn(de)<34;ie.k=(ie.k+K)%7.5;let Kt=ie.k<4.4;ie.v+=((Kt?4.1:0)-ie.v)*Co(Kt?3:2.2,K),ie.a+=ie.v/1.55*K,Ce(dt+_e*3.3,0,ht-.4,_e*1.2+.3*hn(ge*.4+$e.at),{k:1.05}),Lt&&Ot<0&&!Kt&&(Ot=5+di()*5,ir(1.75,.34),ir(1.9,.26,.35));for(let dn of ie.kids){let Hn=ie.a-dn.j*1.05,Nn=Is(1,ie.v/2.4),vi=dt+1.55*Vi(Hn),Fn=ht+1.75*hn(Hn),Ln=Ro(-(l(r.run)+r.o-vi),-(-r.s-Fn)),Zn=Nn>.35?Ro(1.55*hn(Hn),-1.75*Vi(Hn)):Ln;dn.yaw+=Ro(hn(Zn-dn.yaw),Vi(Zn-dn.yaw))*Co(9,K),dn.step+=K*(Nn>.35?2.5:1.9);let Pn=dn.step%1,Ai=Nn>.35||hn(ge*.9+dn.j*2.4+$e.at)>.1?1:0;dn.hop+=(Ai-dn.hop)*Co(6,K);let Ze=4*Pn*(1-Pn)*dn.hop,ms=Ze*(Nn>.35?.42:.62),Ba=dn.hop*(Nn>.35?.42:.1)*Vi(Pn*Ci),oa=.13*dn.hop*ka(-Pn*9),Ir=Op(vi-y.position.x,Fn-y.position.z),Ys=Ir<34?0:Ir<90?1:2,El=Ue[Ys];rt[Ys]<El.instanceMatrix.count&&k(El,rt[Ys]++,vi,ms,Fn,1+oa*.5,1-oa,1+oa*.5,Ba,dn.yaw+(dn.j&&Ai&&Nn<.35?.5*hn(ge*1.9):0)),we<60&&Ir<150&&k(Rt,we++,vi-$n[0]*ms,.05,Fn-$n[2]*ms,1.35,1,1.35)}}Ue.forEach((ie,$e)=>{ie.count=rt[$e],ie.visible=rt[$e]>0,ie.instanceMatrix.needsUpdate=!0})}let Ye=A(E("welcome",T)),He=C("welcome"),Ee=A(E("signpost",T)),c=C("signpost",1.25);Ee.scale.setScalar(1.25);function U(K){if(Ye.visible=He.visible=se(So),Ye.visible){let ge=li(So),ie=a(So),$e=Na((26-yn(So-r.run))/10);Ye.position.set(ge,0,ie),He.position.set(ge,.06,ie),[[-4.6,.5],[5.2,-.4]].forEach(([de,dt],ht)=>{let _e=K*8+ht*1.7;Ce(ge+de,11.46+yn(hn(_e))*.6*$e,ie,Ci+dt,{k:.95,pitch:.12*Vi(_e)*$e,top:1})})}Ee.visible=c.visible=se(tc),Ee.visible&&(Ee.position.set(li(tc),0,a(tc)),c.position.set(li(tc),.06,a(tc)))}let P=["shed","shedFar","shedDot"].map(K=>{let ge=A(E(K,T));return ge.scale.setScalar(U2),ge}),L=C("shed",U2),te={cut:!1,done:!1};function ae(K){let ge=Rs-r.run,ie=se(Rs),$e=yn(ge)<62?0:yn(ge)<150?1:2;P.forEach((de,dt)=>{de.visible=ie&&dt===$e,de.position.set(li(Rs),0,a(Rs))}),L.visible=ie,L.position.set(li(Rs),.06,a(Rs)),!(!ie||!g())&&(!te.cut&&ge<11&&ge>0&&(te.cut=!0,z1()),te.cut&&!te.done&&ge>-8&&di()<K*26&&Et(1,l(r.run)+r.o+(di()-.5)*3,1.2+di()*2.4,a(r.run+2),1,2.4),!te.done&&ge<.5&&ge>-20&&(te.done=!0,X()||(o.wool(!0),o.party(1.5),o.count("woolly")),Et(24,l(r.run)+r.o,2,a(r.run),2.6,4.4,-r.speed*.6),ir(.75,1)))}let pe=8,re=1.15,Z=null,ue=0;function ee(K,ge){let ie=q()?ce(nc,26)||fe(nc):null;if(!ie||!pt.on||yn(ie.at-r.run)>h()){Z=null;return}(!Z||Z.q!==ie)&&(Z={q:ie,how:null,wait:0,said:!1,crew:Array.from({length:pe},(_e,Lt)=>({i:Lt,run:ie.at-11+Lt*3.1,o:-10.6-2.4*H(Lt,1),y:0,t:-1,done:!1,yaw:0,paid:!1}))});let $e=V(ie)&&pt.lane&&g()&&!p.has(ie),de=ie.at-r.run;$e&&de<74&&!Z.said&&(Z.said=!0,ir(.8,.9),ir(1.1,.7,.25)),$e&&!Z.how&&(!j()&&de<30?Y():r.speed<1.2&&de<22&&(Z.wait+=K,Z.wait>3.2&&(Z.how="shoo",p.add(ie),wf(),o.count("shoo")))),Z.how==="leap"&&de<-16&&p.add(ie),$e&&(o.mateHead(B),Z.top=Is(Z.top??9,B.y));let dt=r.tall?7.6:Gr(((Z.top??3)+1.3)/.88,5,7.6),ht=Is(-6.3,r.o-5.2);for(let _e of Z.crew){let Lt=J(ie)-li(ie.at),Kt=()=>li(_e.run)+ie.lane*Qn(_e.run)+_e.o,dn=a(_e.run),Hn=_e.o,Nn=5.2,vi=0,Fn=0,Ln=Ci/2*.2*(_e.i%3-1),Zn=0;if(_e.t>=0){_e.t+=K/re;let Pn=Is(1,_e.t);Pn<.62&&(_e.mid+=Gr(r.o-_e.mid,-8*K,8*K),_e.to=2*_e.mid-_e.from),_e.o=Z1(_e.from,_e.to,Pn),_e.y=dt*4*Pn*(1-Pn),vi=.75*(.5-Pn),Ln=-Ci/2,Fn=-.1,!_e.paid&&Pn>.5&&(_e.paid=!0,_e.i%2&&o.treat(B.set(Kt(),_e.y,dn),1)),Pn>=1&&(_e.t=-1,_e.y=0,_e.done=!0,_e.land=0,Cs())}else{if(Z.how==="leap"&&!_e.done){Hn=ht,Nn=13;let Ai=$e&&_e.run-r.run<u()*re*.5+3.6&&_e.run>r.run-3;Ai&&r.o-_e.o<4.4?_e.done=_e.stay=!0:Ai&&(_e.t=0,_e.from=_e.o,_e.mid=r.o,_e.to=2*r.o-_e.o,dc(),ir(.9+_e.i*.07,.6),o.count("leaps"))}else Z.how==="shoo"?(Hn=9.2+2*H(_e.i,2),Nn=6):_e.stay?(Hn=Is(_e.o,ht-.4),Nn=13):_e.done?(Hn=Er(_e.o,8.4+2*H(_e.i,2)),Nn=3):$e&&de<66&&(Hn=(_e.i%3-1)*2.7+.8*H(_e.i,3));let Pn=Gr((Hn-_e.o)*6,-Nn,Nn);_e.o+=Pn*K,Zn=Is(1,yn(Pn)/2),Zn>.2?Ln=Pn>0?-Ci/2:Ci/2:_e.done?Ln=-Ci/2+1.2*H(_e.i,4):Ln=Ci+.5*hn(_e.i*2),_e.y=yn(hn(ge*11+_e.i))*.42*Zn,vi=.1*hn(ge*11+_e.i)*Zn,_e.land=(_e.land??9)+K,_e.land<.5&&(Fn=.22*ka(-_e.land*8)*Vi(_e.land*24))}{let Pn=_e.run-r.run,Ai=_e.o-r.o;if(ie.lane===pt.lane&&Pn>-r.reach[1]-.6&&Pn<r.reach[0]+.8&&_e.y<(Z.top??3)+.5&&yn(Ai)<1.95){let Ze=(Ai<0?-1.95:1.95)-Ai;_e.o+=Ze,_e.t>=0&&(_e.from+=Ze,_e.to+=Ze,_e.mid+=Ze)}}_e.yaw+=Ro(hn(Ln-_e.yaw),Vi(Ln-_e.yaw))*Co(12,K),Ce(Kt(),_e.y,dn,_e.yaw,{pitch:vi,squash:Fn,fine:_e.t>=0||yn(_e.run-r.run)<9&&Z.how==="leap",k:1.12})}}let ze=K=>{K.t>=0||(K.land=0),ir(1.2,.5)},Y=()=>{Z.how="leap",N1(),o.party(.9),o.count("whistle")},Se=[0,1,2].map(K=>{let ge=S(),ie=S(ge),$e=K>1,de=E(d,yi(t,.66));if(ge.rotation.order="YXZ",de.renderOrder=-3,$e){ie.position.y=.86;let _e=S(ie);return _e.position.y=-.86,E("wombat",_,_e),{g:ge,body:ie,sh:de,wom:$e,q:null,step:0,feet:[[-.36,-.52],[.36,-.52],[-.4,.72],[.4,.72]].map(([Lt,Kt])=>{let dn=E("wombatLeg",_,_e);return dn.position.set(Lt,.5,Kt),dn})}}let dt=E("rooLegs",_,ie),ht=E("rooTail",_,ie);return E("rooBody",_,ie),dt.position.set(0,1.1,.18),ht.position.set(0,.95,.62),{g:ge,body:ie,legs:dt,tail:ht,sh:de,wom:$e,q:null}}),Le=.56,Oe=[],Qe=(K,ge)=>{K.how==="over"||K.how==="away"||(K.how="over",K.hop=.02,K.dir=K.g.position.x<ge?-1:1)},nt=()=>{Oe=h2.filter(()=>di()<.38).map(K=>({...K,side:di()<.5?-1:1,early:1.75+di()*.75,stops:di()<.4})).concat(f2.filter(()=>di()<.5).map(K=>({...K,wom:!0,side:di()<.5?-1:1,early:2.5+di()*.8,stops:di()<.4})))},_t={z:0,x:0,dx:0,a:0};function Ve(K,ge){if(!q()||r.sky||r.fly&&r.fly.on||K.y>2.2||r.y>(K.wom?1.5:2.6)||!V(K.q)||K.q.lane&&!pt.lane)return!1;let ie=X(),[$e,de,dt]=ie?[1.2,1.2,1.4]:r.body,ht=r.facing,_e=Vi(ht),Lt=hn(ht),Kt=Vi(K.yaw),dn=hn(K.yaw),Hn=K.wom?1.36:1.05,Nn=K.wom?.6:.56,vi=($e+de)/2,Fn=($e-de)/2;_t.dx=J(K.q)+K.o-l(r.run)-r.o;let Ln=_t.dx+Lt*Fn,Zn=-ge+(ge>0?.022*r.speed:0)+_e*Fn,Pn=yn(Vi(ht-K.yaw)),Ai=yn(hn(ht-K.yaw)),Ze=-Ln*Lt-Zn*_e;return _t.a=Ze,_t.z=vi+Pn*Hn+Ai*Nn-yn(Ze),_t.x=dt+Ai*Hn+Pn*Nn-yn(Ln*_e-Zn*Lt),_t.x>0&&_t.z>0&&Pn*vi+Ai*dt+Hn>yn(Ln*dn+Zn*Kt)&&Ai*vi+Pn*dt+Nn>yn(Ln*Kt-Zn*dn)}function Ft(K,ge){let ie=_t.dx<0?-1:1,$e=_t.a>0&&_t.z<_t.x;if(K.how==="over"){K.o+=ie*($e?Is(_t.x,.12):_t.x);return}let de=!p.has(K.q);p.add(K.q),K.how="over",K.hop=.02,K.dir=ie,$e&&r.stage==="go"?(o.bump(),de&&o.spill()):(K.o+=ie*_t.x,r.vo=-ie*3.4,Us()),K.wom&&Dp(1.25),de&&(Wr(.4),o.count(K.wom?"wombat":"roo"))}function gt(K,ge){let ie=(de,dt)=>q()?Oe.filter(ht=>!!ht.wom===de&&pt.on&&yn(ht.at-r.run)<h()&&(ht.at>r.run-40||r.back)).sort((ht,_e)=>yn(ht.at-r.run)-yn(_e.at-r.run)).slice(0,dt):[],$e=[...ie(!1,2),...ie(!0,1)];for(let de of Se)if(!$e.includes(de.q)){let dt=$e.find(ht=>!!ht.wom===de.wom&&!Se.some(_e=>_e.q===ht));de.q=null,dt&&Object.assign(de,{q:dt,dir:0,stopped:!1,o:dt.side*11.4,y:0,k:0,how:null,wait:0,yaw:-dt.side*.6,hop:0,land:9,calm:0})}for(let de of Se){if(de.g.visible=de.sh.visible=!!de.q,!de.q)continue;let dt=de.q,ht=dt.at-r.run,_e=ht/u(),Lt=V(dt)&&g()&&!p.has(dt)&&(dt.lane?!!pt.lane:!0),Kt=0,dn=.95,Hn=-dt.side*.6+.3*hn(ge*.7);Lt&&!de.how&&_e<dt.early&&ht>3&&(de.how="go",de.wom?Dp():Us()),Lt&&de.how==="go"&&dt.stops&&!de.stopped&&yn(de.o)<1.4&&de.hop===0&&ht>2&&(de.stopped=!0,de.how="stare"),de.how==="stare"&&(de.wait+=K,(de.wait>1.5||ht<-4)&&(de.how="go")),de.how&&(de.calm-=K,ht<-10&&p.add(dt)),de.wom?de.how==="go"?Kt=4.3:de.how==="away"?Kt=6.2:de.how==="over"&&(Kt=7.4,dn=.8):de.how==="go"?Kt=6.4:de.how==="away"?(Kt=8.6,dn=1.7):de.how==="over"&&(Kt=9.5,dn=4.2);let Nn=de.dir||-dt.side,vi=de.o*Nn>13.5;if(de.wom&&Kt&&!vi&&de.how!=="over"){de.o+=Nn*Kt*K,de.y=0,Hn=Nn>0?-Ci/2:Ci/2;let ms=Iu(de.step*2);de.step+=K*Kt*.62,Iu(de.step*2)!==ms&&yn(ht)<40&&B1(Iu(de.step*2)%2)}else if(Kt&&!vi){let ms=de.how==="over"?.95:de.how==="away"?.72:Le;de.hop+=K/ms,de.o+=Nn*Kt*K,de.y=dn*4*de.hop*(1-de.hop),Hn=Nn>0?-Ci/2:Ci/2,de.hop>=1&&(de.hop=0,de.y=0,de.land=0,yn(ht)<40&&!de.wom&&dc(),de.how!=="go"&&(de.how="away"))}else de.hop>0?(de.hop=Is(1,de.hop+K/Le),de.y=dn*4*de.hop*(1-de.hop),de.hop>=1&&(de.hop=0,de.land=0)):(de.y=0,de.how==="stare"?Hn=Ci:vi&&(Hn=Nn>0?-2.4:2.4));Ve(de,ht)?Ft(de,Lt):Lt&&de.how&&ht<-r.body[1]-1&&(p.add(dt),o.count(de.wom?"wombatPast":"rooPast")),de.land+=K,de.yaw+=Ro(hn(Hn-de.yaw),Vi(Hn-de.yaw))*Co(10,K);let Fn=de.hop,Ln=Fn>0?hn(Fn*Ci):0,Zn=.16*ka(-de.land*7)*Vi(de.land*22),Pn=J(dt)+de.o,Ai=a(dt.at);if(de.g.position.set(Pn,de.y,Ai),de.g.rotation.y=de.yaw,de.g.scale.set(1+Zn*.5,1-Zn,1+Zn*.5),de.wom){let ms=de.how==="over"||!Kt||vi?0:1,Ba=de.how==="over";de.body.rotation.set(Ba?-2*Ci*Fn*Fn*(3-2*Fn):0,0,ms*.085*hn(de.step*2*Ci)),de.body.position.y=.86+ms*.05*yn(hn(de.step*2*Ci)),de.feet.forEach((Ir,Ys)=>{let El=(de.step+(Ys===0||Ys===3?0:.5))*2*Ci;Ir.rotation.x=Ba?Ys<2?1.1:-1.1:ms*.62*hn(El),Ir.position.y=.5+ms*.1*Er(0,Vi(El))});let oa=de.y/$n[1]*.7;de.sh.position.set(Pn-$n[0]*oa,.06,Ai-$n[2]*oa),de.sh.scale.set(2.3,1,2.3);continue}de.body.rotation.x=-.42*Ln+.03*hn(ge*1.7),de.legs.rotation.x=Fn>0?(Fn<.6?-1*hn(Fn/.6*Ci*.5):Z1(-1,.45,(Fn-.6)/.4))+.42*Ln:0,de.tail.rotation.x=Fn>0?-.45*Ln+.42*Ln:0;let Ze=de.y/$n[1]*.7;de.sh.position.set(Pn-$n[0]*Ze,.06,Ai-$n[2]*Ze),de.sh.scale.set(2.9+de.y*.2,1,2.9+de.y*.2)}}let at=()=>pt.lane||1,$t=[],En=["bale","baleFar"].map(K=>{let ge=Wt(e[K]);return ge.computeBoundingBox(),$t.push(ge.boundingBox.max.y),b(ge,T,3)}),qn=[0,1,2].map(K=>({k:K*.37,n:K,land:9})),xe=!1;function We(K,ge){let ie=se(Ea)&&pt.on,$e=Ea-r.run,de=yn($e)>60?1:0;En.forEach((dt,ht)=>{dt.visible=ie&&ht===de}),ie&&(qn.forEach((dt,ht)=>{let _e=Ea+(ht-1)*3.9,Lt=at()*(Qn(_e)+8.5),Kt=li(_e)+Lt,dn=a(_e),Hn=2.6+.7*H(dt.n,2);dt.k+=K/(.92+.1*Hn),dt.land+=K,dt.k>=1&&(dt.k-=1,dt.n++,dt.land=0,yn($e)<26&&!ht&&Us());let Nn=ka(-dt.land*7),vi=$t[0]*(1-.26*Nn*Vi(dt.land*16))-.06+Hn*4*dt.k*(1-dt.k),Fn=dt.n%2?Da*Na((dt.k-.12)/.76):0,Ln=at()*.9+.7*hn(dt.n*2.1+ht),Zn=.95;k(En[de],ht,Kt,0,dn,1.05*(1+.1*Nn),1-.26*Nn*Vi(dt.land*16),1.05*(1+.1*Nn),0,.5+ht*.4);let Pn=Fn+.1*hn(dt.k*Da),Ai=Zn*hn(Pn);Ce(Kt-Ai*hn(Ln),vi+Zn-Zn*Vi(Pn),dn-Ai*Vi(Ln),Ln,{pitch:Pn,squash:dt.land<.4?.22*Nn*Vi(dt.land*22):0,k:1}),k(Rt,we++,Kt,.05,dn,3.1,1,3.1)}),En[de].instanceMatrix.needsUpdate=!0,!xe&&g()&&$e<3&&(xe=!0,o.treat(B.set(J({at:Ea,lane:pt.lane})+at()*8,4.5,a(Ea)),2),o.party(1.1),ir(1.15,.8),Wr(.3),o.count("bales")))}let Me=S(),Ae=["cow","cowFar","cowDot"].map(K=>E(K,_,Me)),xt=[[0,.1,0],[.12,1.3,2.4],[-.1,.8,4.4]].flatMap(([K,ge,ie],$e)=>["balloons","bunchFar"].map(de=>{let dt=E(de,_,Me);return dt.position.set(K,2.2,ge-.5),dt.scale.setScalar(1.75),dt.rotation.y=ie,dt.i=$e,dt.far=de==="bunchFar",dt})),ut=0;Me.rotation.order="YXZ";function et(K){let ge=mu-r.run;if(!(Me.visible=se(mu)&&pt.on&&!!pt.lane))return;let $e=li(mu)+pt.lane*Qn(mu)-7.4-Gr(ge,-40,110)*.1+.9*hn(K*.37),de=5.6+.6*hn(K*.8),dt=a(mu),ht=yn(ge)<26?0:yn(ge)<80?1:2;Ae.forEach((_e,Lt)=>{_e.visible=Lt===ht}),Me.position.set($e,de,dt),Me.rotation.set(.1*hn(K*.9),-1.15+.25*hn(K*.31),.13*hn(K*.7));for(let _e of xt)_e.visible=_e.far===yn(ge)>34,_e.rotation.z=.06*hn(K*1.3+_e.i*2)-.08*hn(K*.7);k(Rt,we++,$e-$n[0]*4,.05,dt-$n[2]*4,4.6,1,4.6),g()&&ge<48&&ut<1&&(ut=1,uc(.85,.8)),g()&&ge<5&&ut<2&&(ut=2,uc(1.2,.9),o.treat(B.set($e,de+.6,dt),3),o.party(1.1),o.count("daisy"))}let Tt=S(),an=["","Far"],St=an.map(K=>E("tractor"+K,_,Tt)),rn=S(Tt),fn=an.map(K=>E("cart"+K,_,rn)),wn=S(Tt),Un=an.map(K=>E("farmer"+K,_,wn)),ln=1.28;Tt.rotation.order="YXZ",rn.position.set(0,0,ln);for(let K of fn)K.position.z=-ln;wn.position.set(0,.98,.62);let Gt=[[-.8,.8,.52,1.54],[.8,.8,.52,1.54],[-.66,.42,-1.32,.8],[.66,.42,-1.32,.8]].map(([K,ge,ie,$e])=>{let de=E("wheel",_,Tt);return de.position.set(K,ge,ie),de.scale.setScalar($e),de.k=$e,de}).concat([-.9,.9].map(K=>{let ge=E("wheel",_,rn);return ge.position.set(K,.46,2.45-ln),ge.scale.setScalar(.88),ge.k=.88,ge})),Dt={run:ul.from,v:0,next:0,left:7,rear:9,beat:0,roll:0,met:!1,bye:!1};function Dn(K,ge){let ie=Dt,$e=ie.run-r.run;if(!(Tt.visible=se(ie.run)&&pt.on&&!!pt.lane))return;let dt=g()&&r.stage==="go"&&$e<34&&$e>-6&&ie.run<ul.to-.3,ht=dt?Gr(r.speed+(9.5-$e)*.9,$e>14?3.5:0,19):0;ht=Is(ht,(ul.to-ie.run)*1.3),ie.v+=(ht-ie.v)*Co(ht>ie.v?2.2:4,K),ie.run+=Er(0,ie.v)*K,ie.rear+=K;let _e=Fn=>li(Fn)+pt.lane*(Qn(Fn)+ul.off+.35*hn(Fn*.16)),Lt=_e(ie.run),Kt=Ro(-(_e(ie.run+1.5)-_e(ie.run-1.5)),3),dn=Is(1,ie.v/9),Hn=ie.rear<1.3?.42*hn(Is(1,ie.rear/1.3)*Ci):0,Nn=yn($e)<34?0:1,vi=yn(hn(ge*13))*.05*dn+(ie.v<1&&yn($e)<30?.12*yn(hn(ge*6)):0);Tt.position.set(Lt,.8*(1-Vi(Hn))+.03*dn*hn(ge*29)-.02,a(ie.run)),Tt.rotation.set(Hn,Kt,.03*dn*hn(ge*11)),rn.rotation.x=-Hn+.02*dn*hn(ge*9),rn.rotation.y=.5*(Ro(-(_e(ie.run-1.4)-_e(ie.run-4.4)),3)-Kt),wn.position.y=.98+vi,wn.rotation.y=ie.v<1&&yn($e)<30?.3*hn(ge*1.4):0;for(let Fn of[St,fn,Un])Fn.forEach((Ln,Zn)=>{Ln.visible=Zn===Nn});ie.roll-=ie.v*K;for(let Fn of Gt)Fn.visible=!Nn,Fn.rotation.x=ie.roll/(.52*Fn.k);for(let[Fn,Ln]of[[0,4],[2.5,3.2]])k(Rt,we++,Lt-$n[0]*.6+hn(Kt)*Fn,.05,a(ie.run)-$n[2]*.6+Vi(Kt)*Fn,Ln,1,Ln*1.1);ie.v>1&&yn($e)<45&&(ie.beat+=K*(5+ie.v*.35),ie.beat>=1&&(ie.beat-=1,ie.n=(ie.n||0)+1,R1(ie.n),ie.n%4===0&&o.puffs(B.set(Lt,0,a(ie.run)+1),1))),dt&&(!ie.met&&$e<20&&(ie.met=!0,Ap(),ir(1.1,.7,.5),o.count("tractor")),ie.met&&!j()&&ie.rear>9&&ie.run>(ul.from+ul.to)/2&&!ie.tooted&&xn(),(ie.next-=K)<0&&$e<15&&ie.left>0&&ie.v>3&&(ie.left--,ie.next=.95,o.treat(B.set(Lt+hn(Kt)*2.4,1.7,a(ie.run)+2.4),1),Au(),o.count("spill2")))}let xn=()=>{Dt.tooted=!0,Dt.rear=0,Ap(),ir(1.3,.8,.4),o.party(1.2),o.treat(B.set(l(Dt.run),2.6,a(Dt.run)),2),o.count("wheelie")},Bt=()=>Se.find(K=>K.q&&V(K.q)&&g()&&!p.has(K.q)&&(K.how==="go"||K.how==="stare")&&K.q.at-r.run>3&&(K.q.at-r.run)/u()<1.9&&yn(K.o)<6),F=S(),le=["bigBody","bigBodyFar"].map(K=>E(K,f,F)),Te=S(F),Ie=[E("bigHead",f,Te),E("bigEyes",_,Te),E("bigLids",f,Te),E("bigHeadFar",f,Te)],Pe=E("bigTail",f,F),At=C("bigBody");Te.position.set(-10.8,14.6,1.6),Pe.position.set(9,14,0),Te.rotation.order="YXZ";let zt={shake:9,said:!1,tickle:!1};function Nt(K,ge){let ie=is.at-r.run,$e=pt.on&&se(is.at);if(F.visible=At.visible=$e,!$e)return;let de=J(is),dt=a(is.at),ht=V(is)&&pt.lane&&g()&&!p.has(is),_e=Na((26-yn(ie))/14)*(pt.lane===1?1:0);zt.shake+=K;let Lt=ka(-zt.shake*1.4)*hn(zt.shake*17);F.position.set(de,0,dt),F.rotation.z=.022*Lt,F.scale.set(1,1+.008*hn(ge*1.2)+.02*Lt,1),At.position.set(de,.06,dt),le.forEach((Zn,Pn)=>{Zn.visible=yn(ie)>95==!!Pn}),Ie[0].visible=yn(ie)<=95,Ie[3].visible=!Ie[0].visible,ht&&ie<62&&!zt.said&&(zt.said=!0,ir(.42,1)),o.mateHead(B);let Kt=B.x-(de-10.8),dn=B.y-14.6,Hn=B.z-(dt+1.6),Nn=Gr(Ro(Kt,yn(Hn)+6),-.85,1),vi=Gr(-Ro(dn,Op(Kt,Hn)),-.2,.62),Fn=Co(3.5,K);Te.rotation.y+=((ie>-4?Nn:.2)-Te.rotation.y)*Fn,Te.rotation.x+=((ie>-4?vi*Z1(.5,1,_e):0)-Te.rotation.x)*Fn,Te.rotation.z=.05*hn(ge*1.1)+.05*Lt;let Ln=hn(ge*.8)>.985||zt.shake<.9;if(Ie[1].visible=!Ln,Ie[2].visible=Ln,Pe.rotation.z=(.1+.32*ka(-zt.shake*.6))*hn(ge*(zt.shake<4?11:3)),ht&&ie<.4){p.add(is);let Zn=zt.tickle||!j();zt.shake=Zn?0:2,Zn?(o.treat(B.set(l(r.run)+r.o,6.6,a(r.run)-1),4),o.party(1.6),Wr(),ir(.5,1,.35),Et(14,l(r.run)+r.o,6.6,a(r.run+1),4,1.6,-r.speed*.7),o.count("tickle")):(ir(.42,.8),o.count("under"))}}let kt=14.6,sn=15,wt=8.75,On=.42,Ge=6.4,Bn=E("swing",m),Q=E("bigRotor",m),be=E("dish",m),Fe=C("swing"),tt=E(d,yi(t,.7));Q.rotation.order="YXZ",tt.renderOrder=-3;let ke=[55,115,180,245,305],lt=b(s.coin,w,ke.length),Be={q:null,a:0,t:-1,got:0},Zt=Pu();function jt(K,ge){let ie=q()?ce(ll,60)||fe(ll):null,$e=!!ie&&pt.on&&yn(ie.at-r.run)<h();for(let Zn of[Bn,Q,be,Fe,tt,lt])Zn.visible=$e;if(!$e){Be.q=null,r.fly=null;return}Be.q!==ie&&(Be={q:ie,a:pt.lane?0:1,t:-1,got:0});let de=J(ie),dt=a(ie.at),ht=br(ie.at,ie.lane*Qn(ie.at)),_e=ie.at-r.run,Lt=it(ie),Kt=null;if(Be.t>=0){let Zn=Be.a;Be.t+=K;let Pn=Is(1,Be.t/Ge);for(Be.a=Da*(Pn-.85*hn(Da*Pn)/Da),Zn<.35&&Be.a>=.35&&Pa(),Zn<Ci&&Be.a>=Ci&&(Ia(),o.party(1.6));Be.got<ke.length&&Be.a>ke[Be.got]*Ci/180;){let Ai=ke[Be.got++]*Ci/180;o.treat(B.set(de,ht+sn-(kt-4.6)*Vi(Ai),dt-(kt-4.6)*hn(Ai)),1)}Pn>=1&&(Be.t=-1,Be.a=0,Be.done=!0,p.add(ie),Cs(),o.count("ride"))}else Lt?(Be.a+=(.035*hn(ge*1.4)*Na((yn(_e)-9)/6)-Be.a)*Co(2.5,K),_e<.14&&_e>-2&&yn(Be.a)<.05&&(Be.t=0,fc(),o.party(1.2))):pt.lane!==ie.lane?Be.a=(Be.a+K*.45)%Da:(_e<-5.5||_e>9||!Be.done)&&(Be.a+=(Ci-Be.a)*Co(1.8,K));let dn=Be.a,Hn=de,Nn=ht+sn-kt*Vi(dn),vi=dt-kt*hn(dn);Bn.position.set(de-wt,ht,dt),Bn.rotation.y=Ci/2,Q.position.set(de-wt+6,ht+sn,dt),Q.rotation.set(0,Ci/2,Ci+dn),be.position.set(Hn,Nn,vi);let Fn=Math.min(1.16,(Er(...r.reach)-.1)/2.5);be.scale.set(Fn,1,Fn),be.rotation.set(.04*hn(ge*2.3),dn,.05*hn(ge*1.7)*(Be.t>=0?1:.3)),Fe.position.set(de-wt,.06,dt);let Ln=Nn-ht-.4;tt.position.set(Hn-$n[0]*Ln*.35,.07,vi-$n[2]*Ln*.35),tt.scale.set(7.2+Ln*.05,1,7.2+Ln*.05),lt.visible=!p.has(ie)&&pt.lane===ie.lane&&!X(),ke.forEach((Zn,Pn)=>{let Ai=Zn*Ci/180,Ze=Pn<Be.got;k(lt,Pn,de,ht+sn-(kt-4.6)*Vi(Ai),dt-(kt-4.6)*hn(Ai),Ze?0:1.1,void 0,void 0,0,ge*2+Pn)}),lt.instanceMatrix.needsUpdate=!0,V(ie)&&pt.lane&&(Be.t>=0||Be.done||Lt)&&yn(_e)<6&&(Kt={y:Be.t>=0?kt*(1-Vi(dn))+On:On*Na((4.9-yn(_e))/1.3),z:Be.t>=0?-kt*hn(dn):0,on:Be.t>=0,flat:Be.t>=0?1:Na((4.9-yn(_e))/1.3),lean:Zt.set(0,1,0).applyQuaternion(be.quaternion)}),r.fly=Kt}let it=K=>V(K)&&!!pt.lane&&g()&&!X()&&!p.has(K)&&r.stage==="go",un=S(),De=[[-1.1,.9,1],[1.2,.5,.85],[.1,-.6,1.1],[.2,1.9,.7]].map(([K,ge,ie])=>{let $e=E("curl",vt({lump:.4,freq:.6,round:!0,glow:.16,stiff:!0}),un);return $e.position.set(K,ge,0),$e.scale.setScalar(ie),$e}),Qt=E(d,yi(t,.7));Qt.renderOrder=-3,Qt.position.y=.07;let on=E(s.hatBush,_),Xt={t:9},pn=null,Tn=0;function ri(K,ge){if(on.visible=Xt.t<2,on.visible){let ht=Xt.t+=K,_e=Is(1,ht/1.7);on.position.set(Xt.x+Xt.s*4.5*_e,Xt.y+5.5*ht-2.2*ht*ht,Xt.z+(4+9*ht)*ht),on.rotation.set(ht*5,ht*7,ht*3),on.scale.setScalar(Is(1,(2-ht)*4))}let ie=o.sky().wind||0,$e=q()&&pt.on&&pt.lane?ce(l1,24):null,de=$e&&yn($e.at-r.run)<100?pn&&pn.q===$e?pn:pn={q:$e,big:0,n:0,how:null,held:!1,lock:null,t:0}:pn=null,dt=ie*(.42+.2*hn(ge*1.3)+.12*hn(ge*3.1))-.05*hn(ge*.9);if(un.visible=Qt.visible=!1,de){let ht=($e.at-r.run)/u();if(g()&&!de.how&&!p.has($e)){if(ht<3.6&&de.n<1&&(de.n=1,de.big=.55,Lp(.5,2.6)),ht<1.6&&de.n===1&&(de.n=2,de.big=1.7,de.t=0,de.lock=Gr(r.o+r.vo*.15,-6,6),Lp(1,2)),de.n===2&&ht<.02){p.add($e),o.mateHead(B);let Lt=yn(r.o-de.lock)<2.9;o.woolly()&&(o.wool(!1),Et(46,l(r.run)+r.o,2,a(r.run),3.2,4.6,9),Au(),o.count("fleeced")),de.how=X()?"pass":de.held?"held":Lt?"blown":"miss",de.how==="held"?(o.treat(B.setY(B.y+.8),3),o.party(1.2),Wr(),o.count("held")):de.how==="blown"?(r.shock=1.3,o.slow(5.5,.9),ea(),r.hat&&(on.geometry=s[r.hat],Object.assign(Xt,{t:0,x:B.x,y:B.y,z:B.z,s:r.o>0?-1:1}),r.hat=null,r.lost=!0,o.count("hat"))):o.count("miss")}}else de.how||(de.n=0,de.big=0);if(de.n===2){de.t+=K,de.big=1.7*ka(-Er(0,de.t-1.7)*2.2),de.t<2.2&&di()<K*14&&Et(1,l(r.run+20+di()*20)+(di()-.5)*22,1+di()*4,a(r.run+24+di()*14),1,1.2,26+di()*10);let Lt=de.how?de.d0=(de.d0??0)-K*34:ht*(u()+22);un.visible=Qt.visible=Lt>-22&&Lt<60;let Kt=r.run+Lt,dn=Is(1,de.t*5);un.position.set(l(Kt)+de.lock,1.75+.15*hn(ge*17),a(Kt)),un.scale.setScalar(1.3*dn),De.forEach((Hn,Nn)=>{Hn.rotation.z=-ge*(9+Nn*2)+Nn}),Qt.position.x=un.position.x,Qt.position.z=un.position.z,Qt.scale.set(5*dn,1,3.4*dn),di()<K*20&&Et(1,un.position.x,1.6,un.position.z,3,2,18)}dt=Er(dt,de.big*(1+.12*hn(ge*11)))}Tn+=(dt-Tn)*Co(dt>Tn?5:2.2,K),ft.uHeave.value.set(0,0,0,Tn),o.mills(Gr(Er(ie*.7,Tn*.8),0,1.4)),Ru(q()?Gr(ie*.6+(de?de.big*.35:0),0,1):0)}let pi=null;function Ti(){let K=d2.find(ge=>r.run>ge+2&&r.run<ge+7);K&&K!==pi&&pt.lane===-1&&g()&&r.stage==="go"&&r.speed>6&&r.y<.05&&(pi=K,o.hop(4.4),Us(),o.party(.7),o.count("hop"))}function ts(){if(!g()||r.stage!=="go"||!j())return null;if(Z&&!Z.how&&V(Z.q)&&pt.lane&&!p.has(Z.q)){let K=Z.q.at-r.run;if(K<44&&K>8)return{kind:"whistle"}}if(Dt.met&&!Dt.tooted&&Dt.v>3&&yn(Dt.run-r.run)<16)return{kind:"toot"};if(Bt())return{kind:"horn"};if(!zt.tickle&&V(is)&&pt.lane&&!p.has(is)){let K=(is.at-r.run)/u();if(K<1.9&&K>.1)return{kind:"tickle",tb:K}}return pn&&!pn.how&&!pn.held&&pn.n>0&&!X()&&!p.has(pn.q)?{kind:"hold"}:null}function zs(){let K=ts();if(!K)return!1;if(o.count("fed"),K.kind==="whistle")Y();else if(K.kind==="toot")wf(),xn();else if(K.kind==="horn"){let ge=Bt();p.add(ge.q),ge.how="over",ge.hop=Er(ge.hop,.02),ge.dir=ge.o-r.o<0?-1:1,wf(),o.party(1),o.treat(B.set(J(ge.q)+ge.o,2.4,a(ge.q.at)),2),o.count("toot")}else K.kind==="tickle"?(zt.tickle=!0,o.leap(Er(.1,K.tb))):(pn.held=!0,yl());return K.kind}let ps=()=>Be.t>=0,Ls={on:!1,p:Pu(),l:Pu()};return{root:x,meal:ts,press:zs,lead:jt,step(K,ge){Xe.fill(0),we=0,U(ge),ae(K),ee(K,ge),gt(K,ge),We(K,ge),et(ge),Dn(K,ge),Nt(K,ge),ri(K,ge),Ti(),Re(K,ge),nn(K,ge),Pt(K),bt.forEach((ie,$e)=>{ie.count=Xe[$e],ie.visible=Xe[$e]>0,ie.instanceMatrix.needsUpdate=!0}),Rt.count=we,Rt.visible=we>0,Rt.instanceMatrix.needsUpdate=!0},fresh(){x.visible=r.place===3,Z=pn=pi=null,nt(),qt();for(let K of Se)K.q=null;xe=!1,ut=0,Dt={run:ul.from,v:0,next:0,left:7,rear:9.5,beat:0,roll:0,met:!1},zt={shake:9,said:!1,tickle:!1},Be={q:null,a:0,t:-1,got:0},te={cut:!1,done:!1},Xt.t=9,on.visible=!1,Tn=0,r.fly=null,o.wool(!1);for(let K of je)K.t=9;r.place===3?ft.uHeave.value.set(0,0,0,0):Ru(0)},solids(K){if(Z)for(let ge of Z.crew)K(li(ge.run)+Z.q.lane*Qn(ge.run)+ge.o,a(ge.run),.8,ge.y,ge.y+1.62,ze,ge);for(let ge of Se)ge.q&&K(ge.g.position.x,ge.g.position.z,ge.wom?.95:.72,ge.y,ge.y+(ge.wom?1.5:3.3),Qe,ge,!0);if(Tt.visible){let{x:ge,z:ie}=Tt.position,$e=Tt.rotation.y;K(ge,ie,1.35,0,3.4,null,null,!0),K(ge+hn($e)*2.6,ie+Vi($e)*2.6,1.15,0,2.6,null,null,!0)}},shift(K){for(let ge of je)ge.z+=K;Xt.z+=K},five:0,get holding(){return!!pn&&pn.held&&!pn.how},get tied(){return ps()||!!Be.q&&it(Be.q)&&yn(Be.q.at-r.run)<9},speed(K){if(ps())return 0;let ge=ie=>{let $e=ie-r.run;$e>-2&&(K=Is(K,Er($e*1.5,$e<.12?0:.8)))};if(Be.q&&it(Be.q)&&ge(yn(Be.a)<.12||Be.q.at-r.run<6?Be.q.at:Be.q.at-9),Z&&V(Z.q)&&pt.lane&&g()){let ie=Z.q.at-r.run;!Z.how&&!p.has(Z.q)&&ie<60?ge(Z.q.at-17):Z.how==="leap"&&ie<20&&ie>-14?K=Is(K,7.2):Z.how==="shoo"&&ie>4&&Z.crew.some($e=>$e.o<5)&&(K=Is(K,1.5))}return K},edge(K,ge,ie){if(ie(So,4,r.tall?4:4.8),ie(Rs,8,3.3),ge===pt.lane&&(ie(Ea,7,5.4),ie(Dt.run,4,5)),pt.lane===1&&ie(is.at,8,3.8),pt.lane===-1)for(let $e of ll)ge<0&&ie($e.at,5,4.4);return K},inner(K,ge){let ie=Qn(ge);return pt.lane&&K===-pt.lane&&ie>.8?Gr(ie-7,1.4,8.8):8.8},drift(K){return Be.q&&it(Be.q)&&Be.q.at-r.run<24?0:r.run>Rs-20&&r.run<Rs+10?Gr(K,-2.6,2.6):K},wander(K){return K*.8},gaze(K){let ge=Z&&Z.how==="leap"&&Z.q.at+12>r.run||q()&&pt.lane===1&&!r.back&&r.run>is.at-75&&r.run<is.at-6;return ue+=((ge?1:0)-ue)*Co(2,K),ue},headroom(){let K=(ge,ie,$e)=>ge-r.run<ie&&ge-r.run>-$e;return K(Rs,24,10)||K(So,14,3)||pt.lane&&(K(is.at,20,12)&&is.lane===pt.lane||nc.some(ge=>ge.lane===pt.lane&&K(ge.at,44,14)))?0:1},low(){return Na((r.run-Rs+12)/8)*Na((Rs+24-r.run)/8)},busy(K,ge){return yn(K-Rs)<16||[is,...nc,...l1].some(ie=>ie.lane===ge&&K>ie.at-46&&K<ie.at+18)||Oe.some(ie=>(ie.lane||0)===ge&&K>ie.at-24&&K<ie.at+8)},tight(K,ge){return yn(K-Rs)<11||yn(K-So)<3||[is,...ll].some(ie=>ie.lane===ge&&yn(K-ie.at)<11)||nc.some(ie=>ie.lane===ge&&K>ie.at-18&&K<ie.at+17)},camera(K,ge){if(!ps()&&!(Ls.on&&Be.done&&Be.q.at-r.run>-3))return Ls.on=!1,!1;Ls.on=!0;let ie=r.fly||{y:0,z:0},$e=J(Be.q),de=a(Be.q.at);return K.set($e+18.5,5.4+.62*ie.y,de+15.5+.35*ie.z),ge.set($e-1.5,2.6+.8*ie.y,de-1+.7*ie.z),!0},showAll(K){for(let ge of x.children)ge.visible=K;for(let ge of M)ge.frustumCulled=!K;if(K){x.visible=!0;for(let ge of[...bt,...Ue,Rt,Ke,lt])ge.count=1}},test:{roos:Se,get twins(){return ne},set twins(K){ne=K},get leaps(){return Oe},set leaps(K){Oe=K},get mob(){return Z},get huge(){return zt},get wheel(){return Be},get blow(){return pn},get shorn(){return te},get air(){return Tn}}}}var si=gn*2+zr,xc=[{at:$l,side:-1},{at:$l+gn,side:1}],_l=[{at:er,sharks:1},{at:er+gn,sharks:2}],Fp=[{at:$o},{at:$o+gn}],vc=n=>n.place===3?cl.filter(e=>!e.lane||e.lane===pt.lane):Fp,_c=n=>n.place?[]:_l,Sf=1.7,F2=1,HT=8.5,VT=5,{min:Io,max:Ki,abs:$i,sin:bn,cos:Ua,exp:K1,atan2:WT,asin:qT,floor:Mf,PI:_s,random:Tr,sign:GT}=Math,bs=(n,e,t)=>n<e?e:n>t?t:n,Oa=(n,e,t)=>n+(e-n)*t,ra=(n,e)=>1-K1(-n*e),xr=n=>(n=bs(n,0,1),n*n*(3-2*n)),Wi=(n=0,e=0,t=0)=>new me(n,e,t),z2=[[xc[0],{...xc[0],at:$l-gn}],[_l[0],{..._l[0],at:er-gn}]],B2=(n,e,t)=>n<e&&n>-t,yc=()=>ft.uMist.value?rl+12:ft.uAloft.value?345:290;function H2({scene:n,M:e,geo:t,bigShadow:i,greenShadow:s,wildShadow:r,farmShadow:o,blob:l,G:a,ptr:h,camera:y,act:g}){let p=(Q,be,Fe)=>{let tt=new mt(t[Q]||(t[Q]=Wt(e[Q])),be);return tt.name=Q,tt.frustumCulled=!1,Fe.add(tt),tt},x=(Q,be=1,Fe=il,tt=i,ke=2)=>{let lt=Fe[Q]*be,Be=new Yi(lt*2,lt*2,6,6),Zt=Object.keys(Fe).indexOf(Q),jt=Be.attributes.uv;Be.rotateX(-_s/2);for(let un=0;un<jt.count;un++)jt.setXY(un,(Zt%4+jt.getX(un))/4,(ke-1-Mf(Zt/4)+jt.getY(un))/ke);let it=new mt(Be,yi(tt,.66));return it.position.y=.06,it.renderOrder=-4,it.frustumCulled=!1,n.add(it),it},_=(Q,be)=>a.back?Q.findLast(Fe=>Fe.at<a.run+be):Q.find(Fe=>a.run<Fe.at+be),T=Q=>$i(Q.at-a.run)<yc(),f=()=>a.river?Fi:0,m=()=>a.f>0&&!(a.turn>0)&&!a.sky,w=()=>si-(a.sky?a.sky.stop:8.5),E=()=>a.sky?a.sky.chest:1,M=()=>a.sky?3.8:2.5,A=new Set,S=Q=>vn(a.s+Q-a.run),d=Q=>-(a.s+Q-a.run),b=Q=>Q.lane&&pt.on?Xl(Q.at,Q.lane):S(Q.at),N=()=>a.place===3?Dt:Gt,R=vt({lump:.5,freq:.2,round:!0}),C=vt({lump:.4,freq:.6,round:!0}),O=(Q,be,Fe,tt,ke,lt,Be)=>{let Zt=new Ct,jt=new Ct,it=[Wi(),Wi(),Wi(),Wi()];n.add(Zt),p(Q,R,Zt),p(be,vt({lump:.5,freq:.2,round:!0,neck:it}),Zt),jt.rotation.order="YXZ",jt.scale.setScalar(lt),Zt.add(jt),p(Fe,C,jt);let un=p(tt,C,jt),De=p("hatBush",C,jt);return un.position.set(...ke),De.visible=!1,{root:Zt,head:jt,jaw:un,snack:De,bend:it,shades:Be}},D=x("snapPot",1,Fh,s,4),I=[O("dinoBody","dinoNeck","dinoHead","dinoJaw",[0,-.08,0],1,[x("dinoLeft"),x("dinoRight")]),O("snapPot","snapStalk","snapHead","snapJaw",[0,-.04,-.1],1.18,[D,D])],z=new Yi(1,1);z.rotateX(-_s/2);let G=new mt(z,yi(l,.85));G.renderOrder=-3,G.frustumCulled=!1,n.add(G);let B=Wi(),j=Wi(),H=Wi(),k=Wi(),J=Wi(),V=null,q=vt({lump:.45,freq:.3,round:!0,stiff:!0}),X=[["signDino",il,i,2],["signBee",Fh,s,4],["signCroc",ql,r,4]].map(([Q,be,Fe,tt])=>{let ke=p(Q,q,n);return ke.geometry.boundingSphere.radius+=18,[ke,x(Q,1,be,Fe,tt)]}),ce=()=>X.forEach((Q,be)=>{let Fe=be===a.place&&$i(dr-a.run)<yc();for(let tt of Q)tt.visible=Fe,Fe&&(tt.position.x=S(dr),tt.position.z=d(dr),tt===Q[1]&&(tt.position.y=.06+f()))});function fe(Q,be){if(a.place>1){for(let _e of I){_e.root.visible=!1;for(let Lt of _e.shades)Lt.visible=!1}G.visible=!1,V=null;return}let Fe=a.place===1,tt=I[a.place],ke=tt.root,lt=tt.head,{jaw:Be,snack:Zt,bend:jt}=tt,it=I[1-a.place];it.root.visible=!1;for(let _e of it.shades)_e.visible=!1;let un=a.mode==="title",De=un?z2[0].find(_e=>B2(_e.at-a.run,80,yc())):_(xc,34);ke.visible=!!De&&T(De);let Qt=!un&&!a.tall&&m()&&!(De&&A.has(De));if(tt.shades.forEach((_e,Lt)=>{_e.visible=ke.visible&&(Fe||(De.side<0?Lt===0:Lt===1))}),G.visible=ke.visible,!ke.visible){V=null;return}let on=De.side,Xt=S(De.at)+on*10.6,pn=d(De.at+2.6),Tn=S(De.at);(!V||V.d!==De)&&(V={d:De,t:99,how:null,lock:null},B.set(Tn+on*6.5,7.2,d(De.at-1)),Zt.visible=!1),ke.position.set(Xt,Fe?0:.06*bn(be*1.7),pn),ke.rotation.y=Pv[on>0?0:1],tt.shades.forEach(_e=>{_e.position.x=Xt,_e.position.z=pn});let ri=(De.at+1.3-a.run)/Ki(a.speed,4);g.mateHead(J);let pi=3,Ti=Fe?.16+.14*Ki(0,bn(be*2.2)):.08+.05*bn(be*2),ts=Fe?.1*bn(be*1.6):0;if(j.set(Tn+on*(6.2+.7*bn(be*.9)),7.1+.35*bn(be*1.3),d(De.at-1)),H.copy(J),!un&&a.bot.up&&ri<.45&&ri>-.5&&!V.high&&(V.high=!0,g.five(on),g.treat(B,3),g.party(1.2),g.count("high5")),!un&&a.tall){let _e=xr((26-(De.at-a.run))/14)*xr((a.run-De.at+24)/6+1);ri<2.6&&!V.said&&(V.said=!0,(Fe?yl:gf)()),H.set(S(a.run+3)+a.o,4,d(a.run+3));let Lt=on*(S(a.run)+a.o-Tn),Kt=xr((Lt-.4)/4);j.lerp(k.set(Tn+on*Ki(5.6,Lt+5.6),4.9+.25*bn(be*5)+2.4*Kt,d(De.at-1)),_e),pi=4.5,Ti+=.3*_e*$i(bn(be*6)),ts=.12*_e*bn(be*7)}else if(!Qt&&!V.how)V.lock=null,V.said=!1,!un&&$i(De.at-a.run)<30&&(Ti+=.12*Ki(0,bn(be*5)),ts+=.1*bn(be*3));else if(!V.how){let _e=Lt=>on*bs(on*Lt,0,4.5);if(ri<2.7&&ri>.72)V.said||(V.said=!0,(Fe?yl:gf)()),j.set(Tn+_e(a.o)+on*.5,5.3+.2*bn(be*6),d(De.at-.6)),pi=4.5,Ti=.35+.15*bn(be*7);else if(ri<=.72){V.lock===null&&(V.lock=_e(a.o+a.vo*.12),V.rear=0),V.rear+=Q,Ti=.85;let Lt=$i(a.o-V.lock),Kt=Fe&&a.hat?Lt<2.9?"hat":"miss":Lt<1.3?"hit":Lt<2.9&&a.hat?"hat":"miss";ri>.42?(j.set(Tn+V.lock+on*.8,6.4,d(De.at-.2)),pi=9):(pi=13,ri>.14||Kt==="miss"?j.set(Tn+V.lock,Kt==="miss"?1.9:4.6,d(De.at)-.5):(j.copy(J),j.x+=on*.5,j.y+=Kt==="hat"?1.75:2,j.z-=.7),H.set(j.x,j.y-3,j.z+1.2)),Kt==="hat"&&ri<.26&&B.lerp(k.copy(J).add(u[a.place]),xr(1-ri/.26)),ri<.09&&Kt==="hat"&&(Ti=.1),ri<=0&&se(De,Kt)}}if(V.how){V.t+=Q;let _e=V.t;if(V.how==="hat"&&_e<2.3){j.set(Tn+on*Oa(1.5,3.2,xr(_e)),Oa(4.2,5.4,xr(_e*1.4)),d(Io(De.at+5.5,a.run+1.5+_e*1.6))),pi=6,H.copy(y.position),Ti=_e<.35?.1:.25+.25*bn(_e*20),ts=.12*bn(_e*10);let Lt=_e<1.6?1-Mf(Ki(0,_e-.4)/.32)*.16:Ki(0,1-(_e-1.6)*5);Zt.visible=Lt>.02,Zt.scale.setScalar(Ki(Lt,.01));let Kt=-1.15+.2*bn(_e*20),dn=.8*Lt;Zt.position.set(0,-.2-dn*Ua(Kt),-1.75-.35*Lt-dn*bn(Kt)),Zt.rotation.set(Kt,0,0)}else if(V.how==="fed"&&_e<3.6){let Lt=_e-V.wait;j.set(Tn+on*4.2,5.1+(Lt>0?.25*bn(Lt*9):0),d(De.at+.4)),pi=7,H.copy(Lt<0&&Bt?Bt.p:J),Ti=Lt<0?.95:Lt<.18?.06:Lt<2?.22+.24*bn(Lt*20):.16,ts=Lt>2?.22*bn(Lt*10):.06*bn(Lt*10),Lt>=0&&!V.ate&&(V.ate=!0,g.treat(B,3),g.party(1.2));let Kt=Lt<0?0:1-Mf(Ki(0,Lt-.25)/.36)*.24;Zt.visible=Kt>.05,Zt.scale.setScalar(Ki(Kt,.01)*1.05),Zt.position.set(0,-.14,-1.42),Zt.rotation.set(.1,0,.1*bn(Lt*20))}else V.how==="miss"&&_e<1.2?(j.set(Tn+V.lock+on*.4*xr(_e*2),_e<.45?1.8:3.4,d(De.at)-.5),pi=8,H.set(j.x,_e<.45?-1.5:1.5,j.z+2),ts=_e>.45?.5*bn(_e*24):0,Ti=.05+(_e>.45?.2:0)):V.how==="hit"&&_e<1.2?(j.set(Tn+on*3,5.6,d(De.at+2)),pi=7,Ti=.2+.2*$i(bn(_e*14))):Zt.visible=!1}if(B.lerp(j,ra(pi,Q)),B.y=Ki(B.y,.7),!un&&a.tall&&$i(B.z-d(a.run))<6.5){let _e=S(a.run)+a.o+on*5.2;on*(B.x-_e)<0&&(B.x=_e)}ke.updateMatrixWorld(),k.copy(B),ke.worldToLocal(k),lt.position.copy(k);let zs=k.x,ps=k.y,Ls=k.z;k.copy(H),ke.worldToLocal(k),k.x-=zs,k.y-=ps,k.z-=Ls,k.normalize();let K=bs(WT(-k.x,-k.z),-1.5,1.5)*.8,ge=bs(qT(bs(k.y,-1,1)),-1.2,.4),ie=ra(10,Q);lt.rotation.y+=(K+ts-lt.rotation.y)*ie,lt.rotation.x+=(ge-lt.rotation.x)*ie,lt.rotation.z=ts*.6,Be.rotation.x+=(-Ti-Be.rotation.x)*ra(22,Q),jt[0].set(0,Fe?2.7:3.55,Fe?0:.1),jt[3].set(zs,ps,Ls);let $e=lt.rotation.y,de=lt.rotation.x;jt[2].set(zs+bn($e)*2.2*Ua(de),ps+Ki(.5,-bn(de)*2.4+.5),Ls+Ua($e)*2.2*Ua(de)),Fe?jt[1].set(zs*.05+.35*bn(be*1.3),7.2,Ls*.05):jt[1].set(zs*.12,Ki(6.6,Oa(6.6,ps+.6,.35)),-2.9);let dt=B.y/$n[1]*.6,ht=bs(3.8-B.y*.2,1.8,3.6);G.position.set(B.x-$n[0]*dt,.07,B.z-$n[2]*dt),G.scale.set(ht,1,ht)}let u=[Wi(0,1.75,-.7),Wi(0,1.75,-.7)];function se(Q,be){A.add(Q),V.how=be,V.t=0,Mp(),be==="hat"?(I[a.place].snack.geometry=t[a.hat],a.hat=null,a.lost=!0,a.shock=2,g.slow(2.6,1.9),Ep(),g.count("hat")):be==="hit"?(g.hop(5),a.shock=1.2,g.slow(6,.7),g.spill(),g.count("hit")):(g.puffs(k.set(S(Q.at)+V.lock,.3,d(Q.at)),9),Cs(),g.count("miss"))}let qe=-3.4,Ke=vt({lump:.6,freq:.5,round:!0}),je=vt({lump:.5,freq:.35,round:!0}),Et=[0,1].map(()=>{let Q=new Ct;p("shark",je,Q),n.add(Q);let be=p("foam",Ke,n);return Q.rotation.order="YXZ",{g:Q,f:be,o:4,dir:1,y:qe,vy:0,v:0,turn:-_s/2,pitch:0,froth:0,duck:null,duckT:0}}),Pt=2.25,bt=1.75,Rt=.02,Xe=-.16,we=null,Ce=new Set;function ot(Q,be){if(a.place){for(let it of Et)it.g.visible&&(it.g.visible=it.f.visible=!1,it.y=qe,it.vy=it.froth=it.pitch=0,it.duck=null);return!1}let Fe=Ki(0,f()-.075),tt=a.mode==="title",ke=tt?z2[1].find(it=>B2(it.at-a.run,100,170)):_(_l,26),lt=_l.indexOf(ke),Be=ke&&$i(ke.at-a.run)<100,Zt=ke&&A.has(ke)?ke.side||1:0,jt=!1;if(Et.forEach((it,un)=>{if(it.g.visible=!!Be&&un<ke.sharks,it.f.visible=it.g.visible,!it.g.visible){it.y=qe,it.vy=it.froth=it.pitch=0,it.duck=null;return}let De=ke.sharks>1?un?1.7:-5.6:-5.2,Qt=ke.sharks>1?un?5.6:-1.7:5.2,on=(ke.at-a.run)*a.f,Xt=we&&we.k===it,pn=Oa(De,Qt,.5+.5*bn(be*.8+un*2.2)),Tn=3.4;on<-3&&(pn=bs(pn,De,Qt)),Zt?(pn=Zt*(ke.sharks>1&&Zt>0==(un===0)?5.2:7.9),Tn=7.5):!tt&&on<40&&on>-1&&(a.mode==="collect"?pn=a.plan.cut===lt&&un===0?bs(a.o,De,Qt):ke.sharks>1?un?Qt:De:a.dodge>0?De+1:Qt-1:(pn=bs(a.o,De,Qt),Tn=ke.sharks>1?2:2.4));let ri=bs((pn-it.o)*3,-Tn,Tn);it.v+=(ri-it.v)*ra(5,Q),Xt||(it.o+=it.v*Q),$i(it.v)>.7&&(it.dir=GT(it.v)),!tt&&!it.duck&&!(Zt&&$i(it.o-a.o)>2.7)&&on>-2&&(on<9||(on-2.6)/Ki(a.speed,4)<1.15)?(it.duck=ke,it.duckT=0):it.duck&&(it.duck!==ke||on<-12||Zt&&$i(it.o-a.o)>3.2)&&(it.duck=null);let pi=ke.at,Ti=0,ts=it.y;if(Xt){let ie=we.t;Ti=xr((ie-.12)/.6)*(1-xr((ie-1.6)/.55)),it.y=Oa(qe,Xe+.05*bn(ie*21),Ti),it.vy=0,pi=a.run+Rt,it.dir=1,it.turn=-_s/2,it.v=0,it.o=a.o-.2+.45*Ti*bn(ie*10.5)}else{let ie=it.duckT;it.duck&&(it.duckT+=Q);let $e=it.duck?ie<.18?-.6:qe:Zt?-1+.8*$i(bn(be*5+un*1.4)):-1.45+.65*bn(be*3.2+un*2.6);it.vy+=(($e-it.y)*42-13*it.vy)*Q,it.y+=it.vy*Q}let zs=-2.75,ps=S(pi)+it.o;(ts-zs)*(it.y-zs)<0&&g.drops(k.set(ps,.2,d(pi)),9,2.4),it.pitch+=(bs((it.y-ts)/Ki(Q,.001)*.1,-.55,.4)+Ti*(.07+.045*bn(we?we.t*10.5+1.2:0))-it.pitch)*ra(9,Q);let Ls=it.dir>0?-_s/2:_s/2;it.turn+=bs((Ls-it.turn)*6,-4.5,4.5)*Q,it.g.position.set(ps,it.y+Fe,d(pi)),it.g.rotation.set(it.pitch,it.turn+(Xt?0:.12*bn(be*7+un)),Xt?0:.08*bn(be*3.1));let K=Xt?Ti>.1?1:0:it.duck?it.duckT<.3?1.15:on>4.5?.55:0:1;it.froth+=(K-it.froth)*ra(Xt?7:9,Q);let ge=it.froth;if(it.f.visible=ge>.02,it.f.position.set(ps,.06+Fe,d(pi)),it.f.rotation.y=it.turn,it.f.scale.set(ge*(1+.08*bn(be*9)),ge*(1+.25*bn(be*7+un)),ge*(1+.05*bn(be*8+1))),it.drip=(it.drip||0)-Q,it.drip<0&&it.y>-2.2&&(it.drip=.07,g.drops(k.set(ps+(Tr()-.5)*1.4,.15,d(pi)+(Tr()-.5)*.5),1,1.6,!0)),!tt&&!we&&!Ce.has(lt)&&m()&&a.run>=ke.at-.25&&un===ke.sharks-1){Ce.add(lt);let ie=!Zt&&a.run<ke.at+3&&Et.slice(0,ke.sharks).find($e=>$i($e.o-a.o)<1.65);ie&&!a.tall&&!a.whole?(we={k:ie,t:0},Tp(),g.slow(1.3,2.4),a.shock=2.6,g.count("cut")):g.count("swim")}}),ke&&$i(ke.at-a.run)<10&&(jt=!0),we){let it=we.t;we.t+=Q;let un=we.t;for(let De of[.65,1.1,1.55])it<De&&un>=De&&Tp();it<.7&&un>=.7&&g.spill(),it<Pt&&un>=Pt&&hc(),a.gap=un<Pt?bt*xr((un-.02)/.3)+.03*bn(un*40):bt*(1-xr((un-Pt)/.16))-.14*bn(bs((un-Pt-.16)/.3,0,1)*_s),it<Pt+.16&&un>=Pt+.16&&(g.hop(3.6),g.drops(k.set(S(a.run)+a.o,.3,d(a.run)),14,4)),un>Pt+.6&&(we=null,a.gap=0)}return jt&&!a.sky&&!a.river}let Ne=new Ct;n.add(Ne);let Re=vt({lump:.45,freq:.4,round:!0}),Ue=["stall","stallFar"].map(Q=>{let be=p(Q,Re,Ne);return be.scale.setScalar(F2),be});for(let Q of ac)t[Q+"Far"]=Wt(e[Q+"Far"]);let rt=x("stall",F2),ne=1.382,Ot=-.16,qt=new WeakMap,nn=["hatBush","hatCow"],Ye=(Q,be)=>{if(qt.has(Q))return qt.get(Q);let Fe=Q.attributes.position,tt=Ua(Ot),ke=bn(Ot),lt=9,Be=-9,Zt=0;for(let it of new Set(Q.index.array)){let un=Fe.getX(it),De=Fe.getY(it),Qt=Fe.getZ(it);if(Be=Ki(Be,De),Zt=Ki(Zt,$i(un),$i(Qt)),!(be&&Math.hypot(un,Qt)<.62))for(let on of[_s-.2,_s,_s+.2])lt=Io(lt,De*tt-(Qt*Ua(on)-un*bn(on))*ke)}let jt={low:lt,wide:Zt,mid:(lt+Be)/2,up:bs(.98-(Be-lt),.05,.3)};return qt.set(Q,jt),jt},He=new WeakMap,Ee=Q=>{let be=t[Q];if(Q!=="hatPirate")return be;if(He.has(be))return He.get(be);let Fe=be.attributes.position,tt=be.attributes.col,ke=be.index.array,lt=jt=>Fe.getY(jt)<.53&&tt.getX(jt)<.32&&tt.getY(jt)<.32,Be=[];for(let jt=0;jt<ke.length;jt+=3)lt(ke[jt])&&lt(ke[jt+1])&&lt(ke[jt+2])||Be.push(ke[jt],ke[jt+1],ke[jt+2]);let Zt=be.clone();return Zt.setIndex(Be),He.set(be,Zt),Zt},c=ac.slice(0,3).map((Q,be)=>{let Fe=p(Q,C,Ne);Fe.renderOrder=2;let tt=new mt(z,yi(l,.62));return tt.renderOrder=1,tt.frustumCulled=!1,Ne.add(tt),{n:Q,m:Fe,dark:tt,up:0,x:(be-1)*1.42}}),U=null,P=null,L=()=>{let Q=c.map(Fe=>Fe.n),be=ac.filter(Fe=>!Q.includes(Fe)&&Fe!==a.hat);c.forEach(Fe=>{Fe.n=be.splice(Mf(Tr()*be.length),1)[0]})},te=p("hatBush",C,n);te.visible=!1;function ae(Q,be){let Fe=_(vc(a),30);if(Fe!==P&&(P=Fe,Fe&&L()),Ne.visible=rt.visible=a.mode!=="title"&&!!Fe&&T(Fe),!Ne.visible)return;Ne.position.set(b(Fe)+HT,0,d(Fe.at)),rt.position.x=Ne.position.x,rt.position.z=Ne.position.z;let tt=$i(Fe.at-a.run)>60;Ue.forEach((lt,Be)=>{lt.visible=tt===!!Be}),a.stage==="go"&&a.lost&&!U&&m()&&Fe.at+1-a.run<.4&&Fe.at+1-a.run>-3&&(U={q:Fe,t:0,pick:1,done:-1,cost:Io(VT,Mt.coins)},a.stage="shop",document.body.classList.add("shop"),g.price(U.cost));let ke=U&&U.done<0;if(U&&(U.t+=Q),ke&&h.seen){let lt=pe();lt>=0&&(U.pick=lt)}if(c.forEach((lt,Be)=>{let Zt=ke&&U.pick===Be;lt.up+=((Zt?1:0)-lt.up)*ra(12,Q);let jt=Ye(lt.m.geometry=Ee(lt.n),nn.includes(lt.n));lt.low=ne-jt.low,lt.mid=jt.mid;let it=jt.wide*2.5*(1-.35*lt.up);lt.dark.position.set(lt.x+.05,ne+.01,.1),lt.dark.scale.set(it,1,it*.9),lt.dark.visible=lt.m.visible=!(U&&U.done>=0&&U.pick===Be),tt&&(lt.m.geometry=t[lt.n+"Far"]),lt.m.position.set(lt.x,lt.low+lt.up*jt.up*(1+.45*$i(bn(be*5))),.12+lt.up*.4),lt.m.rotation.set(Ot,_s+Oa(.2*bn(be+Be),.55*bn(be*3),lt.up),0)}),U&&U.done>=0){let lt=U.done;U.done+=Q;let Be=bs((U.done-.35)/.7,0,1);g.mateHead(J,!0);let Zt=c[U.pick];Be<1?(te.visible=!0,k.set(Ne.position.x+Zt.x,1.3,Ne.position.z+.12).lerp(J,xr(Be)),k.y+=bn(Be*_s)*2.6,te.position.copy(k),te.rotation.set(0,_s+xr(Be)*_s*5,0)):(te.visible=!1,a.hat||(a.hat=Zt.n,a.lost=!1,g.party(1.4),Mu(6))),U.done>1.9&&(U=null,a.stage="go",document.body.classList.remove("shop"))}}let pe=()=>{let Q=-1,be=.34;return c.forEach((Fe,tt)=>{Fe.m.getWorldPosition(k),k.y+=(Fe.mid||.6)+Gh(k.x,k.z,y.position),k.project(y);let ke=Math.hypot((k.x-h.x)*y.aspect,k.y-h.y);ke<be&&(be=ke,Q=tt)}),Q},re=new Ct,Z=new Ct;n.add(re),re.scale.setScalar(Sf),re.add(Z),Z.position.set(0,1.4,-1);let ue=p("chestBase",vt({lump:.45,freq:.5,round:!0}),re);ue.geometry.computeBoundingBox();let ee=ue.geometry.boundingBox.max.x*Sf,ze=ue.geometry.boundingBox.max.z*Sf;p("chestLid",ue.material,Z);let Y=p("chestBaseFar",ue.material,re),Se=p("chestLidFar",ue.material,Z),Le=Z.children[0],Oe=x("chest",Sf),Qe=["#46a04a","#7dbb3c","#2f8a6b"],nt=[["flowerPink","flowerPurple","flowerBlue"].map(Q=>Wt(e[Q])),Qe.map(Q=>Wt(Br(e.jungleLeaf,"jungle",Q))),[0,1,2].map(()=>Wt(e.lamb)),[0,1,2].map(()=>Wt(e.cog))],_t=9,Ve=9,Ft=nt[0].map(Q=>{let be=new xs(Q,vt({lump:.4,freq:.8,glow:.05}),Ve);return be.frustumCulled=!1,n.add(be),be}),gt=new xs(z,yi(l,.78),Ve*3);gt.renderOrder=-3,gt.frustumCulled=!1,n.add(gt);let at=[-1.35,-1.35,0,-1.48],$t=[e.flowerPink,e.jungleLeaf,null,e.cog].map((Q,be)=>Q&&Array.from({length:9},(Fe,tt)=>{let ke=Ua(at[be]*tt/8),lt=bn(at[be]*tt/8),Be=0;for(let Zt=0;Zt<Q.n;Zt++)Be=Ki(Be,Math.hypot(Q.pos[Zt*3],Q.pos[Zt*3+1])*ke+Q.pos[Zt*3+2]*lt);return Be})),En=Q=>{let be=bs(Q,0,1)*8,Fe=Io(7,Mf(be));return Oa($t[a.place][Fe],$t[a.place][Fe+1],be-Fe)},qn=[],xe=Q=>{let be=E(),Fe=.7*Q.k*be;return Ki(...[[0,0],[Fe,0],[-Fe,0],[0,Fe],[0,-Fe]].map(([tt,ke])=>g.under(si-Q.z*be-ke,S(si)+Q.x*be+tt)))/be},We=(Q,be)=>{if(a.place!==2)return 0;let Fe=E();Q*=Fe,be*=Fe;let tt=Ki($i(Q)/5.4,be/2.9),ke=1-xr((tt-.82)/.26);return(J1*ke-(a.river?.26*(1-ke):0))/Fe},Me=9,Ae={t:0,lid:0,vl:0,hopT:9},xt=new Jn,ut=new oi,et=new Ms,Tt=Wi();function an(Q,be){for(let Fe=0;Fe<Q;Fe++)qn.push({yaw:_s+(Tr()-.5)*2.4,x:(Tr()-.5)*2.6,y:2.4+a.high/E(),z:(Tr()-.5)*1.2,vx:(Tr()-.5)*8,vy:be+Tr()*4.5,vz:(Tr()-.35)*6,r:Tr()*6,w:(Tr()-.5)*9,k:(.55+Tr()*.45)*(a.place===2?1.5:1),t:0});for(;qn.length>Ve*3;)qn.shift()}function St(Q,be){let Fe=a.mode!=="title"&&si-a.run<yc();re.visible=Oe.visible=Fe;for(let De of[...Ft,gt])De.visible=Fe&&qn.length>0;if(!Fe)return;Y.visible=Se.visible=si-a.run>70,ue.visible=Le.visible=!Y.visible,a.stage==="gone"&&g.travel();let tt=S(si),ke=d(si);Ae.t+=Q,Ae.hopT+=Q,Me+=Q,a.chestT=Ae.t;let lt=a.place===2,Be=E(),Zt=M();re.scale.setScalar(Sf*Be),a.stage==="go"&&a.run>=w()-.4&&(a.stage="chest",Ae.t=0,document.body.classList.add("chest"),Ia());let jt=0,it=0,un=0;if(a.stage==="chest"){let De=Ae.t%1.5;it=De<.5?.45*bn(De/.5*_s):0,un=De<.5?.05*bn(De*38):0,jt=De<.5?.12*bn(De/.5*_s):0}if(a.stage==="open"&&(jt=1.95,Ae.t>(lt?3.3:Ae.show||1.5)&&(a.stage="end",Ae.t=0,document.body.classList.remove("chest"),document.body.classList.add("end"),g.ended())),a.stage==="end"&&(jt=1.95),a.stage==="leap"&&(jt=Ae.t>Zt+.05?0:1.95,Ae.t>Zt*.6&&!Ae.stuck&&(Ae.stuck=!0,hc(),g.party(.9)),Ae.t>Zt+.05&&!Ae.shut&&(Ae.shut=!0,Ae.hopT=0,Cs(),Ia(),an(lt?3:12,5)),Ae.t>Zt+1.4)){a.stage="gone";return}Ae.hopT<.45&&(it=.7*bn(Ae.hopT/.45*_s),un=.07*bn(Ae.hopT*40)),Ae.vl+=((jt-Ae.lid)*160-Ae.vl*13)*Q,Ae.lid=Ki(0,Ae.lid+Ae.vl*Q),Z.rotation.x=-Ae.lid,re.position.set(tt,it*Be+a.high,ke),re.rotation.z=un,Oe.position.set(tt,.06+a.high,ke),Oe.scale.setScalar((lt?.62:1)*Be),qn.forEach(De=>{De.t+=Q,De.bed=lt?0:xe(De);let Qt=De.low=lt?We(De.x,De.z):De.bed+En(1)*De.k;De.y<Qt&&!De.vy&&(De.y=Qt),lt&&De.y<=Qt+.01&&De.vy<=0&&Tr()<Q*.55&&(De.vy=3.4,De.turn=(Tr()-.5)*2),De.turn&&(De.yaw+=De.turn*Q*2,De.y<=Qt&&(De.turn=0)),(De.y>Qt||De.vy>0)&&(De.vy-=12*Q,De.x+=De.vx*Q,De.y+=De.vy*Q,De.z+=De.vz*Q,De.r+=De.w*Q,De.y<Qt&&(De.y=Qt,De.vy=De.vy<-3?-De.vy*.35:0,De.vx*=.5,De.vz*=.5,De.vy||(De.vx=De.vz=0)))}),qn.forEach((De,Qt)=>{if(De.vy>0)return;let on=.8*De.k,Xt=ra(7,Q);for(let ri=0;ri<Qt;ri++){let pi=qn[ri];if(pi.vy>0)continue;let Ti=De.x-pi.x,ts=De.z-pi.z,zs=on+.8*pi.k,ps=Math.hypot(Ti,ts)||.01;if(ps>=zs)continue;let Ls=(zs-ps)/ps*.5*Xt;Ti=(Ti||.01)*Ls,ts*=Ls,De.x+=Ti,De.z+=ts,pi.x-=Ti,pi.z-=ts}let pn=ee+on-$i(De.x),Tn=ze+on-$i(De.z);if(pn>0&&Tn>0&&(pn<Tn?De.x+=(De.x<0?-pn:pn)*Xt*1.6:De.z+=(De.z<0?-Tn:Tn)*Xt*1.6),lt&&!a.sky&&a.stage!=="leap"){let ri=De.x-a.o,pi=De.z-(si-a.run),Ti=1.3+on-$i(ri),ts=3+on-$i(pi);Ti>0&&ts>0&&(De.x+=(ri<0?-Ti:Ti)*Xt*1.6)}}),Ft.forEach((De,Qt)=>{for(let on=0;on<Ve;on++){let Xt=qn[on*3+Qt];if(!Xt)xt.makeScale(0,0,0);else{let ri=lt?Xt.landed=Xt.landed||Xt.y<We(Xt.x,Xt.z)+.02:Xt.vy<=0&&Xt.y<Xt.low+.9*Xt.k?1:0;Xt.flat=(Xt.flat||0)+(ri-(Xt.flat||0))*ra(8,Q),xt.compose(k.set(tt+Xt.x*Be,(lt?Xt.y:Ki(Xt.y,Xt.bed+En(Xt.flat)*Xt.k))*Be,ke+Xt.z*Be),lt?ut.setFromEuler(et.set(bn(Xt.r)*.9*(1-Xt.flat),Xt.yaw,Ua(Xt.r)*.9*(1-Xt.flat))):ut.setFromEuler(et.set(at[a.place]*Xt.flat,0,Xt.r)),Tt.setScalar(Xt.k*Be*Io(1,Xt.t*6)))}De.setMatrixAt(on,xt);let pn=Xt&&!lt?bs(1-(k.y/Be-Xt.bed-.3)/3,0,1):0,Tn=pn*Be*(Xt?Xt.k*(2.4+1.9*pn):0);xt.makeScale(Tn,1,Tn),pn&&xt.setPosition(tt+(Xt.x-.14*Xt.k)*Be,Xt.bed*Be+.03,ke+(Xt.z+.06)*Be),gt.setMatrixAt(on*3+Qt,xt)}De.instanceMatrix.needsUpdate=!0}),gt.instanceMatrix.needsUpdate=!0}let rn=[[Wi(4.4,8.4,24),Wi(0,3.5,-4)],[Wi(7.4,7,8.5),Wi(3.9,5.7,-18)],[Wi(7.6,8.4,30),Wi(-.6,4.3,-2)]],fn=[[Wi(50,26,58),Wi(-4,10,19)],[Wi(54,27,66),Wi(-4,8.5,21)],[Wi(52,25,72),Wi(-3,19,9)]],wn={on:!1,p:Wi(),l:Wi()},Un=0,ln=L2({scene:n,M:e,blob:l,G:a,act:g,X:S,Z:d,seen:yc,camera:y,next:_,onward:m,met:A}),Gt=k2({scene:n,M:e,blob:l,sheet:r,geo:t,G:a,act:g,X:S,Z:d,seen:yc,camera:y,next:_,onward:m,met:A}),Dt=O2({scene:n,M:e,blob:l,sheet:o,geo:t,G:a,act:g,X:S,Z:d,seen:yc,camera:y,onward:m,met:A}),Dn={snag:p("snag",C,n),fish:p("fish",C,n),flower:p("flowerPink",C,n)},xn=3.2;for(let Q in Dn)Dn[Q].visible=!1;let Bt=null,F=0,le=null,Te=Wi(),Ie=Wi(),Pe=()=>{if(a.place>1||!m()||a.stage!=="go"||a.mode!=="collect"||a.tall||we||Bt)return null;let Q=Ki(a.speed,4),be=V&&!V.how&&!A.has(V.d)&&I[a.place].root.visible?V.d:null,Fe=be?(be.at+1.3-a.run)/Q:9;if(Fe<xn&&Fe>.1)return{food:"snag",long:Io(.55,Ki(.12,Fe*.7)),who:be};if(a.place){let lt=ln.hungry(xn);return lt?{food:"flower",long:.5,who:lt}:null}let tt=_l.find(lt=>a.run<lt.at),ke=tt?(tt.at-a.run)/Q:9;return tt&&!A.has(tt)&&ke<xn+.4&&ke>.35?{food:"fish",long:.75,who:tt}:null};function At(){if(a.place>1)return N().press();let Q=Pe();return Q?(g.hand(Te),Bt={...Q,t:0,from:Te.clone(),p:Te.clone(),done:!1},A.add(Q.who),vf(),g.count("fed"),Q.food==="snag"?(V.how="fed",V.t=0,V.ate=!1,V.wait=Q.long,I[a.place].snack.geometry=t.snag):Q.food==="flower"?ln.feed(Q.long):Q.who.side=a.o>0?-1:1,!0):!1}function zt(Q,be){let Fe=Pe();F+=((Fe?1:0)-F)*ra(14,Q),a.hold=!!Fe,a.five=a.place>1?N().five:0,a.brace=a.place>1&&N().holding,Fe&&(le=Fe.food);for(let Be in Dn)Dn[Be].visible=!1;if(g.hand(Te),le&&F>.03&&!Bt){let Be=Dn[le];Be.visible=!0,Be.scale.setScalar(.72*F),Be.position.set(Te.x,Te.y+(le==="flower"?.5:le==="fish"?.42:.22)*F+.06*bn(be*9),Te.z),Be.rotation.set(le==="fish"?1.2:0,le==="fish"?0:.3,(le==="fish"?.35:.16)*bn(be*(le==="fish"?24:9)))}if(!Bt)return;let tt=Dn[Bt.food],ke=I[a.place].head;Bt.t+=Q;let lt=Io(1,Bt.t/Bt.long);Bt.food==="snag"?(j.set(0,-.14,-1.42),ke.updateWorldMatrix(!0,!1),ke.localToWorld(j)):Bt.food==="flower"?ln.mouth(j):j.set(S(Bt.who.at)+Bt.who.side*7,.1,d(Bt.who.at)),Bt.done||(Ie.copy(Bt.p),Bt.p.lerpVectors(Bt.from,j,lt),Bt.p.y+=bn(lt*_s)*(Bt.food==="fish"?3:1.5),tt.visible=!0,tt.scale.setScalar(Oa(.72,1.05,lt)),tt.position.copy(Bt.p),tt.rotation.set(Bt.t*9,Bt.food==="fish"?_s/2*-Bt.who.side:0,0)),lt>=1&&!Bt.done&&(Bt.done=!0,Bt.food==="snag"?(Mp(),_f()):Bt.food==="fish"?(gl(),_f(),g.drops(j,16,4),g.treat(k.copy(j).setY(1),3),g.party(1.2)):(_f(),g.treat(j,3),g.party(1.2))),Bt.done&&Bt.food==="flower"&&ln.root.visible&&Bt.t<5?(tt.visible=!0,tt.scale.setScalar(1),tt.position.copy(j),tt.position.y-=.35,tt.rotation.set(.5,0,.3*bn(be*6))):Bt.done&&(Bt=null)}function Nt(Q){if(a.stage==="shop"&&U&&U.done<0&&U.t>.5){if(Q){let Fe=pe();if(Fe<0)return!0;U.pick=Fe}let be=U.cost;return U.done=0,te.geometry=t[c[U.pick].n],g.pay(be,k.set(Ne.position.x,2.4,Ne.position.z)),yf(be),g.price(0),!0}return a.stage==="chest"&&Ae.t>.4?(a.stage="open",Ae.t=0,Ae.vl=6,fc(),Ia(),a.place===3?Ae.show=g.reveal():Qo(),an(a.place===2?_t:Ve*3,6),g.burst(k.set(S(si),2.6*E()+a.high,d(si)),26,6),a.place!==3&&g.party(2),!0):(a.stage==="open"&&(Me=0),a.stage!=="go")}let kt=Array.from({length:40},()=>({})),sn=[],wt=0,On=(Q,be,Fe,tt,ke,lt=null,Be=null,Zt=!1)=>{wt<kt.length&&sn.push(Object.assign(kt[wt++],{x:Q,z:be,r:Fe,low:tt,top:ke,hit:lt,who:Be,tall:Zt}))},Ge=Q=>{Q.vy-=7,g.drops(k.copy(Q.g.position).setY(.2),8,2.6)};function Bn(){if(sn.length=wt=0,a.sky)return sn;if(a.place===1?ln.solids(On):a.place>1&&N().solids(On),a.place<2&&I[a.place].root.visible){let Q=I[a.place].head.getWorldDirection(j);for(let be of a.place?[.5,1.6]:[.2,1.2])On(B.x-Q.x*be,B.z-Q.z*be,a.place?1.15:.75,B.y-Q.y*be-(a.place?1.1+.5*be:.6+.4*be),B.y+1,null,null,!0)}for(let Q of Et)Q.g.visible&&Q.y>-2.6&&On(Q.g.position.x-bn(Q.turn)*-.5,Q.g.position.z+Ua(Q.turn)*.5,.95,-1,Q.y+2.5,Ge,Q);if(re.visible&&a.place!==2)for(let Q of[-1.45,0,1.45])On(S(si)+Q,d(si),1.95,0,2.6,null,null,!0);return sn}return{solid:Bn,whip:Q=>a.place===2?Gt.whip(Q):null,press:Nt,skipShop(){U&&U.done<0&&(U=null,a.stage="go",document.body.classList.remove("shop"),g.price(0))},pick(Q){U&&U.done<0&&(h.seen=!1,U.pick=bs(U.pick+Q,0,2),Ca())},fresh(){Ft.forEach((Q,be)=>{Q.geometry=nt[a.place][be]}),a.high=a.place===2?J1:a.river?f1-.02:0,ln.root.visible=a.place===1,ln.fresh(),Gt.fresh(),Dt.fresh(),A.clear(),Bt=null,F=0,le=null,a.hold=!1;for(let Q in Dn)Dn[Q].visible=!1;V=null,we=null,Ce.clear(),U=P=null,te.visible=I[0].snack.visible=I[1].snack.visible=!1,qn.length=0,Ae={t:0,lid:0,vl:0,hopT:9};for(let Q of Et)Q.o=4,Q.y=qe,Q.v=Q.vy=Q.froth=Q.pitch=0,Q.duck=null;a.gap=0},speed(Q){if(a.stage!=="go")return 0;if(a.f<0)return Q;let be=(Fe,tt=1.5)=>{let ke=Fe-a.run;ke>-3&&(Q=Io(Q,Ki(ke*tt,.8)))};if(a.sky)return a.run>si-150&&be(w()+.2,.55),Q;if(a.place===3&&(Q=Dt.speed(Q)),a.lost)for(let Fe of vc(a))a.run<Fe.at+1.5&&be(Fe.at+1.2);return a.run>si-60&&be(w()+.2),Q},edge(Q,be){let Fe=be??a.run,tt=a.tall&&be===void 0?1:0;if(a.sky)return 8.8;let ke=a.river?Io(6.3,Ta(a.place,Fe,pt.lane,Q)-1.25):8.8,lt=(Be,Zt,jt)=>{let it=$i(Be-Fe)-Zt;it<28&&(ke=Io(ke,Oa(jt,8.8,xr(bs(it/28,0,1)))))};for(let Be of vc(a))Q>0&&lt(Be.at,5+tt,(a.river?4.1:5)-1.7*tt);if(a.place<3&&lt(dr,4+tt,4.7-.7*tt),a.place===3)return Dt.edge(ke,Q,lt),Io(ke,Dt.inner(Q,Fe));if(a.place<2)for(let Be of xc)Be.side===Q&&lt(Be.at,9+3*tt,7.2-2.7*tt);for(let Be of _c(a))lt(Be.at,9,7.2);return ke},drift(Q){if(a.f<0)return Q;if(a.sky)return a.run>si-125?0:a.mode==="collect"?Q*2.2:Q;if(a.run>si-45)return 0;if(a.lost){for(let be of vc(a))if($i(be.at-6-a.run)<16)return 3.3}return a.place===3?Dt.drift(a.mode==="collect"?Dt.wander(Q):Q):a.mode!=="collect"?Q:a.place>1?Gt.drift(Q):(xc.forEach(be=>{be.at-a.run<36&&a.run<be.at+3&&(Q=-be.side*2)}),a.place?ln.drift(Q):(_l.forEach((be,Fe)=>{let tt=be.at-a.run;tt<40&&tt>-4&&(tt>38&&(a.dodge=Et[0].o>0?-1:1),Q=a.plan.cut===Fe?Et[0].o:be.sharks>1?0:3.3*a.dodge)}),Q))},get lookAtStall(){return!!U},get friend(){return a.f>0&&a.place<2&&I[a.place].root.visible&&B.z<d(a.run-6)?B:null},get cutting(){return!!we},get tied(){return a.place===3&&!a.sky&&Dt.tied},coinAt(Q){if(a.place===3||a.sky)return 0;if(a.place>1)return Gt.coinAt(Q);let be=xc.find(tt=>Q>tt.at-30&&Q<tt.at+10);if(be)return-be.side*3.3;if(!a.place)return 0;let Fe=wa.find(tt=>Q>tt.at-26&&Q<tt.at+9);return Fe?Fe.dir*4.4:0},get hungry(){return!!(a.place>1?N().meal():Pe())},feed:At,shift(Q){B.z+=Q,ln.shift(Q),Gt.shift(Q),Dt.shift(Q),Bt&&(Bt.from.z+=Q,Bt.p.z+=Q)},busy(Q,be){return a.sky?!1:a.place===3?Dt.busy(Q,be):(a.place>1?[...jl,...Ql,...Qh]:[...xc,...a.place?Zl:_l]).some(Fe=>Q>Fe.at-42&&Q<Fe.at+14)},lead(Q,be){a.place===3&&Dt.lead(Q,be)},step(Q,be){Un=Q,zt(Q,be),ce(),fe(Q,be),a.place===1&&ln.step(Q,be),a.place===2&&Gt.step(Q,be),a.place===3&&Dt.step(Q,be);let Fe=ot(Q,be);return ae(Q,be),St(Q,be),Fe},leap(){return a.stage==="leap"?bs(Ae.t/M(),0,1):a.stage==="gone"?1:-1},get choosing(){return a.stage==="end"&&Ae.t>.4&&Me>.7},poke(){Me=0},dive(){this.choosing&&(a.stage="leap",Ae.t=0,g.fold(),document.body.classList.remove("end"),document.body.classList.add("chest"),Pa())},camera(Q,be){if(U)return Q.set(b(U.q)+5.9,3.1,d(U.q.at)+7.6),be.set(b(U.q)+6.5,1.95,d(U.q.at)),!0;if(we&&we.t<Pt+.15)return Q.set(S(a.run)+a.o+8.2,4.2,d(a.run)+6.2),be.set(S(a.run)+a.o-.3,1.2,d(a.run)+.2),!0;if(a.sky){if(a.stage==="go")return wn.on=!1;let Fe=S(si),tt=d(si),ke=wn.on?1-K1(-2.6*Un):1,lt=fn[a.stage==="end"?1:a.stage==="leap"?2:0];return wn.on=!0,wn.p.lerp(lt[0],ke),wn.l.lerp(lt[1],ke),Q.set(Fe,0,tt).add(wn.p),be.set(Fe,0,tt).add(wn.l),!0}if(a.place===3&&Dt.camera(Q,be))return!0;if(a.stage!=="go"&&a.stage!=="shop"&&a.place===2){let Fe=S(si),tt=d(si),ke=a.stage==="end"?rn[2]:a.stage==="open"&&Ae.t>.75&&Ae.t<2.85?rn[1]:rn[0],lt=wn.on?1-K1(-3.4*Un):1;return wn.on=!0,wn.p.lerp(ke[0],lt),wn.l.lerp(ke[1],lt),Q.set(Fe,0,tt).add(wn.p),be.set(Fe,0,tt).add(wn.l),!0}if(wn.on=!1,a.stage!=="go"&&a.stage!=="shop"){let Fe=S(si),tt=d(si);return a.stage==="end"?(Q.set(Fe+11.6,6,tt+20.6),be.set(Fe-1.3,1.5,tt+3.4)):(Q.set(Fe+9.6,5,tt+16.2),be.set(Fe-1.2,2.3,tt+3)),!0}return!1},hint(Q){if(a.stage==="chest"&&Ae.t>1){let be=E();return Q.set(S(si)+.4*be,1.2*be+a.high,d(si)+1.6*be),!0}return U&&U.done<0&&U.t>2.5&&!h.seen?(c[U.pick].m.getWorldPosition(Q),Q.y+=.4,!0):!1},showAll(Q){for(let[be]of X)be.frustumCulled=!Q;ln.showAll(Q),Gt.showAll(Q),Dt.showAll(Q),Q&&(ln.root.visible=!0);for(let be of[G,...I.flatMap(Fe=>[Fe.root,Fe.snack,...Fe.shades]),...Et.flatMap(Fe=>[Fe.g,Fe.f]),Ne,rt,te,...Object.values(Dn),re,Oe,...Ft,gt,...X.flat()])be.visible=Q;Q&&qn.push({x:0,y:1,z:0,vx:0,vy:0,vz:0,r:0,w:0,k:1,t:1})},gaze:Q=>a.place===3&&!a.sky?Dt.gaze(Q):0,tight:(Q,be)=>a.place===3&&Dt.tight(Q,be)||a.place<3&&$i(Q-dr)<3,headroom:()=>a.mode==="title"?1:a.place===3?Dt.headroom():dr-a.run<15&&dr-a.run>-3?0:1,low:()=>a.place===3&&a.mode!=="title"&&!a.sky?Dt.low():0,test:{sharks:Et,critters:ln,wild:Gt,flock:Dt,met:A,FOOD:Dn,hp:B,SIP:u,BEASTS:I,get toss(){return Bt},get bite(){return V},get shop(){return U},get chest(){return Ae},petals:qn,hats:c}}}var{sin:qs,cos:XT,max:bc,min:V2,abs:j1,exp:W2,PI:Ef}=Math,ny=(n,e,t)=>n<e?e:n>t?t:n,Qi=(n,e,t)=>n+(e-n)*t,zp=(n,e)=>1-W2(-n*e),YT=n=>(n=ny(n,0,1),n*n*(3-2*n)),Q1=n=>(n=ny(n,0,1)-1,1+2.4*n*n*n+1.4*n*n),Lu=.53,Bp=3.4,ey=.72,bl=-.3,ty=.88,Hp=[0,1.36,2.66],Vp=.78;function q2(n,e,t,i,s){let r=new Ct,o=new Ct,l=[...qo];r.visible=!1,r.add(o);let a=(d,b,N)=>{let R=new mt(d,b);return R.frustumCulled=!1,N.add(R),R},h=d=>{let b=new Ct;return d.add(b),b},y={},g=(d,b,N,R=i)=>{let[C,O]=y[d]||(y[d]=_u(n,e,d,b));return a(C,t.mats[b==="teal"?0:1],N),a(O,R,N),N},p=g("botCab","teal",h(o)),x=g("botNose","teal",h(o)),_=a(n.get("botHips"),i,o),T=g("botHead","teal",h(o),s);T.rotation.order="YXZ";let f=[-1,1].map(d=>{let b=g("botArm","teal",h(o),s),N=h(b);a(y.botFore?y.botFore[0]:(y.botFore=_u(n,e,"botFore","tray"))[0],t.mats[1],N);let R=y.botCuff||(y.botCuff=_u(n,e,"botFore","teal",y.botFore[1]));return a(R[0],t.mats[0],N),a(R[1],s,N),N.position.y=-1.02,{g:b,fore:N,s:d,x:0,z:.2,b:.5}}),m=[-1,1].map((d,b)=>{let N=h(r),R=g(b?"botLegR":"botLegL","tray",h(N)),C=g("botBoot","teal",h(N)),O=[b,b+2].map(D=>({m:a(n.get("wheel"),s,N),from:tp[D],z:D<2?-.6:.6}));return{g:N,tray:R,boot:C,wheels:O,s:d,x:0,z:0}}),w=a(n.get("key"),s,o),E=0,M=0,A=0,S=0;return{root:r,torso:o,head:T,seat:l,key:w,land(d){M=V2(1,d)},step(d,b,{k:N,speed:R,steer:C=0,lean:O=0,up:D=0,party:I=!1,five:z=0,face:G=0,look:B=0,spin:j=0,roll:H=0,still:k=!1}){let J=(Xe,we)=>YT((N-Xe)/(we-Xe)),V=Q1(J(.08,.66)),q=J(.1,.6),X=J(.3,.66),ce=Q1((N-.48)/.34),fe=Q1((N-.7)/.3),u=V2(1,R/9)*J(.8,1),se=Math.floor(E*2);E+=d*(R>.5?.55+.35*u:0);let qe=qs(E*2*Ef)*u,Ke=D>.5&&N>.8?1:0;M*=W2(-5*d),S+=(Ke-S)*zp(12,d);let je=M*XT(M*9)*.16;r.scale.set(Qi(1,ty,V)*(1+je*.4),Qi(1,ty,V)*(1-je),Qi(1,ty,V)*(1+je*.4)),A+=(G-A)*zp(5,d),r.rotation.set(0,A,0),r.position.x=.24*qe*J(.8,1);let Et=k?.05*j1(qs(b*5.2))+(I?.22*j1(qs(b*7)):0):.1*j1(qe),Pt=Qi(Lu,Bp,V);o.position.set(0,Pt+(Et-.16*J(0,.1)*(1-J(.1,.3)))*(N<1?N:1),bl),o.rotation.set((.1*u-.16*S)*J(.7,1),-.16*qe,(-O*1.4-.1*qe+(k?(I?.1:.03)*qs(b*(I?7:2.1)):0))*J(.6,1),"YXZ"),p.position.set(0,-Lu,-bl),x.position.set(0,-Lu,-bl+.95*J(.34,.74)),_.scale.setScalar(bc(.01,X)),T.position.set(0,Qi(.9,1.77,fe),-.34),T.scale.setScalar(bc(.01,fe)),T.rotation.set(-.1*u+.05*qs(b*2.3)+.12*S,ny(B-C*1.2,-1,1),.07*qs(b*1.7)+.1*qe),f.forEach(Xe=>{let we=Xe.s*qe,Ce=.75*we,ot=.3+.12*u,Ne=.75+.35*we;S>.5?(Ce=-.2,ot=2.35+.18*qs(b*17+Xe.s),Ne=.25):z===Xe.s?(Ce=.55,ot=1.75+.1*qs(b*9),Ne=.35):I?(Ce=.2,ot=Xe.s>0?2.45+.35*qs(b*9):1.5+.35*qs(b*7),Ne=Xe.s>0?.35+.3*qs(b*9):.9):k&&(Ce=.08*qs(b*2.1),ot=.28+.05*qs(b*2.1+Xe.s),Ne=.45);let Re=zp(11,d);Xe.x+=(Ce-Xe.x)*Re,Xe.z+=(ot-Xe.z)*Re,Xe.b+=(Ne-Xe.b)*Re,Xe.g.position.set(Xe.s*Qi(.5,1.42,ce),Qi(.9,1.47,ce),Qi(0,-.25,ce)),Xe.g.scale.setScalar(bc(.01,ce)),Xe.g.rotation.set(Xe.x,0,Xe.s*Xe.z*J(.5,.95)),Xe.fore.rotation.set(Xe.b,0,0)}),m.forEach(Xe=>{let we=bc(0,-Xe.s*qe),Ce=bc(0,Xe.s*qe),ot=S*Xe.s,Ne=-.42*we+.16*Ce,Re=.26*we;S>.01&&(Ne=Qi(Ne,.75*ot,S),Re=Qi(Re,.1,S)),k&&I&&(Ne=0,Re=.1*bc(0,Xe.s*qs(b*7)));let Ue=zp(Ke?10:16,d),rt=J(.7,1);Xe.x+=(Ne-Xe.x)*Ue,Xe.z+=(Re-Xe.z)*Ue,Xe.g.position.set(Xe.s*ey,Pt,bl),Xe.g.rotation.set(Xe.x*rt,-Xe.s*.3*we*rt,Xe.s*Xe.z*rt),Xe.tray.position.set(-Xe.s*Qi(ey,.6,q),Qi(-Lu,.1,q),Qi(-bl,-1.05,q)),Xe.tray.rotation.x=Ef/2*q,Xe.tray.scale.z=Qi(1,.77,q),Xe.boot.position.set(0,-Bp,-.05),Xe.boot.scale.setScalar(bc(.01,X)),X<1&&(Xe.boot.position.y=Qi(-Pt+.5,-Bp,X)),Xe.wheels.forEach(ne=>{let Ot=J(.12,.6);ne.m.position.set(Qi(ne.from[0]-Xe.s*ey,0,Ot),Qi(ne.from[1]-Pt,.52-Bp,Ot)+.5*qs(Ot*Ef),Qi(ne.from[2]-bl,ne.z-.05,Ot)),ne.m.rotation.x=H})});let bt=J(.2,.62);w.position.set(0,Qi(Hp[1]-Lu,.7,bt)+.6*qs(bt*Ef),Qi(Hp[2]-bl,.52,bt)),w.rotation.z=j,w.scale.setScalar(Qi(Vp,1.15,bt));let Rt=J(.18,.78);return l[0]=Qi(qo[0],-1.42,Rt),l[1]=Qi(qo[1]-Lu,1.84,Rt)+1.3*qs(Rt*Ef),l[2]=Qi(qo[2]-bl,-.25,Rt),u>.2&&!Ke&&Math.floor(E*2)!==se}}}var{sin:rr,cos:Tf,exp:$T,max:Nu,min:Du,abs:ku,hypot:Z2,floor:JT,PI:K2}=Math,qp={surf:[.62,2.29,-.55,0],duck:[0,1.52,-1.9,0],teddy:[0,1.29,-2.8,0],horns:[0,1.62,-2.9,0],cat:[-.3,2.32,-.55,0],sunnies:[0,1.86,-1.4,0],flowers:[0,0,0,1],dog:[.5,1.07,1.72,1],flag:[-1,2.44,.14,1],balloons:[-1.08,1.5,2.5,1],pinwheel:[.96,2.44,.14,1],rocketL:[-1.36,1.18,1.18,1],rocketR:[1.36,1.18,1.18,1]},Wp=Object.keys(qp),j2=(n,e)=>{let t=new Map,i=[],s=[],r=[],o=[];for(let l=0;l<n.idx.length;l+=3){let a=[n.idx[l],n.idx[l+1],n.idx[l+2]];if(a.every(h=>e(n.pos[h*3],n.pos[h*3+1],n.pos[h*3+2])))for(let h of a){let y=t.get(h);y===void 0&&(y=i.length/3,t.set(h,y),i.push(...n.pos.slice(h*3,h*3+3)),s.push(...n.nrm.slice(h*4,h*4+4)),r.push(...n.col.slice(h*4,h*4+4))),o.push(y)}}return{pos:new Float32Array(i),nrm:new Int8Array(s),col:new Uint8Array(r),idx:new Uint16Array(o)}};function Fa(n,e,t,i=1e9){let{pos:s,idx:r}=n,[o,l,a]=e,[h,y,g]=t,p=i,x=-1;for(let A=0;A<r.length;A+=3){let S=r[A]*3,d=r[A+1]*3,b=r[A+2]*3,N=s[d]-s[S],R=s[d+1]-s[S+1],C=s[d+2]-s[S+2],O=s[b]-s[S],D=s[b+1]-s[S+1],I=s[b+2]-s[S+2],z=y*I-g*D,G=g*O-h*I,B=h*D-y*O,j=N*z+R*G+C*B;if(ku(j)<1e-12)continue;let H=o-s[S],k=l-s[S+1],J=a-s[S+2],V=(H*z+k*G+J*B)/j;if(V<0||V>1)continue;let q=k*C-J*R,X=J*N-H*C,ce=H*R-k*N,fe=(h*q+y*X+g*ce)/j;if(fe<0||V+fe>1)continue;let u=(O*q+D*X+I*ce)/j;u>1e-4&&u<p&&(p=u,x=A)}if(x<0)return null;let[_,T,f]=[r[x]*3,r[x+1]*3,r[x+2]*3],m=[0,1,2].map(A=>s[T+A]-s[_+A]),w=[0,1,2].map(A=>s[f+A]-s[_+A]),E=[m[1]*w[2]-m[2]*w[1],m[2]*w[0]-m[0]*w[2],m[0]*w[1]-m[1]*w[0]],M=Z2(...E)||1;return{p:[o+h*p,l+y*p,a+g*p],n:E.map(A=>A/M),d:p}}var Q2=(n,e)=>{let t=0,i=0;for(let{m:g}of n)t+=g.pos.length/3,i+=g.idx.length;let s=new Float32Array(t*3),r=new Int8Array(t*4),o=new Uint8Array(t*4),l=new Uint16Array(i),a=new me,h=0,y=0;for(let{m:g,at:p,q:x,size:_}of n){let T=g.pos.length/3;for(let f=0;f<T;f++)a.fromArray(g.pos,f*3).multiplyScalar(_).applyQuaternion(x).add(p).toArray(s,(h+f)*3),a.set(g.nrm[f*4],g.nrm[f*4+1],g.nrm[f*4+2]).applyQuaternion(x),r[(h+f)*4]=a.x,r[(h+f)*4+1]=a.y,r[(h+f)*4+2]=a.z,r[(h+f)*4+3]=g.nrm[f*4+3];o.set(g.col,h*4);for(let f=0;f<g.idx.length;f++)l[y+f]=g.idx[f]+h;h+=T,y+=g.idx.length}return e({pos:s,nrm:r,col:o,idx:l})},G2=null,X2=new me(0,0,1),Y2=new me(0,1,0);function ZT(n,e,t){G2||=[-.72,-.24,.24].map(r=>{let o=j2(n.toyGarland,(a,h,y)=>ku(a-r)<.235&&y>2.62),l=o.pos.slice();for(let a=0;a<l.length;a+=3)l[a]-=r,l[a+1]-=1.33+.05*rr((r+.72)/.48*2),l[a+2]-=2.745;return{...o,pos:l}});let i=[],s=(r,o)=>{let l=Fa(e,r,o);if(!l)return;let a=i.length,h=new me(...l.n);h.dot(new me(...o))>0&&h.negate(),i.push({m:G2[a%3],at:new me(...l.p),q:new oi().setFromUnitVectors(X2,h).multiply(new oi().setFromAxisAngle(X2,a*1.3)),size:t.size||1})};(t.side||[]).forEach((r,o)=>{for(let l of[-1,1])s([l*4,t.y+(t.wave??.05)*rr(o*2.2+l),r],[-l,0,0])});for(let[r,o]of t.back||[])s([r,o,6],[0,0,-1]);for(let[r,o]of t.top||[])s([r,6,o],[0,-1,0]);return Q2(i,Wt)}function Gp(n,e,{low:t=.9,n:i=42,keep:s=[],size:r=1}){let{pos:o,idx:l}=e,a=[],h=0,y=7,g=()=>(y=y*16807%2147483647)/2147483647,p=[],x=new me,_=new me,T=new me,f=new me,m=new me,w=new me;for(let E=0;E<l.length;E+=3)f.fromArray(o,l[E]*3),m.fromArray(o,l[E+1]*3),w.fromArray(o,l[E+2]*3),h+=_.subVectors(m,f).cross(T.subVectors(w,f)).length(),a.push(h);for(let E=0;E<i*9&&p.length<i;E++){let M=g()*h,A=0,S=a.length-1;for(;A<S;){let C=A+S>>1;a[C]<M?A=C+1:S=C}let d=A*3;f.fromArray(o,l[d]*3),m.fromArray(o,l[d+1]*3),w.fromArray(o,l[d+2]*3);let b=g(),N=g();b+N>1&&(b=1-b,N=1-N),_.subVectors(m,f),T.subVectors(w,f);let R=_.clone().cross(T).normalize();x.copy(f).addScaledVector(_,b).addScaledVector(T,N),!(x.y<t||R.y<-.25||s.some(([C,O,D,I=.62])=>Z2(x.x-C,(x.y-O)*.5,x.z-D)<I)||p.some(C=>C.at.distanceToSquared(x)<.2*r*r))&&(Fa(e,[x.x+R.x*.02,x.y+R.y*.02,x.z+R.z*.02],[R.x,R.y,R.z],2.4)||p.push({m:n.woolTuft,at:x.clone(),q:new oi().setFromUnitVectors(Y2,R).multiply(new oi().setFromAxisAngle(Y2,g()*6)),size:r*(.62+g()*.42)}))}return Q2(p,Wt)}var KT=[.62,2.39,-.455],$2=[-.595,.595],iy=new Ms(0,0,0,"YXZ"),J2=new oi;function jT(n,[e,t,i]){let s=i.size||1,r=i.turn||0,o=i.side||0,l=i.tip||0,a=[],h=[],y=new me,g=(d,b,N)=>J2.setFromEuler(iy.set(d,b,N,"YXZ")),p=(d,b)=>{let N;if(o){let R=i.y-b*Tf(l)-d*rr(l),C=t+d*Tf(l)-b*rr(l),O=Fa(n,[o*9,R,C],[-o,0,0]);N=O&&O.p[0]*o>0?[O.p[0],R,C]:null}else{let R=e+rr(r)*d+Tf(r)*b,C=t+Tf(r)*d-rr(r)*b,O=Fa(n,[R,9,C],[0,-1,0]);N=O?[R,O.p[1],C]:null}return N&&{l:d,a:b,q:N,up:o?N[0]*o:N[1]}};for(let d of $2)for(let b of[-.24,0,.24])for(let N of[-.1,0,.1]){let R=p((d+N)*s,b*s);R&&a.push(R)}for(let d=-1.44;d<1.46;d+=.12)for(let b of[-.18,0,.18]){let N=p(d*s,b*s*(ku(d)>1.1?.5:1)),R=(d+.095)/1.6;N&&h.push({q:N.q,u:(.155-(R<0?.17:.06)*R*R)*s})}let x=d=>Nu(-9,...a.filter(d).map(b=>b.up)),_=x(d=>d.l<0),T=x(d=>d.l>0),f=$2[1]*2*s,m=!i.flat&&_>-9&&T>-9?(_-T)/f:0,w=o&&!i.flat&&a.length?(x(d=>d.a<-.1*s)-x(d=>d.a>.1*s))/(.48*s):0;o?g(l,-Math.atan(m)*o,o*(-K2/2+nA(Math.atan(w),.6))):g(Math.atan(m),r,0);let E=iy.clone(),M=new me(0,1,0).applyQuaternion(J2),A=new me(e,o?i.y:0,t),S=-1e9;for(let{q:d,u:b=0}of[...a,...h])S=Nu(S,y.set(...d).sub(A).dot(M)-b);return A.addScaledVector(M,S-.025+(i.out||0)),{at:[A.x,A.y,A.z],tip:E.x,turn:E.y,roll:E.z,size:s}}var QT=null,eA=(n,[e,t,i])=>{let s=new Map;for(let r=0;r<n.pos.length;r+=3){let o=n.pos[r+1]-t;if(o>.13)continue;let l=n.pos[r]-e,a=n.pos[r+2]-i,h=`${Math.round(l/.09)},${Math.round(a/.09)}`,y=s.get(h);(!y||o<y[1])&&s.set(h,[l,o,a])}return[...s.values()]};function tA(n,e,[t,,i,s={}]){let r=s.size||1,o=.75*r,{pos:l,idx:a}=n,h=[],y=new Ms(0,0,0,"YXZ"),g=new me,p=new Map;for(let f=0;f<a.length;f+=3){let[m,w,E]=[a[f]*3,a[f+1]*3,a[f+2]*3];Du(l[m],l[w],l[E])<t+o&&Nu(l[m],l[w],l[E])>t-o&&Du(l[m+2],l[w+2],l[E+2])<i+o&&Nu(l[m+2],l[w+2],l[E+2])>i-o&&h.push(a[f],a[f+1],a[f+2])}let x=(f,m)=>{let w=Math.round(f/.04),E=Math.round(m/.04),M=w*4096+E;if(!p.has(M)){let A=Fa({pos:l,idx:h},[w*.04+.003,9,E*.04+.003],[0,-1,0]);p.set(M,A?A.p[1]:-9)}return p.get(M)},_=s.lean??.5,T=null;for(let f=-_;f<_+.01;f+=_/5||1)for(let m of s.level?[0]:[-.2,-.1,0,.1,.2]){y.set(f,s.turn||0,m);let w=e.map(A=>(g.set(...A).multiplyScalar(r).applyEuler(y),g.y-x(t+g.x,i+g.z))),E=Du(...w),M=0;for(let A of w)M+=Du(A-E,.3*r);M=M/w.length+.02*r*(ku(f)+ku(m)),(!T||M<T.air)&&(T={air:M,y:-E,tip:f,roll:m})}return{...s,at:[t,T.y-(s.sink??.03)*r,i],tip:T.tip,turn:s.turn||0,roll:T.roll,size:r}}var nA=(n,e)=>Nu(-e,Du(e,n));function e_(n,e,t){let i=vt({lump:.4,freq:.7,round:!0,rider:!0}),s={},r=(R,C,O)=>{let D=new mt(R,i);return O&&D.position.set(...O),D.frustumCulled=!1,C.add(D),D},o=(R,C,O)=>r(n.get(R),C,O);for(let R of Wp){let C=new Ct,O=new Ct;C.rotation.order="YXZ",C.add(O),O.visible=!1,s[R]={seat:C,g:O,t:9}}let l=(R,C,O)=>r(O||n.get(R),s[C].g,qp[C].slice(0,3).map(D=>-D)),a=[l("toySurf","surf"),r(n.get("toyBoard"),s.surf.g,KT.map(R=>-R))];l("toyDuck","duck"),l("toyTeddy","teddy"),l("toyHorns","horns"),l("toyPuss","cat"),l("toySunnies","sunnies");let h=l("toyGarland","flowers"),y=h.geometry,g=s.dog.g,p=o("pup",g),x=o("pupHead",g,[0,.78,-.06]),_=o("pupTail",g,[0,.2,.33]),T=s.flag.g,f=s.balloons.g;o("toyFlag",T),o("balloons",f);let m=s.pinwheel.g;o("pinStick",m);let w=o("pinWheel",m,[0,.9,.07]),E=["rocketL","rocketR"].map((R,C)=>(l("",R,Wt(j2(e.toyRockets,O=>C?O>0:O<0))),o("flame",s[R].g,[0,0,.92]))),M=R=>R==="rockets"?[s.rocketL,s.rocketR]:[s[R]],A=new Map,S=R=>{let C=R.c.toys,O={};for(let D of Wp){if(D==="flowers"){O[D]=R.id==="ute"?{to:t[1],at:[0,0,0],geo:y}:C.flowers?{to:R.seatFor(C.flowers.on,1),at:[0,0,0],geo:ZT(e,R.surface(C.flowers.on),C.flowers)}:null;continue}let I=R.id==="ute"?qp[D]:D==="rocketL"&&C.rockets?[C.rockets[0]&&-C.rockets[0],...C.rockets.slice(1)]:D==="rocketR"?C.rockets:C[D];if(!I){O[D]=null;continue}let[z,G,B,j={}]=I;if(R.id==="ute"){O[D]={to:t[j],at:[z,G,B],turn:D==="dog"?-.25:0};continue}if(D==="surf"&&typeof B=="object"){O[D]={to:R.seatFor(B.on,G),...jT(R.surface(B.on),I)};continue}if(z===null){let H=D==="rocketL"?-1:1,k=Fa(R.surface(j.on),[H*6,G,B],[-H,0,0]);z=k?k.p[0]-H*.02:H}if(G===null&&D==="cat"){O[D]={to:R.seatFor(j.on,B),...tA(R.surface(j.on),QT||=eA(e.toyPuss,qp.cat),I)};continue}if(G===null){let H=Fa(R.surface(j.on),[z,9,B],[0,-1,0]);G=H?H.p[1]:1}O[D]={to:R.seatFor(j.on,B),at:[z,G,B],...j}}if(C&&O.surf&&((C.rockets||[])[3]||{}).board){let{at:D,tip:I,turn:z,roll:G,size:B}=O.surf,j=new me(0,1,0).applyEuler(iy.set(I,z,G,"YXZ")).multiplyScalar(.13*B+.2*C.rockets[3].size);O.rocketB=[D[0]+j.x,D[1]+j.y,C.rockets[2]+.1]}return A.set(R,O),O},d=null,b=[],N=()=>{let R=d&&A.get(d);R&&R.rocketB&&s.rocketR.seat.position.set(...b.includes("surf")?R.rocketB:R.rocketR.at)};return{all:s,fit(R){if(d===R)return;d=R;let C=A.get(R)||S(R);a.forEach((O,D)=>{O.visible=R.id==="ute"==!D});for(let O of Wp){let{seat:D}=s[O],I=C[O];if(!I){D.removeFromParent();continue}I.to.add(D),D.position.set(...I.at),D.rotation.set(I.tip||0,I.turn||0,I.roll||0),D.scale.setScalar(I.size||1),I.geo&&(h.geometry=I.geo)}N()},show(R){b=R;for(let{id:C}of Vr)for(let O of M(C))O.g.visible=R.includes(C);N()},pop(R){for(let C of M(R))C.g.visible=!0,C.t=0},boost:0,get flames(){return E},get lit(){return s.rocketL.g.visible},step(R,C,O,D,I){let z=Du(1,O/9),G=.2+.8*z;for(let B of Wp){let j=s[B];j.t>1.2||(j.t+=R,j.g.scale.setScalar(j.t>1.2?1:Nu(.01,1-$T(-j.t*6)*Tf(j.t*15))))}g.visible&&(x.rotation.set(.1*rr(C*2.3),I*.8,.1*rr(C*1.3)),_.rotation.z=.7*rr(C*13),p.rotation.z=-D*.25,g.position.y=.03*ku(rr(C*9))*z),T.visible&&T.rotation.set(.1*G+.05*rr(C*7),.35*rr(C*6)*G,.07*rr(C*5)-D*.4),f.visible&&f.rotation.set(.32*G+.08*rr(C*2.7),0,.12*rr(C*2.1)-D*.6+.12),m.visible&&(w.rotation.z-=R*(1.2+O*1.1)),s.rocketL.g.visible&&E.forEach((B,j)=>{let H=this.boost,k=1+.55*H;B.scale.set(k,k,.45+.75*z+1.5*H+(.18+.22*H)*rr(C*31+j*2)),B.rotation.z=JT(C*12+j)*1.3%(K2*2)})}}}var wc="own",n_=n=>n.map(e=>(e/255)**2),sy=n=>{let[e,t,i]=n_(n);return .3*e+.55*t+.15*i};function Uu(n,e,t){let i=e.map(y=>typeof y=="string"?tr(fr[y]):y),s=sy(i[0]),r=n.attributes.col.array,o=r.length/4,l=new Uint8Array(o*2),a=new Map(i.map(y=>[y.join(),[255,t_(sy(y)/s)]]));t&&a.set(tr(fr[t]).join(),[118,128]);for(let y=0;y<o;y++){let g=[r[y*4],r[y*4+1],r[y*4+2]],p=g.join(),x=a.get(p);x||a.set(p,x=iA(g,i)?[255,t_(sy(g)/s)]:[0,128]),l[y*2]=x[0],l[y*2+1]=x[1]}let h=new Zi;for(let y in n.attributes)h.setAttribute(y,n.attributes[y]);return h.setAttribute("coat",new bi(l,2,!0)),h.setIndex(n.index),h.boundingSphere=n.boundingSphere,h}var t_=n=>Math.round(Math.max(.35,Math.min(1.35,n))/2*255),iA=(n,e)=>e.some((t,i)=>e.some((s,r)=>{if(r<=i)return!1;let o=s.map((a,h)=>a-t[h]),l=Math.max(0,Math.min(1,o.reduce((a,h,y)=>a+h*(n[y]-t[y]),0)/o.reduce((a,h)=>a+h*h,0)));return t.every((a,h)=>Math.abs(a+o[h]*l-n[h])<5)}));function Xp({front:n=2.8,back:e=2.8,low:t=.6,high:i=1.3,rows:s=[0,0,0,0],trim:r}={}){let o={uCoat:{value:new me(1,1,1)},uKind:{value:0},uBare:{value:1},uShape:{value:new Li(-n,(n+e)*.8,t,i)},uRows:{value:new Li(...s)},uTrim:{value:r?1:0}},l={id:wc,mat(a,[h,y,g]=[0,0,0],p=1,[x,_,T,...f]=[0,0,0]){let m=vt({round:!0,...a,coat:!0,rider:!0});return Object.assign(m.uniforms,o,{uAt:{value:new Li(h,y,g,p)},uClimb:{value:new me(x,_,T)},uWrap:{value:new me(f[0]||0,f[1]||0,f.length)}}),m},set(a){let h=mr.find(y=>y.id===a);l.id=h?a:wc,o.uBare.value=h?0:1,o.uKind.value=h&&h.kind||0,h&&o.uCoat.value.set(...n_(tr(h.c)))}};return l}var{sin:kn,cos:Af,max:Ar,min:Lo,abs:Ou,exp:sA,floor:Rf,atan2:rA,PI:es}=Math,as=(n,e)=>1-sA(-n*e),Xr=(n,e,t)=>n+(e-n)*t,vr=(n,e,t)=>n<e?e:n>t?t:n,Po=n=>(n=vr(n,0,1),n*n*(3-2*n)),oA=n=>"car"+n[0].toUpperCase()+n.slice(1);function aA(n,e,t){let{pos:i,nrm:s,col:r,idx:o}=n,l=[],a=[],h=[],y=[],g=new Map,p=T=>(i[T*3+2]-e)*t,x=T=>{let f=g.get(T);if(f===void 0){f=l.length/3,g.set(T,f),l.push(i[T*3],i[T*3+1],i[T*3+2]);for(let m=0;m<4;m++)a.push(s[T*4+m]),h.push(r[T*4+m])}return f},_=(T,f)=>{let m=T<f?`${T},${f}`:`${f},${T}`,w=g.get(m);if(w===void 0){let E=p(T)/(p(T)-p(f));w=l.length/3,g.set(m,w);for(let M=0;M<3;M++)l.push(Xr(i[T*3+M],i[f*3+M],E));for(let M=0;M<4;M++)a.push(Math.round(Xr(s[T*4+M],s[f*4+M],E))),h.push(Math.round(Xr(r[T*4+M],r[f*4+M],E)))}return w};for(let T=0;T<o.length;T+=3){let f=[o[T],o[T+1],o[T+2]],m=[];for(let w=0;w<3;w++){let E=f[w],M=f[(w+1)%3];p(E)>=0&&m.push(x(E)),p(E)>=0!=p(M)>=0&&m.push(_(E,M))}for(let w=2;w<m.length;w++)y.push(m[0],m[w-1],m[w])}return Wt({pos:new Float32Array(l),nrm:new Int8Array(a),col:new Uint8Array(h),idx:l.length/3>65535?new Uint32Array(y):new Uint16Array(y)})}function l_({kit:n,M:e,ute:t,scene:i,fetchFile:s}){let r={lump:.45,freq:.36},o={lump:.4,freq:.7},l=vt({lump:.4,freq:.7,round:!0,rider:!0}),a={},h={},y=(f,m,w=l,E)=>{let M=new mt(n.get(f,E),w);return M.frustumCulled=!1,m.add(M),M},g=(f,m)=>{let w=new Ct;return m&&w.position.set(...m),f.add(w),w},p=new Yi(2,2,12,12);p.rotateX(-es/2);{let f=p.attributes.uv;for(let m=0;m<f.count;m++)f.setY(m,1-f.getY(m))}let x=new mt(p,yi(null,.66));x.renderOrder=-3,x.material.depthTest=!1,x.frustumCulled=!1,x.visible=!1,x.position.y=.055,i.add(x);function _(f,m){let w=fl(f),E=oA(f),M=g(t);M.visible=!1;let A=(w.cut===void 0?[0]:[0,1]).map(()=>{let J=g(M);return{g:J,shell:g(J)}}),S=A[A.length-1],d=J=>w.cut===void 0||J<w.cut?A[0]:S,b=w.walks||w.float!==void 0?g(A[0].shell):A[0].shell,N=e[E].pos.reduce((J,V,q)=>q%3===2?Ar(J,-V):J,0),R=e[E].pos.reduce((J,V,q)=>q%3===2?Ar(J,V):J,0),C=Xp({front:N,back:R,low:w.walks?1.1:.55,high:w.walks?1:1.3,rows:w.rows,trim:w.trim}),O=C.mat(r,void 0,1,w.climb&&w.climb[""]),D=(J,V,q,X,ce=w.coat)=>{let fe=n.get(J,X),u=new mt(Uu(fe,ce),C.mat(o,q,1,w.climb&&w.climb[J.slice(E.length)]));return u.frustumCulled=!1,V.add(u),u},I=new mt(Uu(n.get(E),w.coat,w.trim),O),z=(w.wheels||[]).map(([J,V,q,X,ce,fe,u])=>{let se=d(V),qe=g(se.g,[J,q,V]),Ke=w.rims?D(ce,qe,[J,q,V],{hub:w.rims},[w.rims]):y(ce,qe,l),je=q/(ce==="wheel"?.52:.5);return Ke.scale.set(je*X,je,je),{hub:qe,w:Ke,x:J,y:q,z:V,r:q,up:0,steers:fe}});I.frustumCulled=!1,b.add(I);let G=null,B={id:f,c:w,coat:C,root:M,halves:A,wheels:z,body:b,mate:w.mate,driver:w.driver,mateIn:w.walks||w.float!==void 0?b:d(w.mate[2]).shell,driverIn:w.walks||w.float!==void 0?b:d(w.driver[2]).shell,shadow:m,move:()=>!1,fleece:null,head:null,perch:null,front:0,back:0,seatFor:(J,V)=>J==="head"?B.head:w.walks||w.float!==void 0?b:d(V).shell,surface:J=>e[J==="head"?E+"Head":E],part(J){if(!(w.cut===void 0||J===!I.visible)&&(I.visible=!J,J&&!G&&(G=[-1,1].map((V,q)=>{let X=A[q].shell,ce=new mt(Uu(aA(e[E],w.cut,V),w.coat,w.trim),O),fe=D(E+"Cut",X);return ce.frustumCulled=!1,X.add(ce),fe.position.z=w.cut+V*.059,[ce,fe]})),G))for(let V of G)for(let q of V)q.visible=J}};a_[f]&&(B.move=a_[f]({car:B,c:w,own:E,add:y,dab:D,group:g,fine:l,kit:n,body:b,root:M}));let[j,H,k]=w.perch;return B.front=N,B.back=R,B.wide=Lo(1.5,Ar(.75,e[E].pos.reduce((J,V,q)=>q%3?J:Ar(J,Ou(V)),0),...(w.wheels||[]).map(J=>Ou(J[0])+Ar(.28,.48*J[2])))),B.perch=[j,H??(Fa(e[E],[j,9,k],[0,-1,0])||{p:[0,1.4]}).p[1],k],B.fleece=new mt(Gp(e,e[E],{low:.95,keep:[w.mate,[w.driver[0],w.driver[1]+.6,w.driver[2]]]}),l),B.fleece.frustumCulled=!1,B.fleece.visible=!1,b.add(B.fleece),B}function T(f){return a[f]?Promise.resolve(a[f]):h[f]||=s(`rides/${f}.bin`).then(m=>{for(let[E,M]of Object.entries(Xh(m)))e[E]||(e[E]=M);let w=new kr(new Uint8Array(m,m.byteLength-65536,65536),256,256,lu);return w.magFilter=ns,w.minFilter=no,w.generateMipmaps=!0,w.anisotropy=4,w.needsUpdate=!0,a[f]=_(f,w)}).catch(m=>{throw delete h[f],m})}return{load:T,made:a,shade:x,dress(f){x.material.uniforms.map.value=f.shadow,x.scale.set(f.c.shade,1,f.c.shade)}}}var Yp=({hip:n,front:e,wide:t,back:i,neck:s,tail:r,beat:o,stride:l=.5,brisk:a=1,wild:h=0})=>({own:y,dab:g,group:p,body:x,car:_})=>{let T=[[-t,e],[t,e],[-t,i],[t,i]].map(([R,C])=>{let O=p(_.halves[0].shell,[R,n,C]);return g(y+"Leg",O,[R,n,C]),O}),f=p(x,s),m=p(x,r);g(y+"Head",f,s),g(y+"Tail",m,r),f.rotation.order="YXZ",_.head=f;let w=0,E=0,M=0,A=0,S=-1,d=1,b=2.2,N=0;return(R,C,O)=>{let D=O.brace?0:Lo(1,O.speed/9),I=O.speed>.4&&!O.brace?(1.1+D*1.9)*a:0,z=Rf(w*2),G=O.up>.4&&!O.brace,B=O.fun>0&&!h?kn((1.6-O.fun)/1.6*es):0;w+=I*R;let j=0,H=0,k=0;if(h){let fe=O.brace||G||O.dive>.05||O.shock;O.fun>N+.5&&!fe&&(S=0,d=1.45),N=O.fun,S>=0?(S+=R/(.95*d),(S>1||fe)&&(S=-1,b=2.4+2.2*Math.random())):I&&D>.4&&!fe&&(b-=R)<0&&(S=0,d=.85+.25*Math.random()),S>=0&&(j=kn(es*vr(S/.4,0,1)),H=kn(es*vr((S-.3)/.62,0,1)),k=kn(es*S)*d)}let J=(.24*j-.42*H)*d,V=Af(J),q=kn(J);T.forEach((fe,u)=>{let se=(w+o[u])*2*es,qe=O.brace?(u<2?.13:-.13)+.035*kn(C*2.3+u%2*es):G?u<2?Xr(.8,1.4,O.dive):-.8:H>.02&&u>1?Xr(kn(se)*.4,-1.45,H):j>.02&&u<2?1.15*j:B&&u<2&&A?1.1*B+.25*kn(C*14+u*3):I?kn(se)*(.14+l*D):0;if(fe.rotation.x+=(qe-fe.rotation.x)*as(G?9:30,R),fe.position.y=n+(G||!I?0:Ar(0,Af(se))*.16*D),h){let Ke=u<2?e:i,je=n*V-Ke*q+.32*k-n;fe.position.z=n*q+Ke*V,fe.position.y+=Ar(u<2?-.16:0,je)}});let X=I?Ou(kn(w*2*es+.6)):0;A=a>1?1:0,x.position.y=X*.12*D+.02*kn(C*2.1)+.3*B*A+.32*k,x.rotation.set((I?.03*D*kn(w*4*es):0)+.2*B*A+J,0,O.brace?.035*kn(C*2.3):.022*D*kn(w*2*es));let ce=.5*kn(C*.7)*Ar(0,kn(C*.23));return E+=((O.look!==null?vr(O.look,-.8,.8):-O.steer*1.1+ce)*(1-O.dive)-E)*as(4,R),M+=((O.shock?.35:.05*kn(C*1.5)+.07*kn(w*4*es+1)*D+.42*B*(1-A))-.5*O.dive+.3*j-.45*H-M)*as(9,R),f.rotation.set(M,E,.04*kn(C*1.9)),m.rotation.set(-.35*D-.1*kn(C*2.3)-1.3*H,0,.42*kn(C*3.1)*(.5+.5*kn(C*.9))),!!I&&!G&&Rf(w*2)!==z}},ry=({own:n,add:e,car:t,group:i},[s,r,o])=>{let l=[-.44,.44].map((y,g)=>{let p=i(t.halves[o<t.c.cut?0:1].shell,[s+y,r,o]),x=vt({lump:.4,freq:.7,round:!0});return e(n+"Lamp",p,x,g?void 0:{lampBlue:[236,52,40]}),{g:p,lit:x}}),a=0,h=0;return(y,g,p)=>(h+=((p.siren||p.party?1:0)-h)*as(6,y),a+=y*(1.1+.7*h),l.forEach(({g:x,lit:_},T)=>{let f=kn((a+T*.5)*2*es),m=Ar(0,f)*(.45+.55*h);x.scale.set(1+.26*m,.86+.5*m,1+.26*m),_.uniforms.uGlow.value=h*Po(f*2.4+.2)*.85}),!1)},lA=[-.42,2.02,1.72],i_=[-.42,1.28,1.02],s_=[[.13,2.05,.62],[.36,1.5,2.35],[.72,1.25,4.3]],oy=[.46,1.46,-.72],r_=[0,1.78,-1.62],cA=[0,-1.42,0],o_=[[.62,.02,.02],[-.1,.36,.3],[-.34,1.72,1.7]],uA=n=>{let e=vr(n,-1,1),t=e<0?0:1,i=e<0?e+1:e;return o_[t].map((s,r)=>Xr(s,o_[t+1][r],i))},a_={cow:Yp({hip:1.16,front:-.66,wide:.38,back:.98,neck:[0,1.66,-.86],tail:[0,1.8,1.36],beat:[0,.5,.55,.05]}),unicorn:Yp({hip:1.28,front:-.62,wide:.29,back:.84,neck:[0,1.72,-.72],tail:[0,1.82,1.22],beat:[0,.5,.55,.05],stride:.62,brisk:1.12}),camel:Yp({hip:1.36,front:-.66,wide:.3,back:.88,neck:[0,1.74,-.92],tail:[0,1.8,1.18],beat:[0,.5,.08,.58],stride:.46,brisk:.86}),bull:Yp({hip:1.16,front:-.68,wide:.4,back:.98,neck:[0,1.62,-.92],tail:[0,1.8,1.36],beat:[0,.5,.55,.05],stride:.56,brisk:1,wild:1}),dodgem({own:n,add:e,car:t,group:i}){let s=i(t.halves[1].shell,[0,3.66,1]),r=e(n+"Spark",s);return(o,l,a)=>{let h=Rf(l*11),y=kn(h*12.9898)*43758.5453,g=y-Rf(y),p=a.fun>0||a.speed>1&&g<.42+.5*Lo(1,a.slide||0);return s.visible=p,p&&(s.rotation.set(g*7,g*40,0),s.scale.setScalar(.55+.75*g+(a.fun>0?.5:0)),r.position.y=.03),!1}},fire(n){let e=ry(n,[0,2.5,-1.94]),t=n.group(n.car.halves[1].shell,[.52,2.44,2.62]);n.add(n.own+"Ladder",t);let i=0;return(s,r,o)=>(e(s,r,o),i+=((o.fun>0?1:o.party?.55+.35*kn(r*2.4):0)-i)*as(4.5,s),t.rotation.x=(.95*i+.004*kn(r*17)*Lo(1,o.speed/9))*(1-o.dive),!1)},ambo:n=>ry(n,[0,2.59,-.62]),police:n=>ry(n,[0,2.06,-.06]),crane({own:n,add:e,group:t,car:i}){let s=i.halves[1].shell,r=t(s,lA),o=t(r),l=t(s),a=t(l),h=t(a),y=t(a),g=t(s,i_),p=t(s,i_);r.rotation.order="YXZ",a.rotation.order="ZXY",e(n+"Boom",r),e(n+"Tip",o),e(n+"Hook",h),e(n+"Rope",y),e(n+"Tube",g),e(n+"Ram",p),i.arm=r,i.bucket=h;let x=0,_=0,T=.3,f=1,m=2.2,w=0,E=0,M=0,A=0,S=0,d=0,b=new me,N=new me;return(R,C,O)=>{let D=O.fun>0?1-O.fun/1.6:0,I=D?Po(D/.28)*(1-Po((D-.52)/.46)):0,z=O.party&&!D?.45+.45*kn(C*5):O.lift||0;x+=(z-x)*as(4.5,R);let G=vr(x,-1,1),B=G<0?0:1,j=G<0?G+1:G,[H,k,J]=s_[B].map((se,qe)=>Xr(se,s_[B+1][qe],j)),V=O.dive;T+=(Xr(Xr(H,.16,I),.05,V)+.008*kn(C*1.4)-T)*as(7,R),f+=(Xr(m<1.85||I>0?2.05:k,.35,V)-f)*as(8,R),m+=(Ar(Xr(Xr(J,.8,I),2.1,V),2.05*(1-Po((f-1.55)/.35)))-m)*as(9,R);let q=vr(-.4*(O.swing||0)-.1*O.steer,vr(-(T-.16)*1.8,-.4,0),.4);_+=(q*(1-V)-_)*as(4,R),r.rotation.set(T,_,0),o.position.z=-2.4-f,b.set(0,-.02,-2.56-f).applyEuler(r.rotation).add(r.position),l.position.copy(b);let X=Ar(.3,b.y-.16-m),ce=vr((O.steer-S)/Ar(R,.004),-6,6),fe=vr((O.speed-d)/Ar(R,.004),-14,14);S=O.steer,d=O.speed,A+=(-(9/(.7+X))*E-1.1*A+.3*ce+.5*kn(C*1.9))*R,M+=(-(9/(.7+X))*w-1.1*M+.1*fe+.3*kn(C*1.3))*R,E=vr(E+A*R,-.45,.45)*(1-.8*V),w=vr(w+M*R,m<2?-.03:-.35,.3)*(1-.8*V),a.rotation.set(w,0,E),y.scale.y=X,h.position.y=-X,N.set(0,-.16,-1.15).applyEuler(r.rotation).add(r.position).sub(g.position);let u=N.length();for(let se of[g,p])se.rotation.set(Math.asin(vr(N.y/u,-1,1)),rA(-N.x,-N.z),0,"YXZ");return p.scale.z=u,!1}},hover({own:n,add:e,group:t,body:i}){let s=[-.6,.6].map(o=>{let l=t(i,[o,1.52,2]);return e(n+"Fan",l),l}),r=0;return(o,l,a)=>(r+=o*(9+a.speed*1.6+(a.fun>0?14:0)),s.forEach((h,y)=>{h.rotation.z=y?r:-r}),!1)},ship({add:n,group:e,body:t}){let i=[-.92,.92].map(s=>{let r=e(t,[s,.7,1.9]);return n("flame",r).scale.setScalar(1.35),r});return(s,r,o)=>{let l=Lo(1,o.speed/9)+(o.fun>0?.8:0);return i.forEach((a,h)=>{a.scale.set(1,1,.45+.75*l+.18*kn(r*31+h*2)),a.rotation.z=Rf(r*12+h)*1.3%(es*2)}),!1}},boat({own:n,add:e,group:t,body:i,car:s,c:r}){let o=t(i,[0,.78,2.58]);o.rotation.order="YXZ",e(n+"Motor",o),s.tow=t(i,r.river.pole);let l=0,a=0,h=0,y=0,g=0;return(p,x,_)=>{g+=((p>.002?vr((_.speed-y)/p,-12,12):0)-g)*as(4,p),y=_.speed;let T=Lo(1,_.speed/11),f=_.brace?0:1-_.dive;return h+=(.045*T+.01*g-h)*as(5,p),i.rotation.set(f*(h+(.016+.012*T)*kn(x*(1.9+1.6*T))+(_.fun>0?.16*Ou(kn((1.6-_.fun)/1.6*es*3))*Lo(1,_.fun):0)),0,f*.026*kn(x*1.35+1)),i.position.y=f*(.03*kn(x*2.3)*(1-.4*T)+.04*T+(_.fun>0?.3*Ou(kn((1.6-_.fun)/1.6*es*3))*Lo(1,_.fun):0)),l+=(vr(_.steer*.62,-.62,.62)-l)*as(9,p),a+=(_.dive-a)*as(8,p),o.rotation.set(.9*a+.012*kn(x*43)*Lo(1,.4+_.speed/9),l,.01*kn(x*37)),!1}},plane({own:n,add:e,dab:t,group:i,body:s,car:r}){let o=[[1.95,-.5,-1.7,.53],[4.15,-.24,-.22,.46]],l=[],a=new oi().setFromRotationMatrix(new Jn().makeBasis(new me(0,0,1),new me(-1,0,0),new me(0,-1,0))),h=new oi,y=[1,-1].map(w=>{let E=i(s,[w*.92,1.16,0]),M=i(E);M.scale.x=w,t(n+"Wing",M,[.92,1.16,0]);for(let[A,S,d,b]of o){let N=i(M,[A,S,d+.1]);N.scale.setScalar(b/.53),e(n+"Fan",N),l.push(N)}return E}),g=e(n+"Gear",s),p=0,x=0,_=0,T=0,f=1,m=0;return(w,E,M)=>{let A=M.fun>0?1-M.fun/1.6:0;return m+=w*(M.sky?15:5+(M.fun>0?12:0)),l.forEach((S,d)=>{S.rotation.z=m+d}),x+=(M.dive-x)*as(12,w),_+=((M.party?.34*kn(E*7):M.sky?.045+.022*kn(E*2.1)+.05*Ou(M.steer):.012*kn(E*1.7))-_)*as(9,w),p=_*(1-x),y.forEach((S,d)=>{S.rotation.set(0,0,p),h.copy(S.quaternion).slerp(a,Po(x)),d&&h.set(h.x,-h.y,-h.z,h.w),S.quaternion.copy(h),S.position.y=1.16+1.4*Po(x)}),T=M.sky&&A?Po(A/.86)*2*es*(M.spin||1):0,s.rotation.z=T,s.position.set(1.75*kn(T),1.75*(1-Af(T))+(T?4.6*kn(Lo(1,A/.9)*es):0),0),f+=((M.sky?0:1)-f)*as(3,w),g.visible=f>.03,g.position.y=.55*(1-f),g.scale.y=Ar(.05,f),!1}},digger({c:n,own:e,add:t,dab:i,group:s,fine:r,root:o,car:l}){let a=s(l.halves[0].shell,oy),h=s(a,r_),y=s(h,cA);i(e+"Boom",a,oy),i(e+"Dipper",h,oy.map((b,N)=>b+r_[N])),t(e+"Bucket",y);let g=0,p=0,x=0,_=0,T=0,f=0;l.arm=a,l.bucket=y;let m=26,w=1.32,E=.345,M=2*es*E+4*w,A=t(e+"Pad",o).geometry;o.children.pop();let S=[0,1].map(b=>{let N=new xs(A,r,m*2);return N.frustumCulled=!1,N.instanceMatrix.setUsage(Vl),l.halves[b].g.add(N),N}),d=new Qr;return(b,N,R)=>{f+=R.speed*b;let C=Lo(1,R.speed/9),O=R.dive,D=R.fun>0?1-R.fun/1.6:0,I=D?Po(D/.26)*(1-Po((D-.56)/.4)):0,z=D?Po((D-.28)/.3)*(1-Po((D-.86)/.14)):0,G=as(9,b),B=R.party&&!D?.5+.5*kn(N*6):R.lift||0;g+=(B-g)*as(5.5,b),p+=((R.swing||0)-p)*as(5,b);let[j,H,k]=uA(Xr(g,-1,I)*(1-O));x+=(j+.03*kn(N*1.3)+.02*C*kn(N*9)+.3*O-x)*as(14,b),_+=(H+.04*kn(N*1.3+1)+.5*O-_)*as(14,b),T+=(k+.04*kn(N*1.7)+.95*z-T)*G,a.rotation.set(-x,-R.steer*.35-.42*p,0),h.rotation.x=_,y.rotation.x=-T;let J=[0,0];for(let V=0;V<m*2;V++){let q=(V%m/m*M-f)%M;q<0&&(q+=M);let X,ce,fe;if(q<2*w)X=2*E,ce=w-q,fe=0;else if(q<2*w+es*E){let se=(q-2*w)/E;X=E+E*Af(se),ce=-w-E*kn(se),fe=se}else if(q<4*w+es*E)X=0,ce=-w+q-2*w-es*E,fe=es;else{let se=(q-4*w-es*E)/E;X=E-E*Af(se),ce=w+E*kn(se),fe=es+se}let u=ce<n.cut?0:1;d.position.set(V<m?-.82:.82,X+.075,ce),d.rotation.set(fe,0,0),d.updateMatrix(),S[u].setMatrixAt(J[u]++,d.matrix)}return S.forEach((V,q)=>{V.count=J[q],V.instanceMatrix.needsUpdate=!0}),!1}}};var{sin:Gs,cos:c_,max:u_,min:hA,abs:h_,exp:fA,PI:Sc}=Math,Cf=(n=0,e=0,t=0)=>new me(n,e,t),If=(n,e)=>1-fA(-n*e),Pf=(n,e,t)=>n+(e-n)*t,Lf=.55,Df={mate:[0,2.76,.86],driver:[0,2.66,-.22]},dA=[[-1,-.9],[1,-.9],[-1,2],[1,2]],pA=[0,.5,.55,.05];function f_(n){let e=new Ct,t=new Ct,i=new Ct,s=new Ct,r=[Cf(),Cf(),Cf(),Cf()],{coat:o}=fl("dino"),l=Xp({front:3.4,back:3.2,low:1.2,high:1.6}),a={lump:.5,freq:.2},h={lump:.4,freq:.6},y=(M,A,S,d=[0,0,0])=>{let b=new mt(Uu(n.get(M),o),l.mat(A,d.map(N=>N*Lf),Lf));return b.frustumCulled=!1,S.add(b),b},g=(M,A,S)=>{let d=new mt(n.get(M),A);return d.frustumCulled=!1,S.add(d),d};e.add(t,s),t.scale.setScalar(Lf),t.add(i),y("rideBody",a,i),y("dinoNeck",{...a,neck:r},i,[0,2,-3]);let p=new Ct;p.rotation.order="YXZ",i.add(p),y("dinoHead",h,p,[0,8.3,-4.9]);let x=g("dinoJaw",vt({...h,round:!0}),p);x.position.y=-.08;let _=dA.map(([M,A])=>{let S=new Ct;return S.position.set(M,3,A),y("rideLeg",a,S,[M,3,A]),t.add(S),S}),T=g("saddle",vt({lump:.4,freq:.5,round:!0}),s),f=Cf(0,8.3,-4.9),m=0,w=0,E=0;return e.visible=!1,{root:e,deck:s,head:p,coat:l,hide(M){let A=M.rideBody,S=M.saddle,d=A.pos.length/3;return{pos:new Float32Array([...A.pos.map(b=>b*Lf),...S.pos]),idx:new Uint32Array([...A.idx,...[...S.idx].map(b=>b+d)])}},colour(M){T.geometry=n.get("saddle",{blanket:M})},step(M,A,{speed:S,steer:d,up:b,brace:N,shock:R,party:C,look:O,dive:D=0,low:I=!1}){let z=N?0:hA(1,S/9),G=S>.4&&!N?.9+z*1.75:0,B=Math.floor(m*2);m+=G*M;let j=.12+.46*z,H=b>.4&&!N;_.forEach((ce,fe)=>{let u=(m+pA[fe])*2*Sc,se=N?(fe<2?.1:-.1)+.03*Gs(A*2.3+fe%2*Sc):H?fe<2?Pf(.75,1.5,D):-.75:G?Gs(u)*j:0;ce.rotation.x+=(se-ce.rotation.x)*If(H?9:30,M),ce.position.y=3+(H||!G?0:u_(0,c_(u))*.42*z)});let k=G?h_(Gs(m*2*Sc+.6)):0,J=k*.34*z+.05*Gs(A*2.1);i.position.y=J,i.rotation.set(G?.035*z*Gs(m*4*Sc):0,0,.03*z*Gs(m*2*Sc)),s.position.y=J*Lf,s.rotation.set(i.rotation.x*.8,0,i.rotation.z*.8);let V=.55*Gs(A*.7)*u_(0,Gs(A*.23)),q=O!==null?O:-d*1.5+V;E+=(q-E)*If(4,M),f.x+=(-Gs(E)*2.6-f.x)*If(5,M),f.y+=((R?9:(I?6.6:8.3)+.35*Gs(m*4*Sc)*z+.15*Gs(A*1.4))-f.y)*If(8,M),f.z=Pf(I?-5.3:-4.9,-4.2,h_(Gs(E))),D&&(f.x*=1-D,f.y=Pf(f.y,3.7,D),f.z=Pf(f.z,-7.2,D),E*=1-D),p.position.copy(f);let X=R?.35:-.12+.1*Gs(m*4*Sc+1)*z;return p.rotation.set(X,E*.9,.06*Gs(A*1.9)),w+=((R||C?.55+.2*Gs(A*14):.1+.05*Gs(A*2.4))-w)*If(14,M),x.rotation.x=-w,r[0].set(0,3.55,.1),r[3].copy(f),r[2].set(f.x+Gs(E)*1.9,f.y+.7*(1-D),f.z+c_(E)*2.2),r[1].set(f.x*.12,Pf(I?5.9:6.6,3.7,D),-2.7),G&&!H&&Math.floor(m*2)!==B}}}var{sin:Vt,cos:zi,max:Sn,min:ss,abs:ti,exp:kf,sign:Rr,hypot:wl,atan2:Ps,asin:p_,random:Mc,floor:Nf,PI:xi}=Math,or=(n=0,e=0,t=0)=>new me(n,e,t),Rn=(n,e,t)=>n<e?e:n>t?t:n,Gi=(n,e)=>1-kf(-n*e),ls=(n,e,t)=>n+(e-n)*t,Si=n=>(n=Rn(n,0,1),n*n*(3-2*n)),Sl={hip:[.27,.6,.04],arm:[.36,1.02,-.2],tail:[0,.72,.3],neck:[0,1.22,-.06],jaw:[0,.2,-.14]},$p=1.12,ay=or(0,.5,-.05),ly=or(0,-.52,-.95),mA=or(0,-.47,-.57),d_=[p_(-.52/ly.length()),ly.length()],gA=new oi().setFromAxisAngle(or(1,0,0),-xi/2);function yA(n){let e=vt({lump:.4,freq:.6,round:!0,rider:!0}),t=new Ct,i=new Ct,s=(R,C)=>{let O=new Ct;return O.position.set(...R),C.add(O),O},r=(R,C,O)=>{let D=new mt(n.get(R),e);return D.frustumCulled=!1,O&&(D.scale.x=-1),C.add(D),D};t.scale.setScalar($p),t.add(i),r("babyBody",i);let o=s(Sl.tail,i),l=s(Sl.neck,i),a=s(Sl.jaw,l);r("babyTail",o),r("babyHead",l),r("babyJaw",a);let h=r("babyLids",l);o.rotation.order=l.rotation.order="YXZ";let y=r("eggTop",l);y.scale.setScalar(.66),y.position.set(.04,.34,.1),y.rotation.set(-.12,.4,-.1);let g={babyPuffer:"babyBeanie",babyCoat:"babyHood"},p=(R,[C,O,D],I)=>[-1,1].map(z=>{let G=s([z*C,O,D],I);return r(R,G,z<0),G}),x=p("babyLeg",Sl.hip,t),_=p("babyArm",Sl.arm,i),T=p("babyWing",[.17,1.16,.2],i),f=Object.keys(g).map(R=>[r(R,i),r(g[R],l),...[0,1].map(C=>r(R+"Arm",_[C],!C))]),m=0,w=0,E=0,M=0,A=2,S=0,d=0,b=0,N=or();return{root:t,head:l,cap:y,mouth:N,skin:e,wear(R){f.forEach((C,O)=>C.forEach((D,I)=>{D.visible=O===R&&(I!==1||!y.visible)}))},land(R=1){M=R},step(R,C,{speed:O,up:D,rise:I=0,trick:z=0,kind:G=0,swim:B=0,want:j=0,look:H=[0,0],glad:k=!1,steer:J=0,eating:V=!1,fly:q=0,hold:X=0,sit:ce=0}){let fe=Nf(m);m+=(2.7+.12*Sn(0,I))*R*(q>.02?1:0),T.forEach((Xe,we)=>{let Ce=we?1:-1,ot=Vt(m*2*xi);if(Xe.visible=q>.02,!Xe.visible)return;let Ne=1.32*Si(q)*(1+.25*Vt(ss(1,q)*xi));Xe.scale.setScalar(Sn(.01,Ne)),Xe.rotation.set(.1+.22*zi(m*2*xi),0,Ce*(.3+.78*ot)*q+Ce*1.2*(1-q))});let u=ss(1,O/7),se=D>.12&&!B&&X<.5&&ce<.5,qe=B?2:O>.4?1.7+u*2:0,Ke=Nf(w*2);w+=qe*R;let je=w*2*xi,Et=1-u;M*=kf(-6*R);let Pt=M*zi(M*9)*.22+(se?-Rn(I*.02,-.1,.12):0)-.02*Vt(C*2.6)*Et,bt=se||B?0:ti(Vt(je))*.13*u+(k?ti(Vt(C*8))*.2:0);t.scale.set($p*(1+Pt*.55),$p*(1-Pt),$p*(1+Pt*.55)),i.position.y=bt;let Rt=se?-.1:-.2*u-.09*Sn(X,ce);return i.rotation.set(ls(Rt,.5,B),0,.07*Vt(je)*u-J*.16+(k?.1*Vt(C*8):0)),x.forEach((Xe,we)=>{let Ce=je+we*xi,ot=B?Vt(Ce)*.7+.5:se?ls(we?.7:-.5,-.55+.28*Vt(C*7+we*xi),q):qe?Vt(Ce)*.95*u:0;Xe.rotation.x+=(ot*(1-Sn(X,ce))-Xe.rotation.x)*Gi(se?12:40,R),Xe.position.y=Sl.hip[1]+(se||B||!qe?bt*.8:Sn(0,zi(Ce))*.2*u),Xe.position.z=Sl.hip[2]+(se?0:.03)}),_.forEach((Xe,we)=>{let Ce=we?1:-1,ot=V?0:k?2.5+.35*Vt(C*13+we):se?ls(1.9,1.5+.15*Vt(C*5+we),q):0,Ne=ot||(X>.5?.74:ce>.5?.36+.22*Ce*J:B?1+.7*Vt(je+we*xi):.35+.45*Vt(je+we*xi)*u+.08*Vt(C*2.2+we));Xe.rotation.x+=(Ne-Xe.rotation.x)*Gi(V?34:16,R),Xe.rotation.z+=((ot?Ce*.55:X>.5?0:ce>.5?Ce*-.52:Ce*.22)-Xe.rotation.z)*Gi(12,R)}),b+=(k?9:2.6+5*u)*R,o.rotation.set(-.1+(se?ls(-.35,.34,q):0)+.1*Vt(je*2)*u,(.22+.16*u+(k?.3:0))*Vt(b)+J*.35,0),S+=(Rn(H[0],-1.1,1.1)-S)*Gi(7,R),d+=(Rn(H[1],-.5,.6)-d)*Gi(7,R),l.position.y=Sl.neck[1]+bt*.12,l.rotation.set(-i.rotation.x*.85+d+.06*Vt(je*2+.8)*u+(k?.16:0),S-J*.2,.09*Vt(C*1.7)*Et-i.rotation.z*.7),E+=(Sn(j,k?.55:.07+.05*Vt(C*2.4))-E)*Gi(22,R),a.rotation.x=-E,(A-=R)<0&&(A=1.6+Mc()*3.2),h.visible=A<.12,i.updateWorldMatrix(!0,!0),N.set(0,.22,-.62).applyMatrix4(l.matrixWorld),q>.5&&Nf(m)!==fe?"flap":!se&&!B&&!!qe&&Nf(w*2)!==Ke}}}function m_(n,{G:e,ute:t,scene:i,shade:s,camera:r,coins:o,coinX:l,coinS:a,ours:h,ahead:y,roadX:g,roadSlope:p,gap:x,fork:_,act:T,sound:f,level:m,rivers:w,FOLLOW:E,END:M}){let A=yA(n),{root:S}=A,d=(L,te=i)=>{let ae=new mt(n.get(L),A.skin);return ae.frustumCulled=!1,ae.visible=!1,te.add(ae),ae},b=new Ct,N=new Ct;i.add(b),b.add(N),N.add(S),b.visible=!1;let R=d("eggWhole"),C=[d("eggTop"),d("eggBottom")].map(L=>({m:L,t:9,v:or(),r:or()})),O=or(),D=or(),I=.66,z=[.3,.12],G=new Ct,B=new Ct,j=null;N.add(G,B),G.visible=B.visible=!1;let H=(L,te)=>{if(L.children.length)return!0;if(!te.every(ae=>n.has(ae)))return!1;for(let ae of te){let pe=new mt(n.get(ae),A.skin);pe.frustumCulled=!1,L.add(pe)}return!0},k=L=>Sn(.001,L*(1+.35*Vt(ss(1,L)*xi))),J=new Ct,V=[or(),or(),or(),or()],q=(()=>{let ae=[],pe=[],re=[],Z=[],ue=[[255,238,196],[238,78,58]];for(let ze=0;ze<=44;ze++)for(let Y=0;Y<=7;Y++){let Se=Y/7*2*xi,Le=.052*(1+.16*Vt(Se*2+ze*1.1));if(ae.push(Le*zi(Se),ze/44*8,Le*Vt(Se)),pe.push(127*zi(Se),0,127*Vt(Se),127),re.push(...ue[Nf((Se/xi+ze*.36)%2)],255),ze&&Y){let Oe=ze*8+Y,Qe=Oe-7-1;Z.push(Qe-1,Oe-1,Qe,Qe,Oe-1,Oe)}}let ee=new mt(Wt({pos:new Float32Array(ae),nrm:new Int8Array(pe),col:new Uint8Array(re),idx:new Uint16Array(Z)}),vt({lump:.4,freq:1.4,neck:V}));return ee.material.side=to,ee.frustumCulled=!1,ee.visible=!1,i.add(ee),ee})();N.add(J),J.visible=!1;let X=12,ce=1.5,fe=12,u={on:!1,player:!1,idle:99,x:0,y:0,press:0,wing:!1,fly:0,up:!1,spring:!1,po:0,hops:!1,dip:0,big:!1,kart:0,slide:0,slew:0,spun:0,way:1,bang:0,ram:0,next:0,run:6,o:-3,vs:0,vo:0,h:0,vh:0,yaw:0,kind:0,air:0,long:.85,twist:0,eat:0,chew:0,hatch:-1,capT:0,swim:0,wet:!1,happy:0,side:-1,target:null,leapt:null,squeak:0,ride:0,bump:0,held:0,whip:null,mouth:A.mouth,root:b,tot:A,egg:R,get size(){return e.sky?e.sky.tot:1},fresh(L,te){Object.assign(u,{on:L,idle:u.player?0:99,vs:0,vo:0,h:te?13:0,vh:te?-1:0,yaw:0,twist:0,eat:0,chew:0,swim:0,wet:!1,happy:te?1.6:0,side:-1,run:e.run+5.5,o:e.mode==="title"?0:-3.2,target:null,leapt:null,ride:0,bump:0,held:0,whip:null,fly:0,up:!1,po:0,hops:!1,dip:0,big:!1,slide:0,slew:0,spun:0,bang:1,ram:0,next:e.time+9,kart:te&&e.car==="dodgem"&&e.mode!=="title"?1:0,hatch:L&&!te&&e.mode!=="title"&&!e.sky?0:-1,press:0,air:te?.01:0,long:1.2,kind:0}),A.cap.visible=u.hatch>=0,u.capT=0;for(let ae of C)ae.t=9;R.visible=!1,b.visible=L&&u.hatch<0,s.visible=!1,b.scale.setScalar(u.size),N.position.set(0,0,0),N.rotation.set(0,0,0),J.visible=q.visible=!1,N.rotation.order="XYZ",e.river&&(Object.assign(u,{run:e.run-7.1,o:0,v:e.speed,h:te?13:0,whirl:0,arc:null,kart:0,hatch:-1,sway:0,fell:0,pick:0}),A.cap.visible=!1,G.visible=B.visible=!1,b.visible=L),e.sky&&(Object.assign(u,{run:e.run+24,o:-7,h:30,vh:0,loop:0,fly:0,air:1,happy:1.2}),S.position.set(0,0,0),G.visible=B.visible=!1)},join(){if(!(u.on||e.stage!=="go")){if(u.fresh(!0,!1),e.sky){u.side=e.o>0?-1:1,u.o=e.o+u.side*7,f.whee();return}u.side=e.o>0?-1:1,u.run=e.run+7*e.f,u.o=Rn(e.o+u.side*3.4,-6,6),u.hatch=-.55,f.whee()}},takes(L,te,ae,pe){if(!u.on||u.leapt||e.stage!=="go"&&e.stage!=="shop")return!1;let re=u.hatch>-.9,Z=re?R.position:b.position,ue=ti(te-Z.x),ee=ti(ae+Z.z),ze=Z.y;return e.sky?ue<5&&ee<5&&ti(ze+4.4-pe)<(L.kind==="loon"?7.5:5.5)&&(L.kind!=="loon"||L.low):re?u.hatch>-.15&&L.kind!=="loon"&&ue<1.4&&ee<1.4&&pe<2.7:L.kind==="loon"?L.low&&ue<1.9&&ee<1.9&&u.h>.35||ue<1&&ee<1.3&&ze+2.8>pe-1.9&&ze<pe+.8:L.kind==="high"||u.ride>.3?ue<1.4&&ee<1.4&&ze+2.8>pe-.85&&ze<pe+1.1:ue<1.5&&ee<1.5&&ze<pe+(u.up||u.hops?2.6:1.1)},bite(L,te,ae,pe){A.head.worldToLocal(D.copy(te)).sub(ay);let re=Sn(.01,D.length());L.big=ae,L.way=[Ps(D.x,-D.z),p_(Rn(D.y/re,-1,1)),re],L.turned=(L.turned||new oi).setFromEuler(pe)},gulp(L,te,ae,pe){let re=Si(te/.72),Z=Rn((te-.72)/.28,0,1),ue=ls(ls(L.big,.45,re),.16,Z),ee=.54*ue,[ze,Y,Se]=L.way,Le=ze*(1-re),Oe=ls(Y,d_[0],re);te<.92&&(u.eat=.05);let Qe=Sn(ls(Se,d_[1],re),.64+ee+.21*Sn(0,zi(Le)*zi(Oe+.22))**3+.4*Sn(0,Vt(Oe))**4),nt=Qe*Vt(Oe),_t=Sn(Qe*zi(Oe),(.54+ee)*Si((nt+2.25)/.35)*Si((-.35-nt)/.3));return A.head.localToWorld(ae.set(_t*Vt(Le),nt,-_t*zi(Le)).lerp(mA,Z).add(ay)),A.head.getWorldQuaternion(pe).multiply(gA),pe.slerp(L.turned,1-re),ue},over:(L,te,ae,pe,re)=>u.on&&b.visible?Sn(te,ls(te,b.position.y+2.95*u.size+.62*pe,Si((2.5-wl(L-b.position.x,ae-b.position.z)/u.size)/1.2)*Si(re*5))):te,lips:L=>A.head.localToWorld(L.copy(ly).add(ay)),out:or(0,0,-1),ate(){u.eat=0,u.chew=.42,u.happy=Sn(u.happy,0),f.nibble()},hop(L=1){if(u.on){if(e.sky){u.squeak<=0&&(f.squeak(u.kind),u.squeak=.16),u.loop>0||(u.loop=1.1,u.kind=(u.kind+1)%4,f.whee()),A.cap.visible&&Ee();return}if(u.hatch>=0){u.hatch=Sn(u.hatch,.9);return}if(u.squeak<=0&&(f.squeak(u.kind),u.squeak=.16),u.hops){u.big=!0,u.eat=Sn(u.eat,.2);return}u.h<.05||u.swim>.5?(u.vh=7.4*L,u.h=Sn(u.h,.01),u.air=.001,u.long=2*u.vh/17,u.kind=(u.kind+1)%4,u.swim>.5&&T.drops(O.copy(b.position).setY(.2),9,2.6),u.capT>1.5&&A.cap.visible&&Ee()):u.twist<=0&&(u.twist=.5),u.eat=Sn(u.eat,.2)}},step(L,te){if(!u.on)return;let ae=e.mode!=="title",pe=e.back?-1:1,re=(u.run-e.run)*e.f,Z=u.o-e.o;for(u.squeak-=L,u.idle+=L,(ti(u.x)>.25||ti(u.y)>.25||u.press||u.wing||u.spring)&&(u.idle=0);u.press>0;)u.press--,u.hop();for(let et of C)c(et,L);if(e.sky){ne(L,te);return}if(e.river){Re(L,te);return}if(u.hatch>-.9&&(U(L,te,re),u.hatch>=0||R.visible))return;let ue=u.player&&u.idle<fe,ee=e.stage==="chest"||e.stage==="open"||e.stage==="end",ze=m().cutting,Y=e.stage==="shop",Se=0,Le=0,Oe=e.stage!=="go"||ze;ue&&ae&&!ee&&!ze?(Se=u.x*pe,Le=-u.y*pe*e.f):ae&&!Oe&&([Se,Le]=Xe(re));{let et=u.up;u.up=ue&&ae&&!ee&&!ze&&!Y&&u.wing&&u.ride<=0&&!u.leapt&&e.stage==="go"&&(u.h>.02||u.vh>0),u.up&&!et&&(f.whee(),T.count("fly"),u.capT>.8&&A.cap.visible&&Ee())}{let et=u.hops;u.hops=ue&&ae&&!ee&&!ze&&!Y&&u.spring&&!u.up&&u.ride<=0&&!u.leapt&&e.stage==="go"&&u.swim<.5&&!(u.wet&&u.h<.05)&&H(G,["pogo","pogoSpring"]),u.hops&&!et&&(u.dip=0,u.big=!1,u.h<.05&&Et(7.4),f.twang(1.3),T.count("pogo"),u.capT>.8&&A.cap.visible&&Ee())}let Qe=u.leapt?u.kart>.5:ae&&e.car==="dodgem"&&u.ride<=0&&!u.hops&&u.po<.4&&H(B,["carDodgemTot"]);Qe&&u.kart<.02&&!B.visible&&f.pop(),u.kart+=Rn((Qe?1:0)-u.kart,-L/.22,L/.32),u.spun=Sn(0,u.spun-L),u.bang-=L;let nt=u.kart>.5;if(!ae){we(L,te,0,e.speed);return}if(u.leapt||e.stage==="leap"||e.stage==="gone"){P(L,te);return}if(ee||ze||Y){let et=ee?[e.place===2?4.2:He[0],He[1]]:Y?[9.5,5.4]:[8.4,-2.6],Tt=et[1]+(ue&&ee?u.x*.8:0),an=Tt-u.o,St=et[0]-re,rn=wl(an,St),fn=ss(7,rn*4);u.vs+=((rn>.05?St/rn*fn*e.f:0)-u.vs)*Gi(10,L),u.vo+=((rn>.05?an/rn*fn:0)-u.vo)*Gi(10,L),u.run+=u.vs*L,u.o+=u.vo*L,Rt(L,-8,8),we(L,te,u.vo,u.vs);return}let _t=e.f*e.speed*(e.turn>0?zi(e.spin)*e.f:1),Ve=ss(X,(M-3.4-e.run)*e.f>0&&e.f>0?Sn(ce,M-(e.place===2?4.4:3.6)-e.run):X),Ft=e.tall,gt=Ft?13:7.6,at=_t+Le*7*e.f,$t=Se*8.4,En=re;u.spun>.35&&(at=ls(at,_t,.8),$t*=.2);let qn=Rn(En,nt?-.3:ce,Ve)-En;qn&&(at=_t+e.f*Rn(qn*5,-14,16)+(Rr(qn)===Rr(Le)?Le*3*e.f:0));let xe=Sn(3.4,r.aspect*.4245*(Sn(En,0)+8.6)-1.5),We=E*e.o,Me=Sn(-ss(7,m().edge(-1,u.run)+.4),e.peek>.3?-9:We-xe),Ae=ss(ss(7,m().edge(1,u.run)+.4),e.peek>.3?9:We+xe),xt=Ft?2.5:2.1,ut=!nt&&En<gt&&En>-e.reach[1]-.8;if(ut&&ti(Z)<xt){let et=ti(Se)>.3?Rr(Se):Z?Rr(Z):u.side;(et>0?Ae-e.o<xt+.1:e.o-Me<xt+.1)&&(et=-et),et*Z<0&&En<e.reach[0]+.8?(at=_t+e.f*9,$t=-et*Sn(0,1.9-ti(Z))*6):$t=et*Sn(ti($t),6.5+(e.vo*et>0?ti(e.vo):0))}u.o<Me?$t=Sn($t,ss(9,(Me-u.o)*5)):u.o>Ae?$t=ss($t,Sn(-9,(Ae-u.o)*5)):$t=Rn($t,(Me-u.o)*6,(Ae-u.o)*6),ut&&ti(Z)<xt&&(u.o<=Me+.2||u.o>=Ae-.2)&&(at=_t+e.f*9);{let et=nt?Rn(($t-u.vo)*.1*e.f,-.75,.75):0;u.slew+=(70*(et-u.slide)-7.5*u.slew)*L,u.slide+=u.slew*L}if(u.vs+=(at-u.vs)*Gi(nt?4:9,L),u.vo+=($t-u.vo)*Gi(nt?3.4:11,L),u.run+=u.vs*L,u.o+=u.vo*L,nt&&(u.o<Me-.2||u.o>Ae+.2)){let et=u.o<Me?1:-1;u.o=et>0?Me-.2:Ae+.2,u.vo*et<0&&(u.vo*et<-3.5&&f.bonk(.4),u.vo*=-.55)}if(ti(Z)>1&&(u.side=Rr(Z)),nt)qe(L,Me,Ae);else{let et=(u.run-e.run)*e.f,Tt=u.o-e.o;if(et>-e.reach[1]&&et<e.reach[0]&&ti(Tt)<1.65)if(u.o>Ae-.3&&Tt>0||u.o<Me+.3&&Tt<0)u.run+=e.f*(e.reach[0]-et)*Gi(12,L);else{let an=Rr(Tt||u.side)*1.65-Tt;u.o+=ti(an)<.5?an:an*Gi(16,L)}}u.ride>0||Rt(L,Me,Ae),we(L,te,u.vo,u.vs)},showAll(L){q.visible=L,b.visible=R.visible=s.visible=A.cap.visible=L;for(let te of C)te.m.visible=L;G.visible=L&&H(G,["pogo","pogoSpring"]),L&&G.scale.setScalar(1)}},se=(L,te,ae)=>{let pe=ti(zi(L)),re=ti(Vt(L)),Z=(pe+re-1)*.75;return[pe*ae+re*te-Z,pe*te+re*ae-Z]};function qe(L,te,ae){let pe=e.s+u.run-e.run,re=u.o-e.o,Z=(u.run-e.run)*e.f,[ue,ee]=se(t.rotation.y+Math.atan(p(e.s)),1.94,1.3),[ze,Y]=se(b.rotation.y+Math.atan(p(pe)),1.38,1.04),Se=ue+ze-ti(re),Le=ee+Y-ti(Z);if(Se<=0||Le<=0||e.turn>0)return;let Oe=Rr(re)||u.side,Qe=Rr(Z)||1,nt=Se<Le,_t=ss(nt?Se:Le,14*L),Ve=nt?(e.vo-u.vo)*Oe:(e.speed-u.vs*e.f)*Qe;if(nt?(Oe>0?u.o>ae-.2:u.o<te+.2)?T.shove(-Oe*_t,0):u.o+=Oe*_t:u.run+=Qe*e.f*_t,Ve>3&&u.bang<=0){let Ft=Rn(Ve,5,12),gt=Ve>8.5?2:1,at=nt?Rr(Z||.1)*Oe:Rr(re||.1)*Qe;u.bang=1.8,u.ram=0,u.spun=1.25,u.way=at*gt,u.happy=.9,nt?(u.vo=Oe*(Ft*.75+2),T.knock(-Oe*(Ft*.5+1.5),.88)):(u.vs=e.f*(e.speed+Qe*(Ft*.7+4)),T.knock(-(Rr(re)||1)*1.5,Qe>0?.5:1.1)),T.spinOut(-at*gt),O.copy(b.position).lerp(t.position,.45).setY(.75),T.burst(O,18,6),T.puffs(O,5),f.bonk(1),f.giggle(.25),f.squeak(3),T.count("bang");return}if(Ve>0)if(nt){let Ft=(e.vo+u.vo)/2;u.vo=Ft+Oe*1.4,T.shove(0,Ft-Oe*1-e.vo)}else u.vs=e.f*(e.speed+Qe*1.5)}let Ke=2.3,je=.72,Et=L=>{u.swim>.5&&T.drops(O.copy(b.position).setY(.2),9,2.6),u.vh=L,u.h=Sn(u.h,.01),u.air=.001,u.long=2*L/17,u.kind=(u.kind+1)%4},Pt=(L,te)=>Rn((L+8.5*te*te)/te,5,10.8),bt=Et;function Rt(L,te,ae){let pe=e.s+u.run-e.run,re=g(pe)+u.o,Z=-pe,ue=!1,ee=()=>u.h<.05&&u.vh<=0,ze=(Le,Oe)=>{re+=Le,Z+=Oe,u.o+=Le,u.run-=Oe};u.bump=Sn(0,u.bump-L);for(let Le of m().solid()){let Oe=re-Le.x,Qe=Z-Le.z,nt=wl(Oe,Qe),_t=Le.r+.5+(e.river?.85:.45*u.kart);if(nt>14)continue;if(!Le.tall&&Le.low<1&&Le.top>.3){if(nt<Le.r+.25&&u.vh<0&&u.h>Le.top-1.1&&u.h<Le.top+.1){u.h=Le.top,Et(7.2),u.happy=Sn(u.happy,.3),Le.hit&&Le.hit(Le.who),f.boing(),u.bump<=0&&(f.giggle(),u.bump=1.2),T.count("tot");continue}if(ee()){let En=-u.vs,qn=u.vo*u.vo+En*En,xe=qn>1?-(Oe*u.vo+Qe*En)/qn:9;if(xe>.1&&xe<je&&wl(Oe+u.vo*xe,Qe+En*xe)<Le.r){Et(Pt(Le.top+.12,xe));continue}nt<_t&&Et(9.6)}}if(nt>=_t||u.h>Le.top-(Le.tall?.15:.5)||u.h+1.7<Le.low)continue;nt<.02&&(Oe=.02,Qe=0,nt=.02);let Ve=Oe/nt,Ft=Qe/nt,gt=u.vo*Ve-u.vs*Ft,at=_t-nt<.4?1:Gi(30,L);ue=!0,ze(Ve*(_t-nt)*at,Ft*(_t-nt)*at),gt<0&&(u.vo-=gt*Ve,u.vs+=gt*Ft);let $t=u.o>ae-.7?-1:u.o<te+.7?1:ti(Ve)>.12?Rr(Ve):u.o>e.o?1:-1;ze($t*8*L*(1-ti(Ve)),0),Le.tall&&gt<-3&&u.bump<=0&&(u.bump=.6,ee()&&Et(4.4),u.vo+=Ve*5,f.boing(),f.squeak(1),Le.hit&&Le.hit(Le.who,re),T.count("totBump"))}u.held=ue?u.held+L:Sn(0,u.held-L*2),u.held>.75&&u.h<1&&e.stage==="go"&&(u.held=0,Et(15.5),f.whee());let Y=m().whip(re),Se=u.whip;if(u.duck=Y&&u.up&&ti(Y.z-Z)<7?Sn(0,Y.y+1.1-Ke):0,u.whip=Y?Y.z-Z:null,Y&&Se!==null&&ee()){let Le=(u.whip-Se)/Sn(L,.001),Oe=Le?-u.whip/Le:9;Oe>.08&&Oe<.6&&Y.y<3.4&&(Et(Rn((Y.y+.9+8.5*Oe*Oe)/Oe,7,12.5)),f.giggle(),T.count("totOver"))}}let Xe=L=>{if(u.kart>.9&&!u.wet&&!e.wet&&!m().tied&&(e.time>u.next&&(u.next=e.time+11+Mc()*8,u.ram=2.2,f.squeak(3)),u.ram>0))return u.ram-=e.time-(u.last||e.time),u.last=e.time,[Rn((e.o-u.o)*.8,-1,1),Rn((.4-L)*.5,-1,1)];u.last=e.time;let te=null,ae=1e9;for(let Z of o){if(Z.gone||Z.fly>=0||Z.pay>=0||Z.drop<1||!h(Z)||Z.kind==="high"||Z.kind==="loon"&&!Z.low)continue;let ue=y(Z)-L;if(ue<-.5||ue>26)continue;let ee=ue+(Z.baby?0:9)+ti(Z.o-u.o)*.7;ee<ae&&(ae=ee,te=Z)}te&&te.kind==="loon"&&y(te)-L<2.6&&u.h<.05&&ti(te.o-u.o)<1.6?u.hop():u.h<.05&&e.time>(u.again||0)&&(u.again&&u.hop(.85),u.again=e.time+5+Mc()*6);let pe=te?te.o:e.o+u.side*3.4;for(let Z of m().solid()){let ue=e.s+u.run-e.run,ee=(-ue-Z.z)*e.f,ze=Z.x-g(ue);Z.tall&&ee>0&&ee<8&&Z.low<1.6&&ti(pe-ze)<Z.r+1&&(pe=ze+(u.o>ze?1:-1)*(Z.r+1.2))}let re=5.2+1.6*Vt(e.time*.6);return[Rn((pe-u.o)*.7,-.85,.85),Rn((re-L)*.4,-.8,.8)*1]};function we(L,te,ae,pe){let re=T.sky();A.wear(re.snow?0:re.wet?1:-1);let Z=e.s+u.run-e.run,ue=e.mode!=="title",ee=ue&&w(e).some(et=>ti(u.run-et.at)<4.6),ze=e.stage!=="go"&&ue;if(!ue){let et=e.reach[0]>7;u.run=e.run+(et?9.8:Ye[0]),u.o=et?1.5:Ye[1]}ee!==u.wet&&(u.wet=ee,f.splash(),T.drops(O.copy(b.position).setY(.2),12,3));let Y=ee&&u.h<.3&&u.kart<.5?1:0;if(u.swim+=(Y-u.swim)*Gi(10,L),ee&&(u.drip=(u.drip||0)-L)<0&&(u.drip=.06,T.drops(O.set(b.position.x+(Mc()-.5)*.9,.12,b.position.z+.4),1,1.4,!0)),u.fly+=((u.up?1:0)-u.fly)*Gi(u.up?8:6,L),u.fly<.02&&!u.up&&(u.fly=0),u.up)u.vh+=(Rn((Ke+(u.duck||0)+.18*Vt(te*3.1)-u.h)*4.5,-5,7.5)-u.vh)*Gi(7,L),u.h=Sn(.03,u.h+u.vh*L),u.air+=L;else if(u.hops)u.vh>0&&u.h>.02&&(u.dip=0),u.dip>0?(u.h=u.vh=0,(u.dip-=L)<=0&&(u.dip=0,f.twang(u.big?1.5:1+.12*(u.kind%3)),bt(u.big?10.4:8.6),u.big=!1)):(u.vh-=17*L,u.h+=u.vh*L,u.air+=L,u.h<=0&&(u.h=u.vh=0,u.air=0,u.dip=.17,f.pat(),T.puffs(O.copy(b.position),2)));else if((u.h>0||u.vh>0)&&(u.vh-=17*(1-.45*u.fly)*L,u.h+=u.vh*L,u.air+=L,u.h<=0)){let et=-u.vh;u.h=u.vh=0,u.air=0,A.land(ss(1,et/7)),ee?(T.drops(O.copy(b.position).setY(.2),10,2.8),f.splash()):(f.pat(),T.puffs(O.copy(b.position),3))}let Se=g(Z)+u.o,Le=p(Z),Oe=wl(pe,ae),Qe=ue&&(e.party>0||u.happy>0||u.ride>.9)&&u.h<.05&&!u.hops;u.po+=Rn((u.hops?1:0)-u.po,-L/.2,L/.22),u.happy-=L,u.eat-=L,u.chew-=L,u.twist=Sn(0,u.twist-L),A.cap.visible&&(u.capT+=L);let nt=ue?Oe>1.2?Ps(-(Le*pe+ae),pe):ze||e.speed<.5?Ps(-(r.position.x-Se),-(r.position.z+Z)):u.yaw:.12*Vt(te*.8);u.yaw+=Ps(Vt(nt-u.yaw),zi(nt-u.yaw))*Gi(Oe>1.2?12:6,L);let _t=u.air>0?Rn(u.air/u.long,0,1):0,Ve=u.kind===1&&_t?-2*xi*Si((_t-.1)/.8):0,Ft=(u.kind===2&&_t?2*xi*Si((_t-.05)/.85):0)+(u.twist>0?2*xi*Si(1-u.twist/.5):0);b.position.set(Se,u.h-.72*u.swim+.07*u.swim*Vt(te*5),-Z),b.rotation.set(0,u.yaw+Ft-u.slide*u.kart+(u.spun>0?u.way*2*xi*(1-(u.spun/1.25)**2.2):0),0),u.out.set(-Vt(u.yaw),0,-zi(u.yaw));let gt=Ve-.42*u.fly*(u.up?1:u.fly)+.05*u.fly*Vt(te*3.1);N.position.y=.95*(1-zi(gt)),N.position.z=-.95*Vt(gt),N.rotation.x=gt,N.rotation.z=-(.28*u.fly+.2*u.po)*Rn(ae/8,-1,1)*e.f+.1*u.kart*Rn(u.slide,-.6,.6),b.visible=!0;let at=u.dip>0?.3*Vt(xi*(1-u.dip/.17)):0,$t=k(u.po),En=Si(u.kart);if(S.position.set(0,z[0]*En+I*ss(1,$t)-at,z[1]*En),G.visible=u.po>.01,G.visible){G.scale.setScalar($t);let[et,Tt]=G.children;et.position.y=-at/$t,Tt.scale.y=1-at/.52}B.visible=u.kart>.01,B.visible&&(B.scale.setScalar(k(u.kart)),B.rotation.set(.012*Vt(te*23),0,.016*Vt(te*17)));let qn=e.fly&&e.fly.on?1:0;if(u.ride+=Rn(qn-u.ride,-L/.5,L/.35),u.ride>0){D.set(...e.perch).applyMatrix4(t.matrixWorld);let et=Si(u.ride);b.position.lerp(D,et),b.position.y+=1.6*Vt(et*xi),u.h=0}let xe=null,We=9;if(ue&&!ze)for(let et of o){if(et.gone||et.fly>=0||!h(et)||et.kind==="high")continue;let Tt=wl(a(et)-Z,et.o-u.o);Tt<We&&(a(et)-Z)*e.f>-.5&&(We=Tt,xe=et)}let Me=.5*Vt(te*.9)*Sn(0,Vt(te*.31)),Ae=0;if(xe){D.set(l(xe)-Se,0,Z-a(xe));let et=Ps(-D.x,-D.z)-u.yaw;Me=Ps(Vt(et),zi(et)),Ae=xe.kind==="loon"?.35:0}ue||(Me=-.75+.2*Vt(te*.7),Ae=.05);let xt=A.step(L,te,{fly:u.fly,hold:u.po,sit:u.kart,speed:Oe*(1-Sn(u.po,u.kart)),up:u.h,rise:u.vh,swim:u.swim,want:u.eat>0?.72:xe&&We<(u.chew>0?2.4:4)?.5:u.chew>0?.3*ti(Vt(u.chew*15)):0,look:[Me,Ae],glad:Qe,steer:Rn(ae/9,-1,1)*e.f,eating:u.eat>0||!!xe&&We<2.3});xt&&ue&&(xt==="flap"?f.flap():f.patter(u.foot=!u.foot));let ut=Sn(0,u.h);s.visible=u.swim<.4&&u.ride<.3,s.position.set(Se+qt*ut,.056,-Z+nn*ut),s.rotation.y=u.yaw,s.scale.setScalar(Rn(1-ut*.1,.6,1)*(1+.42*u.kart))}let Ce=or(),ot=or(),Ne=1.5;function Re(L,te){if(!H(J,["carBoatDonut"]))return;let ae=e.mode!=="title",pe=e.river.line*(ae?1:.66),re=e.stage==="go"||!ae,Z=u.player&&u.idle<fe&&ae,ue=e.stage==="chest"||e.stage==="open"||e.stage==="end",ee=e.stage==="leap"||e.stage==="gone",ze=e.f,Y=T.sky(),Se=e.fly&&e.fly.on,Le=()=>u.h<.05&&u.vh<=0;A.wear(Y.snow?0:Y.wet?1:-1),J.visible=!0,T.pole(Ce);let Oe=e.run-Ce.z-e.s,Qe=Ce.x-g(-Ce.z);u.happy-=L,u.eat-=L,u.chew-=L,u.twist=Sn(0,u.twist-L);let nt=!1,_t=0;if(Z&&re)_t=u.x*(e.back?-1:1);else if(!ae)_t=.42+.5*Vt(te*.55);else if(re){let Gt=(u.run-e.run)*ze,Dt=null,Dn=1e9;for(let xn of o){if(xn.gone||xn.fly>=0||xn.pay>=0||xn.drop<1||!h(xn)||xn.kind==="high"||xn.kind==="loon"&&!xn.low)continue;let Bt=y(xn)-Gt;if(Bt<0||Bt>20||ti(xn.o-e.o)>pe+1)continue;let F=Bt+(xn.baby?0:5);F<Dn&&(Dn=F,Dt=xn)}_t=Dt?Rn((Dt.o-e.o)/(pe*.86),-1,1):.75*Vt(te*.8),Dt&&Dt.kind==="loon"&&y(Dt)-Gt<3.4&&Le()&&ti(Dt.o-u.o)<1.9?u.hop():Le()&&e.time>(u.again||0)&&(u.again&&u.hop(.85),u.again=e.time+5+Mc()*6)}{let Gt=u.up;u.up=Z&&e.stage==="go"&&u.wing&&!Se&&(u.h>.02||u.vh>0),u.up&&!Gt&&(f.whee(),T.count("fly")),u.fly+=((u.up?1:0)-u.fly)*Gi(u.up?8:6,L),u.fly<.02&&!u.up&&(u.fly=0)}{let Gt=Z&&u.spring&&e.stage==="go";Gt&&!u.hops&&(f.whee(),T.count("whirl")),u.hops=Gt,u.whirl+=Gt?7.5*L:(Math.round(u.whirl/(2*xi)+.2)*2*xi-u.whirl)*Gi(5,L)}let Ve=.25-m().edge(-1,u.run),Ft=m().edge(1,u.run)-.25;if(ee){if(nt=rt(L),nt){b.visible=s.visible=q.visible=!1,T.wash(0,0,0,0);return}}else if(Se){u.arc=null;let Gt=Gi(3.2,L),Dt=Sn(0,Ce.y-3.1),Dn=Sn(0,(u.py??Ce.y)-3.1);u.run+=Oe-(u.pr??Oe),u.h+=Dt-Dn,u.o+=(Qe+.5*Vt(te*2.1)-u.o)*Gt,u.run+=(Oe-ze*3.35-u.run)*Gt,u.h=Sn(0,u.h+(Dt-u.h)*Gt),u.vh=0,u.v=0,u.vo=0,u.happy=.3}else if(e.turn>0){u.arc||(u.arc={d:u.run-e.run,o:u.o,h:u.h},f.squeak(2),T.drops(O.copy(b.position).setY(Fi+.1),12,3),u.happy=1.6);let Gt=Si(1-e.turn/Ne),Dt=u.arc;u.run=e.run+ls(Dt.d,-Dt.d,Gt),u.o=Rn(ls(Dt.o,e.o,Gt),Ve,Ft),u.h=Dt.h*(1-Gt)+5.6*Vt(xi*Gt),u.vh=0,u.vo=0,u.v=e.speed}else{u.arc&&(u.arc=null,u.h=0,u.v=e.speed,Ue(1));let Gt=ss(1,.35+e.speed/9),Dt=Rn(ue?4.2+Qe*.3:e.stage==="shop"?-3.4:Qe+pe*Vt(_t*1.12),Ve,Ft);if(u.vo+=((ue?5:Z?9:6.5)*(Dt-u.o)-(ue?3.4:3.3)*u.vo)*L*Gt*(u.h>.3?.5:1),u.vo=Rn(u.vo,-11,11),u.o+=u.vo*L,u.o<Ve||u.o>Ft){let le=u.o<Ve?1:-1,Te=le>0?Ve-u.o:u.o-Ft;u.o+=le*ss(Te,Sn(10*L,-u.vo*le*L)),u.vo*le<0&&(u.vo*le<-3.2&&(f.boing(),T.drops(O.copy(b.position).setY(Fi+.1),8,2.6),u.happy=Sn(u.happy,.4)),u.vo*=-.5)}let Dn=Rn(u.o-Qe,-pe*.95,pe*.95);u.o=Qe+Dn;let xn=(Oe-u.run)*ze,Bt=Math.sqrt(Sn(1,pe*pe-Dn*Dn)),F=ue?Dn>3.1?-1.9:2:ti(Dn)>2.8?.4:2;if(u.v*=kf(-.8*L),xn-=u.v*L,ue&&Dn>3.1&&(xn+=(F-xn)*Gi(2.4,L)),xn>Bt&&(xn=Bt+(xn-Bt)*kf(-14*L),u.v=Sn(u.v,e.speed)),xn<F&&(xn+=(F-xn)*(1-kf(-(ue?6:26)*L)),u.v=ss(u.v,e.speed)),u.run=Oe-ze*xn,e.y>.7&&!u.sway&&Le()&&(u.sway=.3),u.sway>0&&(u.sway-=L)<=0&&(u.sway=0,Le()&&Et(6.6)),u.vs=ze*e.speed,e.stage==="go"&&Rt(L,Ve,Ft),u.up)u.vh+=(Rn((3.3+(u.duck||0)+.25*Vt(te*2.6)-u.h)*4,-5,7)-u.vh)*Gi(6,L),u.h=Sn(.03,u.h+u.vh*L),u.air+=L;else if((u.h>0||u.vh>0)&&(u.vh-=17*(1-.6*u.fly)*L,u.h+=u.vh*L,u.air+=L,u.h<=0)){let le=-u.vh;u.h=0,u.vh=le>5?le*.36:0,u.air=u.vh?.001:0,u.kind=0,Ue(ss(1,le/7))}}if(!ee&&!Se&&!(e.turn>0)&&u.h<1){let Gt=u.o-e.o,Dt=2.6-ti(Gt),Dn=4.3-(e.run-u.run)*ze;Dt>0&&Dn>0&&Dn<7.4&&(Dn<Dt?u.run-=ze*ss(Dn,14*L):u.o+=(Rr(Gt)||1)*ss(Dt,14*L))}u.pr=Oe,u.py=Ce.y;let gt=e.s+u.run-e.run,at=g(gt)+u.o,$t=u.h<.12,En=$t?ss(1,e.speed/10):0,qn=Fi-.3+u.h+.03*Vt(te*2.7+1)+En*(.05+.07*ti(Vt(te*7.3))),xe=ue?Ps(-(r.position.x-at),-(r.position.z+gt)):Ps(-(Ce.x-at),-(Ce.z+gt));u.yaw+=Ps(Vt(xe-u.yaw),zi(xe-u.yaw))*Gi(ue?4:14,L);let We=u.air>0&&u.h>0&&!u.up?Rn(u.air/u.long,0,1):0,Me=(u.kind%2&&We?2*xi*Si(We/.92):0)+(u.twist>0?2*xi*Si(1-u.twist/.5):0)+u.whirl;b.visible=!0,b.scale.setScalar(1),b.position.set(at,qn,-gt),b.rotation.set(0,u.yaw+Me,0),u.out.set(-Vt(u.yaw),0,-zi(u.yaw));let Ae=zi(Me),xt=Vt(Me),ut=ee?u.leapt.nose:.1*En+Rn(u.vh*.035,-.25,.3)+(Se?.25:0)+($t?.025*Vt(te*2.1):0),et=-.045*Rn(u.vo,-8,8)*ze-.25*u.fly*Vt(te*2.2)+($t?.03*Vt(te*1.6):0);N.rotation.set(ut*Ae+et*xt,0,et*Ae-ut*xt),N.position.set(0,0,0),S.position.set(0,.1,.16);let Tt=null,an=9;if(ae&&re)for(let Gt of o){if(Gt.gone||Gt.fly>=0||!h(Gt)||Gt.kind==="high")continue;let Dt=wl(a(Gt)-gt,Gt.o-u.o);Dt<an&&(a(Gt)-gt)*ze>-.5&&(an=Dt,Tt=Gt)}let St=.5*Vt(te*.9)*Sn(0,Vt(te*.31)),rn=0;if(Tt){let Gt=Ps(-(l(Tt)-at),a(Tt)-gt)-b.rotation.y;St=Ps(Vt(Gt),zi(Gt)),rn=Tt.kind==="loon"?.35:0}let fn=e.party>0||u.happy>0||!ae&&Vt(te*.7)>.55;A.step(L,te,{fly:Si(u.fly),sit:1,speed:0,up:u.h,rise:u.vh,want:u.eat>0?.72:Tt&&an<(u.chew>0?2.4:4)?.5:u.chew>0?.3*ti(Vt(u.chew*15)):u.h>.6?.55:0,look:[St,rn],glad:fn,steer:Rn(u.vo/9,-1,1)*ze,eating:u.eat>0||!!Tt&&an<2.3})==="flap"&&Z&&f.flap(),J.updateWorldMatrix(!0,!1),ot.set(-1.66*Vt(u.yaw),.44-1.66*-ut,-1.66*zi(u.yaw)).add(b.position);let wn=ot.distanceTo(Ce),Un=Rn((pe-1.2-wn)*.35,.05,1.3);q.visible=!(ee&&u.leapt&&u.leapt.t>2.15),V[0].copy(Ce),V[3].copy(ot),V[1].lerpVectors(Ce,ot,.33),V[2].lerpVectors(Ce,ot,.67),V[1].y-=Un,V[2].y-=Un;let ln=Fi+.03;if(u.h<2)for(let Gt of[V[1],V[2]])Gt.y=Sn(Gt.y,ln);if(s.visible=!Se&&!(ee&&u.leapt&&u.leapt.t>1.7),s.position.set(at+qt*Sn(0,u.h),Fi+.02,-gt+nn*Sn(0,u.h)),s.rotation.y=u.yaw,s.scale.setScalar(Rn(1-u.h*.06,.6,1)*1.62),T.wash(at,-gt,Ps(-(p(gt)*ze*e.speed+u.vo),ze*e.speed||.001),$t&&!ee?Si((e.speed-.6)/7):0),$t&&e.speed>3&&(u.drip=(u.drip||0)-L)<0){u.drip=.5/e.speed;let Gt=Mc()<.5+Rn(u.vo*.1,-.4,.4)?1:-1;T.drops(O.set(at+Gt*1.35,Fi+.1,-gt+(Mc()-.5)*1.6),1,1.3+ti(u.vo)*.25,ti(u.vo)<3)}}let Ue=L=>{A.land(L),T.drops(O.copy(b.position).setY(Fi+.12),5+9*L,1.8+1.6*L),L>.3&&f.splash()};function rt(L){u.leapt||(u.leapt={t:0,o:u.o,run:u.run,nose:0});let te=u.leapt,ae=te.t;te.t+=L;let pe=te.t,re=Rn((pe-1.45)/.9,0,1);return ae<1.45&&pe>=1.45&&(f.squeak(2),Ue(1)),u.happy=1,u.vo=0,u.run=ls(te.run,M-.75,Si(re*1.15)*.5+.5*ss(1,re*1.15)),te.nose=.35*Vt(ss(1,re*2)*xi)-1.45*Si((re-.42)/.34),u.o=ls(te.o,0,Si(re)),u.h=re<=0?0:re<.5?(e.high+7.4)*Vt(re*xi):ls(e.high+7.4,e.high+.4,((re-.5)/.5)**2),u.vh=re>0&&re<.5?6:0,u.whirl=2*xi*Si(re/.5),re>=1}function ne(L,te){let{k:ae,wide:pe,tot:re}=e.sky,Z=e.back?-1:1,ue=u.player&&u.idle<fe,ee=e.stage==="go",ze=e.stage==="chest"||e.stage==="open"||e.stage==="end",Y=(u.run-e.run)*e.f,Se=u.o-e.o,Le=T.sky(),Oe=0,Qe=0;if(A.wear(Le.snow?0:Le.wet?1:-1),u.leapt||e.stage==="leap"||e.stage==="gone"){Ot(L,te);return}if(ue&&ee)Oe=u.x*Z,Qe=-u.y*Z*e.f;else if(ee){let ln=null,Gt=1e9;for(let Dt of o){if(Dt.gone||Dt.fly>=0||Dt.pay>=0||Dt.drop<1||!h(Dt)||Dt.kind==="high"||Dt.kind==="loon"&&!Dt.low)continue;let Dn=y(Dt)-Y;if(Dn<0||Dn>80)continue;let xn=Dn+(Dt.baby?0:30)+ti(Dt.o-u.o)*3;xn<Gt&&(Gt=xn,ln=Dt)}Oe=Rn(((ln?ln.o:e.o+u.side*5)-u.o)*.7,-1,1),Qe=Rn((18+4*Vt(te*.5)-Y)*.1,-1,1)}let nt=e.f*e.speed*(e.turn>0?zi(e.spin)*e.f:1),_t=ee?Rn(Y,-9,33):19,Ve=ze?0:Rn(u.o,-9.2,9.2),Ft=nt+Qe*22*e.f,gt=Oe*8;_t!==Y&&(Ft=nt+e.f*Rn((_t-Y)*2,-30,34)),(ze||Ve!==u.o)&&(gt=Rn((Ve-u.o)*3,-9,9)),u.vs+=(Ft-u.vs)*Gi(6,L),u.vo+=(gt-u.vo)*Gi(6,L),u.run+=u.vs*L,u.o+=u.vo*L,ti(Se)>1.5&&(u.side=Rr(Se));let at=Si((4.6-ti(Se))/1.6)*Si((Y+26)/5)*Si((25-Y)/5),$t=Si((13-ti(Y))/4)*Si((10.5-ti(Se))/1.5),En=Sn(0,-Se*pe*e.f*Vt(t.rotation.z+e.lean*3.2)),qn=ze?ae*3.5:Sn(ae*2.05,at*ae*5.4,$t*(ae*1.75+En))+(ue&&u.wing&&ee?8:0)+.7*Vt(te*1.9),xe=u.h;u.h+=(qn-u.h)*Gi(3.6,L),u.vh=(u.h-xe)/Sn(L,.001),u.fly=ss(1,u.fly+L*3),u.loop=Sn(0,(u.loop||0)-L),u.happy-=L,u.eat-=L,u.chew-=L,A.cap.visible&&(u.capT+=L)>2&&Ee();let We=e.s+u.run-e.run,Me=g(We)+u.o*pe,Ae=u.vs,xt=ze?Ps(-(r.position.x-Me),-(r.position.z+We)):ti(Ae)>2?Ps(-(p(We)*Ae+u.vo*1.2),Ae):u.yaw;u.yaw+=Ps(Vt(xt-u.yaw),zi(xt-u.yaw))*Gi(6,L);let ut=u.loop>0?Si(1-u.loop/1.1):0,et=u.kind%2?-2*xi*ut:0,Tt=u.kind%2?0:2*xi*ut*(u.kind?1:-1),an=-.42*(ze?.2:1)+et+Rn(u.vh*.012,-.2,.2);b.scale.setScalar(re),b.visible=!0,b.position.set(Me,e.alt+u.h+(ut?3*Vt(ut*xi):0),-We),b.rotation.set(0,u.yaw,0),u.out.set(-Vt(u.yaw),0,-zi(u.yaw)),N.rotation.set(an,0,Tt-.45*Rn(u.vo/8,-1,1)*e.f),N.position.set(.95*Vt(N.rotation.z),.95*(1-zi(an)*zi(N.rotation.z)),-.95*Vt(an));let St=null,rn=26;if(ee)for(let ln of o){if(ln.gone||ln.fly>=0||!h(ln)||ln.kind==="high")continue;let Gt=wl(a(ln)-We,(ln.o-u.o)*pe);Gt<rn&&(a(ln)-We)*e.f>-1&&(rn=Gt,St=ln)}let fn=.4*Vt(te*.9),wn=.1;if(St){let ln=Ps(-(l(St)-Me),a(St)-We)-u.yaw;fn=Ps(Vt(ln),zi(ln))}A.step(L,te,{fly:Si(u.fly),speed:0,up:2,rise:Rn(u.vh*.3,-3,5),want:u.eat>0?.72:St&&rn<14?.5:u.chew>0?.3*ti(Vt(u.chew*15)):0,look:[fn,wn],steer:Rn(u.vo/9,-1,1)*e.f,eating:u.eat>0||!!St&&rn<9})==="flap"&&ee&&ue&&f.flap();let Un=e.alt+u.h;s.visible=!0,s.position.set(Me+qt/.6*1.41*Un,.056,-We+nn/.6*1.41*Un),s.rotation.y=u.yaw,s.scale.setScalar(re*1.2)}function Ot(L,te){let{wide:ae,tot:pe}=e.sky;u.leapt||(u.leapt={t:0,o:u.o,run:u.run,y:e.alt+u.h});let re=u.leapt,Z=re.t;re.t+=L;let ue=Rn((re.t-.05)/1.35,0,1);if(Z||f.squeak(2),ue>=1){b.visible=s.visible=!1;return}u.run=ls(re.run,M-.5,Si(ue*1.15)),u.o=ls(re.o,0,Si(ue*1.15));let ee=e.s+u.run-e.run;b.scale.setScalar(pe),b.position.set(g(ee)+u.o*ae,ue<.5?ls(re.y,re.y+7,Vt(ue*xi)):ls(re.y+7,e.high-2,((ue-.5)/.5)**2),-ee),b.rotation.set(0,Ps(re.o*ae,Sn(3,M-re.run)),0),N.rotation.set(-2*xi*Si((ue-.15)/.6),0,0),N.position.set(0,.95*(1-zi(N.rotation.x)),-.95*Vt(N.rotation.x)),s.visible=!1,A.step(L,te,{fly:1-Si((ue-.5)*3),speed:0,up:2,rise:2,want:.6})}let qt=0,nn=0;u.light=L=>{qt=-L[0]*.6,nn=-L[2]*.6};let Ye=[5.3,-.5],He=[4.6,3.9];function Ee(){A.cap.visible=!1;let L=C[0];A.cap.getWorldPosition(L.m.position),Object.assign(L,{t:0,k:.74}),L.v.set(u.side*2.4,5.5,-e.speed*e.f*.9),L.r.set(5,2,-4),L.m.rotation.set(0,0,0),L.m.visible=!0}function c(L,te){if(L.t>2.4){L.m.visible=!1;return}L.t+=te,L.v.y-=15*te,L.m.position.addScaledVector(L.v,te),L.m.position.y<.1&&L.v.y<0&&(L.m.position.y=.1,L.v.set(L.v.x*.6,-L.v.y*.4,L.v.z*.55),L.r.multiplyScalar(.5)),L.m.rotation.x+=L.r.x*te,L.m.rotation.y+=L.r.y*te,L.m.rotation.z+=L.r.z*te,L.m.scale.setScalar(L.k*Rn((2.4-L.t)*2.5,.001,1))}function U(L,te,ae){let pe=u.hatch;u.hatch+=L;let re=u.hatch,Z=1.12,ue=e.speed*e.f;u.run+=(ue+Rn(5.5-ae,-3,3)*e.f)*L;let ee=e.s+u.run-e.run,ze=g(ee)+u.o,Y=re<0?40*re*re:0,Se=re>0&&re<.3?.7*Vt(re/.3*xi):0;pe<0&&re>=0&&(f.thud(),T.puffs(O.set(ze,0,-ee),5)),u.roll=(u.roll||0)-ue*L/.9;let Le=re>.35?.22*Vt(re*38):0;R.visible=!0,R.scale.setScalar(Z),R.rotation.set(0,p(ee)*-1,Le);let Oe=.8*Z;if(R.rotation.x=re<1?u.roll%(2*xi):0,R.position.set(ze,Y+Se+Oe-Oe*zi(R.rotation.x),-ee-Oe*Vt(R.rotation.x)),b.visible=!1,s.visible=re>-.1,s.position.set(ze,.056,-ee),s.scale.setScalar(.72),s.rotation.y=0,re>1.25){R.visible=!1,u.hatch=-1,u.idle=u.player?0:99,u.vs=ue,u.happy=1.2,u.vh=7.4,u.h=.1,u.air=.001,u.long=.87,u.kind=0,u.yaw=p(ee)*-1;let Qe=C[1];Qe.m.position.set(ze,.2,-ee),Object.assign(Qe,{t:0,k:Z}),Qe.v.set(-u.side*1.6,3.2,-ue*.7),Qe.r.set(-3,1,3),Qe.m.rotation.set(0,0,0),Qe.m.visible=!0,A.cap.visible=!0,u.capT=0,f.crack(),f.squeak(0),T.burst(O.set(ze,1.2,-ee),12,5),T.count("hatch")}}function P(L,te){u.leapt||(u.leapt={t:0,o:u.o,run:u.run});let ae=u.leapt,pe=ae.t;ae.t+=L;let re=Rn((ae.t-.05)/.85,0,1);if(pe||f.squeak(2),re>=1){b.visible=s.visible=!1;return}let Z=ls(ae.run,M-.1,Si(re)),ue=ls(ae.o,0,Si(re));u.run=Z,u.o=ue;let ee=e.s+Z-e.run;u.h=0;let ze=re<.55?(e.high+4.6)*Vt(re/.55*xi/2):ls(e.high+4.6,e.high+.4,((re-.55)/.45)**2);b.position.set(g(ee)+ue,ze,-ee),b.rotation.set(0,Ps(-(0-ae.o),Sn(.5,M-ae.run)),0),N.rotation.x=-2*xi*Si((re-.15)/.7),N.position.set(0,.95*(1-zi(N.rotation.x)),-.95*Vt(N.rotation.x)),s.visible=!1,A.step(L,te,{speed:0,up:2,rise:2,want:.6,sit:u.kart})}return u}var Uf=[287,252];function g_(n){let[e,t]=Uf,i=new ma,s=new Ss(17,e/t,10,80),r={uHeave:[0,0,0,0],uHills:[0,0]};return function({things:l,hide:a=[],list:h,set:y,turn:g=.86}){let p=Math.min(4,h.length),x=Math.ceil(h.length/p),_=new Vs(e*p,t*x,{samples:4,minFilter:Oi,magFilter:Oi});n.properties.get(_).__useRenderToTexture=!1;let T=l.map(V=>[V,V.parent,V.position.clone(),V.quaternion.clone(),V.visible]),f=a.map(V=>[V,V.visible]),m={};for(let V in r)m[V]=ft[V].value.clone(),ft[V].value.set(...r[V]);let w=ft.uSunDir.value.clone(),E=ft.uMist.value,M=ft.uStorm.value,A=ft.uSnow.value;ft.uSunDir.value.copy(Yl),ft.uMist.value=ft.uStorm.value=ft.uSnow.value=0;for(let V of l)i.add(V),V.position.set(0,0,0),V.rotation.set(0,0,0),V.visible=!0;for(let V of a)V.visible=!1;let S=Math.PI+g,d=.26,b=new me(-Math.sin(S)*Math.cos(d),Math.sin(d),Math.cos(S)*Math.cos(d)),N=new me(0,1,0).cross(b).normalize(),R=b.clone().cross(N),C=[9,-9,9,-9],O=new eo,D=new me;i.updateMatrixWorld(!0),i.traverseVisible(V=>{if(!(!V.isMesh||V.material.uniforms.uP)){V.geometry.boundingBox||V.geometry.computeBoundingBox(),O.copy(V.geometry.boundingBox);for(let q=0;q<8;q++){D.set(q&1?O.max.x:O.min.x,q&2?O.max.y:O.min.y,q&4?O.max.z:O.min.z).applyMatrix4(V.matrixWorld);let X=D.dot(N),ce=D.dot(R);C[0]=Math.min(C[0],X),C[1]=Math.max(C[1],X),C[2]=Math.min(C[2],ce),C[3]=Math.max(C[3],ce)}}});let I=Math.max((C[1]-C[0])*t/e,C[3]-C[2])*1.06,z=I/2/Math.tan(8.5*Math.PI/180),G=N.clone().multiplyScalar((C[0]+C[1])/2).addScaledVector(R,(C[2]+C[3])/2);s.position.copy(G).addScaledVector(b,z),s.lookAt(G),s.near=z*.6,s.far=z*1.5,s.updateProjectionMatrix();let B=n.getClearColor(new gi),j=n.getClearAlpha(),H=n.autoClear,k=n.getRenderTarget();n.setClearColor(0,0),n.autoClear=!1,_.scissorTest=!0,h.forEach((V,q)=>{y(V);let X=q%p*e,ce=Math.floor(q/p)*t;_.viewport.set(X,ce,e,t),_.scissor.set(X,ce,e,t),n.setRenderTarget(_),n.clear(),n.render(i,s)}),n.setRenderTarget(k),n.setClearColor(B,j),n.autoClear=H;for(let[V,q,X,ce,fe]of T)q.add(V),V.position.copy(X),V.quaternion.copy(ce),V.visible=fe;for(let[V,q]of f)V.visible=q;for(let V in m)ft[V].value.copy(m[V]);ft.uSunDir.value.copy(w),ft.uMist.value=E,ft.uStorm.value=M,ft.uSnow.value=A;let J=new Uint8Array(e*p*t*x*4);return n.readRenderTargetPixelsAsync(_,0,0,e*p,t*x,J).then(()=>(_.dispose(),h.map((V,q)=>{let X=document.createElement("canvas");X.width=e,X.height=t;let ce=X.getContext("2d"),fe=ce.createImageData(e,t),u=q%p*e,se=Math.floor(q/p)*t,qe=fe.data;for(let Ke=0;Ke<t;Ke++)for(let je=0;je<e;je++){let Et=((se+t-1-Ke)*e*p+u+je)*4,Pt=(Ke*e+je)*4,bt=J[Et+3];if(!bt)continue;let Rt=255/bt;qe[Pt]=J[Et]*Rt,qe[Pt+1]=J[Et+1]*Rt,qe[Pt+2]=J[Et+2]*Rt,qe[Pt+3]=bt}return ce.putImageData(fe,0,0),X})))}}var xA=[.88,.604,.852,.8,.904,.768,.855,.788,.809,.843],Ec=(n,e)=>{let t=String(e);n.dataset.n!==t&&(n.dataset.n=t,n.setAttribute("aria-label",t),n.setAttribute("role","img"),n.replaceChildren(...[...t].map(i=>{let s=document.createElement("i"),r=xA[i];return s.className="digit",s.style.backgroundPosition=`${i*100/9}% 0`,s.style.margin=`-.1em ${((r-1.2)/2).toFixed(3)}em`,s})))};var Fs=n=>document.getElementById(n),{sin:Xs,cos:Jp,PI:Tc,min:Zp,max:y_,exp:v_,abs:x_}=Math,cy=(n,e)=>1-v_(-n*e),Kp=["hat","hair","top","legs"],vA={hat:Sr,hair:xu,top:rc,legs:vu};function __({kit:n,near:e,blob:t,ute:i,ride:s,pose:r,recolour:o,photos:l,portrait:a,shadow:h,toys:y,onDone:g,onCoins:p,worn:x}){let _=new ma,T=new Ss(17,16/9,1,200),f=Fs("builder"),m=new mt(new Yi(2,2),new hs({depthWrite:!1,depthTest:!1,uniforms:{a:{value:1.78},uDent:ft.uDent},vertexShader:"varying vec2 p; void main(){ p = position.xy; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:`uniform float a; uniform sampler2D uDent; varying vec2 p; void main(){ vec2 q = vec2(p.x * a, p.y); vec4 t = texture2D(uDent, q * 0.42 + 0.2), s = texture2D(uDent, q * vec2(0.10, 0.25) + 0.6); // rolled flat and patted down by hand, paler where the light falls
      float d = length((p - vec2(-0.49, 0.05)) * vec2(a, 1.15)) + (s.a - 0.5) * 0.5; vec3 c = mix(vec3(0.99, 0.87, 0.62), vec3(0.94, 0.65, 0.40), smoothstep(0.1, 1.5, d)); c = mix(c, vec3(0.86, 0.50, 0.33), smoothstep(-0.55, -1.25, p.y + (s.z - 0.55) * 0.3) * 0.8);
      gl_FragColor = vec4(c * (1.0 + dot(vec2(0.5) - t.xy, vec2(-0.6, 0.8)) * 0.62 + (t.z - 0.55) * 0.20), 1.0); }`}));m.renderOrder=-10,m.frustumCulled=!1,_.add(m);let w=vt({lump:.4,freq:.7,round:!0}),E=lf(e,w),M=new mt(n.get("stand"),vt({lump:.4,freq:.4,round:!0}));_.add(E.root,M);let A=new Yi(1,1);A.rotateX(-Tc/2);let S=new mt(A,yi(t,.8));S.position.y=.012,S.renderOrder=-4,M.renderOrder=-8,_.add(S);let d=new yh(3.7,40);d.rotateX(-Tc/2);let b=new mt(d,yi(null,.8));b.renderOrder=-4,_.add(b);let N=()=>{let{map:we,half:Ce,cell:[ot,Ne,Re,Ue]}=h(),rt=d.attributes.position,ne=I.zoom;b.material.uniforms.map.value=we;for(let Ot=0;Ot<rt.count;Ot++)d.attributes.uv.setXY(Ot,ot+Re*(rt.getX(Ot)*ne/Ce+1)/2,Ne+Ue*(rt.getZ(Ot)*ne/Ce+1)/2);d.attributes.uv.needsUpdate=!0},R=new me(0,-1,0),C=new me,O=new oi,D=new me,I={on:!1,who:0,t:0,air:0,up:0,pop:9,party:0,home:null,look:null,before:null,paint:"teal",turn:0,box:!1,back:!1,zoom:1,shot:""},z=(we,Ce)=>{let ot=document.createElement("div");ot.innerHTML=we;let Ne=ot.firstElementChild;return Ce.appendChild(Ne),Ne},G=Kp.flatMap((we,Ce)=>[-1,1].map(ot=>{let Ne=z(`<button class="arr r${Ce} ${ot<0?"l":""}" aria-label="${ot<0?"previous":"next"} ${we}"><img src="${f.dataset.arrow}" alt=""></button>`,f);return Ne.onclick=()=>Et(we,ot),Ne}));Kp.forEach((we,Ce)=>{let ot=z(`<img class="what r${Ce}" src="${f.dataset[we]}" alt="">`,f);ot.onclick=()=>Et(we,1)});let B=Array.from({length:12},(we,Ce)=>{let ot=z(`<button class="tile"><i></i><canvas width="${Uf[0]}" height="${Uf[1]}"></canvas><span></span></button>`,Fs("shelf"));return ot.onclick=()=>bt(Ce),ot}),H=["skin","tint","dye"].map(we=>{let Ce=Fs("pot-"+we);return Ce.onclick=()=>Rt(we),Ce}).map(we=>{let Ce=we.querySelector("canvas"),ot=Ce.getContext("2d"),Ne=new Image,Re="#fff",Ue=()=>{if(!Ne.naturalWidth)return;let[rt,ne]=[Ce.width,Ce.height];ot.globalCompositeOperation="source-over",ot.clearRect(0,0,rt,ne),ot.drawImage(Ne,0,0,rt,ne),ot.globalCompositeOperation="multiply",ot.fillStyle=Re,ot.fillRect(0,0,rt,ne),ot.globalCompositeOperation="destination-in",ot.drawImage(Ne,0,0,rt,ne)};return Ne.onload=Ue,Ne.src=Ce.dataset.pot,rt=>{rt!==Re&&(Re=rt,Ue())}}),k=[0,1,2].map(we=>{let Ce=Fs("who"+we);return Ce.onclick=()=>{I.who!==we&&(fe(),se(we),oo())},Ce});Fs("done").onclick=()=>{fe(),u(),g()},Fs("buy").onclick=Xe,Fs("tabpaint").onclick=()=>J(!1),Fs("tabtoys").onclick=()=>J(!0);let J=we=>{I.box!==we&&(fe(),I.box=we,I.back=!1,oo(),Ke())},V=we=>!we.price||Mt.owned.includes(we.id),q=we=>wu.find(Ce=>Ce.id===we&&!V(Ce)),X=()=>{let{id:we,like:Ce}=s().c;return we==="ute"?mr:[{id:wc},...mr.filter(ot=>ot.id!==Ce)]},ce=()=>I.who===2?mr.find(we=>we.id===I.paint&&!V(we)):I.look&&["hat","top","legs"].map(we=>q(I.look[we])).find(Boolean);function fe(){if(I.who===2){let{id:we}=s();ce()&&(I.paint=Su(we)),M2(we,I.paint),o(I.paint)}else if(I.look){for(let we of["hat","top","legs"])q(I.look[we])&&(I.look[we]=I.before[we]);Mt.looks[I.who]=I.look}}let u=()=>cc();function se(we){I.who=we,I.paint=Su(s().id),I.back=!1,we<2?(I.look={...Mt.looks[we]},I.before={...I.look},E.wear(I.look)):(I.look=null,o(I.paint)),E.root.visible=we<2,i.visible=we===2,I.pop=0,f.classList.toggle("car",we===2),k.forEach((Ce,ot)=>Ce.classList.toggle("on",ot===we)),Ke()}let qe=()=>{let{id:we}=s();if(we==="ute"||I.shot===we)return;I.shot=we;let Ce=X().map(ot=>ot.id);B.forEach(ot=>ot.children[1].getContext("2d").clearRect(0,0,...Uf)),l(Ce).then(ot=>{I.shot===we&&ot.forEach((Ne,Re)=>B[Re].children[1].getContext("2d").drawImage(Ne,0,0))},()=>{I.shot=""})};function Ke(){let we=I.who===2&&!I.box&&s().id!=="ute",Ce=I.who===2?X():wu,ot=ce(),Ne=I.who===2&&I.box;if(Fs("tabpaint").classList.toggle("on",!I.box),Fs("tabtoys").classList.toggle("on",I.box),a(Fs("who2").lastChild,s().id,I.who===2?I.paint:void 0),we&&qe(),B.forEach((Re,Ue)=>{if(Re.classList.toggle("snap",we),Re.classList.toggle("toy",Ne),Re.classList.toggle("shut",Ne&&!Mt.won.includes(Vr[Ue].id)),Ne){let{id:qt}=Vr[Ue],nn=Mt.won.includes(qt),Ye=nn?Ue:12;Re.firstChild.style.backgroundPosition=`${Ye%7*100/6}% ${Math.floor(Ye/7)*100}%, center`,Re.classList.toggle("on",nn&&x().includes(qt)),Re.lastChild.textContent="",delete Re.lastChild.dataset.n,Re.setAttribute("aria-label",nn?qt:"a present still to win");return}let rt=Ce[Ue],ne=Ue+(I.who===2?12:0),Ot=I.who===2?I.paint===rt.id:Kp.every(qt=>qt==="hair"||I.look[qt]===rt.wear[qt]);Re.firstChild.style.backgroundPosition=we?"":`${ne%6*20}% ${Math.floor(ne/6)*100/3}%`,Re.classList.toggle("on",Ot),V(rt)?(Re.lastChild.textContent="",delete Re.lastChild.dataset.n):Ec(Re.lastChild,rt.price),Re.setAttribute("aria-label",rt.id)}),I.look){let Re=rc[I.look.top],Ue=fr[Object.keys(Re.dye)[0]];[bu[I.look.skin],sc[I.look.tint],oc[I.look.dye]||Ue].forEach((rt,ne)=>H[ne](rt))}Fs("buy").style.display=ot?"":"none",ot&&(Ec(Fs("cost2"),ot.price),Fs("buy").classList.toggle("poor",Mt.coins<ot.price)),Ec(Fs("jar"),Mt.coins),Fs("heap2").style.transform=`translateY(${(100-96*Zp(1,Mt.coins/lc)**.9).toFixed(1)}%)`}let je=()=>{I.look?E.wear(I.look):o(I.paint),I.pop=0,Ke()};function Et(we,Ce){{let ot=Object.keys(vA[we]).filter(Re=>!q(Re)),Ne=ot.indexOf(I.look[we]);I.look[we]=ot[(Ne+Ce+ot.length)%ot.length]}I.air=we==="hair"?4:0,Ca(),je()}let Pt=["dog","flag","balloons","pinwheel","rockets","flowers"];function bt(we){if(I.who===2&&I.box){let{id:Ce}=Vr[we];if(!Mt.won.includes(Ce)){Cs();let Ne=B[we];Ne.classList.remove("no"),Ne.offsetWidth,Ne.classList.add("no");return}let ot=x().indexOf(Ce);for(let Ne of new Set([Mt.toys,x()])){let Re=Ne.indexOf(Ce);ot<0&&Re<0?Ne.push(Ce):ot>=0&&Re>=0&&Ne.splice(Re,1)}y.show(x()),I.back=Pt.includes(Ce),ot<0?(y.pop(Ce),Us()):Ca(),cc(),I.pop=0,Ke();return}if(I.who===2){let Ce=X()[we];if(I.paint===Ce.id&&!V(Ce))return Xe();I.paint=Ce.id}else{let Ce=wu[we];if(!V(Ce)&&Kp.every(ot=>ot==="hair"||I.look[ot]===Ce.wear[ot]))return Xe();Object.assign(I.look,Ce.wear,{dye:we?0:I.look.dye})}I.air=0,hc(),je()}function Rt(we){let Ce={skin:bu,tint:sc,dye:oc}[we].length;I.air=we==="tint"?4:0,we==="tint"&&I.look.hair==="bald"?I.look.hair="short":I.look[we]=(I.look[we]+1)%Ce,hc(),je()}function Xe(){let we=ce();if(!we)return;let Ce=ot=>{ot.classList.remove("no"),ot.offsetWidth,ot.classList.add("no")};if(Mt.coins<we.price){ea(),Ce(Fs("buy")),Ce(Fs("jar").parentNode);return}Mt.coins-=we.price,Mt.owned.push(we.id),p(),yf(Zp(8,we.price)),Qo(),I.party=2.2,I.pop=0,fe(),cc(),Ke()}return{S:I,scene:_,camera:T,redress(){I.look&&E.wear(I.look)},open(we=0){I.on=!0,we===2&&(I.box=!1),I.zoom=s().c.zoom||1,N(),I.t=0,I.air=I.up=0,I.home=i.parent,_.add(i),i.matrixAutoUpdate=!0,i.position.set(0,0,0),i.rotation.set(0,0,0),i.scale.set(1,1,1);for(let Ce of i.children)Ce.position.z=0,Ce.rotation.x=0;document.body.classList.add("build"),se(we)},close(){I.on=!1,I.home.add(i),i.visible=!0,document.body.classList.remove("build")},step(we){I.t+=we,I.pop+=we,I.party=y_(0,I.party-we);let Ce=I.t,ot=I.who===2,Ne=innerHeight,Re=Zp(Ne/100,innerWidth/178),Ue=ot?I.zoom:1,rt=ot?8.4*Ue:3.3,ne=ot?28.7*Ue:11.3;ft.uTime.value=Ce;let Ot=I.pop<.55?Xs(I.pop/.55*Tc):0,qt=I.pop<.9?.1*Xs(I.pop*16)*v_(-I.pop*4):0;if(ot)i.position.y=.22*Ot+(I.party>0?.2*x_(Xs(Ce*9)):0),i.scale.set(1-qt*.3,1+qt*.7,1-qt*.3),I.turn+=((I.back?1.75:0)-I.turn)*cy(3.5,we),r(we,Ce,I.party>0),y.step(we,Ce,3,0,.6*Xs(Ce*.8));else{let ae=Zp(1,I.pop/.75),pe=(1-(1-ae)*(1-ae))*Tc*2,re=I.party>0;E.root.rotation.y=Tc+.35+.42*Xs(Ce*.6)+(I.pop<.75?pe:0),E.root.position.y=.24*Ot+(re?.18*x_(Xs(Ce*9)):0),E.root.scale.set(1-qt*.5,1+qt,1-qt*.5),E.head.rotation.set(0,.1*Xs(Ce*.9),.05*Xs(Ce*1.7)),E.legs.rotation.y=0,E.sway(Ce,3+4*Ot),I.air=y_(0,I.air-we),I.up+=((I.air>0?1:0)-I.up)*cy(I.air>0?9:12,we),!I.air&&I.up<.02&&(I.up=0),E.air(I.up,Ce),E.arms.forEach((Z,ue)=>{let ee=ue?1:-1;re||I.pop<.5?C.set(ee*(.6+.2*Xs(Ce*16)),1,.1):ue&&Ce%9<1.6?C.set(.7+.3*Xs(Ce*9),1,-.15):C.set(ee*.62,-.8+.05*Xs(Ce*2.2),-.05),O.setFromUnitVectors(R,C.normalize()),Z.quaternion.slerp(O,cy(12,we))})}let nn=ot?3.75*Ue:.86;M.scale.set(nn,ot?1.6:1,nn),b.scale.set(Ue,1,Ue),S.scale.set(1.35,1,1.35),S.position.y=.014,S.visible=!ot,b.visible=ot,b.position.set(-$n[0]*i.position.y*.6,.03,-$n[2]*i.position.y*.6);let Ye=ot?Tc+.8+I.turn+(.55-.1*I.turn)*Xs(Ce*.45):.35,He=43.5/100*rt,Ee=ot?.3:.12,c=Jp(Ye),U=ot?Xs(Ye):-Xs(Ye),P=ot?-Xs(Ye):Xs(Ye),L=Jp(Ye),te=ot?1.75*Ue:1.3;T.aspect=innerWidth/Ne,T.fov=2*Math.atan(rt/2*(Ne/(100*Re))/ne)*180/Tc,T.near=ne*.7,T.far=ne*1.5,T.updateProjectionMatrix(),m.material.uniforms.a.value=T.aspect,D.set(c*He,te,U*He),T.position.set(D.x+P*ne*Jp(Ee),te+Xs(Ee)*ne,D.z+L*ne*Jp(Ee)),T.lookAt(D)}}}var{min:hP,max:_A,sin:Of,cos:b_,random:za}=Math,bA=n=>n<0?0:n>1?1:n,jp=n=>(n=bA(n),n*n*(3-2*n)),ar=(...n)=>new me(...n),w_={uSunC:ar(.56,.52,.54),uSkyC:ar(.46,.48,.58),uGndC:ar(.36,.25,.22),uRimC:ar(.34,.33,.42),uFogC:_a("#ad948f")},uy={uSunC:ar(.5,.46,.45),uSkyC:ar(.6,.59,.62),uGndC:ar(.46,.39,.36),uRimC:ar(.4,.38,.4),uFogC:_a("#dccdbb")},wA={uSunC:ar(.88,.88,.92),uSkyC:ar(.56,.62,.76),uGndC:ar(.46,.5,.6),uRimC:ar(.7,.76,.95),uFogC:_a("#e3e8ef")},S_=Qs[0].light,SA=uy.uFogC,M_=40;function Fu(n,e,t,i="vec3(0.055, 0.21, 0.44)",s="vec3(0.13, 0.36, 0.58)"){let r=Wt(n),o=new Sh;o.index=r.index,o.setAttribute("position",r.attributes.position),o.setAttribute("nrm",r.attributes.nrm),o.instanceCount=e;let l=new Float32Array(e*4),a=11;for(let y=0;y<l.length;y++)a=a*16807%2147483647,l[y]=y%4===3?((y-3)/4+.5)/e:a/2147483647;o.setAttribute("seed",new Ol(l,4));let h=new mt(o,new hs({uniforms:{uTime:ft.uTime,uL:ft.uL,uSunC:ft.uSunC,uSkyC:ft.uSkyC,uGndC:ft.uGndC,uFogC:ft.uFogC,uDent:ft.uDent,uBend:ft.uBend,uHeave:ft.uHeave,uHills:ft.uHills,uHigh:ft.uHigh,uRain:{value:0}},vertexShader:`attribute vec4 seed, nrm; uniform float uTime, uRain, uHigh; varying vec3 vN, vC; varying vec2 vT; varying float vF; ${op}
      vec2 around(vec2 p){ return vec2(mod(p.x - cameraPosition.x, 40.0) - 20.0 + cameraPosition.x, mod(p.y - cameraPosition.z, ${M_}.0) - 35.0 + cameraPosition.z); }
      mat2 turn(float a){ float c = cos(a), s = sin(a); return mat2(c, s, -s, c); }
      void main(){ vec3 w, N = nrm.xyz; ${t} vN = N; vT = (position.xy + position.zz * vec2(0.55, 0.45)) * 0.17 + seed.xz * 7.0; float shade = fract(seed.y * 23.0); vC = mix(${i}, ${s}, shade); vF = smoothstep(60.0, 260.0, distance(w, cameraPosition)) * 0.44; w = bend(w); gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.0); }`,fragmentShader:`uniform sampler2D uDent; uniform vec3 uL, uSunC, uSkyC, uGndC, uFogC; varying vec3 vN, vC; varying vec2 vT; varying float vF;
      void main(){ vec4 t = texture2D(uDent, vT); vec3 N = normalize(normalize(vN) + vec3(0.5 - t.x, 0.5 - t.y, t.x - 0.5) * 1.5); vec3 sun = clamp(dot(N, uL) * vec3(0.74, 0.80, 0.83) + vec3(0.26, 0.20, 0.17), 0.0, 1.0);
      vec3 c = vC * (0.80 + 0.4 * t.z) * (uSunC * sun * 1.25 + mix(uGndC, uSkyC, N.y * 0.5 + 0.5) + 0.07); gl_FragColor = vec4(sqrt(mix(c, uFogC, vF)), 1.0); }`}));return h.frustumCulled=!1,h.visible=!1,h}function E_({scene:n,M:e,world:t,camera:i}){let s=(q,X,ce,fe)=>`float big = fract(seed.x * 53.0); vec2 q = ${q===40?"around(seed.xz * 40.0)":`vec2(mod(seed.x * ${q}.0 - cameraPosition.x, ${q}.0) - ${q/2}.0 + cameraPosition.x, mod(seed.z * 120.0 - cameraPosition.z, 120.0) - 122.0 + cameraPosition.z)`}; float y = mod(seed.y * ${X}.0 - uTime * (14.0 + 5.0 * big), ${X}.0);
    float k = smoothstep(${ce}, distance(q, cameraPosition.xz)) * step(seed.w, uRain) * (0.75 + 0.5 * big) * ${fe}; vec3 p = position * vec3(0.15, 0.22 + 0.12 * fract(seed.z * 17.0), 0.15);
    mat2 spin = turn(seed.y * 40.0), tip = turn(-0.16 + (fract(seed.y * 37.0) - 0.5) * 1.1); p.xz = spin * p.xz; N.xz = spin * N.xz; p.xy = tip * p.xy; N.xy = tip * N.xy; w = vec3(q.x + y * 0.16, y + uHigh, q.y) + p * k;`,r=Fu(e.crumb,190,s(40,16,"2.5, 6.0","1.0")),o=Fu(e.crumbFar,460,s(120,30,"28.0, 40.0","2.2")),l=Fu(e.splat,90,`float t = uTime * 1.15 + seed.x * 7.0, id = floor(t), f = floor(fract(t) * 11.0) / 11.0; vec2 h = fract(sin(vec2(dot(vec2(id, seed.x), vec2(12.7, 311.7)), dot(vec2(id, seed.z), vec2(26.9, 183.3)))) * 4375.85), q = around(h * vec2(40.0, ${M_}.0));
    float on = step(seed.w, uRain) * smoothstep(3.0, 6.0, distance(q, cameraPosition.xz)), out1 = f < 0.05 ? 0.45 : f < 0.14 ? 0.85 : 1.0, k = on * out1 * (1.0 - smoothstep(0.40, 0.88, f)) * (0.20 + 0.13 * fract(seed.y * 91.0)); float tall = f < 0.05 ? 2.6 : f < 0.14 ? 1.3 : 0.8;
    mat2 spin = turn(h.x * 40.0); vec3 p = position; p.xz = spin * p.xz; N.xz = spin * N.xz; w = vec3(q.x, 0.02, q.y) + vec3(p.x, p.y * tall, p.z) * k;`),a=(q,X,ce)=>`float big = fract(seed.x * 53.0); vec2 q = ${q===40?"around(seed.xz * 40.0)":`vec2(mod(seed.x * ${q}.0 - cameraPosition.x, ${q}.0) - ${q/2}.0 + cameraPosition.x, mod(seed.z * 120.0 - cameraPosition.z, 120.0) - 122.0 + cameraPosition.z)`}; float high = ${q===40?"15.0":"30.0"}, y = mod(seed.y * high - uTime * (1.7 + 1.1 * big), high), a = uTime * (0.7 + 0.5 * big) + seed.y * 40.0;
    float k = smoothstep(${X}, distance(q, cameraPosition.xz)) * (0.7 + 0.6 * big) * ${ce}; vec3 p = position * vec3(0.17, 0.15, 0.17); mat2 spin = turn(a * 0.8), tip = turn(seed.x * 30.0 + a * 0.5); p.xz = spin * p.xz; N.xz = spin * N.xz; p.xy = tip * p.xy; N.xy = tip * N.xy; w = vec3(q.x + 0.7 * sin(a), y + uHigh, q.y + 0.6 * cos(a * 0.8)) + p * k;`,h=new xh(.55).attributes.position,y={n:h.count,pos:h.array,nrm:Int8Array.from({length:h.count*4},(q,X)=>X%4===3?127:h.array[(X>>2)*3+X%4]*254),col:new Uint8Array(h.count*4).fill(255),idx:Uint16Array.from({length:h.count},(q,X)=>X)},g=["vec3(0.74, 0.80, 0.92)","vec3(0.94, 0.96, 1.0)"],p=[Fu(e.crumbFar,200,a(40,"2.0, 5.0","1.0"),...g),Fu(y,420,a(120,"28.0, 40.0","1.2"),...g)],x=Fu(e.jungleLeafDot,34,"vec2 q = around(vec2(seed.x * 40.0 + uTime * (4.5 + 3.0 * seed.y), seed.z * 40.0 + uTime * 2.2)); float a = uTime * (2.4 + 2.0 * seed.y) + seed.x * 40.0, y = 0.5 + 3.6 * seed.y + 0.7 * sin(a * 0.6); vec3 p = position * (0.17 + 0.10 * fract(seed.x * 31.0)) * smoothstep(3.0, 7.0, distance(q, cameraPosition.xz)); mat2 spin = turn(a), tip = turn(a * 0.7 + seed.z * 9.0); p.xz = spin * p.xz; N.xz = spin * N.xz; p.xy = tip * p.xy; N.xy = tip * N.xy; w = vec3(q.x, y + uHigh, q.y) + p;","vec3(0.90, 0.28, 0.46)","vec3(1.0, 0.80, 0.36)"),_=new Ct,T=vt({backdrop:!0,up:!0,round:!0,lump:.7,freq:.05,haze:.12,tint:[.33,.345,.43],glow:.03}),f=[],m=7,w=()=>(m=m*16807%2147483647)/2147483647;for(let[q,X,ce,fe]of[[215,33,1.75,.15],[170,32.5,1.6,.17],[128,31,1.35,.2]])for(let u=-1.75+w()*.1;u<1.75;u+=fe*(.85+.3*w())){let se=q+w()*14,qe=X+(w()-.5)*5;f.push({m:e[w()<.5?"cloud1Far":"cloud2Far"],x:Of(u)*se,y:qe,z:-b_(u)*se,s:ce*(.85+.4*w()),r:-u+(w()-.5)*.5,tint:.8+w()*.2})}let E=new mt(Wt(Ri(f)),T);E.frustumCulled=!1;let M={uDown:{value:0}},A=["bolt1","bolt2"].map(q=>new mt(Wt(e[q]),new hs({uniforms:M,vertexShader:"attribute vec4 nrm; varying vec3 vN; varying float vH; void main(){ vH = position.y; vN = normalize(mat3(modelViewMatrix) * nrm.xyz); vec4 p = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * p; }",fragmentShader:"uniform float uDown; varying vec3 vN; varying float vH; void main(){ if (vH < 1.0 - uDown) discard; vec3 N = normalize(vN); float l = clamp(dot(N, vec3(-0.55, 0.45, 0.70)) * 0.75 + 0.25, 0.0, 1.0); gl_FragColor = vec4(mix(vec3(0.93, 0.58, 0.16), vec3(1.0, 0.93, 0.56), l), 1.0); }"}))),S=[r,o,l],d=new Ct;d.add(...A),d.visible=!1,_.add(E,d),_.visible=!1,n.add(...S,...p,x,_);for(let q of[...p,x])q.renderOrder=8;for(let q of A)q.frustumCulled=!1;A.forEach(q=>{q.renderOrder=-8.4}),E.renderOrder=-8.3,l.renderOrder=-2,r.renderOrder=o.renderOrder=8;let b=12,N=6,R=vt({up:!0,round:!0,lump:.6,freq:.1,tint:[.98,.95,.94],glow:.16}),C=new xs(Wt(e.cloud1Far),R,b);C.frustumCulled=!1,C.visible=!1,n.add(C);let O=new Jn,D=ar(),I=ar(),z=new oi,G=ar(0,1,0),B=(q,X)=>{let ce=Of(q*127.1+X*311.7)*43758.5;return ce-Math.floor(ce)},j=q=>{let X=Math.floor(-i.position.z/N)-1;for(let ce=0;ce<b;ce++){let fe=X+ce,u=(fe%80+80)%80,se=fe%2?1:-1,qe=fe*N,Ke=se*(11+9*B(u,1))+1.8*Of(q*.16+u),je=.22+.13*B(u,2);C.setMatrixAt(ce,O.compose(D.set(vn(qe)+Ke,je*3.1+.2*Of(q*.3+u*2)+$g(vn(qe)+Ke,-qe,i.position),-qe),z.setFromAxisAngle(G,B(u,3)*6.28),I.set(je*1.15,je*1.45,je*1.5)))}C.instanceMatrix.needsUpdate=!0},H=ar(),k={kind:"sun",cloud:0,wet:0,mist:0,snow:0,wind:0,place:0,next:0,flash:9,boom:0},J=(q,X,ce,fe=0)=>{for(let qe in w_)ft[qe].value.lerpVectors(S_[qe],w_[qe],q),fe&&ft[qe].value.lerp(uy[qe],fe),k.snow&&ft[qe].value.lerp(wA[qe],k.snow);ft.uMist.value=fe,ft.uSkyC.value.addScalar(X*.3),ft.uSunC.value.addScalar(X*.16),ft.uStorm.value=q,ft.uFlash.value=X,ft.uShade.value=(1-.55*q)*(1-.45*fe),ft.uWet.value=ce,T.uniforms.uGlow.value=.03+.22*X;let u=1-.3*ce;t.ground.uniforms.uTint.value.set(u,u*.99,1-.24*ce);let se=1-.5*q;t.clouds.uniforms.uTint.value.set(se,se,se*1.04)},V=q=>{k.kind=q,k.mist=q==="fog"?1:0,k.wet=q==="rain"||q==="storm"?1:0,k.cloud=k.wet?q==="storm"?1:.78:0,k.snow=q==="snow"?1:0,k.wind=q==="wind"?1:0,ft.uSnow.value=k.snow,ft.uSky.value=k.snow&&Qs[k.place].snow||Qs[k.place].sky,t.snowy(k.snow>0),k.next=3,k.flash=9,k.boom=0,t.rainy(k.wet>0),t.foggy(k.mist>0)};return{S:k,plan(q){if(!q)return V("sun");let X=se=>Mt[se]>0?(Mt[se]--,!1):!0,ce=X("dry"),fe=X("mist");k.place===3&&X("snow")?(Mt.snow=S2(),V("snow")):fe?(Mt.mist=g1(),V("fog")):ce?(Mt.dry=za()<.5?4:5,V(za()<.55?"rain":"storm")):k.place===3&&za()<.22?V("wind"):V("sun"),jo()},go(q){k.place=q,S_=Qs[q].light,uy.uFogC=Qs[q].mist||SA,ft.uSky.value=Qs[q].sky},force:V,clear(){let q=k.snow;k.snow=0,J(0,0,0),k.snow=q,Eu(0)},step(q){if(k.flash+=q,k.kind==="storm"&&(k.next-=q)<=0){k.next=8+za()*7,k.flash=0,k.boom=.9+za()*.9,i.getWorldDirection(H);let se=Math.atan2(H.x,-H.z)+(za()-.5)*.75,qe=36,Ke=176,je=qe*(1.15+za()*.3),Et=za()<.5;d.position.set(Of(se)*Ke,-.075*Ke,-b_(se)*Ke),d.rotation.y=-se,d.scale.set(za()<.5?-je:je,qe+.075*Ke-1,je),A.forEach((Pt,bt)=>{Pt.visible=bt===0===Et})}k.boom>0&&(k.boom-=q)<=0&&_1(.9);let X=k.flash,ce=X<.12?jp(X/.12):Math.exp(-(X-.12)*4.2);M.uDown.value=jp(X/.13)*(X<.5?1.1:_A(0,1.1*(1-jp((X-.5)/.3)))),J(jp(k.cloud),X<2?ce:0,k.wet,k.mist),C.visible=k.mist>0,k.mist&&j(ft.uTime.value);let fe=k.wet>0,u=k.kind==="storm"?1:fe?.7:0;for(let se of S)se.visible=fe,se.material.uniforms.uRain.value=u;Eu(u);for(let se of p)se.visible=k.snow>0;x.visible=k.wind>0,_.visible=fe,fe&&_.position.set(i.position.x,ft.uHigh.value?ft.uHigh.value-34:0,i.position.z),d.visible=X<1.6},get wet(){return k.wet},get slip(){return k.wet||k.snow*.6},showAll(q){for(let X of[...S,...p,x,C,_,d,...A])X.visible=q}}}var T_=[.36,.15,.27],cn=n=>document.getElementById(n),A_=n=>window.ASSETS&&window.ASSETS[n]||`${n}?v=${40}`,{min:Ui,max:Cn,abs:Jt,sin:Yt,cos:ds,exp:Rc,atan2:Ml,floor:lo,PI:Di,hypot:Ac,random:Ni}=Math,Kn=(n,e,t)=>n<e?e:n>t?t:n,Xn=(n,e,t)=>n+(e-n)*t,ws=(n,e)=>1-Rc(-n*e),Cr=(n=0,e=0,t=0)=>new me(n,e,t),hy=n=>{cn("problem").textContent||(cn("problem").textContent=`problem: ${n} \xB7 v${40}`)};window.addEventListener("error",n=>hy(n.message));window.addEventListener("unhandledrejection",n=>hy(n.reason&&n.reason.message||n.reason));async function MA(){let n=cn("view"),e;try{e=new j0({canvas:n,antialias:!0,powerPreference:"high-performance",stencil:!1})}catch{cn("loading").classList.add("no"),cn("stats").textContent=`no 3D \xB7 v${40} \xB7 ${navigator.userAgent}`;return}e.outputColorSpace=kl,e.setPixelRatio(1),e.setClearColor(15771752,1);let t=new ma,i=new Ss(46,16/9,.5,700);ft.uTex.value=Fv(),ft.uDent.value=zv(),ft.uBend.value=rp;let s=async v=>{if(window.ASSETS){if(!window.ASSETS[v])throw new Error(v);return Uint8Array.from(atob(window.ASSETS[v].split(",")[1]),W=>W.charCodeAt(0)).buffer}for(let W=1;;W++){let $=new AbortController,ve=0,he=()=>{clearTimeout(ve),ve=setTimeout(()=>$.abort(),3e4)};try{he();let ye=await fetch(A_(v),{signal:$.signal});if(!ye.ok)throw new Error(ye.status);let st=ye.body.getReader(),ct=[];for(;;){let{done:yt,value:Ut}=await st.read();if(yt)break;he(),ct.push(Ut)}return await new Blob(ct).arrayBuffer()}catch(ye){if(W===3)throw new Error(`${v} didn't arrive (${ye.message})`)}finally{clearTimeout(ve)}await new Promise(ye=>{setTimeout(ye,W*1e3)})}},r=async v=>Xh(await s(v)),o=async v=>{let W=URL.createObjectURL(new Blob([await s(v)],{type:"image/png"}));try{return await new bh().loadAsync(W)}catch{throw new Error(`${v} can't be read`)}finally{URL.revokeObjectURL(W)}},[l,a,h,y,g,p,x,_,T]=await Promise.all([r("models.bin"),r("garden.bin"),r("jungle.bin"),r("farm.bin"),o("shadows.png"),o("shadows2.png"),o("shadows3.png"),o("shadows4.png"),o("shadows5.png")]),f={...l,...a,...h,...y},m={};for(let v of["coin","coinFar","puff","loon"])m[v]=Wt(f[v]);let w=m1(f);for(let v of ac)m[v]=w.get(v);let E=[Kv(t,f,g),o2(t,f,x),c2(t,f,_),m2(t,f,T)],M=E[0];t.onBeforeRender=(v,W,$)=>{var ve;return(ve=M.focus)==null?void 0:ve.call(M,$)},t.add(qv());let A=E_({scene:t,M:f,camera:i,world:{get ground(){return M.ground},get clouds(){return M.clouds},rainy:v=>M.rainy(v),foggy:v=>M.foggy(v),snowy:v=>{M.snowy&&M.snowy(v)}}}),S=vt({lump:.45,freq:.36,round:!0}),d=vt({lump:.4,freq:.7,round:!0,rider:!0}),b=new Ct;b.name="ute",t.add(b);let N=_2(w,f),R=b2();R.set(Mt.ute);let C=[["panels","front"],["tray","back"]].map((v,W)=>{let $=new Ct,ve=new Ct;return ve.add(new mt(N[v[0]],R.mats[W]),new mt(N[v[1]],S)),$.add(ve),b.add($),{g:$,shell:ve}}),O=C[1].shell,D=tp.map(([v,W,$],ve)=>{let he=new Ct,ye=new mt(w.get("wheel"),d);return he.position.set(v,W,$),he.add(ye),C[ve<2?0:1].g.add(he),{hub:he,w:ye,x:v,y:W,z:$,up:0}}),I={y:0,pitch:0,roll:0},z=(v,W,$)=>{let ve=0;for(let he of[-.24,0,.24,$])for(let ye of[-.11,.11])ve=Cn(ve,M.under.at(he-W,v+ye-vn(he-W))-(Jt(he)===.24?.05:0));return ve},G=[[-.8,-1.3],[.8,-1.3],[-.8,1.3],[.8,1.3]].map(([v,W])=>({x:v,y:0,z:W,up:0})),B=new Jn,j=new Jn,H=new oi,k=new me(0,1,0),J=v=>{if(b.matrixAutoUpdate=!v||!v.flat,b.matrixAutoUpdate)return;let{x:W,y:$,z:ve}=b.position,he=v.flat,ye=1.1,st=he*(js(W+ye,ve)-js(W-ye,ve))/(2*ye),ct=he*(js(W,ve+ye)-js(W,ve-ye))/(2*ye);b.updateMatrix(),H.setFromUnitVectors(k,Do.copy(k).lerp(v.lean,he).normalize()),B.makeRotationFromQuaternion(H),b.matrix.setPosition(0,0,0).premultiply(B).premultiply(j.set(1,0,0,0,-st,1,-ct,0,0,0,1,0,0,0,0,1)).setPosition(W,$,ve),b.matrixWorldNeedsUpdate=!0},V=(v,W,$,ve,he)=>{let ye=Ue.wheels.length?Ue.wheels:G,st=ds($),ct=Yt($),yt=c.speed*.045*(ds(c.spin)<0?-1:1);for(let Pi of ye){let Xu=ve*z(v+Pi.x*st+Pi.z*ct,W-Pi.x*ct+Pi.z*st,yt);Pi.up+=(Xu-Pi.up)*ws(Xu>Pi.up?30:12,he)}let Ut=0,Vn=0,_i=0,Mn=0,Mi=0,mn=0;for(let Pi of ye)Ut+=Pi.up/ye.length,Vn+=Pi.z/ye.length,_i+=Pi.x*Pi.up,Mn+=Pi.x*Pi.x;for(let Pi of ye)Mi+=(Pi.z-Vn)*Pi.up,mn+=(Pi.z-Vn)**2;let ci=Mn?_i/Mn:0,Hs=Mi/mn,uo=Ut-Vn*Hs;if(I.y=uo,I.roll=.6*ci,I.pitch=-.6*Hs,Ue.wheels.length)for(let Pi of ye)Pi.hub.position.y=Pi.y+Kn(Pi.up-uo-.6*(ci*Pi.x+Hs*Pi.z),-.14,.14)},q=null,X=!1,ce={get:(v,W)=>(X&&q?q:w).get(v,W)},fe=lf(ce,d),{root:u,chest:se,head:qe,arms:Ke}=fe;u.position.set(...qo),O.add(u);let je=[.74,.7,.72],Et=vt({lump:.4,freq:.7,round:!0,tint:je,rider:!0}),Pt=lf(w,Et,{seated:!0}),bt=e_(w,f,[C[0].shell,O]),Rt=f_(w);b.add(Rt.root);let Xe=l_({kit:w,M:f,ute:b,scene:t,fetchFile:s}),we={id:"ute",c:fl("ute"),halves:C,wheels:D,mate:qo,driver:[.44,.85,-.5],mateIn:O,driverIn:C[0].shell,coat:R,small:.82,dim:!0,front:2.8,back:2.8,perch:[0,1.42,-1.75],fleece:null},Ce={id:"dino",c:fl("dino"),halves:[],wheels:[],mate:Df.mate,driver:Df.driver,mateIn:Rt.deck,driverIn:Rt.deck,coat:Rt.coat,small:1,dim:!1,front:3,back:3,perch:[0,3,1.6],fleece:null,head:Rt.head,seatFor:v=>v==="head"?Rt.head:Rt.deck,surface:v=>v==="head"?f.dinoHead:Ce.hide||=Rt.hide(f)};Ce.fleece=new mt(Gp(f,Rt.hide(f),{low:1.5,n:60,size:1.35,keep:[Df.mate,Df.driver,[0,2.7,.3,1]]}),d),Ce.fleece.frustumCulled=Ce.fleece.visible=!1,Rt.deck.add(Ce.fleece);let ot=v=>v==="dino"?Promise.resolve(Ce):v==="ute"?Promise.resolve(we):Xe.load(v),Ne=v=>v==="dino"?Ce:Xe.made[v]||we,Re,Ue=we,rt=qo,ne=!1,Ot=()=>c.mode==="title"?Mt.toys:c.toys,qt=()=>{},nn=v=>{let W=(mr.find($=>$.id===v)||mr[0]).c;Rt.colour([1,3,5].map($=>parseInt((v==="rainbow"?"#f07db0":W).slice($,$+2),16)))},Ye=(v=Su(Ue.id))=>{Ue.coat.set(v),v===wc&&(v=Mt.ute),R.set(v),nn(v===Rt.coat.id?v==="yellow"?"red":"yellow":v)},He=v=>{let W=v.c;qt(),Ue.fleece&&(Ue.fleece.visible=!1),Ue=v,c.car=v.id,c.whole=v.c.cut===void 0,c.reach=[v.front+.6,v.back+.4],c.body=[v.front+(W.walks&&v!==Ce?1:W.nose||0),v.back,v.wide||1.25],c.perch=v.perch,bt.fit(v),ne=v!==we;let $=v.c,ve=v.dim??$.dim;C.forEach(he=>{he.g.visible=!ne}),Rt.root.visible=v===Ce;for(let he in Xe.made)Xe.made[he].root.visible=Xe.made[he]===v;v.shadow&&Xe.dress(v),Ye(),rt=v.mate,v.mateIn.add(u),v.driverIn.add(Pt.root),u.position.set(...rt),Pt.root.position.set(...v.driver),Pt.root.scale.setScalar(v.small??$.small),Et.uniforms.uTint.value.set(...ve?je:[1,1,1]),Pt.open=!ve,Pt.astride($.legs?$.legs:null),Pt.look&&Pt.wear(Pt.look)},Ee=()=>c.place===3?So:dr,c={stage:"go",run:20,hat:null,lost:!1,y:0,vy:0,gap:0,shock:0,slowT:0,slowV:0,peek:0,dodge:1,wet:!1,plan:{hat:0,cut:1},tally:{},toys:[],mode:"title",s:20,o:0,vo:0,skid:0,drift:0,place:0,nose:0,tilt:0,speed:8,wheel:0,steer:0,yaw:0,lean:0,count:0,grab:0,party:0,view:0,time:0,camYaw:ks(20),puffT:0,face:.5,fly:null,f:1,turn:0,spin:0,look:0,from0:0,swing:1,tapped:-9,whirl:0,quake:0,high:0,brace:!1,five:0,bump:0,asked:0,roam:0,slew:0,bang:0,bangWay:1,squeal:0,facing:0,siren:0,sky:null,left:1,alt:0,zoom:1,roll:1};He(we);let U=v=>{if(v=v&&!!q,v!==X){X=v;for(let W of ac)m[W]=ce.get(W);m.mine=bp(ce,Mt.looks[0]),fe.wear(Mt.looks[0]),Re=void 0}},P=()=>{m.mine=bp(ce,Mt.looks[0]),fe.wear(Mt.looks[0]),Pt.wear(Mt.looks[1]),Pt.arms.forEach((v,W)=>{let $=W?1:-1;v.quaternion.setFromUnitVectors(Cr(0,-1,0),Cr(-$*.06,-.16,-1).normalize())}),Ye(),bt.show(Ot()),Re=void 0};P();let L=(()=>{let v=new Yi(nl.ute*2,nl.ute*2,5,5);v.rotateX(-Di/2);let W=v.attributes.uv;for(let ve=0;ve<W.count;ve++)W.setXY(ve,W.getX(ve)/4,.75+W.getY(ve)/4);let $=new mt(v,yi(g,.66));return $.position.y=.055,$.renderOrder=-3,$.material.depthTest=!1,$.frustumCulled=!1,t.add($),$})(),[te,ae,pe]=["ride","robot","baby"].map(v=>{let W=il[v],$=new Yi(W*2,W*2,5,5),ve=Object.keys(il).indexOf(v),he=$.attributes.uv;$.rotateX(-Di/2);for(let st=0;st<he.count;st++)he.setXY(st,(ve%4+he.getX(st))/4,(1-lo(ve/4)+he.getY(st))/2);let ye=new mt($,yi(p,.66));return ye.position.y=.055,ye.renderOrder=-3,ye.material.depthTest=!1,ye.frustumCulled=!1,ye.visible=!1,t.add(ye),ye}),re=new mt(Wt(f.woolly),d);re.visible=!1,re.t=9,C[0].shell.add(re),we.fleece=re;let Z=new mt(w.get("gift"),d);Z.visible=!1,b.add(Z);let ue=q2(w,f,R,S,d),ee={k:0,to:0,left:0,wind:1,rate:1,show:-1,clicks:0,spin:0,dash:0,quake:0,five:0,fiveT:0,face:0,wiggle:0,up:!1};b.add(ue.root),c.bot=ee,Object.defineProperty(c,"tall",{get:()=>Ue===Ce||ee.k>.5});let ze=new mt(w.get("key"),d);ze.position.set(...Hp),ze.scale.setScalar(Vp),ze.visible=!1,O.add(ze);let Y=new mt(ze.geometry,d);Y.visible=!1,Y.frustumCulled=!1,t.add(Y);let Se=v=>{if(v!==ee.up&&(ee.up=v,ue.root.visible=v,C.forEach(W=>{W.g.visible=!v}),(v?ue.torso:O).add(u),(v?ue.torso:C[0].shell).add(Pt.root),rt=v?ue.seat:qo,u.position.set(...rt),Pt.root.position.set(.44,v?.32:.85,v?-.2:-.5),!v)){bt.show(Ot());for(let W of Ot())bt.pop(W)}};qt=()=>{ee.k=ee.to=ee.dash=ee.face=0,ee.show=-1,Y.visible=!1,Se(!1)};for(let v of[b])v.traverse(W=>{W.frustumCulled=!1});let Le=14,Oe=64,Qe=56,nt=40,_t=56,Ve=(v,W,$)=>{let ve=new xs(v,W,$);return ve.frustumCulled=!1,ve.instanceMatrix.setUsage(Vl),t.add(ve),ve},Ft=Ve(m.coin,vt({lump:.5,freq:.62,glow:.07,rider:!0}),Oe),gt=Ve(m.coinFar,Ft.material,Oe),at=Ve(Wt(f.coinTiny),Ft.material,Oe),$t=vt({lump:.4,freq:.4,round:!0,rider:!0}),En=["loon","loonFar"].flatMap(v=>[null,[150,104,214],[84,156,226]].map(W=>Ve(w.get(v,W?{pink:W}:void 0),$t,6))),qn=Ve(m.puff,vt({tint:[.8,.29,.12],lump:.6,freq:.32,glow:.12}),Qe),xe=Ve(Wt(f.crumb),vt({tint:[.93,.5,.012],lump:.8,freq:.3,glow:.12,rider:!0}),nt),We=(()=>{let W=new Uint8Array(4096);for(let ve=0;ve<1024;ve++){let he=Ac(ve%32-15.5,lo(ve/32)-15.5)/15.5;W[ve*4]=255*Kn(1-he,0,1)**1.3*1,W[ve*4+3]=255}let $=new kr(W,32,32);return $.magFilter=$.minFilter=ns,$.needsUpdate=!0,$})(),Me=new Yi(1,1);Me.rotateX(-Di/2);let Ae=Ve(Me,yi(We,.7),Oe);Ae.position.y=.07,Ae.renderOrder=-3,Ae.material.depthTest=!1;let xt=Ve(Wt(f.crumb),vt({tint:[.1,.31,.54],lump:.8,freq:.3,glow:.12}),_t),ut=[],et=[],Tt=[],an=[];for(let v=0;v<_t;v++)an.push({t:9,life:1});for(let v=0;v<Qe;v++)et.push({t:9,life:1});for(let v=0;v<nt;v++)Tt.push({t:9,life:1});c.hat=m.mine?"mine":null;let St={x:0,y:0,seen:!1},rn={l:0,r:0},fn=()=>c.sky?c.sky.wide:1,wn=(v,W)=>c.sky.high[c.place]+(c.place===3?c.sky.climb*W*ji((v-245)/95)*(1-ji((v-890)/90)):0),Un=v=>c.sky?wn(v.run,v.lane===-1?1:0)+c.sky.k*v.y:v.y,ln=(v,W)=>c.sky?-Yg(v,W,i.position):Gh(v,W,i.position),Gt=v=>Object.assign(v,{fly:-1,big:1,drop:1,pay:-1,dur:0,wait:0,by:0,gone:!!v.extra}),Dt=v=>c.s+v.run-c.run,Dn=v=>(v.lane?Xl(v.run,v.lane):vn(Dt(v)))+v.o*fn(),xn=v=>!v.lane||!pt.lane||v.lane===pt.lane,Bt=v=>(v.run-c.run)*c.f,F=v=>!v.low&&(v.kind==="high"||v.kind==="loon");function le(){ut.length=0;for(let ye=0;ye<Le;ye++)ut.push(Gt({extra:!0,i:ye,run:0,o:0,y:1.35}));if(c.mode==="title")return;let v=0,W=rt[1]+3.5,$=(ye,st,ct,yt)=>ut.push(Gt({i:ut.length,run:ye,o:st,y:ct,kind:yt,lane:v})),ve=(ye,st=ye)=>!!c.sky||!_n.tight(ye,v)&&!_n.tight(st,v)&&!_c(c).some(ct=>ye<ct.at+13&&st>ct.at-13)&&!(c.place===3?cl.filter(ct=>!ct.lane||ct.lane===v):Fp).some(ct=>ye<ct.at+8&&st>ct.at-8),he=(ye,st)=>_n.coinAt(ye)||3.4*Yt(st*.95)+.9*Yt(st*2.3);for(let[ye,st,ct]of c.place===3?[[0,34,208],[-1,214,1004],[1,214,1004],[0,1012,si-26]]:[[0,34,si-26]]){v=ye;for(let yt=st,Ut=0,Vn=0;yt<ct;Ut++){if(!ve(yt)){yt+=3,Ut--;continue}if(c.mode!=="collect"){if(Ue.bucket&&Ut%4===2&&!_n.busy(yt,v)&&ve(yt,yt+6)){let Mi=.6*he(yt,Ut);[-.15,.15,-.15].forEach((mn,ci)=>$(yt+ci*2.2,Mi,4.35+mn,"high")),yt+=4.4+15;continue}$(yt,he(yt,Ut),c.sky?3.2:1.35,"road"),yt+=17;continue}let _i="ccaccl"[Vn%6],Mn=!_n.busy(yt,v)&&ve(yt,yt+6);Vn++,_i==="a"&&Mn?([-.2,.15,-.2].forEach((Mi,mn)=>$(yt+mn*2.7,.25*(mn-1),W+Mi,"high")),yt+=5.4+14):_i==="l"&&Mn?($(yt,.3*Yt(Ut),W+1.15,"loon"),yt+=15):($(yt,(Ut%2?1:-1)*(3.3+2.9*Jt(Yt(Ut*1.7))),(c.sky?3.2:1.9)+1.7*Jt(Yt(Ut*2.9+1)),"side"),yt+=13)}}Ge.on&&Te(0)}function Te(v){for(let[W,$,ve]of c.place===3?[[0,30,200],[-1,262,940],[1,262,940],[0,1036,si-30]]:[[0,30,si-30]])for(let he=$,ye=0;he<ve;he+=15,ye++){if(he<v||!c.sky&&(_n.tight(he,W)||_n.coinAt(he)||_c(c).some(Vn=>Jt(he-Vn.at)<13)||(c.place===3?cl.filter(Vn=>!Vn.lane||Vn.lane===W):Fp).some(Vn=>Jt(he-Vn.at)<10)||Jt(he-Ee())<8||c.place===3&&Jt(he-Ea)<14))continue;let st=ye%2?1:-1,ct=4.5+1.3*Jt(Yt(ye*1.9)),yt=c.sky?3.2:1.15,Ut=(Vn,_i,Mn,Mi)=>ut.push(Gt({i:ut.length,run:Vn,o:_i,y:Mn,kind:Mi,lane:W,baby:!0,low:Mi==="loon"}));ye%3===1?Ut(he,st*ct,yt+1.85,"loon"):ye%3===2?(Ut(he,st*(ct-.4),yt,"road"),Ut(he+(c.sky?5:2.4),st*ct,yt,"road")):Ut(he,st*ct,yt,"road")}}let Ie=Ni()<.5?1:-1;function Pe(v){let W=c.place===3;if(pt.on=W&&c.mode!=="title",pt.shift=c.run-c.s,ft.uHills.value.set(W?pt.on?2:1:0,pt.shift),!pt.on){pt.m=pt.lane=0;return}let $=Qn(c.run),ve=pt.m*$+c.o*fn(),he=c.mode!=="collect";if(c.run<ip-14)pt.lane=0;else if(c.run>=ip&&c.run<1020&&(!pt.lane||he&&c.run<ip+10&&ve*pt.lane<-.5)){let st=pt.lane;pt.lane=he&&Jt(ve)>.6?Math.sign(ve):st||c.plan.lane,st||(Ie=-pt.lane)}let ye=pt.m+Kn(pt.lane-pt.m,-v/.6,v/.6);c.o-=(ye-pt.m)*$/fn(),Ge.o-=(ye-pt.m)*Qn(Ge.run)/fn(),pt.m=ye}function At(v){c.place=v,wo(v),M=E[v],c.river=Ue.c.river||null,Hu.show(v,!!c.river)&&e.compile(t,i),E.forEach($=>{$.root.visible=$===M}),A.go(v),ft.uDusk.value.set(...Qs[v].dusk||T_),qn.material.uniforms.uTint.value.set(...Qs[v].dust);for(let $ of[L,te,ae,pe,Ae])$.material.depthTest=v===3;let W=document.documentElement.classList;E.forEach(($,ve)=>W.toggle("in"+ve,ve===v))}function zt(v,W=!1){let{hat:$,lost:ve}=c,he=W&&c.place<E.length-1;{let st=Ne(Mt.car);st!==Ue&&He(st)}W&&(Mt.place=he?c.place+1:0,Mt.found=Cn(Mt.found,Mt.place),jo()),At(Mt.place),c.paused=!1,c.mode=v,c.stage="go",document.body.className=v;let ye=v!=="title";qt(),c.sky=ye&&Ue.c.sky||null,c.alt=0,c.zoom=0,ft.uAloft.value=c.sky?1:0,ft.uBend.value=c.sky?8e-4:rp,ft.uUnder.value=ft.uHigh.value=0,Object.assign(mi,{t:0,k:0,cool:0,auto:0,due:0}),ee.wind=1,ee.dash=ee.quake=ee.think=0,c.gift&&(c.gift=null,Z.visible=!1),cn("prize").className="",cn("counter").classList.remove("full"),K(),he||(c.toys=[...Mt.toys]),bt.show(Ot()),Object.assign(c,{s:ye?0:20,run:ye?0:20,o:0,vo:0,skid:0,drift:0,yaw:0,y:0,vy:0,gap:0,shock:0,slowT:0,peek:0,party:0,grab:0,nose:0,tilt:0,f:1,turn:0,spin:0,look:0,tapped:-9,whirl:0,quake:0,bump:0,asked:0,roam:0,slew:0,bang:0,squeal:0,siren:6,brace:!1,chestT:0,target:null,hat:m.mine?"mine":null,lost:!1,view:ye?1:0,speed:ye?2:8,tally:{},plan:{hat:Ni()<.6?0:1,cut:Ni()<.4?0:1,bee:lo(Ni()*3),grub:lo(Ni()*3),lane:Ie},fly:null}),he&&Object.assign(c,{hat:$,lost:ve}),W&&(Object.assign(c,c.sky?{party:1.6}:{y:10.5,vy:-1,party:1.6}),A1()),pt.m=pt.lane=0,Pe(0),c.camYaw=ks(c.s),ye&&c.next?A.force(c.next):A.plan(ye),c.sky&&A.S.mist&&A.force("sun"),A.S.snow&&qn.material.uniforms.uTint.value.set(.86,.9,.98),ye&&(c.next=null,Ls());for(let st of[et,Tt,an])for(let ct of st)ct.t=9;_n&&_n.fresh(),wt.price(0),De.t=-1,De.long=Qt,ye||(Ge.player=!1,Qp=!1),Ge.fresh(!!c.river||v==="both"||(ye?Qp:Ze.on),W),sn(he?c.count:0,!0),le(),aa.fresh(),St.x=0,St.seen=!1,St.steer=Zt!=="pad",Be=null,b.visible=!0,b.scale.setScalar(c.sky?c.sky.k:1)}let Nt=(v,W,$)=>{v.style.transform=`translateY(${(100-96*Ui(1,W/$)**.9).toFixed(1)}%)`},kt=v=>{Mt.coins=Kn(Mt.coins+v,0,lc),jo(),Nt(cn("heap2"),Mt.coins,lc)},sn=(v,W)=>{c.count=v,c.gift&&c.gift.t<1.3&&(v=cf),Ec(cn("count"),v),Nt(cn("heap"),v,cf);let $=cn("counter");$.classList.remove("bump"),$.offsetWidth,v&&!W&&$.classList.add("bump")},wt={pole:v=>Ue.tow.getWorldPosition(v),wash(v,W,$,ve){let{ring:he}=Hu;he&&(he.visible=ve>.03,he.position.set(v,Fi-.02,W),he.rotation.y=$,he.scale.set(.8+.2*ve,ve*(1+.1*Yt(c.time*8)),.4+.6*ve))},under(v,W){let $=c.s+v-c.run;return c.river?Hu.floor(W-vn(c.s+si-c.run),v-si):M.under.at($,W-vn($))},travel(){ie(()=>zt(c.mode,!0),!0)},mateHead(v,W){qe.updateWorldMatrix(!0,!1),v.set(0,W?0:.3,0).applyMatrix4(qe.matrixWorld)},leap(v){De.t=0,De.got=!0,De.kind=0,De.long=Kn(v+Qt/2,Qt,1.9),dc(),wt.count("jump")},hang(v){De.t>=0&&(De.long=Cn(De.long,De.t+v+Qt/2))},bump(){c.bump=14,c.speed=0,c.vy=3.4,c.y=Cn(c.y,.01),c.nose=.1,c.shock=.9,Us()},slow(v,W){c.slowV=v,c.slowT=W},shove(v,W){c.o+=v,c.vo=Kn(c.vo+W,-11,11)},knock(v,W){let $=Cn(0,_n.edge(Math.sign(v))-Jt(c.o)*(c.o*v>0?1:-1));c.vo=Kn(v,-$*3,$*3),c.speed*=W},spinOut(v){c.bang=1.25,c.bangWay=v,c.shock=.9,wt.slow(Cn(6.5,c.speed*.75),.4)},hop(v){c.vy=v,c.y=Cn(c.y,.01)},party(v){c.party=v},count(v){c.tally[v]=(c.tally[v]||0)+1},price(v){cn("price").style.display=v?"":"none",Ec(cn("cost"),v)},spill(){let v=Ui(5,c.count);if(!v){ea();return}let W=0;wt.mateHead(Do);for(let $ of Bn(v))Object.assign(Gt($),{gone:!1,run:c.run+14+W*5,o:Kn(c.o*.5+(W%2?1:-1)*(.6+Ni()*2.4),-4,4),y:1.35,drop:0,wait:W*.05,from:Do.clone()}),W++;sn(c.count-W),kt(-W),ea(),b1(W)},pay(v,W){let $=0;wt.mateHead(Do);for(let ve of Bn(v))Object.assign(Gt(ve),{gone:!1,pay:0,wait:$*.11,from:Do.clone(),to:W.clone()}),$++;sn(Cn(0,c.count-v)),kt(-v)},treat(v,W,$=0){let ve=0;for(let he of Bn(W))Object.assign(Gt(he),{by:$,gone:!1,run:c.run,fly:0,dur:.45+ve*.16,from:Cr(v.x+(ve-(W-1)/2)*($?.8:.5),v.y+.3*(ve%2),v.z)}),$&&Ge.bite(he,he.from,c.sky?.5:.6,im.set(0,-c.camYaw,0)),ve++},puffs(v,W){if(c.river){wt.drops(Do.set(v.x,Fi+.12,v.z),W+2,2.6);return}for(let $ of et){if(!W)break;if($.t<$.life)continue;W--;let ve=Ni()*6.283;Object.assign($,{t:0,life:.7+Ni()*.4,x:v.x+ds(ve)*.4,y:.25,z:v.z+Yt(ve)*.4,vx:ds(ve)*3,vy:.8+Ni(),vz:Yt(ve)*3,size:.45+Ni()*.4,r:Ni()*6})}},drops(v,W,$,ve){for(let he of an){if(!W)break;if(he.t<he.life)continue;W--;let ye=Ni()*6.283,st=.4+Ni()*.6;Object.assign(he,{t:0,life:ve?.45:.8,x:v.x,y:v.y,z:v.z,vx:ds(ye)*$*st,vz:Yt(ye)*$*st,vy:(ve?1.6:3)+Ni()*$,size:(ve?.1:.16)+Ni()*.14})}},wool(v){re.t=v?0:9,Ue.fleece&&(Ue.fleece.visible=v)},woolly:()=>!!Ue.fleece&&Ue.fleece.visible,sky:()=>A.S,mills:v=>{M.windy&&M.windy(v)},reveal(){return ee.show=0,Mt.robot||(Mt.robot=1,jo()),ne?4.4:B_},fold(){ee.show=-1,ee.face=0,Gu=0,c.party=0,Y.visible=!1,ee.up&&Vf(.45)},five(v){ee.five=v,ee.fiveT=1.1,bf()},burst:(...v)=>ke(...v),hand:v=>v.copy(Ha),ended(){let v=cn("won");v.innerHTML="",c.toys.forEach(W=>{let $=Vr.findIndex(he=>he.id===W),ve=document.createElement("i");ve.style.backgroundPosition=`${$%7*100/6}% ${lo($/7)*100}%`,v.appendChild(ve)}),cn("end").classList.toggle("loot",c.toys.length>0)}},On=.5,Ge=m_(w,{G:c,ute:b,scene:t,shade:pe,camera:i,coins:ut,coinX:Dn,coinS:Dt,ours:xn,ahead:Bt,roadX:vn,roadSlope:ks,gap:Qn,fork:pt,act:wt,sound:La,level:()=>_n,rivers:_c,FOLLOW:On,END:si});Ge.light($n);let Bn=v=>{let W=ut.filter($=>$.extra&&$.fly<0&&$.pay<0&&$.drop>=1);return[...W.filter($=>$.gone),...W.filter($=>!$.gone&&Bt($)<-14)].slice(0,v)};function Q(v,W,$=0){if(v.gone||v.fly>=0||v.drop<1)return;let ve=Dt(v),he=Un(v);if(F(v)&&wt.count("high"),v.kind==="loon"){v.gone=!0,In.set(Dn(v),he,-ve),ke(In,16,5,$?Ge.out:null),Au(),wt.treat(In.setY(he-($?.4:1.2)*(c.sky?2.3:1)),2,$),wt.count("pop"),$&&(Ge.happy=.8);return}if(v.fly=0,v.dur=$?.24:0,v.from=Cr(Dn(v),he,-ve),v.by=$,$){wt.count("baby");return}c.grab=.45,c.target=v,W||Ca()}function be(){let v=Vr.map(ye=>ye.id),W=v.filter(ye=>!c.toys.includes(ye)),$=W.filter(ye=>!Mt.won.includes(ye)),ve=$.length&&Ni()<.6?$:W.length?W:v,he=ve[lo(Ni()*ve.length)];Mt.won.includes(he)||Mt.won.push(he),c.toys.includes(he)||c.toys.push(he),c.gift={id:he,t:0},sn(Cn(0,c.count-cf),!0),jo(),E1(),cn("counter").classList.add("full")}function Fe(v,W){let $=c.gift;if(!$)return;let ve=$.t;$.t+=v;let he=$.t,ye=rt[1]+2.65,st=ct=>ve<ct&&he>=ct;if(st(1.3)&&(cn("counter").classList.remove("full"),sn(c.count,!0),wt.party(3.2)),Z.visible=he>1&&he<2.5,Z.visible){let ct=Ui(1,(he-1)/.45),yt=Cn(0,he-1.45),Ut=.22*Rc(-yt*6)*ds(yt*24)*(he>1.45?1:0),Vn=he>2.25?1+(he-2.25)*1.6:1;Z.position.set(0,Xn(ye+7,ye,ct*ct),c.sky?rt[2]:.6),Z.scale.set(Vn*(1+Ut*.6),Vn*(1-Ut),Vn*(1+Ut*.6)),Z.rotation.set(0,.5,he>1.6?.13*Yt((he-1.6)*34)*Ui(1,(he-1.6)*2):0)}if(st(1.45)&&Cs(),st(2.5)){Z.getWorldPosition(Do),wt.burst(Do.clone(),40,8),xf(),Qo(),bt.show(Ot()),bt.pop($.id);let ct=Vr.findIndex(yt=>yt.id===$.id);cn("prize").firstElementChild.style.backgroundPosition=`${ct%7*100/6}% ${lo(ct/7)*100}%`,cn("prize").className="on"}st(2.7)&&(Us(),$.id==="rockets"&&(mi.due=9)),he>5.4&&(cn("prize").className="",c.gift=null)}function tt(v,W){sn(c.count+1),kt(1),Mu(c.count-1),v.gone=!0;let $=v.by?Ge.out:null;ke(W,7,3,$),c.count>=cf&&!c.gift?be():c.count%10===0&&(c.party=2.2,Qo(),ke(W,26,6,$))}function ke(v,W,$,ve){let he=c.sky?2.4:1;$*=he;for(let ye of Tt){if(!W)break;if(ye.t<ye.life)continue;W--;let st=Ni()*6.283,ct=Ni();if(ye.t=0,ye.life=.6+Ni()*.5,ye.x=v.x,ye.y=v.y,ye.z=v.z,ye.vx=ds(st)*$*ct,ye.vz=Yt(st)*$*ct,ve){let yt=ye.vx*ve.x+ye.vz*ve.z;yt<.5&&(ye.vx+=ve.x*(.5-2*yt),ye.vz+=ve.z*(.5-2*yt))}ye.vz-=c.speed*c.f*(ve?1:.8),ye.vy=2*he+Ni()*$,ye.size=(.12+Ni()*.14)*(ve?.7:1)*he}}let lt=()=>{let v=null,W=1,$=Cr(),ve=i.aspect;for(let he of ut){if(he.gone||he.fly>=0||he.drop<1||!xn(he))continue;let ye=Bt(he),st=Dt(he),ct=Dn(he);if(ye>(c.sky?125:A.S.mist?40:62)||ye<(c.sky?4:-9)||($.set(ct,Un(he)+ln(ct,-st),-st).project(i),$.z>1||Jt($.x)>1.1))continue;let yt=Ac(i.position.x-ct,i.position.z+st),Ut=.6*(c.sky?2.3:1)/(yt*.4245),Vn=Ac(($.x-St.x)*ve,$.y-St.y)/Cn(.17,Ut*1.7);Vn<W&&(W=Vn,v=he)}return v},Be=null,Zt="remote",jt={t:0,sum:0},it=(v,W)=>{if(tm())return;let $=v.clientX/innerWidth*2-1,ve=1-v.clientY/innerHeight*2;if(W!==!0&&Ze.on&&St.steer===!1&&(c.mode==="drive"||c.mode==="both")&&!Ii.S.on){let he=performance.now(),ye=Math.hypot($-St.x,ve-St.y);if(he-jt.t>500?jt.sum=0:jt.sum+=ye,jt.t=he,St.x=$,St.y=ve,Ln()||c.stage!=="go"){Zt="remote",St.seen=!0;return}if(jt.sum<1.8||Ze.t-Ze.drove<2.5)return}Zt="remote",St.x=$,St.y=ve,St.seen=St.steer=!0,rn.l=rn.r=0},un=window.PointerEvent?"pointer":"mouse";addEventListener(un+"move",it,{passive:!0}),addEventListener(un+"down",v=>{it(v,!0),ro(),!(Ii.S.on||c.paused||tm())&&(v.target.closest&&v.target.closest("button")||_n.press(!0)||Xt("pointer"))});let De={t:-1,kind:3,land:9,got:!1},Qt=.9,on=1.55;function Xt(v){if(!(c.mode==="title"||c.stage!=="go"||c.paused||Ii.S.on||c.tapBy!==v&&c.time-c.tapped<.3)){if(c.tapped=c.time,c.tapBy=v,Mt.robot&&!ne&&(c.mode!=="collect"||v==="driver")){if(wy()||v==="driver")return}else if((c.mode!=="collect"||v==="driver")&&(qu(),c.fun>0||(c.fun=1.6,c.roll=Jt(c.vo)>.6?Math.sign(c.vo):-c.roll,kp(Ue.c.voice)?c.siren=c.siren>0?0:12:Up(Ue.c.voice)),v==="driver"))return;if((c.mode==="both"||c.river)&&!Ge.player&&Ge.press++,_n.feed(Ha)){c.grab=.35,c.target=null;return}if(v==="pointer"&&c.mode==="collect"){let W=lt();if(W&&!F(W)){Q(W);return}}De.t<0&&!(c.sky&&c.mode!=="collect")&&(De.t=0,De.got=!1,De.long=Qt,De.kind=(De.kind+1)%4,dc(),wt.count("jump"))}}let pn=()=>c.sky?2.4:1.5,Tn=()=>si-(c.sky?175:58),ri=()=>ut.some(v=>!v.gone&&xn(v)&&v.fly<0&&Bt(v)<-5&&Bt(v)>-170),pi=()=>c.mode!=="title"&&c.stage==="go"&&!c.paused&&!(c.turn>0)&&c.y<.2&&c.run<Tn()&&!_n.cutting&&!_n.tied&&(c.f<0||c.run>14),Ti=()=>{c.turn>0||(c.asked=1.6,ts())},ts=()=>{if(pi()){let v=c.f>0;c.asked=0,zs(),c.roam=v&&!ri()?7:0}};function zs(){pi()&&(c.turn=pn(),c.from0=c.spin,c.swing=c.o*c.f>0?1:-1,St.steer=!1,St.x=0,c.river?gl():C1(),wt.count("turn"))}cn("bot").onclick=()=>{Xt("driver"),cn("bot").blur()},cn("turn").onclick=()=>{Ti(),cn("turn").blur()};let ps="",Ls=()=>{cn("about").textContent=c.next?`next drive: ${{fog:"fog",rain:"rain",storm:"thunderstorm",wind:"windy",snow:"snow"}[c.next]}`:ps};cn("corner").onclick=()=>{if(c.mode!=="title"||ge)return;let v=[null,"fog","rain","storm",...c.place===3?["wind","snow"]:[]];c.next=v[(v.indexOf(c.next||null)+1)%v.length],ro(),oo(),Ls()};let K=()=>{let v=c.mode!=="title"&&Ze.on;cn("tip").className=v?"on":"",c.tip=v?8:0},ge=!1,ie=(v,W)=>{ge||(ge=!0,W||(ro(),oo(),v!=="title"&&$e()),cn("wipe").className="on",setTimeout(()=>{typeof v=="function"?v():zt(v),setTimeout(()=>{cn("wipe").className="",ge=!1},90)},230))},$e=()=>{try{if(!document.fullscreenElement){let v=document.documentElement.requestFullscreen();v&&v.catch(()=>{})}}catch{}};cn("drive").onclick=()=>ie("drive"),cn("collect").onclick=()=>ie("collect"),cn("both").onclick=()=>ie("both"),cn("build").onclick=cn("me").onclick=()=>ie(()=>Ii.open(c.mode==="drive"?1:0)),cn("home").onclick=()=>ie("title"),cn("again").onclick=()=>{_n.choosing?ie(c.mode):_n.poke()},cn("next").onclick=()=>{if(!_n.choosing||ge){_n.poke();return}oo(),_n.dive(),cn("next").blur()},E.forEach((v,W)=>{cn("to"+W).onclick=()=>{W===c.place?(ro(),Us(),c.party=1.2):ie(()=>{Mt.place=W,Mt.found=Cn(Mt.found,W),jo(),zt("title")})}}),cn("pads").onclick=()=>{ro(),oo(),setTimeout(()=>{location.href=`pads.html?v=${40}`},150)};let de={on:!1},dt=v=>`${v%7*100/6}% ${lo(v/7)*100/3}%, center`,ht=Eo.map((v,W)=>{let $=document.createElement("button"),ve=document.createElement("i");return $.className="tile",$.setAttribute("aria-label",v.name),ve.style.backgroundPosition=dt(W),$.appendChild(ve),$.onclick=()=>vi(v.id,$),cn("garage").insertBefore($,cn("shut")),$}),_e=()=>{ht.forEach((v,W)=>v.classList.toggle("on",Eo[W].id===Mt.car)),Hn(cn("cars").lastElementChild,Mt.car)},Lt=g_(e),Kt=new Map,dn=(v,W,$)=>{let ve=v.coat.id,he=[u,Pt.root,Z,re,v.fleece,ue.root,...Object.values(bt.all).map(st=>st.seat)].filter(Boolean);if(v.move)v.move(.5,1,{speed:0,steer:0,lean:0,up:0,look:null,dive:0,fun:0});else if(v===Ce)for(let st=0;st<60;st++)Rt.step(.05,1,{speed:0,steer:0,up:0,look:null});let ye=Lt({things:v===we?C.map(st=>st.g):v===Ce?[Rt.root]:[v.root],hide:he,list:W,turn:$,set:st=>v.coat.set(st)});return v.coat.set(ve),ye};function Hn(v,W=Mt.car,$=Su(W)){let ve=Cn(0,Eo.findIndex(ct=>ct.id===W)),he=W+$,ye=ct=>{let yt=v.firstChild;yt||(yt=document.createElement("canvas"),[yt.width,yt.height]=[ct.width,ct.height],v.appendChild(yt));let Ut=yt.getContext("2d");Ut.clearRect(0,0,ct.width,ct.height),Ut.drawImage(ct,0,0),v.classList.add("snapped")};if(v.style.backgroundPosition=dt(ve),v.dataset.of=he,v.classList.remove("snapped"),$===wc||W==="ute"&&$==="teal")return;let st=Ne(W);if(Kt.has(he))return ye(Kt.get(he));st.id===W&&dn(st,[$],-.86).then(([ct])=>{Kt.set(he,ct),v.dataset.of===he&&ye(ct)},()=>{})}let Nn=v=>{de.on=v,document.body.classList.toggle("garage",v),document.activeElement&&document.activeElement.blur(),v&&(Zn(),_e(),de.all?Eo.forEach((W,$)=>{Ne(W.id).id===W.id&&Hn(ht[$].firstChild,W.id)}):de.all=Eo.reduce((W,$,ve)=>W.then(()=>ot($.id)).then(()=>{Hn(ht[ve].firstChild,$.id)}).catch(()=>{}),Promise.resolve()))};async function vi(v,W){if(!(ge||de.wait)){de.wait=!0,ro(),oo(),Up(fl(v).voice),W.classList.remove("picked"),W.offsetWidth,W.classList.add("picked"),ht.forEach($=>$.classList.toggle("on",$===W));try{await Promise.all([ot(v),new Promise($=>{setTimeout($,750)})]),Mt.car=v,jo(),ie(()=>{Nn(!1),zt("title"),de.fresh=!0,Ii.open(2)},!0)}catch{Cs(),_e()}de.wait=!1}}cn("cars").onclick=()=>{ro(),W1(),ie(()=>Nn(!0),!0)},cn("shut").onclick=()=>ie(()=>Nn(!1)),_e();let Fn={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]},Ln=()=>Ii.S.on||c.paused||c.mode==="title"||c.stage==="end",Zn=()=>{Np(null,0),mf(0),Sp(!1,0),Eu(0),Tu(0),Ru(0)},Pn=v=>{v===!!c.paused||v&&(ge||Ii.S.on||c.mode==="title"||c.stage==="end")||(c.paused=v,document.body.classList.toggle("paused",v),v?(Zn(),rn.l=rn.r=0):(St.seen=!1,St.steer=Zt!=="pad",document.activeElement&&document.activeElement.blur()),oo())};cn("onward").onclick=()=>Pn(!1),cn("home3").onclick=()=>ie("title"),cn("halt").onclick=()=>Pn(!0),cn("me3").onclick=cn("me").onclick,addEventListener("keydown",v=>{if(tm()){v.preventDefault();return}let W=Fn[v.key];if(v.key==="Enter"&&!Ln()&&!(document.activeElement&&document.activeElement.closest("button"))&&!v.repeat){v.preventDefault(),_n.press(!1)||Xt("key");return}if(W){if(W[1]>0&&!Ln()&&!v.repeat&&!(Ze.on&&Jt(Ze.y)>.3)&&Ti(),v.preventDefault(),Ln()){Zt="pad",v.repeat||Ai(...W);return}!W[0]||Ze.on&&performance.now()-Ze.at<1500||(rn.t=performance.now(),W[0]<0?rn.l=1:rn.r=1,v.repeat||_n.pick(W[0]))}});function Ai(v,W){let $=document.activeElement,ve=[...document.querySelectorAll("button")].filter(Ut=>Ut.offsetWidth&&getComputedStyle(Ut).visibility!=="hidden"),he=Ut=>{let Vn=Ut.getBoundingClientRect();return[Vn.left+Vn.width/2,Vn.top+Vn.height/2]};if(!ve.includes($)){(de.on?ht.find(Vn=>Vn.classList.contains("on")):Ii.S.on?cn("shelf").querySelector(".on")||cn("shelf").firstChild:c.paused?cn("onward"):c.stage==="end"?cn("next"):v>0?cn("collect"):cn("drive")).focus({focusVisible:!0});return}let[ye,st]=he($),ct=null,yt=1e9;for(let Ut of ve){if(Ut===$)continue;let[Vn,_i]=he(Ut),Mn=(Vn-ye)*v+(_i-st)*W,Mi=Jt((Vn-ye)*W)+Jt((_i-st)*v);if(Mn<8||Mi>Mn*2.2)continue;let mn=Mn*(Mi<(v?$.offsetHeight:$.offsetWidth)*.4?.4:1)+Mi*1.8;mn<yt&&(yt=mn,ct=Ut)}ct&&(ct.focus({focusVisible:!0}),Ca())}let Ze={x:0,y:0,tilt:0,on:!1,down:!1,side:0,wait:0,back:!1,again:0,lead:null,gone:0,t:0,last:0,kid:0,used:-99,hold:0,told:!1,boss:null,lost:0,drove:-99,two:!1,at:-1e9,pull:0},ms=()=>{let v=document.activeElement&&document.activeElement.closest("button");return v&&v.offsetWidth&&getComputedStyle(v).visibility!=="hidden"?v:null},Ba=!1,oa=()=>{let v=Zt==="pad"&&Ln();if(v!==Ba&&(Ba=v,document.documentElement.classList.toggle("steer",v)),v&&!ge&&!ms()){let W=de.on?ht.find($=>$.classList.contains("on")):Ii.S.on?cn("shelf").querySelector(".on")||cn("shelf").firstChild:c.paused?cn("onward"):c.stage==="end"?cn("next"):cn("drive");W&&W.focus({focusVisible:!0})}},Ir=new Map,Ys=(v,W)=>W==null?void 0:v.find($=>$.i===W);function El(v,W){let $=v.n.mid||(v.n.mid={v:[0,0],at:[0,0],t:[0,0]});["x","y"].forEach((ve,he)=>{let ye=v[ve];Jt(ye)>.3||Jt(ye-$.at[he])>.03?($.at[he]=ye,$.t[he]=0):($.t[he]+=W)>1.6&&($.v[he]+=($.at[he]-$.v[he])*ws(3,W));let st=$.v[he];Jt(ye)<1&&(v[ve]=Kn((ye-st)/(1-st*Math.sign(ye-st)),-1,1))})}function R_(v,W){let $=Ze.t;for(let ye of Ir.keys())Ys(v,ye)||Ir.delete(ye);let ve=(ye,st)=>{let ct=Ir.get(st.i);ct.ghost=!0,ct.was=st.i===Ze.lead?"lead":st.i===Ge.pad?"pal":"",ct.was==="lead"?(Ze.lead=ye.i,Ze.used=$,Ge.pad===ye.i&&(Ge.pad=null)):ct.was&&(Ge.pad=ye.i),Ze.lost++};for(let ye of v){let st=0;for(let yt of ye.q.axes)st=st*1.37+yt;for(let yt of ye.q.buttons)st=st*1.37+yt.value+(yt.pressed?1:0);let ct=Ir.get(ye.i);ct||Ir.set(ye.i,ct={born:$,at:$,sum:st,ghost:!1,was:"",push:ye.push}),ye.n=ct,ye.held=ye.push||ye.back||Jt(ye.x)>.5||Jt(ye.y)>.5,ye.fresh=ye.push&&!ct.push,ct.push=ye.push,st!==ct.sum&&(ct.sum=st,ct.at=$,ct.ghost&&ye.held&&(ct.ghost=!1,ct.was==="lead"?(Ge.pad===null&&(Ge.pad=Ze.lead),Ze.lead=ye.i):ct.was==="pal"&&(Ge.pad=ye.i)))}let he=v.filter(ye=>!ye.n.ghost);Ge.pad===null||Ys(he,Ge.pad)?Ze.kid=$:$-Ze.kid>10&&(Ge.pad=null),W&&!Ys(he,Ze.lead)&&!Ys(he,Ge.pad)&&Ze.lead!==null&&Ze.gone>1&&(Ze.lead=Ge.pad=null,Ge.player=!1);for(let ye of he){if(!ye.held||ye.n.ghost)continue;for(let Ut of he)Ut!==ye&&!Ut.n.ghost&&Ut.held&&Ut.n.at<ye.n.born&&ve(ye,Ut);if(!W||Ze.lead===null||ye.i===Ze.lead||ye.i===Ge.pad)continue;let st=Ys(he,Ze.lead),ct=Ys(he,Ge.pad),yt=Ut=>Ut&&!Ut.n.ghost&&Ut.n.at<ye.n.born&&Ut.n.at>ye.n.born-25;st?Ge.pad!==null&&!ct?Ge.pad=ye.i:(yt(st)||yt(ct))&&($-ye.n.born<1.2?ye.n.soon=!0:ve(ye,yt(st)?st:ct)):(Ge.pad!==null||!ye.n.born)&&(Ze.lead=ye.i,Ze.used=$)}for(let ye of he)ye.n.soon&&($-ye.n.born>1.2||ye.i===Ze.lead||ye.i===Ge.pad)&&(ye.n.soon=!1);return he.filter(ye=>!ye.n.ghost)}function Bu(v){if(Ze.t+=v,oa(),(Ze.wait-=v)>0)return;let W=[],$=c.mode!=="title"&&!Ii.S.on,ve=Ze.t-Ze.last;Ze.last=Ze.t;let he=0,ye=0,st=!1,ct=!1;try{for(let mn of navigator.getGamepads?navigator.getGamepads():[])if(mn&&mn.connected&&mn.axes.length>1&&mn.buttons.length){let ci=Pi=>!!(mn.buttons[Pi]&&mn.buttons[Pi].pressed),Hs=(ci(15)?1:0)-(ci(14)?1:0)||mn.axes[0],uo=(ci(13)?1:0)-(ci(12)?1:0)||mn.axes[1];W.push({q:mn,i:mn.index,x:Hs,y:uo,push:ci(0)||ci(1)||ci(2)||ci(3),back:ci(8)||ci(9)||ci(16)||ci(17)||ci(4)&&ci(5),menu:ci(8)||ci(9)||ci(16)||ci(17)})}W=R_(W,$);for(let mn of W)El(mn,ve)}catch{W=[]}!!W.length!==Ze.on&&(Ze.on=!!W.length,document.documentElement.classList.toggle("pad",Ze.on),K(),c.mode==="title"&&Ge.fresh(Ze.on)),W.length>1!==Ze.two&&(Ze.two=W.length>1,document.documentElement.classList.toggle("duo",Ze.two)),Ze.lead!==null&&!Ys(W,Ze.lead)?(c.paused||(Ze.gone+=ve),Ze.gone>1&&$&&!Ze.told&&Ze.t-Ze.used<25&&(Pn(!0),c.paused&&(Ze.told=!0,Ze.lost++,Zt="pad")),Ze.gone>15&&(Ze.lead=Ge.pad=null,Ge.player=!1)):(Ze.gone=0,Ze.told=!1);for(let mn of W){let ci=mn.push||Jt(mn.x)>.5||Jt(mn.y)>.5;ci&&(Ze.at=performance.now()),($?Ze.lead===null&&(Ln()?mn.push:ci)&&mn.i!==Ge.pad:mn.fresh)&&(Ze.lead=mn.i),ci&&mn.i===Ze.lead&&(Ze.used=Ze.t)}Ln()||(Ze.boss=null);let yt=null,Ut=Ys(W,Ze.lead);for(let mn of W){if($&&Ze.lead!==null&&mn.i!==Ze.lead&&!(Ln()&&(!Ut||mn.i===Ze.boss))){if(mn.n.soon){ct=ct||mn.menu;continue}(!yt||mn.i===Ge.pad)&&(yt=mn);continue}Jt(mn.x)>Jt(he)&&(he=mn.x),Jt(mn.y)>Jt(ye)&&(ye=mn.y),st=st||mn.push,ct=ct||mn.back}Ze.rx=Ze.ry=0;for(let mn of W)if(mn!==yt&&mn.q.mapping==="standard"){let[,,ci=0,Hs=0]=mn.q.axes;Jt(ci)>Jt(Ze.rx)&&(Ze.rx=ci),Jt(Hs)>Jt(Ze.ry)&&(Ze.ry=Hs)}if(yt&&yt.menu&&!Ln()?(Ze.hold+=ve)>.8&&(Pn(!0),c.paused&&(Ze.boss=yt.i,Ze.back=ct=!0,Zt="pad")):Ze.hold=0,C_(yt),!W.length){Ze.wait=.5,Ze.x=Ze.y=0;return}Ze.y=ye;let Vn=Zt==="pad";(st||ct||Jt(he)>.5||Jt(ye)>.5)&&(Zt="pad"),Ze.x=Jt(he)<.18?0:(he-.18*Math.sign(he))/.82,Ze.x&&(Ze.drove=Ze.t);let _i=Jt(ye)>Jt(he)&&Jt(ye)>.6?Math.sign(ye):0,Mn=_i?0:he>.6?1:he<-.6?-1:0,Mi=(Mn||_i)&&(Mn!==Ze.side||_i!==Ze.tilt);if(Mi?Ze.again=.45:(Mn||_i)&&Ln()&&(Ze.again-=v)<=0&&(Ze.again=.17,Mi=!0),Mi&&(Ln()?Vn&&ms()&&Ai(Mn,_i):Mn&&c.stage!=="go"&&_n.pick(Mn)),Ze.side=Mn,Ze.tilt=_i,ye>.5&&ye>Jt(he)*.85&&!Ln()){let mn=Ze.pull;Ze.pull+=v,mn<.13&&Ze.pull>=.13&&Ti()}else ye<.35&&(Ze.pull=0);if(st&&!Ze.down)if(ro(),Ln()){let mn=ms();mn&&Ba&&mn.click()}else _n.press(!1)||Xt("pad");Ze.down=st,ct&&!Ze.back&&(de.on?cn("shut").click():Ii.S.on?cn("done").click():c.stage==="end"?ie("title"):Pn(!c.paused)),Ze.back=ct,oa()}let fy=5,dy=4,Qp=!1,em=0;function C_(v){if(!v){Ge.x=Ge.y=0,Ge.wing=Ge.spring=!1,em=0;return}let[W,$]=[0,1].map(st=>{let ct=st?v.y:v.x,yt=v.q.axes[st+2]||0,Ut=Jt(yt)>Jt(ct)?yt:ct;return Jt(Ut)<.18?0:Kn(Ut*1.15,-1,1)}),ve=0,he=0;if(v.q.buttons.forEach((st,ct)=>{ct>11&&ct<16||st&&(st.pressed||st.value>.4)&&(ve|=1<<ct,!(em&1<<ct)&&(ct!==fy&&ct!==dy||Ge.h<.05&&!Ge.hops||Ge.swim>.5)&&(he=1))}),em=ve,c.paused||ge){Ge.x=Ge.y=0,Ge.wing=Ge.spring=!1;return}if(Ge.wing=!!(ve&1<<fy),Ge.spring=!!(ve&1<<dy),Ge.x=W,Ge.y=$,!he&&!Ge.wing&&!Ge.spring&&Jt(W)<.5&&Jt($)<.5)return;ro(),Ge.pad=v.i;let ye=Ge.on;!ye&&c.stage!=="go"||(Ge.player=!0,ye?Ge.press=Ui(2,Ge.press+he):(Qp=!0,Te(c.run+45),Ge.join()))}let tm=()=>Ze.two&&c.mode!=="title"&&!Ii.S.on&&performance.now()-Ze.at<1500;cn("swap").onclick=()=>{let v=[...navigator.getGamepads()].filter($=>$&&$.connected&&$.index!==Ze.lead&&!(Ir.get($.index)||{}).ghost),W=v.find($=>$.index===Ge.pad)||v[0];W&&(Ge.pad=Ze.lead,Ze.lead=W.index,Ge.on&&(Ge.player=!0)),Pn(!1)},addEventListener("keyup",v=>{v.key==="ArrowLeft"&&(rn.l=0),v.key==="ArrowRight"&&(rn.r=0)}),addEventListener("contextmenu",v=>v.preventDefault());let Ff=[720,810,900,990,1080],I_=[24,25,30,48,50,60,72,75,90,100,120,144,165],py=+new URLSearchParams(location.search).get("q")||0,zf=!1,aa={size:Ff.length-1,good:0,need:4,wait:30,hold:0,slow:0,sum:0,trial:null,n:0,t0:0,last:0,low:0,skip:2,fps:0,hz:60,work:0,gaps:[],away:0,rest(){this.n=this.t0=this.work=0,this.gaps.length=0,this.skip=2},fresh(){this.low=0,this.skip=2,this.slow=this.sum=0,this.trial&&(this.size=this.trial.from,this.trial=null,Cc())},to(v){this.size=v,this.slow=this.sum=this.good=0,this.skip=1,Cc()},tick(v,W=0){if(!this.t0){this.t0=this.last=v;return}if(v-this.last>400){!document.hidden&&c.mode!=="title"&&c.run>2&&this.away++,this.rest(),this.t0=this.last=v;return}this.gaps.push(v-this.last),this.last=v,this.work+=W,this.n++;let $=v-this.t0;if($<1e3)return;my(),this.fps=this.n*1e3/$;let ve=this.work/this.n,he=this.gaps.sort((ct,yt)=>ct-yt),ye=1e3/he[lo(he.length*.25)],st=I_.find(ct=>Jt(ct-ye)<ct*.03);this.hz=st||Math.round(ye),this.n=0,this.t0=v,this.work=0,this.gaps.length=0,this.skip>0?this.skip--:((!this.low||this.fps<this.low)&&(this.low=this.fps),!py&&!zf&&this.judge(this.fps)),cn("stats").textContent=`${Math.round(this.fps)} fps${this.low?` \xB7 lowest ${Math.round(this.low)}`:""} \xB7 ${n.height}p \xB7 screen ${this.hz} \xB7 work ${ve.toFixed(1)} \xB7 v${40}${this.sound?` \xB7 sound restarted ${this.sound}`:""}${Ze.lost?` \xB7 controller lost ${Ze.lost}`:""}${this.away?` \xB7 interrupted ${this.away}`:""}`},judge(v){this.hold--;let W=this.hz>=48&&this.hz<60?this.hz:60;if(this.trial){let $=this.trial;if($.sum+=v,++$.n<2)return;this.trial=null,$.sum/2>$.before+2.5?(this.need=Ui(90,this.need*4),this.good=0):(this.hold=this.wait,this.wait=Ui(600,this.wait*4),this.to($.from))}else v<W*.9?(this.good=0,this.sum+=v,++this.slow>=2&&this.size>0&&this.hold<=0&&(this.trial={from:this.size,before:this.sum/this.slow,n:0,sum:0},this.to(Cn(0,this.size-(this.size===Ff.length-1?2:1))))):(this.slow=this.sum=0,v>W*.95&&++this.good>=this.need&&this.size<Ff.length-1&&this.to(this.size+1))}};function Cc(){let v=innerWidth/innerHeight,W=Math.round(innerHeight*(devicePixelRatio||1)),$=py||Ui(zf?1440:Ff[aa.size],W);e.setSize(Math.round($*v),$,!1),i.aspect=v,i.fov=v<1.4?62:46,i.updateProjectionMatrix()}addEventListener("resize",Cc),Cc();let co=null;function my(){let v=c.mode!=="title"&&!document.hidden;try{v&&!co&&navigator.wakeLock?(co="asked",navigator.wakeLock.request("screen").then(W=>{co=W,W.addEventListener("release",()=>{co=null}),c.mode==="title"&&W.release()},()=>{co="no"})):!v&&co&&co.release&&co.release()}catch{co="no"}}document.addEventListener("visibilitychange",()=>{v1(document.hidden),document.hidden?(aa.away++,co==="no"&&(co=null)):my(),aa.rest()});let Ii=__({kit:w,near:{get:(v,W,$)=>(q||w).get(v,W,$)},blob:We,ute:b,toys:bt,worn:Ot,recolour:Ye,portrait:Hn,ride:()=>Ue,photos:v=>dn(Ue,v),onCoins:()=>kt(0),shadow:()=>{let v=Object.keys(il).indexOf("ride");return Ue===we?{map:g,half:nl.ute,cell:[0,1,.25,-.25]}:Ue===Ce?{map:p,half:il.ride,cell:[v%4/4,1-lo(v/4)/2,.25,-.5]}:{map:Ue.shadow,half:Ue.c.shade,cell:[0,0,1,1]}},pose:(v,W,$)=>{let ve={speed:0,steer:0,lean:0,up:0,brace:!1,shock:!1,party:$,look:null,dive:0,low:!1,fun:0};if(Ue!==we){if(Ue===Ce){Rt.root.rotation.z=Rt.root.position.y=0,Rt.step(v,W,ve);return}Ue.root.rotation.z=0;for(let he of Ue.halves)he.shell.rotation.set(0,0,0),he.shell.position.y=(Ue.c.float||0)*(1+.35*Yt(W*2.3));Ue.move(v,W,ve)}},onDone:()=>ie(()=>{let v=Ii.S.hatWas,W=Mt.looks[0];Ii.close(),zf=!1,Pr&&(Pr.dispose(),Pr=null),aa.fresh(),Cc(),P();let $=W.hat+W.dye;((c.mode==="title"||!c.lost)&&(c.hat==="mine"||!c.hat)||$!==v)&&(c.hat=m.mine?"mine":null,c.lost=!1,_n.skipShop()),sn(c.count,!0),Ue!==Ne(Mt.car)&&He(Ne(Mt.car)),c.paused&&(Pc(1e-4),Zn()),St.seen=!1,rn.l=rn.r=0,am=performance.now(),_e(),de.fresh&&(de.fresh=!1,c.party=1.6,c.fun=1.6)})}),Pr=null,nm=new mt(new Yi(2,2),new hs({depthTest:!1,depthWrite:!1,uniforms:{map:{value:null}},vertexShader:"varying vec2 p; void main(){ p = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:"uniform sampler2D map; varying vec2 p; void main(){ gl_FragColor = vec4(texture2D(map, p).rgb, 1.0); }"}));nm.frustumCulled=!1,Ii.paint=()=>{let v=n.width,W=n.height;Pr?(Pr.width!==v||Pr.height!==W)&&Pr.setSize(v,W):(Pr=new Vs(v,W,{samples:4,minFilter:Oi,magFilter:Oi}),e.properties.get(Pr).__useRenderToTexture=!1),e.setRenderTarget(Pr),e.render(Ii.scene,Ii.camera),e.setRenderTarget(null),nm.material.uniforms.map.value=Pr.texture,e.render(nm,Ii.camera)};let gy=Ii.open;Ii.open=v=>{Ii.S.hatWas=Mt.looks[0].hat+Mt.looks[0].dye,Zn(),A.clear(),ft.uHeave.value.set(0,0,0,0),ft.uHills.value.set(0,0),ft.uAloft.value=ft.uUnder.value=ft.uHigh.value=0,ft.uBend.value=rp,ft.uDusk.value.set(...T_),ft.uSunDir.value.copy(Yl),qt(),Ue!==Ne(Mt.car)&&He(Ne(Mt.car)),te.visible=ae.visible=Xe.shade.visible=!1,gy(v),zf=!0,aa.fresh(),Cc()};let Hu=x2(t,E,{X:v=>vn(c.s+v-c.run),Z:v=>-(c.s+v-c.run)}),_n=H2({scene:t,M:f,geo:m,bigShadow:p,greenShadow:x,wildShadow:_,farmShadow:T,blob:We,G:c,ptr:St,camera:i,act:wt}),yy=new Jn,P_=new oi,Bf=new oi,im=new Ms,Do=Cr(),xy=Cr(),Ha=Cr(),Bs=Cr(),L_=Cr(0,-1,0),lr=Cr(),vy=Cr(),_y=Cr(),In=Cr(),Va=(v,W,$,ve,he,ye,st,ct,yt=0,Ut=0,Vn=0)=>{v.setMatrixAt(W,yy.compose(Do.set($,ve,he),P_.setFromEuler(im.set(yt,Ut,Vn)),xy.set(ye,st,ct)))},ji=v=>(v=Kn(v,0,1),v*v*(3-2*v)),D_=v=>{let W=Kn((v-.6)/.2,0,1),$=Yt(W*Di);return{along:ji(v/.46),y:v<.3?5.7*Yt(v/.3*Di/2):v<.6?Xn(5.7,2.3,((v-.3)/.3)**2):v<.8?2.3+.1*Yt(W*38)*$:Xn(2.3,-5.2,((v-.8)/.2)**2),pitch:v<.14?.5*ji(v/.14):Xn(.5,-Di/2,ji((v-.14)/.38)),roll:.13*Yt(W*32)*$}},N_=(v,W)=>{let $=c.sky.k,ve=Kn((v-.6)/.18,0,1),he=Yt(ve*Di),ye=37,st=20.5;return{along:ji(v/.5),y:v<.34?Xn(W,ye,Yt(v/.34*Di/2)):v<.6?Xn(ye,st,((v-.34)/.26)**2):v<.78?st+.35*Yt(ve*30)*he:Xn(st,-9.4*$,((v-.78)/.22)**2),pitch:v<.16?.32*ji(v/.16):Xn(.32,-Di/2,ji((v-.16)/.4)),roll:.06*Yt(ve*26)*he}},Vu=v=>{let W=($,ve,he)=>v>$-ve&&v<$+he;return v>si-62||W(Ee(),24,4)||c.place===3&&(W(Rs,28,14)||ll.some($=>$.lane===pt.lane&&W($.at,38,10)))||c.lost&&vc(c).some($=>W($.at,34,6))},Wu=()=>!!Mt.robot&&!ne&&!ee.up&&ee.wind>=1&&c.mode!=="title"&&c.stage==="go"&&!(c.turn>0)&&!_n.cutting&&!_n.tied&&!c.fly&&c.y<.3&&c.run>6&&[0,15,30,45].every(v=>!Vu(c.run+v*c.f));function Hf(v=1.25){Se(!0),Object.assign(ee,{to:1,k:0,rate:v,wind:0,left:c.mode==="collect"?8:14,clicks:0}),c.stage==="go"&&(c.vy=2.8,c.y=Cn(c.y,.01)),Pp(!0),wt.count("robot"),re.visible&&(wt.wool(!1),wt.puffs(b.position,12)),b.getWorldPosition(In),wt.burst(In.setY(In.y+1.4).clone(),22,6)}let Vf=(v=.95)=>{ee.to&&(ee.to=0,ee.rate=v,Pp(!1))},k_=()=>c.place===2?i1.some(v=>{let W=Jt(v-c.s)%gn;return Ui(W,gn-W)<17}):c.place===3&&pt.lane===1&&Jt(is.at-c.run)<24,sm=v=>{c.y>.02||(c.vy=k_()?Ui(v,4.6):v,c.y=.01,Us(),wt.count("bound"))};function U_(){ue.land(1),ee.quake=1,O1(),wt.puffs(In.set(vn(c.s)+c.o,0,-c.s-.5),12);for(let v of ut)!v.gone&&v.fly<0&&v.pay<0&&v.drop>=1&&xn(v)&&!F(v)&&Bt(v)>-7&&Bt(v)<13&&Q(v,!0)}let mi={t:0,k:0,cool:0,auto:0,due:0},by=()=>bt.lit&&!ee.up&&c.mode!=="title"&&c.stage==="go"&&!c.paused&&!(c.turn>0)&&!c.wet&&!(c.slowT>0)&&!(c.bump>0)&&!_n.cutting&&!_n.tied&&!(c.fly&&c.fly.on)&&c.run<si-(c.sky?200:80)&&!(c.lost&&vc(c).some(v=>v.at-c.run>-4&&v.at-c.run<45));function qu(v){return mi.t>0||mi.cool>0||!by()?!1:(mi.t=v?5:3,mi.cool=mi.t+2.5,mi.auto=mi.t+11,mi.due=0,mf(mi.t),v&&(wt.party(2),Pa()),c.vy=Cn(c.vy,2.2),c.y=Cn(c.y,.01),wt.count("boost"),!0)}function O_(v){mi.cool=Cn(0,mi.cool-v),mi.auto=Cn(0,mi.auto-v),mi.t>0&&(mi.t-=v)>0&&!by()&&(mi.t=0,mf(0)),mi.due>0&&(mi.due-=v)<3?qu(!0):!mi.t&&!mi.due&&!mi.auto&&!c.gift&&bt.lit&&[0,15,30,45].every(W=>!Vu(c.run+W*c.f)&&!_n.busy(c.run+W*c.f,pt.lane))&&qu(!1),mi.k+=((mi.t>0?1:0)-mi.k)*ws(mi.t>0?5:2.2,v),mi.k<.002&&(mi.k=0),bt.boost=mi.k}function wy(){return ee.up?(ee.to&&ee.k>.85&&!(c.turn>0)&&sm(9.4),!0):Wu()?(Hf(),Mt.robot<2&&(Mt.robot=2,jo()),!0):qu()?!0:(ee.wiggle=.5,!1)}function F_(v){if(ee.show>=0)H_(v);else if(ee.up){let W=_c(c).find($=>($.at-c.run)*c.f>-12&&($.at-c.run)*c.f<44);if(ee.to&&ee.k>=1&&(ee.left-=v,ee.left<=0&&c.y<=0&&!W&&!(c.turn>0)&&Vf()),ee.to&&(Vu(c.run)||c.stage!=="go")&&Vf(.8),ee.to&&ee.k>.9&&c.y<=0&&!(c.turn>0)){let $=W?(W.at-c.run)*c.f:99;if($<12.5&&$>-9.5){let ve=($+12.5)/15.5;$<9&&(gl(),wt.puffs(In.set(vn(c.s)+c.o,0,-c.s),6)),sm(Cn(5,8.5*ve)),ee.dash=ve,c.speed=Cn(c.speed,15.5),wt.count("river")}else c.place===1&&wa.some(ve=>(ve.at-c.run)*c.f<6.5&&(ve.at-c.run)*c.f>2)&&sm(9.4)}}else if(Mt.robot&&c.mode!=="title"&&!ne&&c.stage==="go"){if(ee.wind<1&&c.speed>1){let W=lo(ee.wind*12);ee.wind=Ui(1,ee.wind+v/(c.mode==="collect"?20:9)),lo(ee.wind*12)>W&&(ee.turnTo=(ee.turnTo||0)-Di/3),ee.wind>=1&&(Mu(7),ze.getWorldPosition(In),wt.burst(In.clone(),8,3))}if(c.mode==="collect"&&(ee.think=(ee.think||0)-v)<=0){ee.think=.4;let W=_c(c)[1],$=W?W.at-c.run:0;c.f>0&&Wu()&&($>44&&$<58||!($>-10&&$<260)&&[0,12,24,36,48,60,72].every(ve=>!Vu(c.run+ve)&&!_n.busy(c.run+ve,pt.lane)))&&Hf()}}ee.up&&(ee.k=Kn(ee.k+(ee.to?v:-v)/ee.rate,0,1),!ee.to&&ee.k<=0&&Se(!1)),ee.fiveT=Cn(0,ee.fiveT-v),ee.wiggle=Cn(0,ee.wiggle-v),ze.visible=!!Mt.robot&&!Y.visible&&!ee.up,ee.spin+=((ee.turnTo||0)-ee.spin)*ws(14,v),ee.up&&ee.to&&ee.show<0&&(ee.turnTo=(ee.turnTo||0)+v*2.4),ze.rotation.z=ee.spin+.4*ee.wiggle*Yt(c.time*40)}function z_(v,W,$,ve){if(!ee.up)return;let he=_n.friend,ye=0;he&&(ye=Kn(Ml(-(he.x-b.position.x),-(he.z-b.position.z)),-1,1)),ue.step(v,W,{k:ee.k,speed:ve>=0?0:c.speed,steer:c.steer,lean:c.lean,up:$,party:c.party>0&&(c.stage!=="go"||c.speed<1),five:ee.fiveT>0?ee.five:0,face:ee.face,look:ye,spin:ee.spin,roll:c.wheel,still:c.speed<.6})&&(ee.foot=!ee.foot,F1(ee.foot))}let Tl=2.5,rm=4.3,om=6.3,B_=9.2;function H_(v){let W=ee.show;ee.show+=v;let $=ee.show,ve=yt=>W<yt&&$>=yt,he=si-c.run,ye=vn(c.s+he),st=-(c.s+he),ct=js(ye,st);if(ne){Y.visible=$>.4&&$<3.4;let yt=ji(($-.4)/.9),Ut=ji(($-1.7)/1);wt.mateHead(In);let Vn=c.sky?3:1;Y.position.set(Xn(ye,In.x,Ut),Xn(ct+Xn(1.6,5.8,yt)*Vn,In.y+2.4*Vn,Ut),Xn(st,In.z,Ut)),Y.rotation.set(0,$*5,0),Y.scale.setScalar(1.5*yt*Vn),ve(.45)&&xf(),ve(3.4)&&(wt.burst(Y.position.clone(),40,8),Qo(),wt.party(3),ee.show=-1);return}if(Y.visible=$>.4&&$<Tl,Y.visible){let yt=ji(($-.4)/.8),Ut=ji(($-1.3)/(Tl-1.3)),Vn=Ut*Ut;ze.getWorldPosition(In),Y.position.set(Xn(ye,In.x,Ut)+2.6*Yt(Ut*Di),Xn(ct+Xn(1.6,5.4,yt),In.y,Vn)+1.8*Yt(Ut*Di),Xn(st,In.z+1.4*Yt(Ut*Di),Ut)),Y.rotation.set(0,(1-Ut)*$*6,0),Y.scale.setScalar(Xn(2.1*yt+.01,Vp,Vn))}ve(.45)&&xf(),ve(Tl)&&(Cs(),oo(),ee.turnTo=ee.spin=0,c.vy=1.6,c.y=Cn(c.y,.01),ze.getWorldPosition(In),wt.burst(In.clone(),14,4));for(let yt=0;yt<6;yt++)ve(Tl+.25+yt*.27)&&(k1(yt),ee.turnTo-=Di*.72,ee.quake=.3+yt*.08);if($>Tl&&$<rm&&!ee.up?Gu=.05*(($-Tl)/(rm-Tl)):Gu=0,ve(rm)&&(Hf(1.9),ee.turnTo=0),ve(om-.4)){let yt=i.position.x-b.position.x,Ut=i.position.z-b.position.z;ee.face=Ml(-yt,-Ut)+c.yaw}ve(om)&&(U1(),ee.quake=.5),ve(om+.55)&&(wt.party(1e3),Qo(),b.getWorldPosition(In),wt.burst(In.setY(In.y+5).clone(),40,8))}let Gu=0,Ds={up:0,wait:0,dug:-99,fun:0,at:new me};function V_(v,W,$){let ve=0,he=0;if($)if(St.seen&&St.steer!==!1)ve=Kn((Jt(St.y)<.1?0:St.y-.1*Math.sign(St.y))/.42,-1,1);else{let st=Kn((-Ze.y-.25)/.6,0,1),ct=Jt(Ze.ry||0)>.15?-Ze.ry:0;ve=Jt(ct)>st?Kn(ct*1.1,-1,1):st,he=Jt(Ze.rx||0)>.15?Ze.rx:0,!ve&&!he&&c.run>4&&c.run<30&&(ve=.9*Yt((c.run-4)/26*2*Di))}else c.mode==="collect"&&(ve=.35*Yt(W*.7));let ye=_n.headroom();return ve=Ui(ve,ye||(Ue.c.id==="crane"?-.5:0)),Ds.wait-=v,$&&Jt(ve-Ds.up)>.45&&Ds.wait<0&&(S1(ve>Ds.up),Ds.up=ve,Ds.wait=.45),{lift:ve,swing:he}}function W_(v){Ue.bucket.updateWorldMatrix(!0,!1),Ds.at.set(0,-.36,0).applyMatrix4(Ue.bucket.matrixWorld),v&&(c.scoop=Ds.at);let W=Ds.fun>1.08&&c.fun<=1.08;Ds.fun=c.fun,!(!W||c.stage!=="go"||c.wet)&&(Ue.c.id==="crane"?V1():w1(),wt.puffs(In.set(Ds.at.x,0,Ds.at.z),6),wt.count("scoop"),Ds.dug>c.run&&(Ds.dug=-99),c.run-Ds.dug>45&&(c.tally.dig||0)<6&&(Ds.dug=c.run,wt.count("dig"),wt.treat(In.set(Ds.at.x,.3,Ds.at.z),1+(c.tally.dig%3===0)),Ia()))}let Sy=(v,W,$,ve)=>{let he=c.scoop;return!!he&&Ac(W-he.x,($-he.y)*.9,ve-he.z)<(F(v)?1.8:1.3)},q_=v=>Cn(...[[Ee(),3],...c.place===3?[[Rs,10]]:[]].map(([W,$])=>1-ji((Jt(v-W)-$)/5))),Ic=(v,W,$,ve,he,ye,st,ct)=>{let{wake:yt}=Hu,Ut=!ye&&!(st&&st.on)&&c.y<.5,Vn=Ut?ji((c.speed-.6)/7):0;Ic.k=(Ic.k||0)+(Vn-(Ic.k||0))*ws(Ut?5:14,v),yt.visible=Ic.k>.03,yt.position.set($,Fi-.02,ve),yt.rotation.y=he;let _i=Ic.k;if(yt.scale.set(.7+.3*_i,_i*(1+.1*Yt(W*9)),(.25+.75*_i)*(1+.03*Yt(W*7))),!Ut||c.speed<2||(c.sprayT=(c.sprayT||0)-v)>0)return;c.sprayT=.22/c.speed,c.side=!c.side;let Mn=c.side?1:-1,Mi=ds(he),mn=Yt(he),ci=Ni()<.4,Hs=Mn*(ci?.35:1.15),uo=ci?3.1:-.9+Ni()*1.4;wt.drops(In.set($+Hs*Mi+uo*mn,Fi+.12,ve-Hs*mn+uo*Mi),1,1.5+.5*Jt(c.vo)*.3+(ci?.5:0),!ct)};function Pc(v){c.time+=v,ft.uTime.value=c.time,Bu(v),F_(v);let W=c.mode!=="title",$=c.mode==="drive"||c.mode==="both",ve=_n.leap(),{sky:he}=c,ye=he?he.k:1,st=fn(),ct=pn();c.zoom=Ui(1,c.zoom+v/3),c.left+=((he&&c.stage!=="go"?0:1)-c.left)*ws(4,v),he&&(c.alt=wn(c.run,Cn(0,-pt.m))+.3*Yt(c.time*.9));let yt=W&&Ue.c.fast||1,Ut=(c.mode==="drive"?13:c.mode==="both"?10:c.mode==="collect"?8.5:8)*yt;c.slowT=Cn(0,c.slowT-v),c.shock=Cn(0,c.shock-v),O_(v),Ut*=1+(c.mode==="collect"?.3:.5)*mi.k*(yt>1?.5:1),c.siren=Cn(0,c.siren-v),c.wet&&!ee.up&&(Ut=Ui(Ut,8.5)),c.slowT>0&&(Ut=Ui(Ut,c.slowV));let Vn=Ut;W&&(Ut=_n.speed(Ut)),ee.dash>0&&(ee.dash-=v,Ut=Cn(Ut,15.5));let _i=c.turn>0;_i&&(Ut=Ui(Ut,4.2)),c.speed+=(Ut-c.speed)*ws(c.slowT>0||Ut<Vn?7:mi.t>0?3:1.7,v),Ut===0&&c.speed<.05&&(c.speed=0),c.bump>0&&(c.speed=0,c.bump=c.bump<.6?0:c.bump*Rc(-4.6*v),c.bump||(c.nose=0)),ve>=0&&(c.speed=0);let Mn=ve>=0?he?N_(ve,c.alt):D_(ve):null;Mn?c.from||(c.from={o:c.o,run:c.run}):c.from=null,Mn&&(c.vo=0,c.o=Xn(c.from.o,0,Mn.along));let Mi=1.2*Yt(c.time*.5),mn=null;$&&((rn.l||rn.r)&&Ze.on&&performance.now()-(rn.t||0)>1300&&(rn.l=rn.r=0),(rn.l||rn.r)&&c.stage==="go"&&(St.x=Kn(St.x+(rn.r-rn.l)*v*1.4,-.75,.75),St.seen=St.steer=!0),Ze.x?(mn=c.f*Math.sign(Ze.x)*Math.pow(Jt(Ze.x),1.4),Mi=c.o+mn*3,St.steer=!1):St.seen&&St.steer!==!1?Mi=c.f*St.x*i.aspect*.4245*(he?he.back/st:10.5)/(1-On):(Mi=Ze.on?c.o:0,Ze.on&&(mn=0)),Mi=Kn(Mi,-_n.edge(-1),_n.edge(1)));let ci=Mi;W&&(Mi=_n.drift(Mi));let Hs=$&&c.stage==="go"&&Mi===ci,uo=W&&Hs&&Ue.c.loose||0,Pi=Math.sign(c.vo),Xu=W&&Hs&&!he?Cn(A.slip,uo):0,Cy=Pi&&c.o*Pi>_n.edge(Pi)-.6?1:(1-.62*Xu-.08*uo)*(c.bang>.4?.35:1),Yu;if(Hs&&mn!==null){let oe=Kn(mn*(yt>1?9:6.5),(-_n.edge(-1)-c.o)*3,(_n.edge(1)-c.o)*3);Yu=(oe-c.vo)*(Jt(oe)<Jt(c.vo)?8:5)*Cy,c.skid=oe-c.vo}else{let oe=Hs?4.4:$&&c.stage==="go"?6.5:2.4,en=(Mi-c.o)*oe/2;Yu=((Hs?Kn(en,-7.5,7.5):en)-c.vo)*2*oe*Cy,c.skid=Kn(en,-7.5,7.5)-c.vo}let Wf=c.f;_i&&(c.turn=Cn(0,c.turn-v),c.spin=c.from0+c.swing*Di*ji(1-c.turn/ct),Wf=ds(c.spin),c.f=Wf<0?-1:1,Yu=0,c.skid=0,c.vo=-Yt(c.spin)*c.speed/st,Mi=c.o,!c.turn&&Jt(c.spin)>4&&(c.look-=c.spin,c.spin=0)),c.asked>0&&(c.asked-=v,ts()),c.look+=(c.spin-c.look)*ws(_i?3.2:4.5,v),c.back=W&&ds(c.look)<0,c.f<0&&!_i&&(c.run<14||!ut.some(oe=>!oe.gone&&xn(oe)&&Bt(oe)>-3&&Bt(oe)<170)&&!((c.roam-=v)>0))?(c.done1=(c.done1||0)+v)>.35&&(c.done1=0,zs()):c.done1=0,uo?(c.slew+=(62*(Kn(c.skid*c.f*.125,-.75,.75)-c.drift)-6.5*c.slew)*v,c.drift+=c.slew*v,c.squeal-=v,Jt(c.drift)>.34&&c.speed>5&&c.y<.05&&c.squeal<0&&(c.squeal=.09,In.set(vn(c.s)+c.o+1.6*Yt(c.drift),.1,-c.s+1.7*c.f),wt.puffs(In,1),c.time>(c.squeak||0)&&!c.river&&(c.squeak=c.time+1.7,I1()))):(c.slew=0,c.drift+=(Kn(c.skid*c.f*.055,-.26,.26)*Xu-c.drift)*ws(6,v)),c.bang=Cn(0,c.bang-v),c.vo=Kn(c.vo+Yu*v,-11,11),c.stage==="go"||ve>=0?c.o+=c.vo*v:c.vo=0;{let oe=(c.speed*Wf-c.bump*c.f)*v;c.s+=oe,c.run+=oe}let Iy=c.s>gn?1:c.s<0?-1:0;if(Iy){let oe=Iy*gn;c.s-=oe,W||(c.run-=oe);for(let en of ut)en.from&&(en.from.z+=oe),en.to&&(en.to.z+=oe);for(let en of[et,Tt,an])for(let jn of en)jn.z+=oe;_n.shift(oe)}Pe(v),(c.y>0||c.vy>0)&&(c.vy-=17*v,c.y+=c.vy*v,c.y<=0&&(c.y=0,ee.up&&c.vy<-5?(c.vy=0,U_()):c.vy<-2.4&&!he?(c.vy*=-.38,c.y=.01,c.river?(gl(),wt.drops(In.set(vn(c.s)+c.o,Fi+.1,-c.s+1),14,3.4)):Cs(),!c.river&&Jt(c.o)<fi&&!c.wet&&wt.puffs(In.set(vn(c.s)+c.o,0,-c.s+1),5)):c.vy=0));let Py=ks(c.s),ho=vn(c.s)+c.o*st,Yr=-c.s,X_=Ml(Py*Cn(c.speed,1)+(_i?0:c.f*c.vo*(he?.8:1)),Cn(c.speed,1));c.yaw+=(X_-c.yaw)*ws(he?5:16,v),c.steer+=((_i?-.55*c.swing:Kn(c.f*(Mi-c.o)*.16+(ks(c.s+6*c.f)-Py)*1.2,-.55,.55))-c.steer)*ws(18,v),c.lean+=((_i?.08*c.swing*Yt(Di*c.turn/ct):he?Kn(-c.vo*c.f*.02,-.12,.12):Kn(-Yu*c.f*.0016,-.09,.09))-c.lean)*ws(he?4:9,v);let $r=!!c.river,Ly=!he&&!$r&&Jt(c.o)<fi-.6,lm=he||$r?.002:Ly?.012:.03,ai=c.time;_n.lead(v,ai);let rs=Mn?null:c.fly,$u=Mn?Mn.y+c.high*Mn.along:he?c.alt+ye*c.y:c.y+(rs?rs.y+(rs.z?js(ho,Yr)-js(ho,Yr+rs.z):0):0),Ju=Mn?Yr-Mn.along*(si-(he?6.8:1.5)-c.from.run):Yr+(rs?rs.z:0),Zu=Mn?Xn(ho,vn(c.s+si-c.run),Mn.along):ho;b.visible=ve<1,c.whirl=Cn(0,c.whirl-v);let Wa=(c.spin-c.yaw-c.drift+4*Di*(c.whirl>0?ji(1-c.whirl/1.5):0)+(c.bang>0?c.bangWay*2*Di*(1-(c.bang/1.25)**2.2):0))*(Mn?1-Mn.along:1);c.facing=Wa,$r?(I.y=(Fi-c.river.sit)*(Mn?1-Mn.along:rs&&rs.on?0:1),I.roll=I.pitch=0):V(Zu,Ju,Wa,he?0:Mn?1-Mn.along:rs&&rs.on?0:1,v),b.position.set(Zu,$u+I.y,Ju),Mn?b.rotation.set(Mn.pitch,Wa,Mn.roll,"YXZ"):(c.tilt+=((c.y>.02?c.nose:0)-c.tilt)*ws(11,v),b.rotation.set(Kn(c.vy*.02,-.12,.12)+(he&&!_i?.9*c.f*Ml(wn(c.run+9,Cn(0,-pt.m))-wn(c.run-9,Cn(0,-pt.m)),18):0)+c.tilt+(c.tall||Ue.c.walks?0:I.pitch),Wa,c.tall||Ue.c.walks?0:I.roll,"YXZ")),J(rs);{let oe=he?1/$n[1]:.6,en=(Ue.c.shade||1)*ye,jn=$u*oe-($r?c.river.sit/$n[1]:0);L.position.set(Zu-$n[0]*jn,$r?Fi+.02:.055,Ju-$n[2]*jn),Xe.shade.scale.set(en,1,en)}L.rotation.y=te.rotation.y=Xe.shade.rotation.y=Wa-(ds(c.spin)<0?Di:0),te.position.copy(L.position),Xe.shade.position.copy(L.position),Xe.shade.visible=ve<.36&&!!Ue.shadow&&!(rs&&rs.on),ae.position.copy(L.position),ae.rotation.y=te.rotation.y+ee.face,ae.visible=ve<.36&&ee.k>.4,ae.scale.setScalar(Kn(ee.k*1.4-.4,.1,1)),L.visible=ve<.36&&!ne&&ee.k<=.4&&!(rs&&rs.on),te.visible=ve<.36&&Ue===Ce&&!(rs&&rs.on),re.t<1.5&&Ue.fleece&&(re.t+=v,Ue.fleece.scale.setScalar(Cn(.4,1-Rc(-re.t*5)*ds(re.t*16)*.5)));let cm=Ui(1,c.speed/6),Y_=lm*(Yt(ai*21)+Yt(ai*33.7))*cm+.006*Yt(ai*40)+.012,{c:Al}=Ue,$_=Al.walks||Al.float!==void 0;for(let oe of Ue.halves)$_?(oe.shell.rotation.set(0,0,Al.bank?0:-c.lean*1.2),oe.shell.position.y=(Al.float||0)*(1+.35*Yt(ai*2.3))*(Mn?1-Mn.along:1)):(oe.shell.rotation.set(lm*.35*Yt(ai*17)*cm,0,-c.lean*(Al.bank?0:1)+lm*.4*Yt(ai*13.3)*cm),oe.shell.position.y=Y_+.9*Jt(oe.shell.rotation.z)+1.7*Jt(oe.shell.rotation.x));if(Al.bank&&(Ue.root.rotation.z=c.lean*Al.bank*(Mn?1-Mn.along:1)),Gu)for(let oe of C)oe.shell.rotation.z+=Gu*Yt(ai*47);if(Ue.halves.length>1){let[oe,en]=Ue.halves;oe.g.position.z=-c.gap,en.g.position.z=c.gap*.85,oe.g.rotation.x=Kn(c.gap,-.2,1.3)*.14,en.g.rotation.x=-Kn(c.gap,-.2,1.3)*.12,Ue.part&&Ue.part(c.gap>.01)}if(b.scale.z=c.gap<0?1+c.gap:ye,c.wheel-=c.speed*v/.52,Ue.wheels.forEach((oe,en)=>{oe.w.rotation.x=c.wheel*.52/(oe.r||.52),oe.hub.rotation.y=(ne?oe.steers:en<2)?-c.steer:0}),c.fun=Cn(0,(c.fun||0)-v),ne){let oe=_n.friend,en=null;if(oe){let Bi=Ml(-(oe.x-Zu),-(oe.z-Ju));en=Kn(Ml(Yt(Bi-Wa),ds(Bi-Wa)),-1.25,1.25)}let jn={speed:c.speed,steer:c.steer,lean:c.lean,up:he?0:$u-(rs?rs.y:0),sky:!!he,spin:c.roll,brace:!!(rs&&rs.on),shock:c.shock>0,party:c.party>0,look:en,dive:Mn?Mn.along:0,low:!W,fun:c.fun,slide:Jt(c.drift)+(c.bang>0?1:0),siren:W&&c.siren>0,...Ue.bucket?V_(v,ai,$&&c.stage==="go"&&!Mn):null};Ue===Ce&&(Rt.root.rotation.z=-c.lean*1.2,Rt.root.position.y=Mn?-.9*Mn.along:0),(Ue===Ce?Rt.step(v,ai,jn):Ue.move(v,ai,jn))&&W&&(Ue===Ce?M1:H1)(c.foot=!c.foot),c.scoop=null,Ue.bucket&&W&&!Mn&&W_($&&c.stage==="go")}ee.up||bt.step(v,ai,c.speed,c.steer,Kn(-c.face,-1.2,1.2)),z_(v,ai,Mn?0:$u,ve),Fe(v,ai),c.tip>0&&(c.tip-=v)<=0&&(cn("tip").className="");let Lc=c.grab>0&&c.target?c.target:null,Dy=1e9;if(!Lc&&W)for(let oe of ut){let en=Bt(oe);!oe.gone&&!oe.low&&xn(oe)&&oe.fly<0&&oe.pay<0&&oe.drop>=1&&en>(he?8:-2)&&en<(he?62:26)&&en<Dy&&(Dy=en,Lc=oe)}c.grab=Cn(0,c.grab-v),c.party=Cn(0,c.party-v),b.updateMatrixWorld();let Dc=.35*Yt(ai*.6),qf=0,Ku=0,J_=0;if(Lc){let oe=Dt(Lc);Bs.set(Dn(Lc),Un(Lc),-oe),u.worldToLocal(Bs),Dc=Kn(Ml(Bs.x,-Bs.z+1.5)*1.15,-1.7,1.7),Ku=Kn(1-(Ac(Bs.x,Bs.z)-3)/14,.25,1),qf=Kn((Bs.y-1)*.12,0,.5)}c.mode==="title"&&(Dc=Yt(ai*.7)*.5),_n.lookAtStall?(Dc=1.25,qf=.15,Ku=0):(c.stage==="chest"||c.stage==="open"||c.stage==="end")&&(Dc=0,Ku=0),c.party>0&&(Dc=c.party>.5?Di-.35:0),U(c.stage==="shop"),c.hat!==Re&&(Re=c.hat,fe.setHat(c.hat?m[c.hat]:null,c.hat==="mine"?(Sr[Mt.looks[0].hat]||{}).over:v2(c.hat).over,c.hat==="mine"?(Sr[Mt.looks[0].hat]||{}).m:c.hat)),fe.sway(ai,c.speed*.5),Pt.head.rotation.y=Kn(-c.steer*.7,-.4,.4),c.face+=(Dc-c.face)*ws(c.party?7:8,v),se.rotation.y=-c.face,qe.rotation.set(-qf*.6,0,.05*Yt(ai*3)),fe.legs.rotation.y=-c.face*.75;let Ny=0,Rl=0;De.t>=0&&(De.t+=v,Rl=Ui(1,De.t/De.long),Ny=(on+.9*(De.long-Qt))*(1-Math.pow(Jt(2*Rl-1),2+2.4*(De.long-Qt))),Rl>=1&&(De.t=-1,De.land=0,Cs())),De.land+=v,(c.party>0||c.stage!=="go")&&(De.land=9);let um=De.t>=0&&De.kind===1?-2*Di*ji((Rl-.12)/.72):0,Z_=De.t>=0&&De.kind===2?2*Di*ji((Rl-.08)/.8):0,ky=De.t>=0&&De.kind===3?Yt(Rl*Di):0,hm=De.t>=0?-.1*Yt(Ui(1,Rl*3)*Di)-.2*ky:De.land<.6?.2*Rc(-De.land*7)*ds(De.land*22):0;u.rotation.set(um,Z_,.35*ky*Yt(ai*20)),u.scale.set(1+hm*.5,1-hm,1+hm*.5),u.position.x=rt[0],u.position.z=rt[2]-1*Yt(um),u.position.y=rt[1]+Ny+1*(1-ds(um))+(c.party>0&&De.t<0?Jt(Yt(ai*9))*.28:0)+(ne||ee.up?0:Cn(0,O.position.y));let Gf=c.grab>0;Ke.forEach((oe,en)=>{let jn=en?1:-1,Bi=en===1;J_=Bi,c.shock>0?Bs.set(jn*(.35+.1*Yt(ai*30)),1,-.1):De.t>=0?Bs.set(jn*(De.kind===0?1.1:De.kind===3?.25:.45),De.kind===3?.2:1,De.kind===3?-.9:-.1):c.brace?Bs.set(jn*.16,1,.02):c.five===jn?Bs.set(jn*.95,.85+.12*Yt(ai*9),-.35):c.hold&&Bi?Bs.set(.42+.22*Yt(ai*9),1,-.25):c.party>0?Bs.set(jn*(.55+.25*Yt(ai*16)),1,.1):c.mode==="title"&&Bi?Bs.set(.75+.35*Yt(ai*7),1,-.2):Bi&&(Ku>0||Gf)?Bs.set(.25,Xn(-.1,.75,Gf?1:Ku)+qf,Gf?-1.1:-.75):Bs.set(jn*.85,-.75+.08*Yt(ai*5),.15),Bf.setFromUnitVectors(L_,Bs.normalize()),oe.quaternion.slerp(Bf,ws(Gf?26:9,v))}),Ke[1].updateWorldMatrix(!0,!1),Ha.set(0,-.55,0).applyMatrix4(Ke[1].matrixWorld),Ge.step(v,ai);let Uy=(oe,en,jn,Bi,Zr,Xi)=>{oe.drop=1,Q(oe,!0,1),!(oe.fly<0)&&(In.set(en,jn,Bi),Ge.hatch>=-.9?(oe.fly=-1,oe.dur=0,tt(oe,In)):Ge.bite(oe,In,oe.big*Xf/Ge.size,im.set(0,Zr,Xi)))};Be=c.mode==="collect"&&St.seen&&c.stage==="go"?lt():null;let Nc=c.camYaw-c.look,K_=_i||Jt(c.spin-c.look)>.3,fm=[0,0,0,0,0,0],dm=he?230:95,Xf=he?2.3:1,Jr=0,pm=0,Oy=0,Fy=0;if(ut.forEach(oe=>{if(oe.gone)return;let en=Bt(oe);if(oe.fly<0&&oe.pay<0&&oe.drop>=1&&(en>dm||en<(K_?-dm:he?-34:-12)))return;let jn=Dt(oe),Bi=.22*Yt(oe.i*2.3),Zr=1+.045*Yt(oe.i*3.7),Xi=Dn(oe),cs=Un(oe)+(F(oe)?3.4*ji(ee.k):0)+.12*Xf*Yt(ai*2.6+oe.i),Ns=-jn,Hi=1,la=.55*Yt(ai*2.1+oe.i*.8);if(oe.pay>=0){oe.wait-=v,oe.wait<0&&(oe.pay+=v/.55);let gs=Ui(1,oe.pay);Xi=Xn(oe.from.x,oe.to.x,gs),cs=Xn(oe.from.y,oe.to.y,gs)+Yt(gs*Di)*1.6,Ns=Xn(oe.from.z,oe.to.z,gs),Hi=oe.pay>0?.75:0,la=gs*10,oe.pay>=1&&(oe.pay=-1,oe.gone=!0,Hi=0)}else if(oe.drop<1){oe.wait-=v,oe.wait<0&&(oe.drop=Ui(1,oe.drop+v/.75));let gs=oe.drop;Xi=Xn(oe.from.x,Xi,gs),Ns=Xn(oe.from.z,Ns,gs),cs=Xn(oe.from.y,oe.y,gs)+Yt(gs*Di)*3,Hi=oe.wait<0?Ui(1,gs*8):0,la=gs*12,gs>.12&&gs<1&&Ge.takes(oe,Xi,-Ns,cs)&&Uy(oe,Xi,cs,Ns,la-Nc,Bi)}else if(oe.fly<0){let gs=De.t>=0&&c.stage==="go",fo=Jt(Xi-ho);if(he&&Jt(en)<14&&(cs=Cn(cs,$u+ye*1.75+2.2+Cn(0,-(Xi-ho)*c.f*Yt(Ue.root.rotation.z)))),Ge.takes(oe,Xi,jn,cs)?Uy(oe,Xi,cs,Ns,la-Nc,Bi):oe.low||((he?F(oe)?gs&&en>0&&en<19&&fo<11:$&&c.stage==="go"&&en>4&&en<15&&fo<8:F(oe)?gs&&Jt(en)<3.2&&fo<4.2||Sy(oe,Xi,cs,Ns):$&&c.stage==="go"&&Jt(en-.6)<2.3&&fo<2.7+1.3*ee.k||Sy(oe,Xi,cs,Ns))?Q(oe,!0):gs&&c.mode==="collect"&&!F(oe)&&xn(oe)&&!De.got&&en>(he?6:-3)&&en<(he?36:10)&&(De.got=!0,Q(oe))),oe.gone)return;oe.fly<0&&(oe.big+=((oe===Be?1.4:c.mode==="collect"?1.12:1)-oe.big)*ws(14,v)),Hi=c.mode==="title"?0:Xf*oe.big*Kn((dm-Jt(en))/(he?60:15),0,1)*c.left}if(oe.gone)return;if(oe.fly>=0&&oe.by){if(oe.fly+=v/oe.dur,Hi=Ge.gulp(oe,Ui(1,oe.fly),In,Bf)*Ge.size,Xi=In.x,cs=In.y,Ns=In.z,oe.fly>=1){oe.fly=-1,oe.dur=0,Ge.ate(),tt(oe,Ge.lips(In));return}}else if(oe.fly>=0){let gs=oe.from.distanceTo(Ha);oe.dur=oe.dur&&oe.fly>0?oe.dur:Kn(gs*.018,.2,.5),oe.fly+=v/oe.dur;let fo=Ui(1,oe.fly),Kf=fo*fo*(3-2*fo);Xi=Xn(oe.from.x,Ha.x,Kf),cs=Xn(oe.from.y,Ha.y+.35*ye,Kf)+Yt(fo*Di)*.8*ye,Ns=Xn(oe.from.z,Ha.z,Kf),Hi=Xn(oe.big*Xf,.55*ye,Kf),la=fo*9,cs=Ge.over(Xi,cs,Ns,Hi,fo),c.grab=Cn(c.grab,.1),c.target=oe,oe.fly>=1&&(oe.fly=-1,oe.dur=0,tt(oe,Ha),Hi=0)}if(en<0&&Hi>0&&(Hi*=Kn((Ac(i.position.x-Xi,i.position.y-cs,i.position.z-Ns)-1.6)/3,0,1)),Hi<.01||oe.gone||Jr>=Oe)return;let rb=Jr++,bm=oe.i%3+(Jt(en)>24?3:0);oe.kind==="loon"?fm[bm]<6&&Va(En[bm],fm[bm]++,Xi,cs,Ns,Hi,Hi,Hi,.05*Yt(ai*1.7+oe.i),la*.6-Nc,.1*Yt(ai*1.3+oe.i*2)):oe.fly>=0&&oe.by?Ft.setMatrixAt(pm++,yy.compose(Do.set(Xi,cs,Ns),Bf,xy.set(Hi,Hi*Zr,Hi))):oe.fly<0&&Jt(en)>(he?95:56)?Va(at,Fy++,Xi,cs,Ns,Hi,Hi*Zr,Hi,0,-Nc+la,Bi):oe.fly<0&&Jt(en)>(he?11:24)?Va(gt,Oy++,Xi,cs,Ns,Hi,Hi*Zr,Hi,0,-Nc+la,Bi):Va(Ft,pm++,Xi,cs,Ns,Hi,Hi*Zr,Hi,0,-Nc+la,Bi);let Vy=Cn(0,cs)/$n[1];Va(Ae,rb,Xi-$n[0]*Vy,$r?Fi-.05:0,Ns-$n[2]*Vy,1.5*Hi,1,1.15*Hi)}),En.forEach((oe,en)=>{oe.count=fm[en],oe.instanceMatrix.needsUpdate=!0}),Ae.count=Jr,Ft.count=pm,gt.count=Oy,at.count=Fy,at.instanceMatrix.needsUpdate=gt.instanceMatrix.needsUpdate=Ft.instanceMatrix.needsUpdate=Ae.instanceMatrix.needsUpdate=!0,c.puffT-=v,c.puffT<=0&&!he&&!$r&&A.wet>.35&&!c.wet&&c.speed>3&&c.y<.1&&ve<0){c.puffT=.11-.07*Ui(1,Jt(c.drift)*4),c.side=!c.side;let oe=c.side?1:-1;wt.drops(In.set(ho+oe*1,.12,Yr+1.7*c.f),1,.9,!0)}if(c.puffT<=0&&Ly&&!c.wet&&c.speed>1&&c.y<.1&&ve<0){c.puffT=(_i?.14:.34)/c.speed,c.side=!c.side;let oe=et.find(en=>en.t>=en.life);if(oe){let en=c.side?1:-1,jn=ds(c.yaw-c.spin),Bi=Yt(c.yaw-c.spin),Zr=en*.98,Xi=1.75+Ni()*.3;Object.assign(oe,{t:0,life:.75+Ni()*.5,x:ho+Zr*jn-Xi*Bi,y:.16,z:Yr+Xi*jn+Zr*Bi,vx:en*(.9+Ni()*1.9)+c.vo*.4,vy:.5+Ni()*1,vz:-c.speed*Wf*.8,size:.3+Ni()*.32,r:Ni()*6})}}Jr=0,et.forEach(oe=>{if(oe.t+=v,oe.t>=oe.life)return;let en=Jr++,jn=oe.t/oe.life,Bi=oe.size*Ui(1,jn*5)*(.45+jn*1.5)*Ui(1,(1-jn)*2.2);oe.vz*=Rc(-1.5*v),oe.vx*=Rc(-1.2*v),oe.x+=oe.vx*v,oe.y+=oe.vy*v,oe.z+=oe.vz*v,Va(qn,en,oe.x,oe.y,oe.z,Bi,Bi*.86,Bi,oe.r+jn*1.5,oe.r,jn)}),qn.count=Jr,qn.instanceMatrix.needsUpdate=!0,Jr=0,Tt.forEach(oe=>{if(oe.t+=v,oe.t>=oe.life)return;let en=Jr++;oe.vy-=9*ye*v,oe.x+=oe.vx*v,oe.y+=oe.vy*v,oe.z+=oe.vz*v;let jn=oe.size*Ui(1,(1-oe.t/oe.life)*3);Va(xe,en,oe.x,oe.y,oe.z,jn*1.25,jn*(.75+en%3*.15),jn,oe.t*7,oe.t*5,en)}),xe.count=Jr,xe.instanceMatrix.needsUpdate=!0,Jr=0,an.forEach(oe=>{if(oe.t+=v,oe.t>=oe.life||oe.y<(c.river?.16:0)){oe.t=9;return}let en=Jr++;oe.vy-=12*v,oe.x+=oe.vx*v,oe.y+=oe.vy*v,oe.z+=oe.vz*v;let jn=oe.size*Ui(1,(1-oe.t/oe.life)*3);Va(xt,en,oe.x,oe.y,oe.z,jn,jn*1.25,jn,oe.t*4,0,0)}),xt.count=Jr,xt.instanceMatrix.needsUpdate=!0,$r&&Ic(v,ai,Zu,Ju,Wa,Mn,rs,W);let mm=_n.step(v,ai);if(mm&&!c.wet&&W&&gl(),c.wet=mm&&!(ee.up&&c.y>.6),mm&&c.speed>1&&(c.sprayT=(c.sprayT||0)-v)<0){c.sprayT=.045,c.side=!c.side;let oe=c.side?1:-1;wt.drops(In.set(ho+oe*1.05,.15,Yr+(Ni()-.4)*3),1,1.8)}let j_=(c.place!==2?1:W?.55:0)*Ml(c.f*(vn(c.s+16*c.f)-vn(c.s)),16);c.camYaw+=(j_-c.camYaw)*ws(3,v),c.view+=((W?1:0)-c.view)*ws(2.6,v),Jt(c.view-(W?1:0))<.002&&(c.view=W?1:0);let cr=c.view,Cl=Cn(Ue.c.tall||0,1.25*ji(ee.k)),ju=Ue.c.sky?1-cr:0,Q_=Xn(Di+.86-.36*ju+(c.place===2?0:.1*Yt(ai*.25)),0,cr),eb=Xn(10.4+2.6*Cl+11.5*ju,9.3+2.4*Cl+1.1*Cn(0,Ue.back-2.95),cr)+Yt(cr*Di)*2.5,tb=Xn(2.3+.5*Cl+3.2*ju,4.7+2.1*Cl,cr),nb=Xn(1,On,cr),zy=(c.run-is.at)*c.f,ib=W&&c.place===3&&pt.lane===1?ji((zy+14)/10)*ji((32-zy)/9):0,gm=vn(c.s)+nb*c.o*st,Qu=c.camYaw-c.look,By=Qu+Q_;c.tug=(c.tug||0)+((["chest","open","end","leap","gone"].includes(c.stage)&&W?.35:1)-(c.tug||0))*ws(1.6,v);let ym=eb+($r?c.river.back*Xn(.35,c.tug,cr):0)+1.5*Cn(mi.k,.7*ji((c.speed-15)/9))*cr;i.position.set(gm-Yt(By)*ym,tb+.8*Yt(c.look)**2-($r?(3.1*q_(c.run-ym*ds(Qu)*cr)-c.river.up*c.tug)*cr:_n.low()*Xn(.7,2,Ue.c.tall||0))-ib*2.1*Cl,Yr+ds(By)*ym);let Hy=Xn(0,$r?5.4:7,cr);if(lr.set(gm+Yt(Qu)*Hy,Xn(.1+1.1*Cl+1.5*ju,1.15+.3*Cl,cr),Yr-ds(Qu)*Hy),he){let oe=ji(c.zoom),en=Qu,jn=Xn(1.5,he.back+7*Cn(mi.k,0),oe),Bi=Xn(16,24,oe),Zr=Xn(vn(c.s)+c.o*st,gm,oe);i.position.set(Zr-Yt(en)*jn,c.alt+Xn(13.5,he.up,oe)+7*Yt(oe*Di)+2*Yt(c.look)**2,Yr+ds(en)*jn),lr.set(Zr+Yt(en)*Bi,c.alt+Xn(7,-2.5,oe),Yr-ds(en)*Bi)}i.lookAt(lr);let xm=W&&_n.camera(vy,_y);if(c.peek+=((xm?1:0)-c.peek)*ws(_n.cutting?6:xm?2.6:3.2,v),!xm&&c.peek<.003&&(c.peek=0),c.peek>0){let oe=c.peek*c.peek*(3-2*c.peek);i.position.lerp(vy,oe),lr.lerp(_y,oe)}if(c.place===2&&!he&&(c.quake=Cn(0,c.quake-v*1.6),i.position.y+=qh(i.position.z)+.1*c.quake*Yt(ai*38),lr.y+=qh(lr.z)+.55*cr*(1-c.peek)),c.place===3&&!he){let oe=js(ho,Yr),en=js(i.position.x,i.position.z);i.position.y+=Xn(Cn(Xn(oe,en,.45),en-1.4),oe,c.peek),lr.y+=Xn(Xn(oe,js(lr.x,lr.z),.5),oe,c.peek)+1.1*_n.gaze(v)*(1-c.peek)}if(ee.up&&c.y>0&&!Mn&&(i.position.y+=.5*c.y*(1-c.peek),lr.y+=.62*c.y*(1-c.peek)),ee.quake>0&&(ee.quake=Cn(0,ee.quake-v*2.6),i.position.y+=.16*ee.quake*Yt(ai*40)),cr<1){let oe=lr.x-i.position.x,en=lr.z-i.position.z,jn=Ac(oe,en),Bi=(1.15+1.7*ju)*(1-cr);lr.x+=en/jn*Bi,lr.z-=oe/jn*Bi}i.lookAt(lr),i.updateMatrixWorld(),he&&(ft.uUnder.value=(c.place===2?1.2:.85)*Hv(i.position.y),ft.uHigh.value=Cn(0,i.position.y-10));let Yf=cn("hint"),$f=W&&_n.hint(In);$f&&(In.y+=Gh(In.x,In.z,i.position),In.project(i),Yf.style.transform=`translate(${((In.x+1)/2*innerWidth).toFixed(1)}px, ${((1-In.y)/2*innerHeight).toFixed(1)}px)`),$f!==Yf.on&&(Yf.on=$f,Yf.style.display=$f?"block":"none");let sb=c.mode==="collect",Jf=$&&Mt.robot===1&&Wu()||W&&sb&&c.stage==="go"&&c.f>0&&!_i&&De.t<0&&(_n.hungry||(c.tally.high||0)<5&&ut.some(oe=>!oe.gone&&F(oe)&&oe.fly<0&&Bt(oe)>(he?6:-1)&&Bt(oe)<(he?34:9)&&xn(oe)&&Jt(Dn(oe)-ho)<4.2*st)),Zf=cn("tap");Jf&&(wt.mateHead(In),In.y+=ln(In.x,In.z),In.project(i),Zf.style.transform=`translate(${((In.x+1)/2*innerWidth).toFixed(1)}px, ${((1-In.y)/2*innerHeight).toFixed(1)}px)`),Jf!==Zf.on&&(Zf.on=Jf,Zf.className=Jf?"on":"");let vm=$&&Wu();vm!==ee.shown&&(ee.shown=vm,document.body.classList.toggle("botready",vm));let _m=W&&c.stage==="go"&&c.run<Tn()&&!_n.cutting&&!_n.tied&&(c.f<0||_i||c.run>14&&ri());_m!==c.able&&(c.able=_m,document.body.classList.toggle("turnable",_m)),M.update(c.s,i.position,ai,!W,c.back),$r&&Hu.step(si,W,si-c.run<300),A.step(v),Sp(W&&ve<0&&!!Ue.c.engine&&!ee.up,Kn(Jt(c.vo)/8+(yt>1?.7*Ui(1,c.speed/26):0),0,1),Ue.c.engine),Np(Ue.c.voice,W&&kp(Ue.c.voice)&&c.stage==="go"&&c.siren>0?.85:0)}let G_=function(){this.array=null};for(let v of E)v.root.traverse(W=>{if(W.geometry&&W.geometry.boundingSphere)for(let $ of[...Object.values(W.geometry.attributes),W.geometry.index])$&&$.onUpload(G_)});n.addEventListener("webglcontextlost",()=>location.reload()),Mt.car!=="ute"&&Mt.car!=="dino"&&await Xe.load(Mt.car).catch(()=>{Mt.car="ute"});for(let v of E)v.showAll(!0);He(Ce),Rt.colour([24,154,148]),Z.visible=!0,bt.show(Vr.map(v=>v.id)),Pc(.016),C.forEach(v=>{v.g.visible=!0}),te.visible=Xe.shade.visible=ae.visible=ue.root.visible=Y.visible=ze.visible=Z.visible=re.visible=!0,Ge.showAll(!0),_n.showAll(!0),A.showAll(!0);for(let v of[Ft,gt,Ae,...En,qn,xe,xt])v.count=1;e.compile(t,i),e.render(t,i),gy(0),Ii.step(.016),b.visible=!0,e.compile(Ii.scene,Ii.camera),Ii.paint(),Ii.close(),Pr.dispose(),Pr=null,A.showAll(!1),Xe.shade.visible=ae.visible=ue.root.visible=Y.visible=ze.visible=!1,Ge.showAll(!1),He(Ne(Mt.car)),Z.visible=re.visible=!1,P(),kt(0),sn(0,!0),Pc(.016);for(let v of E)v.showAll(!1);_n.showAll(!1),At(Mt.place),c.camYaw=ks(c.s),_n.fresh(),Ge.fresh(!!c.river),A.force("sun"),Pc(.016),_e(),document.body.className="title",cn("loading").remove();let am=performance.now(),My=0;window.ASSETS||fetch(A_("people.bin")).then(v=>v.ok?v.arrayBuffer():Promise.reject(v.status)).then(v=>{q=m1(Xh(v)),Ii.redress()}).catch(()=>{});function Ey(v){requestAnimationFrame(Ey);let W=Kn((v-am)/1e3,.001,.05);am=v;let $=performance.now();aa.sound=x1(W),aa.tick(v,My),de.on?Bu(W):Ii.S.on?(Bu(W),Ii.step(W),Ii.paint()):(c.paused?Bu(W):Pc(W),e.render(t,i)),My=performance.now()-$}requestAnimationFrame(Ey);let Ty=e.getContext(),Ay=Ty.getExtension("WEBGL_debug_renderer_info"),Ry=/Chrom(?:e|ium)\/(\d+)/.exec(navigator.userAgent);ps=`${Ry?"Chromium "+Ry[1]:"browser ?"} \xB7 ${Ay?Ty.getParameter(Ay.UNMASKED_RENDERER_WEBGL):"?"} \xB7 ${innerWidth}\xD7${innerHeight}`,Ls(),window.__game={jets:mi,fire:qu,yard:de,pad:Bu,bot:ue,B:ee,canStand:Wu,noRoom:Vu,standUp:Hf,foldUp:Vf,robotPress:wy,tailKey:ze,flyKey:Y,fork:pt,gap:Qn,mid:li,laneX:Xl,hillAt:js,split:Pe,wool:re,coinX:Dn,layCoins:le,heave:qh,ute:b,roadX:vn,settle:At,lands:E,mount:He,ride:Rt,garage:Xe,bring:ot,quick:Ne,get car(){return Ue},pal:Ge,treats:Te,toys:bt,spring:De,tap:Xt,turnRound:zs,grabCoin:Q,coinS:Dt,ahead:Bt,full:be,gift:Z,about:Ls,get riding(){return ne},G:c,coins:ut,renderer:e,stats:aa,ptr:St,camera:i,step:Pc,scene:t,level:_n,go:zt,act:wt,choose:ie,stick:Ze,builder:Ii,saved:Mt,dress:P,buddy:fe,driver:Pt,weather:A},window.ASSETS||fetch("version.json?t="+Date.now(),{cache:"no-store"}).then(v=>v.json()).then(({version:v})=>{v!==40&&new URLSearchParams(location.search).get("v")!==String(v)&&location.replace(`?v=${v}`)}).catch(()=>{})}MA().catch(n=>{hy(n&&n.message||n),cn("loading")&&window.stuck()});})();
